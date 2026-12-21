'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { CrumbLabels } from '@/lib/crumbs';
import { isWedgePath } from './ChromeGate';

/**
 * The breadcrumb bar.
 *
 * BrandGuidelines §06: on every page except Home, immediately under the nav,
 * on `--ink`, three levels maximum, and a long page title gets a shortened
 * crumb label.
 *
 * ── Why this replaces three implementations ─────────────────────────────────
 *
 * The trail used to be drawn three different ways and only reached five of
 * twenty-six routes: the `PageHero` adapter drew it for the legal pages and
 * 404, `DetailHero` drew its own for the product routes, and
 * `/insights/[slug]` hand-rolled a third. Mounted once in the layout, it is
 * structurally impossible for a route to be missing one.
 *
 * Labels come from `buildCrumbLabels()` on the server — see the note there on
 * why the trail never de-slugifies a URL to make a name up.
 *
 * "Shortened" is done with an ellipsis rather than a second, shorter title:
 * the full string stays in the DOM for assistive tech and for the crawler, and
 * nothing has to be authored twice and kept in sync.
 */
/**
 * Routes that render no trail even though they sit below Home.
 *
 * A landing page is one road in and one road out: the reader arrived from a
 * link, not from browsing, and a trail invites them back up into the catalog
 * the page exists to keep them out of. The wedge pages get this by being under
 * `/for/` (see `isWedgePath`); `/email-marketing-agency` is top-level, so it is named.
 *
 * ⚠️ NOT DONE VIA `SiteChrome`. That gate hides the nav and the footer as well,
 * and this page keeps both — it is a landing page a warm reader was sent, not a
 * cold-traffic wedge. The label stays in `src/lib/crumbs.ts`: it costs nothing
 * and the page may want a trail again.
 */
const NO_TRAIL = ['/email-marketing-agency'];

export default function Breadcrumbs({ labels }: { labels: CrumbLabels }) {
  const pathname = usePathname();
  if (!pathname) return null;
  // Normalise the trailing slash this site adds, but keep "/" itself.
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (NO_TRAIL.includes(path)) return null;

  // Home has no trail.
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const trail: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];

  /**
   * A wedge is two levels deep (`/for/<audience>/<offer>`) but draws as
   * Home / <offer>. The audience segment is a redirect to the primary offer —
   * noindex, and dropped from the sitemap — so a crumb pointing at it would be
   * a link to a 307. The V4 landing artboards draw exactly this: `SiteCrumbs`
   * with a `current` and no parent link.
   */
  if (isWedgePath(pathname)) {
    const label = labels[segments.join('/')];
    if (!label) return null;
    trail.push({ label });
  } else {
  let path = '';
  for (const segment of segments) {
    path = path ? `${path}/${segment}` : segment;
    const label = labels[path];
    // An unknown slug ends the trail rather than being guessed at.
    if (!label) break;
    trail.push({ label, href: `/${path}/` });
  }
  }
  if (trail.length < 2) return null;

  // §06 — three levels. A deeper path keeps its ends and drops the middle.
  const shown = trail.length > 3 ? [trail[0], trail[trail.length - 2], trail[trail.length - 1]] : trail;

  return (
    <nav aria-label="Breadcrumb" className="v3-crumbs-bar">
      <ol className="v3-shell v3-crumbs">
        {shown.map((crumb, index) => {
          const isLast = index === shown.length - 1;
          return (
            <li key={crumb.label} className="v3-crumb">
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast || !crumb.href ? (
                <span className="v3-crumb-leaf" aria-current="page">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} data-crumb>{crumb.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
