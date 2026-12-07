import type { Metadata } from "next";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Container } from "@/components/ui";
import { tokens } from "@/config/site";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata("Contact Us", "How to reach our trip-design and partner teams.", "/contact/", true);

const ROWS = [
  ["Email", tokens.SUPPORT_EMAIL.value],
  ["Phone", tokens.SUPPORT_PHONE.value],
  ["WhatsApp", tokens.WHATSAPP_NUMBER.value],
  ["Office", tokens.HQ_ADDRESS.value],
] as const;

export default function ContactPage() {
  return (
    <>
      <UtilityHero eyebrow="Contact" title="We'd love to hear from you." emphasis="love" landscape="lake" />
      <section className="bg-ivory py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl">Contact details</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {ROWS.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-4">
                  <dt className="font-semibold">{k}</dt>
                  <dd className={v ? "" : "text-ink-soft"}>{v ?? "To be published at launch"}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-ink-soft">We only publish contact details once they are live and monitored.</p>
          </div>
          <div className="space-y-8">
            <div className="rounded-2xl bg-sand p-6">
              <h2 className="display text-2xl">Planning a trip?</h2>
              <p className="mt-2 text-ink-soft">Share your brief and a trip designer will match you with vetted local experts.</p>
              <ArrowLink href="/design-my-trip/" className="mt-4">
                Design my trip
              </ArrowLink>
            </div>
            <div className="rounded-2xl bg-charcoal p-6 text-ivory">
              <h2 className="display text-2xl">Safari company or guide?</h2>
              <p className="mt-2 text-ivory/80">Register free, add your packages and prices, and see your payout after commission.</p>
              <ArrowLink href="/partners/register/" className="mt-4 text-ivory">
                Register as a partner
              </ArrowLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
