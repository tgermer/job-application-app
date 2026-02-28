import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { CvPreview } from "@/components/cv/CvPreview";
import { Badge } from "@/components/ui/badge";
import type { JsonResume } from "@/schemas/cv";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ publicSlug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { publicSlug } = await params;
  const application = await prisma.application.findFirst({
    where: { publicSlug, isPublic: true, deletedAt: null },
  });

  if (!application) return { title: "Nicht gefunden" };

  const cv = application.cvSnapshot as unknown as JsonResume;
  return {
    title: `${cv?.basics?.name || "Bewerbung"} – ${application.company}`,
    description: cv?.basics?.label || `Bewerbung bei ${application.company}`,
  };
}

export default async function PublicSharePage({ params }: Props) {
  const { publicSlug } = await params;

  const application = await prisma.application.findFirst({
    where: { publicSlug, isPublic: true, deletedAt: null },
  });

  if (!application) notFound();

  const cvData = application.cvSnapshot as unknown as JsonResume;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-lg font-semibold">
              {cvData?.basics?.name || "Bewerbung"}
            </h1>
            <p className="text-sm text-muted-foreground">
              Bewerbung bei {application.company}
              {application.position && ` – ${application.position}`}
            </p>
          </div>
          <Badge variant="outline">{application.lang.toUpperCase()}</Badge>
        </div>
      </header>

      {/* Anschreiben */}
      {application.coverLetter && (
        <div className="mx-auto max-w-3xl px-6 py-8">
          <h2 className="mb-4 text-xl font-semibold">Anschreiben</h2>
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: application.coverLetter }}
          />
        </div>
      )}

      {/* CV */}
      <div className="border-t">
        <CvPreview data={cvData} />
      </div>

      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Erstellt mit Bewerbungs-App
      </footer>
    </div>
  );
}
