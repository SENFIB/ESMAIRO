"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { APPS, TEMPLATES } from "@/lib/catalog";

export function SearchResults({ query }: { query: string }) {
  const { tx } = useApp();
  const normalized = query.trim().toLocaleLowerCase();
  const templates = TEMPLATES.filter((item) =>
    [item.name, item.localizedName.fa, item.localizedName.ar, item.localizedName.en, item.slug]
      .some((value) => value.toLocaleLowerCase().includes(normalized)),
  );
  const apps = APPS.filter((item) =>
    [item.name, item.tagline.fa, item.tagline.ar, item.tagline.en, item.desc.fa, item.desc.ar, item.desc.en]
      .some((value) => value.toLocaleLowerCase().includes(normalized)),
  );

  return (
    <main className="space-y-7 pb-8">
      <section className="glass-strong p-6 md:p-8">
        <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
          <Search className="h-5 w-5" />
        </span>
        <h1 className="text-3xl font-black">
          {tx({ fa: "نتایج جستجو", ar: "نتائج البحث", en: "Search results" })}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {tx({ fa: `عبارت جستجو: «${query}»`, ar: `عبارة البحث: «${query}»`, en: `Search query: “${query}”` })}
        </p>
      </section>

      {templates.length + apps.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((item) => (
            <Link key={item.slug} href={`/templates/${item.slug}`} className="glass p-5 transition hover:-translate-y-1">
              <h2 className="font-extrabold">{item.localizedName.fa}</h2>
              <p className="mt-2 text-sm text-muted">{item.desc.fa}</p>
            </Link>
          ))}
          {apps.map((item) => (
            <Link key={item.slug} href={`/apps/${item.slug}`} className="glass p-5 transition hover:-translate-y-1">
              <h2 className="font-extrabold">{item.name}</h2>
              <p className="mt-2 text-sm text-muted">{item.tagline.fa}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="glass p-6 text-sm text-muted">
          {tx({ fa: "موردی با این عبارت پیدا نشد. عبارت دیگری را امتحان کنید.", ar: "لم يتم العثور على نتائج. جرّب عبارة أخرى.", en: "No matches found. Try another search." })}
        </p>
      )}
    </main>
  );
}
