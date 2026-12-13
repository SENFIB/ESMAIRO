"use client";

import Link from "next/link";
import { Globe2, Heart, Rocket, ShieldCheck, Wallet } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { LogoMark } from "@/components/logo";
import { PageHero, SectionTitle } from "@/components/ui";
import { APPS, CATEGORIES, TEMPLATES } from "@/lib/catalog";
import type { L10n } from "@/lib/i18n";

const VALUES: { icon: typeof Rocket; title: L10n; text: L10n }[] = [
  {
    icon: Rocket,
    title: { fa: "ماموریت", ar: "رسالتنا", en: "Mission" },
    text: {
      fa: "ساخت قالب‌های وردپرسی حرفه‌ای و برنامه‌های کاربردی که برای کسب‌وکارهای ایرانی، عربی و بین‌المللی ساده، سریع و زیبا باشند.",
      ar: "بناء قوالب ووردبريس احترافية وتطبيقات عملية تكون بسيطة وسريعة وجميلة لأصحاب الأعمال في المنطقة والعالم.",
      en: "Building professional WordPress templates and practical apps that are simple, fast and beautiful for businesses across the region and beyond.",
    },
  },
  {
    icon: Globe2,
    title: { fa: "سه زبان، یک تجربه", ar: "ثلاث لغات، تجربة واحدة", en: "Three languages, one experience" },
    text: {
      fa: "فارسی، عربی و انگلیسی با تقویم هوشمند؛ شمسی، قمری یا میلادی بسته به زبان یا انتخاب خودتان.",
      ar: "الفارسية والعربية والإنجليزية بتقويم ذكي: شمسي أو هجري أو ميلادي حسب اللغة أو اختيارك.",
      en: "Persian, Arabic and English with a smart calendar: Jalali, Hijri or Gregorian based on language or your choice.",
    },
  },
  {
    icon: ShieldCheck,
    title: { fa: "کیفیت و ساختار فنی", ar: "الجودة والبنية التقنية", en: "Quality & technical setup" },
    text: {
      fa: "کد تمیز، ساختار سئوپسند و تنظیمات امنیتی استاندارد در خود سایت اعمال شده است؛ نگهداری نهایی به میزبان شما بستگی دارد.",
      ar: "كود نظيف وبنية صديقة للسيو وإعدادات أمان قياسية داخل الموقع نفسه؛ والصيانة النهائية تعتمد على مستضيفك.",
      en: "Clean code, SEO-friendly structure and standard security settings are applied by the site itself; final maintenance depends on your host.",
    },
  },
  {
    icon: Wallet,
    title: { fa: "قیمت رقابتی با تتر", ar: "أسعار تنافسية بالتيثر", en: "Competitive prices in Tether" },
    text: {
      fa: "قیمت‌ها به تتر (USDT) و منصفانه تعیین شده‌اند تا هر کسب‌وکاری بتواند سایت حرفه‌ای داشته باشد.",
      ar: "الأسعار بالتيثر (USDT) وبشكل عادل ليتمكن كل عمل من امتلاك موقع احترافي.",
      en: "Prices are set in Tether (USDT) and kept fair so every business can own a professional site.",
    },
  },
];

export default function AboutPage() {
  const { t, tx } = useApp();
  return (
    <div className="space-y-14 pb-6">
      <PageHero
        eyebrow={t("about")}
        title={tx({ fa: "درباره ESMAIRO", ar: "عن ESMAIRO", en: "About ESMAIRO" })}
        subtitle={tx({
          fa: "ESMAIRO یک برند قالب وردپرسی و برنامه‌های هوشمند است. قالب‌های المنتوری ما برای پزشکی، گیم، سوپرمارکت، رستوران، مکانیکی، آرایشگاه، پوشاک، خدماتی، خبری و فروشگاهی ساخته شده‌اند.",
          ar: "ESMAIRO علامة تجارية لقوالب ووردبريس وتطبيقات ذكية. قوالب Elementor لدينا مصممة للطب والألعاب والسوبرماركت والمطاعم والميكانيكا والصالونات والملابس والخدمات والأخبار والمتاجر.",
          en: "ESMAIRO is a brand of WordPress templates and smart apps. Our Elementor templates cover medical, gaming, supermarket, restaurant, mechanic, salon, fashion, services, news and store.",
        })}
      >
        <div className="flex flex-wrap items-center gap-4">
          <LogoMark size={64} />
          <div className="text-sm leading-6 text-muted">
            <p>قالب‌های وردپرسی و برنامه‌های هوشمند ESMAIRO</p>
            <p>قوالب ووردبريس وتطبيقات ذكية من ESMAIRO</p>
            <p>WordPress templates and smart apps by ESMAIRO</p>
          </div>
        </div>
      </PageHero>

      <section className="grid gap-5 sm:grid-cols-3">
        <div className="glass p-6 text-center">
          <p className="text-4xl font-black accent-text">{TEMPLATES.length}</p>
          <p className="mt-1 text-sm text-muted">{t("templatesCount")}</p>
        </div>
        <div className="glass p-6 text-center">
          <p className="text-4xl font-black accent-text">{APPS.length}</p>
          <p className="mt-1 text-sm text-muted">{t("appsCount")}</p>
        </div>
        <div className="glass p-6 text-center">
          <p className="text-4xl font-black accent-text">{CATEGORIES.length}</p>
          <p className="mt-1 text-sm text-muted">{t("categories")}</p>
        </div>
      </section>

      <section>
        <SectionTitle title={tx({ fa: "ارزش‌های ما", ar: "قيمنا", en: "Our values" })} />
        <div className="grid gap-5 md:grid-cols-2">
          {VALUES.map((v, i) => (
            <div key={i} className="glass p-6">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.15)] accent-text">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 text-lg font-extrabold">{tx(v.title)}</h3>
              <p className="text-sm leading-7 text-muted">{tx(v.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-strong flex flex-col items-center gap-5 p-8 text-center md:p-12">
        <Heart className="h-8 w-8 accent-text" />
        <h2 className="text-2xl font-extrabold">{tx({ fa: "سوالی دارید؟", ar: "لديك سؤال؟", en: "Have a question?" })}</h2>
        <p className="max-w-xl text-muted">
          {tx({
            fa: "از طریق صفحه تماس با ما پیام بگذارید تا در کوتاه‌ترین زمان پاسخ دهیم.",
            ar: "أرسل رسالة من صفحة اتصل بنا وسنرد عليك في أقرب وقت.",
            en: "Send us a message from the contact page and we will reply as soon as possible.",
          })}
        </p>
        <Link href="/contact" className="btn btn-primary">{t("contact")}</Link>
      </section>
    </div>
  );
}
