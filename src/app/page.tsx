import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { facts } from "@/content/facts";
import { journeys } from "@/content/journeys";
import { destinationPages } from "@/content/registry";
import { Landscape } from "@/components/Landscape";
import { MigrationNow } from "@/components/MigrationNow";
import { Mosaic, type MosaicItem } from "@/components/Mosaic";
import { ParallaxScene, RevealHeading } from "@/components/motion";
import { SectionTitle, Triptych, TurnBand } from "@/components/sections";
import { Arrow, Button, Container } from "@/components/ui";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { absolute, pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: pageTitle("Safaris, Gorillas & Island Escapes in East Africa") },
  description:
    "Hand-picked safaris, gorilla treks, island escapes and celebrations across Kenya, Tanzania, Zanzibar, Uganda and Rwanda — planned with vetted local experts.",
  alternates: { canonical: absolute("/") },
};

const MARKETS = [
  { href: "/kenya/", name: "Kenya", text: "The Mara, conservancies and the coast", landscape: "savannah" as const },
  { href: "/tanzania/", name: "Tanzania", text: "Serengeti, Ngorongoro, Kilimanjaro", landscape: "crater" as const },
  { href: "/zanzibar/", name: "Zanzibar", text: "Stone Town and Indian Ocean lagoons", landscape: "ocean" as const },
  { href: "/uganda/", name: "Uganda", text: "Gorillas, chimpanzees and the Nile", landscape: "forest" as const },
  { href: "/rwanda/", name: "Rwanda", text: "Volcanoes, forests and Akagera", landscape: "volcano" as const },
];

