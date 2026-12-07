import type { Metadata } from "next";
import { Landscape } from "@/components/Landscape";
import { Faqs } from "@/components/page-parts";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Button, Container } from "@/components/ui";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "How It Works — Planning an East Africa Trip With Vetted Local Experts",
  "How we match your trip brief with vetted local safari companies and guides in Kenya, Tanzania, Zanzibar, Uganda and Rwanda — and how pricing and payments work.",
  "/how-it-works/",
  true,
);

const STEPS = [
  { title: "Tell us your trip", text: "Where, when, who's travelling, your style and budget. Six short steps, free and with no obligation.", landscape: "savannah" as const },
  { title: "A designer shapes it", text: "A trip designer checks seasons, permits and logistics, then matches your brief with up to three vetted providers who operate there.", landscape: "river" as const },
  { title: "Compare proposals", text: "Itemised proposals with the same inclusion matrix, so you compare like for like. Ask questions, refine, take your time.", landscape: "lake" as const },
  { title: "Book with confidence", text: "Accept the proposal you prefer. Your provider's verified credentials and terms are shown before you pay anything.", landscape: "ocean" as const },
];

const FAQS = [
  { q: "Does it cost anything to request a trip?", a: "No. Requesting proposals is free and there is no obligation to book." },
  { q: "Who sets the prices?", a: "Each provider sets their own prices. We earn a commission from the provider on confirmed bookings; it is paid by them and never added to your price. Park fees, permits and government insurance are shown separately and passed through at cost." },
  { q: "Who will I travel with?", a: "A licensed local safari company or guide whose registration, licences, insurance and references we have checked. Their verification status and dates are shown on their profile." },
  { q: "Can I book directly?", a: "Bookings and payments open at launch. Until then you can share your brief, and we will tell you plainly that it has not yet been stored." },
];

export default function HowItWorks() {
  return (
    <>
      <UtilityHero
        eyebrow="How it works"
        title="Planned by people who know East Africa."
        emphasis="know"
        standfirst="We connect you with vetted local experts, help you compare honest proposals, and keep pricing transparent from first message to last night."
        landscape="crater"
      />
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="overflow-hidden rounded-2xl border border-line">
                <Landscape variant={s.landscape} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/3] w-full" />
                <div className="p-6">
                  <span className="display text-3xl text-ochre-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-lg font-semibold">{s.title}</h2>
                  <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button href="/design-my-trip/">Design my trip</Button>
            <Button href="/safaris/" variant="outline">
              Browse safaris
            </Button>
          </div>
        </Container>
      </section>
      <section className="bg-sand py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-3">
          {[
            ["Vetted providers", "Every provider is checked before going live — licences, insurance, vehicles, guides and references.", "/about/how-we-vet-providers/"],
            ["Transparent pricing", "Providers set prices; our commission is paid by them and never added to yours. Government fees at cost.", "/about/how-we-make-money/"],
            ["Responsible travel", "Conservancies, community benefit and low-impact choices are part of how we judge quality.", "/about/responsible-travel/"],
          ].map(([t, d, h]) => (
            <div key={t}>
              <h2 className="display text-3xl">{t}</h2>
              <p className="mt-3 text-ink-soft">{d}</p>
              <ArrowLink href={h} className="mt-4 text-sm">
                Learn more
              </ArrowLink>
            </div>
          ))}
        </Container>
      </section>
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <Faqs faqs={FAQS} />
        </Container>
      </section>
    </>
  );
}
