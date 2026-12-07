import { assertNoSample } from "@/lib/seo";

export function JsonLd({ data }: { data: Record<string, unknown>[] }) {
  const safe = assertNoSample(data);
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(safe.length === 1 ? safe[0] : safe).replace(/</g, "\\u003c") }}
    />
  );
}
