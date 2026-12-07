import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`arrow-link font-medium ${className}`}>
      <Arrow className="h-4 w-4 text-ochre-deep" />
      <span>{children}</span>
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "accent" | "outline";
  className?: string;
}) {
  const styles = {
    dark: "bg-charcoal text-ivory hover:bg-acacia",
    light: "bg-ivory text-charcoal hover:bg-sand",
    accent: "bg-ochre-deep text-ivory hover:bg-charcoal",
    outline: "border border-current hover:bg-charcoal hover:text-ivory",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors ${styles} ${className}`}
    >
      {children}
      <Arrow className="h-4 w-4" />
    </Link>
  );
}

/** Round arrow button (the floating circular CTA used on tiles). */
export function RoundArrow({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-ochre-deep text-ivory transition-transform group-hover:scale-110 ${className}`}>
      <Arrow className="h-5 w-5" />
    </span>
  );
}

export function SampleBanner() {
  return (
    <div role="note" className="bg-charcoal py-2 text-center text-xs font-semibold tracking-[0.18em] text-ivory uppercase">
      Sample data — for template review only · not a real provider, price or offer · not indexed
    </div>
  );
}
