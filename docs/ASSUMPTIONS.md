# Assumptions & open decisions

| # | Assumption / decision | Status |
|---|---|---|
| A1 | Brand is the working name "East Africa Discover" until `BRAND_NAME` is set. | Owner to confirm |
| A2 | All Section 24 tokens (legal entity, licences, contact details, fees, commission, deposit, SLAs) are read from env vars and shown as unconfirmed until set. None are invented. | Owner to supply |
| A3 | Indexing is off by default (`SITE_INDEXING_ENABLED`). No page currently passes the quality gate: no named editor, no sign-off, no first-hand contributor, no licensed images, and market/hub bodies are below the word minimums. | Expected pre-launch |
| A4 | Freshness checks are evaluated against the build date (`CONTENT_BUILD_DATE`, set in `next.config.ts`), so a redeploy re-evaluates indexability. Schedule a rebuild at least weekly once live. | Design choice |
| A5 | **Imagery:** 10 scene images were generated with Figma AI (owner-approved, ~10 credits) and are shown unlabelled at the owner's instruction. They are generic scenes, not photographs of the named destinations, and count as **0 licensed images** in the quality gate. Replace with licensed destination photography before enabling indexing; masterplan §12.2 requires imagery that represents the actual place. Source file: Figma "East Africa Discover — Photography". | Owner decision recorded |
| A6 | Prices: none shown. Park and permit fees appear only via the fact registry, labelled "Reported — confirm on official portal". | Per masterplan |
| A7 | Forms validate but do not store until `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set; the user is told so. No Supabase project has been created. | Owner to approve |
| A8 | Rate limiting is in-memory per instance; replace with a shared store (e.g. Upstash/Supabase) before launch. | Open |
| A9 | Bookings and payments are disabled (`paymentsMode: sandbox`). No PSP account has been created. | Owner to approve |
| A10 | Legal pages are outlines marked "awaiting counsel review" and not in force. | Counsel required |
| A11 | Not deployed. No Vercel project has been created or modified. | Owner to approve |
| A12 | **Commission:** owner confirmed 12% (2026-12-07), calculated on the partner's stated price and excluding government pass-through fees (park/conservancy fees, permits, levies, mandatory insurance) — consistent with the existing "How we make money" policy. Not added to the traveller's price. Configurable via `DEFAULT_COMMISSION`. | Owner confirmed |
| A13 | Proposed commission rules shown to partners that the owner should confirm: commission only on confirmed platform-attributed bookings; proportional refund of commission on refunded cancellations; commission only on retained cancellation fees; platform-sold extras commissioned, on-the-ground extras not; rate changes announced in advance and never retroactive. | Owner to confirm |
| A14 | Payout timing, deposit schedule, payment-processing and FX costs, attribution rules and partner agreement text are not yet defined; pages say so. | Owner/counsel |
| A15 | Partner "registration" is an application until Supabase Auth is connected; real partner accounts and the live dashboard need the database (dashboard is a SAMPLE preview). | Owner to approve Supabase |
| A16 | `partialPrefetching` is off so unknown URLs return HTTP 404. With it on, Next.js 16.5 streams the shell with status 200 before `notFound()` runs. Revisit if a later Next.js release fixes this. | Design choice |
| A17 | Lead email notifications via Resend are optional and need a domain verified in Resend. No Resend domain or key has been configured for this project. | Owner to set up |
