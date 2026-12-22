import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { CASE_STUDIES, ECOSYSTEM_LAYERS, EUGENE, HENRY, HOW_WE_WORK, INDUSTRIES, INTELLIGENCE, PRODUCTS } from '@/data';
import { HOME_CREATIVE, HOME_STEPS, HOME_VERTICAL_SLUGS, homeStepCase } from '@/data/navigation';
import { WEDGES } from '@/data/wedges';
import { CASE_PHOTOS } from '@/data/photos';
import { getAllInsights } from '@/lib/insights';
import JsonLd from '@/components/JsonLd';
import HeroDiagram from '@/components/home5/HeroDiagram';
import BuildAccordion, { type AccordionStep } from '@/components/home5/BuildAccordion';
import './home5.css';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';
import {
  Button,
  ClientQuoteCarousel,
  FlowStrip,
  PageHero,
  PulseDot,
  Section,
  SectionHeader,
  Photograph,
  StatusPill,
} from '@/components/v3';

/**
 * Homepage — ported from V3 `Home.dc.html`.
 *
 * Every number the previous version carried was invented. None of them existed
 * in CASE_STUDIES, and the Gojiberry figures had been *replaced* by fabricated
 * ones. V3's markup inherited the same set. Both are gone; see
 * `zasya-strategy/00-claims-register.md` §A and §C2 for the row-by-row list.
 *
 * What is left is the model, the mechanism, and the handful of things that are
 * actually sourced. The only figures permitted anywhere on this page are the
 * qualitative metrics already recorded against each case study.
 */

// `pageMeta`, so the homepage states its own card image. Setting no `openGraph`
// left the root's `opengraph-image.tsx` file convention to inject
// `/opengraph-image?<hash>` — no trailing slash — and `trailingSlash: true`
// makes that a 308. Every route going through `socialMeta` already emitted the
// slashed 200 form; `/` was the last one that did not, which made the single
// highest-traffic URL the one whose social card could fail to render.
//
// `titleAbsolute` because the brand is the subject here, not the signature —
// same exception `/about` takes.
export const metadata: Metadata = pageMeta(
  {
    title: 'Zasya Solutions — Digital Ecosystem Builders',
    description:
      'Build, Connect, Automate, Grow. Zasya builds and connects your systems, automates the manual work and helps you grow. One group, three brands.',
    url: 'https://zasyasolutions.com/',
  },
  true,
);

const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
  logo: 'https://zasyasolutions.com/assets/logo-black.png',
  foundingDate: '2015',
};

/**
 * The three ecosystems.
 *
 * `flow` is the section's whole argument, and it replaced a `MetricPair` here:
 * the lede promises "what connected to what, not a number we can't stand
 * behind", and two qualitative state words ("Centralized / Operations
 * platform") were not that. Every label below is a system named in that case
 * study's own `whatWeBuilt`, and `own` is the only claim being made — mint
 * means we built it, white means we connected to something that already
 * existed. That is why the legend above the grid ships with these chips and
 * not separately: uncoloured, the chips assert nothing.
 *
 * `tag` and `flow` carry no figures, so neither needs a register row. The
 * artboard's client meta line does — "Regional 3PL · five states" — so it is
 * not ported; `study.duration` says something true instead.
 *
 * Note these are NOT all one owner's. Trend Transport and MySpaCover are
 * Eugene's; The Beard Club is a separate client. The register carried the
 * opposite as a cleared row until 2026-08-17 — see §D2.
 */
