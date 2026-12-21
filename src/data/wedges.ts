/**
 * Wedge landing pages — the ground floor of the outreach funnel.
 *
 * WHAT A WEDGE IS. Not a vertical, and not a service. A wedge page belongs to
 * one **sending motion and its offer**, because the page's entire job is a
 * single CTA. Growth OS carries eleven verticals; four of them send today, and
 * one vertical needs two doors because it has two priced entry offers. Eleven
 * verticals, four doors. See
 * `../../zasya-strategy/12-positioning-and-site-direction.md` §5.
 *
 * WHY `/for/<audience>/<offer>` AND NOT `/audit/<offer>`.
 *
 *   - Two of the four offers are not audits. The Production Partnership is a
 *     capacity call and First Three Flows is a fixed-price build.
 *   - **A sent email is permanent.** Every offer here is currently marked
 *     "Draft — not approved" in growth_os_verticals and will be renamed and
 *     repriced. Audiences will not. Keeping the audience in the stable path
 *     segment means a repriced offer does not kill a link already sitting in a
 *     prospect's inbox from three weeks ago.
 *   - Two offers under one audience is a present fact, not a hypothetical, so
 *     the second path segment earns its place now.
 *
 * ⚠️ A THIRD NUMBER HELD BACK, 2026-08-20. The agency proof point in Growth OS
 * reads "148.1 logged hours" alongside "four months". Both are true and the
 * pairing is the exact trap `12-positioning-and-site-direction.md` §6 rule 2
 * names: `ticket_timer_sessions` begins 2026-07-02, so a logged-hours figure
 * describes seven weeks of tracking, not the engagement, and a reader sees a
 * four-month span with a four-month-sized number under it. The brand count and
 * the span come from ticket history and are safe; the hours are not, and they
 * are the weakest of the three anyway — an agency buys volume and continuity,
 * not our timesheet.
 *
 * ⚠️ NAMES. The freight client, Gojiberry and The Beard Club are all ⏳ in
 * `../../zasya-strategy/00-claims-register.md` §D4 — published on /case-studies
 * today, with the permission still to be recorded. The wedge repeats a name the
 * site already publishes; it never introduces a new one. The eleven agency
 * brands are the opposite case and can never be named at all: they are other
 * agencies' clients, and discretion is the product.
 *
 * ⚠️ TWO NUMBERS WERE REMOVED FROM THIS COPY, 2026-08-20. The freight offer
 * record says "the seven places the freight client was losing money" and the
 * vertical's clarity says "four years of freight and fulfillment engineering".
 * Both are true internally and NEITHER has a row in
 * `../../zasya-strategy/00-claims-register.md`, and the rule in AGENTS.md has
 * no landing-page exemption. The copy works without them. Put them back the day
 * they are registered — "seven leak points" is a materially stronger line than
 * "the leak points", and it is worth the ten minutes to verify.
 *
 * ⚠️ NO PRICES, NO TURNAROUNDS (T-29175, Anil, 2026-11-24). Every door leads with
 * a free audit and a written plan the reader keeps. $750, $500, $2,400 and the
 * "working days" promises were removed from copy, metas and JSON-LD; a paid
 * package is only ever a "What happens next" line with no figure. Do not put one
 * back without a claims-register row.
 *
 * ⚠️ NUMBERS. Prices and turnarounds here are copied from
 * `growth_os_verticals.offer` in HRM Insights, which is the source of truth for
 * what an offer IS. Anything that reads as a *result* — a percentage, a saving,
 * a client outcome — needs a row in `../../zasya-strategy/00-claims-register.md`
 * first, and there is no exception for a landing page.
 *
 * ⚠️ TIER A / TIER B. `proof` may only cite work with a project in the delivery
 * tracker. A case study with no tracker project may carry narrative on a
 * capability page and may never carry an hour, a ticket count or a metric here.
 * Report 11 §4.
 *
 * ONE TEMPLATE, N CONTENT OBJECTS. Design three pages and you get three
 * different pages. The route renders every wedge from this array.
 */

import type { FAQ } from './index';
import type { BlockIconName } from '../components/v3/BlockIcons';
// Relative + .ts: tests import this file statically, before the @/ alias hook loads.
import { BOOKING_URL } from '../lib/booking.ts';

/** The two page shapes a wedge can take. They are not cosmetic variants. */
export type WedgeKind =
  /** A diagnosis, usually with a free tier. The ask is small; the form is the conversion. */
  | 'diagnostic'
  /** A paid build or retainer follows the free plan. The page argues value first. */
  | 'productised';

export interface WedgeStat {
  value: string;
  label: string;
}

export interface Wedge {
  /** First path segment — the audience. Stable across offer renames. */
  audience: string;
  /** Second path segment — the offer. May change; that is why it is second. */
  offer: string;
  /** Growth OS vertical id, so a reader can trace the page back to its market. */
  verticalId: number;
  kind: WedgeKind;
  /** Small line above the headline. Names who this is for, in their words. */
  eyebrow: string;
  /**
   * Short offer name for the breadcrumb leaf. `title` is a sentence and
   * `requestLabel` carries the slug for the contact form, so neither reads as a
   * trail. The V4 landing artboards draw this exact string in `SiteCrumbs`
   * (`current="Flow coverage teardown"`).
   */
  crumb: string;
  /** The headline. Their problem, not our capability. */
  title: string;
  /** One paragraph under the headline. */
  lede: string;
  /** Optional shorter hero sub (T-29156). Falls back to `lede`. */
  heroLede?: string;
  /** Optional lede for the "What you get" band (T-29156). Falls back to the generic line. */
  offerLede?: string;
  /** What they get. Bullets, concrete, no adjectives standing in for scope. */
  deliverables: string[];
  /**
   * T-30340: one icon per deliverable card, in order, or omit the field. All or
   * nothing per grid: a test fails if the lengths differ. Only set where every
   * card has a glyph that fits; the Shopify and agency pages have none.
   */
  deliverableIcons?: BlockIconName[];
  /**
   * T-30340: the one named person the visitor will hear from, shown as a single
   * line ("Who you'll hear from") after "What you actually receive". `title` is
   * the stored default and must be the live /team/ title: the page prefers the
   * roster's own title and photo (see `src/lib/sender.ts`), and uses this one
   * when the roster is the outage fallback or the person is not found.
   */
  sender?: { name: string; title: string };
  /**
   * The offer in three short chips. T-29175: every wedge now leads with a free
   * audit and a written plan, so no price, turnaround or tier lives here (the
   * old `offerPrice` field and its `Offer` JSON-LD are gone with them).
   */
  terms: string[];
  /** "What happens next" steps. Plain sentences, no prices and no time promises. */
  next: string[];
  /**
   * The single proof block. Tier A only — see the header.
   * `named` is false when permission has not been given, and the copy then
   * describes the counterparty without naming them.
   */
  proof: { named: boolean; heading: string; body: string };
  /**
   * The mechanism, as a diagram. Rendered by `MechanismMap`.
   *
   * THIS IS THE HIGHEST-VALUE BLOCK ON THE PAGE and it needs no assets at all.
   * A prospect who can see their own process drawn back at them, with the leak
   * points marked, has been shown we understand the work — which is what a
   * photograph of a laptop cannot do. It was built first for exactly that
   * reason, while every client screenshot is still blocked on permission.
   *
   * ⚠️ IT WAS A `FlowStrip` UNTIL 2026-08-20, and a chip row could only ever
   * draw the boxes. `leak` is the point of the change: it annotates the JOIN
   * between this step and the next, and the joins are where the money goes. A
   * freight operator does not need telling that dispatch precedes invoicing.
   *
   * `leak` is optional per step — a pipeline with nothing wrong with it (the
   * agency production month) simply omits them and still reads better on a
   * phone than wrapped chips did.
   */
  flow?: {
    trigger: string;
    steps: Array<{
      label: string;
      /** What falls out between this step and the next. Omit where nothing does. */
      leak?: string;
    }>;
    /** One line under the ladder explaining what a marked join means. */
    legend?: string;
  };

