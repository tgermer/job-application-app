"use client";

import { useFieldArray, useFormContext, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function ProjectsSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "projects",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Projekte</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            append({
              name: "",
              description: "",
              highlights: [],
              keywords: [],
              url: "",
              roles: [],
            })
          }
        >
          <Plus className="mr-1 h-3 w-3" /> Projekt
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Projekte hinzugefuegt.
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
                <Label>Name *</Label>
                <Input {...register(`projects.${index}.name`)} />
              </div>
              <div className="space-y-2">
                <Label>URL</Label>
                <Input {...register(`projects.${index}.url`)} placeholder="https://..." />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Beschreibung</Label>
              <textarea
                {...register(`projects.${index}.description`)}
                rows={2}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Typ</Label>
                <Input {...register(`projects.${index}.type`)} placeholder="z.B. Open Source" />
              </div>
              <div className="space-y-2">
                <Label>Von</Label>
                <Input {...register(`projects.${index}.startDate`)} type="date" />
              </div>
              <div className="space-y-2">
                <Label>Bis</Label>
                <Input {...register(`projects.${index}.endDate`)} type="date" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Highlights (eins pro Zeile)</Label>
              <Controller
                control={control}
                name={`projects.${index}.highlights`}
                render={({ field }) => (
                  <textarea
                    value={(field.value || []).join("\n")}
                    onChange={(e) => {
                      const lines = e.target.value.split("\n");
                      field.onChange(lines);
                    }}
                    rows={3}
                    placeholder={"Web-App mit React\nCI/CD Pipeline aufgesetzt"}
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                )}
              />
            </div>
            <div className="space-y-2">
              <Label>Keywords (kommagetrennt)</Label>
              <Controller
                control={control}
                name={`projects.${index}.keywords`}
                render={({ field }) => (
                  <Input
                    value={(field.value || []).join(", ")}
                    onChange={(e) => {
                      const keywords = e.target.value.split(",").map((k) => k.trim());
                      field.onChange(keywords);
                    }}
                    placeholder="React, TypeScript, Node.js"
                  />
                )}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
