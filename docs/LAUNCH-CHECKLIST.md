# Launch checklist

Last updated 2026-12-07. Items marked **Owner** need a decision, account, payment or approval. Claude does not do these without being asked.

## 1. Already done in the codebase

- [x] 83 content pages, partner section (register, commission, grow, dashboard preview), Design My Trip, How it works, Contact.
- [x] Quality gate (masterplan 13.3) that keeps every page `noindex` and out of the sitemap until it passes. The global switch is `SITE_INDEXING_ENABLED`.
- [x] SAMPLE data is labelled, `noindex`, and kept out of JSON-LD.
- [x] Forms are validated on the server (zod). Leads go to Supabase and/or are emailed through Resend once configured. Until then the form says plainly that nothing was saved.
- [x] 12% commission maths in one place (`src/lib/commission.ts`), with unit tests.
- [x] Real 404s, security headers (CSP frame-ancestors, HSTS, nosniff, referrer policy, permissions policy), branded icon and Open Graph image.
- [x] Tests: 20 unit tests plus Playwright smoke, SEO, accessibility (axe), forms and mobile checks on desktop and Pixel 7.
- [x] CI workflow at `.github/workflows/ci.yml` (lint, typecheck, unit, build, e2e).
- [x] `.env.example` lists every variable.

## 2. Owner: business and brand

- [ ] Final brand name and domain. Set `NEXT_PUBLIC_BRAND_NAME` and `NEXT_PUBLIC_SITE_URL`.
- [ ] Company tokens: legal name, registration number, HQ address, support email, phone, WhatsApp, emergency line. Until they are set, the site shows "To be published at launch".
- [ ] Confirm the proposed commission rules in ASSUMPTIONS A13: which fees count as pass-through, and how the rate is frozen per booking.
- [ ] Payout terms (A14): schedule, currency, who pays transfer fees, and processing time.
- [ ] Growth and Premium plan prices (`PLAN_GROWTH_PRICE`, `PLAN_PREMIUM_PRICE`), or keep them as "to be announced".
- [ ] Legal counsel review: terms, privacy, cookie policy, the partner agreement, and the TRA licence question.

## 3. Owner: accounts and infrastructure (each needs your approval)

- [ ] **Supabase**: create the project, apply `supabase/migrations/0001_core.sql` and `0002_partner_pricing.sql`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
- [ ] **Resend** (can go live before Supabase): verify the sending domain, then set `RESEND_API_KEY`, `LEADS_NOTIFY_EMAIL` and `LEADS_FROM_EMAIL`. The "before launch" notices disappear automatically once either Supabase or Resend is configured.
- [ ] **Vercel**: create a new project for this repository (not the existing unrelated ones), add the env vars, and deploy a preview with indexing off.
- [ ] **Payments**: choose a provider (Paystack is shortlisted) and use its sandbox only until contracts are signed.
- [ ] Rate limiting shared across instances, for example Upstash or Vercel KV. The current limiter is per-instance.
- [ ] Partner log-in (Supabase Auth). Until it exists, registration is an application (A15).

## 4. Owner: content and photography (the gate blocks indexing until these are done)

See [CONTENT-GAP-REPORT.md](./CONTENT-GAP-REPORT.md) (regenerate with `npm run report:content`). Today 0 of 83 pages pass. The blockers:

| Blocker | Pages | What's needed |
|---|---|---|
| Editor verification, byline and sign-off | 83 | Hire or name editors and record `lastVerified`, `owner` and `signedOff` per page. |
| Below the word minimum | 75 | About 18,000 words short in total. Expand with first-hand, sourced writing, not filler. |
| Licensed images | 62 | 6 per destination or market page, 1 per guide or hub. The current photos are AI-generated and unlabelled placeholders, so replace them with licensed or commissioned photography. |
| First-hand contributor | 49 | Record a named guide or writer who has been there. |
| Fewer than 2 official sources | 7 | Rwanda gorilla, Volcanoes NP, and five Zanzibar pages. |

## 5. Go-live switch

1. CI is green on `main`.
2. `npm run report:content` shows the pages you want indexed passing.
3. Set `SITE_INDEXING_ENABLED=true` in Vercel production and redeploy.
4. Submit the sitemap in Search Console and check robots.txt.
