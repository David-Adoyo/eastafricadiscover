import { buildDate, site } from "@/config/site";
import { kenyaDestinations } from "./destinations/kenya";
import { tanzaniaDestinations } from "./destinations/tanzania";
import { zanzibarDestinations } from "./destinations/zanzibar";
import { rwandaDestinations, ugandaDestinations } from "./destinations/uganda-rwanda";
import { marketPages } from "./markets";
import { hubPages } from "./hubs";
import { guidePages } from "./guides";
import { travelInfoPages } from "./travel-info";
import { aboutPages, celebratePages } from "./celebrate-about";
import { page } from "./helpers";
import type { ContentPage, PageKind } from "./types";

export const destinationPages: ContentPage[] = [
  ...kenyaDestinations,
  ...tanzaniaDestinations,
  ...zanzibarDestinations,
  ...ugandaDestinations,
  ...rwandaDestinations,
];

const indexPages: ContentPage[] = [
  page({
    path: "/guides/",
    kind: "index",
    title: "Travel Guides",
    emphasis: "Guides",
    eyebrow: "Inspiration",
    metaTitle: "East Africa Travel Guides: Costs, Seasons & Comparisons",
    metaDescription: "Honest, sourced planning guides for East Africa: safari costs, when to go, Kenya vs Tanzania, Rwanda vs Uganda for gorillas, and packing.",
    standfirst: "Planning guides written to answer real questions honestly — with sources, dates and no invented prices.",
    landscape: "savannah",
    blocks: [{ type: "children", heading: "All guides", prefix: "/guides/" }],
    schemaType: "CollectionPage",
  }),
  page({
    path: "/travel-info/",
    kind: "index",
    title: "Travel Information",
    emphasis: "Travel",
    eyebrow: "Entry · insurance · permits",
    metaTitle: "East Africa Travel Information: Entry Rules & Insurance",
    metaDescription: "Sourced, dated entry, insurance and permit information for Kenya, Tanzania, Zanzibar, Uganda and Rwanda — always linking to official portals.",
    standfirst: "Every rule here is shown with its official source and the date we last checked it. Always confirm on the official portal before you travel.",
    landscape: "city",
    blocks: [{ type: "children", heading: "Entry requirements", prefix: "/travel-info/" }],
    schemaType: "CollectionPage",
  }),
];

export const allPages: ContentPage[] = [
  ...marketPages,
  ...destinationPages,
  ...hubPages,
  ...guidePages,
  ...travelInfoPages,
  ...celebratePages,
  ...aboutPages,
  ...indexPages,
];

const byPath = new Map(allPages.map((p) => [p.path, p]));

export function getPage(path: string): ContentPage | undefined {
  const norm = "/" + path.replace(/^\/+|\/+$/g, "") + "/";
  return byPath.get(norm === "//" ? "/" : norm);
}

export function pagesByMarket(market: string, kind: PageKind = "destination") {
  return allPages.filter((p) => p.market === market && p.kind === kind);
}

export function childrenOf(prefix: string) {
  return allPages.filter((p) => p.path !== prefix && p.path.startsWith(prefix));
}

/* ------------------------------------------------------------------ */
/* Content quality gate (masterplan Section 13.3)                      */
/* ------------------------------------------------------------------ */

const MIN_WORDS: Partial<Record<PageKind, number>> = {
  destination: 900,
  market: 1800,
  pillar: 1800,
  guide: 1200,
  "travel-info": 400,
  hub: 700,
  celebrate: 500,
};

const FRESHNESS_DAYS: Partial<Record<PageKind, number>> = {
  "travel-info": 30,
  destination: 180,
  market: 180,
  pillar: 90,
  guide: 180,
  hub: 180,
};

