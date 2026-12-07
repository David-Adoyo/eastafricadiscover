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

export const partnerSchema = z.object({
  legalName: z.string().trim().min(2).max(200),
  tradingName: z.string().trim().max(200).optional().default(""),
  entityType: z.enum(["company", "sole-proprietor", "community-organisation", "specialist", "celebration-professional"]),
  contactName: z.string().trim().min(2).max(120),
  email,
  phone: z.string().trim().min(6, "Enter a phone number").max(40),
  markets: z.array(z.enum(MARKET_VALUES)).min(1, "Choose at least one market"),
  categories: z.array(z.string().max(60)).min(1, "Choose at least one category"),
  licenceNumbers: z.string().trim().max(500).optional().default(""),
  associations: z.string().trim().max(300).optional().default(""),
  website: z.string().trim().max(300).optional().default(""),
  about: z.string().trim().min(40, "Tell us a little more (at least 40 characters)").max(3000),
  consent: z.literal("on", { message: "Please confirm the declaration" }),
});
