"use client";

import { Check, FileDown, Play, Settings2, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/app-provider";
import type { L10n } from "@/lib/i18n";

function MockToggle({ on, highlight = false }: { on: boolean; highlight?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0 items-center">
      {highlight && <span className="absolute -inset-1.5 animate-pulse rounded-full border-2 border-amber-400" />}
      <span className={`relative inline-block h-5 w-9 rounded-full transition-colors ${on ? "bg-sky-500" : "bg-slate-300"}`}>
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow ${on ? "end-0.5" : "start-0.5"}`}
        />
      </span>
    </span>
  );
}

function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
      <span className="flex gap-1">
        <i className="h-2 w-2 rounded-full bg-red-400" />
        <i className="h-2 w-2 rounded-full bg-amber-400" />
        <i className="h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <span className="text-[11px] font-semibold text-slate-700">{title}</span>
      <span className="ms-auto text-slate-400">✕</span>
    </div>
  );
}

function WindowsVisual({ index, fileLabel, appName }: { index: number; fileLabel: string; appName: string }) {
  if (index === 0) {
    return (
      <div dir="ltr" className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-lg">
        <WindowChrome title="Browser — esmairo.com" />
        <div className="space-y-3 p-3">
          <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-center text-[10px] font-medium text-slate-500">esmairo.com/apps</div>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500 text-white">
              <FileDown className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[11px] font-semibold">{fileLabel}</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-full rounded-full bg-sky-500" />
              </div>
              <p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                <Check className="h-3 w-3" /> Completed
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 1 || index === 3) {
    const on = index === 3;
    return (
      <div dir="ltr" className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-lg">
        <WindowChrome title="Windows Security" />
        <div className="space-y-3 p-3">
          <p className="flex items-center gap-2 text-xs font-bold">
            <ShieldCheck className="h-4 w-4 text-sky-600" /> App & browser control
          </p>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold">Smart App Control</p>
                <p className="mt-0.5 text-[9px] leading-3.5 text-slate-500">
                  Blocks untrusted or potentially unsafe apps from running.
                </p>
              </div>
              <MockToggle on={on} highlight={index === 1} />
            </div>
            <p className={`mt-2 text-[10px] font-bold ${on ? "text-sky-600" : "text-amber-600"}`}>{on ? "On" : "Off"}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="ltr" className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-lg">
      <WindowChrome title={`${appName} Setup`} />
      <div className="space-y-3 p-4 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-lg font-black text-white shadow">
          E
        </span>
        <p className="text-xs font-bold">{appName}</p>
        <p className="text-[10px] text-slate-500">Installing… please wait</p>
        <div className="mx-auto h-2 w-3/4 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-4/5 rounded-full bg-sky-500" />
        </div>
        <div className="flex justify-center gap-2 pt-1">
          <span className="rounded-md bg-sky-500 px-4 py-1.5 text-[10px] font-semibold text-white">Next</span>
          <span className="rounded-md border border-slate-300 px-4 py-1.5 text-[10px] font-semibold text-slate-600">Cancel</span>
        </div>
      </div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      dir="ltr"
      className="w-full max-w-[200px] overflow-hidden rounded-[1.6rem] border-4 border-slate-900 bg-white text-slate-800 shadow-xl"
    >
      <div className="flex items-center justify-between bg-slate-900 px-3 py-1 text-[8px] font-semibold text-white">
        <span>9:41</span>
        <span className="flex gap-1">
          <i className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/80" />
        </span>
      </div>
      {children}
    </div>
  );
}

function AndroidVisual({ index, fileLabel, appName }: { index: number; fileLabel: string; appName: string }) {
  if (index === 0) {
    return (
      <PhoneFrame>
        <div className="space-y-3 p-3">
          <div className="rounded-lg bg-slate-100 px-2 py-1.5 text-center text-[9px] font-medium text-slate-500">esmairo.com/apps</div>
          <div className="rounded-xl border border-slate-200 p-2.5">
            <p className="truncate font-mono text-[10px] font-semibold">{fileLabel}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-full rounded-full bg-sky-500" />
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
              <Check className="h-3 w-3" /> Completed
            </p>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  if (index === 1) {
    return (
      <PhoneFrame>
        <div className="space-y-3 p-3">
          <p className="flex items-center gap-2 text-[11px] font-bold">
            <Settings2 className="h-4 w-4 text-slate-500" /> Settings
          </p>
          <div className="rounded-xl border border-slate-200 p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold">Install via unknown apps</p>
                <p className="mt-0.5 text-[9px] text-slate-500">Chrome</p>
              </div>
              <MockToggle on highlight />
            </div>
            <p className="mt-1.5 text-[9px] font-bold text-sky-600">Allowed</p>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  if (index === 2) {
    return (
      <PhoneFrame>
        <div className="space-y-3 p-3">
          <p className="flex items-center gap-2 text-[11px] font-bold">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-sky-500 text-white">
              <Play className="h-3 w-3 fill-white" />
            </span>
            Google Play
          </p>
          <div className="rounded-xl border border-slate-200 p-2.5">
            <p className="flex items-center gap-1.5 text-[10px] font-bold">
              <ShieldCheck className="h-4 w-4 text-sky-600" /> Play Protect
            </p>
            <div className="mt-2 flex items-start justify-between gap-2">
              <p className="text-[9px] leading-3.5 text-slate-500">Scan apps with Play Protect</p>
              <MockToggle on={false} highlight />
            </div>
            <p className="mt-1 text-[9px] font-bold text-amber-600">Off</p>
          </div>
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame>
      <div className="space-y-3 p-3 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-base font-black text-white shadow">
          E
        </span>
        <p className="truncate text-[10px] font-bold">{appName}</p>
        <p className="flex items-center justify-center gap-1 text-[9px] font-bold text-emerald-600">
          <Check className="h-3 w-3" /> Installed
        </p>
        <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5">
          <span className="text-[9px] font-semibold text-slate-600">Play Protect</span>
          <MockToggle on />
        </div>
      </div>
    </PhoneFrame>
  );
}

/**
 * Illustrated (visual) install steps: each step shows a mock of the real
 * Windows / Android screen the user has to interact with.
 */
export function VisualInstallSteps({
  platform,
  steps,
  fileLabel,
  appName,
}: {
  platform: "windows" | "android";
  steps: L10n[];
  fileLabel: string;
  appName: string;
}) {
  const { tx } = useApp();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {steps.map((step, i) => (
        <div key={i} className="surface overflow-hidden">
          <div
            className="flex min-h-44 items-center justify-center p-4"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--hue) 95% 92% / 0.55), hsl(calc(var(--hue) + 22) 95% 85% / 0.35))",
            }}
          >
            {platform === "windows" ? (
              <WindowsVisual index={i} fileLabel={fileLabel} appName={appName} />
            ) : (
              <AndroidVisual index={i} fileLabel={fileLabel} appName={appName} />
            )}
          </div>
          <div className="flex items-start gap-3 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--hue)_95%_50%)] text-xs font-bold text-white">
              {i + 1}
            </span>
            <p className="pt-0.5 text-sm leading-6">{tx(step)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
