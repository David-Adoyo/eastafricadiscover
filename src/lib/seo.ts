import type { Metadata } from "next";
import { site, tokens } from "@/config/site";
import { isIndexable, schemaBreadcrumbs } from "@/content/registry";
import type { ContentPage } from "@/content/types";

export const absolute = (path: string) => `${site.url}${path}`;

const brandSuffix = ` | ${site.name}`;

/** Title ≤ 60 chars target: primary entity first, brand last. */
export function pageTitle(t: string) {
  return (t + brandSuffix).length <= 70 ? t + brandSuffix : t;
}

export function contentMetadata(p: ContentPage): Metadata {
  const index = isIndexable(p);
  return {
    title: { absolute: pageTitle(p.metaTitle) },
    description: p.metaDescription,
    alternates: { canonical: absolute(p.path) },
    robots: index
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
    openGraph: {
      type: p.schemaType === "Article" ? "article" : "website",
      title: p.metaTitle,
      description: p.metaDescription,
      url: absolute(p.path),
      siteName: site.name,
      locale: "en_GB",
    },
  };
}

/** For utility pages (search, design-my-trip steps, samples). */
export function utilityMetadata(title: string, description: string, path: string, indexable = false): Metadata {
  return {
    title: { absolute: pageTitle(title) },
    description,
    alternates: { canonical: absolute(path) },
    robots: indexable && site.indexingEnabled ? { index: true, follow: true } : { index: false, follow: true },
  };
}

/* ---------------------------- JSON-LD ---------------------------- */

type Json = Record<string, unknown>;

export function organizationLd(): Json {
  const o: Json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absolute("/#organization"),
    name: site.name,
    url: absolute("/"),
    slogan: site.tagline,
    areaServed: ["Kenya", "Tanzania", "Uganda", "Rwanda"].map((n) => ({ "@type": "Country", name: n })),
  };
  if (tokens.COMPANY_LEGAL_NAME.value) o.legalName = tokens.COMPANY_LEGAL_NAME.value;
  if (tokens.SUPPORT_EMAIL.value)
    o.contactPoint = { "@type": "ContactPoint", contactType: "customer support", email: tokens.SUPPORT_EMAIL.value };
  return o;
}

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absolute("/#website"),
    name: site.name,
    url: absolute("/"),
    inLanguage: "en-GB",
    publisher: { "@id": absolute("/#organization") },
  };
}

export function breadcrumbLd(path: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: schemaBreadcrumbs(path).map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absolute(c.href),
    })),
  };
}

export function pageLd(p: ContentPage): Json[] {
  const out: Json[] = [breadcrumbLd(p.path)];
  const base: Json = {
    "@context": "https://schema.org",
    "@id": absolute(p.path) + "#main",
    url: absolute(p.path),
    name: p.title,
    description: p.metaDescription,
    inLanguage: "en-GB",
  };
  if (p.schemaType === "TouristDestination" || p.schemaType === "TouristAttraction") {
    out.push({
      ...base,
      "@type": p.schemaType,
      ...(p.geo ? { geo: { "@type": "GeoCoordinates", latitude: p.geo.lat, longitude: p.geo.lng } } : {}),
      ...(p.containedIn ? { containedInPlace: { "@type": "Place", name: p.containedIn } } : {}),
    });
  } else if (p.schemaType === "Article") {
    const art: Json = {
      ...base,
      "@type": "Article",
      headline: p.title,
      publisher: { "@id": absolute("/#organization") },
    };
    if (p.editorial.owner) art.author = { "@type": "Person", name: p.editorial.owner };
    if (p.editorial.lastVerified) art.dateModified = p.editorial.lastVerified;
    out.push(art);
  } else {
    out.push({ ...base, "@type": p.schemaType });
  }
  if (p.faqs?.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return out;
}

/** Guard used in tests and rendering: SAMPLE data must never reach JSON-LD. */
export function assertNoSample(objs: Json[]) {
  const s = JSON.stringify(objs);
  if (/\bSAMPLE\b|sample-savannah|sample-mara|sample-stone/.test(s)) throw new Error("SAMPLE data found in structured data");
  return objs;
}
