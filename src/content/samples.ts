/**
 * SAMPLE marketplace records used to demonstrate the provider profile, trip
 * and experience templates (Phase 2 proofs). They are NOT real businesses,
 * prices or reviews: every page that renders them shows a SAMPLE banner, is
 * `noindex`, is excluded from the sitemap and emits no structured data.
 * Replace with real, verified provider data before launch.
 */
import type { Landscape } from "./types";

export type Inclusion = { item: string; status: "Included" | "Excluded" | "Optional"; note?: string };

export type SampleProvider = {
  sample: true;
  slug: string;
  name: string;
  tagline: string;
  story: string[];
  markets: string[];
  regions: string[];
  specialisms: string[];
  languages: string[];
  checks: { check: string; status: "Checked" | "Pending" | "Not applicable"; date?: string }[];
  responseTime: string;
};

export type SampleListing = {
  sample: true;
  kind: "trip" | "experience";
  slug: string;
  title: string;
  providerSlug: string;
  landscape: Landscape;
  summary: string;
  duration: string;
  priceFrom: { amount: number; currency: "USD"; basis: string };
  bookingMethod: "Instant book" | "Request to book" | "Request a quote";
  groupSize: string;
  fitness: string;
  minAge: string;
  days?: { day: string; title: string; text: string; stay?: string }[];
  meetingPoint?: string;
  inclusions: Inclusion[];
  cancellation: string[];
  whatToBring: string[];
};

export const sampleProviders: SampleProvider[] = [
  {
    sample: true,
    slug: "sample-savannah-collective",
    name: "Sample Savannah Collective",
    tagline: "SAMPLE provider profile for template review",
    story: [
      "This is a placeholder profile used to review the provider template. It does not describe a real company.",
      "Real profiles will show the provider's own story, team, founding year (as declared by the provider and labelled as such) and areas of operation.",
    ],
    markets: ["Kenya", "Tanzania"],
    regions: ["Maasai Mara", "Laikipia", "Serengeti"],
    specialisms: ["Private safaris", "Family safaris", "Photography"],
    languages: ["English", "Kiswahili"],
    checks: [
      { check: "Profile complete", status: "Pending" },
      { check: "Business registration", status: "Pending" },
      { check: "Tourism licence (TRA, Kenya)", status: "Pending" },
      { check: "Association membership", status: "Pending" },
      { check: "Insurance", status: "Pending" },
      { check: "Vehicle documents", status: "Pending" },
      { check: "Guide credentials", status: "Pending" },
      { check: "Safety documentation", status: "Pending" },
      { check: "References", status: "Pending" },
    ],
    responseTime: "Not yet measured",
  },
];

export const sampleListings: SampleListing[] = [
  {
    sample: true,
    kind: "trip",
    slug: "sample-mara-and-laikipia-private-safari",
    title: "SAMPLE: Mara and Laikipia Private Safari",
    providerSlug: "sample-savannah-collective",
    landscape: "savannah",
    summary: "A placeholder seven-night itinerary used to review the trip template. Prices and details are illustrative only and are not an offer.",
    duration: "7 nights",
    priceFrom: { amount: 0, currency: "USD", basis: "SAMPLE — no real price" },
    bookingMethod: "Request a quote",
    groupSize: "2–6 (private vehicle)",
    fitness: "Easy",
    minAge: "6+",
    days: [
      { day: "Day 1", title: "Arrive in Nairobi", text: "Meet-and-greet and overnight in Karen.", stay: "Sample Nairobi stay" },
      { day: "Days 2–4", title: "Laikipia", text: "Fly to Laikipia. Game drives, a walk with a conservancy ranger and rhino conservation briefing.", stay: "Sample Laikipia camp" },
      { day: "Days 5–7", title: "Maasai Mara conservancy", text: "Fly to the Mara. Conservancy game drives, a night drive where permitted, optional balloon flight.", stay: "Sample Mara camp" },
      { day: "Day 8", title: "Depart", text: "Fly to Nairobi for your onward flight." },
    ],
    inclusions: [
      { item: "Park and conservancy fees", status: "Included", note: "Itemised in quote" },
      { item: "Permits", status: "Excluded", note: "None required" },
      { item: "Government traveller insurance (Kenya)", status: "Excluded", note: "Mandatory — purchased by traveller" },
      { item: "International flights", status: "Excluded" },
      { item: "Domestic flights", status: "Included" },
      { item: "Transfers", status: "Included" },
      { item: "Meals", status: "Included", note: "Full board on safari" },
      { item: "Drinks", status: "Optional" },
      { item: "Activities", status: "Included", note: "Balloon flight optional" },
      { item: "Guide and private vehicle", status: "Included" },
      { item: "Gratuities", status: "Excluded", note: "Guidance provided" },
      { item: "Visas and eTA", status: "Excluded" },
    ],
    cancellation: ["SAMPLE terms — real terms are set by the provider within platform limits and shown before payment."],
    whatToBring: ["Soft duffel bag", "Neutral layers", "Binoculars"],
  },
  {
    sample: true,
    kind: "experience",
    slug: "sample-stone-town-heritage-walk",
    title: "SAMPLE: Stone Town Heritage Walk",
    providerSlug: "sample-savannah-collective",
    landscape: "city",
    summary: "A placeholder half-day experience used to review the experience template. Not an offer.",
    duration: "3 hours",
    priceFrom: { amount: 0, currency: "USD", basis: "SAMPLE — no real price" },
    bookingMethod: "Request to book",
    groupSize: "1–8",
    fitness: "Easy (walking on uneven lanes)",
    minAge: "All ages",
    meetingPoint: "SAMPLE meeting point, Stone Town",
    inclusions: [
      { item: "Licensed guide", status: "Included" },
      { item: "Entrance fees", status: "Optional", note: "Itemised" },
      { item: "Transfers", status: "Excluded" },
    ],
    cancellation: ["SAMPLE terms."],
    whatToBring: ["Modest clothing", "Water", "Comfortable shoes"],
  },
];

export const sampleProvider = (slug: string) => sampleProviders.find((p) => p.slug === slug);
export const sampleListing = (kind: "trip" | "experience", slug: string) =>
  sampleListings.find((l) => l.kind === kind && l.slug === slug);
