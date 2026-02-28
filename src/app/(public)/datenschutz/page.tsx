import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-1 h-4 w-4" /> Zurueck
          </Button>
        </Link>
      </div>

      <article className="prose prose-sm max-w-none">
        <h1>Datenschutzerklaerung</h1>
        <p>
          <em>Stand: {new Date().toLocaleDateString("de-DE")}</em>
        </p>

        <h2>1. Verantwortlicher</h2>
        <p>
          Verantwortlich fuer die Datenverarbeitung auf dieser Website ist der
          Betreiber dieser Instanz. Kontaktdaten finden Sie im{" "}
          <Link href="/impressum" className="text-primary hover:underline">
            Impressum
          </Link>
          .
        </p>

        <h2>2. Erhobene Daten</h2>
        <p>
          Wir verarbeiten folgende personenbezogene Daten, die Sie uns im
          Rahmen der Nutzung zur Verfuegung stellen:
        </p>
        <ul>
          <li>
            <strong>Account-Daten:</strong> Name, E-Mail-Adresse, Passwort
            (verschluesselt gespeichert)
          </li>
          <li>
            <strong>Lebenslauf-Daten:</strong> Berufserfahrung, Ausbildung,
            Faehigkeiten, Kontaktinformationen und weitere CV-Inhalte
          </li>
          <li>
            <strong>Bewerbungsdaten:</strong> Firmenname, Position,
            Ansprechpartner, Status, Anschreiben, Notizen
          </li>
          <li>
            <strong>Hochgeladene Dateien:</strong> Anhaenge wie Zeugnisse,
            Zertifikate, Profilbild, Unterschrift
          </li>
          <li>
            <strong>Technische Daten:</strong> IP-Adresse, Browser-Typ,
            Zugriffszeitpunkte (Server-Logs)
          </li>
        </ul>

        <h2>3. Zweck der Verarbeitung</h2>
        <ul>
          <li>Bereitstellung und Betrieb der Bewerbungsverwaltung</li>
          <li>Authentifizierung und Account-Verwaltung</li>
          <li>Generierung von PDFs (Lebenslauf, Anschreiben)</li>
          <li>Optionales Teilen von Bewerbungen ueber oeffentliche Links</li>
        </ul>

        <h2>4. Rechtsgrundlage</h2>
        <p>
          Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
          DSGVO (Vertragsdurchfuehrung) sowie Art. 6 Abs. 1 lit. a DSGVO
          (Einwilligung bei optionalen Funktionen wie dem Teilen).
        </p>

        <h2>5. Datenspeicherung</h2>
        <p>
          Alle Daten werden auf dem Server des Betreibers gespeichert. Es
          erfolgt keine Weitergabe an Dritte, sofern Sie nicht die
          Teilen-Funktion aktivieren (oeffentliche Links).
        </p>
        <p>
          Bei Nutzung von OAuth-Anbietern (Google, GitHub) werden deren
          Datenschutzerklaerungen zusaetzlich wirksam.
        </p>

        <h2>6. Ihre Rechte (DSGVO)</h2>
        <p>Sie haben folgende Rechte:</p>
        <ul>
          <li>
            <strong>Auskunft (Art. 15):</strong> Ueber Ihre gespeicherten Daten
          </li>
          <li>
            <strong>Berichtigung (Art. 16):</strong> Falsche Daten korrigieren
          </li>
          <li>
            <strong>Loeschung (Art. 17):</strong> Account und alle Daten
            loeschen (ueber Einstellungen &gt; Account loeschen)
          </li>
          <li>
            <strong>Datenportabilitaet (Art. 20):</strong> Alle Daten als JSON
            exportieren (ueber Einstellungen &gt; Daten exportieren)
          </li>
          <li>
            <strong>Widerspruch (Art. 21):</strong> Gegen die Verarbeitung
            Widerspruch einlegen
          </li>
        </ul>

        <h2>7. Datensicherheit</h2>
        <ul>
          <li>Passwoerter werden mit bcrypt verschluesselt gespeichert</li>
          <li>Datenuebertragung erfolgt verschluesselt (HTTPS/TLS)</li>
          <li>Dateien werden in einem separaten Object Storage (MinIO) gespeichert</li>
          <li>Zugriffsrechte: Jeder Nutzer sieht nur seine eigenen Daten</li>
        </ul>

        <h2>8. Cookies</h2>
        <p>
          Wir verwenden ausschliesslich technisch notwendige Cookies fuer die
          Session-Verwaltung (Authentifizierung). Es werden keine
          Tracking-Cookies oder Analytics-Cookies eingesetzt.
        </p>

        <h2>9. Loeschung und Aufbewahrung</h2>
        <p>
          Geloeschte Bewerbungen werden zunaechst in den Papierkorb verschoben
          und koennen dort endgueltig geloescht werden. Bei Account-Loeschung
          werden saemtliche Daten inklusive aller Dateien unwiderruflich
          entfernt.
        </p>

        <h2>10. Aenderungen</h2>
        <p>
          Diese Datenschutzerklaerung kann bei Bedarf aktualisiert werden. Die
          aktuelle Version ist stets auf dieser Seite einsehbar.
        </p>
      </article>
    </div>
  );
}
