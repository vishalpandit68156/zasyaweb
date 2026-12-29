import Link from 'next/link';
import { HairlineCell } from './Layout';

/**
 * The proof card — BrandGuidelines §05.
 *
 * ── Why this is a component ─────────────────────────────────────────────────
 *
 * This shape was written out longhand in four places: `/case-studies` twice
 * (the dark Eugene band and the light selected-work grid), `/solutions/[slug]`
 * and `/services/[slug]`. Three of the four had already drifted — the two
 * detail templates rendered `StatPair` where the artboards draw
 * `[data-metric]`, and `/industries/[slug]` had drifted furthest of all,
 * flattening the whole card into a single dot-joined string of metric values.
 * Four copies of a card is four chances for the next one to drift, so the card
 * is defined once and the pages pass it records.
 *
 * ── The 2026-08-29 restructure ──────────────────────────────────────────────
 *
 * `CaseStudies.dc.html:65-68` redraws this card: two chips, title, summary,
 * and a `READ THE BUILD →` foot over a rule. Three changes from what shipped:
 *
 *   · The mono `lane` kicker — `Client · Tag` — becomes two chips. A chip is a
 *     thing you can see the edges of; a dot-joined string reads as one label
 *     and the reader has to parse where the client ends.
 *   · **The metrics come off.** They were `MetricPair`, two per card, always.
 *     §05's `metricRules` govern cards that carry a metric block; this card no
 *     longer has one, so nothing is violated. The numbers are argued on the
 *     detail page's proof band, which is the only place they are argued, and a
 *     grid of ten cards each ending in two figures reads as a stat wall rather
 *     than as ten pieces of work.
 *   · A read-more affordance, which the card had none of. Every card in the
 *     export ends in one — `DETAIL →` on the service cards, `READ THE BUILD →`
 *     here.
 *
 * ⚠️ `MetricPair` is still the right component wherever two metrics genuinely
 * belong; it just is not this card's job any more. Do not add a `metrics` prop
 * back without reading §05 first.
 *
 * The two chips are `label` (filled, the card's identity — the client where we
 * are allowed to name them, the sector where we are not) and `proof` (outlined,
 * what kind of evidence stands behind it). Both stay inside §05's chip rule:
 * one to three words, and anything longer belongs on a line.
 */
export function CaseCard({
  href,
  label,
  proof,
  title,
  summary,
  readMore = 'READ THE BUILD →',
  tone = 'light',
  image,
  gradient,
}: {
  href: string;
  /** Filled accent chip. One to three words. */
  label: string;
  /** Outlined chip, where the record has a cleared proof label to carry. */
  proof?: string;
  title: string;
  summary: string;
  /** The foot. Overridable because a related-work grid is not a build. */
  readMore?: string;
  tone?: 'light' | 'dark';
  /** Optional decorative illustration shown above the chips. */
  image?: string;
  /** 0–2: draw the homepage proof-card head (gradient, chip top-left, outlined label as a pill bottom-right). */
  gradient?: number;
}) {
  const dark = tone === 'dark';

  if (gradient !== undefined) {
    return (
      <HairlineCell bg="white" className={`v3-case v3-case--g v3-case--g${gradient % 3}`}>
        <div className="v3-case-hd" aria-hidden="true">
          <span className="v3-case-hd-chip">{label}</span>
          {proof && <span className="v3-case-hd-pill">{proof}</span>}
        </div>
        <div className="v3-case-bd">
          <h3 className="v3-case-title">
            <Link href={href}>{title}</Link>
          </h3>
          <p className="v3-case-desc">{summary}</p>
          <span aria-hidden="true" className="v3-case-more">
            {readMore}
          </span>
        </div>
      </HairlineCell>
    );
  }

  return (
    <HairlineCell bg={dark ? 'ink2' : 'white'} className="v3-case">
      {image && (
        <div className="v3-case-img" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" width={1120} height={780} loading="lazy" decoding="async" />
        </div>
      )}
      <div className="v3-case-chips">
        <span className={`v3-case-chip${dark ? ' v3-case-chip--dark' : ''}`}>{label}</span>
        {proof && (
          <span className={`v3-case-chip v3-case-chip--alt${dark ? ' v3-case-chip--dark' : ''}`}>
            {proof}
          </span>
        )}
      </div>
      <h3 className={`v3-case-title${dark ? ' v3-case-title--dark' : ''}`}>
        <Link href={href}>{title}</Link>
      </h3>
      <p className={`v3-case-desc${dark ? ' v3-case-desc--dark' : ''}`}>{summary}</p>
      {/* Pinned by margin-top:auto so a row of cards agrees on where the foot
          sits, whatever the summary does. Not a link of its own: the title
          already covers the whole cell, and two links to one page is two tab
          stops for one destination. */}
      <span aria-hidden="true" className={`v3-case-more${dark ? ' v3-case-more--dark' : ''}`}>
        {readMore}
      </span>
    </HairlineCell>
  );
}
