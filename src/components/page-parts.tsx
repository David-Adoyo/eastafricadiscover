import Link from "next/link";
import { factById, isStale } from "@/content/facts";
import { journeyById, journeys } from "@/content/journeys";
import { breadcrumbs, childrenOf, getPage, pagesByMarket, qualityGate } from "@/content/registry";
import type { Block, ContentPage, Fact, Journey } from "@/content/types";
import { Landscape } from "./Landscape";
import { Mosaic, type MosaicItem } from "./Mosaic";
import { ParallaxScene, RevealHeading } from "./motion";
import { Arrow, ArrowLink, Button, Container } from "./ui";

const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function Breadcrumbs({ path, light = false }: { path: string; light?: boolean }) {
  const c = breadcrumbs(path);
  return (
    <nav aria-label="Breadcrumb" className={`text-xs ${light ? "text-ivory/85" : "text-ink-soft"}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {c.map((b, i) => (
          <li key={b.href} className="flex items-center gap-2">
            {i < c.length - 1 ? (
              <Link href={b.href} className="hover:underline">
                {b.name}
              </Link>
            ) : (
              <span aria-current="page">{b.name}</span>
            )}
            {i < c.length - 1 && <span aria-hidden="true">›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ page }: { page: ContentPage }) {
  return (
    <section className="relative">
      <ParallaxScene className="relative h-[78svh] min-h-[520px] overflow-hidden">
        <Landscape variant={page.landscape} parallax preload seed={page.path.length * 3} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 via-45% to-transparent" />
        <Container className="relative flex h-full flex-col justify-end pb-12 lg:pb-16">
          <Breadcrumbs path={page.path} light />
          {page.eyebrow && <p className="eyebrow mt-6 text-ivory/90">{page.eyebrow}</p>}
          <RevealHeading as="h1" text={page.title} emphasis={page.emphasis} className="mt-3 max-w-6xl text-[clamp(3rem,9vw,9rem)] text-ivory [text-shadow:0_2px_24px_rgba(30,28,26,0.5)]" />
        </Container>
      </ParallaxScene>
      <Container className="grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <p className="text-xl font-light leading-relaxed sm:text-2xl lg:col-span-8 lg:text-[1.75rem] lg:leading-[1.5]">{page.standfirst}</p>
        <div className="lg:col-span-4">
          <EditorialStatus page={page} />
        </div>
      </Container>
    </section>
  );
}

export function EditorialStatus({ page }: { page: ContentPage }) {
  const gate = qualityGate(page);
  return (
    <aside aria-label="Editorial status" className="border-l-2 border-ochre pl-5 text-sm text-ink-soft">
      <p>
        <span className="font-semibold text-charcoal">Editor: </span>
        {page.editorial.owner ?? "byline pending"}
      </p>
      <p className="mt-1">
        <span className="font-semibold text-charcoal">Last verified: </span>
        {page.editorial.lastVerified ? fmtDate(page.editorial.lastVerified) : "awaiting editorial verification"}
      </p>
      {page.editorial.whatChanged && <p className="mt-1">What changed: {page.editorial.whatChanged}</p>}
      {!gate.pass && (
        <p className="mt-3 text-xs">
          Draft page — sourced from official material and awaiting a named editor&apos;s sign-off before it is opened to search engines.{" "}
          <Link href="/about/editorial-standards/" className="text-link">
            Our standards
          </Link>
        </p>
      )}
    </aside>
  );
}

export function AtAGlance({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.label} className="bg-ivory p-6">
          <dt className="eyebrow text-ink-soft">{i.label}</dt>
          <dd className="mt-2 text-[1.05rem] leading-snug">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FactCard({ fact }: { fact: Fact }) {
  const stale = isStale(fact);
  return (
    <article className="flex h-full flex-col border border-line bg-ivory p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={`rounded-full px-2.5 py-1 font-semibold ${fact.status === "official" ? "bg-acacia text-ivory" : "bg-sand-deep text-charcoal"}`}>
          {fact.status === "official" ? "Official source" : "Reported — confirm on official portal"}
        </span>
        <span className="text-ink-soft">Last checked {fmtDate(fact.lastChecked)}</span>
        {stale && <span className="rounded-full bg-ochre-deep px-2.5 py-1 font-semibold text-ivory">Recheck due</span>}
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{fact.title}</h3>
      <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{fact.statement}</p>
      <p className="mt-3 text-[0.98rem] leading-relaxed">
        <span className="font-semibold">What it means for you: </span>
        {fact.implication}
      </p>
      <p className="mt-auto pt-4 text-xs text-ink-soft">
        Source:{" "}
        {fact.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "; "}
            <a href={s.url} className="text-link" target="_blank" rel="noopener">
              {s.label}
            </a>
          </span>
        ))}
      </p>
    </article>
  );
}

export function JourneyCard({ j }: { j: Journey }) {
  return (
    <article className="group flex h-full flex-col bg-ivory">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Landscape variant={j.landscape} sizes="(min-width: 1024px) 33vw, 100vw" seed={j.id.length * 7} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-ink-soft">{j.length} · Indicative itinerary</p>
        <h3 className="display mt-3 text-3xl">{j.title}</h3>
        <p className="mt-3 text-ink-soft">{j.summary}</p>
        <ol className="mt-5 space-y-1 text-sm">
          {j.route.map((r) => (
            <li key={r.stop} className="flex justify-between gap-4 border-b border-line py-1.5">
              {r.href ? (
                <Link href={r.href} className="text-link">
                  {r.stop}
                </Link>
              ) : (
                <span>{r.stop}</span>
              )}
              <span className="shrink-0 text-ink-soft">{r.nights} nts</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-ink-soft">No price shown: request a tailored quote from vetted providers.</p>
        <Link href={`/design-my-trip/?journey=${j.id}`} className="arrow-link mt-5 text-sm font-semibold">
          <Arrow className="h-4 w-4 text-ochre-deep" /> Request this journey
        </Link>
      </div>
    </article>
  );
}

function DestinationGrid({ pages }: { pages: ContentPage[] }) {
  const items: MosaicItem[] = pages.map((p, i) => ({
    title: p.shortTitle ?? p.title,
    text: p.metaDescription,
    href: p.path,
    landscape: p.landscape,
    label: String(i + 1).padStart(2, "0"),
  }));
  return <Mosaic items={items} />;
}

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="display scroll-mt-28 text-4xl sm:text-5xl lg:text-6xl">
      {children}
    </h2>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "prose":
      return (
        <div className="grid gap-8 lg:grid-cols-12">
          {block.heading && (
            <div className="lg:col-span-4">
              <H2 id={block.id}>{block.heading}</H2>
            </div>
          )}
          <div className={`prose-ea ${block.heading ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-8"}`}>
            {block.body.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
        </div>
      );
    case "list":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          {block.intro && <p className="mt-4 max-w-2xl text-ink-soft">{block.intro}</p>}
          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map((it, i) => (
              <li key={it.title} className="border-t border-charcoal pt-5">
                {block.numbered && <span className="text-sm tabular-nums text-ink-soft">{String(i + 1).padStart(2, "0")}</span>}
                <h3 className="mt-1 text-xl font-semibold">
                  {it.href ? (
                    <Link href={it.href} className="text-link">
                      {it.title}
                    </Link>
                  ) : (
                    it.title
                  )}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{it.text}</p>
              </li>
            ))}
          </ol>
        </div>
      );
    case "bullets":
      return (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <H2 id={block.id}>{block.heading}</H2>
          </div>
          <ul className="space-y-3 lg:col-span-7 lg:col-start-6">
            {block.items.map((t) => (
              <li key={t} className="flex gap-3 border-b border-line pb-3 text-[1.05rem] leading-relaxed">
                <Arrow className="mt-1.5 h-4 w-4 shrink-0 text-ochre-deep" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "seasons":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <div className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {block.seasons.map((s) => (
              <div key={s.months} className="bg-ivory p-6">
                <p className="eyebrow text-ochre-deep">{s.months}</p>
                <h3 className="display mt-2 text-2xl">{s.label}</h3>
                <p className="mt-2 text-ink-soft">{s.text}</p>
              </div>
            ))}
          </div>
          {block.note && <p className="mt-4 text-sm text-ink-soft">{block.note}</p>}
        </div>
      );
    case "months":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          {block.intro && <p className="mt-4 text-ink-soft">{block.intro}</p>}
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">{block.heading}</caption>
              <thead>
                <tr className="border-b-2 border-charcoal">
                  <th scope="col" className="py-3 pr-4 font-semibold">Month</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Weather</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Wildlife and activities</th>
                  <th scope="col" className="py-3 font-semibold">Crowds</th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r) => (
                  <tr key={r.month} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold">{r.month}</th>
                    <td className="py-3 pr-4 text-ink-soft">{r.weather}</td>
                    <td className="py-3 pr-4 text-ink-soft">{r.wildlife}</td>
                    <td className="py-3">{r.crowds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-4 text-sm text-ink-soft">{block.note}</p>}
        </div>
      );
    case "table":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          {block.intro && <p className="mt-4 max-w-2xl text-ink-soft">{block.intro}</p>}
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <caption className="sr-only">{block.caption}</caption>
              <thead>
                <tr className="border-b-2 border-charcoal">
                  {block.columns.map((c, i) => (
                    <th key={i} scope="col" className="py-3 pr-4 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, ri) => (
                  <tr key={ri} className="border-b border-line align-top">
                    {r.map((cell, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row" className="py-3 pr-4 font-semibold">{cell}</th>
                      ) : (
                        <td key={ci} className="py-3 pr-4 text-ink-soft">{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-4 text-sm text-ink-soft">{block.note}</p>}
        </div>
      );
    case "facts": {
      const fs = block.factIds.map(factById).filter((f): f is Fact => Boolean(f));
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          {block.intro && <p className="mt-4 max-w-2xl text-ink-soft">{block.intro}</p>}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fs.map((f) => (
              <FactCard key={f.id} fact={f} />
            ))}
          </div>
        </div>
      );
    }
    case "callout":
      return (
        <div role="note" className={`border-l-4 p-6 sm:p-8 ${block.tone === "warning" ? "border-ochre-deep bg-sand" : "border-teal bg-sand/60"}`}>
          <p className="font-semibold">{block.title}</p>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">{block.body}</p>
        </div>
      );
    case "mosaic":
      return (
        <div>
          <RevealHeading text={block.heading} emphasis={block.emphasis} className="mb-12 text-[clamp(2.5rem,6vw,6rem)]" />
          <Mosaic items={block.items} />
        </div>
      );
    case "destinations": {
      const pages = block.paths
        ? block.paths.map((p) => getPage(p)).filter((p): p is ContentPage => Boolean(p))
        : pagesByMarket(block.market ?? "");
      if (!pages.length) return null;
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <div className="mt-10">
            <DestinationGrid pages={pages} />
          </div>
        </div>
      );
    }
    case "journeys": {
      const js = block.ids ? block.ids.map(journeyById).filter((j): j is Journey => Boolean(j)) : journeys;
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <p className="mt-4 max-w-2xl text-ink-soft">Editorial frameworks fulfilled by vetted providers. Every journey is tailored, so there is no fixed price.</p>
          <div className="snap-row -mx-5 mt-10 flex gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {js.map((j) => (
              <div key={j.id} className="w-[82vw] shrink-0 sm:w-auto">
                <JourneyCard j={j} />
              </div>
            ))}
          </div>
        </div>
      );
    }
    case "itinerary":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <ol className="mt-8 space-y-6">
            {block.days.map((d) => (
              <li key={d.day} className="grid gap-2 border-t border-line pt-5 sm:grid-cols-[10rem_1fr]">
                <p className="eyebrow text-ochre-deep">{d.day}</p>
                <div>
                  <h3 className="text-xl font-semibold">{d.title}</h3>
                  <p className="mt-1 text-ink-soft">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "decision":
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <div className={`mt-10 grid gap-6 ${block.options.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {block.options.map((o, i) => (
              <div key={o.title} className={`p-8 ${i === 0 ? "bg-acacia text-ivory" : i === 1 ? "bg-teal text-ivory" : "bg-sand"}`}>
                <h3 className="display text-3xl">{o.title}</h3>
                <ul className="mt-5 space-y-2">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <Arrow className="mt-1 h-4 w-4 shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );
    case "children": {
      const kids = childrenOf(block.prefix);
      return (
        <div>
          <H2 id={block.id}>{block.heading}</H2>
          <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {kids.map((k) => (
              <li key={k.path} className="bg-ivory">
                <Link href={k.path} className="group block h-full p-6 hover:bg-sand/50">
                  <p className="eyebrow text-ink-soft">{k.eyebrow}</p>
                  <h3 className="display mt-2 text-2xl group-hover:text-ochre-deep">{k.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{k.metaDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    }
  }
}

export function Faqs({ faqs, heading = "Questions travellers ask" }: { faqs: { q: string; a: string }[]; heading?: string }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <H2 id="faqs">{heading}</H2>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold">
              {f.q}
              <span aria-hidden="true" className="mt-1 text-ochre-deep transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Sources({ page }: { page: ContentPage }) {
  if (!page.sources.length) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="eyebrow text-ink-soft">Sources</h2>
      </div>
      <ul className="space-y-2 text-sm lg:col-span-7 lg:col-start-6">
        {page.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="text-link" target="_blank" rel="noopener">
              {s.label}
            </a>{" "}
            <span className="text-ink-soft">({s.kind})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Related({ paths }: { paths: string[] }) {
  const pages = paths.map((p) => getPage(p)).filter((p): p is ContentPage => Boolean(p));
  if (!pages.length) return null;
  return (
    <div>
      <H2>Keep exploring</H2>
      <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {pages.map((p) => (
          <li key={p.path} className="bg-ivory">
            <Link href={p.path} className="group flex h-full flex-col p-6 hover:bg-sand/50">
              <span className="eyebrow text-ink-soft">{p.eyebrow}</span>
              <span className="display mt-2 text-2xl group-hover:text-ochre-deep">{p.shortTitle ?? p.title}</span>
              <Arrow className="mt-auto h-4 w-4 pt-0 text-ochre-deep" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CtaBand({ cta }: { cta: NonNullable<ContentPage["cta"]> }) {
  return (
    <section className="bg-acacia text-ivory">
      <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-8">
          <p className="display text-4xl sm:text-5xl lg:text-6xl">{cta.label}</p>
          <p className="mt-4 max-w-2xl text-lg text-ivory/85">{cta.text}</p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Button href={cta.href} variant="light">
            Start planning
          </Button>
        </div>
      </Container>
    </section>
  );
}

export { ArrowLink };
