"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export type SearchDoc = { path: string; title: string; text: string; kind: string };

export function SearchClient({ docs }: { docs: SearchDoc[] }) {
  const sp = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!terms.length) return [];
    return docs
      .map((d) => {
        const hay = `${d.title} ${d.text}`.toLowerCase();
        const t = d.title.toLowerCase();
        let score = 0;
        for (const term of terms) {
          if (!hay.includes(term)) return null;
          score += t.includes(term) ? 5 : 1;
        }
        return { d, score };
      })
      .filter((x): x is { d: SearchDoc; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30);
  }, [q, docs]);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(`/search/?q=${encodeURIComponent(q)}`);
        }}
      >
        <label htmlFor="q" className="sr-only">
          Search
        </label>
        <input
          id="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try “gorilla permits”, “Zanzibar in April”, “Serengeti”…"
          className="w-full border-b-2 border-charcoal bg-transparent py-4 text-2xl outline-none placeholder:text-ink-soft/70 sm:text-3xl"
          autoFocus
        />
      </form>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">
        {q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : `${docs.length} pages to search`}
      </p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {results.map(({ d }) => (
          <li key={d.path}>
            <Link href={d.path} className="group block py-5">
              <span className="eyebrow text-ink-soft">{d.kind}</span>
              <span className="mt-1 block text-xl font-semibold group-hover:text-acacia">{d.title}</span>
              <span className="mt-1 line-clamp-2 block text-ink-soft">{d.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
