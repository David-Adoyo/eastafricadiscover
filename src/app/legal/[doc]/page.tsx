import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { site } from "@/config/site";
import { utilityMetadata } from "@/lib/seo";

const DOCS = {
  terms: {
    title: "Terms of Use",
    points: [
      "Who operates this site, the legal entity and registered address ({{COMPANY_LEGAL_NAME}}).",
      "Our role as a marketplace: contracts for travel services are between you and the provider unless stated otherwise.",
      "How quotes, deposits, balances and refunds work (sandbox only until payments go live).",
      "Provider obligations, licences and liability.",
      "Reviews, user content and acceptable use.",
      "Governing law and dispute resolution.",
    ],
  },
  privacy: {
    title: "Privacy Notice",
    points: [
      "Data controller and contact ({{COMPANY_LEGAL_NAME}}, {{SUPPORT_EMAIL}}).",
      "What we collect: trip briefs, contact details, partner applications, newsletter sign-ups.",
      "Why: to match your brief with a trip designer and up to three providers, with your consent.",
      "Who we share with, international transfers and safeguards (UK GDPR, Kenya Data Protection Act 2019 and other applicable laws).",
      "How long we keep data and how to exercise your rights.",
    ],
  },
  cookies: {
    title: "Cookie Notice",
    points: [
      "This preview sets no analytics or advertising cookies.",
      "Any future cookies will be listed here, by name, purpose and duration, with a consent choice before non-essential cookies are set.",
    ],
  },
} as const;

type Doc = keyof typeof DOCS;

export function generateStaticParams() {
  return Object.keys(DOCS).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  const d = DOCS[doc as Doc];
  return d ? utilityMetadata(d.title, `${d.title} for ${site.name}.`, `/legal/${doc}/`) : {};
}

export default async function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  const { doc } = await params;
  const d = DOCS[doc as Doc];
  if (!d) notFound();
  return (
    <section className="bg-ivory pt-36 pb-24 sm:pt-44">
      <Container className="max-w-3xl">
        <p className="eyebrow text-ink-soft">Legal</p>
        <h1 className="display mt-3 text-5xl">{d.title}</h1>
        <div className="mt-8 border-l-4 border-ochre bg-sand p-5">
          <p className="font-semibold">Draft outline — awaiting counsel review</p>
          <p className="mt-1 text-sm">
            This document has not been written or approved by a lawyer and is not in force. It lists what the final version will cover. Placeholders in braces are
            unconfirmed.
          </p>
        </div>
        <ul className="prose-ea mt-8 list-disc pl-5">
          {d.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
