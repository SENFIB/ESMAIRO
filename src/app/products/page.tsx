"use client";

import Link from "next/link";
import { ArrowLeft, LayoutGrid, Smartphone } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CategoryIcon, AppIcon } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { APPS, ACTIVE_CATEGORIES, TEMPLATES } from "@/lib/catalog";

export default function ProductsPage() {
  const { t, tx } = useApp();

  return (
    <div className="space-y-10 pb-6">
      <PageHero
        eyebrow="ESMAIRO"
        title={t("products")}
        subtitle={tx({
          fa: "قالب‌های وردپرسی و برنامه‌های ESMAIRO را از اینجا ببینید. هر کدام صفحه و آموزش نصب جداگانه دارند.",
          ar: "تصفّح قوالب ووردبريس وتطبيقات ESMAIRO من هنا. لكل منها صفحة ودليل تثبيت منفصل.",
          en: "Browse ESMAIRO WordPress templates and apps here. Each has its own page and install guide.",
        })}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Templates */}
        <section className="glass flex flex-col p-6 md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
              <LayoutGrid className="h-7 w-7" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold">{t("templates")}</h2>
              <p className="mt-1 text-sm text-muted">
                {TEMPLATES.length} {t("templatesCount")} · WordPress
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-muted">
            {tx({
              fa: "قالب‌های آماده برای کسب‌وکارهای مختلف. هر قالب صفحه جدا، قیمت تتر، دانلود و آموزش نصب خودش را دارد.",
              ar: "قوالب جاهزة لأعمال مختلفة. لكل قالب صفحته الخاصة وسعره بالتيثر والتنزيل ودليل التثبيت.",
              en: "Ready-made templates for different businesses. Each template has its own page, USDT price, download and install guide.",
            })}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {ACTIVE_CATEGORIES.map((c) => (
              <Link
                key={c.key}
                href={`/templates?cat=${c.key}`}
                className="inline-flex items-center gap-1.5 rounded-full border line bg-[rgb(var(--glass-rgb)/0.45)] px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5"
              >
                <CategoryIcon name={c.icon} className="h-3.5 w-3.5 accent-text" />
                {tx(c.label)}
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <Link href="/templates" className="btn btn-primary">
              {t("templates")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </Link>
          </div>
        </section>

        {/* Apps */}
        <section className="glass flex flex-col p-6 md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
              <Smartphone className="h-7 w-7" />
            </span>
            <div>
              <h2 className="text-2xl font-extrabold">{t("apps")}</h2>
              <p className="mt-1 text-sm text-muted">
                {APPS.length} {t("appsCount")} · Windows / Android
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-muted">
            {tx({
              fa: "برنامه‌های ESMAIRO برای ویندوز و اندروید. هر برنامه صفحه جدا، دانلود و آموزش نصب خودش را دارد.",
              ar: "تطبيقات ESMAIRO لويندوز وأندرويد. لكل تطبيق صفحته الخاصة والتنزيل ودليل التثبيت.",
              en: "ESMAIRO apps for Windows and Android. Each app has its own page, download and install guide.",
            })}
          </p>
          <div className="mt-5 grid gap-3">
            {APPS.map((app) => (
              <Link
                key={app.slug}
                href={`/apps/${app.slug}`}
                className="surface flex items-center gap-3 p-3 transition hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--hue)_95%_60%/0.12)] accent-text">
                  <AppIcon name={app.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold">{app.name}</span>
                  <span className="block truncate text-xs text-muted">{tx(app.tagline)}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <Link href="/apps" className="btn btn-primary">
              {t("apps")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
