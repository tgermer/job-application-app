import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { generateCvPdf, generateLetterPdf } from "@/lib/pdf";
import { getFileUrl } from "@/lib/storage";
import { cookies } from "next/headers";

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
  const type = body.type as "cv" | "letter" | "both";

  const application = await prisma.application.findFirst({
    where: { slug, userId: session.user.id, deletedAt: null },
  });

  if (!application) {
    return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  }

  // Base URL fuer interne Navigation
  const baseUrl =
    process.env.NEXTAUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000";

  // Auth cookie weitergeben
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("authjs.session-token") ||
    cookieStore.get("__Secure-authjs.session-token");

  const authCookies = sessionCookie
    ? [
        {
          name: sessionCookie.name,
          value: sessionCookie.value,
          domain: new URL(baseUrl).hostname,
          path: "/",
        },
      ]
    : undefined;

  const result: { cvPdfUrl?: string; letterPdfUrl?: string } = {};

  try {
    if (type === "cv" || type === "both") {
      // Cached PDF verwenden oder neu generieren
      if (application.cvPdfUrl) {
        result.cvPdfUrl = await getFileUrl(application.cvPdfUrl);
      } else {
        const key = await generateCvPdf({
          slug,
          userId: session.user.id,
          baseUrl,
          cookies: authCookies,
        });
        await prisma.application.update({
          where: { id: application.id },
          data: { cvPdfUrl: key },
        });
        result.cvPdfUrl = await getFileUrl(key);
      }
    }

    if (type === "letter" || type === "both") {
      if (!application.coverLetter) {
        return NextResponse.json(
          { error: "Kein Anschreiben vorhanden" },
          { status: 400 }
        );
      }

      if (application.letterPdfUrl) {
        result.letterPdfUrl = await getFileUrl(application.letterPdfUrl);
      } else {
        const key = await generateLetterPdf({
          slug,
          userId: session.user.id,
          baseUrl,
          cookies: authCookies,
        });
        await prisma.application.update({
          where: { id: application.id },
          data: { letterPdfUrl: key },
        });
        result.letterPdfUrl = await getFileUrl(key);
      }
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      { error: "PDF-Generierung fehlgeschlagen. Ist Playwright installiert?" },
      { status: 500 }
    );
  }
}
