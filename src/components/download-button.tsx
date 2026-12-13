"use client";

import { Check, Download, Loader2, Lock } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/app-provider";

/**
 * Download button for every published template:
 * - Admin: instant free download of the full WordPress theme ZIP.
 * - Purchased: instant download with signed license token.
 * - Guest: adds to cart and opens the order drawer.
 */
export function PaidDownload({
  slug,
  priceLabel,
  size = "md",
  fullWidth = false,
}: {
  slug: string;
  priceLabel?: string;
  size?: "sm" | "md";
  fullWidth?: boolean;
}) {
  const { t, isAdmin, owns, downloadUrl, addToCart, inCart, setCartOpen } = useApp();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const pad = size === "sm" ? "!py-2 !text-sm" : "";
  const width = fullWidth ? "w-full" : "";

  if (isAdmin || owns(slug)) {
    const url = downloadUrl(slug) ?? `/api/templates/${slug}/download`;
    return (
      <a
        href={url}
        download={`esmairo-${slug}.zip`}
        className={`btn btn-primary ${pad} ${width}`}
        onClick={() => {
          setDone(true);
          window.setTimeout(() => setDone(false), 2500);
        }}
      >
        {done ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {done ? t("downloaded") : isAdmin ? t("adminDownload") : t("download")}
      </a>
    );
  }

  const buy = () => {
    setBusy(true);
    addToCart(slug);
    setCartOpen(true);
    setBusy(false);
  };

  return (
    <button type="button" onClick={buy} className={`btn btn-ghost ${pad} ${width}`}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
      {inCart(slug) ? t("payToDownload") : priceLabel ? `${t("buyAndDownload")} · ${priceLabel}` : t("buyAndDownload")}
    </button>
  );
}
