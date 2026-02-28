"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface CvVersion {
  id: string;
  lang: string;
}

export default function NewApplicationPage() {
  const router = useRouter();
  const [cvVersions, setCvVersions] = useState<CvVersion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/cv")
      .then((res) => res.json())
      .then(setCvVersions);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const data = {
      company: formData.get("company"),
      position: formData.get("position") || undefined,
      lang: formData.get("lang") || "de",
      date: formData.get("date"),
      initiative: formData.get("initiative") === "on",
      jobUrl: formData.get("jobUrl") || undefined,
      contact: formData.get("contact") || undefined,
      contactEmail: formData.get("contactEmail") || undefined,
      companyAddress: formData.get("companyAddress") || undefined,
      salary: formData.get("salary") || undefined,
      source: formData.get("source") || undefined,
      location: formData.get("location") || undefined,
      notes: formData.get("notes") || undefined,
    };

    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      setError(result.error || "Fehler beim Erstellen");
      setLoading(false);
      return;
    }

    router.push(`/apply/${result.slug}`);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Neue Bewerbung</h1>
        <p className="text-muted-foreground">
          Lege eine neue Bewerbung an. Der aktuelle CV wird als Snapshot gespeichert.
        </p>
      </div>

      {cvVersions.length === 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4 text-sm text-amber-800">
            Du hast noch keinen Lebenslauf angelegt. Bitte erstelle zuerst einen
            CV unter &quot;Lebenslauf&quot;.
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Bewerbungsdetails</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company">Firma *</Label>
                <Input id="company" name="company" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" name="position" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Datum *</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  defaultValue={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lang">CV-Sprache</Label>
                <select
                  id="lang"
                  name="lang"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                  defaultValue="de"
                >
                  {cvVersions.length > 0 ? (
                    cvVersions.map((cv) => (
                      <option key={cv.lang} value={cv.lang}>
                        {cv.lang.toUpperCase()}
                      </option>
                    ))
                  ) : (
                    <option value="de">DE</option>
                  )}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact">Ansprechpartner</Label>
                <Input id="contact" name="contact" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Kontakt-Email</Label>
                <Input id="contactEmail" name="contactEmail" type="email" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobUrl">Stellenanzeige URL</Label>
              <Input id="jobUrl" name="jobUrl" type="url" placeholder="https://..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyAddress">Firmenadresse</Label>
              <Input id="companyAddress" name="companyAddress" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="salary">Gehalt</Label>
                <Input id="salary" name="salary" placeholder="z.B. 60.000 EUR" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Quelle</Label>
                <Input id="source" name="source" placeholder="z.B. LinkedIn" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Standort</Label>
                <Input id="location" name="location" placeholder="z.B. Berlin" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notizen</Label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="initiative"
                name="initiative"
                type="checkbox"
                className="h-4 w-4 rounded border-input"
              />
              <Label htmlFor="initiative">Initiativbewerbung</Label>
            </div>

            <div className="flex gap-2">
              <Button type="submit" disabled={loading || cvVersions.length === 0}>
                {loading ? "Wird erstellt..." : "Bewerbung anlegen"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Abbrechen
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
