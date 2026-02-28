import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { deleteFile } from "@/lib/storage";

// Liste der geloeschten Bewerbungen
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const deleted = await prisma.application.findMany({
    where: {
      userId: session.user.id,
      deletedAt: { not: null },
    },
    orderBy: { deletedAt: "desc" },
  });

  return NextResponse.json(deleted);
}

// Wiederherstellen oder endgueltig loeschen
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const { action, applicationId } = await request.json();

  if (!applicationId || !["restore", "delete"].includes(action)) {
    return NextResponse.json(
      { error: "Ungueltige Anfrage" },
      { status: 400 }
    );
  }

  const application = await prisma.application.findFirst({
    where: {
      id: applicationId,
      userId: session.user.id,
      deletedAt: { not: null },
    },
    include: { attachments: true },
  });

  if (!application) {
    return NextResponse.json(
      { error: "Nicht gefunden" },
      { status: 404 }
    );
  }

  if (action === "restore") {
    await prisma.application.update({
      where: { id: application.id },
      data: { deletedAt: null },
    });
    return NextResponse.json({ success: true, action: "restored" });
  }

  // Endgueltig loeschen: Anhaenge aus MinIO entfernen
  for (const attachment of application.attachments) {
    try {
      await deleteFile(attachment.fileUrl);
    } catch {
      // File-Loesch-Fehler ignorieren (Datei existiert evtl. nicht mehr)
    }
  }

  // PDF-Dateien loeschen
  if (application.cvPdfUrl) {
    try { await deleteFile(application.cvPdfUrl); } catch { /* ignore */ }
  }
  if (application.letterPdfUrl) {
    try { await deleteFile(application.letterPdfUrl); } catch { /* ignore */ }
  }

  await prisma.application.delete({
    where: { id: application.id },
  });

  return NextResponse.json({ success: true, action: "deleted" });
}
