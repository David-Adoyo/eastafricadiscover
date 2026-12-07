import type { Metadata } from "next";
import { CommissionCalculator } from "@/components/CommissionCalculator";
import { Landscape } from "@/components/Landscape";
import { PartnerNav } from "@/components/PartnerNav";
import { Faqs } from "@/components/page-parts";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Button, Container } from "@/components/ui";
import { commission } from "@/config/site";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Partner With Us — List Your Safari Company or Guiding Business",
  `Safari companies, lodges and independent guides in Kenya, Tanzania, Zanzibar, Uganda and Rwanda: register free, set your own prices and pay a flat ${commission.percent}% commission only on bookings.`,
  "/partners/",
  true,
);

const WHO = [
  { title: "Safari companies", text: "Tour operators and DMCs running private, small-group or fly-in safaris.", landscape: "savannah" as const },
  { title: "Independent guides", text: "Licensed guides who design and lead their own trips, alone or with a small team.", landscape: "river" as const },
  { title: "Lodges & camps", text: "Owner-run properties offering stays, activities and packages.", landscape: "lake" as const },
  { title: "Trekking specialists", text: "Gorilla, chimpanzee and mountain-trekking operators with the right permits and safety record.", landscape: "forest" as const },
  { title: "Coast & islands", text: "Dhow sailing, diving, snorkelling, heritage walks and beach experiences.", landscape: "ocean" as const },
  { title: "Celebration professionals", text: "Honeymoon, proposal and intimate-wedding planners working in our five countries.", landscape: "city" as const },
];

const WHY = [
  ["You set the price", "Your stated price is what the traveller sees. We never add our commission on top or undercut you."],
  [`Flat ${commission.percent}%, only when you earn`, "No joining fee, no listing fee. Commission is charged only on confirmed bookings made through us."],
  ["Government fees untouched", "Park and conservancy fees, permits and mandatory insurance pass through to you in full."],
  ["Matched, ready-to-travel briefs", "Travellers share dates, budget, group and interests before you see them — fewer cold enquiries."],
  ["Verification that sells", "Your licences, insurance and guide credentials are checked and shown on your profile as dated badges."],
  ["Transparent ranking", "Results are ranked by relevance, verification, responsiveness and reviews — never by who pays."],
];

const STEPS = [
  ["Register", "Business details, where you operate and your packages with prices. About 15 minutes."],
  ["Verification", "We check registration, tourism licences, insurance, vehicles, guide credentials and references."],
  ["Go live", "An editor reviews your profile and packages. You sign the partner agreement and add payout details."],
  ["Receive bookings", "Matched travellers find you, request quotes or book. You get paid your price minus commission."],
];

const FAQS = [
  { q: `How is the ${commission.percent}% commission calculated?`, a: `It is ${commission.percent}% of the price you state for a package, on bookings made through the platform. Government charges you list separately — park and conservancy fees, permits, mandatory insurance — are not commissioned. Example: stated price USD 2,000 plus USD 400 park fees; the traveller pays USD 2,400, commission is USD 240, you receive USD 2,160.` },
  { q: "Is there a fee to register or list?", a: "No. Registering, verification and listing are free. You only pay commission when a booking is confirmed. Optional paid plans with extra tools may be offered later and will always be optional." },
  { q: "Can individual guides register, or only companies?", a: "Both. Licensed individual guides can register as themselves. We check your guiding licence or certification, identity and references, and insurance where relevant to the activities you offer." },
  { q: "Do I have to offer my lowest price here?", a: "No. You set your own prices. We ask only that the price you state is accurate, complete and clearly itemised so travellers can compare like for like." },
  { q: "What if a traveller I found myself books through the platform?", a: "Commission applies to bookings attributed to the platform. The attribution rules will be set out in the partner agreement before you sign." },
  { q: "When do I get paid?", a: "Payout timing, the deposit schedule and any payment-processing or currency-conversion costs will be confirmed in the partner agreement. Every payout includes a statement showing price, commission and fees." },
];

export default function PartnersPage() {
  return (
    <>
      <UtilityHero
        eyebrow="For safari companies & guides"
        title="Your expertise, in front of travellers who value it."
        emphasis="value"
        standfirst={`Register free, set your own prices and pay a flat ${commission.percent}% commission — only on bookings we bring you.`}
        landscape="river"
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/partners/register/" variant="light">
            Register as a partner
          </Button>
          <Button href="/partners/commission/" variant="outline">
            See how commission works
          </Button>
        </div>
      </UtilityHero>
      <PartnerNav current="/partners/" />

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <h2 className="display max-w-3xl text-4xl sm:text-6xl">
            Who can <em>join</em>
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHO.map((w) => (
              <li key={w.title} className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl p-6 text-ivory">
                <Landscape variant={w.landscape} sizes="(min-width: 1024px) 33vw, 100vw" className="absolute inset-0 -z-10 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
                <h3 className="display text-3xl">{w.title}</h3>
                <p className="mt-2 text-sm text-ivory/85">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-4xl sm:text-6xl">
              Why partners <em>choose</em> us
            </h2>
            <dl className="mt-10 space-y-7">
              {WHY.map(([t, d]) => (
                <div key={t}>
                  <dt className="font-semibold">{t}</dt>
                  <dd className="mt-1 text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <CommissionCalculator percent={commission.percent} dark />
            <div className="mt-4 text-sm">
              <ArrowLink href="/partners/commission/">Full commission and payout terms</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <h2 className="display text-4xl sm:text-6xl">
            From registration to your <em>first</em> booking
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="bg-ivory p-6">
                <span className="display text-4xl text-ochre-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-semibold">{t}</p>
                <p className="mt-2 text-sm text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-acacia py-16 text-ivory sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-ivory/75">Grow with us</p>
            <h2 className="display mt-3 text-4xl sm:text-6xl">
              More than a <em>listing</em>
            </h2>
            <p className="mt-5 max-w-xl text-ivory/85">
              Verified badges, journey features, expert bylines on our guides, seasonal campaigns, multi-country collaborations and a partner academy — practical ways to grow your bookings.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Button href="/partners/grow/" variant="light">
              Explore growth tools
            </Button>
            <Button href="/partners/dashboard-preview/" variant="outline">
              Preview the dashboard
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <Faqs faqs={FAQS} heading="Partner questions" />
        </Container>
      </section>

      <section className="bg-charcoal py-16 text-ivory sm:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="display text-4xl sm:text-5xl">
            Ready to <em>join</em>?
          </h2>
          <Button href="/partners/register/" variant="accent">
            Register free
          </Button>
        </Container>
      </section>
    </>
  );
}
