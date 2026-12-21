import { canonicalFor } from '@/data/mergedPages';
import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import {
  CASE_STUDIES,
  ECOSYSTEM_LAYERS,
  EUGENE,
  EUGENE_ECOSYSTEM,
  INTELLIGENCE,
  INTERNAL_STACK,
  MEDIA_BADGE,
  SERVICES,
  SERVICE_PILLARS,
  SOLUTIONS,
} from '@/data';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import VideoTestimonial from '@/components/VideoTestimonial';
import {
  Button,
  EcosystemArtwork,
  IndexRow,
  PageHero,
  PulseDot,
  Section,
  SectionHeader,
} from '@/components/v3';

/**
 * /ecosystem — the positioning's home.
 *
 * This route had no artboard until the 2026-08-29 canvas export, and was built
 * from `zasya-strategy/01-positioning.md` on the V3 component library. It now
 * has one — `Ecosystem.dc.html` — and the page follows it: the hero's own
 * claim, the four layers as anchored sections with a "where it leaks" panel
 * each, Intelligence promoted out of the layer grid into its own section, and
 * the accent CTA band.
 *
 * ⚠️ THE FOUR SECTION IDS ARE LOAD-BEARING. `Nav.tsx` renders four dropdown
 * items pointing at `/ecosystem#experience|#operations|#data|#growth`. Both
 * sides derive from `ECOSYSTEM_LAYERS`, so they cannot drift — but delete the
 * `id` here and four live nav links silently land at the top of the page,
 * which is what they did before this was written.
 *
 * What the artboard has no room for is kept: the Eugene video, the flagship
 * story with its real case chapters, and "we run on what we build". The
 * artboard's own thinner "in practice" section is not ported.
 *
 * No number appears anywhere on this page. Nothing here has a claims-register
 * row, so nothing here is counted — not the products, not the rules in an
 * auditor, not the years. Mechanism, not metrics.
 */

export const metadata: Metadata = pageMeta({
  title: 'The Ecosystem Model',
  description: 'Experience, Operations, Data and Growth wired into one system, with intelligence applied where it creates real business value. The model, and the proof.',
  url: 'https://zasyasolutions.com/ecosystem/',
});



function titleForSlug(slug: string) {
  return (
    SOLUTIONS.find((s) => s.slug === slug)?.title ??
    SERVICES.find((s) => s.slug === slug)?.title ??
    SERVICE_PILLARS.find((s) => s.slug === slug)?.title ??
    slug
  );
}

function hrefForSlug(slug: string) {
  if (SOLUTIONS.some((s) => s.slug === slug)) return canonicalFor(`/solutions/${slug}/`);
  return canonicalFor(`/services/${slug}/`);
}

