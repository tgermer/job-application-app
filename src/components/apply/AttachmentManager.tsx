"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Paperclip,
  Upload,
  Download,
  Trash2,
  FileText,
  Image,
  File,
} from "lucide-react";

interface Attachment {
  id: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  category: string | null;
  createdAt: string;
}

interface AttachmentManagerProps {
  slug: string;
  initialAttachments: Attachment[];
}

function getFileIcon(mimeType: string) {
  if (mimeType.startsWith("image/")) return <Image className="h-4 w-4" />;
  if (mimeType === "application/pdf") return <FileText className="h-4 w-4" />;
  return <File className="h-4 w-4" />;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachmentManager({
  slug,
  initialAttachments,
}: AttachmentManagerProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachments, setAttachments] = useState(initialAttachments);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`/api/applications/${slug}/attachments`, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const newAttachment = await res.json();
      setAttachments((prev) => [...prev, newAttachment]);
      router.refresh();
    } else {
      const err = await res.json();
      setError(err.error || "Upload fehlgeschlagen");
    }

    setUploading(false);
    // Input zuruecksetzen
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleDownload(attachment: Attachment) {
    const res = await fetch(`/api/applications/${slug}/attachments`);
    if (res.ok) {
      const data = await res.json();
      const item = data.find((a: { id: string; downloadUrl: string }) => a.id === attachment.id);
      if (item?.downloadUrl) {
        window.open(item.downloadUrl, "_blank");
      }
    }
  }

  async function handleDelete(attachmentId: string) {
    setDeletingId(attachmentId);

    const res = await fetch(`/api/applications/${slug}/attachments`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attachmentId }),
    });

    if (res.ok) {
      setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
      router.refresh();
    }

    setDeletingId(null);
  }

  return (
    <div className="space-y-3">
      {attachments.length > 0 && (
        <ul className="space-y-2">
          {attachments.map((a) => (
            <li
              key={a.id}
              className="flex items-center justify-between rounded border p-2 text-sm"
            >
              <div className="flex items-center gap-2">
                {getFileIcon(a.mimeType)}
                <span className="font-medium">{a.fileName}</span>
                <span className="text-muted-foreground">
                  {formatFileSize(a.fileSize)}
                </span>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => handleDownload(a)}
                >
                  <Download className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive"
                  onClick={() => handleDelete(a.id)}
                  disabled={deletingId === a.id}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {attachments.length === 0 && (
        <p className="text-sm text-muted-foreground">Keine Anhaenge vorhanden</p>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
      >
        {uploading ? (
          <>Wird hochgeladen...</>
        ) : (
          <>
            <Upload className="mr-1 h-4 w-4" /> Datei hochladen
          </>
        )}
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={handleUpload}
      />
      <p className="text-xs text-muted-foreground">
        Max. 10 MB pro Datei. Erlaubt: PDF, JPG, PNG, WebP
      </p>
    </div>
  );
}
