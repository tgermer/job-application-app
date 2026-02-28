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
          <div key={field.id} className="space-y-3 rounded-lg border p-4">
            <div className="flex justify-end">
              <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Institution *</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.institution`)} />
              </div>
              <div className="space-y-2">
                <Label>Fachbereich</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.area`)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Abschluss</Label>
                <Input
                  {...useFormContext<JsonResume>().register(`education.${index}.studyType`)}
                  placeholder="z.B. Bachelor, Master"
                />
              </div>
              <div className="space-y-2">
                <Label>Von</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.startDate`)} type="date" />
              </div>
              <div className="space-y-2">
                <Label>Bis</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.endDate`)} type="date" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Note</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.score`)} placeholder="z.B. 1.5" />
              </div>
              <div className="space-y-2">
                <Label>URL</Label>
                <Input {...useFormContext<JsonResume>().register(`education.${index}.url`)} placeholder="https://..." />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
