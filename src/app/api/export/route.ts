import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      cvVersions: true,
      applications: {
        include: { attachments: true },
      },
      accounts: {
        select: {
          provider: true,
          type: true,
        },
      },
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User nicht gefunden" }, { status: 404 });
  }

  // Vollstaendiger DSGVO Art. 20 Export
  const exportData = {
    _meta: {
      exportDate: new Date().toISOString(),
      format: "Bewerbungs-App DSGVO Export",
      version: "1.0",
    },
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      signature: user.signature,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
    authProviders: user.accounts.map((a) => ({
      provider: a.provider,
      type: a.type,
    })),
    cvVersions: user.cvVersions.map((cv) => ({
      lang: cv.lang,
      data: cv.data,
      createdAt: cv.createdAt,
      updatedAt: cv.updatedAt,
    })),
    applications: user.applications.map((app) => ({
      slug: app.slug,
      company: app.company,
      position: app.position,
      lang: app.lang,
      date: app.date,
      initiative: app.initiative,
      salutation: app.salutation,
      jobUrl: app.jobUrl,
      contact: app.contact,
      contactEmail: app.contactEmail,
      companyAddress: app.companyAddress,
      salary: app.salary,
      source: app.source,
      location: app.location,
      notes: app.notes,
      coverLetter: app.coverLetter,
      currentStatus: app.currentStatus,
      statusHistory: app.statusHistory,
      cvSnapshot: app.cvSnapshot,
      isPublic: app.isPublic,
      deletedAt: app.deletedAt,
      createdAt: app.createdAt,
      updatedAt: app.updatedAt,
      attachments: app.attachments.map((a) => ({
        fileName: a.fileName,
        mimeType: a.mimeType,
        fileSize: a.fileSize,
        category: a.category,
        createdAt: a.createdAt,
      })),
    })),
    statistics: {
      totalApplications: user.applications.length,
      activeApplications: user.applications.filter((a) => !a.deletedAt).length,
      deletedApplications: user.applications.filter((a) => a.deletedAt).length,
      cvVersionCount: user.cvVersions.length,
      totalAttachments: user.applications.reduce(
        (sum, app) => sum + app.attachments.length,
        0
      ),
    },
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="bewerbungen-export-${new Date().toISOString().split("T")[0]}.json"`,
    },
  });
}
