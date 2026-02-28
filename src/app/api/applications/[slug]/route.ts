import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { updateApplicationSchema } from "@/schemas/application";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;

  const application = await prisma.application.findFirst({
    where: {
      slug,
      userId: session.user.id,
    },
    include: {
      attachments: true,
    },
  });

  if (!application) {
    return NextResponse.json(
      { error: "Bewerbung nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json(application);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;
  const body = await request.json();

  const parsed = updateApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ungueltige Daten", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const application = await prisma.application.updateMany({
    where: {
      slug,
      userId: session.user.id,
      deletedAt: null,
    },
    data: {
      ...parsed.data,
      ...(parsed.data.date && { date: new Date(parsed.data.date) }),
      // PDF-Cache invalidieren bei Aenderungen
      cvPdfUrl: null,
      letterPdfUrl: null,
    },
  });

  if (application.count === 0) {
    return NextResponse.json(
      { error: "Bewerbung nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;

  // Soft Delete: deletedAt setzen
  const result = await prisma.application.updateMany({
    where: {
      slug,
      userId: session.user.id,
      deletedAt: null,
    },
    data: {
      deletedAt: new Date(),
    },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { error: "Bewerbung nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
