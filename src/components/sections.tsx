import Link from "next/link";
import type { ReactNode } from "react";
import type { Landscape as Variant } from "@/content/types";
import { Landscape } from "./Landscape";
import { RevealHeading } from "./motion";
import { Container, RoundArrow } from "./ui";

/** Large centred section title with italic emphasis and word reveal. */
export function SectionTitle({
  text,
  emphasis,
  align = "center",
  className = "",
  as = "h2",
}: {
  text: string;
  emphasis?: string;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <RevealHeading
      as={as}
      text={text}
      emphasis={emphasis}
      className={`text-[clamp(2.75rem,8vw,8.5rem)] ${align === "center" ? "mx-auto max-w-6xl text-center" : "max-w-5xl"} ${className}`}
    />
  );
}

export type TurnTile = {
  title: ReactNode;
  href: string;
  counter: string;
  tone: "accent" | "image" | "muted";
  landscape?: Variant;
};

/**
 * Sand-coloured band of staggered, horizontally scrolling call-to-action
 * tiles, each with a factual counter at its foot.
 */
export function TurnBand({ heading, emphasis, tiles }: { heading: string; emphasis?: string; tiles: TurnTile[] }) {
  return (
    <section className="overflow-hidden bg-sand py-20 lg:py-28" aria-label={heading}>
      <Container>
        <SectionTitle text={heading} emphasis={emphasis} align="left" />
      </Container>
      <div className="snap-row mt-14 flex gap-6 overflow-x-auto px-5 pb-6 sm:px-8 lg:gap-10 lg:px-12">
        {tiles.map((t, i) => {
          const tone =
            t.tone === "accent" ? "bg-ochre-deep text-ivory" : t.tone === "muted" ? "bg-sand-deep text-charcoal" : "bg-charcoal text-ivory";
          return (
            <Link
              key={i}
              href={t.href}
              className={`group relative flex aspect-[3/4] w-[78vw] shrink-0 flex-col justify-between overflow-hidden p-7 sm:w-[46vw] lg:w-[30vw] lg:max-w-[560px] lg:p-10 ${tone} ${
                i % 3 === 1 ? "lg:mt-40" : ""
              }`}
            >
              {t.tone === "image" && t.landscape && (
                <>
                  <Landscape variant={t.landscape} sizes="(min-width: 1024px) 33vw, 100vw" seed={i * 5 + 2} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/10 to-charcoal/60" />
                </>
              )}
              <p className="display relative text-4xl leading-[1.02] lg:text-5xl">{t.title}</p>
              <div className="relative flex items-end justify-between gap-4">
                <p className="text-sm font-medium">{t.counter}</p>
                <RoundArrow />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export type TriptychCard = { label: string; title: string; href: string; landscape: Variant; text?: string };

/** Three staggered portrait cards; the centre card is raised. */
export function Triptych({ cards }: { cards: [TriptychCard, TriptychCard, TriptychCard] }) {
  const offsets = ["lg:mt-24", "lg:-mt-6", "lg:mt-48"];
  return (
    <div className="grid gap-6 sm:grid-cols-3 lg:gap-10">
      {cards.map((c, i) => (
        <Link key={c.href} href={c.href} className={`group relative block aspect-[3/5] overflow-hidden ${offsets[i]}`}>
          <Landscape variant={c.landscape} sizes="(min-width: 1024px) 33vw, 100vw" seed={i * 17 + 5} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-transparent to-charcoal/30" />
          <div className="relative px-6 pt-10 text-center text-ivory lg:pt-14">
            <p className="text-sm">{c.label}</p>
            <p className="display mt-4 text-4xl lg:text-5xl">{c.title}</p>
            {c.text && <p className="mx-auto mt-4 max-w-xs text-sm text-ivory/85">{c.text}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}
