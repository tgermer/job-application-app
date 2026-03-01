import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CvPrintView } from "@/components/cv/CvPrintView";
import { CoverPage } from "@/components/cv/CoverPage";
import { CoverLetterPrint } from "@/components/apply/CoverLetterPrint";
import { PrintLayout } from "@/components/layout/PrintLayout";
import { ArrowLeft, Printer } from "lucide-react";
import type { JsonResume } from "@/schemas/cv";
import "@/styles/print.css";

export default async function ApplicationPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { slug } = await params;

  const application = await prisma.application.findFirst({
    where: { slug, userId: session.user.id },
  });

  if (!application) redirect("/dashboard");

  const cvData = application.cvSnapshot as unknown as JsonResume;
  const basics = cvData?.basics;

  return (
    <div>
      {/* Toolbar (nur auf Screen sichtbar) */}
      <div className="mb-4 flex items-center gap-2 print-hide">
        <Link href={`/apply/${slug}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Zurueck
          </Button>
        </Link>
        <Button size="sm" onClick={() => {}}>
          <Printer className="mr-1 h-4 w-4" />
          Drucken (Ctrl+P)
        </Button>
        <span className="text-sm text-muted-foreground">
          Druckvorschau – {application.company}
        </span>
      </div>

      <PrintLayout>
        {/* Deckblatt */}
        <div className="mx-auto shadow-lg print:shadow-none">
          <CoverPage
            data={cvData}
            position={application.position || undefined}
            company={application.company}
          />
        </div>

        {/* Anschreiben */}
        {application.coverLetter && (
          <div className="mx-auto shadow-lg print:shadow-none page-break">
            <CoverLetterPrint
              senderName={basics?.name || ""}
              senderAddress={
                basics?.location
                  ? `${basics.location.address || ""} ${basics.location.postalCode || ""} ${basics.location.city || ""}`.trim()
                  : undefined
              }
              senderEmail={basics?.email || ""}
              senderPhone={basics?.phone}
              recipientCompany={application.company}
              recipientContact={application.contact}
              recipientAddress={application.companyAddress}
              date={application.date.toISOString()}
              subject={`Bewerbung ${application.position ? `als ${application.position}` : `bei ${application.company}`}`}
              salutation={application.salutation}
              body={application.coverLetter}
            />
          </div>
        )}

        {/* Lebenslauf */}
        <div className="mx-auto shadow-lg print:shadow-none page-break">
          <CvPrintView data={cvData} />
        </div>
      </PrintLayout>
    </div>
  );
}
