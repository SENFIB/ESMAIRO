"use client";

import Link from "next/link";
import { AppWindow, ArrowLeft, Eye, Languages, Layers, LayoutTemplate, Palette, Search, ShieldCheck, Sparkles } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { LogoMark } from "@/components/logo";
import { AppCard, SectionTitle, TemplateCard } from "@/components/ui";
import { CategoryExplorer } from "@/components/category-explorer";
import { StoriesBar } from "@/components/stories";
import { APPS, ACTIVE_CATEGORIES, TEMPLATES } from "@/lib/catalog";
import type { L10n } from "@/lib/i18n";

const PRODUCT_LINES: { icon: typeof Palette; title: L10n; desc: L10n; href: string }[] = [
  {
    icon: LayoutTemplate,
    title: { fa: "قالب وردپرس", ar: "قوالب ووردبريس", en: "WordPress themes" },
    desc: {
      fa: "پوستهٔ وردپرس ESMAIRO برای راه‌اندازی و مدیریت سایت، همراه برنامه‌های کاربردی.",
      ar: "قالب ووردبريس من ESMAIRO لإدارة الموقع، إلى جانب تطبيقات عملية.",
      en: "The ESMAIRO WordPress theme for managing your website, alongside practical apps.",
    },
    href: "/templates",
  },
  {
    icon: AppWindow,
    title: { fa: "برنامه‌ها", ar: "التطبيقات", en: "Apps" },
    desc: {
      fa: "برنامه‌های ویندوز و موبایل ESMAIRO با دانلود مستقیم و راهنمای نصب تصویری.",
      ar: "تطبيقات ويندوز والهواتف من ESMAIRO بتنزيل مباشر ودليل تثبيت مصور.",
      en: "ESMAIRO apps for Windows and mobile with direct download and visual install guides.",
    },
    href: "/apps",
  },
];

const WHY: { icon: typeof Palette; title: L10n; text: L10n }[] = [
  {
    icon: Palette,
    title: { fa: "تنظیمات شخصی", ar: "إعدادات شخصية", en: "Personal settings" },
    text: {
      fa: "فونت، شیشه، گردی گوشه‌ها و رنگ سایت را خودتان تنظیم می‌کنید و روی دستگاهتان می‌ماند.",
      ar: "اضبط الخط والزجاج واستدارة الزوايا ولون الموقع بنفسك، وتُحفظ على جهازك.",
      en: "You set the font, glass, corner radius and site color yourself, saved on your device.",
    },
  },
  {
    icon: Languages,
    title: { fa: "سه زبان با تقویم هوشمند", ar: "ثلاث لغات بتقويم ذكي", en: "3 languages, smart calendar" },
    text: {
      fa: "فارسی (شمسی)، عربی (قمری) و انگلیسی (میلادی)؛ ساعت از دستگاه شما خوانده می‌شود.",
      ar: "الفارسية (شمسي) والعربية (هجري) والإنجليزية (ميلادي)؛ والساعة من جهازك.",
      en: "Persian (Jalali), Arabic (Hijri) and English (Gregorian); the time comes from your device.",
    },
  },
  {
    icon: Layers,
    title: { fa: "ویرایش بخش‌ها", ar: "تحرير الأقسام", en: "Editable sections" },
    text: {
      fa: "بخش‌ها را بدون شورت‌کد ویرایش می‌کنید.",
      ar: "تحرير الأقسام بدون أكواد قصيرة.",
      en: "Edit sections without shortcodes.",
    },
  },
  {
    icon: Search,
    title: { fa: "ساختار سئوپسند", ar: "بنية صديقة للسيو", en: "SEO-friendly structure" },
    text: {
      fa: "عنوان، توضیح، نقشه سایت و داده ساخت‌یافته در خود سایت تنظیم شده است.",
      ar: "العنوان والوصف وخريطة الموقع والبيانات المنظمة مضبوطة داخل الموقع نفسه.",
      en: "Titles, descriptions, sitemap and structured data are configured inside the site itself.",
    },
  },
  {
    icon: ShieldCheck,
    title: { fa: "تنظیمات امنیتی سایت", ar: "إعدادات أمان الموقع", en: "Site security settings" },
    text: {
      fa: "هدرهای امنیتی استاندارد از سمت خود سایت تنظیم شده است؛ نگهداری و پشتیبان‌گیری بر عهده میزبان شماست.",
      ar: "ترويسات الأمان القياسية مضبوطة من الموقع نفسه؛ والصيانة والنسخ الاحتياطي مسؤولية المستضيف.",
      en: "Standard security headers are configured by the site itself; hosting maintenance and backups stay with your host.",
    },
  },
  {
    icon: Eye,
    title: { fa: "دو تم و پیش‌نمایش", ar: "وضعان ومعاينة", en: "Two themes and preview" },
    text: {
      fa: "تم روشن و تاریک دارد و پیش از خرید می‌توانید قالب را ببینید.",
      ar: "يحتوي على وضع فاتح وداكن ويمكن معاينته قبل الشراء.",
      en: "It has light and dark themes and you can preview it before buying.",
    },
  },
];

