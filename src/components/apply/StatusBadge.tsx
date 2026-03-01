import { Badge } from "@/components/ui/badge";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  type ApplicationStatus,
} from "@/schemas/status";

interface StatusBadgeProps {
  status: string;
  size?: "sm" | "default";
}

export function StatusBadge({ status, size = "default" }: StatusBadgeProps) {
  const label = STATUS_LABELS[status as ApplicationStatus] || status;
  const color = STATUS_COLORS[status as ApplicationStatus] || "bg-gray-100 text-gray-800";

  return (
    <Badge
      variant="secondary"
      className={`${color} ${size === "sm" ? "text-xs px-1.5 py-0" : ""}`}
    >
      {label}
    </Badge>
  );
}
