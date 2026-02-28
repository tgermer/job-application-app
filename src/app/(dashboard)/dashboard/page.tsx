import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlusCircle } from "lucide-react";
import {
  STATUS_LABELS,
  STATUS_COLORS,
  type ApplicationStatus,
} from "@/schemas/status";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const applications = await prisma.application.findMany({
    where: {
      userId: session.user.id,
      deletedAt: null,
    },
    orderBy: { date: "desc" },
  });

  // Statistiken berechnen
  const stats = applications.reduce(
    (acc, app) => {
      acc[app.currentStatus] = (acc[app.currentStatus] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            {applications.length} Bewerbung{applications.length !== 1 && "en"}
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
      {applications.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Gesamt</CardDescription>
              <CardTitle className="text-3xl">{applications.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Offen</CardDescription>
              <CardTitle className="text-3xl">
                {applications.filter(
                  (a) =>
                    !["zusage", "absage", "zurueckgezogen"].includes(
                      a.currentStatus
                    )
                ).length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Zusagen</CardDescription>
              <CardTitle className="text-3xl text-green-600">
                {stats["zusage"] || 0}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Absagen</CardDescription>
              <CardTitle className="text-3xl text-red-600">
                {stats["absage"] || 0}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      )}

      {/* Bewerbungsliste */}
      {applications.length === 0 ? (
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
      ) : (
        <div className="space-y-2">
          {applications.map((app) => (
            <Link key={app.id} href={`/apply/${app.slug}`}>
              <Card className="transition-colors hover:bg-accent/50">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="space-y-1">
                    <p className="font-medium">{app.company}</p>
                    {app.position && (
                      <p className="text-sm text-muted-foreground">
                        {app.position}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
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
