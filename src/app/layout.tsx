import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/source-sans-3/wght.css";
import "@fontsource-variable/source-sans-3/wght-italic.css";
import "./globals.css";
import { site } from "@/config/site";
import { pagesByMarket } from "@/content/registry";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { organizationLd, websiteLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.promise,
  robots: site.indexingEnabled ? undefined : { index: false, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};

const MARKET_LABELS = { kenya: "Kenya", tanzania: "Tanzania", zanzibar: "Zanzibar", uganda: "Uganda", rwanda: "Rwanda" } as const;

const mega = (Object.keys(MARKET_LABELS) as (keyof typeof MARKET_LABELS)[]).map((m) => ({
  title: MARKET_LABELS[m],
  href: `/${m}/`,
  links: pagesByMarket(m)
    .slice(0, 7)
    .map((p) => ({ href: p.path, label: p.shortTitle ?? p.title })),
}));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>{`.reveal-word>span{transform:none!important}`}</style>
        </noscript>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <SiteHeader brand={site.name} mega={mega} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