  /**
   * A case study slug in CASE_STUDIES. Its `systemHighlights` and its quote are
   * pulled at render, never re-typed here.
   *
   * WHY PULL RATHER THAN COPY. Those lines already passed
   * `../../zasya-strategy/00-claims-register.md`. Re-typing them into this file
   * creates a second copy that can drift from the approved one, and the drift
   * would be invisible — two plausible sentences, one of them no longer cleared.
   *
   * ⚠️ THE QUOTE IS ONLY RENDERED WHEN `quoteIsApproved` IS TRUE on that case
   * study. **Two** carry it — `trend-transport-logistics-automation` and
   * `id-assist-ai-content-workflow` — not one, as this said until 2026-09-07.
   * Neither is email work, so the Shopify and agency doors take their named
   * band from `namedQuoteId` (Henry, T032) instead, with the unnamed reviews in
   * `quoteIds` after it.
   *
   * An unapproved quote on a landing page is a fabricated testimonial, which is
   * the specific thing the live WordPress site does today — five invented
   * people at five invented companies on /solutions/email-marketing. Do not
   * reproduce it.
   */
  caseSlug?: string;

  /** What the deliverable itself looks like — its section headings, not a picture of it. */
  deliverable?: { intro: string; sections: string[] };

  /**
   * The industry page allowed to link here.
   *
   * Wedges stay out of the global nav and footer: the offer is priced for a
   * qualified cold prospect ("first 10 free") and advertising it to all traffic
   * burns that inventory. But a reader already on /industries/logistics has
   * self-qualified, so that one page may carry the specific offer instead of
   * the generic "Book a value call".
   */
  industrySlug?: string;

  /**
   * Same warm path, from a solution page.
   *
   * `/solutions/email-marketing-automation` is the lifecycle-email page the nav
   * points at, and a reader who has scrolled it has self-qualified exactly as
   * an industry reader has — so it may carry the offer rather than the generic
   * "Book a value call". The nav and footer rule is unchanged: this is one more
   * page allowed to name the door, not the door going up on every page.
   *
   * ⚠️ At most one wedge per solution, as with `industrySlug`. Two would put
   * two offers at the bottom of one page and neither would read as the ask.
   */
  solutionSlug?: string;

  /**
   * The leak map — a full band directly under the hero, drawn on both
   * diagnostic landing artboards and never built until 2026-09-07.
   *
   * `artwork` selects a `LandingArtwork` variant. It is stated rather than
   * derived from `${audience}/${offer}` because the paths are commercial
   * addresses that may be renamed and repriced (see the header), and a rename
   * must not silently swap the picture.
   *
   * Omit it and the band does not render — a wedge whose offer is not a
   * diagnosis has no leak to map.
   */
  leakMap?: {
    eyebrow: string;
    title: string;
    lede: string;
    artwork: 'dispatch-to-invoice' | 'flow-coverage' | 'lifecycle-email' | 'store-to-warehouse';
  };
  /**
   * The objections block. **This relaxes a documented rule, on the owner's
   * instruction (2026-09-07), and the rule is worth restating before you edit
   * it:** the route comment held that "there are no FAQs on a wedge,
   * deliberately: questions are what the call is for."
   *
   * What changed is the job the page has to do. These URLs go into cold email,
   * where the reader has no relationship to spend on a call to resolve a doubt
   * they could have resolved on the page — so an unanswered objection is not a
   * reason to book, it is a reason to close the tab.
   *
   * ⚠️ WHAT DID NOT CHANGE: **no `FAQPage` schema.** The accordion renders; the
   * markup does not. A wedge still refuses to present itself to an answer
   * engine as a browsable Q&A, for the same reason it emits no
   * `BreadcrumbList` — see the schema comment on the route.
   *
   * Keep these to real objections that block a signature. A question whose
   * answer is "book the call" belongs on the call.
   */
  objections?: FAQ[];
  /**
   * `TESTIMONIALS` ids for the proof band.
   *
   * WHY IDS AND NOT TEXT. Same reason `caseSlug` pulls rather than copies — a
   * re-typed quote is a quote that can drift from the one that was actually
   * given, and the drift is invisible.
   *
   * ⚠️ THIS IS WEAKER PROOF THAN AN APPROVED NAMED QUOTE, and it exists because
   * the strong version is unavailable: only two case studies carry
   * `quoteIsApproved`, and neither is email work, so both Shopify doors render
   * nothing in the quote band. `02-proof-inventory.md` §116 records that 26 of
   * the 30 testimonials are attributed only to the literal string "Upwork
   * client feedback". Render `label` and `source` as given and do not dress
   * them up — an unnamed review presented as a named one is the fabricated
   * testimonial this file already refuses elsewhere.
   *
   * The real fix is a permission, not a code change: get one email client to
   * approve a line, set `quoteIsApproved` on that case study, and the existing
   * named-quote band lights up on its own. Until then `namedQuoteId` leads
   * with a named client whose words fit the door.
   */
  quoteIds?: string[];
  /**
   * A named client's approved quote, by TESTIMONIALS id, for the dark named
   * band. It must belong to a `FEATURED_CLIENTS` record — that is where the
   * name, title and photo live. It wins over the case study's quote: a door
   * whose study has no cleared quote can still lead with a named client whose
   * words fit the audience. Henry (T032) on the Shopify and agency doors, whose
   * quote names e-commerce and long-term partnership.
   */
  namedQuoteId?: string;
  /**
   * T-29461 — the V4 template blocks. Every one is OPTIONAL and self-hiding: a
   * wedge that omits a field renders no section for it, never an empty box.
   * Words and numbers live here and nowhere in the JSX.
   *
   * ⚠️ NUMBERS. Every `value` below must trace to a row in
   * `../../zasya-strategy/00-claims-register.md`; `scripts/check-for-pages.mjs`
   * lists each number-ish token on the agency page and fails on one with no row.
   */

