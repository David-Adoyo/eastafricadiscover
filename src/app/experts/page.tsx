import type { Metadata } from "next";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Button, Container } from "@/components/ui";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Local Experts",
  "Vetted safari operators, trekking specialists and experience hosts across Kenya, Tanzania, Zanzibar, Uganda and Rwanda.",
  "/experts/",
);

export default function ExpertsPage() {
  return (
    <>
      <UtilityHero eyebrow="Local experts" title="The people behind every journey." emphasis="people" landscape="forest" />
      <section className="bg-ivory py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="display text-4xl">No profiles yet — deliberately.</h2>
          <p className="mt-5 text-lg text-ink-soft">
            We only publish a provider once their registration, tourism licence, insurance, vehicles, guide credentials and references have been checked. Verification has
            not started, so there is nothing to show yet — and we won&apos;t fill the space with invented names.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/become-a-partner/">Apply as a provider</Button>
            <Button href="/design-my-trip/" variant="outline">
              Design my trip
            </Button>
          </div>
          <div className="mt-12 border-t border-line pt-6 text-sm">
            <p className="text-ink-soft">Reviewing templates?</p>
            <ArrowLink href="/experts/sample-savannah-collective/" className="mt-2">
              View the SAMPLE provider profile
            </ArrowLink>
          </div>
        </Container>
      </section>
    </>
  );
}