export function wordCount(p: ContentPage): number {
  const texts: string[] = [p.standfirst];
  for (const b of p.blocks) {
    if ("body" in b && Array.isArray(b.body)) texts.push(...b.body);
    if ("items" in b && Array.isArray(b.items)) {
      for (const it of b.items as unknown[]) {
        if (typeof it === "string") texts.push(it);
        else if (it && typeof it === "object") {
          const o = it as { title?: string; text?: string };
          texts.push(o.title ?? "", o.text ?? "");
        }
      }
    }
    if (b.type === "seasons") b.seasons.forEach((s) => texts.push(s.label, s.text));
    if (b.type === "months") b.rows.forEach((r) => texts.push(r.weather, r.wildlife));
    if (b.type === "table") b.rows.forEach((r) => texts.push(...r));
    if (b.type === "callout") texts.push(b.body);
    if (b.type === "decision") b.options.forEach((o) => texts.push(...o.points));
  }
  p.faqs?.forEach((f) => texts.push(f.q, f.a));
  return texts.join(" ").split(/\s+/).filter(Boolean).length;
}

export type GateResult = { pass: boolean; failures: string[]; words: number };

export function qualityGate(p: ContentPage, now = buildDate): GateResult {
  const failures: string[] = [];
  const words = wordCount(p);
  const min = MIN_WORDS[p.kind];
  if (min && words < min) failures.push(`Body ${words} words; template minimum ${min}`);
  const strong = p.sources.filter((s) => s.kind !== "secondary").length;
  if (["destination", "market", "pillar", "guide", "travel-info", "hub"].includes(p.kind) && strong < 2)
    failures.push(`Only ${strong} official/authoritative source(s); need 2`);
  if (!p.editorial.lastVerified) failures.push("Never verified by an editor");
  else {
    const win = FRESHNESS_DAYS[p.kind];
    const age = (now.getTime() - new Date(p.editorial.lastVerified).getTime()) / 86_400_000;
    if (win && age > win) failures.push(`Last verified ${Math.floor(age)} days ago; window ${win}`);
  }
  const needImages = ["destination", "market", "pillar"].includes(p.kind) ? 6 : ["guide", "hub"].includes(p.kind) ? 1 : 0;
  if (p.licensedImages < needImages) failures.push(`${p.licensedImages} licensed images; need ${needImages}`);
  if (!p.editorial.owner) failures.push("No named editor byline");
  if (!p.editorial.firstHand && ["destination", "market", "pillar", "guide"].includes(p.kind))
    failures.push("No first-hand contributor recorded");
  if (!p.editorial.signedOff) failures.push("Editor sign-off missing");
  if (!p.cta && !["about", "index"].includes(p.kind)) failures.push("No conversion path");
  return { pass: failures.length === 0, failures, words };
}

/** Duplicate primary-intent check (Section 13.3). */
export function duplicateKeywords(): [string, string[]][] {
  const m = new Map<string, string[]>();
  for (const p of allPages) if (p.primaryKeyword) m.set(p.primaryKeyword, [...(m.get(p.primaryKeyword) ?? []), p.path]);
  return [...m.entries()].filter(([, v]) => v.length > 1);
}

export function isIndexable(p: ContentPage): boolean {
  return site.indexingEnabled && qualityGate(p).pass;
}

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                          */
/* ------------------------------------------------------------------ */

const SEGMENT_LABELS: Record<string, string> = {
  safaris: "Safaris",
  guides: "Guides",
  "travel-info": "Travel info",
  celebrate: "Celebrate",
  about: "About",
  "gorilla-trekking": "Gorilla trekking",
  kilimanjaro: "Kilimanjaro",
};

export function breadcrumbs(path: string): { name: string; href: string }[] {
  const segs = path.split("/").filter(Boolean);
  const crumbs = [{ name: "Home", href: "/" }];
  let acc = "/";
  for (const s of segs) {
    acc += s + "/";
    const p = byPath.get(acc);
    crumbs.push({ name: p?.shortTitle ?? p?.title ?? SEGMENT_LABELS[s] ?? titleCase(s), href: acc });
  }
  return crumbs;
}

/** Structured-data breadcrumb: Zanzibar is nested under Tanzania. */
export function schemaBreadcrumbs(path: string) {
  const c = breadcrumbs(path);
  if (path.startsWith("/zanzibar/")) c.splice(1, 0, { name: "Tanzania", href: "/tanzania/" });
  return c;
}

function titleCase(s: string) {
  return s.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
}
