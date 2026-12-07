import type { Metadata } from "next";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Container } from "@/components/ui";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Become a Partner — List Your Safari or Experience",
  "Licensed safari operators, lodges, trekking specialists and experience hosts in Kenya, Tanzania, Zanzibar, Uganda and Rwanda can apply to join our vetted marketplace.",
  "/become-a-partner/",
  true,
);

const STEPS = [
  ["Apply", "Tell us about your business, the markets you operate in and your licences."],
  ["Verification", "We check registration, tourism licences, insurance, vehicles, guide credentials and references. Nothing is listed until checks pass."],
  ["Profile & listings", "Build your profile and itineraries with itemised inclusions. Our editors review every listing before it goes live."],
  ["Receive matched briefs", "Travellers' briefs reach you only when they match where and how you operate."],
];

export default function PartnerPage() {
  return (
    <>
      <UtilityHero
        eyebrow="For providers"
        title="Grow with travellers who value what you do."
        emphasis="value"
        standfirst="We work with licensed, local operators across our five markets. Verification comes first — that's what makes the marketplace worth joining."
        landscape="mountain"
      />
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="bg-ivory p-6">
                <span className="display text-3xl text-ochre-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-semibold">{t}</p>
                <p className="mt-2 text-sm text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 text-sm text-ink-soft">
            Commission and fees are not yet published; they will be set out in the partner agreement before you sign anything.{" "}
            <ArrowLink href="/about/how-we-make-money/" className="ml-1 inline-flex">
              How we make money
            </ArrowLink>
          </div>
        </Container>
      </section>
      <section className="bg-sand py-16 sm:py-24">
        <Container className="max-w-4xl">
          <h2 className="display text-4xl sm:text-5xl">
            Apply to <em>join</em>
          </h2>
          <p className="mt-4 text-ink-soft">About ten minutes. You&apos;ll be able to add documents once verification begins.</p>
          <div className="mt-10">
            <PartnerForm />
          </div>
        </Container>
      </section>
    </>
  );
}
