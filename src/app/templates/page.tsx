import type { Metadata } from "next";
import { TemplatesView } from "@/components/templates-view";
import { BRAND, ACTIVE_CATEGORIES, TEMPLATES } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "WordPress themes | ESMAIRO",
  description:
    "Browse WordPress themes from ESMAIRO.",
};

export default async function TemplatesPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const valid = cat && ACTIVE_CATEGORIES.some((c) => c.key === cat) ? cat : "all";
  const listed = valid === "all" ? TEMPLATES : TEMPLATES.filter((t) => t.category === valid);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ESMAIRO WordPress templates",
    url: `${BRAND.url}/templates${valid === "all" ? "" : `?cat=${valid}`}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: listed.length,
      itemListElement: listed.slice(0, 60).map((tpl, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${BRAND.url}/templates/${tpl.slug}`,
        name: tpl.name,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TemplatesView key={valid} initialCat={valid} />
    </>
  );
}
