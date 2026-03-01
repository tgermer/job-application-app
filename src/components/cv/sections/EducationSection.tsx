"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function EducationSection() {
  const { control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Ausbildung</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            append({
              institution: "",
              url: "",
              area: "",
              startDate: "",
              courses: [],
            })
          }
        >
          <Plus className="mr-1 h-3 w-3" /> Eintrag
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Ausbildung hinzugefuegt.
          </p>
        )}
        {fields.map((field, index) => (
          <EducationEntry key={field.id} index={index} onRemove={() => remove(index)} />
        ))}
      </CardContent>
    </Card>
  );
}

function EducationEntry({ index, onRemove }: { index: number; onRemove: () => void }) {
  const { register } = useFormContext<JsonResume>();

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex justify-end">
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Institution *</Label>
          <Input {...register(`education.${index}.institution`)} />
        </div>
        <div className="space-y-2">
          <Label>Fachbereich</Label>
          <Input {...register(`education.${index}.area`)} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Abschluss</Label>
          <Input
            {...register(`education.${index}.studyType`)}
            placeholder="z.B. Bachelor, Master"
          />
        </div>
        <div className="space-y-2">
          <Label>Schwerpunkt</Label>
          <Input
            {...register(`education.${index}.majorFieldOfStudy`)}
            placeholder="z.B. Projektmanagement"
          />
        </div>
        <div className="space-y-2">
          <Label>Standort</Label>
          <Input
            {...register(`education.${index}.location`)}
            placeholder="z.B. Muenchen"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Von</Label>
          <Input {...register(`education.${index}.startDate`)} type="date" />
        </div>
        <div className="space-y-2">
          <Label>Bis</Label>
          <Input {...register(`education.${index}.endDate`)} type="date" />
        </div>
        <div className="space-y-2">
          <Label>Note</Label>
          <Input {...register(`education.${index}.score`)} placeholder="z.B. 1.5" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>URL</Label>
          <Input {...register(`education.${index}.url`)} placeholder="https://..." />
        </div>
      </div>

      {/* Thesis */}
      <div className="rounded-md border border-dashed p-3 space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Abschlussarbeit (optional)
        </Label>
        <div className="space-y-2">
          <Label>Titel</Label>
          <Input {...register(`education.${index}.thesis.title`)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Note</Label>
            <Input
              {...register(`education.${index}.thesis.grade`)}
              placeholder="z.B. 1.7"
            />
          </div>
          <div className="space-y-2">
            <Label>Volltext-URL</Label>
            <Input
              {...register(`education.${index}.thesis.fullTextUrl`)}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
