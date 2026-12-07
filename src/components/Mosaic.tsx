"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Landscape as Variant } from "@/content/types";
import { Landscape } from "./Landscape";
import { Arrow } from "./ui";

export type MosaicItem = {
  title: string;
  text: string;
  href?: string;
  landscape: Variant;
  label?: string;
  /** Rich content for the full-screen story view (cards without href). */
  story?: ReactNode;
  storyCta?: { href: string; label: string };
};

/**
 * Offset two-column editorial mosaic of numbered cards. Left and right
 * columns alternate between wide and inset cards so the grid steps down the
 * page. Cards either link onwards or open a full-screen story view.
 */
export function Mosaic({ items }: { items: MosaicItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const left = items.map((it, i) => ({ it, i })).filter((x) => x.i % 2 === 0);
  const right = items.map((it, i) => ({ it, i })).filter((x) => x.i % 2 === 1);

  const card = ({ it, i }: { it: MosaicItem; i: number }, colIndex: number, side: "l" | "r") => {
    const wide = side === "l" ? colIndex % 2 === 0 : colIndex % 2 === 1;
    const sizing = wide
      ? "w-full aspect-[4/3]"
      : `w-full md:w-[72%] aspect-[4/5] ${side === "l" ? "md:ml-auto" : ""}`;
    const inner = (
      <>
        <Landscape variant={it.landscape} sizes="(min-width: 768px) 50vw, 100vw" seed={i * 11 + 3} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-reveal)] group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8">
          <p className="flex items-baseline gap-3">
            <span className="text-sm tabular-nums">{it.label ?? String(i + 1).padStart(2, "0")}</span>
            <span className="display text-3xl sm:text-4xl lg:text-5xl">{it.title}</span>
          </p>
          <p className="mt-3 max-w-md text-sm text-ivory/85 sm:text-base">{it.text}</p>
        </div>
      </>
    );
    const cls = `group relative block overflow-hidden ${sizing}`;
    return (
      <li key={i} className="list-none">
        {it.href ? (
          <Link href={it.href} className={cls}>
            {inner}
          </Link>
        ) : (
          <button type="button" className={`${cls} text-left`} onClick={() => setActive(i)} aria-haspopup="dialog">
            {inner}
          </button>
        )}
      </li>
    );
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
        <ul className="flex flex-col gap-6 md:gap-8 lg:gap-10">{left.map((x, k) => card(x, k, "l"))}</ul>
        <ul className="flex flex-col gap-6 md:gap-8 lg:gap-10">{right.map((x, k) => card(x, k, "r"))}</ul>
      </div>
      {active !== null && <StoryOverlay item={items[active]} index={active} onClose={() => setActive(null)} />}
    </>
  );
}

function StoryOverlay({ item, index, onClose }: { item: MosaicItem; index: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={`story-${index}`}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ivory p-0 backdrop:bg-charcoal/60"
    >
      <div className="grid min-h-full lg:grid-cols-2">
        <div className="relative min-h-[40vh] lg:min-h-full">
          <Landscape variant={item.landscape} seed={index * 11 + 3} className="absolute inset-0 h-full w-full" />
        </div>
        <div className="relative flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line hover:bg-sand"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
          <p className="text-sm tabular-nums text-ink-soft">{item.label ?? String(index + 1).padStart(2, "0")}</p>
          <h2 id={`story-${index}`} className="display mt-2 text-5xl lg:text-6xl">
            {item.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">{item.text}</p>
          {item.story && <div className="mt-8 max-w-xl">{item.story}</div>}
          {item.storyCta && (
            <Link href={item.storyCta.href} className="mt-10 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory hover:bg-acacia">
              {item.storyCta.label} <Arrow className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
