import type { ContentPage } from "./types";

type Draft = Omit<ContentPage, "editorial" | "licensedImages" | "schemaType" | "sources"> &
  Partial<Pick<ContentPage, "editorial" | "licensedImages" | "schemaType" | "sources">>;

/** Fill editorial defaults. Nothing is signed off until a named editor does so. */
export function page(d: Draft): ContentPage {
  return {
    schemaType: "Article",
    sources: [],
    licensedImages: 0,
    editorial: { owner: null, lastVerified: null, signedOff: false, firstHand: false },
    ...d,
  };
}