export default function Home() {
  const mosaic: MosaicItem[] = journeys.slice(0, 8).map((j, i) => ({
    title: j.title.replace(/:.*/, ""),
    text: j.summary,
    landscape: j.landscape,
    label: String(i + 1).padStart(2, "0"),
    story: (
      <div>
        <p className="eyebrow text-ink-soft">{j.length} · indicative route</p>
        <ol className="mt-3 divide-y divide-line border-y border-line">
          {j.route.map((r) => (
            <li key={r.stop} className="flex justify-between gap-6 py-2.5">
              {r.href ? (
                <Link href={r.href} className="text-link">
                  {r.stop}
                </Link>
              ) : (
                <span>{r.stop}</span>
              )}
              <span className="text-ink-soft">{r.nights} nights</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-soft">Best for: {j.bestFor.join(", ")}. No fixed price — every journey is tailored by a vetted provider.</p>
      </div>
    ),
    storyCta: { href: `/design-my-trip/?journey=${j.id}`, label: "Request this journey" },
  }));

  return (
    <>
      {/* 1 · Cover */}
      <ParallaxScene className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <Landscape variant="savannah" parallax preload seed={11} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-25% via-charcoal/50 via-55% to-charcoal/85" />
        <Container className="relative flex h-full flex-col justify-end pb-14 lg:pb-20">
          <RevealHeading
            as="h1"
            text="Your East African story starts here."
            emphasis="story"
            className="max-w-6xl text-[clamp(3.25rem,10vw,10.5rem)] text-ivory [text-shadow:0_2px_24px_rgba(30,28,26,0.55)]"
            stagger={0.08}
          />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-lg text-ivory/90 lg:col-span-5">
              Hand-picked safaris, gorilla treks, island escapes and celebrations across Kenya, Tanzania, Zanzibar, Uganda and Rwanda — planned with trusted local experts.
            </p>
            <form action="/design-my-trip/" method="get" className="grid gap-px overflow-hidden rounded-2xl bg-line/60 text-charcoal shadow-xl sm:grid-cols-5 lg:col-span-7" aria-label="Start planning">
              <label className="bg-ivory px-4 py-3">
                <span className="eyebrow block text-ink-soft">Where</span>
                <select name="market" className="mt-1 w-full bg-transparent text-sm outline-none" defaultValue="">
                  <option value="">Anywhere</option>
                  <option value="kenya">Kenya</option>
                  <option value="tanzania">Tanzania</option>
                  <option value="zanzibar">Zanzibar</option>
                  <option value="uganda">Uganda</option>
                  <option value="rwanda">Rwanda</option>
                </select>
              </label>
              <label className="bg-ivory px-4 py-3">
                <span className="eyebrow block text-ink-soft">What</span>
                <select name="interest" className="mt-1 w-full bg-transparent text-sm outline-none" defaultValue="">
                  <option value="">Anything</option>
                  <option value="safari">Safari</option>
                  <option value="great-migration">Great Migration</option>
                  <option value="gorillas">Gorillas</option>
                  <option value="beach">Beach</option>
                  <option value="kilimanjaro">Kilimanjaro</option>
                  <option value="celebration">Celebration</option>
                </select>
              </label>
              <label className="bg-ivory px-4 py-3">
                <span className="eyebrow block text-ink-soft">When</span>
                <input name="month" type="month" className="mt-1 w-full bg-transparent text-sm outline-none" />
              </label>
              <label className="bg-ivory px-4 py-3">
                <span className="eyebrow block text-ink-soft">Who</span>
                <select name="adults" className="mt-1 w-full bg-transparent text-sm outline-none" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} adult{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="flex items-center justify-center gap-2 bg-charcoal px-4 py-4 text-sm font-semibold text-ivory hover:bg-acacia">
                Plan <Arrow className="h-4 w-4" />
              </button>
            </form>
          </div>
        </Container>
      </ParallaxScene>

      {/* 2 · Five markets */}
      <section aria-labelledby="markets-h" className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="markets-h" className="display text-5xl sm:text-6xl">
              Five places, <em>one</em> journey
            </h2>
            <p className="max-w-md text-ink-soft">Kenya, Tanzania, Zanzibar, Uganda and Rwanda — combined thoughtfully by people who know them.</p>
          </div>
          <ul className="snap-row -mx-5 mt-12 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
            {MARKETS.map((m, i) => (
              <li key={m.href} className={`w-[62vw] shrink-0 sm:w-auto ${i % 2 ? "sm:mt-16" : ""}`}>
                <Link href={m.href} className="group relative block aspect-[3/4.4] overflow-hidden">
                  <Landscape variant={m.landscape} sizes="(min-width: 1024px) 20vw, 50vw" seed={i * 9 + 4} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                    <p className="display text-4xl">{m.name}</p>
                    <p className="mt-1 text-sm text-ivory/85">{m.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3 · Signature journeys mosaic */}
      <section aria-label="Journeys to get you inspired" className="pb-24 lg:pb-36" id="inspiration">
        <Container>
          <SectionTitle text="Journeys to get you inspired" emphasis="Journeys" className="mb-16 lg:mb-24" />
          <Mosaic items={mosaic} />
        </Container>
      </section>

      {/* 4 · Great Migration now */}
      <section aria-label="The Great Migration" className="relative overflow-hidden bg-charcoal text-ivory">
        <Landscape variant="river" seed={21} className="absolute inset-0 h-full w-full opacity-60" />
        <Container className="relative grid gap-10 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow text-ivory/80">The Great Migration</p>
            <p className="display mt-4 text-5xl sm:text-7xl">
              Where are the <em>herds?</em>
            </p>
          </div>
          <div className="lg:pt-6">
            <MigrationNow />
            <Button href="/great-migration/" variant="light" className="mt-8">
              Month-by-month guide
            </Button>
          </div>
        </Container>
      </section>

      {/* 5 · Triptych */}
      <section aria-label="Ways to travel" className="py-24 lg:py-36">
        <Container>
          <SectionTitle text="…and choose the way you travel" emphasis="way" className="mb-16 lg:mb-20" />
          <Triptych
            cards={[
              { label: "Gorillas & primates", title: "An hour you'll never forget", href: "/gorilla-trekking/", landscape: "forest", text: "Rwanda and Uganda, permits itemised." },
              { label: "Bush & beach", title: "Safari, then the Indian Ocean", href: "/beach-holidays/", landscape: "ocean", text: "Zanzibar, Diani, Lamu, Watamu." },
              { label: "Celebrate", title: "Moments that matter", href: "/celebrate/", landscape: "lake", text: "Honeymoons, proposals, milestones." },
            ]}
          />
        </Container>
      </section>

      {/* 6 · Your turn */}
      <TurnBand
        heading="Now it's your turn"
        emphasis="your"
        tiles={[
          { title: <><em>Design</em> my trip with a named trip designer…</>, href: "/design-my-trip/", counter: "Matched with vetted local providers", tone: "accent" },
          { title: <><em>Explore</em> {destinationPages.length} destinations…</>, href: "/kenya/", counter: `${destinationPages.length} destination guides across 5 markets`, tone: "image", landscape: "savannah" },
          { title: <><em>Check</em> the rules before you fly…</>, href: "/travel-info/", counter: `${facts.length} entry, insurance and permit rules tracked with sources`, tone: "muted" },
          { title: <><em>Join</em> as a local expert…</>, href: "/become-a-partner/", counter: "Applications open for licensed providers", tone: "image", landscape: "forest" },
        ]}
      />

      {/* 7 · Trust */}
      <section aria-labelledby="trust-h" className="py-24 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink-soft">How we vet providers</p>
            <h2 id="trust-h" className="display mt-4 text-5xl sm:text-6xl">
              Trust is built <em>before</em> you book
            </h2>
            <p className="mt-6 max-w-md text-ink-soft">
              No provider goes live on an email confirmation. We check licences, insurance, vehicles, guides and safety procedures — and show you exactly what was checked, and when.
            </p>
            <Button href="/about/how-we-vet-providers/" variant="outline" className="mt-8">
              See every check
            </Button>
          </div>
          <ol className="grid gap-px self-start bg-line sm:grid-cols-2 lg:col-span-7">
            {[
              ["Licensed", "Tourism licences checked in every market a provider operates in."],
              ["Insured", "Public liability and professional indemnity insurance verified."],
              ["Prices explained", "Park fees, permits and government charges always itemised."],
              ["Reviewed by people", "Every listing reviewed by a person before it goes live."],
            ].map(([t, d], i) => (
              <li key={t} className="bg-ivory p-7">
                <span className="text-sm tabular-nums text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                <p className="display mt-2 text-3xl">{t}</p>
                <p className="mt-2 text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
        <Container className="mt-20">
          <div className="grid gap-6 border-y border-line py-10 md:grid-cols-2">
            <div>
              <p className="eyebrow text-ink-soft">Meet the experts</p>
              <p className="mt-3 text-lg">We are onboarding our first verified providers. Profiles appear here only once every check is complete.</p>
              <Link href="/become-a-partner/" className="arrow-link mt-4 text-sm font-semibold">
                <Arrow className="h-4 w-4 text-ochre-deep" /> Become a partner
              </Link>
            </div>
            <div>
              <p className="eyebrow text-ink-soft">Traveller stories</p>
              <p className="mt-3 text-lg">We only publish stories and reviews from travellers with verified, completed bookings. The first will appear after launch.</p>
              <Link href="/about/editorial-standards/" className="arrow-link mt-4 text-sm font-semibold">
                <Arrow className="h-4 w-4 text-ochre-deep" /> Our editorial standards
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 8 · Responsible travel + newsletter */}
      <section aria-label="Responsible travel" className="bg-acacia text-ivory">
        <Container className="grid gap-14 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow text-ivory/80">Responsible travel</p>
            <p className="display mt-4 text-5xl sm:text-6xl">
              Conservation fees are part of <em>quality</em>
            </p>
            <p className="mt-6 max-w-lg text-ivory/85">
              In East Africa, tourism pays for rangers, research and community benefit. We show those fees clearly, never mark them up, and favour conservancies and community-led experiences.
            </p>
            <Link href="/about/responsible-travel/" className="arrow-link mt-8 font-semibold">
              <Arrow className="h-4 w-4" /> Our principles
            </Link>
          </div>
          <div className="lg:pl-12">
            <p className="display text-3xl">Inspiration, occasionally</p>
            <p className="mt-3 text-ivory/85">Seasonal guides and new journeys, a few times a year. Unsubscribe any time.</p>
            <NewsletterForm />
          </div>
        </Container>
      </section>

      <section aria-label="Become a partner" className="py-20">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display max-w-3xl text-4xl sm:text-5xl">
            A local expert in Arusha, Kasese, Musanze, Stone Town or Narok? <em>Grow</em> with us.
          </p>
          <Button href="/become-a-partner/">Apply as a partner</Button>
        </Container>
      </section>
      <p className="sr-only">{site.promise}</p>
    </>
  );
}
