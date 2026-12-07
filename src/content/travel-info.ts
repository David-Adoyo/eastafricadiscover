import { SRC } from "./destinations/build";
import { page } from "./helpers";
import type { ContentPage } from "./types";

const WARN = {
  type: "callout" as const,
  tone: "warning" as const,
  title: "Always confirm on the official portal before travel",
  body: "Entry, health and insurance rules change often. We show each rule with its source and the date we last checked it, but the official government portal is the only authority. Beware of unofficial visa websites that charge extra fees — we never link to them.",
};

const entry = (
  market: ContentPage["market"],
  name: string,
  factIds: string[],
  standfirst: string,
  extra: string[] = [],
  sources = [SRC.fcdo, SRC.usState],
  path?: string,
) =>
  page({
    path: path ?? `/travel-info/${market}/entry-requirements/`,
    kind: "travel-info",
    market,
    title: `${name} Entry Requirements`,
    emphasis: name,
    eyebrow: "Travel info",
    metaTitle: `${name} Entry Requirements: Visa, eTA & Insurance`,
    metaDescription: `${name} entry requirements for visitors: visas or travel authorisation, mandatory insurance and health rules — each with its official source and last-checked date.`,
    primaryKeyword: `${name.toLowerCase()} visa`,
    standfirst,
    landscape: "city",
    blocks: [
      WARN,
      { type: "facts", id: "rules", heading: "Current rules we track", factIds },
      ...(extra.length ? [{ type: "bullets" as const, heading: "Also check", items: extra }] : []),
    ],
    related: ["/travel-info/east-africa-tourist-visa/", `/${market}/`],
    cta: { label: "Plan with a trip designer", href: `/design-my-trip/?market=${market}`, text: "Your pre-departure pack will list every entry step for your route." },
    schemaType: "WebPage",
    sources,
    priority: "P1",
  });

