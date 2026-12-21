import Image from 'next/image';
import Link from 'next/link';
import type { Wedge } from '@/data/wedges';
import { Section } from '@/components/v3';

/**
 * The V4 blocks of the /for/ offer template (T-29461).
 *
 * Every block takes its words from `src/data/wedges.ts` and returns null when
 * its data is absent, so a wedge with no proof of a given kind shows no section
 * for it rather than an empty box. Nothing here carries copy beyond structural
 * labels that belong to the template.
 *
 * None of these contains navigation. The link rule in the route file still
 * holds: logo, privacy policy, and links that argue (a case study, the product
 * a wedge cites). `Wedge.builtByUs.href` is the one added for the agency door.
 */

export function HeroArt({ art }: { art: NonNullable<Wedge['heroArt']> }) {
  return (
    <figure className="wedge-art" role="img" aria-label={art.ariaLabel}>
      <div className="wedge-art-mail" aria-hidden="true">
        <div className="wedge-art-head">
          <span className="wedge-art-av">{art.initials}</span>
          <span className="wedge-art-from">
            <span className="wedge-art-who">
              <strong>{art.fromAgency}</strong> <em>for</em> {art.fromClient}
            </span>
            <span className="wedge-art-subject">{art.subject}</span>
          </span>
        </div>
        <div className="wedge-demo">
          <div className="wedge-demo-logo">{art.demo.logo}</div>
          <div className="wedge-demo-hero">
            <span className="wedge-demo-kick">{art.demo.kicker}</span>
            <span className="wedge-demo-h">{art.demo.headline}</span>
            <span className="wedge-demo-btn">{art.demo.button}</span>
          </div>
          <div className="wedge-demo-grid">
            {art.demo.items.map((i) => (
              <span key={i} />
            ))}
          </div>
          <div className="wedge-demo-cap">
            {art.demo.items.map((i) => (
              <span key={i}>{i}</span>
            ))}
          </div>
        </div>
        <div className="wedge-art-foot">{art.footer}</div>
      </div>
      <div className="wedge-art-prod" aria-hidden="true">
        <p className="wedge-art-title">{art.layerTitle}</p>
        <ul>
          {art.checklist.map((c) => (
            <li key={c} className="wedge-tick">{c}</li>
          ))}
        </ul>
        <p className="wedge-art-closing">{art.closing}</p>
      </div>
    </figure>
  );
}

export function ProofBand({
  block,
  linkHref,
}: {
  block: NonNullable<Wedge['proofBlock']>;
  /** Resolved case-study path for `block.named`, or undefined when it does not resolve. */
  linkHref?: string;
}) {
  const stats = [...block.stats, ...(block.named?.stats ?? [])];
  if (stats.length === 0) return null;
  return (
    <Section tone="tint" id="proof">
      <div className="wedge-proof">
        <div className="wedge-sechead">
          <p className="v3-eyebrow">{block.eyebrow}</p>
          <h2 className="wedge-h2">{block.title}</h2>
          <p className="wedge-lede">{block.lede}</p>
        </div>
        <dl className="wedge-stats" data-count={stats.length}>
          {stats.map((s) => (
            <div key={s.value + s.label} className="wedge-stat">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
        {block.facts && block.facts.length > 0 && (
          <p className="wedge-facts">
            {block.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
        )}
        {block.named && linkHref && (
          <Link href={linkHref} className="wedge-tlink">
            {block.named.linkLabel} →
          </Link>
        )}
      </div>
    </Section>
  );
}

export function FounderNote({ founder }: { founder: NonNullable<Wedge['founder']> }) {
  return (
    <Section id="founder">
      <div className="wedge-founder">
        <Image
          src={founder.photo.src}
          alt={founder.photo.alt}
          width={240}
          height={240}
          sizes="120px"
          className="wedge-founder-photo"
        />
        <div className="wedge-founder-text">
          <h2 className="wedge-h3">{founder.heading}</h2>
          <p className="wedge-lede">{founder.body}</p>
          <p className="wedge-founder-by">
            {founder.name}, {founder.role} · <a href={`mailto:${founder.email}`}>{founder.email}</a>
          </p>
          <p className="wedge-founder-note">{founder.note}</p>
        </div>
      </div>
    </Section>
  );
}

export function ReviewBlock({ review }: { review: NonNullable<Wedge['review']> }) {
  return (
    <Section id="review-block">
      <div className="wedge-review">
        <div className="wedge-sechead">
          <p className="v3-eyebrow">{review.eyebrow}</p>
          <h2 className="wedge-h2">{review.title}</h2>
        </div>
        <ol className="wedge-numlist">
          {review.items.map((item) => (
            <li key={item.title}>
              <div>
                <h3 className="wedge-h4">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="wedge-month">
          <h3 className="wedge-h3">{review.monthTitle}</h3>
          <ol className="wedge-track" data-count={review.month.length}>
            {review.month.map((step) => (
              <li key={step.label} className="wedge-stage">
                <span className="wedge-dot" aria-hidden="true" />
                <h4 className="wedge-h4">{step.label}</h4>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

export function WorkBlock({ work }: { work: NonNullable<Wedge['work']> }) {
  if (work.samples.length === 0) return null; // "only when samples exist"
  return (
    <Section tone="tint" id="work">
      <div className="wedge-work">
        <div className="wedge-sechead">
          <p className="v3-eyebrow">{work.eyebrow}</p>
          <h2 className="wedge-h2">{work.title}</h2>
          <p className="wedge-lede">{work.lede}</p>
        </div>
        <div className="wedge-work-grid">
          {work.kinds.length > 0 && (
            <ul className="wedge-kinds">
              {work.kinds.map((k) => (
                <li key={k.kind}>
                  <span className="v3-eyebrow">{k.kind}</span>
                  <p>{k.text}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="wedge-samples-wrap">
            <ul className="wedge-samples">
              {work.samples.map((sample) => (
                <li key={sample.src}>
                  <Image src={sample.src} alt={sample.alt} width={540} height={960} sizes="(max-width: 720px) 30vw, 180px" />
                </li>
              ))}
            </ul>
            <p className="wedge-caption">{work.caption}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function ComparisonBlock({ cmp }: { cmp: NonNullable<Wedge['comparison']> }) {
  return (
    <Section id="compare">
      <div className="wedge-cmp-wrap">
        <div className="wedge-sechead">
          <p className="v3-eyebrow">{cmp.eyebrow}</p>
          <h2 className="wedge-h2">{cmp.title}</h2>
        </div>
        <table className="wedge-cmp">
          <caption className="wedge-sr">{cmp.caption}</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="wedge-sr">Question</span>
              </th>
              {cmp.columns.map((c, i) => (
                <th key={c} scope="col" className={i === 2 ? 'is-us' : undefined}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cmp.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, i) => (
                  <td key={i} data-label={cmp.columns[i]} className={i === 2 ? 'is-us' : undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

export function BuiltByUs({ block }: { block: NonNullable<Wedge['builtByUs']> }) {
  return (
    <Section tone="dark" density="tight" id="built">
      <div className="wedge-built">
        <div className="wedge-built-text">
          <p className="v3-eyebrow">{block.eyebrow}</p>
          <h2 className="wedge-h3 wedge-h3--dark">{block.line}</h2>
        </div>
      </div>
    </Section>
  );
}
