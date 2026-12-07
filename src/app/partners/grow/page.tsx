import type { Metadata } from "next";
import { Landscape } from "@/components/Landscape";
import { PartnerNav } from "@/components/PartnerNav";
import { UtilityHero } from "@/components/UtilityHero";
import { Button, Container } from "@/components/ui";
import { tokenValue } from "@/config/site";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata(
  "Grow With Us — How Partners Win More Bookings",
  "Practical ways safari companies and guides grow on the platform: complete profiles, verification badges, fast responses, verified reviews, expert content, seasonal campaigns and collaborations.",
  "/partners/grow/",
  true,
);

type Play = { title: string; text: string };
const CHAPTERS: { n: string; title: string; emphasis: string; intro: string; landscape: "savannah" | "river" | "lake" | "forest" | "ocean" | "mountain"; plays: Play[] }[] = [
  {
    n: "01",
    title: "Get found",
    emphasis: "found",
    intro: "Search and matching favour complete, accurate, verified profiles. These are the foundations.",
    landscape: "savannah",
    plays: [
      { title: "Complete your profile to 100%", text: "Story, team, guides, vehicles or rooms, languages, regions and specialisms. Your dashboard shows exactly what's missing." },
      { title: "Earn every verification badge", text: "Licence, insurance, vehicle, guide-credential and safety badges are shown with dates. Renew before expiry to keep them." },
      { title: "Use your own, real photography", text: "Your guides, vehicles, camps and real sightings. Licensed images you own build more trust than stock." },
      { title: "List several packages at different price points", text: "A short taster, a classic itinerary and a premium option help you match more briefs." },
      { title: "Itemise inclusions honestly", text: "Complete inclusion matrices compare well and reduce back-and-forth. Separate government fees so travellers see exactly what's what." },
      { title: "Keep seasons and availability current", text: "Stale availability loses matches. Update seasonal prices well ahead of peak months." },
    ],
  },
  {
    n: "02",
    title: "Win the enquiry",
    emphasis: "Win",
    intro: "Most travellers decide on the first thoughtful, well-priced proposal they receive.",
    landscape: "river",
    plays: [
      { title: "Respond quickly", text: "Your median response time is shown on your profile and used in matching. Turn on mobile notifications." },
      { title: "Tailor, don't paste", text: "Reference the traveller's dates, group and interests. Explain why your route suits them — and when it doesn't." },
      { title: "Offer a clear choice", text: "Two or three options with an itemised breakdown convert better than one take-it-or-leave-it quote." },
      { title: "Be candid about suitability", text: "Minimum ages, fitness, road times and rainy-season trade-offs. Honest expectations lead to better reviews." },
    ],
  },
  {
    n: "03",
    title: "Earn trust",
    emphasis: "trust",
    intro: "Trust compounds: every good trip makes the next booking easier.",
    landscape: "lake",
    plays: [
      { title: "Collect verified reviews", text: "Only travellers with a completed booking can review — so every review counts. Ask every guest at the end of their trip." },
      { title: "Reply to every review", text: "Thank people, address problems calmly and specifically. Future travellers read the replies." },
      { title: "Show your responsible-travel credentials", text: "Community partnerships, conservancy fees paid, vehicle limits, staff training — documented and verified." },
      { title: "Publish your safety practice", text: "First aid, emergency procedures, vehicle maintenance and activity risk assessments, especially for trekking and water activities." },
    ],
  },
  {
    n: "04",
    title: "Grow through our content",
    emphasis: "content",
    intro: "Our destination guides and journeys are where travellers start. Partners can be part of them — on merit.",
    landscape: "mountain",
    plays: [
      { title: "Contribute first-hand expertise", text: "Share field knowledge for our guides. After editorial review you're credited as a contributing expert, with a link to your profile." },
      { title: "Be matched to journey frameworks", text: "Our journeys (Classic Kenya, Northern Circuit, Gorillas & Big Five…) are routed to verified partners who operate them well." },
      { title: "Join seasonal campaigns", text: "Great Migration, gorilla-permit windows, festive and honeymoon seasons — we feature eligible partners in campaigns and newsletters." },
      { title: "Create celebration packages", text: "Honeymoons, proposals, milestone birthdays and family reunions are growing niches with dedicated pages." },
    ],
  },
  {
    n: "05",
    title: "Collaborate",
    emphasis: "Collaborate",
    intro: "Many of the best trips cross borders and specialisms. Work with other verified partners.",
    landscape: "ocean",
    plays: [
      { title: "Build multi-country itineraries", text: "Safari plus Zanzibar, gorillas plus Big Five — partner with verified operators in other markets for combined proposals." },
      { title: "Refer other good operators", text: "Know a licensed guide or camp that fits our standards? Refer them; a stronger network brings more travellers for everyone." },
      { title: "Co-host experiences", text: "Community visits, conservation days and photography workshops with local organisations make your packages stand out." },
    ],
  },
  {
    n: "06",
    title: "Learn & scale",
    emphasis: "scale",
    intro: "Tools and know-how to run a stronger tourism business.",
    landscape: "forest",
    plays: [
      { title: "Partner academy", text: "Short guides and webinars on pricing, photography, writing itineraries, responding to enquiries and international marketing." },
      { title: "Performance insights", text: "Profile views, enquiry conversion, response time and review trends in your dashboard." },
      { title: "Team access", text: "Add reservations staff and guides to manage enquiries and bookings together." },
      { title: "Optional paid plans", text: "Extra tools and clearly labelled promotional placements. Always optional; rankings are never sold." },
    ],
  },
];

