import { z } from "zod";

// ── Unter-Schemas ────────────────────────────────

const profileSchema = z.object({
  network: z.string(),
  username: z.string(),
  url: z.string().url().optional(),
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
  birthdate: z.string().optional(),
  location: locationSchema,
  phone: z.string().optional().default(""),
  email: z.string().email("Ungueltige Email"),
  url: z.string().url().optional().or(z.literal("")),
  summary: z.string().optional(),
  profiles: z.array(profileSchema).optional().default([]),
});

const workSchema = z.object({
  name: z.string().min(1, "Firmenname ist erforderlich"),
  position: z.string().min(1, "Position ist erforderlich"),
  url: z.string().url().optional().or(z.literal("")),
  startDate: z.string(),
  endDate: z.string().optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()).optional().default([]),
});

const educationSchema = z.object({
  institution: z.string().min(1, "Institution ist erforderlich"),
  url: z.string().url().optional().or(z.literal("")),
  area: z.string(),
  studyType: z.string().optional(),
  startDate: z.string(),
  endDate: z.string().optional(),
  score: z.string().optional(),
  courses: z.array(z.string()).optional().default([]),
});

const certificateSchema = z.object({
  name: z.string().min(1, "Zertifikatsname ist erforderlich"),
  date: z.string().optional(),
  issuer: z.string().optional(),
  url: z.string().url().optional().or(z.literal("")),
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
  url: z.string().url().optional().or(z.literal("")),
  roles: z.array(z.string()).optional().default([]),
  entity: z.string().optional(),
  type: z.string().optional(),
});

const referenceSchema = z.object({
  name: z.string(),
  reference: z.string().optional(),
});

// ── Haupt-Schema: JSON Resume ────────────────────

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
