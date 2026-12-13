"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { PageHero } from "@/components/ui";
import { BRAND } from "@/lib/catalog";

type Status = "idle" | "sending" | "ok" | "rate_limited" | "error";

export default function ContactPage() {
  const { t, tx, lang } = useApp();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", website: "" });

  const onChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale: lang, emailOnly: lang === "fa" }),
      });
      if (res.status === 429) {
        setStatus("rate_limited");
        return;
      }
      if (!res.ok) throw new Error("request_failed");
      setStatus("ok");
      setForm({ name: "", email: "", phone: "", subject: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-10 pb-6">
      <PageHero
        eyebrow={t("contact")}
        title={t("contact")}
        subtitle={tx({
          fa: "آدرس ایمیل خود را وارد کنید و روی دکمه ارسال بزنید تا با شما در ارتباط باشیم.",
          ar: "لديك سؤال أو طلب مخصص؟ اكتب رسالتك وسنرد عليك في أقرب وقت.",
          en: "Questions or a custom request? Write to us and we will reply as soon as possible.",
        })}
      />

      {lang === "fa" ? (
        /* Persian: strictly email input + Send button; owner email stays hidden server-side; max 1 per 24h */
        <section className="mx-auto max-w-xl">
          <form onSubmit={onSubmit} className="glass-strong grid gap-4 p-6 md:p-8">
            <label className="grid gap-2 text-sm font-bold">
              {t("email")}
              <input
                className="field"
                type="email"
                required
                maxLength={180}
                value={form.email}
                onChange={onChange("email")}
                placeholder={t("emailOnlyPlaceholder")}
                dir="ltr"
              />
            </label>

            {/* Honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={onChange("website")}
              className="absolute h-0 w-0 opacity-0"
              aria-hidden="true"
            />

            <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {status === "sending" ? t("sending") : t("emailOnlySend")}
            </button>

            {status === "ok" && (
              <p className="flex items-center gap-2 rounded-xl bg-emerald-500/15 p-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" /> {t("emailOnlySent")}
              </p>
            )}
            {status === "rate_limited" && (
              <p className="flex items-center gap-2 rounded-xl bg-amber-500/15 p-3 text-sm font-semibold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" /> {t("rateLimited")}
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-700 dark:text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" /> {t("sentFail")}
              </p>
            )}
          </form>
        </section>
      ) : (
        <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="space-y-4">
            <a
              href={`https://t.me/${BRAND.telegram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex items-center gap-4 p-5 transition hover:-translate-y-0.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
                <Send className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-muted">Telegram</span>
                <span className="font-bold">{BRAND.telegram}</span>
              </span>
            </a>
            <div className="surface p-5 text-sm leading-7 text-muted">
              {tx({
                fa: "پشتیبانی برای قالب‌ها و برنامه‌ها فعال است.",
                ar: "الدعم متاح للقوالب والتطبيقات.",
                en: "Support is available for templates and applications.",
              })}
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass-strong grid gap-4 p-6 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                {t("name")}
                <input className="field" required maxLength={120} value={form.name} onChange={onChange("name")} />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                {t("email")}
                <input className="field" type="email" required maxLength={180} value={form.email} onChange={onChange("email")} dir="ltr" />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                {t("phone")}
                <input className="field" maxLength={40} value={form.phone} onChange={onChange("phone")} dir="ltr" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                {t("subject")}
                <input className="field" required maxLength={200} value={form.subject} onChange={onChange("subject")} />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm font-semibold">
              {t("message")}
              <textarea className="field" required maxLength={4000} value={form.message} onChange={onChange("message")} />
            </label>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={onChange("website")}
              className="absolute h-0 w-0 opacity-0"
              aria-hidden="true"
            />

            <button type="submit" className="btn btn-primary justify-self-start" disabled={status === "sending"}>
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {status === "sending" ? t("sending") : t("send")}
            </button>

            {status === "ok" && (
              <p className="flex items-center gap-2 rounded-xl bg-emerald-500/15 p-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> {t("sentOk")}
              </p>
            )}
            {status === "rate_limited" && (
              <p className="flex items-center gap-2 rounded-xl bg-amber-500/15 p-3 text-sm font-semibold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" /> {t("rateLimited")}
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-700 dark:text-red-300">
                <AlertTriangle className="h-4 w-4" /> {t("sentFail")}
              </p>
            )}
          </form>
        </section>
      )}
    </div>
  );
}
