import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/estedad/400.css";
import "@fontsource/estedad/500.css";
import "@fontsource/estedad/600.css";
import "@fontsource/estedad/700.css";
import "@fontsource/estedad/800.css";
import "shabnam-font/dist/font-face.css";
import "sahel-font/dist/font-face.css";
import "./globals.css";
import { AppProvider } from "@/components/app-provider";
import { SiteShell } from "@/components/site-shell";
import { INIT_SCRIPT } from "@/lib/settings";
import { BRAND } from "@/lib/catalog";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: {
    default: "ESMAIRO | قالب‌های وردپرسی و برنامه‌های هوشمند",
    template: "%s | ESMAIRO",
  },
  description:
    "ESMAIRO: قالب‌های وردپرسی برای هر کسب‌وکار و برنامه‌های ویندوز و موبایل. | ESMAIRO: قوالب ووردبريس وتطبيقات عملية. | ESMAIRO: WordPress templates and apps in Persian, Arabic and English.",
  applicationName: "ESMAIRO",
  authors: [{ name: "ESMAIRO", url: BRAND.url }],
  creator: "ESMAIRO",
  publisher: "ESMAIRO",
  keywords: [
    "ESMAIRO",
    "قالب وردپرس",
    "قالب وردپرسی",
    "WordPress theme",
    "قوالب ووردبريس",
    "ESMAIRO Party",
    "ESMAIRO Time",
    "ESMAIRO Accounting",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "fa-IR": "/",
      "ar-SA": "/",
      "en-US": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "ESMAIRO",
    description: "WordPress templates and smart apps – Persian, Arabic, English.",
    siteName: "ESMAIRO",
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["ar_SA", "en_US"],
    url: "/",
    images: [{ url: "/og-esmairo.jpg", width: 1200, height: 630, alt: "ESMAIRO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ESMAIRO",
    description: "WordPress templates and smart apps – Persian, Arabic, English.",
    images: ["/og-esmairo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#04070e" },
  ],
  width: "device-width",
  initialScale: 1,
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BRAND.url}#organization`,
      name: "ESMAIRO",
      url: BRAND.url,
      logo: `${BRAND.url}/favicon.svg`,

      sameAs: [`https://t.me/${BRAND.telegram.replace("@", "")}`],
    },
    {
      "@type": "WebSite",
      "@id": `${BRAND.url}#website`,
      url: BRAND.url,
      name: "ESMAIRO",
      inLanguage: ["fa", "ar", "en"],
      publisher: { "@id": `${BRAND.url}#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: restores language, theme and glass/font settings per device. */}
        <script id="esmairo-init" dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      </head>
      <body className="antialiased">
        <AppProvider>
          <SiteShell>{children}</SiteShell>
        </AppProvider>
      </body>
    </html>
  );
}