  /** Short label for the one CTA in the header bar. Falls back to a generic line. */
  headerCta?: string;
  /** Hero form variant. `agency` swaps the revenue select for agency + retained clients. */
  formVariant?: 'revenue' | 'agency';
  /** Heading and sub on the hero form card. Fall back to `cta` and a generic line. */
  formTitle?: string;
  formSub?: string;
  /** Example in the audit form's website field. Defaults to `yourstore.com`. */
  websitePlaceholder?: string;
  /**
   * The hero picture: the email the reader's client receives, overlapping a
   * dashed card that lists what we do behind it. Every word is data; omit it and the hero is copy +
   * form only.
   */
  heroArt?: {
    ariaLabel: string;
    fromAgency: string;
    fromClient: string;
    /** Two letters in the avatar square. */
    initials: string;
    subject: string;
    /** The demo email, drawn in HTML. Placeholder words only: no real brand, no portfolio image. */
    demo: { logo: string; kicker: string; headline: string; button: string; items: [string, string, string] };
    footer: string;
    layerTitle: string;
    checklist: string[];
    closing: string;
  };

  /** Steps listed under the hero form. When set, the "What happens next" band is not rendered. */
  heroSteps?: string[];
  /** Secondary link under the form and in the close, e.g. "Book 30 minutes". `href` is `BOOKING_URL`; the length must match the DeskChime event (30 min). */
  booking?: { label: string; closeLabel: string; href: string };
  /** The proof band as numbers: cleared stats, plus at most one named result. */
  proofBlock?: {
    eyebrow: string;
    title: string;
    lede: string;
    stats: WedgeStat[];
    /** One named client result. `caseSlug` is a CASE_STUDIES slug; the link is hidden if it does not resolve. */
    named?: { stats: WedgeStat[]; caseSlug: string; linkLabel: string };
    /** One mono line under the figures. Text only: "Klaviyo Partner Program" is never a badge or a tier. */
    facts?: string[];
  };
  /** The founder note, right after the proof band. */
  founder?: {
    heading: string;
    body: string;
    name: string;
    role: string;
    email: string;
    note: string;
    photo: { src: string; alt: string };
  };
  /** The review, then how a month runs. Replaces the generic "What you get" list when set. */
  review?: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; body: string }>;
    monthTitle: string;
    month: Array<{ label: string; body: string }>;
  };
  /** Kinds of work, described and never named, with portfolio samples. Hidden when `kinds` and `samples` are both empty. */
  work?: {
    eyebrow: string;
    title: string;
    lede: string;
    kinds: Array<{ kind: string; text: string }>;
    samples: Array<{ src: string; alt: string }>;
    caption: string;
  };
  /** Three-way comparison. The LAST column is ours. Cards at 720 and below, ours first. */
  comparison?: {
    eyebrow: string;
    title: string;
    caption: string;
    columns: [string, string, string];
    rows: Array<{ label: string; cells: [string, string, string] }>;
  };
  /** A one-line statement about a product we build. Text only: no link, outreach pages stay closed. */
  builtByUs?: { eyebrow: string; line: string };
  /** Closing band copy. Falls back to `cta`. */
  closeTitle?: string;
  closeLede?: string;
  /**
   * Overrides the byline under the approved case-study quote. Used where the
   * study's own byline names a company this page must not name.
   */
  quoteByline?: string;
  /** Button label. Matches `growth_os_verticals.cta` so the sequence and the page agree. */
  cta: string;
  /** Sent to /api/contact as the message body, so the inbox knows which door it came from. */
  requestLabel: string;
  seoTitle: string;
  seoDesc: string;
}

