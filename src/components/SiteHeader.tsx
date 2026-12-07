"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "./ui";

type NavLink = { href: string; label: string };
type MegaGroup = { title: string; href: string; links: NavLink[] };

export function SiteHeader({ brand, mega }: { brand: string; mega: MegaGroup[] }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<null | "destinations" | "mobile">(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(null);
  const nav: NavLink[] = [
    { href: "/safaris/", label: "Safaris" },
    { href: "/gorilla-trekking/", label: "Gorillas & primates" },
    { href: "/beach-holidays/", label: "Beach & islands" },
    { href: "/celebrate/", label: "Celebrate" },
    { href: "/great-migration/", label: "Great Migration" },
    { href: "/guides/", label: "Guides" },
    { href: "/partners/", label: "For partners" },
  ];
  const isSolid = solid || open !== null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isSolid ? "bg-ivory/95 text-charcoal shadow-[0_1px_0_var(--color-line)] backdrop-blur" : "bg-ivory/70 text-charcoal backdrop-blur-sm"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link href="/" onClick={close} className="display shrink-0 text-xl tracking-tight lg:text-2xl" aria-label={`${brand} — home`}>
          {brand.split(" ").slice(0, -1).join(" ")} <em>{brand.split(" ").slice(-1)}</em>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-6 text-[0.9rem] lg:flex">
          <button
            type="button"
            aria-expanded={open === "destinations"}
            aria-controls="mega-destinations"
            onClick={() => setOpen(open === "destinations" ? null : "destinations")}
            className="inline-flex items-center gap-1 lowercase hover:text-ochre-deep"
          >
            destinations
            <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open === "destinations" ? "rotate-180" : ""}`} aria-hidden="true">
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} className="lowercase hover:text-ochre-deep">
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/design-my-trip/"
          onClick={close}
          className="ml-auto hidden min-h-11 items-center gap-2 rounded-full bg-charcoal px-5 text-sm font-semibold text-ivory transition-colors hover:bg-acacia sm:inline-flex lg:ml-0"
        >
          Design my trip <Arrow className="h-4 w-4" />
        </Link>

        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center sm:ml-0 lg:hidden"
          aria-expanded={open === "mobile"}
          aria-controls="mobile-menu"
          aria-label={open === "mobile" ? "Close menu" : "Open menu"}
          onClick={() => setOpen(open === "mobile" ? null : "mobile")}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            {open === "mobile" ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </div>

      {open === "destinations" && (
        <div id="mega-destinations" className="hidden border-t border-line bg-ivory lg:block">
          <div className="mx-auto grid max-w-[1440px] grid-cols-5 gap-8 px-12 py-10">
            {mega.map((g) => (
              <div key={g.href}>
                <Link href={g.href} onClick={close} className="display text-2xl hover:text-ochre-deep">
                  {g.title}
                </Link>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={close} className="hover:text-charcoal">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {open === "mobile" && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ivory px-5 pb-10 lg:hidden">
          <nav aria-label="Mobile">
            <p className="eyebrow mt-6 text-ink-soft">Destinations</p>
            <ul className="mt-3 space-y-1">
              {mega.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} onClick={close} className="display block py-1 text-3xl">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-8 text-ink-soft">Explore</p>
            <ul className="mt-3 space-y-3 text-lg">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={close}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/design-my-trip/" onClick={close} className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-semibold text-ivory">
              Design my trip <Arrow className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
