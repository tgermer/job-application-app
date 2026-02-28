import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { deleteFile } from "@/lib/storage";
import bcrypt from "bcryptjs";

// GET /api/account – Profildaten laden
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      signature: true,
      createdAt: true,
      _count: {
        select: {
          applications: true,
          cvVersions: true,
        },
      },
    },
  });

  return NextResponse.json(user);
}

// PATCH /api/account – Profil aktualisieren
export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const body = await request.json();
  const { name, signature } = body;

  const updateData: Record<string, unknown> = {};
  if (name !== undefined) updateData.name = name;
  if (signature !== undefined) updateData.signature = signature;

  await prisma.user.update({
    where: { id: session.user.id },
    data: updateData,
  });

  return NextResponse.json({ success: true });
}

// DELETE /api/account – Account und alle Daten loeschen (DSGVO Art. 17)
export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const body = await request.json();
  const { confirmation, password } = body;

  if (confirmation !== "LOESCHEN") {
    return NextResponse.json(
      { error: "Bitte 'LOESCHEN' zur Bestaetigung eingeben" },
      { status: 400 }
    );
  }

  // Passwort pruefen (wenn vorhanden)
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user) {
    return NextResponse.json({ error: "User nicht gefunden" }, { status: 404 });
  }

  if (user.password) {
    if (!password) {
      return NextResponse.json(
        { error: "Passwort erforderlich" },
        { status: 400 }
      );
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Falsches Passwort" },
        { status: 403 }
      );
    }
  }

  // Alle Anhaenge aus MinIO loeschen
  const attachments = await prisma.attachment.findMany({
    where: {
      application: {
        userId: session.user.id,
      },
    },
  });

  for (const attachment of attachments) {
    try {
      await deleteFile(attachment.fileUrl);
    } catch {
      // Weitermachen auch wenn einzelne Dateien nicht geloescht werden koennen
    }
  }

  // Profilbild loeschen
  if (user.image && user.image.includes("/")) {
    try {
      await deleteFile(user.image);
    } catch {
      // Ignorieren
    }
  }

  // Unterschrift loeschen
  if (user.signature) {
    try {
      await deleteFile(user.signature);
    } catch {
      // Ignorieren
    }
  }

  // User loeschen (Cascade loescht alle verknuepften Daten)
  await prisma.user.delete({
    where: { id: session.user.id },
  });

  return NextResponse.json({ success: true });
}
