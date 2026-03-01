/**
 * Konvertiert CV-Daten vom tger.me-Format in das erweiterte JSON Resume Schema.
 *
 * Die Custom-Felder (typeOfEmployment, thesis, majorFieldOfStudy, etc.)
 * werden direkt beibehalten, da unser Schema diese nativ unterstuetzt.
 */

import type { JsonResume } from "@/schemas/cv";

// tger.me Eingabe-Typen (lose fuer Import-Flexibilitaet)
interface TgerWork {
  name: string;
  location?: string;
  typeOfEmployment?: string;
  position?: string[];
  url?: string;
  summary?: string;
  highlights?: string[];
  startDate: string;
  endDate?: string;
}

interface TgerEducation {
  institution: string;
  url?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  area: string;
  studyType?: string;
  majorFieldOfStudy?: string;
  score?: number | string;
  thesis?: {
    title?: string;
    fullTextUrl?: string;
    grade?: number | string;
  };
}

interface TgerCertificate {
  issuer: string;
  issuerUrl?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  name: string;
  degree?: string;
  url?: string;
}

interface TgerProject {
  name: string;
  urls?: Array<{ network: string; url: string }>;
  highlights?: string[];
  startDate?: string;
  endDate?: string;
}

interface TgerReference {
  name: string;
  company?: string;
  department?: string;
  position?: string;
  date?: string;
  email?: string;
  image?: string;
  profiles?: Array<{ network: string; url: string; username?: string }>;
  reference?: string;
}

interface TgerCvData {
  basics: {
    name: string;
    label?: string;
    image?: string;
    birthdate?: string;
    location?: { address?: string; postalCode?: string; city?: string };
    phone?: string;
    email?: string;
    url?: string;
    summary?: string;
    profiles?: Array<{ network: string; url: string; username?: string }>;
  };
  work?: TgerWork[];
  education?: TgerEducation[];
  certificates?: TgerCertificate[];
  skills?: Array<{ name: string; keywords?: string[] }>;
  languages?: Array<{ language: string; fluency?: string }>;
  interests?: Array<{ name: string; keywords?: string[] }>;
  projects?: TgerProject[];
  references?: TgerReference[];
}

function ensureUrl(url?: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
}

export function convertTgerToJsonResume(data: TgerCvData): JsonResume {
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
      profiles: (data.basics.profiles || []).map((p) => ({
        network: p.network,
        username: p.username || p.url.split("/").pop() || "",
        url: ensureUrl(p.url),
      })),
    },

    work: (data.work || []).map((w) => ({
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

    education: (data.education || []).map((e) => ({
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

    certificates: (data.certificates || []).map((c) => ({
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

    skills: (data.skills || []).map((s) => ({
      name: s.name,
      keywords: s.keywords || [],
    })),

    languages: (data.languages || []).map((l) => ({
      language: l.language,
      fluency: l.fluency || "",
    })),

    interests: (data.interests || []).map((i) => ({
      name: i.name,
      keywords: i.keywords || [],
    })),

    projects: (data.projects || []).map((p) => ({
      name: p.name,
      description: "",
      highlights: p.highlights || [],
      keywords: [],
      startDate: p.startDate || "",
      endDate: p.endDate || "",
      url: p.urls?.[0] ? ensureUrl(p.urls[0].url) : "",
      urls: p.urls?.map((u) => ({
        network: u.network,
        username: "",
        url: ensureUrl(u.url),
      })),
      roles: [],
      entity: "",
      type: "",
    })),

    references: (data.references || []).map((r) => ({
      name: r.name,
      reference: r.reference || "",
      company: r.company,
      department: r.department,
      position: r.position,
      date: r.date,
      email: r.email,
      image: r.image,
      profiles: r.profiles?.map((p) => ({
        network: p.network,
        username: p.username || "",
        url: ensureUrl(p.url),
      })),
    })),
  };
}
