import { Badge } from "@/components/ui/badge";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  STATUS_DOT_COLORS,
  type ApplicationStatus,
} from "@/schemas/status";

interface StatusBadgeProps {
  status: string;
  size?: "sm" | "default";
}

export function StatusBadge({ status, size = "default" }: StatusBadgeProps) {
  const label = STATUS_LABELS[status as ApplicationStatus] || status;
  const color = STATUS_COLORS[status as ApplicationStatus] || "bg-stone-100 text-stone-600";
  const dotColor = STATUS_DOT_COLORS[status as ApplicationStatus] || "bg-stone-400";

  return (
    <Badge
      variant="secondary"
      className={`${color} rounded-full font-medium ${size === "sm" ? "text-xs px-2 py-0" : "px-2.5 py-0.5"}`}
    >
      <span className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${dotColor}`} />
      {label}
    </Badge>
  );
}
