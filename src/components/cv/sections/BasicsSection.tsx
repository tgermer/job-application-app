"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export function BasicsSection() {
  const { register } = useFormContext<JsonResume>();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Persoenliche Daten</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="basics.name">Name *</Label>
            <Input {...register("basics.name")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="basics.label">Titel / Tagline</Label>
            <Input
              {...register("basics.label")}
              placeholder="z.B. Senior Frontend Developer"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="basics.email">Email *</Label>
            <Input {...register("basics.email")} type="email" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="basics.phone">Telefon</Label>
            <Input {...register("basics.phone")} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="basics.birthdate">Geburtsdatum</Label>
            <Input {...register("basics.birthdate")} type="date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="basics.url">Website</Label>
            <Input {...register("basics.url")} placeholder="https://..." />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="basics.location.city">Stadt *</Label>
            <Input {...register("basics.location.city")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="basics.location.postalCode">PLZ</Label>
            <Input {...register("basics.location.postalCode")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="basics.location.countryCode">Land</Label>
            <Input
              {...register("basics.location.countryCode")}
              placeholder="DE"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="basics.location.address">Adresse</Label>
          <Input {...register("basics.location.address")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="basics.summary">Zusammenfassung</Label>
          <textarea
            {...register("basics.summary")}
            rows={4}
            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <ProfilesSubSection />
      </CardContent>
    </Card>
  );
}

function ProfilesSubSection() {
  const { register, control } = useFormContext<JsonResume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "basics.profiles",
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label>Profile / Links</Label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ network: "", username: "", url: "" })}
        >
          <Plus className="mr-1 h-3 w-3" /> Profil
        </Button>
      </div>
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-2">
          <Input
            {...register(`basics.profiles.${index}.network`)}
            placeholder="Netzwerk (z.B. LinkedIn)"
            className="flex-1"
          />
          <Input
            {...register(`basics.profiles.${index}.username`)}
            placeholder="Username"
            className="flex-1"
          />
          <Input
            {...register(`basics.profiles.${index}.url`)}
            placeholder="URL"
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
    </div>
  );
}
