import { LANG_META, LANGS, type CalendarSystem, type Lang } from "./i18n";

export const SETTINGS_STORAGE_KEY = "esmairo-settings-v4";

export type ThemeMode = "light" | "dark" | "system";
export type CalendarMode = "auto" | "persian" | "hijri" | "gregory";
export type FontFamilyMode = "estedad" | "shabnam" | "sahel";
export type LayoutWidth = "full" | "modern";

/** Every slider is 0–100 so it is easy to reason about and persist. */
export type Settings = {
  theme: ThemeMode;
  lang: Lang;
  calendar: CalendarMode;
  fontScale: number; // 0–100, 50 = 100% (default)
  fontFamily: FontFamilyMode;
  glassBlur: number; // 0–100, 60 = default blur
  glassOpacity: number; // 0–100, 55 = default
  radius: number; // 0–100, 50 = 16px
  accentHue: number; // 0–100, 50 = sky blue (210°)
  animations: boolean;
  compact: boolean;
  showClock: boolean;
  layoutWidth: LayoutWidth;
};

export const DEFAULT_SETTINGS: Settings = {
  theme: "light",
  lang: "fa",
  calendar: "auto",
  fontScale: 50,
  fontFamily: "estedad",
  glassBlur: 60,
  glassOpacity: 55,
  radius: 50,
  accentHue: 50,
  animations: true,
  compact: true,
  showClock: true,
  layoutWidth: "modern",
};

const clamp = (v: unknown, min: number, max: number, fallback: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : fallback;
  return Math.min(max, Math.max(min, n));
};

/** Sanitizes whatever is stored in localStorage (protects against stale or broken data). */
export function sanitizeSettings(raw: unknown): Settings {
  const s = (raw && typeof raw === "object" ? raw : {}) as Partial<Settings>;
  return {
    theme: s.theme === "light" || s.theme === "dark" || s.theme === "system" ? s.theme : DEFAULT_SETTINGS.theme,
    lang: LANGS.includes(s.lang as Lang) ? (s.lang as Lang) : DEFAULT_SETTINGS.lang,
    calendar:
      s.calendar === "auto" || s.calendar === "persian" || s.calendar === "hijri" || s.calendar === "gregory"
        ? s.calendar
        : DEFAULT_SETTINGS.calendar,
    fontScale: clamp(s.fontScale, 0, 100, DEFAULT_SETTINGS.fontScale),
    fontFamily:
      s.fontFamily === "estedad" || s.fontFamily === "shabnam" || s.fontFamily === "sahel"
        ? s.fontFamily
        : DEFAULT_SETTINGS.fontFamily,
    glassBlur: clamp(s.glassBlur, 0, 100, DEFAULT_SETTINGS.glassBlur),
    glassOpacity: clamp(s.glassOpacity, 0, 100, DEFAULT_SETTINGS.glassOpacity),
    radius: clamp(s.radius, 0, 100, DEFAULT_SETTINGS.radius),
    accentHue: clamp(s.accentHue, 0, 100, DEFAULT_SETTINGS.accentHue),
    animations: typeof s.animations === "boolean" ? s.animations : DEFAULT_SETTINGS.animations,
    compact: typeof s.compact === "boolean" ? s.compact : DEFAULT_SETTINGS.compact,
    showClock: typeof s.showClock === "boolean" ? s.showClock : DEFAULT_SETTINGS.showClock,
    layoutWidth: s.layoutWidth === "full" || s.layoutWidth === "modern" ? s.layoutWidth : DEFAULT_SETTINGS.layoutWidth,
  };
}

/** Calendar used for the clock: user override first, otherwise the language default. */
export function resolveCalendar(s: Pick<Settings, "calendar" | "lang">): CalendarSystem {
  switch (s.calendar) {
    case "persian":
      return "persian";
    case "hijri":
      return "islamic-umalqura";
    case "gregory":
      return "gregory";
    default:
      return LANG_META[s.lang].calendar;
  }
}

