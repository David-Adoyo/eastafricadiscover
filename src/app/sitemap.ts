import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { allPages, isIndexable } from "@/content/registry";
import { absolute } from "@/lib/seo";

/** Only pages that pass the quality gate (and only when indexing is enabled) are listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexingEnabled) return [];
  const pages = allPages.filter(isIndexable).map((p) => ({
    url: absolute(p.path),
    lastModified: p.editorial.lastVerified ?? undefined,
    priority: p.priority === "P1" ? 0.9 : p.priority === "P2" ? 0.7 : 0.5,
  }));
  return [
    { url: absolute("/"), priority: 1 },
    { url: absolute("/design-my-trip/"), priority: 0.8 },
    { url: absolute("/how-it-works/"), priority: 0.6 },
    { url: absolute("/contact/"), priority: 0.3 },
    { url: absolute("/partners/"), priority: 0.6 },
    { url: absolute("/partners/register/"), priority: 0.5 },
    { url: absolute("/partners/commission/"), priority: 0.4 },
    { url: absolute("/partners/grow/"), priority: 0.4 },
    ...pages,
  ];
}
