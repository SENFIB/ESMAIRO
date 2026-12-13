"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CATEGORY_GRADIENTS, CategoryIcon } from "@/components/icons";
import { PageHero, TemplateCard } from "@/components/ui";
import { BASE_PLUGINS, ACTIVE_CATEGORIES, PLUGINS, TEMPLATES, getCategory, type PluginKey } from "@/lib/catalog";

export function TemplatesView({ initialCat }: { initialCat: string }) {
  const { t, tx, lang } = useApp();
  const [active, setActive] = useState<string>(initialCat);
  const [query, setQuery] = useState("");

  const activeCategory = active !== "all" ? getCategory(active) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((tpl) => {
      if (active !== "all" && tpl.category !== active) return false;
      if (!q) return true;
      return (
        tpl.name.toLowerCase().includes(q) ||
        tpl.localizedName.fa.includes(q) ||
        tpl.localizedName.ar.includes(q) ||
        tpl.localizedName.en.toLowerCase().includes(q) ||
        tpl.variant.en.toLowerCase().includes(q) ||
        tpl.variant.fa.includes(q) ||
        tpl.variant.ar.includes(q)
      );
    });
  }, [active, query]);

  const sections = ACTIVE_CATEGORIES.filter((c) => active === "all" || c.key === active)
    .map((c) => ({ cat: c, items: filtered.filter((tpl) => tpl.category === c.key) }))
    .filter((s) => s.items.length > 0);

  const catBrandTitle = (cat: (typeof ACTIVE_CATEGORIES)[number]) =>
    lang === "fa" ? `اسمایرو ${cat.label.fa}` : lang === "ar" ? `إسمايرو ${cat.label.ar}` : `ESMAIRO ${cat.short}`;

  return (
    <div className="space-y-10 pb-6">
      <PageHero
        eyebrow={activeCategory ? t("templates") : tx({ fa: "قالب‌های وردپرس اسمایرو", ar: "قوالب ووردبريس إسمايرو", en: "ESMAIRO · WordPress Templates" })}
        title={activeCategory ? catBrandTitle(activeCategory) : t("templates")}
        subtitle={
          activeCategory
            ? tx(activeCategory.intro)
            : tx({
                fa: "محصول فعال را با پیش‌نمایش اختصاصی و راهنمای نصب مستقل بررسی کنید.",
                ar: "استعرض المنتج المتاح مع معاينته ودليل تثبيت مستقل.",
                en: "Explore the active theme listing, product-specific preview and stand-alone installation guide.",
              })
        }
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActive("all")}
              className={`btn !py-2 !text-sm ${active === "all" ? "btn-primary" : "btn-ghost"}`}
            >
              {t("all")} ({TEMPLATES.length})
            </button>
            {ACTIVE_CATEGORIES.map((c) => {
              const count = TEMPLATES.filter((x) => x.category === c.key).length;
              return (
                <button
                  key={c.key}
                  onClick={() => setActive(c.key)}
                  className={`btn !py-2 !text-sm ${active === c.key ? "btn-primary" : "btn-ghost"}`}
                >
                  <CategoryIcon name={c.icon} className="h-4 w-4" />
                  {tx(c.label)} ({count})
                </button>
              );
            })}
          </div>
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              className="field ps-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx({ fa: "جستجوی قالب...", ar: "ابحث عن قالب...", en: "Search templates..." })}
              aria-label="search"
            />
          </div>
        </div>
      </PageHero>

      {sections.length === 0 && (
        <p className="glass p-10 text-center text-muted">
          {tx({ fa: "نتیجه‌ای پیدا نشد.", ar: "لا توجد نتائج.", en: "No results found." })}
        </p>
      )}

      {sections.map(({ cat, items }) => {
        const pair = CATEGORY_GRADIENTS[cat.key];
        return (
          <section key={cat.key} id={cat.key} className="scroll-mt-28 space-y-5">
            <div className="glass p-5 md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                    style={{ background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})` }}
                  >
                    <CategoryIcon name={cat.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold">{catBrandTitle(cat)}</h2>
                    <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{tx(cat.intro)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 md:max-w-sm md:justify-end">
                  {Array.from(new Set<PluginKey>([...BASE_PLUGINS, ...cat.plugins])).map((p) => PLUGINS[p].name).map((label) => (
                    <span key={label} className="rounded-full border line px-2.5 py-1 text-[0.7rem] font-semibold">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((tpl) => (
                <TemplateCard key={tpl.slug} tpl={tpl} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
