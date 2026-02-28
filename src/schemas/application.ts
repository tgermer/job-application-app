import { z } from "zod";

export const createApplicationSchema = z.object({
  company: z.string().min(1, "Firma ist erforderlich"),
  position: z.string().optional(),
  lang: z.string().min(2).max(5).default("de"),
  date: z.string(),
  initiative: z.boolean().default(false),
  signature: z.boolean().default(false),
  salutation: z.string().optional(),
  jobUrl: z.string().url().optional().or(z.literal("")),
  contact: z.string().optional(),
  companyAddress: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  salary: z.string().optional(),
  source: z.string().optional(),
  location: z.string().optional(),
  notes: z.string().optional(),
  coverLetter: z.string().optional(),
});

export const updateApplicationSchema = createApplicationSchema.partial();

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>;