export function localeTag(lang: Lang, calendar: CalendarSystem): string {
  return `${LANG_META[lang].locale}-u-ca-${calendar}`;
}

/** Converts the 0–100 settings into concrete CSS values. */
export function cssVarsFor(s: Settings, isDark: boolean) {
  const fontPx = 16 * (0.6 + (s.fontScale / 100) * 0.8); // 50 -> 16px
  return {
    "--fs": `${fontPx.toFixed(2)}px`,
    "--glass-blur": `${(s.glassBlur * 0.4).toFixed(1)}px`, // 60 -> 24px
    "--glass-alpha": `${Math.min(1, Math.max(0.05, s.glassOpacity / 100)).toFixed(2)}`,
    "--radius": `${((s.radius / 100) * 32).toFixed(1)}px`, // 50 -> 16px
    "--radius-sm": `${((s.radius / 100) * 20).toFixed(1)}px`,
    "--hue": `${(180 + s.accentHue * 0.6).toFixed(0)}`, // 50 -> 210 (sky blue)
    "--page-max": s.layoutWidth === "full" ? "100%" : "1180px",
    "--font-body":
      s.fontFamily === "shabnam"
        ? '"Shabnam", "Estedad", system-ui, sans-serif'
        : s.fontFamily === "sahel"
          ? '"Sahel", "Estedad", system-ui, sans-serif'
          : '"Estedad", "Shabnam", system-ui, -apple-system, sans-serif',
    colorScheme: isDark ? "dark" : "light",
  } as Record<string, string>;
}

/**
 * Runs before React hydrates (see layout.tsx). Must stay plain ES5-ish JS and
 * mirror the logic above so the first paint already matches the saved settings.
 */
export const INIT_SCRIPT = `(function(){try{
var k='${SETTINGS_STORAGE_KEY}';var raw=null;try{raw=localStorage.getItem(k)}catch(e){}
var s={};try{s=raw?JSON.parse(raw):{}}catch(e){s={}}
var langs=['fa','ar','en'];
var nav=(navigator.language||'fa').slice(0,2);
var lang=langs.indexOf(s.lang)>-1?s.lang:(langs.indexOf(nav)>-1?nav:'fa');
var theme=s.theme==='light'||s.theme==='dark'||s.theme==='system'?s.theme:'light';
var isDark=theme==='dark'||(theme==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);
function num(v,d){return typeof v==='number'&&isFinite(v)?Math.min(100,Math.max(0,v)):d}
var fs=num(s.fontScale,50),blur=num(s.glassBlur,60),op=num(s.glassOpacity,55),rad=num(s.radius,50),hue=num(s.accentHue,50);
var fam=s.fontFamily==='shabnam'?'"Shabnam", "Estedad", system-ui, sans-serif':s.fontFamily==='sahel'?'"Sahel", "Estedad", system-ui, sans-serif':'"Estedad", "Shabnam", system-ui, -apple-system, sans-serif';
var h=document.documentElement;
var st=h.style;
h.lang=lang;h.dir=lang==='en'?'ltr':'rtl';
h.classList.toggle('dark',isDark);
h.dataset.density=s.compact===false?'comfortable':'compact';
h.dataset.anim=s.animations===false?'off':'on';
st.setProperty('--page-max',s.layoutWidth==='full'?'100%':'1180px');
st.setProperty('--fs',(16*(0.6+fs/100*0.8)).toFixed(2)+'px');
st.setProperty('--glass-blur',(blur*0.4).toFixed(1)+'px');
st.setProperty('--glass-alpha',Math.max(0.05,op/100).toFixed(2));
st.setProperty('--radius',(rad/100*32).toFixed(1)+'px');
st.setProperty('--radius-sm',(rad/100*20).toFixed(1)+'px');
st.setProperty('--hue',(180+hue*0.6).toFixed(0));
st.setProperty('--font-body',fam);
st.colorScheme=isDark?'dark':'light';
}catch(e){}})();`;
