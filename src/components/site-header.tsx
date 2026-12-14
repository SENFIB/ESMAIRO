"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  Download,
  Globe,
  Languages,
  Ellipsis,
  LayoutGrid,
  LayoutTemplate,
  Menu,
  Moon,
  Settings2,
  Search,
  ShoppingBag,
  Smartphone,
  Sun,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/components/app-provider";
import { Logo } from "@/components/logo";
import { LANG_META, LANGS, type UIKey } from "@/lib/i18n";
import { APPS, ACTIVE_CATEGORIES, TEMPLATES } from "@/lib/catalog";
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
function MoreMega({ onPick }: { onPick: () => void }) {
  const { t, setSettingsOpen } = useApp();
  return (
    <div className="grid gap-2 p-3">
      {SIMPLE_NAV.map((item) => (
        <Link key={item.href} href={item.href} onClick={onPick} className="surface rounded-xl px-4 py-3 text-sm font-semibold transition hover:accent-text">
          {t(item.key)}
        </Link>
      ))}
      <button type="button" onClick={() => { onPick(); setSettingsOpen(true); }} className="surface rounded-xl px-4 py-3 text-start text-sm font-semibold transition hover:accent-text">
        {t("settings")}
      </button>
    </div>
  );
}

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
        {ACTIVE_CATEGORIES.map((c) => {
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

function SitePreferencesPanel({ onClose }: { onClose?: () => void }) {
  const { t, tx, lang, setSettings, isDark, setSettingsOpen } = useApp();
  return (
    <div className="site-preferences-panel" dir={lang === "en" ? "ltr" : "rtl"}>
      <div className="site-preferences-section">
        <div className="site-preferences-heading"><Globe className="h-4 w-4 accent-text" /><span>{t("language")}</span></div>
        <div className="grid grid-cols-3 gap-1.5">
          {LANGS.map((language) => (
            <button type="button" key={language} aria-pressed={lang === language} onClick={() => { setSettings({ lang: language }); onClose?.(); }} className={`site-preferences-language ${lang === language ? "is-active" : ""}`}>
              {LANG_META[language].label}
            </button>
          ))}
        </div>
      </div>
      <button type="button" className="site-preferences-action" onClick={() => setSettings({ theme: isDark ? "light" : "dark" })}>
        {isDark ? <Sun className="h-4 w-4 accent-text" /> : <Moon className="h-4 w-4 accent-text" />}
        <span>{isDark ? tx({ fa: "حالت روشن", ar: "الوضع الفاتح", en: "Light mode" }) : tx({ fa: "حالت تیره", ar: "الوضع الداكن", en: "Dark mode" })}</span>
        <span className={`site-preferences-switch ${isDark ? "is-on" : ""}`} aria-hidden="true"><i /></span>
      </button>
      <button type="button" className="site-preferences-action" onClick={() => { setSettingsOpen(true); onClose?.(); }}>
        <Settings2 className="h-4 w-4 accent-text" /><span>{tx({ fa: "تنظیمات کامل ظاهر سایت", ar: "إعدادات مظهر الموقع", en: "Full appearance settings" })}</span><ChevronLeft className="ms-auto h-4 w-4 text-muted" />
      </button>
    </div>
  );
}

export function SiteHeader() {
  const { t, tx, lang, cart, setCartOpen, setSettingsOpen, mobileOpen, setMobileOpen } = useApp();
  const pathname = usePathname();
  const [hasCatQuery, setHasCatQuery] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<"products" | "categories" | "more" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileActionsOpen, setMobileActionsOpen] = useState(false);
  const [mobilePreferencesOpen, setMobilePreferencesOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const preferencesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenus = window.setTimeout(() => {
      setPreferencesOpen(false);
      setMobilePreferencesOpen(false);
      setMobileActionsOpen(false);
      setMega(null);
      setSearchOpen(false);
      setMobileOpen(false);
      try {
        setHasCatQuery(new URLSearchParams(window.location.search).has("cat"));
      } catch {
        setHasCatQuery(false);
      }
    }, 0);
    return () => window.clearTimeout(closeMenus);
  }, [pathname, setMobileOpen]);

  useEffect(() => {
    if (!mobileActionsOpen) return;
    const onDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-mobile-actions]")) {
        setMobileActionsOpen(false);
        setMobilePreferencesOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileActionsOpen(false);
        setMobilePreferencesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileActionsOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-header-search]")) setSearchOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSearchOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  // Close the dropdown on outside click or Escape (no hover-closing).
  useEffect(() => {
    if (!mega) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-mega]")) setMega(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMega(null); setSearchOpen(false); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mega]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (preferencesRef.current && !preferencesRef.current.contains(e.target as Node)) setPreferencesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPreferencesOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [preferencesOpen]);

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
    <header className="site-header sticky top-3 z-50 page-w">
      <div
        className={`site-header-bar glass-strong flex min-w-0 items-center justify-between gap-2 px-2 py-2.5 transition-all sm:gap-3 sm:px-3 md:px-4 ${
          scrolled ? "shadow-2xl" : ""
        }`}
      >
        <div className="site-header-brand flex min-w-0 items-center gap-2 sm:gap-3 lg:gap-5">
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
                onClick={() => { setSearchOpen(false); setMega((m) => (m === "products" ? null : "products")); }}
              >
                {t("products")} <ChevronDown className={`h-3.5 w-3.5 transition ${mega === "products" ? "rotate-180" : ""}`} />
              </button>
            </div>

            {ACTIVE_CATEGORIES.length > 0 && (
              <div className="relative" data-mega>
                <button
                  type="button"
                  className={`${tabClass("categories")} flex items-center gap-1`}
                  aria-expanded={mega === "categories"}
                  aria-haspopup="true"
                  onClick={() => { setSearchOpen(false); setMega((m) => (m === "categories" ? null : "categories")); }}
                >
                  {t("categoriesNav")} <ChevronDown className={`h-3.5 w-3.5 transition ${mega === "categories" ? "rotate-180" : ""}`} />
                </button>
              </div>
            )}

            <div className="relative" data-mega>
              <button type="button" className={`${tabClass("about")} flex items-center gap-1`} aria-haspopup="true" aria-expanded={mega === "more"} onClick={() => { setSearchOpen(false); setMega((m) => m === "more" ? null : "more"); }}>
                {tx({ fa: "بیشتر", ar: "المزيد", en: "More" })}
                <ChevronDown className={`h-3.5 w-3.5 transition ${mega === "more" ? "rotate-180" : ""}`} />
              </button>
            </div>
          </nav>
        </div>

        <div className="site-header-actions flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-1 sm:flex sm:gap-2">
            <div className="relative" ref={preferencesRef}>
              <button className="site-header-action btn-icon" onClick={() => setPreferencesOpen((open) => !open)} aria-label={tx({ fa: "زبان و ظاهر سایت", ar: "لغة ومظهر الموقع", en: "Language and appearance" })} aria-expanded={preferencesOpen} aria-haspopup="true" aria-controls="site-preferences-content" title={tx({ fa: "زبان و ظاهر", ar: "اللغة والمظهر", en: "Language & appearance" })}>
                <Languages className="h-[1.1rem] w-[1.1rem]" />
              </button>
              {preferencesOpen && <div id="site-preferences-content" className="site-preferences-popover glass-strong absolute end-0 top-full z-50 mt-2"><SitePreferencesPanel onClose={() => setPreferencesOpen(false)} /></div>}
            </div>
            <button type="button" className={`site-header-action btn-icon ${searchOpen ? "accent-text" : ""}`} data-header-search onClick={() => { setMega(null); setSearchOpen((open) => !open); }} aria-label={tx({ fa: "جستجو", ar: "بحث", en: "Search" })} aria-expanded={searchOpen} aria-controls="site-header-search" title={tx({ fa: "جستجو", ar: "بحث", en: "Search" })}>
              <Search className="h-[1.1rem] w-[1.1rem]" />
            </button>
            <Link href="/account" className="site-header-action btn-icon" aria-label={t("account")} title={t("account")}>
              <User className="h-[1.1rem] w-[1.1rem]" />
            </Link>
            <button className="site-header-action btn-icon" onClick={() => setCartOpen(true)} aria-label={t("cart")} title={t("cart")}>
              <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
              {cart.length > 0 && <span className="absolute -end-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[hsl(var(--hue)_95%_50%)] px-1 text-[0.65rem] font-bold text-white">{cart.length}</span>}
            </button>
          </div>

          <div className="relative sm:hidden" data-mobile-actions>
            <button type="button" className="site-header-action btn-icon" onClick={() => setMobileActionsOpen((open) => !open)} aria-label={tx({ fa: "ابزارهای هدر", ar: "أدوات الرأس", en: "Header actions" })} aria-expanded={mobileActionsOpen} aria-controls="mobile-header-actions">
              <Ellipsis className="h-5 w-5" />
            </button>
            {mobileActionsOpen && (
              <div id="mobile-header-actions" className="mobile-header-menu glass-strong absolute end-0 top-full z-[70] mt-2 w-[min(19rem,calc(100vw-1.5rem))] overflow-hidden p-2.5" dir={lang === "en" ? "ltr" : "rtl"}>
                <p className="px-2 pb-2 pt-1 text-xs font-extrabold text-muted">{tx({ fa: "دسترسی سریع", ar: "وصول سريع", en: "Quick actions" })}</p>
                <button type="button" className="mobile-header-menu-item" onClick={() => { setMega(null); setSearchOpen(true); setMobileActionsOpen(false); }}>
                  <Search className="h-4 w-4 accent-text" /><span>{tx({ fa: "جستجو در سایت", ar: "البحث في الموقع", en: "Search the site" })}</span>
                </button>
                <button type="button" className="mobile-header-menu-item" onClick={() => { setCartOpen(true); setMobileActionsOpen(false); }}>
                  <ShoppingBag className="h-4 w-4 accent-text" /><span>{t("cart")}</span>{cart.length > 0 && <span className="ms-auto rounded-full bg-[hsl(var(--hue)_90%_55%/0.16)] px-2 py-0.5 text-[.65rem] font-bold accent-text">{cart.length}</span>}
                </button>
                <Link href="/account" className="mobile-header-menu-item" onClick={() => setMobileActionsOpen(false)}>
                  <User className="h-4 w-4 accent-text" /><span>{t("account")}</span>
                </Link>
                <button type="button" className="mobile-header-menu-item" aria-expanded={mobilePreferencesOpen} onClick={() => setMobilePreferencesOpen((open) => !open)}>
                  <Languages className="h-4 w-4 accent-text" /><span>{tx({ fa: "زبان و ظاهر سایت", ar: "لغة ومظهر الموقع", en: "Language & appearance" })}</span><ChevronDown className={`ms-auto h-4 w-4 transition ${mobilePreferencesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobilePreferencesOpen && <div className="mobile-preferences-panel"><SitePreferencesPanel onClose={() => { setMobilePreferencesOpen(false); setMobileActionsOpen(false); }} /></div>}
              </div>
            )}
          </div>

          <button className="site-header-action btn-icon lg:hidden" onClick={() => { setMobileActionsOpen(false); setMobileOpen(true); }} aria-label={t("menu")}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mega && (
        <div className={`mega-enter glass-strong absolute top-full z-50 mt-2 max-h-[75vh] overflow-y-auto ${mega === "more" ? "end-0 w-64" : "inset-x-0"}`} data-mega>
          {mega === "products" ? <ProductsMega onPick={() => setMega(null)} /> : mega === "categories" ? <CategoriesMega onPick={() => setMega(null)} /> : <MoreMega onPick={() => setMega(null)} />}
        </div>
      )}

      {searchOpen && (
        <form id="site-header-search" action="/search" method="get" role="search" data-header-search className="header-search-panel glass-strong absolute inset-x-0 top-full z-50 mt-2 flex items-center gap-2 p-3">
          <Search className="ms-2 h-5 w-5 shrink-0 accent-text" aria-hidden="true" />
          <input ref={searchInputRef} type="search" name="q" autoComplete="off" placeholder={tx({ fa: "جستجوی قالب‌ها و برنامه‌ها...", ar: "ابحث عن القوالب والتطبيقات...", en: "Search themes and apps..." })} className="min-w-0 flex-1 rounded-xl border line bg-[rgb(var(--glass-rgb)/0.6)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[hsl(var(--hue)_90%_55%/0.35)]" />
          <button type="submit" className="btn btn-primary shrink-0" aria-label={tx({ fa: "جستجو", ar: "بحث", en: "Search" })}>{tx({ fa: "جستجو", ar: "بحث", en: "Search" })}</button>
        </form>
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
              {ACTIVE_CATEGORIES.length > 0 && (
                <>
                  <p className="mt-2 px-1 text-xs font-bold text-muted">{t("categoriesNav")}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {ACTIVE_CATEGORIES.map((c) => (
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
                </>
              )}
              <Link href="/account" onClick={() => setMobileOpen(false)} className="btn-icon justify-self-start" aria-label={t("account")} title={t("account")}>
                <User className="h-[1.1rem] w-[1.1rem]" />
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
