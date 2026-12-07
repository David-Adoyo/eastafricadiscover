import type { Metadata } from "next";
import { PartnerNav } from "@/components/PartnerNav";
import { PartnerRegistrationForm } from "@/components/forms/PartnerRegistrationForm";
import { UtilityHero } from "@/components/UtilityHero";
import { ArrowLink, Container } from "@/components/ui";
import { commission, leadsConfigured } from "@/config/site";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Register as a Partner — Safari Companies & Independent Guides",
  `Register your safari company or guiding business, add your packages and prices, and see exactly what you receive after our ${commission.percent}% commission.`,
  "/partners/register/",
  true,
);

export default function RegisterPage() {
  return (
    <>
      <UtilityHero
        eyebrow="Partner registration"
        title="Register your business and set your prices."
        emphasis="prices."
        standfirst={`Free to register. You'll see what you receive on every package after our ${commission.percent}% commission before you submit.`}
        landscape="savannah"
      />
      <PartnerNav current="/partners/register/" />
      <section className="bg-ivory py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_3fr]">
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-2xl bg-charcoal p-6 text-ivory">
              <p className="display text-5xl">{commission.percent}%</p>
              <p className="mt-2 text-sm text-ivory/80">commission on your stated price, only on confirmed bookings. Government fees excluded.</p>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              <li>• No joining or listing fee</li>
              <li>• You set and edit your prices</li>
              <li>• Verification before going live</li>
              <li>• Payout details collected securely later</li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <ArrowLink href="/partners/commission/">Commission & payouts</ArrowLink>
              <ArrowLink href="/about/how-we-vet-providers/">How we verify partners</ArrowLink>
            </div>
            {!leadsConfigured && (
            <div className="mt-8 border-l-4 border-ochre bg-sand p-4 text-sm">
              <p className="font-semibold">Before launch</p>
              <p className="mt-1">Registrations are validated but not yet stored until our database is connected. You&apos;ll be told plainly when you submit.</p>
            </div>
            )}
          </aside>
          <div>
            <PartnerRegistrationForm percent={commission.percent} />
          </div>
        </Container>
      </section>
    </>
  );
}
