# Changelog

## 2026-12-07 — Launch readiness

### Added
- Optional email notification of every trip brief, partner application and newsletter sign-up through Resend (`src/lib/notify.ts`). It runs when `RESEND_API_KEY`, `LEADS_NOTIFY_EMAIL` and `LEADS_FROM_EMAIL` are set, so leads can be received before the database exists. A submission counts as received if either the database write or the email succeeds.
- The "Before launch" notices on Design my trip and partner registration disappear automatically once leads are actually received (database or email configured).
- Test suites: Vitest unit tests (commission maths, schemas, content integrity) and Playwright end-to-end tests (smoke on every route, SEO/noindex, axe accessibility, form flows, mobile overflow) on desktop and Pixel 7.
- CI workflow (`.github/workflows/ci.yml`): lint, typecheck, unit tests, build, end-to-end tests.
- `.env.example` documenting every environment variable.
- `docs/LAUNCH-CHECKLIST.md` and `docs/CONTENT-GAP-REPORT.md`; regenerate the report with `npm run report:content`.
- Security headers (CSP `frame-ancestors`/`base-uri`/`form-action`/`object-src`, HSTS, nosniff, referrer and permissions policies); `X-Powered-By` removed.
- Brand icon (`icon.svg`) and a static Open Graph image.

### Changed
- Primary keywords made unique for the Uganda, Rwanda, honeymoon and Celebrate hubs (previously duplicated).

### Fixed
- Unknown URLs now return a real HTTP 404 instead of a 200 "soft 404" (`partialPrefetching` disabled).
- Headline descenders were clipped by the word-reveal mask on mobile.

## 2026-12-07 — Partner marketplace section

### Added
- `/partners/` section: overview, multi-step registration (`/partners/register/`) for safari companies **and individual guides**, commission & payouts (`/partners/commission/`), growth playbook (`/partners/grow/`) and a SAMPLE partner dashboard preview (noindex).
- Partners enter packages with their own prices (currency, basis, season, group size, inclusions) and see, per package, what the traveller pays, the **12% platform commission** and their payout before submitting. Government pass-through fees are entered separately and never commissioned.
- Commission acceptance is required to register; the accepted rate is stored with each application.
- Interactive commission calculator; worked examples; partner FAQs; ranking transparency; Essential/Growth/Premium plan outline (paid plan prices pending tokens).
- Traveller `/how-it-works/` and `/contact/` pages; "For partners" in the header; Partners column in the footer.
- `supabase/migrations/0002_partner_pricing.sql`: packages table, commission_rates, per-booking frozen commission and payout columns (not applied).

### Changed
- `/become-a-partner/` permanently redirects to `/partners/`.
- "How we make money" now states the 12% commission; listings tell travellers the commission is paid by the provider and never added to their price.

### Fixed
- Multi-step forms (Design my trip, partner registration) could submit on the final "Continue" click because React reused the button element as the submit button; the buttons are now keyed separately.

## 2026-12-07 — Phase 1 build (preview)

### Added
- Next.js 16 App Router site (Cache Components, trailing slashes), Tailwind v4 tokens from the masterplan palette, self-hosted fonts.
- Data-driven content registry rendered by one catch-all route: 5 market pages, 31 destination pages, safari/gorilla/Kilimanjaro/beach hubs, guides, travel-info, celebrate and about sections (83 content pages, 106 routes in total).
- Dated fact registry (official / reported) with freshness windows; fact cards show status, last-checked date and "recheck due".
- Quality gate per page (word minimums, ≥2 official/authoritative sources, editor sign-off, first-hand contributor, licensed images, freshness, CTA). Pages are `noindex` unless `SITE_INDEXING_ENABLED=true` **and** the gate passes; sitemap lists only indexable pages; robots disallows everything while indexing is off.
- JSON-LD: Organization, WebSite, BreadcrumbList, TouristDestination/TouristAttraction, Article, FAQPage. Build fails if SAMPLE data reaches structured data.
- Homepage, Design-my-trip (6-step brief), Become-a-partner, Experts, Stories, Search, Legal outlines, 404.
- SAMPLE provider, trip and experience templates (banner, noindex, no JSON-LD, inclusion matrix, sticky enquiry bar).
- Server actions for trip briefs, partner applications and newsletter: zod validation, honeypot, rate limit, Supabase storage only when configured — otherwise users are told nothing was stored.
- Internal `/admin/content-status/` dashboard (dev, or `ADMIN_STATUS_ENABLED=true`).
- `supabase/migrations/0001_core.sql` (not applied), `data/keyword_targets.csv`.

### Changed
- Illustrated SVG landscape plates replaced with 10 photographic scenes generated in Figma (`public/images/scenes/*.webp`), at the owner's request.
- Typography: **DM Serif Display** (headings, italic emphasis) + **DM Sans** (body, UI, page intros), both SIL OFL, self-hosted via Fontsource. Chosen by the owner from previewed options (earlier trial: Playfair Display + Source Sans 3).
