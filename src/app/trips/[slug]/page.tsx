import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingView } from "@/components/ListingView";
import { sampleListing, sampleListings } from "@/content/samples";
import { utilityMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return sampleListings.filter((l) => l.kind === "trip").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/trips/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = sampleListing("trip", slug);
  if (!l) return {};
  // SAMPLE template: always noindex, never in the sitemap.
  return utilityMetadata(l.title, l.summary, `/trips/${slug}/`, false);
}

export default async function Page({ params }: PageProps<"/trips/[slug]">) {
  const { slug } = await params;
  const l = sampleListing("trip", slug);
  if (!l) notFound();
  return <ListingView listing={l} />;
}
