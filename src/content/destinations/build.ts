import type { MarketSlug } from "@/config/site";
import type { Block, ContentPage, Item, Landscape, Source } from "../types";

export type DestinationInput = {
  slug: string;
  market: MarketSlug;
  name: string;
  emphasis?: string;
  region: string;
  kind: "park" | "reserve" | "conservancy" | "region" | "city" | "coast" | "island" | "lake" | "forest" | "hub";
  landscape: Landscape;
  priority: "P1" | "P2" | "P3";
  geo?: { lat: number; lng: number };
  authority?: { name: string; url?: string };
  primaryKeyword?: string;
  metaTitle: string;
  metaDescription: string;
  standfirst: string;
  overview: string[];
  bestFor: string[];
  notIdealFor?: string[];
  highlights: Item[];
  seasons?: { months: string; label: string; text: string }[];
  seasonsNote?: string;
  stay: string;
  access: string;
  feesNote?: string;
  responsible: string[];
  extraBlocks?: Block[];
  nearby?: string[];
  faqs?: { q: string; a: string }[];
  sources: Source[];
};

const SEASON_NOTE =
  "Wildlife movements and rainfall vary from year to year. Use this as a planning guide, not a guarantee.";

export function buildDestination(d: DestinationInput): ContentPage {
  const blocks: Block[] = [
    { type: "prose", id: "overview", heading: "Overview", body: d.overview },
    {
      type: "list",
      id: "highlights",
      heading: "Signature experiences",
      items: d.highlights,
      numbered: true,
    },
    { type: "bullets", id: "best-for", heading: "Who it suits", items: d.bestFor },
  ];
  if (d.notIdealFor?.length) {
    blocks.push({ type: "bullets", id: "not-ideal", heading: "Perhaps not for you if…", items: d.notIdealFor });
  }
  if (d.seasons?.length) {
    blocks.push({
      type: "seasons",
      id: "when-to-go",
      heading: "When to go",
      seasons: d.seasons,
      note: d.seasonsNote ?? SEASON_NOTE,
    });
  }
  blocks.push({
    type: "prose",
    id: "getting-there",
    heading: "Getting there and how long to stay",
    body: [d.access, d.stay],
  });
  blocks.push({
    type: "callout",
    id: "fees",
    tone: "info",
    title: "Entry fees and permits",
    body:
      d.feesNote ??
      `Fees are set by ${d.authority?.name ?? "the managing authority"} and change periodically. We only publish a fee once it is linked to a dated official source. Until then, a verified provider will itemise every park, conservancy and permit charge in your quote — always shown separately and never marked up.`,
  });
  if (d.extraBlocks) blocks.push(...d.extraBlocks);
  blocks.push({
    type: "bullets",
    id: "responsible",
    heading: "Travel responsibly",
    items: d.responsible,
  });
  if (d.nearby?.length) {
    blocks.push({ type: "destinations", id: "nearby", heading: "Combine it with", paths: d.nearby });
  }

  return {
    path: `/${d.market}/${d.slug}/`,
    kind: "destination",
    market: d.market,
    title: d.name,
    emphasis: d.emphasis,
    shortTitle: d.name,
    eyebrow: d.region,
    metaTitle: d.metaTitle,
    metaDescription: d.metaDescription,
    standfirst: d.standfirst,
    landscape: d.landscape,
    primaryKeyword: d.primaryKeyword,
    atAGlance: [
      { label: "Region", value: d.region },
      ...(d.authority ? [{ label: "Managed by", value: d.authority.name }] : []),
      { label: "Best for", value: d.bestFor.slice(0, 2).join("; ") },
    ],
    blocks,
    faqs: d.faqs,
    sources: d.sources,
    related: d.nearby,
    cta: {
      label: `Plan a trip including ${d.name}`,
      href: `/design-my-trip/?destination=${encodeURIComponent(d.slug)}`,
      text: "Tell us your dates and style. A named trip designer will match you with up to three vetted local providers.",
    },
    schemaType: d.kind === "city" || d.kind === "region" || d.kind === "coast" || d.kind === "island" ? "TouristDestination" : "TouristAttraction",
    geo: d.geo,
    containedIn: d.market === "zanzibar" ? "Zanzibar, Tanzania" : capital(d.market),
    managingAuthority: d.authority,
    priority: d.priority,
    editorial: { owner: null, lastVerified: null, signedOff: false, firstHand: false },
    licensedImages: 0,
  };
}

