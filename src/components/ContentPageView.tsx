import type { ContentPage } from "@/content/types";
import { pageLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { AtAGlance, BlockView, CtaBand, Faqs, PageHero, Related, Sources } from "./page-parts";
import { Container } from "./ui";

export function ContentPageView({ page }: { page: ContentPage }) {
  const toc = page.blocks.filter((b) => "heading" in b && b.heading && b.id) as { id: string; heading: string }[];
  return (
    <>
      <JsonLd data={pageLd(page)} />
      <PageHero page={page} />

      {page.atAGlance && (
        <Container className="pb-16 lg:pb-24">
          <h2 className="sr-only">At a glance</h2>
          <AtAGlance items={page.atAGlance} />
        </Container>
      )}

      {toc.length > 3 && (
        <Container className="pb-12">
          <nav aria-label="On this page" className="flex flex-wrap gap-2 text-sm">
            <span className="eyebrow mr-2 self-center text-ink-soft">On this page</span>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="rounded-full border border-line px-4 py-2 hover:border-charcoal">
                {t.heading}
              </a>
            ))}
          </nav>
        </Container>
      )}

      <div className="space-y-24 pb-24 lg:space-y-32 lg:pb-32">
        {page.blocks.map((b, i) => (
          <Container key={i}>
            <BlockView block={b} />
          </Container>
        ))}
        {page.faqs?.length ? (
          <Container>
            <Faqs faqs={page.faqs} />
          </Container>
        ) : null}
        {page.related?.length ? (
          <Container>
            <Related paths={page.related} />
          </Container>
        ) : null}
        <Container>
          <Sources page={page} />
        </Container>
      </div>

      {page.cta && <CtaBand cta={page.cta} />}
    </>
  );
}
