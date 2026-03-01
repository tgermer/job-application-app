"use client";

import { useFieldArray, useFormContext, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, GripVertical } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function WorkSection() {
  const { control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "work",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Berufserfahrung</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            append({
              name: "",
              position: "",
              url: "",
              startDate: "",
              highlights: [],
            })
          }
        >
          <Plus className="mr-1 h-3 w-3" /> Eintrag
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Berufserfahrung hinzugefuegt.
          </p>
        )}
        {fields.map((field, index) => (
          <WorkEntry key={field.id} index={index} onRemove={() => remove(index)} />
        ))}
      </CardContent>
    </Card>
  );
}

function WorkEntry({ index, onRemove }: { index: number; onRemove: () => void }) {
  const { register, control } = useFormContext<JsonResume>();

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex items-start justify-between">
        <GripVertical className="mt-1 h-4 w-4 text-muted-foreground" />
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Firma *</Label>
          <Input {...register(`work.${index}.name`)} />
        </div>
        <div className="space-y-2">
          <Label>Position</Label>
          <Input {...register(`work.${index}.position`)} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Beschaeftigungsart</Label>
          <Input
            {...register(`work.${index}.typeOfEmployment`)}
            placeholder="z.B. Angestellt, Freiberuflich"
          />
        </div>
        <div className="space-y-2">
          <Label>Arbeitsort</Label>
          <Input
            {...register(`work.${index}.location`)}
            placeholder="z.B. Muenchen"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Von</Label>
          <Input {...register(`work.${index}.startDate`)} type="date" />
        </div>
        <div className="space-y-2">
          <Label>Bis (leer = aktuell)</Label>
          <Input {...register(`work.${index}.endDate`)} type="date" />
        </div>
        <div className="space-y-2">
          <Label>URL</Label>
          <Input {...register(`work.${index}.url`)} placeholder="https://..." />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Beschreibung</Label>
        <textarea
          {...register(`work.${index}.summary`)}
          rows={2}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>
      <div className="space-y-2">
        <Label>Highlights (eins pro Zeile)</Label>
        <Controller
          control={control}
          name={`work.${index}.highlights`}
          render={({ field }) => (
            <textarea
              value={(field.value || []).join("\n")}
              onChange={(e) => {
                const lines = e.target.value.split("\n");
                field.onChange(lines);
              }}
              rows={3}
              placeholder={"Team von 5 geleitet\nUmsatz um 20% gesteigert"}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          )}
        />
      </div>
    </div>
  );
}