const ECOSYSTEM_CASES = [
  {
    slug: 'trend-transport-logistics-automation',
    lane: 'Operations · logistics',
    tag: 'TMS · Dispatch',
    title: 'Custom TMS and automated dispatch for a regional 3PL',
    desc: 'Dispatch, dynamic pricing, carrier integrations, invoicing with a dispute workflow and a warehouse module, connected into one operating layer — replacing spreadsheet-driven operations.',
    // Nothing third-party in this one: the whole quote-to-invoice line is ours.
    flow: [
      { label: 'Quote', own: true },
      { label: 'Dispatch', own: true },
      { label: 'Trip', own: true },
      { label: 'POD', own: true },
      { label: 'Invoice', own: true },
    ],
  },
  {
    slug: 'myspacover-ecommerce-automation',
    lane: 'Commerce · ecommerce ops',
    tag: 'Storefront → Freight',
    title: 'Shopify operations wired to the warehouse, for a custom-products brand',
    // The handoff is the single best line on the page: two businesses,
    // one owner, connected system to system. It was already in the data.
    desc: 'A custom storefront and product configurator on top of multi-warehouse inventory, demand forecasting and two Flutter apps — handing fulfillment straight into Trend Transport, system to system.',
    // Freight is white because it is Trend Transport — a system we built for a
    // different engagement, which this one connects out to.
    flow: [
      { label: 'Storefront', own: true },
      { label: 'Configurator', own: true },
      { label: 'Inventory', own: true },
      { label: 'Warehouse', own: true },
      { label: 'Freight', own: false },
    ],
  },
  {
    slug: 'the-beard-club-ecommerce-platform',
    lane: 'Commerce · DTC',
    tag: 'Platform · Multi-year',
    title: 'A multi-year platform partnership for a DTC brand',
    desc: 'Shopify migration, subscriptions, fulfillment and a Klaviyo event pipeline, with order audit and fraud workflows — carried across successive platform generations.',
    flow: [
      { label: 'Storefront', own: true },
      { label: 'Subscriptions', own: true },
      { label: 'Fulfillment', own: true },
      { label: 'Klaviyo', own: false },
    ],
  },
];

/**
 * How an engagement starts. Homepage-only copy, so it lives here with
 * BUILDING_BLOCKS and ECOSYSTEM_CASES rather than in the content spine.
 *
 * ⚠️ NO DURATIONS AND NO FEE TERMS, DELIBERATELY. The V4 artboard carries
 * "Fixed fee · 1–2 weeks", "Scoped · 6–16 weeks" and "the diagnosis fee comes
 * off the project if you go ahead with us". None of that is in the codebase or
 * the strategy docs, and `/about` deliberately *removed* "Discovery 2 weeks,
 * Build 8–16 weeks" during the V3 port — its own comment says the numbers were
 * real but stated "as if every engagement were the same shape". Its FAQ now
 * answers engagement length with "it depends on scope". A homepage that prints
 * fixed weeks contradicts a live answer two clicks away.
 *
 * The shapes are real and sourced: two-week sprints and observability from day
 * one are `HOW_WE_WORK` step 03, and the retainer is how Trend Transport
 * actually runs (`wedges.ts` — "a live retainer, not a case study closed years
 * ago"). Add a duration here only when it is a decision someone has made, not
 * a range that reads well.
 */
const ENGAGEMENT = [
  {
    n: '01',
    t: 'Diagnosis',
    d: 'A focused audit of where value leaks. You get the map, the sequence and the honest list of what we would not build — yours to keep, whoever builds it.',
    who: 'Start here if you are not sure what the problem is.',
  },
  {
    n: '02',
    t: 'Project',
    d: 'One connected outcome, shipped. Two-week sprints, observability from day one, runbooks at handover. Scope agreed before code.',
    who: 'Start here if you know the problem and want it closed.',
  },
  {
    n: '03',
    t: 'Retainer',
    d: 'A standing senior team on your systems — extending, hardening and connecting the next part. How our multi-year engagements run.',
    who: 'Start here if the system is core to how you operate.',
  },
];


/** The Foundation's three strands, in its own palette. */
const FOUNDATION_STRANDS = [
  { label: 'Education', tone: 'rust' },
  { label: 'Opportunity', tone: 'gold' },
  { label: 'Community', tone: 'mint' },
];

/** The integration row under the hero actions. Platforms we build against. */
const WORKS_WITH = ['Klaviyo', 'AWS', 'Shopify', 'OpenAI', 'Twilio'];

/**
 * The three cards under the hero.
 *
 * ⚠️ Card 1 is a universal claim over the product line — every product, not
 * most of them. It holds for the four that ship: Deskchime ran internally
 * before it was opened up, DialonCloud and IamVector were both built for our
 * own delivery before they were, and FolioRipple runs /team and /careers
 * today. If a fifth product ever ships that was built for an outside market
 * first, this sentence stops being true and becomes a claims-register row.
 *
 * "Opened up", not "sold" — nothing here has been sold, and the copy said so
 * until 2026-08-31. See `InternalTool.status` in src/data/index.ts.
 */
