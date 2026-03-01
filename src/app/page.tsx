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
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <span
            className="text-xl tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Bewerbungen
          </span>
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
        <section className="relative overflow-hidden border-b">
          {/* Gradient mesh background */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[120px]" />
            <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] translate-x-1/4 rounded-full bg-accent/[0.08] blur-[100px]" />
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.04] blur-[80px]" />
          </div>

          {/* Floating decorative shapes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute left-[10%] top-[20%] h-16 w-16 rounded-2xl border border-primary/10 bg-primary/[0.03]"
              style={{ animation: "float 8s ease-in-out infinite" }}
            />
            <div
              className="absolute right-[15%] top-[30%] h-10 w-10 rounded-full border border-accent/15 bg-accent/[0.04]"
              style={{ animation: "float 6s ease-in-out 1s infinite" }}
            />
            <div
              className="absolute left-[20%] bottom-[25%] h-12 w-12 rotate-45 rounded-lg border border-primary/10 bg-primary/[0.03]"
              style={{ animation: "float 7s ease-in-out 2s infinite" }}
            />
            <div
              className="absolute right-[10%] bottom-[20%] h-8 w-8 rounded-full border border-accent/10 bg-accent/[0.03]"
              style={{ animation: "float 9s ease-in-out 0.5s infinite" }}
            />
          </div>

          <div className="relative mx-auto max-w-6xl px-6 py-28 text-center sm:py-36">
            <h1 className="animate-fade-in-up mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Bewerbungen
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                einfach verwalten
              </span>
            </h1>
            <p className="animate-fade-in-up-delay-1 mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Erstelle professionelle Lebenslaeufe in mehreren Sprachen,
              verwalte alle Bewerbungen an einem Ort und behalte den vollen
              Ueberblick ueber deinen Bewerbungsprozess.
            </p>
            <div className="animate-fade-in-up-delay-2 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="text-base shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
                >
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
              {[
                {
                  icon: FileText,
                  title: "Professionelle CVs",
                  desc: "Erstelle und pflege deinen Lebenslauf nach dem JSON Resume Standard. Berufserfahrung, Ausbildung, Skills und mehr.",
                },
                {
                  icon: Send,
                  title: "Bewerbungs-Tracker",
                  desc: "Verfolge jede Bewerbung mit Status-Timeline. Von der Bewerbung bis zur Zusage oder Absage – alles im Blick.",
                },
                {
                  icon: Shield,
                  title: "DSGVO-konform",
                  desc: "Volle Kontrolle ueber deine Daten. Datenexport, Account-Loeschung – alles nach europaeischem Datenschutzrecht.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="mb-4 rounded-2xl bg-primary/10 p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/10">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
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
              {[
                {
                  icon: Languages,
                  title: "Mehrsprachige CVs",
                  desc: "Pflege deinen Lebenslauf in Deutsch, Englisch und beliebig vielen weiteren Sprachen.",
                },
                {
                  icon: Printer,
                  title: "DIN 5008 Druck",
                  desc: "Professionelles Drucklayout nach DIN 5008 fuer Anschreiben und Lebenslauf.",
                },
                {
                  icon: Share2,
                  title: "Teilen",
                  desc: "Erstelle oeffentliche Links zu einzelnen Bewerbungen fuer Berater oder Freunde.",
                },
                {
                  icon: Paperclip,
                  title: "Anhaenge",
                  desc: "Lade Zeugnisse, Zertifikate und andere Dokumente zu jeder Bewerbung hoch.",
                },
                {
                  icon: BarChart3,
                  title: "Statistiken",
                  desc: "Dashboard mit Ueberblick, Erfolgsquote und Filter nach Status, Firma oder Position.",
                },
                {
                  icon: Trash2,
                  title: "Papierkorb",
                  desc: "Geloeschte Bewerbungen landen im Papierkorb und koennen wiederhergestellt werden.",
                },
              ].map((feature) => (
                <Card
                  key={feature.title}
                  className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-black/[0.06] dark:hover:shadow-black/[0.2]"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base font-semibold">
                      <feature.icon className="h-4 w-4 text-primary" />
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden border-t">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[100px]" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
            <h2 className="mb-4 text-3xl font-bold">Bereit loszulegen?</h2>
            <p className="mb-8 text-muted-foreground">
              Kostenlos registrieren und sofort Bewerbungen verwalten.
            </p>
            <Link href="/register">
              <Button
                size="lg"
                className="text-base shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
              >
                Jetzt kostenlos starten
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 sm:flex-row sm:justify-between">
          <span
            className="font-medium"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Bewerbungs-App
          </span>
          <span className="text-muted-foreground/60">
            Self-hosted &middot; Open Source &middot; DSGVO-konform
          </span>
          <div className="flex gap-4">
            <Link href="/datenschutz" className="hover:text-foreground transition-colors">
              Datenschutz
            </Link>
            <Link href="/impressum" className="hover:text-foreground transition-colors">
              Impressum
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
