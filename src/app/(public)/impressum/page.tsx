import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ImpressumPage() {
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
        <h1>Impressum</h1>

        <h2>Angaben gemaess § 5 TMG</h2>
        <p>
          [Name eintragen]
          <br />
          [Strasse und Hausnummer]
          <br />
          [PLZ und Ort]
        </p>

        <h2>Kontakt</h2>
        <p>
          E-Mail: [E-Mail-Adresse eintragen]
        </p>

        <h2>Haftungsausschluss</h2>

        <h3>Haftung fuer Inhalte</h3>
        <p>
          Die Inhalte dieser Seite wurden mit groesster Sorgfalt erstellt. Fuer
          die Richtigkeit, Vollstaendigkeit und Aktualitaet der Inhalte koennen
          wir jedoch keine Gewaehr uebernehmen.
        </p>

        <h3>Haftung fuer Links</h3>
        <p>
          Unser Angebot enthaelt Links zu externen Websites Dritter, auf deren
          Inhalte wir keinen Einfluss haben. Fuer die Inhalte der verlinkten
          Seiten ist stets der jeweilige Anbieter verantwortlich.
        </p>

        <h2>Datenschutz</h2>
        <p>
          Informationen zum Datenschutz finden Sie in unserer{" "}
          <Link href="/datenschutz" className="text-primary hover:underline">
            Datenschutzerklaerung
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
