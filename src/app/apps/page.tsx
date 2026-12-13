"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { AppCard, PageHero } from "@/components/ui";
import { APPS } from "@/lib/catalog";

export default function AppsPage() {
  const { t, tx } = useApp();
  return (
    <div className="space-y-10 pb-6">
      <PageHero
        eyebrow="ESMAIRO Apps"
        title={t("apps")}
        subtitle={tx({
          fa: "برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب تصویری.",
          ar: "تطبيقات ويندوز والهواتف من ESMAIRO بتحميل مباشر ودليل تثبيت مصور.",
          en: "ESMAIRO apps for Windows and mobile with direct download and visual install guides.",
        })}
      />

      <section className="grid gap-5 md:grid-cols-3">
        {APPS.map((app) => (
          <AppCard key={app.slug} app={app} />
        ))}
      </section>

      <section className="glass flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
            <ShieldAlert className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold">
              {tx({ fa: "نصب روی ویندوز و اندروید", ar: "التثبيت على ويندوز وأندرويد", en: "Installing on Windows & Android" })}
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              {tx({
                fa: "اگر Smart App Control یا Play Protect نصب را متوقف کرد، راهنمای خاموش کردن آن را ببینید.",
                ar: "إذا أوقف Smart App Control أو Play Protect التثبيت، اطّلع على دليل إيقافهما.",
                en: "If Smart App Control or Play Protect blocks the installation, see the step-by-step guide.",
              })}
            </p>
          </div>
        </div>
        <Link href="/install#apps" className="btn btn-primary">
          {t("installGuide")}
        </Link>
      </section>
    </div>
  );
}
