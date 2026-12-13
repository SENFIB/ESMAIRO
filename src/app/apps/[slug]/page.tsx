import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppDetail } from "@/components/app-detail";
import { APPS, BRAND, getApp } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return APPS.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  return {
    title: `${app.name} | Download`,
    description: app.desc.en,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      title: app.name,
      description: app.desc.en,
      url: `/apps/${app.slug}`,
      type: "website",
      images: [{ url: "/og-esmairo.jpg", width: 1200, height: 630, alt: app.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: app.name,
      description: app.desc.en,
      images: ["/og-esmairo.jpg"],
    },
  };
}

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();
  const url = `${BRAND.url}/apps/${app.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: app.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows, Android",
        softwareVersion: app.version,
        description: app.desc.en,
        url,
        image: `${BRAND.url}/og-esmairo.jpg`,
        author: { "@type": "Organization", name: "ESMAIRO", url: BRAND.url },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
          { "@type": "ListItem", position: 2, name: "Apps", item: `${BRAND.url}/apps` },
          { "@type": "ListItem", position: 3, name: app.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AppDetail slug={slug} />
    </>
  );
}
