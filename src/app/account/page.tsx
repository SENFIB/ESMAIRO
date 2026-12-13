"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { Check, Download, KeyRound, LogOut, MessageSquare, Save, Search, Settings2, ShieldCheck, ShoppingBag } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { PageHero } from "@/components/ui";
import { TEMPLATES } from "@/lib/catalog";

export default function AccountPage() {
  const { t, tx, setSettingsOpen, setCartOpen, cart, isAdmin, setIsAdmin, resolvedPrice, setPriceOverride } = useApp();
  const [passcode, setPasscode] = useState("");
  const [authErr, setAuthErr] = useState(false);
  const [busy, setBusy] = useState(false);

  // Admin price editor state
  const [query, setQuery] = useState("");
  const [drafts, setDrafts] = useState<Record<string, { usdt: string; toman: string }>>({});
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  const visibleTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter(
      (tpl) =>
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.slug.toLowerCase().includes(q) ||
        tpl.variant.fa.includes(q) ||
        tpl.variant.en.toLowerCase().includes(q),
    ).slice(0, 40);
  }, [query]);

  async function loginAdmin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setAuthErr(false);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        setAuthErr(true);
      } else {
        setIsAdmin(true);
        setPasscode("");
      }
    } catch {
      setAuthErr(true);
    } finally {
      setBusy(false);
    }
  }

  async function logoutAdmin() {
    await fetch("/api/admin", { method: "DELETE" });
    setIsAdmin(false);
  }

  async function savePrice(slug: string, defaultUsdt: number, defaultToman: number) {
    const d = drafts[slug];
    const usdt = Number(d?.usdt ?? defaultUsdt);
    const toman = Number(d?.toman ?? defaultToman);
    if (!Number.isFinite(usdt) || !Number.isFinite(toman)) return;
    const res = await fetch("/api/prices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, usdt, toman }),
    });
    if (res.ok) {
      setPriceOverride(slug, { usdt: Math.round(usdt), toman: Math.round(toman) });
      setSavedSlug(slug);
      window.setTimeout(() => setSavedSlug((cur) => (cur === slug ? null : cur)), 2000);
    }
  }

  return (
    <div className="space-y-8 pb-6">
      <PageHero title={t("accountTitle")} subtitle={t("accountSoon")} eyebrow={t("account")} />

      <section className="grid gap-5 md:grid-cols-3">
        <button onClick={() => setSettingsOpen(true)} className="glass p-6 text-start transition hover:-translate-y-1">
          <Settings2 className="mb-4 h-7 w-7 accent-text" />
          <h2 className="font-bold">{t("settings")}</h2>
          <p className="mt-1 text-sm text-muted">
            {tx({ fa: "زبان، تم، تقویم، فونت و شیشه‌ای بودن", ar: "اللغة والسمة والتقويم والخط والزجاج", en: "Language, theme, calendar, font and glass" })}
          </p>
        </button>
        <button onClick={() => setCartOpen(true)} className="glass p-6 text-start transition hover:-translate-y-1">
          <ShoppingBag className="mb-4 h-7 w-7 accent-text" />
          <h2 className="font-bold">
            {t("cart")} ({cart.length})
          </h2>
          <p className="mt-1 text-sm text-muted">
            {tx({ fa: "قالب‌های انتخاب‌شده برای سفارش", ar: "القوالب المختارة للطلب", en: "Templates selected in your cart" })}
          </p>
        </button>
        <Link href="/contact" className="glass block p-6 transition hover:-translate-y-1">
          <MessageSquare className="mb-4 h-7 w-7 accent-text" />
          <h2 className="font-bold">{t("supportTitle")}</h2>
          <p className="mt-1 text-sm text-muted">
            {tx({ fa: "ارسال ایمیل از صفحه تماس با ما", ar: "أرسل رسالة من صفحة اتصل بنا", en: "Send a request from the contact page" })}
          </p>
        </Link>
      </section>

      {/* Admin Access: Free Download of All 225 Templates + Live Toman & USDT Price Manager */}
      <section className="glass-strong space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[hsl(var(--hue)_95%_60%/0.16)] accent-text">
              {isAdmin ? <ShieldCheck className="h-6 w-6" /> : <KeyRound className="h-6 w-6" />}
            </span>
            <div>
              <h2 className="text-lg font-extrabold">
                {tx({ fa: "پنل مدیریت (ادمین)", ar: "لوحة المدير", en: "Admin Panel" })}
              </h2>
              <p className="text-xs text-muted">
                {isAdmin
                  ? tx({
                      fa: "دسترسی ادمین فعال است: دانلود رایگان تمام ۲۲۵ قالب و ویرایش قیمت تومان و تتر باز شده است.",
                      ar: "صلاحية المدير مفعّلة: تنزيل مجاني لكل القوالب وتعديل الأسعار.",
                      en: "Admin access active: free download of all 225 templates and live price editing enabled.",
                    })
                  : tx({
                      fa: "برای دانلود رایگان تمام قالب‌ها و ویرایش قیمت تومان و تتر وارد شوید (رمز پیش‌فرض: esmairo-admin).",
                      ar: "سجّل الدخول للتنزيل المجاني لكل القوالب وتعديل الأسعار (الرمز الافتراضي: esmairo-admin).",
                      en: "Sign in to download all templates free and edit Toman & USDT prices (default: esmairo-admin).",
                    })}
              </p>
            </div>
          </div>

          {isAdmin && (
            <button type="button" onClick={logoutAdmin} className="btn btn-ghost !py-2 !text-sm">
              <LogOut className="h-4 w-4" />
              {tx({ fa: "خروج ادمین", ar: "تسجيل الخروج", en: "Sign out" })}
            </button>
          )}
        </div>

        {!isAdmin ? (
          <form onSubmit={loginAdmin} className="flex flex-wrap items-center gap-3">
            <input
              type="password"
              required
              dir="ltr"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="esmairo-admin"
              className="field max-w-xs"
              aria-label="Admin passcode"
            />
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <KeyRound className="h-4 w-4" />
              {tx({ fa: "ورود ادمین", ar: "دخول المدير", en: "Admin Sign In" })}
            </button>
            {authErr && (
              <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                {tx({ fa: "رمز اشتباه است.", ar: "الرمز غير صحيح.", en: "Invalid passcode." })}
              </span>
            )}
          </form>
        ) : (
          <div className="space-y-4 border-t line pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-extrabold">
                {tx({ fa: "مدیریت قیمت‌ها (تومان و تتر جداگانه) + دانلود رایگان", ar: "إدارة الأسعار + التنزيل المجاني", en: "Price Manager (Toman & USDT) + Free Download" })}
              </h3>
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  className="field ps-9 !py-2 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={tx({ fa: "جستجوی قالب...", ar: "ابحث عن قالب...", en: "Search template..." })}
                />
              </div>
            </div>

            <div className="grid gap-2.5">
              {visibleTemplates.map((tpl) => {
                const pair = resolvedPrice(tpl);
                const draft = drafts[tpl.slug] ?? { usdt: String(pair.usdt), toman: String(pair.toman) };
                return (
                  <div key={tpl.slug} className="surface flex flex-wrap items-center justify-between gap-3 p-3">
                    <div className="min-w-[180px] flex-1">
                      <p className="text-sm font-bold">{tx(tpl.localizedName)}</p>
                      <p className="text-xs text-muted">{tpl.name}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex items-center gap-1.5 text-xs font-semibold">
                        <span>تومان</span>
                        <input
                          type="number"
                          dir="ltr"
                          min={0}
                          step={5000}
                          className="field w-32 !py-1.5 text-xs"
                          value={draft.toman}
                          onChange={(e) => setDrafts((p) => ({ ...p, [tpl.slug]: { ...draft, toman: e.target.value } }))}
                        />
                      </label>
                      <label className="flex items-center gap-1.5 text-xs font-semibold">
                        <span>USDT</span>
                        <input
                          type="number"
                          dir="ltr"
                          min={0}
                          step={1}
                          className="field w-20 !py-1.5 text-xs"
                          value={draft.usdt}
                          onChange={(e) => setDrafts((p) => ({ ...p, [tpl.slug]: { ...draft, usdt: e.target.value } }))}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => savePrice(tpl.slug, pair.usdt, pair.toman)}
                        className="btn btn-primary !px-3 !py-1.5 !text-xs"
                      >
                        {savedSlug === tpl.slug ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
                        {savedSlug === tpl.slug ? tx({ fa: "ذخیره شد", ar: "تم الحفظ", en: "Saved" }) : tx({ fa: "ذخیره", ar: "حفظ", en: "Save" })}
                      </button>
                      <a
                        href={`/api/templates/${tpl.slug}/download`}
                        download={`esmairo-${tpl.slug}.zip`}
                        className="btn btn-ghost !px-3 !py-1.5 !text-xs"
                      >
                        <Download className="h-3.5 w-3.5" /> ZIP
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
