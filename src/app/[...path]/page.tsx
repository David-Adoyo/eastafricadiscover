import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/ContentPageView";
import { allPages, getPage } from "@/content/registry";
import { contentMetadata } from "@/lib/seo";

/**
 * Catch-all renderer for every structured editorial record (markets,
 * destinations, hubs, guides, travel info, celebrate, about). Static
 * routes such as /design-my-trip/ take precedence over this segment.
 */
export function generateStaticParams() {
  return allPages.map((p) => ({ path: p.path.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: PageProps<"/[...path]">): Promise<Metadata> {
  const { path } = await params;
  const page = getPage(path.join("/"));
  return page ? contentMetadata(page) : {};
}

export default async function Page({ params }: PageProps<"/[...path]">) {
  const { path } = await params;
  const page = getPage(path.join("/"));
  if (!page) notFound();
  return <ContentPageView page={page} />;
}
