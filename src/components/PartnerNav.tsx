import Link from "next/link";
import { Container } from "./ui";

const LINKS = [
  ["/partners/", "Overview"],
  ["/partners/commission/", "Commission & payouts"],
  ["/partners/grow/", "Grow with us"],
  ["/partners/dashboard-preview/", "Partner dashboard"],
  ["/partners/register/", "Register"],
] as const;

/** Section navigation shared by all partner pages. */
export function PartnerNav({ current }: { current: string }) {
  return (
    <nav aria-label="Partner section" className="sticky top-16 z-20 border-b border-line bg-ivory/95 backdrop-blur lg:top-20">
      <Container>
        <ul className="snap-row flex gap-6 overflow-x-auto py-3 text-sm whitespace-nowrap">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={current === href ? "page" : undefined}
                className={`inline-block border-b-2 pb-1 ${current === href ? "border-ochre-deep font-semibold" : "border-transparent text-ink-soft hover:text-charcoal"}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
