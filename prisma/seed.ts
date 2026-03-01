/**
 * Seed-Script: Erstellt den Admin-Account und importiert CV-Daten.
 *
 * Ausfuehren: npx tsx prisma/seed.ts
 *
 * Die CV-Daten werden aus prisma/seed-data/ gelesen (tger.me-Format).
 * Falls die Dateien nicht existieren, werden Beispieldaten verwendet.
 *
 * Voraussetzungen:
 * - PostgreSQL muss laufen (docker compose up -d)
 * - Prisma Migration muss durchgelaufen sein (npx prisma migrate dev)
 */

import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcryptjs";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// ── Admin-Account Konfiguration ───────────────────
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "hello@tger.me";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme123";
const ADMIN_NAME = process.env.ADMIN_NAME || "Tristan Germer";

function ensureUrl(url?: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

function loadSeedData(filename: string) {
  const path = join(__dirname, "seed-data", filename);
  if (existsSync(path)) {
    return JSON.parse(readFileSync(path, "utf-8"));
  }
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function convertTgerData(data: any) {
  return {
    basics: {
      name: data.basics.name,
      label: data.basics.label || "",
      image: data.basics.image || "",
      birthdate: data.basics.birthdate,
      location: {
        address: data.basics.location?.address,
        postalCode: data.basics.location?.postalCode,
        city: data.basics.location?.city || "",
      },
      phone: data.basics.phone || "",
      email: data.basics.email || "",
      url: ensureUrl(data.basics.url),
      summary: data.basics.summary,
      profiles: (data.basics.profiles || []).map((p: { network: string; url: string; username?: string }) => ({
        network: p.network,
        username: p.username || p.url.split("/").pop() || "",
        url: ensureUrl(p.url),
      })),
    },
    work: (data.work || []).map((w: { name: string; position?: string[]; typeOfEmployment?: string; url?: string; location?: string; startDate: string; endDate?: string; summary?: string; highlights?: string[] }) => ({
      name: w.name,
      position: w.position?.join(", ") || w.typeOfEmployment || "",
      positions: w.position,
      typeOfEmployment: w.typeOfEmployment,
      url: ensureUrl(w.url),
      location: w.location,
      startDate: w.startDate,
      endDate: w.endDate || "",
      summary: w.summary || "",
      highlights: w.highlights || [],
    })),
    education: (data.education || []).map((e: { institution: string; url?: string; location?: string; area: string; studyType?: string; majorFieldOfStudy?: string; startDate: string; endDate?: string; score?: number | string; thesis?: { title?: string; fullTextUrl?: string; grade?: number | string } }) => ({
      institution: e.institution,
      url: ensureUrl(e.url),
      location: e.location,
      area: e.area,
      studyType: e.studyType || "",
      majorFieldOfStudy: e.majorFieldOfStudy,
      startDate: e.startDate,
      endDate: e.endDate || "",
      score: e.score !== undefined ? String(e.score) : "",
      courses: [],
      thesis: e.thesis,
    })),
    certificates: (data.certificates || []).map((c: { name: string; issuer: string; issuerUrl?: string; url?: string; location?: string; startDate?: string; endDate?: string; degree?: string }) => ({
      name: c.name,
      date: c.endDate || c.startDate || "",
      issuer: c.issuer,
      issuerUrl: c.issuerUrl,
      url: ensureUrl(c.url),
      location: c.location,
      startDate: c.startDate,
      endDate: c.endDate,
      degree: c.degree,
    })),
    skills: (data.skills || []).map((s: { name: string; keywords?: string[] }) => ({
      name: s.name,
      keywords: s.keywords || [],
    })),
    languages: (data.languages || []).map((l: { language: string; fluency?: string }) => ({
      language: l.language,
      fluency: l.fluency || "",
    })),
    interests: (data.interests || []).map((i: { name: string; keywords?: string[] }) => ({
      name: i.name,
      keywords: i.keywords || [],
    })),
    projects: (data.projects || []).map((p: { name: string; urls?: Array<{ network: string; url: string }>; highlights?: string[]; startDate?: string; endDate?: string }) => ({
      name: p.name,
      description: "",
      highlights: p.highlights || [],
      keywords: [],
      startDate: p.startDate || "",
      endDate: p.endDate || "",
      url: p.urls?.[0] ? ensureUrl(p.urls[0].url) : "",
      urls: p.urls?.map((u: { network: string; url: string }) => ({
        network: u.network,
        url: ensureUrl(u.url),
      })),
      roles: [],
      entity: "",
      type: "",
    })),
    references: (data.references || []).map((r: { name: string; reference?: string; company?: string; department?: string; position?: string; date?: string; email?: string; image?: string; profiles?: Array<{ network: string; url: string; username?: string }> }) => ({
      name: r.name,
      reference: r.reference || "",
      company: r.company,
      department: r.department,
      position: r.position,
      date: r.date,
      email: r.email,
      image: r.image,
      profiles: r.profiles?.map((p: { network: string; url: string; username?: string }) => ({
        network: p.network,
        username: p.username || "",
        url: ensureUrl(p.url),
      })),
    })),
  };
}

async function main() {
  console.log("Seed gestartet...\n");

  // 1. Admin-Account erstellen oder aktualisieren
  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

  const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: {
      name: ADMIN_NAME,
      role: "admin",
    },
    create: {
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log(`Admin-Account: ${admin.email} (ID: ${admin.id})`);
  console.log(`  Rolle: ${admin.role}`);
  console.log(`  Passwort: ${ADMIN_PASSWORD} (bitte sofort aendern!)\n`);

  // 2. CV-Daten importieren
  const seedDe = loadSeedData("cv_de.json");
  const seedEn = loadSeedData("cv_en.json");

  if (seedDe) {
    const cvDe = convertTgerData(seedDe);
    await prisma.cvData.upsert({
      where: { userId_lang: { userId: admin.id, lang: "de" } },
      update: { data: cvDe },
      create: { userId: admin.id, lang: "de", data: cvDe },
    });
    console.log("CV Deutsch importiert (aus seed-data/cv_de.json)");
  } else {
    console.log("Keine seed-data/cv_de.json gefunden, uebersprungen.");
    console.log("  Tipp: Exportiere deine tger.me CV-Daten als JSON:");
    console.log("  mkdir -p prisma/seed-data");
    console.log("  curl -o prisma/seed-data/cv_de.json <url>");
  }

  if (seedEn) {
    const cvEn = convertTgerData(seedEn);
    await prisma.cvData.upsert({
      where: { userId_lang: { userId: admin.id, lang: "en" } },
      update: { data: cvEn },
      create: { userId: admin.id, lang: "en", data: cvEn },
    });
    console.log("CV Englisch importiert (aus seed-data/cv_en.json)");
  } else {
    console.log("Keine seed-data/cv_en.json gefunden, uebersprungen.");
  }

  console.log("\nSeed abgeschlossen!");
}

main()
  .catch((e) => {
    console.error("Seed fehlgeschlagen:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
