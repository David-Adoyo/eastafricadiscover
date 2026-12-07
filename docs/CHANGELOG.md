# Changelog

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
