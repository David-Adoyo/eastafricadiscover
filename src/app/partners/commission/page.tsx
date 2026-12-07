import type { Metadata } from "next";
import { CommissionCalculator } from "@/components/CommissionCalculator";
import { PartnerNav } from "@/components/PartnerNav";
import { Faqs } from "@/components/page-parts";
import { UtilityHero } from "@/components/UtilityHero";
import { Button, Container } from "@/components/ui";
import { commission } from "@/config/site";
import { breakdown, money } from "@/lib/commission";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  `Commission & Payouts — A Flat ${commission.percent}% on Your Stated Price`,
  `How our ${commission.percent}% partner commission works: charged only on confirmed bookings, never on park fees or permits, never added to the traveller's price.`,
  "/partners/commission/",
  true,
);

// Illustrative examples only — not market prices or quotes.
const EXAMPLES = [
  { label: "4-day private safari, per person", price: 1800, fees: 400 },
  { label: "Gorilla trek day, per person", price: 350, fees: 800 },
  { label: "Half-day heritage walk, per group", price: 120, fees: 0 },
];

export default function CommissionPage() {
  const p = commission.percent;
  const FAQS = [
    { q: "Is the commission added to what the traveller pays?", a: `No. The traveller pays the price you state (plus any government fees you list). The ${p}% is deducted from your stated price before payout.` },
    { q: "Which charges are excluded?", a: "Government pass-through charges: national park and conservancy entry fees, gorilla and chimpanzee permits, government levies and mandatory government insurance. List them in the separate 'government fees' box so they are never commissioned." },
    { q: "What about extras added after booking?", a: `Extras sold through the platform (for example an added balloon flight or extra night) are commissioned at ${p}% of your stated extra price. Extras a traveller buys from you directly on the ground are not.` },
    { q: "What happens if a booking is cancelled?", a: "If the traveller is refunded, commission is refunded in the same proportion. If you keep a cancellation fee under your published terms, commission applies only to the amount you keep." },
    { q: "Can the rate change?", a: "Any change would be announced in advance and would never apply retroactively to bookings already confirmed. The rate you accepted is recorded with your registration." },
    { q: "Are there any other fees?", a: "Registering and listing are free. Payment-processing and currency-conversion costs, payout timing and deposit schedules will be stated in the partner agreement before you sign." },
  ];
  return (
    <>
      <UtilityHero
        eyebrow="Commission & payouts"
        title={`A flat ${p}% — and nothing hidden.`}
        emphasis="nothing"
        standfirst={`${p}% of the price you state, on confirmed bookings made through the platform. Never on government fees. Never added on top of your price.`}
        landscape="lake"
      />
      <PartnerNav current="/partners/commission/" />

      <section className="bg-ivory py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-4xl sm:text-5xl">
              The <em>rules</em>
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                ["You state your price", "Itemised, per person, group, vehicle or night. That is the price travellers see."],
                ["Government fees sit apart", "Park fees, permits, levies and mandatory insurance are listed separately and passed to you in full."],
                [`${p}% on confirmed bookings only`, "Nothing on enquiries, quotes, listings or bookings that don't go ahead."],
                ["Deducted before payout", "Each payout comes with a statement: stated price, commission, government fees, net amount."],
                ["Refunds are fair", "Cancelled and refunded? Commission is refunded proportionally."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="display text-2xl text-ochre-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="mt-1 text-ink-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <CommissionCalculator percent={p} />
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <h2 className="display text-4xl sm:text-5xl">
            Worked <em>examples</em>
          </h2>
          <p className="mt-3 text-sm text-ink-soft">Illustrative figures to show the arithmetic — not market prices or quotes.</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <caption className="sr-only">Commission worked examples</caption>
              <thead>
                <tr className="border-b border-charcoal text-sm">
                  <th className="py-3 pr-4 font-semibold">Package</th>
                  <th className="py-3 pr-4 font-semibold">Your stated price</th>
                  <th className="py-3 pr-4 font-semibold">Government fees</th>
                  <th className="py-3 pr-4 font-semibold">Traveller pays</th>
                  <th className="py-3 pr-4 font-semibold">Commission ({p}%)</th>
                  <th className="py-3 font-semibold">You receive</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {EXAMPLES.map((e) => {
                  const b = breakdown(e.price, e.fees, p);
                  return (
                    <tr key={e.label} className="border-b border-line">
                      <td className="py-4 pr-4">{e.label}</td>
                      <td className="py-4 pr-4">{money(b.stated)}</td>
                      <td className="py-4 pr-4">{money(b.passThrough)}</td>
                      <td className="py-4 pr-4">{money(b.travellerPays)}</td>
                      <td className="py-4 pr-4 text-ochre-deep">− {money(b.commission)}</td>
                      <td className="py-4 font-semibold text-acacia">{money(b.payout)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <Faqs faqs={FAQS} heading="Commission questions" />
        </Container>
      </section>

      <section className="bg-charcoal py-16 text-ivory sm:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="display max-w-2xl text-3xl sm:text-4xl">
            Rate confirmed on {new Date(commission.confirmedOn + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. It is recorded with every registration.
          </p>
          <Button href="/partners/register/" variant="accent">
            Register free
          </Button>
        </Container>
      </section>
    </>
  );
}
