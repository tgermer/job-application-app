"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const COMMON_LANGS = [
  { code: "de", label: "Deutsch" },
  { code: "en", label: "Englisch" },
  { code: "fr", label: "Franzoesisch" },
  { code: "es", label: "Spanisch" },
  { code: "it", label: "Italienisch" },
  { code: "pt", label: "Portugiesisch" },
  { code: "nl", label: "Niederlaendisch" },
  { code: "pl", label: "Polnisch" },
  { code: "tr", label: "Tuerkisch" },
];

export default function NewCvPage() {
  const router = useRouter();
  const [customLang, setCustomLang] = useState("");

  function selectLang(code: string) {
    router.push(`/cv/${code}`);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Neue CV-Sprache anlegen</h1>
        <p className="text-muted-foreground">
          Waehle die Sprache fuer deinen neuen Lebenslauf
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sprache waehlen</CardTitle>
          <CardDescription>
            Klicke auf eine Sprache oder gib einen eigenen Sprachcode ein
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2 sm:grid-cols-3">
            {COMMON_LANGS.map((lang) => (
              <Button
                key={lang.code}
                variant="outline"
                className="justify-start"
                onClick={() => selectLang(lang.code)}
              >
                <span className="mr-2 font-mono text-xs uppercase">
                  {lang.code}
                </span>
                {lang.label}
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="flex-1 space-y-2">
              <Label htmlFor="customLang">Eigener Sprachcode</Label>
              <Input
                id="customLang"
                value={customLang}
                onChange={(e) => setCustomLang(e.target.value.toLowerCase())}
                placeholder="z.B. ja, zh, ko"
                maxLength={5}
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={() => customLang && selectLang(customLang)}
                disabled={!customLang || customLang.length < 2}
              >
                Anlegen
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
