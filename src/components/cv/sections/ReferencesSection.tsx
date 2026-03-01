"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function ReferencesSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "references",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Referenzen</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ name: "" })}
        >
          <Plus className="mr-1 h-3 w-3" /> Referenz
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Referenzen hinzugefuegt.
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
                <Input {...register(`references.${index}.name`)} />
              </div>
              <div className="space-y-2">
                <Label>Unternehmen</Label>
                <Input {...register(`references.${index}.company`)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Position</Label>
                <Input {...register(`references.${index}.position`)} />
              </div>
              <div className="space-y-2">
                <Label>Abteilung</Label>
                <Input {...register(`references.${index}.department`)} />
              </div>
              <div className="space-y-2">
                <Label>E-Mail</Label>
                <Input {...register(`references.${index}.email`)} type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Empfehlungstext</Label>
              <textarea
                {...register(`references.${index}.reference`)}
                rows={2}
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
