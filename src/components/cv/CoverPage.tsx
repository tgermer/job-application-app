import type { JsonResume } from "@/schemas/cv";

interface CoverPageProps {
  data: JsonResume;
  position?: string;
  company?: string;
}

export function CoverPage({ data, position, company }: CoverPageProps) {
  const { basics } = data;

  return (
    <div
      style={{
        width: "210mm",
        minHeight: "297mm",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
        color: "#000",
        background: "#fff",
        pageBreakAfter: "always",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "140mm" }}>
        {/* Profilbild */}
        {basics.image && (
          <div style={{ marginBottom: "10mm" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={basics.image}
              alt={basics.name}
              style={{
                width: "50mm",
                height: "50mm",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        {/* Name & Titel */}
        <h1
          style={{
            fontSize: "28pt",
            fontWeight: 700,
            marginBottom: "3mm",
          }}
        >
          {basics.name}
        </h1>
        {basics.label && (
          <p
            style={{
              fontSize: "14pt",
              color: "#555",
              marginBottom: "15mm",
            }}
          >
            {basics.label}
          </p>
        )}

        {/* Bewerbungsziel */}
        {(position || company) && (
          <div style={{ marginBottom: "15mm", fontSize: "12pt" }}>
            <p>Bewerbung als</p>
            {position && (
              <p
                style={{
                  fontSize: "18pt",
                  fontWeight: 600,
                  marginTop: "2mm",
                }}
              >
                {position}
              </p>
            )}
            {company && (
              <p
                style={{
                  fontSize: "14pt",
                  color: "#555",
                  marginTop: "2mm",
                }}
              >
                bei {company}
              </p>
            )}
          </div>
        )}

        {/* Kontakt */}
        <div
          style={{
            fontSize: "10pt",
            color: "#333",
            lineHeight: 1.8,
            borderTop: "1px solid #ccc",
            paddingTop: "8mm",
            marginTop: "15mm",
          }}
        >
          {basics.location?.address && <p>{basics.location.address}</p>}
          {(basics.location?.postalCode || basics.location?.city) && (
            <p>
              {basics.location.postalCode && `${basics.location.postalCode} `}
              {basics.location.city}
            </p>
          )}
          {basics.phone && <p>{basics.phone}</p>}
          {basics.email && <p>{basics.email}</p>}
          {basics.url && <p>{basics.url}</p>}
        </div>
      </div>
    </div>
  );
}
