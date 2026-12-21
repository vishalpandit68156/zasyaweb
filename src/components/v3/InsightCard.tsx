import Image from 'next/image';
import Link from 'next/link';
import { categoryLabel, insightCategory, insightType, type Insight, type InsightType } from '@/data';
import { insightAuthorName } from '@/lib/authors';

/**
 * The /insights card, in the three sizes `Insights.dc.html` draws it.
 *
 * ── One component, not four ─────────────────────────────────────────────────
 *
 * The artboard shows four card shapes: the mosaic hero, the two stacked cards
 * beside it, the grid card with a cover, and the grid card without one. They
 * are the same anatomy at three scales — thumb, kicker, title, description,
 * meta rule — so they are one component with a `variant`, not four copies.
 * `v3.css` says why in the comment above `.v3-cardgrid`: "A fifth variant of
 * 'white card, 2px line, lifts on hover' is how a design system stops being
 * one."
 *
 * ── The image decides the shape, and that is deliberate ─────────────────────
 *
 * Roughly a dozen WordPress posts have no featured media at all. The artboard
 * already draws the answer: its second grid variant carries no thumb, opens
 * with a 6px accent rule instead, and sets the title larger to fill the space
 * the photo would have taken. So a post without a cover renders as that card
 * rather than as a grey box labeled "Cover image" — `src/data/placeholders.ts`
 * states the rule this follows: empty beats fake.
 *
 * Note this is a *presentation* fallback, not a type test. `insightType()` is
 * keyed off `source` and stays the label on the badge; `src/data/index.ts`
 * warns explicitly that a WordPress article may have no image, so nothing here
 * infers one from the other.
 *
 * ── Why not `Photograph` ────────────────────────────────────────────────────
 *
 * `Figures.tsx`'s `Photograph` exists so a stock photo can never ship without
 * its license credit, and it renders that credit as a visible caption. These
 * covers are first-party WordPress uploads: there is no license to credit, and
 * a "Photo · Unsplash" line under a client's own screenshot would be a false
 * statement. Hence the local `CoverImage`. Do not "unify" the two.
 */

export type InsightCardVariant = 'featured' | 'compact' | 'grid';

/**
 * Exactly the fields a card reads.
 *
 * Not `Insight`: the grid is a client component, so whatever it receives is
 * serialised into the RSC payload. A full `Insight` carries `body` (every
 * local article's prose) and `html` (a whole sanitised WordPress document),
 * and shipping ninety of those to render a headline would be absurd.
 */
export type InsightCardData = Pick<
  Insight,
  'slug' | 'title' | 'desc' | 'date' | 'read' | 'tag' | 'author' | 'source' | 'category' | 'image' | 'imageAlt' | 'kind'
>;

/** Narrow a full Insight to what the cards render. */
export const toCardData = (i: Insight): InsightCardData => ({
  slug: i.slug,
  title: i.title,
  desc: i.desc,
  date: i.date,
  read: i.read,
  tag: i.tag,
  author: i.author,
  source: i.source,
  category: i.category,
  image: i.image,
  imageAlt: i.imageAlt,
  kind: i.kind,
});

/**
 * Type labels. The badge over a cover and the kicker under a bare card have
 * always used different words for the same thing ("Blog" vs "Article"), which
 * is fine — they read in different places. Both are spelled here so a new type
 * cannot be added to one and forgotten in the other.
 */
const TYPE_BADGE: Record<InsightType, string> = {
  article: 'Blog',
  note: 'Engineering note',
  guide: 'Guide',
};
const TYPE_KICKER: Record<InsightType, string> = {
  article: 'Article',
  note: 'Engineering note',
  guide: 'Guide',
};

/**
 * `next/image` over a WordPress upload. `fill` needs a sized parent, which
 * every `.v3-ic-thumb` rule provides.
 *
 * Empty alt when the media library has none: the card's own title is the
 * accessible name of the link, so a screen reader announcing the filename or a
 * duplicate of the headline would be worse than announcing nothing.
 */
function CoverImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} className="v3-ic-img" />;
}

/** The overlaid pair on a cover: category on accent, content type on ink. */
function Badges({ insight, size }: { insight: InsightCardData; size: 'lg' | 'sm' }) {
  const type = TYPE_BADGE[insightType(insight)];
  return (
    <span className={`v3-ic-badges v3-ic-badges--${size}`}>
      <span className="v3-ic-badge v3-ic-badge--cat">{categoryLabel(insightCategory(insight))}</span>
      <span className="v3-ic-badge v3-ic-badge--type">{type}</span>
    </span>
  );
}

const THUMB_SIZES: Record<InsightCardVariant, string> = {
  featured: '(max-width: 1080px) 100vw, 60vw',
  compact: '(max-width: 1080px) 100vw, 30vw',
  grid: '(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 33vw',
};

export default function InsightCard({
  insight,
  variant = 'grid',
  hidden = false,
}: {
  insight: InsightCardData;
  variant?: InsightCardVariant;
  /**
   * Kept in the DOM but not shown — how the grid pages without dropping posts
   * out of the HTML. `hidden` on the element rather than a parent so the card
   * stays a single node either way.
   */
  hidden?: boolean;
}) {
  const category = categoryLabel(insightCategory(insight));
  const cover = insight.image;
  const shape = cover ? 'cover' : 'bare';

  return (
    <Link
      href={`/insights/${insight.slug}`}
      className={`v3-ic v3-ic--${variant} v3-ic--${shape}`}
      style={hidden ? { display: 'none' } : undefined}
      aria-hidden={hidden ? true : undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      {cover && (
        <span className="v3-ic-thumb">
          <CoverImage src={cover} alt={insight.imageAlt ?? ''} sizes={THUMB_SIZES[variant]} />
          {variant !== 'compact' && <Badges insight={insight} size={variant === 'featured' ? 'lg' : 'sm'} />}
        </span>
      )}

      <span className="v3-ic-body">
        {/* A cover carries the category in its badge; without one the kicker
            is the only place it appears. */}
        {!cover && (
          <span className="v3-ic-kicker">
            <span className="v3-ic-kicker-cat">{category}</span>
            <span className="v3-ic-kicker-type">
              · {TYPE_KICKER[insightType(insight)]}
            </span>
          </span>
        )}
        {cover && variant === 'compact' && <span className="v3-ic-kicker-cat">{category}</span>}

        {variant === 'featured' ? (
          <h2 className="v3-ic-title">{insight.title}</h2>
        ) : (
          <h3 className="v3-ic-title">{insight.title}</h3>
        )}

        {variant !== 'compact' && <span className="v3-ic-desc">{insight.desc}</span>}

        {variant === 'compact' ? (
          <span className="v3-ic-date">{insight.date}</span>
        ) : (
          <span className="v3-ic-foot">
            <span className="v3-ic-meta">
              {variant === 'featured' && `by ${insightAuthorName(insight)} · `}
              {insight.date}
              {/* Read time on every bare card, not just the grid one: it is the
                  one extra piece of meta a card with no cover can offer, and
                  the featured bare card has the most room to show it. */}
              {!cover && ` · ${insight.read}`}
            </span>
            <span className="v3-ic-go">{variant === 'featured' ? 'Read more →' : 'Read →'}</span>
          </span>
        )}
      </span>
    </Link>
  );
}
