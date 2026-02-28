import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusTimeline } from "@/components/apply/StatusTimeline";
import { StatusUpdate } from "@/components/apply/StatusUpdate";
import { DeleteButton } from "@/components/apply/DeleteButton";
import { ShareButton } from "@/components/apply/ShareButton";
import { AttachmentManager } from "@/components/apply/AttachmentManager";
import { PdfDownload } from "@/components/apply/PdfDownload";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  type ApplicationStatus,
  type StatusHistoryEntry,
} from "@/schemas/status";
import {
  ArrowLeft,
  Pencil,
  ExternalLink,
  MapPin,
  User,
  Mail,
  Banknote,
  Paperclip,
  Eye,
} from "lucide-react";

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { slug } = await params;

  const application = await prisma.application.findFirst({
    where: {
      slug,
      userId: session.user.id,
    },
    include: {
      attachments: true,
    },
  });

  if (!application) redirect("/dashboard");

  const history = (application.statusHistory as StatusHistoryEntry[]) || [];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">{application.company}</h1>
            <Badge
              variant="secondary"
              className={
                STATUS_COLORS[
                  application.currentStatus as ApplicationStatus
                ] || ""
              }
            >
              {STATUS_LABELS[
                application.currentStatus as ApplicationStatus
              ] || application.currentStatus}
            </Badge>
          </div>
          {application.position && (
            <p className="text-lg text-muted-foreground">
              {application.position}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Link href={`/apply/${slug}/preview`}>
            <Button variant="outline" size="sm">
              <Eye className="mr-1 h-4 w-4" />
              Vorschau
            </Button>
          </Link>
          <Link href={`/apply/${slug}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="mr-1 h-4 w-4" />
              Bearbeiten
            </Button>
          </Link>
          <DeleteButton slug={slug} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Linke Spalte: Details */}
        <div className="space-y-6 md:col-span-2">
          {/* Metadaten */}
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-3 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-muted-foreground">Datum</dt>
                  <dd className="font-medium">
                    {new Date(application.date).toLocaleDateString("de-DE")}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Sprache</dt>
                  <dd className="font-medium">{application.lang.toUpperCase()}</dd>
                </div>
                {application.location && (
                  <div>
                    <dt className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3 w-3" /> Standort
                    </dt>
                    <dd className="font-medium">{application.location}</dd>
                  </div>
                )}
                {application.contact && (
                  <div>
                    <dt className="flex items-center gap-1 text-muted-foreground">
                      <User className="h-3 w-3" /> Ansprechpartner
                    </dt>
                    <dd className="font-medium">{application.contact}</dd>
                  </div>
                )}
                {application.contactEmail && (
                  <div>
                    <dt className="flex items-center gap-1 text-muted-foreground">
                      <Mail className="h-3 w-3" /> Kontakt-Email
                    </dt>
                    <dd className="font-medium">{application.contactEmail}</dd>
                  </div>
                )}
                {application.salary && (
                  <div>
                    <dt className="flex items-center gap-1 text-muted-foreground">
                      <Banknote className="h-3 w-3" /> Gehalt
                    </dt>
                    <dd className="font-medium">{application.salary}</dd>
                  </div>
                )}
                {application.source && (
                  <div>
                    <dt className="text-muted-foreground">Quelle</dt>
                    <dd className="font-medium">{application.source}</dd>
                  </div>
                )}
                {application.jobUrl && (
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Stellenanzeige</dt>
                    <dd>
                      <a
                        href={application.jobUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        {application.jobUrl}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </dd>
                  </div>
                )}
                {application.initiative && (
                  <div>
                    <Badge variant="outline">Initiativbewerbung</Badge>
                  </div>
                )}
              </dl>
            </CardContent>
          </Card>

          {/* Notizen */}
          {application.notes && (
            <Card>
              <CardHeader>
                <CardTitle>Notizen</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-line">
                  {application.notes}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Anhaenge */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Paperclip className="h-4 w-4" />
                Anhaenge ({application.attachments.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AttachmentManager
                slug={slug}
                initialAttachments={application.attachments.map((a) => ({
                  id: a.id,
                  fileName: a.fileName,
                  fileSize: a.fileSize,
                  mimeType: a.mimeType,
                  category: a.category,
                  createdAt: a.createdAt.toISOString(),
                }))}
              />
            </CardContent>
          </Card>
        </div>

        {/* Rechte Spalte: Status */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status-Verlauf</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTimeline history={history} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <StatusUpdate
                slug={slug}
                currentStatus={application.currentStatus}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>PDF Download</CardTitle>
            </CardHeader>
            <CardContent>
              <PdfDownload
                slug={slug}
                hasCoverLetter={!!application.coverLetter}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Teilen</CardTitle>
            </CardHeader>
            <CardContent>
              <ShareButton
                slug={slug}
                isPublic={application.isPublic}
                publicSlug={application.publicSlug}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
