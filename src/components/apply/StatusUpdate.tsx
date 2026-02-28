"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  APPLICATION_STATUSES,
  STATUS_LABELS,
  type ApplicationStatus,
} from "@/schemas/status";

interface StatusUpdateProps {
  slug: string;
  currentStatus: string;
}

export function StatusUpdate({ slug, currentStatus }: StatusUpdateProps) {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpdate() {
    if (!selectedStatus) return;
    setLoading(true);

    const res = await fetch(`/api/applications/${slug}/status`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: selectedStatus, info: info || undefined }),
    });

    if (res.ok) {
      setSelectedStatus("");
      setInfo("");
      router.refresh();
    }

    setLoading(false);
  }

  return (
    <div className="space-y-3">
      <Label>Status aktualisieren</Label>
      <div className="flex flex-wrap gap-2">
        {APPLICATION_STATUSES.filter((s) => s !== currentStatus).map(
          (status) => (
            <Button
              key={status}
              type="button"
              variant={selectedStatus === status ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedStatus(status)}
            >
              {STATUS_LABELS[status as ApplicationStatus]}
            </Button>
          )
        )}
      </div>
      {selectedStatus && (
        <div className="space-y-2">
          <Input
            value={info}
            onChange={(e) => setInfo(e.target.value)}
            placeholder="Optionaler Kommentar..."
          />
          <Button onClick={handleUpdate} disabled={loading} size="sm">
            {loading ? "Wird aktualisiert..." : "Status setzen"}
          </Button>
        </div>
      )}
    </div>
  );
}
