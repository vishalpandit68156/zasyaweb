/**
 * `/email-marketing-agency/` — the lifecycle email landing page.
 *
 * ── Why this is a page and not a section of the solution page ───────────────
 *
 * The V4 canvas draws **two** email artboards, and they are different pages:
 *
 *   · `solution-email-marketing-automation.dc.html` — crumb
 *     `Home › Solutions › Lifecycle Email Automation`. The catalog entry.
 *   · `lp-lifecycle-email.dc.html` — crumb `Home › Lifecycle email`, top level,
 *     no Solutions parent. Sixteen bands, its own argument, its own close.
 *
 * Only about five of the landing board's bands were ever ported, and they were
 * transplanted into the solution template — which `doc/v4-conformance.md`
 * records as an open defect ("the two drawings disagree about that page. A
 * design question, not an implementation one"). This file is the other half of
 * that resolution: the landing page exists, at its own address, as drawn.
 *
 * ── It is NOT a wedge, and must not become one ──────────────────────────────
 *
 * `../../zasya-strategy/12-positioning-and-site-direction.md` §5 lists Vertical
 * 2, "Lifecycle Email & Retention", as a **parent** whose door is "none —
 * parents never send". Nothing cold is sent to this URL. It is the deep page a
 * warm reader is given: from the nav, from `/industries/ecommerce`, or from a
 * conversation already in progress.
 *
 * It keeps the nav and the footer while `/for/*` does not. The wedge rule
 * exists because a cold prospect must not be able to browse out of the funnel;
 * a reader who arrived here has not been sent an offer, so the nav is not a
 * leak — it is how they check us out, which is the job of this page. The
 * breadcrumb *is* suppressed (see `Breadcrumbs`): a trail is the one piece of
 * chrome that invites a reader back up into the catalog.
 *
 * ── The board is ported in full ─────────────────────────────────────────────
 *
 * All sixteen bands, in the drawn order, on the drawn grounds. An earlier pass
 * shipped eleven and this comment used to list the five it left out — the
 * framework tablist, the six full-height campaign frames, the Beard Club proof
 * block, the reversed second marquee, the two-tier offer and the eight-field
 * form. They are all built. **Do not treat any band here as optional**; if one
 * looks redundant, that is a conversation with the drawing, not a quiet delete.
 *
 * Two things still differ from the board on purpose:
 *
 *   · **The second offer tier is free, where the board sells it.** The board
 *     says "fixed fee, credited against the project". That shipped as a badge
 *     reading FIXED FEE with no amount, because the term had no row in
 *     `growth_os_verticals` and a price on a landing page is the exact thing
 *     the claims rule exists to stop. On 2026-09-09 the owner made the audit
 *     free outright, so there is no longer a fee to name — see the note on
 *     `audit`, including the live page it now disagrees with.
 *   · **The form's intro says "the questions below", not "the five questions
 *     below".** The board draws five over eight fields, and a reader can count.
 *
 * ── Claims ─────────────────────────────────────────────────────────────────
 *
 * ⚠️ Every band here is qualitative or a scope commitment. The only figures on
 * the page come from `SOLUTIONS → email-marketing-automation.proofStat`, which
 * is itself copied from `CASE_STUDIES → gojiberry-klaviyo-automation` and
 * cleared in `../../zasya-strategy/00-claims-register.md` §E. Do not add a
 * figure here.
 *
 * ⚠️ Two soft counts from the artboard were dropped, not reworded: "in almost
 * every account we open" on the leaks heading, and "more than once" twice in
 * the objections. Each is a frequency claim about our own book with nothing
 * behind it, and each sentence works without it.
 *
 * ⚠️ The brand row on the artboard — five client names and MySpaCover — is not
 * ported. Three of those names appear nowhere else on
 * this site, and `wedges.ts` states the rule: a page repeats a name the site
 * already publishes, it never introduces a new one. A client name is itself a
 * claim about a relationship (`00-claims-register.md` §D4).
 */

import type { FAQ, SourceChain } from './index';
import type { Stage } from '@/components/v3/StageSwitcher';
import type { OfferTier } from '@/components/v3/OfferPair';
import type { LogoGroup } from '@/components/v3/LogoGroups';
import { BOOKING_URL } from '@/lib/booking';

export interface LeakCard {
  /** "LEAK 01" — the artboard's label, not a ranking. */
  tag: string;
  title: string;
  body: string;
}

export interface ContrastRow {
  /**
   * The dimension being compared — the row's own heading in the left column.
   *
   * Added 2026-09-09 when the band became a table. Before that it was two
   * independent lists that happened to have equal length, so nothing said
   * which `them` a given `us` was answering; a reader had to count. The label
   * is what makes a row a row.
   */
  label: string;
  them: string;
  us: string;
}


export interface DeliverabilityCard {
  tag: string;
  title: string;
  body: string;
}

/** Two wirings of the same flow, side by side. No numbers — the claim is structural. */
export interface RootCauseData {
  eyebrow: string;
  title: string;
  lede: string;
  columns: [SourceChain, SourceChain];
  note: string;
}

/** One fact about the send path we built. No figures — every one is a mechanism. */
export interface EngineFact {
  n: string;
  title: string;
  body: string;
}

export interface Phase {
  tag: string;
  window: string;
  title: string;
  points: string[];
}

/**
 * One YouTube Short from `@ZasyaMedia`. The id is the 11-character segment of
 * `youtube.com/shorts/<id>`; `title` is the video's own title, verbatim, so the
 * card names the thing the player then shows.
 */
