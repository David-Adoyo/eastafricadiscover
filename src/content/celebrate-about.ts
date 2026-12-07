import { SRC } from "./destinations/build";
import { page } from "./helpers";
import type { ContentPage } from "./types";

const BRIEF_FIELDS = {
  type: "bullets" as const,
  heading: "What we'll ask in your celebration brief",
  items: [
    "Occasion, preferred destinations and date flexibility",
    "Guest numbers and ages",
    "Budget range and accommodation style",
    "Styling, catering, photography or film, music",
    "Transport, activities and any accessibility or dietary needs",
  ],
};

const NOT_ORGANISER = {
  type: "callout" as const,
  tone: "info" as const,
  title: "Who organises your celebration",
  body: "Your celebration is planned and delivered by a verified local professional under their own contract with you. We help you find them, compare proposals and pay securely; we are not the event organiser unless we have contracted to be.",
};

const celebrate = (slug: string, title: string, emphasis: string, metaTitle: string, metaDescription: string, standfirst: string, ideas: { title: string; text: string; href?: string }[], kw: string) =>
  page({
    path: `/celebrate/${slug}/`,
    kind: "celebrate",
    title,
    emphasis,
    eyebrow: "Celebrate",
    metaTitle,
    metaDescription,
    primaryKeyword: kw,
    standfirst,
    landscape: "ocean",
    blocks: [
      { type: "list", heading: "Ideas we love", items: ideas, numbered: true },
      BRIEF_FIELDS,
      NOT_ORGANISER,
    ],
    related: ["/celebrate/", "/safaris/honeymoon/", "/zanzibar/where-to-stay/"],
    cta: { label: "Share your celebration brief", href: `/design-my-trip/?occasion=${slug}`, text: "We'll route it to up to three verified celebration specialists." },
    sources: [SRC.zct, SRC.magicalKenya, SRC.visitRwanda],
    priority: "P2",
  });

