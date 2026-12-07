"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Display heading revealed word by word as it enters the viewport.
 * Words listed in `emphasis` render in italic display style.
 * Text is always present in the DOM (SEO, screen readers); only the
 * transform animates, and reduced-motion users see it immediately.
 */
export function RevealHeading({
  text,
  emphasis,
  as = "h2",
  className = "",
  stagger = 0.06,
}: {
  text: string;
  emphasis?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-revealed");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const emph = new Set((emphasis ?? "").toLowerCase().split(/\s+/).filter(Boolean));
  const words = text.split(" ");
  const children: ReactNode[] = [];
  words.forEach((w, i) => {
    const bare = w.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, "");
    const inner = emph.has(bare) ? <em>{w}</em> : w;
    children.push(
      <span key={i} className="reveal-word">
        <span style={{ transitionDelay: `${(i * stagger).toFixed(2)}s` }}>{inner}</span>
      </span>,
    );
    if (i < words.length - 1) children.push(" ");
  });

  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement & HTMLParagraphElement>} className={`display ${className}`} aria-label={text}>
      <span aria-hidden="true">{children}</span>
    </Tag>
  );
}

/** Sets --scroll (px) on its element for CSS-driven parallax layers. */
export function ParallaxScene({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      el.style.setProperty("--scroll", String(Math.round(-r.top)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
