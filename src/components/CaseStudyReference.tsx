import { LIVE_SOLUTIONS, LIVE_SERVICES } from '@/data/livePages';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { CASE_STUDIES, EUGENE, TESTIMONIALS, type CaseStudy } from '@/data';
import QuoteSnippet from '@/components/QuoteSnippet';
import VideoTestimonial from '@/components/VideoTestimonial';
import {
  CASE_ARTWORK_VARIANT,
  CaseArtwork,
  CaseCard,
  ConsoleIndex,
  DetailHero,
  GridCellLink,
  HairlineCell,
  HairlineGrid,
  Section,
  SectionHeader,
  StatTile,
  StatusPill,
  serviceIcon,
} from '@/components/v3';

/**
 * The case study detail page — twelve routes, and the ones a cold prospect
 * actually lands on.
 *
 * ── The drawing this follows (2026-08-31) ───────────────────────────────────
 *
 * V4 draws ten `case-*` artboards and every one is a 68-line stub whose third
 * section is a band admitting it: "This page is structural. The full narrative
 * … needs the client's permission." V3 drew no case detail page at all. So for
 * two generations this template had no design, and the previous version of this
 * file said as much — it composed furniture borrowed from other routes.
 *
 * The design does exist. `Zasya Solutions Website Direction/V2/case-studies/
 * logistics-automation-system.dc.html` is 425 lines and draws **eleven**
 * content sections, carrying the real Trend Transport story. It died between V2
 * and V3 and no doc records it.
 *
 * The decisive evidence that it is the right drawing is that the data was
 * authored for it: `systemHighlights`, `servicesInvolved` and `relatedSolutions`
 * are populated on all twelve studies and, before this pass, were read by
 * nothing. Three fields waiting for three drawn sections.
 *
 * **Structure from V2, chassis from V4.** None of V2's styling comes with it —
 * that generation is Oxanium, 14px radii and rounded pill chips, all retired.
 * Every band below renders through a V4 primitive.
 *
 * ── Four rules this file must keep ──────────────────────────────────────────
 *
 * 1. **The quote gate.** A quote renders only from a sourced `TESTIMONIALS`
 *    record, or — legacy path — when `quoteIsApproved` is true.
 *    Two studies carry an approved quote, and both now reference TESTIMONIALS
 *    through `testimonialId` rather than inline. An earlier version fell back to
 *    `study.outcome` and still wrapped it in quotation marks under the client's
 *    name — our own prose in a named person's mouth. A missing quote is fine; an
 *    invented one is a fabricated testimonial.
 *
 * 2. **`safeOutcomes`, never `outcome`.** `outcome` is the internal long form
 *    and is not for publication.
 *
 * 3. **No number that is not already in `metrics`, and no adjective called a
 *    number.** The claims register clears figures for one client, so eleven
 *    studies hold characterisations ("Centralized · Operations platform")
 *    rather than results. Those are honest content and a dishonest *frame*,
 *    which is why `metricsAreCleared` decides the band's heading and weight —
 *    see the note on band ③. Do not add a stat tile computed from an array
 *    length, and do not promote `team` or `duration` into anything that reads
 *    as a metric: the meta strip renders them as *facts about the engagement*,
 *    which is what the drawing labels them.
 *
 * 4. **The ground is computed, not written per band.** Six of these bands are
 *    conditional. A fixed tone per band breaks §07's alternation on precisely
 *    the sparsest studies — the lesson `doc/services-audit.md` §1 records.
 */

