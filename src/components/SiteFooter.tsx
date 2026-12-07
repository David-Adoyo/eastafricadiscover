import Link from "next/link";
import { site, tokens } from "@/config/site";
import { Arrow, Container } from "./ui";

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Destinations",
    links: [
      ["/kenya/", "Kenya"],
      ["/tanzania/", "Tanzania"],
      ["/zanzibar/", "Zanzibar"],
      ["/uganda/", "Uganda"],
      ["/rwanda/", "Rwanda"],
      ["/great-migration/", "Great Migration"],
    ],
  },
  {
    title: "Plan",
    links: [
      ["/safaris/", "Safaris"],
      ["/gorilla-trekking/", "Gorilla trekking"],
      ["/kilimanjaro/", "Kilimanjaro"],
      ["/beach-holidays/", "Beach holidays"],
      ["/celebrate/", "Celebrate"],
      ["/design-my-trip/", "Design my trip"],
    ],
  },
  {
    title: "Travel info",
    links: [
      ["/travel-info/kenya/entry-requirements/", "Kenya entry"],
      ["/travel-info/tanzania/entry-requirements/", "Tanzania entry"],
      ["/travel-info/zanzibar/entry-requirements/", "Zanzibar entry"],
      ["/travel-info/east-africa-tourist-visa/", "East Africa Tourist Visa"],
      ["/guides/", "All guides"],
    ],
  },
  {
    title: "Trust",
    links: [
      ["/about/", "About us"],
      ["/about/how-we-vet-providers/", "How we vet providers"],
      ["/about/editorial-standards/", "Editorial standards"],
      ["/about/how-we-make-money/", "How we make money"],
      ["/about/responsible-travel/", "Responsible travel"],
      ["/how-it-works/", "How it works"],
      ["/contact/", "Contact"],
    ],
  },
  {
    title: "Partners",
    links: [
      ["/partners/", "Partner with us"],
      ["/partners/register/", "Register your business"],
      ["/partners/commission/", "Commission & payouts"],
      ["/partners/grow/", "Grow with us"],
      ["/partners/dashboard-preview/", "Partner dashboard"],
    ],
  },
];

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-line bg-ivory">
      <Container className="py-16 lg:py-24">
        <p className="display max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
          The <em>considered</em> way to experience East Africa.
        </p>
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="eyebrow text-ink-soft">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="arrow-link text-[1.05rem] hover:text-ochre-deep">
                      <Arrow className="h-4 w-4 text-ochre-deep" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-soft lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {tokens.COMPANY_LEGAL_NAME.value ?? site.name}. {site.brandConfirmed ? null : <span>Working name — brand to be confirmed.</span>}
            </p>
            <p>Operating in Kenya, Tanzania (including Zanzibar), Uganda and Rwanda. Prices shown in USD unless stated.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href="/legal/terms/" className="hover:text-charcoal">Terms</Link>
            <Link href="/legal/privacy/" className="hover:text-charcoal">Privacy</Link>
            <Link href="/legal/cookies/" className="hover:text-charcoal">Cookies</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
