"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, FileText, Loader2 } from "lucide-react";

interface PdfDownloadProps {
  slug: string;
  hasCoverLetter: boolean;
}

export function PdfDownload({ slug, hasCoverLetter }: PdfDownloadProps) {
  const [generating, setGenerating] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleGenerate(type: "cv" | "letter" | "both") {
    setGenerating(type);
    setError("");

    try {
      const res = await fetch(`/api/applications/${slug}/pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });

      if (!res.ok) {
        const err = await res.json();
        setError(err.error || "PDF-Generierung fehlgeschlagen");
        return;
      }

      const data = await res.json();

      // Download-Links oeffnen
      if (data.cvPdfUrl) {
        window.open(data.cvPdfUrl, "_blank");
      }
      if (data.letterPdfUrl) {
        window.open(data.letterPdfUrl, "_blank");
      }
    } catch {
      setError("Netzwerkfehler bei PDF-Generierung");
    } finally {
      setGenerating(null);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleGenerate("cv")}
          disabled={generating !== null}
        >
          {generating === "cv" ? (
            <Loader2 className="mr-1 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-1 h-4 w-4" />
          )}
          CV als PDF
        </Button>

        {hasCoverLetter && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleGenerate("letter")}
            disabled={generating !== null}
          >
            {generating === "letter" ? (
              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
            ) : (
              <FileText className="mr-1 h-4 w-4" />
            )}
            Anschreiben PDF
          </Button>
        )}

        {hasCoverLetter && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleGenerate("both")}
            disabled={generating !== null}
          >
            {generating === "both" ? (
              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-1 h-4 w-4" />
            )}
            Komplett-PDF
          </Button>
        )}
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <p className="text-xs text-muted-foreground">
        PDFs werden serverseitig generiert und in MinIO gespeichert.
      </p>
    </div>
  );
}
