import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ApplicationFilter } from "@/components/dashboard/ApplicationFilter";
import { PlusCircle, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  type ApplicationStatus,
} from "@/schemas/status";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; sort?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const params = await searchParams;
  const searchQuery = params.q || "";
  const statusFilter = params.status || "";
  const sort = params.sort || "date-desc";

  // Alle aktiven Bewerbungen fuer Statistiken
  const allApplications = await prisma.application.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    orderBy: { date: "desc" },
  });

  // Gefilterte Bewerbungen
  const applications = allApplications
    .filter((app) => {
      if (statusFilter && app.currentStatus !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesCompany = app.company.toLowerCase().includes(q);
        const matchesPosition = app.position?.toLowerCase().includes(q);
        if (!matchesCompany && !matchesPosition) return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sort) {
        case "date-asc":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "company-asc":
          return a.company.localeCompare(b.company, "de");
        case "company-desc":
          return b.company.localeCompare(a.company, "de");
        case "status":
          return a.currentStatus.localeCompare(b.currentStatus);
        case "date-desc":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

  // Statistiken (immer basierend auf allen Bewerbungen)
  const stats = allApplications.reduce(
    (acc, app) => {
      acc[app.currentStatus] = (acc[app.currentStatus] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const openCount = allApplications.filter(
    (a) => !["zusage", "absage", "zurueckgezogen"].includes(a.currentStatus)
  ).length;

  const interviewCount = allApplications.filter(
    (a) =>
      ["interview", "zweitgespraech", "aufgabe", "verhandlung"].includes(
        a.currentStatus
      )
  ).length;

  // Erfolgsquote berechnen
  const closedCount = (stats["zusage"] || 0) + (stats["absage"] || 0);
  const successRate =
    closedCount > 0
      ? Math.round(((stats["zusage"] || 0) / closedCount) * 100)
      : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            {allApplications.length} Bewerbung
            {allApplications.length !== 1 && "en"} insgesamt
          </p>
        </div>
        <Link href="/apply/new">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Neue Bewerbung
          </Button>
        </Link>
      </div>

      {/* Statistik-Karten */}
      {allApplications.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Gesamt</CardDescription>
              <CardTitle className="text-3xl">
                {allApplications.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> Offen
              </CardDescription>
              <CardTitle className="text-3xl">{openCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> Im Prozess
              </CardDescription>
              <CardTitle className="text-3xl text-blue-600">
                {interviewCount}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3" /> Zusagen
              </CardDescription>
              <CardTitle className="text-3xl text-green-600">
                {stats["zusage"] || 0}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1">
                <XCircle className="h-3 w-3" /> Absagen
              </CardDescription>
              <CardTitle className="text-3xl text-red-600">
                {stats["absage"] || 0}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      {/* Erfolgsquote */}
      {successRate !== null && (
        <Card>
          <CardContent className="flex items-center gap-4 py-3">
            <div className="flex-1">
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-muted-foreground">Erfolgsquote</span>
                <span className="font-medium">{successRate}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{ width: `${successRate}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {stats["zusage"] || 0} von {closedCount} abgeschlossenen
            </p>
          </CardContent>
        </Card>
      )}

      {/* Filter */}
      {allApplications.length > 0 && <ApplicationFilter />}

      {/* Bewerbungsliste */}
      {allApplications.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="mb-4 text-muted-foreground">
              Noch keine Bewerbungen vorhanden
            </p>
            <Link href="/apply/new">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Erste Bewerbung erstellen
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : applications.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <p className="text-muted-foreground">
              Keine Bewerbungen fuer diesen Filter gefunden
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {applications.map((app) => (
            <Link key={app.id} href={`/apply/${app.slug}`}>
              <Card className="transition-colors hover:bg-accent/50">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium truncate">{app.company}</p>
                      {app.initiative && (
                        <Badge variant="outline" className="text-xs shrink-0">
                          Initiativ
                        </Badge>
                      )}
                    </div>
                    {app.position && (
                      <p className="text-sm text-muted-foreground truncate">
                        {app.position}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    {app.location && (
                      <span className="hidden text-xs text-muted-foreground sm:inline">
                        {app.location}
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">
                      {new Date(app.date).toLocaleDateString("de-DE")}
                    </span>
                    <Badge
                      className={
                        STATUS_COLORS[
                          app.currentStatus as ApplicationStatus
                        ] || ""
                      }
                      variant="secondary"
                    >
                      {STATUS_LABELS[
                        app.currentStatus as ApplicationStatus
                      ] || app.currentStatus}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
