import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { buildDate, site, tokens } from "@/config/site";
import { facts, isStale } from "@/content/facts";
import { allPages, duplicateKeywords, qualityGate } from "@/content/registry";

export const metadata: Metadata = { title: "Content status", robots: { index: false, follow: false } };

/** Internal dashboard (Section 13): quality gate per page, unconfirmed tokens, fact freshness. */
export default function ContentStatusPage() {
  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <Suspense fallback={<p>Loading…</p>}>
          <Status />
        </Suspense>
      </Container>
    </section>
  );
}

async function Status() {
  await connection();
  const enabled = process.env.NODE_ENV !== "production" || process.env.ADMIN_STATUS_ENABLED === "true";
  if (!enabled) notFound();
  const now = buildDate;
  const rows = allPages.map((p) => ({ p, g: qualityGate(p, now) })).sort((a, b) => a.p.path.localeCompare(b.p.path));
  const passing = rows.filter((r) => r.g.pass).length;
  const unconfirmed = Object.values(tokens).filter((t) => !t.value);
  const dupes = duplicateKeywords();

  return (
    <div className="space-y-16 text-sm">
      <header>
        <p className="eyebrow text-ink-soft">Internal · noindex</p>
        <h1 className="display mt-2 text-5xl">Content status</h1>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {[
            ["Pages", rows.length],
            ["Passing gate", passing],
            ["Global indexing", site.indexingEnabled ? "On" : "Off"],
            ["Unconfirmed tokens", unconfirmed.length],
          ].map(([k, v]) => (
            <div key={k} className="bg-ivory p-4">
              <dt className="eyebrow text-ink-soft">{k}</dt>
              <dd className="display mt-1 text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div>
        <h2 className="display text-3xl">Quality gate</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="border-b border-charcoal">
                <th className="py-2 pr-4">Path</th>
                <th className="py-2 pr-4">Kind</th>
                <th className="py-2 pr-4">Words</th>
                <th className="py-2 pr-4">Gate</th>
                <th className="py-2">Failures</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, g }) => (
                <tr key={p.path} className="border-b border-line align-top">
                  <td className="py-2 pr-4 font-mono text-xs">{p.path}</td>
                  <td className="py-2 pr-4">{p.kind}</td>
                  <td className="py-2 pr-4 tabular-nums">{g.words}</td>
                  <td className="py-2 pr-4">{g.pass ? "Pass" : "Fail"}</td>
                  <td className="py-2 text-ink-soft">{g.failures.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="display text-3xl">Fact freshness</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {facts.map((f) => (
            <li key={f.id} className="flex flex-wrap justify-between gap-3 py-2">
              <span>
                <span className="font-mono text-xs">{f.id}</span> — {f.title}
              </span>
              <span className={isStale(f, now) ? "font-semibold text-ochre-deep" : "text-ink-soft"}>
                {f.status} · checked {f.lastChecked} · every {f.freshnessDays}d{isStale(f, now) ? " · RECHECK DUE" : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="display text-3xl">Unconfirmed tokens</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {unconfirmed.map((t) => (
              <li key={t.key} className="py-2">
                <span className="font-mono text-xs">{`{{${t.key}}}`}</span> — {t.note}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="display text-3xl">Duplicate primary keywords</h2>
          {dupes.length === 0 ? (
            <p className="mt-4 text-ink-soft">None.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {dupes.map(([k, paths]) => (
                <li key={k}>
                  <strong>{k}</strong>: {paths.join(", ")}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
