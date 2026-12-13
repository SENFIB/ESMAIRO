"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Globe, Monitor, Moon, Smartphone, Sun, X } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { CategoryIcon } from "@/components/icons";
import { getCategory, type Template } from "@/lib/catalog";
import { SECTION_TITLES, getDesign, type Design, type SectionKind } from "@/lib/designs";
import { templateImages } from "@/lib/media";
import { formatPrice } from "@/lib/pricing";
import { LANG_META, LANGS, pick, t as translate, type Lang, type L10n, type UIKey } from "@/lib/i18n";

/* ------------------------------------------------------------------ */
/* Preview-scoped state: language, theme and direction INSIDE the frame */
/* ------------------------------------------------------------------ */

type PreviewState = { lang: Lang; dark: boolean; dir: "rtl" | "ltr" };

type Ctx = {
  t: (key: UIKey) => string;
  tx: (value: L10n) => string;
  price: (usdt: number) => string;
  dir: "rtl" | "ltr";
  lang: Lang;
};

function makeCtx(state: PreviewState): Ctx {
  return {
    t: (key) => translate(key, state.lang),
    tx: (value) => pick(value, state.lang),
    price: (usdt) => formatPrice(usdt, state.lang),
    dir: state.dir,
    lang: state.lang,
  };
}

function palette(d: Design, dark: boolean): React.CSSProperties {
  return {
    "--m-bg": dark ? `hsl(${d.hue} 32% 7%)` : `hsl(${d.hue} 45% 97%)`,
    "--m-card": dark ? `hsl(${d.hue} 26% 12%)` : "#ffffff",
    "--m-text": dark ? `hsl(${d.hue} 22% 94%)` : `hsl(${d.hue} 30% 13%)`,
    "--m-muted": dark ? `hsl(${d.hue} 14% 68%)` : `hsl(${d.hue} 14% 44%)`,
    "--m-accent": `hsl(${d.hue} ${d.sat}% ${dark ? 64 : 46}%)`,
    "--m-accent2": `hsl(${(d.hue + 32) % 360} ${Math.min(85, d.sat + 12)}% ${dark ? 52 : 58}%)`,
    "--m-soft": `hsl(${d.hue} ${d.sat}% ${dark ? 64 : 50}% / ${dark ? 0.18 : 0.1})`,
    "--m-line": dark ? `hsl(${d.hue} 20% 22%)` : `hsl(${d.hue} 25% 88%)`,
    "--m-hero": `linear-gradient(135deg, hsl(${d.hue} ${d.sat}% ${dark ? 14 : 94}%), hsl(${(d.hue + 28) % 360} ${d.sat}% ${dark ? 9 : 85}%))`,
  } as React.CSSProperties;
}

