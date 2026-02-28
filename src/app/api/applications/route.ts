import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { createApplicationSchema } from "@/schemas/application";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const search = searchParams.get("search");

  const applications = await prisma.application.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
      ...(status && { currentStatus: status }),
      ...(search && {
        OR: [
          { company: { contains: search, mode: "insensitive" as const } },
          { position: { contains: search, mode: "insensitive" as const } },
        ],
      }),
    },
    include: {
      _count: { select: { attachments: true } },
    },
    orderBy: { date: "desc" },
  });

  return NextResponse.json(applications);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const body = await request.json();

  const parsed = createApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ungueltige Daten", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // CV-Snapshot der gewaehlten Sprache laden
  const cv = await prisma.cvData.findUnique({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang: parsed.data.lang,
      },
    },
  });

  if (!cv) {
    return NextResponse.json(
      {
        error: `Kein CV in Sprache '${parsed.data.lang}' vorhanden. Bitte zuerst einen CV anlegen.`,
      },
      { status: 400 }
    );
  }

  const application = await prisma.application.create({
    data: {
      userId: session.user.id,
      ...parsed.data,
      date: new Date(parsed.data.date),
      cvSnapshot: cv.data as object,
      statusHistory: [
        {
          status: "beworben",
          date: new Date().toISOString(),
        },
      ],
    },
  });

  return NextResponse.json(application, { status: 201 });
}
