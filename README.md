# East Africa Discover (working name)

Premium marketplace for Kenya, Tanzania, Zanzibar, Uganda and Rwanda. Next.js 16 · Tailwind v4 · Supabase (not yet connected).

```bash
npm install
cp .env.example .env.local   # optional; every variable is documented there
npm run dev
```

Checks (the same ones CI runs):

```bash
npx eslint src && npm run typecheck && npm test
```

```bash
npm run build && npx playwright test
```

```bash
npm run report:content   # which pages pass the quality gate, and why not
```

- Content lives in `src/content/` (registry, facts, destinations, hubs, guides).
- Indexing is off until `SITE_INDEXING_ENABLED=true` and a page passes the quality gate — see `/admin/content-status/` in dev.
- Forms store to Supabase when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, and/or email the team through Resend when `RESEND_API_KEY`, `LEADS_NOTIFY_EMAIL` and `LEADS_FROM_EMAIL` are set.
- Docs: `docs/CHANGELOG.md`, `docs/ASSUMPTIONS.md`, `docs/DESIGN-REFERENCE.md`, `docs/LAUNCH-CHECKLIST.md`, `docs/CONTENT-GAP-REPORT.md`.
