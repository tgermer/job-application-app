import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { convertTgerToJsonResume } from "@/lib/cv-converter";

/**
 * POST /api/cv/import
 *
 * Importiert CV-Daten im tger.me-Format und konvertiert sie zu JSON Resume.
 * Body: { lang: "de"|"en", data: { basics, work, education, ... } }
 * Optional: { format: "tger" } (default) oder { format: "jsonresume" }
 */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Nicht angemeldet" }, { status: 401 });
  }

  const body = await request.json();
  const { lang, data, format = "tger" } = body;

  if (!lang || !data) {
    return NextResponse.json(
      { error: "lang und data sind erforderlich" },
      { status: 400 }
    );
  }

  // Konvertieren je nach Format
  let jsonResumeData;
  if (format === "jsonresume") {
    jsonResumeData = data;
  } else {
    // tger.me Format -> JSON Resume
    try {
      jsonResumeData = convertTgerToJsonResume(data);
    } catch (error) {
      return NextResponse.json(
        { error: "Konvertierung fehlgeschlagen", details: String(error) },
        { status: 400 }
      );
    }
  }

  // Upsert: Update falls Sprache existiert, sonst erstellen
  const cv = await prisma.cvData.upsert({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
    update: {
      data: jsonResumeData,
    },
    create: {
      userId: session.user.id,
      lang,
      data: jsonResumeData,
    },
  });

  return NextResponse.json({
    success: true,
    id: cv.id,
    lang: cv.lang,
    message: `CV (${lang.toUpperCase()}) erfolgreich importiert`,
  });
}
