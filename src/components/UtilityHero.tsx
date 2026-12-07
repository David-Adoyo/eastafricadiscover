import type { ReactNode } from "react";
import type { Landscape as Variant } from "@/content/types";
import { Landscape } from "./Landscape";
import { RevealHeading } from "./motion";
import { Container } from "./ui";

/** Shorter hero for utility and template pages (design-my-trip, partners, samples). */
export function UtilityHero({
  eyebrow,
  title,
  emphasis,
  standfirst,
  landscape = "savannah",
  children,
}: {
  eyebrow: string;
  title: string;
  emphasis?: string;
  standfirst?: string;
  landscape?: Variant;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal pt-36 pb-16 text-ivory sm:pt-44 sm:pb-24">
      <Landscape variant={landscape} className="absolute inset-0 -z-10 h-full w-full opacity-75" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
      <Container>
        <p className="eyebrow text-ivory/80">{eyebrow}</p>
        <RevealHeading as="h1" text={title} emphasis={emphasis} className="display mt-4 max-w-5xl text-5xl sm:text-7xl lg:text-8xl" />
        {standfirst && <p className="mt-6 max-w-2xl text-lg text-ivory/85">{standfirst}</p>}
        {children}
      </Container>
    </section>
  );
}
