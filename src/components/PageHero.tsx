import { Button, PageHero as V3PageHero } from '@/components/v3';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * Adapter over the V3 hero for the routes V3 never designed — /foundation,
 * the three legal pages, and 404.
 *
 * The old version hardcoded a CTA row ("Book a value call" + "See customer
 * stories") onto every dark hero, which meant the privacy policy and the 404
 * page both invited you to book a sales call. That row is now opt-in via
 * `actions`, and these pages don't ask for it.
 *
 * It also drew its own breadcrumb trail, one of three implementations that
 * between them reached five routes. `Breadcrumbs` is mounted in the layout now
 * and covers every route, so callers no longer pass crumbs — and the ones that
 * still do are simply ignored rather than drawing a second trail.
 */
interface PageHeroProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  sub?: string;
  dark?: boolean;
  /** @deprecated The layout draws the trail. Retained so callers still compile. */
  breadcrumbs?: unknown;
  /** Opt in to the sales CTA row. Off by default — legal pages should not sell. */
  actions?: boolean;
  /**
   * Passed straight through to the V3 hero.
   *
   * ⚠️ `children` ONLY REACHES THE PAGE IN `split`. It is forwarded as the
   * hero's `aside`, and `aside` is rendered only when `variant === 'split'`
   * (Layout.tsx:292) — so for the whole life of this adapter, which never set
   * `variant`, anything passed as children was silently dropped. Set this to
   * `split` if you mean to use it.
   */
  variant?: 'single' | 'split' | 'centred';
  /**
   * `centred` only. Below the centred column but INSIDE the hero, and outside
   * its 1000px measure — /foundation puts its photograph here so the picture
   * runs the hero's full width on the hero's own field. See `belowBody` in
   * `Layout.tsx` for why the escape hatch exists.
   */
  belowBody?: React.ReactNode;
  /** Caps the H1 measure, ch. Worth setting on `centred`, where the line goes wide. */
  h1MaxCh?: number;
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  accent,
  sub,
  actions = false,
  variant,
  belowBody,
  h1MaxCh,
  children,
}: PageHeroProps) {
  const lines = accent ? [title, accent] : [title];

  return (
    <>
      <V3PageHero
        eyebrow={eyebrow ?? ''}
        titleLines={lines}
        accentFromLine={accent ? 1 : undefined}
        lede={sub}
        variant={variant}
        belowBody={belowBody}
        h1MaxCh={h1MaxCh}
        actions={
          actions ? (
            <>
              <Button href={BOOKING_URL} variant="pri">
                {BOOKING_LABEL}
              </Button>
              <Button href="/case-studies" variant="ghost" arrow={false}>
                See customer stories
              </Button>
            </>
          ) : undefined
        }
        aside={children}
      />
    </>
  );
}
