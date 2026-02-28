/**
 * Server-side PDF generation using Playwright.
 *
 * Playwright launches a headless Chromium browser, navigates to the
 * internal print preview page, and generates a PDF from it.
 *
 * Requirements:
 * - `playwright` must be installed: npm i playwright
 * - Chromium must be available (npx playwright install chromium)
 * - In Docker: use mcr.microsoft.com/playwright base image or install deps
 */

import { uploadFile, getStorageKey } from "./storage";

interface PdfOptions {
  /** Internal URL of the page to render */
  url: string;
  /** Auth cookie to pass along */
  cookies?: Array<{
    name: string;
    value: string;
    domain: string;
    path: string;
  }>;
  /** PDF filename for storage */
  fileName: string;
  /** User ID for storage path */
  userId: string;
  /** Storage folder */
  folder?: string;
}

export async function generatePdf(options: PdfOptions): Promise<{
  key: string;
  buffer: Buffer;
}> {
  // Dynamic import so the module doesn't break if playwright is not installed
  const { chromium } = await import("playwright");

  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const context = await browser.newContext();

    // Set auth cookies if provided
    if (options.cookies) {
      await context.addCookies(options.cookies);
    }

    const page = await context.newPage();

    // Navigate to the print preview page
    await page.goto(options.url, {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    // Wait a bit for fonts and styles to load
    await page.waitForTimeout(1000);

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "0mm",
        bottom: "0mm",
        left: "0mm",
        right: "0mm",
      },
    });

    await context.close();

    // Upload to MinIO
    const buffer = Buffer.from(pdfBuffer);
    const key = getStorageKey(
      options.userId,
      options.folder || "pdfs",
      options.fileName
    );
    await uploadFile(key, buffer, "application/pdf");

    return { key, buffer };
  } finally {
    await browser.close();
  }
}

/**
 * Generate CV PDF for an application
 */
export async function generateCvPdf(params: {
  slug: string;
  userId: string;
  baseUrl: string;
  cookies?: PdfOptions["cookies"];
}): Promise<string> {
  const { key } = await generatePdf({
    url: `${params.baseUrl}/apply/${params.slug}/preview?section=cv`,
    cookies: params.cookies,
    fileName: `cv-${params.slug}.pdf`,
    userId: params.userId,
    folder: "pdfs",
  });
  return key;
}

/**
 * Generate cover letter PDF for an application
 */
export async function generateLetterPdf(params: {
  slug: string;
  userId: string;
  baseUrl: string;
  cookies?: PdfOptions["cookies"];
}): Promise<string> {
  const { key } = await generatePdf({
    url: `${params.baseUrl}/apply/${params.slug}/preview?section=letter`,
    cookies: params.cookies,
    fileName: `anschreiben-${params.slug}.pdf`,
    userId: params.userId,
    folder: "pdfs",
  });
  return key;
}
