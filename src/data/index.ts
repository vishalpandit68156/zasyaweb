// Zasya Solutions — all site data (TypeScript port of data.jsx + data-v2.jsx)

import type { LogoAssetPath } from "./logoAssets";
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

export interface FAQ {
  q: string;
  a: string;
}
export interface CredStat {
  stat: string;
  label: string;
}
export interface ApproachStep {
  step: string;
  title: string;
  body: string;
}

// ─────────────────────────── SOCIAL PROFILES ───────────────────────────
//
// The five live company profiles, taken from the WordPress site's footer icon
// row (Elementor social-icons widget) on 2026-08-31 so the two footers agree.
//
// One export, two consumers: the footer icon row (`components/v3/Footer.tsx`)
// and the Organization JSON-LD `sameAs` in `app/layout.tsx`. Those were
// separate lists — layout.tsx carried all five, the footer carried LinkedIn
// alone — which is how a profile gets renamed in one place and left stale in
// the other. `sameAs` is an identity claim to search engines; a URL that
// 404s there is worse than an absent one, so it reads from the same array the
// visible links do.
//
// `label` is the accessible name (the icons are the only content of each
// link), `icon` selects the path in Footer.tsx's ICONS map.
export interface SocialLink {
  label: string;
  href: string;
  icon: 'linkedin' | 'x' | 'instagram' | 'facebook' | 'youtube';
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/zasya-solutions', icon: 'linkedin' },
  // The profile is x.com and wears the X mark; the WP footer still renders the
  // 2012 bird because that Elementor widget was never updated. Not copied.
  { label: 'X', href: 'https://x.com/zasyasolutions', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/zasyasolutions/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/zasyasolutions/', icon: 'facebook' },
  { label: 'YouTube', href: 'https://www.youtube.com/@zasyasolutions', icon: 'youtube' },
];

// ─────────────────────── THE ECOSYSTEM MODEL ───────────────────────────
//
// "We build connected digital ecosystems that create value."
// Experience · Operations · Data · Growth, with Intelligence across all four.
//
// Source: ../../../zasya-strategy/01-positioning.md §2. This is the spine of
// the site, not decoration, so it lives in data rather than in markup: the V3
// design renders these four layers TWICE on the homepage alone — the model
// section and the hero console — with different sub-item copy in each. Two
// hand-written copies drift; one export cannot.
//
// Consumed by: `/`, `/ecosystem`, and the Eugene story on `/case-studies`.
//
// Language rules that bind anything written here (01-positioning.md §8):
//   2. Layer names are capitalised and fixed. Do not invent a sixth.
//   3. "Ecosystem" means connected systems. If a sentence would still be true
//      about a list of unconnected projects, it is the wrong sentence.
//
// NOTE: this is deliberately NOT SERVICE_PILLARS. That is a different axis —
// delivery discipline (Core Engineering / AI & Automation / Cloud & DevOps /
// Growth Engineering), not value layer. Only "Growth" overlaps by name.

export interface EcosystemLayer {
  /** "01".."04" — printed as the LAYER NN eyebrow. */
  n: string;
  name: 'Experience' | 'Operations' | 'Data' | 'Growth';
  /** Rendered dot-separated under the layer name. */
  covers: string[];
  /** Shorter list for the constrained hero console rendering. */
  coversShort: string[];
  /** Console status word. Describes the layer's state in a live ecosystem. */
  status: 'CONNECTED' | 'LIVE' | 'MEASURED';
  /** One sentence for /ecosystem, where the model is argued rather than listed. */
  body: string;
  /**
   * The layer's own heading on /ecosystem, where each layer is a section of
   * its own rather than a card in a grid — Ecosystem.dc.html:65. A claim about
   * what the layer *is*, not a restatement of `name`.
   */
  heading: string;
  /** The mono line under the body. Uppercase, dot-separated, from the artboard. */
  stack: string;
  /**
   * Where value escapes this layer — Ecosystem.dc.html's "Where it leaks"
   * panel. Three per layer, always, and each one is a symptom a reader can
   * recognize in their own business rather than a capability we sell. No
   * numbers: nothing here is measured, so nothing here is counted.
   */
  leaks: [string, string, string];
  /** The work that actually delivers this layer. Slugs, so the model links to proof. */
  solutionSlugs: string[];
  serviceSlugs: string[];
  caseSlugs: string[];
}

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    n: '01',
    name: 'Experience',
    covers: ['site', 'app', 'portal', 'ecommerce', 'journeys'],
    coversShort: ['site', 'app', 'portal', 'journeys'],
    status: 'CONNECTED',
    body: 'Everything a customer or a colleague actually touches. Most of it exists already — it just does not know what the rest of the business knows.',
    heading: 'What your customers and staff actually touch.',
    stack: 'SITE · APP · PORTAL · ECOMMERCE · JOURNEYS',
    leaks: [
      "A customer can't see the status of something your operations team already knows.",
      'Staff keep a private spreadsheet because the screen does not show what they need.',
      'The same detail gets typed into two places, and the two disagree by Friday.',
    ],
    solutionSlugs: ['mvp-to-platform', 'ecommerce-operations-automation'],
    serviceSlugs: ['web-development', 'mobile-app-development', 'ui-ux-design', 'custom-software-development'],
    caseSlugs: ['the-beard-club-ecommerce-platform', 'myspacover-ecommerce-automation'],
  },
  {
    n: '02',
    name: 'Operations',
    covers: ['workflows', 'CRM', 'comms', 'delivery'],
    coversShort: ['workflows', 'CRM', 'delivery'],
    status: 'CONNECTED',
    body: 'The work behind the interface — how an order becomes a dispatch, how a dispute gets resolved, who gets told. This is where manual re-entry lives, and where it can stop living.',
    heading: 'The work that happens behind the interface.',
    stack: 'WORKFLOWS · CRM · COMMS · DELIVERY',
    leaks: [
      'A record is entered once, then re-entered by hand into the next system along.',
      'Exceptions are found by a person noticing, not by the system raising them.',
      'The invoice is raised from a different version of events than the delivery.',
    ],
    solutionSlugs: ['workflow-automation', 'crm-lead-automation', 'logistics-system-modernization'],
    serviceSlugs: ['business-process-automation', 'internal-tools'],
    caseSlugs: ['trend-transport-logistics-automation', 'dialoncloud-crm-dialer'],
  },
  {
    n: '03',
    name: 'Data',
    covers: ['integrations', 'reporting', 'analytics', 'decisions'],
    coversShort: ['integrations', 'reporting', 'signals'],
    status: 'LIVE',
    body: 'The layer that makes the other three one system rather than three. Integrations carry context across the handovers where value normally leaks.',
    heading: 'What decisions are actually made on.',
    stack: 'INTEGRATIONS · REPORTING · ANALYTICS · DECISIONS',
    leaks: [
      'Two systems report the same number differently, and nobody knows which to believe.',
      'The channel numbers stopped making sense after a privacy change and were never fixed.',
      'Reporting is assembled by hand each month, so it is always describing the past.',
    ],
    solutionSlugs: ['internal-tools-dashboards', 'application-modernization'],
    serviceSlugs: ['api-integrations', 'performance-optimization'],
    caseSlugs: ['trend-transport-logistics-automation', 'kitcheck-platform-support'],
  },
  {
    n: '04',
    name: 'Growth',
    covers: ['SEO', 'content', 'video', 'email', 'nurture', 'conversion'],
    coversShort: ['SEO', 'email', 'nurture', 'conversion'],
    status: 'MEASURED',
    body: 'Demand, and what happens to it. Built on the same data as operations, so a lifecycle email knows what the warehouse knows.',
    heading: 'Demand, earned on top of a system that works.',
    stack: 'SEO · CONTENT · VIDEO · EMAIL · NURTURE · CONVERSION',
    leaks: [
      'Email goes to the spam folder because deliverability was never repaired.',
      'Spend is optimized against attribution data that no longer holds up.',
      'More leads arrive than operations can absorb, so the good ones go cold.',
    ],
    solutionSlugs: ['email-marketing-automation'],
    serviceSlugs: ['technical-seo', 'email-marketing-systems', 'video-production', 'graphic-design', 'paid-ads-campaign-management'],
    caseSlugs: ['gojiberry-klaviyo-automation'],
  },
];

/**
 * Intelligence is not a fifth layer and must never be rendered as one — it is
 * a band across all four. 01-positioning.md §4: "Not an AI company. AI is
 * applied inside the four layers where it removes friction."
 */
export const INTELLIGENCE = {
  eyebrow: 'ACROSS ALL FOUR',
  name: 'Intelligence',
  covers: ['context', 'prediction', 'personalization', 'assist'],
  body: 'Context, prediction, personalization and assist, added into the four layers where they remove friction.',
  /** Rendered emphasised. The governing sentence of the whole model. */
  emphasis: "We don't add AI everywhere — we apply it where it creates real business value.",
  /**
   * The heading /ecosystem argues under, where Intelligence is a section of
   * its own — Ecosystem.dc.html:90. The claim is that it is not a fifth layer,
   * so the heading has to say that rather than name the thing.
   */
  heading: "Intelligence isn't a fifth layer. It sits across the four.",
  /**
   * Three cards — Ecosystem.dc.html:296-299. The third is a refusal, and it
   * stays: "where we refuse" is the only one of the three a competitor will
   * not also claim, and the honesty rule in AGENTS.md is what makes the other
   * two believable.
   */
  cards: [
    {
      k: 'WHERE IT PAYS BACK',
      v: 'Reconciliation, exception handling, classification and drafting — the high-volume judgment calls a person should not have to make one at a time.',
    },
    {
      k: 'GUARDRAILS FIRST',
      v: 'Cost caps, fallbacks, human review on the paths that matter, and evals that run before anything reaches production.',
    },
    {
      k: 'WHERE WE REFUSE',
      v: 'If the problem is a missing integration or an unclear process, a model just makes the mess faster. We fix the layer instead.',
    },
  ],
  /** The closing callout, accent-bordered. Ecosystem.dc.html:104-105. */
  callout: 'We do not begin with a technology. We begin with the ecosystem — how customers, people, processes, platforms and data interact.',
  calloutKicker: 'Business-first · ecosystem-led · AI-enabled · value-driven',
  solutionSlugs: ['ai-business-automation'],
  serviceSlugs: ['ai-workflow-automation', 'rag-knowledge-systems'],
  caseSlugs: ['id-assist-ai-content-workflow'],
} as const;

/**
 * Layer 04 carries Zasya Media. Not a bolt-on brand — the video half of Growth.
 * 01-positioning.md §5. Vocabulary is fixed: "a division of Zasya Solutions".
 * "Initiative" and "backed by" are out; both imply a separate entity.
 */
export const MEDIA_BADGE = {
  label: 'VIDEO BY ZASYA MEDIA',
  href: 'https://zasyamedia.com',
  layer: 'Growth',
} as const;

/**
 * The flagship proof, mapped onto the model: one owner, multiple businesses,
 * multi-year, all four layers. 01-positioning.md §3 Pillar 1.
 *
 * ⚠️ CORRECTED 2026-08-17. The claims register carried "Trend Transport,
 * MySpaCover, The Beard Club, all Eugene's" as a ✅ *cleared* row, and
 * 01-positioning.md §3 and 02-proof-inventory.md §2.1 both built Pillar 1 on
 * it. It is wrong. The Beard Club is a separate client. Eugene's third
 * business is named once in the whole codebase, at src/app/page.tsx:76, and
 * that spelling is a typo.
 *
 * So: two businesses here, not three, until the third's real name is
 * confirmed. `businessesPending` is the count we know exists but cannot yet
 * name — a client's business name misspelled on our own homepage is worse
 * than an omission.
 *
 * The separate claim "three ecosystems running in production today" is still
 * true and still cleared; it is "all Eugene's" that was false.
 *
 * Deliberately carries no numbers: EUGENE.stats is empty by design "until
 * real, attributable numbers are confirmed", and the register clears none for
 * these businesses. The mechanism list is the proof. Mechanism, not adjective.
 */
/**
 * Pillar 2, made concrete: the tools we run Zasya on, mapped onto the same
 * four layers we sell.
 *
 * This is the "we run on what we build" claim shown rather than asserted —
 * our own company is an ecosystem built the way we build client ecosystems,
 * and some of these were opened up beyond our own team.
 *
 * ⚠️ THE TEST IS "DO WE RUN ON IT", NOT "DID WE BUILD IT". Every Zasya product
 * is ours; only some of them hold the company up, and this table is the
 * narrower claim. Getting that backwards turns a demonstration into a product
 * list, which is what /products is already for.
 *
 * Smriti is a consumer app in build, not an internal tool, so it is not here.
 *
 * Two were excluded on that test and both were excluded wrongly, corrected
 * 2026-08-31. FolioRipple serves /careers and /team today — FOLIORIPPLE_PORTAL
 * below had been saying so, in this same file, the whole time. IamVector is
 * where our own designers get icons and SVG assets for client UIs and creative
 * work, which is a Layer 01 dependency and not merely a product we shipped.
 *
 * Sources: `Products Doc/*.md` and, for Watch, `Watch/CLAUDE.md`. Every
 * `honesty` line below is a doc-stated warning against a claim the marketing
 * would otherwise make. No counts, no metrics — none of these has a register
 * row, so none of them gets a number.
 */
export interface InternalTool {
  name: string;
  /** What it does for us, in mechanism terms. */
  does: string;
  /**
   * Whether anyone outside Zasya can use it.
   *
   * ⚠️ THIS IS NOT "SOLD". It read `'Sold'` and rendered an `ALSO SOLD` badge,
   * which asserts a transaction — and nothing here has been sold. These are
   * live platforms on their own access terms: DialonCloud and Deskchime run on
   * subscriptions, FolioRipple is invite-only for agencies and free elsewhere
   * with limited AI credits. `Open` says the true thing, and it is the verb
   * the graduation flow beneath the table already uses — "opened up, if it
   * holds". Corrected 2026-08-31.
   */
  status: 'Open' | 'Internal';
  /** Product page, where one exists. */
  href?: string;
  /** A doc-stated correction to an assumption a reader would otherwise make. */
  honesty?: string;
  /** One line: this member's role in the ecosystem (decision log /docs/491 §4). T-28847. */
  role?: string;
  /** Outbound links beside the card, e.g. the product's own site. */
  links?: { label: string; href: string }[];
}

/**
 * Zasya's own presence on FolioRipple.
 *
 * Our careers *and* our team pages run on FolioRipple — one of our own
 * products. That is Pillar 2 in its most literal form: the profiles, the role
 * listings and the application flow are all software we built and sell.
 *
 * Worth naming on the page rather than leaving as an unexplained external
 * domain. A candidate who notices the hiring flow is our own software has
 * learned something real about us; "we run on what we build" is otherwise
 * just a line on the ecosystem page.
 *
 * These are the two human-facing portal pages. The site's own /careers and
 * /team read the FolioRipple public API instead (src/lib/folioripple.ts) and
 * link out to these; `careers` holds every role and takes applications.
 */
export const FOLIORIPPLE_PORTAL = {
  careers: 'https://www.folioripple.com/c/zasyasolutions/careers',
  team: 'https://www.folioripple.com/c/zasyasolutions/team',
  product: 'FolioRipple',
  productHref: '/products/folioripple',
} as const;

export const INTERNAL_STACK: Record<EcosystemLayer['name'], InternalTool[]> = {
  Experience: [
    {
      name: 'This site, and every product UI',
      does: 'The same Next.js discipline we hand to clients — server-rendered, measured, and built so a copy change is a data change.',
      status: 'Internal',
    },
    {
      name: 'IamVector',
      does: 'Where our designers get icons and SVG assets for client UIs and creative work. The interface layer of most things we ship starts in a library we wrote.',
      status: 'Open',
      href: '/products/iamvector',
      role: 'Free SVG and icon library for designers. Top of the funnel, and proof that we build products.',
      links: [
        { label: 'iamvector.com', href: 'https://iamvector.com' },
        { label: 'For designers: Zasya Media', href: 'https://zasyamedia.com' },
      ],
      honesty: 'Free, no sign-up, no attribution — the same terms for us as for anyone else.',
    },
  ],
  Operations: [
    {
      name: 'Deskchime',
      does: 'Runs our performance work — 1:1s, feedback, goals, reviews and recognition. The reason we trust it enough to open it up is that we depend on it.',
      status: 'Open',
      href: '/products/deskchime',
      role: 'Team feedback and communication, and our booking tool.',
    },
    {
      name: 'FolioRipple',
      does: 'Runs our hiring. The careers page, the role listings and the application flow are all on it, and every profile on /team is a FolioRipple profile.',
      status: 'Open',
      href: '/products/folioripple',
      role: 'Professional profiles, resumes and agency hiring.',
      honesty: 'Beta — invite-only for agencies, free for everyone else.',
    },
    {
      name: 'HRM Reports',
      does: 'The agency operating system: occupancy, project health, commercials and profitability, read out of the time-tracking data most teams never use.',
      status: 'Internal',
      honesty: 'Internal only — proof of how we run, not something we have opened up.',
    },
  ],
  Data: [
    {
      name: 'Watch',
      does: 'Self-hosted error tracking across our products. It replaced paid Rollbar outright, and it means nobody debugs by SSH-ing into a box to read logs.',
      status: 'Internal',
      honesty: 'Built to a performance budget so the tool cannot damage the thing it measures.',
    },
  ],
  Growth: [
    {
      name: 'DialonCloud',
      does: 'Our own outreach runs on it — email, SMS and calls, on a deliverability engine with suppression, warmup and a reputation breaker.',
      status: 'Open',
      href: '/products/dialoncloud',
      role: 'Grow: the rule book and system of record for email, SMS and call campaigns. Your AI, our guardrails: customers connect their own AI over MCP, and only the website chat widget has a small built-in assistant.',
      honesty: 'You connect the AI you already use, over MCP. The value is the deliverability engineering and the rules around it.',
    },
    {
      name: 'SEO Agent',
      does: 'Crawls a site twice — raw and JS-rendered — and reports at template level, so a whole page-type gets fixed at once. We run it on client work.',
      status: 'Internal',
    },
    {
      name: 'YouTube Copilot',
      does: 'Turns channel and competitor analytics into concrete growth actions, behind an approve-or-reject step before anything publishes.',
      status: 'Internal',
      honesty: 'Runs on OpenAI, not Claude.',
    },
  ],
};

export const EUGENE_ECOSYSTEM = {
  heading: 'One owner. Several businesses. One operating system.',
  body: 'A logistics company and an ecommerce brand run on systems we built and still run — the same four layers, wired the same way, delivered a layer at a time over several years. Not separate projects. One ecosystem that happens to serve more than one business.',
  businesses: ['Trend Transport', 'MySpaCover'],
  /** Known to exist, not yet nameable. Do not render a placeholder for it. */
  businessesPending: 1,
  caseSlugs: [
    'trend-transport-logistics-automation',
    'myspacover-ecommerce-automation',
  ],
  /**
   * Keyed by layer name. Every line is copied from the `whatWeBuilt` list of
   * one of the two case studies above — nothing here is written for the page.
   *
   * The earlier version of this listed a Klaviyo event pipeline and
   * subscription/fraud workflows under Growth and Operations. That was The
   * Beard Club's work, not Eugene's, and it went in with the same wrong
   * assumption the register carried. Growth is genuinely thin for these two
   * businesses; it is left thin rather than padded.
   */
  built: {
    Experience: [
      'Custom Shopify storefront and product configurator',
      'Mobile apps for field operations, in Flutter',
    ],
    Operations: [
      'Dynamic pricing engine',
      'Centralized order and shipment management',
      'Automated invoicing, with a dispute review workflow',
      'Warehouse module, pallet label generation, commission management',
      'Agent workflow for flagged orders',
    ],
    Data: [
      'Real-time shipment tracking and carrier API integrations',
      'Multi-warehouse, bin-level inventory and demand forecasting',
      'Role-based dashboards and agent KPI tracking by shipment status',
    ],
    Growth: [
      'Automated customer email templates',
    ],
  } satisfies Record<EcosystemLayer['name'], string[]>,
  /**
   * The single best proof that this is one ecosystem and not two projects:
   * MySpaCover's build list contains a shipping handoff into Trend Transport.
   * Eugene's businesses are wired to each other. Source: CASE_STUDIES →
   * myspacover-ecommerce-automation.whatWeBuilt.
   */
  connection: {
    label: 'Trend Transport shipping handoff integration',
    /** The logistics side of that handoff lives on the logistics pillar (T-28777). */
    industryHref: '/industries/logistics/',
    industryLabel: 'Logistics automation and integration',
    body: "The ecommerce brand hands fulfillment straight to the logistics company, system to system. Two businesses, one owner, one operating layer — which is the whole argument for building an ecosystem rather than a set of projects.",
  },
} as const;

// ────────────────────────────── SOLUTIONS ──────────────────────────────

export interface RoadmapStep {
  phase: string;
  title: string;
  body: string;
}

// ── Proof fields ────────────────────────────────────────────────────────
// A solution page argues; these let it show. All optional so the pages that
// have no evidence yet render exactly as before.
//
// Rule: `proofStat` and `beforeAfter` values must be copied from a real
// CASE_STUDIES entry, never typed by hand. `source` names the client and the
// period so a reader can place the number.

export interface ProofStat {
  value: string;
  label: string;
}

export interface FlowStep {
  kind: 'wait' | 'condition' | 'send' | 'branch';
  label: string;
}

export interface FlowMapData {
  caption: string;
  trigger: string;
  steps: FlowStep[];
}

export interface Artifact {
  src: string;
  alt: string;
  caption?: string;
  /** First artifact renders full-width; the rest form a thumbnail grid. */
  feature?: boolean;
}

export interface ProductProof {
  /** PRODUCTS slug — the section links through to /products/<slug>. */
  slug: string;
  eyebrow: string;
  heading: string;
  body: string;
  points: string[];
  shots: { src: string; alt: string }[];
}

/**
 * A run of prose with links in it, kept out of JSX so the content spine stays
 * a data file. A string is a run of plain text; an object is a link. The page
 * joins them — see `renderRich()` in `src/app/solutions/[slug]/page.tsx`.
 */
export type RichText = (string | { text: string; href: string })[];

/**
 * One wiring of the same flow: a labeled chain of systems, and what that
 * chain can and cannot know. Rendered as a pair, so the reader compares rather
 * than reads a claim.
 */
export interface SourceChain {
  label: string;
  /** The systems, in order. Arrows are drawn between them. */
  chain: string[];
  /** Which way the chain reads — `ours` is the filled accent row. */
  tone: 'theirs' | 'ours';
  body: string;
}

/**
 * The scroll-triggered promo card, rendered by `components/v3/PromoAside.tsx`.
 * Thirteen boards draw one: all nine `solution-*`, all three `industry-*`, and
 * `lp-lifecycle-email`. One shape, so the component takes `{...record.promo}`
 * whatever the record is.
 *
 * `storageKey` is the artboard's own key, kept verbatim so a visitor who
 * dismissed the card on the HTML canvas is not shown it again here, and so
 * dismissing one page's card does not silence the others. Do not invent new
 * ones; the boards' `closePromo` handlers are the source.
 */
export interface PromoCard {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  storageKey: string;
}

export interface Solution {
  slug: string;
  num: string;
  /**
   * The scroll-triggered promo card. All nine `solution-*` boards draw one, and
   * each carries its own offer — this is not one shared card with nine hrefs.
   */
  promo?: PromoCard;
  /**
   * Which of the four ecosystem layers this solution touches, in order:
   * Experience, Operations, Data, Growth. Rendered as the bars in the foot of
   * the outcome card on /solutions.
   *
   * ⚠️ NOT derivable from `ECOSYSTEM_LAYERS[].solutionSlugs`, and the two must
   * not be conflated. That list is a curated set of exemplars — the two or
   * three solutions that best *illustrate* a layer on the layer's own page.
   * This is full membership. Every one of the nine differs between them, and
   * reading the exemplar list as membership showed one bar where three were
   * true. Same trap AGENTS.md records for SERVICE_PILLARS: a different axis,
   * and mapping one onto the other misrepresents both.
   */
  layers: [boolean, boolean, boolean, boolean];
  /**
   * The one-line differentiator on the outcome card, set in accent 2 — §05
   * element 03, "the differentiator, not a summary".
   *
   * Taken from the V4 artboard, which is the only place these were written.
   * `successLooks` is the nearest thing in this file and it is a paragraph,
   * not a promise. None of these asserts a fact: they name the consequence
   * rather than the capability, which is §01 rule 1.
   */
  promise: string;
  title: string;
  shortTitle: string;
  h1: string;
  tag: string;
  seoTitle: string;
  seoDesc: string;
  desc: string;
  problem: string;
  signs: string[];
  builds: string[];
  integrations: string[];
  roadmap: RoadmapStep[];
  outcomes: string[];
  services: string[];
  /**
   * The mono line under the hero's action row, over a `--hair2` rule. Every
   * one of the nine `solution-*` artboards draws one, and `INDUSTRIES[]`
   * already carries the identically-named field for the same slot —
   * `DetailHero`'s `note` prop.
   */
  heroNote: string;
  /**
   * The Scope band — "what gets automated", one line each.
   *
   * ⚠️ **Exactly six.** All nine artboards draw six numbered cells and the
   * renderer folds them 3×2, so a seventh wraps alone and a fifth leaves a
   * hole in the grid. Same contract `outcomes` has at three.
   */
  scope: string[];
  relatedInsightSlugs: string[];
  relatedCases: string[];
  faq: FAQ[];
  klaviyoBadge?: boolean;
  heroCTA?: string;
  testimonialId?: string;
  relatedProducts?: string[];

  /* ── Authored copy with no drawn home ──────────────────────────────────
     BrandGuidelines §07 fixes the detail page's band order and the nine
     `solution-*` artboards draw exactly nine bands. These five are real,
     written copy that none of those nine carries, so nothing renders them.

     They are kept rather than deleted because the words are good and the
     drawing is what is missing — but **do not add a renderer for one.**
     §07's rule is that sections may be dropped, never reordered, and a
     tenth band invented in code is how this template drifted to thirteen
     in the first place (see doc/v4-conformance.md §3). Restoring any of
     them means drawing the band first, which is a design question.

     `approach` and `credibilityStrip` were already in this state before the
     band count was corrected — set on all nine, read by nothing — and are
     only being labeled here. ─────────────────────────────────────────── */
  whoFor?: string[];
  approach?: ApproachStep[];
  credibilityStrip?: CredStat[];
  successLooks?: string;
  contextNote?: { title: string; body: string };
  /** Real numbers, lifted from a CASE_STUDIES entry. Renders under the hero. */
  proofStat?: { stats: ProofStat[]; source: string };
  /**
   * Client logos. Files live in public/assets/proof/<slug>/logos/.
   *
   * ⚠️ IT IS WIRED. `solutions/[slug]/page.tsx` renders `LogoStrip` (~line 158);
   * an earlier version of this comment said there was no renderer, which was
   * true before the V3 port finished and is not true now. **Dropping a file and
   * setting `src` is all that is needed** — `LogoStrip` filters out empty `src`
   * and returns null when nothing is left, so the block appears the moment the
   * first cleared logo lands and stays hidden until then.
   *
   * What is actually blocking is permission, not code: publishing a client's
   * mark is a claim about a relationship (`00-claims-register.md` §D4), and one
   * name here (Myspacover) appears nowhere else on the site.
   */
  logoStrip?: { intro: string; logos: { name: string; src: LogoAssetPath | "" }[] };
  /** One lifecycle flow drawn as a diagram rather than described in a list. */
  flowMap?: FlowMapData;
  /**
   * Screenshots of shipped work.
   *
   * ⚠️ ALSO WIRED — `solutions/[slug]/page.tsx` renders `ArtifactGallery`
   * (~line 167), and it self-hides on empty `src` exactly as LogoStrip does. The
   * previous comment here said a V3 block still had to be restored; it does not.
   *
   * Sizes the renderer uses: a `feature: true` item is 1200×720, the rest are
   * 600×400. Anything client-facing needs permission first; a screenshot of a
   * client's Klaviyo account shows their data, which is a larger ask than their
   * logo.
   */
  artifacts?: { intro: string; items: Artifact[] };
  /** Derived from a case study's `problem` and `safeOutcomes`. */
  beforeAfter?: { before: string[]; after: string[]; source: string };
  /** A Zasya-owned product that proves the same capability end to end. */
  productProof?: ProductProof;

  /* ── V4 landing-page blocks ────────────────────────────────────────────
     `/solutions/email-marketing-automation` is a nav item, not a leaf — it is
     the "Lifecycle Email" door in `components/v3/Nav.tsx` — so its artboard
     (`lp-lifecycle-email.dc.html`) is drawn as a landing page rather than as
     one more instance of the solution template. These four blocks are what
     that adds. Every one is optional and self-hiding: a solution that does not
     set the field renders no section, the same contract `logoStrip` and
     `artifacts` already follow. ─────────────────────────────────────────── */

  /**
   * The landing page this solution is paired with.
   *
   * A solution page is the catalog entry — it names the service and routes.
   * Its landing page states the reader's problem, carries the proof and closes
   * on the offer. They share a chassis and three proof bands; everything else
   * differs on purpose (artwork family, opening band, close).
   *
   * ⚠️ THE TWO PAGES MUST NOT RENAME EACH OTHER. `label` says what the *other*
   * page is for, never a second name for this one — "one name per thing" is a
   * rule this repo has already been bitten by twice.
   *
   * Setting this also hands the priced offer to the LP: the solution page falls
   * back to the generic value call, because a reader browsing the catalog has
   * not asked for a specific offer yet. See the close in
   * `solutions/[slug]/page.tsx`.
   *
   * One pair exists today. If a second appears this is already the mechanism —
   * no nav generation was built, deliberately.
   */
  landingPage?: { href: string; label: string; note: string };

  /* `heroArt` was here. It let one solution swap its hero composition, and the
     only user was the email page swapping in the growth loop — against what its
     own artboard draws. A solution page is the pipeline family; the growth loop
     is /email-marketing-agency's. Removed 2026-09-07 so the families stay the thing
     that tells the two pages apart. */


  /** A recorded explainer beside the copy that frames it. */
  walkthrough?: {
    eyebrow?: string;
    title: string;
    lede: string;
    note?: string;
    src: string;
    /** Describes the video for a screen reader; the player carries no visible label. */
    label: string;
    /**
     * ISO 8601 datetime *with a timezone* the file was published, for
     * `VideoObject.uploadDate` — Google requires it on a video result, and
     * Search Console flags a bare date ("missing a timezone"). Read from the
     * hosted object's Last-Modified rather than guessed.
     */
    uploadDate: string;
    /**
     * Still frame, served from `public/`. Without one the player paints a blank
     * box until metadata lands, and `VideoObject` has no `thumbnailUrl` — which
     * is the field Google needs before it will show a video result at all.
     * Optional because a wrong still is worse than none.
     */
    poster?: string;
  };

  /** The email-creative marquee. Files live in `public/assets/emails/`. */
  emailWork?: { eyebrow: string; title: string; lede: string; note: string };

  /* `rootCause` and `team` were here. Both are drawn on the landing artboard
     and on no `solution-*` board, so they moved to `src/data/lifecycleEmail.ts`
     with the page that renders them (2026-09-07). If a future solution needs a
     named-team band, add the field back deliberately rather than reaching for
     the one this page stopped using. */

  cta?: {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel: string;
    secondaryUrl: string;
    trustText: string;
  };
}

/**
 * ── Solutions answer a different question from Services (2026-08-20) ────────
 *
 * Five of these nine have a service page covering the same ground, and one —
 * `application-modernization` — exists at BOTH `/solutions/<slug>` and
 * `/services/<slug>` under the identical slug. Before this split their titles
 * and descriptions were near-interchangeable, which meant they competed for the
 * same queries: Google picks one and it may not be the one we want, and an
 * answer engine asked "does Zasya do email automation" found two plausible
 * pages and could cite neither confidently.
 *
 * The rule now:
 *
 *   SOLUTION  — the buyer's outcome. "What problem does this end?"
 *               Consequence, proof, offer. Written for someone with a problem.
 *   SERVICE   — the capability. "What do you build, and with what?"
 *               Discipline, stack, scope of a build. Written for someone
 *               comparing suppliers.
 *
 * The five pairs, and which page owns which head term:
 *
 *   application-modernization    → "legacy replacement without downtime"
 *     vs /services/application-modernization  → "application modernization services"
 *   email-marketing-automation   → "email marketing automation, revenue & retention"
 *     vs /services/email-marketing-systems    → "Klaviyo build & management services"
 *   ai-business-automation       → "where AI pays back"
 *     vs /services/ai-workflow-automation     → "AI workflow automation tasks"
 *   workflow-automation          → "hours back from recurring work"
 *     vs /services/business-process-automation → "business process automation"
 *   internal-tools-dashboards    → "replace the spreadsheet running operations"
 *     vs /services/internal-tools             → "admin panels, consoles, portals"
 *
 * ⚠️ NO SLUGS MOVED AND NOTHING WAS REDIRECTED. Both URLs keep their history;
 * only the copy changed. All five pairs cross-link in both directions already
 * (`services` here, `relatedSolutionSlugs` there) — keep it that way, because
 * the cross-link is what turns two competing pages into two cooperating ones.
 *
 * ⚠️ Do not "harmonise" a pair back to matching titles. It reads like a
 * consistency fix and it re-creates the cannibalisation.
 */
export const SOLUTIONS: Solution[] = [
  {
    slug: "ai-business-automation",
    promo: {
      eyebrow: "Automation opportunity map",
      title: "Which of your processes is worth automating?",
      body: "Bring the three processes people complain about most. We name what an agent can own, what it cannot, and what it saves per month.",
      ctaLabel: "Book the mapping call",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-ai-business-automation-seen",
    },
    heroNote: "We do not add AI where a rule, an integration or a scheduled job is enough.",
    scope: [
      "Ticket triage and support classification workflows",
      "Lead qualification and routing automation",
      "Meeting and document summarization pipelines",
      "Content brief and draft generation workflows",
      "Intelligent routing and escalation systems",
      "Human-in-the-loop review queues",
    ],
    promise: "AI applied where it moves a business outcome.",
    layers: [false, true, true, false],
    num: "01",
    title: "AI Business Automation",
    tag: "AI & Automation",
    shortTitle: "AI Business Automation",
    h1: "AI Where It Pays Back, and Nowhere Else",
    seoTitle:
      "AI Business Automation",
    seoDesc:
      "Most AI projects fail on the use case, not the model. We stress-test the business case first and say plainly where AI should not be used.",
    desc: "AI workflows, GenAI assistants, RAG, AI summaries, decision support, and intelligent dashboards — applied where they move a business outcome.",
    problem: `Most AI projects die between demo and production. The demo impresses stakeholders, the eval looks good on synthetic data, then real users arrive and the system hallucinates, latency spikes, and nobody has an evaluation harness to catch regressions. Meanwhile the business workflows that would actually benefit from AI — summaries, classification, retrieval, decision support — sit untouched while the team chases the wrong demo.`,
    whoFor: [
      "CTOs and tech leads adding AI to existing products or workflows",
      "Ops leaders with repetitive decision-making that follows a pattern",
      "Product teams who need document retrieval, classification, or smart summarization",
      "Data teams with knowledge locked in documents, wikis, or databases",
    ],
    signs: [
      "Staff spending hours on tasks that are fundamentally pattern-matching",
      "Customer-facing responses that vary in quality depending on who answers",
      "Knowledge locked in documents nobody can query without manual search",
      "Reporting that requires manual interpretation before it is useful to leadership",
    ],
    builds: [
      "RAG knowledge systems with citation-grounded answers",
      "GenAI assistants for customer-facing or internal workflows",
      "AI workflow pipelines with evaluation harnesses and regression gates",
      "Classification and summarization layers over existing data",
      "Model integration layers connecting LLMs to production systems",
    ],
    integrations: [
      "OpenAI, Anthropic, Gemini, Mistral, Llama",
      "Pinecone, Weaviate, pgvector",
      "LangChain, LlamaIndex",
      "PostgreSQL, S3, internal databases",
      "Make, Zapier, Slack, existing business tools",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Use-case validation",
        body: "We stress-test the business case before selecting any technology. What does correct output look like? Who reviews it? What is the cost of an error?",
      },
      {
        phase: "02",
        title: "Eval harness",
        body: "Ground truth dataset, adversarial examples, and scoring function — built before the model is selected. This is the gate for every later decision.",
      },
      {
        phase: "03",
        title: "Model + architecture",
        body: "RAG, fine-tune, agent, or hybrid — selected against data characteristics, latency budget, and update frequency, with trade-offs written down.",
      },
      {
        phase: "04",
        title: "Production hardening",
        body: "Guardrails, cost caps, fallback paths, monitoring dashboards, and human-in-the-loop queues. Shipped into production with observability from day one.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Use-case qualification",
        body: "Before we write a line of code we stress-test the use case. Can a human expert answer this reliably? If not, neither can a model.",
      },
      {
        step: "02",
        title: "Eval before model",
        body: "We build the evaluation harness first — ground truth, adversarial examples, and a regression gate that makes iteration safe.",
      },
      {
        step: "03",
        title: "Architecture decision",
        body: "RAG, fine-tune, agent, or hybrid — we pick based on data characteristics, latency budget, and update frequency, then explain the trade-offs in plain language.",
      },
      {
        step: "04",
        title: "Production hardening",
        body: "Guardrails, fallbacks, cost caps, monitoring, and a human-in-the-loop design for the cases the model will not handle well.",
      },
    ],
    outcomes: [
      "Production-ready AI workflows",
      "Evaluation and cost controls",
      "Human-in-the-loop design",
    ],
    services: [
      "ai-workflow-automation",
      "rag-knowledge-systems",
      "business-process-automation",
      "api-integrations",
      "internal-tools",
    ],
    relatedInsightSlugs: ["rag-vs-fine-tuning", "ai-workflows"],
    relatedCases: [
      "id-assist-ai-content-workflow",
      "deskchime-team-workflow-automation",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Building AI-enabled workflows across internal tools, reporting, and business operations",
      },
      {
        stat: "Cost-aware",
        label:
          "AI workflow design with monitoring, routing, and usage controls",
      },
      {
        stat: "Production",
        label: "Workflows designed with observability and fallback paths",
      },
    ],
    successLooks:
      "Success means AI is no longer a demo sitting outside the business workflow. The system helps with real tasks, produces reviewable outputs, logs decisions, controls cost, and gives teams confidence to use AI in production.",
    testimonialId: "T032", // Henry: named, and his quote is about integrating AI. Was T001 (unnamed Upwork review).
    heroCTA: "Ready to discuss your AI automation use case?",
    cta: {
      heading: "Ready to discuss your AI automation use case?",
      body: "Book a free 30-minute triage call. We’ll review where AI can help, where simple automation is better, and what a safe first production workflow could look like.",
      primaryLabel: "Discuss your AI automation use case",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    relatedProducts: ["deskchime", "folioripple"],
    contextNote: {
      title: "Where AI should not be used",
      body: "We do not recommend AI where a rule, integration, or scheduled workflow will solve the problem more reliably. We use AI where the task depends on language, context, judgment, classification, summarization, retrieval, or decision support. We apply the same discipline internally — using AI to automate our own reporting, performance write-ups, and appraisals, always with human review and reliable fallbacks.",
    },
    faq: [
      {
        q: "When does AI actually make sense vs. plain automation?",
        a: "AI when the problem involves classification, summarization, retrieval against unstructured data, or decisions that depend on context a human would weigh. Plain automation when the rules are stable and writeable. Most production systems use both.",
      },
      {
        q: "How do you stop AI systems from hallucinating in production?",
        a: "Grounding (RAG with citations), constrained output, fallback paths to deterministic logic, and human review queues for high-stakes outputs. We design for the failure modes, not just the happy path.",
      },
      {
        q: "What models do you work with?",
        a: "Model-agnostic — OpenAI, Anthropic, Mistral, Llama variants, Gemma. The choice depends on latency, data residency, and cost, not our preferences.",
      },
      {
        q: "Do we need a large dataset to start?",
        a: "Not for most use cases. RAG works on documents you already have. Fine-tuning typically needs 1k–10k high-quality examples for a focused use case.",
      },
      {
        q: "How long until something is in production?",
        a: "Most AI workflow projects ship a useful v1 in 6–10 weeks. The eval harness comes first; the model comes second.",
      },
    ],
  },
  {
    slug: "workflow-automation",
    promo: {
      eyebrow: "Handover map",
      title: "Which handovers cost you a headcount?",
      body: "Bring the process everybody complains about. In 30 minutes we name the handovers and estimate what they cost per month.",
      ctaLabel: "Book the mapping call",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-workflow-automation-seen",
    },
    heroNote: "Most value leaks live in the handovers, not in the tools themselves.",
    scope: [
      "Cross-system record sync with conflict rules",
      "Approval routing with owners and deadlines",
      "Document generation and distribution",
      "Scheduled reconciliation and exception reports",
      "Notification and escalation chains",
      "Onboarding and provisioning sequences",
    ],
    promise: "A record entered once carries to the end.",
    layers: [false, true, true, false],
    num: "02",
    title: "Workflow Automation",
    tag: "Automation",
    shortTitle: "Workflow Automation",
    h1: "Get the Hours Back That Recurring Work Eats",
    seoTitle: "Workflow Automation",
    seoDesc:
      "Every week your team re-keys the same data between the same tools. We find where the hours go, automate the paths worth automating, and measure what came back.",
    desc: "Reduce manual work and recurring effort across approvals, reminders, reporting, and notifications — connected across the tools your team already uses.",
    problem: `Most teams know exactly which processes are wasting their time — approvals routed by email, weekly reports rebuilt by hand, notifications that nobody owns, status updates copied between four tools. The work is not hard; it is just done by humans who should be doing harder things. The right answer is rarely a new tool — it is a thin automation layer that connects what you already run, with the right human exception handling on top.`,
    whoFor: [
      "Operations managers whose teams spend hours on recurring manual work",
      "Finance teams running reconciliation and reporting by hand each week",
      "HR and people teams with approval flows that live in email",
      "Customer support teams with ticket routing and escalation that depends on a human to triage",
    ],
    signs: [
      "The same tasks are done manually every week with no variation",
      "Approvals take days because the process lives in email threads",
      "Errors happen regularly when someone forgets a step in a multi-tool workflow",
      "New tools have been added but nothing is connected to anything else",
    ],
    builds: [
      "Process orchestration flows across existing tools",
      "Approval routing with escalation and notification logic",
      "Integration connectors between tools that do not natively communicate",
      "Automated reporting pipelines replacing weekly manual rebuilds",
      "Exception surfaces with full context and one-click resolution",
    ],
    integrations: [
      "Make, n8n, Zapier",
      "HubSpot, Salesforce, Pipedrive",
      "Slack, Microsoft Teams, email",
      "Airtable, Google Sheets, Notion",
      "Monday, Asana, Jira, any tool with a public API",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Process audit",
        body: "We map every recurring manual process, size it in hours per week, and rank by hours-saved × error-cost to determine build order.",
      },
      {
        phase: "02",
        title: "Workflow design",
        body: "Trigger, steps, conditions, exception handling, and the human handoff points — designed with the team that runs the process.",
      },
      {
        phase: "03",
        title: "Build and test",
        body: "Workflows built, tested with real data, and signed off by the ops team before go-live. Edge cases handled explicitly, not ignored.",
      },
      {
        phase: "04",
        title: "Measurement",
        body: "Every workflow logs what it ran, what it skipped, and hours saved — visible to ops leadership from day one.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Process audit",
        body: "We map every recurring process and size the automation opportunity in hours-per-week before we write any code.",
      },
      {
        step: "02",
        title: "Connector strategy",
        body: "We pick the right surface — Make, n8n, Zapier — for each workflow, and where those hit limits, we build a custom connector.",
      },
      {
        step: "03",
        title: "Build with the team that runs it",
        body: "Operations review every workflow before launch. Edge cases get human-in-the-loop, not silent failure.",
      },
      {
        step: "04",
        title: "Measurement",
        body: "Every automation reports on what it ran, what it skipped, and what hours it saved — visible to ops, not buried in a log.",
      },
    ],
    outcomes: [
      "Recurring work runs reliably",
      "Exceptions surfaced to the right person",
      "Hours and errors tracked per workflow",
    ],
    services: [
      "business-process-automation",
      "api-integrations",
      "internal-tools",
      "ai-workflow-automation",
      "custom-software-development",
    ],
    relatedInsightSlugs: ["ci-cd-pipelines"],
    relatedCases: [
      "trend-transport-logistics-automation",
      "myspacover-ecommerce-automation",
      "importer-operations-platform",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Automating recurring workflows across operations, finance, HR, support, and sales",
      },
      {
        stat: "Payback",
        label:
          "Depends on workflow frequency, manual effort, and automation scope",
      },
      {
        stat: "Exception-first",
        label: "Every workflow has human review surfaces for edge cases",
      },
    ],
    successLooks:
      "Success means recurring work no longer depends on memory, screenshots, manual reminders, or spreadsheet updates. Workflows run with logs, exceptions are surfaced to the right person, and teams can see what was automated and where human action is still needed.",
    testimonialId: "T004",
    heroCTA: "Ready to audit a manual workflow?",
    cta: {
      heading: "Ready to audit a manual workflow?",
      body: "Book a free 30-minute triage call. We’ll review your recurring workflow, identify manual steps, and suggest where automation can create the most practical improvement.",
      primaryLabel: "Audit your manual workflow",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    relatedProducts: ["deskchime", "dialoncloud"],
    contextNote: {
      title: "Automation does not always need AI",
      body: "Many workflows do not need AI. If the rules are predictable, we automate with triggers, integrations, conditions, and exception handling. AI is added only when context, language, or judgment is actually required.",
    },
    faq: [
      {
        q: "Should we use a no-code platform like Make or Zapier?",
        a: "For most simple workflows, yes — they pay back in days. We pick custom connectors when reliability, complex data transforms, or business rules require it.",
      },
      {
        q: "How do you decide what to automate first?",
        a: "By hours saved per week, weighted by error cost. The boring high-volume processes are usually the best place to start.",
      },
      {
        q: "What about exceptions that need a human?",
        a: "We design for them. Workflows surface exceptions to a human inbox with full context and one-click actions, rather than silently failing.",
      },
      {
        q: "Can you automate inside our existing tools?",
        a: "Yes — most workflows live across CRM, ESP, project, finance, and ops tools. We connect them rather than replace them.",
      },
    ],
  },
  {
    slug: "ecommerce-operations-automation",
    promo: {
      eyebrow: "Ops leak check",
      title: "How much of your ops day is re-typing?",
      body: "We map order, inventory and fulfillment handovers, and cost the ones your team absorbs by hand every week.",
      ctaLabel: "Book the ops check",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-ecommerce-operations-automation-seen",
    },
    heroNote: "We build the fulfillment layer, which is why the lifecycle flows above it can be trusted.",
    scope: [
      "Order routing and split-shipment rules",
      "Inventory reservation and threshold reordering",
      "Mobile picking, packing and dispatch capture",
      "Carrier exception detection and customer notification",
      "Returns, exchanges and restock workflows",
      "Product feed pipelines for marketplaces and ads",
    ],
    promise: "Storefront, fulfillment and carriers as one system.",
    layers: [true, true, true, false],
    num: "03",
    title: "Ecommerce Operations Automation",
    tag: "Ecommerce",
    shortTitle: "Ecommerce Operations",
    h1: "Ecommerce Operations Automation for Growing Stores",
    seoTitle:
      "Ecommerce Operations Automation",
    seoDesc:
      "Inventory sync, order flows, product feeds and lifecycle email joined up, so the storefront, the warehouse and the email platform stop disagreeing about stock.",
    desc: "Shopify and custom ecommerce automation — inventory sync, order flows, product feeds, customer journeys, and operational dashboards built around your stack.",
    problem: `Growing ecommerce businesses hit the same ceiling: operations that were manageable at one scale become a full-time firefight at the next. Orders flow from three channels into two systems that do not talk. Fulfillment exceptions need a human. Email is a manual blast. Attribution is whatever the platform dashboard says. The answer is rarely more headcount — it is a purpose-built automation layer that connects your stack, automates the predictable, and surfaces exceptions to the right person with the right context.`,
    whoFor: [
      "Ecommerce ops managers whose teams start every day checking order queues manually",
      "DTC brand owners scaling past the point where manual processes are sustainable",
      "Merchants connected to 3PLs and multiple fulfillment partners",
      "B2B ecommerce teams with complex ordering, approval, and fulfillment workflows",
    ],
    signs: [
      "Ops team manually reviewing orders each morning for exceptions",
      "Inventory discrepancies discovered after stockouts or oversells occur",
      "Email to customers is a broadcast, not a lifecycle-driven system",
      "No single view of orders, exceptions, revenue, and ops health",
    ],
    builds: [
      "Order management and exception automation",
      "Inventory sync across channels, warehouses, and 3PLs",
      "Product feed pipelines for Google, Meta, and marketplaces",
      "Customer lifecycle email and SMS flows",
      "Unified ops dashboards replacing multiple platform views",
    ],
    integrations: [
      "Shopify Plus, WooCommerce, BigCommerce, Magento",
      "Klaviyo, Mailchimp, Omnisend",
      "Gorgias, Zendesk",
      "ShipBob, Shipstation, 3PL connectors",
      "Google Merchant Center, Meta, Amazon Seller Central",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Operations audit",
        body: "Every manual process mapped, every integration gap identified, every exception type counted. Automation candidates ranked by hours-saved × error-cost.",
      },
      {
        phase: "02",
        title: "Priority workflow design",
        body: "Top-priority automations designed against your actual data model — not a generic template. Ops signs off before build starts.",
      },
      {
        phase: "03",
        title: "Integration build",
        body: "Custom connectors, event handlers, and data pipelines built where off-the-shelf iPaaS hits its limits.",
      },
      {
        phase: "04",
        title: "Dashboard + measurement",
        body: "Single ops view of orders, exceptions, inventory, and email performance. Anomaly alerts before customers notice.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Operations audit",
        body: "We map every manual process and integration gap and size the automation opportunity in hours/week before we build anything.",
      },
      {
        step: "02",
        title: "Workflow design",
        body: "Order flows, inventory sync, product feeds, customer journeys, exception handling — designed against your data model, not a third-party schema.",
      },
      {
        step: "03",
        title: "Custom where needed",
        body: "When off-the-shelf iPaaS hits its limits we build custom connectors that connect your WMS, ERP, 3PL, and marketing stack reliably.",
      },
      {
        step: "04",
        title: "Operational dashboards",
        body: "A single view of orders, exceptions, inventory, and revenue — so ops stops asking three tools the same question.",
      },
    ],
    outcomes: [
      "Connected order, inventory, and feed workflows",
      "Lifecycle email and SMS automation",
      "Unified ops visibility and exception handling",
    ],
    services: [
      "business-process-automation",
      "api-integrations",
      "web-development",
      "email-marketing-systems",
      "technical-seo",
      "paid-ads-campaign-management",
    ],
    relatedInsightSlugs: ["automation-flows", "conversion-optimization"],
    relatedCases: [
      "gojiberry-klaviyo-automation",
      "myspacover-ecommerce-automation",
      "importer-operations-platform",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Building ecommerce automation across order flows, product feeds, dashboards, and lifecycle journeys",
      },
      {
        stat: "Manual ops",
        label:
          "Can be reduced by automating predictable order, inventory, feed, and exception workflows",
      },
      {
        stat: "Representative",
        label:
          "Ecommerce automation engagement — outcomes depend on volume and current leakage",
      },
    ],
    successLooks:
      "Success means ecommerce operations are no longer scattered across disconnected platform dashboards, spreadsheets, and manual checks. Orders, inventory, product feeds, customer journeys, and exceptions move through a connected workflow that the team can monitor and improve.",
    testimonialId: "T005",
    heroCTA: "Ready to audit your ecommerce operations?",
    cta: {
      heading: "Ready to audit your ecommerce operations?",
      body: "Book a free 30-minute triage call. We’ll review your order, inventory, feed, customer journey, and reporting workflows to identify the highest-leverage automation opportunities.",
      primaryLabel: "Audit your ecommerce operations",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    contextNote: {
      title: "Connect operations with growth",
      body: "Ecommerce growth works better when operations, email, product feeds, landing pages, creative assets, and paid campaigns are connected. We can support the automation layer as well as the campaign, reporting, and creative systems around it.",
    },
    faq: [
      {
        q: "Does this only work on Shopify?",
        a: "No — Shopify Plus, BigCommerce, WooCommerce, Magento, and headless custom stacks. The automation layer sits above the platform.",
      },
      {
        q: "How quickly do automations pay back?",
        a: "High-priority items (abandoned cart, order exceptions, inventory sync) typically pay back in 4–8 weeks.",
      },
      {
        q: "Can you automate reporting too?",
        a: "Yes — daily sales, ops exceptions, email performance, attribution summaries. Often the first thing we set up.",
      },
      {
        q: "What about returns and post-purchase?",
        a: "Returns logic, post-purchase email, win-back, and replenishment are all part of the lifecycle work.",
      },
    ],
  },
  {
    /**
     * ⚠️ THE SLUG AND `seoTitle` DELIBERATELY DISAGREE WITH THE DISPLAY NAME.
     * Do not "fix" this into a 301.
     *
     * "Email marketing automation" is the term people search; "lifecycle email"
     * is the term the market speaks — Klaviyo, retention, the world this page
     * sells into. So the search surface keeps the searched words and the read
     * surface keeps the spoken ones. That divergence is normal and costs
     * nothing; two names in the *navigation* is the thing that costs trust, and
     * that is what changed on 2026-08-20: the nav said "Lifecycle Email" and
     * the page it opened said "Email Marketing Automation".
     *
     * Renaming the slug would spend a ranking on "email marketing automation"
     * — which has real volume — for one that has almost none.
     */
    slug: "email-marketing-automation",
    promo: {
      eyebrow: "Free flow coverage audit",
      title: "Which revenue-bearing flows are you actually running?",
      body: "We mark each one live, stale or never built, and send you a written plan with the three gaps worth closing first.",
      ctaLabel: "Get the free audit",
      ctaHref: "/for/shopify-brands/flow-coverage/",
      storageKey: "zs-sol-email-marketing-automation-seen",
    },
    heroNote: "Deliverability first. A perfect flow into a spam folder is not a flow.",
    scope: [
      "Welcome and first-purchase sequences",
      "Abandoned cart and checkout recovery",
      "Post-purchase, review request and UGC capture",
      "Replenishment and reorder timing",
      "Win-back and reactivation sequences",
      "Back-in-stock and price-drop triggers",
    ],
    /**
     * ⚠️ THIS LINE WAS CORRECTED 2026-08-31. It read "Email as a revenue
     * system, not template design." `../../zasya-strategy/09-email-vertical.md`
     * §3 established that the sentence is not true of the delivered work —
     * 11 of the 13 traced brands are campaign and template production — and
     * that it disparages the vertical's largest and most proven line. See
     * `01-positioning.md` Pillar 3 for the applied wording. Do not restore the
     * old line; it also feeds `llms.txt`, so it travelled further than the page.
     */
    promise: "Lifecycle email owned end to end, or produced at volume.",
    layers: [false, false, true, true],
    num: "04",
    title: "Lifecycle Email Automation",
    tag: "Growth",
    shortTitle: "Lifecycle Email",
    h1: "Lifecycle Email Automation for Revenue and Retention",
    seoTitle:
      "Email Marketing Automation",
    seoDesc:
      "Audit-led lifecycle email and Klaviyo automation — flows, segmentation, deliverability and reporting, with revenue attributed back to the flows.",
    desc: "Audit-led email strategy, lifecycle flows, segmentation, campaigns, retention, and reporting — full account ownership for brands who want the outcome owned.",
    klaviyoBadge: true,
    problem: `Email marketing automation fails for one of two reasons: the system is broken or the strategy is wrong. The system fails when deliverability degrades silently, the ESP is set up but not optimized, segmentation is flat, and tracking is broken. The strategy fails when campaigns are not aligned to sales intent, customer lifecycle, or product goals — they are just creative, sent on a calendar.`,
    whoFor: [
      "Ecommerce marketing teams who own email as a revenue channel",
      "B2B demand-gen teams running nurture and lead-qualification sequences",
      "SaaS teams focused on onboarding, retention, and expansion revenue from email",
      "Marketing managers who need their ESP set up correctly and running autonomously",
    ],
    signs: [
      "Email revenue flat or declining despite list growth over the past 6 months",
      "Flows not updated in 6+ months and no one knows what they do",
      "Deliverability issues — inbox rates declining or sender reputation flagged",
      "Attribution is broken — email credit in GA4 does not match ESP revenue reports",
    ],
    builds: [
      "Welcome, lead nurture, and post-purchase lifecycle flows",
      "Behavioral trigger sequences based on site activity and purchase signals",
      "Segmentation logic and suppression rules that keep lists healthy",
      "Deliverability infrastructure including domain authentication and warm-up",
      "Monthly campaign cadence, A/B testing, and performance reporting",
    ],
    integrations: [
      "Klaviyo (official partner)",
      "Mailchimp, HubSpot, ActiveCampaign",
      "Shopify, WooCommerce, BigCommerce",
      "Google Analytics 4, Segment",
      "Postmark, SendGrid (transactional)",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Audit and diagnosis",
        body: "Current flows, segmentation, deliverability health, attribution setup, and campaign performance — measured against benchmarks, not guesses.",
      },
      {
        phase: "02",
        title: "Customer journey design",
        body: "Lifecycle mapped from first touch to reactivation. Flow structure, trigger logic, and segment definitions designed before any build starts.",
      },
      {
        phase: "03",
        title: "ESP setup and flow build",
        body: "Flows built, tested with seed lists, and QA reviewed across email clients. Deliverability infrastructure configured and authenticated.",
      },
      {
        phase: "04",
        title: "Campaign cadence and optimization",
        body: "Monthly calendar, A/B test schedule, list management, and weekly reporting cadence established and handed over or managed ongoing.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Audit",
        body: "Current campaigns, flows, content, list quality, deliverability basics, and conversion gaps — measured, not guessed.",
      },
      {
        step: "02",
        title: "Customer journey mapping",
        body: "Welcome, lead nurture, post-purchase, reactivation, retention, product education — designed against the actual customer lifecycle.",
      },
      {
        step: "03",
        title: "Automation setup",
        body: "Flows, triggers, segments, conditions, and reporting dashboards — built on Klaviyo or your ESP of choice.",
      },
      {
        step: "04",
        title: "Creative & optimization",
        body: "Copy, templates, product visuals, landing-page alignment, A/B testing — and a monthly review cadence to compound results.",
      },
    ],
    outcomes: [
      "Revenue-focused lifecycle email optimization",
      "Lifecycle flows and segmentation",
      "Deliverability and reporting setup",
    ],
    services: [
      "email-marketing-systems",
      "technical-seo",
      "paid-ads-campaign-management",
      "graphic-design",
      "video-production",
      "web-development",
    ],
    relatedInsightSlugs: [
      "automation-flows",
      "email-deliverability-before-volume",
    ],
    relatedCases: [
      "gojiberry-klaviyo-automation",
      "the-beard-club-ecommerce-platform",
      "agency-production-partnership",
    ],
    credibilityStrip: [
      {
        stat: "Klaviyo",
        label:
          "Official partner — certified setup, flow architecture, deliverability, and campaign management",
      },
      {
        stat: "Revenue",
        label:
          "Open-rate and revenue improvements depend on list quality, deliverability, and flow maturity",
      },
      {
        stat: "Lifecycle",
        label:
          "Revenue-focused lifecycle email optimization across ecommerce, B2B, and SaaS",
      },
    ],
    successLooks:
      "Success means email is no longer just a campaign calendar. Key customer journeys are mapped, lifecycle flows are active, segmentation is meaningful, deliverability is monitored, and reporting helps the team understand what is driving revenue, retention, and engagement.",
    heroCTA: "Ready to improve your email revenue system?",
    cta: {
      heading: "Ready to improve your email revenue system?",
      body: "Book a free 30-minute triage call. We’ll review your lifecycle flows, segmentation, campaigns, reporting, and current gaps.",
      primaryLabel: "Audit your email revenue system",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    // No `relatedProducts`. It held ["dialoncloud"] and rendered a one-cell
    // "Products that reflect this capability" band directly under
    // `productProof`, which is a full section about the same product. Removed
    // 2026-08-31; six other solutions still set it.

    /* ── Shared with the landing page ────────────────────────────────────────
       ⚠️ THIS PAGE IS NO LONGER THE "Lifecycle Email" NAV ITEM. That item now
       points at /email-marketing-agency, which is what the canvas always drew as a
       separate board. The blocks below are the three both boards draw — the
       walkthrough, the email marquee and the Gojiberry numbers — and they are
       read by both pages from here so the cleared copy cannot drift into two
       versions. `rootCause` and `team` used to sit here too and have moved to
       src/data/lifecycleEmail.ts, which is the only page that draws them.
       Nothing below carries a figure except `proofStat`, and those are
       Gojiberry's, copied from the case study. ──────────────────────────── */

    landingPage: {
      href: "/email-marketing-agency/",
      label: "See the lifecycle email program",
      note: "How we wire flows to fulfillment data, who runs it, and what the first thirty days look like.",
    },


    walkthrough: {
      eyebrow: "Watch it explained",
      title: "Leveraging email marketing to convert.",
      lede:
        "A walkthrough of how we treat email as an owned revenue channel \u2014 segmentation, personalization and the automation behind it.",
      note: "One minute \u2014 no slides, no pitch deck.",
      // Stays on S3 rather than in public/videos/: the deploy is a git reset
      // onto the box, so a video in the repo is carried on every push.
      // ⚠️ NO `#t=` MEDIA FRAGMENT HERE. One used to be appended (`#t=0.05`)
      // to make the browser paint a frame instead of a black box, back when
      // there was no `poster`. With a poster set it does the opposite: under
      // `preload="metadata"` Chrome honors the fragment, seeks to that
      // timestamp and paints THAT frame over the poster — so the thumbnail
      // below was fetched and then covered by the darkest frame in the film.
      // The board carries no fragment either. A markup grep cannot see this;
      // the poster attribute was correct the whole time.
      src: "https://zasyasolutions.s3.ap-south-1.amazonaws.com/Final+Rendered-Email-marketing-video.mp4",
      /**
       * The still shown before play. Without it the frame paints empty and
       * there is nothing to click — which is how /email-marketing-agency shipped
       * first. It also fills `thumbnailUrl` on this page's `VideoObject`
       * schema, which was emitting `undefined` because the field did not exist.
       *
       * ⚠️ THIS IS THE ARTBOARD'S URL AND IT IS NOT OURS TO KEEP. It sits on a
       * CloudFront distribution we do not control, and the filename —
       * `customer-story-film.jpg`, under a generic `/assets/frames/v01/` path —
       * suggests it is a library frame rather than a still from this video.
       * Verified reachable (HTTP 200) at the time of writing. Replace it with a
       * real frame from the S3 file, served locally, the moment one exists.
       */
      poster:
        "https://d2t718yxajtjsd.cloudfront.net/assets/frames/v01/long-form/customer-story-film.jpg",
      /* Last-Modified on the S3 object: Wed, 14 Jan 2026 09:05:41 GMT. */
      uploadDate: "2026-01-14T09:05:41+00:00",
      label: "Zasya Solutions walkthrough — how lifecycle email converts, from segmentation to automation",
    },

    emailWork: {
      eyebrow: "Email design work",
      title: "Campaigns and flows we designed and shipped.",
      lede:
        "Real sends from live programs \u2014 welcome series, launches, lookbooks, win-backs. Every one built to render in Outlook as well as it does here.",
      note: "Hover to pause, or scroll the row. Cropped to the top of each email \u2014 the part that decides whether the rest gets read.",
    },


    // Copied verbatim from CASE_STUDIES → gojiberry-klaviyo-automation.metrics.
    // If those numbers change, change them there and re-copy — do not edit here
    // independently, or the page and the case study start disagreeing.
    proofStat: {
      stats: [
        { value: "$14K+", label: "Email revenue generated" },
        { value: "45–55%", label: "Open rates achieved" },
        { value: "76%", label: "Revenue from automated flows" },
      ],
      source: "Gojiberry · 2023–24 · verified client work",
    },
    logoStrip: {
      intro: "Email and ecommerce systems we have built and run",
      // ⚠️ NO PLACEHOLDERS HERE, AND THAT IS DELIBERATE. Every other empty slot
      // on this page got a labeled grey frame on 2026-08-20 so the layout could
      // be reviewed early. These five were given one too, and then reverted the
      // same day — read LogoStrip's own comment in components/v3/Blocks.tsx:
      // "a dashed box captioned with a real client's name … reads as a logo wall
      // to anyone scanning, which is exactly the fake proof this component set
      // exists to avoid."
      //
      // The distinction is real. A grey frame captioned "Klaviyo revenue
      // dashboard" stands in for a screenshot. A grey frame captioned
      // "Gojiberry" IS the claim — the client's name in a logo wall asserts the
      // relationship whether or not the mark ever renders.
      //
      // ✅ 2026-09-08 — SIX MARKS ARRIVED and this band renders for the first
      // time since the port. Gojiberry and KitCheck are still src-less: no mark
      // was supplied, so `LogoStrip` drops them and the strip shows four rather
      // than inventing two. That is the contract working, not a gap.
      //
      // ⚠️ 10X Health and Mavuno Harvest are NEW NAMES — neither appears in
      // `CASE_STUDIES`, in `zasya-strategy/` or anywhere else on this site, so
      // neither has a claims-register row yet. The marks were supplied as
      // cleared; the row still has to be written. `00-claims-register.md` §D4:
      // naming a client is a claim about a relationship, separate from the
      // permission to show the work.
      logos: [
        { name: "The Beard Club", src: "/assets/client-logos/logo-client-beard-club.png" },
        { name: "Trend Transport", src: "/assets/client-logos/logo-client-trend-transport.png" },
        { name: "Myspacover", src: "/assets/client-logos/logo-client-myspacover.png" },
        { name: "LockedIn AI", src: "/assets/client-logos/logo-client-lockedin-ai.png" },
        { name: "10X Health", src: "/assets/client-logos/logo-client-10x-health.png" },
        { name: "Mavuno Harvest", src: "/assets/client-logos/logo-client-mavuno-harvest.png" },
        { name: "Gojiberry", src: "" },
        { name: "KitCheck", src: "" },
      ],
    },
    flowMap: {
      caption:
        "The abandoned-cart flow rebuilt for Gojiberry. Every branch is a decision the system makes without anyone on your team touching it.",
      trigger: "Checkout started · no order placed",
      steps: [
        { kind: "wait", label: "Wait 1 hour" },
        { kind: "condition", label: "Order still not placed?" },
        { kind: "send", label: "Email 1 · items still in your cart" },
        { kind: "wait", label: "Wait 22 hours" },
        { kind: "branch", label: "Split on cart value and past purchases" },
        { kind: "send", label: "Email 2 · objection handling or incentive" },
        { kind: "wait", label: "Wait 2 days" },
        { kind: "send", label: "Email 3 · final reminder, then exit to suppression" },
      ],
    },
    /* `artifacts` and `beforeAfter` were both here and both went 2026-08-31.

       The artifact gallery was seven placeholder SVGs captioned as client
       Klaviyo screenshots. `walkthrough` and `emailWork` above are the real
       version of that section — a recorded explainer and nineteen live
       creatives — so the scaffolding was standing under the thing it had been
       standing in for. They were also the only placeholder assets wired
       anywhere in this file; with them gone `findPlaceholders()` returns empty
       and `assertNoPlaceholders()` stops throwing under
       NEXT_PUBLIC_ALLOW_INDEXING.

       That is one of two gates, not the gate. `assertCreditsResolved()` in
       src/data/photos.ts still fails the same build on seven unresolved
       photograph credits — verified 2026-08-31. Indexing needs both.

       `beforeAfter` restated `proofStat` and `signs` in ten more lines, and
       `lp-lifecycle-email.dc.html` draws no such band.

       ⚠️ NEITHER BLOCK IS DEAD CODE. `ArtifactGallery`, `hasArrivedArtifacts()`
       and the template branches stay: they are how the next set of screenshots
       lands once a client has given permission. This record was simply their
       last caller. */
    productProof: {
      slug: "dialoncloud",
      eyebrow: "We run our own outreach on it",
      heading: "DialOnCloud is the campaign platform we built and use",
      /* ⚠️ "JOURNEY FLOWS" CAME OUT ON 2026-09-10. `Products Doc/dialoncloud.md`
         honesty flags record journey/flow automation as in progress, built in
         phases — not shipped. It was stated here as delivered, and again in
         `points[1]`, and again as a tab label on the landing page. All three
         are corrected; a false capability claim is removed from every surface,
         not hidden on one. The replacement is what `00-claims-register.md`
         clears: "Zero AI. Sell the deliverability engine + telephony." */
      body: "We did not learn email marketing from a course. We built DialOnCloud, a multi-channel campaign system with its own sending engine, a template library, and unified logs — and our agency outreach runs on it. It is the rule book and system of record for your campaigns, and it works with the AI you already use, connected over MCP.",
      points: [
        "Multi-channel campaigns across email, SMS, and calls",
        "A deliverability-grade send path: suppression, rate limits, warm-up and automatic back-off",
        "Shared template library for email, SMS, and call scripts",
        "Unified logs and a real-time dashboard across all channels",
      ],
      shots: [
        { src: "", alt: "DialOnCloud campaign builder" },
        { src: "", alt: "DialOnCloud campaign send and delivery log" },
        { src: "", alt: "DialOnCloud template library" },
        { src: "", alt: "DialOnCloud unified activity logs and dashboard" },
      ],
    },
    contextNote: {
      title: "Email as a lifecycle system, not just campaigns",
      body: "We do not treat email as isolated newsletters or template design. We map customer journeys, build flows, improve segmentation, monitor reporting, and connect email with ecommerce, paid campaigns, forms, and retention workflows.",
    },
    faq: [
      {
        q: "Do you only design templates, or run the system end to end?",
        a: "End to end — audit, deliverability, ESP setup, flows, segmentation, campaigns, attribution, and ongoing management.",
      },
      {
        q: "Are you a Klaviyo partner?",
        a: "Yes. We are enrolled in the Klaviyo Partner Program, with certified specialists across setup, flow architecture, deliverability, and campaign management.",
      },
      {
        q: "Can you optimize our existing account instead of rebuilding?",
        a: "Often the faster path. We audit flows, segmentation, suppression logic, deliverability and attribution.",
      },
      {
        q: "Do you run campaigns ongoing?",
        a: "Yes, on a managed retainer — calendar, A/B testing, list management, weekly reporting.",
      },
      {
        q: "What does deliverability mean and why does it matter?",
        a: "It is the percentage of email that reaches the inbox. A 15% deliverability problem costs more than a 15% creative problem because it multiplies every other issue.",
      },
    ],
  },
  {
    slug: "internal-tools-dashboards",
    promo: {
      eyebrow: "Spreadsheet audit",
      title: "Which spreadsheet is running your business?",
      body: "Bring the file everybody edits. We name what it should be, what it costs you now, and the smallest tool that replaces it.",
      ctaLabel: "Book the audit",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-internal-tools-dashboards-seen",
    },
    heroNote: "If your team goes back to the spreadsheet after launch, the tool was wrong.",
    scope: [
      "Exception and approval queues",
      "Order, shipment and account consoles",
      "Bulk edit and reconciliation tools",
      "Role, permission and audit administration",
      "Operational dashboards and KPI tracking",
      "Handheld and mobile field capture",
    ],
    promise: "The console operators prefer to the spreadsheet.",
    layers: [true, true, true, false],
    num: "05",
    title: "Internal Tools & Dashboards",
    tag: "Operations",
    shortTitle: "Internal Tools & Dashboards",
    h1: "Retire the Spreadsheet Your Operation Actually Runs On",
    seoTitle:
      "Internal Tools That Replace Spreadsheets",
    seoDesc:
      "There is a spreadsheet holding your operation together and one person who understands it. We replace it with a tool built alongside the team that uses it.",
    desc: "Admin panels, internal portals, reporting dashboards, operations tools, and team workflows — purpose-built to replace spreadsheets and reduce manual work.",
    problem: `The tools your ops team uses every day are usually the least-loved part of the stack. They were built fast, maintained reactively, and documented never. Ops lives in spreadsheets because the admin panel was an afterthought. Support has three tabs open because no single tool shows the full picture.`,
    whoFor: [
      "Ops directors whose teams run on spreadsheets and Slack workarounds",
      "COOs who need real-time visibility into business operations without manual reporting",
      "Customer success leaders whose team has no single view of account health",
      "Product teams with internal stakeholders who depend on manual data exports",
    ],
    signs: [
      "Every process requires pinging someone on Slack to get context that should live in a tool",
      "Admin panel exists but nobody uses it because it is too slow or too broken",
      "Reporting is assembled manually every week by someone who should be doing other work",
      "New team members take weeks to understand how things actually work because there is no system",
    ],
    builds: [
      "Admin portals and ops consoles for internal workflows",
      "Approval routing systems with escalation paths and full audit trail",
      "Partner and vendor portals with self-service access to relevant data",
      "Data reconciliation tools that replace manual cross-checking",
      "Reporting dashboards with live data, not CSV exports",
    ],
    integrations: [
      "PostgreSQL, MySQL, any SQL database",
      "REST and GraphQL APIs",
      "Google Sheets, Airtable (as data sources)",
      "Auth0, Okta, Google SSO for access control",
      "Retool, Appsmith (where appropriate)",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Process observation",
        body: 'A day with the ops team observing real workflows. Every manual step, every workaround, every "I just know to do it this way" — documented.',
      },
      {
        phase: "02",
        title: "UI and data design",
        body: "Screens, data model, and access control designed. Ops reviews before any code is written. Edge cases handled in the design, not discovered in production.",
      },
      {
        phase: "03",
        title: "Build with ops review",
        body: "Every sprint delivers something the team can use. Ops reviews prototypes and redirects scope before build locks in.",
      },
      {
        phase: "04",
        title: "Deploy and train",
        body: "Plain-language documentation, training sessions, and 30 days of post-launch support before the engagement closes.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Process mapping",
        body: 'A day with the team observing real workflows — every manual step, every workaround, every "I just know to do it this way."',
      },
      {
        step: "02",
        title: "Prioritize by hours",
        body: "Rank automation opportunities by hours saved per week. Highest-value items designed first regardless of engineering complexity.",
      },
      {
        step: "03",
        title: "Build with ops, not for ops",
        body: "Ops reviews every prototype. We iterate until the tool fits the workflow — not the other way around.",
      },
      {
        step: "04",
        title: "Train and document",
        body: "Plain-language documentation, training sessions, and 30 days of post-launch support.",
      },
    ],
    outcomes: [
      "Operations-specific tooling",
      "Approval routing and audit trails",
      "Live data, not CSV exports",
    ],
    services: [
      "internal-tools",
      "custom-software-development",
      "web-development",
      "ui-ux-design",
      "api-integrations",
      "business-process-automation",
    ],
    relatedInsightSlugs: ["ci-cd-pipelines"],
    relatedCases: [
      "kitcheck-platform-support",
      "deskchime-team-workflow-automation",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Building admin portals, dashboards, approval workflows, and internal operations tools",
      },
      {
        stat: "Manual effort",
        label:
          "Reduction depends on workflow frequency, process complexity, and adoption",
      },
      {
        stat: "V1 timelines",
        label: "Depend on data access, scope, integrations, and review cycles",
      },
    ],
    successLooks:
      "Success means the team has one reliable place to manage the workflow, see live data, take action, and understand what changed. Spreadsheets become supporting data sources, not the operating system of the business.",
    testimonialId: "T020",
    heroCTA: "Ready to plan your internal operations tool?",
    cta: {
      heading: "Ready to plan your internal operations tool?",
      body: "Book a free 30-minute triage call. We’ll review your current process, reporting gaps, and internal workflow needs to suggest a practical tool roadmap.",
      primaryLabel: "Plan your internal operations tool",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    relatedProducts: ["deskchime", "folioripple"],
    contextNote: {
      title: "When custom internal tools make sense",
      body: "Custom internal tools make sense when spreadsheets, generic dashboards, or off-the-shelf tools cannot match your process, access rules, approval paths, or reporting needs. We build only when the workflow is valuable enough to justify a dedicated system. We run our own company this way — our delivery reporting, team performance, and appraisal dashboards are in-house tools we built and use daily.",
    },
    faq: [
      {
        q: "What kinds of tools do you build?",
        a: "Admin dashboards, ops consoles, approval workflows, data reconciliation tools, partner portals, reporting systems, bulk-action tools, internal CRM overlays.",
      },
      {
        q: "Can you build on Retool or Appsmith?",
        a: "Yes, where it fits — low-code is great for data-display tools with simple CRUD. We go custom when you need real-time data, complex logic, or specific UX.",
      },
      {
        q: "How do you handle access control?",
        a: "RBAC from day one, tied to your existing identity provider where possible, with full audit trail for sensitive operations.",
      },
      {
        q: "How long does v1 take?",
        a: "Simple admin tools 3–5 weeks. Multi-workflow ops consoles with integrations 8–14 weeks.",
      },
    ],
  },
  {
    slug: "crm-lead-automation",
    promo: {
      eyebrow: "Lead leak check",
      title: "Where do your leads go quiet?",
      body: "We trace the path from first touch to booked call and mark every point a lead can drop without anybody noticing.",
      ctaLabel: "Book the leak check",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-crm-lead-automation-seen",
    },
    heroNote: "A CRM nobody updates is a reporting problem, not a sales problem.",
    scope: [
      "Multi-channel lead capture and deduplication",
      "Territory, round-robin and skill-based routing",
      "Enrichment from public and internal sources",
      "Email, call and SMS follow-up sequences",
      "SLA breach alerts and escalation",
      "Speed-to-contact and conversion reporting",
    ],
    promise: "Leads routed, enriched and followed up on time.",
    layers: [true, true, false, true],
    num: "06",
    title: "CRM & Lead Automation",
    tag: "Sales & CRM",
    shortTitle: "CRM & Lead Automation",
    h1: "CRM and Lead Automation for Faster Follow-Up",
    seoTitle: "CRM & Lead Automation for Faster Follow-Up",
    seoDesc:
      "Lead capture, routing, call/SMS/email follow-up and CRM updates on one path, so a lead never waits on someone remembering to move it between two tools.",
    desc: "Lead capture, follow-ups, call/SMS/email workflows, and CRM automation for real estate and service businesses — built on top of the tools you already use.",
    problem: `Most lead-management problems are not lead-volume problems — they are follow-up problems. Inquiries land in a form. Someone takes a screenshot. The lead sits for hours before a call happens. By the time anyone responds, the customer has already called two competitors.`,
    whoFor: [
      "Real estate teams managing inbound property inquiries across multiple channels",
      "B2B service businesses with inbound demos and consultation requests",
      "SDR and inside sales teams running outbound with multi-touch follow-up",
      "Mortgage, financial services, and any high-intent lead business where speed matters",
    ],
    signs: [
      "First contact to lead response takes longer than it should — competitor contact often happens faster",
      "Leads fall through gaps between shifts, weekends, and time zones",
      "No visibility into which sources actually convert to closed pipeline",
      "CRM data is stale because updates depend on reps remembering to log activity",
    ],
    builds: [
      "Speed-to-lead workflows with sub-60s auto-response and routing",
      "SMS, email, and call sequences with conditional branching by lead state",
      "CRM data hygiene automation keeping records current without manual updates",
      "Lead scoring logic based on engagement signals and source quality",
      "Pipeline reporting dashboards with source attribution and agent performance",
    ],
    integrations: [
      "HubSpot, Salesforce, Pipedrive, Zoho CRM",
      "Twilio, DialonCloud (call and SMS)",
      "Google Ads, Facebook Lead Ads (lead capture)",
      "ActiveCampaign, Klaviyo (nurture)",
      "Calendly, Google Calendar (booking)",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Lead-flow audit",
        body: "Where leads come from, where they sit, who touches them, how long response takes, and where they leak — measured with real data.",
      },
      {
        phase: "02",
        title: "Speed-to-lead implementation",
        body: "Instant routing, auto-SMS, auto-call, and notification logic connected to your CRM. Sub-60-second response from form submission.",
      },
      {
        phase: "03",
        title: "Nurture sequence build",
        body: "Email and SMS sequences for cold, warm, post-meeting, and stalled states. Automated re-engagement on leads that go quiet.",
      },
      {
        phase: "04",
        title: "Reporting and optimization",
        body: "Speed-to-lead, contact rate, conversion by source, agent performance — visible to sales leadership and used in weekly review.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Lead-flow audit",
        body: "Where leads come from, where they sit, who touches them, and where they leak.",
      },
      {
        step: "02",
        title: "Speed-to-lead automation",
        body: "Instant routing, notifications, auto-call, SMS confirmation, and follow-up cadences — wired to your CRM and your phone system.",
      },
      {
        step: "03",
        title: "Lifecycle nurture",
        body: "Email and SMS sequences for cold, warm, and post-meeting states. Automated re-engagement on stalled leads.",
      },
      {
        step: "04",
        title: "Reporting",
        body: "Speed-to-lead, contact rate, conversion by source, agent performance — visible to sales leadership.",
      },
    ],
    outcomes: [
      "Speed-to-lead workflows",
      "CRM-connected follow-up sequences",
      "Pipeline reporting and source attribution",
    ],
    services: [
      "business-process-automation",
      "api-integrations",
      "email-marketing-systems",
      "paid-ads-campaign-management",
      "custom-software-development",
    ],
    relatedInsightSlugs: ["automation-flows"],
    relatedCases: ["dialoncloud-crm-dialer"],
    credibilityStrip: [
      {
        stat: "Speed-to-lead",
        label:
          "Workflows can be designed for near-instant acknowledgement and routing when CRM, forms, and channels support it",
      },
      {
        stat: "Contact rate",
        label:
          "Improvement depends on lead source, timing, message quality, and team follow-up process",
      },
      {
        stat: "Automated",
        label:
          "Coverage can support nights, weekends, and off-hours with appropriate routing and messaging rules",
      },
    ],
    successLooks:
      "Success means every lead is captured, routed, acknowledged, followed up, and measured without depending on a sales rep remembering the next step. Sales leadership can see response time, contact rate, source quality, and pipeline movement.",
    testimonialId: "T010",
    heroCTA: "Ready to improve your lead follow-up system?",
    cta: {
      heading: "Ready to improve your lead follow-up system?",
      body: "Book a free 30-minute triage call. We’ll review your lead capture, routing, call/SMS/email follow-up, and CRM update flow.",
      primaryLabel: "Improve your lead follow-up system",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    productProof: {
      slug: "dialoncloud",
      eyebrow: "The system behind the follow-up",
      heading: "DialOnCloud keeps the rules, your AI does the drafting",
      body: "Follow-up speed is a rules problem first. DialOnCloud is the system of record for contacts, campaigns, rules and compliance across email, SMS and calls, and it works with the AI you already use, connected over MCP. Your AI gets read access, anything it writes is a draft, and your people approve.",
      points: [
        "One record for calls, SMS and email, with the rules and compliance around it",
        "Connect your own AI or LLM over MCP: read access, draft-only writes",
        "A deliverability-grade send path: suppression, rate limits, warm-up and automatic back-off",
        "In-browser calling, so reps can call a lead straight from the page",
      ],
      shots: [],
    },
    relatedProducts: ["dialoncloud"],
    contextNote: {
      title: "Follow-up speed is a system problem",
      body: "Lead follow-up should not depend only on individual discipline. The system should capture, route, acknowledge, remind, and track every lead so sales teams can focus on conversations instead of chasing manual updates.",
    },
    faq: [
      {
        q: "Do you replace our CRM?",
        a: "Almost never. We build on top of HubSpot, Salesforce, Pipedrive, Zoho, or whatever you run. The CRM stays; the automation layer wraps it.",
      },
      {
        q: "Can you connect calls and SMS?",
        a: "Yes — Twilio, our DialonCloud product, or your existing telephony stack. Call recording, transcripts, and lead-state updates are automatic.",
      },
      {
        q: "How fast can speed-to-lead get?",
        a: "Sub-60-second auto-response is normal. Sub-5-minute human contact is achievable when paired with on-call rotation.",
      },
      {
        q: "Does this work for real estate specifically?",
        a: "It is one of our core focus areas — property inquiry workflows, agent assignment, follow-up, and listing alerts are all covered.",
      },
    ],
  },
  {
    slug: "logistics-system-modernization",
    promo: {
      eyebrow: "Dispatch-to-invoice leak audit",
      title: "Where does the money leak between dispatch and invoice?",
      body: "We map your quote, tracking and dispute surface against the leak points we found rebuilding a freight operator's core.",
      ctaLabel: "Request the audit",
      ctaHref: "/for/freight-operators/leak-audit/",
      storageKey: "zs-sol-logistics-system-modernization-seen",
    },
    heroNote: "The industry we know coldest. We have shipped this, and we still run it.",
    scope: [
      "Carrier onboarding and connector configuration",
      "Automated dispatch assignment on cost and SLA rules",
      "Real-time shipment tracking and status sync",
      "Exception detection, escalation and dispute handling",
      "Proof of delivery capture through to invoicing",
      "Warehouse visibility and pallet-label operations",
    ],
    promise: "Dispatch, TMS and invoicing as one system.",
    layers: [true, true, true, false],
    num: "07",
    title: "Logistics System Modernization",
    tag: "Logistics",
    shortTitle: "Logistics Modernization",
    h1: "Logistics System Modernization for EDI, API, Dispatch, and Tracking",
    seoTitle:
      "Logistics System Modernization",
    seoDesc:
      "EDI and API integrations, dispatch, tracking and carrier connectors as one operation — including taking fulfillment straight in from a connected storefront.",
    desc: "EDI/API workflows, freight, dispatch, tracking, inventory movement, and TMS-style systems — built for the way modern logistics actually operates.",
    problem: `Logistics operations run on integration debt. Every carrier has a different API. Every WMS a different data model. Finance runs on an ERP implemented before the current carrier mix existed. The ops team is the integration layer — manually reconciling, re-keying, and exception-handling work that should be automated.`,
    whoFor: [
      "3PL operations leaders managing multiple carrier and client connections",
      "Freight and shipping companies whose tech stack was not designed for current volumes",
      "Ecommerce brands at the scale where carrier failures become operational emergencies",
      "Engineering teams responsible for WMS, TMS, or ERP modernization",
    ],
    signs: [
      "Ops team manually reconciling shipment data between systems every day",
      "A carrier API going down causes an operational emergency, not just a notification",
      "No real-time visibility into dispatch status, dwell time, or exception backlog",
      "Onboarding a new carrier takes weeks because there is no standard integration path",
    ],
    builds: [
      "Carrier integration layers handling EDI, API, and FTP in a unified connector model",
      "Event-driven dispatch and tracking pipelines with idempotent handlers",
      "Exception automation covering the issues that follow a pattern",
      "TMS-style tooling for dispatch management, routing, and carrier selection",
      "Partner onboarding portal so carriers and suppliers can self-serve integration",
    ],
    integrations: [
      "Delhivery, Bluedart, FedEx, UPS, Shiprocket, XpressBees",
      "SAP, Oracle WMS, HighJump, Manhattan",
      "Custom EDI over AS2/SFTP",
      "PostgreSQL, Kafka, Redis (event infrastructure)",
      "Internal ERPs and finance systems",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Integration map",
        body: "Every system, every data flow, every manual handoff documented. Integration gaps ranked by operational cost — frequency × consequence.",
      },
      {
        phase: "02",
        title: "Event-driven backbone",
        body: "Central integration layer with canonical data model, idempotent event handlers, and data contracts every system speaks.",
      },
      {
        phase: "03",
        title: "Exception automation",
        body: "The exceptions that follow a pattern automated. The rest surfaced to ops with full context and one-click resolution.",
      },
      {
        phase: "04",
        title: "Partner onboarding",
        body: "Integration spec, sandbox, and self-service onboarding portal so new carriers can connect without engineering involvement.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Integration map",
        body: "Every system, every data flow, every manual handoff. We identify the highest-cost integration gaps first.",
      },
      {
        step: "02",
        title: "Event-driven backbone",
        body: "A central integration layer with idempotent event handlers, data contracts, and a canonical data model — every system speaks one language.",
      },
      {
        step: "03",
        title: "Exception automation",
        body: "Automate the exceptions that follow a pattern; surface the rest with full context and one-click action.",
      },
      {
        step: "04",
        title: "Partner onboarding",
        body: "Integration spec and sandbox so new carriers, partners, and suppliers can self-serve integration without your engineering team.",
      },
    ],
    outcomes: [
      "Carrier-agnostic integration layer",
      "Event-driven dispatch and tracking",
      "Exception automation and observability",
    ],
    services: [
      "api-integrations",
      "application-modernization",
      "custom-software-development",
      "internal-tools",
      "business-process-automation",
      "devops-cloud",
    ],
    relatedInsightSlugs: ["ci-cd-pipelines"],
    relatedCases: [
      "trend-transport-logistics-automation",
      "myspacover-ecommerce-automation",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Integrating logistics, carrier, dispatch, WMS, TMS, ERP, and finance workflows",
      },
      {
        stat: "Dispatch time",
        label:
          "Reduction depends on current process complexity, carrier response times, and exception volume",
      },
      {
        stat: "Observability",
        label: "Added through event logs, dashboards, and exception queues",
      },
    ],
    successLooks:
      "Success means logistics teams no longer act as the manual integration layer between carriers, WMS, TMS, ERP, and finance systems. Shipment events, exceptions, tracking, reconciliation, and partner onboarding become visible, structured, and easier to automate.",
    testimonialId: "T003",
    heroCTA: "Ready to modernize a logistics workflow?",
    cta: {
      heading: "Ready to modernize a logistics workflow?",
      body: "Book a free 30-minute triage call. We’ll review your EDI/API, dispatch, tracking, carrier, or exception workflow and suggest a practical modernization path.",
      primaryLabel: "Discuss logistics modernization",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    contextNote: {
      title: "EDI to API modernization without breaking operations",
      body: "Many logistics teams still rely on EDI, FTP, spreadsheets, and manual reconciliation. We help modernize these workflows by creating API-ready integration layers while still supporting legacy EDI where your systems require it.",
    },
    faq: [
      {
        q: "How many carriers do you integrate?",
        a: "Major carriers across India, SE Asia, and EMEA — Delhivery, Bluedart, DTDC, Ecom Express, XpressBees, Shiprocket, plus international. New carrier integration typically 2–3 weeks.",
      },
      {
        q: "Can you integrate with our existing WMS?",
        a: "In most cases yes — SAP, Oracle WMS, HighJump, Manhattan, custom systems.",
      },
      {
        q: "What happens when a carrier API goes down?",
        a: "Queueing, retry-with-backoff, and dead-letter queues. A carrier outage becomes an ops notification, not an emergency.",
      },
      {
        q: "Can the platform support new carriers as we expand?",
        a: "Yes — plugin architecture by design. New carriers added in days, not quarters.",
      },
    ],
  },
  {
    slug: "application-modernization",
    promo: {
      eyebrow: "Modernization risk read",
      title: "What breaks first if that system stays as it is?",
      body: "We read the surface, name the riskiest dependency, and sequence a path that keeps the lights on while it changes.",
      ctaLabel: "Book the risk read",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-application-modernization-seen",
    },
    heroNote: "The rewrite that stops the business is the one that never finishes.",
    scope: [
      "Observability and deployment pipeline first",
      "Highest-risk, lowest-coupling capability extracted first",
      "Data model separation with dual-write and reconciliation",
      "Interface stabilized before internals are changed",
      "Legacy path retired only after the numbers match",
      "Runbooks and architecture notes as deliverables",
    ],
    promise: "Modernized in steps, each one reversible.",
    layers: [true, true, true, false],
    num: "08",
    title: "Application Modernization",
    tag: "Modernization",
    shortTitle: "Application Modernization",
    h1: "Replace a Legacy System Without Stopping the Business",
    seoTitle: "Legacy System Replacement Without Downtime",
    seoDesc:
      "The legacy system is not the problem \u2014 what it costs you every month is. How we replace one in stages, with the business still running and no big-bang cutover.",
    desc: "Migrate legacy systems to modern, cloud-native architectures without disrupting the business.",
    problem: `Legacy codebases do not announce themselves as problems — they announce themselves as symptoms. Quarterly releases because deploys are too risky. Features that take three engineers six weeks because the monolith is entangled. Infra bills that grow faster than revenue. The business is paying a compounding tax every sprint.`,
    whoFor: [
      "Engineering leaders with a legacy codebase slowing every roadmap decision",
      "CTOs preparing for a funding round or acquisition where technical due diligence matters",
      "Businesses running on-premise systems with no path to cloud or modern tooling",
      "Teams whose release cycle is quarterly because deploys are too risky to do more often",
    ],
    signs: [
      "Any change in one area risks breaking something unrelated — the test suite does not catch it",
      "A new feature requires understanding and modifying code written years ago by people who have left",
      "Infrastructure costs growing faster than revenue with no clear explanation",
      "The team has stopped proposing improvements because the cost of change is too high",
    ],
    builds: [
      "Strangler-fig migration architecture replacing legacy systems incrementally",
      "Microservices extraction with defined domain boundaries and data contracts",
      "CI/CD pipelines, observability stack, and runbooks shipped alongside each migration slice",
      "Cloud migration from on-premise with zero-downtime cutover plans",
      "API gateway layer enabling modern consumers to sit in front of legacy backends during transition",
    ],
    integrations: [
      "AWS, GCP, Azure (any cloud provider)",
      "Docker, Kubernetes, Terraform",
      "GitHub Actions, GitLab CI, CircleCI",
      "Datadog, Grafana, PagerDuty",
      "Any legacy system — SAP, Oracle, custom monoliths",
    ],
    roadmap: [
      {
        phase: "01",
        title: "System audit",
        body: "Codebase, dependencies, data flows, integration points, and undocumented behavior — mapped before anything is touched. Risk areas identified with severity.",
      },
      {
        phase: "02",
        title: "Migration strategy",
        body: "Strangler-fig, parallel run, or incremental extraction chosen against team size, risk tolerance, and timeline. Trade-offs written down before work starts.",
      },
      {
        phase: "03",
        title: "Incremental delivery",
        body: "Each sprint delivers a tested slice running in production alongside the old system. No big-bang cutover. Rollback always one step away.",
      },
      {
        phase: "04",
        title: "Observability and handover",
        body: "CI/CD, dashboards, alerts, and runbooks ship in sprint one. The team gets healthier infrastructure and documentation before the engagement closes.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "System audit & risk map",
        body: "Codebase, dependencies, data flows, integrations, and undocumented behavior — mapped, not guessed.",
      },
      {
        step: "02",
        title: "Migration strategy",
        body: "Strangler-fig, parallel run, or incremental extraction — chosen against your team size, risk tolerance, and timeline.",
      },
      {
        step: "03",
        title: "Incremental delivery",
        body: "Each sprint delivers a tested slice of the new system running in production alongside the old. No big-bang cutover.",
      },
      {
        step: "04",
        title: "Observability from day one",
        body: "CI/CD, alerts, dashboards, and runbooks ship in sprint one. The system gets healthier in real time.",
      },
    ],
    outcomes: [
      "Incremental modernization without disruption",
      "CI/CD and observability from day one",
      "Architecture that supports faster releases",
    ],
    services: [
      "application-modernization",
      "devops-cloud",
      "performance-optimization",
      "custom-software-development",
      "web-development",
      "ui-ux-design",
      "api-integrations",
    ],
    relatedInsightSlugs: ["legacy-system-risks", "migration-strategies"],
    relatedCases: [
      "myspacover-ecommerce-automation",
      "kitcheck-platform-support",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Modernizing legacy applications, outdated interfaces, APIs, databases, deployment pipelines, and operational workflows",
      },
      {
        stat: "Scope",
        label:
          "Modernization depends on current architecture, business risk, and release constraints",
      },
      {
        stat: "Approach",
        label:
          "Representative modernization roadmap — incremental, not a risky rewrite",
      },
    ],
    successLooks:
      "Success means the business can keep operating while the system becomes easier to maintain, deploy, extend, monitor, and scale. Modernization should reduce risk, not create a rewrite project that blocks the business.",
    testimonialId: "T007",
    heroCTA: "Ready to audit your legacy system?",
    cta: {
      heading: "Ready to audit your legacy system?",
      body: "Book a free 30-minute triage call. We’ll review your current application, risk areas, deployment constraints, and modernization options.",
      primaryLabel: "Audit your legacy system",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    contextNote: {
      title: "Modernize without stopping the business",
      body: "We prefer incremental modernization where possible. Instead of forcing a full rewrite, we identify the highest-risk parts of the system, create safer interfaces, improve deployment and monitoring, and replace fragile modules in phases.",
    },
    faq: [
      {
        q: "How long does modernization take?",
        a: "Small services 6–8 weeks. Full platform transformations 4–9 months. We do an upfront diagnostic for a realistic range.",
      },
      {
        q: "Rewrite or migrate incrementally?",
        a: "Overwhelmingly incremental. Full rewrites fail more often than they succeed. We use strangler-fig and parallel-run patterns.",
      },
      {
        q: "Will our team be able to maintain the new system?",
        a: "Yes, by design. Documentation, runbooks, and tested code every sprint. We train the team as we build, not in a handover at the end.",
      },
      {
        q: "How do you handle undocumented legacy behavior?",
        a: "By instrumenting the system before touching it. We log inputs and outputs at integration points for 2–4 weeks, then use that data as a test oracle.",
      },
    ],
  },
  {
    slug: "mvp-to-platform",
    promo: {
      eyebrow: "Scale readiness read",
      title: "Will your MVP survive the next 10x?",
      body: "We read the architecture, name the first three things to break under load, and sequence what to harden before it bites.",
      ctaLabel: "Book the readiness read",
      ctaHref: BOOKING_URL,
      storageKey: "zs-sol-mvp-to-platform-seen",
    },
    heroNote: "The rewrite is not caused by growth. It is caused by three decisions taken in a hurry.",
    scope: [
      "Tenancy model and data isolation strategy",
      "Plan, entitlement and proration logic",
      "Roles, scopes, invitations and audit trails",
      "Self-serve signup, trial and provisioning",
      "Admin and support tooling for your team",
      "Event instrumentation and product analytics",
    ],
    promise: "Three decisions before the second customer.",
    layers: [true, true, true, false],
    num: "09",
    title: "MVP to Platform",
    tag: "Product",
    shortTitle: "MVP to Platform",
    h1: "MVP to Platform Development for Startups and Growing Teams",
    seoTitle: "MVP to Platform Development",
    seoDesc:
      "MVPs and platforms with auth, billing, dashboards and CI/CD, built so the second and third systems you add plug in rather than fork the data.",
    desc: "Idea validation, MVP, product workflows, dashboards, and scalable platform development — engineered for real users from day one.",
    problem: `Most MVPs either never ship or ship the wrong thing. The "ship fast" advice produces prototypes that break with real users, infra that cannot scale past 100 customers, and a codebase that needs a full rewrite before the seed round closes. The result is slower, not faster.`,
    whoFor: [
      "Founders validating a product idea who need working software, not a prototype",
      "Seed-stage startups that need an investor-ready codebase, not a hackathon project",
      "Product teams launching a new product or platform alongside an existing business",
      "Growing companies that need a platform built for thousands of users when they currently have a handful",
    ],
    signs: [
      "The current prototype lives in a founder laptop and cannot support real users",
      "No auth, billing, observability, or CI/CD — the team rebuilds the same infrastructure every project",
      "Every new feature is three times harder than expected because there is no foundation",
      "Investors or enterprise customers are asking questions the current system cannot answer",
    ],
    builds: [
      "Production-grade MVP with auth, billing, multi-tenancy, and observability from day one",
      "Customer-facing product workflows engineered for real users at realistic scale",
      "Admin portal and ops tooling shipped alongside the product, not as an afterthought",
      "CI/CD, error monitoring, and analytics instrumented from sprint one",
      "Post-launch iteration infrastructure: feature flags, A/B testing, analytics dashboards",
    ],
    integrations: [
      "Stripe, Paddle (billing and subscriptions)",
      "Auth0, Clerk, NextAuth (authentication)",
      "PostgreSQL, Redis, S3",
      "Segment, Mixpanel, PostHog (analytics)",
      "Intercom, Customer.io (engagement)",
    ],
    roadmap: [
      {
        phase: "01",
        title: "Scope definition",
        body: "Single user journey that converts the target customer identified. Everything else deferred. Scope disagreements resolved before build starts.",
      },
      {
        phase: "02",
        title: "Foundation sprint",
        body: "Auth, billing, CI/CD, error monitoring, and analytics instrumented. The boring infrastructure that lets the team ship safely every week.",
      },
      {
        phase: "03",
        title: "Core product sprint",
        body: "The scoped user journey built, tested, and put in front of real users or investors. Weekly demos every Friday — not status reports.",
      },
      {
        phase: "04",
        title: "Launch and iteration",
        body: "Launch with instrumented analytics. Iteration based on real user data with feature flags enabling safe rollout. Handover or ongoing retainer.",
      },
    ],
    approach: [
      {
        step: "01",
        title: "Ruthless scope",
        body: "Scope to the single user journey that converts your target customer. Everything else is a later sprint.",
      },
      {
        step: "02",
        title: "Production foundation",
        body: "Auth, billing, multi-tenancy, observability, and CI/CD from week one — the boring infrastructure that lets you ship safely every week.",
      },
      {
        step: "03",
        title: "Weekly demos",
        body: "Every Friday a working demo, not a status report. Software you can put in front of users or investors.",
      },
      {
        step: "04",
        title: "Platform iteration",
        body: "After launch, instrumented iteration on the metrics that matter. We stay involved as long as you want.",
      },
    ],
    outcomes: [
      "Scoped v1 that supports real users",
      "Auth, billing, and observability from sprint one",
      "Post-launch iteration foundation",
    ],
    services: [
      "custom-software-development",
      "ui-ux-design",
      "web-development",
      "devops-cloud",
      "api-integrations",
      "technical-seo",
    ],
    relatedInsightSlugs: ["ci-cd-pipelines", "ai-workflows"],
    relatedCases: [
      "deskchime-team-workflow-automation",
      "folioripple-resume-portfolio",
    ],
    credibilityStrip: [
      {
        stat: "Experience",
        label:
          "Building MVPs, internal products, SaaS-style platforms, and production-grade foundations",
      },
      {
        stat: "Launch timeline",
        label:
          "Depends on scope, integrations, review cycles, and product complexity",
      },
      {
        stat: "Foundation",
        label:
          "Clean architecture, observability, analytics, deployment process, and documentation — not a fundraising guarantee",
      },
    ],
    successLooks:
      "Success means the first version is small enough to launch, but strong enough to support real users, analytics, iteration, and future product development without needing an immediate rewrite.",
    testimonialId: "T006",
    heroCTA: "Ready to plan your MVP-to-platform roadmap?",
    cta: {
      heading: "Ready to plan your MVP-to-platform roadmap?",
      body: "Book a free 30-minute triage call. We’ll review your product idea, current stage, core workflow, and technical foundation needed for launch and iteration.",
      primaryLabel: "Plan your MVP-to-platform roadmap",
      primaryUrl: "/contact",
      secondaryLabel: "See relevant work",
      secondaryUrl: "/case-studies",
      trustText: "Free triage call · No commitment · Practical next step",
    },
    relatedProducts: ["deskchime", "iamvector", "dialoncloud", "folioripple"],
    contextNote: {
      title: "What we intentionally do not build in v1",
      body: "We do not build every feature in the first version. We scope the first release around one core user journey, instrument usage, and create a foundation that can support iteration without a rewrite.",
    },
    faq: [
      {
        q: "How fast can you ship?",
        a: "Focused v1s in 4 weeks. Typical SaaS MVP with auth, billing, and a core workflow runs 8–10 weeks. Constraint is scope discipline, not engineering speed.",
      },
      {
        q: "Will the MVP survive scale?",
        a: "Yes — engineered with scale in mind from the start. We don't over-engineer, but we don't make choices that require rewrites when traffic grows.",
      },
      {
        q: "Do you help with product strategy?",
        a: "Yes. We have a point of view on what should be in the MVP and we share it. The call is yours; the honest read is ours.",
      },
      {
        q: "What happens after launch?",
        a: "Structured handover (docs, runbooks, ADRs, training) and an optional retainer for iteration. Both planned from day one.",
      },
    ],
  },
];

// ────────────────────────────── SERVICE PILLARS ──────────────────────────────

export interface ServicePillar {
  slug: string;
  num: string;
  title: string;
  /**
   * A shorter form of the same name, for surfaces where the full title will not
   * fit — today only the footer's columns. It is never a *second* name: it must
   * be a truncation of `title`, and anything that renames the record it links
   * to is the defect AGENTS.md describes. Omit it wherever the full title fits.
   */
  shortTitle?: string;
  tagline: string;
  seoTitle: string;
  seoDesc: string;
  intro: string;
  whoFor: string[];
  promises: string[];
  subServiceSlugs: string[];
  relatedSolutionSlugs: string[];
  /**
   * Further reading for the pillar overview. Added 2026-08-28: all four pillars
   * had none, and two of them (/services/ai-automation and
   * /services/cloud-devops-reliability) are redirect destinations for retired
   * legacy posts — so they *receive* search traffic and offered it nowhere to go.
   */
  relatedInsightSlugs?: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "core-engineering",
    num: "01",
    title: "Core Engineering",
    tagline: "Reliable digital systems for growing businesses.",
    seoTitle: "Core Engineering Services",
    seoDesc:
      "Custom software, web and mobile apps, internal tools, dashboards and portals — built to talk to the systems you already run, not to sit beside them.",
    intro: `We design and build the digital systems your business depends on — custom software, web and mobile applications, internal tools, admin dashboards, customer portals, and the API platforms that connect them.`,
    whoFor: [
      "Growing teams whose off-the-shelf stack has hit its ceiling",
      "Companies building a new product or platform from the ground up",
      "Operations teams drowning in spreadsheets and manual handoffs",
      "Founders who need a real production-grade MVP, not a prototype",
    ],
    promises: [
      "Senior engineers from day one",
      "Two-week sprints with weekly working demos",
      "Full IP ownership and clean handover",
      "Documentation and runbooks shipped with every release",
    ],
    subServiceSlugs: [
      "custom-software-development",
      "web-development",
      "mobile-app-development",
      "internal-tools",
      "api-integrations",
    ],
    relatedSolutionSlugs: [
      "internal-tools-dashboards",
      "mvp-to-platform",
      "application-modernization",
    ],
    relatedInsightSlugs: ["mvp-engineering-guide", "ci-cd-pipelines", "what-is-nativephp-a-detailed-guide-for-beginners-and-developers"],
  },
  {
    slug: "ai-automation",
    num: "02",
    title: "AI & Automation",
    tagline: "Smarter business systems through practical AI and automation.",
    seoTitle: "AI & Automation Services",
    seoDesc:
      "AI workflow automation, RAG knowledge systems and process automation — applied inside the systems that already hold your work, where it closes a real gap.",
    intro: `We build AI-enabled workflows, automation systems, RAG knowledge tools, GenAI assistants, LLM applications, and decision-support systems that reduce manual work and help teams operate smarter. We use AI where the work involves language, context, judgment, summarization, retrieval, classification, or decision support — and reliable automation everywhere else.`,
    whoFor: [
      "Teams losing hours per week to repetitive manual work",
      "Companies sitting on a knowledge base no one can search",
      "Operations leaders who want decision support, not just dashboards",
      "Businesses that piloted AI and need to take it to production",
      "Product teams who need an internal copilot, customer assistant, or AI-powered search",
    ],
    promises: [
      "AI where it moves the number, automation where it does not",
      "Eval harnesses before models — measurable quality from day one",
      "Cost caps, fallbacks, and monitoring on every production AI system",
      "Auditable, reversible automations — humans stay in the loop",
    ],
    subServiceSlugs: [
      "ai-workflow-automation",
      "rag-knowledge-systems",
      "business-process-automation",
      "mcp-server-development",
    ],
    relatedSolutionSlugs: [
      "ai-business-automation",
      "workflow-automation",
      "crm-lead-automation",
    ],
    relatedInsightSlugs: ["ai-automation-guide", "rag-vs-fine-tuning", "ai-coding-agents-in-an-existing-codebase"],
  },
  {
    slug: "cloud-devops-reliability",
    num: "03",
    title: "Cloud, DevOps & Reliability",
    shortTitle: "Cloud & Reliability",
    tagline: "Modernized, stable, scalable software systems.",
    seoTitle: "Cloud, DevOps & Reliability Engineering",
    seoDesc:
      "Cloud setup, CI/CD, modernization, performance engineering and monitoring — the layer that keeps a connected system up as more of the business runs on it.",
    intro: `We modernize and stabilize the software systems that growing businesses run on — cloud setup, CI/CD, application modernization, performance engineering, monitoring, and deployment automation.`,
    whoFor: [
      "Engineering teams stuck on monthly, manual deploys",
      "Businesses with a legacy platform that is slowing every roadmap",
      "Companies whose cloud bill keeps growing faster than revenue",
      "Teams without observability, runbooks, or a real on-call rotation",
    ],
    promises: [
      "Trunk-based CI/CD with automated test gates",
      "Observability — metrics, logs, traces — connected to dashboards you use",
      "Documented on-call playbooks, not tribal knowledge",
      "Cloud-cost discipline as part of every modernization",
    ],
    subServiceSlugs: [
      "devops-cloud",
      "application-modernization",
      "performance-optimization",
    ],
    relatedSolutionSlugs: [
      "application-modernization",
      "logistics-system-modernization",
    ],
    relatedInsightSlugs: ["migration-strategies", "legacy-system-risks", "logistics-tech-modernization"],
  },
  {
    slug: "growth-engineering-creative",
    num: "04",
    title: "Growth Engineering & Creative Production",
    shortTitle: "Growth & Creative",
    tagline:
      "Technical execution, creative systems, and production output that support visibility, conversion, and growth.",
    seoTitle: "Growth Engineering & Creative Production",
    seoDesc:
      "Technical SEO, lifecycle email, UI/UX, product video and campaign creative — wired to the same customer data your storefront and operations already run on.",
    intro: `Growth is not only about campaigns. It needs the right systems, the right message, and the right creative assets. Zasya combines technical SEO, email marketing, UI/UX, video production, graphic design, and campaign assets to help businesses communicate better, convert better, and grow with consistency.`,
    whoFor: [
      "Ecommerce and B2B teams whose email is underperforming",
      "Companies whose SEO is technically broken before content can compound",
      "Product teams that need a design system, not just screens",
      "Marketing leaders who want systems that outlast their tenure",
      "Product teams and founders who need video assets for launches or demos",
      "Creators and brands who need consistent YouTube or social media output",
    ],
    promises: [
      "Email and SEO treated as engineering disciplines",
      "Design systems built to be shipped, not just presented",
      "Production video and creative assets delivered to brief, not concepts",
      "Attribution and measurement wired in from the start",
    ],
    subServiceSlugs: [
      "email-marketing-systems",
      "technical-seo",
      "paid-ads-campaign-management",
      "ui-ux-design",
      "video-production",
      "graphic-design",
    ],
    relatedSolutionSlugs: [
      "email-marketing-automation",
      "ecommerce-operations-automation",
    ],
    relatedInsightSlugs: ["conversion-optimization", "klaviyo-email-strategy", "a-step-by-step-guide-to-implementing-schema-markup"],
  },
];

// ────────────────────────────── SERVICES ──────────────────────────────

export interface AITool {
  name: string;
  tagline: string;
  desc: string;
  features: string[];
  ctaLabel: string;
  ctaNote: string;
}

/**
 * The Mechanism band — BrandGuidelines §10's figure for a service page:
 * "a pipeline with a decision gate". `service-ai-workflow-automation.dc.html`
 * (lines 92-159) is the only artboard that draws one, and it is the drawing
 * this shape follows: a row of nodes ending in the gate, a fork into two
 * labeled branches, and one sink both branches write to.
 *
 * ⚠️ Optional, and safe to be. The band is ink, and the drawn light bands
 * alternate correctly with all three ink bands removed — so a service with no
 * mechanism drawn simply does not render one and the metre still holds. A
 * *light* band cannot be gated this way. See doc/services-audit.md §0.
 */
export interface MechanismStep {
  /** Mono kicker — the step's role. `intake`, `extract`, `gate`, `review`. */
  kind: string;
  /**
   * The numeral, written not derived. The drawn sequence runs 01…04, then
   * 05a / 05b across the fork, then 06 — which array position cannot produce.
   */
  n?: string;
  /** One line, no more. */
  title: string;
  /** Optional supporting line. */
  body?: string;
  /** `gate` draws the accent border: the decision that makes it safe. `end` is the sink. */
  tone?: 'default' | 'gate' | 'end';
}

export interface MechanismBranch {
  /**
   * The mono label over the branch.
   *
   * ⚠️ No proportions. The artboard reads "Above threshold · ~80% of volume";
   * that is an outcome claim about our own deployed systems with no row in
   * `00-claims-register.md`. The label says which path, never how much of it.
   */
  label: string;
  /** `accent` is the automated path, `dim` the one a person picks up. */
  tone?: 'accent' | 'dim';
  step: MechanismStep;
}

export interface ServiceMechanism {
  /** The nodes before the fork. The last one should be the gate. */
  steps: MechanismStep[];
  /** Exactly two, or none. A fork with one arm is a sequence. */
  branches?: [MechanismBranch, MechanismBranch];
  /** The sink both branches write to. */
  end?: MechanismStep;
  /** Required. §10: figures are "always captioned, always describing a real mechanism". */
  caption: string;
}

export interface ServiceSection {
  eyebrow: string;
  title: string;
  lede?: string;
  items: { name: string; body: string; link?: { label: string; href: string } }[];
  /** One closing link under the grid. */
  link?: { label: string; href: string };
}

export interface Service {
  slug: string;
  num: string;
  title: string;
  /**
   * A shorter form of the same name, for surfaces where the full title will not
   * fit — today only the footer's columns. It is never a *second* name: it must
   * be a truncation of `title`, and anything that renames the record it links
   * to is the defect AGENTS.md describes. Omit it wherever the full title fits.
   */
  shortTitle?: string;
  pillar: string;
  seoTitle: string;
  seoDesc: string;
  desc: string;
  whatWeDeliver: string[];
  stack: string[];
  relatedSolutionSlugs: string[];
  relatedIndustrySlugs?: string[];
  relatedCaseSlugs?: string[];
  relatedInsightSlugs?: string[];
  whyZasya?: Array<{ t: string; d: string }>;
  klaviyoBadge?: boolean;
  whoFor?: string[];
  faq: FAQ[];
  problems?: string[];
  /**
   * The Engagement band. `body` is the sentence under the cell title — the
   * same shape `Solution.roadmap` has carried since the solutions pass; the
   * service cells rendered title-only because the field had nowhere to put one.
   *
   * ⚠️ `phase` is the data's own week label. The artboard draws narrower ones
   * ("Weeks 2-3", "Weeks 4-6") than the data's open-ended ranges, and a week
   * count is a claim about delivery time — doc/v4-conformance.md §3 made the
   * same call for solutions. Take the data's.
   */
  engagementProcess?: Array<{ phase: string; title: string; body?: string }>;
  relatedServiceSlugs?: string[];
  heroCTA?: string;
  testimonialId?: string;
  h1?: string;
  /**
   * The phrase inside `h1` that carries the accent, rendered as an inline
   * `<em>` — mint italic, via the global `.v3-h1 em` rule in `v3.css`.
   *
   * ⚠️ OPTIONAL, AND ABSENT IS THE NORMAL CASE. Sixteen of the seventeen
   * service artboards draw their h1 with no accent at all, so a record without
   * this field renders a plain string and that is correct. The one exception is
   * `service-ai-workflow-automation.dc.html`, which draws an inline accent —
   * the only service board that does.
   *
   * ⚠️ IT MUST APPEAR VERBATIM IN `h1`. The hero splits on it; a phrase that
   * has stopped matching costs the accent and renders the heading whole, which
   * is a degraded heading rather than a broken page. Do not use it on a heading
   * that already carries a row-level accent — `v3.css` documents why a tinted
   * row has nothing left to emphasise.
   */
  h1Accent?: string;
  shortDescription?: string;

  /* ── Authored copy with no drawn home ──────────────────────────────────
     BrandGuidelines §07 fixes the detail page's band order, and the one
     complete service artboard — `service-ai-workflow-automation.dc.html` —
     draws fourteen bands. These three are real, written copy that none of
     those fourteen carries, so nothing renders them.

     They are kept rather than deleted because the words are good and the
     drawing is what is missing — but **do not add a renderer for one.**
     §07's rule is that sections may be dropped, never reordered, and bands
     invented in code are how this template reached seventeen against a drawn
     fourteen (see doc/services-audit.md §1). Restoring any of them means
     drawing the band first, which is a design question.

     ⚠️ `aiTool` is set on one service (`technical-seo`) and its band carried
     that page's only mid-page /contact button. The page still closes on
     `CtaBlock`. Same note doc/v4-conformance.md §3 recorded for the two
     link-bearing bands dropped from solutions. ────────────────────────── */
  aiTool?: AITool;
  serviceSections?: Array<{ title: string; desc: string }>;
  projectTypes?: string[];
  /**
   * The "Where it fits" band — artboard 180-204, on ink.
   *
   * `title` and `body` were already this band's h2 and pull-quote; `fits` and
   * `refuses` are the two opposed lists it draws between them. The opposed
   * pair renders only when both lists exist, so the h2 and quote can still
   * stand alone.
   */
  principlesSection?: { title: string; body: string; fits?: string[]; refuses?: string[] };
  /**
   * The mono line under the hero's action row, over a `--hair2` rule.
   * `Solution.heroNote` and `INDUSTRIES[].heroNote` are the same field for the
   * same slot — `DetailHero`'s `note` prop.
   *
   * ⚠️ Not the artboard's line. The drawing reads "We refuse this work more
   * often than we sell it", which is a comparative claim about our own sales
   * record with no register row. These say what the service is scoped to.
   */
  heroNote?: string;
  /** The Mechanism band. See `ServiceMechanism`. */
  mechanism?: ServiceMechanism;
  /**
   * Named bands between the problems and the deliverables (T-28784): each an
   * eyebrow, an h2, an optional lede and a grid of cells, drawn with the same
   * primitives as the industry pillar's "What we connect" band. A cell may link
   * to a page that exists at its canonical (trailing-slash, never redirected)
   * URL; proof cells are short lines that link to the case study, not a retelling.
   * NO NUMBERS and no market statistics: every figure needs a register row.
   */
  sections?: ServiceSection[];
  /**
   * The closing band. `heroCTA` alone gave `CtaBlock` a heading and left the
   * body, both labels and the trust line on their defaults; solutions pass all
   * seven. Same shape as `Solution.cta`.
   */
  cta?: {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel: string;
    secondaryUrl: string;
    trustText: string;
  };
}

export const SERVICES: Service[] = [
  // CORE ENGINEERING
  {
    slug: "custom-software-development",
    num: "C1",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    pillar: "core-engineering",
    seoTitle: "Custom Software Development",
    seoDesc:
      "Platforms, workflow systems, SaaS-style products, admin panels and portals — scoped around the workflow they have to join, not around a feature list.",
    desc: "We design and build custom software systems around your business workflows — including platforms, dashboards, portals, internal tools, SaaS-style products, and workflow systems that off-the-shelf tools cannot solve.",
    whatWeDeliver: [
      "Full-stack web applications and business platforms",
      "Workflow systems and business logic engines",
      "SaaS-style multi-tenant platforms",
      "Billing and subscription integration",
      "RBAC and permission systems",
      "Admin panels and operations dashboards",
      "Customer portals and self-service systems",
      "Reporting and analytics dashboards",
      "API-ready backend systems",
      "Clean handover, documentation, and runbooks",
    ],
    stack: [
      "React / Next.js",
      "TypeScript",
      "Node.js / Python / Go",
      "PostgreSQL / Redis",
      "AWS / GCP",
    ],
    relatedSolutionSlugs: [
      "mvp-to-platform",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    relatedIndustrySlugs: ["startups-growing-teams", "ecommerce", "logistics"],
    relatedCaseSlugs: [
      "kitcheck-platform-support",
      "myspacover-ecommerce-automation",
      "importer-operations-platform",
    ],
    relatedInsightSlugs: ["mvp-engineering-guide", "what-to-require-from-a-backend-team", "ai-coding-agents-in-an-existing-codebase"],
    whoFor: [
      "Startups building a first product or platform",
      "Growing companies whose current tools cannot scale",
      "Teams with workflows too complex for off-the-shelf software",
      "Businesses building SaaS products, portals, or internal systems",
    ],
    whyZasya: [
      {
        t: "Senior engineers, no bench",
        d: "Every sprint is led by senior engineers — no handoffs to juniors mid-engagement.",
      },
      {
        t: "Full IP ownership",
        d: "Source, infra, and documentation hand over to your team. No vendor lock-in.",
      },
      {
        t: "Built to be operated",
        d: "Runbooks, dashboards, and ADRs ship with every release.",
      },
    ],
    faq: [
      {
        q: "How do you scope a custom build?",
        a: "To outcomes, not features. We agree the measurable result first, then the smallest feature set that gets us there.",
      },
      {
        q: "What stacks do you work in?",
        a: "Stack-agnostic — most web work is TypeScript / React / Node. Backend in Node, Python, or Go depending on the workload.",
      },
      { q: "Do we own the code?", a: "Yes — full IP transfer, always." },
      {
        q: "Can you build SaaS-style products with multi-tenancy and billing?",
        a: "Yes. Multi-tenant architecture, billing integration, RBAC, usage metering, and customer portals are part of our custom software scope.",
      },
    ],
    testimonialId: "T009",
    heroCTA: "Plan your custom software build",
    heroNote: "Scoped to systems with real business logic in them — not brochure sites or template builds.",
    cta: {
      heading: "Plan your custom software build.",
      body: "Bring the workflow your team runs on spreadsheets and side agreements. We'll tell you which parts belong in software, which belong in a process change, and what the first shippable slice looks like.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Off-the-shelf tools cannot model your specific business workflow",
      "Multiple tools are being used to do what one custom system could handle",
      "The existing codebase is too tangled to extend without regressions",
      "No admin panel or ops dashboard — teams manage everything manually",
      "Onboarding or billing flows require manual intervention at every step",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Business workflow discovery and technical scoping",
        body: "We sit with the people doing the work and write down the process as it runs, including the parts that live in someone's head.",
      },
      {
        phase: "Week 2",
        title: "Architecture, data model, and integration design",
        body: "Entities, states and the rules that move between them, agreed on paper before anything is built.",
      },
      {
        phase: "Weeks 3–N",
        title: "Full-stack build sprints with weekly review",
        body: "Working software every week, reviewed against the process we wrote down, not against a spec nobody rereads.",
      },
      {
        phase: "Final week",
        title: "QA, handover, documentation, and runbooks",
        body: "Tests, deployment notes and the runbook for the parts that will page someone at night.",
      },
    ],
    relatedServiceSlugs: [
      "web-development",
      "internal-tools",
      "api-integrations",
      "ai-workflow-automation",
      "application-modernization",
    ],
    h1: "Custom Software Development for Platforms, Portals, and Workflow Systems",
    shortDescription:
      "Custom platforms, portals, SaaS products, and workflow systems built to your exact requirements.",
    projectTypes: [
      "SaaS-style multi-tenant platforms",
      "Business workflow and logic engines",
      "Admin panels and operations dashboards",
      "Customer portals and self-service systems",
      "Billing and subscription platforms",
      "Reporting and analytics dashboards",
      "API-ready backend systems",
    ],
  },
  {
    slug: "web-development",
    num: "C2",
    title: "Web Development",
    pillar: "core-engineering",
    seoTitle:
      "Web Development Services",
    seoDesc:
      "Websites, web apps, landing pages and portals — fast and secure, and wired to the CRM, catalog or ops system behind them rather than standing alone.",
    desc: "Zasya builds modern websites, web applications, landing pages, portals, and business platforms that are fast, secure, SEO-ready, and easy to maintain.",
    whatWeDeliver: [
      "Business websites and marketing sites",
      "Landing pages and campaign microsites",
      "Web applications and dashboards",
      "Customer portals and self-service platforms",
      "Admin dashboards and back-office systems",
      "Next.js and React frontends",
      "Node.js and Laravel backends",
      "SEO-ready architecture",
      "Core Web Vitals optimization",
      "CMS integrations",
    ],
    stack: [
      "React / Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL / Redis",
      "AWS / GCP",
    ],
    relatedSolutionSlugs: [
      "application-modernization",
      "mvp-to-platform",
      "internal-tools-dashboards",
    ],
    relatedIndustrySlugs: [
      "startups-growing-teams",
      "ecommerce",
      "logistics",
    ],
    relatedCaseSlugs: ["kitcheck-platform-support"],
    relatedInsightSlugs: [
      "what-is-nativephp-a-detailed-guide-for-beginners-and-developers",
      "9-practical-tools-to-speed-up-and-simplify-web-development",
      "why-do-developers-need-vpn-and-how-can-it-help-with-web-development",
      "mvp-engineering-guide",
      "laravel-security-practical-rules",
    ],
    whoFor: [
      "Businesses that need a new website or web application built properly",
      "Startups launching their first product online",
      "Teams replacing a slow, outdated, or broken web platform",
      "Ecommerce and B2B companies needing performant landing pages or portals",
    ],
    whyZasya: [
      {
        t: "SEO-ready from the start",
        d: "We build with Core Web Vitals, structured data, and crawlability in mind — not as an afterthought.",
      },
      {
        t: "Full-stack, one team",
        d: "Same team handles frontend, backend, and infra. No handoffs between agencies.",
      },
      {
        t: "Weekly demos",
        d: "You see working software in regular demos, not at the end of a long project.",
      },
    ],
    faq: [
      {
        q: "What frameworks do you use for web development?",
        a: "React and Next.js for most projects. TypeScript over JavaScript by default. Node.js for backend, Go for high-performance services.",
      },
      {
        q: "How do you handle ongoing maintenance after delivery?",
        a: "We document the system thoroughly and hand over a runbook. We offer a retainer for ongoing support.",
      },
      {
        q: "Can you build landing pages for paid campaigns?",
        a: "Yes. Landing pages, campaign microsites, and conversion-focused pages are part of our web development scope.",
      },
    ],
    testimonialId: "T016",
    heroCTA: "Plan your web platform",
    heroNote: "Sites and applications we keep running after launch, not a design handed over as files.",
    cta: {
      heading: "Plan your web platform.",
      body: "Bring the site or platform you have now. In 30 minutes we'll say what is holding back speed, search and conversion, and which fixes are worth doing before a rebuild is.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Website is slow or difficult to maintain",
      "Pages are not SEO-ready and miss organic traffic",
      "Landing pages get visits but do not convert",
      "Internal portals and dashboards are scattered across tools",
      "Existing platform is hard to extend without breaking things",
      "Business needs a web app, not just a brochure site",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Website/app discovery, scope, and architecture",
        body: "What the site has to do, who it has to rank for, and which pages carry the commercial load.",
      },
      {
        phase: "Week 2",
        title: "UX, technical design, SEO, and content structure",
        body: "Templates, URL structure and metadata decided together — retrofitting search onto a finished build is the expensive path.",
      },
      {
        phase: "Weeks 3–N",
        title: "Frontend, backend, integrations, and QA sprints",
        body: "Build in slices you can look at, with performance measured as it goes rather than audited at the end.",
      },
      {
        phase: "Final week",
        title: "Launch, analytics, handover, and maintenance plan",
        body: "Analytics wired, redirects mapped, and a written plan for who changes what after launch.",
      },
    ],
    relatedServiceSlugs: [
      "technical-seo",
      "ui-ux-design",
      "performance-optimization",
      "api-integrations",
      "custom-software-development",
    ],
    h1: "Web Development for Fast, Scalable, Conversion-Ready Applications",
    shortDescription:
      "Fast, SEO-ready websites, web apps, portals, and dashboards built to last.",
    projectTypes: [
      "Marketing websites and business sites",
      "SEO-ready landing pages and campaign microsites",
      "Web applications and SaaS frontends",
      "Admin dashboards and back-office systems",
      "Customer portals and self-service platforms",
      "Next.js and React frontend builds",
      "CMS-integrated content sites",
    ],
    principlesSection: {
      title: "Built for SEO, speed, and maintainability",
      body: "Every web build includes crawlable structure, clean routing, Core Web Vitals awareness, structured data readiness, responsive UI, analytics readiness, and maintainable code. We do not treat SEO or performance as afterthoughts — they are engineered in from the first sprint.",
      fits: [
        "The site carries commercial load — search, signup or checkout — and someone is accountable for that number.",
        "Content changes often enough that a person who is not an engineer has to be able to make the change.",
        "There is an application behind the pages, not only pages.",
        "The build has to survive a team change without a rewrite.",
      ],
      refuses: [
        "A template and a competent marketer would get you there sooner and cheaper.",
        "The brief is a redesign with no agreement on what the current site is failing at.",
        "Speed and search are wanted, but the offer and the content are the actual constraint.",
        "Nobody will own the site after launch.",
      ],
    },
  },
  {
    slug: "mobile-app-development",
    num: "C3",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    pillar: "core-engineering",
    seoTitle:
      "Mobile App Development Services",
    seoDesc:
      "iOS and Android apps with secure APIs, offline-tolerant sync and push — usually the field or warehouse end of a system that already exists.",
    desc: "We build mobile applications for iOS and Android using production-ready architecture, thoughtful UX, secure APIs, push notifications, and scalable backend systems.",
    whatWeDeliver: [
      "iOS and Android apps",
      "React Native cross-platform builds",
      "Customer-facing mobile apps",
      "Internal team and operations apps",
      "Booking and appointment apps",
      "Push notification systems",
      "Offline-first workflows",
      "API integration and backend connection",
      "App Store and Google Play submission",
    ],
    stack: [
      "React Native",
      "Swift / SwiftUI",
      "Kotlin",
      "Firebase",
      "Fastlane",
    ],
    relatedSolutionSlugs: ["mvp-to-platform"],
    relatedIndustrySlugs: [
      "startups-growing-teams",
      "logistics",
    ],
    relatedCaseSlugs: ["kitcheck-platform-support"],
    relatedInsightSlugs: ["mvp-engineering-guide"],
    whoFor: [
      "Startups and product teams launching a mobile product",
      "Businesses adding a mobile layer to an existing platform",
      "Real estate, logistics, or service teams that need a field operations app",
      "Companies replacing a slow or outdated native app",
    ],
    whyZasya: [
      {
        t: "Both platforms, one team",
        d: "We ship iOS and Android from a single codebase without compromising on native feel.",
      },
      {
        t: "API-first architecture",
        d: "We build mobile apps that connect to your existing backend, not a separate silo.",
      },
      {
        t: "Post-launch support",
        d: "We handle app store updates, OS compatibility, and crash monitoring after launch.",
      },
    ],
    faq: [
      {
        q: "Should I build native or cross-platform?",
        a: "For most business apps, cross-platform means one codebase instead of two, and performance a user cannot tell apart. We recommend native only for heavy device-specific features.",
      },
      {
        q: "How do you handle app store submissions?",
        a: "We manage the entire submission process for both App Store and Google Play.",
      },
      {
        q: "Can you build an app that works offline?",
        a: "Yes. Offline-first architecture with sync-on-connect is a standard pattern we use for logistics and field operations apps.",
      },
    ],
    testimonialId: "T015",
    heroCTA: "Discuss your mobile app",
    heroNote: "The app and the backend that feeds it — not a shell over someone else's API.",
    cta: {
      heading: "Discuss your mobile app.",
      body: "Bring the product idea or the app you already ship. We'll be direct about what needs native, what a cross-platform build covers, and what the backend has to do first.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Teams or customers need access to key workflows on mobile",
      "Web-only product is losing users who prefer a native app experience",
      "Existing mobile app is hard to maintain or missing key platform features",
      "Field teams need offline access to data or tools",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "App use-case, user flow, and platform scope",
        body: "What the app is for on a phone specifically — offline, notifications, camera, location — and what belongs on the web instead.",
      },
      {
        phase: "Week 2",
        title: "UX wireframes, component library, and technical architecture",
        body: "Screens, states and the API contract the app depends on, so the backend and the client can be built in parallel.",
      },
      {
        phase: "Weeks 3–N",
        title: "iOS/Android build, API integration, and QA",
        body: "Both platforms built against the same contract, on real devices, with crash reporting from the first build.",
      },
      {
        phase: "Final week",
        title: "App store submission, monitoring, and handover",
        body: "Store submission, release monitoring, and the credentials and certificates handed to your team.",
      },
    ],
    relatedServiceSlugs: [
      "ui-ux-design",
      "api-integrations",
      "custom-software-development",
      "performance-optimization",
    ],
    h1: "Mobile App Development for Products, Operations, and Customer Experiences",
    shortDescription:
      "iOS and Android apps with production-ready architecture, secure APIs, and solid UX.",
    projectTypes: [
      "Customer-facing iOS and Android apps",
      "Internal operations and field team apps",
      "Booking and appointment mobile apps",
      "Cross-platform React Native builds",
      "Offline-first logistics and field apps",
      "App Store and Google Play launches",
    ],
  },
  {
    slug: "internal-tools",
    num: "C4",
    title: "Internal Tools",
    pillar: "core-engineering",
    seoTitle:
      "Internal Tools & Dashboards",
    seoDesc:
      "Admin dashboards, operations consoles, approval workflows and partner portals — reading live data from the systems of record, not a re-keyed copy of them.",
    desc: "We build internal tools, admin dashboards, operations consoles, approval systems, reporting tools, and team workflows that replace spreadsheets and reduce manual coordination.",
    whatWeDeliver: [
      "Admin dashboards and operations consoles",
      "Approval workflow systems",
      "Reporting and analytics dashboards",
      "Partner portals",
      "Customer support tools",
      "Bulk action and data management tools",
      "Role-based access control",
      "Audit logs and activity tracking",
      "Internal automation triggers",
    ],
    stack: [
      "React / Next.js",
      "Retool / Appsmith",
      "PostgreSQL",
      "Auth0 / Clerk",
      "Node.js",
    ],
    relatedSolutionSlugs: ["internal-tools-dashboards", "workflow-automation"],
    relatedIndustrySlugs: ["logistics", "ecommerce", "startups-growing-teams"],
    relatedCaseSlugs: [
      "kitcheck-platform-support",
      "deskchime-team-workflow-automation",
      "importer-operations-platform",
    ],
    relatedInsightSlugs: ["what-to-require-from-a-backend-team", "laravel-security-practical-rules"],
    whoFor: [
      "Operations teams running on spreadsheets and manual processes",
      "Businesses needing real-time dashboards instead of weekly reports",
      "Finance, HR, and support teams with approval flows in email",
      "Logistics and ecommerce ops teams managing high daily volumes",
    ],
    whyZasya: [
      {
        t: "Built with ops, not for ops",
        d: "Operations review every prototype. We iterate until the tool fits the actual workflow.",
      },
      {
        t: "Right surface for the job",
        d: "Custom React when needed, Retool or Appsmith when speed matters more than flexibility.",
      },
      {
        t: "30 days post-launch support",
        d: "Training, documentation, and on-call support after every delivery.",
      },
    ],
    faq: [
      {
        q: "Custom or low-code?",
        a: "Low-code (Retool, Appsmith) for data-display tools with simple CRUD. Custom when you need real-time data, complex logic, or specific UX.",
      },
      {
        q: "How long does v1 take?",
        a: "Simple admin tools 3–5 weeks. Multi-workflow ops consoles 8–14 weeks.",
      },
      {
        q: "Can you add role-based access and audit logging?",
        a: "Yes. RBAC and audit trails are standard in every internal tool we build.",
      },
    ],
    testimonialId: "T013",
    heroCTA: "Plan your internal tool",
    heroNote: "The tools your own team uses all day — the ones that never reach the roadmap.",
    cta: {
      heading: "Plan your internal tool.",
      body: "Bring the spreadsheet everyone edits and the process that lives around it. We'll map what a tool should own and what should stay a conversation.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Teams manage operations in spreadsheets instead of a real tool",
      "No admin panel — founders or engineers do manual database fixes",
      "Internal workflows rely on multiple disconnected tools with no central view",
      "Staff use workarounds because the internal software is too rigid",
      "New team members take weeks to onboard because workflows are undocumented",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Ops workflow audit and internal tool scoping",
        body: "We watch the current process, including the spreadsheet and the messages that hold it together.",
      },
      {
        phase: "Week 2",
        title: "Data model, permissions, and UI flow design",
        body: "Who may see what, who may change what, and the shape of the data underneath — permissions designed, not added later.",
      },
      {
        phase: "Weeks 3–N",
        title: "Tool build, integrations, and team review cycles",
        body: "Built in front of the team who will use it, with their corrections going in the same week.",
      },
      {
        phase: "Final week",
        title: "Rollout, access setup, documentation, and training",
        body: "Accounts created, the old spreadsheet retired deliberately, and someone on your side trained to change it.",
      },
    ],
    relatedServiceSlugs: [
      "custom-software-development",
      "api-integrations",
      "business-process-automation",
      "ui-ux-design",
      "ai-workflow-automation",
    ],
    h1: "Internal Tools and Dashboards for Teams That Need Better Operations",
    shortDescription:
      "Admin dashboards, approval workflows, and ops consoles that replace spreadsheets.",
    projectTypes: [
      "Admin dashboards and operations consoles",
      "Approval and sign-off workflow tools",
      "Reporting and analytics dashboards",
      "Partner and customer support portals",
      "Bulk data management tools",
      "Role-based access and audit-log systems",
    ],
  },
  {
    slug: "api-integrations",
    num: "C5",
    title: "API Integrations",
    pillar: "core-engineering",
    seoTitle: "API Integration Services",
    seoDesc:
      "CRM, ERP, ecommerce, payment, logistics and telephony integrations with real error handling, retries and monitoring — the layer a connected system is made of.",
    desc: "We connect CRMs, ERPs, ecommerce platforms, payment systems, logistics tools, telephony systems, marketing platforms, and internal databases through reliable API integrations and custom connectors.",
    whatWeDeliver: [
      "REST and GraphQL API integrations",
      "Webhook infrastructure with retry logic",
      "Data sync pipelines",
      "Custom connectors",
      "CRM and ERP integrations",
      "Payment and billing integrations",
      "Logistics and carrier API integrations",
      "Telephony and communication integrations",
      "Monitoring and failure alerts",
      "Integration documentation and contracts",
    ],
    stack: [
      "Node.js / Python",
      "Kafka / SQS",
      "PostgreSQL",
      "Make / n8n",
      "OpenAPI",
    ],
    relatedSolutionSlugs: [
      "logistics-system-modernization",
      "ecommerce-operations-automation",
      "application-modernization",
    ],
    relatedIndustrySlugs: ["logistics", "ecommerce"],
    relatedCaseSlugs: [
      "myspacover-ecommerce-automation",
      "trend-transport-logistics-automation",
      "importer-operations-platform",
    ],
    relatedInsightSlugs: ["logistics-tech-modernization"],
    whoFor: [
      "Businesses with disconnected tools that require manual data transfers",
      "Logistics teams connecting carriers, WMS, and ERP systems",
      "Ecommerce brands syncing orders, inventory, and fulfillment partners",
      "Teams replacing brittle manual exports with real-time automated sync",
    ],
    whyZasya: [
      {
        t: "Integration as engineering",
        d: "We treat integrations as first-class systems — with proper error handling, monitoring, and documented contracts.",
      },
      {
        t: "Fail loudly, recover gracefully",
        d: "Dead-letter queues, retry-with-backoff, and ops consoles mean integration failures never silently corrupt data.",
      },
      {
        t: "We own the edge cases",
        d: "Carrier outages, schema changes, auth expiry — we design for the failure modes, not just the happy path.",
      },
    ],
    faq: [
      {
        q: "What is the difference between an integration and a webhook?",
        a: "A webhook is a push notification from one system to another. An integration is a managed, bidirectional data flow with error handling, retry logic, and a clear data contract.",
      },
      {
        q: "Can you integrate with a system that has no API?",
        a: "Sometimes. We have integrated with systems via database views, file export polling, email parsing, and screen scraping as a last resort.",
      },
      {
        q: "Do you handle integration monitoring and alerts?",
        a: "Yes. Every production integration includes failure alerts, dead-letter queues, and a monitoring dashboard.",
      },
    ],
    testimonialId: "T011",
    heroCTA: "Connect your business systems",
    heroNote: "Systems that already exist, made to talk to each other, with the failure paths written down.",
    cta: {
      heading: "Connect your business systems.",
      body: "Bring the two systems that will not talk. We'll tell you where the data actually diverges, what the retry and reconciliation story has to be, and what breaks quietly today.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Data lives in siloed tools with no automatic sync",
      "Staff manually copy data between CRM, finance, and ops systems",
      "New product or tool cannot talk to existing infrastructure",
      "Webhooks or partner API requirements cannot be met with current setup",
      "Integration broke silently and nobody noticed until data was stale",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "System audit, API surface mapping, and integration design",
        body: "Every endpoint, field and rate limit on both sides, and where the two systems disagree about what a record is.",
      },
      {
        phase: "Week 2",
        title: "Auth, error handling, transformation, and retry logic design",
        body: "What happens when a call fails, when it half-succeeds, and when the same event arrives twice.",
      },
      {
        phase: "Weeks 3–N",
        title: "Integration build, testing, and end-to-end validation",
        body: "Built against sandboxes first, then validated end to end with real records under real limits.",
      },
      {
        phase: "Final week",
        title: "Deployment, monitoring, alerting, and documentation",
        body: "Deployed with alerting on the failure paths, plus a written record of what to do when one fires.",
      },
    ],
    relatedServiceSlugs: [
      "custom-software-development",
      "business-process-automation",
      "internal-tools",
      "application-modernization",
      "mcp-server-development",
    ],
    h1: "API Integration Services for Connected, Reliable Business Systems",
    shortDescription:
      "CRM, ERP, payments, logistics, and marketing platforms connected with proper error handling.",
  },
  {
    slug: "shopify-development",
    num: "C6",
    title: "Shopify Development & Integrations",
    shortTitle: "Shopify Development",
    pillar: "core-engineering",
    seoTitle: "Shopify Development Agency",
    seoDesc:
      "Shopify development agency for growing brands: custom stores and apps, plus Shopify ERP integration and Shopify 3PL integration, built and run by one team.",
    desc: "We are a Shopify development agency and an official Shopify partner. We build custom stores and custom apps, then connect Shopify to the systems behind it: your ERP, WMS, 3PL, carriers and Klaviyo.",
    whatWeDeliver: [
      "Custom Shopify stores and themes",
      "Shopify custom app development",
      "Subscription logic, including Recharge",
      "Inventory logic tied to the store",
      "Shopify 3PL integration",
      "Shopify WMS integration",
      "Shopify ERP integration",
      "Carrier and tracking integrations",
      "Klaviyo event pipelines from the store",
      "Monitoring and failure alerts on every integration",
    ],
    stack: [
      "Shopify themes and Liquid",
      "Shopify Admin and Storefront APIs",
      "Custom Shopify apps",
      "Recharge",
      "Klaviyo",
      "Node.js",
    ],
    relatedSolutionSlugs: [],
    relatedIndustrySlugs: ["ecommerce", "logistics"],
    whoFor: [
      "Established Shopify brands whose store has outgrown its theme and its apps",
      "Operations teams re-keying orders between Shopify and an ERP, WMS or 3PL",
      "Brands with subscription or inventory rules the platform does not cover",
      "Merchants whose fulfillment partner has no Shopify connector",
    ],
    sections: [
      {
        eyebrow: "Store builds",
        title: "Shopify store builds for brands that have outgrown the theme.",
        lede: "A store is more than a theme. It is the front of an operation, so we build it with the order, stock and fulfillment flow behind it already in view.",
        items: [
          { name: "Custom storefronts and themes", body: "A store built around how your catalog and customers actually work, not a template bent to fit." },
          { name: "Product configurators", body: "Made-to-measure products priced and validated in the store, so the order that reaches your team is already correct." },
          { name: "Migrations", body: "A move onto Shopify without pausing live orders, with the systems around the store reconnected as part of the job." },
        ],
      },
      {
        eyebrow: "Custom apps and logic",
        title: "Shopify custom app development for the rules your plan cannot express.",
        lede: "When a rule cannot live in a theme or an off-the-shelf app, it becomes a small custom app or a middleware layer, owned and documented.",
        items: [
          { name: "Subscriptions", body: "Renewal logic that follows what the customer needs next, built on Recharge or around it." },
          { name: "Inventory", body: "Stock by warehouse and by bin, so the store, the pick list and the forecast read the same record." },
          { name: "Orders and audit", body: "Custom order management and checks that route a flagged order to a person before it becomes a problem." },
        ],
      },
      {
        eyebrow: "Integrations",
        title: "Shopify WMS integration, and the systems around the store.",
        lede: "Shopify is rarely the whole stack. We connect it to the ERP, warehouse, fulfillment partner and carriers behind it, with failures caught and retried in one place.",
        items: [
          { name: "WMS", body: "Shopify WMS integration: orders reach the warehouse, and stock and pick events come back to the store." },
          { name: "3PL", body: "Shopify 3PL integration: orders out to your fulfillment partner, tracking and status back, including partners with no native connector." },
          { name: "ERP", body: "Shopify ERP integration: customers, orders and costs stay one record in your ERP, not a copy in three places." },
          { name: "Carriers", body: "Rates, labels and tracking through the carrier APIs you already use." },
          { name: "Klaviyo", body: "Store events flow to Klaviyo directly, so flows run on live data. We are enrolled in the Klaviyo Partner Program." },
        ],
        link: { label: "How we run API integrations", href: "/services/api-integrations/" },
      },
      {
        eyebrow: "Proof",
        title: "Shopify work we have built.",
        items: [
          {
            name: "The Beard Club",
            body: "A custom Shopify store with subscription logic built around what a renewal needs to ship.",
            link: { label: "Read the case study", href: "/case-studies/the-beard-club-ecommerce-platform/" },
          },
          {
            name: "MySpaCover",
            body: "A custom Shopify store with order management and inventory behind it, still run by Zasya.",
            link: { label: "Read the case study", href: "/case-studies/myspacover-ecommerce-automation/" },
          },
          {
            name: "MySpaCover to Trend Transport",
            body: "Orders hand off from the ecommerce side to the logistics side, system to system. It is the bridge between Shopify and fulfillment, running between two businesses.",
            link: { label: "See the logistics side", href: "/industries/logistics/" },
          },
        ],
      },
    ],
    whyZasya: [
      {
        t: "Shopify is a core strength",
        d: "We are an official Shopify partner, and we use partner-account access on client ecommerce work.",
      },
      {
        t: "One team builds and connects",
        d: "The store, the custom app and the integration to your warehouse are the same team's work, so nothing falls between vendors.",
      },
      {
        t: "We stay on after launch",
        d: "We still run the MySpaCover store we built, so the people who built it are the people who keep it running.",
      },
    ],
    faq: [
      {
        q: "What does a Shopify development agency do?",
        a: "Builds and changes your store, writes the custom apps and logic Shopify does not ship with, and connects the store to the systems behind it, such as your ERP, warehouse and fulfillment partner.",
      },
      {
        q: "Do you do Shopify custom app development?",
        a: "Yes. When a rule cannot live in a theme or an off-the-shelf app, such as subscription renewals, inventory by bin or an order check, we build it as a custom app or a middleware layer.",
      },
      {
        q: "Can you handle Shopify ERP integration?",
        a: "Yes. We connect Shopify to your ERP so orders, customers and costs are one record. We start by mapping where the two systems disagree about what a record is.",
      },
      {
        q: "What if our 3PL has no Shopify connector?",
        a: "We have built the integration ourselves for a fulfillment partner with no native connector. For any 3PL we say plainly, up front, what can be connected safely.",
      },
      {
        q: "Can we connect the AI we already use to our Shopify store?",
        a: "Yes. Bring your own AI: you use the one you already like and we connect it to your store and back-office systems. It reads first, anything it writes is a draft, and a person approves it.",
      },
      {
        q: "How does a project start?",
        a: "With a free thirty-minute call. Bring the store and the system it does not talk to, and we will tell you where the work is.",
      },
    ],
    heroCTA: "Talk to a Shopify development agency",
    heroNote: "Stores, custom apps and the integrations behind them, from one team.",
    cta: {
      heading: "Talk to a Shopify development agency.",
      body: "Walk us through one order, from the store to the doorstep. We will tell you what to build, what to connect and what to leave alone.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "The store runs on workarounds and stacked apps, so every change is slow and risky",
      "Orders, stock and shipping status are re-keyed between Shopify and the ERP, WMS or 3PL",
      "Subscription or inventory rules the platform cannot express live in spreadsheets",
      "A fulfillment partner has no Shopify connector, so orders are exported by hand",
      "Nobody owns the store after launch, so small problems wait for the next project",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Store and systems audit",
        body: "How an order moves today, which systems touch it, and where the records disagree.",
      },
      {
        phase: "Week 2",
        title: "Design the build and the connections",
        body: "The store changes, the custom app or middleware, and the contract with each connected system.",
      },
      {
        phase: "Weeks 3–N",
        title: "Build sprints",
        body: "Built against sandboxes first, then validated end to end with real orders.",
      },
      {
        phase: "Final week",
        title: "Launch, monitoring and handover",
        body: "Live with alerting on the failure paths, and a written record of what to do when one fires.",
      },
    ],
    relatedServiceSlugs: [
      "api-integrations",
      "custom-software-development",
      "web-development",
      "email-marketing-systems",
      "mcp-server-development",
    ],
    h1: "Shopify Development Agency for Custom Stores, Apps and Integrations",
    shortDescription:
      "Custom Shopify stores and apps, connected to your ERP, WMS, 3PL and carriers.",
  },
  // AI & AUTOMATION
  {
    slug: "ai-workflow-automation",
    num: "A1",
    title: "AI Workflow Automation",
    pillar: "ai-automation",
    seoTitle:
      "AI Workflow Automation Services",
    seoDesc:
      "Summarization, ticket triage, lead qualification, document review and human-in-the-loop steps — built into the tools your team already uses, not beside them.",
    desc: "We use AI to automate business workflows that involve context, language, summarization, classification, routing, and decision support — wired into the tools your team already uses.",
    whatWeDeliver: [
      "AI summaries for meetings, tickets, and documents",
      "Ticket triage and support classification",
      "Lead qualification workflows",
      "Content brief and draft generation",
      "Meeting and action item summaries",
      "Document review and extraction workflows",
      "Intelligent routing and escalation",
      "Human review queues for high-stakes outputs",
      "AI output logging and quality monitoring",
      "Cost caps, fallbacks, and observability dashboards",
    ],
    stack: [
      "OpenAI / Anthropic / Mistral",
      "LangChain",
      "Make / n8n",
      "Node / Python",
      "Vector DBs",
    ],
    relatedSolutionSlugs: ["ai-business-automation", "workflow-automation"],
    relatedIndustrySlugs: ["logistics", "ecommerce", "startups-growing-teams"],
    relatedCaseSlugs: [
      "id-assist-ai-content-workflow",
      "deskchime-team-workflow-automation",
    ],
    relatedInsightSlugs: [
      "ai-automation-guide",
      "rag-vs-fine-tuning",
      "ai-coding-agents-in-an-existing-codebase",
    ],
    whoFor: [
      "Ops teams with high-volume repetitive decisions",
      "Support teams routing and triaging at scale",
      "Sales teams that need lead qualification without manual review",
      "Product teams adding AI to an existing workflow",
    ],
    whyZasya: [
      {
        t: "Eval first, model second",
        d: "No production AI ships without a regression harness in CI.",
      },
      {
        t: "Cost caps by default",
        d: "Every workflow has a daily inference cap and a cost dashboard.",
      },
      {
        t: "Reversible by design",
        d: "AI decisions are logged and auditable, not invisible.",
      },
      {
        t: "Built and run on ourselves",
        d: "We use AI internally to automate our own reporting, performance write-ups, and appraisals — always with human review and reliable fallbacks. We run what we sell.",
      },
    ],
    faq: [
      {
        q: "When does AI beat plain automation?",
        a: 'When the rule is "judgment on context" — summarizing, routing, classifying unstructured inputs. When the rule is stable, plain automation is cheaper and more reliable.',
      },
      {
        q: "How do you keep cost under control?",
        a: "Caching, batching, smaller models for the simple paths, daily caps, and a cost dashboard so spend never surprises you.",
      },
      {
        q: "Can you build a GenAI assistant or copilot?",
        a: "Yes. Internal copilots, customer-facing assistants, and tool-connected AI agents are part of our AI automation scope.",
      },
    ],
    testimonialId: "T032", // Henry: named, and his quote is about integrating AI. Was T002 (unnamed Upwork review).
    heroCTA: "Discuss your AI automation use case",
    // The drawn figure (`service-ai-workflow-automation.dc.html:92-159`), with
    // the two proportions removed: the artboard labels the branches
    // "~80% of volume" and cites "a 70% deflection rate", and neither has a row
    // in 00-claims-register.md. The label says which path, not how much of it.
    mechanism: {
      steps: [
        {
          n: "01",
          kind: "intake",
          title: "A ticket, email or document arrives",
          body: "Any channel. No pre-sorting required.",
        },
        {
          n: "02",
          kind: "extract",
          title: "Fields pulled from unstructured text",
          body: "Account, intent, urgency, references.",
        },
        {
          n: "03",
          kind: "classify",
          title: "Category and priority assigned",
          body: "Scored against the evaluation set agreed in week two.",
        },
        {
          n: "04",
          kind: "gate",
          title: "Confidence threshold",
          body: "The one decision that makes the rest of this safe.",
          tone: "gate",
        },
      ],
      branches: [
        {
          label: "Above the threshold",
          tone: "accent",
          step: {
            n: "05a",
            kind: "auto",
            title: "Routed, tagged and answered without a person",
            body: "Logged with the input, the output and what produced it.",
          },
        },
        {
          label: "Below the threshold",
          tone: "dim",
          step: {
            n: "05b",
            kind: "review",
            title: "Queued for a person, with the reasoning attached",
            body: "Corrections feed straight back into the evaluation set.",
          },
        },
      ],
      end: {
        n: "06",
        kind: "system of record",
        title: "Both paths write to the same place: your CRM, ticketing or database",
        body: "Turn the model off and the manual path still works. That is what makes it reversible.",
        tone: "end",
      },
      caption:
        "The gate is the deliverable. Without it you have a model with opinions and no accountability.",
    },
    heroNote: "Wired into the systems you already run, with a manual path that still works when the model is off.",
    cta: {
      heading: "Discuss your AI automation use case.",
      body: "Bring the workflow that eats attention. In 30 minutes we'll say which parts AI can hold, which need a person, and where the confidence gate belongs — and we'll say so if the answer is that it should stay manual.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Meeting notes never turn into usable action items",
      "Support tickets need manual triage before routing",
      "Leads need qualification before a sales rep reviews them",
      "Documents need extraction and review before they are useful",
      "Teams want AI workflows but need cost controls, logging, and human review",
      "AI outputs need to be auditable before they affect operations",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Workflow discovery and AI-fit analysis",
        body: "Where the work is language and judgment, and where it is a rule that never needed a model.",
      },
      {
        phase: "Week 2",
        title: "Data, prompt, evaluation, and integration design",
        body: "The evaluation set comes first: we agree what a correct output looks like before choosing how to produce one.",
      },
      {
        phase: "Weeks 3–N",
        title: "Workflow build, testing, and human-review setup",
        body: "Built with the human-review path in from the start, so the queue exists before the automation does.",
      },
      {
        phase: "Final week",
        title: "Launch, monitoring, cost controls, and runbooks",
        body: "Logging, cost ceilings and the switch that turns the model off without stopping the work.",
      },
    ],
    relatedServiceSlugs: [
      "rag-knowledge-systems",
      "business-process-automation",
      "api-integrations",
      "internal-tools",
      "custom-software-development",
    ],
    h1: "AI Workflow Automation for Repetitive, Context-Heavy Business Tasks",
    /* The only service board that draws an accented h1 —
       `service-ai-workflow-automation.dc.html` tints "context-heavy work."
       inline. The board's copy is not this record's, but the phrase it accents
       survives inside the shipped heading, so the accent lands where it was
       drawn to. */
    h1Accent: "Context-Heavy Business Tasks",
    shortDescription:
      "AI triage, summarization, routing, and qualification workflows built into your existing tools.",
    projectTypes: [
      "Ticket triage and support classification workflows",
      "Lead qualification and scoring automation",
      "Meeting and document summarization pipelines",
      "Content brief and draft generation workflows",
      "Intelligent routing and escalation systems",
      "Human-in-the-loop review queues",
    ],
    principlesSection: {
      title: "Where AI fits, and where it does not",
      body: "We do not add AI where a simple rule, integration, or scheduled automation is enough. We use AI where the work involves language, context, classification, summarization, unstructured data, or judgment. Every workflow is designed with logs, review points, fallbacks, and cost limits.",
      fits: [
        "The input is unstructured — email, tickets, documents, transcripts — and a person reads it today to decide.",
        "The same judgment is made repeatedly, and the people making it can agree on what a correct answer looks like.",
        "There is a system of record both paths can write to, so turning the model off does not stop the work.",
        "Someone will own the review queue and act on what lands in it.",
      ],
      refuses: [
        "A rule, an integration or a scheduled job would do the same work deterministically.",
        "Nobody can produce examples of a correct output, so there is nothing to evaluate against.",
        "A wrong answer is expensive and no one is willing to staff the review path.",
        "What is wanted is a demonstration rather than something that has to run on Monday.",
      ],
    },
  },
  {
    slug: "rag-knowledge-systems",
    num: "A2",
    title: "RAG & Knowledge Systems",
    pillar: "ai-automation",
    seoTitle:
      "RAG & Knowledge Systems",
    seoDesc:
      "Ingestion, embedding pipelines, hybrid search and permission-aware retrieval over the documents you already hold, with answers that cite their source.",
    desc: "We build retrieval-augmented generation systems that turn documents, SOPs, support history, product data, and internal knowledge into searchable, auditable, AI-assisted systems.",
    whatWeDeliver: [
      "Document ingestion and embedding pipelines",
      "Hybrid search (dense + lexical) for accuracy",
      "Citations, source links, and confidence signals",
      "Knowledge assistants for internal or customer-facing use",
      "Admin review tools and answer monitoring",
      "Refresh pipelines as your knowledge changes",
      "Permission-aware retrieval for role-based content",
      "Evaluation sets and regression testing",
      "Vector database setup and management",
      "Integration into chat, search, and copilot interfaces",
    ],
    whoFor: [
      "Product and ops teams with knowledge locked in documents",
      "Support teams building a reliable knowledge assistant",
      "Internal tools that need document-grounded Q&A",
      "Companies with SOPs, policies, or manuals that staff cannot easily query",
    ],
    serviceSections: [
      {
        title: "Document ingestion and retrieval",
        desc: "We build pipelines to ingest PDFs, Confluence, Notion, SharePoint, ticketing systems, and internal databases — chunked, embedded, and indexed for accurate retrieval.",
      },
      {
        title: "Hybrid search and ranking",
        desc: "Dense vector search combined with lexical matching improves recall across long documents, product specs, and technical content.",
      },
      {
        title: "Knowledge assistants",
        desc: "Internal copilots, customer-facing knowledge bots, and support assistants grounded in your actual content — with citations, not hallucinations.",
      },
      {
        title: "Evaluation and quality control",
        desc: "Ground truth datasets, adversarial test cases, and regression gates ensure retrieval quality holds as your knowledge base changes.",
      },
    ],
    stack: [
      "Pinecone / Weaviate / pgvector",
      "OpenAI / Anthropic / Mistral",
      "LangChain / LlamaIndex",
      "PostgreSQL",
      "Python",
    ],
    relatedSolutionSlugs: [
      "ai-business-automation",
      "internal-tools-dashboards",
    ],
    relatedIndustrySlugs: ["logistics", "ecommerce"],
    relatedCaseSlugs: ["trend-transport-logistics-automation"],
    relatedInsightSlugs: ["rag-vs-fine-tuning", "ai-automation-guide"],
    whyZasya: [
      {
        t: "Retrieval quality first",
        d: "Most RAG failures are retrieval problems, not model problems. We tune retrieval, chunking, and ranking before touching generation.",
      },
      {
        t: "Citations are non-negotiable",
        d: "Every answer cites sources with links. Trust without traceability is not production-ready.",
      },
      {
        t: "Refresh built in",
        d: "Knowledge changes. We ship the ingestion pipelines that keep the index current without manual re-runs.",
      },
    ],
    faq: [
      {
        q: "RAG or fine-tuning?",
        a: "RAG when answers depend on changing or specific documents. Fine-tuning when you need format, tone, or domain vocabulary baked in. Most production systems use RAG; fine-tuning is applied to specific edge cases.",
      },
      {
        q: "Can it work on our internal documents?",
        a: "Yes — Confluence, Notion, SharePoint, Google Drive, ticketing systems, PDFs, and support history. Ingestion is part of the build.",
      },
      {
        q: "How do you prevent hallucinations?",
        a: "Source grounding (every answer cites retrievals), constrained prompts, confidence thresholds, and human review queues for low-confidence outputs.",
      },
    ],
    heroCTA: "Build your knowledge system",
    mechanism: {
      steps: [
        {
          n: "01",
          kind: "ingest",
          title: "Documents, SOPs and support history are indexed",
          body: "Chunked with the permissions of the source carried through.",
        },
        {
          n: "02",
          kind: "retrieve",
          title: "The question pulls candidate passages",
          body: "Hybrid search — dense and lexical — because either alone misses.",
        },
        {
          n: "03",
          kind: "rank",
          title: "Passages scored against the graded question set",
          body: "This is the step that decides whether the answer is right.",
        },
        {
          n: "04",
          kind: "gate",
          title: "Is there a passage good enough to answer from?",
          body: "The alternative to this question is a confident answer over the wrong document.",
          tone: "gate",
        },
      ],
      branches: [
        {
          label: "A passage clears the bar",
          tone: "accent",
          step: {
            n: "05a",
            kind: "answer",
            title: "Answered, with the sources linked beside it",
            body: "Every claim traceable back to the document it came from.",
          },
        },
        {
          label: "Nothing clears it",
          tone: "dim",
          step: {
            n: "05b",
            kind: "decline",
            title: "Says it does not know, and logs the question",
            body: "Unanswered questions are the list of what the knowledge base is missing.",
          },
        },
      ],
      end: {
        n: "06",
        kind: "refresh",
        title: "The index updates on a schedule, not on a reminder",
        body: "A knowledge system nobody re-runs is a snapshot that quietly goes out of date.",
        tone: "end",
      },
      caption:
        "Declining to answer is a feature. A system that always answers cannot tell you where its knowledge ends.",
    },
    heroNote: "Answers that cite their sources. Retrieval you can audit, not a chatbot over your documents.",
    cta: {
      heading: "Build your knowledge system.",
      body: "Bring the documents people keep asking questions about. We'll talk through retrieval, citations and refresh before anything about a model — because that is usually where these fail.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Knowledge is locked in documents, wikis, or databases nobody can query",
      "Teams spend hours searching for answers that already exist internally",
      "Chatbots give generic answers instead of company-specific responses",
      "New team members cannot find institutional knowledge quickly",
      "Support teams repeat the same answers that should be in a knowledge base",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Knowledge source audit and retrieval use-case mapping",
        body: "Which documents actually answer the questions people ask, and who is allowed to see each one.",
      },
      {
        phase: "Week 2",
        title: "Ingestion, chunking, permission, and evaluation design",
        body: "Chunking, permissions and the question set we will grade retrieval against — this is where these systems succeed or fail.",
      },
      {
        phase: "Weeks 3–N",
        title: "RAG pipeline build, search tuning, and answer evaluation",
        body: "Retrieval tuned and graded before generation is touched, because a confident answer over the wrong passage is worse than none.",
      },
      {
        phase: "Final week",
        title: "Launch, monitoring, admin workflow, and update process",
        body: "Handed over with the ingestion schedule running, so the index does not quietly go stale.",
      },
    ],
    relatedServiceSlugs: [
      "ai-workflow-automation",
      "business-process-automation",
      "custom-software-development",
      "internal-tools",
      "technical-seo",
    ],
    h1: "RAG and Knowledge Systems for Searchable, Reliable Business Intelligence",
    shortDescription:
      "Turn documents, SOPs, and support history into citation-backed AI-assisted search.",
  },
  {
    slug: "business-process-automation",
    num: "A3",
    title: "Business Process Automation",
    pillar: "ai-automation",
    seoTitle: "Business Process Automation",
    seoDesc:
      "Approval workflows, CRM updates, reporting and exception queues connected across the tools a process already crosses, so the handovers stop being manual.",
    desc: "We automate recurring business processes across CRMs, spreadsheets, finance tools, project systems, marketing platforms, communication tools, and internal databases — so your team stops doing the same manual work every week.",
    whatWeDeliver: [
      "Approval and sign-off workflow automation",
      "Follow-up reminders and task handoff flows",
      "CRM update and data sync automations",
      "Automated report generation and distribution",
      "Notification workflows across Slack, email, and SMS",
      "Finance and ops data sync between systems",
      "Exception queues with one-click human review",
      "No-code automation using Make, n8n, or Zapier",
      "Custom connectors when iPaaS hits its limits",
      "Hours-saved reporting per workflow",
    ],
    whoFor: [
      "Operations managers with teams doing high-volume repetitive work",
      "Finance teams running reporting and reconciliation manually",
      "HR and people teams with approval flows in email",
      "Customer support teams with ticket routing that depends on manual triage",
    ],
    serviceSections: [
      {
        title: "Approval and task workflows",
        desc: "Automate multi-step approvals, handoffs, and escalations — with audit trails and exception handling built in.",
      },
      {
        title: "CRM and data sync",
        desc: "Keep CRMs, spreadsheets, finance tools, and project management systems in sync without manual copy-paste.",
      },
      {
        title: "Reporting automation",
        desc: "Replace weekly manual reports with automated pipelines that pull, format, and distribute data on schedule.",
      },
      {
        title: "Exception handling",
        desc: "Every automation includes a human review surface for edge cases — full context, one-click actions, no silent failures.",
      },
      {
        title: "Proven on our own operations",
        desc: "We built internal tools that automate our own delivery reporting, performance reviews, and appraisals — with AI drafting the write-ups and humans approving them. We run our company on the same approach we build for clients.",
      },
    ],
    stack: ["Make", "n8n", "Zapier", "Node.js / Python", "PostgreSQL"],
    relatedSolutionSlugs: [
      "workflow-automation",
      "ecommerce-operations-automation",
      "crm-lead-automation",
    ],
    relatedIndustrySlugs: ["ecommerce", "logistics"],
    relatedCaseSlugs: [
      "trend-transport-logistics-automation",
      "myspacover-ecommerce-automation",
      "importer-operations-platform",
    ],
    relatedInsightSlugs: ["ecommerce-automation-playbook", "ai-automation-guide"],
    whyZasya: [
      {
        t: "Pick the right surface",
        d: "Make, n8n, Zapier, or custom — chosen on reliability and cost for the specific workflow, not on platform preference.",
      },
      {
        t: "Exception-first design",
        d: "We design for the failure modes, not just the happy path. Human review queues are not optional add-ons.",
      },
      {
        t: "Hours-saved reporting",
        d: "Every workflow reports the hours it returned. So you can measure the ROI and prioritize what to automate next.",
      },
    ],
    faq: [
      {
        q: "How quickly do we see ROI?",
        a: "Highest-priority workflows are the ones we automate first. We start with the processes that have the highest hours-per-week × error-cost score.",
      },
      {
        q: "Will this break our existing tools?",
        a: "No. We connect them — we do not replace them. Every integration is tested in staging before it touches production data.",
      },
      {
        q: "Do you handle complex multi-step workflows?",
        a: "Yes. Branching logic, conditional routing, multi-step approvals, and exception paths are standard parts of the build.",
      },
    ],
    testimonialId: "T030",
    heroCTA: "Audit your manual workflow",
    heroNote: "Rules where the rules are known. AI only where judgment is genuinely the work.",
    cta: {
      heading: "Audit your manual workflow.",
      body: "Bring the process with the most handovers in it. We'll show you where the time actually goes and which steps are rules rather than judgment.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "The same tasks are done manually every week with no variation",
      "Approvals take days because the process lives in email threads",
      "Errors happen when someone forgets a step in a multi-tool workflow",
      "New tools have been added but nothing is connected to anything else",
      "Reporting requires manual rebuilding across multiple systems each week",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Workflow mapping and manual-effort diagnosis",
        body: "The process drawn as it is, with every handover and every wait marked.",
      },
      {
        phase: "Week 2",
        title: "Automation logic, trigger, and integration design",
        body: "Triggers, conditions and the systems each step writes to — agreed before anything is wired.",
      },
      {
        phase: "Weeks 3–N",
        title: "Automation build, testing, and exception handling",
        body: "Built with the exceptions handled explicitly, because the exception is what sends the work back to a person.",
      },
      {
        phase: "Final week",
        title: "Handover, documentation, and monitoring setup",
        body: "Documented, monitored, and owned by someone on your side who can change a rule without us.",
      },
    ],
    h1: "Business Process Automation for Recurring Manual Work Across Your Stack",
    shortDescription:
      "Approval flows, CRM sync, reporting, and task handoffs automated across your existing tools.",
    relatedServiceSlugs: [
      "ai-workflow-automation",
      "api-integrations",
      "internal-tools",
      "email-marketing-systems",
      "paid-ads-campaign-management",
    ],
  },
  {
    slug: "mcp-server-development",
    num: "A4",
    title: "MCP Server Development",
    pillar: "ai-automation",
    seoTitle: "MCP Server Development: Connect Your AI",
    seoDesc:
      "MCP server development that connects Claude or ChatGPT to Shopify, ERP and TMS: ChatGPT CRM integration with read access, draft-only writes and approval.",
    desc: "Use the AI you already like. We build the MCP server that connects it to your systems, so it can read what it needs, and anything it writes is a draft that a person approves.",
    whatWeDeliver: [
      "A custom MCP server for each system you want your AI to reach",
      "Read access scoped to the records and fields you choose",
      "Draft-only writes that wait for a person",
      "Approval steps in the tool your team already works in",
      "An audit trail of what your AI read and what it changed",
      "Connections for Claude, ChatGPT or whichever assistant you use",
      "Monitoring and failure alerts on every connection",
    ],
    stack: [
      "Model Context Protocol (MCP)",
      "Shopify Admin API",
      "ERP, CRM and TMS APIs",
      "OAuth and scoped credentials",
      "Node.js",
    ],
    relatedSolutionSlugs: [],
    relatedIndustrySlugs: ["ecommerce", "logistics"],
    whoFor: [
      "Operations teams whose people already use Claude or ChatGPT and want it to see the real numbers",
      "Ecommerce and logistics businesses whose data sits in Shopify, an ERP, a CRM or a TMS",
      "IT and operations leads who will not let an assistant change records without a person in the loop",
      "Teams that tried pasting exports into a chat window and want something that holds up",
    ],
    problems: [
      "Your AI cannot see your orders, stock, customers or shipments, so people paste exports into a chat window",
      "When it can reach a system, nobody has decided what it may read or change",
      "A write by an assistant goes straight into the record, with nobody approving it",
      "Nobody can say afterwards what the AI read or changed",
      "Each new assistant or tool means another one-off connection to build and maintain",
    ],
    sections: [
      {
        eyebrow: "How it works",
        title: "Connect, set the guardrails, keep the record.",
        lede: "Bring your own AI: you keep the assistant you chose, and we build the layer between it and your systems. This is custom MCP server development: the server decides what your AI can reach, and the rules sit in the server, not in a prompt.",
        items: [
          { name: "Connect", body: "We build an MCP server for the system, such as Shopify, your ERP, your CRM or your TMS, and connect your Claude or ChatGPT to it." },
          { name: "Guardrails", body: "Read access first, scoped to what you choose. Writes are draft-only. A person approves a draft before it becomes a change in the system." },
          { name: "Audit trail", body: "Every read and every proposed change is recorded, so reporting shows what your AI did and who approved it." },
        ],
      },
      {
        eyebrow: "The systems we connect",
        title: "MCP integration services for the systems your team runs on.",
        lede: "The MCP server sits on top of the system's own API, so your AI works with the live record and your existing rules still apply.",
        items: [
          { name: "Shopify", body: "Orders, customers, products and stock, readable by your AI, with changes held as drafts for your team.", link: { label: "Shopify development and integrations", href: "/services/shopify-development/" } },
          { name: "ERP", body: "Costs, purchase orders and invoices from your ERP, without export files passed around." },
          { name: "CRM", body: "ChatGPT CRM integration, or Claude on your CRM: accounts and activity read in place, follow-ups drafted for a rep to approve." },
          { name: "TMS and WMS", body: "Shipments, loads and warehouse status for operations teams, with exceptions drafted and routed to a person.", link: { label: "Logistics automation", href: "/industries/logistics/" } },
        ],
        link: { label: "How we run API integrations", href: "/services/api-integrations/" },
      },
      {
        eyebrow: "Proof",
        title: "Our own product already works this way.",
        lede: "We do not only describe the pattern. We ship it in a product we run.",
        items: [
          {
            name: "DialonCloud",
            body: "DialonCloud ships an MCP connector. Your AI gets read access, anything it writes is a draft, and people approve. You bring the AI you already use.",
            link: { label: "See DialonCloud", href: "/products/dialoncloud/" },
          },
        ],
      },
    ],
    mechanism: {
      steps: [
        {
          n: "01",
          kind: "ask",
          title: "Your AI asks for something",
          body: "Claude or ChatGPT, in the tool your team already uses.",
        },
        {
          n: "02",
          kind: "connect",
          title: "The MCP server reaches your system",
          body: "Only the records and fields you have allowed.",
        },
        {
          n: "03",
          kind: "gate",
          title: "Guardrails decide read or draft",
          body: "Reads are answered. Writes are never applied directly.",
          tone: "gate",
        },
      ],
      branches: [
        {
          label: "A read",
          tone: "accent",
          step: {
            n: "04a",
            kind: "read",
            title: "Answered from the live record",
            body: "No export, no copy in a chat window.",
          },
        },
        {
          label: "A write",
          tone: "dim",
          step: {
            n: "04b",
            kind: "approve",
            title: "Held as a draft for a person to approve",
            body: "Nothing changes until someone says yes.",
          },
        },
      ],
      end: {
        n: "05",
        kind: "audit trail",
        title: "Every read and change recorded",
        body: "What was asked, what was returned, who approved.",
      },
      caption: "One request through an MCP server: read access answers, writes wait for a person, and everything lands in the audit trail.",
    },
    whyZasya: [
      {
        t: "Your AI, not ours",
        d: "We do not sell an AI. You keep the assistant your team likes, and we connect it to your systems.",
      },
      {
        t: "Systems are the work we know",
        d: "We build and integrate Shopify stores, ERPs and logistics systems, so the MCP server is written by the people who know what a clean record looks like.",
      },
      {
        t: "Guardrails in the server",
        d: "Read access, draft-only writes and approval are enforced where the data lives, not requested politely in a prompt.",
      },
    ],
    faq: [
      {
        q: "What is MCP server development?",
        a: "The Model Context Protocol (MCP) is a standard way for an AI assistant to use outside tools and data. MCP server development is building the server that exposes one of your systems to it, with rules about what it may read and change.",
      },
      {
        q: "Do you sell an AI?",
        a: "No. You use the AI you already like, such as Claude or ChatGPT. We build the connection to your systems and the guardrails around it.",
      },
      {
        q: "Can the AI change records in our systems?",
        a: "Only as a draft. Reads are answered directly, anything it writes waits for a person to approve, and we record what was proposed and what was approved.",
      },
      {
        q: "Can you do a ChatGPT CRM integration?",
        a: "Yes. We connect ChatGPT, or Claude, to your CRM through an MCP server, so it reads accounts and activity in place and drafts follow-ups for a person to approve.",
      },
      {
        q: "Which systems can you connect?",
        a: "Shopify, ERPs, CRMs, and logistics systems such as a TMS or WMS. If the system has an API, we can usually put an MCP server in front of it, and we say plainly when something should not be exposed.",
      },
      {
        q: "How does a project start?",
        a: "With a free thirty-minute call. Bring the assistant you use and the system you want it to reach, and we will tell you what to connect first and what to leave alone.",
      },
    ],
    heroCTA: "Talk about connecting your AI",
    heroNote: "Your AI, our guardrails: read access, draft-only writes, human approval.",
    cta: {
      heading: "Connect the AI you already use.",
      body: "Tell us the assistant and the system. We will tell you what to connect, what it should only read, and what a person must approve.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Pick the system and the first questions",
        body: "Which system, which assistant, what it should read, and what a person must approve.",
      },
      {
        phase: "Week 2",
        title: "Design the server and the guardrails",
        body: "The tools the server exposes, the scopes, the draft and approval steps, and the audit record.",
      },
      {
        phase: "Weeks 3–N",
        title: "Build and test against a sandbox",
        body: "Built against a test copy first, then checked with real questions and real approvals.",
      },
      {
        phase: "Final week",
        title: "Launch, monitoring and handover",
        body: "Live with alerting on the failure paths, and a written record of how it is set up.",
      },
    ],
    relatedServiceSlugs: [
      "api-integrations",
      "business-process-automation",
      "shopify-development",
      "custom-software-development",
    ],
    h1: "MCP Server Development to Connect Your AI to Your Systems",
    shortDescription:
      "Connect the AI you already use to Shopify, ERP, CRM and TMS, with draft-only writes and approval.",
  },
  // CLOUD / DEVOPS / RELIABILITY
  {
    slug: "devops-cloud",
    num: "R1",
    title: "DevOps & Cloud",
    pillar: "cloud-devops-reliability",
    seoTitle: "DevOps & Cloud Engineering",
    seoDesc:
      "CI/CD, AWS/GCP/Azure infrastructure, Kubernetes, monitoring and infrastructure as code — so a system with many moving parts can be changed without fear.",
    desc: "We help teams move from manual deployments and fragile infrastructure to automated pipelines, monitored systems, scalable cloud environments, and reliable release processes.",
    whatWeDeliver: [
      "CI/CD pipeline setup and automation",
      "Cloud architecture design and setup (AWS / GCP / Azure)",
      "Docker and Kubernetes cluster setup and operations",
      "Infrastructure as code (Terraform / Pulumi)",
      "Monitoring dashboards, logs, and alerting",
      "Backup and recovery systems",
      "Deployment automation and release workflows",
      "On-call runbooks and SLO dashboards",
      "Cloud cost audit and right-sizing",
      "Security hardening and access management",
    ],
    whoFor: [
      "Engineering teams shipping manually without CI/CD",
      "Startups scaling beyond a single server",
      "Teams with fragile infrastructure that breaks on deployment",
      "Platform engineers who need observability from day one",
    ],
    serviceSections: [
      {
        title: "CI/CD and deployment automation",
        desc: "Automated pipelines from commit to production — with test gates, rollback triggers, and environment parity built in.",
      },
      {
        title: "Cloud infrastructure",
        desc: "AWS, GCP, or Azure architecture designed for your workload — not over-engineered, not under-resourced.",
      },
      {
        title: "Observability and monitoring",
        desc: "Metrics, logs, traces, and alerting wired in from sprint one — with dashboards your team can actually use on-call.",
      },
      {
        title: "Kubernetes and containers",
        desc: "Container orchestration, cluster setup, scaling policies, and operational runbooks so your team can operate it without us.",
      },
    ],
    stack: [
      "AWS / GCP / Azure",
      "Kubernetes",
      "Docker",
      "Terraform / Pulumi",
      "Datadog / Grafana / Prometheus",
      "GitHub Actions / ArgoCD",
    ],
    relatedSolutionSlugs: [
      "application-modernization",
      "mvp-to-platform",
      "logistics-system-modernization",
    ],
    relatedIndustrySlugs: ["startups-growing-teams", "logistics"],
    relatedCaseSlugs: ["dialoncloud-crm-dialer", "kitcheck-platform-support"],
    relatedInsightSlugs: ["ci-cd-pipelines", "deployment-strategies"],
    whyZasya: [
      {
        t: "Observability from sprint one",
        d: "We wire monitoring, alerting, and dashboards into every project from the start — not as a post-launch bolt-on.",
      },
      {
        t: "Platform-agnostic",
        d: "AWS, GCP, or Azure — we recommend based on your team, workload, and cost requirements, not vendor preference.",
      },
      {
        t: "We document everything",
        d: "Runbooks, architecture decision records, on-call guides. Your team can operate the system after we hand it over.",
      },
    ],
    faq: [
      {
        q: "Do you manage our infrastructure on an ongoing basis?",
        a: "Yes. We offer a managed infrastructure retainer after the initial build — covering updates, security patches, monitoring response, and cost reviews.",
      },
      {
        q: "Can you reduce our cloud bill?",
        a: "Often yes. An unmanaged environment gives cost back through right-sizing, reserved instances, and eliminating idle resources. The audit reports the figure for your account — we will not quote one before we have looked at it.",
      },
      {
        q: "We already have infrastructure — can you improve it?",
        a: "Yes. We start with an audit, identify the biggest reliability and cost risks, and fix them incrementally without disrupting your current setup.",
      },
    ],
    heroCTA: "Improve your deployment pipeline",
    heroNote: "Pipelines, monitoring and runbooks your own team operates after the handover.",
    cta: {
      heading: "Improve your deployment pipeline.",
      body: "Bring the deploy that everyone dreads. We'll walk through the pipeline, what is monitored, what is not, and what your team would need to run it without us.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Deployments are manual or risky — teams avoid releasing on Fridays",
      "No CI/CD pipeline — developers merge directly to production",
      "Infrastructure is managed by one person and nobody else understands it",
      "Incidents take hours to diagnose because there is no observability",
      "Cloud costs are growing faster than the business",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Infrastructure audit, pipeline gaps, and reliability assessment",
        body: "How a change reaches production today, what is manual in it, and what nobody is watching.",
      },
      {
        phase: "Week 2",
        title: "CI/CD design, IaC plan, and observability strategy",
        body: "Pipeline stages, infrastructure as code, and what gets alerted on — decided as one design, not three.",
      },
      {
        phase: "Weeks 3–N",
        title: "Pipeline setup, infra-as-code, monitoring, and alerting",
        body: "Pipelines and environments built and used for real work while we are still there to fix them.",
      },
      {
        phase: "Final week",
        title: "Handover, runbooks, on-call setup, and team training",
        body: "Runbooks, on-call setup and a walkthrough with the team who will carry the pager.",
      },
    ],
    h1: "DevOps and Cloud Services for Faster, Safer Software Delivery",
    shortDescription:
      "CI/CD pipelines, cloud infrastructure, Kubernetes, monitoring, and deployment automation.",
    relatedServiceSlugs: [
      "application-modernization",
      "performance-optimization",
      "custom-software-development",
    ],
  },
  {
    slug: "application-modernization",
    num: "R2",
    title: "Application Modernization",
    pillar: "cloud-devops-reliability",
    seoTitle:
      "Application Modernization Services",
    seoDesc:
      "Legacy audit, codebase modernization, database migration and zero-downtime rollout — replaced in stages, with everything it connects to still running.",
    desc: "We help businesses modernize outdated applications, reduce technical debt, improve performance, migrate to cloud-ready architectures, and make systems easier to maintain and extend — without disrupting the business.",
    whatWeDeliver: [
      "Legacy system audit and architecture review",
      "Codebase modernization and refactoring",
      "Database modernization and migration",
      "Cloud migration support and infrastructure uplift",
      "API layer creation over legacy systems",
      "Performance improvement and tech debt reduction",
      "UI/UX modernization",
      "Incremental migration plan (strangler-fig / parallel-run)",
      "Zero or low-downtime rollout",
      "Documentation and team training throughout",
    ],
    whoFor: [
      "Teams maintaining systems that are expensive to change",
      "Businesses whose legacy platforms are slowing growth",
      "Companies facing scaling issues on old infrastructure",
      "CTOs planning cloud migration without a big-bang rewrite",
    ],
    serviceSections: [
      {
        title: "Legacy system audit",
        desc: "We assess the risk map, performance bottlenecks, dependencies, and technical debt before recommending any migration approach.",
      },
      {
        title: "Incremental modernization",
        desc: "Strangler-fig and parallel-run patterns mean the business keeps running while we systematically replace legacy components.",
      },
      {
        title: "Database and infrastructure migration",
        desc: "Database modernization, cloud uplift, and infrastructure-as-code adoption — with rollback plans for every critical step.",
      },
      {
        title: "API and integration layer",
        desc: "We create clean API layers over legacy systems so new services can integrate without touching old business logic.",
      },
    ],
    stack: [
      "Terraform / Pulumi",
      "Kubernetes",
      "AWS / GCP / Azure",
      "PostgreSQL",
      "Node.js / Python / Go",
    ],
    relatedSolutionSlugs: [
      "application-modernization",
      "logistics-system-modernization",
    ],
    relatedIndustrySlugs: ["logistics", "ecommerce"],
    relatedCaseSlugs: ["myspacover-ecommerce-automation"],
    relatedInsightSlugs: ["legacy-system-risks", "migration-strategies"],
    whyZasya: [
      {
        t: "Incremental, not big-bang",
        d: "Strangler-fig and parallel-run patterns. The business keeps running throughout the migration.",
      },
      {
        t: "Documented behavior",
        d: "We instrument the legacy before touching it. Undocumented behavior becomes a test, not a regression.",
      },
      {
        t: "Cost discipline",
        d: "Modernization typically reduces infrastructure cost significantly. We measure it and report throughout the engagement.",
      },
    ],
    faq: [
      {
        q: "Rewrite or migrate?",
        a: "Migrate. Full rewrites fail more often than they succeed. We use incremental patterns that keep the existing system live while we replace it piece by piece.",
      },
      {
        q: "How long does modernization take?",
        a: "6–8 weeks for a small service; 4–9 months for full platforms. We start with a diagnostic before committing to a timeline.",
      },
      {
        q: "Can you modernize without downtime?",
        a: "Yes, in most cases. Strangler-fig and blue-green deployment patterns allow us to cut over incrementally with rollback at every step.",
      },
    ],
    heroCTA: "Audit your legacy system",
    heroNote: "Incremental migration with the business still running. No big-bang rewrite.",
    cta: {
      heading: "Audit your legacy system.",
      body: "Bring the system nobody wants to touch. We'll talk through what can be strangled out incrementally and what genuinely has to be rewritten — and what it costs to keep waiting.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Releases take weeks because deploys are too risky to do frequently",
      "Features take too long because the codebase is too entangled to extend safely",
      "Cloud or infra bills grow faster than usage growth justifies",
      "No test coverage — every change risks breaking production",
      "The system works but the team is afraid to touch it",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Legacy system audit and modernization risk mapping",
        body: "What the system does, what it is believed to do, and where those two differ — instrumented before anything moves.",
      },
      {
        phase: "Week 2",
        title: "Migration strategy, phasing, and rollback plan design",
        body: "Which piece moves first, how it runs alongside the old one, and how to put it back.",
      },
      {
        phase: "Weeks 3–N",
        title: "Incremental modernization sprints with parallel operation",
        body: "One slice at a time, in parallel with the original, so the business never waits on a cutover date.",
      },
      {
        phase: "Final week",
        title: "Cutover, performance validation, monitoring, and handover",
        body: "Final switch, behavior compared against the baseline we recorded, and the old path retired on purpose.",
      },
    ],
    h1: "Application Modernization for Legacy Systems and Growing Platforms",
    shortDescription:
      "Incremental codebase modernization, cloud migration, and tech-debt reduction without downtime.",
    relatedServiceSlugs: [
      "devops-cloud",
      "performance-optimization",
      "web-development",
      "custom-software-development",
      "ui-ux-design",
    ],
  },
  {
    slug: "performance-optimization",
    num: "R3",
    title: "Performance Optimization",
    pillar: "cloud-devops-reliability",
    seoTitle:
      "Performance Optimization Services",
    seoDesc:
      "Core Web Vitals, frontend performance, query tuning, caching and load testing — measured before and after, on the paths that carry real traffic.",
    desc: "We improve website, application, database, and infrastructure performance so users get faster experiences and teams get more reliable systems — with every improvement measured and reported.",
    whatWeDeliver: [
      "Performance audit with prioritized fix list",
      "Core Web Vitals and Lighthouse improvements",
      "Frontend performance fixes (JS bundle, render, layout shift)",
      "Database query optimization and indexing",
      "Backend performance tuning and profiling",
      "Caching strategy (Redis, CDN, edge)",
      "Image and asset optimization",
      "Infrastructure right-sizing and cost reduction",
      "Load testing and capacity planning",
      "Monitoring setup and ongoing performance reporting",
    ],
    whoFor: [
      "Ecommerce teams with slow checkout or product pages hurting conversion",
      "Engineering teams with backend performance degrading under load",
      "Businesses failing Core Web Vitals affecting organic rankings",
      "Teams with rising cloud costs from under-optimized infrastructure",
    ],
    serviceSections: [
      {
        title: "Frontend and Core Web Vitals",
        desc: "LCP, CLS, INP — fixed as engineering work through bundle optimization, render strategy, and image pipeline improvements.",
      },
      {
        title: "Database and backend tuning",
        desc: "Query profiling, index analysis, N+1 elimination, and connection pooling to bring database-driven slowness under control.",
      },
      {
        title: "Caching and infrastructure",
        desc: "CDN configuration, Redis caching layers, and infrastructure right-sizing that reduce latency and cloud spend simultaneously.",
      },
      {
        title: "Load testing and capacity planning",
        desc: "Synthetic load tests that reveal breaking points before your users do — with a clear capacity roadmap for growth.",
      },
    ],
    stack: [
      "Datadog / Grafana / Prometheus",
      "New Relic",
      "PostgreSQL / Redis",
      "Lighthouse / WebPageTest",
      "k6 / Artillery",
    ],
    relatedSolutionSlugs: [
      "application-modernization",
      "ecommerce-operations-automation",
    ],
    relatedIndustrySlugs: ["ecommerce", "startups-growing-teams"],
    relatedCaseSlugs: ["myspacover-ecommerce-automation"],
    relatedInsightSlugs: ["ci-cd-pipelines"],
    whyZasya: [
      {
        t: "Measure before optimize",
        d: "No optimization without instrumentation. We establish baselines and measure every change against them.",
      },
      {
        t: "Fix the biggest thing first",
        d: "Pareto applies. We rank fixes by traffic and revenue impact, not by what is technically interesting.",
      },
      {
        t: "Cost as a metric",
        d: "Faster usually means cheaper. We track cloud spend alongside performance metrics and optimize both.",
      },
    ],
    faq: [
      {
        q: "Where do you start?",
        a: "Instrumentation and a prioritized audit. Most applications have a few root causes that account for most of the performance gap.",
      },
      {
        q: "Can you reduce our cloud bill?",
        a: "Right-sizing, caching, and eliminating idle resources are where it comes from. The audit reports the figure for your environment rather than a generic one.",
      },
      {
        q: "Do you fix Core Web Vitals?",
        a: "Yes. LCP, CLS, and INP improvements are standard parts of a frontend performance engagement — tied to the elements actually failing in real-user data.",
      },
    ],
    testimonialId: "T012",
    heroCTA: "Improve performance and reliability",
    heroNote: "Measured before and after, ranked by traffic — not by what is technically interesting.",
    cta: {
      heading: "Improve performance and reliability.",
      body: "Bring the page or the query that is slow. We'll establish what to measure first, then rank fixes by the traffic they actually affect.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Pages or API endpoints are slow and users are dropping off",
      "Core Web Vitals scores are hurting SEO and ad quality scores",
      "System slows down under load and nobody knows why",
      "Database queries have never been reviewed for N+1 or full-table-scan issues",
      "Infrastructure is over-provisioned but still slow",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Performance audit, profiling, and bottleneck identification",
        body: "Real user data and profiles, not a synthetic score — we find where the time actually goes.",
      },
      {
        phase: "Week 2",
        title: "Fix prioritization, test baseline, and optimization plan",
        body: "Fixes ranked by the traffic they touch, with a baseline recorded so each change can be judged.",
      },
      {
        phase: "Weeks 3–N",
        title: "Performance improvements, load testing, and validation",
        body: "Changed one at a time and measured against that baseline, including under load.",
      },
      {
        phase: "Final week",
        title: "Monitoring setup, alerting, and handover documentation",
        body: "Alerting on the metrics that matter, so the next regression is caught before a user reports it.",
      },
    ],
    h1: "Performance Optimization for Faster Websites, Apps, and Platforms",
    shortDescription:
      "Core Web Vitals, database tuning, caching, and load testing — every fix measured and reported.",
    relatedServiceSlugs: [
      "web-development",
      "technical-seo",
      "application-modernization",
      "devops-cloud",
    ],
  },
  // GROWTH ENGINEERING & CREATIVE
  {
    slug: "email-marketing-systems",
    num: "G1",
    title: "Email Marketing Systems",
    pillar: "growth-engineering-creative",
    seoTitle: "Email Marketing Systems, Klaviyo Builds",
    seoDesc:
      "Lifecycle flows, segmentation and deliverability engineering, wired to catalog and order events, not a list export. Enrolled in the Klaviyo Partner Program.",
    desc: "End-to-end email marketing — Klaviyo setup and optimization, lifecycle flows, deliverability engineering, and managed campaign services.",
    klaviyoBadge: true,
    sections: [
      {
        eyebrow: "When you need a system of record",
        title: "Campaigns across email, SMS and calls, under your rules.",
        lede: "Klaviyo is where most of our email work lives. When a team also needs one rule book and system of record across channels, we built DialOnCloud for that.",
        items: [
          {
            name: "DialOnCloud",
            body: "Contacts, campaigns, rules and compliance in one place, on a deliverability-grade send path. It works with the AI you already use, connected over MCP: your AI reads and drafts, and people approve.",
            link: { label: "See DialOnCloud", href: "/products/dialoncloud/" },
          },
        ],
      },
    ],
    whatWeDeliver: [
      "Website integration & event tracking setup",
      "Klaviyo account setup, audit, or migration",
      "Deliverability audit and domain warmup",
      "Lifecycle flow architecture and build",
      "Segmentation by RFM, behavior, and predictive signals",
      "Monthly campaign management & A/B testing",
      "First-party attribution dashboard",
    ],
    stack: [
      "Klaviyo (official partner)",
      "Customer.io",
      "Postmark / SendGrid",
      "Segment",
      "dbt / Warehouse",
    ],
    relatedSolutionSlugs: [
      "email-marketing-automation",
      "ecommerce-operations-automation",
    ],
    // Gojiberry is a Klaviyo lifecycle engagement — this service, exactly.
    // The band was empty, which on a light band is not a self-hiding
    // convenience: it drops a white section out of the alternation.
    relatedCaseSlugs: ["gojiberry-klaviyo-automation", "agency-production-partnership"],
    relatedIndustrySlugs: ["ecommerce", "startups-growing-teams"],
    relatedInsightSlugs: ["klaviyo-email-strategy", "email-deliverability-before-volume"],
    whyZasya: [
      {
        t: "Enrolled in the Klaviyo Partner Program",
        d: "Certified across setup, flow architecture, deliverability, and campaign management.",
      },
      {
        t: "Deliverability first",
        d: "We fix the plumbing before we build on top of it.",
      },
      {
        t: "Attribution-connected",
        d: "Every flow is tied to a first-party attribution model.",
      },
    ],
    faq: [
      {
        q: "Are you a Klaviyo partner?",
        a: "Yes. We are enrolled in the Klaviyo Partner Program, with certified specialists across setup, flow architecture, deliverability, and campaign management.",
      },
      {
        q: "Can you optimize our existing Klaviyo account?",
        a: "Yes. We audit your current flows, segmentation logic, suppression lists, deliverability health, and attribution setup.",
      },
    ],
    heroCTA: "Audit your email revenue system",
    heroNote: "Deliverability, lifecycle flows and the tracking underneath them, not campaign sends alone.",
    cta: {
      heading: "Audit your email revenue system.",
      body: "Bring your account and your flows. We'll look at deliverability, the lifecycle coverage you have, and the tracking underneath it — and say which of the three is costing you most.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "Lifecycle email on your order data",
      secondaryUrl: "/email-marketing-agency/",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Welcome, abandoned cart, and post-purchase flows have not been updated in months",
      "Email revenue is flat despite a growing subscriber list",
      "Campaigns are manual blasts with no segmentation or lifecycle logic",
      "No A/B testing framework — creative decisions are based on guesses",
      "Deliverability issues are causing campaigns to land in spam",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Email audit, customer journey, and lifecycle diagnosis",
        body: "Sending reputation, list health and which lifecycle moments currently have no email at all.",
      },
      {
        phase: "Week 2",
        title: "Flow strategy, segmentation, content, and automation design",
        body: "The flows worth building, who they exclude, and the events the site has to send for them to work.",
      },
      {
        phase: "Weeks 3–N",
        title: "Campaign build, automation setup, template design, and testing",
        body: "Built and tested against real segments, with tracking verified before anything is switched on.",
      },
      {
        phase: "Final week",
        title: "Reporting, optimization plan, and handover",
        body: "Reporting your team reads without us, and a written plan for what to test next.",
      },
    ],
    h1: "Email marketing systems built on Klaviyo, from flows to deliverability",
    shortDescription:
      "Klaviyo setup, lifecycle flows, segmentation, and deliverability by a team enrolled in the Klaviyo Partner Program.",
    projectTypes: [
      "Klaviyo account setup or migration",
      "Lifecycle flow architecture",
      "Deliverability audit and domain warmup",
      "Segmentation and campaign management retainer",
    ],
    principlesSection: {
      title: "How we approach email marketing systems",
      body: "Deliverability and list health come before creative. Lifecycle flows based on behavior come before broadcast campaigns. Attribution comes before optimization — we connect email sends to revenue before deciding what to test. Every engagement begins with an audit, not assumptions.",
      fits: [
        "There is a list with real purchase or usage history behind it.",
        "Sending reputation is measurable, and someone cares what it is.",
        "The site can emit the events flows trigger on, or can be made to.",
        "There are lifecycle moments currently carrying no email at all.",
      ],
      refuses: [
        "The list was bought, or its consent history cannot be established.",
        "Volume is too low for behavioral flows to have anything to fire on.",
        "The offer is what is failing, and email would only distribute it faster.",
        "Broadcast sends are wanted while deliverability problems are already visible.",
      ],
    },
    relatedServiceSlugs: [
      "technical-seo",
      "paid-ads-campaign-management",
      "graphic-design",
      "video-production",
      "business-process-automation",
    ],
  },
  {
    slug: "technical-seo",
    num: "G2",
    title: "Technical SEO",
    pillar: "growth-engineering-creative",
    seoTitle: "Technical SEO Services",
    seoDesc:
      "Technical SEO audit, Core Web Vitals, structured data, crawl and indexing fixes, treated as engineering on the site you run, not a separate campaign.",
    desc: "We improve the technical foundation of websites so search engines can crawl, understand, index, and rank important pages more effectively — combining technical audits, Core Web Vitals, structured data, GSC analysis, content architecture, and engineering fixes.",
    whatWeDeliver: [
      "Technical SEO audit with prioritized fix list",
      "Google Search Console analysis and keyword/CTR review",
      "Crawl and indexing issue diagnosis and resolution",
      "Core Web Vitals optimization (LCP, CLS, INP)",
      "Page speed and frontend performance improvements",
      "Structured data and schema markup implementation",
      "Canonical and redirect chain review",
      "Sitemap and robots.txt review",
      "Internal linking strategy and implementation",
      "Content cluster planning and architecture",
      "Programmatic SEO guidance and setup",
      "JavaScript SEO checks for SPAs and dynamic pages",
      "Meta title and description review and optimization",
      "Image SEO and alt text audit",
      "AI-search and LLM readiness recommendations",
      "Landing page SEO review for paid/organic alignment",
      "Ongoing monitoring and weekly change reports",
    ],
    whoFor: [
      "Ecommerce businesses losing organic traffic to indexing or speed issues",
      "SaaS companies building content clusters for product-led growth",
      "Businesses investing in paid ads who need landing page SEO aligned",
      "Teams whose technical issues are blocking content performance",
    ],
    serviceSections: [
      {
        title: "Technical audit and crawl health",
        desc: "Full crawl, indexing audit, crawl budget analysis, and a prioritized fix list ranked by estimated traffic impact — not just error codes.",
      },
      {
        title: "Core Web Vitals and page speed",
        desc: "LCP, CLS, and INP fixed as engineering work — not recommendations. We implement the fixes, not just flag them.",
      },
      {
        title: "Structured data and schema",
        desc: "FAQPage, Product, Service, BreadcrumbList, Article, and Organization schema — implemented and validated against Google's Rich Results criteria.",
      },
      {
        title: "Content architecture and internal linking",
        desc: "Content cluster structure, pillar-and-spoke architecture, and internal linking patterns that concentrate authority on the pages that matter.",
      },
    ],
    stack: [
      "Google Search Console API",
      "Ahrefs / Semrush",
      "Screaming Frog",
      "Zasya SEO Copilot",
      "Next.js / Nuxt.js",
    ],
    relatedSolutionSlugs: [
      "email-marketing-automation",
      "ecommerce-operations-automation",
    ],
    relatedIndustrySlugs: ["ecommerce", "startups-growing-teams"],
    relatedCaseSlugs: ["gojiberry-klaviyo-automation"],
    relatedInsightSlugs: [
      "what-is-ziptie-ai-search-analytics",
      "a-step-by-step-guide-to-implementing-schema-markup",
      "ai-automation-guide",
    ],
    aiTool: {
      name: "Zasya SEO Copilot",
      tagline: "Faster audits. Better prioritization.",
      desc: "Our internal AI-powered audit system supports our technical SEO process — ingesting sitemaps, connecting GSC data, and ranking issues by estimated traffic impact to help us diagnose and prioritize faster.",
      features: [
        "Sitemap ingestion — full crawl mapped to your architecture",
        "GSC integration — real keyword, impression, and CTR data per URL",
        "AI prioritization — issues ranked by estimated traffic impact",
        "Fix recommendations — plain-English actions, not just error codes",
        "Ongoing monitoring — weekly diff reports as your site changes",
      ],
      ctaLabel: "Get your free technical audit",
      ctaNote:
        "We run your site through the Copilot as part of every SEO engagement — and use it to generate your first deliverable before the engagement formally begins.",
    },
    whyZasya: [
      {
        t: "Engineering as foundation",
        d: "Crawl, Core Web Vitals, schema — fixed as engineering work, not blog posts or recommendations handed to your dev team.",
      },
      {
        t: "GSC-grounded analysis",
        d: "Real impression and CTR data from Search Console, not third-party estimates. Decisions made on what Google actually sees.",
      },
      {
        t: "Paid and organic aligned",
        d: "We review how organic pages support paid campaigns and conversion flows — SEO connected to business outcomes, not just rankings.",
      },
    ],
    faq: [
      {
        q: "What is the Zasya SEO Copilot?",
        a: "Our internal AI audit tool that helps us analyze sitemaps, GSC data, and page-level issues faster. It supports our process — it does not replace strategy or engineering work.",
      },
      {
        q: "How long until we see results?",
        a: "Technical fixes typically show improvements within weeks. Content clusters compound over several months. Structured data can improve rich result eligibility within days of deployment.",
      },
      {
        q: "Do you implement fixes or just recommend them?",
        a: "We implement. Core Web Vitals fixes, structured data, canonical corrections, redirect chains, and internal linking changes are all done by our engineers — not handed to your team as a list.",
      },
      {
        q: "Can you help with programmatic SEO?",
        a: "Yes — for ecommerce, directories, and SaaS products with large page sets. We help plan the architecture, template structure, and content differentiation strategy.",
      },
    ],
    testimonialId: "T023",
    heroCTA: "Audit your technical SEO",
    heroNote: "The crawlable, indexable foundation — and a plain answer when technical work is not the constraint.",
    cta: {
      heading: "Audit your technical SEO.",
      body: "Bring your Search Console and your sitemap. We'll say what is blocking crawling and indexing, what is a content problem wearing a technical costume, and what to do first.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Important pages are not indexed or are indexed with the wrong URL",
      "Core Web Vitals are failing and affecting search rankings",
      "JavaScript-rendered content is not being crawled correctly",
      "Duplicate content and canonical issues are splitting link equity",
      "Site has traffic but no clear content cluster or internal linking strategy",
      "Structured data is missing or incorrectly implemented",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Crawl, GSC, and technical discovery",
        body: "Crawl, index coverage and Search Console together — what is blocked, what is duplicated, what is ranking despite us.",
      },
      {
        phase: "Week 2",
        title: "Prioritized SEO roadmap and engineering fixes plan",
        body: "A fix list ordered by what search engines are actually struggling with, separated from what is a content problem.",
      },
      {
        phase: "Weeks 3–N",
        title: "Technical implementation, structured data, performance, and content architecture",
        body: "Implemented with engineering, not filed as recommendations — structured data, architecture and speed.",
      },
      {
        phase: "Final week",
        title: "Validation, reporting, monitoring, and next-step roadmap",
        body: "Re-crawled and compared against the baseline, with the monitoring that catches the next regression.",
      },
    ],
    h1: "Technical SEO for Crawlable, Indexable, High-Performing Websites",
    shortDescription:
      "Improve crawlability, Core Web Vitals, structured data, and organic visibility.",
    principlesSection: {
      title: "How we approach technical SEO",
      body: "Technical SEO is engineering, not just auditing. We implement fixes, not just recommendations. We connect GSC data to page-level decisions, fix Core Web Vitals as code changes, and structure content architecture around what search intent the business can actually win.",
      fits: [
        "Pages exist that deserve to rank, and search engines are struggling to crawl, render or index them.",
        "There is engineering access — technical SEO that can only file recommendations does not ship.",
        "Search Console carries enough history to diagnose from rather than guess.",
        "The commercial pages and the content are aimed at the same intent.",
      ],
      refuses: [
        "The site is technically sound and the constraint is that the content does not answer the query.",
        "The domain is new enough that there is nothing yet to diagnose.",
        "Rankings are wanted for terms the business has no genuine claim to.",
        "The fix list will be handed to a team with no capacity to implement it.",
      ],
    },
    relatedServiceSlugs: [
      "web-development",
      "performance-optimization",
      "ui-ux-design",
      "paid-ads-campaign-management",
      "email-marketing-systems",
    ],
  },
  {
    slug: "ui-ux-design",
    num: "G3",
    title: "UI / UX Design",
    pillar: "growth-engineering-creative",
    seoTitle:
      "UI/UX Design Services",
    seoDesc:
      "Journey mapping, wireframes, high-fidelity UI and design systems — designed against the data and states the system really has, then handed over to build.",
    desc: "We design user interfaces, product experiences, design systems, dashboards, portals, landing pages, and workflows that are clear, usable, and ready for development — not just ready for a presentation.",
    whatWeDeliver: [
      "User journey mapping and flow analysis",
      "Information architecture",
      "Wireframes and low-fidelity layouts",
      "High-fidelity UI design",
      "Component-based design systems",
      "Website UI design",
      "Dashboard and data visualization design",
      "Mobile app UI design (iOS and Android)",
      "Landing page design",
      "Prototype and interactive demo design",
      "Developer handoff documentation",
      "Accessibility review and WCAG guidance",
    ],
    whoFor: [
      "Product teams building SaaS or web applications",
      "Startups who need investor-ready UI before engineering begins",
      "Engineering teams who need clean handoff specs, not just Figma files",
      "Businesses with internal tools that are hard to use",
    ],
    serviceSections: [
      {
        title: "Product UI and UX",
        desc: "End-to-end product design — from user research and journey mapping to high-fidelity screens, interaction specs, and handoff documentation.",
      },
      {
        title: "Design systems",
        desc: "Component libraries, token systems, and reusable UI patterns that let engineering teams build consistently without returning to design for every new screen.",
      },
      {
        title: "Dashboard and data design",
        desc: "Data-heavy interfaces, operations consoles, reporting dashboards, and admin panels designed for clarity under real operational load.",
      },
      {
        title: "Landing pages and conversion UI",
        desc: "High-converting landing pages, onboarding flows, and campaign UI designed to move users from interest to action.",
      },
    ],
    stack: [
      "Figma",
      "Storybook",
      "Lottie",
      "Zeplin",
      "Accessibility auditing tools",
    ],
    relatedSolutionSlugs: [
      "mvp-to-platform",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    relatedIndustrySlugs: ["startups-growing-teams", "ecommerce"],
    relatedCaseSlugs: [
      "the-beard-club-ecommerce-platform",
      "kitcheck-platform-support",
      "iamvector-design-asset-platform",
    ],
    relatedInsightSlugs: [
      "ultimate-guide-to-understanding-the-goal-gradient-effect",
      "what-is-the-aesthetics-usability-effect",
      "the-doherty-threshold-to-improve-performance-laws-of-ux",
      "the-significance-of-the-4-cs-in-ux-design",
      "how-anecdotes-and-stories-illustrate-the-importance-of-user-experience-design",
      "mvp-engineering-guide",
    ],
    whyZasya: [
      {
        t: "Research before pixels",
        d: "We do not skip user research. Every design decision is grounded in real behavior, journey analysis, and the actual problems users face.",
      },
      {
        t: "Built to be shipped",
        d: "Our designs include component specs, interaction states, edge-case coverage, and responsive variants — not just hero screens.",
      },
      {
        t: "We build what we design",
        d: "Our design team works alongside our engineers. Handoffs are clean because the same team owns both sides.",
      },
    ],
    faq: [
      {
        q: "Do you do user research or just design?",
        a: "Both. Research informs every design — we do not skip it or treat it as optional.",
      },
      {
        q: "Can you build a design system for our team?",
        a: "Yes. Design systems are one of the highest-leverage investments a product company can make. We design the component library, document the tokens, and hand it off with Storybook where needed.",
      },
      {
        q: "Do you design mobile apps?",
        a: "Yes. iOS and Android UI design — including native interaction patterns, gesture-based navigation, and responsive layout across device sizes.",
      },
      {
        q: "Can you improve an existing product design without a full redesign?",
        a: "Yes. We audit the current UI, identify the highest-friction areas, and redesign those components — incremental improvement without a big-bang rewrite.",
      },
    ],
    testimonialId: "T008",
    heroCTA: "Review your product experience",
    heroNote: "Designs built to ship, handed over as a system engineers can build from.",
    cta: {
      heading: "Review your product experience.",
      body: "Bring the screen people get stuck on. We'll work through the flow, what the interface is asking of a user, and what a design system would need to carry.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Users do not understand what to do next after landing on the page",
      "Internal tools are hard to use and slow teams down",
      "Product workflows create friction and increase support tickets",
      "Dashboards show data but do not help anyone make a decision",
      "Engineering teams receive unclear design handoffs and make too many assumptions",
      "Landing pages get traffic but do not convert",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "User journey and product flow audit",
        body: "We follow the real path a user takes, including the point where they stop.",
      },
      {
        phase: "Week 2",
        title: "Information architecture and wireframes",
        body: "Structure and low-fidelity layouts first, so the argument about hierarchy happens before anyone picks a color.",
      },
      {
        phase: "Weeks 3–N",
        title: "UI design, prototype, design system, and iterations",
        body: "Interface design and a component set built together, reviewed against the flows we mapped.",
      },
      {
        phase: "Final week",
        title: "Developer handoff, responsive states, and design documentation",
        body: "Handed over as states and specifications an engineer can build from without asking what happens on error.",
      },
    ],
    h1: "UI/UX Design for Digital Products, Websites, and Business Systems",
    shortDescription:
      "User journeys, wireframes, high-fidelity UI, and design systems built to be shipped.",
    projectTypes: [
      "SaaS product UI design",
      "Website or landing page design",
      "Internal tool and admin interface design",
      "Design system creation or cleanup",
    ],
    principlesSection: {
      title: "How we approach UI/UX design",
      body: "We design for implementation, not just for review. Every deliverable is scoped to ship — with component states, responsive breakpoints, and developer handoff notes included. Design system work is tied to the actual frontend stack so nothing needs to be translated before engineering starts.",
      fits: [
        "There is a real flow with real users, and a point where they measurably stop.",
        "Engineering will build from the output, so states and breakpoints have to be specified.",
        "The product will keep changing, which is the thing a design system is for.",
        "Someone can decide — design by committee produces variations, not decisions.",
      ],
      refuses: [
        "The brief is a visual refresh and the problem is what the product does.",
        "A component library the team already uses would answer it sooner.",
        "The design will be handed over with no engineering capacity to build it.",
        "The interface is fine and acquisition is what is broken.",
      ],
    },
    relatedServiceSlugs: [
      "web-development",
      "custom-software-development",
      "internal-tools",
      "graphic-design",
      "technical-seo",
    ],
  },
  {
    slug: "paid-ads-campaign-management",
    num: "G4",
    title: "Paid Ads & Campaign Management",
    shortTitle: "Paid Ads",
    pillar: "growth-engineering-creative",
    seoTitle: "Paid Ads & Campaign Management",
    seoDesc:
      "Meta, Google and Amazon ads with campaign structure, creative direction and conversion tracking wired to the same events your store and CRM already record.",
    desc: "We help businesses plan, launch, manage, and improve paid campaigns across Meta, Google, Amazon, and other digital channels — connected to the right landing pages, creatives, tracking, and reporting.",
    whatWeDeliver: [
      "Paid campaign strategy and planning",
      "Meta ads setup and management",
      "Google ads support and campaign structure",
      "Amazon ads support for ecommerce",
      "Campaign structure and audience planning",
      "Ad creative direction and brief writing",
      "Landing page recommendations and review",
      "Conversion tracking setup",
      "Pixel and event tracking implementation",
      "A/B testing for ads and landing pages",
      "Retargeting campaign setup",
      "Campaign reporting and performance dashboards",
      "Creative refresh planning",
      "Email retargeting alignment",
    ],
    whoFor: [
      "Ecommerce brands running or scaling Meta and Google campaigns",
      "Startups testing paid acquisition for the first time",
      "Businesses with ad spend but no clear attribution or ROAS visibility",
      "Teams who need ad creative and tracking connected to conversion flows",
    ],
    serviceSections: [
      {
        title: "Campaign strategy and structure",
        desc: "Audience segmentation, campaign architecture, budget allocation, and funnel mapping — before any ad spend goes live.",
      },
      {
        title: "Meta and Google ads management",
        desc: "Setup, launch, and ongoing optimization of Meta and Google campaigns — with creative direction, A/B testing, and weekly performance reviews.",
      },
      {
        title: "Tracking and attribution",
        desc: "Pixel installation, conversion event setup, UTM structure, and a reporting dashboard that shows what is actually driving results.",
      },
      {
        title: "Creative and landing page alignment",
        desc: "Ad creative briefs, landing page review, and email retargeting setup — so the full acquisition journey is connected and converting.",
      },
    ],
    stack: [
      "Meta Ads Manager",
      "Google Ads",
      "Amazon Ads",
      "Google Tag Manager",
      "Klaviyo (email retargeting)",
    ],
    relatedSolutionSlugs: [
      "email-marketing-automation",
      "ecommerce-operations-automation",
      "crm-lead-automation",
    ],
    relatedIndustrySlugs: ["ecommerce", "startups-growing-teams"],
    relatedCaseSlugs: ["gojiberry-klaviyo-automation"],
    relatedInsightSlugs: ["conversion-optimization"],
    whyZasya: [
      {
        t: "Not just media buying",
        d: "We connect paid ads with landing pages, creative, tracking, email retargeting, and reporting — the full acquisition system, not just the ad account.",
      },
      {
        t: "Tracking before spend",
        d: "Pixel, events, and UTM structure are set up correctly before campaigns go live. Attribution is not an afterthought.",
      },
      {
        t: "Creative aligned to conversion",
        d: "Every ad brief accounts for the landing page, the audience, and the funnel stage — so creative and targeting work together.",
      },
    ],
    faq: [
      {
        q: "Do you manage ad accounts directly?",
        a: "Yes. We set up, launch, and manage campaigns across Meta, Google, and Amazon — including creative direction, audience management, and bid strategy.",
      },
      {
        q: "Can you set up tracking and attribution from scratch?",
        a: "Yes. Pixel installation, conversion event configuration, Google Tag Manager setup, and UTM structure are standard parts of every paid ads engagement.",
      },
      {
        q: "Do you design the ad creatives?",
        a: "We provide creative direction and briefs. If you need production, we connect this service to our graphic design and video production teams.",
      },
      {
        q: "Can you help with retargeting?",
        a: "Yes — retargeting audiences, sequential ad logic, and email retargeting flows via Klaviyo or equivalent are part of the campaign structure we build.",
      },
    ],
    heroCTA: "Plan your paid campaign",
    heroNote: "Tracking set up before spend. The acquisition system, not just the ad account.",
    cta: {
      heading: "Plan your paid campaign.",
      body: "Bring the campaign and the page it lands on. We'll look at tracking first, then targeting and creative — in that order, because the other two cannot be judged without it.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "All services",
      secondaryUrl: "/services",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Ad spend is growing but revenue is not keeping up",
      "No attribution setup — it is unclear which channel or creative is driving conversions",
      "Landing pages are not optimized for the traffic being sent to them",
      "No creative refresh cadence — the same ads have run for months",
      "Retargeting audiences are poorly defined or not set up at all",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Offer, audience, funnel, and tracking audit",
        body: "Offer, audience and the funnel behind the click — plus whether the tracking can measure any of it.",
      },
      {
        phase: "Week 2",
        title: "Campaign structure, creative direction, and landing page plan",
        body: "Account structure, creative direction and the landing page planned as one system.",
      },
      {
        phase: "Weeks 3–N",
        title: "Campaign setup, creative testing, optimization, and reporting",
        body: "Launched small, tested deliberately, and reported against the funnel rather than the ad account alone.",
      },
      {
        phase: "Final week",
        title: "Performance review, scaling plan, and next experiment roadmap",
        body: "What worked, what to scale, and the next test written down for whoever runs it.",
      },
    ],
    h1: "Paid Ads and Campaign Management for Growth-Focused Businesses",
    shortDescription:
      "Meta, Google, and Amazon campaigns with tracking, creative direction, and attribution.",
    relatedServiceSlugs: [
      "graphic-design",
      "video-production",
      "email-marketing-systems",
      "web-development",
      "technical-seo",
    ],
  },
  {
    slug: "video-production",
    num: "G5",
    title: "Video Production",
    pillar: "growth-engineering-creative",
    seoTitle: "Video Production Services",
    seoDesc:
      "Product explainers, SaaS demos, YouTube editing, shorts and campaign ads — production by Zasya Media, inside the Growth layer rather than beside it.",
    desc: "Zasya helps businesses, product teams, and creators produce high-quality videos for product explainers, tutorials, YouTube channels, campaigns, launches, ads, and social media. From scripting and structure to editing, motion graphics, thumbnails, and distribution-ready formats.",
    whatWeDeliver: [
      "Product explainer videos",
      "SaaS and product demo videos",
      "YouTube video editing",
      "YouTube shorts and reels",
      "Documentary-style and founder story videos",
      "Tutorial and onboarding videos",
      "Launch videos",
      "Campaign and ad creative videos",
      "Motion graphics and animation",
      "Thumbnail design",
      "Captioned and distribution-ready formats",
      "Remote recording direction",
      "Script writing and story structure",
    ],
    whoFor: [
      "SaaS companies",
      "Product companies",
      "YouTube creators",
      "Coaches and educators",
      "Ecommerce brands",
      "Agencies",
      "Founders",
      "Service businesses",
    ],
    serviceSections: [
      {
        title: "Product and SaaS videos",
        desc: "Explainers, demos, and onboarding videos that communicate product value clearly to prospects and new users.",
      },
      {
        title: "YouTube creator editing",
        desc: "Long-form editing, documentary-style cuts, story structure, and consistent formats for creators who publish regularly.",
      },
      {
        title: "Shorts, reels, and repurposed content",
        desc: "Short-form vertical video cut from existing content — ready for YouTube Shorts, Instagram Reels, and TikTok.",
      },
      {
        title: "Campaign and ad videos",
        desc: "Launch videos, ad creatives, and social campaign videos built for conversion and audience reach.",
      },
      {
        title: "Motion graphics and explainers",
        desc: "Animated explainers, product walkthroughs, and motion-first content for complex ideas.",
      },
      {
        title: "Thumbnail and visual packaging",
        desc: "Thumbnail design, title cards, intros, and visual systems that improve click-through and channel consistency.",
      },
      {
        title: "Video strategy and content structure",
        desc: "Content planning, topic structuring, and format decisions that help channels publish consistently and grow.",
      },
      {
        title: "Data-informed YouTube growth",
        desc: "We built an internal tool that studies channel and competitor performance and uses AI to suggest stronger titles, tags, and thumbnail text — so packaging decisions are backed by what actually drives views, not guesswork.",
      },
    ],
    stack: [
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "CapCut (short-form)",
      "Figma (motion and thumbnails)",
    ],
    relatedSolutionSlugs: [
      "mvp-to-platform",
      "ecommerce-operations-automation",
      "crm-lead-automation",
    ],
    relatedInsightSlugs: ["how-to-create-an-app-video-creating-app"],
    whyZasya: [
      {
        t: "Script to screen",
        d: "We handle brief, script, recording direction, editing, and delivery — not just editing the footage you hand us.",
      },
      {
        t: "Built for distribution",
        d: "Every deliverable is exported in platform-ready formats — YouTube, Shorts, Reels, and web.",
      },
      {
        t: "Consistent output",
        d: "We work to a content calendar, not one-off projects, so your channel or campaign publishes without gaps.",
      },
    ],
    faq: [
      {
        q: "Do you handle scriptwriting?",
        a: "Yes, as part of the engagement. We write scripts based on a brief from your team, run them through review, and refine before recording.",
      },
      {
        q: "Can you edit YouTube videos for a creator channel?",
        a: "Yes. YouTube editing — including long-form cuts, documentary-style edits, shorts, and thumbnail design — is one of our active service areas.",
      },
      {
        q: "Do you produce shorts and reels from existing video content?",
        a: "Yes. We take long-form footage or existing videos and cut, caption, and format them for Shorts, Reels, and TikTok.",
      },
      {
        q: "Can you create motion graphics without a recorded video?",
        a: "Yes. We produce animation-first explainers, product walkthroughs, and brand videos using motion graphics and voiceover alone.",
      },
      {
        q: "How long does a product explainer take to produce?",
        a: "A standard 60–90 second explainer takes 2–3 weeks from brief to final delivery, including script, storyboard, and revisions.",
      },
    ],
    heroCTA: "Discuss your video production requirement",
    heroNote: "Scripted, shot and cut for one channel and one job, not a general-purpose showreel.",
    cta: {
      heading: "Discuss your video production requirement.",
      body: "Bring the thing you need explained and the channel it runs on. We'll talk through script, format and length before anything about production.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "See the video work",
      secondaryUrl: "https://zasyamedia.com",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Product has no explainer video — visitors leave without understanding the value",
      "YouTube channel has inconsistent editing quality and no growth strategy",
      "Ad creatives are static images while competitors are running video",
      "Product demos are screen recordings with no narration or editing",
      "Onboarding videos are outdated and confuse new users",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Content goal, audience, and script structure",
        body: "What the video has to make someone understand or do, and how long they will actually watch.",
      },
      {
        phase: "Week 2",
        title: "Creative direction, storyboard, and production plan",
        body: "Script, look and the shot list — decided before the shoot rather than in the edit.",
      },
      {
        phase: "Weeks 3–N",
        title: "Editing, motion graphics, revisions, and format adaptations",
        body: "Cut, graded and scored, with revisions in rounds so feedback arrives in one place.",
      },
      {
        phase: "Final week",
        title: "Final exports, thumbnails, captions, and publishing assets",
        body: "Exports per channel, captions, thumbnails and the source files handed over.",
      },
    ],
    h1: "Video Production for Products, Brands, and YouTube Creators",
    shortDescription:
      "Explainers, SaaS demos, YouTube editing, shorts, and campaign videos — script to screen.",
    projectTypes: [
      "SaaS demo or product explainer",
      "YouTube channel editing and thumbnails",
      "Campaign or ad creative video",
      "Documentary or founder story",
    ],
    principlesSection: {
      title: "How we approach video production",
      body: "Every video starts with a brief and a distribution plan. We script and structure before we shoot or edit — because fixing unclear messaging in post-production costs more time than solving it upfront. Format choices (long-form, shorts, ads) are driven by where the audience actually is and what the business needs them to do.",
      fits: [
        "There is a specific thing to explain and a specific place it will run.",
        "Someone can approve a script before the shoot rather than after the edit.",
        "The video has a job — a signup, a support deflection, a launch — that can be named.",
        "The format matches where the audience already is.",
      ],
      refuses: [
        "The ask is content volume without a message underneath it.",
        "Approval will only happen once something is cut, which turns revisions into a rebuild.",
        "A written page or a screenshot would communicate it better.",
        "Production quality is wanted as a substitute for having something to say.",
      ],
    },
    relatedServiceSlugs: [
      "graphic-design",
      "paid-ads-campaign-management",
      "email-marketing-systems",
      "ui-ux-design",
    ],
  },
  {
    slug: "graphic-design",
    num: "G6",
    title: "Graphic Design",
    pillar: "growth-engineering-creative",
    seoTitle: "Graphic Design Services",
    seoDesc:
      "Logo and brand identity, presentation decks, social and ad creative and marketing collateral, produced to the same system as your product and site.",
    desc: "Zasya creates graphic assets that help businesses communicate clearly across campaigns, presentations, social media, ads, product launches, and brand touchpoints — from pitch decks and logos to ad creatives and thumbnails.",
    whatWeDeliver: [
      "Logo design",
      "Brand identity assets and guidelines",
      "Presentation decks",
      "Pitch decks and investor decks",
      "Sales decks and company profiles",
      "Social media creatives",
      "Ad campaign graphics",
      "YouTube thumbnails",
      "Product graphics",
      "Website graphics and UI assets",
      "Email campaign graphics",
      "Brochures and flyers",
      "Event and campaign visuals",
      "Infographics",
      "Icon and illustration assets",
      "Motion-ready static assets",
    ],
    whoFor: [
      "Startups",
      "Product companies",
      "YouTube creators",
      "Ecommerce brands",
      "Agencies",
      "Sales teams",
      "Founders",
      "Marketing teams",
      "Local businesses",
    ],
    serviceSections: [
      {
        title: "Brand and logo assets",
        desc: "Logo design, visual identity elements, brand guidelines, color systems, and reusable assets for websites, campaigns, and social media.",
      },
      {
        title: "Presentation and pitch decks",
        desc: "Pitch decks, sales decks, investor presentations, company profiles, and product decks that communicate offers clearly and professionally.",
      },
      {
        title: "Campaign and ad creatives",
        desc: "Static and motion-ready creative assets for ads, social campaigns, email campaigns, product launches, and outreach campaigns.",
      },
      {
        title: "Social media graphics",
        desc: "Post templates, story formats, carousel designs, and reusable social media asset libraries consistent with your brand.",
      },
      {
        title: "Product and website visuals",
        desc: "Product graphics, UI illustrations, feature callouts, and website visual assets that support conversion and product communication.",
      },
      {
        title: "YouTube thumbnails and creator assets",
        desc: "Click-through-optimized thumbnails, title cards, channel art, and consistent visual templates for creator channels.",
      },
      {
        title: "Marketing collateral",
        desc: "Brochures, flyers, event visuals, infographics, and supporting materials for campaigns, sales teams, and partner outreach.",
      },
    ],
    stack: [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe InDesign",
      "Canva (template systems)",
    ],
    relatedSolutionSlugs: [
      "mvp-to-platform",
      "ecommerce-operations-automation",
      "crm-lead-automation",
    ],
    relatedCaseSlugs: ["iamvector-design-asset-platform", "agency-production-partnership"],
    relatedInsightSlugs: ["icon-system-design-guide"],
    whyZasya: [
      {
        t: "Brief-accurate output",
        d: "We work from a structured brief. Every deliverable matches the intent — not a creative interpretation of what we thought you meant.",
      },
      {
        t: "System over one-offs",
        d: "We build reusable asset libraries and templates so your team can extend output without starting from scratch each time.",
      },
      {
        t: "Production-ready delivery",
        d: "All assets are delivered in correct formats, dimensions, and color profiles for their intended use — print, web, ad platforms, or social.",
      },
    ],
    faq: [
      {
        q: "Can you work within an existing brand system?",
        a: "Yes, and we prefer it. Extending an existing brand system is faster and produces more consistent output than designing from scratch.",
      },
      {
        q: "Do you design presentation decks?",
        a: "Yes. Pitch decks, sales decks, investor presentations, company profiles, and product decks are part of our active graphic design scope.",
      },
      {
        q: "Can you create social media graphics on a recurring basis?",
        a: "Yes. We offer recurring creative output — post templates, campaign assets, and social libraries — built on a monthly brief and review cycle.",
      },
      {
        q: "Do you design logos and brand identity?",
        a: "Yes. Logo design, visual identity systems, color guides, and brand asset packages are part of our graphic design service.",
      },
      {
        q: "What formats do you deliver in?",
        a: "We deliver in all formats required for the intended use — SVG, PNG, PDF, AI, and platform-specific exports for social, ad platforms, and print.",
      },
    ],
    heroCTA: "Discuss your graphic design requirement",
    heroNote: "Assets and the rules for using them, so the next person does not restart the brand.",
    cta: {
      heading: "Discuss your graphic design requirement.",
      body: "Bring the campaign, the deck or the launch. We'll talk through what assets it actually needs and what belongs in a set of rules rather than a one-off file.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "See the design work",
      secondaryUrl: "https://zasyamedia.com",
      trustText: "30 min · free · no commitment",
    },
    problems: [
      "Brand assets are inconsistent across pitch decks, social, and the website",
      "Ad campaigns have no visual direction — creatives look generic",
      "Pitch deck or sales deck does not communicate the product story clearly",
      "Social media graphics are being created without a design system",
      "No icon or illustration set for the product or marketing site",
    ],
    engagementProcess: [
      {
        phase: "Week 1",
        title: "Brand, campaign, or deck requirement discovery",
        body: "What is being launched, where it will appear, and which formats it genuinely needs.",
      },
      {
        phase: "Week 2",
        title: "Creative direction, structure, and first design route",
        body: "One direction taken far enough to judge, rather than three variations taken nowhere.",
      },
      {
        phase: "Weeks 3–N",
        title: "Design production, revisions, and asset adaptation",
        body: "Production across the formats, with the adaptations built from the same source rather than redrawn.",
      },
      {
        phase: "Final week",
        title: "Final files, templates, and usage handover",
        body: "Working files, templates and the rules for using them, so the next person continues the brand instead of restarting it.",
      },
    ],
    h1: "Graphic Design for Brands, Campaigns, Decks, and Digital Assets",
    shortDescription:
      "Brand identity, pitch decks, ad creatives, social graphics, and thumbnails — brief-accurate.",
    projectTypes: [
      "Brand identity and logo design",
      "Pitch deck or sales deck",
      "Ad creative and social graphics",
      "Icon set or illustration pack",
    ],
    principlesSection: {
      title: "How we approach graphic design",
      body: "Every deliverable is brief-accurate and production-ready. We work from a clear creative brief before opening design tools — so iteration time is spent on refinement, not direction-finding. All assets are delivered with a usage guide and source files so the team can adapt them without coming back to us for every variation.",
      fits: [
        "There is a brief — a launch, a campaign, a deck with a decision behind it.",
        "The assets will be reused, so rules and source files are worth more than one finished file.",
        "Someone owns the brand and can say yes.",
        "Formats and placements are known, so adaptation is production rather than guesswork.",
      ],
      refuses: [
        "Direction is expected to emerge from the design rounds instead of from the brief.",
        "A template would serve, and the design time buys nothing.",
        "The brand is being rebuilt implicitly through a campaign, which is separate work.",
        "Every variation will come back to us because nobody will hold the source files.",
      ],
    },
    relatedServiceSlugs: [
      "video-production",
      "paid-ads-campaign-management",
      "email-marketing-systems",
      "ui-ux-design",
      "technical-seo",
    ],
  },
];

// ────────────────────────────── CASE STUDIES ──────────────────────────────

export interface CaseStudy {
  slug: string;
  tag: string;
  proofLabel: string;
  title: string;
  shortTitle: string;
  client: string;
  duration: string;
  team: string;
  metrics: Array<{ v: string; l: string }>;
  summary: string;
  projectContext: string;
  /** Optional short versions (T-29156). The page renders these when set; the long form stays for llms.txt. */
  engagementLede?: string;
  problem: string;
  problemShort?: string;
  approach: string;
  approachShort?: string;
  whatWeBuilt: string[];
  systemHighlights: string[];
  /**
   * ⚠️ INTERNAL LONG FORM. NOT FOR PUBLICATION — `safeOutcomes` is the cleared
   * wording and is what the page renders. See rule 2 in CaseStudyReference.tsx.
   */
  outcome: string;
  safeOutcomes: string[];
  /** Service slugs. The "Services involved" band — V2 §9. */
  servicesInvolved: string[];
  /** Solution slugs. The "Where this connects" band — V2 §10. */
  relatedSolutions: string[];
  relatedCaseSlugs: string[];
  /**
   * A `TESTIMONIALS` id — the traceable way to carry client words.
   *
   * ⚠️ THIS IS THE PREFERRED FIELD, and `quote` below is the legacy one.
   * A `Testimonial` carries a `source` ("Upwork client feedback, ID-Assist
   * project"); the inline `quote`/`quoter` pair carries an attribution string
   * and nothing that says where the words came from. That is exactly how three
   * studies ended up with our own prose under a client's name.
   *
   * Solutions, services and industries have referenced this store since the V3
   * port. Case studies — the pages that most need testimony — could not, because
   * this field did not exist. Thirty testimonials are on file, twenty-seven of
   * them Upwork client feedback.
   *
   * So: when a real quote is collected for one of these clients, it goes into
   * `TESTIMONIALS` with its source and is referenced here. Do not write it
   * inline.
   */
  testimonialId?: string;
  /**
   * The client's own words, and only ever theirs.
   *
   * Optional since 2026-08-31: three studies carried a quote we had written in
   * the client's voice and attributed to a team rather than a person. Those are
   * deleted, not suppressed — a required field invites the next person to fill
   * it, and this one may only be filled by quoting somebody.
   */
  quote?: string;
  quoter?: string;
  /**
   * ⚠️ THE PROOF GATE. A quote renders only when this is true — 2 of 12 carry
   * it, and both now reference `TESTIMONIALS` through `testimonialId` rather
   * than carrying the words inline.
   *
   * There are no suppressed quotes left. Five studies used to carry one
   * attributed to "Zasya, on building X" — our own marketing copy under a
   * client-shaped attribution, one boolean from publication. Approving one
   * would not have made it a testimonial; it would have made it a quote from
   * us wearing a client's name. Deleted 2026-09-12, the same call the file
   * made for three others on 2026-08-31. Do not write another.
   */
  quoteIsApproved?: boolean;
  /**
   * ⚠️ THE NUMBER GATE — the sibling of `quoteIsApproved` above, and the same
   * idea applied to figures instead of words.
   *
   * True only when every value in `metrics` traces to a row in
   * `00-claims-register.md`. One study carries it:
   * `gojiberry-klaviyo-automation`, cleared at §E.
   *
   * When it is absent, `metrics` holds characterisations of the system rather
   * than results, and the renderer says so — the band is headed "What the
   * system does", not "Proof", and the values are set at body weight instead
   * of in the large accent numeral. `12-positioning-and-site-direction.md`
   * §6.5: "No metric slot may hold an adjective. `Centralized` is not a
   * number." That rule is kept by not calling an adjective a metric, rather
   * than by inventing a figure to fill the slot — the same trade the homepage
   * made when it deleted its own `MetricPair` (see `src/app/page.tsx`).
   */
  metricsAreCleared?: boolean;
  hasVideo?: boolean;
  /**
   * Screenshots of the delivered system — BrandGuidelines §10 rank 01, the
   * first-choice imagery for this family: "No figure. Real screenshots of the
   * delivered system, plus the metric band."
   *
   * Set only where a capture exists and is ours to publish. The eight client
   * studies carry none, and get nothing rather than the labeled placeholder
   * §10 ranks last — a screenshot of a client's system is a permission
   * question, not a capture one.
   */
  shots?: { src: string; alt: string; caption?: string }[];
  seoTitle?: string;
  seoDesc?: string;
  heroCTA?: string;
  cta?: {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel: string;
    secondaryUrl: string;
  };

  /* ── `year`, `solution` and `impactLabel` were here, and are gone ───────
     Deleted 2026-09-12. All three were required-or-optional fields that no
     generation of the design ever drew and no component ever read, so they
     shipped in the bundle and rendered nowhere.

     They were kept once on the grounds that "the words are good and the
     drawing is what is missing". The words were not good: `year` duplicated
     `duration`, which is the honest span and the one the meta strip renders;
     `impactLabel` held two values across eight records and mislabelled a
     client study as a product note; and `solution` was a verbatim truncation
     of `approach` in ten of twelve records — the same sentences, cut short.
     Where it was genuinely additive (`agency-production-partnership`) the
     prose was folded into `approach` before the field came out.

     **Do not reintroduce one.** A field with no renderer is a second place
     for the answer to live, and it drifts from the first. ───────────────── */
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "trend-transport-logistics-automation",
    tag: "Logistics",
    proofLabel: "Long-term client work",
    title:
      "Logistics Automation System for Pricing, Tracking, Invoicing, and Workflow Management",
    shortTitle: "Trend Transport Logistics Automation",
    client: "Trend Transport",
    duration: "Multi-year engagement",
    team: "Engineering + automation + mobile",
    metrics: [
      { v: "Centralized", l: "Operations platform" },
      { v: "Automated", l: "Invoicing & reporting" },
      { v: "Real-time", l: "Field & shipment visibility" },
    ],
    summary:
      "A centralized logistics automation platform for pricing, orders, invoicing, tracking, reporting, warehouse visibility, carrier pricing, and mobile field operations.",
    projectContext:
      "Trend Transport needed a centralized operating layer for logistics workflows where pricing, orders, invoicing, shipment tracking, warehouse visibility, carrier comparison, commission tracking, and mobile field updates could work together instead of being managed through disconnected tools. The business had grown beyond spreadsheets, emails, and manual coordination. The goal was to create one system where operations, field teams, leadership, and customer-facing workflows could move with better visibility and control.",
    engagementLede:
      "Trend Transport needed a centralized operating layer for logistics workflows, where pricing, orders, invoicing, shipment tracking, warehouse visibility, carrier comparison, commission tracking and mobile field updates could work together. The business had grown beyond spreadsheets, emails and manual coordination.",
    problemShort:
      "The client was managing logistics through spreadsheets, emails, manual coordination and disconnected workflows. Pricing, shipment, payment and performance data was not centralized, and manual invoicing delayed billing cycles.",
    approachShort:
      "Instead of building isolated features, we designed one operational system. Pricing, orders, invoicing, tracking, reporting, warehouse visibility, carrier comparison and mobile field updates now sit on one platform. It runs on structured workflows and role-based visibility, with automation where the rules were clear and human review where exceptions needed judgment.",
    problem:
      "The client was managing logistics operations through a combination of spreadsheets, emails, manual coordination, and disconnected workflows. Pricing had to be updated frequently from multiple vendors. Shipment, payment, and operational performance data was not centralized. Manual invoicing delayed billing cycles. Commission tracking required manual effort. Inventory and warehouse mismatches affected planning and execution. Leadership lacked real-time visibility into performance, and field teams needed better tools for scanning and real-time updates.",
    approach:
      "Instead of building isolated features, we focused on designing a complete operational system. The goal was to bring critical logistics workflows — pricing, order management, invoicing, tracking, reporting, warehouse visibility, carrier comparison, and mobile field updates — into one centralized platform. We designed the system around structured workflows, role-based visibility, automation where rules were clear, and human review where exceptions needed operational judgment.",
    whatWeBuilt: [
      "Dynamic pricing engine",
      "Centralized order and shipment management",
      "Role-based dashboards and reporting",
      "Automated invoicing system",
      "Invoice dispute review workflow",
      "Real-time shipment tracking",
      "Commission management system",
      "Warehouse management module",
      "Automated pallet label generation",
      "Mobile applications for field operations",
      "Carrier management and pricing comparison",
      "Carrier API integrations",
      "Agent KPI tracking by shipment status and aging",
    ],
    systemHighlights: [
      "Pricing that updates from multiple vendor feeds rather than a spreadsheet",
      "Invoicing raises the bill; a dispute workflow handles the exception",
      "Automation where the rule was clear, human review where judgment was needed",
      "Carrier pricing compared before a shipment is booked, not after",
      "Field teams scan against the same records leadership reports on",
      "Agent KPIs read from shipment status and aging, not a separate tracker",
    ],
    outcome:
      "The platform centralized critical logistics workflows — pricing, order management, invoicing, tracking, reporting, warehouse visibility, carrier pricing, and mobile field operations — into one connected system that reduced manual coordination and improved operational visibility.",
    safeOutcomes: [
      "Reduced manual coordination across logistics workflows",
      "Improved pricing accuracy and operational visibility",
      "Automated invoicing and reporting workflows",
      "Enabled real-time shipment and field-level updates",
      "Improved warehouse and shipment tracking visibility",
      "Created a scalable logistics operations platform",
    ],
    servicesInvolved: [
      "custom-software-development",
      "api-integrations",
      "business-process-automation",
      "internal-tools",
      "mobile-app-development",
      "web-development",
      "devops-cloud",
    ],
    relatedSolutions: [
      "logistics-system-modernization",
      "workflow-automation",
      "internal-tools-dashboards",
      "ecommerce-operations-automation",
    ],
    relatedCaseSlugs: [
      "myspacover-ecommerce-automation",
      "the-beard-club-ecommerce-platform",
      "dialoncloud-crm-dialer",
      "kitcheck-platform-support",
    ],
    /* Referenced, not written inline — T031 carries the wording and its source.
       The video band reads the same record, so the words beside the player and
       the words in the quote band cannot drift apart. */
    testimonialId: "T031",
    hasVideo: true,
    seoTitle: "Logistics Automation System Case Study",
    seoDesc:
      "Pricing, order management, invoicing, shipment tracking and warehouse visibility — and the system the owner's ecommerce brand hands fulfillment into.",
    heroCTA: "Discuss a logistics automation workflow?",
    cta: {
      heading: "Discuss a logistics automation workflow?",
      body: "Bring us the part of the operation that is stuck. Thirty minutes, free, and you leave knowing where automation or a system rebuild would actually pay for itself.",
      primaryLabel: "Discuss logistics automation",
      primaryUrl: "/contact",
      secondaryLabel: "Logistics automation and integration",
      secondaryUrl: "/industries/logistics/",
    },
  },
  {
    slug: "myspacover-ecommerce-automation",
    tag: "Ecommerce",
    proofLabel: "Long-term client work",
    title:
      "Shopify Ecommerce Operations Automation, Inventory, and Mobile Warehouse Apps",
    shortTitle: "MySpaCover Ecommerce Operations Automation",
    client: "MySpaCover",
    duration: "Multi-phase engagement",
    team: "Engineering + mobile + automation",
    metrics: [
      { v: "Connected", l: "Shopify + inventory + mobile" },
      { v: "Replaced", l: "Spreadsheet-based operations" },
      { v: "Mobile-first", l: "Warehouse & field workflows" },
    ],
    summary:
      "A connected Shopify, order management, inventory, warehouse scanning, mobile field update, and shipping handoff system for custom ecommerce operations.",
    projectContext:
      "MySpaCover sells custom ecommerce products where order accuracy depends on product dimensions, stock availability, warehouse location, fulfillment status, and shipping handoff. The business needed a connected operating system that could handle Shopify storefront workflows, custom product configuration, order management, inventory visibility, warehouse scanning, mobile field updates, customer communication, and shipping handoff without relying on scattered spreadsheets and one-by-one manual updates.",
    engagementLede:
      "MySpaCover sells custom ecommerce products, so order accuracy depends on dimensions, stock, warehouse location, fulfillment status and shipping handoff. The business needed one connected system instead of scattered spreadsheets and one-by-one manual updates.",
    problemShort:
      "The business relied on manual and spreadsheet-based processes: one-by-one order and inventory updates, no automated way to handle custom dimensions, and no central view of order statuses or warehouse stock. Inventory was spread across warehouses without bin-level tracking.",
    problem:
      "Before the platform work, the business relied heavily on manual and spreadsheet-based processes. Key challenges included one-by-one order and inventory updates, no automated way to handle complex custom dimensions, no centralized visibility into order statuses or warehouse stock, ad hoc customer communication, inventory spread across warehouses without bin-level tracking, no mobile tools for warehouse teams, and limited reporting for demand forecasting.",
    approach:
      "Rather than patching disconnected tools, Zasya designed a complete operational system around the client's actual workflow. The goal was to connect the storefront, order management, inventory, warehouse scanning, mobile field operations, customer communication, and shipping handoff into one integrated platform.",
    whatWeBuilt: [
      "Custom Shopify storefront",
      "Product configurator",
      "Smart dimension matching engine",
      "Custom Shopify order management app",
      "Agent workflow for flagged orders",
      "Automated tracking ID generation",
      "Bulk order status update tools",
      "Automated customer email templates",
      "Standalone inventory management platform",
      "Multi-warehouse and bin-level inventory",
      "Inbound shipment tracking",
      "Production and demand forecasting",
      "MySpaCover mobile app built in Flutter",
      "TrackFlow mobile app built in Flutter",
      "Trend Transport shipping handoff integration",
    ],
    systemHighlights: [
      "Custom dimensions resolve to a product automatically, not order by order",
      "Stock tracked to a bin, so a pick list names a location",
      "Flagged orders route to an agent instead of stalling silently",
      "Fulfillment hands off to the owner's own logistics company, system to system",
      "Two Flutter apps put warehouse and field teams on the same records",
      "Forecasting reads production and demand from the live inventory record",
    ],
    outcome:
      "The platform replaced spreadsheet-based workflows with a connected ecommerce operations system covering Shopify, order management, inventory, warehouse scanning, mobile field operations, and shipping handoff.",
    safeOutcomes: [
      "Replaced spreadsheet-based workflows with a connected ecommerce operations system",
      "Made stock, orders and warehouse state answerable from one place",
      "Reduced one-by-one manual updates",
      "Created a mobile-first workflow for warehouse and field teams",
      "Automated customer communication around order status",
      "Built a scalable foundation for future ecommerce and logistics operations",
    ],
    servicesInvolved: [
      "custom-software-development",
      "api-integrations",
      "business-process-automation",
      "internal-tools",
      "mobile-app-development",
      "web-development",
      "ui-ux-design",
    ],
    relatedSolutions: [
      "ecommerce-operations-automation",
      "workflow-automation",
      "internal-tools-dashboards",
      "logistics-system-modernization",
      "application-modernization",
    ],
    relatedCaseSlugs: [
      "trend-transport-logistics-automation",
      "the-beard-club-ecommerce-platform",
      "gojiberry-klaviyo-automation",
      "kitcheck-platform-support",
      "importer-operations-platform",
    ],
    /**
     * ⚠️ NO QUOTE. The text that used to sit here was ours, written in
     * MySpaCover's voice and attributed to "MySpaCover team" — a group, because
     * no person ever said it. It was suppressed by `quoteIsApproved`, which
     * meant a fabricated testimonial was one boolean away from publication.
     *
     * Removed 2026-08-31. **Do not write another.** If this client says
     * something worth quoting, collect it with their name and their
     * permission and set `quoteIsApproved`. A missing quote is fine.
     */
    seoTitle: "Ecommerce Operations Automation Case Study",
    seoDesc:
      "A Shopify storefront, order management, inventory and warehouse apps, wired to hand fulfillment straight to the owner's logistics firm, system to system.",
    heroCTA: "Discuss an ecommerce operations system?",
    cta: {
      heading: "Discuss an ecommerce operations system?",
      body: "Walk us through one order, start to finish. Thirty free minutes is usually enough to say where the manual work is and what a connected system would take out of it.",
      primaryLabel: "Discuss ecommerce operations",
      primaryUrl: "/contact",
      secondaryLabel: "View more case studies",
      secondaryUrl: "/case-studies",
    },
  },
  {
    slug: "the-beard-club-ecommerce-platform",
    tag: "Ecommerce",
    proofLabel: "Long-term client work",
    title:
      "Custom Shopify Store Development, Subscription Logic, and Ecommerce Growth Systems",
    shortTitle: "The Beard Club Ecommerce Platform",
    client: "The Beard Club",
    duration: "Multi-year engagement",
    team: "Engineering + design + automation",
    metrics: [
      { v: "Multi-year", l: "Platform partnership" },
      { v: "Connected", l: "Shopify, subscriptions & fulfillment" },
      { v: "Migrated", l: "Across successive platform generations" },
    ],
    summary:
      "A long-term ecommerce platform engagement covering Shopify migration, subscriptions, fulfillment, Klaviyo event sync, order audit tools, and growth workflows.",
    projectContext:
      "The Beard Club required a scalable ecommerce backbone that could support subscription logic, fulfillment workflows, customer communication, order auditing, Klaviyo event sync, campaign integrations, and platform evolution across multiple technology phases. The work was not only about building a storefront. It involved supporting the systems behind ecommerce operations: subscriptions, order handling, fulfillment, customer lifecycle events, fraud and control workflows, and platform migration.",
    engagementLede:
      "The Beard Club needed an ecommerce backbone that could grow with the brand: subscription logic, fulfillment workflows, customer communication, order auditing and Klaviyo event sync across several technology phases. The work was not only a storefront; it covered the systems behind ecommerce operations.",
    problemShort:
      "As the brand scaled, operational complexity grew beyond what off-the-shelf ecommerce tools could handle alone. Key challenges were no native fulfillment connector for the warehouse partner, fraud and promotion abuse risk at high order volume, and a Shopify migration that could not disrupt live operations.",
    problem:
      "As the brand scaled, operational complexity increased beyond what off-the-shelf ecommerce tools could handle alone. Key challenges included no native fulfillment connector for the warehouse partner, risk of fraud and promotion abuse at high order volume, subscription renewals sending full kits even when customers only needed consumables, and the need to migrate to Shopify without disrupting live operations.",
    approach:
      "Zasya approached this as a long-term technology partnership rather than a single migration project. The goal was to build reliable systems behind the storefront: custom Shopify experience, subscription intelligence, middleware, fulfillment integration, audit workflows, Klaviyo event sync, and growth tools.",
    whatWeBuilt: [
      "Custom Shopify storefront and theme",
      "Personalized product recommendation quiz",
      "Custom middleware layer",
      "Custom Shopify app",
      "Recharge subscription integration",
      "Shopify Payments integration",
      "Smart kit-breaking subscription logic",
      "Pitney Bowes fulfillment integration",
      "Custom internal order audit tool",
      "Klaviyo event pipeline",
      "Rewards and loyalty systems",
      "Growth guarantee system",
      "Celebrity campaign sections and integrations",
    ],
    systemHighlights: [
      "Subscription renewals ship consumables, not another full kit",
      "A middleware layer, so storefront, subscriptions and warehouse stay separately replaceable",
      "Fulfillment reaches a warehouse partner Shopify has no native connector for",
      "Order audit runs before promotion abuse becomes a chargeback",
      "Klaviyo receives events from the platform rather than a nightly export",
      "Carried across successive platform generations without a rebuild",
    ],
    outcome:
      "Zasya supported The Beard Club through multiple platform generations — building subscriptions, fulfillment, customer communication, and operational systems that kept pace with the brand's growth.",
    safeOutcomes: [
      "Supported a long-term ecommerce platform evolution",
      "Connected storefront, subscriptions, fulfillment, and customer communication",
      "Improved subscription relevance through custom kit logic",
      "Gave operations better order visibility and fraud control workflows",
      "Left a platform the brand could keep changing without a rebuild",
      "Carried the store across successive platform generations",
    ],
    servicesInvolved: [
      "custom-software-development",
      "api-integrations",
      "business-process-automation",
      "web-development",
      "ui-ux-design",
      "email-marketing-systems",
      "application-modernization",
    ],
    relatedSolutions: [
      "ecommerce-operations-automation",
      "email-marketing-automation",
      "application-modernization",
      "mvp-to-platform",
      "workflow-automation",
    ],
    relatedCaseSlugs: [
      "myspacover-ecommerce-automation",
      "gojiberry-klaviyo-automation",
      "trend-transport-logistics-automation",
      "folioripple-resume-portfolio",
    ],
    /**
     * ⚠️ NO QUOTE. The text that used to sit here was ours, written in
     * The Beard Club's voice and attributed to "The Beard Club team" — a group, because
     * no person ever said it. It was suppressed by `quoteIsApproved`, which
     * meant a fabricated testimonial was one boolean away from publication.
     *
     * Removed 2026-08-31. **Do not write another.** If this client says
     * something worth quoting, collect it with their name and their
     * permission and set `quoteIsApproved`. A missing quote is fine.
     */
    seoTitle: "Ecommerce Platform Rebuild, Shopify",
    seoDesc:
      "Shopify migration, custom subscription logic, fulfillment integration and a Klaviyo event pipeline, built for The Beard Club.",
    heroCTA: "Discuss an ecommerce platform workflow?",
    cta: {
      heading: "Discuss an ecommerce platform workflow?",
      body: "Tell us which part of the platform is the constraint — subscriptions, fulfillment, integrations or growth. Thirty minutes, free, and we will name the next step worth taking rather than a rebuild.",
      primaryLabel: "Discuss ecommerce platform work",
      primaryUrl: "/contact",
      secondaryLabel: "View more case studies",
      secondaryUrl: "/case-studies",
    },
  },
  {
    slug: "gojiberry-klaviyo-automation",
    tag: "Email Automation",
    proofLabel: "Verified client work",
    title:
      "Klaviyo Email Automation, Segmentation, and Lifecycle Revenue System",
    shortTitle: "Gojiberry Klaviyo Automation",
    client: "Gojiberry",
    duration: "Campaign and lifecycle engagement",
    team: "Email marketing + design",
    metrics: [
      { v: "$14K+", l: "Email revenue generated" },
      { v: "45–55%", l: "Open rates achieved" },
      { v: "76%", l: "Revenue from automated flows" },
    ],
    /* The only study that passes the number gate. All three figures are cleared
       in `00-claims-register.md` §E, which is why this page alone still heads
       the band "Proof — what this engagement produced". Every other study
       carries characterisations and gets the "What the system does" band. */
    metricsAreCleared: true,
    summary:
      "An audit-led Klaviyo rebuild focused on segmentation, list hygiene, lifecycle flows, targeted campaigns, email copy, and revenue visibility.",
    projectContext:
      "Gojiberry had an existing Klaviyo setup, but the account needed a clearer lifecycle structure, better segmentation, list hygiene, campaign discipline, and performance visibility so email could work as a stronger revenue and retention channel. The goal was not simply to send more campaigns. The goal was to send smarter campaigns and build automated flows around customer intent, engagement, and lifecycle stage.",
    engagementLede:
      "Gojiberry had an existing Klaviyo setup, but the account needed a clearer lifecycle structure, better segmentation, list hygiene and performance visibility. The goal was not to send more campaigns but smarter ones, built around customer intent, engagement and lifecycle stage.",
    problemShort:
      "Campaigns were sent broadly rather than targeted by behavior, purchase intent or lifecycle stage. Segmentation was weak, abandoned cart and browse abandonment flows were missing, and there was little visibility into which emails drove revenue.",
    problem:
      "The existing email marketing approach was based on sending campaigns broadly rather than targeting subscribers based on behavior, purchase intent, or lifecycle stage. Main gaps included campaigns sent to broad lists regardless of engagement, no strong segmentation, missing abandoned cart and browse abandonment flows, unengaged subscribers inflating list size and costs, and limited visibility into which emails were driving revenue.",
    approach:
      "Zasya rebuilt the Klaviyo setup around engagement, segmentation, flow optimization, and revenue visibility. The goal was not to send more email — the goal was to send smarter email: the right message, to the right audience, at the right moment, with clearer reporting.",
    whatWeBuilt: [
      "Email account audit",
      "Audience segmentation overhaul",
      "Engaged 30-day and 90-day segments",
      "Non-purchaser and lifecycle segments",
      "Unengaged subscriber suppression",
      "List cleaning and cost optimization",
      "Targeted campaign strategy",
      "Email copy and structure improvements",
      "Subject line and preview text improvements",
      "Abandoned cart flow optimization",
      "Browse abandonment flow optimization",
      "Checkout abandonment flow optimization",
      "Performance tracking for email-attributed revenue",
    ],
    systemHighlights: [
      "An audit first — the account was diagnosed before anything was rebuilt",
      "Segments built on behavior and lifecycle stage, not list membership",
      "Unengaged subscribers suppressed, so list cost tracks list value",
      "Cart, browse and checkout abandonment treated as three distinct moments",
      "Revenue attributed per email, so the next decision has evidence behind it",
    ],
    outcome:
      "The rebuilt Klaviyo setup shifted email from volume-based sending to engagement-based segmentation, improved lifecycle flow coverage, and created clearer visibility into email-attributed revenue.",
    safeOutcomes: [
      "Shifted email from volume-based sending to engagement-based segmentation",
      "Improved lifecycle flow coverage",
      "Strengthened abandoned cart and checkout recovery workflows",
      "Improved visibility into email-attributed revenue",
      "Reduced list waste through hygiene and suppression",
      "Built a more structured retention and revenue system",
    ],
    servicesInvolved: [
      "email-marketing-systems",
      "graphic-design",
      "technical-seo",
      "paid-ads-campaign-management",
      "web-development",
    ],
    relatedSolutions: [
      "email-marketing-automation",
      "ecommerce-operations-automation",
      "workflow-automation",
    ],
    relatedCaseSlugs: [
      "the-beard-club-ecommerce-platform",
      "myspacover-ecommerce-automation",
      "iamvector-design-asset-platform",
      "folioripple-resume-portfolio",
    ],
    /**
     * ⚠️ NO QUOTE. The text that used to sit here was ours, written in
     * Gojiberry's voice and attributed to "Gojiberry team" — a group, because
     * no person ever said it. It was suppressed by `quoteIsApproved`, which
     * meant a fabricated testimonial was one boolean away from publication.
     *
     * Removed 2026-08-31. **Do not write another.** If this client says
     * something worth quoting, collect it with their name and their
     * permission and set `quoteIsApproved`. A missing quote is fine.
     */
    seoTitle: "Ecommerce Email Automation, Klaviyo",
    seoDesc:
      "How we rebuilt an ecommerce brand's Klaviyo program: segmentation, list hygiene, targeted campaigns and abandoned cart flows, with revenue attributed back.",
    heroCTA: "Audit your email revenue system?",
    cta: {
      heading: "Audit your email revenue system?",
      body: "Give us thirty free minutes and access to the account. We will go through flows, segmentation, campaigns and reporting, and tell you where the revenue is being left on the table.",
      primaryLabel: "Audit your email system",
      primaryUrl: "/contact",
      secondaryLabel: "See the lifecycle email program",
      secondaryUrl: "/email-marketing-agency/",
    },
  },
  /**
   * ⚠️ ANONYMOUS BY CLEARANCE, NOT BY CONTRACT — and the distinction matters.
   *
   * `agency-production-partnership` is anonymous because naming a brand would
   * breach the white-label arrangement that produced the work. This one is
   * anonymous because the naming permission has not been asked for yet:
   * `hrmreports/scripts/seed-commerce-proof.mjs` carries this account at
   * `permission: "unconfirmed"`. If it is later cleared, the named variant is
   * already written there and only `client` and the copy need swapping.
   *
   * Every sentence below is the `anonymised` field of that proof point, which
   * anonymises the carrier as well as the client — the source says "a UPS
   * module" and the shippable form says "a carrier module".
   *
   * ⚠️ NO NUMBERS, DELIBERATELY. That proof point cites `TICKETS` as its
   * source, not `REGISTER`; the two My Spa Cover points beside it cite
   * "00-claims-register.md §E — cleared for publication" and this one does not.
   * Per-mechanism ticket counts exist and are verified. Counted is not cleared.
   */
  {
    slug: "importer-operations-platform",
    tag: "Ecommerce Operations",
    proofLabel: "Verified client work",
    title:
      "Importer Operations Platform for Inventory, Marketplace Sync, Fulfillment, and Dealer Ordering",
    shortTitle: "Importer Operations Platform",
    client: "US importer · industrial and DIY durables",
    duration: "Multi-phase build",
    team: "Engineering + integrations",
    metrics: [
      { v: "Centralized", l: "Stores, locations and stock on one platform" },
      { v: "Automated", l: "Marketplace order sync and label generation" },
      { v: "Connected", l: "Receiving, returns and invoicing in one flow" },
    ],
    summary:
      "A US importer of industrial and DIY durables running stores, marketplaces, a warehouse and a dealer network needed one operations platform instead of a stack that agreed with itself only when somebody checked.",
    projectContext:
      "The business sells the same catalog through its own stores, through Amazon and eBay, and to dealers and distributors buying against purchase orders. Each channel had its own view of stock, its own order path, and its own way of being wrong. The platform had to hold one SKU master that every channel resolved against, and had to keep working while the business kept selling.",
    engagementLede:
      "The business sells the same catalog through its own stores, through Amazon and eBay, and to dealers and distributors buying against purchase orders. Each channel had its own view of stock, its own order path, and its own way of being wrong.",
    problem:
      "Stock, orders and returns were true in more than one place at a time. Marketplace listings drifted from what the warehouse actually held, custom products entered the catalog under whatever SKU the person typing had in mind, returns settled without ever landing back in a warehouse location, and dealer orders arrived outside the system entirely. Every reconciliation was manual and every mistake was found downstream.",
    problemShort:
      "Stock, orders and returns were true in more than one place at a time. Every reconciliation was manual and every mistake was found downstream.",
    approachShort:
      "We built the operations platform end to end. It has store modules with member-level access, a SKU master for custom products, and inbound receiving with settlement. It also covers returns allocated back to a warehouse location, Amazon and eBay order sync, bulk shipping labels, supplemental invoicing, and dealer ordering against a purchase-order number.",
    approach:
      "We built the operations platform end to end: store and store-location modules with member-level access, a SKU master enforced on custom products, inbound receiving with settlement, a settle-return workflow that allocates back to a warehouse and location, Amazon and eBay authorization, webhooks and order sync, a carrier module with PDF shipment labels and bulk label printing, supplemental invoicing, and dealer and distributor ordering against a purchase-order number.",
    whatWeBuilt: [
      "Store and store-location modules",
      "Member-level access control across stores",
      "SKU master enforced on custom products",
      "Inbound receiving with settlement",
      "Settle-return workflow with warehouse and location allocation",
      "Amazon authorization and order sync",
      "eBay authorization and order sync",
      "Marketplace webhook infrastructure",
      "Carrier module with PDF shipment labels",
      "Bulk label printing",
      "Supplemental invoicing",
      "Dealer and distributor ordering against a purchase-order number",
    ],
    systemHighlights: [
      "One SKU master every channel resolves against",
      "Token handling and reauthorization for both marketplaces",
      "Returns that land in a specific bin, not a general pile",
      "Purchase-order ordering for the dealer network",
      "Fulfillment operated in bulk rather than order by order",
    ],
    outcome:
      "INTERNAL — not for publication. See safeOutcomes for the cleared wording.",
    safeOutcomes: [
      "Stores, marketplaces and the warehouse resolve stock against one SKU master rather than three views of it.",
      "Returns settle back to a named warehouse location instead of leaving a gap between what was refunded and what was restocked.",
      "Marketplace orders arrive through webhooks rather than being fetched and reconciled by hand.",
      "Shipping labels are generated and printed in bulk from the same records the orders live in.",
      "The dealer network orders against purchase numbers inside the system instead of alongside it.",
    ],
    servicesInvolved: [
      "custom-software-development",
      "api-integrations",
      "internal-tools",
      "business-process-automation",
    ],
    relatedSolutions: [
      "ecommerce-operations-automation",
      "workflow-automation",
    ],
    relatedCaseSlugs: [
      "myspacover-ecommerce-automation",
      "the-beard-club-ecommerce-platform",
      "trend-transport-logistics-automation",
    ],
    seoTitle:
      "Importer Operations Platform Case Study",
    seoDesc:
      "How we built one operations platform for a US importer — SKU master, inbound receiving, Amazon and eBay sync, carrier labels and dealer ordering.",
    heroCTA: "Map your operations stack",
  },
  {
    slug: "dialoncloud-crm-dialer",
    tag: "CRM & Automation",
    proofLabel: "Internal product proof",
    title: "SaaS-Based Dialer, CRM, and Multi-Channel Lead Engagement Platform",
    shortTitle: "DialOnCloud CRM & Dialer Automation",
    // §10 rank 01 — a capture of our own product, so no permission is
    // involved. The six client studies carry no shots: a screenshot of
    // someone else's system is a permission question, not a capture one.
    shots: [
      {
        src: "/assets/shots/shot-dialoncloud-home.png",
        alt: "DialonCloud — campaign and outreach console",
        caption: "Calls, SMS and email running on one engine.",
      },
    ],
    client: "Zasya Products",
    duration: "Product platform",
    team: "Engineering + product + design",
    metrics: [
      { v: "Unified", l: "Calls, SMS & email" },
      { v: "Structured", l: "Lead follow-up workflows" },
      { v: "Real-time", l: "Campaign & agent visibility" },
    ],
    summary:
      "A communication automation platform for calls, SMS, email campaigns, contacts, scripts, tasks, logs, Twilio integration, and real-time dashboards.",
    projectContext:
      "DialOnCloud was built to solve fragmented customer communication for lead-driven businesses. Calls, SMS, email, contacts, scripts, campaign logs, follow-up tasks, and communication history often live in separate tools. The product brings these workflows into one cloud-based system powered by Twilio and designed for teams that need structured outreach, lead follow-up, campaign management, and communication visibility.",
    engagementLede:
      "DialOnCloud was built to solve fragmented customer communication for lead-driven businesses, where calls, SMS, email, contacts, scripts and follow-up tasks live in separate tools. It brings them into one cloud-based system powered by Twilio.",
    problem:
      "Many lead-driven businesses manage calls, SMS, email, contacts, follow-ups, and campaign history across disconnected tools. That creates missed follow-ups, inconsistent agent performance, and limited visibility into communication activity.",
    approach:
      "Zasya built DialOnCloud as a unified SaaS communication platform, with Twilio integration, campaign workflows, contact management, task management, scripts, inbound handling, logs, analytics, and role-based access.",
    whatWeBuilt: [
      "Multi-channel campaign management (calls, SMS, email)",
      "Built-in softphone dialer",
      "Contact queue and auto dialing",
      "Flow script templates for agents",
      "Template library for email, SMS, call, and scripts",
      "Smart CSV import with manual field mapping",
      "Contact management and groups",
      "Activity and task management",
      "Unified call, SMS, and email logs",
      "Real-time dashboard",
      "Inbound call, SMS, and email handling",
      "Disposition tagging",
      "Role-based access control",
      "User-owned Twilio integration",
      "Subscription and settings management",
    ],
    systemHighlights: [
      "Calls, SMS and email on one engine, so the activity log is one timeline",
      "Each customer connects their own Twilio account and pays their own carrier costs",
      "Agents work a queue with the call script in the same screen as the dialer",
      "Calling, texting and emailing start from the contact record, not a separate tool",
      "Dispositions tag the outcome, so campaign reporting needs no reconstruction",
      "Deployable white-label under another company's brand",
    ],
    outcome:
      "DialOnCloud consolidates calling, campaigns, contact management, scripts, tasks, and analytics into one platform so teams can manage lead engagement more consistently.",
    safeOutcomes: [
      "Unified calls, SMS, and email communication in one platform",
      "More structured lead follow-up workflows",
      "Better visibility into team activity and campaign performance",
      "More consistent agent conversations through guided scripts",
      "Lower operational complexity through user-owned Twilio integration",
      "Complete communication history across channels",
    ],
    servicesInvolved: [
      "custom-software-development",
      "api-integrations",
      "business-process-automation",
      "email-marketing-systems",
      "devops-cloud",
      "web-development",
      "ui-ux-design",
    ],
    relatedSolutions: [
      "crm-lead-automation",
      "workflow-automation",
      "email-marketing-automation",
      "mvp-to-platform",
      "internal-tools-dashboards",
    ],
    relatedCaseSlugs: [
      "trend-transport-logistics-automation",
      "deskchime-team-workflow-automation",
      "folioripple-resume-portfolio",
      "kitcheck-platform-support",
    ],
    /* ⚠️ NO QUOTE. The text that used to sit here was ours, written about our
       own product and signed "Zasya, on building X" — a quote from us in the
       slot a client's words go in, suppressed only by the absence of
       `quoteIsApproved`. That is one boolean from a fabricated testimonial.
       Removed 2026-09-12, the same call made for three client studies on
       2026-08-31. Do not write another: a real quote goes into `TESTIMONIALS`
       with its source and is referenced by `testimonialId`. */
    seoTitle: "CRM and Dialer Automation Case Study",
    seoDesc:
      "The customer engagement platform we built for VoIP calling, SMS, email campaigns, lead management and Twilio telephony — and run our own outreach on.",
    heroCTA: "Explore DialOnCloud for your team?",
    cta: {
      heading: "Need a better lead communication system?",
      body: "Show us how a lead reaches an agent today. Thirty minutes, free, and we will point at where response time, visibility or follow-up is leaking.",
      primaryLabel: "Discuss lead automation",
      primaryUrl: "/contact",
      secondaryLabel: "Explore DialOnCloud",
      secondaryUrl: "/products/dialoncloud",
    },
  },
  {
    slug: "kitcheck-platform-support",
    tag: "Platform Support",
    proofLabel: "Long-term client work",
    title: "First-Aid-Kit Subscription, Audit, Stock, and Compliance Platform",
    shortTitle: "KitCheck First-Aid-Kit Management Platform",
    client: "KitCheck",
    duration: "Multi-year engagement",
    team: "Engineering + backend + automation",
    metrics: [
      { v: "Cloud-based", l: "First-aid-kit management" },
      { v: "Automated", l: "Expiry reminders & reordering" },
      { v: "Multi-year", l: "Platform partnership" },
    ],
    summary:
      "A cloud-based first-aid-kit management platform for audits, stock tracking, expiry reminders, replacement ordering, subscription workflows, and compliance operations.",
    projectContext:
      "KitCheck is a live cloud-based platform that helps organizations maintain first-aid kits, run audits and reports, track stock and expiry reminders, order replacement items, and manage first-aid-kit compliance workflows more easily. The product serves teams responsible for keeping first-aid kits fully stocked, compliant, and easier to manage across vehicles, offices, facilities, worksites, and operational environments.",
    engagementLede:
      "KitCheck is a live cloud-based platform that helps organizations maintain first-aid kits, run audits and reports, track stock and expiry reminders, and order replacement items. It serves teams keeping kits stocked and compliant across vehicles, offices, facilities and worksites.",
    problemShort:
      "Maintaining first-aid kits is a repetitive, compliance-sensitive workflow. Teams need to know what each kit holds, what is expiring and when to reorder. Without a structured platform, that work stays manual and hard to scale.",
    problem:
      "Maintaining first-aid kits can become a repetitive and compliance-sensitive workflow. Teams need to know what each kit contains, what needs replacing, what is expiring, which kits have been audited, and when stock needs to be reordered. Without a structured platform, this work can become manual, time-consuming, and difficult to scale across multiple kits, locations, vehicles, or departments.",
    approach:
      "Zasya approached KitCheck as a long-term platform engagement. The focus was to support a cloud-based system that makes first-aid-kit maintenance easier for organizations by bringing audits, reports, stock tracking, reminders, replacement ordering, and subscription and payment workflows into a simple digital experience.",
    whatWeBuilt: [
      "Cloud-based first-aid-kit management workflows",
      "Customer dashboard",
      "Admin and operations dashboard",
      "Kit setup and maintenance flows",
      "Audit and reporting functionality",
      "Replacement stock ordering workflow",
      "Expiry date tracking",
      "Reminder email workflows",
      "One-click reordering support",
      "Subscription and payment workflow support",
      "User account and access workflows",
      "Ongoing platform support and improvements",
    ],
    systemHighlights: [
      "Expiry dates drive the reminder, so compliance does not rest on a calendar someone maintains",
      "Each kit knows its own contents, which makes an audit a comparison rather than an inventory",
      "Reordering starts from the item that expired, in one click",
      "One platform spans kits across locations, vehicles and departments",
      "A repetitive compliance workflow rendered as a readout rather than a spreadsheet",
    ],
    outcome:
      "Zasya supported KitCheck as a long-term platform partner, helping build and improve a cloud-based system for first-aid-kit management, audits, stock tracking, expiry reminders, replacement ordering, and compliance workflows.",
    safeOutcomes: [
      "Created a cloud-based system for first-aid-kit management",
      "Supported audit, reporting, stock, and reordering workflows",
      "Improved visibility into kit maintenance and replacement needs",
      "Supported expiry reminder and compliance workflows",
      "Created a simpler experience for organizations managing multiple kits",
      "Long-term platform improvement and maintenance support",
    ],
    servicesInvolved: [
      "custom-software-development",
      "web-development",
      "api-integrations",
      "business-process-automation",
      "internal-tools",
      "application-modernization",
      "ui-ux-design",
      "devops-cloud",
    ],
    relatedSolutions: [
      "internal-tools-dashboards",
      "workflow-automation",
      "mvp-to-platform",
      "application-modernization",
    ],
    relatedCaseSlugs: [
      "deskchime-team-workflow-automation",
      "myspacover-ecommerce-automation",
      "dialoncloud-crm-dialer",
      "folioripple-resume-portfolio",
    ],
    /* ⚠️ NO QUOTE. The text that used to sit here was ours, written about our
       own product and signed "Zasya, on building X" — a quote from us in the
       slot a client's words go in, suppressed only by the absence of
       `quoteIsApproved`. That is one boolean from a fabricated testimonial.
       Removed 2026-09-12, the same call made for three client studies on
       2026-08-31. Do not write another: a real quote goes into `TESTIMONIALS`
       with its source and is referenced by `testimonialId`. */
    seoTitle: "KitCheck Platform Case Study",
    seoDesc:
      "The cloud platform we support for first-aid-kit audits, reporting, stock tracking, reordering and compliance workflows.",
    heroCTA: "Discuss a subscription or operations platform?",
    cta: {
      heading: "Discuss a subscription or operations platform?",
      body: "Describe the workflow you are currently holding together by hand. Thirty free minutes is usually enough to sketch a practical platform roadmap and say what is worth automating first.",
      primaryLabel: "Discuss platform workflows",
      primaryUrl: "/contact",
      secondaryLabel: "View more case studies",
      secondaryUrl: "/case-studies",
    },
  },
  {
    slug: "deskchime-team-workflow-automation",
    tag: "Workflow Automation",
    proofLabel: "Internal product proof",
    title:
      "Fixing Our Own Team Communication with Feedback, Follow-Up, and Goal Workflows",
    shortTitle: "Fixing Our Own Team Communication",
    // §10 rank 01 — a capture of our own product, so no permission is
    // involved. The six client studies carry no shots: a screenshot of
    // someone else's system is a permission question, not a capture one.
    shots: [
      {
        src: "/assets/shots/shot-deskchime-dashboard.png",
        alt: "Deskchime dashboard — goals, feedback and one-on-ones in one view",
        caption: "The workflow surface the team actually opens.",
      },
    ],
    client: "Zasya Products",
    duration: "Product platform",
    team: "Engineering + product + design",
    metrics: [
      { v: "Scheduled", l: "Cycles that start themselves" },
      { v: "Event-based", l: "Triggers, not reminders" },
      { v: "In-workflow", l: "Feedback where the work already is" },
    ],
    summary:
      "The communication problem we had ourselves — conversations that happened and follow-through that did not — and the workflow product we built to close the gap.",
    projectContext:
      "Deskchime was shaped around Zasya's own team operating needs first — recurring follow-ups, feedback, one-on-ones, goals and team visibility. We were the first team to run on it, which is why the product is built around real team habits rather than assumptions about them. Everything below was a problem we had before it was a feature we shipped.",
    engagementLede:
      "Deskchime was shaped around Zasya's own team operating needs first: recurring follow-ups, feedback, one-on-ones, goals and team visibility. We were the first team to run on it, so the product is built around real team habits.",
    problemShort:
      "The conversation happens, but the follow-through disappears. Our feedback, follow-ups, one-on-ones and goals were spread across chat, meeting notes and spreadsheets, and the failure was never that people did not care: remembering was a person's job.",
    approachShort:
      "We made remembering the system's job instead of a person's. Deskchime is built around rituals we already had. The feedback cycle runs on a schedule, a completed follow-up asks for feedback without anyone chasing it, and an event in the workflow triggers the next step.",
    problem:
      "The conversation happens, but the follow-through disappears. Our own feedback, follow-ups, one-on-ones, goals and recognition were spread across chat threads, meeting notes, spreadsheets and whatever reminders somebody had set for themselves. Chat is good at conversation and bad at what comes after it; the HR platforms are built for a company several times our size; and a spreadsheet only works while one person keeps maintaining it. The failure was never that people did not care — it was that remembering was a person's job.",
    approach:
      "We made remembering the system's job instead of a person's. Deskchime was built around the rituals we already had rather than a new process to adopt: the feedback cycle runs itself on a schedule, a completed follow-up asks for feedback without anyone chasing it, and an event in the team's workflow triggers the next step rather than a reminder in somebody's calendar. It is a workflow product, not another place to talk — the talking was never the part that was broken.",
    whatWeBuilt: [
      "Feedback workflows",
      "Follow-up tracking",
      "One-on-one support",
      "Goal management",
      "Recognition and applaud system",
      "Feedback templates library",
      "Recurring feedback automation",
      "Event-based automation triggers",
      "Post-follow-up feedback requests",
      "Monthly feedback automation",
      "Onboarding survey automation",
      "AI-assisted summaries",
      "AI-assisted feedback drafting",
      "Team dashboards and insights",
      "Notification and reminder workflows",
    ],
    systemHighlights: [
      "Recurring cycles fire on their own, so follow-through does not depend on remembering",
      "Triggers are event-based rather than calendar-based",
      "AI drafts the feedback and summarizes the thread; a person still decides to send it",
      "A template library, so the blank page is not the blocker",
      "Onboarding surveys and monthly feedback run as workflows, not as reminders",
      "Guests can be given feedback access without taking a seat",
    ],
    outcome:
      "Deskchime moved our recurring team workflows off memory and onto a schedule — feedback, follow-ups, one-on-ones, goals and recognition now run whether or not anyone remembers to start them, and the same product is what we ship to other teams.",
    safeOutcomes: [
      "Recurring cycles run on a schedule instead of on somebody remembering",
      "Follow-ups outlive the meeting they were agreed in",
      "Feedback and recognition happen where the work already is, not in a separate tool",
      "Onboarding and monthly cycles start themselves",
      "The team runs on the product we sell, so its gaps reach us first",
    ],
    servicesInvolved: [
      "custom-software-development",
      "ai-workflow-automation",
      "business-process-automation",
      "internal-tools",
      "web-development",
      "ui-ux-design",
      "api-integrations",
    ],
    relatedSolutions: [
      "workflow-automation",
      "ai-business-automation",
      "internal-tools-dashboards",
      "mvp-to-platform",
    ],
    relatedCaseSlugs: [
      "folioripple-resume-portfolio",
      "dialoncloud-crm-dialer",
      "kitcheck-platform-support",
      "id-assist-ai-content-workflow",
    ],
    /* ⚠️ NO QUOTE. The text that used to sit here was ours, written about our
       own product and signed "Zasya, on building X" — a quote from us in the
       slot a client's words go in, suppressed only by the absence of
       `quoteIsApproved`. That is one boolean from a fabricated testimonial.
       Removed 2026-09-12, the same call made for three client studies on
       2026-08-31. Do not write another: a real quote goes into `TESTIMONIALS`
       with its source and is referenced by `testimonialId`. */
    seoTitle: "Fixing Our Own Team Communication",
    seoDesc:
      "Our conversations happened and the follow-through did not. How we moved feedback, follow-ups, one-on-ones and goals off memory and onto a schedule.",
    heroCTA: "Explore Deskchime →",
    cta: {
      heading: "Losing follow-through after the conversation?",
      body: "We had this problem before we built the product for it. Deskchime puts feedback, follow-ups, one-on-ones and goals on a schedule that runs without anyone chasing them.",
      primaryLabel: "Explore Deskchime",
      primaryUrl: "/products/deskchime",
      secondaryLabel: "View product proof",
      secondaryUrl: "/products",
    },
  },
  {
    slug: "iamvector-design-asset-platform",
    tag: "Design Platform",
    proofLabel: "Internal product proof",
    title:
      "Open-Source SVG Icon Search, Collections, and Design Asset Platform",
    shortTitle: "IamVector Design Asset Platform",
    // §10 rank 01 — a capture of our own product, so no permission is
    // involved. The six client studies carry no shots: a screenshot of
    // someone else's system is a permission question, not a capture one.
    shots: [
      {
        src: "/assets/shots/shot-iamvector-home.png",
        alt: "IamVector — icon and SVG library search",
        caption: "Search that resolves intent, not just filenames.",
      },
    ],
    client: "Zasya Products",
    duration: "Product platform",
    team: "Engineering + design + SEO",
    metrics: [
      { v: "Free", l: "Open-source asset platform" },
      { v: "Multi-format", l: "SVG, PNG & WEBP exports" },
      { v: "SEO-led", l: "Discovery-first architecture" },
    ],
    summary:
      "A live open-source design asset platform for searching, previewing, saving, and downloading SVG icons with collections, editing tools, and a Figma plugin.",
    projectContext:
      "IamVector is Zasya’s open-source design asset platform for designers, developers, marketers, and creators who need fast access to SVG-based visual resources. The product was built around searchable asset discovery, SVG downloads, visual browsing, saved collections, creator workflows, and SEO-led growth.",
    engagementLede:
      "IamVector is Zasya's open-source design asset platform for designers, developers, marketers and creators who need fast access to SVG-based visual resources. It was built around searchable discovery, SVG downloads, saved collections and SEO-led growth.",
    problem:
      "Designers and developers spend significant time searching for, organizing, and reusing vector icons across projects. Existing free icon platforms often lack structured saved collections, built-in tooling, personal dashboards, and SEO-optimized discovery — making repeat design work inefficient.",
    approach:
      "Zasya built IamVector as a search-led, SEO-driven design asset platform. The goal was to create a practical tool that designers and developers could rely on for quick asset discovery and repeat design workflows — with collections, export options, and tooling built in.",
    whatWeBuilt: [
      "Icon search and category-based discovery",
      "SVG, PNG, and WEBP download support",
      "Saved collections and user dashboard",
      "Figma plugin for designer workflows",
      "SVG editor",
      "Image compressor",
      "Image converter",
      "SEO-optimized icon discovery architecture",
      "Open-source asset distribution system",
    ],
    systemHighlights: [
      "SVG search and discovery",
      "Category-based asset browsing",
      "SVG, PNG, and WEBP downloads",
      "Saved collections",
      "User dashboard",
      "Search result pages",
      "Icon preview and download flows",
      "Design tools",
      "Figma plugin support",
      "SEO-led landing and asset discovery architecture",
      "Performance-focused web experience",
    ],
    outcome:
      "IamVector is a live open-source platform that helps designers, developers, and creators find and use SVG icons faster with multi-format exports, saved collections, and practical design tooling.",
    safeOutcomes: [
      "Created a live open-source design asset platform",
      "SEO-led discovery architecture for icon and asset search",
      "Multi-format export support for design and development workflows",
      "Saved collections and user dashboard for repeat workflows",
      "Figma plugin for designer-native asset access",
      "Proved product design capability in search-led asset platforms",
    ],
    servicesInvolved: [
      "web-development",
      "custom-software-development",
      "technical-seo",
      "ui-ux-design",
      "performance-optimization",
      "graphic-design",
      "internal-tools",
    ],
    relatedSolutions: [
      "mvp-to-platform",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    relatedCaseSlugs: [
      "deskchime-team-workflow-automation",
      "folioripple-resume-portfolio",
      "gojiberry-klaviyo-automation",
      "the-beard-club-ecommerce-platform",
    ],
    /* ⚠️ NO QUOTE. The text that used to sit here was ours, written about our
       own product and signed "Zasya, on building X" — a quote from us in the
       slot a client's words go in, suppressed only by the absence of
       `quoteIsApproved`. That is one boolean from a fabricated testimonial.
       Removed 2026-09-12, the same call made for three client studies on
       2026-08-31. Do not write another: a real quote goes into `TESTIMONIALS`
       with its source and is referenced by `testimonialId`. */
    seoTitle: "SVG Icon Platform Case Study",
    seoDesc:
      "The open-source SVG icon platform we built, with saved collections, a Figma plugin, an SVG editor and multi-format downloads.",
    heroCTA: "Explore IamVector →",
    cta: {
      heading: "Want to build a search-led product experience?",
      body: "IamVector shows how Zasya thinks about public products, search, SEO architecture, user dashboards, and creator workflows.",
      primaryLabel: "Explore IamVector",
      primaryUrl: "/products/iamvector",
      secondaryLabel: "Discuss a product build",
      secondaryUrl: "/contact",
    },
  },
  {
    slug: "folioripple-resume-portfolio",
    tag: "AI Product",
    proofLabel: "Internal product proof",
    title:
      "Resume-First Portfolio Builder and Agency Career-Page Workflow Platform",
    shortTitle: "FolioRipple",
    // §10 rank 01 — a capture of our own product, so no permission is
    // involved. The six client studies carry no shots: a screenshot of
    // someone else's system is a permission question, not a capture one.
    shots: [
      {
        src: "/assets/shots/shot-folioripple-home.png",
        alt: "FolioRipple — a living professional profile",
        caption: "One profile that stays current, instead of a folder of PDFs.",
      },
    ],
    client: "Zasya Products",
    duration: "Product platform",
    team: "Engineering + AI + design",
    metrics: [
      { v: "Resume-first", l: "Profile creation workflow" },
      { v: "AI-assisted", l: "Writing & profile generation" },
      { v: "Dual-use", l: "Individuals & agency workflows" },
    ],
    summary:
      "A resume-first portfolio and career-page platform where individuals create public profiles and case studies, and agencies manage job listings, applications, and candidate workflows.",
    projectContext:
      "FolioRipple helps professionals turn resumes into public portfolios with stronger proof, while helping agencies create career pages, publish job openings, collect applications, review AI-refined applicant profiles, and communicate with candidates. The product connects resume import, public profile generation, AI-assisted copy, project case studies, profile variants, downloadable resumes, agency career pages, job listings, and applicant workflows.",
    engagementLede:
      "FolioRipple helps professionals turn resumes into public portfolios with stronger proof. For agencies, it helps create career pages, publish job openings and review AI-refined applicant profiles.",
    problemShort:
      "Professionals struggle to build a public portfolio from scratch, and existing tools make them rebuild everything from their resume. Agencies managing hiring need a better way to publish openings, collect applications and communicate with candidates.",
    approachShort:
      "Zasya built FolioRipple resume-first. For individuals, the resume becomes structured portfolios, project case studies, role-specific profile variants and AI-improved resumes. For agencies, a career-page workflow covers job listings, applications, AI-enhanced candidate profiles and applicant communication.",
    problem:
      "Professionals often struggle to build a public portfolio from scratch — existing tools require rebuilding everything manually from their resume. Agencies managing hiring need a better system for publishing job openings, collecting applications, reviewing candidates, and communicating updates. Neither need is well served by generic tools.",
    approach:
      "Zasya built FolioRipple with a resume-first approach. For individuals, the system takes the resume as the starting point and transforms it into structured portfolios, project case studies, role-specific profile variants, and AI-improved resumes. For agencies, it creates a career-page workflow covering job listings, applications, AI-enhanced candidate profiles, and applicant communication.",
    whatWeBuilt: [
      "Resume parsing and profile creation",
      "Project-based case study builder",
      "Role-specific profile variants",
      "AI-assisted writing and profile improvement",
      "Downloadable AI-improved resumes",
      "Job listing system for agencies",
      "Application collection workflow",
      "AI-enhanced applicant profile generation",
      "Candidate review and communication system",
      "Career-page replacement for agency hiring workflows",
    ],
    systemHighlights: [
      "Resume import workflow",
      "AI copy assistant",
      "Public portfolio profiles",
      "One profile, retargeted per role rather than rewritten",
      "Project case studies",
      "Client reviews and testimonials",
      "Downloadable resumes",
      "Agency career page",
      "Job listing workflow",
      "Applicant profile generation",
      "AI-refined applicant profiles",
      "Applicant communication workflow",
      "Profile analytics",
      "Team resume builder",
    ],
    outcome:
      "FolioRipple gives individuals a structured way to build a stronger public profile from their existing resume, and gives agencies a complete career-page and hiring workflow system.",
    safeOutcomes: [
      "Resume-first portfolio creation without starting from scratch",
      "Turned an existing resume into a public profile without retyping it",
      "Case study builder for project-based work proof",
      "Role-specific profile variants for targeted job applications",
      "Agency career-page and applicant workflow system",
      "Proved AI workflow automation capability for content and hiring systems",
    ],
    servicesInvolved: [
      "ai-workflow-automation",
      "custom-software-development",
      "web-development",
      "ui-ux-design",
      "business-process-automation",
      "internal-tools",
    ],
    relatedSolutions: [
      "ai-business-automation",
      "mvp-to-platform",
      "workflow-automation",
      "internal-tools-dashboards",
      "crm-lead-automation",
    ],
    relatedCaseSlugs: [
      "deskchime-team-workflow-automation",
      "iamvector-design-asset-platform",
      "dialoncloud-crm-dialer",
      "id-assist-ai-content-workflow",
    ],
    /* ⚠️ NO QUOTE. The text that used to sit here was ours, written about our
       own product and signed "Zasya, on building X" — a quote from us in the
       slot a client's words go in, suppressed only by the absence of
       `quoteIsApproved`. That is one boolean from a fabricated testimonial.
       Removed 2026-09-12, the same call made for three client studies on
       2026-08-31. Do not write another: a real quote goes into `TESTIMONIALS`
       with its source and is referenced by `testimonialId`. */
    seoTitle: "FolioRipple Portfolio Builder Case Study",
    seoDesc:
      "The resume-first portfolio and career-page platform we built, with AI-assisted writing, profile variants and applicant workflows — and hire through.",
    heroCTA: "Explore FolioRipple →",
    cta: {
      heading: "Want to turn a workflow into a product?",
      body: "FolioRipple shows how Zasya builds AI-assisted workflows around real user needs, from resume import to public profiles, career pages, and applicant review.",
      primaryLabel: "Request early access",
      primaryUrl: "/contact",
      secondaryLabel: "Discuss product automation",
      secondaryUrl: "/contact",
    },
  },
  {
    slug: "id-assist-ai-content-workflow",
    tag: "AI Automation",
    proofLabel: "Verified client work",
    title: "AI-Assisted Instructional Content Workflow Platform",
    shortTitle: "ID-Assist AI Content Workflow",
    /* Not a name, and deliberately so: this was an Upwork engagement whose
       naming permission has not been asked for. Unlike the two studies above
       it carries no approved anonymised wording either, which is why the copy
       describes the product and never the buyer. Tier B per
       `12-positioning-and-site-direction.md` §6.1 — narrative only, and never
       an hour, a ticket count or a metric. */
    client: "Verified client",
    duration: "Project engagement",
    team: "Engineering + AI",
    metrics: [
      { v: "AI-assisted", l: "Content generation workflows" },
      { v: "Structured", l: "Instructional content system" },
      { v: "Automated", l: "Content creation pipeline" },
    ],
    summary:
      "An AI-assisted platform for creating, structuring, and managing instructional content with automated workflows for generation, review, and refinement.",
    projectContext:
      "ID-Assist was built to help instructional designers and content creators use AI inside a structured workflow for educational content generation. The project focused on reducing repetitive content drafting and helping users turn selected content into structured instructional outputs such as assessment questions and learning material.",
    engagementLede:
      "ID-Assist was built to help instructional designers and content creators use AI inside a structured workflow for educational content generation. The project focused on reducing repetitive drafting and turning selected content into outputs such as assessment questions and learning material.",
    problemShort:
      "Creating instructional content is time-consuming and needs consistent structure and iterative refinement. Manual workflows create bottlenecks, inconsistencies and slow turnaround on large content projects.",
    problem:
      "Creating instructional content is time-consuming and requires consistent structure, accurate information, and iterative refinement. Manual content creation workflows create bottlenecks, inconsistencies, and slow turnaround. Teams working on large content projects need a more structured way to plan, generate, review, and manage instructional material.",
    approach:
      "Zasya built ID-Assist to reduce the manual effort in instructional content creation by applying AI-assisted generation, structured workflows, and review systems to the content pipeline. The goal was to help content teams move faster while maintaining structure and quality.",
    whatWeBuilt: [
      "Microsoft Office add-in, so the tool runs where the document already is",
      "Document and content selection workflow",
      "MCQ and question generation from selected source material",
      "Structured instructional content templates",
      "Prompt and output formatting layer",
      "Review and refinement pipeline",
      "Content organization and categorization",
      "Output formatting and export",
    ],
    systemHighlights: [
      "The designer never leaves the document to generate from it",
      "Questions are generated from selected source material, not from a blank prompt",
      "Structure is enforced by the template, so output does not need reformatting",
      "Generation is a draft; the review step is where it becomes content",
      "Fits an existing content process rather than replacing it",
    ],
    outcome:
      "ID-Assist reduces the manual overhead in instructional content creation by providing AI-assisted generation, structured templates, and a review workflow in one system.",
    safeOutcomes: [
      "Reduced manual effort in instructional content creation",
      "More consistent content structure across projects",
      "AI-assisted content generation and refinement",
      "Structured review workflow for content quality control",
      "Content organization and management system",
      "Showed the workflow holds up on real instructional material, not a demo set",
    ],
    servicesInvolved: [
      "ai-workflow-automation",
      "custom-software-development",
      "api-integrations",
      "web-development",
      "rag-knowledge-systems",
      "business-process-automation",
    ],
    relatedSolutions: [
      "ai-business-automation",
      "workflow-automation",
      "mvp-to-platform",
      "internal-tools-dashboards",
    ],
    relatedCaseSlugs: [
      "deskchime-team-workflow-automation",
      "folioripple-resume-portfolio",
      "dialoncloud-crm-dialer",
      "iamvector-design-asset-platform",
    ],
    /* This was a verbatim copy of T001, inline — the exact pattern the
       `testimonialId` docblock forbids, in the file that documents it. */
    testimonialId: "T001",
    seoTitle: "AI Content Workflow Case Study",
    seoDesc:
      "The AI-assisted instructional content workflow we built for structured content generation, review and management.",
    heroCTA: "Discuss an AI content automation workflow?",
    cta: {
      heading: "Want to build an AI workflow safely?",
      body: "Bring one content process you repeat often. In thirty free minutes we will say where AI genuinely helps and where it only adds a step.",
      primaryLabel: "Discuss an AI workflow",
      primaryUrl: "/contact",
      secondaryLabel: "View more case studies",
      secondaryUrl: "/case-studies",
    },
  },

  /**
   * ⚠️ ANONYMOUS BY CONTRACT, AND DELIBERATELY SO. (`importer-operations-
   * platform` above is the other anonymous study, for a different reason —
   * there the permission simply has not been asked for yet.)
   *
   * Most entries name their client. This one cannot and never will: the brands
   * are **other agencies' clients**, reached through a white-label production
   * retainer. Naming one would breach the arrangement it describes.
   *
   * That is not a weakness to apologise for in the copy — for the buyer this
   * page is written for, an agency deciding whether to hand us their delivery,
   * the silence IS the proof. A case study that named their competitors' clients
   * would be the argument against hiring us.
   *
   * SOURCE: `pitch_proof_points` id 4 in Growth OS, `permission_status =
   * named_ok`, whose approved wording is reproduced almost verbatim in
   * `summary` and `outcome`. Nothing here was written fresh.
   *
   * ⚠️ "148.1 logged hours" IS IN THAT PROOF RECORD AND IS NOT ON THIS PAGE.
   * `ticket_timer_sessions` begins 2026-07-02, so a logged-hours figure covers
   * seven weeks of tracking, not the engagement — and printing it beside a
   * four-month span invites exactly the misread
   * `../../zasya-strategy/12-positioning-and-site-direction.md` §6 rule 2 names.
   *
   * ⚠️ NO NUMBERS, AND THE BRAND COUNT IS THE REASON. This study used to lead
   * with `11` · `4 months` · `0`, repeated across the summary, the outcome and
   * the meta description. None of the three had a row in `00-claims-register.md`
   * — §F still lists the email vertical as unaudited — and the count itself was
   * contested: `01-positioning.md` and `09-email-vertical.md` both say
   * *thirteen* brands, while `11-docs-capability-audit.md` §12 traces eleven.
   * Three published counts and no cleared row is not a rounding question, so
   * all three figures came out on 2026-09-12 and the metric slots now carry
   * characterisations. Counted is not cleared — the same call
   * `importer-operations-platform` already made.
   *
   * `duration: "Four months continuous"` stays. The meta strip renders it as a
   * fact about the engagement, which is what rule 3 in `CaseStudyReference.tsx`
   * permits, not as a result in a proof slot.
   *
   * No `quoteIsApproved`, and no `quote`. There is nothing to approve, and the
   * empty `quote`/`quoter` pair that used to sit here was exactly the "required
   * field invites the next person to fill it" trap the `quote` docblock warns
   * about. An unapproved quote on a page like this would be a fabricated
   * testimonial.
   */
  {
    slug: "agency-production-partnership",
    tag: "Email Production",
    proofLabel: "White-label client work",
    title:
      "White-Label Lifecycle Email Production for Retention Agencies",
    shortTitle: "Agency Production Partnership",
    client: "Retention agencies (names withheld by agreement)",
    duration: "Four months continuous",
    team: "Email design + Klaviyo build",
    metrics: [
      { v: "Multi-brand", l: "DTC and wellness roster" },
      { v: "Continuous", l: "Month-over-month production" },
      { v: "White-label", l: "Shipped under the agency's brand" },
    ],
    summary:
      "Lifecycle email produced as the delivery layer behind other retention agencies — flows, campaigns and master template systems for a roster of DTC and wellness brands, built to each agency's design system and shipped under their name.",
    projectContext:
      "Retention agencies sell strategy and own the client relationship. What breaks is delivery. A freelancer disappears mid-month and takes the design system with them; an in-house designer costs more than the client margin allows; every new retainer turns into a hiring decision. The work is not hard to specify — it is hard to staff reliably, month after month, at a cost that leaves margin.",
    engagementLede:
      "Retention agencies sell strategy and own the client relationship. What breaks is delivery: a freelancer disappears mid-month, an in-house designer costs more than the client margin allows, and every new retainer becomes a hiring decision.",
    approachShort:
      "We became the production layer rather than a second agency. Each engagement starts from the agency's own design system. A named designer holds the account, with a single consolidated revision pass. The work is an agreed monthly volume of campaign and flow emails, designed, built, tested and scheduled inside the agency's own Klaviyo.",
    problemShort:
      "Design was the bottleneck, not strategy. Turnaround, rather than quality, was what put accounts at risk.",
    problem:
      "Design was the bottleneck, not strategy. The plan was ready and the emails were not. Turnaround, rather than quality, was what put accounts at risk — a campaign that lands three days late has already missed the moment it was built for.",
    approach:
      "We became the production layer rather than a second agency. Each engagement starts from the agency's own design system, not ours: their components, their files, their Klaviyo footer. A named designer holds the account so context is not rebuilt every month, and a single consolidated revision pass replaces an open thread that runs to the 30th. The unit of work is an agreed monthly volume of campaign and flow emails — designed, built, tested and scheduled inside the agency's own Klaviyo, against a shared board that shows every email in the month by status. Master template systems where a brand needed one built from scratch; account audits and flow rebuilds where one already existed.",
    whatWeBuilt: [
      "Master email template systems built to each agency's design language",
      "Lifecycle flow designs — welcome, abandonment, post-purchase and winback",
      "Monthly campaign programs across the brand roster",
      "Klaviyo account audits and flow rebuilds where an account already existed",
      "Segmentation and list hygiene alongside the design work",
      "A shared per-month board so the agency always knows what state each email is in",
    ],
    systemHighlights: [
      "Master template systems",
      "Lifecycle flow design",
      "Monthly campaign programs",
      "Klaviyo account audits",
      "Flow rebuilds",
      "Segmentation and list hygiene",
      "Build, test and schedule in the agency's own Klaviyo",
      "A named designer per account",
      "Single consolidated revision pass",
      "Delivery under the agency's brand",
    ],
    outcome:
      "We produced lifecycle email — flows, campaigns and master template systems — for a roster of DTC and wellness brands, delivered as the production layer behind other retention agencies.",
    safeOutcomes: [
      "A roster of brands supplied month over month, without a break in production",
      "Production capacity that scales with retainer count instead of headcount",
      "Every deliverable shipped under the agency's own brand",
      "The agency stays the only party the client deals with",
    ],
    servicesInvolved: ["email-marketing-systems", "graphic-design"],
    relatedSolutions: ["email-marketing-automation"],
    relatedCaseSlugs: ["gojiberry-klaviyo-automation", "the-beard-club-ecommerce-platform"],
    seoTitle: "Agency Email Production Case Study",
    seoDesc:
      "How we produce lifecycle email behind other retention agencies — flows, campaigns and master template systems for a roster of DTC and wellness brands.",
    cta: {
      heading: "Bottlenecked on production, not strategy?",
      body:
        "A named designer, an agreed monthly volume, built to your design system and shipped on your schedule. First month at half volume, so turnaround is proven before either side commits.",
      primaryLabel: "Book a production capacity call",
      primaryUrl: "/for/email-agencies/production-partnership",
      secondaryLabel: "All case studies",
      secondaryUrl: "/case-studies",
    },
  },
];

// ────────────────────────────── PRODUCTS ──────────────────────────────

export interface Product {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  /**
   * The <title> and OG title for `/products/<slug>`, brand suffix EXCLUDED —
   * the root template in `layout.tsx` appends it, once, for the whole site.
   *
   * WHY THE FIELD EXISTS. The route used to compose `${name} — ${tagline}`,
   * and the taglines are marketing lines, not titles: IamVector's is 73
   * characters on its own, so its <title> shipped at 122 and Google rewrote it.
   * Every other content family carries an authored `seoTitle`; products were
   * the one that computed theirs.
   */
  seoTitle: string;
  /**
   * The meta description for `/products/<slug>`. Kept separate from `summary`
   * only where `summary` runs past 160 characters — DialonCloud's does, because
   * its honesty clause is part of the sentence and is not negotiable.
   */
  seoDesc: string;
  /**
   * The one-line description, and the ONLY one.
   *
   * Every surface that describes a product in a sentence reads this field: the
   * homepage product grid, the `/products` cards, and `llms.txt`. It used to be
   * four separate maps — `PRODUCT_KIND` and `PRODUCT_DESC` on the homepage,
   * `PRODUCT_LINE` on `/products`, `PRODUCT_SUMMARY` in the llms.txt route —
   * which is how IamVector ended up described three different ways on three
   * pages of the same site.
   *
   * Distinct from `tagline`, which is the short marketing line used in the SEO
   * title and the product hero, and from `desc`, which is long-form body copy.
   *
   * ⚠️ The honesty clauses here are doc-stated corrections from Products Doc,
   * not softeners. DialonCloud is not its own AI (T-28779, positioning-2026-11
   * §4): it is the middle system customers connect their own AI to over MCP,
   * and only its website chat widget has a small built-in model. Telephony is
   * entirely Twilio. Never write "our own AI"; do not drop the Twilio clause.
   */
  summary: string;
  desc: string;
  highlights: string[];
  color: string;
  accent: string;
  useCases: string[];
  /**
   * Authored copy with no drawn home.
   *
   * This rendered as "Built for these teams." — a two-column bullet list that
   * no sibling detail template draws and that `/products/[slug]` had no
   * artboard to justify. `solution-*` reached the same conclusion about its own
   * `whoFor` when its metre was closed (doc/v4-conformance.md §3), and §07
   * permits dropping a band, never reordering one.
   *
   * Kept, not deleted: `llms.txt` and the product docs still read it, and it is
   * the copy a drawn "who this is for" band would be built from. Draw the band
   * before rendering it again.
   */
  whoFor: string[];
  integrations: string[];
  access: string;
  status?: string;
  heroDesc?: string;
  /** Optional one-sentence hero sub (T-29156). Falls back to `heroDesc`; `heroDesc` still feeds the schema. */
  heroSub?: string;
  /**
   * The mono line under the hero's action row, over a hairline rule.
   *
   * Every `industry-*` and `solution-*` artboard draws one and `DetailHero`
   * already had the slot; the product hero was the one detail hero passing
   * nothing into it. One sentence, no numbers — a claim here needs a row in
   * `00-claims-register.md` like any other.
   */
  heroNote?: string;
  whatMakesDifferent?: string;
  /** Optional: the differentiator as three short cells instead of one paragraph (T-29143). */
  differentCells?: { title: string; body: string }[];
  builtByProofLine?: string;
  whatProves?: string;
  /** Optional one-paragraph close for the ecosystem band (T-29156). Falls back to the fixed sentence plus `whatProves`. */
  ecosystemLine?: string;
  /**
   * The problem inside Zasya that the product was built for, written as one
   * lowercase clause so it continues the "Built because" label rather than
   * restating it. `/products` renders label + clause as a single sentence.
   *
   * Distinct from `builtByProofLine`, which is forward-looking ("with X, we
   * apply this thinking to…"). This one is backward-looking and specific: the
   * thing that was broken before the product existed.
   */
  builtBecause: string;
  /**
   * Which ecosystem layer the product sits on — one of the four in
   * ECOSYSTEM_LAYERS, or two joined with " · " where it genuinely spans them.
   * Rendered uppercase in the Ecosystem fit table on `/products`.
   */
  layer: string;
  /** One sentence on where the product sits in the model. Reads after `layer`. */
  fit: string;
  /**
   * The product screenshot, and the ONLY one.
   *
   * Read by the homepage rail and by `/products`. It used to be a `PRODUCT_SHOTS`
   * literal copied into both pages, on the reasoning that the two crop to
   * different shapes — a 200px band in a dark card, and a column that stretches
   * to the height of the copy beside it. But a crop is a CSS decision and the
   * *file* is a fact about the product, so the two maps only ever drifted:
   * `/products` was still pointing at a 1440px webp of a view the homepage had
   * already replaced. Same failure as the four divergent one-liner maps that
   * `summary` replaced. One field, both surfaces.
   *
   * Captured by `scripts/shoot.mjs` at 1600×1000 @2x → 3200×2000. **Read that
   * file's gate before changing one**: a screenshot publishes whatever is
   * legible in it, and the text sweeps in `doc/v4-conformance.md` §5e cannot
   * see pixels. Two of the original four were captures of live admin sessions:
   *
   * - `shot-dialoncloud-campaigns.png` showed our own workspace with a client's
   *   campaign names and five figures — 96.3% delivery, 60.9% open, 4.1% click,
   *   45.8%/75.0% per-campaign opens, "1152.6% vs last month". None had a
   *   register row. Replaced with the dashboard DialonCloud publishes on its
   *   own homepage: demo data, no client, no claim.
   * - `shot-deskchime-dashboard.png` was a broken capture — the greeting card
   *   rendered twice, overlapping, with its buttons clipped. Replaced with a
   *   clean capture of the product's own prototype.
   *
   * The other two are marketing pages rather than admin sessions and stand.
   * `shot-iamvector-home.png` does carry "200,000+ free SVG icons", which
   * `doc/brand-system.md` §3b keeps off this site deliberately — a search
   * result is the better frame and `scripts/shoot.mjs` records why that
   * recapture has not happened yet.
   */
  shot: string;
  /**
   * The caption laid over the product screenshot, which doubles as the image
   * alt. Names what the frame shows, so a recapture has something to aim at.
   */
  shotCaption: string;
  /**
   * "Where this shows up in the work" — the three cross-links under each
   * product on `/products`. Typed references, resolved to their record's own
   * title at render time so a link can never rename the thing it points at.
   *
   *   `solution:<slug>` · `service:<slug>` · `case:<slug>`
   *   `path:/team|Our team, on it`  — an authored label, for the two or three
   *                                   destinations that are pages, not records
   *
   * Authored rather than derived from `relatedSolutionSlugs` / `relatedServiceSlugs`:
   * those run three to five in relevance order and the drawn trio is not
   * uniformly one of each — IamVector's is two services and a case, because
   * IamVector has no solution it belongs to. Resolved by `worksInLinks()` in
   * `src/app/products/page.tsx`; an unresolvable reference is dropped, so a
   * retired case study leaves two rows rather than a broken one.
   */
  worksIn: string[];
  relatedServiceSlugs?: string[];
  relatedSolutionSlugs?: string[];
  primaryCTAs?: Array<{ label: string; href: string; external?: boolean }>;
  faq: FAQ[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "deskchime",
    seoTitle: "Deskchime — Performance Management",
    seoDesc:
      "Continuous performance management — 1:1s, feedback, goals, reviews and recognition in one place. It runs our own performance workflows every day.",
    name: "Deskchime",
    kind: "Continuous Performance Management",
    tagline: "Automated follow-ups, feedback, goals and accountability.",
    summary:
      "Continuous performance management — 1:1s, feedback, goals, reviews and recognition in one place. It runs our own performance workflows every day.",
    desc: "Deskchime helps growing teams turn meetings, feedback, goals, and recognition into tracked workflows. Teams can manage follow-ups, 1-on-1s, monthly feedback, goals, applauds, insights, and event-based automations from one focused platform.",
    heroDesc:
      "Deskchime is a modern performance and follow-through platform for teams that care about growth and accountability. It helps managers and teams keep commitments visible, automate recurring feedback, turn 1-on-1 notes into action items, track goals, celebrate wins, and use AI to reduce manual coordination. It can join and capture your meetings, so notes and action items are written up for you instead of by you.",
    heroSub:
      "Deskchime is a modern performance and follow-through platform for teams that care about growth and accountability.",
    status: "Live",
    builtBecause:
      "our own follow-ups, feedback and goals were scattered across meetings, notes and chat.",
    layer: "Operations",
    fit:
      "The people layer of operations — the recurring internal process most teams run in documents.",
    shot: "/assets/shots/shot-deskchime-dashboard.png",
    shotCaption: "Deskchime — performance workflows",
    worksIn: [
      "solution:internal-tools-dashboards",
      "service:internal-tools",
      "case:deskchime-team-workflow-automation",
    ],
    highlights: [
      "Recurring follow-up workflows",
      "1-on-1 notes and action tracking",
      "Automatic meeting capture and notes",
      "Automated feedback cycles",
      "Goal generation and progress tracking",
      "Applauds and recognition",
      "AI-assisted summaries",
      "Performance and accountability insights",
      "Event-based automation triggers",
      "Feedback template library",
    ],
    color: "#0e3840",
    accent: "#0ccad9",
    useCases: [
      "Monthly feedback automation",
      "Feedback after follow-ups or 1-on-1s",
      "Recurring manager check-ins",
      "Goal planning and tracking",
      "Team recognition workflows",
      "Meeting action-item tracking",
      "Agency/team performance visibility",
      "Remote and hybrid team accountability",
    ],
    whoFor: [
      "Agencies",
      "Startup teams",
      "Remote and hybrid teams",
      "Engineering managers",
      "Team leads",
      "Founders",
      "HR and operations teams",
      "Teams that want feedback and follow-through without adding more meetings",
    ],
    integrations: [
      "Calendar integration (1-on-1 scheduling)",
      "Automatic meeting join, capture, and transcription",
      "Slack and email reminders",
      "Webhook API for workflow triggers",
      "Export-ready performance and feedback reports",
    ],
    // ⚠️ ACCESS TERMS, NOT PRICES. Confirmed 2026-08-31. A plan name or a
    // figure is a number and needs a register row; how someone gets in does
    // not. Say the model, never the amount.
    access:
      "Start free, then a subscription. Book a demo for a team walkthrough, or explore the feedback template library at deskchime.com/resources/feedback-templates.",
    heroNote:
      "Live, and running our own performance workflows every day — 1:1s, feedback, goals and reviews against one record.",
    whatMakesDifferent:
      "Deskchime connects team rituals that are usually scattered across meetings, notes, spreadsheets, and chat. Follow-ups, feedback, goals, recognition, and insights live in one workflow so teams can move from intention to accountability. AI handles the writing-heavy parts — meeting notes, summaries, and draft feedback — so managers spend time on people, not paperwork.",
    differentCells: [
      {
        title: "One workflow",
        body: "Follow-ups, feedback, goals, recognition and insights live in one workflow, not scattered across meetings, notes, spreadsheets and chat.",
      },
      {
        title: "Intention to accountability",
        body: "Teams move from intention to accountability, with commitments kept visible.",
      },
      {
        title: "AI for the paperwork",
        body: "AI handles the writing-heavy parts: meeting notes, summaries and draft feedback. Managers spend time on people, not paperwork.",
      },
    ],
    ecosystemLine:
      "Deskchime is one of our own products. We run our team's performance on it every day, and it reflects our experience in workflow automation, performance systems, AI-assisted summaries and meeting capture.",
    builtByProofLine:
      "With Deskchime, we apply this thinking to team follow-through, feedback automation, goal tracking, AI summaries, meeting capture, event-based triggers, and performance workflows. We run our own team performance on it every day.",
    whatProves:
      "Deskchime proves Zasya's experience in building workflow automation, performance systems, recurring feedback engines, AI-assisted summaries, automatic meeting capture, goal tracking, event-based triggers, background job automation, internal dashboards, and team productivity platforms — used in production to run our own company.",
    relatedServiceSlugs: [
      "ai-workflow-automation",
      "business-process-automation",
      "custom-software-development",
      "ui-ux-design",
    ],
    relatedSolutionSlugs: [
      "ai-business-automation",
      "workflow-automation",
      "internal-tools-dashboards",
      "mvp-to-platform",
    ],
    primaryCTAs: [
      { label: "Start free", href: "https://deskchime.com/", external: true },
      { label: "Book a demo", href: "/contact" },
      {
        label: "Explore feedback templates",
        href: "https://deskchime.com/resources/feedback-templates",
        external: true,
      },
    ],
    faq: [
      {
        q: "Is Deskchime a survey tool?",
        a: "No. Deskchime is a team workflow platform. Feedback is one feature within a broader system that includes follow-ups, 1-on-1s, goals, applauds, and automations.",
      },
      {
        q: "How are automations used in Deskchime?",
        a: "Teams can set recurring feedback cycles, trigger feedback after follow-ups or 1-on-1s, send reminders, and automate review workflows without manually creating the same tasks again.",
      },
      {
        q: "What are feedback templates?",
        a: "Deskchime includes a growing library of feedback templates for performance reviews, manager feedback, peer feedback, and recurring feedback cycles. Teams start from proven templates instead of writing every question from scratch.",
      },
      {
        q: "Is Deskchime only for HR teams?",
        a: "No. It is useful for engineering managers, team leads, founders, agencies, and anyone who runs recurring team rituals like 1-on-1s, goal reviews, or feedback cycles.",
      },
      {
        q: "Does Deskchime use AI?",
        a: "Yes. Deskchime uses AI to generate summaries from 1-on-1 notes, feedback responses, and follow-up outcomes, reducing the time managers spend on manual documentation.",
      },
    ],
  },
  {
    slug: "dialoncloud",
    seoTitle: "DialonCloud — Campaign System for Your AI",
    seoDesc:
      "The system of record for your email, SMS and call campaigns: contacts, rules and compliance in one place, with the AI you already use connected over MCP.",
    name: "DialonCloud",
    kind: "Communication & Lead Automation",
    tagline: "The rule book and system of record for your email, SMS and call campaigns.",
    summary:
      "The middle system for campaigns across email, SMS and calls: your contacts, rules and compliance in one place, on a deliverability-grade email engine. Connect the AI you already use over MCP: it reads, drafts, and people approve.",
    desc: "DialonCloud is the system of record for customer communication across email, SMS and calls: contacts, campaigns, rules and compliance. It supports lead follow-ups, campaign outreach, CRM communication and sales reminders, and it works with the AI you already use, connected over MCP.",
    heroDesc:
      "DialonCloud is the middle system for businesses that depend on fast follow-up: your rule book and system of record for contacts, campaigns, rules and compliance across email, SMS and calls.",
    heroSub:
      "DialonCloud is the middle system for businesses that depend on fast follow-up: your rule book and system of record for contacts, campaigns, rules and compliance across email, SMS and calls. Your AI, our guardrails. Agents draft, people approve, reports prove lift.",
    status: "Live",
    builtBecause:
      "our own follow-up needed one engine for calls, SMS and email instead of three disconnected tools.",
    layer: "Growth",
    fit:
      "Outbound and follow-up, where deliverability decides whether the rest of the funnel gets a chance.",
    shot: "/assets/shots/shot-dialoncloud-home.png",
    shotCaption: "DialonCloud — communication engine",
    worksIn: [
      "solution:crm-lead-automation",
      "service:email-marketing-systems",
      "case:dialoncloud-crm-dialer",
    ],
    highlights: [
      "Works with the AI you already use, connected over MCP",
      "Read access and draft-only writes: people approve",
      "One place for calls, SMS, and email",
      "Deliverability-focused email engine",
      "Contacts, campaigns, rules and compliance in one record",
      "In-browser calling (no desk phone needed)",
      "Website chat widget with a small built-in assistant (in pilot)",
      "CRM-connected communication",
      "Campaign and open/click tracking",
      "Drag-and-drop email builder",
      "White-label deployment support",
      "Lead response automation",
    ],
    color: "#123338",
    accent: "#0ccad9",
    useCases: [
      "Real estate inquiry follow-up",
      "Missed lead auto-response",
      "Sales call reminders",
      "SMS campaign workflows",
      "CRM communication history",
      "Customer support callbacks",
      "Campaign outreach",
      "Call-heavy sales processes",
    ],
    whoFor: [
      "Real estate businesses",
      "Sales teams",
      "Service businesses",
      "Call-heavy operations",
      "Campaign-driven teams",
      "Agencies managing outreach",
      "Businesses needing CRM communication automation",
    ],
    integrations: [
      "Your own AI or LLM, connected over MCP",
      "Twilio-powered voice and SMS",
      "In-browser calling (softphone)",
      "Deliverability-focused email sending",
      "CRM integrations (HubSpot, Zoho, Salesforce, custom)",
      "Webhook automation endpoints",
    ],
    access:
      "Subscription. Book a demo to discuss your lead follow-up workflow, channels, and CRM setup.",
    heroNote:
      "Telephony is Twilio. DialonCloud is not an AI of its own: it works with the AI you already use, connected over MCP. Only its website chat widget has a small built-in assistant.",
    whatMakesDifferent:
      "DialonCloud is not its own AI, and it is not just a dialer. It is the middle system: your rule book and system of record for contacts, campaigns, rules and compliance. You connect the AI you already use over MCP and keep working from the tools you know; your AI gets read access, anything it writes is a draft, and people approve. Underneath is engineering: an email engine tuned for deliverability and sender reputation, in-browser calling, and sending that keeps following up even at volume.",
    differentCells: [
      {
        title: "Your AI, over MCP",
        body: "DialonCloud is not its own AI and not just a dialer. You connect the AI you already use over MCP and keep working from the tools you know.",
      },
      {
        title: "Reads, drafts, people approve",
        body: "Your AI gets read access, anything it writes is a draft, and people approve. The rules and compliance stay in the system.",
      },
      {
        title: "Built for deliverability",
        body: "An email engine tuned for deliverability and sender reputation, in-browser calling, and sending that keeps following up even at volume.",
      },
    ],
    ecosystemLine:
      "DialonCloud is one of our own products. It reflects our experience in email and SMS deliverability, telephony, reliable high-volume messaging, CRM workflows and lead automation.",
    builtByProofLine:
      "With DialonCloud, we apply this thinking to connecting your own AI to a system with rules, approvals and reporting around it, high-deliverability email systems, telephony and in-browser calling, CRM automation, lead follow-up systems, white-label deployments, and reliable call/SMS/email orchestration at scale.",
    whatProves:
      "DialonCloud proves Zasya's experience in deliverability engineering, telephony and softphone systems, reliable high-volume messaging pipelines, CRM workflows, lead automation, campaign tracking, white-label deployments, and custom communication infrastructure.",
    relatedServiceSlugs: [
      "business-process-automation",
      "custom-software-development",
      "paid-ads-campaign-management",
      "email-marketing-systems",
      "mcp-server-development",
    ],
    relatedSolutionSlugs: [
      "crm-lead-automation",
      "workflow-automation",
      "email-marketing-automation",
    ],
    primaryCTAs: [
      { label: "Request demo", href: "/contact" },
      { label: "Discuss lead follow-up", href: "/contact" },
      {
        label: "Explore real estate automation",
        href: "/solutions/crm-lead-automation",
      },
    ],
    faq: [
      {
        q: "Does DialonCloud have its own AI?",
        a: "No. DialonCloud is the system your own AI connects to: the rule book and system of record for your contacts, campaigns, rules and compliance. You use the AI you already like, over MCP. The one exception is the website chat widget, which has a small built-in assistant; it always says it is an AI and answers only from your site pages and your own FAQ.",
      },
      {
        q: "How does my AI connect to it?",
        a: "Over MCP. DialonCloud ships an MCP connector, so tools such as Claude or ChatGPT can work with the live record. Your AI gets read access, anything it writes is a draft, and people approve before anything is sent.",
      },
      {
        q: "Does DialonCloud use Twilio?",
        a: "Yes. DialonCloud uses Twilio-powered voice infrastructure and is customized for client-specific communication workflows.",
      },
      {
        q: "Can DialonCloud support real estate lead follow-up?",
        a: "Yes. Real estate inquiry response and follow-up is one of its strongest live use cases.",
      },
      {
        q: "Can it be white-labeled?",
        a: "Yes. White-label deployment support is built into the product strategy.",
      },
      {
        q: "Can it connect with a CRM?",
        a: "Yes. DialonCloud supports CRM-connected communication workflows and history tracking.",
      },
      {
        q: "Does it support SMS and email?",
        a: "Yes. Call, SMS, and email workflows are core capabilities.",
      },
      {
        q: "Can Zasya customize the workflow?",
        a: "Yes. Workflows can be adapted around your lead-response process, campaign logic, and CRM operations.",
      },
    ],
  },
  {
    slug: "iamvector",
    seoTitle: "How We Built IamVector, Our Icon Library",
    seoDesc:
      "How Zasya built IamVector, an icon library delivered across web, Figma and Canva, with search that finds what you mean. A product we built and run.",
    name: "IamVector",
    kind: "Icon & SVG Library",
    tagline:
      "Free SVG icons and visual assets for designers, developers, and creators.",
    summary:
      "An icon and SVG library for designers and developers, delivered across the web, Figma and Canva, with search built to actually find what you mean.",
    desc: "IamVector is an open-source icon and design asset platform where designers, developers, marketers, and creators can search, preview, save, and download SVG-based visual resources for websites, apps, dashboards, campaigns, and creative projects.",
    heroDesc:
      "IamVector helps creators find and use free SVG, PNG, and WEBP icons faster. We use AI to enrich every icon with clearer labels, tags, and descriptions, so search returns more relevant results and the right icon is easier to find. With searchable icon collections, category browsing, design tools, a Figma plugin, saved collections, and user dashboards, it supports both quick asset discovery and repeat design workflows.",
    status: "Live",
    builtBecause:
      "our own designers kept re-drawing icons they could not find.",
    layer: "Experience",
    fit:
      "The asset end of the experience layer — the small friction that slows every interface team down.",
    shot: "/assets/shots/shot-iamvector-home.png",
    shotCaption: "IamVector — icon & SVG library",
    worksIn: [
      "service:ui-ux-design",
      "service:graphic-design",
      "case:iamvector-design-asset-platform",
    ],
    highlights: [
      "Open-source vector icons",
      "AI-enriched icons for better, more relevant search",
      "SVG, PNG, and WEBP downloads",
      "Search and category-based discovery",
      "Saved collections and user dashboard",
      "Figma plugin",
      "SVG editor",
      "Image compressor",
      "Image converter",
      "Designer/developer-friendly asset workflow",
    ],
    color: "#0d3d3a",
    accent: "#ffffff",
    useCases: [
      "Finding icons for websites and apps",
      "Creating icon sets for design systems",
      "Downloading SVG assets for dashboards",
      "Building landing pages and product UIs",
      "Saving reusable icon collections",
      "Sharing asset collections with teammates or clients",
      "Supporting designers, developers, marketers, and creators",
    ],
    whoFor: [
      "UI/UX designers",
      "Frontend developers",
      "Website builders",
      "Marketing teams",
      "Content creators",
      "Students",
      "Freelancers",
      "Agencies",
      "Creators who need SVG-based visual assets",
    ],
    integrations: [
      "SVG, PNG, and WEBP exports",
      "Figma plugin",
      "Saved collections and dashboard",
      "Icon search and category APIs",
    ],
    access:
      "Free. No account required for basic downloads. Sign in to save collections and access bulk export.",
    heroNote:
      "Free, and open in the browser — no account needed to download. Built because our own designers kept re-drawing icons they could not find.",
    whatMakesDifferent:
      "IamVector combines searchable open-source icons, practical asset tools, saved collections, and creator-friendly workflows in one platform. Behind the scenes, AI enriches the icon library so search understands what each icon actually is — meaning faster, more relevant results for the person looking. It is useful for quick downloads as well as repeat design and development work.",
    heroSub:
      "IamVector helps creators find and use free SVG, PNG, and WEBP icons faster, with AI-enriched labels, tags and descriptions so search returns more relevant results.",
    differentCells: [
      {
        title: "Everything in one platform",
        body: "Searchable open-source icons, practical asset tools, saved collections and creator-friendly workflows live in one platform.",
      },
      {
        title: "Search that knows the icon",
        body: "Behind the scenes, AI enriches the icon library so search understands what each icon actually is. That means faster, more relevant results.",
      },
      {
        title: "Quick and repeat work",
        body: "It is useful for quick downloads as well as repeat design and development work.",
      },
    ],
    ecosystemLine:
      "IamVector is one of our own products. It reflects our experience in search-driven product architecture, AI-enriched content, SEO-led discovery, SVG tooling and frontend performance.",
    builtByProofLine:
      "With IamVector, we apply this thinking to search-led discovery, AI-enriched content, open-source asset distribution, SVG tooling, SEO, saved collections, creator workflows, and frontend performance.",
    whatProves:
      "IamVector proves Zasya's experience in search-driven product architecture, using AI to enrich content and improve search relevance, open-source asset platforms, SEO-led discovery, SVG tooling, frontend performance, user dashboards, saved collections, and creator-focused product design.",
    relatedServiceSlugs: [
      "web-development",
      "technical-seo",
      "ui-ux-design",
      "custom-software-development",
      "graphic-design",
    ],
    relatedSolutionSlugs: [
      "mvp-to-platform",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    primaryCTAs: [
      { label: "Explore icons", href: "https://iamvector.com", external: true },
      {
        label: "Visit IamVector",
        href: "https://iamvector.com",
        external: true,
      },
      {
        label: "Create a collection",
        href: "https://iamvector.com",
        external: true,
      },
    ],
    faq: [
      {
        q: "Is IamVector free?",
        a: "Yes. Core icon discovery, preview, and download are free.",
      },
      {
        q: "Are the icons free to use?",
        // Was: "Yes. IamVector is positioned as an open-source design asset
        // platform." — "positioned as" is what gets written when nobody
        // checked, and it answered a question about icons with a claim about
        // the platform. The concrete terms are both stronger and verifiable
        // against iamvector.com.
        a: "Yes — free forever, no sign-up and no attribution required. Download, use and modify them in personal or commercial work.",
      },
      {
        q: "Can designers and developers both use it?",
        a: "Yes. It is built for both design and development workflows with practical export options.",
      },
      {
        q: "Can users save collections?",
        a: "Yes. Saved collections and user dashboards are part of the platform.",
      },
      {
        q: "What file formats are available?",
        a: "SVG, PNG, and WEBP exports are supported.",
      },
      {
        q: "Does IamVector have a Figma plugin?",
        a: "Yes. A Figma plugin is part of the product workflow.",
      },
      {
        q: "How does AI improve the search?",
        a: "We use AI to enrich each icon with clearer labels, tags, and descriptions. That means when you search, results are more relevant and the right icon is easier to find — without you needing perfect keywords.",
      },
    ],
  },
  {
    slug: "folioripple",
    seoTitle: "FolioRipple — Resume & Portfolio Platform",
    seoDesc:
      "Resume-first portfolios and case studies for professionals and agencies. Import a resume, get a living profile.",
    name: "FolioRipple",
    kind: "AI Resume Builder & Living Professional Profile Platform",
    tagline: "Every achievement creates a ripple.",
    summary:
      "Resume-first portfolios and case studies for professionals and agencies. Import a resume, get a living profile.",
    desc: "FolioRipple turns a resume into a living professional profile — one profile that keeps growing with every project, skill, certificate, recommendation, and achievement, instead of going stale after each application. Individuals build proof-backed portfolios, agencies run team profiles and branded hiring pages, and applicants walk away with a profile that outlives the application.",
    heroDesc:
      "FolioRipple starts with what you already have. Upload a resume, let AI help turn raw experience into stronger summaries, project stories, and role-ready content, then publish a professional profile with real work proof behind it — and keep adding to it as your journey grows. Agencies and teams use the same platform to maintain consistent team profiles, run a branded career page, collect applications, and turn applicant resumes into structured profiles they can actually review.",
    status: "Beta / Early access",
    builtBecause:
      "our own team profiles and job applications needed one living record, not a folder of PDFs.",
    layer: "Experience · Operations",
    fit:
      "A customer-facing surface with a real workflow behind it — which is why our own Team and Careers pages read from it.",
    shot: "/assets/shots/shot-folioripple-home.png",
    shotCaption: "FolioRipple — living career profiles",
    worksIn: [
      "solution:mvp-to-platform",
      "path:/team|Our team, on it",
      "case:folioripple-resume-portfolio",
    ],
    highlights: [
      "AI resume builder",
      "Living professional profile",
      "Portfolio and work proof",
      "Role-specific profile variants",
      "Project case studies",
      "Certificates and achievements",
      "Recommendations and reviews",
      "Profile analytics",
      "Downloadable resume",
      "Agency and team profiles",
      "Branded career page",
      "Job opening management",
      "Applicant intake and structured profiles",
      "Applicant communication workflow",
    ],
    color: "#060B13",
    accent: "#20C55E",
    useCases: [
      "Build a professional resume from real experience",
      "Turn a resume into a public portfolio",
      "Improve summaries, achievements, and project write-ups with AI",
      "Publish a shareable professional profile",
      "Keep one profile current instead of rewriting it per application",
      "Add certificates, awards, and recognition as they happen",
      "Build project-based case studies with real work proof",
      "Create role-specific profile variants",
      "Collect recommendations, client reviews, and manager feedback",
      "Download an improved PDF resume",
      "Track profile engagement",
      "Maintain consistent team profiles across an agency",
      "Connect team members to shared client and project work",
      "Prepare client-ready team portfolios",
      "Create a branded career page and publish openings",
      "Collect applications through a branded intake page",
      "Turn applicant resumes into structured profiles for review",
      "Shortlist candidates and send updates from one place",
      "Build a reusable talent pipeline",
    ],
    whoFor: [
      "Working professionals building a career record",
      "Students and early-career job seekers",
      "Freelancers and consultants",
      "Designers, developers, and creators",
      "People who want a public profile with proof behind it",
      "Applicants who want a profile that outlasts the application",
      "Agencies and small companies",
      "Teams maintaining professional profiles over time",
      "Hiring and recruitment teams",
      "Service businesses that pitch their team to clients",
      "Companies that want a better career page",
      "Companies that want structured applicant profiles",
    ],
    integrations: [
      "PDF and DOCX export",
      "Branded portfolio site",
      "Branded applicant intake page",
      "Job listing management",
      "Applicant communication workflow",
    ],
    // Invite-only for agencies is the constraint, not a queue: the hiring side
    // is the part we gate. Everyone else gets the product free, with a credit
    // ceiling on the AI features rather than a locked door.
    access:
      "Beta. Invite-only for agencies; free for everyone else, with limited credits on the AI features. Request access or book a demo via the contact page.",
    heroNote:
      "Beta, and invite-only for agencies. It held our own team profiles before it was offered to anyone else.",
    whatMakesDifferent:
      "Most tools treat a resume as a one-time document. FolioRipple treats it as the starting point of a profile that keeps growing — every new project, skill, certificate, recommendation, and award adds to the same professional record instead of triggering a rewrite. It starts from the resume rather than asking anyone to rebuild their history from scratch, and the same platform serves three connected journeys: individuals building proof-backed profiles, agencies maintaining team profiles and client-ready portfolios, and applicants who come in through a branded intake page and leave with a profile of their own.",
    heroSub:
      "FolioRipple starts with what you already have: upload a resume and publish a professional profile with real work proof behind it.",
    differentCells: [
      {
        title: "A profile that keeps growing",
        body: "Most tools treat a resume as a one-time document. FolioRipple treats it as the starting point: every new project, skill, certificate and award adds to the same record instead of triggering a rewrite.",
      },
      {
        title: "Starts from the resume",
        body: "Nobody has to rebuild their history from scratch. AI helps turn raw experience into stronger summaries, project stories and role-ready content.",
      },
      {
        title: "Three connected journeys",
        body: "Individuals build proof-backed profiles, agencies maintain team profiles and client-ready portfolios, and applicants arrive through a branded intake page and leave with a profile of their own.",
      },
    ],
    ecosystemLine:
      "FolioRipple is one of our own products. It reflects our experience in AI-assisted writing workflows built responsibly, resume parsing, public profile generation, career-page systems and applicant management.",
    builtByProofLine:
      "With FolioRipple, we apply this thinking to resume-first profile creation, AI-assisted writing, living profile systems, portfolio and work-proof structures, career-page workflows, applicant intake, and agency hiring workflows.",
    whatProves:
      "FolioRipple proves Zasya's experience in AI-assisted writing workflows built responsibly — with the flexibility to use the right AI for each task and cost controls to keep it sustainable — plus resume parsing, public profile generation, career page systems, job listing workflows, applicant management, candidate communication, agency workflow tools, case-study structures, profile analytics, and SaaS-style product development.",
    relatedServiceSlugs: [
      "ai-workflow-automation",
      "custom-software-development",
      "web-development",
      "ui-ux-design",
      "technical-seo",
      "business-process-automation",
    ],
    relatedSolutionSlugs: [
      "ai-business-automation",
      "mvp-to-platform",
      "workflow-automation",
      "internal-tools-dashboards",
      "crm-lead-automation",
    ],
    primaryCTAs: [
      {
        label: "Create your profile",
        href: "https://folioripple.com",
        external: true,
      },
      { label: "Set up agency workspace", href: "/contact" },
      { label: "Book a demo", href: "/contact" },
    ],
    faq: [
      {
        q: "Can I start from my resume?",
        a: "Yes. FolioRipple is resume-first — upload what you already have and it becomes the base of your professional profile and portfolio.",
      },
      {
        q: 'What makes it a "living" profile?',
        a: "One profile, updated over time. Every new project, skill, certificate, recommendation, award, and milestone gets added to the same record, so it stays current instead of going stale after each application.",
      },
      {
        q: "How does the AI help?",
        a: "It turns raw experience into stronger summaries, achievements, project descriptions, and role-ready content. You stay in control of what gets published.",
      },
      {
        q: "Is FolioRipple live?",
        a: "It is currently in Beta / Early access.",
      },
      {
        q: "Can I have different versions for different roles?",
        a: "Yes. Profile variants let you create role-specific versions of your resume and profile without rebuilding your history from scratch.",
      },
      {
        q: "Can agencies use this as a career page?",
        a: "Yes. Agencies can publish job openings, collect applications, and manage applicant communication from one system.",
      },
      {
        q: "Can a team maintain profiles together?",
        a: "Yes. Team members keep consistent profiles connected to the agency's shared clients and project work, which makes client-ready team portfolios easy to pull together.",
      },
      {
        q: "What happens when a candidate applies?",
        a: "Applications come in through a branded intake page and are turned into structured profiles that are easier to review — and the candidate keeps a profile they can continue building.",
      },
      {
        q: "Can employers communicate with applicants from the system?",
        a: "Yes. Applicant communication and history are part of the platform.",
      },
      {
        q: "Can candidates still download a resume?",
        a: "Yes. Downloadable resume output is supported.",
      },
    ],
  },
];

// ────────────────────────────── INDUSTRIES ──────────────────────────────

export interface Industry {
  slug: string;
  name: string;
  letter: string;
  seoTitle: string;
  seoDesc: string;
  desc: string;
  /**
   * The mono line under the hero's action row — drawn on all three
   * `industry-*` artboards, above a hairline rule. One sentence saying why we
   * are the ones to build this; not a claim, so no register row is needed.
   */
  heroNote: string;
  focus: string[];
  problem: string;
  /** Optional: the thesis as three short statements, drawn as three cells (T-29156). */
  problemPoints?: string[];
  struggles: string[];
  builds: string[];
  automations: string[];
  relatedSolutions: string[];
  relatedCases: string[];
  testimonialId?: string;
  hasVideo?: boolean;
  /**
   * The dark band directly under the hero. **All three `industry-*` artboards
   * draw it** and none of them reached the code — the template rendered ten
   * sections against an eleven- and twelve-section drawing, so a prospect sent
   * one of these pages in outreach met the thesis before any evidence.
   *
   * ⚠️ NO NEW NUMBERS. A `value` that reads as a result must already be
   * published elsewhere in this file. `$14K+`, `45–55%` and `76%` all come from
   * `CASE_STUDIES → gojiberry-klaviyo-automation.metrics` and are repeated in
   * `SOLUTIONS → email-marketing-automation.proofStat` and in `wedges.ts`;
   * repeating an approved figure is safe, authoring a fourth one is not. Where
   * there is no cleared number, the artboards deliberately draw a qualitative
   * tile instead — `Quote → invoice`, `Automated`, `Mobile` — and that is the
   * pattern to copy, not a percentage nobody can source.
   *
   * `note` carries the sourcing sentence. It is not decoration: it is the line
   * that stops a tile reading as an industry average.
   */
  proofStrip?: {
    title: string;
    /** A tile with no `value` renders as a text cell: use it where nothing numeric is cleared. */
    tiles: { value?: string; label: string; copy: string }[];
    note?: string;
    /** Optional link after the note, e.g. to the case study that registers the figures. */
    noteLink?: { href: string; label: string };
  };
  /**
   * The H1, when it is not the generic `<name> engineering.` Two lines: `lead`
   * on the first, `accent` tinted on the second. Set on the logistics pillar so
   * the page's one H1 is built on its primary phrase (T-28777).
   */
  h1?: { lead: string; accent: string };
  /**
   * One line of proof in the hero, under the actions, with a link to the case
   * study. A link, not a retelling: the case study is the one place its story is
   * told, and a copy here would be a second answer that drifts.
   */
  heroProof?: { text: string; linkLabel: string; href: string };
  /**
   * The integrations + automation pillar sections (T-28777), rendered between
   * the thesis and the pain-point list. Each `link` is an internal link to a page
   * that exists at its canonical URL (never a redirected one) and links back.
   * NO NUMBERS and no market statistics: every figure needs a register row.
   */
  pillar?: {
    connect: {
      eyebrow: string;
      title: string;
      lede: string;
      items: { name: string; body: string }[];
      link: { label: string; href: string };
      /** A line under the grid that points sideways to a neighbouring page. */
      bridge?: { text: string; link: { label: string; href: string } };
    };
    hybrid: { eyebrow: string; title: string; paragraphs: string[]; points: string[] };
    onboarding: {
      eyebrow: string;
      title: string;
      lede: string;
      points: string[];
      link: { label: string; href: string };
    };
    ai: {
      eyebrow: string;
      title: string;
      lede: string;
      points: string[];
      link: { label: string; href: string };
    };
  };
  /**
   * The email-creative marquee band. Ecommerce only — it is the one industry
   * whose artboard draws it, because it is the one with lifecycle email work to
   * show.
   *
   * The imagery is **not** configured here. `EmailWorkMarquee` carries its own
   * the shots from `/assets/emails/`; this supplies the heading, the copy and
   * the link out.
   */
  emailWork?: {
    eyebrow: string;
    title: string;
    lede: string;
    href?: string;
    linkLabel?: string;
  };
  /**
   * Screenshots of products we built and run. Startups only, per the artboard.
   *
   * `slugs` index into `PRODUCTS` rather than repeating a filename and a
   * caption — `shot`, `shotCaption`, `name` and `summary` are already the single
   * source for each of those, and a second copy here would drift from the
   * product page silently. Unknown slugs are dropped and an empty list hides
   * the band, so this cannot ship a broken image.
   */
  productShots?: { title: string; lede: string; slugs: string[] };
  /** The scroll-triggered promo card. All three `industry-*` boards draw one. */
  promo?: PromoCard;

  /**
   * `TESTIMONIALS` ids for the client-feedback band. All three `industry-*`
   * boards draw one as `<dc-import name="ProofQuotes" pick="…">`.
   *
   * The board's `pick` keys map to ids like this — `eugene` resolves to T003
   * rather than to `EUGENE.quote`, which is already the video testimonial on
   * /industries/logistics and would otherwise appear twice on one page:
   *   eugene → T003 · ecommerce → T017 · logistics → T025
   *   automation → T002 · platform → T009
   *
   * ⚠️ Each board's pick deliberately omits its own vertical, so the band never
   * repeats the quote the Work section above it already shows via
   * `testimonialId`. Keep that property if you edit these.
   */
  proofQuoteIds?: string[];

  /**
   * The closing CTA, for an industry with no wedge door.
   *
   * Two of the three industries close on a priced offer pulled from `WEDGES`.
   * The third fell through to a generated `Building in ${name}?` — a question,
   * where the other two make a specific claim — so the weakest ask sat on the
   * page with the longest sales cycle. This is the close its own artboard
   * draws; no new wedge is invented for it, and none is permitted:
   * `12-positioning-and-site-direction.md` §5 lists that vertical as paused
   * with its door held until unpause.
   */
  cta?: {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel: string;
    secondaryUrl: string;
    trustText?: string;
  };
  faq: FAQ[];
}

/**
 * The industries that survive the evidence.
 *
 * ⚠️ REAL ESTATE WAS REMOVED 2026-08-20 and should not come back without a
 * paying client. It had exactly one proof behind it — Klapty, a 360° virtual
 * tour platform — and Klapty has no project in the delivery tracker at all, so
 * nothing about it can carry an hour, a ticket count or a metric. See
 * `../../zasya-strategy/11-docs-capability-audit.md` §4 for the Tier A / Tier B
 * rule and §8.5 for this specific decision. On a site whose entire argument is
 * that the proof is real, a sector page with one unverifiable proof is a
 * liability rather than reach.
 *
 * `/industries/real-estate` is redirected in next.config.ts rather than left to
 * 404.
 */
export const INDUSTRIES: Industry[] = [
  {
    slug: "ecommerce",
    name: "Ecommerce",
    letter: "E",
    seoTitle: "Ecommerce Engineering & Automation",
    seoDesc:
      "Storefront, fulfillment and lifecycle email as one system for DTC and marketplace operators — because we have built and still run all three together.",
    desc: "Ecommerce operations automation, email marketing, SEO, product feeds, inventory sync, and retention flows for DTC and marketplace operators.",
    heroNote:
      "Storefront, fulfillment and lifecycle as one system — because we build all three.",
    focus: [
      "Ecommerce operations automation",
      "Email marketing automation",
      "Technical SEO",
      "Inventory & feeds",
      "Conversion optimization",
    ],
    problem:
      "Growing ecommerce operations hit a ceiling that looks different at every scale but follows the same pattern: multi-channel complexity, manual ops that do not scale, inventory logic that breaks under real conditions, and email that stays a broadcast instead of becoming a lifecycle system. More headcount is not the answer — a purpose-built automation layer is.",
    problemPoints: [
      "Multi-channel complexity and manual ops that do not scale.",
      "Inventory logic that breaks under real conditions, and email that stays a broadcast instead of a lifecycle system.",
      "More headcount is not the answer. A purpose-built automation layer is.",
    ],
    struggles: [
      "Inventory discrepancies discovered after stockouts rather than before",
      "Order exceptions require manual intervention every morning before the team can start selling",
      "No unified view of orders, returns, and revenue across Shopify, Amazon, and 3PL",
      "Email is a broadcast calendar, not a lifecycle-driven retention and revenue engine",
    ],
    builds: [
      "Order management automation across Shopify, WMS, and 3PL",
      "Inventory sync preventing stockouts and oversells across all channels",
      "Email lifecycle flows for acquisition, post-purchase, retention, and reactivation",
      "Unified ops dashboards replacing fragmented per-platform reporting",
      "Product feed pipelines for Google Merchant Center, Meta, and marketplaces",
    ],
    automations: [
      "Abandoned cart and checkout recovery sequences",
      "Post-purchase review requests and UGC capture",
      "Inventory threshold reorder triggers",
      "Return-initiated exchange offer flows",
      "Carrier exception detection and proactive customer notification",
    ],
    relatedSolutions: [
      "ecommerce-operations-automation",
      "email-marketing-automation",
      "ai-business-automation",
      "workflow-automation",
    ],
    relatedCases: [
      "gojiberry-klaviyo-automation",
      "myspacover-ecommerce-automation",
      "importer-operations-platform",
    ],
    testimonialId: "T017",
    // Board pick: eugene, logistics, automation, platform — its own vertical omitted.
    proofQuoteIds: ["T003", "T025", "T002", "T009"],
    promo: {
      eyebrow: "Free flow coverage audit",
      title: "Which revenue-bearing flows are you actually running?",
      body: "We mark each one live, stale or never built, and send you a written plan with the three gaps worth closing first.",
      ctaLabel: "Get the free audit",
      ctaHref: "/for/shopify-brands/flow-coverage/",
      storageKey: "zs-ind-ecom-teardown-seen",
    },
    // Every figure below is the Gojiberry case study, repeated — not a new
    // claim. The `note` is what keeps it that way: without it, three tiles in a
    // dark band under an industry heading read as a sector benchmark.
    proofStrip: {
      title: "What the ecommerce work actually moved.",
      tiles: [
        {
          label: "Email revenue, one client",
          copy: "Email revenue led by automated flows, from the audit-led Klaviyo lifecycle rebuild.",
        },
        {
          label: "Open rates after the rebuild",
          copy: "After list hygiene, segmentation and deliverability repair.",
        },
        {
          value: "Shopify + 3PL",
          label: "Inventory and warehouse apps",
          copy: "Order, stock and fulfillment on one data model.",
        },
      ],
      note: "This is the Gojiberry Klaviyo case study, where the figures are published — nothing here is an industry average.",
      noteLink: { href: "/case-studies/gojiberry-klaviyo-automation/", label: "Read the Gojiberry case study" },
    },
    emailWork: {
      eyebrow: "Email design",
      title: "Lifecycle email we designed for ecommerce brands.",
      lede: "Live sends from D2C programs we run — welcome series, launches, lookbooks and win-backs. The same work the audit below checks your account against.",
      // The canvas's own inbound link: industry-ecommerce.dc.html draws
      // "See the lifecycle email program" pointing at lp-lifecycle-email,
      // not at the solution page. With /email-marketing-agency built, that link
      // resolves as drawn.
      href: "/email-marketing-agency/",
      linkLabel: "See the lifecycle email program",
    },
    faq: [
      {
        q: "What ecommerce platforms do you work with?",
        a: "Shopify Plus, BigCommerce, WooCommerce, Magento 2, and headless custom stacks. The deepest experience is on Shopify Plus for DTC brands.",
      },
      {
        q: "Can you improve site performance and Core Web Vitals?",
        a: "Yes — performance engineering is part of our storefront work.",
      },
      {
        q: "Do you work with marketplaces and B2B ecommerce?",
        a: "Yes — Amazon seller systems, multi-channel marketplaces, and B2B ecommerce platforms as well as DTC.",
      },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    letter: "L",
    hasVideo: true,
    seoTitle: "Logistics Automation & Integration",
    h1: { lead: "Logistics automation", accent: "and integration." },
    heroProof: {
      text: "Trend Transport is the proof: a freight operator whose pricing, tracking and invoicing we built end to end, over a multi-year engagement.",
      linkLabel: "Read the Trend Transport case study",
      href: "/case-studies/trend-transport-logistics-automation/",
    },
    seoDesc:
      "Logistics automation that connects your TMS, WMS, ERP and carriers. Logistics integration where EDI and APIs work together, with your own AI on top.",
    desc: "Logistics automation for freight operators, 3PLs and shippers. We connect your TMS, WMS, ERP, carriers and accounting, so shipment data moves without re-keying and your own AI can work on top of it, inside rules and approvals.",
    heroNote:
      "The industry we know coldest. We have shipped this, and we still run it.",
    focus: [
      "EDI and API working together",
      "Real-time tracking",
      "Automated dispatch",
      "Internal tools",
      "API integrations",
    ],
    problem:
      "Most logistics teams do not lack software. They have a TMS, a WMS, an ERP, accounting and a long list of carriers, and none of them agree. So people become the integration: re-keying shipments, chasing status by email, fixing invoices a carrier rejected. Logistics automation starts by connecting those systems. Only then is there something worth automating.",
    problemPoints: [
      "Most logistics teams do not lack software. They have a TMS, a WMS, an ERP, accounting and a long list of carriers, and none of them agree.",
      "So people become the integration: re-keying shipments, chasing status by email, fixing invoices a carrier rejected.",
      "Logistics automation starts by connecting those systems. Only then is there something worth automating.",
    ],
    struggles: [
      "Each carrier has a different API, data format, and error model — each integration is built from scratch",
      "A carrier API failure or format change causes cascading operational failures",
      "No real-time visibility into dispatch status, dwell time, or exception backlog",
      "Onboarding a new carrier or 3PL partner means engineering time for every new format and mapping",
    ],
    builds: [
      "Carrier integration layer supporting EDI, REST API, and SFTP in a unified connector model",
      "Event-driven dispatch and tracking pipeline with idempotent handlers and retry logic",
      "TMS-style tooling for dispatch management, routing, and carrier selection rules",
      "Exception automation for the issues that follow a recognizable pattern, with the rest routed to a person",
      "Partner onboarding portal for self-service carrier integration without engineering involvement",
    ],
    automations: [
      "Shipment status sync across all carriers to a central tracking view",
      "Exception detection with automated escalation routing by type and severity",
      "Carrier SLA breach alerts before customers enquire",
      "Automated dispatch assignment based on cost and SLA rules",
      "Cross-border compliance rule evaluation at shipment creation",
    ],
    relatedSolutions: [
      "logistics-system-modernization",
      "workflow-automation",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    relatedCases: [
      "trend-transport-logistics-automation",
      "myspacover-ecommerce-automation",
    ],
    testimonialId: "T025",
    // Board pick: eugene, ecommerce, automation, platform.
    proofQuoteIds: ["T003", "T017", "T002", "T009"],
    promo: {
      eyebrow: "Dispatch-to-invoice leak audit",
      title: "Where does the money leak between dispatch and invoice?",
      body: "We map your quote, tracking and dispute surface against the leak points we found rebuilding a freight operator's core.",
      ctaLabel: "Request the audit",
      ctaHref: "/for/freight-operators/leak-audit/",
      storageKey: "zs-ind-logistics-audit-seen",
    },
    // Qualitative tiles, deliberately. The freight rebuild has no cleared
    // percentage behind it, and "68% faster dispatch" is the exact invented
    // figure this page once shipped. What we connected is verifiable; what it
    // saved is not, so only the first gets published.
    proofStrip: {
      title: "What the freight rebuild replaced.",
      tiles: [
        {
          value: "Quote → invoice",
          label: "One platform",
          copy: "Pricing, orders, tracking and invoicing in a single system.",
        },
        {
          value: "Automated",
          label: "Invoicing and reporting",
          copy: "Replacing shipment data re-keyed between tools.",
        },
        {
          value: "Mobile",
          label: "Warehouse and field ops",
          copy: "Same order data model as the back office.",
        },
      ],
      note: "From the US freight operator rebuild in the case study below. We report what we connected, not a percentage we cannot source.",
    },
    pillar: {
      connect: {
        eyebrow: "What we connect",
        title: "Logistics integration across the systems you already run.",
        lede: "We do not ask you to replace your stack. We connect it, so each system has the data it needs when it needs it.",
        items: [
          { name: "TMS", body: "TMS integration: orders, loads, rates and status move between your transport system and everything around it." },
          { name: "WMS", body: "WMS integration: receiving, stock and pick-and-ship events reach the TMS, the ERP and the customer without a manual export." },
          { name: "ERP", body: "Customers, orders and costs stay one record in your ERP, not a copy in three places." },
          { name: "Carriers: APIs and EDI", body: "Carrier API integration and EDI: rates, booking, tracking and documents with each carrier in the format that carrier supports." },
          { name: "Accounting", body: "Shipment data becomes an invoice the first time, and what a carrier or customer disputes goes back to the right person." },
        ],
        link: { label: "How we run API integrations", href: "/services/api-integrations/" },
        bridge: {
          text: "Ecommerce sits on the other side of the same handoff. MySpaCover's Shopify orders go to Trend Transport, system to system.",
          link: { label: "Shopify development and integrations", href: "/services/shopify-development/" },
        },
      },
      hybrid: {
        eyebrow: "EDI and APIs",
        title: "Make EDI and APIs work together.",
        paragraphs: [
          "Your partners will not all move at once. Some will send EDI for years. Others offer a modern API, and some only take a file over SFTP. Replacing EDI is rarely the job. Making EDI and APIs work together is.",
          "We put one layer in the middle. Your own systems talk to that layer in one shape. The layer talks to each partner in the format that partner supports.",
        ],
        points: [
          "One internal format, however many partner formats sit behind it",
          "A new API partner does not disturb your EDI partners, and the other way round",
          "Failures are caught, logged and retried in one place, not found later by a person",
        ],
      },
      onboarding: {
        eyebrow: "Carrier onboarding",
        title: "Every partner is a little different. That is where the time goes.",
        lede: "Each carrier or customer maps the same shipment to different fields, codes and rules. Done by hand, that mapping is slow, and the mistakes show up later as rejected invoices and manual fixes.",
        points: [
          "Per-partner mapping kept as configuration, so a new partner is a mapping and not a rebuild",
          "Checks before a document leaves: the required fields, codes and totals a partner would reject",
          "Rejected invoices and failed messages land in a queue with the reason attached, not in someone's inbox",
          "A manual fix is recorded and can become a rule, so the same fix is made once",
        ],
        link: { label: "See the dispatch-to-invoice leak audit", href: "/for/freight-operators/leak-audit/" },
      },
      ai: {
        eyebrow: "AI automation",
        title: "Bring your own AI. We connect it to your systems.",
        lede: "We do not sell you another AI. You use the AI you already like. We connect it to your TMS, WMS and ERP over MCP, so it can read what it needs and work inside the rules you set.",
        points: [
          "Read access first. Anything it writes is a draft that a person approves.",
          "Rules you set: which exceptions it may handle, and which go to a person",
          "A record of what it read and changed, so reporting shows what it did",
          "Plain automation where AI is not needed. Much of logistics is rules, and rules do not need a model.",
        ],
        link: { label: "How the systems fit together: the ecosystem model", href: "/ecosystem/" },
      },
    },
    faq: [
      {
        q: "What is logistics automation?",
        a: "Moving shipment, order and invoice data between your systems automatically, with rules for the exceptions, so people handle only the cases that need judgment.",
      },
      {
        q: "Do we have to replace EDI?",
        a: "No. Most operators keep EDI for the partners who use it and add APIs where a partner offers one. We make the two work together behind one internal format.",
      },
      {
        q: "Can you do TMS integration and WMS integration if we run an older system?",
        a: "Often, yes. Where there is no API we have worked from database views, file exports and email parsing, and we say plainly when a system cannot be connected safely.",
      },
      {
        q: "Do we have to use a particular AI?",
        a: "No. Use the one you already work with. We connect it to your systems with rules, approvals and reporting around it, and we say where plain automation is enough.",
      },
      {
        q: "Do you work with both 3PLs and shippers?",
        a: "Yes — 3PLs operating their own fleet, asset-light freight brokers, and enterprise shippers managing carrier relationships.",
      },
      // Was "Can you integrate with Indian carrier APIs?" — a question written
      // for a different market than the page now addresses. Everything else on
      // this page is US freight: the hero, the proof strip ("the US freight
      // operator rebuild"), the case study, and the wedge it closes on ("For US
      // freight, trucking and 3PL operators"). A US operator reading a page
      // about their problem, then hitting an FAQ that assumes they ship in
      // India, concludes the page was written for someone else.
      // The capability is real and stays; only the framing is market-neutral
      // now, with the India list kept as the specific evidence it is.
      {
        q: "Which carrier APIs can you integrate?",
        a: "Whichever ones you already run on. We have shipped deep integrations across the Indian carrier set — Delhivery, Bluedart, DTDC, Ecom Express, XpressBees and Shiprocket — and connect North American and international carriers through their own APIs or the aggregator you already use.",
      },
      {
        q: "How do you handle cross-border compliance?",
        a: "Compliance is modelled as rules in the integration layer.",
      },
    ],
  },
  /**
   * The SaaS and product-engineering sector. Strengthened 2026-08-20.
   *
   * IT STOPPED BEING ASPIRATIONAL. This page was published with nothing behind
   * it. It now has three paid client builds running the same arc at three
   * stages — an MVP proving a mechanism, a multi-tenant platform, and a
   * front end built onto services somebody else owns. Growth OS opened the
   * matching vertical (SaaS Product & MVP-to-Platform) on the same evidence.
   *
   * FINTECH IS FOLDED IN HERE, NOT SPLIT OUT. Payments work — Stripe Connect
   * onboarding, payment links, payout state — arrives *inside* product builds
   * rather than as its own market. A separate fintech page would divide one
   * body of evidence into two thin ones. See
   * `../../zasya-strategy/12-positioning-and-site-direction.md` §4.
   *
   * ⚠️ NO CASE STUDY EXISTS FOR ANY OF THE THREE. `relatedCases` still points
   * at our own products, because 42, BookTix and ProofPay have no entry in
   * CASE_STUDIES and no publication permission recorded in
   * `00-claims-register.md`. Do not add them to `relatedCases` until both
   * exist — the copy below therefore describes the WORK and names no client.
   */
  {
    slug: "startups-growing-teams",
    name: "Startups & Growing Teams",
    letter: "S",
    seoTitle: "SaaS & Startup Product Engineering",
    seoDesc:
      "MVPs, multi-tenant platforms, payments and billing for early-stage teams — built so the internal tools and automation you add next do not need a rewrite.",
    desc: "MVPs, multi-tenant platforms, payments and billing, internal tools, AI workflows, and automation systems for early-stage and scaling teams.",
    heroNote:
      "The rewrite is not caused by growth. It is caused by three decisions taken in a hurry.",
    focus: [
      "MVP to platform",
      "Multi-tenant architecture",
      "Payments & billing",
      "AI business automation",
      "DevOps from day one",
    ],
    problem:
      "Most early-stage software is built twice: once quickly to validate an idea, then again correctly when the first version breaks under real users. The second build is expensive, disruptive, and avoidable. The right foundation from the start — auth, billing, observability, CI/CD — lets teams iterate forever on the same codebase without a rewrite.",
    problemPoints: [
      "Most early-stage software is built twice: once quickly to validate an idea, then again correctly when the first version breaks under real users.",
      "The second build is expensive, disruptive, and avoidable.",
      "The right foundation from the start (auth, billing, observability, CI/CD) lets teams iterate on the same codebase without a rewrite.",
    ],
    struggles: [
      "The prototype works for demos but breaks with real user load or edge cases",
      "It works for one customer and cannot hold the second without a rewrite nobody has scoped",
      "Multi-tenancy was deferred, so every new organization needs a manual setup somebody remembers",
      "Payments and messaging were wired fastest-path and now fail in ways support cannot explain",
      "The product depends on somebody else's API and nobody owns the seam between the two",
      "Every new feature requires rebuilding infrastructure the previous team left out of the initial build",
      "No observability — when something breaks in production, the team finds out from users, not dashboards",
      "Investor or enterprise technical diligence reveals architecture problems that require a rewrite before the next milestone",
    ],
    builds: [
      "Production-grade MVP with auth, billing, multi-tenancy, and observability from day one",
      "Multi-tenant data isolation with per-organization branding, settings and reporting on one codebase",
      "Payment collection and payout flows on Stripe Connect, with messaging-driven workflows and scheduled follow-up",
      "Front ends built onto services you do not own — GraphQL, REST and on-chain — with a thin server layer for shaping and sharing",
      "Internal tools and admin portal shipped alongside the product, not added after",
      "CI/CD pipeline and error monitoring from sprint one",
    ],
    automations: [
      "User onboarding and activation sequences triggered by product events",
      "Billing event triggers for upgrade, trial-expiry, and churn prevention workflows",
      "Internal alerting and weekly ops reporting",
      "Support ticket routing and AI-assisted triage for teams without a full support function",
      "Product usage digest to team and investors on a weekly cadence",
    ],
    relatedSolutions: [
      "mvp-to-platform",
      "ai-business-automation",
      "internal-tools-dashboards",
      "application-modernization",
    ],
    relatedCases: [
      "deskchime-team-workflow-automation",
      "dialoncloud-crm-dialer",
    ],
    testimonialId: "T026",
    // Board pick: eugene, ecommerce, logistics, automation.
    proofQuoteIds: ["T003", "T017", "T025", "T002"],
    promo: {
      eyebrow: "Thirty-minute architecture call",
      title: "Which decision is about to cost you a rewrite?",
      body: "Bring the prototype, the roadmap and the deal you are afraid of. One engineer, no deck.",
      ctaLabel: "Book the call",
      ctaHref: BOOKING_URL,
      storageKey: "zs-ind-startups-call-seen",
    },
    proofStrip: {
      title: "Platforms we took from nothing to production.",
      tiles: [
        {
          value: "Resume-first",
          label: "Portfolio and hiring platform",
          copy: "Public case studies and agency careers workflows, live.",
        },
        {
          value: "Team workflow",
          label: "Feedback, goals, follow-ups",
          copy: "Built for our own team first, then opened up.",
        },
        {
          value: "Multi-year",
          label: "Still running and shipping",
          copy: "Not a prototype handed over and abandoned.",
        },
      ],
      note: "All three are our own products — one of them is what our own team runs on.",
    },
    // The artboard's third frame is `shot-dialoncloud-campaigns.png`, which was
    // never exported. `dialoncloud` resolves to the home shot instead, which is
    // the same product and a real screen.
    productShots: {
      title: "Products we designed, built and now run.",
      lede: "Not mockups — three products we built and run ourselves, on the same stack and standards we build client platforms on.",
      slugs: ["folioripple", "deskchime", "dialoncloud"],
    },
    cta: {
      heading: "Decide tenancy, billing and permissions before they decide for you.",
      body: "Bring us the prototype, the roadmap and the deal you are afraid of. In 30 minutes we will tell you which of the three decisions is about to cost you a rewrite, and what it takes to settle it now.",
      primaryLabel: BOOKING_LABEL,
      primaryUrl: BOOKING_URL,
      secondaryLabel: "Estimate a project",
      secondaryUrl: "/estimate",
      trustText: "30 min · free · no commitment",
    },
    faq: [
      {
        q: "We are pre-seed — can we afford this?",
        a: "We work with early-stage teams on focused engagements with defined scope and budget.",
      },
      {
        q: "Can we hire your engineers full-time?",
        a: "We do not operate as a staffing agency. After an engagement ends, any direct arrangement is handled separately.",
      },
      {
        q: "Will the MVP survive scale?",
        a: "Yes — engineered with scale in mind from the start.",
      },
    ],
  },
];

// ────────────────────────────── INSIGHTS ──────────────────────────────

export interface Author {
  slug: string;
  name: string; // real person's full name — drives Person schema + visible byline
  role: string;
  bio: string;
  linkedin?: string;
  photo?: string; // /assets/team/… once headshots are added
  /**
   * true = not yet a real named individual. While true, article pages fall back
   * to Organization authorship (current behavior). Set a real `name` and flip
   * this to false to activate Person JSON-LD + a visible byline — the single
   * biggest E-E-A-T / answer-engine lever. See audit report.
   */
  placeholder?: boolean;
}

/**
 * Article authors. To publish a named human: fill `name`/`bio`/`linkedin`,
 * set `placeholder: false`, and reference the slug from an Insight's `author`.
 * Until then articles attribute to the engineering team (Organization).
 */
export const AUTHORS: Record<string, Author> = {
  "zasya-engineering": {
    slug: "zasya-engineering",
    name: "Zasya Engineering Team",
    role: "Engineering",
    bio: "Written by the engineers building these systems in production at Zasya Solutions.",
    placeholder: true,
  },
  // ── Add real named authors below, e.g.:
  // 'jane-doe': { slug: 'jane-doe', name: 'Jane Doe', role: 'Principal Engineer',
  //   bio: '…', linkedin: 'https://www.linkedin.com/in/…', placeholder: false },
};

export const DEFAULT_AUTHOR_SLUG = "zasya-engineering";

export function getAuthor(slug?: string): Author {
  return (slug && AUTHORS[slug]) || AUTHORS[DEFAULT_AUTHOR_SLUG];
}

const MONTHS: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

/**
 * Convert a human display date to ISO 8601 for schema.org datePublished/
 * dateModified. Passes through values already ISO. Falls back to the raw
 * string if it can't be parsed.
 *
 *   "Apr 22, 2026" / "April 22, 2026" → "2026-04-22"   (day-precision, preferred)
 *   "March 2026"                      → "2026-03-01"   (legacy month-precision:
 *                                                       the day is a fabrication)
 */
export function toIsoDate(display: string): string {
  if (/^\d{4}-\d{2}-\d{2}/.test(display)) return display.slice(0, 10);
  const s = display.trim().toLowerCase();
  const withDay = s.match(/^([a-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (withDay && MONTHS[withDay[1]]) {
    return `${withDay[3]}-${MONTHS[withDay[1]]}-${withDay[2].padStart(2, "0")}`;
  }
  const monthOnly = s.match(/^([a-z]+)\s+(\d{4})$/);
  if (monthOnly && MONTHS[monthOnly[1]])
    return `${monthOnly[2]}-${MONTHS[monthOnly[1]]}-01`;
  return display;
}

// ── Insight taxonomy ────────────────────────────────────────────────────────
// One canonical category axis across both content sources. WordPress category
// names and local insight tags are two separate vocabularies; both map here so
// /insights can filter on a single set of chips.

export type CategorySlug =
  | "ai"
  | "webdev"
  | "seo"
  | "business"
  | "ecommerce"
  | "devops"
  | "modernization"
  | "design";

export interface Category {
  slug: CategorySlug;
  label: string;
}

/** Canonical categories, in chip display order. */
export const CATEGORIES: Category[] = [
  { slug: "ai", label: "AI & Automation" },
  { slug: "webdev", label: "Web Development" },
  { slug: "seo", label: "SEO & Marketing" },
  { slug: "business", label: "Business & Strategy" },
  { slug: "ecommerce", label: "Ecommerce" },
  { slug: "devops", label: "DevOps" },
  { slug: "modernization", label: "Modernization" },
  { slug: "design", label: "UI/UX Design" },
];

export const DEFAULT_CATEGORY: CategorySlug = "business";

/**
 * Resolution order, most specific first. A post carrying several categories
 * resolves to the earliest match here. `business` is a catch-all WordPress
 * applies alongside specific terms (an SEO post and two UX posts are all also
 * tagged Business), so it must lose every tie.
 */
const CATEGORY_PRIORITY: CategorySlug[] = [
  "ai",
  "devops",
  "modernization",
  "ecommerce",
  "design",
  "seo",
  "webdev",
  "business",
];

/**
 * WordPress category name → canonical slug.
 *
 * `Blog` and `Uncategorized` are deliberately absent: WordPress puts `Blog` on
 * 70 of 81 posts as a container, not a category. Mapping it would collapse the
 * whole taxonomy back into one bucket. `Case Study` is also absent — those
 * posts are filtered out of /insights entirely in lib/wp.ts.
 */
export const WP_CATEGORY_MAP: Record<string, CategorySlug> = {
  SaaS: "ai",
  "Website Development": "webdev",
  "Web Design": "webdev",
  "Web Maintenance": "webdev",
  "App Development": "webdev",
  "SEO and digital marketing": "seo",
  "Digital Marketing": "seo",
  Business: "business",
  "IT Management": "business",
  "E-commerce": "ecommerce",
  "UX Design": "design",
  "UI/UX Design": "design",
};

/** Local insight `tag` → canonical slug. */
export const LOCAL_TAG_MAP: Record<string, CategorySlug> = {
  "AI & Automation": "ai",
  Ecommerce: "ecommerce",
  Modernization: "modernization",
  DevOps: "devops",
  "Email Marketing": "seo",
  Logistics: "modernization",
  Product: "webdev",
  Design: "design",
};

/**
 * Per-slug corrections where the WordPress category misdescribes the content.
 * Each is verified by reading the post; overrides win over WP_CATEGORY_MAP.
 *
 * Empty since the 2026-08-28 prune. All four entries it used to hold
 * (ai-agents-for-business, digital-transformation-it-services,
 * what-is-cloud-migration-and-why-it-matters,
 * devops-as-a-service-everything-you-need-to-know) name posts in RETIRED_SLUGS,
 * which never reach `resolveWpCategory` — a correction that can no longer fire
 * reads as live configuration. Kept as an export because the next miscategorized
 * post will need it.
 */
export const INSIGHT_CATEGORY_OVERRIDES: Record<string, CategorySlug> = {};

/**
 * Where a WordPress article sends a reader who wants to act on it.
 *
 * Local insights carry `relatedSolution` in their own record. WordPress posts
 * had it hardcoded to '' in src/lib/wp.ts, so the "Apply this thinking" block
 * never rendered on any of them — including the two articles that bring in more
 * non-brand search traffic than the rest of the site combined. A reader arrived
 * from Google, read, and was handed nothing but the footer.
 *
 * Two kinds of target, because one is not enough to be honest. Nine of the
 * eleven are UX, SEO or web-development pieces with no matching SOLUTION;
 * pointing them at the nearest one would misdescribe both the article and the
 * solution. `service` targets a SERVICES or SERVICE_PILLARS slug instead.
 *
 * Slugs are checked by the related-links verification, not by the type system —
 * a wrong slug renders no block rather than a broken link.
 */
/**
 * The three articles in the /insights mosaic, in order: the lead card, then the
 * two stacked beside it.
 *
 * The mosaic used to be `insights.slice(0, 3)` — whichever three happened to be
 * newest. That is a publishing accident, not an editorial choice, and it is the
 * most valuable space on the page. The grid below stays strictly newest-first;
 * only this selection is curated.
 *
 * Chosen for intent, not recency: the flagship AI guide, the article that
 * actually earns the most non-brand search clicks, and one of the two wedge
 * industries. A slug that no longer resolves is skipped and the newest
 * remaining article fills the slot, so a retired post cannot empty the mosaic.
 */
export const FEATURED_INSIGHTS: string[] = [
  "ai-automation-guide",
  "what-is-ziptie-ai-search-analytics",
  "ecommerce-automation-playbook",
];

export const INSIGHT_TARGETS: Record<string, { solution?: string; service?: string }> = {
  "what-is-ziptie-ai-search-analytics": { solution: "ai-business-automation" },
  "what-is-nativephp-a-detailed-guide-for-beginners-and-developers": { solution: "mvp-to-platform" },
  "a-step-by-step-guide-to-implementing-schema-markup": { service: "technical-seo" },
  "ultimate-guide-to-understanding-the-goal-gradient-effect": { service: "ui-ux-design" },
  "what-is-the-aesthetics-usability-effect": { service: "ui-ux-design" },
  "the-doherty-threshold-to-improve-performance-laws-of-ux": { service: "ui-ux-design" },
  "the-significance-of-the-4-cs-in-ux-design": { service: "ui-ux-design" },
  "how-anecdotes-and-stories-illustrate-the-importance-of-user-experience-design": { service: "ui-ux-design" },
  "9-practical-tools-to-speed-up-and-simplify-web-development": { service: "web-development" },
  "why-do-developers-need-vpn-and-how-can-it-help-with-web-development": { service: "web-development" },
  "how-to-create-an-app-video-creating-app": { service: "video-production" },
};

/**
 * `<title>` for an insight whose headline is too long to be one.
 *
 * The root template appends " — Zasya Solutions" (18 characters), so a headline
 * becomes a 64–111 character title that Google cuts off mid-phrase. The 2026-09
 * SEO audit flagged 26 of them. The H1 keeps the full headline; only the
 * `<title>`, `og:title` and `twitter:title` read from here.
 *
 * Keyed by slug so one map covers local and WordPress posts alike — the REST
 * call in lib/wp.ts does not read Yoast's title field. Keep every value at 42
 * characters or fewer; `scripts/check-titles.mjs` fails a build's output over 60.
 */
export const INSIGHT_SEO_TITLES: Record<string, string> = {
  // Local
  "email-deliverability-before-volume": "Email Deliverability Before You Scale",
  "what-to-require-from-a-backend-team": "What to Require From a Backend Team",
  "laravel-security-practical-rules": "Laravel Security Rules That Get Broken",
  "ai-coding-agents-in-an-existing-codebase": "AI Coding Agents in an Existing Codebase",
  "icon-system-design-guide": "How to Build and Brief an Icon System",
  "rag-vs-fine-tuning": "RAG vs Fine-Tuning: How to Decide",
  "ai-workflows": "AI Workflows That Survive Real Users",
  "legacy-system-risks": "The Real Cost of Legacy Systems",
  "migration-strategies": "Choosing a Legacy Migration Path",
  "automation-flows": "Ecommerce Automation Flows That Pay Off",
  "conversion-optimization": "Conversion Optimization as Engineering",
  "deployment-strategies": "Blue-Green, Canary and Feature Flags",
  "ai-automation-guide": "AI Automation for Business: A Guide",
  "ecommerce-automation-playbook": "The Ecommerce Automation Playbook",
  "klaviyo-email-strategy": "Klaviyo Email Strategy for Ecommerce",
  "logistics-tech-modernization": "Logistics Tech Modernization: EDI to API",
  "mvp-engineering-guide": "Building an MVP Without a Rewrite",
  // WordPress
  "how-anecdotes-and-stories-illustrate-the-importance-of-user-experience-design": "Using Stories in User Experience Design",
  "why-do-developers-need-vpn-and-how-can-it-help-with-web-development": "Why Developers Need a VPN",
  "what-is-nativephp-a-detailed-guide-for-beginners-and-developers": "What Is NativePHP? A Beginner's Guide",
  "ultimate-guide-to-understanding-the-goal-gradient-effect": "The Goal-Gradient Effect in UX Design",
  "9-practical-tools-to-speed-up-and-simplify-web-development": "9 Tools to Speed Up Web Development",
  "the-doherty-threshold-to-improve-performance-laws-of-ux": "The Doherty Threshold: A Law of UX",
  "what-is-ziptie-ai-search-analytics": "What Is ZipTie AI Search Analytics?",
  "a-step-by-step-guide-to-implementing-schema-markup": "How to Implement Schema Markup",
  "the-significance-of-the-4-cs-in-ux-design": "The 4 C’s of UX Design",
  "how-to-create-an-app-video-creating-app": "How to Create a Video Creation App",
};

export const categoryLabel = (slug: CategorySlug): string =>
  CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/**
 * Resolve a WordPress post's canonical category from its raw category names.
 * Called by lib/wp.ts, where the embedded terms are still available.
 */
export function resolveWpCategory(slug: string, names: string[]): CategorySlug {
  const override = INSIGHT_CATEGORY_OVERRIDES[slug];
  if (override) return override;
  const mapped = names
    .map((n) => WP_CATEGORY_MAP[n])
    .filter(Boolean) as CategorySlug[];
  for (const c of CATEGORY_PRIORITY) if (mapped.includes(c)) return c;
  console.warn(
    `[wp] "${slug}" categories ${JSON.stringify(names)} map to nothing — using "${DEFAULT_CATEGORY}". Add it to WP_CATEGORY_MAP or INSIGHT_CATEGORY_OVERRIDES.`,
  );
  return DEFAULT_CATEGORY;
}

export interface Insight {
  slug: string;
  tag: string;
  date: string;
  read: string;
  title: string;
  desc: string;
  relatedSolution: string;
  /** SERVICES or SERVICE_PILLARS slug, used when no solution fits. See INSIGHT_TARGETS. */
  relatedService?: string;
  body: InsightSection[];
  /** Author slug into AUTHORS. Defaults to the engineering team when omitted. */
  author?: string;
  /** ISO 8601 publish date. Derived from `date` via toIsoDate() when omitted. */
  datePublished?: string;
  /** ISO 8601 last-modified date. Optional. */
  dateModified?: string;
  /**
   * Marks WordPress-sourced posts; body is pre-rendered HTML instead of sections.
   * Local insights leave this undefined — never test `=== 'local'`, use
   * insightType() instead.
   */
  source?: "local" | "wordpress";
  /** Sanitized HTML body for WordPress-sourced posts (source === 'wordpress'). */
  html?: string;
  /**
   * Declared format, where it is not the one implied by `source`. Set it on a
   * long-form technical guide; leave it off and insightType() infers as before.
   */
  kind?: InsightType;
  /** Optional lead image URL (WordPress featured media). */
  image?: string;
  /**
   * Alt text for `image`, from the WordPress media library. Absent when the
   * editor never filled it in — cards then render alt="" and let the adjacent
   * title name the link, which is correct for decorative cover art.
   */
  imageAlt?: string;
  /**
   * Canonical category slug. Resolved upstream in lib/wp.ts for WordPress posts
   * (where the raw terms are available); derived from `tag` for local insights.
   * Read it via insightCategory(), which handles both.
   */
  category?: CategorySlug;
}

export interface InsightSection {
  type: "p" | "h2" | "h3" | "blockquote" | "ul" | "ol" | "figure";
  /** Text for the text blocks; the item array for `ul`/`ol`; the caption for `figure`. */
  content: string | string[];
  /**
   * `figure` only. A repo-local path under /public/assets/insights/ — the same
   * reasoning as the team photos: an article image hosted on the WordPress
   * domain breaks the moment this site takes that domain over.
   */
  src?: string;
  /**
   * `figure` only, and not optional in practice. An image carrying no
   * information an article needs does not belong in the article, so there is no
   * decorative case where empty alt would be the right answer.
   */
  alt?: string;
  /** `figure` only. Rendered dimensions; both required for a figure. */
  width?: number;
  height?: number;
}

export type InsightType = "article" | "note" | "guide";

/**
 * Articles come from WordPress; engineering notes are hand-authored locally.
 *
 * `kind` when the record declares one, the `source` rule otherwise.
 *
 * The source rule alone was right while there were two kinds of thing and they
 * happened to line up with where they came from. Guides broke that: a 20,000
 * word security guide authored in the repo would render as an "Engineering
 * note" purely because it is not from WordPress. Provenance is not format, so
 * the format is now stated on records that have one and inferred only for the
 * rest — which keeps all 24 existing entries labeled exactly as before.
 *
 * Note the negative test in the fallback: local insights leave `source`
 * undefined, so `=== 'local'` would classify every one of them as an article.
 *
 * Type is independent of cover art: a WordPress article may have no `image`
 * (what-is-ziptie-ai-search-analytics is one), so never infer type from `image`.
 */
export const insightType = (i: Pick<Insight, "source" | "kind">): InsightType =>
  i.kind ?? (i.source === "wordpress" ? "article" : "note");

/** Canonical category for either content source. */
export function insightCategory(
  i: Pick<Insight, "slug" | "category" | "tag">,
): CategorySlug {
  const override = INSIGHT_CATEGORY_OVERRIDES[i.slug];
  if (override) return override;
  if (i.category) return i.category;
  const mapped = LOCAL_TAG_MAP[i.tag];
  if (mapped) return mapped;
  console.warn(
    `[insights] "${i.slug}" tag "${i.tag}" maps to nothing — using "${DEFAULT_CATEGORY}". Add it to LOCAL_TAG_MAP.`,
  );
  return DEFAULT_CATEGORY;
}

export const INSIGHTS: Insight[] = [
  {
    slug: "email-deliverability-before-volume",
    kind: "guide",
    tag: "Email Marketing",
    date: "Aug 6, 2026",
    datePublished: "2026-08-06",
    dateModified: "2026-08-29",
    read: "7 min",
    title: "Email deliverability: what has to be true before you send volume",
    desc:
      "Inbox placement is not a setting you switch on. What has to be in place before a sending domain carries real volume, and what quietly destroys it.",
    relatedSolution: "email-marketing-automation",
    body: [
      {
        type: "p",
        content:
          "Deliverability is treated as a configuration problem and it is not. It is a reputation that accumulates slowly, can be destroyed in a week, and belongs to a domain rather than to a campaign. Most of the damage we see was done before anyone looked at the content.",
      },
      { type: "h2", content: "The one rule that matters most" },
      {
        type: "p",
        content:
          "Never send cold volume from the domain that carries your business mail. A reputation problem does not politely stay in the outreach mailbox \u2014 it lands on invoices, project threads and password resets, which are the messages you cannot afford to have filtered.",
      },
      {
        type: "p",
        content:
          "Use a separate sending domain, related to the brand but distinct from the primary. Its reputation is independent, and that independence is the entire point of the arrangement.",
      },
      { type: "h2", content: "Before any volume at all" },
      {
        type: "ol",
        content: [
          "A dedicated sending domain, separate from the one carrying business mail.",
          "Sender authentication present and aligned \u2014 not merely present. A signature from a different domain than the visible sender is a partial pass at best, and partial passes are where placement problems hide.",
          "A warm-up period before real volume. A new domain that opens at full send rate is a new domain that opens in the spam folder.",
          "A suppression list that is actually consulted \u2014 every prior unsubscribe and every bounce. Re-sending to a hard bounce is the fastest reputation damage available to you.",
        ],
      },
      { type: "h2", content: "What quietly destroys it" },
      {
        type: "p",
        content:
          "None of these announce themselves. Placement degrades, replies fall, and the campaign gets blamed for the content.",
      },
      {
        type: "ul",
        content: [
          "Links in the first message. A first touch carrying no link is the highest-placement message you can send. The link belongs in a later touch, once a reply or an open has established that a human is on the other end.",
          "Sending to an unverified list. Invalid addresses bounce, bounces compound, and the domain carries the consequence long after the list has been discarded.",
          "One identical template at scale. Identical bodies in volume are a filter signal in their own right, independent of what they say.",
          "Treating anything that is not a yes as noise. An out-of-office is not engagement, and an unsubscribe buried in a sentence of prose still has to be honored \u2014 which means suppressed, not noted.",
        ],
      },
      { type: "h2", content: "A readiness check should be binary, never a percentage" },
      {
        type: "p",
        content:
          "The most useful discipline we run is a gate before any sequence sends its first message: a short list of things that must be true, each one pass or fail, with nothing weighted.",
      },
      {
        type: "p",
        content:
          "Weighting is what makes these checks useless. A campaign is not seventy-eight percent ready. A percentage lets five easy passes bury the one check that actually mattered \u2014 and in practice the one that matters is almost always the last one, whether there is somewhere for the reader to land.",
      },
      {
        type: "p",
        content:
          "The checks worth gating on are ownership (a named person accountable from day one), a defined audience, an actual written sequence, something specific to say, permission to say it, and a destination that exists. Every one of those can be answered yes or no by someone who is not the person who wants to send.",
      },
      { type: "h2", content: "Permission is a separate question from proof" },
      {
        type: "p",
        content:
          "One check deserves singling out, because it is the one nobody builds until it has gone wrong: nothing you send should cite a proof point you do not have permission to use in that form.",
      },
      {
        type: "p",
        content:
          "Describing work and naming the client who paid for it are two different permissions. A sequence that renders identically whether or not the naming was cleared is a sequence that will eventually put a client's name in a cold email. The check belongs in the tooling, not in someone's memory.",
      },
      { type: "h2", content: "What actually does the work" },
      {
        type: "p",
        content:
          "The durable parts of a sending system are unglamorous: a queue with sensible retry behavior, suppression enforced at send time rather than at list-build time, and honest reporting of what was delivered rather than what was dispatched.",
      },
      {
        type: "p",
        content:
          "There is no intelligence in any of that, and it does not need any. Deliverability is an operational discipline \u2014 the same checks, run every time, by something that does not get tired of running them.",
      },
    ],
  },
  {
    slug: "what-to-require-from-a-backend-team",
    kind: "guide",
    tag: "Product",
    date: "Jul 9, 2026",
    datePublished: "2026-07-09",
    dateModified: "2026-08-29",
    read: "8 min",
    title: "What to require from a team building your backend",
    desc:
      "Security is invisible until it fails, which makes it easy to leave out of a build and hard to ask about. The questions to ask before you sign off the work.",
    relatedSolution: "",
    relatedService: "custom-software-development",
    body: [
      {
        type: "p",
        content:
          "This is written for the person commissioning a build rather than writing it. If you are the engineer, the companion guide \u2014 Laravel security: the rules that actually get broken \u2014 is the concrete version of the same subject.",
      },
      {
        type: "p",
        content:
          "The difficulty with backend security is that it is invisible while it is working. Nothing on a demo tells you whether the team building your system has handled it, and by the time it becomes visible the cost is no longer a development cost. So it has to be asked about deliberately, and the questions below are the ones that actually separate teams.",
      },
      { type: "h2", content: "Ask what happens on an error in production" },
      {
        type: "p",
        content:
          "A misconfigured application answers an unexpected error by displaying its own configuration \u2014 database passwords, third-party keys \u2014 to whoever triggered it. Triggering it does not require an attacker; a mistyped URL will do.",
      },
      {
        type: "p",
        content:
          "A team that has considered this will tell you immediately how errors surface in production, where they are logged, and who sees them. Hesitation here is informative.",
      },
      { type: "h2", content: "Ask how one user is prevented from reading another's data" },
      {
        type: "p",
        content:
          "This is the most common serious flaw in real systems, and it is worth understanding why. Checking that someone is logged in is easy and gets done. Checking that this particular logged-in user is allowed to see this particular record is a separate check, and it is the one that gets missed.",
      },
      {
        type: "p",
        content:
          "When it is missed, changing a number in a URL returns somebody else's information. Ask specifically: not \u201cis it behind a login\u201d, but \u201cwhat stops a logged-in customer reading another customer's record\u201d.",
      },
      { type: "h2", content: "Ask where secrets live" },
      {
        type: "p",
        content:
          "Credentials belong in a secrets manager or environment configuration excluded from version control \u2014 never committed alongside the code, and never shared across environments. If a staging system and the live one share encryption keys, access to staging is effectively access to production.",
      },
      { type: "h2", content: "Ask what is reachable that should not be" },
      {
        type: "p",
        content:
          "Development and monitoring tools are enormously useful and routinely left switched on after launch. Some record full request contents \u2014 including passwords and one-time codes \u2014 and serve them over the web. Others allow queued work to be retried or deleted by anyone who finds the page.",
      },
      {
        type: "p",
        content:
          "There should be a post-deployment check confirming those routes are unreachable. Ask whether one exists and whether it runs every time.",
      },
      { type: "h2", content: "Ask about the boring operational things" },
      {
        type: "ul",
        content: [
          "Uploads \u2014 are private files actually private, or merely at an address nobody has guessed?",
          "Logging \u2014 is there a rule against writing passwords, tokens and card numbers into logs? Logs get shipped to third parties and pasted into support tickets.",
          "Rate limiting \u2014 on login, and on anything expensive to run.",
          "Dependencies \u2014 how are third-party packages kept current, and who notices when one has a published vulnerability?",
          "Administrator accounts \u2014 do they carry stronger requirements than ordinary users, given they can read everyone's data?",
        ],
      },
      { type: "h2", content: "Ask what happens when something goes wrong" },
      {
        type: "p",
        content:
          "A team that has thought about incidents can answer three questions without preparing: how would we find out, who is responsible for responding, and what would we be able to reconstruct afterwards from the logs.",
      },
      {
        type: "p",
        content:
          "Nobody expects a rehearsed plan on a small build. The value is in whether the questions have been considered at all, because a team that has considered them has usually also built the things that make the answers possible.",
      },
      { type: "h2", content: "What good looks like" },
      {
        type: "p",
        content:
          "You are not looking for a supplier who claims their system is secure. That claim cannot be verified and should be treated with suspicion. You are looking for one who describes their standard \u2014 what is checked, when, and by whom \u2014 and can show you the checklist rather than describe it.",
      },
      {
        type: "p",
        content:
          "The difference between the two is close to the whole of it. Security in a delivered system is not a feature that was added; it is a set of defaults that were never switched off, and a list somebody ran before every release.",
      },
    ],
  },
  {
    slug: "laravel-security-practical-rules",
    kind: "guide",
    tag: "Design",
    date: "Jun 11, 2026",
    datePublished: "2026-06-11",
    dateModified: "2026-08-29",
    read: "14 min",
    title: "Laravel security: the rules that actually get broken",
    desc:
      "A working checklist for developers shipping Laravel applications — the settings, defaults and habits that decide whether an app leaks.",
    relatedSolution: "",
    relatedService: "web-development",
    body: [
      {
        type: "p",
        content:
          "This is for developers writing Laravel applications. If you are the person buying or commissioning the build rather than writing it, the companion piece \u2014 what to require from a team building your backend \u2014 covers the same ground in terms you can hold a supplier to.",
      },
      {
        type: "p",
        content:
          "Almost nothing below is obscure. These are the rules that get broken under deadline, in a hurry, or by someone who assumed the framework had already handled it.",
      },
      { type: "h2", content: "The short version" },
      {
        type: "p",
        content: "If you remember nothing else from this guide, remember these:",
      },
      {
        type: "ol",
        content: [
          "Debug mode off in production, and no debugging or queue dashboards reachable.",
          "Every route that touches user data has an authorization check \u2014 not merely a login check.",
          "Validate through a form request, then persist only the validated data. Never the whole request.",
          "Never build SQL by concatenating strings.",
          "Use escaped output in templates. Unescaped output only ever with a sanitiser.",
          "Leave CSRF protection and cookie flags on. Nothing about this is temporary.",
          "Hash passwords. Never encrypt them.",
          "Rate limit login and anything expensive.",
          "Private files belong on a private disk, never in the public directory.",
          "Never log passwords, tokens or card numbers.",
        ],
      },
      { type: "h2", content: "Setup, once per project" },
      {
        type: "p",
        content:
          "With debug mode on, any error page shows environment variables \u2014 database passwords, API keys \u2014 to whoever triggered the error. It does not take an attacker to trigger it; it takes a typo in a URL.",
      },
      {
        type: "p",
        content:
          "The application key must be unique per environment. It encrypts sessions and cookies, so if staging and production share one, anyone who can log into staging can forge a production session.",
      },
      {
        type: "p",
        content:
          "Note that the security configuration moved between Laravel 10 and 11 \u2014 middleware, CSRF exceptions and trusted proxies all live somewhere new. Treat that file as sensitive whichever version you are on: a one-line change can switch off protection for the entire application, and it reads as boilerplate in a diff.",
      },
      { type: "h2", content: "Headers, and why each one is there" },
      {
        type: "ul",
        content: [
          "HSTS \u2014 the browser refuses to talk to the site over plain HTTP, so a login page cannot be downgraded.",
          "No-sniff \u2014 stops the browser guessing that an uploaded file is HTML and executing it.",
          "Frame options \u2014 stops the site being loaded in an invisible frame on someone else's page.",
          "Referrer policy \u2014 stops URLs, which may contain tokens, leaking to third-party scripts.",
        ],
      },
      { type: "h2", content: "Keep debugging tools out of production" },
      {
        type: "p",
        content:
          "Request-recording tools capture request bodies \u2014 including passwords and one-time codes \u2014 and serve them over HTTP. Queue dashboards let anyone retry or delete jobs. After every deploy, confirm that those routes, the environment file and the version-control directory all return 403 or 404. This is a thirty-second check that has caught real incidents.",
      },
      { type: "h2", content: "Authentication" },
      {
        type: "p",
        content:
          "Never encrypt a password, and never use a fast general-purpose hash for one. Encryption can be reversed \u2014 that is the entire problem. Use the framework's password hashing.",
      },
      {
        type: "p",
        content:
          "Define the password policy once. If signup, reset and admin-create each carry their own rules, the weakest of them is your real policy.",
      },
      {
        type: "p",
        content:
          "Regenerate the session on login. The framework's own attempt helper does this for you, but a custom login \u2014 a magic link, an SSO callback, impersonation \u2014 must do it explicitly. Without it, a session identifier an attacker planted before login stays valid afterwards, as that user.",
      },
      {
        type: "p",
        content:
          "Rate limit login on two axes, not one: per-IP alone is defeated by rotating proxies, and per-account alone lets one attacker work through many accounts.",
      },
      {
        type: "p",
        content:
          "Do not leak which accounts exist. One generic message for a wrong address and a wrong password; password reset always says that if the address exists, a link has been sent. Otherwise the login form becomes a tool for enumerating your users.",
      },
      {
        type: "p",
        content:
          "Administrators need more: a separate guard, two-factor authentication, and a shorter session lifetime. An admin account can read every user's data, and a password alone is not proportionate protection for that.",
      },
      { type: "h2", content: "Authorization is not authentication" },
      {
        type: "p",
        content:
          "This is the single most common real-world hole. A route checks that someone is logged in, and never checks that this particular user may see this particular record. Changing an identifier in the URL then returns somebody else's data.",
      },
      {
        type: "p",
        content:
          "Every route that reads or writes user-owned data needs an explicit ownership or permission check, expressed in one place rather than repeated inline where one copy will eventually be missed.",
      },
      { type: "h2", content: "Input, output and storage" },
      {
        type: "ul",
        content: [
          "Validate with a form request and persist only the validated result. Passing the entire request into a model is how fields nobody intended to expose get written.",
          "Use the query builder or parameter binding. Concatenated SQL is the oldest vulnerability there is and it still ships.",
          "Escape template output by default; unescaped output only through a sanitiser, never on user-supplied content.",
          "Private files go on a private disk with access mediated by the application. A file in the public directory is public, whatever the filename.",
          "Never log secrets. Logs get shipped to third-party services, opened in support tickets and pasted into chat.",
        ],
      },
      { type: "h2", content: "Before release" },
      {
        type: "p",
        content:
          "A short pre-release pass catches most of what matters: debug off, dashboards unreachable, headers present, every data route authorization-checked, rate limits on login and anything expensive, no secrets in logs, private files on a private disk, and dependencies updated.",
      },
      {
        type: "p",
        content:
          "None of this is exotic. It is a list, run every time, by someone whose job it is to run it \u2014 which is the actual difference between an application that holds up and one that does not.",
      },
    ],
  },
  {
    slug: "ai-coding-agents-in-an-existing-codebase",
    kind: "guide",
    tag: "AI & Automation",
    date: "Sep 3, 2026",
    datePublished: "2026-09-03",
    dateModified: "2026-08-29",
    read: "12 min",
    title: "Running AI coding agents in an existing codebase",
    desc:
      "The practices that decide whether an AI coding agent speeds a team up or quietly generates a month of debugging. Mostly about the repository.",
    relatedSolution: "",
    relatedService: "ai-automation",
    body: [
      {
        type: "p",
        content:
          "Most teams adopting AI coding agents start with prompting and are disappointed. The leverage is not there. It is in how the repository is set up, how work is scoped, and what counts as evidence that something is done — and those are engineering decisions, not phrasing.",
      },
      {
        type: "p",
        content:
          "This is the standard we hold our own delivery to, written for an engineering lead introducing agents into a codebase that already exists and already has users.",
      },
      { type: "h2", content: "Start from an accurate mental model" },
      {
        type: "p",
        content:
          "An AI coding agent is fast, literal, widely read, and systematically overconfident. It is not a junior engineer — a junior asks when lost, forgets less, and learns permanently. Treating it as one is the root of most bad outcomes, because it invites exactly the kind of trust the tool cannot support.",
      },
      {
        type: "p",
        content:
          "Three consequences follow, and everything else in this guide is downstream of them.",
      },
      {
        type: "ul",
        content: [
          "Fluency is not competence. A wrong answer arrives in the same tone as a right one, with the same formatting and the same air of authority. \u201cIt sounded sure\u201d is not evidence.",
          "Context is the product. Output quality is dominated by what the agent can see, not by how well the request is phrased. An agent that has read the calling code, the tests and the configuration produces a different class of work.",
          "Verification cannot be delegated to the thing being verified. An agent asked whether it did the job correctly will usually say yes. The check has to come from outside its own judgment.",
        ],
      },
      {
        type: "p",
        content:
          "And the goal is not speed. An agent can generate a week of code in an hour and a month of debugging alongside it. What matters is throughput of work that ships and stays shipped.",
      },
      { type: "h2", content: "Most of the work is preparing the repository" },
      {
        type: "p",
        content:
          "A repository set up well makes every future session better. One set up badly makes every session start from zero. This is where the time goes, and it is a one-off cost against a permanent gain.",
      },
      {
        type: "ol",
        content: [
          "Keep a single agent instruction file, checked in. Versioned, reviewed, shared \u2014 one file, one source of truth. It holds the exact build and test commands, a one-line directory map only where the structure is non-obvious, conventions a reader could not infer from the code, and the hard prohibitions: protected branches, files never to touch, actions that require a human.",
          "Write instructions as testable imperatives. \u201cWrite clean code\u201d is unenforceable. \u201cRun the test command before reporting done, and paste the output\u201d is enforceable. A rule that cannot be checked will not be followed \u2014 by people either.",
          "Encode conventions in tooling rather than prose. A linter, formatter, type checker or CI gate teaches through immediate feedback. A paragraph in a document does not, and it drifts until it is actively misleading.",
          "Make the fast feedback loop genuinely fast. Agents iterate against whatever signal exists, so a forty-minute test suite means the agent guesses instead of checking. Build a subset that runs in seconds and say so in the instruction file.",
          "Keep secrets out of reach. Assume anything in the working tree may end up in a prompt, a log, or a support ticket.",
          "Give the agent a scratch directory, ignored by version control. Without one, exploratory scripts and intermediate files land in your source tree and then in your diff.",
        ],
      },
      {
        type: "p",
        content:
          "What to leave out of the instruction file matters as much: anything the code already states clearly, aspirational standards nobody follows, and long prose. Every token spent describing the repository is a token not spent on the task.",
      },
      { type: "h2", content: "Scope deliberately, because agents expand scope by default" },
      {
        type: "p",
        content:
          "Left alone, an agent tidies adjacent code, renames things, and improves whatever it passes. Naming the boundary in advance is far cheaper than reviewing the overreach afterwards.",
      },
      {
        type: "ul",
        content: [
          "One task, one deliverable. \u201cFix the bug, refactor the module and add caching\u201d yields three mediocre attempts.",
          "Separate diagnosis from implementation. Ask why first, read the answer, then decide whether and how to fix. An agent that diagnoses and fixes in one motion has already committed to its first theory.",
          "State acceptance criteria up front \u2014 what must be true, which tests must pass, what must not change. Without them the agent invents its own definition of done, and it is more generous than yours.",
          "Say what is out of scope, explicitly.",
          "Distinguish blocking from non-blocking unknowns. Blocking means proceeding on any assumption would be unsafe or would waste the work if wrong. Everything else: state the assumption and continue.",
        ],
      },
      { type: "h2", content: "Match the tool to the task" },
      {
        type: "p",
        content:
          "Agents are well suited to boilerplate, test scaffolding, mechanical refactors, exploring an unfamiliar API, searching a large codebase, first-draft documentation, and reading logs and stack traces.",
      },
      {
        type: "p",
        content:
          "They are poorly suited to novel architecture, decisions with irreversible consequences, and anything where the right answer depends on context that lives in someone's head or in a meeting rather than in the repository. Knowing which side of that line a task sits on is most of the skill.",
      },
      { type: "h2", content: "The working loop" },
      {
        type: "p",
        content:
          "A predictable cycle. Skipping stages is what produces the \u201cit wrote a thousand lines of garbage\u201d experience that puts teams off entirely.",
      },
      {
        type: "ol",
        content: [
          "Explore before planning. Have the agent read the relevant code and report what it found, with file and line references, before proposing anything. Misunderstandings surface while they are still cheap.",
          "Get the plan in writing, and actually read it. This is where a wrong approach costs one paragraph instead of one pull request. Skimming the plan and then carefully reviewing six hundred lines is the expensive order to do it in.",
          "Confirm the intent before implementation begins.",
          "Implement in reviewable steps rather than one long run.",
          "Verify from outside the agent \u2014 a test that runs, a type check, output someone reads.",
        ],
      },
      {
        type: "p",
        content:
          "The pattern underneath is that every stage produces something a human can inspect before the next stage multiplies it.",
      },
      { type: "h2", content: "Evidence, not assurances" },
      {
        type: "p",
        content:
          "\u201cDone\u201d should mean a command was run and its output is visible, not that the agent believes the work is complete. This single rule removes most of the failure modes people attribute to the model.",
      },
      {
        type: "p",
        content:
          "The same applies to review. Code from an agent is reviewed as code, by a person who is accountable for it. Volume is not a reason to review less carefully; it is the reason review matters more. Nobody gets to say the agent wrote it.",
      },
      { type: "h2", content: "The anti-patterns worth naming" },
      {
        type: "ul",
        content: [
          "Accepting a diff nobody has read, because the tests passed.",
          "Asking the agent whether its own work is correct, and treating the answer as verification.",
          "Prompting harder instead of fixing the repository \u2014 rewording a request that fails because the agent cannot see the relevant code.",
          "Letting one session run for hours without an inspectable checkpoint.",
          "Measuring adoption in lines generated rather than in work that shipped and stayed shipped.",
        ],
      },
      { type: "h2", content: "How to adopt it" },
      {
        type: "p",
        content:
          "Start with the repository, not the tooling. Get the instruction file, the fast test subset and the scratch directory in place, then use agents on well-bounded, low-risk work \u2014 tests, boilerplate, mechanical refactors \u2014 while the team builds a feel for where the tool is reliable.",
      },
      {
        type: "p",
        content:
          "Expand scope as the verification story gets stronger, never ahead of it. A team that can prove what an agent did is a team that can safely let it do more.",
      },
    ],
  },
  {
    slug: "icon-system-design-guide",
    kind: "guide",
    tag: "Design",
    date: "May 19, 2026",
    datePublished: "2026-05-19",
    dateModified: "2026-08-29",
    read: "9 min",
    title: "How an icon system is built, and how to brief one",
    desc:
      "Most icon sets fail as a set, not as drawings. What holds a family together, and the decisions that matter before anyone draws.",
    relatedSolution: "",
    relatedService: "graphic-design",
    body: [
      {
        type: "p",
        content:
          "An icon set is easy to commission and hard to get right. The individual drawings are rarely the problem. What goes wrong is that twenty icons drawn well separately do not read as one family when you put them on a page — and by then the work is done and the inconsistency is structural.",
      },
      {
        type: "p",
        content:
          "This is how we approach an icon system, written for whoever has to brief one rather than for whoever draws it.",
      },
      { type: "h2", content: "Decide the style before the set, not during it" },
      {
        type: "p",
        content:
          "The first real decision is the treatment: minimal outline, solid fill, a hybrid of line and fill, or something with depth and dimension. It sounds like taste. It is not — it determines how small the icon can go before it stops reading, how it behaves on a colored background, and how much work every future addition costs.",
      },
      {
        type: "p",
        content:
          "So it gets settled first, on a handful of the hardest icons in the set rather than the easiest ones. If a treatment survives the most abstract concept you have to represent, it will survive the rest. Choosing it on the simple ones is how sets end up with three icons that had to break the rules.",
      },
      { type: "h2", content: "What actually makes a set look like a set" },
      {
        type: "p",
        content:
          "Consistency is not sameness of subject — a shield, a leaf and a warranty badge have nothing visually in common. It comes from a few properties held constant across all of them:",
      },
      {
        type: "ul",
        content: [
          "Visual weight — the amount of ink each icon puts on the page, matched by eye rather than by measurement",
          "Silhouette and level of detail — one icon carrying twice the detail of its neighbors breaks the family even when it is the better drawing",
          "Shared construction logic — the same corner radii, stroke behavior and internal spacing, so unrelated subjects are still built the same way",
          "Optical alignment — a circle and a square of identical dimensions do not look the same size, and the fix is judgment, not geometry",
          "A controlled palette — a small, brand-aligned set of colors applied the same way every time",
        ],
      },
      {
        type: "p",
        content:
          "The last point about optical alignment is where strict grids stop helping. A grid gets a set most of the way and then has to be overridden, because the eye is the thing being designed for. A system that never breaks its own grid usually looks slightly wrong and nobody can say why.",
      },
      { type: "h2", content: "Icons that carry information, not decoration" },
      {
        type: "p",
        content:
          "The hardest briefs are the ones where each icon has to carry a specific technical claim — a material property, a resistance rating, a guarantee. Those are not naturally visual ideas, and the temptation is to solve each one in isolation. That is what produces a set that works icon by icon and falls apart as a page.",
      },
      {
        type: "p",
        content:
          "The approach that holds up is a recognizable central symbol for the claim itself, sitting in a shared supporting field — a consistent frame that all of them occupy. The claims stay individually legible, and the shared container does the work of making them a family. Color can then differentiate without fragmenting, because the structure is already doing the unifying.",
      },
      {
        type: "p",
        content:
          "The point of this is scanability. A page of technical benefits is dense and easy to skip; a coherent icon system turns it into something a reader can move through quickly and still absorb.",
      },
      { type: "h2", content: "Extending a brand rather than decorating it" },
      {
        type: "p",
        content:
          "Supporting graphics fail when they read as generic artwork that happens to sit near a logo. The ones that work inherit something specific from the identity — the same rounding, the same line quality, motifs drawn from the product itself — and then work at a much smaller scale than the hero illustration they came from.",
      },
      {
        type: "p",
        content:
          "That scale difference is the constraint people underestimate. A motif that carries a packaging front at full size often loses its identity entirely at icon size, and the version that survives is usually a deliberate redraw rather than a reduction.",
      },
      { type: "h2", content: "Prepare for where the assets actually go" },
      {
        type: "p",
        content:
          "An icon pack that is only a master artboard is unfinished. What makes it usable is the boring part: individual assets separated out, consistent export sizing, scalable artwork for screen use, high-resolution versions where something will be printed, and a naming scheme a developer can predict.",
      },
      {
        type: "p",
        content:
          "If this step is skipped, every future use of the set costs design time — which is how a one-off icon project quietly becomes an ongoing dependency.",
      },
      { type: "h2", content: "What to ask for" },
      {
        type: "p",
        content:
          "If you are briefing this work, these are the questions that change the outcome:",
      },
      {
        type: "ol",
        content: [
          "Which are the hardest concepts in the set, and can I see the style direction tested on those first?",
          "What stays constant across every icon — weight, detail, construction, palette?",
          "How does this behave at the smallest size it will really be used at, and on a colored background?",
          "What happens when we need to add a tenth icon next year — is the logic written down, or is it in someone's head?",
          "What am I receiving: a sheet, or separated and named assets ready to be used?",
        ],
      },
      {
        type: "p",
        content:
          "The last two matter most and get asked least. An icon system is only a system if someone else can extend it without you.",
      },
    ],
  },
  {
    slug: "rag-vs-fine-tuning",
    tag: "AI & Automation",
    date: "Mar 24, 2026",
    datePublished: "2026-03-24",
    read: "9 min",
    title: "RAG vs fine-tuning: a practical decision framework",
    desc: "When retrieval wins, when fine-tuning wins, and the hybrid approach most production systems actually need.",
    relatedSolution: "ai-business-automation",
    body: [
      {
        type: "p",
        content:
          "Most teams reach for fine-tuning the moment a base model underperforms on their domain. That instinct is almost always wrong. Fine-tuning is expensive to maintain, hard to debug, and quickly goes stale when your data changes. Before you touch model weights, ask whether a well-designed retrieval layer solves the problem first.",
      },
      { type: "h2", content: "When RAG wins" },
      {
        type: "p",
        content:
          "Retrieval-Augmented Generation is the right tool when the information you need is dynamic, document-based, or larger than what fits in a context window. If your knowledge base changes more than once a month — new policies, updated products, evolving documentation — RAG is almost always the better investment. You update your index, not your model.",
      },
      {
        type: "ul",
        content: [
          "Knowledge base changes frequently",
          "Source attribution matters (citations reduce hallucination risk)",
          "You need to scope answers to a defined document corpus",
          "Latency budget allows one retrieval hop",
        ],
      },
      { type: "h2", content: "When fine-tuning wins" },
      {
        type: "p",
        content:
          "Fine-tuning earns its cost when you need a consistent output format the base model does not produce naturally — structured JSON from unstructured input, a specific tone of voice, or a domain vocabulary the base model consistently gets wrong. The key test: can you write a precise eval set that measures exactly what you need? If not, fine-tuning will underdeliver.",
      },
      {
        type: "ul",
        content: [
          "Output format must be precise and stable (structured extraction, classification)",
          "Domain vocabulary is highly specialized and the base model consistently misuses it",
          "You have 1,000+ high-quality labeled examples",
          "The task is closed — not dependent on external knowledge",
        ],
      },
      {
        type: "h2",
        content: "The hybrid approach most production systems actually use",
      },
      {
        type: "p",
        content:
          "The majority of production AI systems we build use RAG for knowledge retrieval and a lightly prompted (not fine-tuned) base model for synthesis. Where output formatting is critical, we add a thin instruction layer or use structured outputs via the API — no weight updates required. Fine-tuning is reserved for the cases where nothing else works.",
      },
      {
        type: "blockquote",
        content:
          "Choose the approach that lets you ship and measure fastest. Optimize the choice once you have real evaluation numbers.",
      },
      { type: "h3", content: "Framework for the decision" },
      {
        type: "ul",
        content: [
          "Build the eval set first — 50 representative examples with ground truth",
          "Run the base model cold. Score it. Many teams skip this and it is a mistake.",
          "Add a retrieval layer if the gap is knowledge-based",
          "Add fine-tuning only if the gap persists after good retrieval and prompting",
          "Revisit quarterly — the frontier model landscape moves fast",
        ],
      },
    ],
  },
  {
    slug: "ai-workflows",
    tag: "AI & Automation",
    date: "Feb 17, 2026",
    datePublished: "2026-02-17",
    read: "7 min",
    title: "Designing AI workflows that survive real users",
    desc: "Orchestration, evals, and the ops discipline that separates demos from production systems.",
    relatedSolution: "ai-business-automation",
    body: [
      {
        type: "p",
        content:
          "AI demos are easy. AI workflows that work for real users — at scale, under adversarial input, across edge cases nobody modelled — are an entirely different engineering discipline. The gap between demo and production is where most AI projects fail, and it is almost never a model quality problem.",
      },
      { type: "h2", content: "The eval harness comes first" },
      {
        type: "p",
        content:
          "Every AI workflow we build starts with the evaluation harness, not the model. Before writing a single prompt, we define what correct looks like: a set of representative inputs, expected outputs, and a scoring function. This sounds obvious. Most teams skip it, build around a model they like, and discover the problem six months into production when something quietly breaks.",
      },
      { type: "h2", content: "Orchestration patterns that hold up" },
      {
        type: "p",
        content:
          "Single-model, single-prompt pipelines break under production load. Robust AI workflows use orchestration — routing inputs to different models or sub-pipelines based on complexity, confidence, or type. A classification step at the top of the pipeline routes simple requests to a cheaper model and complex ones to a more capable one. Latency drops. Cost drops. Quality holds.",
      },
      {
        type: "ul",
        content: [
          "Route by confidence — low-confidence outputs go to human review, not the user",
          "Use structured outputs to make parsing deterministic",
          "Instrument every step, not just the final output",
          "Design the fallback path before the happy path",
        ],
      },
      { type: "h2", content: "The ops discipline that is always missing" },
      {
        type: "p",
        content:
          "Production AI workflows need the same operational discipline as any other service: alerting on failure rates, logging inputs and outputs for debugging, cost monitoring per request, and a rollback path when a model update breaks evals. Most teams add these after something goes wrong. Add them before launch.",
      },
      {
        type: "blockquote",
        content:
          "The best AI systems are boring in production. No surprises means the instrumentation is working.",
      },
      { type: "h3", content: "Checklist before you ship an AI workflow" },
      {
        type: "ul",
        content: [
          "Eval set exists with >50 representative cases",
          "Failure modes are enumerated and handled explicitly",
          "Human-in-the-loop queue exists for low-confidence outputs",
          "Cost per successful output is measured and acceptable",
          "Rollback path tested — what happens if the model endpoint is unavailable?",
        ],
      },
    ],
  },
  {
    slug: "legacy-system-risks",
    tag: "Modernization",
    date: "Jan 27, 2026",
    datePublished: "2026-01-27",
    read: "11 min",
    title: "The real cost of legacy systems (and how to measure it)",
    desc: "A rigorous framework for quantifying legacy drag — not just on IT, but on every function it touches.",
    relatedSolution: "application-modernization",
    body: [
      {
        type: "p",
        content:
          "Most organizations undercount the cost of legacy systems by an order of magnitude. They measure the IT budget — licenses, hosting, maintenance contracts — and stop there. The real cost is elsewhere: in the engineers who cannot ship new features because the old system is in the way, the ops team manually reconciling data between systems that should talk, and the revenue opportunities that never get built because the platform cannot support them.",
      },
      { type: "h2", content: "The four cost categories to measure" },
      {
        type: "p",
        content:
          "A rigorous legacy cost audit covers four categories. Most organizations have numbers for the first. Almost none have instrumented the other three.",
      },
      {
        type: "ul",
        content: [
          "Direct IT cost — licenses, hosting, break-fix maintenance, vendor contracts",
          "Engineering drag — sprint velocity lost to working around legacy constraints, incident time, manual deployments",
          "Operational burden — manual work created by integration gaps, reconciliation, workarounds",
          "Revenue ceiling — features not built, markets not entered, integrations not completed because the platform cannot support them",
        ],
      },
      { type: "h2", content: "Measuring engineering drag" },
      {
        type: "p",
        content:
          "The most tractable number to measure is engineering time lost to legacy systems. Run a two-week diary study with your engineering team: every ticket that involves a legacy system constraint gets tagged. At the end of two weeks, calculate the percentage of engineering capacity consumed by working around the old system rather than building new value. Most organizations are surprised by how high this number is.",
      },
      {
        type: "blockquote",
        content:
          "Legacy drag is not an IT problem — it is a growth ceiling that only looks like an IT cost on the surface.",
      },
      { type: "h2", content: "Building the business case" },
      {
        type: "p",
        content:
          "The business case for modernization is built from these four numbers, discounted appropriately. Direct savings are certain and near-term. Engineering drag savings take 3–6 months to materialize as the team recovers velocity. Revenue ceiling removal is the hardest to quantify but often the largest number. Present all four with confidence ranges, not false precision.",
      },
      { type: "h3", content: "Common mistakes in legacy cost assessments" },
      {
        type: "ul",
        content: [
          "Counting only IT budget line items — ignores the operations, support and rework cost carried by other teams",
          "Using fully-loaded engineer cost without accounting for opportunity cost",
          "Not measuring ops burden separately from IT cost",
          "Treating modernization as cost-neutral when velocity recovery alone often covers the investment",
        ],
      },
    ],
  },
  {
    slug: "migration-strategies",
    tag: "Modernization",
    date: "Dec 9, 2025",
    datePublished: "2025-12-09",
    read: "8 min",
    title:
      "Strangler fig, rewrite, or lift-and-shift: choosing a migration path",
    desc: "The decision criteria we use with clients, with two illustrative case studies.",
    relatedSolution: "application-modernization",
    body: [
      {
        type: "p",
        content:
          "The choice of migration strategy is the highest-leverage decision in a modernization program. Get it right and the project proceeds with manageable risk and visible progress. Get it wrong and you either end up mid-rewrite with a broken system and no rollback, or with a modernized infrastructure that has all the same business logic problems as the original.",
      },
      { type: "h2", content: "Strangler fig: the default for live systems" },
      {
        type: "p",
        content:
          "The strangler fig pattern — replacing the legacy system incrementally, one domain at a time, while it continues to run — is the right default for systems that are in production and cannot afford downtime. Each slice of new functionality is built in the modern stack, traffic is routed to it, and the corresponding legacy code is retired. The legacy system shrinks over time until it is gone.",
      },
      {
        type: "ul",
        content: [
          "Works alongside a live legacy system — no big-bang cutover",
          "Each slice can be validated independently before the next begins",
          "Rollback is always one routing rule away",
          "Slower than a rewrite — typically 18–36 months for a large system",
        ],
      },
      { type: "h2", content: "Full rewrite: rare but sometimes correct" },
      {
        type: "p",
        content:
          "Full rewrites are appropriate when the legacy codebase is so deeply broken that incremental extraction is more expensive than starting clean — and when you can afford a period of parallel running or a hard cutover. The failure mode of rewrites is underestimating scope and ending up with two half-working systems. We recommend rewrites only when: the legacy system has no clean domain boundaries to extract from, the business logic is thoroughly documented, and the team has headcount to run both in parallel.",
      },
      {
        type: "h2",
        content: "Lift-and-shift: for infrastructure, not for code",
      },
      {
        type: "p",
        content:
          "Lift-and-shift — moving the application as-is to a new hosting environment — is the right choice for infrastructure modernization (on-premise to cloud) where the code is sound but the hosting is the problem. It is almost never the right choice for application modernization. You inherit the same constraints in a new environment and pay twice.",
      },
      {
        type: "blockquote",
        content:
          "The strangler fig is boring by design. That is the point — boring migration, working system throughout.",
      },
      { type: "h3", content: "Decision criteria at a glance" },
      {
        type: "ul",
        content: [
          "System is live and cannot have downtime → strangler fig",
          "Business logic is well-documented and codebase has no extractable domains → rewrite",
          "Infrastructure is the problem, not the code → lift-and-shift",
          "Timeline is under 6 months → reconsider scope, not strategy",
        ],
      },
    ],
  },
  {
    slug: "automation-flows",
    tag: "Ecommerce",
    date: "Nov 18, 2025",
    datePublished: "2025-11-18",
    read: "6 min",
    title: "Ten ecommerce automation flows that pay for themselves",
    desc: "Specific, measurable automations — ranked by ROI — that most ecommerce teams leave on the table.",
    relatedSolution: "ecommerce-operations-automation",
    body: [
      {
        type: "p",
        content:
          "Most ecommerce teams automate the obvious things first — order confirmation emails, shipping notifications, basic abandoned cart. The high-ROI automations are less visible: they live in operations, exception handling, and the data flows between systems that nobody has mapped. These are the ones that pay for themselves in weeks, not months.",
      },
      { type: "h2", content: "The highest-ROI automation flows, ranked" },
      {
        type: "ul",
        content: [
          "Inventory threshold alerts with automated reorder triggers — prevents stockouts without manual monitoring",
          "Failed payment recovery — retries timed to the decline reason, so soft declines are retried and hard declines are not",
          "Post-purchase review and UGC request sequences — zero-touch social proof generation",
          "Return initiated → exchange offer flow — converts refunds to exchanges, improving margin",
          "Carrier exception detection and customer notification — proactive issue resolution before the customer asks",
          "Wholesale order processing with credit limit enforcement — removes ops bottleneck from B2B sales",
          "Low-inventory product page suppression — prevents orders on out-of-stock items without manual publishing changes",
          "Subscription churn prediction with save offers — catches at-risk customers before they cancel",
          "New product launch notification to relevant segment — higher open rate than broadcast",
          "Multi-location inventory rebalancing alerts — reduces fulfillment delays across warehouses",
        ],
      },
      { type: "h2", content: "How to prioritize your automation roadmap" },
      {
        type: "p",
        content:
          "Rank each candidate automation by: weekly hours currently spent on the manual version, error rate of the manual process, and revenue impact of errors. The automations that score high on all three — high manual burden, error-prone, and revenue-impacting — should be first. Most teams prioritize by what is technically easiest, which is the wrong order.",
      },
      {
        type: "blockquote",
        content:
          "The best ecommerce automations are the ones the ops team stops noticing — because they just work, every time.",
      },
      { type: "h3", content: "What to measure after automation" },
      {
        type: "ul",
        content: [
          "Hours per week eliminated (track for 30 days post-launch)",
          "Error rate before vs after",
          "Revenue directly attributed (recovery sequences, upsell flows)",
          "Exception volume routed to human vs handled automatically",
        ],
      },
    ],
  },
  {
    slug: "conversion-optimization",
    tag: "Ecommerce",
    date: "Oct 21, 2025",
    datePublished: "2025-10-21",
    read: "9 min",
    title: "Conversion optimization as an engineering practice",
    desc: "Why treating CRO as experimentation-on-production is the only approach that compounds.",
    relatedSolution: "ecommerce-operations-automation",
    body: [
      {
        type: "p",
        content:
          "Most CRO programs fail because they are run as marketing initiatives rather than engineering practices. A landing page test here, a button color change there — each experiment is isolated, the results are not generalized, and the team starts over the following quarter with no accumulated knowledge. CRO that compounds over time looks different: it is instrumented, systematic, and treated as a production engineering discipline.",
      },
      { type: "h2", content: "The instrumentation layer comes first" },
      {
        type: "p",
        content:
          "Before running a single experiment, you need to know what you are measuring and trust that the measurement is accurate. That means: reliable server-side event tracking (not client-side only), a consistent session definition, funnel visibility from entry to order, and a statistical significance calculator the whole team uses. Most teams skip this setup and end up with contradictory results they cannot explain.",
      },
      { type: "h2", content: "What compounds and what does not" },
      {
        type: "p",
        content:
          'The experiments that compound are those that teach you something about your customer that generalizes — the insight survives the specific test. "Adding urgency to the cart page increased conversion by 12%" does not compound. "Customers who see inventory-scarcity signals convert at higher rates, and this effect is stronger for repeat purchasers" does compound — it changes how you design the next three features.',
      },
      {
        type: "ul",
        content: [
          "Document the hypothesis, not just the result — what did you believe before, and did the data confirm it?",
          "Run experiments until you understand why, not just whether",
          "Build a shared insight library — the company asset is the knowledge, not the individual experiment",
          "Generalize to product decisions — a CRO insight that does not change a roadmap decision was a waste of time",
        ],
      },
      { type: "h2", content: "Engineering CRO infrastructure" },
      {
        type: "p",
        content:
          "At scale, CRO requires engineering infrastructure: a feature flag system that supports percentage rollouts, server-side rendering that does not flicker, a consistent user identifier across sessions, and a data pipeline that can join experiment assignment to revenue outcomes. These are not nice-to-haves — without them, your results are unreliable.",
      },
      {
        type: "blockquote",
        content:
          "CRO is not a growth hack. It is a measurement practice. Build the measurement capability first.",
      },
    ],
  },
  {
    slug: "ci-cd-pipelines",
    tag: "DevOps",
    date: "Sep 16, 2025",
    datePublished: "2025-09-16",
    read: "10 min",
    title: "CI/CD pipelines for teams of 5–50",
    desc: "A reference architecture, plus the trade-offs that matter as you scale past each team-size threshold.",
    relatedSolution: "application-modernization",
    body: [
      {
        type: "p",
        content:
          "CI/CD pipeline design is not a one-size-fits-all problem. The right architecture for a 5-person team shipping a monolith is different from the right architecture for a 50-person team shipping 12 microservices. The mistake most teams make is copying the pipeline architecture of a company 10× their size, then maintaining infrastructure complexity that does not match their actual needs.",
      },
      { type: "h2", content: "The 5–15 person reference architecture" },
      {
        type: "p",
        content:
          "At this team size, simplicity is the priority. A single repository, a single pipeline, and a deployment target that the whole team understands. GitHub Actions or GitLab CI with a linear: test → build → deploy to staging → deploy to production. Manual approval gates for production are fine at this scale. The risk of over-engineering is higher than the risk of under-engineering.",
      },
      {
        type: "ul",
        content: [
          "Single pipeline, linear stages",
          "Automated test on every PR — unit + integration",
          "Staging environment for every main branch merge",
          "Manual approval gate for production deployment",
          "Deployment takes < 10 minutes end-to-end",
        ],
      },
      { type: "h2", content: "The 15–50 person threshold" },
      {
        type: "p",
        content:
          "At this size, the monolith pipeline starts to slow the team: too many unrelated test failures blocking deployment, shared environments causing conflicts, deployment time stretching past 20 minutes. The right response is not microservices — it is better pipeline design. Per-service pipelines, parallel test execution, ephemeral preview environments, and automated deployment to staging with human gate only for production.",
      },
      {
        type: "ul",
        content: [
          "Per-service or per-domain pipelines with independent deployment",
          "Parallel test execution — integration tests should not block unit test feedback",
          "Ephemeral preview environments per pull request",
          "Feature flags for progressive rollout — not all-or-nothing production deploys",
          "Observability from deployment: deployment markers in Datadog/Grafana to correlate deploys with incidents",
        ],
      },
      { type: "h2", content: "The trade-offs that actually matter" },
      {
        type: "p",
        content:
          "Speed vs reliability is the perennial trade-off. Faster pipelines mean faster feedback and less context-switching. Reliable pipelines mean fewer false failures and more trust in the green signal. The right balance: test fast (< 5 min for unit), test thoroughly (integration tests in parallel), and make the pipeline signal trustworthy — a passing pipeline should mean something deployable.",
      },
      {
        type: "blockquote",
        content:
          "A CI/CD pipeline the team does not trust is worse than no pipeline at all. Green must mean green.",
      },
      { type: "h3", content: "Common mistakes at each threshold" },
      {
        type: "ul",
        content: [
          "5–15 person: Over-engineering the pipeline before the codebase warrants it",
          "15–50 person: Moving to microservices to fix a pipeline problem (wrong layer)",
          "50+ person: Not investing in platform engineering to standardize pipeline patterns across teams",
        ],
      },
    ],
  },
  {
    slug: "deployment-strategies",
    tag: "DevOps",
    date: "Aug 12, 2025",
    datePublished: "2025-08-12",
    read: "8 min",
    title: "Blue-green, canary, and feature flags: a taxonomy",
    desc: "The real landscape of deployment strategies, with guidance on when each is the right tool.",
    relatedSolution: "application-modernization",
    body: [
      {
        type: "p",
        content:
          "Blue-green, canary, and feature flags are three distinct tools that solve related but different problems. Teams often conflate them or treat them as interchangeable. They are not. Understanding which problem each one solves determines which one belongs in your deployment pipeline and which two do not.",
      },
      { type: "h2", content: "Blue-green: infrastructure-level switchover" },
      {
        type: "p",
        content:
          "Blue-green deployment maintains two identical production environments. Traffic runs on blue. The new version deploys to green. When green is verified, traffic switches. Rollback is a routing change back to blue. This is an infrastructure-layer strategy — it solves the problem of zero-downtime deployment and fast rollback, not the problem of progressive exposure to users.",
      },
      {
        type: "ul",
        content: [
          "Best for: stateless services that need zero-downtime deployment and fast rollback",
          "Not suited for: database schema migrations (both environments share a DB), cost-sensitive workloads (double the infra)",
          "Rollback time: seconds (DNS or load balancer switch)",
          "Operational complexity: medium — requires identical environment maintenance",
        ],
      },
      { type: "h2", content: "Canary: progressive traffic exposure" },
      {
        type: "p",
        content:
          "Canary deployment routes a small percentage of production traffic to the new version — 1%, 5%, 20% — and monitors metrics before widening exposure. This is a traffic-management strategy. It solves the problem of discovering bugs that only appear under real production load, not in staging. The key requirement is real-time monitoring that you are actually watching.",
      },
      {
        type: "ul",
        content: [
          "Best for: high-traffic services where staging does not faithfully replicate production load",
          "Requires: real-time error rate and latency monitoring with automatic or manual halt triggers",
          "Rollback time: minutes (reroute percentage back to zero)",
          "Operational complexity: high — requires traffic routing infrastructure and active monitoring",
        ],
      },
      { type: "h2", content: "Feature flags: code-level exposure control" },
      {
        type: "p",
        content:
          "Feature flags (or feature toggles) control which users see a feature at the code level, independently of deployment. A feature can be deployed to production — in the codebase, passing tests, running on servers — but not exposed to users until the flag is enabled. This decouples deployment from release, which is the most powerful shift in deployment practice available to most teams.",
      },
      {
        type: "ul",
        content: [
          "Best for: controlled rollouts, A/B testing, kill switches for risky features",
          "Decouples deployment from release — ship code any time, release when ready",
          "Enables targeting by user segment, geography, or account — gradual exposure without infrastructure changes",
          "Operational complexity: low to medium (flag service required); risk: flag debt accumulates quickly without discipline",
        ],
      },
      {
        type: "blockquote",
        content:
          "Feature flags are the highest-leverage deployment tool for most teams because they solve the release problem, not just the deployment problem.",
      },
      { type: "h3", content: "Which to use and when" },
      {
        type: "ul",
        content: [
          "Zero-downtime infrastructure swap → blue-green",
          "Progressive traffic exposure with monitoring → canary",
          "Decoupling code deployment from feature release → feature flags",
          "Most teams at 15–100 engineers → feature flags + simple deploy, skip the rest until the pain is real",
        ],
      },
    ],
  },

  // ── Phase 5 content cluster pillar articles ──

  {
    slug: "ai-automation-guide",
    tag: "AI & Automation",
    date: "Apr 22, 2026",
    datePublished: "2026-04-22",
    read: "14 min",
    title:
      "The complete guide to AI automation for business: what works, what does not, and how to start",
    desc: "A practical framework for identifying, prioritizing, and implementing AI automation — based on what actually ships to production.",
    relatedSolution: "ai-business-automation",
    body: [
      {
        type: "p",
        content:
          "AI automation is one of the highest-ROI investments available to modern businesses — and one of the most frequently wasted. Teams spend months evaluating models, building impressive demos, and planning ambitious deployments that never reach production. The businesses that get real value from AI share one trait: they treat it as an engineering discipline, not a technology experiment.",
      },
      { type: "h2", content: "What AI automation actually means in practice" },
      {
        type: "p",
        content:
          "AI automation is not replacing humans with robots. In most business contexts, it means automating the parts of knowledge work that follow patterns — classification, summarization, extraction, retrieval, decision support. The human still makes the final call on high-stakes decisions; the AI handles the research, the categorization, and the first draft.",
      },
      {
        type: "ul",
        content: [
          "Summarizing customer support tickets and routing them to the right team before a human reads them",
          "Classifying inbound leads by intent and urgency before they reach a sales rep",
          "Extracting structured data from unstructured documents — invoices, contracts, emails",
          "Generating first-draft responses that agents review and send with one click",
          "Answering internal questions by retrieving from a company knowledge base",
        ],
      },
      { type: "h2", content: "Where AI beats plain automation" },
      {
        type: "p",
        content:
          "Plain automation — if X then Y — is faster, cheaper, and more reliable than AI for deterministic processes. Use AI when the input is unstructured (natural language, images, documents), when the classification rules are too complex to enumerate, or when context matters in ways that cannot be expressed as conditions. Use plain automation when the rules are stable and writable.",
      },
      { type: "h2", content: "The use cases that consistently pay back" },
      {
        type: "ul",
        content: [
          "Customer support triage and response drafting — the reply is drafted and routed, with a human approving before it sends",
          "Document classification and data extraction — eliminates manual data entry",
          "Internal knowledge search and Q&A — reduces time-to-answer for ops teams",
          "Lead scoring and intent classification — improves conversion by routing the right leads faster",
          "Meeting and call summarization — reclaims hours per week across sales and ops",
        ],
      },
      { type: "h2", content: "How to start: the three-week diagnostic" },
      {
        type: "p",
        content:
          "The fastest path to a production AI system is a three-week diagnostic: one week identifying and measuring the use case, one week building the evaluation harness with ground truth data, and one week selecting and testing the model against that harness. You will know by week three whether the investment makes sense and what the production system should look like.",
      },
      {
        type: "blockquote",
        content:
          "Build the evaluation harness before you build the model. The harness tells you whether any model is good enough.",
      },
      {
        type: "h3",
        content: "The non-negotiables before you go to production",
      },
      {
        type: "ul",
        content: [
          "An evaluation set with >50 representative cases and ground truth labels",
          "A scoring function that measures what matters, not a proxy metric",
          "Fallback paths for low-confidence outputs — never let the model fail silently to the user",
          "Cost monitoring per request — uncapped inference costs are a production incident waiting to happen",
          "Human review queue for the outputs that matter most",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-automation-playbook",
    tag: "Ecommerce",
    date: "Apr 9, 2026",
    datePublished: "2026-04-09",
    read: "12 min",
    title:
      "The ecommerce automation playbook: 20 workflows that pay back in 90 days",
    desc: "A prioritized list of ecommerce automations — from order management to email lifecycle — ranked by ROI and implementation effort.",
    relatedSolution: "ecommerce-operations-automation",
    body: [
      {
        type: "p",
        content:
          "Most ecommerce teams automate too late, too little, or in the wrong order. The order confirmation email is automated. The abandoned cart sequence is running. But the high-value ops work — inventory exception handling, order routing, carrier exception management, retention lifecycle — still depends on a human opening a spreadsheet every morning.",
      },
      { type: "h2", content: "How to prioritize your automation roadmap" },
      {
        type: "p",
        content:
          "Rank each automation candidate on three dimensions: hours per week currently spent on the manual version, error rate of the manual process (and revenue impact of those errors), and implementation complexity. The quadrant you want to build first is high hours + high error rate + low complexity. Most teams find 3–5 automations here that pay back within 60 days.",
      },
      { type: "h2", content: "Operations automations (highest ROI)" },
      {
        type: "ul",
        content: [
          "Inventory threshold alerts with automated reorder triggers — prevents stockouts before they happen",
          "Order exception detection and routing — surfaces fulfillment issues to the right person with one-click resolution",
          "Failed payment retry logic — retry schedule set by the decline reason rather than a fixed interval",
          "Return processing and exchange offer logic — converts refunds into exchanges, improving margin",
          "Carrier exception notification — proactive customer communication before they enquire",
        ],
      },
      { type: "h2", content: "Email lifecycle automations" },
      {
        type: "ul",
        content: [
          "Post-purchase review and UGC capture sequence — zero-touch social proof generation",
          "Win-back sequence for lapsed customers — triggered by days-since-purchase threshold",
          "Subscription churn prediction and save offer — catches at-risk subscribers before cancellation",
          "Birthday and anniversary flows — disproportionate conversion rate relative to send volume",
          "VIP tier transition notifications — drives repeat purchase behavior with recognition",
        ],
      },
      { type: "h2", content: "Reporting and attribution automations" },
      {
        type: "ul",
        content: [
          "Daily ops exception digest — replaces the morning manual review of order queues",
          "Weekly email performance summary — open rate, revenue, list health by segment",
          "Attribution reconciliation — joins ESP revenue, GA4, and platform data into a single source of truth",
          "Inventory turn dashboard — replaces manual stocktake with live data from WMS and store",
        ],
      },
      { type: "h2", content: "Implementation sequence that works" },
      {
        type: "p",
        content:
          "Do not try to implement everything at once. The sequence that works: start with one high-value ops automation, measure the hours saved, use that data to make the case for the next three. By month three you will have a compounding automation layer that the team actually trusts — because it was validated incrementally, not deployed in a big bang.",
      },
      {
        type: "blockquote",
        content:
          "The best ecommerce automations are the ones the ops team forgets are running — because they just work, every time, without supervision.",
      },
    ],
  },
  {
    slug: "klaviyo-email-strategy",
    tag: "Email Marketing",
    date: "Mar 5, 2026",
    datePublished: "2026-03-05",
    read: "11 min",
    title:
      "Klaviyo email strategy for ecommerce: the architecture that drives revenue",
    desc: "How to structure flows, segments, campaigns, and deliverability in Klaviyo to build email as a compounding revenue channel.",
    relatedSolution: "email-marketing-automation",
    body: [
      {
        type: "p",
        content:
          "Email is the highest-ROI channel in ecommerce — when it is built correctly. When it is not, it is a deliverability liability and a source of list churn. The difference between these two outcomes is architecture: the structure of flows, the quality of segmentation, the health of deliverability, and the discipline of measurement. Klaviyo gives you the tools; the strategy determines whether you use them.",
      },
      { type: "h2", content: "The foundation: deliverability before design" },
      {
        type: "p",
        content:
          "Most underperforming email programs have a deliverability problem they have not diagnosed. Domain authentication (SPF, DKIM, DMARC) is often incomplete. List hygiene is poor — suppression lists not maintained, unengaged contacts not removed. The sender reputation is degraded. No creative investment recovers a broken deliverability foundation.",
      },
      {
        type: "ul",
        content: [
          "SPF, DKIM, and DMARC configured and validated — the baseline before anything else",
          "Dedicated sending domain, separate from your root domain",
          "Suppression lists updated — unengaged contacts suppressed after 90 days of inactivity",
          "Bounce and complaint rate monitoring — both must stay below inbox provider thresholds",
          "Warm-up sequence for new sending infrastructure — never send volume at full scale on day one",
        ],
      },
      { type: "h2", content: "The core flow architecture" },
      {
        type: "p",
        content:
          "A well-architected Klaviyo account has flows that cover the complete customer lifecycle, each with a clear owner, a clear success metric, and a review cadence. The flows below are the minimum viable architecture for a DTC brand — they should be live before any campaign work is prioritized.",
      },
      {
        type: "ul",
        content: [
          "Welcome series (5 emails, 10 days) — introduce the brand, drive first purchase",
          "Abandoned checkout (3 emails, 24 hours) — recover the highest-intent unconverted sessions",
          "Post-purchase (4 emails, 30 days) — onboard the customer, request review, introduce the range",
          "Browse abandonment (2 emails, 4 hours) — re-engage product-page visitors who did not add to cart",
          "Win-back (3 emails, 60/90/120 days) — re-engage customers who have not purchased in 90+ days",
          "VIP series (triggered by AOV threshold) — recognize and reward high-value customers early",
        ],
      },
      { type: "h2", content: "Segmentation that actually drives revenue" },
      {
        type: "p",
        content:
          "Klaviyo segmentation is most powerful when it reflects purchase behavior and engagement signals, not just demographic data. The segments that matter: active customers (purchased in 90 days), lapsed customers (90–180 days), at-risk customers (>180 days), high-value customers (AOV above threshold), engaged non-purchasers (opened 3+ emails but never bought). Each segment gets different messaging with different urgency.",
      },
      { type: "h2", content: "Campaign cadence: how often and what type" },
      {
        type: "p",
        content:
          "Sending frequency is the most common point of debate and the least important variable. A high-quality program with one campaign per week outperforms a mediocre program with five. The question is not frequency — it is relevance. Campaigns should reflect customer context: what they have bought, what they have browsed, what time of year it is.",
      },
      {
        type: "blockquote",
        content:
          "Email revenue compounds when the infrastructure is right, the segmentation is accurate, and the measurement is honest. Fix those three before adding more sends.",
      },
    ],
  },
  {
    slug: "logistics-tech-modernization",
    tag: "Logistics",
    date: "Feb 3, 2026",
    datePublished: "2026-02-03",
    read: "13 min",
    title:
      "Logistics technology modernization: from EDI to API to real-time operations",
    desc: "How 3PLs and shippers are replacing legacy EDI and manual ops with event-driven integration architectures that scale.",
    relatedSolution: "logistics-system-modernization",
    body: [
      {
        type: "p",
        content:
          "Logistics technology has a 30-year legacy problem. EDI — Electronic Data Interchange — was designed in the 1970s for batch data exchange between large trading partners. It worked when shipment volumes were lower, carrier mixes were stable, and the expectation of real-time tracking did not exist. None of those conditions apply to modern logistics. But the EDI infrastructure remains, maintained by people who learned it before some of their colleagues were born.",
      },
      {
        type: "h2",
        content: "What EDI to API modernization actually involves",
      },
      {
        type: "p",
        content:
          "The transition from EDI to API is not a like-for-like replacement. EDI was designed for batch processing — files sent and received at defined intervals. API integration is event-driven — status updates, exceptions, and confirmations happen in near-real time. The architectural shift is significant, which is why most modernization projects fail when they try to do it in one step.",
      },
      {
        type: "ul",
        content: [
          "Map every EDI message type in use and what downstream systems depend on it",
          "Build API connectors for each carrier in parallel with existing EDI — do not cut over immediately",
          "Establish a canonical data model that both EDI and API messages can be normalized into",
          "Run parallel for a defined period, validating API data against EDI as a correctness check",
          "Cut over carrier by carrier, not all at once — manage risk incrementally",
        ],
      },
      { type: "h2", content: "The event-driven integration architecture" },
      {
        type: "p",
        content:
          "Modern logistics integration is built on an event backbone — a central system that receives events from all carriers (status updates, exceptions, confirmations), normalizes them into a canonical format, and distributes them to the systems that need them. This architecture decouples carrier-specific idiosyncrasies from business logic, meaning a carrier API change requires updating only the carrier connector, not every downstream system.",
      },
      { type: "h2", content: "Exception automation: where the real value is" },
      {
        type: "p",
        content:
          "In a 3PL operation shipments hit exceptions every day: a delivery attempt failure, a damaged package, an address issue, a customs hold. Most of those exceptions follow one of a small number of patterns. Automating the response to those patterns — rebook delivery, trigger customer notification, escalate to the right team — eliminates the majority of manual exception handling.",
      },
      {
        type: "ul",
        content: [
          "Delivery attempt failure → automatic rebook with carrier + customer notification within minutes",
          "Address validation failure → automated query to sender before shipment is stranded",
          "Customs hold → automated document request from shipper with deadline tracking",
          "SLA breach imminent → escalation alert 4 hours before breach, not after",
          "Carrier downtime → automatic failover to backup carrier where routing rules permit",
        ],
      },
      { type: "h2", content: "Real-time visibility: the business case" },
      {
        type: "p",
        content:
          "Real-time shipment visibility is not a technology project — it is a customer experience and operational efficiency project. When customers can self-serve tracking, support ticket volume drops. When ops teams have real-time exception visibility, they intervene before the customer complains. The business case for the technology investment is measured in support cost reduction and customer retention, not just infrastructure savings.",
      },
      {
        type: "blockquote",
        content:
          "The goal of logistics modernization is not to replace EDI with APIs — it is to make the ops team's job boring. When there are no surprises, the system is working.",
      },
    ],
  },
  {
    slug: "mvp-engineering-guide",
    tag: "Product",
    date: "Jan 13, 2026",
    datePublished: "2026-01-13",
    read: "10 min",
    title:
      "Engineering an MVP that does not need a rewrite: the foundations that matter from day one",
    desc: "The infrastructure decisions that separate MVPs that scale from prototypes that break — and how to make them without slowing down.",
    relatedSolution: "mvp-to-platform",
    body: [
      {
        type: "p",
        content:
          'The conventional advice for early-stage products — "move fast and break things," "do things that do not scale" — is right about prioritization and wrong about engineering. Moving fast does not mean skipping auth, billing, observability, and CI/CD. It means making those things simple and standard from day one, so you can move fast on the product without rebuilding infrastructure every quarter.',
      },
      {
        type: "h2",
        content: "The four foundations that must be right from sprint one",
      },
      {
        type: "ul",
        content: [
          "Authentication and authorization — not building your own, using a proven solution (Auth0, Clerk, Supabase Auth) wired to your data model correctly from the start",
          "Billing and subscriptions — integrated from day one using Stripe or Paddle, not added later when you have paying customers and no billing logic",
          "Observability — error tracking (Sentry), application monitoring (Datadog, Grafana), and structured logging from the first deploy",
          "CI/CD — automated tests, automated deployment, no manual steps in the release process from the first week",
        ],
      },
      { type: "h2", content: "The multi-tenancy decision: make it early" },
      {
        type: "p",
        content:
          "Multi-tenancy — the ability to serve multiple customers from a single deployment with proper data isolation — is the hardest architectural decision to add later. The two common models are row-level tenancy (all customers in the same database tables, filtered by tenant ID) and schema-level tenancy (separate database schema per customer). Both are valid; the wrong one for your product is the one you added after you had paying customers.",
      },
      {
        type: "h2",
        content:
          "Scope discipline: the most important engineering skill for MVPs",
      },
      {
        type: "p",
        content:
          'The most common reason MVPs take 3× as long as planned is scope creep — features added because they seemed quick, because a customer asked, because the team thought they would need them eventually. The discipline of saying "that is not in this sprint" is harder than writing the code. The rule: only build what is on the critical path to the first paying customer or the investor demo. Everything else is later.',
      },
      {
        type: "ul",
        content: [
          "Define the one user journey that must work perfectly for the MVP to be valuable",
          "Anything outside that journey is deferred — not cancelled, just deferred",
          "New feature requests from early customers go into a backlog reviewed weekly, not into the current sprint",
          "The CEO and CTO must align on scope before the sprint starts, not during",
        ],
      },
      {
        type: "h2",
        content: "What investor-ready architecture actually means",
      },
      {
        type: "p",
        content:
          "Investors doing technical diligence look for a small number of signals: a codebase that a senior engineer can understand in a day, test coverage that demonstrates the team thinks about reliability, infrastructure that shows operational maturity (CI/CD, monitoring, alerting), and documentation that proves the founders understand their own system. None of this requires months of extra work — it requires doing the basics correctly from the start.",
      },
      {
        type: "blockquote",
        content:
          "The best MVPs are boring in production. The interesting part is the product — not the infrastructure fire-fighting.",
      },
      { type: "h3", content: "The MVP launch checklist" },
      {
        type: "ul",
        content: [
          "Auth and authorization working correctly for your user model",
          "Billing integrated and tested with real payment methods",
          "Error monitoring sending alerts to the team, not to /dev/null",
          "CI/CD running on every pull request — green means deployable",
          "Basic analytics tracking the one metric that defines whether the product is working",
          "Runbook documenting how to deploy, how to roll back, and who to call when something breaks",
        ],
      },
    ],
  },
];

// ────────────────────────────── HOW WE WORK ──────────────────────────────
// Single source for the 6-step process — short copy for the home strip, long copy for /how-we-work.

export interface HowWeWorkStep {
  n: string;
  t: string;
  d: string;
  long: string;
}

export const HOW_WE_WORK: HowWeWorkStep[] = [
  {
    n: "01",
    t: "Audit & discovery",
    d: "A focused diagnosis of the real problem worth solving, the data, and the constraints — not the wishlist. We say plainly where the value is and what we will and won't build.",
    long: "A focused discovery phase, usually completed in one to two weeks depending on scope. We map the real problem, current workflow, data, users, constraints, risks, and business context. You get a clear diagnosis and recommended next step — even if we decide not to continue together.",
  },
  {
    n: "02",
    t: "Architecture",
    d: "A working technical design mapped to the outcome — architecture, interfaces, data model, integrations. We disagree with you here so the build creates value, not rework.",
    long: "We turn the diagnosis into a practical technical and product plan. This may include architecture, interfaces, data model, automation logic, integrations, rollout plan, and success criteria. We challenge assumptions early so the build phase is clearer, safer, and easier to execute.",
  },
  {
    n: "03",
    t: "Build",
    d: "Two-week sprints, trunk-based, observability from day one. You see working software — and real value landing — weekly, not at the end.",
    long: "We build in short delivery cycles with regular demos, clear ownership, and production-readiness in mind. Depending on the project, this may include frontend, backend, APIs, AI workflows, dashboards, automations, testing, analytics, and deployment.",
  },
  {
    n: "04",
    t: "Automate",
    d: "We add AI and automation only where they genuinely help — removing the work that slows you down and enabling your team to do more. We say plainly where simple automation beats AI.",
    long: "We add AI and automation where they create real, lasting value — workflow automation, integrations, and AI-assisted steps — and we say plainly where simple automation beats AI. Every automated step ships with monitoring and fallbacks, so it keeps working when inputs change.",
  },
  {
    n: "05",
    t: "Measure",
    d: "Dashboards and reporting from launch. We instrument the value created, not just uptime — so the impact on your business is visible from week one.",
    long: "We prepare the system for real use and make its impact visible: dashboards, reporting, monitoring, access control, and deployment notes. We instrument the value the system creates — not just uptime — so you can see what is working from the first weeks.",
  },
  {
    n: "06",
    t: "Improve",
    d: "A standing review cycle that keeps compounding the value. We tune, extend, and harden — and hand over the runbooks your team needs to own it.",
    long: "After launch, we keep improving based on usage, feedback, reporting, and business priorities — and we hand over documentation, runbooks, and support workflows your team can own. Some engagements become long-term support, automation, product, or growth partnerships with a lighter ongoing cadence.",
  },
];


// ────────────────────────────── TESTIMONIALS ──────────────────────────────

export interface Testimonial {
  id: string;
  quote: string;
  source: string;
  label: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "T001",
    quote:
      "Extremely skilled and responsive — completed the project on time with exceptional quality.",
    source: "Upwork client feedback, ID-Assist project",
    label: "Upwork client feedback",
  },
  {
    id: "T002",
    quote:
      "Exceeded expectations with exceptional skills, a proactive approach, and excellent communication throughout.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T003",
    quote:
      "Professional, communicative, and deeply committed to high-quality work. The team understood our requirements and translated our vision into a functional product.",
    source: "Eugene Yesin, long-term ecommerce and logistics client",
    label: "Long-term client feedback",
  },
  {
    id: "T004",
    quote:
      "Delivered exceptional results, communicated well, and brought creative solutions to our software development work.",
    source: "Eugene Yesin, long-term ecommerce and logistics client",
    label: "Long-term client feedback",
  },
  {
    id: "T005",
    quote: "Great work, fast and on time. Highly recommended.",
    source: "Eugene Yesin, long-term ecommerce and logistics client",
    label: "Long-term client feedback",
  },
  {
    id: "T006",
    quote:
      "Technical skills matched with an understanding of the business context — incredibly important when building an MVP.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T007",
    quote:
      "Excellent at translating ideas into an improving UX and updated functionality while the application was already live.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T008",
    quote:
      "Understood the user perspective and translated it into the code needed to make the product work.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T009",
    quote: "Fantastic work — clean, logical code. Would recommend 5/5.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T010",
    quote:
      "Clear communication, useful suggestions, timely execution, and enough trust to complete the project with minimal guidance.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T011",
    quote: "Great to work with — solid understanding of APIs.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T012",
    quote:
      "The SQL and query work turned slow pages into quick, fast-loading pages.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T013",
    quote:
      "Knowledgeable, flexible, a great communicator, and very reliable across server, code, project management, and ideas.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T014",
    quote:
      "A talented full-stack developer who followed standards carefully and helped troubleshoot server issues with ease.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T015",
    quote:
      "Recommended for clever, fast, and high-quality work — everything was done efficiently.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T016",
    quote:
      "We were satisfied with the code quality and support, and plan to partner with the team long term.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T017",
    quote:
      "Did a great job designing and building our landing page. We'll ask for his services again.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T018",
    quote:
      "Very professional, quick to respond, and someone we would use again.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T019",
    quote:
      "Great results, easy to work with, and useful ideas for the project.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T020",
    quote:
      "Completed the task well, found solutions quickly, and delivered in a timely manner.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T021",
    quote:
      "Experienced developer with big-picture thinking and a strategic approach to the best course of action.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T022",
    quote:
      "Did a great job setting up social media accounts. Don't hesitate to work with her.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T023",
    quote: "Fast, straightforward work. Will hire again.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T024",
    quote: "Excellent job — did everything needed and worked hard.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T025",
    quote:
      "Excellent communicator, receptive to feedback, and delivered a product that met all expectations.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T026",
    quote:
      "Fast, expert-level development with TypeScript and PostgreSQL, and a strong fit for long-term work.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T027",
    quote:
      "A strong team leader, project organizer, developer, and project manager across a long-term engagement.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T028",
    quote:
      "Excellent communicator and technical rockstar — finished the work with flying colors.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T029",
    quote: "Fast, understood the needs well, and highly recommended.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  {
    id: "T030",
    quote:
      "Skilled, reliable, communicates well, and works cohesively as part of the team.",
    source: "Upwork client feedback",
    label: "Upwork client feedback",
  },
  /* The words on the client video, and the one place they live. They used to
     exist as two literal copies — one on `EUGENE.quote`, one inline on
     `trend-transport-logistics-automation` — which is the arrangement the
     `testimonialId` docblock exists to prevent. `EUGENE.quote` now reads from
     here and the case study references this id. Cleared in
     `00-claims-register.md` §E. */
  {
    id: "T031",
    quote:
      "Really appreciate all the efforts. You guys are the best, and I'm looking forward to growing and building new ventures together.",
    source: "Eugene Yesin, Chief Executive Officer, Trend Transport",
    label: "Client video testimonial",
  },
  /* Henry Fuentes, approved 2026-09-21 in writing, with permission to use his
     name, photo and title. Verbatim — he approved this wording and no shorter
     cut. A trimmed version is a new id and a new approval, not an edit here.
     `HENRY.quote` reads from this record. */
  {
    id: "T032",
    quote:
      "I've worked with Anil and the Zasya team on and off for more than 10 years across startup and e-commerce projects. What stands out is their ability to adapt, take ownership, and evolve with changing technology. More recently, they've integrated AI effectively alongside strong development execution, making Zasya a dependable long-term technology partner.",
    source: "Henry Fuentes, Founder at ScaledbyDesign",
    label: "Client · 10+ years",
  },
];

// ────────────────────────────── FEATURED CLIENTS ──────────────────────────────
// Named clients who approved a quote with their name attached: Eugene (card +
// video + homepage block) and Henry. Each quote resolves from TESTIMONIALS by
// id, never a second literal copy. Placeholders are marked TODO.

/** The ICP a named client's words speak to. Pages ask for a vertical and get
 *  the matching client first (`clientsFor`), so logistics pages lead with
 *  Eugene and ecommerce, startup and AI pages lead with Henry. */
export type ClientVertical = "logistics" | "ecommerce" | "startups" | "ai";

export interface FeaturedClient {
  name: string;
  title: string;
  company?: string;
  /** The TESTIMONIALS id `quote` resolves from. Pages reference a named
   *  client by this id, the same way they reference unnamed reviews. */
  testimonialId: string;
  quote: string;
  photo?: string; // e.g. '/assets/eugene.jpg' — omit to show avatar placeholder
  linkedin?: string; // full LinkedIn profile URL — omit to hide the link
  videoSrc?: string;
  /** Still shown before the video plays. Without one the player shows the
   *  first frame, which is whatever the camera caught before he sat down. */
  videoPoster?: string;
  /** `VideoObject.uploadDate`: ISO 8601 with timezone, or Search Console flags it. */
  videoUploadDate?: string;
  /** `VideoObject.duration`, ISO 8601 (`PT1M35S`). */
  videoDuration?: string;
  caseHref?: string;
  stats?: Array<{ value: string; label: string }>; // only real, attributable numbers
  /** Engagement tags shown under the name, joined with `·`. Zasya's framing of
   *  what the quote already says, never words put in the client's mouth. */
  meta?: string[];
  /** The kicker above the quote. House middot, never an em-dash. */
  eyebrow: string;
  verticals: ClientVertical[];
}

export const EUGENE: FeaturedClient & { videoSrc: string } = {
  // Full name and title supplied by Anil 2026-09-21. Photo is a still from his
  // own testimonial video (94.5s), not a separate headshot.
  name: "Eugene Yesin",
  title: "Chief Executive Officer",
  company: "Trend Transport",
  eyebrow: "Client · long-term partnership",
  verticals: ["logistics", "ecommerce"],
  // Resolved from TESTIMONIALS rather than written again. Two literal copies of
  // one approved quote is two things to keep in step, and the register pins the
  // wording — see T031.
  testimonialId: "T031",
  quote: TESTIMONIALS.find((t) => t.id === "T031")!.quote,
  photo: "/assets/clients/eugene-yesin.jpg",
  // TODO: add Eugene's LinkedIn profile URL
  linkedin: undefined,
  // The cleaned cut, 2026-09-21: same recording, walk-in trimmed, 1:35.
  // Master at ../Images/eugene-testimonial-clean-master.mp4.
  videoSrc: "/videos/eugene-testimonial.mp4",
  videoPoster: "/videos/eugene-testimonial-poster.jpg",
  videoUploadDate: "2026-09-21T11:59:00+05:30",
  videoDuration: "PT1M35S",
  caseHref: "/case-studies/trend-transport-logistics-automation",
  // Stats left empty until real, attributable numbers are confirmed.
  stats: [],
};

export const HENRY: FeaturedClient = {
  name: "Henry Fuentes",
  title: "Founder",
  company: "ScaledbyDesign",
  testimonialId: "T032",
  quote: TESTIMONIALS.find((t) => t.id === "T032")!.quote,
  // His own photo, supplied with permission 2026-09-21. Master in ../Images/.
  photo: "/assets/clients/henry-fuentes.jpg",
  // Every tag restates something the quote says: "more than 10 years",
  // "startup and e-commerce projects", "integrated AI". No case study and no
  // metrics — nothing about the ScaledbyDesign work is cleared beyond the quote.
  meta: ["10+ years", "Startup products", "E-commerce", "AI-enabled development"],
  eyebrow: "Client · 10+ years",
  verticals: ["ecommerce", "startups", "ai"],
};

export const FEATURED_CLIENTS: FeaturedClient[] = [HENRY, EUGENE];

/** Named clients whose words speak to `vertical`, best match first. With
 *  `only`, clients outside the vertical are dropped instead of trailing. */
export function clientsFor(vertical: ClientVertical, only = false): FeaturedClient[] {
  const match = FEATURED_CLIENTS.filter((c) => c.verticals.includes(vertical));
  if (only) return match;
  return [...match, ...FEATURED_CLIENTS.filter((c) => !c.verticals.includes(vertical))];
}
