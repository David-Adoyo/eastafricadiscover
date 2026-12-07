import { buildDate } from "@/config/site";
import type { Fact } from "./types";

/**
 * Fact registry (masterplan Section 0.2). Mirrors the `entry_requirements`
 * and `fee_schedules` tables. Components must render these records — never
 * hard-code a fee, permit price or rule in a page.
 *
 * Status "reported" = taken from secondary reporting and still awaiting
 * confirmation on the official portal. Pages show this status visibly.
 */
export const facts: Fact[] = [
  {
    id: "ke-eta",
    market: "kenya",
    topic: "entry",
    title: "Kenya Electronic Travel Authorisation (eTA)",
    statement:
      "Most non-exempt visitors need an Electronic Travel Authorisation before travelling to Kenya. Citizens of East African Community partner states are reported as exempt for stays of up to 180 days, and a separate list of nationalities as exempt for up to 90 days under 2025 amendments to the immigration rules.",
    implication:
      "Check your nationality's status and apply only through the official eTA portal. Unofficial agents charge extra and are not endorsed by the Government of Kenya.",
    status: "reported",
    sources: [{ label: "Kenya eTA official portal", url: "https://www.etakenya.go.ke/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
    officialPortal: { label: "etakenya.go.ke", url: "https://www.etakenya.go.ke/" },
  },
  {
    id: "ke-insurance",
    market: "kenya",
    topic: "insurance",
    title: "Kenya mandatory inbound travel health insurance",
    statement:
      "A Ministry of Health notice (Gazette Notice No. 11492 of 30 July 2026) is reported to require inbound travellers to hold valid travel health insurance. Reports describe a Kenyan-government policy of about USD 45, valid for roughly three months, purchased alongside the eTA, and state that home-country insurance is not accepted as a substitute.",
    implication:
      "Treat this as a separate, mandatory traveller cost. It is not included in tour prices unless a provider states otherwise in writing.",
    status: "reported",
    sources: [{ label: "Kenya eTA notices (official portal)", url: "https://www.etakenya.go.ke/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
    officialPortal: { label: "etakenya.go.ke", url: "https://www.etakenya.go.ke/" },
  },
  {
    id: "tz-insurance",
    market: "tanzania",
    topic: "insurance",
    title: "Tanzania mainland mandatory inbound travel insurance",
    statement:
      "From 1 October 2026 foreign visitors to mainland Tanzania are reported to need inbound travel insurance costing USD 44 per visitor, covering up to 92 days, issued by the National Insurance Corporation (NIC) under Government Notice No. 256 of 2026.",
    implication:
      "Budget for this separately from your safari. Confirm the current price and purchase route with the Tanzanian authorities before travel.",
    status: "reported",
    sources: [
      { label: "The Citizen (28 September 2026), quoting the Ministry of Finance", url: "https://www.thecitizen.co.tz/", kind: "secondary" },
    ],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
  },
  {
    id: "znz-insurance",
    market: "zanzibar",
    topic: "insurance",
    title: "Zanzibar mandatory inbound travel insurance",
    statement:
      "Visitors entering through Zanzibar obtain the mandatory inbound cover from the Zanzibar Insurance Corporation (ZIC). Zanzibar ran its own mandatory scheme before the mainland one. Operator guides report USD 44 per adult and USD 22 per child aged 3–17.",
    implication:
      "If your trip starts in Zanzibar, the Zanzibar scheme applies. Confirm prices and how it interacts with the mainland scheme on multi-stop itineraries.",
    status: "reported",
    sources: [
      { label: "Zanzibar Insurance Corporation", url: "https://www.zic.co.tz/", kind: "official" },
      { label: "The Citizen (28 September 2026)", url: "https://www.thecitizen.co.tz/", kind: "secondary" },
    ],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
  },
  {
    id: "eatv",
    market: "regional",
    topic: "visa",
    title: "East Africa Tourist Visa",
    statement:
      "A joint, multiple-entry tourist visa for Kenya, Uganda and Rwanda only. It costs USD 100, is valid for 90 days, and is issued by the first country of entry. Tanzania (including Zanzibar) is not included.",
    implication:
      "Useful for Kenya–Uganda–Rwanda combinations. Itineraries that include Tanzania or Zanzibar need separate Tanzanian entry arrangements.",
    status: "official",
    sources: [
      { label: "Uganda Directorate of Citizenship and Immigration Control", url: "https://www.immigration.go.ug/", kind: "official" },
    ],
    lastChecked: "2026-12-07",
    freshnessDays: 90,
  },
  {
    id: "rw-gorilla-permit",
    market: "rwanda",
    topic: "permit",
    title: "Rwanda gorilla trekking permit",
    statement:
      "A gorilla trekking permit for Volcanoes National Park is reported at USD 1,500 for foreign non-residents. Rwanda Development Board publishes lower rates for African citizens and residents and for Rwandan residents.",
    implication:
      "Permits are a pass-through government charge, shown as a separate line and never marked up by commission on this platform.",
    status: "reported",
    sources: [
      { label: "Visit Rwanda / Rwanda Development Board", url: "https://www.visitrwanda.com/", kind: "official" },
      { label: "Irembo (Rwandan government services portal)", url: "https://irembo.gov.rw/", kind: "official" },
    ],
    lastChecked: "2026-12-07",
    freshnessDays: 90,
  },
  {
    id: "rw-entry",
    market: "rwanda",
    topic: "entry",
    title: "Rwanda entry",
    statement: "Visa on arrival is reported as available to all nationalities. Rwanda also participates in the East Africa Tourist Visa.",
    implication: "Confirm your nationality's current conditions with the Directorate General of Immigration and Emigration before travel.",
    status: "reported",
    sources: [{ label: "Rwanda Directorate General of Immigration and Emigration", url: "https://www.migration.gov.rw/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
  },
  {
    id: "ug-gorilla-permit",
    market: "uganda",
    topic: "permit",
    title: "Uganda gorilla trekking permit",
    statement:
      "A gorilla trekking permit for Bwindi Impenetrable and Mgahinga Gorilla national parks is reported at USD 800 for foreign non-residents.",
    implication:
      "Permits are allocated by sector in Bwindi. Your lodge should match your permit sector — a provider should book both together.",
    status: "reported",
    sources: [{ label: "Uganda Wildlife Authority", url: "https://ugandawildlife.org/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 90,
  },
  {
    id: "ug-yellow-fever",
    market: "uganda",
    topic: "health",
    title: "Uganda yellow-fever certificate",
    statement: "Uganda is reported to have dropped the mandatory yellow-fever certificate requirement for entry in October 2026.",
    implication:
      "Other countries on your route may still require proof of vaccination if you arrive from Uganda. Take advice from a travel-health clinic.",
    status: "reported",
    sources: [{ label: "Uganda Ministry of Health", url: "https://www.health.go.ug/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 30,
  },
  {
    id: "ke-tra-licensing",
    market: "kenya",
    topic: "licensing",
    title: "Kenya tourism licensing (providers)",
    statement:
      "Under the Tourism Enterprises Regulations 2025, travel agents and tour operators are reported to need valid membership of a recognised association in order to be licensed by the Tourism Regulatory Authority (TRA).",
    implication: "Kenyan providers on this platform are checked for a TRA licence and association membership before activation.",
    status: "reported",
    sources: [{ label: "Tourism Regulatory Authority", url: "https://www.tra.go.ke/", kind: "official" }],
    lastChecked: "2026-12-07",
    freshnessDays: 90,
  },
];

export const factById = (id: string) => facts.find((f) => f.id === id);

export function isStale(fact: Fact, now = buildDate): boolean {
  const checked = new Date(fact.lastChecked + "T00:00:00Z").getTime();
  return now.getTime() - checked > fact.freshnessDays * 86_400_000;
}
