import { z } from "zod";

export const MARKET_VALUES = ["kenya", "tanzania", "zanzibar", "uganda", "rwanda"] as const;

const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(200);

export const newsletterSchema = z.object({
  email,
  consent: z.literal("on", { message: "Please confirm you'd like to receive emails" }),
});

export const tripRequestSchema = z.object({
  markets: z.array(z.enum(MARKET_VALUES)).min(1, "Choose at least one place"),
  interests: z.array(z.string().max(40)).max(12).default([]),
  places: z.string().trim().max(500).optional().default(""),
  journey: z.string().trim().max(80).optional().default(""),
  month: z.string().regex(/^(\d{4}-\d{2})?$/, "Choose a month").optional().default(""),
  flexibility: z.enum(["fixed", "flexible-week", "flexible-month", "undecided"]),
  nights: z.coerce.number().int().min(2).max(60),
  adults: z.coerce.number().int().min(1).max(40),
  childAges: z.string().trim().max(100).optional().default(""),
  style: z.enum(["private", "small-group", "fly-in", "road", "undecided"]),
  comfort: z.enum(["classic", "luxury", "ultra-luxury"]),
  budgetPerPerson: z.enum(["under-3000", "3000-6000", "6000-10000", "10000-20000", "20000-plus", "undecided"]),
  occasion: z.string().trim().max(60).optional().default(""),
  accessibility: z.string().trim().max(500).optional().default(""),
  notes: z.string().trim().max(2000).optional().default(""),
  name: z.string().trim().min(2, "Tell us your name").max(120),
  email,
  phone: z.string().trim().max(40).optional().default(""),
  contactPreference: z.enum(["email", "whatsapp", "call"]),
  consent: z.literal("on", { message: "Please agree so we can share your brief with matched providers" }),
});
export type TripRequest = z.infer<typeof tripRequestSchema>;

export const PACKAGE_TYPES = ["safari", "gorilla-trek", "chimp-trek", "mountain-trek", "beach-island", "day-experience", "transfer", "accommodation", "celebration"] as const;
export const PRICE_BASIS = ["per-person", "per-group", "per-vehicle", "per-night"] as const;
export const CURRENCIES = ["USD", "KES", "TZS", "UGX", "RWF", "EUR", "GBP"] as const;

export const packageSchema = z.object({
  title: z.string().trim().min(3, "Give each package a name").max(140),
  type: z.enum(PACKAGE_TYPES),
  markets: z.array(z.enum(MARKET_VALUES)).min(1, "Choose where each package runs"),
  durationDays: z.coerce.number().int().min(0).max(60),
  currency: z.enum(CURRENCIES),
  basis: z.enum(PRICE_BASIS),
  /** Partner's stated price, excluding government pass-through charges. */
  price: z.coerce.number().positive("Enter your price").max(10_000_000),
  /** Park/conservancy fees, permits, government insurance — passed through at cost, never commissioned. */
  governmentFees: z.coerce.number().min(0).max(10_000_000).default(0),
  season: z.string().trim().max(80).optional().default(""),
  minGuests: z.coerce.number().int().min(1).max(100).default(1),
  maxGuests: z.coerce.number().int().min(1).max(500).default(6),
  inclusions: z.string().trim().max(1000).optional().default(""),
  exclusions: z.string().trim().max(1000).optional().default(""),
});
export type PartnerPackage = z.infer<typeof packageSchema>;

const jsonArray = (v: unknown) => {
  if (typeof v !== "string" || !v.trim()) return [];
  try {
    return JSON.parse(v);
  } catch {
    return [];
  }
};

export const partnerSchema = z.object({
  legalName: z.string().trim().min(2, "Enter your registered or full legal name").max(200),
  tradingName: z.string().trim().max(200).optional().default(""),
  entityType: z.enum(["company", "sole-proprietor", "individual-guide", "community-organisation", "specialist", "celebration-professional"]),
  contactName: z.string().trim().min(2, "Enter a contact name").max(120),
  email,
  phone: z.string().trim().min(6, "Enter a phone number").max(40),
  country: z.enum(MARKET_VALUES),
  yearsOperating: z.coerce.number().int().min(0).max(100).optional(),
  markets: z.array(z.enum(MARKET_VALUES)).min(1, "Choose at least one market"),
  categories: z.array(z.string().max(60)).min(1, "Choose at least one category"),
  languages: z.string().trim().max(200).optional().default(""),
  licenceNumbers: z.string().trim().max(500).optional().default(""),
  associations: z.string().trim().max(300).optional().default(""),
  website: z.string().trim().max(300).optional().default(""),
  about: z.string().trim().min(40, "Tell us a little more (at least 40 characters)").max(3000),
  packages: z.preprocess(jsonArray, z.array(packageSchema).min(1, "Add at least one package with your price").max(20)),
  payoutMethod: z.enum(["bank-transfer", "mobile-money", "undecided"]),
  commissionAccepted: z.literal("on", { message: "Please accept the commission terms to continue" }),
  consent: z.literal("on", { message: "Please confirm the declaration" }),
});
