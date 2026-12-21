import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Photo } from '@/data/photos';
import type { OwnPhoto } from '@/data/ownPhotos';

/**
 * The proof card's metric pair — BrandGuidelines §05.
 *
 * "Two metrics per card, never one and never three." The tuple type is the
 * rule: a caller with one number has to decide what the second fact is, and a
 * caller with three has to decide which two matter, at the point of writing
 * rather than in review.
 *
 * Where no number exists, the value is a state word — Centralized, Connected,
 * Replaced, Unified — not an adjective and not a number nobody has cleared.
 * The caption says what the value measures, not why it matters.
 */
export interface Metric {
  /** A real number where one exists ($14K+, 45–55%), otherwise a state word. */
  value: string;
  /** Lowercase mono. What the value measures. */
  caption: string;
}

export function MetricPair({ metrics, dark = false }: { metrics: [Metric, Metric]; dark?: boolean }) {
  return (
    <div className="v3-metricpair">
      {metrics.map((metric) => (
        <div key={metric.caption} className="v3-metricpair-item">
          <p {...(dark ? { 'data-metric': '', 'data-metricd': '' } : { 'data-metric': '' })}>{metric.value}</p>
          <p {...(dark ? { 'data-mcap': '', 'data-mcapd': '' } : { 'data-mcap': '' })}>{metric.caption}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * The figure language — §10.
 *
 * One figure per page, maximum, and it describes a mechanism we have actually
 * built. "A diagram of an aspiration is a lie with better typography."
 *
 * §10 also fixes which figure belongs on which page: a service page gets a
 * pipeline with a decision gate, a solution page a before/after, an industry
 * page a leak map, a case study *no figure at all* (real screenshots and the
 * metric band instead), and the ecosystem page the four layers.
 *
 * The connectors are the hero's own circuit motif — `.zline` traces animate
 * along the flow and drop out below 1080, where the step numbers carry the
 * sequence instead.
 */
export interface FigureStep {
  /** Mono kicker — the step's role. `in`, `act`, `gate`, `out`. */
  kind: string;
  /**
   * The numeral, written rather than derived from array position.
   *
   * Position works for a straight run and cannot work for a fork: the drawn
   * sequence goes 01…04, then 05a and 05b down the two branches, then 06 at
   * the sink. Omit it and the step falls back to its index.
   */
  n?: string;
  /** One line, no more. */
  title: string;
  /** Optional supporting line. */
  body?: string;
  /** `gate` draws the accent border: the decision that matters. `end` is the sink. */
  tone?: 'default' | 'gate' | 'end';
}

/**
 * One arm of the fork below the gate.
 *
 * The label says which path, never how much of it. `service-ai-workflow-
 * automation.dc.html:132` labels its accent arm "Above threshold · ~80% of
 * volume"; that proportion is an outcome claim about our own deployed systems
 * with no row in `00-claims-register.md`, so it does not port.
 */
export interface FigureBranch {
  label: string;
  /** `accent` is the path that needs no one; `dim` is the one a person picks up. */
  tone?: 'accent' | 'dim';
  step: FigureStep;
}

/**
 * One node. Shared by the row, both branches and the sink so the three places
 * a node can appear cannot drift apart.
 */
function FigureNode({ step, index }: { step: FigureStep; index?: number }) {
  return (
    <div data-node={step.tone && step.tone !== 'default' ? step.tone : ''}>
      <p data-nk>
        {step.n ?? String((index ?? 0) + 1).padStart(2, '0')} · {step.kind}
      </p>
      <p data-nt>{step.title}</p>
      {step.body && <p data-nd>{step.body}</p>}
    </div>
  );
}

export function Figure({
  steps,
  branches,
  end,
  caption,
  label,
}: {
  steps: FigureStep[];
  /**
   * The fork below the last step, which should be the gate. Exactly two arms
   * or none — a fork with one arm is a sequence, and the grid is a 1fr pair.
   */
  branches?: [FigureBranch, FigureBranch];
  /**
   * The sink both arms write to. It is what makes the figure describe a
   * reversible system rather than a funnel: turn the automated path off and
   * the manual one still lands in the same place.
   */
  end?: FigureStep;
  /** Required. §10: figures are "always captioned, always describing a real mechanism". */
  caption: string;
  /** Accessible name for the figure as a whole. */
  label?: string;
}) {
  return (
    <figure className="v3-figure" aria-label={label}>
      <div className="v3-figure-row" data-r="mechrow">
        {steps.map((step, index) => (
          <div key={step.title} className="v3-figure-cell">
            <FigureNode step={step} index={index} />
            {index < steps.length - 1 && (
              <span className="zline v3-figure-trace" data-r="flowarr" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {/* The connectors carry the fork on their own, so they go with it below
          1080 — `[data-r="flowarr"]` is display:none there and the branch
          labels take over the sequencing. */}
      {branches && (
        <>
          <div className="v3-figure-fork" data-r="flowarr" aria-hidden="true">
            <span className="zlinev" />
            <span className="zlinev" />
          </div>
          <div className="v3-figure-branches" data-r="split" data-r2="flowgap">
            {branches.map((branch) => (
              <div key={branch.label} className="v3-figure-branch">
                <p className="v3-figure-branchlabel" data-dim={branch.tone === 'dim' ? '' : undefined}>
                  {branch.label}
                </p>
                <FigureNode step={branch.step} />
              </div>
            ))}
          </div>
        </>
      )}

      {end && (
        <>
          {branches && (
            <div className="v3-figure-join" data-r="flowarr" aria-hidden="true">
              <span className="zlinev" />
            </div>
          )}
          <div className="v3-figure-end" data-r="flowgap">
            <FigureNode step={end} />
          </div>
        </>
      )}

      <figcaption className="v3-figure-cap">{caption}</figcaption>
    </figure>
  );
}

/**
 * Hero art — §10 rank 04, and the lowest-effort family resemblance available.
 *
 * One asset, one treatment: the Home hero render pinned top-right of an
 * interior hero, radially masked so it fades out before it reaches the
 * headline, and gone below 1080 where it would sit under the type.
 *
 * It is texture, never a subject and never evidence, so it is `aria-hidden`
 * and carries no alt text — there is nothing in it to describe.
 */
export function HeroArt() {
  return <span data-heroart aria-hidden="true" />;
}

/**
 * The self-filling hairline grid — §08.
 *
 * Three per row, and the trailing partial row spreads to fill so a set of four
 * or five never leaves an orphan cell hanging in a dead column. This is what
 * `HairlineGrid` padded out with empty filler cells; the filler was invisible
 * but it was still a cell, and a hover on it lit up a box that led nowhere.
 */
export function SelfFillingGrid({
  children,
  columns = 3,
  dark = false,
  className,
}: {
  children: ReactNode;
  /** 3 is the chassis default; 2 halves the span. */
  columns?: 2 | 3;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      {...{ 'data-g6': columns === 2 ? '2' : '' }}
      {...(dark ? { 'data-g6d': '' } : {})}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * A licensed photograph, with its credit.
 *
 * ONE COMPONENT, SO THE CREDIT CANNOT BE FORGOTTEN. §10 requires a visible
 * credit on every licensed photograph, and the way that rule gets broken is a
 * hand-written <img> somewhere that skips it — `react-port.md` §4c records
 * exactly that happening, on nine photos across two codebases.
 *
 * `illustrative` adds the badge §10 4a asks for: a photograph may sit behind a
 * claim about the physical world, and may never be captioned as a system we
 * built. Where one sits beside our own work, the badge says so out loud.
 */
export function Photograph({
  photo,
  illustrative,
  sizes = '(max-width: 1080px) 100vw, 33vw',
  className,
}: {
  photo: Photo;
  /** Badge text, e.g. "Operations · illustrative". Omit where nothing is claimed. */
  illustrative?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={['v3-photo', className].filter(Boolean).join(' ')}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
      {illustrative && <span className="v3-photo-badge">{illustrative}</span>}
      <figcaption className="v3-photo-credit">{photo.credit}</figcaption>
    </figure>
  );
}

/**
 * A first-party photograph on an ink ground — the "ink dissolve" band.
 *
 * DISTINCT FROM `Photograph` ABOVE, AND THE DISTINCTION IS THE POINT. That one
 * renders a LICENSED picture inside a rectangle with a credit over its foot.
 * This one renders OURS: no credit (no license to satisfy, no photographer to
 * name), no `illustrative` badge (§10 4a's badge says "this is not the system
 * we built" — these pictures are what they show), and no rectangle at all. The
 * photograph's edges are masked into the ground it sits on, so what the page
 * shows is a picture resolving out of the ink rather than one pasted onto it.
 * See `.v3-photoband` in v3.css for the mechanism, and `src/data/ownPhotos.ts`
 * for why the two photographs do not go through `Photo`.
 *
 * ⚠️ NOT INSIDE A `Section`. `Section` wraps its children in `.v3-shell`
 * (Layout.tsx:331), and a band with a gutter is a rectangle again. This renders
 * its own top-level <section> — the shape `PageHero` takes (Layout.tsx:252) —
 * so it is edge-to-edge by construction. NO `100vw` AND NO NEGATIVE MARGIN,
 * which is why it cannot draw the horizontal scrollbar `.lp-emailwork-bleed`
 * has to clip away (v3.css:3442).
 *
 * `variant` picks the tuned mask, ground and crop ratio. The two photographs
 * have different amounts of dissolvable margin — the Foundation one is half
 * sky, the team one has people touching the left and right edges — so one
 * geometry cannot serve both. The numbers live in v3.css beside the comment
 * explaining them, per the `.v3-field` per-surface-knob rule (v3.css:7568).
 */
export function PhotoBand({
  photo,
  variant,
  bare = false,
  priority = false,
  sizes = '(max-width: 1080px) 100vw, 1020px',
}: {
  photo: OwnPhoto;
  variant: 'foundation' | 'team';
  /**
   * Drop the band's own ink slab and render just the dissolving frame, for a
   * surface that already paints one — `/team` puts this in its `PageHero`'s
   * `aside`, where `.v3-field` is the ground and a second opaque slab on top of
   * it would draw the exact rectangle the whole treatment exists to avoid.
   *
   * It also stops being a `<section>`. Inside a hero the picture is part of
   * that hero, not a sibling landmark, and `PageHero` already owns the one
   * `<section>` there.
   */
  bare?: boolean;
  /**
   * OFF BY DEFAULT, AND IT SHOULD STAY OFF ON BOTH CURRENT CALLERS. `priority`
   * emits a <link rel=preload> that competes with the hero's webfont and its h1
   * paint. Neither band is in the first viewport at 1440, 1080 or 720 — the
   * dark hero above each is taller than the fold. Turn it on only after
   * measuring a band that actually is the LCP element.
   */
  priority?: boolean;
  sizes?: string;
}) {
  const figure = (
    <figure className="v3-photoband-fig">
      <div className="v3-photoband-frame">
        {/* TWO NESTED MASK LAYERS, AND BOTH ARE LOAD-BEARING. `-plate` takes
            the top/bottom dissolve and the grade; `-inner` takes the
            left/right one. They are not one element with two mask layers
            because that needs `mask-composite: intersect`, which Safari
            spells `-webkit-mask-composite` with a different keyword set.
            Nesting is the portable intersect and costs one div. */}
        <div className="v3-photoband-plate">
          <div className="v3-photoband-inner">
            <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} />
          </div>
        </div>
      </div>
      <figcaption className="v3-photoband-cap">{photo.caption}</figcaption>
    </figure>
  );

  if (bare) {
    return (
      <div className="v3-photoband v3-photoband--bare" data-band={variant}>
        {figure}
      </div>
    );
  }

  return (
    <section className="v3-photoband" data-band={variant}>
      {figure}
    </section>
  );
}
