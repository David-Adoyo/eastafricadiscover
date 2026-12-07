import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient, type SearchDoc } from "@/components/SearchClient";
import { Container } from "@/components/ui";
import { allPages } from "@/content/registry";
import { utilityMetadata } from "@/lib/seo";

export const metadata: Metadata = utilityMetadata("Search", "Search destinations, safaris, guides and travel information.", "/search/");

export default function SearchPage() {
  const docs: SearchDoc[] = allPages.map((p) => ({
    path: p.path,
    title: p.shortTitle ?? p.title,
    text: `${p.standfirst} ${p.primaryKeyword ?? ""}`,
    kind: p.kind.replace("-", " "),
  }));
  return (
    <section className="bg-ivory pt-36 pb-24 sm:pt-44">
      <Container className="max-w-4xl">
        <h1 className="display text-5xl sm:text-6xl">
          <em>Search</em>
        </h1>
        <div className="mt-10">
          <Suspense fallback={null}>
            <SearchClient docs={docs} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
