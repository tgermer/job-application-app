"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Share2, Copy, Check, LinkIcon } from "lucide-react";

interface ShareButtonProps {
  slug: string;
  isPublic: boolean;
  publicSlug: string | null;
}

export function ShareButton({ slug, isPublic, publicSlug }: ShareButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = publicSlug
    ? `${window.location.origin}/share/${publicSlug}`
    : null;

  async function toggleShare() {
    setLoading(true);
    const res = await fetch(`/api/applications/${slug}/share`, {
      method: "POST",
    });
    if (res.ok) {
      router.refresh();
    }
    setLoading(false);
  }

  async function copyLink() {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (isPublic && shareUrl) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <LinkIcon className="h-4 w-4 text-green-600" />
          <span className="text-sm text-green-600">Oeffentlich geteilt</span>
        </div>
        <div className="flex gap-2">
          <Input value={shareUrl} readOnly className="text-xs" />
          <Button variant="outline" size="icon" onClick={copyLink}>
            {copied ? (
              <Check className="h-4 w-4 text-green-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleShare}
          disabled={loading}
        >
          Link deaktivieren
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleShare}
      disabled={loading}
    >
      <Share2 className="mr-1 h-4 w-4" />
      {loading ? "..." : "Teilen"}
    </Button>
  );
}