export const celebratePages: ContentPage[] = [
  page({
    path: "/celebrate/",
    kind: "index",
    title: "Celebrate in East Africa",
    emphasis: "Celebrate",
    eyebrow: "Honeymoons · proposals · milestones",
    metaTitle: "Celebrate in East Africa: Honeymoons, Proposals & Weddings",
    metaDescription: "Honeymoons, proposals, vow renewals, milestone birthdays, family reunions and intimate weddings in Kenya, Tanzania, Zanzibar, Uganda and Rwanda.",
    primaryKeyword: "celebrations in east africa",
    standfirst:
      "From a proposal beneath an acacia at sunset to a family reunion in a private safari house, East Africa is made for moments that matter. Share a brief and we'll connect you with verified celebration specialists who know how to make it personal.",
    landscape: "ocean",
    blocks: [
      {
        type: "mosaic",
        heading: "Ways to celebrate",
        emphasis: "celebrate",
        items: [
          { title: "Honeymoons", text: "Bush and beach, designed for two.", href: "/celebrate/honeymoons/", landscape: "ocean", label: "01" },
          { title: "Proposals", text: "Private moments, perfectly staged.", href: "/celebrate/proposals/", landscape: "savannah", label: "02" },
          { title: "Intimate weddings", text: "Small destination weddings with local specialists.", href: "/celebrate/weddings/", landscape: "lake", label: "03" },
          { title: "Milestones", text: "Birthdays, anniversaries and vow renewals.", href: "/celebrate/milestones/", landscape: "mountain", label: "04" },
          { title: "Family reunions", text: "Private houses and multi-generational journeys.", href: "/celebrate/family-reunions/", landscape: "river", label: "05" },
        ],
      },
      NOT_ORGANISER,
    ],
    related: ["/safaris/honeymoon/", "/zanzibar/"],
    cta: { label: "Share your brief", href: "/design-my-trip/?occasion=celebration", text: "Tell us what you're celebrating." },
    schemaType: "CollectionPage",
    sources: [SRC.zct, SRC.magicalKenya],
    priority: "P1",
  }),
  celebrate(
    "honeymoons",
    "Honeymoons in East Africa",
    "Honeymoons",
    "Safari Honeymoons: Kenya, Tanzania & Zanzibar",
    "Plan a safari honeymoon in East Africa — intimate camps in the Mara or Serengeti, then Zanzibar, Diani or Lamu — with verified specialists.",
    "The classic East African honeymoon combines a few nights at an intimate safari camp with a week on the Indian Ocean. Gorillas in Rwanda make a memorable addition for adventurous couples.",
    [
      { title: "Mara conservancy and Zanzibar", text: "Low-density game viewing, then a quiet coast.", href: "/zanzibar/where-to-stay/" },
      { title: "Serengeti and Stone Town", text: "Migration season plus culture and sunsets.", href: "/tanzania/serengeti/" },
      { title: "Gorillas and Lake Kivu", text: "Adventure followed by slow lakeside days.", href: "/rwanda/volcanoes-national-park/" },
      { title: "Laikipia and Lamu", text: "Walking safaris, then dhows and Swahili architecture.", href: "/kenya/lamu/" },
    ],
    "safari honeymoon",
  ),
  celebrate(
    "proposals",
    "Proposals",
    "Proposals",
    "Safari Proposals: Plan the Perfect Moment in East Africa",
    "Plan a proposal on safari or on the beach in East Africa, with verified local specialists who handle the details discreetly.",
    "A proposal on safari can be as simple as a private sundowner or as elaborate as a balloon-flight surprise. A good local specialist handles the logistics discreetly — including weather plan B.",
    [
      { title: "Private sundowner", text: "A hilltop or riverbank set up just for two." },
      { title: "Bush dinner", text: "Lanterns, a private chef and a starlit sky." },
      { title: "Dhow at sunset", text: "On Zanzibar or Lamu." },
    ],
    "safari proposal",
  ),
  celebrate(
    "weddings",
    "Intimate Destination Weddings",
    "Weddings",
    "Destination Weddings in East Africa: Intimate & Local",
    "Plan an intimate destination wedding (up to around 60 guests) in Kenya, Tanzania, Zanzibar or Rwanda with verified local wedding specialists.",
    "We focus on intimate weddings — up to around 60 guests — on beaches, in private conservancies and in lakeside settings. Legal requirements for marriage differ by country; your specialist will explain whether a legal ceremony is possible or whether a symbolic ceremony is better.",
    [
      { title: "Beach ceremony", text: "Zanzibar, Diani or Lamu." },
      { title: "Conservancy ceremony", text: "A private setting with wildlife on the horizon." },
      { title: "Lake Kivu or Naivasha", text: "Lakeside venues with space for family." },
    ],
    "destination wedding kenya",
  ),
  celebrate(
    "milestones",
    "Milestone Birthdays and Anniversaries",
    "Milestone",
    "Milestone Birthdays & Vow Renewals on Safari",
    "Mark a milestone birthday, anniversary or vow renewal on safari or on the coast with verified East African specialists.",
    "Milestones deserve something unforgettable: a Kilimanjaro summit, a gorilla trek or a private house with everyone you love.",
    [
      { title: "Kilimanjaro for a big birthday", text: "Summit day as the celebration.", href: "/kilimanjaro/" },
      { title: "Vow renewal at sunset", text: "On a beach or a conservancy hilltop." },
      { title: "Gorillas for a bucket-list year", text: "An hour you'll never forget.", href: "/gorilla-trekking/" },
    ],
    "anniversary safari",
  ),
  celebrate(
    "family-reunions",
    "Family Reunions and Group Journeys",
    "Family",
    "Family Reunion Safaris & Multi-Generational Trips",
    "Plan a family reunion or multi-generational safari with private houses, private vehicles and flexible days — from verified East African specialists.",
    "Private safari houses with their own guide, vehicle and chef work beautifully for multi-generational groups, combined with a beach villa afterwards.",
    [
      { title: "Private safari house", text: "Exclusive use, flexible meals and activities." },
      { title: "Laikipia for all ages", text: "Walking, riding and rhinos.", href: "/kenya/laikipia/" },
      { title: "Beach villa finale", text: "Space for everyone on the coast.", href: "/beach-holidays/" },
    ],
    "family reunion safari",
  ),
];

const ABOUT_SOURCES = [SRC.magicalKenya];

