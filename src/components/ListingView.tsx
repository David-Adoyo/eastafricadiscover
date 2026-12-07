import Link from "next/link";
import type { SampleListing } from "@/content/samples";
import { sampleProvider } from "@/content/samples";
import { Landscape } from "./Landscape";
import { ArrowLink, Container, SampleBanner } from "./ui";

const STATUS_STYLE = {
  Included: "bg-acacia text-ivory",
  Excluded: "bg-charcoal/10 text-charcoal",
  Optional: "bg-sand-deep text-charcoal",
} as const;

/** Trip / experience template. Renders SAMPLE data only — no JSON-LD, noindex. */
export function ListingView({ listing }: { listing: SampleListing }) {
  const provider = sampleProvider(listing.providerSlug);
  const enquire = `/design-my-trip/?journey=${listing.slug}`;
  return (
    <>
      <div className="pt-20">
        <SampleBanner />
      </div>
      <section className="relative isolate overflow-hidden bg-charcoal pt-16 pb-14 text-ivory">
        <Landscape variant={listing.landscape} className="absolute inset-0 -z-10 h-full w-full opacity-75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal to-charcoal/30" />
        <Container>
          <p className="eyebrow text-ivory/80">{listing.kind === "trip" ? "Trip" : "Experience"} · {listing.duration}</p>
          <h1 className="display mt-4 max-w-4xl text-5xl sm:text-6xl">{listing.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ivory/85">{listing.summary}</p>
          {provider && (
            <p className="mt-6 text-sm">
              Offered by{" "}
              <Link href={`/experts/${provider.slug}/`} className="underline underline-offset-4">
                {provider.name}
              </Link>
            </p>
          )}
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container className="grid gap-14 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-14">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {[
                ["Duration", listing.duration],
                ["Group size", listing.groupSize],
                ["Fitness", listing.fitness],
                ["Minimum age", listing.minAge],
              ].map(([k, v]) => (
                <div key={k} className="bg-ivory p-4">
                  <dt className="eyebrow text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            {listing.days && (
              <div>
                <h2 className="display text-3xl">Itinerary</h2>
                <ol className="mt-6 divide-y divide-line border-y border-line">
                  {listing.days.map((d) => (
                    <li key={d.day} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                      <span className="eyebrow text-ochre-deep">{d.day}</span>
                      <div>
                        <p className="font-semibold">{d.title}</p>
                        <p className="mt-1 text-ink-soft">{d.text}</p>
                        {d.stay && <p className="mt-1 text-sm">Stay: {d.stay}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {listing.meetingPoint && (
              <div>
                <h2 className="display text-3xl">Meeting point</h2>
                <p className="mt-3">{listing.meetingPoint}</p>
              </div>
            )}

            <div>
              <h2 className="display text-3xl">What&apos;s included</h2>
              <p className="mt-2 text-sm text-ink-soft">Every listing uses the same inclusion matrix so you can compare like for like.</p>
              <table className="mt-6 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-charcoal">
                    <th className="py-2 pr-4 font-semibold">Item</th>
                    <th className="py-2 pr-4 font-semibold">Status</th>
                    <th className="py-2 font-semibold">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {listing.inclusions.map((r) => (
                    <tr key={r.item} className="border-b border-line">
                      <td className="py-3 pr-4">{r.item}</td>
                      <td className="py-3 pr-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[r.status]}`}>{r.status}</span>
                      </td>
                      <td className="py-3 text-ink-soft">{r.note ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="display text-2xl">Cancellation</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5">{listing.cancellation.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
              <div>
                <h2 className="display text-2xl">What to bring</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5">{listing.whatToBring.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-sand p-6">
              <p className="eyebrow text-ink-soft">Price</p>
              <p className="display mt-2 text-3xl">On request</p>
              <p className="mt-1 text-xs text-ink-soft">{listing.priceFrom.basis}</p>
              <p className="mt-3 text-xs text-ink-soft">
                Prices are set by the provider. Our commission is paid by the provider and is never added to what you pay.
              </p>
              <p className="mt-5 text-sm">
                <span className="font-semibold">Booking:</span> {listing.bookingMethod}
              </p>
              <p className="mt-2 text-sm text-ink-soft">Bookings and payments are not yet enabled. Requests go to the trip-design team.</p>
              <Link href={enquire} className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-charcoal px-6 text-sm font-semibold text-ivory hover:bg-acacia">
                Enquire about this {listing.kind}
              </Link>
            </div>
            <div className="mt-6 text-sm">
              <ArrowLink href="/about/how-we-vet-providers/">How we vet providers</ArrowLink>
            </div>
          </aside>
        </Container>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 p-3 backdrop-blur lg:hidden">
        <Link href={enquire} className="flex min-h-11 items-center justify-center rounded-full bg-charcoal text-sm font-semibold text-ivory">
          Enquire · price on request
        </Link>
      </div>
    </>
  );
}
