import { allPages } from "@/content/registry";
import { sampleListings, sampleProviders } from "@/content/samples";

export const STATIC_ROUTES = [
  "/",
  "/design-my-trip/",
  "/how-it-works/",
  "/contact/",
  "/partners/",
  "/partners/register/",
  "/partners/commission/",
  "/partners/grow/",
  "/experts/",
  "/stories/",
  "/search/",
  "/legal/terms/",
  "/legal/privacy/",
  "/legal/cookies/",
];

export const SAMPLE_ROUTES = [
  "/partners/dashboard-preview/",
  ...sampleProviders.map((p) => `/experts/${p.slug}/`),
  ...sampleListings.map((l) => `/${l.kind === "trip" ? "trips" : "experiences"}/${l.slug}/`),
];

export const CONTENT_ROUTES = allPages.map((p) => p.path);
