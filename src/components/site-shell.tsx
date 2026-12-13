"use client";

import type { ReactNode } from "react";
import { useApp } from "@/components/app-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SettingsPanel } from "@/components/settings-panel";
import { CartDrawer } from "@/components/cart-drawer";

/** Global layout: sticky glass header, page content, footer and global overlays. */
export function SiteShell({ children }: { children: ReactNode }) {
  const { settingsOpen, cartOpen, dir } = useApp();

  return (
    <div dir={dir} className="relative min-h-screen overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-float absolute -start-24 top-24 h-72 w-72 rounded-full bg-[hsl(var(--hue)_95%_70%/0.35)] blur-3xl" />
        <div className="animate-float absolute -end-20 top-[40%] h-80 w-80 rounded-full bg-[hsl(calc(var(--hue)+30)_95%_70%/0.25)] blur-3xl" />
      </div>

      <SiteHeader />
      <main className="page-w pt-6">{children}</main>
      <SiteFooter />

      {settingsOpen && <SettingsPanel />}
      {cartOpen && <CartDrawer />}
    </div>
  );
}
