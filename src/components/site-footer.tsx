"use client";

import Link from "next/link";
import { Send, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/app-provider";
import { Logo } from "@/components/logo";
import { BRAND } from "@/lib/catalog";

/** Clean, minimal footer — NO category list, NO scripts/coming-soon, NO exposed admin email. */
export function SiteFooter() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="page-w mt-16 pb-6">
      <div className="glass-strong grid gap-8 p-6 md:grid-cols-3 lg:p-8">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm leading-6 text-muted">{t("footerAbout")}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold">{t("quickLinks")}</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted">
            <li><Link href="/" className="hover:accent-text">{t("home")}</Link></li>
            <li><Link href="/products" className="hover:accent-text">{t("products")}</Link></li>
            <li><Link href="/templates" className="hover:accent-text">{t("templates")}</Link></li>
            <li><Link href="/apps" className="hover:accent-text">{t("apps")}</Link></li>
            <li><Link href="/install" className="hover:accent-text">{t("install")}</Link></li>
            <li><Link href="/about" className="hover:accent-text">{t("about")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold">{t("supportTitle")}</h3>
          <ul className="grid gap-2.5 text-sm text-muted">
            <li className="flex items-center gap-2"><Send className="h-4 w-4 accent-text" /> {BRAND.telegram}</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 accent-text" /> {t("contact")}</li>
          </ul>
          <Link href="/contact" className="btn btn-primary mt-4 !py-2 !text-sm">{t("contact")}</Link>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        © {year} ESMAIRO — {t("footerRights")}
      </p>
    </footer>
  );
}