export default function GrowPage() {
  const growth = tokenValue("PLAN_GROWTH_PRICE");
  const premium = tokenValue("PLAN_PREMIUM_PRICE");
  return (
    <>
      <UtilityHero
        eyebrow="Grow with us"
        title="Practical ways to win more bookings."
        emphasis="more"
        standfirst="A playbook for safari companies and guides — what our matching rewards, and the tools to grow through the platform and the site."
        landscape="mountain"
      />
      <PartnerNav current="/partners/grow/" />

      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="rounded-2xl border border-line bg-sand p-6 sm:p-8">
            <h2 className="display text-3xl">How ranking works</h2>
            <p className="mt-3 max-w-3xl text-ink-soft">
              Results are ordered by relevance to the traveller&apos;s brief, then by verification status, responsiveness, verified reviews and profile completeness. Paid placements are always labelled
              &ldquo;Sponsored&rdquo; and never change the organic order.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {["Relevance", "Verification", "Response time", "Verified reviews", "Profile completeness", "Up-to-date availability"].map((t) => (
                <li key={t} className="rounded-full border border-charcoal/30 px-4 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {CHAPTERS.map((c, i) => (
        <section key={c.n} className={i % 2 ? "bg-sand py-16 sm:py-24" : "bg-ivory py-16 sm:py-24"}>
          <Container className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="display text-6xl text-ochre-deep">{c.n}</p>
              <h2 className="display mt-2 text-4xl sm:text-5xl">{c.title.split(" ").map((w, j) => (w === c.emphasis ? <em key={j}>{w} </em> : `${w} `))}</h2>
              <p className="mt-4 text-ink-soft">{c.intro}</p>
              <Landscape variant={c.landscape} sizes="(min-width: 1024px) 30vw, 100vw" className="mt-8 hidden aspect-[4/5] w-full rounded-2xl lg:block" />
            </div>
            <ul className="grid gap-px self-start overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {c.plays.map((p) => (
                <li key={p.title} className={i % 2 ? "bg-sand p-6" : "bg-ivory p-6"}>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-2 text-sm text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <h2 className="display text-4xl sm:text-5xl">
            Partner <em>plans</em>
          </h2>
          <p className="mt-3 text-ink-soft">Every plan pays the same commission on bookings. Paid plans add tools, never ranking.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              { name: "Essential", price: "Free", items: ["Profile and unlimited packages", "Verification badges", "Matched enquiries and bookings", "Reviews from completed trips", "Payout statements"] },
              { name: "Growth", price: growth ? `${growth} / month` : "Price to be announced", items: ["Everything in Essential", "Performance insights", "Team access", "Seasonal campaign eligibility", "Partner academy"] },
              { name: "Premium", price: premium ? `${premium} / month` : "Price to be announced", items: ["Everything in Growth", "Labelled sponsored placements", "Featured in journey frameworks you operate", "Priority partner support"] },
            ].map((plan, i) => (
              <div key={plan.name} className={`rounded-2xl p-6 sm:p-8 ${i === 1 ? "bg-charcoal text-ivory" : "border border-line"}`}>
                <p className="eyebrow opacity-75">{plan.name}</p>
                <p className="display mt-3 text-3xl">{plan.price}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {plan.items.map((it) => (
                    <li key={it}>✓ {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-soft">Paid plans are not yet available. Features and prices will be confirmed before launch.</p>
        </Container>
      </section>

      <section className="bg-acacia py-16 text-ivory sm:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="display text-4xl sm:text-5xl">
            Start <em>growing</em> today
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button href="/partners/register/" variant="light">
              Register free
            </Button>
            <Button href="/partners/dashboard-preview/" variant="outline">
              See the dashboard
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