export const aboutPages: ContentPage[] = [
  page({
    path: "/about/",
    kind: "about",
    title: "About Us",
    emphasis: "About",
    eyebrow: "Who we are",
    metaTitle: "About Us: A Curated East African Travel Marketplace",
    metaDescription: "We connect discerning travellers with vetted local safari and experience providers across Kenya, Tanzania, Zanzibar, Uganda and Rwanda — with transparent pricing.",
    standfirst:
      "We are a curated travel marketplace for Kenya, Tanzania, Zanzibar, Uganda and Rwanda. We help travellers find vetted local experts, compare transparent proposals and book with clear terms — and we help great local providers reach the travellers who value them.",
    landscape: "savannah",
    blocks: [
      { type: "list", heading: "What we stand for", numbered: true, items: [
        { title: "Curation over volume", text: "Every provider is reviewed by a person before they go live.", href: "/about/how-we-vet-providers/" },
        { title: "All-in price clarity", text: "Park fees, permits and government charges always shown." },
        { title: "Human trip designers", text: "A named person handles every bespoke request." },
        { title: "Honest editorial", text: "Facts are sourced and dated; we don't fabricate.", href: "/about/editorial-standards/" },
        { title: "Transparent business model", text: "How we earn money is public.", href: "/about/how-we-make-money/" },
        { title: "Respect", text: "Conservation and community benefit are part of quality.", href: "/about/responsible-travel/" },
      ] },
      { type: "callout", tone: "info", title: "Company details", body: "Registered company details, licences and office address will be published here once confirmed. We do not display a licence number until it has been issued." },
    ],
    schemaType: "AboutPage",
    sources: ABOUT_SOURCES,
  }),
  page({
    path: "/about/how-we-vet-providers/",
    kind: "about",
    title: "How We Vet Providers",
    emphasis: "Vet",
    eyebrow: "Trust",
    metaTitle: "How We Vet Providers: Our Verification Checks Explained",
    metaDescription: "The exact checks we carry out before a safari or experience provider goes live — licences, insurance, vehicles, guides, safety — and their limits.",
    standfirst:
      "A provider can only be marked verified after specific, dated checks — never from an email or phone confirmation alone. Each check expires and is renewed. Verification reduces risk but is not a guarantee of safety or service quality.",
    landscape: "savannah",
    blocks: [
      {
        type: "table",
        heading: "The checks",
        caption: "Provider verification checks",
        columns: ["Check", "What we look at"],
        rows: [
          ["Profile complete", "Business information, contacts, operating areas"],
          ["Identity", "Identity of the principal(s)"],
          ["Business registration", "Registration in each market of operation"],
          ["Tourism licence", "Licence from the relevant authority per market (e.g. TRA in Kenya)"],
          ["Association membership", "Where required or relevant (e.g. Kenya — see licensing note)"],
          ["Insurance", "Public liability and professional indemnity"],
          ["Vehicle documents", "Registration, inspection and insurance where relevant"],
          ["Guide credentials", "Guide qualifications and training records"],
          ["Safety documentation", "Emergency procedures, first aid, activity risk assessments"],
          ["References", "Trade and client references"],
          ["Verified reviews", "Computed only from completed bookings on this platform"],
        ],
      },
      { type: "facts", heading: "Kenya licensing note", factIds: ["ke-tra-licensing"] },
      { type: "bullets", heading: "High-risk activities need enhanced checks", items: ["Mountain trekking", "Diving and water sports", "Walking safaris", "Primate trekking", "Balloon flights", "Remote expeditions"] },
      { type: "bullets", heading: "What we don't allow", items: ["Captive-wildlife interactions or cub petting", "Unregulated dolphin chasing", "Orphanage tourism", "Unqualified individuals selling regulated or high-risk activities"] },
    ],
    schemaType: "AboutPage",
    sources: [{ label: "Tourism Regulatory Authority", url: "https://www.tra.go.ke/", kind: "official" }],
  }),
  page({
    path: "/about/editorial-standards/",
    kind: "about",
    title: "Editorial Standards",
    emphasis: "Editorial",
    eyebrow: "Trust",
    metaTitle: "Editorial Standards: How We Research, Source and Update",
    metaDescription: "How we research and fact-check our travel content: sourcing rules, freshness windows, corrections, AI-assistance disclosure and editorial independence.",
    standfirst:
      "Our editorial content is written for travellers, not search engines. Every fee, rule or date is tied to a source and a last-checked date. Pages are only opened to search engines once a named editor has verified and signed them off.",
    landscape: "city",
    blocks: [
      { type: "list", heading: "Our rules", numbered: true, items: [
        { title: "Sources", text: "At least two official or authoritative sources for every factual page; government portals for entry rules." },
        { title: "Freshness", text: "Travel-info rechecked every 30 days, fees every 90 days, destination pages every 180 days." },
        { title: "No fabrication", text: "No invented prices, reviews, statistics, credentials or safety ratings. Where we don't know, we say so." },
        { title: "AI assistance", text: "AI may help draft; a human editor fact-checks and approves before publication." },
        { title: "Independence", text: "Providers cannot pay for editorial coverage. Sponsored placements are always labelled." },
        { title: "Corrections", text: "Significant corrections are noted on the page with a 'what changed' line." },
      ] },
      { type: "callout", tone: "info", title: "Current status", body: "This site is in pre-launch. Pages are drafted and awaiting named editor sign-off, so they are not yet open to search engines." },
    ],
    schemaType: "AboutPage",
    sources: ABOUT_SOURCES,
  }),
  page({
    path: "/about/how-we-make-money/",
    kind: "about",
    title: "How We Make Money",
    emphasis: "Money",
    eyebrow: "Trust",
    metaTitle: "How We Make Money: Commission, Fees and Sponsored Labels",
    metaDescription: "Our business model in plain English: commission on completed bookings, no commission on government charges, optional provider plans and labelled sponsorship.",
    standfirst:
      "We earn a commission from providers on completed bookings made through us. We do not take commission on pass-through government charges such as park fees, permits and mandatory insurance. Sponsored placements are always labelled, and rankings are never sold.",
    landscape: "savannah",
    blocks: [
      { type: "bullets", heading: "Where our revenue comes from", items: [
        "A flat 12% commission paid by providers on confirmed, platform-attributed bookings — calculated on the provider's stated price, excluding government fees, and never added to what you pay",
        "Optional provider subscription plans for extra tools",
        "Clearly labelled sponsored placements",
        "An optional bespoke design fee, credited against your booking (if introduced, always shown up front)",
      ] },
      { type: "bullets", heading: "What we never do", items: ["Mark up park fees, permits or government insurance", "Hide fees until checkout", "Sell rankings or disguise advertising as editorial"] },
      { type: "callout", tone: "info", title: "For partners", body: "Full commission and payout terms for safari companies and guides are published on our partner pages at /partners/commission/." },
    ],
    schemaType: "AboutPage",
    sources: ABOUT_SOURCES,
  }),
  page({
    path: "/about/responsible-travel/",
    kind: "about",
    title: "Responsible Travel",
    emphasis: "Responsible",
    eyebrow: "Trust",
    metaTitle: "Responsible Travel: Conservation, Community & Wildlife Welfare",
    metaDescription: "Our responsible-travel principles: conservation fees as quality, community benefit, primate and marine wildlife rules, prohibited activities and cultural respect.",
    standfirst:
      "In East Africa, tourism pays for conservation. Park fees, conservancy fees and permits fund rangers, research and communities. We present them as part of quality, not as fine print, and we only work with providers who share that view.",
    landscape: "forest",
    blocks: [
      { type: "list", heading: "Our principles", numbered: true, items: [
        { title: "Conservation fees are quality", text: "We show them clearly and never mark them up." },
        { title: "Community benefit", text: "We favour conservancies and community-owned experiences." },
        { title: "Wildlife welfare", text: "Primate distance and mask rules; no captive-wildlife interactions; responsible marine operators." },
        { title: "Cultural consent", text: "Cultural visits led by communities themselves, with fair, agreed payment." },
        { title: "Child safeguarding", text: "No orphanage tourism; providers follow safeguarding policies." },
      ] },
    ],
    related: ["/about/how-we-vet-providers/"],
    schemaType: "AboutPage",
    sources: [SRC.kwca, SRC.uwa, SRC.visitRwanda],
  }),
];
