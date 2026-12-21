import Image from 'next/image';
import { type LogoAssetPath } from '@/data/logoAssets';
import { logoBox, LOGO_AREA_STRIP } from '@/lib/logoScale';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Button, StatusPill } from './Primitives';
import { PageHero } from './Layout';
import { BlockIcon, type BlockIconName } from './BlockIcons';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * V3 content blocks — the repeating row/card shapes.
 */

/**
 * The numbered index row: `01 │ Title │ Copy →`. The most repeated linked
 * element in V3, ~44 instances across six pages.
 *
 * The third column is hidden below 720px (`data-r="idxcopy"`) and the numeral
 * column narrows, so the row degrades to number + title rather than wrapping
 * into an unreadable stack.
 */
export function IndexRow({
  href,
  index,
  title,
  meta,
  copy,
  badge,
  tone = 'light',
  last,
  external,
}: {
  /** Omit for a row with no page to go to: it renders as a plain block, same look. */
  href?: string;
  index: string;
  title: string;
  /** Mono sub-line under the title — used by Careers and Industries. */
  meta?: string;
  copy?: ReactNode;
  badge?: { label: string; tone?: 'dim' | 'accent' | 'solid' };
  tone?: 'light' | 'dark';
  /** Closes the list with a bottom rule; the rows only draw their top edge. */
  last?: boolean;
  /**
   * Renders a plain anchor rather than a Link, for destinations outside the
   * app — the careers roles live on FolioRipple. next/link would try to
   * client-navigate to an external origin.
   */
  external?: boolean;
}) {
  const attrs = {
    ...(tone === 'dark' ? { 'data-idx': '', 'data-idxd': '' } : { 'data-idx': '' }),
    className: last ? 'v3-idx--last' : undefined,
  };
  const inner = (
    <>
      <span className="v3-idx-num">{index}</span>
      <span className="v3-idx-main">
        <h3 className="v3-idx-title">
          {title}
          {badge && <StatusPill label={badge.label} tone={badge.tone ?? 'accent'} size="xs" />}
        </h3>
        {meta && <span className="v3-idx-meta">{meta}</span>}
      </span>
      {copy && (
        <p data-r="idxcopy" className="v3-idx-copy">
          {copy}
        </p>
      )}
    </>
  );
  if (!href) return <div {...attrs}>{inner}</div>;
  if (external) {
    return (
      <a {...attrs} href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link {...attrs} href={href}>
      {inner}
    </Link>
  );
}

/**
 * A number and its label.
 *
 * Every value rendered here needs a row in `zasya-strategy/00-claims-register.md`.
 * The component cannot enforce that, but the reminder belongs where the numbers
 * get typed — this is the shape the invented homepage metrics shipped in.
 */
export function StatTile({
  value,
  label,
  size = 'md',
  tone = 'light',
  accentValue,
}: {
  value: string;
  label: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  accentValue?: boolean;
}) {
  return (
    <div className={`v3-stat v3-stat--${size} v3-stat--${tone}`}>
      <p className={`v3-stat-value${accentValue ? ' v3-stat-value--accent' : ''}`}>{value}</p>
      <p className="v3-stat-label">{label}</p>
    </div>
  );
}

/** Two small stats sharing a top rule — the case-card footer shape. */
export function StatPair({
  stats,
  tone = 'light',
}: {
  stats: { value: string; label: string }[];
  tone?: 'light' | 'dark';
}) {
  return (
    <div className={`v3-statpair v3-statpair--${tone}`}>
      {stats.map((s) => (
        <StatTile key={s.label} value={s.value} label={s.label} size="xs" tone={tone} accentValue />
      ))}
    </div>
  );
}

/** Big numeral, title, body. The six-step process cards. */
export function ProcessCard({
  index,
  title,
  body,
  tone = 'light',
}: {
  index: string;
  title: string;
  body: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className={`v3-proc v3-proc--${tone}`}>
      <p className="v3-proc-num">{index}</p>
      <h3 className="v3-proc-title">{title}</h3>
      <p className="v3-proc-body">{body}</p>
    </div>
  );
}

/** Hoverable cell that is entirely a link. Title + dot-separated meta. */
export function GridCellLink({
  href,
  kicker,
  title,
  body,
  tone = 'light',
  external,
  accentWord,
  bodyCut = 'meta',
  detail = false,
  detailLabel,
  icon,
}: {
  href: string;
  /** Mono line above the title — "You are here", a sibling domain, a status. */
  kicker?: string;
  title: string;
  body: string;
  tone?: 'light' | 'dark';
  external?: boolean;
  /** Second word of the title, tinted — the footer's family grid. */
  accentWord?: { text: string; color: string };
  /**
   * Which scale the body takes.
   *
   * `meta` — 11.5px mono. A dot-separated line of facts, which is what the
   * footer's family grid and the related-product cells carry.
   *
   * `prose` — 14px/24px body, the drawn value wherever the cell body is an
   * actual sentence. The `solution-*` and `industry-*` artboards both set it,
   * and rendering a sentence at the mono meta size is the single most visible
   * type defect on those pages.
   */
  bodyCut?: 'meta' | 'prose';
  /** The mono `Detail →` foot the artboards draw on every solution cell. */
  detail?: boolean;
  /**
   * Overrides the foot's wording. `/about`'s family grid names the
   * destination — "The ecosystem model →" — because the three cells point at
   * three unrelated places and "Detail" would not say which.
   */
  detailLabel?: string;
  /**
   * A service icon above the title. Bare — no plate: `.v3-block-icon`'s rounded
   * 16px plate is scoped to the homepage, and §07 keeps rounded corners off the
   * hairline grid. See components/v3/BlockIcons.tsx for why the set is closed.
   */
  icon?: BlockIconName | null;
}) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const inner = (
    <>
      {icon && (
        <span className="v3-cell-icon">
          <BlockIcon name={icon} />
        </span>
      )}
      {kicker && <span className="v3-cell-kicker">{kicker}</span>}
      <h3 className="v3-cell-title">
        {title}
        {accentWord && <span style={{ color: accentWord.color }}> {accentWord.text}</span>}
      </h3>
      <p className={`v3-cell-body${bodyCut === 'prose' ? ' v3-cell-body--prose' : ''}`}>{body}</p>
      {detail && (
        <span className="v3-cell-go" aria-hidden="true">
          {detailLabel ?? 'Detail'} →
        </span>
      )}
    </>
  );
  const attrs = tone === 'dark' ? { 'data-celld': '' } : { 'data-cell': '' };
  const cls = `v3-cell${detail ? ' v3-cell--foot' : ''}`;

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls} {...attrs}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...attrs}>
      {inner}
    </Link>
  );
}

