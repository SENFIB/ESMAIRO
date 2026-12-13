"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Globe,
  LayoutGrid,
  LayoutTemplate,
  Menu,
  Moon,
  Settings2,
  ShoppingBag,
  Smartphone,
  Sun,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/components/app-provider";
import { Logo } from "@/components/logo";
import { LiveClock } from "@/components/live-clock";
import { LANG_META, LANGS, type UIKey } from "@/lib/i18n";
import { APPS, CATEGORIES, TEMPLATES } from "@/lib/catalog";
import { GROUPS } from "@/lib/taxonomy";
import { CATEGORY_GRADIENTS, CategoryIcon, GroupIcon } from "@/components/icons";

type TabKey = "home" | "products" | "categories" | "install" | "about" | "contact";

const SIMPLE_NAV: { href: string; key: UIKey; tab: TabKey }[] = [
  { href: "/install", key: "install", tab: "install" },
  { href: "/about", key: "about", tab: "about" },
  { href: "/contact", key: "contact", tab: "contact" },
];

/** Dropdown for "Products" ONLY — never mixes category grids into Products. */
function ProductsMega({ onPick }: { onPick: () => void }) {
  const { t, tx } = useApp();
  return (
    <div className="w-full p-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          href="/templates"
          onClick={onPick}
          className="surface group flex flex-col gap-2.5 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <span className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text">
              <LayoutTemplate className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2 py-0.5 text-[0.68rem] font-bold accent-text">
              {TEMPLATES.length} {t("templatesCount")}
            </span>
          </span>
          <span className="text-sm font-extrabold">{t("templates")}</span>
          <span className="text-xs leading-5 text-muted">
            {tx({
              fa: "مشاهده و دانلود قالب‌های وردپرسی آماده برای هر کسب‌وکار.",
              ar: "تصفّح وتحميل قوالب ووردبريس جاهزة لكل نشاط.",
              en: "Browse and download ready WordPress themes for every business.",
            })}
          </span>
        </Link>

        <Link
          href="/apps"
          onClick={onPick}
          className="surface group flex flex-col gap-2.5 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <span className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text">
              <Smartphone className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2 py-0.5 text-[0.68rem] font-bold accent-text">
              {APPS.length} {t("appsCount")}
            </span>
          </span>
          <span className="text-sm font-extrabold">{t("apps")}</span>
          <span className="text-xs leading-5 text-muted">
            {tx({
              fa: "برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم.",
              ar: "تطبيقات ويندوز والهواتف من ESMAIRO بتنزيل مباشر.",
              en: "ESMAIRO apps for Windows and mobile with direct download.",
            })}
          </span>
        </Link>

        <div className="surface flex flex-col gap-2.5 p-4">
          <span className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text">
              <LayoutGrid className="h-5 w-5" />
            </span>
            <Link href="/products" onClick={onPick} className="rounded-full bg-[hsl(var(--hue)_95%_60%/0.15)] px-2 py-0.5 text-[0.68rem] font-bold accent-text">
              {t("viewAll")}
            </Link>
          </span>
          <Link href="/products" onClick={onPick} className="text-sm font-extrabold hover:accent-text">
            {t("products")}
          </Link>
          <a
            href="/api/wordpress-theme"
            download="esmairo-wordpress-theme.zip"
            onClick={onPick}
            className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-bold accent-text hover:underline"
          >
            <Download className="h-3.5 w-3.5" />
            {tx({
              fa: "دانلود پوسته وردپرس ESMAIRO",
              ar: "تحميل سمة ووردبريس ESMAIRO",
              en: "Download ESMAIRO WP Theme",
            })}
          </a>
        </div>
      </div>
    </div>
  );
}

