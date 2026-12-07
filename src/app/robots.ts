import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { absolute } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!site.indexingEnabled) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/account/", "/partner/", "/api/", "/search/"] }],
    sitemap: absolute("/sitemap.xml"),
  };
}
