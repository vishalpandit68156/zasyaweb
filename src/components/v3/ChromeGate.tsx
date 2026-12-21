/**
 * Where the wedge landing pages live.
 *
 * THIS FILE USED TO HIDE THE SITE CHROME. It exported a `ChromeGate` component
 * that returned `null` for nav and footer on `/for/*`, on the strength of
 * `../../zasya-strategy/04-funnel.md` §2 — "no site nav, no service menu, one
 * road in, one road out".
 *
 * The V4 artboards disagree, and they are the design of record. All three
 * landing boards — `lp-lifecycle-email`, `lp-flow-coverage-teardown` and
 * `lp-dispatch-to-invoice-leak-audit` — import `SiteNav`, `SiteCrumbs` and
 * `SiteFooter` exactly as `solution-*` does. The single difference is
 * `show-cta="{{ false }}"` on the footer, so the footer's call to action does
 * not compete with the page's own form; `FooterCtaGate` reads that from here.
 *
 * The gating component is gone. The prefix stays, because three things still
 * need to know what a wedge path is — the footer CTA gate, the breadcrumb trail
 * (a wedge draws Home / <offer>, skipping the audience segment because it is a
 * redirect), and the sitemap transform.
 */

/** Everything under here is a wedge landing page. See src/data/wedges.ts. */
export const WEDGE_PREFIX = '/for/';

export function isWedgePath(pathname: string | null): boolean {
  return Boolean(pathname && pathname.startsWith(WEDGE_PREFIX));
}
