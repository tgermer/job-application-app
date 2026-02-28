"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Download,
  Trash2,
  Save,
  Upload,
  User,
  Lock,
  PenTool,
  AlertTriangle,
} from "lucide-react";

interface ProfileData {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  signature: string | null;
  createdAt: string;
  _count: {
    applications: number;
    cvVersions: number;
  };
}

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  // Profil
  const [name, setName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  // Passwort
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");

  // Unterschrift
  const signatureInputRef = useRef<HTMLInputElement>(null);
  const [uploadingSignature, setUploadingSignature] = useState(false);
  const [signatureUrl, setSignatureUrl] = useState<string | null>(null);

  // Export
  const [exporting, setExporting] = useState(false);

  // Account loeschen
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    fetch("/api/account")
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setName(data.name || "");
        setSignatureUrl(data.signature);
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSaveProfile() {
    setSavingProfile(true);
    setProfileMessage("");
    const res = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      setProfileMessage("Profil gespeichert");
      setTimeout(() => setProfileMessage(""), 3000);
    }
    setSavingProfile(false);
  }

  async function handleChangePassword() {
    setSavingPassword(true);
    setPasswordMessage("");

    if (newPassword !== confirmPassword) {
      setPasswordMessage("Passwoerter stimmen nicht ueberein");
      setSavingPassword(false);
      return;
    }

    const res = await fetch("/api/account/password", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (res.ok) {
      setPasswordMessage("Passwort geaendert");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordMessage(""), 3000);
    } else {
      const err = await res.json();
      setPasswordMessage(err.error || "Fehler beim Aendern");
    }
    setSavingPassword(false);
  }

  async function handleSignatureUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSignature(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "signatures");

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (uploadRes.ok) {
      const { key } = await uploadRes.json();
      await fetch("/api/account", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signature: key }),
      });
      setSignatureUrl(key);
    }
    setUploadingSignature(false);
  }

  async function handleRemoveSignature() {
    await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ signature: null }),
    });
    setSignatureUrl(null);
  }

  async function handleExport() {
    setExporting(true);
    try {
      const res = await fetch("/api/export");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bewerbungen-export-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }

  async function handleDeleteAccount() {
    if (deleteConfirmation !== "LOESCHEN") {
      setDeleteError("Bitte gib 'LOESCHEN' ein");
      return;
    }

    setDeleting(true);
    setDeleteError("");

    const res = await fetch("/api/account", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        confirmation: deleteConfirmation,
        password: deletePassword || undefined,
      }),
    });

    if (res.ok) {
      await signOut({ callbackUrl: "/" });
    } else {
      const err = await res.json();
      setDeleteError(err.error || "Fehler beim Loeschen");
    }
    setDeleting(false);
  }

  if (loading || !profile) {
    return <p className="text-muted-foreground">Laden...</p>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Einstellungen</h1>
        <p className="text-muted-foreground">
          Verwalte dein Profil und deine Daten
        </p>
      </div>

      {/* Profil */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-4 w-4" /> Profil
          </CardTitle>
          <CardDescription>
            Mitglied seit{" "}
            {new Date(profile.createdAt).toLocaleDateString("de-DE")} –{" "}
            {profile._count.applications} Bewerbungen,{" "}
            {profile._count.cvVersions} CV-Versionen
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dein Name"
            />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={profile.email} disabled />
            <p className="text-xs text-muted-foreground">
              Email kann nicht geaendert werden
            </p>
          </div>
          {profileMessage && (
            <p className="text-sm text-green-600">{profileMessage}</p>
          )}
          <Button onClick={handleSaveProfile} disabled={savingProfile}>
            <Save className="mr-2 h-4 w-4" />
            {savingProfile ? "Speichert..." : "Profil speichern"}
          </Button>
        </CardContent>
      </Card>

      {/* Unterschrift */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="h-4 w-4" /> Unterschrift
          </CardTitle>
          <CardDescription>
            Lade ein Bild deiner Unterschrift hoch (PNG, transparent empfohlen)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {signatureUrl ? (
            <div className="space-y-3">
              <div className="rounded border bg-white p-4">
                <p className="text-sm text-muted-foreground">
                  Unterschrift gespeichert
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signatureInputRef.current?.click()}
                  disabled={uploadingSignature}
                >
                  <Upload className="mr-1 h-4 w-4" /> Ersetzen
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRemoveSignature}
                >
                  <Trash2 className="mr-1 h-4 w-4" /> Entfernen
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              onClick={() => signatureInputRef.current?.click()}
              disabled={uploadingSignature}
            >
              <Upload className="mr-2 h-4 w-4" />
              {uploadingSignature ? "Wird hochgeladen..." : "Unterschrift hochladen"}
            </Button>
          )}
          <input
            ref={signatureInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handleSignatureUpload}
          />
        </CardContent>
      </Card>

      {/* Passwort */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-4 w-4" /> Passwort aendern
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Aktuelles Passwort</Label>
            <Input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">Neues Passwort</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={8}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Neues Passwort bestaetigen</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
            />
          </div>
          {passwordMessage && (
            <p
              className={`text-sm ${passwordMessage.includes("geaendert") ? "text-green-600" : "text-destructive"}`}
            >
              {passwordMessage}
            </p>
          )}
          <Button
            onClick={handleChangePassword}
            disabled={savingPassword || !newPassword}
          >
            <Lock className="mr-2 h-4 w-4" />
            {savingPassword ? "Wird geaendert..." : "Passwort aendern"}
          </Button>
        </CardContent>
      </Card>

      {/* Daten exportieren */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-4 w-4" /> Daten exportieren
          </CardTitle>
          <CardDescription>
            Lade alle deine Daten als JSON-Datei herunter (DSGVO Art. 20)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleExport} disabled={exporting} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            {exporting ? "Wird exportiert..." : "Alle Daten exportieren"}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Account loeschen */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-4 w-4" /> Gefahrenzone
          </CardTitle>
          <CardDescription>
            Dein Account wird unwiderruflich geloescht. Alle Bewerbungen,
            CV-Daten, Anhaenge und PDFs werden entfernt.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="deletePassword">Passwort zur Bestaetigung</Label>
            <Input
              id="deletePassword"
              type="password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              placeholder="Dein Passwort"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="deleteConfirmation">
              Tippe <strong>LOESCHEN</strong> um zu bestaetigen
            </Label>
            <Input
              id="deleteConfirmation"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="LOESCHEN"
            />
          </div>
          {deleteError && (
            <p className="text-sm text-destructive">{deleteError}</p>
          )}
          <Button
            variant="destructive"
            onClick={handleDeleteAccount}
            disabled={deleting || deleteConfirmation !== "LOESCHEN"}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {deleting ? "Wird geloescht..." : "Account endgueltig loeschen"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