export default function HomePage() {
  const { t, tx } = useApp();
  const featured = TEMPLATES.filter((x) => x.featured).slice(0, 6);

  return (
    <div className="space-y-14 pb-6">
      <StoriesBar />
      {/* Hero */}
      <section className="glass-strong fade-in relative overflow-hidden p-6 md:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -start-20 -top-24 h-72 w-72 rounded-full bg-[hsl(var(--hue)_95%_70%/0.4)] blur-3xl" />
        <div className="relative space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border line bg-[rgb(var(--glass-rgb)/0.6)] px-3 py-1 text-xs font-semibold accent-text">
            <Sparkles className="h-3.5 w-3.5" /> {t("heroBadge")}
          </span>
          <div className="flex items-center gap-4">
            <LogoMark size={64} />
            <div>
              <h1 className="text-4xl font-black tracking-[0.06em] md:text-5xl">ESMAIRO</h1>
              <p className="mt-1 text-sm font-semibold text-muted">{t("brandDesc")}</p>
            </div>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-muted md:text-base">
            {tx({
              fa: "قالب‌های وردپرسی آماده برای هر کسب‌وکار و برنامه‌های کاربردی ویندوز و موبایل.",
              ar: "قوالب ووردبريس جاهزة لكل نشاط وتطبيقات عملية لويندوز والهواتف.",
              en: "ESMAIRO website tools and practical apps for Windows and mobile.",
            })}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/templates" className="btn btn-primary">
              {t("heroCtaTemplates")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
            </Link>
            <Link href="/apps" className="btn btn-ghost">{t("heroCtaApps")}</Link>
          </div>
          <dl className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
            {[
              { v: TEMPLATES.length, l: t("templatesCount") },
              { v: APPS.length, l: t("appsCount") },
              { v: 3, l: t("langCount") },
              { v: ACTIVE_CATEGORIES.length, l: t("categories") },
            ].map((s) => (
              <div key={s.l} className="surface p-3 text-center">
                <dt className="text-[0.7rem] text-muted">{s.l}</dt>
                <dd className="text-2xl font-black accent-text">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product lines: clean 2-column grid (Themes & Apps only) */}
      <section>
        <SectionTitle title={t("productLines")} />
        <div className="grid gap-4 md:grid-cols-2">
          {PRODUCT_LINES.map((line) => (
            <div key={line.title.en} className="glass flex flex-col gap-3 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
                <line.icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-extrabold">{tx(line.title)}</h3>
              <p className="text-sm leading-7 text-muted">{tx(line.desc)}</p>
              <Link href={line.href} className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-semibold accent-text">
                {t("viewAll")} <ArrowLeft className="h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured templates */}
      <section>
        <SectionTitle title={t("featuredTemplates")} href="/templates" linkLabel={t("viewAll")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tpl) => (
            <TemplateCard key={tpl.slug} tpl={tpl} />
          ))}
        </div>
      </section>

      {/* Categories */}
      {ACTIVE_CATEGORIES.length > 0 && (
        <section id="categories" className="scroll-mt-28">
          <SectionTitle title={t("categories")} />
          <CategoryExplorer />
        </section>
      )}

      {/* Apps */}
      <section>
        <SectionTitle title={t("featuredApps")} href="/apps" linkLabel={t("viewAll")} />
        <div className="grid gap-5 md:grid-cols-3">
          {APPS.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>

      {/* Why */}
      <section>
        <SectionTitle title={tx({ fa: "چرا ESMAIRO؟", ar: "لماذا ESMAIRO؟", en: "Why ESMAIRO?" })} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <div key={i} className="glass p-5">
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
                <w.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-2 text-base font-extrabold">{tx(w.title)}</h3>
              <p className="text-sm leading-7 text-muted">{tx(w.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="glass-strong flex flex-col items-center gap-4 p-8 text-center md:p-10">
        <LogoMark size={52} />
        <h2 className="text-2xl font-extrabold md:text-3xl">{tx({ fa: "آماده شروع هستید؟", ar: "هل أنت مستعد للبدء؟", en: "Ready to start?" })}</h2>
        <p className="max-w-2xl text-muted">
          {tx({
            fa: "قالب مناسب کسب‌وکارتان را انتخاب کنید و سایت خود را راه‌اندازی کنید.",
            ar: "اختر القالب المناسب لعملك وأطلق موقعك.",
            en: "Pick the template for your business and launch your site.",
          })}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/templates" className="btn btn-primary">{t("allTemplatesCta")}</Link>
          <Link href="/install" className="btn btn-ghost">{t("install")}</Link>
        </div>
      </section>
    </div>
  );
}