const HERO_CARDS = [
  {
    title: 'We did it to ourselves first.',
    body: 'Every product we opened up began as an internal tool that solved our own problem.',
  },
  {
    title: 'One owner. Two businesses. Wired together.',
    body: 'An ecommerce brand hands fulfillment straight into its own freight business, system to system.',
    accent: true,
  },
  {
    title: 'Every number traces to a source.',
    body: 'If a figure isn’t sourced, we leave it out — so this page carries mechanism, not metrics.',
  },
];

export default async function Home() {
  const cases = ECOSYSTEM_CASES.map((c) => ({
    ...c,
    study: CASE_STUDIES.find((s) => s.slug === c.slug)!,
  }));
  // Three most recent, from the same merged feed /insights renders. Local
  // insights and WordPress posts both, so the homepage cannot drift from it.
  const latestInsights = (await getAllInsights()).slice(0, 3);

  return (
    <div className="h5-home">
      <JsonLd data={org} />

      <PageHero
        /* The field comes from `PageHero` now — every hero has it, and the
           fade profile follows the card row rather than this page; see
           `.v3-field:has(.v3-hero-foot)` in v3.css.

           ⚠️ `glow` IS OFF ON PURPOSE. It draws a third bloom off the top-right
           corner, within ~50px of the field's own right-hand bloom at 86.1%,
           and in accent mint against the field's #0A4536 — two blooms of two
           colors overlapping in one corner. Turning `glow` back on without
           moving one of them puts that back. */
        className="v3-hero--home"
        eyebrow="Digital ecosystem engineering · since 2015"
        titleLines={['We build connected', 'digital ecosystems', 'that create value.']}
        accentFromLine={1}
        variant="split"
        lede="We connect fragmented platforms, workflows and customer journeys into one scalable ecosystem — using automation and AI only where they close a real gap."
        actions={
          <>
            <Button href="/contact" variant="pri">
              Discuss your systems
            </Button>
            <Button href="/case-studies" variant="ghost" arrow={false}>
              Explore our work
            </Button>
          </>
        }
        aside={<HeroDiagram />}
        /* The artboard puts the layer words inside the hero, between the
           heading and the lede — not in a band underneath it. */
        belowTitle={
          <>
          <p className="v3-lead v3-hero-lead">{"Your business is already an ecosystem. The parts just aren't connected."}</p>
          <p className="v3-hero-layers">
            {[...ECOSYSTEM_LAYERS.map((l) => l.name), INTELLIGENCE.name].map((name, i) => (
              <span key={name}>
                {i > 0 && <i aria-hidden="true">/</i>}
                {name}
              </span>
            ))}
          </p>
          </>
        }
        /* "Works with" is a statement of what we integrate with. It is not the
           partner logo wall struck by claims-register §0, which claimed client
           relationships — see doc/brand-system.md. */
        belowActions={
          <p className="v3-hero-works">
            <span className="v3-hero-works-label">Works with</span>
            {WORKS_WITH.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </p>
        }
        footer={
          <div className="v3-hero-foot">
            <div className="v3-hero-cards" data-r="c3">
              {HERO_CARDS.map((card) => (
                <article key={card.title} className="v3-hero-card">
                  <p className={`v3-hero-card-title${card.accent ? ' v3-hero-card-title--accent' : ''}`}>
                    {card.title}
                  </p>
                  <p className="v3-hero-card-body">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        }
      />

      {/* ── Build → Connect → Automate → Grow ───────────────────────────────
          The reading order (positioning-2026-11 §3), and the one band that
          replaced the "four layers" model, the four doors and the six building
          blocks (T-28776). The four layers live on /ecosystem/ now.

          Copy and links come from HOME_STEPS in `@/data/navigation`, the same
          file the nav and footer read, so the three cannot disagree. One proof
          case study per step. No figures: none of these has a register row. */}
      <Section tone="light">
        <SectionHeader
          cut="display"
          eyebrow="How we work with you"
          title="Build it. Connect it. Automate it. Grow it."
          lede="Software that fits how you run, your systems joined into one, the manual work taken out, and the right people reached. In that order, and you can start at any step."
          titleMaxCh={26}
          ledeMaxCh={68}
        />
        <BuildAccordion steps={homeAccordionSteps()} />
        <p className="v3-step-media h5-media">
          <b>{HOME_CREATIVE.title}</b>
          <span>{HOME_CREATIVE.body}</span>
          <a href={HOME_CREATIVE.link.href} target="_blank" rel="noopener" data-step-media>
            {HOME_CREATIVE.link.title} ↗
          </a>
        </p>
        <div className="v3-section-action">
          <Button href="/ecosystem/" variant="out">
            See how the parts connect
          </Button>
        </div>
      </Section>

      {/* ── Ecosystems we've built ──────────────────────────────────────── */}
      <Section tone="tint">
        <SectionHeader
          cut="display"
          eyebrow="Systems we've built"
          title="Problem, connected system, what changed."
          lede="Three connected systems running in production today. Each one started as a set of systems that didn't talk to each other. What we report is what connected to what — not a number we can't stand behind."
          titleMaxCh={24}
          ledeMaxCh={64}
        />

        {/* Version 5 layout: the first study is the featured band with its flow
            spelled out; the rest are two cards. Every word is read off the same
            case records the old card grid used. */}
        {cases.slice(0, 1).map(({ slug, lane, title, desc, flow, study }) => (
          <article key={slug} className="h5-feat">
            <div className="h5-feat-main">
              <p className="h5-feat-pills">
                <span className="h5-pill-acc">Featured</span>
                <span className="h5-pill-line">{lane}</span>
              </p>
              <h3 className="h5-feat-title">
                <Link href={`/case-studies/${slug}`}>{title}</Link>
              </h3>
              <p className="h5-feat-desc">{desc}</p>
              <p className="h5-feat-client">
                <b>{study.client}</b>
                <span>{study.duration}</span>
              </p>
            </div>
            <div className="h5-feat-flow">
              <p className="h5-feat-flow-k">The connected flow</p>
              {flow.map((step, i) => (
                <span key={step.label} className="h5-feat-row" {...(i === flow.length - 1 ? { 'data-own': '' } : {})}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  {step.label}
                </span>
              ))}
            </div>
          </article>
        ))}
        <div className="h5-cases">
          {cases.slice(1).map(({ slug, lane, tag, title, desc, flow, study }) => (
            <article key={slug} className="h5-case">
              <div className="h5-case-fig">
                <Photograph photo={CASE_PHOTOS[slug]} className="v3-case-photo" />
                <span className="h5-pill-acc h5-case-tag">{tag}</span>
              </div>
              <div className="h5-case-body">
                <p className="h5-case-lane">{lane}</p>
                <h3 className="h5-case-title">
                  <Link href={`/case-studies/${slug}`}>{title}</Link>
                </h3>
                <p className="h5-case-desc">{desc}</p>
                <div className="h5-case-foot">
                  <p>
                    <b>{study.client}</b>
                    <span>{study.duration}</span>
                  </p>
                  <p className="h5-case-chips">
                    {flow.map((step) => (
                      <span key={step.label} {...(step.own ? { 'data-own': '' } : {})}>
                        {step.label}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="h5-case-bar">
        <p className="v3-case-legend h5-legend">
          <span data-own="">Built by Zasya</span>
          <span>Connected to</span>
        </p>

        <div className="v3-section-action">
          <Button href="/case-studies" variant="out">
            See all case studies
          </Button>
        </div>
        </div>
      </Section>


      {/* ── Mid CTA ─────────────────────────────────────────────────────────
          A dark band between the two halves of the page. Same offer as the
          closing CTA and therefore the same words for it — CtaBlock's header
          records why there is only ever one name for these thirty minutes.

          It is a divider, not a section: one line of three, at roughly half a
          section's height. It had been rendering as a full section with a
          full-size `.v3-h2`, which made a punctuation mark between two halves
          of the page read as a third half. */}
      <Section tone="dark" className="v3-midcta">
        <div className="v3-midcta-inner">
          <p className="v3-midcta-title">
            <PulseDot />
            <span>Recognize your operation in one of those?</span>
          </p>
          <p className="v3-midcta-lede">
            Thirty minutes, one engineer, and a plain answer on where your value is leaking.
          </p>
          <Button href={BOOKING_URL} variant="pri">
            {BOOKING_LABEL}
          </Button>
        </div>
      </Section>

      {/* ── Our own ecosystem ───────────────────────────────────────────── */}
      <Section tone="dark">
        <SectionHeader
          cut="display"
          tone="dark"
          eyebrow="Our own products"
          title="We don't only build systems for others. We run our own."
          lede="The same value we create for clients, we create for ourselves first. Our own products run our business every day — and once they've proven their worth in production, we open them up so you get the value too."
          titleMaxCh={26}
          ledeMaxCh={68}
        />
        <p className="v3-section-restate">
          Go and look at them. Everything here survived being depended on.
        </p>

        <FlowStrip
          steps={[
            { index: '01', label: 'Built for our own teams' },
            { index: '02', label: 'Hardened in production' },
            { index: '03', label: 'Opened to everyone' },
          ]}
        />

        <div className="v3-cardgrid v3-cardgrid--4 v3-prod-grid" data-r="c4">
          {PRODUCTS.map((product) => (
            <article key={product.slug} className="v3-card v3-card--media v3-card--dark v3-prod">
              {/* §10 rank 01 — a screenshot of the real system, shown whole: the
                  frame holds the capture's own 16:10 ratio (see .v3-prod-shot). These are our
                  own products, so no permission is involved: only a capture. */}
              <div className="v3-prod-shot">
                <Image
                  src={product.shot}
                  alt={product.shotCaption}
                  fill
                  sizes="(max-width: 1080px) 50vw, 25vw"
                />
              </div>
              <div className="v3-card-body">
                <div className="v3-prod-head">
                  <h3 className="v3-prod-name">
                    <Link href={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>
                  <StatusPill
                    label={product.status === 'Live' ? 'LIVE' : 'BETA'}
                    tone={product.status === 'Live' ? 'solid' : 'accent'}
                    size="xs"
                  />
                </div>
                <p className="v3-prod-kind">{product.kind}</p>
                <p className="v3-prod-desc">{product.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── Industries ──────────────────────────────────────────────────── */}
      <Section>
        <SectionHeader
          cut="display"
          eyebrow="Industries"
          title="Logistics and ecommerce, first."
          lede="Two industries we know cold, with the integrations, data models and patterns already built. Operators and brands in the US, UK and Australia."
          titleMaxCh={24}
          ledeMaxCh={62}
        />
        {/* Version 5: two large cards, one light and one dark. The chain chips are
            the integration shorthand each industry page already uses; the three
            rows are that industry's own focus list. */}
        <div className="h5-inds">
          {HOME_VERTICAL_SLUGS.map((slug) => INDUSTRIES.find((i) => i.slug === slug)!).map((industry, i) => {
            const chain = IND_CHAIN[industry.slug] ?? [];
            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}/`}
                className="h5-ind"
                data-dark={i === 1 ? '' : undefined}
              >
                <span className="h5-ind-top">
                  <span className="h5-ind-k">
                    {String(i + 1).padStart(2, '0')} / {industry.name.toUpperCase()}
                  </span>
                  <span className="h5-ind-go" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <h3 className="h5-ind-name">{industry.name} systems</h3>
                <span className="h5-ind-chain">
                  {chain.map((c, j) => (
                    <span key={`${c}-${j}`} data-op={j % 2 ? '' : undefined} data-last={j === chain.length - 1 ? '' : undefined}>
                      {c}
                    </span>
                  ))}
                </span>
                <span className="h5-ind-items">
                  {industry.focus.slice(0, 3).map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </span>
              </Link>
            );
          })}
        </div>
        <p className="v3-industries-note">
          Automation isn&apos;t an industry. Reconciliation, ops and AI workflow work sits inside
          logistics and ecommerce and on the service pages — because what those buyers share is a
          stack that doesn&apos;t reconcile.
        </p>
      </Section>

      {/* ── How we work ─────────────────────────────────────────────────── */}
      <Section tone="tint">
        <SectionHeader
          cut="display"
          eyebrow="How we work"
          title="How we engineer a connected system."
          lede="Six steps: find where value leaks, map the system, connect it — then add intelligence where it earns its place."
          titleMaxCh={22}
          ledeMaxCh={64}
        />
        <div className="h5-bar" aria-hidden="true">
          {HOW_WE_WORK.map((step, i) => (
            <span key={step.n} data-late={i >= 3 ? '' : undefined} />
          ))}
        </div>
        <p className="h5-bar-k" aria-hidden="true">
          <span>Find · Map · Build</span>
          <span>Automate · Measure · Improve</span>
        </p>
        <div className="h5-steps">
          {HOW_WE_WORK.map((step, i) => (
            <article key={step.n} className="h5-step" data-late={i >= 3 ? '' : undefined}>
              <div className="h5-step-head">
                <h3>{step.t}</h3>
                <span className="h5-step-n">{step.n}</span>
              </div>
              <p>{step.d}</p>
            </article>
          ))}
        </div>
        <div className="v3-section-action">
          <Button href="/how-we-work" variant="pri">
            Our full engineering process
          </Button>
        </div>
      </Section>


      {/* ── Engagement ──────────────────────────────────────────────────────
          Also the only link to /estimate anywhere in src/. The estimator is a
          complete, wired, qualified-lead funnel that no visitor could reach by
          navigating — it was in the sitemap and nowhere else. */}
      <Section>
        <SectionHeader
          className="h5-sechead-center"
          cut="display"
          eyebrow="How engagements run"
          title="Three ways in. Most start at the first."
          lede="You’re not choosing a package. You’re choosing how much certainty you want before committing — and each one can become the next."
          titleMaxCh={26}
          ledeMaxCh={64}
        />
        {/* No SelfFillingGrid here any more: its filler cells exist to stop a
            part-filled row leaving the hairline ground bare, and a gutter grid
            has no ground to leave bare. */}
        <div className="v3-cardgrid v3-cardgrid--3" data-r="c3">
          {ENGAGEMENT.map((step, i) => (
            <article key={step.n} className="v3-card v3-engage h5-engage" data-first={i === 0 ? '' : undefined}>
              <p className="v3-door-num">
                {step.n}
                {i === 0 && <span className="h5-engage-tag">Most start here</span>}
              </p>
              <h3 className="v3-cell-title">{step.t}</h3>
              <p className="v3-engage-lede">{step.d}</p>
              <p className="v3-engage-who">{step.who}</p>
            </article>
          ))}
        </div>
        {/* One panel, the way the artboard closes this section — the sequence,
            what it means and the way in, held together instead of scattered as
            three loose blocks down the page. Same recipe as `.v3-block-note`
            above, so the two closers read as one pattern.

            No durations and no fee terms here either — see ENGAGEMENT's header. */}
        <div className="v3-block-note v3-engage-note">
          <FlowStrip
            steps={ENGAGEMENT.map((step) => ({ index: step.n, label: step.t }))}
            tone="light"
          />
          <Button href="/estimate" variant="pri">
            Estimate a project
          </Button>
        </div>
        {/* The four wedge landing pages. They were reachable by typed URL only
            until the homepage started linking them, and the doors above now
            carry the artboard's own destinations — so the link lives here. The
            artboard has no equivalent, so it stays outside the panel. */}
        <p className="v3-wedge-intro">Or start from a specific problem:</p>
        <ul className="v3-wedge-list">
          {WEDGES.map((wedge) => (
            <li key={`${wedge.audience}/${wedge.offer}`}>
              <Link href={`/for/${wedge.audience}/${wedge.offer}`}>{wedge.title}</Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Testimonial ─────────────────────────────────────────────────────
          The previous homepage attributed an invented quote to Eugene, with an
          invented title. Every slide here is a named client who approved the
          words. Eugene leads (owner's call, 2026-09-21): his slide links to the
          Trend Transport case study, so the homepage's lead quote has a story
          behind it. Henry follows. Order is set here, not by FEATURED_CLIENTS,
          which the per-vertical pages reorder anyway. */}
      <Section tone="dark" className="v3-testimonial">
        {/* The grid texture the artboard lays behind this section, masked so it
            fades at the edges. */}
        <span className="v3-testimonial-bg" aria-hidden="true" />
        <ClientQuoteCarousel clients={[EUGENE, HENRY]} variant="band" />
      </Section>


      {/* ── Insights ────────────────────────────────────────────────────────
          The same merged feed /insights renders, so the homepage cannot show a
          post the index does not have, or miss one it does. */}
      <Section tone="tint">
        <SectionHeader
          cut="display"
          eyebrow="Insights"
          title="Field notes from the engineering floor."
          lede="Guides and engineering notes — what we learned shipping AI, automation and reliable systems into real businesses."
          titleMaxCh={26}
          ledeMaxCh={64}
        />
        <div className="h5-posts">
          {latestInsights.map((post, i) => (
            <Link key={post.slug} href={`/insights/${post.slug}`} className="h5-post" data-v={i % 3}>
              <span className="h5-post-top">
                <b>{post.tag}</b>
              </span>
              <h3 className="h5-post-title">{post.title}</h3>
              <span className="h5-post-go">
                Read<span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="v3-section-action">
          <Button href="/insights" variant="pri">
            All insights
          </Button>
        </div>
      </Section>

      {/* ── Foundation ──────────────────────────────────────────────────────
          Copy only. The `1% of profit` and `100+ learners` figures are
          unsourced and stripped; positioning §6 is explicit that the
          Foundation is not a sales asset. It appears once, honestly, and
          links out. */}
      <Section>
        <div className="v3-foundation">
          {/* `zasya-logo.png` is the same mark at 48×53 — a quarter of the
              pixels this 96px slot needs at DPR 2, which is why it read as
              blurred. `logo-foundation.png` was already in `public/assets`
              and unused. 96×106 is still only 1× here; a vector replaces it.

              `unoptimized` because the optimizer re-encodes a 96px logo to
              WebP at q75, and the ringing lands on the hard orange/green
              edges that are already the problem. Drop it with the vector. */}
          <Image
            src="/assets/logo-foundation.png"
            alt="Zasya Foundation"
            width={96}
            height={106}
            unoptimized
            className="v3-foundation-mark"
          />
          <div className="v3-foundation-body">
            <p className="v3-foundation-eyebrow">Zasya Foundation</p>
            <h2 className="v3-h2">Value we create is value we give back.</h2>
            <p className="v3-foundation-lede">
              Growing together means more than software. Through the Zasya Foundation we put our
              skills, time, and profits toward education, opportunity, and community — the intention
              behind everything we build.
            </p>
            {/* The one place in the system where a pill carries its own color.
                These are the Foundation's three strands, not a status — §03's
                "never introduce a color for status" is about state, and this
                is a sibling brand's palette. */}
            <div className="v3-foundation-pills">
              {FOUNDATION_STRANDS.map((strand) => (
                <span key={strand.label} className={`v3-foundation-pill v3-foundation-pill--${strand.tone}`}>
                  {strand.label}
                </span>
              ))}
            </div>
          </div>
          <div className="v3-foundation-action">
            <Button href="https://zasyafoundation.org" variant="out" arrow="↗">
              Visit Zasya Foundation
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}

/** The integration shorthand drawn on each industry card. Labels only, no figures. */
const IND_CHAIN: Record<string, string[]> = {
  logistics: ['EDI', '⇄', 'API', '→', 'TMS'],
  ecommerce: ['Shopify', '⇄', 'Klaviyo', '→', 'Warehouse'],
};

/** The Build / Connect / Automate / Grow steps, resolved from the data so no label is renamed here. */
function homeAccordionSteps(): AccordionStep[] {
  return HOME_STEPS.map((step) => ({
    id: step.id,
    n: step.n,
    name: step.name,
    copy: step.copy,
    proofLine: step.proof.line,
    proofHref: `/case-studies/${homeStepCase(step).slug}/`,
    links: [step.page, ...step.more].map((l) => ({ title: l.title, href: l.href })),
  }));
}
