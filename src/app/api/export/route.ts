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
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User nicht gefunden" }, { status: 404 });
  }

  // Alle Daten als JSON exportieren (DSGVO Art. 20 Datenportabilitaet)
  const exportData = {
    exportDate: new Date().toISOString(),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
    cvVersions: user.cvVersions.map((cv) => ({
      lang: cv.lang,
      data: cv.data,
      createdAt: cv.createdAt,
      updatedAt: cv.updatedAt,
    })),
    applications: user.applications.map((app) => ({
      company: app.company,
      position: app.position,
      lang: app.lang,
      date: app.date,
      initiative: app.initiative,
      currentStatus: app.currentStatus,
      statusHistory: app.statusHistory,
      coverLetter: app.coverLetter,
      cvSnapshot: app.cvSnapshot,
      notes: app.notes,
      jobUrl: app.jobUrl,
      contact: app.contact,
      contactEmail: app.contactEmail,
      salary: app.salary,
      source: app.source,
      location: app.location,
      createdAt: app.createdAt,
      attachments: app.attachments.map((a) => ({
        fileName: a.fileName,
        mimeType: a.mimeType,
        fileSize: a.fileSize,
        category: a.category,
      })),
    })),
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="bewerbungen-export-${new Date().toISOString().split("T")[0]}.json"`,
    },
  });
}
