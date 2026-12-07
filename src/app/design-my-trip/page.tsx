import type { Metadata } from "next";
import { Suspense } from "react";
import { DesignMyTripForm } from "@/components/forms/DesignMyTripForm";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Container } from "@/components/ui";
import { utilityMetadata } from "@/lib/seo";
import { leadsConfigured } from "@/config/site";

export const metadata: Metadata = utilityMetadata(
  "Design My Trip — A Tailor-Made East Africa Journey",
  "Tell us where, when and how you'd like to travel in Kenya, Tanzania, Zanzibar, Uganda or Rwanda. A named trip designer matches your brief with vetted local providers.",
  "/design-my-trip/",
  true,
);

const HOW = [
  ["Share your brief", "Six short steps: where, when, who, style, interests and how to reach you. Nothing is booked and nothing is charged."],
  ["A designer reads it", "A named trip designer checks it for feasibility — seasons, permits, flight connections — and asks questions if anything is unclear."],
  ["Matched proposals", "Up to three vetted providers who operate where you want to go prepare proposals with itemised inclusions."],
  ["You decide", "Compare like for like, ask questions, refine. Only when you accept a proposal does a booking begin."],
];

export default function DesignMyTripPage() {
  return (
    <>
      <UtilityHero
        eyebrow="Design my trip"
        title="Tell us the journey you're imagining."
        emphasis="imagining."
        standfirst="A tailor-made East Africa itinerary, shaped by a trip designer and quoted by vetted local experts. Free to request, no obligation."
        landscape="savannah"
      />
      <section className="bg-ivory py-16 sm:py-24">
        <Container className="grid gap-16 lg:grid-cols-[1fr_2fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="display text-3xl">How it works</h2>
            <ol className="mt-8 space-y-6">
              {HOW.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="display text-2xl text-ochre-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="mt-1 text-sm text-ink-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            {!leadsConfigured && (
            <div className="mt-10 border-l-4 border-ochre bg-sand p-4 text-sm">
              <p className="font-semibold">Before launch</p>
              <p className="mt-1">
                This is a preview. Until our database and trip-design team are live, briefs are validated but not stored or sent. We&apos;ll tell you plainly when you submit.
              </p>
            </div>
            )}
            <div className="mt-8 flex flex-col gap-3 text-sm">
              <ArrowLink href="/about/how-we-vet-providers/">How we vet providers</ArrowLink>
              <ArrowLink href="/about/how-we-make-money/">How we make money</ArrowLink>
            </div>
          </aside>
          <div>
            <Suspense fallback={<p className="text-ink-soft">Loading the planner…</p>}>
              <DesignMyTripForm />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
