"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Download, Loader2, Send, ShoppingBag, Trash2, X } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { getTemplate } from "@/lib/catalog";

type State = "idle" | "loading" | "done" | "rate_limited" | "error";

export function CartDrawer() {
  const { t, tx, lang, price, resolvedPrice, cart, removeFromCart, clearCart, setCartOpen, grantLicense, owns, isAdmin, downloadUrl } = useApp();
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");

  const items = cart.map((slug) => getTemplate(slug)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const totals = items.reduce(
    (acc, item) => {
      const pair = resolvedPrice(item);
      return { usdt: acc.usdt + pair.usdt, toman: acc.toman + pair.toman };
    },
    { usdt: 0, toman: 0 },
  );

  // Persian visitors submit ONLY their email address (rate-limited to 1 per 24h, destination hidden server-side).
  async function submitPersianEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/order-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slugs: cart, locale: lang, website }),
      });
      if (res.status === 429) {
        setState("rate_limited");
        setMessage(t("rateLimited"));
        return;
      }
      const data = (await res.json()) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error("failed");
      setState("done");
      setMessage(t("emailOnlySent"));
      setEmail("");
      clearCart();
    } catch {
      setState("error");
      setMessage(t("sentFail"));
    }
  }

  // Arabic & English checkout (USDT)
  async function checkoutUsdt() {
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slugs: cart }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        license?: string | null;
      };
      if (!res.ok || !data.ok) throw new Error("checkout_failed");
      if (data.license) {
        grantLicense(data.license);
      }
      setState("done");
      setMessage(t("unlocked"));
      clearCart();
    } catch {
      setState("error");
      setMessage(t("sentFail"));
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/25 backdrop-blur-[2px]" onClick={() => setCartOpen(false)}>
      <aside
        className="glass-strong fade-in m-3 flex h-[calc(100%-1.5rem)] w-[min(420px,calc(100%-1.5rem))] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t("cart")}
      >
        <div className="flex items-center justify-between border-b line p-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <ShoppingBag className="h-5 w-5 accent-text" /> {t("cart")}
          </h2>
          <button className="btn-icon" onClick={() => setCartOpen(false)} aria-label={t("close")}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {items.length === 0 && (
            <div className="space-y-3 py-10 text-center">
              <p className="text-sm text-muted">{t("cartEmpty")}</p>
              {state === "done" && message && (
                <p className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" /> {message}
                </p>
              )}
            </div>
          )}

          {items.map((item) => {
            const pair = resolvedPrice(item);
            const url = downloadUrl(item.slug);
            return (
              <div key={item.slug} className="surface flex items-center justify-between gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{tx(item.localizedName)}</p>
                  <p className="mt-1 whitespace-nowrap text-sm font-extrabold accent-text">{price(pair.usdt, pair.toman)}</p>
                  {owns(item.slug) && url && (
                    <a href={url} className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold accent-text hover:underline">
                      <Download className="h-3.5 w-3.5" /> {isAdmin ? t("adminDownload") : t("download")}
                    </a>
                  )}
                </div>
                <button className="btn-icon shrink-0" onClick={() => removeFromCart(item.slug)} aria-label={t("remove")} title={t("remove")}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t line p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">{t("total")}</span>
              <span className="whitespace-nowrap text-xl font-extrabold accent-text">{price(totals.usdt, totals.toman)}</span>
            </div>

            {lang === "fa" ? (
              <form onSubmit={submitPersianEmail} className="space-y-2.5">
                <input
                  type="email"
                  required
                  dir="ltr"
                  maxLength={180}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("emailOnlyPlaceholder")}
                  aria-label={t("email")}
                  className="field text-sm"
                />
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="absolute h-0 w-0 opacity-0"
                  aria-hidden="true"
                />
                <button type="submit" className="btn btn-primary w-full" disabled={state === "loading"}>
                  {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {state === "loading" ? t("sending") : t("emailOnlySend")}
                </button>
              </form>
            ) : (
              <button className="btn btn-primary w-full" onClick={checkoutUsdt} disabled={state === "loading"}>
                {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {t("checkout")}
              </button>
            )}

            {state === "done" && message && (
              <p className="flex items-center gap-2 rounded-xl bg-emerald-500/15 p-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" /> {message}
              </p>
            )}
            {(state === "error" || state === "rate_limited") && message && (
              <p className="flex items-center gap-2 rounded-xl bg-red-500/15 p-2.5 text-xs font-semibold text-red-700 dark:text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" /> {message}
              </p>
            )}

            <div className="flex items-center justify-between gap-2">
              <Link href="/templates" onClick={() => setCartOpen(false)} className="text-xs font-semibold accent-text">
                {t("templates")}
              </Link>
              <button className="text-xs text-muted underline" onClick={clearCart}>
                {t("remove")}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
