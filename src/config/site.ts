/**
 * Site configuration and owner placeholder tokens (masterplan Section 24).
 *
 * Any value the owner has not confirmed stays as a token and is flagged as
 * UNCONFIRMED in the content-status dashboard. Never replace a token with an
 * invented value.
 */

export type Token = { key: string; value: string | null; note: string };

const env = (k: string) => process.env[k]?.trim() || null;

export const tokens: Record<string, Token> = {
  BRAND_NAME: {
    key: "BRAND_NAME",
    value: env("NEXT_PUBLIC_BRAND_NAME"),
    note: "Final brand after trademark, company-name and domain checks. 'East Africa Discover' is the fallback working name only.",
  },
  PRIMARY_DOMAIN: { key: "PRIMARY_DOMAIN", value: env("NEXT_PUBLIC_SITE_URL"), note: "Production domain." },
  COMPANY_LEGAL_NAME: { key: "COMPANY_LEGAL_NAME", value: env("COMPANY_LEGAL_NAME"), note: "Registered entity name." },
  COMPANY_REG_NUMBER: { key: "COMPANY_REG_NUMBER", value: env("COMPANY_REG_NUMBER"), note: "Company registration number." },
  TRA_LICENCE_NUMBER: { key: "TRA_LICENCE_NUMBER", value: env("TRA_LICENCE_NUMBER"), note: "Platform's own TRA licence — only if required and issued." },
  HQ_ADDRESS: { key: "HQ_ADDRESS", value: env("HQ_ADDRESS"), note: "Real office address." },
  SUPPORT_EMAIL: { key: "SUPPORT_EMAIL", value: env("NEXT_PUBLIC_SUPPORT_EMAIL"), note: "Support email." },
  SUPPORT_PHONE: { key: "SUPPORT_PHONE", value: env("NEXT_PUBLIC_SUPPORT_PHONE"), note: "Support phone." },
  WHATSAPP_NUMBER: { key: "WHATSAPP_NUMBER", value: env("NEXT_PUBLIC_WHATSAPP_NUMBER"), note: "WhatsApp Business number." },
  EMERGENCY_LINE: { key: "EMERGENCY_LINE", value: env("NEXT_PUBLIC_EMERGENCY_LINE"), note: "24/7 in-trip emergency line." },
  PAYMENT_PROVIDER_PRIMARY: { key: "PAYMENT_PROVIDER_PRIMARY", value: env("PAYMENT_PROVIDER_PRIMARY"), note: "Chosen PSP after Phase 0 (Paystack shortlisted)." },
  DEFAULT_COMMISSION: { key: "DEFAULT_COMMISSION", value: env("DEFAULT_COMMISSION") ?? "12", note: "Platform commission (%) on partners' stated prices — owner-confirmed 12% on 2026-12-07." },
  TRAVELLER_SERVICE_FEE: { key: "TRAVELLER_SERVICE_FEE", value: env("TRAVELLER_SERVICE_FEE"), note: "0–3%, off at launch." },
  DEPOSIT_PERCENT: { key: "DEPOSIT_PERCENT", value: env("DEPOSIT_PERCENT"), note: "Default deposit percentage." },
  BALANCE_DUE_DAYS: { key: "BALANCE_DUE_DAYS", value: env("BALANCE_DUE_DAYS"), note: "Balance due days before travel." },
  DESIGN_FEE: { key: "DESIGN_FEE", value: env("DESIGN_FEE"), note: "Bespoke design fee, credited on booking." },
  PLAN_GROWTH_PRICE: { key: "PLAN_GROWTH_PRICE", value: env("PLAN_GROWTH_PRICE"), note: "Growth plan price (test ≈ USD 20)." },
  PLAN_PREMIUM_PRICE: { key: "PLAN_PREMIUM_PRICE", value: env("PLAN_PREMIUM_PRICE"), note: "Premium plan price (test ≈ USD 50)." },
  TRIP_REQUEST_SLA_HOURS: { key: "TRIP_REQUEST_SLA_HOURS", value: env("TRIP_REQUEST_SLA_HOURS"), note: "Trip-designer response SLA." },
  PROVIDER_CONFIRM_SLA_HOURS: { key: "PROVIDER_CONFIRM_SLA_HOURS", value: env("PROVIDER_CONFIRM_SLA_HOURS"), note: "Provider confirmation SLA." },
  MAX_PROVIDERS_PER_REQUEST: { key: "MAX_PROVIDERS_PER_REQUEST", value: env("MAX_PROVIDERS_PER_REQUEST"), note: "Routing cap (suggest 3)." },
  LAUNCH_LANGUAGES: { key: "LAUNCH_LANGUAGES", value: env("LAUNCH_LANGUAGES"), note: "English at launch." },
  AI_CRAWLER_POLICY: { key: "AI_CRAWLER_POLICY", value: env("AI_CRAWLER_POLICY"), note: "Owner decision per AI bot (Section 13.8)." },
};

export function tokenValue(key: keyof typeof tokens): string | null {
  return tokens[key]?.value ?? null;
}

/** Human-readable fallback for an unconfirmed token, never a fabricated value. */
export function tokenOr(key: keyof typeof tokens, fallback: string): string {
  return tokens[key]?.value ?? fallback;
}

export const site = {
  /** Working name only — see BRAND_NAME token. */
  name: tokens.BRAND_NAME.value ?? "East Africa Discover",
  brandConfirmed: Boolean(tokens.BRAND_NAME.value),
  url: (tokens.PRIMARY_DOMAIN.value ?? "http://localhost:3000").replace(/\/$/, ""),
  tagline: "The considered way to experience East Africa.",
  promise: "Every provider vetted, every price explained, every journey designed around you.",
  locale: "en-GB",
  /**
   * Global indexing switch. Until the owner approves launch, every page is
   * served `noindex` and robots.txt disallows crawling. When true, the
   * per-page content quality gate (Section 13.3) decides.
   */
  indexingEnabled: env("SITE_INDEXING_ENABLED") === "true",
  /** Bookings and payments stay off until legal + PSP sign-off (Section 9.3). */
  bookingsEnabled: false,
  paymentsMode: "sandbox" as const,
};

export const markets = ["kenya", "tanzania", "zanzibar", "uganda", "rwanda"] as const;
export type MarketSlug = (typeof markets)[number];

/** Date content freshness is evaluated against (set at build time in next.config.ts). */
export const buildDate = new Date(process.env.CONTENT_BUILD_DATE ?? "2026-12-07T00:00:00Z");

/**
 * Platform commission, confirmed by the owner (2026-12-07): 12% of the
 * partner's stated price, excluding pass-through government charges
 * (park/conservancy fees, permits, mandatory government insurance).
 */
export const commission = {
  percent: Number(process.env.DEFAULT_COMMISSION ?? 12),
  confirmedOn: "2026-12-07",
} as const;

/** True once submissions are actually received (database or email notifications configured). */
export const leadsConfigured = Boolean(
  (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) ||
    (process.env.RESEND_API_KEY && process.env.LEADS_NOTIFY_EMAIL && process.env.LEADS_FROM_EMAIL),
);
