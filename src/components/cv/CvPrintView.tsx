import type { JsonResume } from "@/schemas/cv";

interface CvPrintViewProps {
  data: JsonResume;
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

export function CvPrintView({ data }: CvPrintViewProps) {
  const { basics } = data;

  return (
    <div className="cv-print">
      {/* Header */}
      <h1>{basics.name}</h1>
      {basics.label && (
        <p style={{ fontSize: "12pt", color: "#555", marginBottom: "3mm" }}>
          {basics.label}
        </p>
      )}
      <div className="contact-row">
        {basics.email && <span>{basics.email}</span>}
        {basics.phone && <span>{basics.phone}</span>}
        {basics.location?.city && (
          <span>
            {basics.location.address && `${basics.location.address}, `}
            {basics.location.postalCode && `${basics.location.postalCode} `}
            {basics.location.city}
          </span>
        )}
        {basics.url && <span>{basics.url}</span>}
        {basics.birthdate && <span>Geb. {basics.birthdate}</span>}
      </div>

      {basics.profiles && basics.profiles.length > 0 && (
        <div className="contact-row">
          {basics.profiles.map((p, i) => (
            <span key={i}>
              {p.network}: {p.url || p.username}
            </span>
          ))}
        </div>
      )}

      {/* Zusammenfassung */}
      {basics.summary && (
        <>
          <h2>Profil</h2>
          <p style={{ whiteSpace: "pre-line" }}>{basics.summary}</p>
        </>
      )}

      {/* Berufserfahrung */}
      {data.work && data.work.length > 0 && (
        <>
          <h2>Berufserfahrung</h2>
          {data.work.map((w, i) => (
            <div key={i} className="entry">
              <div className="entry-header">
                <div>
                  <span className="entry-title">{w.position || w.name}</span>
                  {w.position && (
                    <span className="entry-subtitle"> – {w.name}</span>
                  )}
                  {w.typeOfEmployment && (
                    <span style={{ fontSize: "8pt", color: "#777", marginLeft: "2mm" }}>
                      ({w.typeOfEmployment})
                    </span>
                  )}
                </div>
                <span className="entry-date">
                  {w.location && `${w.location} | `}
                  {formatDate(w.startDate)} – {w.endDate ? formatDate(w.endDate) : "heute"}
                </span>
              </div>
              {w.summary && <p style={{ fontSize: "9pt" }}>{w.summary}</p>}
              {w.highlights && w.highlights.filter(Boolean).length > 0 && (
                <ul style={{ fontSize: "9pt", paddingLeft: "5mm", margin: "1mm 0" }}>
                  {w.highlights.filter(Boolean).map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {/* Ausbildung */}
      {data.education && data.education.length > 0 && (
        <>
          <h2>Ausbildung</h2>
          {data.education.map((e, i) => (
            <div key={i} className="entry">
              <div className="entry-header">
                <div>
                  <span className="entry-title">
                    {e.studyType && `${e.studyType} – `}{e.area}
                  </span>
                  <span className="entry-subtitle">
                    {" "}– {e.institution}
                    {e.location && `, ${e.location}`}
                  </span>
                </div>
                <span className="entry-date">
                  {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : "heute"}
                </span>
              </div>
              {e.majorFieldOfStudy && (
                <p style={{ fontSize: "9pt", color: "#555" }}>
                  Schwerpunkt: {e.majorFieldOfStudy}
                </p>
              )}
              {e.score && <p style={{ fontSize: "9pt" }}>Note: {e.score}</p>}
              {e.thesis?.title && (
                <p style={{ fontSize: "9pt" }}>
                  Thesis: {e.thesis.title}
                  {e.thesis.grade && ` (Note: ${e.thesis.grade})`}
                </p>
              )}
            </div>
          ))}
        </>
      )}

      {/* Zertifikate */}
      {data.certificates && data.certificates.length > 0 && (
        <>
          <h2>Zertifikate</h2>
          {data.certificates.map((c, i) => (
            <div key={i} className="entry">
              <div className="entry-header">
                <div>
                  <span className="entry-title">
                    {c.name}
                    {c.degree && <span style={{ fontWeight: "normal" }}> ({c.degree})</span>}
                  </span>
                  {c.issuer && (
                    <span className="entry-subtitle"> – {c.issuer}</span>
                  )}
                  {c.location && (
                    <span style={{ fontSize: "8pt", color: "#777" }}> | {c.location}</span>
                  )}
                </div>
                <span className="entry-date">
                  {c.startDate && c.endDate && c.startDate !== c.endDate
                    ? `${formatDate(c.startDate)} – ${formatDate(c.endDate)}`
                    : formatDate(c.date || c.endDate || c.startDate || "")}
                </span>
              </div>
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <>
          <h2>Skills</h2>
          <div style={{ fontSize: "9pt" }}>
            {data.skills.map((s, i) => (
              <div key={i} style={{ marginBottom: "1.5mm" }}>
                <strong>{s.name}</strong>
                {s.level && ` (${s.level})`}
                {s.keywords && s.keywords.filter(Boolean).length > 0 && (
                  <span>: {s.keywords.filter(Boolean).join(", ")}</span>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Sprachen */}
      {data.languages && data.languages.length > 0 && (
        <>
          <h2>Sprachen</h2>
          <div className="skills-grid">
            {data.languages.map((l, i) => (
              <span key={i} className="skill-badge">
                {l.language}{l.fluency && ` – ${l.fluency}`}
              </span>
            ))}
          </div>
        </>
      )}

      {/* Interessen */}
      {data.interests && data.interests.length > 0 && (
        <>
          <h2>Interessen</h2>
          <div style={{ fontSize: "9pt" }}>
            {data.interests.map((interest, i) => (
              <div key={i} style={{ marginBottom: "1mm" }}>
                <strong>{interest.name}</strong>
                {interest.keywords && interest.keywords.filter(Boolean).length > 0 && (
                  <span>: {interest.keywords.filter(Boolean).join(", ")}</span>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Projekte */}
      {data.projects && data.projects.length > 0 && (
        <>
          <h2>Projekte</h2>
          {data.projects.map((p, i) => (
            <div key={i} className="entry">
              <div className="entry-header">
                <div>
                  <span className="entry-title">{p.name}</span>
                  {p.url && (
                    <span style={{ fontSize: "8pt", color: "#777", marginLeft: "2mm" }}>
                      {p.url}
                    </span>
                  )}
                </div>
                {(p.startDate || p.endDate) && (
                  <span className="entry-date">
                    {p.startDate && formatDate(p.startDate)}
                    {p.startDate && p.endDate && " – "}
                    {p.endDate && formatDate(p.endDate)}
                  </span>
                )}
              </div>
              {p.description && (
                <p style={{ fontSize: "9pt" }}>{p.description}</p>
              )}
              {p.highlights && p.highlights.filter(Boolean).length > 0 && (
                <ul style={{ fontSize: "9pt", paddingLeft: "5mm", margin: "1mm 0" }}>
                  {p.highlights.filter(Boolean).map((h, j) => (
                    <li key={j}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {/* Referenzen */}
      {data.references && data.references.length > 0 && (
        <>
          <h2>Referenzen</h2>
          {data.references.map((r, i) => (
            <div key={i} className="entry">
              <span className="entry-title">{r.name}</span>
              <span className="entry-subtitle">
                {r.position && ` – ${r.position}`}
                {r.company && `, ${r.company}`}
                {r.department && ` (${r.department})`}
              </span>
              {r.email && (
                <p style={{ fontSize: "8pt", color: "#777" }}>{r.email}</p>
              )}
              {r.reference && (
                <p style={{ fontSize: "9pt", fontStyle: "italic", margin: "1mm 0" }}>
                  &bdquo;{r.reference}&ldquo;
                </p>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
