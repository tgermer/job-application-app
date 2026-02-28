"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { RotateCcw, Trash2 } from "lucide-react";

interface DeletedApplication {
  id: string;
  company: string;
  position: string | null;
  deletedAt: string;
  date: string;
}

export default function TrashPage() {
  const [items, setItems] = useState<DeletedApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/trash")
      .then((res) => res.json())
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  async function handleAction(applicationId: string, action: "restore" | "delete") {
    const res = await fetch("/api/trash", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicationId, action }),
    });

    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== applicationId));
    }
  }

  if (loading) {
    return <p className="text-muted-foreground">Laden...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Papierkorb</h1>
        <p className="text-muted-foreground">
          Geloeschte Bewerbungen koennen wiederhergestellt oder endgueltig
          entfernt werden
        </p>
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Trash2 className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Papierkorb ist leer</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium">{item.company}</p>
                  {item.position && (
                    <p className="text-sm text-muted-foreground">
                      {item.position}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Geloescht am{" "}
                    {new Date(item.deletedAt).toLocaleDateString("de-DE")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction(item.id, "restore")}
                  >
                    <RotateCcw className="mr-1 h-4 w-4" />
                    Wiederherstellen
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleAction(item.id, "delete")}
                  >
                    <Trash2 className="mr-1 h-4 w-4" />
                    Endgueltig loeschen
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
