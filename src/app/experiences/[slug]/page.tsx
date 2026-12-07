import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingView } from "@/components/ListingView";
import { sampleListing, sampleListings } from "@/content/samples";
import { utilityMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return sampleListings.filter((l) => l.kind === "experience").map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experiences/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = sampleListing("experience", slug);
  if (!l) return {};
  // SAMPLE template: always noindex, never in the sitemap.
  return utilityMetadata(l.title, l.summary, `/experiences/${slug}/`, false);
}

export default async function Page({ params }: PageProps<"/experiences/[slug]">) {
  const { slug } = await params;
  const l = sampleListing("experience", slug);
  if (!l) notFound();
  return <ListingView listing={l} />;
}
