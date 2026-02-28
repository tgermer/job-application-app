import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Send, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-14 items-center justify-between border-b px-6">
        <span className="text-lg font-semibold">Bewerbungs-App</span>
        <div className="flex gap-2">
          <Link href="/login">
            <Button variant="ghost">Anmelden</Button>
          </Link>
          <Link href="/register">
            <Button>Registrieren</Button>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24">
        <h1 className="mb-4 text-center text-4xl font-bold tracking-tight sm:text-5xl">
          Bewerbungen einfach verwalten
        </h1>
        <p className="mb-8 max-w-xl text-center text-lg text-muted-foreground">
          Erstelle professionelle Lebenslaeufe, verwalte deine Bewerbungen und
          behalte den Ueberblick ueber den gesamten Prozess.
        </p>
        <Link href="/register">
          <Button size="lg" className="text-base">
            Kostenlos starten
          </Button>
        </Link>

        <div className="mt-20 grid max-w-4xl gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-lg bg-primary/10 p-3">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="mb-2 font-semibold">Mehrsprachige CVs</h3>
            <p className="text-sm text-muted-foreground">
              Pflege deinen Lebenslauf in beliebig vielen Sprachen
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-lg bg-primary/10 p-3">
              <Send className="h-6 w-6" />
            </div>
            <h3 className="mb-2 font-semibold">Bewerbungs-Tracker</h3>
            <p className="text-sm text-muted-foreground">
              Verfolge den Status jeder Bewerbung mit Timeline
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-lg bg-primary/10 p-3">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mb-2 font-semibold">DSGVO-konform</h3>
            <p className="text-sm text-muted-foreground">
              Volle Kontrolle ueber deine Daten, Export und Loeschung
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
