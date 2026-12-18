"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Download, ShoppingBag, Check, Smartphone, Monitor } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CategoryIcon, AppIcon } from "@/components/icons";
import { ACTIVE_CATEGORIES, PLUGINS, TEMPLATES, type App, type Template, getCategory } from "@/lib/catalog";
import { TemplatePreviewVisual } from "@/components/template-preview";
import { PaidDownload } from "@/components/download-button";
import type { L10n } from "@/lib/i18n";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="glass fade-in relative mt-2 overflow-hidden p-6 md:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-[hsl(var(--hue)_95%_70%/0.35)] blur-3xl" />
      {eyebrow && (
        <span className="mb-3 inline-flex rounded-full border line bg-[rgb(var(--glass-rgb)/0.6)] px-3 py-1 text-xs font-semibold accent-text">
          {eyebrow}
        </span>
      )}
      <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{subtitle}</p>}
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}

export function SectionTitle({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      {href && linkLabel && (
        <Link href={href} className="flex items-center gap-1 text-sm font-semibold accent-text">
          {linkLabel} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
        </Link>
      )}
    </div>
  );
}

export function CategoryBadge({ category }: { category: Template["category"] }) {
  const { tx } = useApp();
  const cat = getCategory(category);
  if (!cat) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2.5 py-1 text-xs font-semibold accent-text">
      <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
      {tx(cat.label)}
    </span>
  );
}

export function TemplateCard({ tpl }: { tpl: Template }) {
  const { t, tx, price, resolvedPrice, addToCart, inCart } = useApp();
  const added = inCart(tpl.slug);
  const pair = resolvedPrice(tpl);
  return (
    <article className="glass group flex h-full flex-col p-5 transition hover:-translate-y-1">
      <Link href={`/templates/${tpl.slug}`} className="flex flex-1 flex-col">
        <div className="relative mb-4 overflow-hidden rounded-[calc(var(--radius)*0.7)] border line">
          <TemplatePreviewVisual tpl={tpl} />
          <span className="absolute bottom-2 end-2 rounded-full bg-slate-900/70 px-2.5 py-1 text-[0.65rem] font-semibold text-white backdrop-blur">
            {t("preview")}
          </span>
        </div>
        <div className="mb-3 flex items-center justify-between">
          <CategoryBadge category={tpl.category} />
          {tpl.featured && <span className="rounded-full bg-[hsl(var(--hue)_95%_50%)] px-2 py-0.5 text-[0.68rem] font-bold text-white">★</span>}
        </div>
        <h3 className="text-base font-extrabold leading-6 group-hover:text-[hsl(var(--hue)_92%_45%)] dark:group-hover:text-[hsl(var(--hue)_100%_74%)] transition-colors">
          {tx(tpl.localizedName)}
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{tx(tpl.desc)}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold accent-text">
          {t("viewDetails")} <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-0 ltr:rotate-180" />
        </span>
      </Link>
      <div className="mt-4 flex items-center justify-between gap-3 border-t line pt-4">
        <div>
          <p className="text-[0.68rem] text-muted">{t("price")}</p>
          <p className="whitespace-nowrap text-base font-extrabold accent-text">{price(pair.usdt, pair.toman)}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            className={`btn !py-2 !text-sm ${added ? "btn-ghost" : "btn-primary"}`}
            onClick={() => addToCart(tpl.slug)}
            disabled={added}
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
            {added ? t("inCart") : t("addToCart")}
          </button>
          <PaidDownload slug={tpl.slug} size="sm" />
        </div>
      </div>
    </article>
  );
}

export function AppCard({ app }: { app: App }) {
  const { t, tx } = useApp();
  return (
    <Link href={`/apps/${app.slug}`} className="glass group flex h-full flex-col gap-4 p-6 transition hover:-translate-y-1">
      <div className="flex items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
          <AppIcon name={app.icon} className="h-7 w-7" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold transition-colors group-hover:text-[hsl(var(--hue)_92%_45%)] dark:group-hover:text-[hsl(var(--hue)_100%_74%)]">{app.name}</h3>
          <p className="text-xs text-muted">v{app.version} · {t("freeApp")}</p>
        </div>
      </div>
      <p className="text-sm leading-6 text-muted">{tx(app.tagline)}</p>
      <PlatformBadges app={app} />
      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold accent-text">
        {t("viewDetails")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
      </span>
    </Link>
  );
}

export function PlatformBadges({ app }: { app: App }) {
  const { t } = useApp();
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {app.windows && (
        <span className="inline-flex items-center gap-1 rounded-full border line px-2.5 py-1"><Monitor className="h-3.5 w-3.5" /> {t("windows")}</span>
      )}
      {app.android && (
        <span className="inline-flex items-center gap-1 rounded-full border line px-2.5 py-1"><Smartphone className="h-3.5 w-3.5" /> {t("android")}</span>
      )}
    </div>
  );
}

export function PluginList({ keys }: { keys: (keyof typeof PLUGINS)[] }) {
  const { tx } = useApp();
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {keys.map((k) => (
        <li key={k} className="surface flex items-start gap-3 p-4">
          <Check className="mt-0.5 h-4 w-4 shrink-0 accent-text" />
          <div>
            <p className="text-sm font-bold">{PLUGINS[k].name}</p>
            <p className="text-xs leading-5 text-muted">{tx(PLUGINS[k].purpose)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CategoryLinks() {
  const { t, tx } = useApp();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {ACTIVE_CATEGORIES.map((c) => {
        const count = TEMPLATES.filter((x) => x.category === c.key).length;
        return (
          <Link
            key={c.key}
            href={`/templates?cat=${c.key}`}
            className="glass group flex flex-col gap-2.5 p-4 transition hover:-translate-y-1"
          >
            <span className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
                <CategoryIcon name={c.icon} className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2 py-0.5 text-[0.68rem] font-bold accent-text">
                {count} {t("templatesCount")}
              </span>
            </span>
            <span className="font-extrabold">{tx(c.label)}</span>
            <span className="line-clamp-2 text-xs leading-5 text-muted">{tx(c.intro)}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold accent-text">
              {t("viewDetails")} <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-0 ltr:rotate-180" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function Feature({ text }: { text: L10n }) {
  const { tx } = useApp();
  return (
    <li className="flex items-start gap-3 text-sm leading-6">
      <Check className="mt-1 h-4 w-4 shrink-0 accent-text" />
      <span>{tx(text)}</span>
    </li>
  );
}

export function DownloadButton({ href, label, disabled = false }: { href: string | null; label: string; disabled?: boolean }) {
  const { t } = useApp();
  if (!href || disabled) {
    return (
      <button className="btn btn-ghost" disabled>
        <Download className="h-4 w-4" /> {label}: {t("soon")}
      </button>
    );
  }
  return (
    <a href={href} className="btn btn-primary" download>
      <Download className="h-4 w-4" /> {label}
    </a>
  );
}
