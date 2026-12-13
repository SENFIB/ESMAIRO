"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Check } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { AppIcon } from "@/components/icons";
import { DownloadButton, Feature, PlatformBadges } from "@/components/ui";
import { VisualInstallSteps } from "@/components/app-visual-steps";
import { ANDROID_INSTALL_STEPS, WINDOWS_INSTALL_STEPS, getApp } from "@/lib/catalog";

function baseName(path: string | null) {
  return path ? (path.split("/").pop() ?? path) : "";
}

export function AppDetail({ slug }: { slug: string }) {
  const { t, tx } = useApp();
  const app = getApp(slug);
  if (!app) return null;

  const winSteps = [
    {
      fa: `فایل نصب ${app.name} برای ویندوز (${baseName(app.windows)}) را از همین صفحه دانلود کنید.`,
      ar: `حمّل ملف تثبيت ${app.name} لويندوز (${baseName(app.windows)}) من هذه الصفحة.`,
      en: `Download the ${app.name} installer for Windows (${baseName(app.windows)}) from this page.`,
    },
    ...WINDOWS_INSTALL_STEPS.slice(1),
  ];
  const androidSteps = [
    {
      fa: `فایل APK برنامه ${app.name} (${baseName(app.android)}) را از همین صفحه دانلود کنید.`,
      ar: `حمّل ملف APK لتطبيق ${app.name} (${baseName(app.android)}) من هذه الصفحة.`,
      en: `Download the ${app.name} APK (${baseName(app.android)}) from this page.`,
    },
    ...ANDROID_INSTALL_STEPS.slice(1),
  ];

  return (
    <div className="space-y-12 pb-6">
      <Link href="/apps" className="inline-flex items-center gap-2 text-sm font-semibold accent-text">
        <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" /> {t("back")} · {t("apps")}
      </Link>

      <section className="glass-strong fade-in grid gap-8 p-6 md:p-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
              <AppIcon name={app.icon} className="h-8 w-8" />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold md:text-4xl">{app.name}</h1>
              <p className="text-sm text-muted">v{app.version} · {t("freeApp")}</p>
            </div>
          </div>
          <p className="text-lg font-semibold">{tx(app.tagline)}</p>
          <p className="leading-8 text-muted">{tx(app.desc)}</p>
          <PlatformBadges app={app} />
          <div className="flex flex-wrap gap-3 pt-2">
            <DownloadButton href={app.windows} label={`${t("download")} · ${t("windows")}`} />
            <DownloadButton href={app.android} label={`${t("download")} · ${t("android")}`} />
            <a href="#install" className="btn btn-ghost">
              <BookOpen className="h-4 w-4" /> {t("installGuide")}
            </a>
          </div>
        </div>
        <aside className="surface card-pad space-y-3 self-start">
          <h2 className="font-bold">{t("features")}</h2>
          <ul className="grid gap-3">
            {app.features.map((f, i) => (
              <Feature key={i} text={f} />
            ))}
          </ul>
        </aside>
      </section>

      <section id="install" className="scroll-mt-28 space-y-6">
        <h2 className="text-2xl font-extrabold">{t("installGuide")} — {app.name}</h2>

        <div className="surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold">{app.name}</p>
            <p className="text-xs text-muted">
              {tx({ fa: "دانلود این برنامه:", ar: "تنزيل هذا التطبيق:", en: "Download this app:" })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <DownloadButton href={app.windows} label={t("windows")} />
            <DownloadButton href={app.android} label={t("android")} />
          </div>
        </div>

        {app.windows && (
          <div className="glass space-y-4 p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Check className="h-5 w-5 accent-text" /> {t("windows")} — {app.name}
            </h3>
            <VisualInstallSteps
              platform="windows"
              steps={winSteps}
              fileLabel={baseName(app.windows)}
              appName={app.name}
            />
          </div>
        )}
        {app.android && (
          <div className="glass space-y-4 p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Check className="h-5 w-5 accent-text" /> {t("android")} — {app.name}
            </h3>
            <VisualInstallSteps
              platform="android"
              steps={androidSteps}
              fileLabel={baseName(app.android)}
              appName={app.name}
            />
          </div>
        )}
      </section>
    </div>
  );
}
