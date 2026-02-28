import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlusCircle, FileText } from "lucide-react";
import { JsonResumeImport } from "@/components/cv/JsonResumeImport";
import type { JsonResume } from "@/schemas/cv";

const LANG_LABELS: Record<string, string> = {
  de: "Deutsch",
  en: "Englisch",
  fr: "Franzoesisch",
  es: "Spanisch",
  it: "Italienisch",
  pt: "Portugiesisch",
  nl: "Niederlaendisch",
  pl: "Polnisch",
  tr: "Tuerkisch",
};

export default async function CvOverviewPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const cvVersions = await prisma.cvData.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Lebenslauf</h1>
          <p className="text-muted-foreground">
            Verwalte deine CV-Daten in verschiedenen Sprachen
          </p>
        </div>
        <Link href="/cv/new">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Neue Sprache
          </Button>
        </Link>
      </div>

      {/* JSON Resume Import/Export */}
      <JsonResumeImport
        languages={cvVersions.map((cv) => ({ lang: cv.lang, id: cv.id }))}
      />

      {cvVersions.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="mb-4 text-muted-foreground">
              Noch kein Lebenslauf angelegt
            </p>
            <Link href="/cv/new">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Lebenslauf erstellen
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cvVersions.map((cv) => {
            const data = cv.data as unknown as JsonResume;
            return (
              <Link key={cv.id} href={`/cv/${cv.lang}`}>
                <Card className="transition-colors hover:bg-accent/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-xl uppercase">{cv.lang}</span>
                      <span className="text-base font-normal text-muted-foreground">
                        {LANG_LABELS[cv.lang] || cv.lang}
                      </span>
                    </CardTitle>
                    <CardDescription>
                      {data?.basics?.name || "Kein Name"}
                      {data?.basics?.label && ` – ${data.basics.label}`}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      Zuletzt bearbeitet:{" "}
                      {new Date(cv.updatedAt).toLocaleDateString("de-DE")}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
