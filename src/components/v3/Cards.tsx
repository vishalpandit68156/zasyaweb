import Link from 'next/link';
import { ECOSYSTEM_LAYERS } from '@/data';

/**
 * The outcome card — BrandGuidelines §05, pattern 01.
 *
 * Anatomy, in order, because the order is the pattern:
 *   01  category kicker left, index number right, both mono and uppercase
 *   02  title, two lines maximum
 *   03  the one-line promise in accent 2 — the differentiator, not a summary
 *   04  description, three lines maximum
 *   05  "What you get": exactly three outcomes, on lines with accent squares
 *   06  foot: layer bars left, DETAIL arrow right, pinned by margin-top:auto
 *
 * The three "Do not"s this replaces were all live on /solutions:
 *
 *   · Full clauses in chips. The outcomes were rendered as TechTags, so
 *     "Exceptions surfaced to the right person" sat in a pill. §05 is explicit
 *     that a chip is one to three words and anything longer belongs on a line.
 *   · A varying number of outcomes. Three each, always — so `outcomes` is
 *     sliced to three here rather than at each call site.
 *   · Repeating the same nine items in a second section further down the page.
 *     /solutions listed all nine as index rows and then again as outcome rows.
 *     The card carries both jobs, so the duplicate section goes.
 *
 * There is no icon slot and there must not be one: "the system has no icon
 * set, and inventing one breaks it".
 */
export function OutcomeCard({
  href,
  category,
  index,
  title,
  promise,
  body,
  outcomes,
  layers,
  badge,
}: {
  href: string;
  category: string;
  index: string;
  title: string;
  promise: string;
  body: string;
  /** Sliced to three. Passing fewer is a data problem, not a layout choice. */
  outcomes: string[];
  /** Experience, Operations, Data, Growth — which this touches. */
  layers?: [boolean, boolean, boolean, boolean];
  badge?: string;
}) {
  return (
    <article className="v3-outcard">
      <p className="v3-outcard-head">
        <span className="v3-outcard-cat">{category}</span>
        <span className="v3-outcard-num">{index}</span>
      </p>
      <h3 className="v3-outcard-title">
        <Link href={href}>{title}</Link>
        {badge && <span className="v3-outcard-badge">{badge}</span>}
      </h3>
      <p className="v3-outcard-promise">{promise}</p>
      <p className="v3-outcard-body">{body}</p>

      <p className="v3-outcard-label">What you get</p>
      <ul className="v3-outcard-list">
        {outcomes.slice(0, 3).map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>

      <div className="v3-outcard-foot">
        {layers && (
          <span className="v3-outcard-bars" aria-hidden="true">
            {layers.map((on, i) => (
              <i key={ECOSYSTEM_LAYERS[i]?.name ?? i} data-on={on ? '1' : '0'} />
            ))}
          </span>
        )}
        <Link href={href} className="v3-outcard-go">
          Detail →
        </Link>
      </div>
    </article>
  );
}
