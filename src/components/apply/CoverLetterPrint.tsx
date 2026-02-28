import type { JsonResume } from "@/schemas/cv";

interface CoverLetterPrintProps {
  senderName: string;
  senderAddress?: string;
  senderEmail: string;
  senderPhone?: string;
  recipientCompany: string;
  recipientContact?: string | null;
  recipientAddress?: string | null;
  date: string;
  subject: string;
  salutation?: string | null;
  body: string;
}

export function CoverLetterPrint({
  senderName,
  senderAddress,
  senderEmail,
  senderPhone,
  recipientCompany,
  recipientContact,
  recipientAddress,
  date,
  subject,
  salutation,
  body,
}: CoverLetterPrintProps) {
  const senderLine = [senderName, senderAddress, senderEmail, senderPhone]
    .filter(Boolean)
    .join(" | ");

  return (
    <div className="din5008-letter">
      {/* Absenderzeile */}
      <div className="sender-info">{senderLine}</div>

      {/* Empfaenger */}
      <div className="recipient">
        {recipientContact && <p>{recipientContact}</p>}
        <p>{recipientCompany}</p>
        {recipientAddress && (
          <p style={{ whiteSpace: "pre-line" }}>{recipientAddress}</p>
        )}
      </div>

      {/* Datum */}
      <div className="date-line">
        {new Date(date).toLocaleDateString("de-DE", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </div>

      {/* Betreff */}
      <div className="subject">{subject}</div>

      {/* Anrede */}
      <div className="salutation">
        {salutation || "Sehr geehrte Damen und Herren,"}
      </div>

      {/* Briefkoerper */}
      <div className="body" dangerouslySetInnerHTML={{ __html: body }} />

      {/* Grussformel */}
      <div className="closing">Mit freundlichen Gruessen</div>

      {/* Unterschrift */}
      <div className="signature-line">{senderName}</div>
    </div>
  );
}