export const travelInfoPages: ContentPage[] = [
  entry(
    "kenya",
    "Kenya",
    ["ke-eta", "ke-insurance", "eatv"],
    "Most visitors to Kenya need an Electronic Travel Authorisation (eTA) before they travel, applied for on the official portal. A Ministry of Health notice also reportedly requires inbound travellers to hold Kenyan-government travel health insurance. Check both well before departure.",
    ["Passport validity and blank pages", "Vaccination requirements if arriving from a yellow-fever-risk country", "Your own government's travel advice"],
    [{ label: "Kenya eTA official portal", url: "https://www.etakenya.go.ke/", kind: "official" }, SRC.fcdo, SRC.usState],
  ),
  page({
    path: "/travel-info/kenya/eta/",
    kind: "travel-info",
    market: "kenya",
    title: "Kenya eTA (Electronic Travel Authorisation)",
    emphasis: "eTA",
    eyebrow: "Travel info",
    metaTitle: "Kenya eTA: Who Needs It and How to Apply Safely",
    metaDescription: "Kenya's Electronic Travel Authorisation explained: who needs it, exemptions, applying only on the official portal and the linked travel health insurance requirement.",
    primaryKeyword: "kenya eta",
    standfirst:
      "Kenya's Electronic Travel Authorisation (eTA) is a pre-travel permission that most non-exempt visitors must obtain online before departure. Apply only on the official government portal, etakenya.go.ke.",
    landscape: "city",
    blocks: [
      WARN,
      { type: "facts", heading: "eTA and linked requirements", factIds: ["ke-eta", "ke-insurance"] },
      { type: "list", heading: "How to apply", numbered: true, items: [
        { title: "Go to the official portal", text: "etakenya.go.ke — check the address carefully." },
        { title: "Prepare documents", text: "Passport, travel itinerary, accommodation details and a recent photo, as requested by the portal." },
        { title: "Pay on the portal", text: "Pay the government fee shown on the portal itself." },
        { title: "Keep your approval", text: "Carry a copy with your travel documents." },
      ] },
    ],
    related: ["/travel-info/kenya/entry-requirements/", "/kenya/"],
    cta: { label: "Plan your Kenya trip", href: "/design-my-trip/?market=kenya", text: "We'll include every entry step in your pre-departure pack." },
    schemaType: "WebPage",
    sources: [{ label: "Kenya eTA official portal", url: "https://www.etakenya.go.ke/", kind: "official" }, SRC.fcdo],
    priority: "P1",
  }),
  entry(
    "tanzania",
    "Tanzania",
    ["tz-insurance", "eatv"],
    "Tanzania has its own entry arrangements and is not part of the East Africa Tourist Visa. From 1 October 2026 foreign visitors to mainland Tanzania are reported to need mandatory inbound travel insurance issued by the National Insurance Corporation.",
    ["Visa requirements for your nationality (Tanzania Immigration Services)", "Yellow-fever certificate if arriving from a risk country", "Your government's travel advice"],
    [{ label: "Tanzania Immigration Services Department", url: "https://www.immigration.go.tz/", kind: "official" }, SRC.fcdo, SRC.usState],
  ),
  entry(
    "zanzibar",
    "Zanzibar",
    ["znz-insurance", "tz-insurance"],
    "Zanzibar is part of the United Republic of Tanzania, so Tanzanian immigration rules apply. In addition, visitors entering via Zanzibar obtain mandatory inbound insurance from the Zanzibar Insurance Corporation.",
    ["Tanzanian visa requirements for your nationality", "How the Zanzibar and mainland insurance schemes apply on multi-stop trips — ask your provider"],
    [SRC.zct, { label: "Zanzibar Insurance Corporation", url: "https://www.zic.co.tz/", kind: "official" }, SRC.fcdo],
  ),
  entry(
    "uganda",
    "Uganda",
    ["eatv", "ug-yellow-fever", "ug-gorilla-permit"],
    "Uganda participates in the East Africa Tourist Visa with Kenya and Rwanda. Uganda is reported to have dropped its mandatory yellow-fever certificate requirement in October 2026, but other countries on your route may still require one.",
    ["Single-entry visa options for your nationality (Directorate of Citizenship and Immigration Control)", "Gorilla permit booked in advance"],
    [{ label: "Uganda Directorate of Citizenship and Immigration Control", url: "https://www.immigration.go.ug/", kind: "official" }, SRC.fcdo],
  ),
  entry(
    "rwanda",
    "Rwanda",
    ["rw-entry", "eatv", "rw-gorilla-permit"],
    "Rwanda reportedly offers visa on arrival to all nationalities and participates in the East Africa Tourist Visa. Plastic bags are banned at entry.",
    ["Current visa fees and conditions (Directorate General of Immigration and Emigration)", "Gorilla permit booked in advance"],
    [{ label: "Rwanda Directorate General of Immigration and Emigration", url: "https://www.migration.gov.rw/", kind: "official" }, SRC.visitRwanda, SRC.fcdo],
  ),
  page({
    path: "/travel-info/east-africa-tourist-visa/",
    kind: "travel-info",
    title: "East Africa Tourist Visa",
    emphasis: "East Africa",
    eyebrow: "Travel info",
    metaTitle: "East Africa Tourist Visa: Kenya, Uganda & Rwanda Explained",
    metaDescription: "The East Africa Tourist Visa covers Kenya, Uganda and Rwanda only — USD 100, 90 days, multiple entry. Tanzania and Zanzibar are not included.",
    primaryKeyword: "east africa tourist visa",
    standfirst:
      "The East Africa Tourist Visa is a single, multiple-entry tourist visa for Kenya, Uganda and Rwanda. It costs USD 100, is valid for 90 days and is issued by your first country of entry. Tanzania, including Zanzibar, is not included.",
    landscape: "city",
    blocks: [
      WARN,
      { type: "facts", heading: "The rule", factIds: ["eatv"] },
      { type: "bullets", heading: "When it helps", items: ["Kenya safari plus Rwanda or Uganda gorillas", "Uganda and Rwanda primate circuits", "Itineraries that re-enter Kenya after visiting Uganda or Rwanda"] },
      { type: "bullets", heading: "When it doesn't", items: ["Any trip that includes mainland Tanzania or Zanzibar — you'll need Tanzanian entry too", "Kenya's eTA and inbound insurance requirements — check how they apply to your route"] },
    ],
    related: ["/travel-info/kenya/entry-requirements/", "/travel-info/uganda/entry-requirements/", "/travel-info/rwanda/entry-requirements/"],
    cta: { label: "Plan a multi-country trip", href: "/design-my-trip/", text: "Your trip designer will explain the entry steps for your exact route." },
    schemaType: "WebPage",
    sources: [{ label: "Uganda Directorate of Citizenship and Immigration Control", url: "https://www.immigration.go.ug/", kind: "official" }, SRC.fcdo],
    priority: "P1",
  }),
];