function Btn({ children, primary = false, small = false }: { children: React.ReactNode; primary?: boolean; small?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full font-bold ${small ? "px-2.5 py-1 text-[8px]" : "px-3.5 py-1.5 text-[9px]"}`}
      style={primary ? { background: "linear-gradient(135deg,var(--m-accent),var(--m-accent2))", color: "#fff" } : { border: "1px solid var(--m-line)", color: "var(--m-text)" }}
    >
      {children}
    </span>
  );
}

function Line({ w = "100%", strong = false }: { w?: string; strong?: boolean }) {
  return <span className="block rounded-full" style={{ width: w, height: strong ? 7 : 4, background: strong ? "var(--m-text)" : "var(--m-muted)", opacity: strong ? 0.8 : 0.25 }} />;
}

function Photo({ src, className = "", h }: { src: string; className?: string; h?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" loading="lazy" className={`w-full max-w-full object-cover ${className}`} style={h ? { height: h } : undefined} />
  );
}

function Section({ kind, d, tpl, images, ctx, mobile }: { kind: SectionKind; d: Design; tpl: Template; images: string[]; ctx: Ctx; mobile?: boolean }) {
  const cat = getCategory(tpl.category)!;
  const items = d.content.items;
  const { t, tx, price } = ctx;
  const cols = mobile ? 2 : kind === "products" || kind === "latest" || kind === "best" || kind === "gallery" || kind === "team" ? 4 : 3;

  const head = (label?: L10n) => (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <span className="mb-1 block h-1 w-8 rounded-full" style={{ background: "var(--m-accent)" }} />
        <h4 className="text-[13px] font-extrabold" style={{ color: "var(--m-text)" }}>{label ? tx(label) : tx(SECTION_TITLES[kind])}</h4>
      </div>
      <span className="text-[9px] font-semibold" style={{ color: "var(--m-accent)" }}>{t("viewAll")}</span>
    </div>
  );

  const card = (it: L10n, i: number, withPrice = false) => (
    <div key={i} className="overflow-hidden rounded-xl" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
      <Photo src={images[i % images.length]} h={76} />
      <div className="p-2.5">
        <p className="truncate text-[10px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</p>
        <div className="mt-1 space-y-1"><Line w="85%" /><Line w="55%" /></div>
        {withPrice && <p className="mt-1.5 whitespace-nowrap text-[10px] font-extrabold" style={{ color: "var(--m-accent)" }}>{price(9 + i)}</p>}
      </div>
    </div>
  );

  switch (kind) {
    case "search":
      return (
        <section className="px-4 py-4">
          <div className="rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
            <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5" style={{ background: "var(--m-soft)" }}>
              <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" style={{ color: "var(--m-accent)" }} />
              <span className="text-[9px]" style={{ color: "var(--m-muted)" }}>{t("searchPlaceholder")}</span>
              <span className="ms-auto"><Btn primary small>{t("searching")}</Btn></span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {items.map((it, i) => (
                <span key={i} className="rounded-full px-2 py-0.5 text-[8px] font-semibold" style={{ background: "var(--m-soft)", color: "var(--m-text)" }}>{tx(it)}</span>
              ))}
            </div>
          </div>
        </section>
      );

    case "offer":
      return (
        <section className="px-4 py-4">
          <div className="grid gap-2 rounded-xl p-3" style={{ background: "linear-gradient(120deg,var(--m-accent),var(--m-accent2))", gridTemplateColumns: mobile ? "1fr" : "0.9fr 1.5fr" }}>
            <div className="text-white">
              <p className="text-[12px] font-black">{tx(SECTION_TITLES.offer)}</p>
              <p className="text-[8px] opacity-90">{tx(d.content.hero)}</p>
              <div className="mt-2 flex gap-1">
                {["02", "14", "37"].map((n, i) => (
                  <span key={i} className="rounded-md bg-black/25 px-1.5 py-1 text-[9px] font-black tabular-nums">{n}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {items.slice(0, 3).map((it, i) => (
                <div key={i} className="overflow-hidden rounded-lg bg-white/95">
                  <Photo src={images[i % images.length]} h={44} />
                  <div className="p-1.5">
                    <p className="truncate text-[8px] font-bold text-slate-800">{tx(it)}</p>
                    <p className="text-[8px] font-extrabold" style={{ color: "var(--m-accent)" }}>{price(6 + i)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "carousel":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="relative">
            <div className="flex gap-2 overflow-hidden">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="min-w-0 flex-1 overflow-hidden rounded-xl" style={{ border: "1px solid var(--m-line)" }}>
                  <Photo src={images[i % images.length]} h={mobile ? 60 : 78} />
                </div>
              ))}
            </div>
            {!mobile && (
              <>
                <span className="absolute start-1 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white" style={{ background: "rgba(0,0,0,.45)" }}><ChevronLeft className="h-3 w-3" /></span>
                <span className="absolute end-1 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white" style={{ background: "rgba(0,0,0,.45)" }}><ChevronRight className="h-3 w-3" /></span>
              </>
            )}
            <div className="mt-1.5 flex justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1 w-3 rounded-full" style={{ background: i === 0 ? "var(--m-accent)" : "var(--m-line)" }} />
              ))}
            </div>
          </div>
        </section>
      );

    case "best":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${mobile ? 2 : 4}, minmax(0,1fr))` }}>
            {items.map((it, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl p-2" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white" style={{ background: "var(--m-accent)" }}>{i + 1}</span>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</p>
                  <p className="text-[9px] font-extrabold" style={{ color: "var(--m-accent)" }}>{price(7 + i * 2)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case "classifieds":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${mobile ? 1 : 3}, minmax(0,1fr))` }}>
            {items.slice(0, 3).map((it, i) => (
              <div key={i} className="overflow-hidden rounded-xl" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                <div className="flex gap-2 p-2">
                  <div className="w-16 shrink-0 overflow-hidden rounded-lg"><Photo src={images[i % images.length]} h={52} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[9px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</p>
                    <p className="text-[9px] font-extrabold" style={{ color: "var(--m-accent)" }}>{price(12 + i * 5)}</p>
                    <p className="mt-1 text-[8px]" style={{ color: "var(--m-muted)" }}>{t("listingMeta")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case "services":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
            {items.map((it, i) => (
              <div key={i} className="rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--m-soft)" }}>
                  <CategoryIcon name={cat.icon} className="h-4 w-4" style={{ color: "var(--m-accent)" }} />
                </span>
                <p className="truncate text-[10px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</p>
                <div className="mt-1.5 space-y-1"><Line w="90%" /><Line w="60%" /></div>
              </div>
            ))}
          </div>
        </section>
      );

    case "gallery":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${mobile ? 2 : 4}, minmax(0,1fr))` }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl" style={{ border: "1px solid var(--m-line)" }}>
                <Photo src={images[i % images.length]} h={90} />
              </div>
            ))}
          </div>
        </section>
      );

    case "products":
    case "latest":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
            {items.map((it, i) => card(it, i, true))}
          </div>
        </section>
      );

    case "menu":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: mobile ? "1fr" : "1.2fr 0.8fr" }}>
            <div className="space-y-2 rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
              {items.map((it, i) => (
                <div key={i} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" style={{ color: "var(--m-accent)" }} />
                    <span className="text-[10px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</span>
                  </span>
                  <span className="flex-1 border-b border-dashed" style={{ borderColor: "var(--m-line)" }} />
                  <span className="text-[10px] font-extrabold" style={{ color: "var(--m-accent)" }}>{price(6 + i * 2)}</span>
                </div>
              ))}
            </div>
            <div className="overflow-hidden rounded-xl" style={{ border: "1px solid var(--m-line)" }}>
              <Photo src={images[0]} className="h-full min-h-24" />
            </div>
          </div>
        </section>
      );

    case "booking":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: mobile ? "1fr" : "1fr 1.2fr" }}>
            <div className="space-y-2 rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
              {items.slice(0, 3).map((it, i) => (
                <div key={i} className="rounded-lg px-2.5 py-2 text-[9px] font-semibold" style={{ background: "var(--m-soft)", color: "var(--m-text)" }}>{tx(it)}</div>
              ))}
              <div className="pt-1"><Btn primary>{tx(d.content.cta)}</Btn></div>
            </div>
            <div className="grid grid-cols-5 gap-1.5 rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
              {Array.from({ length: 15 }).map((_, i) => (
                <span key={i} className="flex aspect-square items-center justify-center rounded-md text-[8px] font-bold" style={i === 9 ? { background: "var(--m-accent)", color: "#fff" } : { background: "var(--m-soft)", color: "var(--m-muted)" }}>{i + 1}</span>
              ))}
            </div>
          </div>
        </section>
      );

    case "team":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${mobile ? 2 : 4}, minmax(0,1fr))` }}>
            {items.map((it, i) => (
              <div key={i} className="overflow-hidden rounded-xl" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                <Photo src={images[i % images.length]} h={64} />
                <div className="p-2 text-center">
                  <p className="truncate text-[10px] font-bold" style={{ color: "var(--m-text)" }}>{tx(it)}</p>
                  <span className="mx-auto mt-1 block"><Line w="50%" /></span>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case "posts":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>
            {items.map((it, i) => card(it, i))}
          </div>
        </section>
      );

    case "pricing":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${mobile ? 1 : 3}, minmax(0,1fr))` }}>
            {items.slice(0, 3).map((it, i) => {
              const featured = i === 1;
              return (
                <div key={i} className="rounded-xl p-3" style={featured ? { background: "linear-gradient(160deg,var(--m-accent),var(--m-accent2))" } : { background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                  <p className="text-[10px] font-bold" style={{ color: featured ? "#fff" : "var(--m-text)" }}>{tx(it)}</p>
                  <p className="my-1 text-[15px] font-black" style={{ color: featured ? "#fff" : "var(--m-accent)" }}>{price(9 + i * 5)}</p>
                  <div className="space-y-1"><Line w="90%" /><Line w="70%" /></div>
                </div>
              );
            })}
          </div>
        </section>
      );

    case "stats":
      return (
        <section className="px-4 py-4">
          <div className="grid grid-cols-4 gap-2.5">
            {items.map((it, i) => (
              <div key={i} className="rounded-xl p-3 text-center" style={{ background: "var(--m-soft)" }}>
                <p className="text-[15px] font-black" style={{ color: "var(--m-accent)" }}>{(i + 2) * 137}+</p>
                <p className="mt-0.5 truncate text-[9px] font-semibold" style={{ color: "var(--m-muted)" }}>{tx(it)}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "testimonials":
      return (
        <section className="px-4 py-4">
          {head()}
          <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${mobile ? 1 : 2}, minmax(0,1fr))` }}>
            {items.slice(0, 2).map((it, i) => (
              <div key={i} className="flex gap-2.5 rounded-xl p-3" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)" }}>
                <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full"><Photo src={images[i % images.length]} className="h-9" /></span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex gap-0.5" style={{ color: "var(--m-accent)" }}>{Array.from({ length: 5 }).map((_, s) => <span key={s} className="text-[9px]">★</span>)}</div>
                  <Line w="95%" /><div className="h-1" /><Line w="75%" />
                  <p className="mt-1.5 text-[9px] font-bold" style={{ color: "var(--m-muted)" }}>{tx(it)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    default:
      return (
        <section className="px-4 py-4">
          {head(SECTION_TITLES.contact)}
          <div className="grid overflow-hidden rounded-xl" style={{ background: "var(--m-card)", border: "1px solid var(--m-line)", gridTemplateColumns: mobile ? "1fr" : "1fr 1fr" }}>
            <div className="space-y-2 p-3">
              <Line w="70%" strong /><Line w="95%" /><Line w="85%" />
              <div className="pt-1"><Btn primary>{tx(d.content.cta)}</Btn></div>
            </div>
            <Photo src={images[1] ?? images[0]} className="h-full min-h-24" />
          </div>
        </section>
      );
  }
}

function TemplatePageMock({ tpl, mobile = false, state }: { tpl: Template; mobile?: boolean; state: PreviewState }) {
  const cat = getCategory(tpl.category)!;
  const d = getDesign(tpl);
  const images = templateImages(tpl);
  const ctx = makeCtx(state);
  const { t, tx, dir } = ctx;
  const heroVariant = (tpl.slug.length + d.hue) % 3;

  const heroText = (
    <div className={mobile ? "space-y-2 text-center" : "space-y-2"}>
      <span className="inline-block rounded-full px-2 py-0.5 text-[8px] font-bold text-white" style={{ background: "var(--m-accent)" }}>{tx(cat.label)}</span>
      <h3 className="text-[17px] font-black leading-snug" style={{ color: "var(--m-text)" }}>{tx(tpl.variant)}</h3>
      <p className="text-[10px] leading-4" style={{ color: "var(--m-muted)" }}>{tx(d.content.hero)}</p>
      <div className={`flex flex-wrap gap-2 pt-1 ${mobile ? "justify-center" : ""}`}>
        <Btn primary>{tx(d.content.cta)}</Btn>
        <Btn>{t("contact")}</Btn>
      </div>
    </div>
  );

  return (
    <div dir={dir} className="overflow-hidden text-start" style={{ ...palette(d, state.dark), direction: dir, background: "var(--m-bg)" }}>
      <div className="flex items-center justify-between gap-3 px-4 py-3" style={{ background: "var(--m-card)", borderBottom: "1px solid var(--m-line)" }}>
        <span className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg text-[9px] font-black text-white" style={{ background: "linear-gradient(135deg,var(--m-accent),var(--m-accent2))" }}>{tx(tpl.variant).slice(0, 1)}</span>
          <span className="text-[11px] font-extrabold" style={{ color: "var(--m-text)" }}>{tx(cat.label)}</span>
        </span>
        {!mobile && (
          <span className="flex items-center gap-3 text-[9px] font-semibold" style={{ color: "var(--m-muted)" }}>
            <span>{t("home")}</span>
            <span>{tx(SECTION_TITLES[d.sections[0]])}</span>
            <span>{tx(SECTION_TITLES.gallery)}</span>
            <span>{t("contact")}</span>
          </span>
        )}
        <span className="rounded-full px-2.5 py-1 text-[9px] font-bold text-white" style={{ background: "var(--m-accent)" }}>{tx(d.content.cta)}</span>
      </div>

      {heroVariant === 0 && (
        <div className="flex items-center gap-4 px-4 py-5" style={{ background: "var(--m-hero)", flexDirection: mobile ? "column" : "row" }}>
          <div className="min-w-0 flex-1">{heroText}</div>
          <div className="w-2/5 shrink-0 overflow-hidden rounded-2xl" style={{ display: mobile ? "none" : undefined, border: "1px solid var(--m-line)" }}>
            <Photo src={images[0]} h={128} />
          </div>
        </div>
      )}

      {heroVariant === 1 && (
        <div className="relative overflow-hidden">
          <Photo src={images[0]} h={160} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.82), rgba(0,0,0,.25))" }} />
          <div className="absolute inset-0 flex items-center px-4">
            <div className="max-w-[72%] space-y-1.5">
              <span className="inline-block rounded-full px-2 py-0.5 text-[8px] font-bold text-white" style={{ background: "var(--m-accent)" }}>{tx(cat.label)}</span>
              <h3 className="text-[16px] font-black leading-snug text-white">{tx(tpl.variant)}</h3>
              <p className="text-[9px] leading-4 text-white/80">{tx(d.content.hero)}</p>
              <div className="flex gap-2 pt-1"><Btn primary>{tx(d.content.cta)}</Btn></div>
            </div>
          </div>
        </div>
      )}

      {heroVariant === 2 && (
        <div className="px-4 py-5 text-center" style={{ background: "var(--m-hero)" }}>
          <div className="mx-auto max-w-[85%]">{heroText}</div>
          <div className="mt-3 flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl" style={{ border: "1px solid var(--m-line)", width: mobile ? 70 : 92 }}>
                <Photo src={images[i % images.length]} h={56} />
              </div>
            ))}
          </div>
        </div>
      )}

      {d.sections.map((kind, i) => (
        <Section key={`${kind}-${i}`} kind={kind} d={d} tpl={tpl} images={images} ctx={ctx} mobile={mobile} />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3" style={{ background: state.dark ? "hsl(0 0% 4%)" : `hsl(${d.hue} 30% 14%)` }}>
        <span className="text-[10px] font-extrabold text-white/90">{tx(cat.label)}</span>
        <span className="text-[8px] text-white/60">{t("footerRights")}</span>
      </div>
    </div>
  );
}

function ScaledMock({ tpl, designWidth, mobile, crop, state }: { tpl: Template; designWidth: number; mobile?: boolean; crop?: boolean; state: PreviewState }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const defaultScale = crop ? 0.38 : mobile ? 0.62 : 0.72;
  const defaultHeight = mobile ? 1750 : 1250;
  const [scale, setScale] = useState(defaultScale);
  const [full, setFull] = useState(defaultHeight);

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current?.clientWidth ?? 0;
      const h = innerRef.current?.scrollHeight ?? 0;
      if (w > 0) setScale(w / designWidth);
      if (h > 100) setFull(h);
    };
    measure();
    const raf = window.requestAnimationFrame(measure);
    const t1 = window.setTimeout(measure, 150);
    const t2 = window.setTimeout(measure, 600);
    const t3 = window.setTimeout(measure, 1400);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && wrapRef.current) ro.observe(wrapRef.current);
    if (ro && innerRef.current) ro.observe(innerRef.current);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [designWidth, state.lang, state.dark, state.dir]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full max-w-full overflow-hidden"
      style={{ contain: "paint", ...(crop ? { aspectRatio: "16 / 10" } : { height: Math.max(320, Math.round(full * scale)) }) }}
    >
      <div
        ref={innerRef}
        className="absolute top-0 left-0"
        style={{ width: designWidth, maxWidth: "none", transform: `scale(${scale})`, transformOrigin: "top left", willChange: "transform" }}
      >
        <TemplatePageMock tpl={tpl} mobile={mobile} state={state} />
      </div>
    </div>
  );
}

/** Controls that only affect the preview frame (not the site itself). */
function PreviewToolbar({ state, onChange }: { state: PreviewState; onChange: (patch: Partial<PreviewState>) => void }) {
  const { t } = useApp();
  const seg = "flex rounded-xl border line p-0.5";
  const btn = (active: boolean) =>
    `rounded-lg px-2 py-1 text-[11px] font-bold transition ${active ? "bg-[hsl(var(--hue)_95%_60%/0.22)] accent-text" : "text-muted hover:text-[var(--text)]"}`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="flex items-center gap-1 text-[11px] font-semibold text-muted"><Globe className="h-3.5 w-3.5" /> {t("language")}</span>
      <div className={seg}>
        {LANGS.map((l) => (
          <button key={l} type="button" className={btn(state.lang === l)} aria-pressed={state.lang === l} onClick={() => onChange({ lang: l, dir: LANG_META[l].dir })}>
            {LANG_META[l].label}
          </button>
        ))}
      </div>
      <div className={seg}>
        <button type="button" className={btn(!state.dark)} aria-pressed={!state.dark} onClick={() => onChange({ dark: false })} title={t("themeLight")}>
          <Sun className="h-3.5 w-3.5" />
        </button>
        <button type="button" className={btn(state.dark)} aria-pressed={state.dark} onClick={() => onChange({ dark: true })} title={t("themeDark")}>
          <Moon className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className={seg}>
        <button type="button" className={btn(state.dir === "rtl")} aria-pressed={state.dir === "rtl"} onClick={() => onChange({ dir: "rtl" })}>RTL</button>
        <button type="button" className={btn(state.dir === "ltr")} aria-pressed={state.dir === "ltr"} onClick={() => onChange({ dir: "ltr" })}>LTR</button>
      </div>
    </div>
  );
}

function usePreviewState(tpl: Template, appLang: Lang, appDir: "rtl" | "ltr") {
  const d = getDesign(tpl);
  const [state, setState] = useState<PreviewState>({ lang: appLang, dark: d.tone === "deep", dir: appDir });
  const onChange = (patch: Partial<PreviewState>) => setState((s) => ({ ...s, ...patch }));
  return { state, onChange };
}

/** Card preview: screenshot-like crop of the template's own page. */
export function TemplatePreviewVisual({ tpl }: { tpl: Template }) {
  const { lang, dir } = useApp();
  const d = getDesign(tpl);
  const state: PreviewState = { lang, dark: d.tone === "deep", dir };
  const poster = templateImages(tpl)[0];
  return (
    <div className="transition-transform duration-500 group-hover:scale-[1.02]" style={{ backgroundImage: `url("${poster}")`, backgroundSize: "cover", backgroundPosition: "center" }}>
      <ScaledMock tpl={tpl} designWidth={900} crop state={state} />
    </div>
  );
}

/** Detail page: full page preview + phone view + preview-only controls. */
export function TemplatePreviewShowcase({ tpl }: { tpl: Template }) {
  const { lang, dir } = useApp();
  const { state, onChange } = usePreviewState(tpl, lang, dir);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PreviewToolbar state={state} onChange={onChange} />
        <span className="rounded-full border line px-2 py-1 text-[10px] font-semibold text-muted">
          {state.lang.toUpperCase()} · {state.dark ? "Dark" : "Light"} · {state.dir.toUpperCase()}
        </span>
      </div>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 overflow-hidden rounded-xl border line shadow-lg">
          <div className="flex items-center gap-2 border-b line bg-[rgb(var(--glass-rgb)/0.5)] px-3 py-2">
            <span className="flex gap-1">
              <i className="h-2 w-2 rounded-full bg-red-400" />
              <i className="h-2 w-2 rounded-full bg-amber-400" />
              <i className="h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span dir="ltr" className="mx-auto max-w-full truncate rounded-md border line bg-[rgb(var(--glass-rgb)/0.6)] px-2 py-0.5 text-[10px] font-medium text-muted">
              esmairo.com/{tpl.slug}
            </span>
          </div>
          <ScaledMock tpl={tpl} designWidth={1000} state={state} />
        </div>
        <div className="hidden min-w-0 lg:block">
          <div className="sticky top-28 w-full overflow-hidden rounded-[1.4rem] border-4 border-slate-900/90 shadow-xl">
            <ScaledMock tpl={tpl} designWidth={380} mobile state={state} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Full-screen live preview with device / language / theme / direction switch. */
export function TemplatePreviewModal({ tpl, onClose }: { tpl: Template; onClose: () => void }) {
  const { t, tx, lang, dir } = useApp();
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const { state, onChange } = usePreviewState(tpl, lang, dir);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggleBtn = (active: boolean) =>
    `flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${active ? "btn-primary !shadow-none" : "text-muted hover:text-[var(--text)]"}`;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={t("preview")}>
      <div className="glass-strong fade-in flex max-h-[92vh] w-[min(1180px,100%)] flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b line p-4">
          <div className="min-w-0">
            <h2 className="truncate font-extrabold">{tx(tpl.localizedName)}</h2>
            <p className="truncate text-xs text-muted">{t("livePreview")}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border line p-1" role="tablist" aria-label={t("preview")}>
              <button type="button" role="tab" aria-selected={device === "desktop"} className={toggleBtn(device === "desktop")} onClick={() => setDevice("desktop")}>
                <Monitor className="h-4 w-4" />
              </button>
              <button type="button" role="tab" aria-selected={device === "mobile"} className={toggleBtn(device === "mobile")} onClick={() => setDevice("mobile")}>
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
            <button className="btn-icon" onClick={onClose} aria-label={t("close")}>
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="border-b line px-4 py-2">
          <PreviewToolbar state={state} onChange={onChange} />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {device === "desktop" ? (
            <div className="overflow-hidden rounded-xl border line shadow-xl">
              <ScaledMock tpl={tpl} designWidth={1100} state={state} />
            </div>
          ) : (
            <div className="mx-auto w-[min(380px,100%)] overflow-hidden rounded-[2rem] border-8 border-slate-900 shadow-2xl">
              <ScaledMock tpl={tpl} designWidth={380} mobile state={state} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
