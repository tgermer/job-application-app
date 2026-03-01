"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { jsonResumeSchema, type JsonResume } from "@/schemas/cv";
import { BasicsSection } from "./sections/BasicsSection";
import { WorkSection } from "./sections/WorkSection";
import { EducationSection } from "./sections/EducationSection";
import { SkillsSection } from "./sections/SkillsSection";
import { LanguagesSection } from "./sections/LanguagesSection";
import { CertificatesSection } from "./sections/CertificatesSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { InterestsSection } from "./sections/InterestsSection";
import { ReferencesSection } from "./sections/ReferencesSection";
import { Save } from "lucide-react";

interface CvEditorProps {
  lang: string;
  initialData: JsonResume;
}

export function CvEditor({ lang, initialData }: CvEditorProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const methods = useForm<JsonResume>({
    resolver: zodResolver(jsonResumeSchema) as any,
    defaultValues: initialData,
  });

  async function onSubmit(data: JsonResume) {
    setSaving(true);
    setMessage("");

    const res = await fetch(`/api/cv/${lang}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    });

    if (res.ok) {
      setMessage("Gespeichert!");
      setTimeout(() => setMessage(""), 3000);
      router.refresh();
    } else {
      const err = await res.json();
      setMessage(`Fehler: ${err.error || "Unbekannt"}`);
    }

    setSaving(false);
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-lg border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">
              CV bearbeiten ({lang.toUpperCase()})
            </h2>
            {message && (
              <span
                className={`text-sm ${
                  message.startsWith("Fehler")
                    ? "text-destructive"
                    : "text-green-600"
                }`}
              >
                {message}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(`/cv/${lang}/preview`)}
            >
              Vorschau
            </Button>
            <Button type="submit" disabled={saving}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? "Speichert..." : "Speichern"}
            </Button>
          </div>
        </div>

        <BasicsSection />
        <WorkSection />
        <EducationSection />
        <CertificatesSection />
        <SkillsSection />
        <LanguagesSection />
        <InterestsSection />
        <ProjectsSection />
        <ReferencesSection />
      </form>
    </FormProvider>
  );
}
