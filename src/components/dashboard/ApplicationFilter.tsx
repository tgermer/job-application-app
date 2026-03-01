"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X, ArrowUpDown } from "lucide-react";
import {
  STATUS_LABELS,
  type ApplicationStatus,
} from "@/schemas/status";

const ALL_STATUSES: ApplicationStatus[] = [
  "beworben",
  "bestaetigung",
  "interview",
  "zweitgespraech",
  "aufgabe",
  "verhandlung",
  "zusage",
  "absage",
  "zurueckgezogen",
];

const SORT_OPTIONS = [
  { value: "date-desc", label: "Neueste zuerst" },
  { value: "date-asc", label: "Aelteste zuerst" },
  { value: "company-asc", label: "Firma A-Z" },
  { value: "company-desc", label: "Firma Z-A" },
  { value: "status", label: "Status" },
];

export function ApplicationFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("q") || "";
  const statusFilter = searchParams.get("status") || "";
  const sort = searchParams.get("sort") || "date-desc";

  function updateParams(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/dashboard?${params.toString()}`);
  }

  function clearFilters() {
    router.push("/dashboard");
  }

  const hasFilters = search || statusFilter || sort !== "date-desc";

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Firma oder Position suchen..."
            className="pl-9"
            defaultValue={search}
            onChange={(e) => {
              const value = e.target.value;
              const timeout = setTimeout(() => updateParams("q", value), 300);
              return () => clearTimeout(timeout);
            }}
          />
        </div>
        <select
          value={sort}
          onChange={(e) => updateParams("sort", e.target.value)}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {hasFilters && (
          <Button variant="ghost" size="icon" onClick={clearFilters}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex flex-wrap gap-1">
        <Button
          variant={!statusFilter ? "secondary" : "ghost"}
          size="sm"
          className="h-7 text-xs"
          onClick={() => updateParams("status", "")}
        >
          Alle
        </Button>
        {ALL_STATUSES.map((status) => (
          <Button
            key={status}
            variant={statusFilter === status ? "secondary" : "ghost"}
            size="sm"
            className="h-7 text-xs"
            onClick={() =>
              updateParams("status", statusFilter === status ? "" : status)
            }
          >
            {STATUS_LABELS[status]}
          </Button>
        ))}
      </div>
    </div>
  );
}