/** One step of the numbered flow strip. */
export function FlowChip({ index, label, tone = 'dark' }: { index: string; label: string; tone?: 'dark' | 'light' }) {
  return (
    <span data-r="chip" className={`v3-chip${tone === 'light' ? ' v3-chip--light' : ''}`}>
      <b className="v3-chip-num">{index}</b>
      <b className="v3-chip-label">{label}</b>
    </span>
  );
}

/**
 * Chips joined by arrows. The arrows are decorative and disappear below
 * 1080px, where the chips stack and the sequence is carried by order alone.
 */
export function FlowStrip({ steps, tone = 'dark' }: { steps: { index: string; label: string }[]; tone?: 'dark' | 'light' }) {
  return (
    <div className="v3-flowstrip">
      {steps.map((s, i) => (
        <span key={s.label} className="v3-flowstrip-item">
          <FlowChip index={s.index} label={s.label} tone={tone} />
          {i < steps.length - 1 && (
            <span data-r="flowarr" className={`v3-flowarr${tone === 'light' ? ' v3-flowarr--light' : ''}`} aria-hidden="true">
              →
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

/**
 * Hero for the dynamic detail routes, with an optional breadcrumb bar.
 *
 * Was `V2Hero`. Only the hero and the console survived from that file — the
 * other five exports had no callers left once the index pages were ported —
 * so they moved here and `V2.tsx` was deleted.
 */
export function DetailHero({
  eyebrow,
  title,
  sub,
  /* Books a call rather than pointing at the contact form (2026-09-09).
     `BookingProvider` turns the click into an overlay; `Button` already renders
     an external https href as a plain `<a>`, so nothing here changed but the
     default. A caller passing its own `primaryHref` still wins. */
  primaryHref = BOOKING_URL,
  primaryLabel = BOOKING_LABEL,
  secondaryHref,
  secondaryLabel,
  hidePrimary = false,
  note,
  meta,
  art = false,
  h1MaxCh,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  /** @deprecated The layout draws the trail. Retained so callers still compile. */
  crumbs?: unknown;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  hidePrimary?: boolean;
  /**
   * The mono line under the action row, over a hairline rule. Every
   * `industry-*` artboard draws one; `PageHero` already had the slot
   * (`belowActions`) and this simply forwards it, so the hero markup stays in
   * one place.
   */
  note?: ReactNode;
  /**
   * Extra content under the action row, above `note` — the Klaviyo-partner
   * badge and outcome chips that used to live in the aside. The `art` hero
   * family's aside holds only the artwork (BrandGuidelines §11), so this is
   * where that content moved rather than being dropped.
   */
  meta?: ReactNode;
  /** See `PageHero`'s `grid` prop — the SVG hero-artwork family's intrinsic track. */
  art?: boolean;
  h1MaxCh?: number;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        titleNode={title}
        lede={sub}
        // PageHero renders `aside` in the split variant only, so passing
        // children without switching variant silently dropped them — which is
        // what had been happening to every ConsoleIndex on the detail routes
        // since they were ported.
        variant={children ? 'split' : 'single'}
        grid={art ? 'art' : 'default'}
        h1MaxCh={h1MaxCh}
        aside={children}
        actions={
          <>
            {!hidePrimary && (
              <Button href={primaryHref} variant="pri">
                {primaryLabel}
              </Button>
            )}
            {secondaryHref && secondaryLabel && (
              <Button href={secondaryHref} variant="ghost" arrow={false}>
                {secondaryLabel}
              </Button>
            )}
          </>
        }
        belowActions={
          meta || note ? (
            <>
              {meta && <div className="v3-hero-meta">{meta}</div>}
              {note && <p className="v3-hero-note">{note}</p>}
            </>
          ) : undefined
        }
      />
    </>
  );
}

/**
 * The terminal-style index V3 uses on the solutions and services heroes.
 *
 * `number` is optional because the numeral is a real identifier on some routes
 * and decoration on others: `SERVICES[].num` and `SOLUTIONS[].num` are the one
 * numbering scheme the whole site renders, but `INDUSTRIES[].letter` names
 * nothing a reader can look up, and the three `industry-*` artboards draw the
 * rows without it. Omitting the prop drops the column rather than printing a
 * letter that indexes nothing.
 */
export function ConsoleIndex({
  items,
  label = 'zasya — index',
}: {
  items: Array<{ number?: string; title: string }>;
  label?: string;
}) {
  return (
    <div className="v3-console" aria-hidden="true">
      <div className="v3-console-bar">
        <i />
        <i />
        <i />
        <span>{label}</span>
      </div>
      <div className="v3-console-list">
        {items.map((item) => (
          <div
            key={item.title}
            className={`v3-console-item${item.number ? '' : ' v3-console-item--bare'}`}
          >
            {item.number && <span>{item.number}</span>}
            <b>{item.title}</b>
            <em>→</em>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface MechanismStep {
  label: string;
  /**
   * What falls out of the process between THIS step and the next one.
   *
   * Optional, and the whole reason this component exists rather than another
   * FlowStrip: a chip row shows the order things happen in, which is the part
   * a prospect already knows. The money is in the joins.
   */
  leak?: string;
}

/**
 * A process drawn as a ladder, with the handovers between steps annotated.
 *
 * ── Why not FlowStrip ───────────────────────────────────────────────────────
 *
 * `FlowStrip` wraps numbered chips inline, which is right for a short lifecycle
 * on a dark band. It has two limits that matter on a landing page: at eight or
 * nine steps it wraps into an unreadable block on a phone, and **it can only
 * show the boxes, never the arrows.** A freight operator does not need telling
 * that dispatch comes before invoicing. What earns the meeting is naming the
 * handover where shipment data gets re-keyed — and that is a property of the
 * gap, not of either step beside it.
 *
 * So this renders one column at every width, and gives each join its own row.
 *
 * ── Not styled as a warning, deliberately ───────────────────────────────────
 *
 * A marked handover is not an alarm
 * about the reader's business, it is a statement about where we look. Red would
 * make the page an accusation, and a prospect who feels accused does not book.
 * Marked joins use the accent, at `--v3-acc-ink` so small text still clears
 * 4.5:1 on both light grounds — `--acc` is never text on a light background
 * (see the contrast block in v3.css).
 *
 * ── Assets ──────────────────────────────────────────────────────────────────
 *
 * None. This is the diagram that needed no permission from anybody, which is
 * why it was built first while the client screenshots are still blocked on the
 * §D4 chase.
 */
export function MechanismMap({
  trigger,
  steps,
  legend,
}: {
  trigger?: string;
  steps: MechanismStep[];
  /** One line under the ladder saying what a marked join means. */
  legend?: string;
}) {
  if (steps.length === 0) return null;
  const marked = steps.filter((s) => s.leak).length;

  return (
    <div className="v3-mech">
      {trigger && (
        <p className="v3-mech-trigger">
          <span>Starts</span>
          {trigger}
        </p>
      )}

      <ol className="v3-mech-list">
        {steps.map((step, i) => (
          <li key={step.label} className="v3-mech-step">
            <span className="v3-mech-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="v3-mech-body">
              <p className="v3-mech-label">{step.label}</p>
              {step.leak && i < steps.length - 1 && (
                <p className="v3-mech-leak">
                  {/* Text, not an icon alone — an icon-only marker is invisible
                      to a screen reader and ambiguous to everyone else. */}
                  <span className="v3-mech-leak-tag">Handover</span>
                  {step.leak}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {legend && marked > 0 && <p className="v3-mech-legend">{legend}</p>}
    </div>
  );
}

/**
 * Client logos.
 *
 * A logo is gated twice: the file has to exist, and we have to hold written
 * permission to display the mark (`02-proof-inventory.md` §4). A dashed box
 * captioned with a real client's name satisfies neither — it reads as a logo
 * wall to anyone scanning, which is exactly the fake proof this component set
 * exists to avoid. An entry without a src is dropped, and a strip with nothing
 * left renders nothing at all.
 *
 * All five entries are currently src-less, so this renders null today. That is
 * the intended state, not a bug: empty beats fake, and the strip appears by
 * itself the moment a file lands.
 */
/**
 * ── The gate, exported ──────────────────────────────────────────────────────
 *
 * `LogoStrip` and `ArtifactGallery` return null when nothing has a `src`, which
 * is correct — but a caller that wraps them in a `<Section>` still renders the
 * section, and an empty tinted band with 100px of padding appeared on
 * /solutions/email-marketing-automation for the whole life of the V3 port.
 *
 * Nobody spotted it because a blank tinted stripe reads as breathing room.
 *
 * So the predicate is exported rather than left inline: the page asks the same
 * question the component answers, from one definition, and a future third
 * caller cannot re-introduce the empty wrapper by writing its own check.
 */
export const hasClearedLogos = (logos?: Array<{ src: string }>) =>
  Boolean(logos?.some((l) => l.src));

export const hasArrivedArtifacts = (items?: Array<{ src: string }>) =>
  Boolean(items?.some((i) => i.src));

export function LogoStrip({
  intro,
  logos,
}: {
  intro: string;
  logos: Array<{ name: string; src: LogoAssetPath | '' }>;
}) {
  const cleared = logos.filter((l) => l.src);
  if (cleared.length === 0) return null;

  return (
    <div className="v3-logostrip">
      <p className="v3-logostrip-intro">{intro}</p>
      <ul className="v3-logostrip-list">
        {cleared.map((logo) => {
          /* Height per mark, not one height for all six — a square lockup at a
             wordmark's height sets its own name at five pixels. See
             `lib/logoScale.ts`. This also replaces the 160×48 that used to be
             hardcoded for every file: the CSS forced the painted size, so it
             looked right, but the box reserved before the image landed was
             wrong for all of them. */
          const box = logoBox(logo.src as LogoAssetPath, LOGO_AREA_STRIP);
          return (
            <li key={logo.name}>
              <Image
                src={logo.src}
                alt={logo.name}
                width={box.w}
                height={box.h}
                className="v3-logostrip-img"
                /* Through a custom property, not `height` directly: an inline
                   height would outrank the ≤720 rule in `v3.css` and the row
                   would stop shrinking on a phone. */
                style={{ '--logo-h': `${box.h}px` } as React.CSSProperties}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * Screenshots of shipped work. A `feature` item runs full width — a revenue
 * dashboard is worthless at thumbnail size — and the rest form a grid.
 *
 * Same rule as the logos: a gallery of placeholders is a gallery of nothing.
 * Screenshots that have not arrived are dropped rather than outlined, and a
 * gallery with no real images does not render, because the heading would
 * otherwise promise "the work, not the description" above a grid of empty
 * boxes.
 */
export function ArtifactGallery({
  intro,
  items,
}: {
  intro: string;
  items: Array<{ src: string; alt: string; caption?: string; feature?: boolean }>;
}) {
  const arrived = items.filter((i) => i.src);
  if (arrived.length === 0) return null;

  const featured = arrived.filter((i) => i.feature);
  const rest = arrived.filter((i) => !i.feature);

  return (
    <div className="v3-gallery">
      <p className="v3-gallery-intro">{intro}</p>
      {featured.map((item) => (
        <figure key={item.src} className="v3-gallery-feature">
          <Image src={item.src} alt={item.alt} width={1200} height={720} className="v3-gallery-img" />
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      ))}
      {rest.length > 0 && (
        <div className="v3-gallery-grid">
          {rest.map((item) => (
            <figure key={item.src}>
              <Image src={item.src} alt={item.alt} width={600} height={400} className="v3-gallery-img" />
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