export default function EcosystemPage() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'The Ecosystem Model — Zasya Solutions',
    url: 'https://zasyasolutions.com/ecosystem/',
    description:
      'Experience, Operations, Data and Growth wired into one system, with intelligence applied where it creates real business value.',
  };

  const eugeneCases = EUGENE_ECOSYSTEM.caseSlugs
    .map((slug) => CASE_STUDIES.find((c) => c.slug === slug))
    .filter(Boolean);

  return (
    <>
      <JsonLd data={org} />
      <JsonLd data={breadcrumbLd([{ name: 'Ecosystem', url: 'https://zasyasolutions.com/ecosystem/' }])} />

      <PageHero
        // Ecosystem's hero eyebrow is drawn in the display cut, as Home's is —
        // 12.5px sentence case, against the uppercase 11.5px every other
        // artboard's hero uses. See v3.css `.v3-hero--display`.
        // `v3-field` is the drawn ground /email-marketing-agency and Home open on —
        // gradient, two blooms, vertical hairlines. On the hero SECTION, not a
        // wrapper: this hero is the only thing it covers.
        //
        className="v3-hero--display"
        eyebrow="How we read a business"
        // The artboard's own h1. This page used to open with "We build
        // connected digital ecosystems that create value" — the company
        // one-liner, which every other page already carries — and pushed the
        // actual argument down into the lede. The argument goes first.
        //
        // ⚠️ THE ROWS ARE A LINE BREAK, NOT PUNCTUATION (2026-09-10). The board's
        // words are unchanged; only where they break and where the accent lands
        // are. This shipped as ['Your business is already', 'an ecosystem. The
        // parts', "just aren't connected."] under `accentFromLine={2}` — two
        // complete sentences, with the internal full stop falling MID-ROW-TWO
        // and the tint starting on row three, so the accent did not even line up
        // with the sentence boundary. The owner's direction of 2026-09-09 (see
        // the h1 note in `src/data/lifecycleEmail.ts`) is that a row must not
        // end in a full stop and that the accent belongs on the one word
        // carrying the punch, not on a whole clause.
        //
        // ⚠️ `titleNode`, NOT `titleLines` + `accentFromLine`. The line-level
        // prop can only tint a whole row; this accents a phrase inside one. The
        // two mechanisms are not interchangeable — see the note at
        // `.v3-h1-accent` in `v3.css`. Written as inline JSX rather than through
        // the index-matching composer `/email-marketing-agency` uses: that one looks
        // `accentWord` up with `indexOf` and falls through to an unaccented row
        // on a miss, which is a real risk for a string in a data file and no
        // risk at all for a literal three rows from here.
        //
        // ⚠️ THE BREAK IS BUILT TO `h1MaxCh={26}` BELOW. Every row is 24ch or
        // under, so the deliberate breaks survive instead of rewrapping inside
        // the cap. Two rows would put 38 characters in row one and wrap it.
        titleNode={
          <>
            <span>Your business is already</span>
            <span>an ecosystem. The parts</span>
            <span>
              just aren&rsquo;t <em>connected</em>
            </span>
          </>
        }
        lede="Most companies aren't short of tools — they're short of connection. Value leaks in the handovers: manual re-entry, missing context, journeys that break between systems. The model below is how we find those leaks and close them."
        actions={
          <>
            {/* Into the page, not out of it: the four layers are the point of
                the page and this is the second way into the same anchors the
                nav's dropdown uses. */}
            <Button href="#experience" variant="pri">
              Walk the four layers
            </Button>
            <Button href="/solutions" variant="ghost" arrow={false}>
              See the solutions
            </Button>
          </>
        }
        belowActions={
          <p className="v3-hero-note">
            Four layers, one system — we work the connections between them, not the tools inside them.
          </p>
        }
        variant="split"
        grid="art"
        h1MaxCh={26}
        aside={<EcosystemArtwork />}
      />

      {/* ── The four layers, argued ──────────────────────────────────────
          One full-width section each, alternating ground, as
          Ecosystem.dc.html:61 draws them. They were a grid of four cards
          inside a single section, which had no anchor to land on and no room
          for the leaks panel — the concrete half of the argument. */}
      {ECOSYSTEM_LAYERS.map((layer, i) => (
        <Section
          key={layer.name}
          // ⚠️ The nav's dropdown links here. See the file header.
          id={layer.name.toLowerCase()}
          tone={i % 2 === 0 ? 'light' : 'tint'}
        >
          <div className="v3-ecolayer">
            <div>
              <p className="v3-ecolayer-eyebrow">
                Layer {layer.n} · {layer.name}
              </p>
              <h2 className="v3-h2 v3-ecolayer-h">{layer.heading}</h2>
              <p className="v3-lead v3-ecolayer-lede">{layer.body}</p>
              <p className="v3-ecolayer-stack">{layer.stack}</p>
              <div className="v3-layer-links">
                {[...layer.solutionSlugs, ...layer.serviceSlugs].map((slug) => (
                  <Link key={slug} href={hrefForSlug(slug)} data-chip className="v3-tag">
                    {titleForSlug(slug)}
                  </Link>
                ))}
                {layer.name === MEDIA_BADGE.layer && (
                  <a href={MEDIA_BADGE.href} target="_blank" rel="noopener" className="v3-credit">
                    {MEDIA_BADGE.label} ↗
                  </a>
                )}
              </div>
            </div>

            {/* The symptom, in the reader's own words. This is the half a
                visitor recognizes; the half above is what we would sell them. */}
            <aside className="v3-leaks">
              <p className="v3-leaks-label">Where it leaks</p>
              {layer.leaks.map((leak) => (
                <p key={leak} className="v3-leaks-item">
                  {leak}
                </p>
              ))}
            </aside>
          </div>
        </Section>
      ))}

      {/* ── Never a fifth layer ──────────────────────────────────────────
          Promoted out of the layer grid into its own dark section, per
          Ecosystem.dc.html:86. As a footnote under four cards it read as a
          fifth thing we sell, which is the one claim the section exists to
          deny. */}
      <Section tone="dark" className="v3-intel-section">
        <SectionHeader
          cut="display"
          tone="dark"
          eyebrow="Across all four"
          title={INTELLIGENCE.heading}
          lede={INTELLIGENCE.body}
          titleMaxCh={22}
          ledeMaxCh={62}
        />

        <div className="v3-cardgrid v3-cardgrid--3" data-r="c3">
          {INTELLIGENCE.cards.map((card) => (
            <article key={card.k} className="v3-card v3-card--dark">
              <p className="v3-layer-n v3-layer-n--dark">{card.k}</p>
              <p className="v3-intel-card-body">{card.v}</p>
            </article>
          ))}
        </div>

        <div className="v3-intel-callout">
          <p className="v3-intel-callout-body">{INTELLIGENCE.callout}</p>
          <p className="v3-intel-callout-kicker">{INTELLIGENCE.calloutKicker}</p>
        </div>
      </Section>

      {/* ── The flagship story ──────────────────────────────────────────── */}
      <Section tone="dark">
        <SectionHeader
          cut="display"
          tone="dark"
          eyebrow="One owner, several businesses"
          title={EUGENE_ECOSYSTEM.heading}
          lede={EUGENE_ECOSYSTEM.body}
          titleMaxCh={26}
          ledeMaxCh={68}
        />

        {/* The single strongest line available, and it was already in the
            data: two of the businesses are wired to each other. */}
        <div className="v3-connection">
          <p className="v3-connection-label">
            <PulseDot />
            {EUGENE_ECOSYSTEM.connection.label}
          </p>
          <p className="v3-connection-body">
            <Link href={EUGENE_ECOSYSTEM.connection.industryHref}>{EUGENE_ECOSYSTEM.connection.industryLabel} →</Link>
          </p>
        </div>

        {/* Cards, not a hairline grid: Ecosystem.dc.html draws no hairline grid
            at all, and is one of the two artboards on gutters — see
            doc/brand-system.md §7. */}
        <div className="v3-cardgrid v3-cardgrid--4 v3-built-grid" data-r="c4">
          {ECOSYSTEM_LAYERS.map((layer) => {
            const built = EUGENE_ECOSYSTEM.built[layer.name];
            return (
              <article key={layer.name} className="v3-card v3-card--dark">
                <p className="v3-layer-n v3-layer-n--dark">LAYER {layer.n}</p>
                <h3 className="v3-built-name">{layer.name}</h3>
                <ul className="v3-built-list">
                  {built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="v3-chapters">
          {eugeneCases.map((study) => (
            <Link key={study!.slug} href={`/case-studies/${study!.slug}`} className="v3-chapter">
              <span className="v3-chapter-client">{study!.client}</span>
              <span className="v3-chapter-title">{study!.shortTitle ?? study!.title}</span>
              <span className="v3-chapter-meta">{study!.duration}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Eugene's video — rare, real, and used on exactly one page today. */}
      {EUGENE.videoSrc && (
        <Section>
          {/* The h2 lives here, not in VideoTestimonial. That component renders
              its heading as an h3 because "the enclosing Section owns the h2" —
              true on /industries/[slug], which passes a SectionHeader, and not
              true here, where the band had no header at all and so ran h1 → h3
              with nothing between. */}
          <SectionHeader
            eyebrow="In his own words"
            title="The owner, in his own words."
            lede="A long-term client on what changed when the systems started talking to each other."
            titleMaxCh={22}
            ledeMaxCh={62}
          />
          <VideoTestimonial
            videoSrc={EUGENE.videoSrc}
            quote={EUGENE.quote}
            quoter={`${EUGENE.name}, ${EUGENE.title}, ${EUGENE.company}`}
            ctaLabel="Read the ecosystem story"
            ctaHref={EUGENE.caseHref ?? '/case-studies'}
          />
        </Section>
      )}

      {/* ── We run on what we build ─────────────────────────────────────
          Shown as a flow across the same four layers rather than as a product
          list: our own company is an ecosystem built the way we build client
          ecosystems, and four of these were opened up beyond our own team.

          The test for a row here is "do we run on it", not "did we build it".
          Smriti is ours and is not here — it is a consumer app in build, not
          something the company leans on. See INTERNAL_STACK in
          src/data/index.ts.

          The `honesty` lines are doc-stated corrections from Products Doc,
          rendered as copy rather than hidden — "no AI anywhere in it" is a
          more convincing thing to read than a claim that it has some. */}
      <Section tone="tint">
        <SectionHeader
          cut="display"
          eyebrow="We run on what we build"
          title="Our own company is one of these ecosystems."
          lede="The same value we create for clients, we create for ourselves first. Built for our own teams, hardened in production — and where it made sense, opened up. Each layer below is running on something we wrote."
          titleMaxCh={26}
          ledeMaxCh={70}
        />

        <div className="v3-stack">
          {ECOSYSTEM_LAYERS.map((layer) => (
            <div key={layer.name} className="v3-stack-layer">
              <div className="v3-stack-rail">
                <span className="v3-stack-n">LAYER {layer.n}</span>
                <span className="v3-stack-name">{layer.name}</span>
              </div>
              <div className="v3-stack-tools">
                {INTERNAL_STACK[layer.name].map((tool, ti) => (
                  <div key={tool.name}>
                    <IndexRow
                      href={tool.href}
                      index={String(ti + 1).padStart(2, '0')}
                      title={tool.name}
                      badge={{
                        label: tool.status === 'Open' ? 'ALSO OPEN' : 'INTERNAL',
                        tone: tool.status === 'Open' ? 'solid' : 'dim',
                      }}
                      meta={tool.role ?? tool.does}
                      copy={tool.honesty}
                    />
                    {tool.links && (
                      <p className="v3-tool-links">
                        {tool.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener">
                            {l.label} ↗
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="v3-graduation">
          <p className="v3-graduation-label">
            <PulseDot />
            How a tool becomes a product
          </p>
          <div className="v3-graduation-flow">
            <span>Built to solve our own problem</span>
            <i aria-hidden="true">→</i>
            <span>Hardened by running the business on it</span>
            <i aria-hidden="true">→</i>
            <span>Opened up, if it holds</span>
          </div>
          <p className="v3-graduation-note">
            Most stay internal. That is the point — the ones we opened up are the ones that
            survived being depended on. <Link href="/products">See the four you can use →</Link>
          </p>
          <p className="v3-graduation-note">
            Technology is the medium, not the point. <Link href="/about/">The group story behind it →</Link>
          </p>
        </div>
      </Section>

      {/* Ecosystem.dc.html:137 draws the closing CTA on the accent field with
          the stacked action column and the reassurance line — which is exactly
          `CtaBlock`. This was a bespoke dark one-column block that said the
          same thing in different words and dropped the reassurance line.
          ⚠️ `/ecosystem` is registered in FooterCtaGate's OWN_CTA_EXACT, or
          this band and the footer's would stack on the same green. */}
      <CtaBlock
        heading="Which layer is leaking in your business?"
        body="Bring us the workflow, the channel or the half-built thing that's stuck. In 30 minutes we'll tell you plainly which layer it sits in and what connecting it would take."
        secondaryLabel="See the solutions"
        secondaryUrl="/solutions"
      />
    </>
  );
}