/** Dropdown for "Categories" ONLY — groups + 20 dedicated categories with icons. */
function CategoriesMega({ onPick }: { onPick: () => void }) {
  const { t, tx } = useApp();
  return (
    <div className="w-full p-4">
      <p className="mb-2 text-xs font-bold text-muted">{t("groups")}</p>
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {GROUPS.map((g) => (
          <Link
            key={g.key}
            href="/#categories"
            onClick={onPick}
            className="flex items-center justify-center gap-2 rounded-xl border line bg-[hsl(var(--hue)_95%_60%/0.12)] px-2.5 py-2 text-center text-[0.74rem] font-bold accent-text transition hover:-translate-y-0.5"
          >
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-white"
              style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
            >
              <GroupIcon name={g.icon} className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{tx(g.label)}</span>
          </Link>
        ))}
      </div>

      <p className="mb-2 text-xs font-bold text-muted">{t("categoriesNav")}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c) => {
          const count = TEMPLATES.filter((x) => x.category === c.key).length;
          const pair = CATEGORY_GRADIENTS[c.key];
          return (
            <Link
              key={c.key}
              href={`/templates?cat=${c.key}`}
              onClick={onPick}
              className="flex items-center gap-2 rounded-xl border line bg-[rgb(var(--glass-rgb)/0.5)] px-2.5 py-2 text-xs font-semibold transition hover:-translate-y-0.5 hover:bg-[hsl(var(--hue)_95%_60%/0.12)]"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ background: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})` }}
              >
                <CategoryIcon name={c.icon} className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">{tx(c.label)}</span>
              <span className="ms-auto text-[0.65rem] text-muted">{count}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function LanguageMenu({ onPick }: { onPick?: () => void }) {
  const { lang, setSettings } = useApp();
  return (
    <div className="glass-strong absolute end-0 top-full z-50 mt-2 w-44 p-1.5" role="menu" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l}
          role="menuitemradio"
          aria-checked={lang === l}
          onClick={() => {
            setSettings({ lang: l });
            onPick?.();
          }}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
            lang === l ? "bg-[hsl(var(--hue)_95%_60%/0.18)] accent-text" : "hover:bg-[hsl(var(--hue)_95%_60%/0.1)]"
          }`}
        >
          <span>{LANG_META[l].label}</span>
          {lang === l && <span className="h-2 w-2 rounded-full bg-[hsl(var(--hue)_95%_50%)]" />}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { t, tx, settings, setSettings, isDark, cart, setCartOpen, setSettingsOpen, mobileOpen, setMobileOpen } = useApp();
  const pathname = usePathname();
  const [hasCatQuery, setHasCatQuery] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<"products" | "categories" | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenus = window.setTimeout(() => {
      setLangOpen(false);
      setMega(null);
      setMobileOpen(false);
      try {
        setHasCatQuery(new URLSearchParams(window.location.search).has("cat"));
      } catch {
        setHasCatQuery(false);
      }
    }, 0);
    return () => window.clearTimeout(closeMenus);
  }, [pathname, setMobileOpen]);

  // Close the dropdown on outside click or Escape (no hover-closing).
  useEffect(() => {
    if (!mega) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-mega]")) setMega(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMega(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mega]);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [langOpen]);

  // Strictly ONE tab receives the active highlight at any moment.
  const activeTab: TabKey | null = (() => {
    if (mega === "products") return "products";
    if (mega === "categories") return "categories";
    if (pathname === "/") return "home";
    if (pathname.startsWith("/install")) return "install";
    if (pathname.startsWith("/about")) return "about";
    if (pathname.startsWith("/contact")) return "contact";
    if (pathname === "/templates" && hasCatQuery) return "categories";
    if (pathname.startsWith("/products") || pathname.startsWith("/templates") || pathname.startsWith("/apps")) return "products";
    return null;
  })();

  const tabClass = (tab: TabKey) =>
    `rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-[hsl(var(--hue)_95%_60%/0.12)] ${
      activeTab === tab ? "accent-text bg-[hsl(var(--hue)_95%_60%/0.16)]" : ""
    }`;

  return (
    <header className="sticky top-3 z-50 page-w">
      <div
        className={`glass-strong flex items-center justify-between gap-3 px-3 py-2.5 transition-all md:px-4 ${
          scrolled ? "shadow-2xl" : ""
        }`}
      >
        <div className="flex items-center gap-3 lg:gap-5">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <Link href="/" className={tabClass("home")}>
              {t("home")}
            </Link>

            <div className="relative" data-mega>
              <button
                type="button"
                className={`${tabClass("products")} flex items-center gap-1`}
                aria-expanded={mega === "products"}
                aria-haspopup="true"
                onClick={() => setMega((m) => (m === "products" ? null : "products"))}
              >
                {t("products")} <ChevronDown className={`h-3.5 w-3.5 transition ${mega === "products" ? "rotate-180" : ""}`} />
              </button>
            </div>

            <div className="relative" data-mega>
              <button
                type="button"
                className={`${tabClass("categories")} flex items-center gap-1`}
                aria-expanded={mega === "categories"}
                aria-haspopup="true"
                onClick={() => setMega((m) => (m === "categories" ? null : "categories"))}
              >
                {t("categoriesNav")} <ChevronDown className={`h-3.5 w-3.5 transition ${mega === "categories" ? "rotate-180" : ""}`} />
              </button>
            </div>

            {SIMPLE_NAV.map((n) => (
              <Link key={n.href} href={n.href} className={tabClass(n.tab)}>
                {t(n.key)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {settings.showClock && (
            <div className="hidden md:block">
              <LiveClock />
            </div>
          )}

          <div className="relative" ref={langRef}>
            <button
              className="btn-icon"
              onClick={() => setLangOpen((v) => !v)}
              aria-label={t("language")}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              title={t("language")}
            >
              <Globe className="h-[1.1rem] w-[1.1rem]" />
            </button>
            {langOpen && <LanguageMenu onPick={() => setLangOpen(false)} />}
          </div>

          <button
            className="btn-icon hidden sm:inline-flex"
            onClick={() => setSettings({ theme: isDark ? "light" : "dark" })}
            aria-label={t("theme")}
            title={t("theme")}
          >
            {isDark ? <Sun className="h-[1.1rem] w-[1.1rem]" /> : <Moon className="h-[1.1rem] w-[1.1rem]" />}
          </button>

          <button className="btn-icon" onClick={() => setSettingsOpen(true)} aria-label={t("settings")} title={t("settings")}>
            <Settings2 className="h-[1.1rem] w-[1.1rem]" />
          </button>

          <Link href="/account" className="btn-icon hidden sm:inline-flex" aria-label={t("account")} title={t("account")}>
            <User className="h-[1.1rem] w-[1.1rem]" />
          </Link>

          <button className="btn-icon" onClick={() => setCartOpen(true)} aria-label={t("cart")} title={t("cart")}>
            <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
            {cart.length > 0 && (
              <span className="absolute -end-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[hsl(var(--hue)_95%_50%)] px-1 text-[0.65rem] font-bold text-white">
                {cart.length}
              </span>
            )}
          </button>

          <button className="btn-icon lg:hidden" onClick={() => setMobileOpen(true)} aria-label={t("menu")}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mega && (
        <div className="mega-enter glass-strong absolute inset-x-0 top-full z-50 mt-2 max-h-[75vh] overflow-y-auto" data-mega>
          {mega === "products" ? <ProductsMega onPick={() => setMega(null)} /> : <CategoriesMega onPick={() => setMega(null)} />}
        </div>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="glass-strong absolute end-3 start-3 top-3 max-h-[88vh] overflow-y-auto p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <Logo compact />
              <button className="btn-icon" onClick={() => setMobileOpen(false)} aria-label={t("close")}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-2">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  activeTab === "home" ? "bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text" : "surface"
                }`}
              >
                {t("home")}
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  activeTab === "products" ? "bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text" : "surface"
                }`}
              >
                {t("products")}
              </Link>
              <Link href="/templates" onClick={() => setMobileOpen(false)} className="surface rounded-xl px-4 py-3 text-sm font-semibold">
                {t("templates")}
              </Link>
              <Link href="/apps" onClick={() => setMobileOpen(false)} className="surface rounded-xl px-4 py-3 text-sm font-semibold">
                {t("apps")}
              </Link>
              {SIMPLE_NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    activeTab === n.tab ? "bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text" : "surface"
                  }`}
                >
                  {t(n.key)}
                </Link>
              ))}
              <p className="mt-2 px-1 text-xs font-bold text-muted">{t("categoriesNav")}</p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.key}
                    href={`/templates?cat=${c.key}`}
                    onClick={() => setMobileOpen(false)}
                    className="surface flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
                  >
                    <CategoryIcon name={c.icon} className="h-4 w-4 accent-text" />
                    <span className="truncate">{tx(c.label)}</span>
                  </Link>
                ))}
              </div>
              <Link href="/account" onClick={() => setMobileOpen(false)} className="surface rounded-xl px-4 py-3 text-sm font-semibold">
                {t("account")}
              </Link>
              <button
                className="btn btn-primary mt-2"
                onClick={() => {
                  setMobileOpen(false);
                  setSettingsOpen(true);
                }}
              >
                <Settings2 className="h-4 w-4" /> {t("settings")}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