export const WEDGES: Wedge[] = [
  {
    audience: 'freight-operators',
    offer: 'leak-audit',
    websitePlaceholder: 'yourcompany.com',
    crumb: 'Dispatch-to-invoice leak audit',
    verticalId: 1,
    kind: 'diagnostic',
    eyebrow: 'For US freight, trucking and 3PL operators',
    title: 'Find where dispatch-to-invoice is leaking money.',
    heroLede:
      'Free dispatch-to-invoice leak audit + plan. We review your public quote, tracking and contact surface against the leak points we found rebuilding a US freight operator\u2019s core, and send you a written list of what\u2019s leaking and what to fix first. You keep the plan, no obligation.',
    offerLede:
      'Where it leaks: invoicing lags behind delivery, and disputes are settled by hunting for evidence.',
    lede:
      'Rate quoting is a person, not a system. Shipment data gets re-keyed between tools and invoicing lags behind delivery. Disputes are settled by hunting for evidence. Free dispatch-to-invoice leak audit + plan: we review your public quote, tracking and contact surface against the leak points we found rebuilding a US freight operator\u2019s core, and send you a written list of what\u2019s leaking and what to fix first. You keep the plan, no obligation.',
    deliverables: [
      'Your public quote, tracking and contact surface, mapped against the leak points we already know to look for',
      'Each one marked present, absent or unknown, then a written plan of what to fix first',
      'A written plan, plus a 12-minute walkthrough recorded for you',
      'Written from a freight operator\u2019s core we rebuilt and still run, not a template',
    ],
    // seo: the public surface map, doc: the marks and plan, video: the recorded
    // walkthrough, truck: the freight operator's core.
    deliverableIcons: ['seo', 'doc', 'video', 'truck'],
    sender: { name: 'Anoop Rajta', title: 'Director, Ecommerce & Logistics Solutions' },
    terms: ['Free audit', 'Written plan you keep', 'No obligation'],
    next: [
      'You send your name, email and website. No call and no access to your systems.',
      'We review your public quote, tracking and contact surface and write the plan.',
      'You keep the plan. If you want help with any of it, we scope that with you first. If not, that is fine.',
    ],
    proof: {
      named: true,
      heading: 'Built on a US freight operator\u2019s core',
      body:
        'A US regional freight operator whose core we rebuilt and still run: dynamic pricing, centralized order and shipment management, carrier API integrations, automated invoicing with a dispute review workflow, and a warehouse module. It is a live retainer, not a case study closed years ago — which is why the leak points are the ones we actually found.',
    },
    flow: {
      trigger: 'A shipment request arrives',
      // ⚠️ EVERY LEAK LINE HERE DESCRIBES A PATTERN WE LOOK FOR, not a finding
      // about the reader and not a count. "The seven places the freight client was
      // losing money" is a claim with no register row — see the file header —
      // so the page names the *kinds* of join that leak and marks the reader's
      // own as present, absent or unknown in the audit itself.
      steps: [
        { label: 'Quote', leak: 'Priced by a person, from memory and a spreadsheet — so the same lane quotes differently depending on who picks up.' },
        { label: 'Book', leak: 'Details re-typed from an email into the system that will carry them for the next week.' },
        { label: 'Dispatch', leak: 'Carrier chosen by habit rather than by current rate.' },
        { label: 'In transit' },
        { label: 'Proof of delivery', leak: 'POD lands in a phone gallery or an inbox, not against the shipment record.' },
        { label: 'Invoice', leak: 'Days between delivery and billing, every one of them financed by you.' },
        { label: 'Dispute', leak: 'Evidence assembled by hunting — and what cannot be found is written off.' },
        { label: 'Paid' },
      ],
      legend:
        'Each marked join is a place value falls out between two systems. The audit marks yours present, absent or unknown — no scoring, no adjectives.',
    },
    // T-29461: the study's own byline names the company; this page does not.
    quoteByline: 'Eugene Yesin, Chief Executive Officer',
    caseSlug: 'trend-transport-logistics-automation',
    deliverable: {
      intro: 'One page. These are its sections — you get the same shape whatever we find.',
      sections: [
        'How a customer asks you for a quote, and what happens on your site next',
        'What your tracking tells a customer, and what it does not',
        'Where a customer has to call or email for something your site could show',
        'How a customer would raise a dispute or ask for proof of delivery',
        'Re-keying and delivery-to-invoice time: marked unknown unless you tell us, with the questions to check inside your team',
        'Present / absent / unknown: every point, marked',
      ],
    },
    leakMap: {
      eyebrow: 'Where the money leaks',
      title: 'Five stages, two broken handovers.',
      lede:
        'Most freight operators lose margin in the same two places: data re-keyed between systems, and evidence assembled only after a dispute is opened. The audit marks each handover present, absent or unknown.',
      artwork: 'dispatch-to-invoice',
    },
    objections: [
      {
        q: 'We already run a TMS.',
        a: 'Most operators we look at do. The leaks we mark are not missing software — they are the joins between the steps your TMS already covers: a rate quoted from memory, a POD that lands in a phone gallery, days between delivery and billing.',
      },
      {
        q: 'You will not have access to our systems.',
        a: 'The audit does not need any. It reads your public quote, tracking and contact surface — what a customer or a carrier can already see — and marks each leak point present, absent or unknown. Unknown stays unknown; we do not guess to fill the page.',
      },
      {
        q: 'We are not a US operator.',
        a: 'The leak points come from rebuilding a US freight operator, so that is the map they were drawn against. Say where you run and we will tell you before you spend anything whether it transfers.',
      },
      {
        q: 'What does it cost?',
        a: 'Nothing. The audit and the written plan are free, and you keep the plan with no obligation. Your name, email and website to start, and no call required.',
      },
    ],
    quoteIds: ['T013', 'T027'],
    industrySlug: 'logistics',
    cta: 'Get the free leak audit',
    booking: { label: 'Prefer to talk? Book 30 minutes', closeLabel: 'Book 30 minutes', href: BOOKING_URL },
    requestLabel: 'Free Dispatch-to-Invoice Leak Audit (freight-operators/leak-audit)',
    seoTitle: 'Free Dispatch-to-Invoice Leak Audit',
    seoDesc:
      'Free dispatch-to-invoice leak audit for US freight, trucking and 3PL operators: a written plan of what is leaking and what to fix first.',
  },

  {
    audience: 'email-agencies',
    offer: 'production-partnership',
    crumb: 'Free production review',
    verticalId: 4,
    kind: 'productised',
    eyebrow: 'For email, retention and Klaviyo agencies',
    title: 'Production capacity that never appears in front of your client.',
    heroLede:
      'Free review: send us one client account. We review its flows and campaigns and give you a written plan you keep, with no call and no obligation. If it fits, your first month runs at half volume.',
    offerLede:
      'Built for what usually breaks: a freelancer who disappears mid-month, an in-house designer the margin cannot carry, a hiring decision with every new retainer.',
    lede:
      'You already own the client and the plan. What breaks is delivery \u2014 a freelancer disappears mid-month and takes the design system with them, an in-house designer costs more than the client margin allows, and every new retainer becomes a hiring decision. Free production review + plan: we review one client account\u2019s email production and send you a written plan of what we would take over and what to fix first. You keep the plan, no obligation.',
    deliverables: [
      'A free review of one client account: templates, build process and turnaround',
      'A written plan you keep, with no obligation to work with us',
      'If we work together: a named designer you brief directly, the same person next month',
      'An agreed monthly volume of campaigns and flow emails, built to your design system in your files',
      'Delivered on your schedule, with one consolidated revision pass',
      'We never appear in front of your client. That constraint is the product, not a limitation',
    ],
    terms: ['Free review of one account', 'Written plan you keep', 'No obligation'],
    next: [
      'You send your name and email. We reply within one working day to agree which client account to review.',
      'We review that account\u2019s email production and write you a plan.',
      'You keep the plan. If you want capacity behind your name, we agree the monthly volume and the cost with you before anything starts.',
    ],
    proof: {
      // ⚠️ `named: true` with nothing named, deliberately. `named: false`
      // renders "Named on request, with the client's permission" — a promise we
      // can NEVER keep here, because these are other agencies' clients and not
      // ours to offer. For this buyer the silence is the selling point, so the
      // body says so outright rather than implying modesty.
      named: true,
      heading: 'The production layer, under someone else\u2019s name',
      body:
        'We are already the production layer behind other retention agencies \u2014 lifecycle email, flows, campaigns and master template systems for their clients. You will not find their names on this page, or anywhere else on this site, and that is the point: the same discretion applies to yours.',
    },
    // No `caseSlug` on this door (Anil, 27 Nov 2026): its only exits are the form,
    // the booking link, the mailto and the privacy policy.
    objections: [
      {
        q: 'Will our clients ever know you exist?',
        a: 'No. The work ships under your footer, from your Klaviyo, in your process, and we work under your NDA.',
      },
      {
        q: 'Will you ever contact our clients?',
        a: 'No. We never approach your clients, during the engagement or after it ends, and that commitment is written into our agreement with you. If one of your clients ever contacts us directly, we send them back to you.',
      },
      {
        q: 'Who does the work, and when?',
        a: 'A named designer you brief directly, the same person next month, with our Klaviyo build team behind them. We work from India, so our hours overlap with Australian afternoons, and for US and UK teams the work moves forward while you sleep. Turnaround for each month\u2019s sends is agreed in the plan.',
      },
      {
        q: 'What does it cost?',
        a: 'The review is free, and nothing is billed if it isn\u2019t a fit. After that, we agree a monthly volume and the cost with you before anything starts.',
      },
    ],
    // T-29461: no testimonial block on this door (no `quoteIds`, no
    // `namedQuoteId`) — Anil, 27 Nov 2026. The proof is the numbers below.
    headerCta: 'Get the free review',
    formTitle: 'Request your review',
    formSub: 'Only name and work email are needed. No call required.',
    heroArt: {
      ariaLabel:
        'Illustration: a finished email in your client\u2019s inbox, sent from your agency. Behind it, Zasya\u2019s production checklist: designed to your brand system, built in your Klaviyo, test-sent on desktop and phone, scheduled.',
      fromAgency: 'Your Agency',
      fromClient: 'Your Client',
      initials: 'YA',
      subject: 'First look at the new season',
      demo: {
        logo: 'YOUR CLIENT',
        kicker: 'New season',
        headline: 'Made for slower mornings.',
        button: 'Shop the edit',
        items: ['Linen throw', 'Clay mug', 'Olive candle'],
      },
      footer: 'Sent by Your Agency \u00b7 Unsubscribe',
      layerTitle: 'Zasya \u00b7 behind your agency',
      checklist: [
        'Designed to your brand system',
        'Built in your Klaviyo',
        'Test-sent on desktop and phone',
        'Scheduled on your calendar',
      ],
      closing: 'Your client only ever sees the email.',
    },
    formVariant: 'agency',
    heroSteps: [
      'Anil replies from his own email. We work under your NDA.',
      'You share read access to one client account.',
      'You get the written plan.',
    ],
    booking: { label: 'Prefer to talk? Book 30 minutes', closeLabel: 'Book 30 minutes', href: BOOKING_URL },
    proofBlock: {
      eyebrow: 'Already behind other agencies',
      title: 'The production layer you never see on the invoice.',
      lede: 'We already produce lifecycle email behind other retention agencies. Their clients aren\u2019t ours to name, so these are the facts we can share.',
      stats: [
        { value: '50+', label: 'brands we have produced email for, most of them behind other agencies' },
        { value: '18+', label: 'months of continuous, month-over-month production' },
        { value: '5', label: 'agencies we already produce for, under their name' },
        { value: '2,000+', label: 'email production tasks delivered in the last 12 months' },
      ],
      // No named result on the agency door (Anil, 27 Nov 2026): the Gojiberry
      // figures are brand-door proof and live on that door only.
      facts: ['US \u00b7 UK \u00b7 AU clients', 'Klaviyo Partner Program', 'Built in your account, under your footer'],
    },
    founder: {
      heading: 'If you got an email from me, this is the page it pointed to.',
      body: 'I run Zasya, and I read every review request myself. If the account would be better served by someone else, I\u2019ll say so in the plan.',
      name: 'Anil Sharma',
      role: 'Founder',
      email: 'anil@zasyasolutions.com',
      note: 'I introduce you to the designer and the Klaviyo lead once we start.',
      photo: { src: '/assets/team/Anil-Sir.jpg', alt: 'Anil Sharma, founder of Zasya Solutions' },
    },
    review: {
      eyebrow: 'The free review',
      title: 'What you get, whether or not we work together.',
      items: [
        { title: 'One client account, read end to end', body: 'Flows, campaign production and the template system: what is live, what is missing, and where production time goes.' },
        { title: 'A written plan you keep', body: 'What to build or fix first, in order, written so your own team or anyone else can run it.' },
        { title: 'What a month with us would look like', body: 'A monthly volume of campaigns and flow emails, agreed before anything starts. The first month runs at half volume.' },
      ],
      monthTitle: 'Then, how a month runs',
      month: [
        { label: 'Brief', body: 'You send the plan and the month\u2019s sends.' },
        { label: 'Design', body: 'Built on the brand system you hand us, by the same named designer.' },
        { label: 'Your review', body: 'You see it before your client does. All feedback goes into one revision pass.' },
        { label: 'Ship', body: 'Built in your Klaviyo with your footer, test-sent, and scheduled on your calendar.' },
      ],
    },
    work: {
      eyebrow: 'The work',
      title: 'What we have produced behind other agencies.',
      lede: 'Described, not named. Discretion is the product.',
      kinds: [
        { kind: 'Flows', text: 'Launch and post-purchase flows for a US wellness clinic group, built to their established design system.' },
        { kind: 'Template systems', text: 'A master email template system, flow designs and monthly campaigns for a US food DTC brand.' },
        { kind: 'Monthly campaigns', text: 'Monthly campaign programs for brands in apparel, drinkware, health and home, across the US, UK and Australia.' },
        { kind: 'Strategy', text: 'A full Klaviyo account audit for a US food ecommerce brand, delivered as a report the agency could hand to its client.' },
      ],
      samples: [
        { src: '/assets/emails/email-06-top.webp', alt: 'Product collection email design: totes on a beach background' },
        { src: '/assets/emails/email-16-top.webp', alt: 'Pet product email design with a call to action' },
        { src: '/assets/emails/email-19-top.webp', alt: 'Home and sleep product email design' },
      ],
      caption: 'Email designs from our portfolio.',
    },
    comparison: {
      eyebrow: 'Three ways to staff production',
      title: 'Every new retainer shouldn\u2019t be a hiring decision.',
      caption: 'Freelancer, in-house designer and production partner compared',
      columns: ['Freelancer', 'In-house designer', 'Production partner'],
      rows: [
        { label: 'When someone leaves', cells: ['The work, and often the design system, goes with them', 'You hire again', 'A named designer, with a team behind them'] },
        { label: 'Cost against client margin', cells: ['Per hour or per email', 'A salary, whether the work is there or not', 'A fixed monthly fee, scaled by volume'] },
        { label: 'A new retainer means', cells: ['Finding more freelance time', 'A hiring decision', 'You change the monthly volume'] },
      ],
    },
    builtByUs: {
      eyebrow: 'Built by us',
      // Plain text on purpose: outreach pages do not link into the main site.
      line: 'We also build DialOnCloud, the email and SMS campaign system our own outreach runs on.',
    },
    closeTitle: 'Line up production capacity before your next retainer starts.',
    closeLede: 'Start with the free review of one client account. You keep the plan either way.',
    cta: 'Get the free production review',
    requestLabel: 'Free Production Review (email-agencies/production-partnership)',
    seoTitle: 'Free Email Production Review for Agencies',
    seoDesc:
      'Free production review of one client account for email and retention agencies, with a written plan. A named designer, built to your design system.',
  },

  // ⚠️ B1 BEFORE B2. `primaryOfferFor` returns the first match, so this order
  // decides where a trimmed `/for/shopify-brands` link lands. The teardown is
  // the smaller ask and the right destination for someone who arrived without
  // the sequence that sells the build.
  {
    audience: 'shopify-brands',
    offer: 'flow-coverage',
    crumb: 'Flow coverage audit',
    // The lifecycle-email solution page carries the teardown, not the build.
    // `first-three-flows` is already on /industries/ecommerce, and a reader who
    // has just read what the system does is being asked what they have — which
    // is the diagnostic's question, not the build's.
    solutionSlug: 'email-marketing-automation',
    verticalId: 5,
    kind: 'diagnostic',
    eyebrow: 'For Shopify brands already sending email',
    title: 'Find out which revenue-bearing flows you are actually running.',
    heroLede:
      'Free Klaviyo flow coverage audit + plan. We check which revenue-bearing flows your account runs and send you a written list of what\u2019s missing or stale and the three gaps to close first. You keep the plan, no obligation.',
    offerLede:
      'Nobody owns retention, so nothing tells you what share of revenue automation is really carrying. Each flow is marked live, stale or never built.',
    lede:
      'Flows get built once and never revisited, and revenue leaks between them. Nobody owns retention \u2014 it is whoever has time this week \u2014 so nothing tells you what share of revenue automation is really carrying. Free Klaviyo flow coverage audit + plan: we check what you run against the revenue-bearing set, mark each flow live, stale or never built, and send you a written plan with the three gaps worth closing first. You keep the plan, no obligation.',
    deliverables: [
      'Every revenue-bearing flow, checked against what your account actually runs',
      'Each one marked live, stale or never built, with no scoring',
      // Was "Three fulfillment gaps" — a paste artifact from the freight door.
      // Nothing else on this page mentions fulfillment: the lede promises "the
      // three gaps worth closing first", `deliverable.sections` says "Three
      // gaps, ranked", and the offer is a Klaviyo flow teardown for a brand
      // that already sends. One line naming a different problem is enough to
      // make a prospect think the page was written for someone else.
      'Three gaps in coverage, ranked by what they are costing you',
      'A written plan, plus a 15-minute walkthrough recorded for you',
    ],
    terms: ['Free audit', 'Written plan you keep', 'No obligation'],
    next: [
      'You send your name, email and website. No call required.',
      'We reply and ask for read-only access to your Klaviyo account. We can look, but not change or send anything.',
      'We check which revenue-bearing flows you run and write the plan.',
      'You keep the plan. If you want help closing any of the gaps, we scope that with you first. If not, that is fine.',
    ],
    proof: {
      named: true,
      heading: 'Built on Gojiberry',
      body:
        'A Shopify brand whose Klaviyo lifecycle we built and ran, with most of its revenue coming from automated flows. The audit checks your account against the same flow set, which is why it is a comparison, not a checklist.',
    },
    flow: {
      trigger: 'A first-time visitor lands',
      // These are coverage checks, not a sequence — a customer does not pass
      // through all nine. Each `leak` is the failure the teardown looks for at
      // that flow, which is what makes it a comparison rather than a checklist.
      steps: [
        { label: 'Welcome', leak: 'Built once at launch, never revisited — still selling last year\u2019s hero product.' },
        { label: 'Browse abandon', leak: 'Missing entirely in most accounts, or firing on every pageview.' },
        { label: 'Cart abandon', leak: 'Fires on every cart the same way, with no account of what was in it or whether the customer came back on their own.' },
        { label: 'Checkout abandon', leak: 'Overlaps cart abandon and quietly suppresses it, so both under-send.' },
        { label: 'Post-purchase', leak: 'Ends at the shipping confirmation, which is where retention should start.' },
        { label: 'Replenishment', leak: 'Timed to a guess rather than to the product\u2019s actual reorder cycle.' },
        { label: 'Winback', leak: 'Aimed at everyone who has gone quiet at once, rather than at the customers who were worth winning back.' },
        { label: 'Sunset', leak: 'Absent, so unengaged subscribers inflate the list and the bill.' },
        { label: 'VIP' },
      ],
      legend:
        'Each marked flow is a failure we see repeatedly. The audit marks yours live, stale or never built.',
    },
    caseSlug: 'gojiberry-klaviyo-automation',
    deliverable: {
      intro: 'One page. These are its sections \u2014 you get the same shape whatever we find.',
      sections: [
        'Every revenue-bearing flow, marked live / stale / never built',
        'What each live flow sends, and when it last changed',
        'Where two flows overlap and quietly suppress each other',
        'What share of revenue your automation is carrying today',
        'Three gaps, ranked \u2014 which to close first, and why that one',
      ],
    },
    leakMap: {
      eyebrow: 'Where the revenue leaks',
      title: 'Five stages, two missing flows.',
      lede:
        'Coverage gaps rarely look dramatic — a journey simply has no flow at the point where intent is highest. The audit marks every flow live, partial or missing.',
      artwork: 'flow-coverage',
    },
    objections: [
      {
        q: 'Do you need access to our Klaviyo?',
        a: 'Yes, read-only, after you ask for the audit. We need it to see which flows are live and what they earn. We cannot change or send anything, and you can remove the access when the audit is done.',
      },
      {
        q: 'We already have an email agency.',
        a: 'Then keep them. The audit is a document, not a pitch to replace anyone — it maps what your account actually runs against the revenue-bearing set. If it finds nothing your agency has not already covered, that is what the page will say.',
      },
      {
        q: 'Our list is already burnt.',
        a: 'Then your first gap is deliverability, not a missing flow, and the audit says so rather than recommending more sends. Sending harder into a damaged reputation makes it worse.',
      },
      {
        q: 'What if you find nothing wrong?',
        a: 'You keep the page and the walkthrough, and you have a current map of your own automation — which almost nobody does. The deliverable is the same either way: we report what the account runs, we do not grade it.',
      },
      {
        q: 'What does it cost?',
        a: 'Nothing. The audit and the written plan are free, and you keep the plan with no obligation. There is nothing to cancel and no call required to start.',
      },
    ],
    quoteIds: ['T016', 'T010', 'T021'],
    namedQuoteId: 'T032',
    industrySlug: 'ecommerce',
    cta: 'Get the free flow coverage audit',
    booking: { label: 'Prefer to talk? Book 30 minutes', closeLabel: 'Book 30 minutes', href: BOOKING_URL },
    requestLabel: 'Free Flow Coverage Audit (shopify-brands/flow-coverage)',
    seoTitle: 'Free Klaviyo Flow Coverage Audit',
    seoDesc:
      'Free Klaviyo flow coverage audit for Shopify brands: which revenue-bearing flows you run, what each is missing, and a written plan of what to fix first.',
  },

  {
    audience: 'shopify-brands',
    offer: 'first-three-flows',
    crumb: 'First three flows plan',
    verticalId: 5,
    kind: 'productised',
    eyebrow: 'For Shopify brands with no lifecycle email yet',
    /* ⚠️ ONE SENTENCE, NOT TWO (2026-09-10). This read "Welcome, checkout and
       post-purchase. Built, tested, live." — two complete sentences in a single
       unbroken h1 row, since the wedge template passes `titleLines={[title]}`.
       A colon carries the same beat the full stop did and leaves the row able to
       break wherever the measure needs it. The owner's rule for h1s is in the
       hero note in `src/data/lifecycleEmail.ts`.

       ⚠️ THE COLON REPLACED AN EM DASH ON 2026-09-11, and must not revert. An em
       dash in a headline now reads as machine-written to most people, which is
       the whole reason for that pass; the colon is the one mark that holds a
       single row together without it. The structural fix — a two-row title,
       which would need the wedge template to stop passing `[title]` as one
       line — was considered and deliberately left alone. */
    title: 'Welcome, checkout and post-purchase: your first three flows, planned',
    heroLede:
      'Free audit + plan for your first three flows. We look at your Shopify store and send you a written plan for the welcome, abandoned checkout and post-purchase flows: what to build first and what each one needs. You keep the plan, no obligation.',
    offerLede:
      'A plan written for your store and what you sell, so something follows up when a customer leaves. No retainer.',
    lede:
      'Every send is a manual campaign, so nothing runs while you sleep and nothing follows a customer who left. Free audit + plan for your first three flows: we look at your Shopify store and send you a written plan for the welcome, abandoned checkout and post-purchase flows, covering what to build first and what each one needs. You keep the plan, no obligation.',
    deliverables: [
      'A written plan for the welcome, abandoned checkout and post-purchase flows',
      'What each flow needs: its trigger, its segment, its exit condition and the Shopify data behind it',
      'What each flow needs from Shopify and your email tool before it can run',
      'The order to build them in, and why that order',
      'Suppression rules, so the three never talk over each other',
      'A plan your own team or another agency can build from',
    ],
    terms: ['Free audit', 'Written plan you keep', 'No obligation'],
    next: [
      'You send your name, email and website. No call required.',
      'We look at your store and write the plan for your first three flows. You do not need Klaviyo yet.',
      'You keep the plan. If you want us to build the flows, we scope that with you and agree the cost in writing before any work starts. If not, that is fine.',
    ],
    proof: {
      named: true,
      heading: 'Built on The Beard Club',
      body:
        'A Shopify brand whose platform we rebuilt end to end \u2014 subscriptions, fulfillment, order auditing, and the Klaviyo event pipeline underneath all of it. Wiring events correctly is what decides whether a flow fires on the right order at the right moment, and it is the part a template build gets wrong first.',
    },
    flow: {
      trigger: 'A shopper visits your store',
      // The three flows, placed where they belong in a shopper's path. A step
      // with a `leak` is where one of the three flows is missing today.
      steps: [
        { label: 'Joins your list', leak: 'No welcome email, so the first thing they hear from you is the next campaign.' },
        { label: 'Starts checkout', leak: 'They leave, and nothing follows up.' },
        { label: 'Buys', leak: 'The order confirmation goes out, then nothing helps them use it or come back.' },
        { label: 'Buys again' },
      ],
      legend: 'Each marked step is where one of the three flows belongs.',
    },
    caseSlug: 'the-beard-club-ecommerce-platform',
    deliverable: {
      intro: 'What the plan covers. It is the same shape whatever we find.',
      sections: [
        'The three flows, each with its own segment and its own exit condition',
        'The Shopify data and events each one needs',
        'Suppression, so the three never talk over each other',
        'How to attribute revenue back to the flow that earned it',
        'The build order, and what each step needs from your team',
      ],
    },
    // No industrySlug on purpose. /industries/ecommerce carries B1; a page with
    // two offers is a menu, and the menu is what the wedge exists to replace.
    objections: [
      {
        q: 'Why only three flows?',
        a: 'Because these three carry the revenue and the rest argue about the margin. Welcome, checkout and post-purchase built properly beat nine flows half-built, and you can see what they earn before you commit to more.',
      },
      {
        q: 'We already have a welcome flow.',
        a: 'Then the plan covers the other two first, and what to check in the one you have. If you already run several flows, the free flow coverage audit is a better fit.',
      },
      {
        q: 'Do we need Klaviyo first?',
        a: 'No. The plan works before you have set it up. If you use a different email tool, tell us when we reply.',
      },
      {
        q: 'What if the plan shows you are not needed?',
        a: 'Then you keep the plan and use it however you like. We would rather you had a clear list than a sales call.',
      },
      {
        q: 'What does it cost?',
        a: 'The audit and the written plan are free. If you want us to build the flows, we scope that with you and agree the cost in writing before any work starts.',
      },
    ],
    quoteIds: ['T016', 'T020', 'T019'],
    namedQuoteId: 'T032',
    cta: 'Get the free flow plan',
    booking: { label: 'Prefer to talk? Book 30 minutes', closeLabel: 'Book 30 minutes', href: BOOKING_URL },
    requestLabel: 'Free First Three Flows Plan (shopify-brands/first-three-flows)',
    seoTitle: 'Free Plan for Your First Three Flows',
    seoDesc:
      'Free audit and written plan for your first three Klaviyo flows: welcome, abandoned checkout and post-purchase, planned off your Shopify catalog.',
  },

  // T-30349. LAST on purpose: `primaryOfferFor('shopify-brands')` returns the
  // first match, so the bare /for/shopify-brands link must keep landing on the
  // flow coverage audit. A test pins that.
  {
    audience: 'shopify-brands',
    offer: 'integration-audit',
    websitePlaceholder: 'yourstore.com',
    crumb: 'Integration audit',
    verticalId: 8,
    kind: 'diagnostic',
    eyebrow: 'For Shopify brands with a warehouse, 3PL or ERP behind the store',
    title: 'Find where orders get stuck between Shopify and your warehouse.',
    heroLede:
      'Free Shopify integration audit + plan. We review what your store shows customers, from product page to tracking and returns, and send you a written list of where it looks disconnected from the systems behind it and what to fix first. You keep the plan, no obligation.',
    offerLede:
      'Where it breaks: orders are re-keyed, stock counts disagree, and tracking never makes it back to the store.',
    lede:
      'Orders are re-keyed, stock counts disagree, and tracking never makes it back to the store. Free Shopify integration audit + plan: we review what your store shows customers, from product page to tracking and returns, and send you a written list of where it looks disconnected from your warehouse, 3PL or ERP and what to fix first. You keep the plan, no obligation.',
    deliverables: [
      'Your public store, checked from product options to shipping, tracking and returns pages',
      'Each connection point marked connected, disconnected or unknown',
      'A written plan of what to fix first, and why that order',
      'The questions to ask your warehouse, 3PL or ERP team about anything we cannot see from outside',
    ],
    terms: ['Free audit', 'Written plan you keep', 'No obligation'],
    next: [
      'You send your name, email and website. No call and no access to your systems.',
      'We review your public store and write the plan.',
      'You keep the plan. If you want help with any of it, we scope that with you first. If not, that is fine.',
    ],
    // Named, like first-three-flows. The body is the approved one-line account
    // of the platform work, word for word; no other client fact goes here.
    proof: {
      named: true,
      heading: 'Built on The Beard Club',
      body:
        'We ran a full platform migration with subscriptions, fulfillment, a Klaviyo event pipeline, order auditing and fraud handling.',
    },
    flow: {
      trigger: 'A customer places an order',
      // Patterns we look for, never findings about the reader.
      steps: [
        { label: 'Order', leak: 'Custom options arrive as a note somebody re-types.' },
        { label: 'Stock', leak: 'The store and the warehouse keep separate counts.' },
        { label: 'Warehouse', leak: 'Orders are exported by hand because the 3PL has no connector.' },
        { label: 'Shipping', leak: 'Tracking lives in the carrier’s system, not the store’s.' },
        { label: 'Delivery' },
        { label: 'Returns', leak: 'The refund, the restock and the support ticket are three separate jobs.' },
        { label: 'Support' },
      ],
      legend:
        'Each marked step is a kind of break we look for. The audit marks yours connected, disconnected or unknown, with no scoring.',
    },
    caseSlug: 'the-beard-club-ecommerce-platform',
    deliverable: {
      intro: 'One page. These are its sections, and you get the same shape whatever we find.',
      sections: [
        'How products with options reach the order',
        'What your store says about stock',
        'What a customer sees after ordering: shipping, tracking, delivery',
        'How a return starts, and where it goes',
        'What we could not see from outside, with the questions to ask your team',
        'Connected, disconnected or unknown: every point, marked',
      ],
    },
    leakMap: {
      eyebrow: 'Where orders get stuck',
      title: 'Five stages, two broken handovers.',
      lede:
        'The store is rarely the problem. Orders get stuck on the way to the warehouse, and shipping status gets stuck on the way back. The audit marks each connection connected, disconnected or unknown.',
      artwork: 'store-to-warehouse',
    },
    objections: [
      {
        q: 'Our apps already connect everything.',
        a: 'Then the plan will say so for every point we can see. Apps usually cover the standard path. The audit looks at what falls outside it: custom options, partial shipments, returns.',
      },
      {
        q: 'You will not have access to our systems.',
        a: 'The audit does not need any. It reads what a customer can already see. Anything we cannot see stays marked unknown, and we do not guess.',
      },
      {
        q: 'Our 3PL or ERP has no Shopify connector.',
        a: 'That is one of the things the plan covers: what would have to pass between the two systems, and in what order to build it.',
      },
      {
        q: 'What does it cost?',
        a: 'Nothing. The audit and the written plan are free, and you keep the plan with no obligation. Your name, email and website to start, and no call required.',
      },
    ],
    quoteIds: ['T016', 'T010', 'T013'],
    namedQuoteId: 'T032',
    cta: 'Get the free integration audit',
    booking: { label: 'Prefer to talk? Book 30 minutes', closeLabel: 'Book 30 minutes', href: BOOKING_URL },
    requestLabel: 'Free Shopify Integration Audit (shopify-brands/integration-audit)',
    seoTitle: 'Free Shopify Integration Audit',
    seoDesc:
      'Free Shopify integration audit for brands with a warehouse, 3PL or ERP: a written plan of where orders get stuck and what to fix first.',
  },
];

/** Every wedge as a route param pair — feeds generateStaticParams. */
export function wedgeParams() {
  return WEDGES.map((wedge) => ({ audience: wedge.audience, offer: wedge.offer }));
}

/** Resolve a wedge from its two path segments. */
export function findWedge(audience: string, offer: string): Wedge | undefined {
  return WEDGES.find((wedge) => wedge.audience === audience && wedge.offer === offer);
}

/**
 * The offer a bare `/for/<audience>` should land on.
 *
 * First match wins, so ordering in WEDGES is the ranking — and that is a live
 * decision now, not a hypothetical: **Shopify brands has two offers**, and the
 * array puts the Flow Coverage Audit ahead of the First Three Flows
 * plan. Someone who trimmed the last segment off a link did not arrive
 * through the sequence that sells the build, so they get the smaller ask.
 *
 * ⚠️ Reordering WEDGES silently changes where a trimmed link lands. It is a
 * commercial decision wearing the clothes of a formatting one.
 */
export function primaryOfferFor(audience: string): Wedge | undefined {
  return WEDGES.find((wedge) => wedge.audience === audience);
}
