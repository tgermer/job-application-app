"use client";

import {
  STATUS_LABELS,
  STATUS_COLORS,
  type ApplicationStatus,
  type StatusHistoryEntry,
} from "@/schemas/status";
import { Badge } from "@/components/ui/badge";

interface StatusTimelineProps {
  history: StatusHistoryEntry[];
}

export function StatusTimeline({ history }: StatusTimelineProps) {
  if (!history || history.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">Keine Status-Historie</p>
    );
  }

  return (
    <div className="relative space-y-4 pl-6">
      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
      {history.map((entry, index) => (
        <div key={index} className="relative flex gap-3">
          <div
            className={`absolute left-[-17px] top-1 h-3 w-3 rounded-full border-2 border-background ${
              index === history.length - 1
                ? "bg-primary"
                : "bg-muted-foreground/30"
            }`}
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className={
                  STATUS_COLORS[entry.status as ApplicationStatus] || ""
                }
              >
                {STATUS_LABELS[entry.status as ApplicationStatus] ||
                  entry.status}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(entry.date).toLocaleDateString("de-DE", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
            {entry.info && (
              <p className="mt-1 text-sm text-muted-foreground">
                {entry.info}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
