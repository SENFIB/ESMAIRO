"use client";

import { RotateCcw, X } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { LANG_META, LANGS, type UIKey } from "@/lib/i18n";
import type { CalendarMode, FontFamilyMode, LayoutWidth, Settings, ThemeMode } from "@/lib/settings";

type SliderKey = "fontScale" | "glassBlur" | "glassOpacity" | "radius" | "accentHue";

/** Option-based appearance presets (so nobody has to fine-tune sliders). */
const PRESETS: { key: string; label: UIKey; hint: string; values: Partial<Settings> }[] = [
  {
    key: "soft",
    label: "presetSoft",
    hint: "۸۰ / ۴۰",
    values: { glassBlur: 40, glassOpacity: 35, radius: 45, fontScale: 45 },
  },
  {
    key: "balanced",
    label: "presetBalanced",
    hint: "۶۰ / ۵۵",
    values: { glassBlur: 60, glassOpacity: 55, radius: 50, fontScale: 50 },
  },
  {
    key: "strong",
    label: "presetStrong",
    hint: "۹۰ / ۸۰",
    values: { glassBlur: 90, glassOpacity: 80, radius: 65, fontScale: 55 },
  },
];

const SLIDERS: { key: SliderKey; label: UIKey }[] = [
  { key: "fontScale", label: "fontSize" },
  { key: "glassBlur", label: "glassBlur" },
  { key: "glassOpacity", label: "glassOpacity" },
  { key: "radius", label: "radius" },
  { key: "accentHue", label: "accent" },
];

function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid gap-1.5 rounded-2xl border line bg-[rgb(var(--glass-rgb)/0.5)] p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`rounded-xl px-2 py-2 text-xs font-semibold transition sm:text-sm ${
            value === o.value ? "btn-primary !shadow-none" : "text-muted hover:text-[var(--text)]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">{label}</span>
        <span className="rounded-lg bg-[hsl(var(--hue)_95%_60%/0.15)] px-2 py-0.5 text-xs font-bold tabular-nums accent-text">{value}</span>
      </div>
      {/* dir="ltr" keeps the track/thumb direction identical in RTL and LTR layouts */}
      <input
        dir="ltr"
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range"
        style={{ ["--p" as string]: `${value}%` }}
        aria-label={label}
      />
      <div className="flex justify-between text-[0.65rem] text-muted">
        <button type="button" className="rounded px-1 hover:accent-text" onClick={() => onChange(0)}>0</button>
        <button type="button" className="rounded px-1 hover:accent-text" onClick={() => onChange(50)}>50</button>
        <button type="button" className="rounded px-1 hover:accent-text" onClick={() => onChange(100)}>100</button>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border line p-3">
      <span className="text-sm font-semibold">{label}</span>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />
    </div>
  );
}

export function SettingsPanel() {
  const { t, lang, settings, setSettings, resetSettings, setSettingsOpen } = useApp();

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings({ [key]: value } as Partial<Settings>);

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/25 backdrop-blur-[2px]" onClick={() => setSettingsOpen(false)}>
      <aside
        className="glass-strong fade-in m-3 flex h-[calc(100%-1.5rem)] w-[min(420px,calc(100%-1.5rem))] flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t("settings")}
      >
        <div className="flex items-center justify-between border-b line p-4">
          <div>
            <h2 className="text-lg font-extrabold">{t("settings")}</h2>
            <p className="text-xs text-muted">{t("settingsHint")}</p>
          </div>
          <button className="btn-icon" onClick={() => setSettingsOpen(false)} aria-label={t("close")}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("theme")}</h3>
            <Segmented<ThemeMode>
              value={settings.theme}
              onChange={(v) => update("theme", v)}
              options={[
                { value: "light", label: t("themeLight") },
                { value: "dark", label: t("themeDark") },
                { value: "system", label: t("themeSystem") },
              ]}
            />
          </section>

          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("layoutWidth")}</h3>
            <Segmented<LayoutWidth>
              value={settings.layoutWidth}
              onChange={(v) => update("layoutWidth", v)}
              options={[
                { value: "full", label: t("widthFull") },
                { value: "modern", label: t("widthModern") },
              ]}
            />
          </section>

          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("language")}</h3>
            <Segmented
              value={lang}
              onChange={(v) => update("lang", v)}
              options={LANGS.map((l) => ({ value: l, label: LANG_META[l].label }))}
            />
          </section>

          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("calendar")}</h3>
            <Segmented<CalendarMode>
              value={settings.calendar}
              onChange={(v) => update("calendar", v)}
              options={[
                { value: "auto", label: t("calAuto") },
                { value: "persian", label: t("calPersian") },
                { value: "hijri", label: t("calHijri") },
                { value: "gregory", label: t("calGregory") },
              ]}
            />
          </section>

          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("fontFamily")}</h3>
            <Segmented<FontFamilyMode>
              value={settings.fontFamily}
              onChange={(v) => update("fontFamily", v)}
              options={[
                { value: "estedad", label: t("fontEstedad") },
                { value: "shabnam", label: t("fontShabnam") },
                { value: "sahel", label: t("fontSahel") },
              ]}
            />
          </section>

          <section className="grid gap-2">
            <h3 className="text-sm font-bold">{t("quickPresets")}</h3>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setSettings(p.values)}
                  className="surface p-2.5 text-start transition hover:-translate-y-0.5"
                >
                  <span className="block text-xs font-bold">{t(p.label)}</span>
                  <span className="block text-[0.65rem] text-muted">{p.hint}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="grid gap-5">
            {SLIDERS.map((s) => (
              <Slider key={s.key} label={t(s.label)} value={settings[s.key]} onChange={(v) => update(s.key, v)} />
            ))}
          </section>

          <section className="grid gap-2">
            <Toggle label={t("animations")} checked={settings.animations} onChange={(v) => update("animations", v)} />
            <Toggle label={t("densityCompact")} checked={settings.compact} onChange={(v) => update("compact", v)} />
            <Toggle label={t("showClock")} checked={settings.showClock} onChange={(v) => update("showClock", v)} />
          </section>
        </div>

        <div className="border-t line p-4">
          <button className="btn btn-ghost w-full" onClick={resetSettings}>
            <RotateCcw className="h-4 w-4" /> {t("reset")}
          </button>
        </div>
      </aside>
    </div>
  );
}
