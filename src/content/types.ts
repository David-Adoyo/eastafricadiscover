import type { MarketSlug } from "@/config/site";

/** Art-directed landscape plates used until licensed photography is supplied. */
export type Landscape =
  | "savannah"
  | "crater"
  | "mountain"
  | "ocean"
  | "forest"
  | "lake"
  | "city"
  | "river"
  | "volcano"
  | "dunes";

export type SourceKind = "official" | "authoritative" | "secondary";

export type Source = {
  label: string;
  url: string;
  kind: SourceKind;
};

export type Fact = {
  id: string;
  market: MarketSlug | "regional";
  topic: "entry" | "insurance" | "permit" | "visa" | "licensing" | "health";
  title: string;
  statement: string;
  /** What the traveller should do with this. */
  implication: string;
  status: "official" | "reported";
  sources: Source[];
  lastChecked: string; // ISO date
  /** Days before the fact is considered stale (Section 13.9). */
  freshnessDays: number;
  officialPortal?: { label: string; url: string };
};

export type Item = { title: string; text: string; href?: string };

export type MonthRow = {
  month: string;
  weather: string;
  wildlife: string;
  crowds: "Low" | "Moderate" | "High" | "Varies";
};

export type Block =
  | { type: "prose"; id?: string; heading?: string; body: string[] }
  | { type: "list"; id?: string; heading: string; intro?: string; items: Item[]; numbered?: boolean }
  | { type: "bullets"; id?: string; heading: string; items: string[] }
  | { type: "months"; id?: string; heading: string; intro?: string; rows: MonthRow[]; note?: string }
  | { type: "seasons"; id?: string; heading: string; intro?: string; seasons: { months: string; label: string; text: string }[]; note?: string }
  | { type: "table"; id?: string; heading: string; intro?: string; caption: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "facts"; id?: string; heading: string; intro?: string; factIds: string[] }
  | { type: "callout"; id?: string; tone: "info" | "warning"; title: string; body: string }
  | { type: "mosaic"; id?: string; heading: string; emphasis?: string; items: (Item & { landscape: Landscape; label?: string })[] }
  | { type: "destinations"; id?: string; heading: string; market?: MarketSlug; paths?: string[] }
  | { type: "journeys"; id?: string; heading: string; ids?: string[] }
  | { type: "itinerary"; id?: string; heading: string; days: { day: string; title: string; text: string }[]; note?: string }
  | { type: "decision"; id?: string; heading: string; options: { title: string; points: string[] }[] }
  | { type: "children"; id?: string; heading: string; prefix: string };

export type PageKind =
  | "market"
  | "destination"
  | "hub"
  | "pillar"
  | "guide"
  | "travel-info"
  | "celebrate"
  | "about"
  | "index";

export type ContentPage = {
  path: string; // always with leading and trailing slash
  kind: PageKind;
  market?: MarketSlug;
  /** Visible H1. */
  title: string;
  /** Words within the title rendered in italic display style. */
  emphasis?: string;
  /** Short label used in cards, menus and breadcrumbs. */
  shortTitle?: string;
  eyebrow?: string;
  metaTitle: string;
  metaDescription: string;
  /** Answers the core question in 2–3 sentences. */
  standfirst: string;
  landscape: Landscape;
  primaryKeyword?: string;
  atAGlance?: { label: string; value: string }[];
  blocks: Block[];
  faqs?: { q: string; a: string }[];
  sources: Source[];
  related?: string[];
  cta?: { label: string; href: string; text: string };
  schemaType: "TouristDestination" | "TouristAttraction" | "Article" | "WebPage" | "AboutPage" | "CollectionPage";
  geo?: { lat: number; lng: number };
  /** Name of the place this sits within, for structured data. */
  containedIn?: string;
  managingAuthority?: { name: string; url?: string };
  priority?: "P1" | "P2" | "P3";
  editorial: {
    /** Named editor responsible. null = byline pending (never invented). */
    owner: string | null;
    /** Last date a human verified the facts. null = not yet verified. */
    lastVerified: string | null;
    signedOff: boolean;
    firstHand: boolean;
    whatChanged?: string;
  };
  /** Count of licensed images attached (0 until media library is populated). */
  licensedImages: number;
};

export type Journey = {
  id: string;
  title: string;
  emphasis?: string;
  markets: MarketSlug[];
  landscape: Landscape;
  summary: string;
  length: string;
  bestFor: string[];
  route: { stop: string; nights: string; href?: string }[];
  notes: string[];
};
