import { Children, type ReactNode } from 'react';
import { PulseDot } from './Primitives';

/**
 * V3 layout primitives — the structural idioms that repeat across every page.
 */

/**
 * The faint 64px grid behind every dark hero. Byte-identical in 13 of V3's 16
 * files, which is why it is a component and not a copied div.
 */
export function GridBackdrop() {
  return <div className="v3-grid-bg" aria-hidden="true" />;
}

/**
 * The hairline card grid — the most repeated structure in V3.
 *
 * There are no borders on the cells. The grid has a background and a 2px gap,
 * and the gap *is* the rule showing through. Cells must therefore set their
 * own opaque background or the grid color bleeds through them.
 */
export function HairlineGrid({
  cols,
  tone = 'light',
  rows,
  className,
  children,
}: {
  cols: 2 | 3 | 4 | 5;
  tone?: 'light' | 'dark';
  /** `rows4` — a 2×2 that collapses to rows rather than columns. */
  rows?: boolean;
  className?: string;
  children: ReactNode;
}) {
  // The 2px "rules" are the grid's own background showing through the gaps, so
  // a part-filled last row leaves that ground bare rather than empty-looking —
  // five cards in a three-column grid render one visible slab of --line. Pad
  // the row with cells that paint the same ground as their siblings.
  const count = Children.count(children);
  const fillers = rows ? 0 : (cols - (count % cols)) % cols;

  return (
    <div
      data-r={rows ? 'rows4' : `c${cols}`}
      className={['v3-hgrid', `v3-hgrid--${tone}`, `v3-hgrid--${cols}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
      {Array.from({ length: fillers }, (_, i) => (
        <div
          key={`filler-${i}`}
          className={`v3-hcell v3-hcell--${tone === 'dark' ? 'ink2' : 'white'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/** A cell inside a HairlineGrid. `bg` picks which opaque ground it paints. */
export function HairlineCell({
  bg = 'white',
  className,
  children,
}: {
  bg?: 'white' | 'tint' | 'ink' | 'ink2';
  className?: string;
  children: ReactNode;
}) {
  return <div className={['v3-hcell', `v3-hcell--${bg}`, className].filter(Boolean).join(' ')}>{children}</div>;
}

/**
 * Eyebrow + h2 + lede. The eyebrow/heading color pair flips with tone:
 * accent + white on dark, deep-accent + ink on light.
 *
 * The h2 carries a -0.045em optical left margin in every V3 instance, so the
 * heading's first stem aligns with the text above it rather than its side
 * bearing. Baked into `.v3-h2`.
 */
export function SectionHeader({
  eyebrow,
  dot,
  title,
  lede,
  tone = 'light',
  cut = 'book',
  titleMaxCh,
  ledeMaxCh,
  className,
}: {
  eyebrow: string;
  dot?: boolean;
  title: ReactNode;
  lede?: ReactNode;
  tone?: 'light' | 'dark';
  /**
   * Which type cut the header uses.
   *
   * `book` — the H2 row from BrandGuidelines §04 and the uppercase mono
   * eyebrow, which is what 28 of the 30 page artboards that carry a section
   * header actually draw. The default, because it is the system.
   *
   * `display` — Home and Ecosystem only: Inter 600 at clamp(30,4vw,52) with no
   * optical hang, over a sentence-case 12.5px eyebrow. Those two artboards are
   * the pair `doc/brand-system.md` §7 already records as drawn differently, and
   * this is the same exception showing up in the type. **A third page wanting
   * it is a design question, not an implementation one** — draw it first.
   */
  cut?: 'book' | 'display';
  titleMaxCh?: number;
  ledeMaxCh?: number;
  className?: string;
}) {
  return (
    <header
      className={[
        'v3-sechead',
        `v3-sechead--${tone}`,
        cut === 'display' && 'v3-sechead--display',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={`v3-eyebrow${dot ? ' v3-eyebrow--dot' : ''}`}>
        {dot && <PulseDot />}
        {eyebrow}
      </span>
      <h2 className="v3-h2" style={titleMaxCh ? { maxWidth: `${titleMaxCh}ch` } : undefined}>
        {title}
      </h2>
      {lede && (
        <p className="v3-lead" style={ledeMaxCh ? { maxWidth: `${ledeMaxCh}ch` } : undefined}>
          {lede}
        </p>
      )}
    </header>
  );
}

/**
 * The dark page hero.
 *
 * `titleLines` is an array because V3 breaks its headings manually — each line
 * is its own block so the line breaks survive at every width instead of
 * rewrapping. `accentFromLine` is the index at which the heading switches to
 * accent color, which is how the homepage renders "We build connected /
 * digital ecosystems / that create value." with the last two lines in mint.
 */
export function PageHero({
  eyebrow,
  dot = true,
  titleLines,
  titleNode,
  accentFromLine,
  lede,
  actions,
  aside,
  variant = 'single',
  grid = 'default',
  h1MaxCh,
  footer,
  className,
  belowTitle,
  belowActions,
  belowBody,
  glow = false,
  field = true,
}: {
  /**
   * The category this page belongs to — never the page's own name.
   *
   * Omitted on the index pages, where the breadcrumb leaf already says the
   * same word: "Home / Solutions" directly above an eyebrow reading
   * "Solutions" is the same label twice in two inches. A detail page keeps
   * one, because there the eyebrow names the *type* and the crumb names the
   * *instance* — "Solution · Automation" over a crumb reading "Workflow
   * Automation".
   */
  eyebrow?: string;
  dot?: boolean;
  /** Line-per-span heading. Omit when passing `titleNode`. */
  titleLines?: string[];
  /**
   * Pre-composed heading, for callers that already build their own JSX —
   * the detail routes pass a node with an inline <br /> or <em>.
   */
  titleNode?: ReactNode;
  accentFromLine?: number;
  lede?: ReactNode;
  actions?: ReactNode;
  /** The right-hand column. `split` only. */
  aside?: ReactNode;
  variant?: 'single' | 'split' | 'centred';
  /**
   * `split` only. `default` is the shared `data-r="split"` hook (1.16/.84,
   * collapses at 1080). `art` is BrandGuidelines §11's hero spec for the
   * solution/service/industry/ecosystem SVG artwork family: an intrinsic
   * `repeat(auto-fit,minmax(min(100%,320px),1fr))` track with no media query
   * — the shared hook's 1080px collapse folds too early and strands the
   * artwork below the fold before it needs to.
   */
  grid?: 'default' | 'art';
  /** Caps the H1 measure, ch. The `art` family varies it per page family
      (20 industries, 22 solutions/services, 26 ecosystem). */
  h1MaxCh?: number;
  /** Full-width block below the hero body — the three cards on Home. */
  footer?: ReactNode;
  /** Extra hook on the section. Home uses it for its own ground and type. */
  className?: string;
  /** Between the heading and the lede. Home's layer strip lives here — the
      artboard puts it inside the hero rather than in a band underneath. */
  belowTitle?: ReactNode;
  /** Under the action row. Home's "Works with" line. */
  belowActions?: ReactNode;
  /**
   * Below the centred column, but INSIDE the hero and outside its measure.
   *
   * `variant="centred"` caps its column at 1000px so the h1 and lede keep a
   * readable line length. The board does the same — and then closes that
   * column and puts the walkthrough video in a SIBLING div, so the video runs
   * the hero's full 1330px. Passing it through `belowActions` instead put it
   * inside the 1000px cap, 25% narrower than designed, which is not something
   * the video's own CSS could reveal: that CSS is `width:100%` and was a
   * verbatim port. Only the container was wrong.
   */
  belowBody?: ReactNode;
  /** The accent bloom behind the top-right of the hero. Home only. */
  glow?: boolean;
  /**
   * The drawn ground — gradient, two blooms, vertical hairlines. ON BY DEFAULT,
   * because it is now what a Zasya hero looks like; see `.v3-field` in v3.css.
   *
   * It defaults on rather than being opted into per page for the reason the
   * breadcrumb is mounted in the layout: twenty-odd routes each remembering to
   * pass a prop is twenty-odd chances to ship the one hero that is flat, and
   * the miss is invisible until someone opens that page next to another one.
   *
   * ⚠️ PASS `false` WHEN SOMETHING ABOVE THIS HERO ALREADY PAINTS A FIELD.
   * /email-marketing-agency wraps its hero, video, CTA, marks and slider in one
   * `.v3-field` so they read as a single surface — a second field on the hero
   * inside it paints the artwork twice, restarts the gradient partway down the
   * band, and draws the exact seam the wrapper exists to avoid.
   */
  field?: boolean;
}) {
  return (
    <section className={['v3-hero', field && 'v3-field', className].filter(Boolean).join(' ')}>
      <GridBackdrop />
      {glow && <span className="v3-hero-glow" aria-hidden="true" />}
      <div
        className={[
          'v3-hero-body',
          `v3-hero-body--${variant}`,
          variant === 'split' && grid === 'art' && 'v3-hero-body--art',
        ]
          .filter(Boolean)
          .join(' ')}
        {...(variant === 'split' && grid === 'default' ? { 'data-r': 'split' } : {})}
      >
        <div>
          {eyebrow && (
            <span className={`v3-eyebrow${dot ? ' v3-eyebrow--dot' : ''}`}>
              {dot && <PulseDot />}
              {eyebrow}
            </span>
          )}
          <h1
            className={`v3-h1 v3-h1--${variant}`}
            style={h1MaxCh ? { maxWidth: `${h1MaxCh}ch` } : undefined}
          >
            {titleNode ??
              (titleLines ?? []).map((line, i) => (
                <span
                  key={line}
                  className={accentFromLine !== undefined && i >= accentFromLine ? 'v3-h1-accent' : undefined}
                >
                  {line}
                </span>
              ))}
          </h1>
          {belowTitle}
          {lede && <p className="v3-lead v3-hero-lead">{lede}</p>}
          {actions && <div className="v3-hero-actions">{actions}</div>}
          {belowActions}
        </div>
        {belowBody && <div className="v3-hero-wide">{belowBody}</div>}
        {variant === 'split' && aside}
      </div>
      {footer}
    </section>
  );
}

/** Standard content section. `shell` constrains to V3's 1330px measure. */
export function Section({
  tone = 'light',
  density = 'standard',
  className,
  id,
  children,
}: {
  tone?: 'light' | 'tint' | 'dark' | 'deep';
  /**
   * Vertical rhythm. The V4 boards run two band densities, not one — a tight
   * band at `clamp(46px,5.6vw,80px)` and the standard `--v3-pad`. The landing
   * board uses the tight one for five of its sections; every other page on the
   * site uses the standard one, which is why that stays the default.
   */
  density?: 'standard' | 'tight';
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={[
        'v3-section',
        `v3-section--${tone}`,
        density === 'tight' && 'v3-section--tight',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="v3-shell">{children}</div>
    </section>
  );
}
