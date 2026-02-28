import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { statusUpdateSchema, type StatusHistoryEntry } from "@/schemas/status";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;
  const body = await request.json();

  const parsed = statusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Ungueltiger Status", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const application = await prisma.application.findFirst({
    where: {
      slug,
      userId: session.user.id,
      deletedAt: null,
    },
  });

  if (!application) {
    return NextResponse.json(
      { error: "Bewerbung nicht gefunden" },
      { status: 404 }
    );
  }

  const history = (application.statusHistory as StatusHistoryEntry[]) || [];
  const newEntry: StatusHistoryEntry = {
    status: parsed.data.status,
    date: new Date().toISOString(),
    ...(parsed.data.info && { info: parsed.data.info }),
  };

  await prisma.application.update({
    where: { id: application.id },
    data: {
      currentStatus: parsed.data.status,
      statusHistory: [...history, newEntry],
    },
  });

  return NextResponse.json({ success: true });
}
