import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { jsonResumeSchema } from "@/schemas/cv";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { lang } = await params;

  const cv = await prisma.cvData.findUnique({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
  });

  if (!cv) {
    return NextResponse.json(
      { error: "CV nicht gefunden" },
      { status: 404 }
    );
  }

  return NextResponse.json(cv);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ lang: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { lang } = await params;
  const body = await request.json();

  const parsed = jsonResumeSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ungueltige CV-Daten", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const cv = await prisma.cvData.upsert({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
    create: {
      userId: session.user.id,
      lang,
      data: parsed.data as object,
    },
    update: {
      data: parsed.data as object,
    },
  });

  return NextResponse.json(cv);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { lang } = await params;

  await prisma.cvData.delete({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
  });

  return NextResponse.json({ success: true });
}
