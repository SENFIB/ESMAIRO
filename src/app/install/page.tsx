"use client";

import Link from "next/link";
import { Check, CheckCircle2, Download, FileArchive, Monitor, Smartphone } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { PageHero, SectionTitle } from "@/components/ui";
import { VisualInstallSteps } from "@/components/app-visual-steps";
import {
  ANDROID_INSTALL_STEPS,
  APPS,
  BASE_PLUGINS,
  PLUGINS,
  TEMPLATE_INSTALL_STEPS,
  WINDOWS_INSTALL_STEPS,
} from "@/lib/catalog";

export default function InstallPage() {
  const { t, tx } = useApp();

  return (
    <div className="space-y-12 pb-6">
      <PageHero
        eyebrow={tx({ fa: "راهنمای کامل", ar: "دليل كامل", en: "Complete guide" })}
        title={t("install")}
        subtitle={tx({
          fa: "آموزش گام‌به‌گام نصب پوسته و قالب‌ها روی وردپرس و نصب تصویری برنامه‌ها روی ویندوز و اندروید.",
          ar: "دليل خطوة بخطوة لتثبيت السمة والقوالب على ووردبريس والتثبيت المصور للتطبيقات على ويندوز وأندرويد.",
          en: "Step-by-step guide to install the theme and templates on WordPress plus visual app installation for Windows and Android.",
        })}
      >
        <div className="flex flex-wrap gap-2">
          <a href="#wordpress" className="btn btn-ghost !py-2 !text-sm">
            {tx({ fa: "نصب روی وردپرس", ar: "التثبيت على ووردبريس", en: "WordPress install" })}
          </a>
          <a href="#plugins" className="btn btn-ghost !py-2 !text-sm">
            {t("requiredPlugins")}
          </a>
          <a href="#apps" className="btn btn-ghost !py-2 !text-sm">
            {t("apps")}
          </a>
        </div>
      </PageHero>

      {/* 1. WordPress Theme Download & Step-by-Step Install Guide (no categories) */}
      <section id="wordpress" className="scroll-mt-28 space-y-5">
        <SectionTitle
          title={tx({
            fa: "۱. نصب پوسته و قالب روی وردپرس",
            ar: "١. تثبيت السمة والقالب على ووردبريس",
            en: "1. Install the theme on WordPress",
          })}
        />

        <div className="glass-strong flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text">
              <FileArchive className="h-6 w-6" />
            </span>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold">
                {tx({
                  fa: "پوسته‌ی رسمی وردپرسی ESMAIRO (آماده‌ی نصب مستقیم)",
                  ar: "سمة ESMAIRO الرسمية لووردبريس (جاهزة للتثبيت المباشر)",
                  en: "Official ESMAIRO WordPress Theme (ready for direct upload)",
                })}
              </h3>
              <p className="text-xs leading-6 text-muted">
                {tx({
                  fa: "فایل ZIP زیر را دانلود کنید و بدون استخراج، از مسیر پیشخوان وردپرس > نمایش > پوسته‌ها > افزودن > بارگذاری پوسته نصب و فعال کنید.",
                  ar: "حمّل ملف ZIP أدناه وارفعه مباشرة دون فك الضغط من لوحة ووردبريس > المظهر > السمات > إضافة > رفع سمة.",
                  en: "Download the ZIP below and upload it directly without extracting in WordPress > Appearance > Themes > Add New > Upload Theme.",
                })}
              </p>
              <p className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold accent-text">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {tx({
                  fa: "دارای style.css معتبر در ریشه، rtl.css، header.php، footer.php، screenshot.png و پشتیبانی ووکامرس",
                  ar: "يتضمن style.css صالحاً في الجذر، وrtl.css، وheader.php، وfooter.php، وscreenshot.png ودعم WooCommerce",
                  en: "Includes root style.css, rtl.css, header.php, footer.php, screenshot.png and WooCommerce support",
                })}
              </p>
            </div>
          </div>
          <a href="/api/wordpress-theme" download="esmairo-wordpress-theme.zip" className="btn btn-primary shrink-0">
            <Download className="h-4 w-4" />
            {tx({
              fa: "دانلود پوسته وردپرس ESMAIRO",
              ar: "تحميل سمة ووردبريس ESMAIRO",
              en: "Download ESMAIRO WP Theme",
            })}
          </a>
        </div>

        <ol className="glass grid gap-4 p-5 md:p-6">
          {TEMPLATE_INSTALL_STEPS.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--hue)_95%_50%)] text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-sm leading-7 md:text-base">{tx(step)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 2. Base Plugins Only (no categories list) */}
      <section id="plugins" className="scroll-mt-28 space-y-5">
        <SectionTitle
          title={tx({
            fa: "۲. افزونه‌های پایه وردپرس",
            ar: "٢. إضافات ووردبريس الأساسية",
            en: "2. Base WordPress plugins",
          })}
        />
        <p className="max-w-3xl text-sm leading-7 text-muted">
          {tx({
            fa: "این افزونه‌های پایه برای عملکرد کامل پوسته توصیه می‌شوند؛ افزونه‌های اختصاصی هر قالب جداگانه داخل صفحه‌ی خود همان قالب نوشته شده است.",
            ar: "يوصى بهذه الإضافات الأساسية لعمل السمة بالكامل؛ والإضافات الخاصة بكل قالب موضحة داخل صفحة القالب نفسه.",
            en: "These base plugins are recommended for full theme functionality; template-specific plugins are listed inside each template's own page.",
          })}
        </p>
        <ul className="glass grid gap-3 p-5 md:grid-cols-2 md:p-6">
          {BASE_PLUGINS.map((k) => (
            <li key={k} className="surface flex items-start gap-3 p-4">
              <Check className="mt-0.5 h-4 w-4 shrink-0 accent-text" />
              <div>
                <p className="text-sm font-bold">{PLUGINS[k].name}</p>
                <p className="text-xs leading-5 text-muted">{tx(PLUGINS[k].purpose)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Visual App Install Guides */}
      <section id="apps" className="scroll-mt-28 space-y-6">
        <SectionTitle
          title={tx({
            fa: "۳. نصب تصویری برنامه‌ها",
            ar: "٣. التثبيت المصور للتطبيقات",
            en: "3. Visual app installation",
          })}
        />
        <div className="flex flex-wrap gap-2">
          {APPS.map((a) => (
            <Link key={a.slug} href={`/apps/${a.slug}#install`} className="btn btn-ghost !py-2 !text-sm">
              {a.name}
            </Link>
          ))}
        </div>
        <div className="glass space-y-4 p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Monitor className="h-5 w-5 accent-text" /> {t("windows")} · ESMAIRO Party / Time / Accounting
          </h3>
          <VisualInstallSteps
            platform="windows"
            steps={WINDOWS_INSTALL_STEPS}
            fileLabel="ESMAIRO-App-Setup.exe"
            appName="ESMAIRO"
          />
        </div>
        <div className="glass space-y-4 p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Smartphone className="h-5 w-5 accent-text" /> {t("android")} · ESMAIRO Party / Time / Accounting
          </h3>
          <VisualInstallSteps
            platform="android"
            steps={ANDROID_INSTALL_STEPS}
            fileLabel="ESMAIRO-App.apk"
            appName="ESMAIRO"
          />
        </div>
      </section>
    </div>
  );
}
