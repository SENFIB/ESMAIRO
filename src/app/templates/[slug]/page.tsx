import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemplateDetail } from "@/components/template-detail";
import { BRAND, TEMPLATES, getCategory, getTemplate } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEMPLATES.map((tpl) => ({ slug: tpl.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tpl = getTemplate(slug);
  if (!tpl) return {};
  return {
    title: `${tpl.name} | WordPress Template`,
    description: tpl.desc.en,
    alternates: { canonical: `/templates/${tpl.slug}` },
    openGraph: {
      title: tpl.name,
      description: tpl.desc.en,
      url: `/templates/${tpl.slug}`,
      type: "website",
      images: [{ url: "/og-esmairo.jpg", width: 1200, height: 630, alt: tpl.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: tpl.name,
      description: tpl.desc.en,
      images: ["/og-esmairo.jpg"],
    },
  };
}

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tpl = getTemplate(slug);
  if (!tpl) notFound();
  const cat = getCategory(tpl.category)!;
  const url = `${BRAND.url}/templates/${tpl.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: tpl.name,
        description: tpl.desc.en,
        brand: { "@type": "Brand", name: "ESMAIRO" },
        category: cat.short,
        url,
        image: `${BRAND.url}/og-esmairo.jpg`,
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "USDT",
          price: tpl.price,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
          { "@type": "ListItem", position: 2, name: "Templates", item: `${BRAND.url}/templates` },
          { "@type": "ListItem", position: 3, name: `ESMAIRO ${cat.short}`, item: `${BRAND.url}/templates?cat=${cat.key}` },
          { "@type": "ListItem", position: 4, name: tpl.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TemplateDetail slug={slug} />
    </>
  );
}
