import { z } from "zod";

// ── Unter-Schemas ────────────────────────────────
// JSON Resume Standard erweitert um [Custom]-Felder aus tger.me

const profileSchema = z.object({
  network: z.string(),
  username: z.string().optional().default(""),
  url: z.string().optional().default(""),
});

const locationSchema = z.object({
  address: z.string().optional(),
  postalCode: z.string().optional(),
  city: z.string(),
  countryCode: z.string().optional(),
  region: z.string().optional(),
});

const basicsSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  label: z.string().optional().default(""),
  image: z.string().optional(),
  birthdate: z.string().optional(),             // [Custom] Geburtsdatum
  location: locationSchema,
  phone: z.string().optional().default(""),
  email: z.string().email("Ungueltige Email"),
  url: z.string().optional().default(""),
  summary: z.string().optional(),
  profiles: z.array(profileSchema).optional().default([]),
});

const workSchema = z.object({
  name: z.string().min(1, "Firmenname ist erforderlich"),
  position: z.string().optional().default(""),     // [JR] als String (konvertiert aus Array)
  positions: z.array(z.string()).optional(),        // [Custom] mehrere Jobtitel
  typeOfEmployment: z.string().optional(),          // [Custom] Beschaeftigungsart
  url: z.string().optional().default(""),
  location: z.string().optional(),                  // [Custom] Arbeitsort als String
  startDate: z.string(),
  endDate: z.string().optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()).optional().default([]),
});

const thesisSchema = z.object({
  title: z.string().optional(),
  fullTextUrl: z.string().optional(),
  grade: z.union([z.number(), z.string()]).optional(),
});

const educationSchema = z.object({
  institution: z.string().min(1, "Institution ist erforderlich"),
  url: z.string().optional().default(""),
  location: z.string().optional(),                   // [Custom] Standort
  area: z.string(),
  studyType: z.string().optional(),
  majorFieldOfStudy: z.string().optional(),          // [Custom] Schwerpunkt
  startDate: z.string(),
  endDate: z.string().optional(),
  score: z.union([z.string(), z.number()]).optional(),
  courses: z.array(z.string()).optional().default([]),
  thesis: thesisSchema.optional(),                   // [Custom] Abschlussarbeit
});

const certificateSchema = z.object({
  name: z.string().min(1, "Zertifikatsname ist erforderlich"),
  date: z.string().optional(),
  issuer: z.string().optional(),
  issuerUrl: z.string().optional(),                  // [Custom] Website des Ausstellers
  url: z.string().optional().default(""),
  location: z.string().optional(),                   // [Custom] Ort
  startDate: z.string().optional(),                  // [Custom] Startdatum
  endDate: z.string().optional(),                    // [Custom] Enddatum
  degree: z.string().optional(),                     // [Custom] Abschlussbezeichnung
});

const skillSchema = z.object({
  name: z.string().min(1, "Skill-Name ist erforderlich"),
  level: z.string().optional(),
  keywords: z.array(z.string()).optional().default([]),
});

const languageSchema = z.object({
  language: z.string().min(1, "Sprache ist erforderlich"),
  fluency: z.string().optional(),
});

const interestSchema = z.object({
  name: z.string(),
  keywords: z.array(z.string()).optional().default([]),
});

const projectSchema = z.object({
  name: z.string().min(1, "Projektname ist erforderlich"),
  description: z.string().optional(),
  highlights: z.array(z.string()).optional().default([]),
  keywords: z.array(z.string()).optional().default([]),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  url: z.string().optional().default(""),
  urls: z.array(profileSchema).optional(),           // [Custom] mehrere Links
  roles: z.array(z.string()).optional().default([]),
  entity: z.string().optional(),
  type: z.string().optional(),
});

const referenceSchema = z.object({
  name: z.string(),
  reference: z.string().optional(),
  company: z.string().optional(),                    // [Custom] Unternehmen
  department: z.string().optional(),                 // [Custom] Abteilung
  position: z.string().optional(),                   // [Custom] Position
  date: z.string().optional(),                       // [Custom] Datum der Empfehlung
  email: z.string().optional(),                      // [Custom] E-Mail
  profiles: z.array(profileSchema).optional(),       // [Custom] Social Links
  image: z.string().optional(),                      // [Custom] Profilbild
});

// ── Haupt-Schema: JSON Resume (erweitert) ────────

export const jsonResumeSchema = z.object({
  basics: basicsSchema,
  work: z.array(workSchema).optional().default([]),
  education: z.array(educationSchema).optional().default([]),
  certificates: z.array(certificateSchema).optional().default([]),
  skills: z.array(skillSchema).optional().default([]),
  languages: z.array(languageSchema).optional().default([]),
  interests: z.array(interestSchema).optional().default([]),
  projects: z.array(projectSchema).optional().default([]),
  references: z.array(referenceSchema).optional().default([]),
});

export type JsonResume = z.infer<typeof jsonResumeSchema>;
export type Basics = z.infer<typeof basicsSchema>;
export type Work = z.infer<typeof workSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Certificate = z.infer<typeof certificateSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type Language = z.infer<typeof languageSchema>;
export type Interest = z.infer<typeof interestSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Reference = z.infer<typeof referenceSchema>;

// ── Leeres CV-Template ───────────────────────────

export const emptyCv: JsonResume = {
  basics: {
    name: "",
    label: "",
    image: "",
    location: { city: "" },
    phone: "",
    email: "",
    url: "",
    profiles: [],
  },
  work: [],
  education: [],
  certificates: [],
  skills: [],
  languages: [],
  interests: [],
  projects: [],
  references: [],
};
