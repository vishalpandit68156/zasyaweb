'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * The page's `<main>`, re-keyed on the pathname so a route change replays a
 * fade instead of snapping to the new page.
 *
 * ⚠️ THIS IS `<main>` ITSELF, NOT A WRAPPER AROUND IT, and that is the whole
 * reason this component exists rather than an `app/template.tsx`. A template
 * renders an element between the layout and the page, and an extra node inside
 * `<main>` silently breaks `.v3:has(main > .v3-hero.v3-field) .v3-crumbs-bar`
 * in `v3.css` — the `>` is deliberate there, and it is what joins the
 * breadcrumb bar to a field-bearing hero on /ecosystem and on every page in the
 * `art` family. Re-keying the existing element adds no node and leaves that
 * selector matching.
 *
 * ⚠️ THE ANIMATION IS OPACITY ONLY. Never add a `transform`, a `filter` or a
 * `will-change: transform` to `.v3-routefade`. `.v3-promo` is `position: fixed`
 * and lives inside `<main>`; any of those three would make this element the
 * containing block for it, and the promo card would stop being pinned to the
 * viewport and scroll away with the page. Opacity creates a stacking context
 * but not a containing block, which is exactly the difference being relied on.
 * That stacking context must end with the fade: the fill mode is `backwards`,
 * never `both`/`forwards`, or `<main>` stays one at opacity 1 and the footer
 * logos paint over the promo card. See the route-fade block in v3.css.
 *
 * ⚠️ THE FIRST PAINT DOES NOT FADE. Starting the initial render at `opacity: 0`
 * would hold the largest element back for the length of the animation and push
 * LCP out by about that much — a real cost on a site being tuned for search.
 * The class is only applied once a navigation has actually happened, so the
 * fade is a client-transition affordance and never a load-time one. That also
 * keeps the server-rendered HTML free of it.
 *
 * The key is the pathname alone, so a query-string change on the same route
 * does NOT remount — `/insights`'s filter state and the `useSearchParams`
 * consumers in `ContactForm` and `RoadmapEstimator` are untouched by this.
 */
export default function RouteFade({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/';

  /* The pathname this component first rendered with. While we are still on it,
     nothing has been navigated to and there is nothing to animate. A ref
     rather than state: it is read during render and must never cause one. */
  const firstPath = useRef(pathname);
  const [navigated, setNavigated] = useState(false);

  useEffect(() => {
    if (pathname !== firstPath.current) setNavigated(true);
  }, [pathname]);

  return (
    <main key={pathname} className={navigated ? 'v3-routefade' : undefined}>
      {children}
    </main>
  );
}
