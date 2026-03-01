"use client";

import { useFieldArray, useFormContext, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function InterestsSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "interests",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Interessen</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ name: "", keywords: [] })}
        >
          <Plus className="mr-1 h-3 w-3" /> Interesse
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Interessen hinzugefuegt.
          </p>
        )}
        {fields.map((field, index) => (
          <div key={field.id} className="space-y-2 rounded-lg border p-3">
            <div className="flex gap-2">
              <Input
                {...register(`interests.${index}.name`)}
                placeholder="Interesse (z.B. Technologie)"
                className="flex-1"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Controller
              control={control}
              name={`interests.${index}.keywords`}
              render={({ field }) => (
                <Input
                  value={(field.value || []).join(", ")}
                  onChange={(e) => {
                    const keywords = e.target.value.split(",").map((k) => k.trim());
                    field.onChange(keywords);
                  }}
                  placeholder="Keywords (kommagetrennt, z.B. Innovativ, Lernbereit)"
                  className="text-sm"
                />
              )}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
