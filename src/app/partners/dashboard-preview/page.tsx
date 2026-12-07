import type { Metadata } from "next";
import { PartnerNav } from "@/components/PartnerNav";
import { Button, Container, SampleBanner } from "@/components/ui";
import { commission } from "@/config/site";
import { breakdown, money } from "@/lib/commission";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Partner Dashboard Preview",
  "A preview of the partner dashboard: profile completeness, verification, packages with commission breakdown, enquiries and payout statements.",
  "/partners/dashboard-preview/",
  false,
);

// SAMPLE data for template review only — not a real partner, price or booking.
const PACKAGES = [
  { title: "SAMPLE 4-day Mara conservancy safari", basis: "per person", price: 1800, fees: 400, status: "Draft" },
  { title: "SAMPLE 2-day Amboseli add-on", basis: "per person", price: 650, fees: 140, status: "In review" },
  { title: "SAMPLE Nairobi airport transfer", basis: "per vehicle", price: 60, fees: 0, status: "Draft" },
];

const CHECKLIST: [string, boolean][] = [
  ["Business details", true],
  ["Operating areas & categories", true],
  ["At least one package with prices", true],
  ["Your story & team", false],
  ["Own photography (6+ images)", false],
  ["Guide profiles", false],
  ["Cancellation terms", false],
];

const CHECKS = ["Business registration", "Tourism licence", "Insurance", "Vehicle documents", "Guide credentials", "Safety documentation", "References"];

export default function DashboardPreview() {
  const done = CHECKLIST.filter(([, d]) => d).length;
  const pct = Math.round((done / CHECKLIST.length) * 100);
  const p = commission.percent;
  const example = breakdown(PACKAGES[0].price * 2, PACKAGES[0].fees * 2, p);
  return (
    <>
      <div className="pt-16 lg:pt-20">
        <SampleBanner />
      </div>
      <PartnerNav current="/partners/dashboard-preview/" />
      <section className="bg-sand pb-24 pt-12">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ink-soft">Partner dashboard · preview</p>
              <h1 className="display mt-2 text-4xl sm:text-6xl">
                Welcome, <em>Sample Safaris</em>
              </h1>
            </div>
            <Button href="/partners/register/">Register for real</Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Profile complete", `${pct}%`],
              ["Verification", `0 / ${CHECKS.length} checked`],
              ["Open enquiries", "0"],
              ["Commission rate", `${p}%`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-ivory p-5">
                <p className="text-xs text-ink-soft">{k}</p>
                <p className="display mt-1 text-3xl">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl bg-ivory p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="display text-2xl">Packages & prices</h2>
                <span className="rounded-full border border-line px-3 py-1 text-xs">+ Add package</span>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-charcoal">
                      <th className="py-2 pr-3 font-semibold">Package</th>
                      <th className="py-2 pr-3 font-semibold">Your price</th>
                      <th className="py-2 pr-3 font-semibold">Gov. fees</th>
                      <th className="py-2 pr-3 font-semibold">Commission</th>
                      <th className="py-2 pr-3 font-semibold">You receive</th>
                      <th className="py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {PACKAGES.map((x) => {
                      const b = breakdown(x.price, x.fees, p);
                      return (
                        <tr key={x.title} className="border-b border-line">
                          <td className="py-3 pr-3">
                            {x.title}
                            <span className="block text-xs text-ink-soft">{x.basis}</span>
                          </td>
                          <td className="py-3 pr-3">{money(b.stated)}</td>
                          <td className="py-3 pr-3">{money(b.passThrough)}</td>
                          <td className="py-3 pr-3 text-ochre-deep">− {money(b.commission)}</td>
                          <td className="py-3 pr-3 font-semibold text-acacia">{money(b.payout)}</td>
                          <td className="py-3">
                            <span className="rounded-full bg-sand-deep px-2.5 py-0.5 text-xs">{x.status}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl bg-ivory p-6">
              <h2 className="display text-2xl">Next steps</h2>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                <div className="h-full bg-acacia" style={{ width: `${pct}%` }} />
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {CHECKLIST.map(([t, d]) => (
                  <li key={t} className={d ? "text-ink-soft line-through" : ""}>
                    {d ? "✓" : "○"} {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-ivory p-6">
              <h2 className="display text-2xl">Verification</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {CHECKS.map((c) => (
                  <li key={c} className="flex justify-between gap-3">
                    <span>{c}</span>
                    <span className="rounded-full bg-sand-deep px-2.5 py-0.5 text-xs">Upload</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-ivory p-6">
              <h2 className="display text-2xl">Enquiries</h2>
              <p className="mt-4 text-sm text-ink-soft">Matched traveller briefs appear here once your profile is verified and live. Aim to reply quickly — response time is shown on your profile.</p>
            </div>

            <div className="rounded-2xl bg-charcoal p-6 text-ivory">
              <h2 className="display text-2xl">Payout statement</h2>
              <p className="mt-1 text-xs text-ivory/70">Example: 2 guests, first package</p>
              <dl className="mt-4 space-y-2 text-sm tabular-nums">
                <div className="flex justify-between"><dt>Your stated price</dt><dd>{money(example.stated)}</dd></div>
                <div className="flex justify-between"><dt>Government fees (pass-through)</dt><dd>{money(example.passThrough)}</dd></div>
                <div className="flex justify-between border-t border-ivory/20 pt-2"><dt>Traveller paid</dt><dd>{money(example.travellerPays)}</dd></div>
                <div className="flex justify-between text-ivory/85"><dt>Commission ({p}%)</dt><dd>− {money(example.commission)}</dd></div>
                <div className="flex justify-between border-t border-ivory/20 pt-2 text-lg font-semibold"><dt>Your payout</dt><dd>{money(example.payout)}</dd></div>
              </dl>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
