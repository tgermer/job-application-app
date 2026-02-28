import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { JsonResume } from "@/schemas/cv";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
} from "lucide-react";

interface CvPreviewProps {
  data: JsonResume;
}

export function CvPreview({ data }: CvPreviewProps) {
  const { basics } = data;

  return (
    <div className="mx-auto max-w-3xl space-y-8 p-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{basics.name || "Kein Name"}</h1>
        {basics.label && (
          <p className="text-lg text-muted-foreground">{basics.label}</p>
        )}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {basics.email && (
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" /> {basics.email}
            </span>
          )}
          {basics.phone && (
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" /> {basics.phone}
            </span>
          )}
          {basics.location?.city && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {basics.location.city}
              {basics.location.countryCode && `, ${basics.location.countryCode}`}
            </span>
          )}
          {basics.url && (
            <span className="flex items-center gap-1">
              <Globe className="h-3 w-3" /> {basics.url}
            </span>
          )}
          {basics.birthdate && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {basics.birthdate}
            </span>
          )}
        </div>
        {basics.profiles && basics.profiles.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {basics.profiles.map((p, i) => (
              <Badge key={i} variant="secondary">
                {p.network}: {p.username}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {basics.summary && (
        <>
          <Separator />
          <section>
            <h2 className="mb-2 text-lg font-semibold">Ueber mich</h2>
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {basics.summary}
            </p>
          </section>
        </>
      )}

      {/* Berufserfahrung */}
      {data.work && data.work.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Berufserfahrung</h2>
            <div className="space-y-4">
              {data.work.map((w, i) => (
                <div key={i}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{w.position}</p>
                      <p className="text-sm text-muted-foreground">{w.name}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(w.startDate)} – {w.endDate ? formatDate(w.endDate) : "heute"}
                    </p>
                  </div>
                  {w.summary && (
                    <p className="mt-1 text-sm whitespace-pre-line">{w.summary}</p>
                  )}
                  {w.highlights && w.highlights.length > 0 && (
                    <ul className="mt-1 list-inside list-disc text-sm">
                      {w.highlights.map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Ausbildung */}
      {data.education && data.education.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Ausbildung</h2>
            <div className="space-y-4">
              {data.education.map((e, i) => (
                <div key={i}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">
                        {e.studyType && `${e.studyType} – `}{e.area}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {e.institution}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : "heute"}
                    </p>
                  </div>
                  {e.score && (
                    <p className="text-sm">Note: {e.score}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Zertifikate */}
      {data.certificates && data.certificates.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Zertifikate</h2>
            <div className="space-y-2">
              {data.certificates.map((c, i) => (
                <div key={i} className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{c.name}</p>
                    {c.issuer && (
                      <p className="text-sm text-muted-foreground">{c.issuer}</p>
                    )}
                  </div>
                  {c.date && (
                    <p className="text-sm text-muted-foreground">
                      {formatDate(c.date)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((s, i) => (
                <Badge key={i} variant="secondary">
                  {s.name}
                  {s.level && ` (${s.level})`}
                </Badge>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Sprachen */}
      {data.languages && data.languages.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Sprachen</h2>
            <div className="flex flex-wrap gap-2">
              {data.languages.map((l, i) => (
                <Badge key={i} variant="outline">
                  {l.language}
                  {l.fluency && ` – ${l.fluency}`}
                </Badge>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Projekte */}
      {data.projects && data.projects.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Projekte</h2>
            <div className="space-y-4">
              {data.projects.map((p, i) => (
                <div key={i}>
                  <p className="font-medium">{p.name}</p>
                  {p.description && (
                    <p className="text-sm whitespace-pre-line">{p.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("de-DE", {
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}
