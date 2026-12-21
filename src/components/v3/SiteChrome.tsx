'use client';

import { usePathname } from 'next/navigation';
import { isWedgePath } from './ChromeGate';

/**
 * Hides the site chrome on the wedge landing pages.
 *
 * ── Why this came back (2026-09-07) ─────────────────────────────────────────
 *
 * `ChromeGate` used to do this, was deleted, and the reasoning for deleting it
 * is still in that file: the V4 landing artboards import `SiteNav`,
 * `SiteCrumbs` and `SiteFooter` exactly as an interior page does, and the
 * artboards are the design of record.
 *
 * The artboards and `../../zasya-strategy/04-funnel.md` §2 flatly disagree, and
 * the disagreement was resolved by the owner in favour of the funnel doc: "no
 * site nav, no service menu, one road in, one road out". The measurement that
 * settled it — a built `/for/shopify-brands/flow-coverage/` served **sixty**
 * links, including the whole 17-service menu, on a page whose own route comment
 * claimed a three-link budget. A prospect arriving from a cold email could
 * browse straight out of the funnel, which is the single thing these pages
 * exist to prevent.
 *
 * ⚠️ THE PAGE MUST REPLACE WHAT THIS TAKES AWAY. Dropping the chrome also drops
 * the only logo and the only privacy-policy link on the page. An unbranded page
 * that collects an email address is a page that reads as a phishing attempt and
 * is a compliance problem besides, so `for/[audience]/[offer]/page.tsx` renders
 * its own slim logo bar and legal strip. Do not gate the chrome off a route
 * without giving it both.
 *
 * ── Why a client component ──────────────────────────────────────────────────
 *
 * The root layout is an async server component and cannot read the pathname.
 * `usePathname` resolves during the prerender as well as in the browser, so the
 * nav and footer are absent from the **served HTML**, not merely hidden after
 * hydration — verified by counting `<a href>` in `.next/server/app/for/**.html`
 * after a build. That is the same mechanism `FooterCtaGate` already relies on;
 * if you change one, check the other.
 */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isWedgePath(pathname)) return null;
  return <>{children}</>;
}
