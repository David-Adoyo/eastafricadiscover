import type { Metadata } from "next";
import { UtilityHero } from "@/components/UtilityHero";
import { Button, Container } from "@/components/ui";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Traveller Stories",
  "First-hand accounts from travellers in Kenya, Tanzania, Zanzibar, Uganda and Rwanda.",
  "/stories/",
);

export default function StoriesPage() {
  return (
    <>
      <UtilityHero eyebrow="Stories" title="Stories worth telling." emphasis="worth" landscape="lake" />
      <section className="bg-ivory py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="display text-4xl">The first stories are still to be lived.</h2>
          <p className="mt-5 text-lg text-ink-soft">
            Stories here will be written by travellers after real journeys and by our editors from first-hand visits — never generated, never paid for without
            disclosure. Until then, this page stays empty.
          </p>
          <div className="mt-8">
            <Button href="/design-my-trip/">Start your own story</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
