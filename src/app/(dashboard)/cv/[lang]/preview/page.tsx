import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CvPreview } from "@/components/cv/CvPreview";
import { ArrowLeft } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";

export default async function CvPreviewPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { lang } = await params;

  const cv = await prisma.cvData.findUnique({
    where: {
      userId_lang: {
        userId: session.user.id,
        lang,
      },
    },
  });

  if (!cv) redirect("/cv");

  const data = cv.data as unknown as JsonResume;

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Link href={`/cv/${lang}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Zurueck zum Editor
          </Button>
        </Link>
        <span className="text-sm text-muted-foreground">
          Vorschau – {lang.toUpperCase()}
        </span>
      </div>
      <div className="rounded-lg border bg-white shadow-sm">
        <CvPreview data={data} />
      </div>
    </div>
  );
}