export default function CaseStudyReference({
  study,
  related,
}: {
  study: CaseStudy;
  related: CaseStudy[];
}) {
  const proofChip = study.hasVideo ? 'Client video testimonial' : study.proofLabel;

  // Rule 1. A referenced testimonial is already sourced, so it needs no
  // approval flag; the inline pair still does.
  const testimonial = TESTIMONIALS.find((t) => t.id === (study.testimonialId ?? ''));
  const approvedQuote = study.quoteIsApproved ? study.quote : null;

  // All twelve studies map to a variant as of 2026-09-12. The lookup can still
  // miss — see CASE_ARTWORK_VARIANT — and an unmapped slug falls back to the
  // console index, so the hero aside is never empty.
  const artVariant = CASE_ARTWORK_VARIANT[study.slug];

  // Bands 9 and 10 resolve their titles from the target record. A component may
  // not rename what it links to (AGENTS.md).
  const services = (study.servicesInvolved ?? [])
    .map((slug) => LIVE_SERVICES.find((s) => s.slug === slug))
    .filter(Boolean) as typeof LIVE_SERVICES;

  const solutions = (study.relatedSolutions ?? [])
    .map((slug) => LIVE_SOLUTIONS.find((s) => s.slug === slug))
    .filter(Boolean) as typeof LIVE_SOLUTIONS;

  const light: { key: string; node: (tone: 'tint' | undefined) => ReactNode }[] = [];

  // ② The one video we own, on the one study it belongs to. The file path lives
  //    on EUGENE and is matched by `caseHref` rather than copied onto the study,
  //    so there is one source of truth for where that video is. It renders only
  //    with an approved quote, because `VideoTestimonial` puts a pull-quote
  //    beside the player and rule 1 governs that quote too.
  const ownsVideo =
    study.hasVideo && Boolean(EUGENE.videoSrc) && EUGENE.caseHref === `/case-studies/${study.slug}`;

  // The words beside the player. A referenced testimonial is preferred and
  // carries its own source; the inline pair is the legacy path and still needs
  // `quoteIsApproved`. Captured out of the closure so the narrowing survives
  // into the callback.
  const videoQuote = testimonial?.quote ?? approvedQuote;
  const videoQuoter = testimonial?.source ?? study.quoter;

  if (ownsVideo && videoQuote && videoQuoter) {
    light.push({
      key: 'video',
      node: (tone) => (
        <Section tone={tone}>
          <VideoTestimonial
            videoSrc={EUGENE.videoSrc}
            heading="The owner, in his own words."
            copy={study.summary}
            quote={videoQuote}
            quoter={videoQuoter}
            ctaLabel="All case studies"
            ctaHref="/case-studies"
          />
        </Section>
      ),
    });
  }

  // ③ Drawn three-up, with a caption under each. §05's "two metrics, never
  //    three" is a rule about the proof *card*; the detail band is three, as
  //    V2 draws it (logistics-automation-system.dc.html:233-239).
  //
  //    ⚠️ TWO BANDS, AND WHICH ONE YOU GET IS A CLAIMS QUESTION. `metrics`
  //    holds cleared figures on exactly one study and characterisations of the
  //    system on the other eleven — "Centralized · Operations platform".
  //    Rendering both the same way put the weakest claim on the page in the
  //    largest accent numeral under the word "Proof", which is what
  //    `12-positioning-and-site-direction.md` §6.5 forbids: "No metric slot
  //    may hold an adjective. Centralized is not a number."
  //
  //    So the gate decides the framing. `metricsAreCleared` means every value
  //    traces to a row in `00-claims-register.md` and the band says Proof.
  //    Absent, the same three pairs render as what they honestly are — a
  //    description of the system, at body weight, in the cell shape the build
  //    band below already uses. The homepage made this same trade when it
  //    deleted its own `MetricPair` (src/app/page.tsx).
  if (study.metrics.length > 0) {
    const proven = study.metricsAreCleared === true;
    light.push({
      key: 'metrics',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader
            eyebrow={proven ? 'Proof' : 'At a glance'}
            title={proven ? 'What this engagement produced.' : 'What the system does.'}
            titleMaxCh={26}
          />
          <HairlineGrid cols={3}>
            {study.metrics.slice(0, 3).map((metric) =>
              proven ? (
                <HairlineCell key={metric.l}>
                  <StatTile value={metric.v} label={metric.l} size="lg" accentValue />
                </HairlineCell>
              ) : (
                // Deliberately not a StatTile: `.v3-cell-title` is the build
                // band's shape, so a characterisation reads as a statement
                // about the system rather than as a figure it does not have.
                <HairlineCell key={metric.l}>
                  <h3 className="v3-cell-title">{metric.v}</h3>
                  <p className="v3-cell-body">{metric.l}</p>
                </HairlineCell>
              ),
            )}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  // ④ The engagement — what brought it together.
  light.push({
    key: 'engagement',
    node: (tone) => (
      <Section tone={tone}>
        <div className="v3-twoup" data-r="split">
          <SectionHeader
            eyebrow="The engagement"
            title="What brought this engagement together."
            titleMaxCh={26}
          />
          <div className="v3-prose">
            <p className="v3-prose-lead">{study.engagementLede ?? study.projectContext}</p>
          </div>
        </div>
      </Section>
    ),
  });

  // ⑤ Challenge beside approach. Two separate bands before this pass, which is
  //    two scroll-lengths apart for a pair the drawing sets side by side so the
  //    reader compares rather than reads twice.
  light.push({
    key: 'challenge-approach',
    node: (tone) => (
      <Section tone={tone}>
        <div className="v3-pairgrid" data-r="split">
          <div>
            <span className="v3-eyebrow">The challenge</span>
            <h3 className="v3-pair-title">What needed solving.</h3>
            <div className="v3-prose">
              <p>{study.problemShort ?? study.problem}</p>
            </div>
          </div>
          <div>
            <span className="v3-eyebrow">The approach</span>
            <h3 className="v3-pair-title">How we approached it.</h3>
            <div className="v3-prose">
              <p>{study.approachShort ?? study.approach}</p>
            </div>
          </div>
        </div>
      </Section>
    ),
  });

  // §10 rank 01 — a screenshot of the real system. Only the four own-product
  // studies have one; the six client studies get nothing rather than the
  // labeled placeholder §10 ranks last. Empty beats fake (content-map.md).
  if (study.shots && study.shots.length > 0) {
    light.push({
      key: 'shots',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="The running system" title="What it looks like in use." titleMaxCh={26} />
          <div className="v3-caseshots">
            {study.shots!.map((shot) => (
              <figure key={shot.src} className="v3-caseshot">
                <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 1080px) 100vw, 50vw" />
                {shot.caption && <figcaption>{shot.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>
      ),
    });
  }

  // ⑥ The build.
  //
  //    ⚠️ A LINE LIST, NOT A NUMBERED GRID, AND THE COUNT IS WHY. `whatWeBuilt`
  //    runs 6 to 15 short noun phrases. As `HairlineGrid cols={2}` with a
  //    numeral and an 18px title in every cell, fifteen of them took eight rows
  //    of tall cells — roughly a thousand pixels to say fifteen short phrases,
  //    and the band read as the biggest thing on the page while carrying the
  //    least.
  //
  //    `.v3-linelist` is the two-column modifier on `.v3-outcard-list`, and
  //    v3.css:7900 wrote it for exactly this: "Two columns where the list stands
  //    alone in a section rather than inside a card, so a run of eight audience
  //    lines does not become a single tall column." It had no call sites.
  //
  //    The numbering went with it, deliberately. `01…15` claims an order these
  //    deliverables do not have — `.v3-numlist` on /services/[slug] numbers
  //    genuinely ordered failure modes, and this is not that.
  light.push({
    key: 'build',
    node: (tone) => (
      <Section tone={tone}>
        <SectionHeader eyebrow="The build" title="What we built." titleMaxCh={26} />
        <ul className="v3-outcard-list v3-linelist">
          {study.whatWeBuilt.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    ),
  });

  // ⑦ Capability chips — `systemHighlights`, populated on all twelve studies
  //    and read by nothing before this pass.
  //
  //    ⚠️ DEDUPED AGAINST THE BUILD LIST, AND THAT IS NOT A DETAIL. The two
  //    fields were authored as near-duplicates while only one of them had a
  //    renderer, so nothing ever surfaced it: 85 of 153 highlights across the
  //    twelve studies were byte-identical to a deliverable on the same page,
  //    and on `kitcheck-platform-support` it was all twelve of twelve — that
  //    band rendered nothing at all. Rewritten 2026-09-12 so each highlight
  //    says something the build list does not; the filter below is now a guard
  //    rather than a crutch, and it caught the one that slipped back.
  //
  //    So the band carries what the build list does not already say. Where that
  //    is nothing it disappears — which is the honest outcome, and the reason
  //    this is filtered here rather than hand-pruned in the data: the next
  //    edit to `whatWeBuilt` re-runs the comparison for free.
  const built = new Set(study.whatWeBuilt);
  const highlights = (study.systemHighlights ?? []).filter((item) => !built.has(item));

  //    ⚠️ LINES, NOT CHIPS. These were `TechTag`s, and three separate places in
  //    the codebase already forbade that: `Primitives.tsx` on TechTag itself
  //    ("One to three words, never a full clause, never more than five in a
  //    row"), `v3.css` on `.v3-leaks`, and `Cards.tsx`, which records the same
  //    mistake being caught once before on the solution outcome cards. The
  //    rewrite above is what tipped it over — turning restated build items into
  //    real sentences turned five short tags into five clauses in chips.
  //
  //    `.v3-leaks` is the shape for it, reused from /ecosystem rather than
  //    cloned: "Hairline-separated lines rather than a list, because each one is
  //    a full sentence and §05 puts a clause on a line, never in a chip."
  //
  //    The `.v3-twoup` split is not decoration. `.v3-leaks-item` sets no
  //    max-width, and on the full shell a 15px sentence would run past 100ch;
  //    the 1.15fr column brings the measure back to about 60. Same composition
  //    /ecosystem uses for the same panel.
  if (highlights.length > 0) {
    light.push({
      key: 'highlights',
      node: (tone) => (
        <Section tone={tone}>
          <div className="v3-twoup" data-r="split">
            <SectionHeader
              eyebrow="Capabilities"
              title="System highlights."
              lede="The parts that are not obvious from the build list — what the system does, rather than what was delivered."
              titleMaxCh={26}
              ledeMaxCh={62}
            />
            <div className="v3-leaks">
              <p className="v3-leaks-label">What the system does differently</p>
              {highlights.map((item) => (
                <p key={item} className="v3-leaks-item">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </Section>
      ),
    });
  }

  // ⑧ What changed — rule 2.
  light.push({
    key: 'outcome',
    node: (tone) => (
      <Section tone={tone}>
        <SectionHeader eyebrow="The outcome" title="What changed." titleMaxCh={26} />
        <ul className="v3-prose">
          {study.safeOutcomes.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Section>
    ),
  });

  // ⑨ + ⑩ The only outbound links from a case study into the pages that sell.
  //    Both fields were populated on all twelve studies and rendered nowhere.
  if (services.length > 0) {
    light.push({
      key: 'services',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="Capabilities" title="Services involved." titleMaxCh={26} />
          <HairlineGrid cols={3}>
            {services.map((svc) => (
              <GridCellLink
                key={svc.slug}
                href={`/services/${svc.slug}`}
                /* Every other route that links to a service through this cell
                   passes the glyph — `/solutions/[slug]`, `/services/[slug]`
                   and `/products/[slug]` all do. This band did not, so the same
                   service rendered with an icon on four routes and without one
                   here. `SERVICE_ICON` covers all seventeen and `serviceIcon()`
                   returns null for anything unknown, so it cannot go wrong. */
                icon={serviceIcon(svc.slug)}
                title={svc.title}
                body={svc.shortDescription ?? svc.desc}
                bodyCut="prose"
                detail
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  if (solutions.length > 0) {
    light.push({
      key: 'solutions',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader
            eyebrow="Related solutions"
            title="Where this connects."
            lede="The outcome this build belongs to, if you are starting from the same place."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={3}>
            {solutions.map((sol) => (
              <GridCellLink
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                title={sol.title}
                body={sol.desc}
                bodyCut="prose"
                detail
                detailLabel="The solution"
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  // ⑫ `CaseCard`, not a fourth hand-rolled copy of it. doc/v4-conformance.md
  //    §5d: four copies of a card is four chances for the next one to drift.
  if (related.length > 0) {
    light.push({
      key: 'related',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="More work" title="Related case studies." titleMaxCh={26} />
          <HairlineGrid cols={3}>
            {related.map((item) => (
              <CaseCard
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                label={item.client}
                proof={item.hasVideo ? 'Client video testimonial' : item.proofLabel}
                title={item.shortTitle ?? item.title}
                summary={item.summary}
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  const ground = new Map(light.map((b, i) => [b.key, i % 2 === 0 ? ('tint' as const) : undefined]));
  const band = (key: string) => light.find((b) => b.key === key)?.node(ground.get(key));

  return (
    <>
      {/* ① Hero. The meta strip is the drawn four-cell row (V2 :209) minus its
          "Model" cell, which has no field behind it — three real facts rather
          than four with one invented. */}
      <DetailHero
        eyebrow={`Case study · ${study.tag}`}
        title={study.title}
        sub={study.summary}
        h1MaxCh={26}
        secondaryHref="/case-studies"
        secondaryLabel="All case studies"
        art={Boolean(artVariant)}
        meta={artVariant ? <StatusPill label={proofChip} tone="accent" /> : undefined}
      >
        {artVariant ? (
          <CaseArtwork variant={artVariant} />
        ) : (
          <div className="v3-detail-side">
            <StatusPill label={proofChip} tone="accent" />
            <ConsoleIndex
              items={CASE_STUDIES.map((item, i) => ({
                number: String(i + 1).padStart(2, '0'),
                title: item.shortTitle ?? item.title,
              }))}
            />
          </div>
        )}
      </DetailHero>

      {/* Facts about the engagement, not results — see rule 3. `duration` is
          the honest span and this is the only place it renders, which is why
          it may say "Four months continuous" on a study whose proof band
          carries no figure at all. */}
      <Section tone="deep" className="v3-metastrip-band">
        <dl className="v3-metastrip">
          <div>
            <dt>Field</dt>
            <dd>{study.tag}</dd>
          </div>
          <div>
            <dt>Engagement</dt>
            <dd>{study.duration}</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>{study.team}</dd>
          </div>
        </dl>
      </Section>

      {band('video')}
      {band('metrics')}
      {band('engagement')}
      {band('challenge-approach')}
      {band('shots')}
      {band('build')}
      {band('highlights')}
      {band('outcome')}
      {band('services')}
      {band('solutions')}

      {/* ⑪ The same dark band the homepage and the wedge pages use, so the two
          approved client quotes on this site look identical wherever they run.
          Ink, so gating it cannot disturb the light alternation. */}
      {/* A sourced testimonial wins: it carries where the words came from, which
          the inline pair cannot. */}
      {testimonial && !ownsVideo && (
        <Section tone="deep">
          <QuoteSnippet {...testimonial} />
        </Section>
      )}

      {!testimonial && approvedQuote && !ownsVideo && (
        <Section tone="deep">
          <figure className="v3-quote">
            <p className="v3-eyebrow">Client · {study.duration}</p>
            <blockquote className="v3-quote-text">{approvedQuote}</blockquote>
            <figcaption className="v3-quote-by">
              <b>{study.quoter}</b>
            </figcaption>
          </figure>
        </Section>
      )}

      {band('related')}
    </>
  );
}
