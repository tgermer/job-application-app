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
  beworben: "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300",
  bestaetigung: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300",
  interview: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  zweitgespraech: "bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
  aufgabe: "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300",
  verhandlung: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",
  zusage: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  absage: "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  zurueckgezogen: "bg-stone-100 text-stone-600 dark:bg-stone-800/40 dark:text-stone-400",
};

export const STATUS_DOT_COLORS: Record<ApplicationStatus, string> = {
  beworben: "bg-sky-500",
  bestaetigung: "bg-cyan-500",
  interview: "bg-amber-500",
  zweitgespraech: "bg-orange-500",
  aufgabe: "bg-violet-500",
  verhandlung: "bg-indigo-500",
  zusage: "bg-emerald-500",
  absage: "bg-rose-500",
  zurueckgezogen: "bg-stone-400",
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
