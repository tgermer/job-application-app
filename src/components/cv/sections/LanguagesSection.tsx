"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function LanguagesSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "languages",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Sprachen</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ language: "", fluency: "" })}
        >
          <Plus className="mr-1 h-3 w-3" /> Sprache
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Sprachen hinzugefuegt.
          </p>
        )}
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2">
            <Input
              {...register(`languages.${index}.language`)}
              placeholder="Sprache"
              className="flex-1"
            />
            <Input
              {...register(`languages.${index}.fluency`)}
              placeholder="Niveau (z.B. Muttersprache, B2)"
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
        ))}
      </CardContent>
    </Card>
  );
}
