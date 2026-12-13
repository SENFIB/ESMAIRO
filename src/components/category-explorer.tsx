"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, LayoutGrid } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CATEGORY_GRADIENTS, CategoryIcon, GroupIcon } from "@/components/icons";
import { GROUPS, categoriesOfGroup, countTemplates, groupTemplateCount, type GroupKey } from "@/lib/taxonomy";

function grad(pair: [string, string]) {
  return { background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})` };
}

/**
 * Home-page Category Explorer:
 *  - Level 1: 5 parent groups with dedicated gradient icons
 *  - Level 2: child categories of the selected group with large icon cards
 *  - Clicking ANY child category opens a dedicated NEW page (`/templates?cat=<key>`)
 *    displaying ONLY that category's templates.
 */
export function CategoryExplorer() {
  const { t, tx } = useApp();
  const [openKey, setOpenKey] = useState<GroupKey | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const group = GROUPS.find((g) => g.key === openKey) ?? null;

  useEffect(() => {
    if (openKey && panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [openKey]);

  return (
    <div ref={panelRef} className="scroll-mt-28">
      {!group ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {GROUPS.map((g) => {
            const total = groupTemplateCount(g);
            return (
              <button
                key={g.key}
                type="button"
                onClick={() => setOpenKey(g.key)}
                aria-expanded={false}
                className="glass group flex flex-col gap-3 p-4 text-start transition hover:-translate-y-1"
              >
                <span className="flex items-center justify-between gap-2">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                    style={grad(g.gradient)}
                  >
                    <GroupIcon name={g.icon} className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2.5 py-1 text-[0.68rem] font-bold accent-text">
                    {total} {t("templatesCount")}
                  </span>
                </span>
                <span className="text-base font-extrabold">{tx(g.label)}</span>
                <span className="line-clamp-2 text-xs leading-5 text-muted">{tx(g.intro)}</span>
                <span className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {categoriesOfGroup(g).slice(0, 4).map((c) => (
                    <span
                      key={c.key}
                      title={tx(c.label)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border line bg-[rgb(var(--glass-rgb)/0.6)] accent-text"
                    >
                      <CategoryIcon name={c.icon} className="h-3.5 w-3.5" />
                    </span>
                  ))}
                </span>
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold accent-text">
                  {t("viewCategories")} <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-0 ltr:rotate-180" />
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Breadcrumb with dedicated icons */}
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => setOpenKey(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border line bg-[rgb(var(--glass-rgb)/0.6)] px-3 py-1.5 font-semibold transition hover:accent-text"
              aria-label={t("backToCategories")}
              title={t("backToCategories")}
            >
              <ChevronLeft className="h-4 w-4 rtl:hidden" />
              <ChevronLeft className="hidden h-4 w-4 rotate-180 rtl:block" />
              <LayoutGrid className="h-4 w-4 accent-text" />
              {t("backToCategories")}
            </button>
            <span className="text-muted">/</span>
            <span className="inline-flex items-center gap-2 px-1.5 py-1 font-extrabold">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-sm"
                style={grad(group.gradient)}
              >
                <GroupIcon name={group.icon} className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span>{tx(group.label)}</span>
            </span>
            <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2.5 py-0.5 text-[0.7rem] font-bold accent-text">
              {groupTemplateCount(group)} {t("templatesCount")}
            </span>
          </div>

          {/* Clicking any child category opens its dedicated page (/templates?cat=...) */}
          <div className="glass grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoriesOfGroup(group).map((c) => {
              const count = countTemplates(c.key);
              return (
                <Link
                  key={c.key}
                  href={`/templates?cat=${c.key}`}
                  className="glass group flex flex-col gap-3 p-5 text-start transition hover:-translate-y-1"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md transition-transform duration-300 group-hover:scale-105"
                      style={grad(CATEGORY_GRADIENTS[c.key])}
                    >
                      <CategoryIcon name={c.icon} className="h-7 w-7" strokeWidth={2} />
                    </span>
                    <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2.5 py-1 text-[0.72rem] font-bold accent-text">
                      {count} {t("templatesCount")}
                    </span>
                  </span>
                  <span className="text-base font-extrabold">{tx(c.label)}</span>
                  <span className="line-clamp-2 text-xs leading-5 text-muted">{tx(c.intro)}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold accent-text">
                    {t("viewDetails")} <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-0 ltr:rotate-180" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
