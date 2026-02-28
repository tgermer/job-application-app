import { z } from "zod";

export const APPLICATION_STATUSES = [
  "beworben",
  "bestaetigung",
  "interview",
  "zweitgespraech",
  "aufgabe",
  "verhandlung",
  "zusage",
  "absage",
  "zurueckgezogen",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  beworben: "Beworben",
  bestaetigung: "Eingangsbestaetigung",
  interview: "Interview",
  zweitgespraech: "Zweitgespraech",
  aufgabe: "Aufgabe/Case Study",
  verhandlung: "Verhandlung",
  zusage: "Zusage",
  absage: "Absage",
  zurueckgezogen: "Zurueckgezogen",
};

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  beworben: "bg-blue-100 text-blue-800",
  bestaetigung: "bg-sky-100 text-sky-800",
  interview: "bg-amber-100 text-amber-800",
  zweitgespraech: "bg-orange-100 text-orange-800",
  aufgabe: "bg-purple-100 text-purple-800",
  verhandlung: "bg-indigo-100 text-indigo-800",
  zusage: "bg-green-100 text-green-800",
  absage: "bg-red-100 text-red-800",
  zurueckgezogen: "bg-gray-100 text-gray-800",
};

export const TERMINAL_STATUSES: ApplicationStatus[] = [
  "zusage",
  "absage",
  "zurueckgezogen",
];

export const statusHistoryEntrySchema = z.object({
  status: z.enum(APPLICATION_STATUSES),
  date: z.string(),
  info: z.string().optional(),
});

export type StatusHistoryEntry = z.infer<typeof statusHistoryEntrySchema>;

export const statusUpdateSchema = z.object({
  status: z.enum(APPLICATION_STATUSES),
  info: z.string().optional(),
});
