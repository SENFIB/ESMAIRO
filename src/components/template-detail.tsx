"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, BookOpen, Check, ShoppingBag } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CategoryIcon } from "@/components/icons";
import { CategoryBadge, PluginList, SectionTitle, TemplateCard } from "@/components/ui";
import { TemplatePreviewModal, TemplatePreviewShowcase } from "@/components/template-preview";
import { PaidDownload } from "@/components/download-button";
import { BASE_PLUGINS, PLUGINS, buildTemplateInstallSteps, getCategory, getTemplate, TEMPLATES, type PluginKey } from "@/lib/catalog";
import { SECTION_TITLES, getDesign } from "@/lib/designs";

export function TemplateDetail({ slug }: { slug: string }) {
  const { t, tx, price, resolvedPrice, addToCart, inCart } = useApp();
  const [previewOpen, setPreviewOpen] = useState(false);
  const tpl = getTemplate(slug);
  if (!tpl) return null;

  const cat = getCategory(tpl.category)!;
  const design = getDesign(tpl);
  const plugins = Array.from(new Set<PluginKey>([...design.plugins, ...BASE_PLUGINS]));
  const related = TEMPLATES.filter((x) => x.category === tpl.category && x.slug !== tpl.slug).slice(0, 3);
  const added = inCart(tpl.slug);
  const steps = buildTemplateInstallSteps(tpl);
  const file = `esmairo-${tpl.slug}.zip`;
  const pair = resolvedPrice(tpl);

  return (
    <div className="space-y-10 pb-6">
      <Link href={`/templates?cat=${cat.key}`} className="inline-flex items-center gap-2 text-sm font-semibold accent-text">
        <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" /> {t("back")} · {tx(cat.label)}
      </Link>

      {/* Intro with the template's own copy (SEO text) */}
      <section className="glass-strong fade-in grid gap-6 p-6 md:p-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={tpl.category} />
            <span className="rounded-full border line px-2.5 py-1 text-xs font-semibold text-muted">{tx(design.layoutName)}</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{tx(tpl.localizedName)}</h1>
          <p className="leading-8">{tx(design.seo)}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button className={`btn ${added ? "btn-ghost" : "btn-primary"}`} onClick={() => addToCart(tpl.slug)} disabled={added}>
              {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              {added ? t("inCart") : `${t("addToCart")} · ${price(pair.usdt, pair.toman)}`}
            </button>
            <PaidDownload slug={tpl.slug} priceLabel={price(pair.usdt, pair.toman)} />
            <a href="#install" className="btn btn-ghost">
              <BookOpen className="h-4 w-4" /> {t("installGuide")}
            </a>
          </div>
        </div>

        <aside className="surface card-pad flex flex-col gap-3 self-start">
          <p className="text-xs text-muted">{t("price")}</p>
          <p className="whitespace-nowrap text-3xl font-black accent-text">{price(pair.usdt, pair.toman)}</p>
          <ul className="grid gap-2 border-t line pt-3 text-sm">
            <li className="flex items-center gap-2"><CategoryIcon name={cat.icon} className="h-4 w-4 accent-text" /> {tx(cat.label)}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 accent-text" /> {t("wpVersion")}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 accent-text" /> {t("themesCount")}</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 accent-text" /> {t("langCount")}: فارسی · العربية · English</li>
          </ul>
          <p className="border-t line pt-3 text-xs leading-5 text-muted">
            {tx({
              fa: "پس از پرداخت، فایل قالب از همین صفحه قابل دانلود است.",
              ar: "بعد الدفع يكون ملف القالب متاحاً للتنزيل من هذه الصفحة.",
              en: "After payment the template file is downloadable from this page.",
            })}
          </p>
        </aside>
      </section>

      {/* Full preview of this template */}
      <section>
        <SectionTitle title={`${t("preview")} — ${tx(tpl.localizedName)}`} />
        <div className="glass p-4 md:p-5">
          <TemplatePreviewShowcase tpl={tpl} />
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => setPreviewOpen(true)}>
              {t("livePreview")}
            </button>
            <PaidDownload slug={tpl.slug} priceLabel={price(tpl.price, tpl.priceToman)} />
          </div>
        </div>
      </section>

      {/* Features of this template */}
      <section>
        <SectionTitle title={t("features")} />
        <ul className="glass grid gap-3 p-5 md:grid-cols-2">
          {design.features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-6">
              <Check className="mt-1 h-4 w-4 shrink-0 accent-text" />
              <span>{tx(f)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {design.sections.map((s, i) => (
            <span key={i} className="rounded-full border line px-3 py-1 text-xs font-semibold text-muted">
              {tx(SECTION_TITLES[s])}
            </span>
          ))}
        </div>
      </section>

      {/* Plugins needed by this template */}
      <section>
        <SectionTitle title={t("requiredPlugins")} />
        <p className="mb-4 max-w-3xl text-sm leading-7 text-muted">
          {tx({
            fa: `افزونه‌های لازم برای ${tpl.localizedName.fa} در فهرست زیر آمده است؛ افزونه‌های پایه برای همه قالب‌ها یکسان است.`,
            ar: `الإضافات اللازمة لـ ${tpl.localizedName.ar} موضحة أدناه، والإضافات الأساسية مشتركة بين كل القوالب.`,
            en: `Plugins required by ${tpl.localizedName.en} are listed below; base plugins are shared by all templates.`,
          })}
        </p>
        {plugins.length ? <>
          <PluginList keys={plugins} />
          <p className="mt-3 text-xs text-muted">{plugins.map((k) => PLUGINS[k].name).join(" · ")}</p>
        </> : null}
      </section>

      {/* Install guide specific to this template */}
      <section id="install" className="scroll-mt-28 space-y-4">
        <SectionTitle title={`${t("installGuide")} — ${tx(tpl.localizedName)}`} />
        <div className="glass space-y-5 p-5 md:p-6">
          <div className="surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-bold">{tx(tpl.localizedName)}</p>
              <p className="truncate font-mono text-xs text-muted">{file}</p>
            </div>
            <PaidDownload slug={tpl.slug} size="sm" />
          </div>
          <ol className="grid gap-4">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--hue)_95%_50%)] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 leading-7">{tx(step)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <SectionTitle title={tx(cat.label)} href={`/templates?cat=${cat.key}`} linkLabel={t("viewAll")} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <TemplateCard key={r.slug} tpl={r} />
            ))}
          </div>
        </section>
      )}

      {previewOpen && <TemplatePreviewModal tpl={tpl} onClose={() => setPreviewOpen(false)} />}
    </div>
  );
}
