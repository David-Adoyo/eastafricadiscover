# Design reference

Structure and interaction patterns were studied from Mammut Local Adventure (localadventure.mammut.com/en/adventure) via Firecrawl. **Only patterns were adopted**: no logo, copy, imagery, colours, typefaces or brand assets were copied.

| Pattern observed | Our implementation |
|---|---|
| Full-bleed cover with oversized serif headline and inline search | Home hero: parallax photo, `RevealHeading` H1, GET search form → `/design-my-trip/` |
| Word-by-word slide-up headings with italic emphasis | `RevealHeading` (IntersectionObserver; text always in DOM; reduced-motion safe) |
| Layered parallax scenery | `ParallaxScene` sets `--scroll`; layers use `--depth` |
| Offset two-column numbered story cards opening a full-screen story | `Mosaic` + `<dialog>` story overlay |
| "Now it's your turn" staggered tile band with counters | `TurnBand` (counters computed from real data) |
| Three-card raised-centre feature | `Triptych` |
| Lowercase nav, pill CTA, mega menu | `SiteHeader` |
| Big tagline footer with arrow-link columns | `SiteFooter` |

Palette (masterplan): sand #EDE6DA, ivory #FAF7F2, charcoal #1E1C1A, acacia #2F4A3A, teal #1F5560, ochre #B9672F (+ ochre-deep #94501F for text contrast).

Typography: DM Serif Display (headings, italic emphasis) + DM Sans (body, UI, page intros), chosen by the owner.
