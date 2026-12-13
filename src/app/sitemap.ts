import type { MetadataRoute } from "next";
import { APPS, BRAND, TEMPLATES } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/products", priority: 0.9, freq: "weekly" },
    { path: "/templates", priority: 0.9, freq: "weekly" },
    { path: "/apps", priority: 0.9, freq: "weekly" },
    { path: "/install", priority: 0.7, freq: "monthly" },
    { path: "/about", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "monthly" },
  ];

  const entries: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${BRAND.url}${p.path === "/" ? "/" : p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  for (const tpl of TEMPLATES) {
    entries.push({
      url: `${BRAND.url}/templates/${tpl.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const app of APPS) {
    entries.push({
      url: `${BRAND.url}/apps/${app.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return entries;
}
