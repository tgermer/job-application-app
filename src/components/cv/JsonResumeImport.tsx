"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Upload, Download } from "lucide-react";

interface JsonResumeImportProps {
  /** Existing language versions to show export options */
  languages: Array<{ lang: string; id: string }>;
}

export function JsonResumeImport({ languages }: JsonResumeImportProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setError("");
    setSuccess("");

    try {
      const text = await file.text();
      const jsonData = JSON.parse(text);

      // Sprache bestimmen: aus Dateiname oder "de" als Default
      let lang = "de";
      const match = file.name.match(/[-_]([a-z]{2})\./i);
      if (match) lang = match[1].toLowerCase();

      // Format erkennen
      let format = "jsonresume";

      if (jsonData._meta && jsonData.cvVersions) {
        // DSGVO-Export-Format: erste CV-Version nehmen
        if (jsonData.cvVersions.length > 0) {
          const res = await fetch("/api/cv/import", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              lang: jsonData.cvVersions[0].lang,
              data: jsonData.cvVersions[0].data,
              format: "jsonresume",
            }),
          });
          if (res.ok) {
            setSuccess(`CV (${jsonData.cvVersions[0].lang.toUpperCase()}) erfolgreich importiert!`);
            router.refresh();
            setTimeout(() => setSuccess(""), 3000);
          } else {
            const err = await res.json();
            setError(err.error || "Import fehlgeschlagen");
          }
          return;
        }
      }

      // tger.me-Format erkennen: hat typeOfEmployment in work oder position als Array
      if (
        jsonData.work?.[0]?.typeOfEmployment !== undefined ||
        Array.isArray(jsonData.work?.[0]?.position)
      ) {
        format = "tger";
      }

      // Import via API (konvertiert bei Bedarf)
      const res = await fetch("/api/cv/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, data: jsonData, format }),
      });

      if (res.ok) {
        setSuccess(`CV (${lang.toUpperCase()}) erfolgreich importiert!`);
        router.refresh();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        const err = await res.json();
        setError(err.error || "Import fehlgeschlagen");
      }
    } catch {
      setError("Ungueltige JSON-Datei");
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleExport(lang: string) {
    const res = await fetch(`/api/cv/${lang}`);
    if (!res.ok) return;

    const data = await res.json();
    const blob = new Blob([JSON.stringify(data.data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `json-resume-${lang}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={importing}
        >
          <Upload className="mr-1 h-4 w-4" />
          {importing ? "Importiert..." : "CV importieren (JSON)"}
        </Button>

        {languages.map((cv) => (
          <Button
            key={cv.id}
            variant="ghost"
            size="sm"
            onClick={() => handleExport(cv.lang)}
          >
            <Download className="mr-1 h-3 w-3" />
            {cv.lang.toUpperCase()} exportieren
          </Button>
        ))}
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleImport}
      />
    </div>
  );
}