export interface ShortVideo {
  id: string;
  title: string;
  /** Thumbnail URL from the Data API. Absent on the hand-picked list, which uses `maxresdefault.jpg`. */
  thumb?: string;
}

export const LIFECYCLE_EMAIL = {
  seoTitle: 'Lifecycle Email on Real Fulfillment Data',
  seoDesc:
    'Most lifecycle email fires on website events. We wire it to order, stock and fulfillment state — then rebuild deliverability, attribution and the flows on top of it.',

  hero: {
    /**
     * ⚠️ "VERIFIED CLIENT REVIEWS" CAME OUT on 2026-09-08. What backed it was
     * four anonymous strings attributed to "Upwork client feedback" —
     * `ProofQuotes.tsx` records that 26 of the 30 testimonials carry no more
     * than that. "Verified" was doing unearned work in the first three words a
     * stranger reads.
     *
     * ⚠️ "CLIENT REVIEWS · ENGINEERING SINCE 2015" REPLACED IT AND THEN CAME
     * OUT TOO, on 2026-09-09. It was a credential where the page needed a
     * thesis: "client reviews" is a category, not a claim, and it asserted
     * nothing a reader could act on. The eyebrow now states the capability the
     * whole page argues for.
     *
     * WHY THIS SENTENCE. It plants "warehouse" one line before the h1 accents
     * that exact word — the eyebrow poses the combination, the headline lands
     * it. The two are written as a pair; changing one without the other breaks
     * the setup. It is also the `contrast` band's argument in eight words, so
     * the page opens and closes on the same claim.
     *
     * It carries NO credential and NO figure, which is deliberate — the
     * checkable ones are already in this hero as the Klaviyo and Shopify pills
     * under the buttons, and "since 2015" survives in `framework.note`. Do not
     * reintroduce a year count here; `00-claims-register.md` §0 struck those.
     */
    badge: 'We wire the warehouse and write the email',
    /**
     * ⚠️ ONE SENTENCE ACROSS TWO ROWS. THE ROWS ARE A LINE BREAK, NOT
     * PUNCTUATION. This was two complete sentences — "Your flows fire on
     * clicks." / "Ours fire on the warehouse." — under `accentFromLine={1}`,
     * which tints the whole of row two. The owner's direction on 2026-09-09 was
     * that a row must not end in a full stop, and that the accent belongs on the
     * single word carrying the punch rather than on a whole clause. That is the
     * same device as `retention.titleAccent` below, and the two should stay in
     * step.
     *
     * The sentence itself is unchanged and deliberately so: the 2026-09-08 audit
     * found it the strongest on the page, and re-breaking it saved no words.
     * Only the punctuation and the accent moved.
     *
     * ⚠️ ROW ONE TAKES NO PUNCTUATION AT ALL (2026-09-11). It used to close on
     * an em dash. The owner's direction was that an em dash in a headline is now
     * the clearest tell that a machine wrote the line, and it is to be avoided
     * in headings wherever it can be. Nothing was lost removing it: the hero
     * composer gives each row its own block element, so the break is structural
     * and the dash was carrying no work the line break was not already doing.
     * **Do not re-add a dash, a comma or a colon here.**
     *
     * ⚠️ THE BREAK MUST STAY EXACTLY HERE. Row one ends on "clicks", so the
     * contrast lands as the eye returns to the left. Moving the split moves the
     * beat.
     *
     * ⚠️ THIS PAGE NO LONGER PASSES `accentFromLine`. It builds a `titleNode`
     * instead — see the hero in `src/app/email-marketing-agency/page.tsx`. The board
     * always drew an inline accent and the line-level prop could not express
     * one; fourteen other pages still use it and are untouched — thirteen
     * index heroes plus the 404. (Counted 2026-09-10; this said fifteen.)
     *
     * `accentWord` must appear verbatim in `titleLineTwo` or the composer
     * renders the row whole and unaccented.
     */
    titleLineOne: 'Your flows fire on clicks',
    titleLineTwo: 'ours fire on the warehouse',
    accentWord: 'warehouse',
    /**
     * Cut to ONE LINE on 2026-09-09, from 26 words to 9. The board's is 30 and
     * an earlier pass here took it to 26 — a note above this said "30 to 20",
     * which was never true of the string it sat on.
     *
     * WHY ONE LINE. The walkthrough video sits below this whole stack, and at
     * three wrapped lines it was landing ~700px down — under the fold on a 13"
     * laptop and on every phone. A page a stranger reaches from a cold email
     * cannot spend its first screen on prose.
     *
     * WHAT CAME OUT, AND WHERE IT WENT:
     *   · "by the engineers … not an agency" — carried below, and better, as
     *     the `contrast` band's own heading: "An email agency can't fix a data
     *     problem. We're not an email agency." Nothing is lost.
     *   · "for D2C brands" — the audience qualifier. ⚠️ RESTORED 2026-09-09
     *     after the copy audit: nothing above the fold said who the page was
     *     for, and every band from `leaks` down assumes it. It went back in as
     *     a LEADING "D2C" rather than the original trailing phrase, which is
     *     what keeps the line at its old length — see the character count
     *     below. Do NOT solve this by editing `badge`, which has its own
     *     history above.
     *
     * What is left is the falsifiable half: the specific thing the flows read,
     * which is exactly what the h1 sets up.
     *
     * ⚠️ 61 characters against the 58ch cap on `.v3-hero-lead` (`v3.css`). It
     * fits, but there is no room — anything longer wraps and undoes the point.
     * The 2026-09-09 rewrite bought the audience qualifier for free by moving
     * "D2C" to the front and dropping "your": same 61 characters, one more fact.
     * Any future edit here has to hold that line.
     */
    lede: 'Lifecycle email built on your real order and fulfillment data.',
    /**
     * T-28778: the cold-outreach first screen. The offer line is `lede` above
     * (positioning-2026-11.md §5: lifecycle email on the brand's own order and
     * fulfillment data). The proof is ONE cleared figure, taken verbatim from
     * `retention.stats[0]` (register §E, the cleared Gojiberry set) and
     * unnamed, because the client's name is still unpermitted on this page
     * (§D4); tests/lifecycleFirstScreen.test.ts fails if the two drift apart.
     * `dialoncloud` is one line, no claim beyond the product's own record.
     */
    proof: { value: '$14K+', label: 'Email revenue generated, one client' },
    dialoncloud: {
      text: 'Built by the team behind DialOnCloud, the campaign system that works with the AI you already use.',
      linkLabel: 'See DialOnCloud',
      href: '/products/dialoncloud/',
    },
    more: {
      summary: 'See how the program works',
      note: 'Where flows leak, how we wire them to fulfillment data, deliverability and the first thirty days.',
    },
    /* ⚠️ WAS 'Get a free 30-min teardown' until 2026-09-09. "Free" now belongs
       to the audit report, not to a call — a thirty-minute call being free is
       assumed, so the word was spent on nothing. See the note on `audit`. */
    primaryLabel: 'Book a value call',
    primaryHref: '#start',
    secondaryLabel: 'Get the free audit',
    secondaryHref: '#audit',
    /**
     * ⚠️ KLAVIYO AND SHOPIFY, AND NOTHING ELSE FROM THE OLD WALL.
     * `00-claims-register.md` §0 struck "Partner logo wall — Strip.
     * `Klaviyo · AWS · Shopify · OpenAI · Twilio` presented as a logo wall
     * implies partnerships that do not exist." Klaviyo survived on a confirmed
     * third-party status; Shopify was removed here on 2026-09-08 on that same
     * basis and RESTORED on 2026-09-09, when the owner attested to the
     * partnership and to partner-account access used on client ecommerce work.
     * §E carries the row.
     *
     * ⚠️ THE SHOPIFY ROW IS ATTESTED, NOT LINKED. Shopify runs a public partner
     * directory, so a reader can check this and we cannot: the listing URL has
     * to land in §E to close it. This is the first claim on the site standing
     * on attestation alone, which is why it says so here.
     *
     * AWS, OpenAI and Twilio stay struck. Two names surviving a five-logo
     * strike is not license to restore the rest.
     */
    partners: ['Klaviyo', 'Shopify'],
  },

  /**
   * The retention block — band 02's argument, beside its evidence.
   *
   * ── What it replaced ────────────────────────────────────────────────────
   *
   * A full-shell row of four tiles under the marquee, with no heading and no
   * copy: three figures, a badge, a source line. It read as a strip of chrome
   * rather than as a claim somebody was making. The reference the owner
   * supplied puts a headline, a paragraph and the page's CTA in the left half
   * and folds the same four tiles into a 2x2 quad on the right, which is the
   * layout ported here.
   *
   * The marquee still renders FIRST. The heading captions work already on
   * screen; it does not gate it. See the note on this band in
   * `src/app/email-marketing-agency/page.tsx`.
   */
  retention: {
    /* The accent half renders as an italic <em> inside the h2. The reference
       sets its last word in italic accent and that is the block's whole
       typographic device; it is the one surface detail of that design we take
       literally, because it costs nothing and needs no new typeface. */
    title: 'Revenue your list already',
    titleAccent: 'owes you.',
    body:
      'We run the whole lifecycle program — strategy, copy, design, build and ' +
      'deliverability — on your Klaviyo account, so the list you already paid to ' +
      'build starts paying for itself.',
    /* The page's one offer and its one anchor. Do not invent a second CTA
       label: `hero.primaryLabel` and the offer band both say this, and
       `#audit` is band 13. */
    ctaLabel: 'Get the free audit',
    ctaHref: '#audit',

    /**
     * T-28783 (story 302, 2026-11-21): the three figures that used to sit here
     * (`$50M+` client revenue, `30+` brands, `38%` of revenue from email) had no
     * row in the claims register. They had been kept on 2026-09-11/12 by the
     * owner's explicit decision, and were withdrawn when the story-302 claims
     * audit said to remove every number without a register row.
     *
     * What replaces them is the cleared Gojiberry set (`00-claims-register.md`
     * row `$14K+` · `45–55%` · `76%`; the same figures as `proofStat` in
     * `src/data/index.ts`). They are one client's results, so each label says
     * so; they are not an aggregate. The client is not named here: the register
     * still lists Gojiberry's name permission as pending (⏳) and only clears the
     * name on /case-studies and the email solution page. Do not add a number here without a register
     * row first. To restore an aggregate, the owner has to supply its source.
     */
    stats: [
      { value: '$14K+', label: 'Email revenue generated, one client' },
      { value: '45–55%', label: 'Open rates achieved, same client' },
      { value: '76%', label: 'Revenue from automated flows, same client' },
    ],
  },

  /**
   * The logo groups under the email marquee (T-29461). They replace the rotating
   * ten-mark wall, whose label ("Brands and platforms we build for and run on")
   * covered email-agency clients we deliver through other agencies and never
   * name. Those marks are removed from this page.
   *
   * ⚠️ TWO GROUPS, TWO DIFFERENT CLAIMS, so they are never one grid:
   *   · `platform` — clients, and the label says what the work was: platform and
   *     tech work, not email. Both names are cleared (Anil, 27 Nov 2026; see
   *     `00-claims-register.md`).
   *   · `built` — Zasya's own products. A product is not a client.
   *
   * Contract (same as `LogoStrip`): a mark with no file renders as its plain
   * text name, never a grey placeholder box; an empty group renders nothing.
   */
  logoGroups: {
    platform: {
      label: 'Clients \u00b7 platform and tech work',
      note: 'Shopify, integrations and commerce operations, not email marketing.',
      marks: [
        { name: 'MySpaCover', src: '/assets/client-logos/logo-client-myspacover.png' },
        { name: 'The Beard Club', src: '/assets/client-logos/logo-client-beard-club.png' },
      ],
    },
    built: {
      label: 'Built by us',
      marks: [
        { name: 'DialOnCloud', src: '/assets/product-logos/logo-product-dialoncloud.png' },
        { name: 'Deskchime', src: '/assets/product-logos/logo-product-deskchime.png' },
        { name: 'iamVector', src: '/assets/product-logos/logo-product-iamvector.png' },
        { name: 'FolioRipple', src: '/assets/product-logos/logo-product-folioripple.png' },
      ],
    },
  } satisfies { platform: LogoGroup; built: LogoGroup },

  framework: {
    /**
     * ⚠️ WAS 'Your growth, our framework', REWORDED 2026-09-09. That string is
     * verbatim the section heading on growpronto.com, a competitor in this
     * exact vertical, which was the reference page for this band's redesign.
     * Its neighbor, the `phases` title, mirrors their "Your First 30 Days With
     * Grow Pronto" and is recorded but not changed here. ⚠️ It got CLOSER to
     * theirs on 2026-09-12, not further: it was "Your first thirty days, in
     * order." and the owner asked for the numeral, so the two now differ only in
     * the trailing clause. Recorded here because the §0 strike that produced
     * this note was about echoing a competitor's page, and this moves toward it.
     *
     * The band also MOVED on the same date — it used to run second, before the
     * reader knew what was broken, where it read as process detail. It now
     * follows leaks → root cause → contrast, where "three stages, one data
     * path" is the answer to a question the page has already asked.
     */
    eyebrow: 'How the system fits together',
    title: 'Three stages, one data path.',
    stages: [
      {
        n: '01',
        label: 'Grow',
        title: 'Collect the list, and the consent, properly.',
        body: 'On-site capture and SMS consent wired to your catalog, so a signup is tagged with what the person was actually looking at and whether it was in stock. Suppression and sunset rules from day one, because a clean list is cheaper than a repaired one.',
        signal: 'Catalog, stock level, consent state',
        /* Two real welcome sends — both carry a signup code, so the pairing
           with Grow is verifiable rather than decorative. */
        images: ['email-08', 'email-09'],
      },
      {
        n: '02',
        label: 'Convert',
        title: 'Turn subscribers into first-time customers.',
        body: 'Pre-purchase flows — welcome, browse abandon, cart, back-in-stock — firing on live inventory rather than a date. Plus a steady campaign cadence, so the brand stays in the inbox between launches without burning the domain.',
        signal: 'Live inventory, browse and cart events',
        /* A Black Friday send and a countdown offer: promotional, which is
           what Convert claims. */
        images: ['email-05', 'email-10'],
      },
      {
        n: '03',
        label: 'Retain',
        title: 'Send again, at the moment it makes sense.',
        body: 'Replenishment on actual consumption, win-backs that check fulfillment and support state before they send, and subscription saves timed to the renewal. The flow knows the parcel was late, so it stays quiet.',
        signal: 'Fulfillment state, subscriptions, support tickets',
        /* Post-purchase education rather than a promo. Nothing in the set is
           provably a win-back or a replenishment send, which is why the alt on
           these images no longer names the stage — see StageSwitcher. */
        images: ['email-16', 'email-19'],
      },
    ] as Stage[],
    ctaLabel: 'Get the free audit',
    ctaHref: '#audit',
    note: 'Engineering since 2015 — and the retainers run multi-year, through re-platforming and growth. No revenue multiples on this page: we publish what we can stand behind.',
  },

  /**
   * The Beard Club retainer. `named: true` is safe — the site already publishes
   * this client on /case-studies. Nothing here is a figure: it is what we
   * connected, which is the form of proof this page uses throughout.
   */
  flowDesign: {
    eyebrow: 'Email design',
    title: 'Templates built to render in Outlook, not just in Figma.',
    lede: 'Hand-coded, dark-mode tested, and hooked to the same fulfillment data the flows fire on.',
  },

  /**
   * Band 07 — the sending engine.
   *
   * ⚠️ PAGE-LOCAL, AND DELIBERATELY NOT `productProof`. This band used to read
   * `SOLUTIONS['email-marketing-automation'].productProof`, which
   * `/solutions/email-marketing-automation` also renders — as prose plus a flat
   * `<ul>` of `points`. That object has no slot for a numbered fact stack, and
   * putting one there would either force a redesign of the solutions band or
   * leave four fields only one page reads. The shared record keeps what BOTH
   * pages render; this is what only this page argues.
   *
   * ⚠️ THE TITLE IS NOT NEW COPY. It is near-verbatim from
   * `zasya-strategy/09-email-vertical.md` §3, which is the approved correction
   * to `01-positioning.md` Pillar 3: "We run our own sending platform, so
   * deliverability is engineering to us, not a setting." Do not re-key it into
   * something that sounds better — the register clears this sentence.
   *
   * ⚠️ NO FIGURES, NO VENDOR NAMES, NO AI, NO KLAVIYO COMPARISON. Every fact
   * below is a mechanism from `Products Doc/dialoncloud.md`, stated in plain
   * language: no send-volume, no rate, no platform or library name, and nothing
   * that reads as "use ours instead of Klaviyo" — this page sells Klaviyo work
   * and the company holds Klaviyo partner status.
   *
   * ⚠️ JOURNEYS IS ABSENT ON PURPOSE. Flow automation is in progress, not
   * shipped (`Products Doc/dialoncloud.md`, honesty flags). It used to ship
   * here as a tab label; it is gone from `productProof` too.
   *
   * ⚠️ NO OVERLAP WITH `deliverability` (band 15). That band promises
   * authentication, list hygiene, bulk-sender rules and consent — for YOUR
   * sending setup. These four are idempotency, metering, warm-up and back-off —
   * facts about OUR engine. The `note` names the three that would otherwise
   * collide and hands them to band 15 rather than restating them.
   *
   * ⚠️ NO SCREENSHOT, AND NOT FOR WANT OF ONE. `shot-dialoncloud-campaigns.png`
   * is the obvious asset and it is banned: `scripts/shoot.mjs` names that exact
   * file as its cautionary example, and `src/data/index.ts` records that it was
   * already in this repo and was pulled — a client vertical in the campaign
   * names, five unregistered rates in the frame. Cropping does not clear it;
   * the surviving table rows still carry per-campaign open rates. A capture
   * from a seeded demo workspace would, and until one exists this band is drawn
   * rather than photographed.
   */
  engine: {
    eyebrow: 'Why deliverability is engineering to us',
    title: 'We run our own sending platform, so deliverability is not a setting we tick.',
    lead: 'DialOnCloud is the multi-channel campaign system we built, and our agency outreach sends from it.',
    body:
      'Building the send path, rather than configuring one, turned the rules below from a checklist into code we maintain. It is also why we can read what a Klaviyo account is actually doing.',
    facts: [
      {
        n: '01',
        title: 'A send that retries never sends twice.',
        body: 'The pipeline is idempotent end to end, so a failed batch can be replayed without a subscriber receiving the same message again.',
      },
      {
        n: '02',
        title: 'Every send is metered before it leaves.',
        body: 'Limits per account, per sending provider and across the platform, with daily quota ledgers — volume cannot spike past what a domain can carry.',
      },
      {
        n: '03',
        title: 'New sending domains ramp on a schedule.',
        body: 'Warm-up is a stage in the send path, not a spreadsheet someone remembers to follow. The platform enforces the ramp.',
      },
      {
        n: '04',
        title: 'When reputation slips, sending backs off on its own.',
        body: 'A breaker watches the signals that run ahead of a deliverability drop and throttles before the damage, not after the report.',
      },
    ] as EngineFact[],
    /* The last clause forecloses two readings the band would otherwise invite:
       that we are selling the platform, and that clients run on it. Neither is
       a claim this company can make — see the note on band 07 in `page.tsx`. */
    note: 'Suppression, one-click unsubscribe and reply capture live in the same engine. It works with the AI you already use, connected over MCP, and we bring what building it taught us to your account.',
    ctaLabel: 'Explore the platform',
    ctaHref: '/products/dialoncloud/',
  },

  /**
   * ⚠️ THE AUDIT IS FREE AS OF 2026-09-09, and the fixed fee is gone. Owner's
   * decision, reasoned: lead with the value we can demonstrate, and let what
   * follows be a conversation rather than a price list. It is also how the
   * reference site in this vertical sells — growpronto.com's mid-page CTA is
   * "Claim Your Free Audit", with no terms attached to it.
   *
   * The word "free" no longer appears on the CALL. A thirty-minute call being
   * free is assumed by every reader, so the word was doing nothing there; it is
   * spent on the deliverable instead, which is where it is worth something.
   *
   * ⚠️ THIS DISAGREES WITH A LIVE PAGE, and somebody has to close the gap.
   * `/for/shopify-brands/flow-coverage/` sells the Flow Coverage Teardown as
   * "3 working days · First 10 free, with a publication clause · $500 after
   * that" (`wedges.ts`), and `04-funnel.md` §Tier 1 requires a wedge to state
   * its price including those terms. A reader who sees both pages sees one
   * audit that is free and one that costs $500 after ten. They are different
   * products at different depths — this is the 1–2 week lifecycle audit, that
   * is a 3-day flow check — but nothing on either page says so. Either the
   * wedge moves to match, or one of the two gets a line naming the other.
   */
  audit: {
    eyebrow: 'Two ways to start',
    title: 'Start with a teardown. Decide after.',
    lede: 'You don’t have to commit to a program to find out what’s wrong. Both of these cost nothing — take the call, take the audit, and decide what happens next once you have seen what we found.',
    tiers: [
      {
        title: 'Teardown call',
        badge: '30 min',
        body: 'We look at your flows and your setup live, with one engineer on the call. You leave knowing which of the four leaks you have, and which one to fix first.',
        points: [
          'No deck, no account manager',
          'We’ll say if there’s nothing worth fixing',
          'Nothing to install beforehand',
        ],
        ctaLabel: 'Book the call',
        ctaHref: '#start',
        primary: true,
      },
      {
        title: 'Full lifecycle audit',
        badge: 'Free',
        body: 'One to two weeks of our time, and you own the output whoever builds it. What happens after is a conversation — we scope a build only if you decide you want one.',
        points: [
          'Deliverability and authentication report',
          'Every flow read against the data it can actually see',
          'The missing integrations, named and costed',
          'Attribution rebuild plan, server-side',
          'Sequenced roadmap, and what we’d refuse to build',
        ],
        ctaLabel: 'Get the free audit',
        /* `#brief`, not `#start`: `#start` now opens on the calendar, and a
           button labeled "Get the free audit" that lands on a 30-minute
           booking form is a bait the reader notices. The audit ask is the
           written brief, so this points at it. */
        ctaHref: '#brief',
      },
    ] as OfferTier[],
  },

  /* Shorts from the channel, directly after the sending-engine band (T-26782). The page shows
     the newest `limit` Shorts on @ZasyaMedia, fetched by `fetchLatestShorts()`
     in `src/lib/youtube.ts`, so an upload appears without a code change.

     `items` is the FALLBACK, not the live list: what renders when
     YOUTUBE_API_KEY is unset or YouTube cannot be reached. Hand-picked to cover
     the flows this page argues for — post-purchase, replenishment, win-back,
     segmentation.

     ⚠️ No view counts. They are public, but they are not ours to quote as proof
     and none has a claims-register row. */
  shorts: {
    eyebrow: 'Watch first',
    title: 'See how we approach lifecycle email.',
    lede: 'Short explainers from our channel on the flows this page is about. Watch a couple before you book, and the call starts further along.',
    channelHref: 'https://www.youtube.com/@ZasyaMedia/shorts',
    channelLabel: 'More on YouTube',
    limit: 10,
    items: [
      { id: 'huH4ALROGh8', title: 'What to Send After Purchase: 5 Post-Purchase Email Ideas' },
      { id: '9Vy9OiKFO80', title: 'Get More Second Orders Without Discounts (Klaviyo)' },
      { id: 'KGHoYoIj_7k', title: 'First-Time Buyers Need This Email, Not a Discount' },
      { id: '7N1Vd7wnICk', title: 'Klaviyo Placed Order vs Fulfilled Order: Which Trigger to Use' },
      { id: 'WnQiQwBqBAA', title: 'A repeat purchase is not a calendar date.' },
      { id: 'qG-fqj7mesY', title: 'A serum and a cleanser run out at different times.' },
      { id: 'N-nC4KfIVVI', title: 'Klaviyo Winback Flows: Why “We Miss You” Emails Fail' },
      { id: 'S_CW0Yvsjyw', title: 'Klaviyo Segmentation: Why You Should Never Email Your Whole List' },
    ] as ShortVideo[],
  },

  /* The close. This used to be the eight-field form and nothing else — see the
     note in `page.tsx`. It now leads with the DeskChime calendar, and the form
     is kept underneath as the written route for readers who want the audit
     rather than the call, or who cannot make any of the offered slots.

     ⚠️ `note` used to end "reply within a day". That was a promise about a form
     and a booked slot does not keep it — the reader picks the time, so there is
     nothing to reply to. Replaced with three things the booking is actually
     good for. */
  start: {
    eyebrow: 'Start here',
    title: 'Pick a time. One engineer, thirty minutes, your flows on screen.',
    lede: 'Choose a slot that suits you and it is booked — no form to clear first, and nobody rings to qualify you beforehand.',
    note: 'One engineer · no sales call · nothing to install',
    bookingUrl: BOOKING_URL,
    briefSummary: 'Rather write it up than pick a time?',
    briefLede: 'Send the detail instead and an engineer reads it before replying. This is also the way in if you want the full audit rather than the call.',
    fallback: 'Prefer email? Use the contact page and mention lifecycle email.',
    fallbackHref: '/contact',
    reassurance: 'A real person turns up to the call. No sequence, no nurture track.',
  },

  leaks: {
    eyebrow: 'What we usually find',
    /* Artboard: "Four leaks, in almost every account we open." The frequency
       clause is a claim about our own book with nothing behind it. */
    title: 'Four leaks we look for in every account.',
    cards: [
      {
        tag: 'Leak 01',
        title: 'Deliverability was never repaired',
        body: 'Half-configured authentication and years of unengaged contacts. Inbox placement is what is broken, not the program.',
      },
      {
        tag: 'Leak 02',
        title: 'Flows fire on the wrong signal',
        body: 'Replenishment on a date instead of stock. Win-backs to customers with an open ticket. Timing by guesswork.',
      },
      {
        tag: 'Leak 03',
        title: 'Attribution stopped being true',
        body: 'Client-side tracking degraded and nobody rebuilt it server-side. The numbers quietly stopped describing reality.',
      },
      {
        tag: 'Leak 04',
        title: 'Ops and email are strangers',
        body: 'The warehouse knows about the delay. Email finds out from the customer’s angry reply.',
      },
    ] as LeakCard[],
  },

  contrast: {
    eyebrow: 'Why this is different',
    title: 'Most email marketing agencies stop at Klaviyo. We build the data path too.',
    themLabel: 'A typical email marketing agency',
    usLabel: 'Zasya Solutions',
    /**
     * ⚠️ THE TABLE SHAPE IS PORTED FROM growpronto.com. THE CONTENT IS NOT, AND
     * MUST NOT BE. That site is a direct competitor in this exact vertical, and
     * this file already carries one record of its copy reaching us — see the
     * note on `framework.title`, where a heading turned out to be theirs
     * verbatim. What was taken here is a layout: a row label, an absent cell, a
     * present cell. Nothing else.
     *
     * Their cells are metric-led — "$100M+ in client email & SMS sales",
     * "30-minute response time", "30-day launch timeline". Every one of those
     * would need a row in `00-claims-register.md` before it could appear here,
     * and none exists. **No figure belongs in this band.**
     *
     * The four rows added on 2026-09-09 each restate something this page
     * already says further down, which is why none of them needed a new
     * register row:
     *
     *   · Klaviyo status  → `faq`, "Are you a Klaviyo partner?"
     *   · Deliverability  → the `deliverability` band ("set up in week one")
     *   · The tooling     → `productProof` on the solution record (DialOnCloud)
     *   · Scope           → `contextNote` on the solution record
     *
     * If a row here ever stops being derivable from a band further down the
     * page, it has become a new claim and needs checking.
     *
     * The `them` column describes a category, never a named competitor. "A
     * typical lifecycle agency" is a generalization we can defend; "Grow Pronto
     * does X" is a factual assertion about a specific company.
     */
    rows: [
      {
        label: 'Where the work happens',
        them: 'Works inside Klaviyo. Flows, copy, templates.',
        us: 'Works inside Klaviyo and Shopify, the warehouse, and the layer between.',
      },
      {
        label: 'When data is missing',
        them: 'Raises a ticket with your developers — then waits.',
        us: 'Builds the missing data path ourselves, same sprint.',
      },
      {
        label: 'What gets reported',
        them: 'Reports opens, clicks and platform-attributed revenue.',
        us: 'Rebuilds attribution server-side, reports against a holdout.',
      },
      {
        label: 'What you keep',
        them: 'Hands you a program that degrades when the stack changes.',
        us: 'Hands you the runbooks, so your team owns it after we go.',
      },
      {
        label: 'Deliverability',
        them: 'Treats the inbox as someone else’s problem.',
        us: 'Audits and fixes authentication, warm-up and suppression in week one.',
      },
      {
        label: 'The tooling',
        them: 'Runs your program on software it only rents.',
        us: 'Built and runs its own multi-channel campaign platform.',
      },
      {
        label: 'Scope',
        them: 'Stops at the ESP boundary.',
        us: 'Ecommerce, forms, paid and retention wired to the same data.',
      },
    ] as ContrastRow[],
  },

  /**
   * ⚠️ REBUILT 2026-09-12. This was a 60-word lede over four hairline cards that
   * each carried a full-sentence title AND a 40-word body — about 230 words of
   * unbroken prose with nothing to look at, which is what the owner flagged.
   *
   * It is now a split: `SendPathArtwork` on one side, these four as short rows
   * on the other. The copy below is the trimmed set, and the trim is where the
   * care is — every clause that survived is one the picture cannot make.
   *
   * ⚠️ WHAT CAME OUT IS RECOVERABLE AND SOME OF IT MATTERS. Three specifics were
   * cut for length and are worth restoring if this band ever grows a detail
   * view: DMARC starts on monitor and moves to enforcement once reports are
   * clean; suppression is at source rather than per-flow, so a new campaign
   * cannot re-mail someone who left; consent runs double opt-in for the regions
   * that need it. None is a claim needing a register row — they are method.
   */
  deliverability: {
    eyebrow: 'Deliverability and consent',
    title: 'Sending more email is only safe if the plumbing is right.',
    lede:
      'Every flow we add sends more mail against your domain reputation. We audit and fix the sending path before we turn anything on, then monitor it for the length of the engagement.',
    cards: [
      {
        tag: '01 · Authentication',
        title: 'SPF, DKIM and DMARC, on a dedicated sending subdomain.',
        body: 'Marketing moves off your primary domain, so a campaign problem can never reach transactional or sales mail.',
      },
      {
        tag: '02 · List hygiene',
        title: 'Suppression and sunset rules, enforced in the data layer.',
        body: 'Bounces, unsubscribes and repeat non-openers are suppressed at source rather than flow by flow.',
      },
      {
        /* 0.3% is Gmail's and Yahoo's own published bulk-sender threshold, and
           the sentence still attributes it to them — that attribution is the
           reason this number can ship without a register row. It is a
           commitment about what we hold to, not a result we are claiming, and
           the trim must never leave the figure standing on its own. */
        tag: '03 · Bulk sender rules',
        title: 'One-click unsubscribe, and complaints under Gmail and Yahoo’s 0.3% threshold.',
        body: 'List-unsubscribe headers wired, Postmaster and Microsoft SNDS registered, complaint rate watched weekly.',
      },
      {
        tag: '04 · Consent',
        title: 'Consent stored with the timestamp, source and scope you can produce.',
        body: 'GDPR, CAN-SPAM and CASL disagree on what counts as permission. Preference changes stay auditable.',
      },
    ] as DeliverabilityCard[],
    note:
      'If you are moving platforms or restarting a dormant list, warm-up is scheduled before volume — we ramp sends rather than reintroduce a cold domain at full send.',
  },

  phases: {
    eyebrow: 'Onboarding',
    title: 'Your first 30 days, in order.',
    /* The run of `title` the heading emphasises. A substring rather than the
       heading pre-split into JSX, so the copy stays one editable string here and
       the page does the wrapping — see `emphasise()` in `src/app/email-marketing-agency/page.tsx`.
       If it stops matching `title` exactly, the heading renders plain. */
    titleEmphasis: '30 days',
    items: [
      {
        tag: 'Phase 01',
        window: 'Days 1–5',
        title: 'Read the account',
        points: [
          'Deliverability and domain reputation checked',
          'Every flow mapped against the data it needs',
          'What is broken, ranked by what it costs',
        ],
      },
      {
        tag: 'Phase 02',
        window: 'Days 6–12',
        title: 'Stop the damage',
        points: [
          'Authentication and sending domains repaired',
          'Unengaged segments suppressed, sunset rules set',
          'Server-side tracking rebuilt',
        ],
      },
      {
        tag: 'Phase 03',
        window: 'Days 13–21',
        title: 'Wire the data path',
        points: [
          'Order, inventory and fulfillment state into the ESP',
          'Core flows rebuilt to fire on that state',
          'A rollback for every integration',
        ],
      },
      {
        tag: 'Phase 04',
        window: 'Days 22–30',
        title: 'Ship and measure',
        points: [
          'Welcome, replenishment and win-back live',
          'Holdout set so the revenue number is honest',
          'Runbooks handed over',
        ],
      },
    ] as Phase[],
    /* The artboard's own honesty line. It is the reason the section can carry a
       day count at all: it says out loud that 30 days is a shape. Numeral in
       both the title and here as of 2026-09-12 — the split spelling was
       deliberate for a day and the owner settled it the other way. */
    note:
      '30 days is the shape, not a promise. If the data path needs building from scratch we say so on the first call.',
  },

  /**
   * MOVED HERE FROM `SOLUTIONS → email-marketing-automation`, 2026-09-07.
   *
   * Both were drawn on `lp-lifecycle-email.dc.html` and neither appears on
   * `solution-email-marketing-automation.dc.html` — nor on any of the other
   * eight `solution-*` boards. They were ported into the solution template
   * only because this page did not exist yet, which `doc/v4-conformance.md`
   * recorded as an open defect: "the two drawings disagree about that page."
   *
   * Moved by cut-and-paste, not retyped. Every line below already passed the
   * claims register; re-keying cleared copy is how a second, slightly
   * different version of an approved sentence gets born.
   *
   * The solution page keeps what its own board draws — the walkthrough, the
   * email marquee and the Gojiberry numbers — so those three still appear on
   * both pages, by design rather than by accident.
   */
  rootCause: {
    eyebrow: 'The root cause',
    title: 'Your ESP only knows what the website told it.',
    lede:
      'A tracking event says someone looked at a product. It does not say the parcel is stuck in transit, the size sold out this morning, or the subscription renews on Friday. Same flow, different data source — that is the whole gap.',
    columns: [
      {
        label: 'Typical agency setup',
        tone: 'theirs',
        chain: ['Site event', 'Klaviyo', 'Send'],
        body: 'Three steps, one source. Nothing in that chain knows whether the item shipped — so the win-back goes to someone still waiting on their order.',
      },
      {
        label: 'How we wire it',
        tone: 'ours',
        chain: ['Order', 'Inventory', 'Fulfillment', 'Klaviyo'],
        body: 'The flow knows the parcel is late, the size is out of stock and the subscription is due — so it sends the right thing, or stays quiet.',
      },
    ],
    note: 'Wiring that middle row is systems work, not campaign work. Same team owns both ends — no ticket to a dev agency that does not answer.',
  } as RootCauseData,


  /**
   * The scroll-triggered promo card, as `lp-lifecycle-email.dc.html` draws it.
   * Storage key kept verbatim from the board.
   *
   * It points at this page's own form — one page, one ask, whichever route the
   * reader takes to it.
   */
  promo: {
    eyebrow: 'Free lifecycle teardown',
    title: 'Thirty minutes, one engineer, your actual flows on screen.',
    body: 'You leave knowing which of the four leaks you have — and we say so if there is nothing worth fixing.',
    ctaLabel: 'Book the call',
    /* The page's own form, not the wedge. This page closes on its own ask now
       that the board's Start section is built; sending the promo somewhere else
       would give one page two doors. */
    ctaHref: '#start',
    storageKey: 'zs-lp-email-teardown-seen',
  },

  /** `TESTIMONIALS` ids. Unnamed reviews, rendered with their own attribution. */
  quoteIds: ['T016', 'T010', 'T021', 'T019'],

  objections: [
    {
      q: 'Will adding this much email hurt our deliverability?',
      /* The clause "— see the deliverability section above" came out on
         2026-09-09, when that band moved below this one. Not flipped to
         "below": a positional cross-reference rots on the next reorder, and
         the answer stands without it. */
      a: 'It would, if the sending setup stayed as-is. That is why authentication, suppression rules and warm-up are week-one work, not a later phase. If your domain reputation is already damaged, we say so in the audit and fix that before adding a single new flow.',
    },
    {
      q: 'We already have an email agency.',
      a: 'Then keep them. Most of what we fix sits underneath what they can reach — the data path, the integrations, the attribution. We have worked alongside a client’s existing agency, and we will tell you plainly if there is nothing left for us to add.',
    },
    {
      q: 'Our list is already burnt.',
      a: 'That is a deliverability and hygiene project before it is a campaign project, and we would sequence it that way. Sending more to a damaged reputation makes it worse, so phase two is about stopping the damage before anything new goes out.',
    },
    {
      q: 'We cannot disrupt live operations.',
      a: 'Nothing goes live without a rollback. Integrations run in parallel and get reconciled before anything switches over — the same way we cut over a warehouse without stopping dispatch.',
    },
    {
      q: 'Do you write the creative, or only the plumbing?',
      a: 'Both, and in that order. The templates and flows are built inside your ESP and the copy and subject lines are written alongside them — but the design work happens after the data path exists, because that is what decides when an email is worth sending.',
    },
    {
      q: 'Who owns what you build?',
      a: 'You do — the flows, the integrations, the templates and the runbooks, whoever operates them next. Nothing sits behind a license or a proprietary layer you have to keep paying us for.',
    },
    {
      q: 'What if the problem is not email?',
      a: 'We say so. Sometimes the answer is a fulfillment fix or a catalog problem, not a flow, and the email program was only reporting the symptom. That is a shorter engagement and a cheaper one, and it is still the right call.',
    },
  ] as FAQ[],
} as const;
