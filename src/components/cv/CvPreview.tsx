import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { JsonResume } from "@/schemas/cv";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
  Briefcase,
  GraduationCap,
  Award,
  User,
  ExternalLink,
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
                {p.network}{p.username ? `: ${p.username}` : p.url ? `: ${p.url}` : ""}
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
            <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
              <Briefcase className="h-4 w-4" /> Berufserfahrung
            </h2>
            <div className="space-y-4">
              {data.work.map((w, i) => (
                <div key={i}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{w.position || w.name}</p>
                      {w.position && (
                        <p className="text-sm text-muted-foreground">{w.name}</p>
                      )}
                      <div className="flex flex-wrap gap-2 mt-0.5">
                        {w.typeOfEmployment && (
                          <Badge variant="outline" className="text-xs">
                            {w.typeOfEmployment}
                          </Badge>
                        )}
                        {w.location && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {w.location}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                      {formatDate(w.startDate)} – {w.endDate ? formatDate(w.endDate) : "heute"}
                    </p>
                  </div>
                  {w.summary && (
                    <p className="mt-1 text-sm whitespace-pre-line">{w.summary}</p>
                  )}
                  {w.highlights && w.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-inside list-disc text-sm">
                      {w.highlights.filter(Boolean).map((h, j) => (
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
            <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> Ausbildung
            </h2>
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
                        {e.location && `, ${e.location}`}
                      </p>
                      {e.majorFieldOfStudy && (
                        <p className="text-xs text-muted-foreground">
                          Schwerpunkt: {e.majorFieldOfStudy}
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                      {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : "heute"}
                    </p>
                  </div>
                  {e.score && (
                    <p className="text-sm">Note: {e.score}</p>
                  )}
                  {e.thesis?.title && (
                    <div className="mt-1 text-sm">
                      <span className="text-muted-foreground">Thesis: </span>
                      {e.thesis.title}
                      {e.thesis.grade && (
                        <span className="text-muted-foreground"> (Note: {e.thesis.grade})</span>
                      )}
                    </div>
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
            <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
              <Award className="h-4 w-4" /> Zertifikate
            </h2>
            <div className="space-y-3">
              {data.certificates.map((c, i) => (
                <div key={i} className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">
                      {c.name}
                      {c.degree && (
                        <span className="text-muted-foreground font-normal"> ({c.degree})</span>
                      )}
                    </p>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      {c.issuer && <span>{c.issuer}</span>}
                      {c.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {c.location}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                    {c.startDate && c.endDate && c.startDate !== c.endDate
                      ? `${formatDate(c.startDate)} – ${formatDate(c.endDate)}`
                      : formatDate(c.date || c.endDate || c.startDate || "")}
                  </p>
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
            <div className="space-y-3">
              {data.skills.map((s, i) => (
                <div key={i}>
                  <p className="text-sm font-medium">
                    {s.name}
                    {s.level && <span className="text-muted-foreground font-normal"> – {s.level}</span>}
                  </p>
                  {s.keywords && s.keywords.filter(Boolean).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {s.keywords.filter(Boolean).map((k, j) => (
                        <Badge key={j} variant="secondary" className="text-xs">
                          {k}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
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

      {/* Interessen */}
      {data.interests && data.interests.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold">Interessen</h2>
            <div className="space-y-2">
              {data.interests.map((interest, i) => (
                <div key={i}>
                  <p className="text-sm font-medium">{interest.name}</p>
                  {interest.keywords && interest.keywords.filter(Boolean).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {interest.keywords.filter(Boolean).map((k, j) => (
                        <Badge key={j} variant="secondary" className="text-xs">
                          {k}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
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
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{p.name}</p>
                      {p.url && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" /> {p.url}
                        </span>
                      )}
                    </div>
                    {(p.startDate || p.endDate) && (
                      <p className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                        {p.startDate && formatDate(p.startDate)}
                        {p.startDate && p.endDate && " – "}
                        {p.endDate && formatDate(p.endDate)}
                      </p>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-sm whitespace-pre-line mt-1">{p.description}</p>
                  )}
                  {p.highlights && p.highlights.filter(Boolean).length > 0 && (
                    <ul className="mt-1 list-inside list-disc text-sm">
                      {p.highlights.filter(Boolean).map((h, j) => (
                        <li key={j}>{h}</li>
                      ))}
                    </ul>
                  )}
                  {p.keywords && p.keywords.filter(Boolean).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.keywords.filter(Boolean).map((k, j) => (
                        <Badge key={j} variant="secondary" className="text-xs">
                          {k}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Referenzen */}
      {data.references && data.references.length > 0 && (
        <>
          <Separator />
          <section>
            <h2 className="mb-4 text-lg font-semibold flex items-center gap-2">
              <User className="h-4 w-4" /> Referenzen
            </h2>
            <div className="space-y-3">
              {data.references.map((r, i) => (
                <div key={i}>
                  <p className="font-medium">{r.name}</p>
                  <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                    {r.position && <span>{r.position}</span>}
                    {r.department && <span>| {r.department}</span>}
                    {r.company && <span>| {r.company}</span>}
                  </div>
                  {r.email && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" /> {r.email}
                    </p>
                  )}
                  {r.reference && (
                    <p className="mt-1 text-sm italic">&ldquo;{r.reference}&rdquo;</p>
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
