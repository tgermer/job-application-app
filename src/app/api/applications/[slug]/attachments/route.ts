import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { uploadFile, getStorageKey, deleteFile, getFileUrl } from "@/lib/storage";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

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
    where: { slug, userId: session.user.id },
    include: { attachments: true },
  });

  if (!application) {
    return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  }

  // Signierte URLs generieren
  const attachments = await Promise.all(
    application.attachments.map(async (a) => ({
      ...a,
      downloadUrl: await getFileUrl(a.fileUrl),
    }))
  );

  return NextResponse.json(attachments);
}

export async function POST(
  request: Request,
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

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const category = (formData.get("category") as string) || null;

  if (!file) {
    return NextResponse.json({ error: "Keine Datei" }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "Datei zu gross (max 10MB)" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const key = getStorageKey(session.user.id, `attachments/${application.id}`, file.name);

  await uploadFile(key, buffer, file.type);

  const attachment = await prisma.attachment.create({
    data: {
      applicationId: application.id,
      fileName: file.name,
      fileUrl: key,
      fileSize: file.size,
      mimeType: file.type,
      category,
    },
  });

  return NextResponse.json(attachment, { status: 201 });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { slug } = await params;
  const { attachmentId } = await request.json();

  const application = await prisma.application.findFirst({
    where: { slug, userId: session.user.id },
  });

  if (!application) {
    return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  }

  const attachment = await prisma.attachment.findFirst({
    where: { id: attachmentId, applicationId: application.id },
  });

  if (!attachment) {
    return NextResponse.json({ error: "Anhang nicht gefunden" }, { status: 404 });
  }

  await deleteFile(attachment.fileUrl);
  await prisma.attachment.delete({ where: { id: attachment.id } });

  return NextResponse.json({ success: true });
}
