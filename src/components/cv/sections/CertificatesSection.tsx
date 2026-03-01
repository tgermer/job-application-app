"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function CertificatesSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "certificates",
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Zertifikate</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ name: "", url: "" })}
        >
          <Plus className="mr-1 h-3 w-3" /> Zertifikat
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Noch keine Zertifikate hinzugefuegt.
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
                <Input {...register(`certificates.${index}.name`)} />
              </div>
              <div className="space-y-2">
                <Label>Aussteller</Label>
                <Input {...register(`certificates.${index}.issuer`)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Abschluss / Grad</Label>
                <Input
                  {...register(`certificates.${index}.degree`)}
                  placeholder="z.B. Nanodegree"
                />
              </div>
              <div className="space-y-2">
                <Label>Ort</Label>
                <Input
                  {...register(`certificates.${index}.location`)}
                  placeholder="z.B. Online"
                />
              </div>
              <div className="space-y-2">
                <Label>Aussteller-URL</Label>
                <Input
                  {...register(`certificates.${index}.issuerUrl`)}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Von</Label>
                <Input {...register(`certificates.${index}.startDate`)} type="date" />
              </div>
              <div className="space-y-2">
                <Label>Bis</Label>
                <Input {...register(`certificates.${index}.endDate`)} type="date" />
              </div>
              <div className="space-y-2">
                <Label>Zertifikats-URL</Label>
                <Input {...register(`certificates.${index}.url`)} placeholder="https://..." />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
