"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CoverLetterEditor } from "@/components/apply/CoverLetterEditor";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

interface ApplicationData {
  company: string;
  position: string | null;
  date: string;
  initiative: boolean;
  jobUrl: string | null;
  contact: string | null;
  contactEmail: string | null;
  companyAddress: string | null;
  salary: string | null;
  source: string | null;
  location: string | null;
  notes: string | null;
  salutation: string | null;
  coverLetter: string | null;
}

export default function EditApplicationPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const [data, setData] = useState<ApplicationData | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/applications/${slug}`)
      .then((res) => res.json())
      .then((d) => {
        setData({
          company: d.company,
          position: d.position,
          date: d.date?.split("T")[0] || "",
          initiative: d.initiative,
          jobUrl: d.jobUrl,
          contact: d.contact,
          contactEmail: d.contactEmail,
          companyAddress: d.companyAddress,
          salary: d.salary,
          source: d.source,
          location: d.location,
          notes: d.notes,
          salutation: d.salutation,
          coverLetter: d.coverLetter,
        });
        setCoverLetter(d.coverLetter || "");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    const body = {
      company: formData.get("company"),
      position: formData.get("position") || undefined,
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
      salutation: formData.get("salutation") || undefined,
      coverLetter: coverLetter || undefined,
    };

    const res = await fetch(`/api/applications/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push(`/apply/${slug}`);
      router.refresh();
    } else {
      const err = await res.json();
      setError(err.error || "Fehler beim Speichern");
    }
    setSaving(false);
  }

  if (loading || !data) {
    return <p className="text-muted-foreground">Laden...</p>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-2">
        <Link href={`/apply/${slug}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">Bewerbung bearbeiten</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company">Firma *</Label>
                <Input id="company" name="company" defaultValue={data.company} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" name="position" defaultValue={data.position || ""} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Datum *</Label>
              <Input id="date" name="date" type="date" defaultValue={data.date} required />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact">Ansprechpartner</Label>
                <Input id="contact" name="contact" defaultValue={data.contact || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Kontakt-Email</Label>
                <Input id="contactEmail" name="contactEmail" type="email" defaultValue={data.contactEmail || ""} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobUrl">Stellenanzeige URL</Label>
              <Input id="jobUrl" name="jobUrl" type="url" defaultValue={data.jobUrl || ""} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyAddress">Firmenadresse</Label>
              <Input id="companyAddress" name="companyAddress" defaultValue={data.companyAddress || ""} />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="salary">Gehalt</Label>
                <Input id="salary" name="salary" defaultValue={data.salary || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Quelle</Label>
                <Input id="source" name="source" defaultValue={data.source || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Standort</Label>
                <Input id="location" name="location" defaultValue={data.location || ""} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notizen</Label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                defaultValue={data.notes || ""}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="initiative"
                name="initiative"
                type="checkbox"
                defaultChecked={data.initiative}
                className="h-4 w-4 rounded border-input"
              />
              <Label htmlFor="initiative">Initiativbewerbung</Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Anschreiben</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="salutation">Anrede</Label>
              <Input
                id="salutation"
                name="salutation"
                defaultValue={data.salutation || ""}
                placeholder="z.B. Sehr geehrte Frau Mueller,"
              />
            </div>
            <CoverLetterEditor
              content={coverLetter}
              onChange={setCoverLetter}
            />
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button type="submit" disabled={saving}>
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Speichert..." : "Speichern"}
          </Button>
          <Link href={`/apply/${slug}`}>
            <Button type="button" variant="outline">
              Abbrechen
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
