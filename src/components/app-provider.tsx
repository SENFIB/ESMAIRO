"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LANG_META, LANGS, pick, t as translate, type L10n, type Lang, type UIKey } from "@/lib/i18n";
import { formatPrice } from "@/lib/pricing";
import type { Template } from "@/lib/catalog";
import {
  DEFAULT_SETTINGS,
  SETTINGS_STORAGE_KEY,
  cssVarsFor,
  localeTag,
  resolveCalendar,
  sanitizeSettings,
  type Settings,
} from "@/lib/settings";

const CART_STORAGE_KEY = "esmairo-cart-v1";
const LICENSE_STORAGE_KEY = "esmairo-license-v1";

export type PriceOverrideMap = Record<string, { usdt: number; toman: number }>;

type AppContextValue = {
  settings: Settings;
  setSettings: (patch: Partial<Settings>) => void;
  resetSettings: () => void;
  lang: Lang;
  dir: "rtl" | "ltr";
  isDark: boolean;
  calendarLocale: string;
  t: (key: UIKey) => string;
  tx: (value: L10n) => string;
  /** Price in the visitor's currency: Toman for Persian, USDT for Arabic/English. */
  price: (usdt: number, toman?: number) => string;
  /** Resolves live admin-editable price pair for a template. */
  resolvedPrice: (tpl: Pick<Template, "slug" | "price" | "priceToman">) => { usdt: number; toman: number };
  priceOverrides: PriceOverrideMap;
  setPriceOverride: (slug: string, pair: { usdt: number; toman: number }) => void;
  cart: string[];
  addToCart: (slug: string) => void;
  removeFromCart: (slug: string) => void;
  inCart: (slug: string) => boolean;
  clearCart: () => void;
  license: string | null;
  isAdmin: boolean;
  setIsAdmin: (v: boolean) => void;
  owns: (slug: string) => boolean;
  grantLicense: (token: string) => void;
  downloadUrl: (slug: string) => string | null;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  mounted: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return DEFAULT_SETTINGS.lang;
  const code = (navigator.language || "").slice(0, 2) as Lang;
  return LANGS.includes(code) ? code : DEFAULT_SETTINGS.lang;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<Settings>(DEFAULT_SETTINGS);
  const [cart, setCart] = useState<string[]>([]);
  const [license, setLicense] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [priceOverrides, setPriceOverrides] = useState<PriceOverrideMap>({});
  const [systemDark, setSystemDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clockNow, setClockNow] = useState(0);

  useEffect(() => {
    const initial = window.setTimeout(() => setClockNow(Date.now()), 0);
    const interval = window.setInterval(() => setClockNow(Date.now()), 60_000);
    return () => { window.clearTimeout(initial); window.clearInterval(interval); };
  }, []);

  // Hydrate browser-only storage asynchronously, keeping SSR and the first client render identical.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    const hydrate = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        const loaded = raw ? sanitizeSettings(JSON.parse(raw)) : { ...DEFAULT_SETTINGS, lang: detectBrowserLang() };
        setSettingsState(loaded);
      } catch {
        setSettingsState({ ...DEFAULT_SETTINGS, lang: detectBrowserLang() });
      }
      try {
        const rawCart = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = rawCart ? (JSON.parse(rawCart) as unknown) : [];
        setCart(Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : []);
      } catch {
        setCart([]);
      }
      try {
        const savedLicense = localStorage.getItem(LICENSE_STORAGE_KEY);
        if (savedLicense) setLicense(savedLicense);
      } catch {}
      setSystemDark(mq.matches);
      setMounted(true);
    }, 0);

    // Fetch live admin session status + DB price overrides
    fetch("/api/admin")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { isAdmin?: boolean } | null) => {
        if (d && typeof d.isAdmin === "boolean") setIsAdmin(d.isAdmin);
      })
      .catch(() => {});

    fetch("/api/prices")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { overrides?: PriceOverrideMap } | null) => {
        if (d?.overrides) setPriceOverrides(d.overrides);
      })
      .catch(() => {});

    return () => { window.clearTimeout(hydrate); mq.removeEventListener("change", onChange); };
  }, []);

  const isDark = settings.theme === "dark" || (settings.theme === "system" && systemDark);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const h = document.documentElement;
    h.lang = settings.lang;
    h.dir = LANG_META[settings.lang].dir;
    h.classList.toggle("dark", isDark);
    h.dataset.density = settings.compact ? "compact" : "comfortable";
    h.dataset.anim = settings.animations ? "on" : "off";
    for (const [key, value] of Object.entries(cssVarsFor(settings, isDark))) {
      if (key === "colorScheme") h.style.colorScheme = value;
      else h.style.setProperty(key, value);
    }
  }, [settings, isDark, mounted]);

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setSettingsState((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettingsState({ ...DEFAULT_SETTINGS, lang: settings.lang });
  }, [settings.lang]);

  const setPriceOverride = useCallback((slug: string, pair: { usdt: number; toman: number }) => {
    setPriceOverrides((prev) => ({ ...prev, [slug]: pair }));
  }, []);

  const resolvedPrice = useCallback(
    (tpl: Pick<Template, "slug" | "price" | "priceToman">) => {
      const ov = priceOverrides[tpl.slug];
      return ov ? { usdt: ov.usdt, toman: ov.toman } : { usdt: tpl.price, toman: tpl.priceToman };
    },
    [priceOverrides],
  );

  const addToCart = useCallback((slug: string) => {
    setCart((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setCart((prev) => prev.filter((s) => s !== slug));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const grantLicense = useCallback((token: string) => {
    setLicense(token);
    try {
      localStorage.setItem(LICENSE_STORAGE_KEY, token);
    } catch {}
  }, []);

  const ownedSlugs = useMemo<string[]>(() => {
    if (!license) return [];
    try {
      const body = license.split(".")[0];
      const json = JSON.parse(
        decodeURIComponent(
          atob(body.replace(/-/g, "+").replace(/_/g, "/"))
            .split("")
            .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
            .join(""),
        ),
      ) as { slugs?: string[]; exp?: number };
      if (!json.exp || !clockNow || clockNow > json.exp) return [];
      return Array.isArray(json.slugs) ? json.slugs : [];
    } catch {
      return [];
    }
  }, [license, clockNow]);

  // Admin automatically owns/can freely download every published template.
  const owns = useCallback((slug: string) => isAdmin || ownedSlugs.includes(slug), [isAdmin, ownedSlugs]);
  const downloadUrl = useCallback(
    (slug: string) => {
      if (isAdmin) return `/api/templates/${slug}/download`;
      if (license && ownedSlugs.includes(slug)) return `/api/templates/${slug}/download?token=${encodeURIComponent(license)}`;
      return null;
    },
    [isAdmin, license, ownedSlugs],
  );

  const lang = settings.lang;

  const value = useMemo<AppContextValue>(
    () => ({
      settings,
      setSettings,
      resetSettings,
      lang,
      dir: LANG_META[lang].dir,
      isDark,
      calendarLocale: localeTag(lang, resolveCalendar(settings)),
      t: (key) => translate(key, lang),
      tx: (v) => pick(v, lang),
      price: (usdt: number, toman?: number) => formatPrice(usdt, lang, toman),
      resolvedPrice,
      priceOverrides,
      setPriceOverride,
      cart,
      addToCart,
      removeFromCart,
      inCart: (slug) => cart.includes(slug),
      clearCart,
      license,
      isAdmin,
      setIsAdmin,
      owns,
      grantLicense,
      downloadUrl,
      settingsOpen,
      setSettingsOpen,
      cartOpen,
      setCartOpen,
      mobileOpen,
      setMobileOpen,
      mounted,
    }),
    [
      settings,
      setSettings,
      resetSettings,
      lang,
      isDark,
      resolvedPrice,
      priceOverrides,
      setPriceOverride,
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      license,
      isAdmin,
      owns,
      grantLicense,
      downloadUrl,
      settingsOpen,
      cartOpen,
      mobileOpen,
      mounted,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