function capital(m: MarketSlug) {
  return { kenya: "Kenya", tanzania: "Tanzania", zanzibar: "Tanzania", uganda: "Uganda", rwanda: "Rwanda" }[m];
}

/** Common official sources. */
export const SRC = {
  kws: { label: "Kenya Wildlife Service", url: "https://www.kws.go.ke/", kind: "official" },
  magicalKenya: { label: "Magical Kenya (Kenya Tourism Board)", url: "https://magicalkenya.com/", kind: "official" },
  narok: { label: "Narok County Government", url: "https://narok.go.ke/", kind: "official" },
  maraTriangle: { label: "Mara Triangle (Mara Conservancy)", url: "https://maratriangle.org/", kind: "authoritative" },
  maraConservancies: { label: "Maasai Mara Wildlife Conservancies Association", url: "https://www.maraconservancies.org/", kind: "authoritative" },
  kwca: { label: "Kenya Wildlife Conservancies Association", url: "https://kwcakenya.com/", kind: "authoritative" },
  olPejeta: { label: "Ol Pejeta Conservancy", url: "https://www.olpejetaconservancy.org/", kind: "authoritative" },
  lewa: { label: "Lewa Wildlife Conservancy", url: "https://www.lewa.org/", kind: "authoritative" },
  nmk: { label: "National Museums of Kenya", url: "https://www.museums.or.ke/", kind: "official" },
  unescoLamu: { label: "UNESCO World Heritage: Lamu Old Town", url: "https://whc.unesco.org/en/list/1055", kind: "official" },
  unescoStoneTown: { label: "UNESCO World Heritage: Stone Town of Zanzibar", url: "https://whc.unesco.org/en/list/173", kind: "official" },
  unescoSerengeti: { label: "UNESCO World Heritage: Serengeti National Park", url: "https://whc.unesco.org/en/list/156", kind: "official" },
  unescoNgorongoro: { label: "UNESCO World Heritage: Ngorongoro Conservation Area", url: "https://whc.unesco.org/en/list/39", kind: "official" },
  unescoKilimanjaro: { label: "UNESCO World Heritage: Kilimanjaro National Park", url: "https://whc.unesco.org/en/list/403", kind: "official" },
  unescoBwindi: { label: "UNESCO World Heritage: Bwindi Impenetrable National Park", url: "https://whc.unesco.org/en/list/682", kind: "official" },
  unescoMountKenya: { label: "UNESCO World Heritage: Mount Kenya National Park/Natural Forest", url: "https://whc.unesco.org/en/list/800", kind: "official" },
  unescoNyungwe: { label: "UNESCO World Heritage: Nyungwe National Park", url: "https://whc.unesco.org/en/list/1697", kind: "official" },
  tanapa: { label: "Tanzania National Parks (TANAPA)", url: "https://www.tanzaniaparks.go.tz/", kind: "official" },
  ncaa: { label: "Ngorongoro Conservation Area Authority", url: "https://www.ncaa.go.tz/", kind: "official" },
  ttb: { label: "Tanzania Tourist Board", url: "https://www.tanzaniatourism.go.tz/", kind: "official" },
  zct: { label: "Zanzibar Commission for Tourism", url: "https://www.zanzibartourism.go.tz/", kind: "official" },
  uwa: { label: "Uganda Wildlife Authority", url: "https://ugandawildlife.org/", kind: "official" },
  utb: { label: "Uganda Tourism Board (Explore Uganda)", url: "https://www.exploreuganda.com/", kind: "official" },
  visitRwanda: { label: "Visit Rwanda (Rwanda Development Board)", url: "https://www.visitrwanda.com/", kind: "official" },
  africanParksAkagera: { label: "African Parks: Akagera National Park", url: "https://www.africanparks.org/the-parks/akagera", kind: "authoritative" },
  africanParksNyungwe: { label: "African Parks: Nyungwe National Park", url: "https://www.africanparks.org/the-parks/nyungwe", kind: "authoritative" },
  kigaliMemorial: { label: "Kigali Genocide Memorial", url: "https://www.kgm.rw/", kind: "authoritative" },
  kpap: { label: "Kilimanjaro Porters Assistance Project", url: "https://kiliporters.org/", kind: "authoritative" },
  fcdo: { label: "UK FCDO foreign travel advice", url: "https://www.gov.uk/foreign-travel-advice", kind: "official" },
  usState: { label: "US Department of State travel advisories", url: "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html/", kind: "official" },
} satisfies Record<string, Source>;
