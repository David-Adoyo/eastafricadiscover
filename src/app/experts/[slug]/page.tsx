import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Landscape } from "@/components/Landscape";
import { Container, SampleBanner } from "@/components/ui";
import { sampleListings, sampleProvider, sampleProviders } from "@/content/samples";
import { utilityMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return sampleProviders.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = sampleProvider(slug);
  return p ? utilityMetadata(p.name, p.tagline, `/experts/${slug}/`, false) : {};
}

const CHECK_STYLE = { Checked: "bg-acacia text-ivory", Pending: "bg-sand-deep text-charcoal", "Not applicable": "bg-charcoal/10" } as const;

export default async function ExpertPage({ params }: PageProps<"/experts/[slug]">) {
  const { slug } = await params;
  const p = sampleProvider(slug);
  if (!p) notFound();
  const listings = sampleListings.filter((l) => l.providerSlug === p.slug);
  return (
    <>
      <div className="pt-20">
        <SampleBanner />
      </div>
      <section className="relative isolate overflow-hidden bg-charcoal pt-16 pb-14 text-ivory">
        <Landscape variant="savannah" className="absolute inset-0 -z-10 h-full w-full opacity-75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal to-charcoal/30" />
        <Container>
          <p className="eyebrow text-ivory/80">Local expert · {p.markets.join(" & ")}</p>
          <h1 className="display mt-4 text-5xl sm:text-6xl">{p.name}</h1>
          <p className="mt-4 text-lg text-ivory/85">{p.tagline}</p>
        </Container>
      </section>
      <section className="bg-ivory py-14 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-12">
            <div className="prose-ea">
              <h2>Their story</h2>
              {p.story.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              {[
                ["Regions", p.regions],
                ["Specialisms", p.specialisms],
                ["Languages", p.languages],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className="eyebrow text-ink-soft">{k as string}</dt>
                  <dd className="mt-2">{(v as string[]).join(", ")}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h2 className="display text-3xl">Listings</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {listings.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/${l.kind === "trip" ? "trips" : "experiences"}/${l.slug}/`} className="group block overflow-hidden rounded-2xl border border-line">
                      <Landscape variant={l.landscape} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-105" />
                      <div className="p-4">
                        <p className="eyebrow text-ink-soft">{l.kind} · {l.duration}</p>
                        <p className="mt-1 font-semibold">{l.title}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="display text-3xl">Reviews</h2>
              <p className="mt-3 text-ink-soft">Reviews appear only from travellers with a completed booking. None yet.</p>
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-sand p-6">
              <h2 className="font-semibold">Verification</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {p.checks.map((c) => (
                  <li key={c.check} className="flex items-center justify-between gap-3">
                    <span>{c.check}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${CHECK_STYLE[c.status]}`}>{c.status}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-ink-soft">Response time: {p.responseTime}</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
