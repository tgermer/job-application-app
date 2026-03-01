import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FileText,
  Send,
  Shield,
  Languages,
  Printer,
  Share2,
  Paperclip,
  BarChart3,
  Trash2,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <span className="text-lg font-semibold">Bewerbungs-App</span>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Anmelden
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Registrieren</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b bg-gradient-to-b from-background to-muted/30">
          <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Bewerbungen
              <br />
              <span className="text-primary">einfach verwalten</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Erstelle professionelle Lebenslaeufe in mehreren Sprachen,
              verwalte alle Bewerbungen an einem Ort und behalte den vollen
              Ueberblick ueber deinen Bewerbungsprozess.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button size="lg" className="text-base">
                  Kostenlos starten
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="text-base">
                  Anmelden
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Haupt-Features */}
        <section className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Alles was du brauchst
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-xl bg-primary/10 p-4">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">
                  Professionelle CVs
                </h3>
                <p className="text-sm text-muted-foreground">
                  Erstelle und pflege deinen Lebenslauf nach dem JSON Resume
                  Standard. Berufserfahrung, Ausbildung, Skills und mehr.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-xl bg-primary/10 p-4">
                  <Send className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">
                  Bewerbungs-Tracker
                </h3>
                <p className="text-sm text-muted-foreground">
                  Verfolge jede Bewerbung mit Status-Timeline. Von der
                  Bewerbung bis zur Zusage oder Absage – alles im Blick.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-xl bg-primary/10 p-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">DSGVO-konform</h3>
                <p className="text-sm text-muted-foreground">
                  Volle Kontrolle ueber deine Daten. Datenexport, Account-
                  Loeschung – alles nach europaeischem Datenschutzrecht.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Alle Features */}
        <section className="bg-muted/30">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="mb-4 text-center text-3xl font-bold">
              Weitere Features
            </h2>
            <p className="mb-12 text-center text-muted-foreground">
              Alles durchdacht fuer deinen Bewerbungsprozess
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Languages className="h-4 w-4 text-primary" />
                    Mehrsprachige CVs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Pflege deinen Lebenslauf in Deutsch, Englisch und beliebig
                    vielen weiteren Sprachen.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Printer className="h-4 w-4 text-primary" />
                    DIN 5008 Druck
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Professionelles Drucklayout nach DIN 5008 fuer Anschreiben
                    und Lebenslauf.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Share2 className="h-4 w-4 text-primary" />
                    Teilen
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Erstelle oeffentliche Links zu einzelnen Bewerbungen fuer
                    Berater oder Freunde.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Paperclip className="h-4 w-4 text-primary" />
                    Anhaenge
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Lade Zeugnisse, Zertifikate und andere Dokumente zu jeder
                    Bewerbung hoch.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    Statistiken
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Dashboard mit Ueberblick, Erfolgsquote und Filter nach
                    Status, Firma oder Position.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Trash2 className="h-4 w-4 text-primary" />
                    Papierkorb
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Geloeschte Bewerbungen landen im Papierkorb und koennen
                    wiederhergestellt werden.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center">
            <h2 className="mb-4 text-3xl font-bold">Bereit loszulegen?</h2>
            <p className="mb-8 text-muted-foreground">
              Kostenlos registrieren und sofort Bewerbungen verwalten.
            </p>
            <Link href="/register">
              <Button size="lg" className="text-base">
                Jetzt kostenlos starten
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 sm:flex-row sm:justify-between">
          <span>Bewerbungs-App – Self-hosted, Open Source, DSGVO-konform</span>
          <div className="flex gap-4">
            <Link href="/datenschutz" className="hover:underline">
              Datenschutz
            </Link>
            <Link href="/impressum" className="hover:underline">
              Impressum
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
