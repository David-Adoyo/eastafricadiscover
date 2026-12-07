# East Africa Discover (working name)

Premium marketplace for Kenya, Tanzania, Zanzibar, Uganda and Rwanda. Next.js 16 · Tailwind v4 · Supabase (not yet connected).

```bash
npm install
npm run dev
```

- Content lives in `src/content/` (registry, facts, destinations, hubs, guides).
- Indexing is off until `SITE_INDEXING_ENABLED=true` and a page passes the quality gate — see `/admin/content-status/` in dev.
- Forms store to Supabase only when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set.
- Docs: `docs/CHANGELOG.md`, `docs/ASSUMPTIONS.md`, `docs/DESIGN-REFERENCE.md`.
