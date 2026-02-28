import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { randomBytes } from "crypto";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;

  const application = await prisma.application.findFirst({
    where: { slug, userId: session.user.id, deletedAt: null },
  });

  if (!application) {
    return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  }

  // Toggle: wenn bereits oeffentlich, dann deaktivieren
  if (application.isPublic) {
    await prisma.application.update({
      where: { id: application.id },
      data: { isPublic: false, publicSlug: null },
    });
    return NextResponse.json({ isPublic: false, publicSlug: null });
  }

  // Oeffentlich machen: neuen publicSlug generieren
  const publicSlug = randomBytes(4).toString("hex"); // 8 Zeichen hex

  await prisma.application.update({
    where: { id: application.id },
    data: { isPublic: true, publicSlug },
  });

  return NextResponse.json({ isPublic: true, publicSlug });
}
