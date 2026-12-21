'use client';

import { usePathname } from 'next/navigation';
import { isWedgePath } from './ChromeGate';

/**
 * Hides the footer's CTA band on pages that render their own.
 *
 * THE BUG THIS FIXES. `Footer` carries a CTA band (`showCta`, default true,
 * ported from V3's footer, where the CTA was part of the footer design).
 * ⚠️ V4's `SiteFooter.dc.html` draws NO such band — it is one
 * `<footer background:var(--ink)>` with a single inline accent button, contains
 * zero `<section>` elements, and consumes neither `show-cta` nor `cta-title`
 * nor `cta-body`, though six artboards pass those props to it. So the accent
 * band is a V3 carry-over the V4 chrome does not draw. It is kept on the pages
 * where it converts, which is a decision, not conformance.
 * Seven route files ALSO render `<CtaBlock>`. So every detail page
 * ended with two "Start a conversation" bands stacked on the same green — the
 * page's specific one ("Building in ecommerce?") followed immediately by the
 * generic one ("Let's find where value is leaking in your ecosystem.").
 *
 * IT SURVIVED THE PORT BECAUSE THE TWO ARE NEVER IN THE SAME FILE. `Footer` is
 * rendered by `app/layout.tsx` and `CtaBlock` by the page, so no single file
 * shows both, and `showCta` cannot be switched off from a page — the layout
 * owns the footer. Same structural trap as the nav; see ChromeGate.tsx.
 *
 * WHY THE PAGE WINS. Its CTA is written for that page — the industry, the
 * solution, the case study — and a specific ask converts better than a generic
 * one. The footer band is the fallback for pages that have nothing better.
 *
 * ⚠️ KEEP THIS LIST IN STEP WITH THE PAGES THAT RENDER `CtaBlock`:
 *   grep -rln "CtaBlock" src/app
 * A route added there and forgotten here gets the double band back, and it is
 * the kind of defect that looks like a design choice until someone screenshots
 * it.
 */

/** Single-segment routes that render their own CtaBlock. */
const OWN_CTA_EXACT = [
  '/case-studies',
  '/ecosystem',
  '/foundation',
  '/industries',
  '/insights',
  // The landing page ends on its own ask — a DeskChime booking widget since
  // 2026-09-09, with the written form folded into a disclosure under it — and
  // `lp-lifecycle-email.dc.html` imports the footer with
  // `show-cta="{{ false }}"` for exactly that reason: two asks at the bottom of
  // one page compete, and the one we want is the calendar.
  '/email-marketing-agency',
];

/**
 * Routes that close on their own ask, or on none, and must not get the band.
 *
 * Kept SEPARATE from OWN_CTA_EXACT because that list has a maintenance check
 * attached to it — `grep -rln "CtaBlock" src/app` — and none of these routes
 * renders a CtaBlock, so putting them there would make the check fail on four
 * false positives and the comment above it lie.
 *
 * `/contact` is a straight port: `Contact.dc.html:92` is the one page artboard
 * that imports the footer with `show-cta="{{ false }}"`. The band's primary
 * button is `href="/contact"` (Footer.tsx), so on /contact it linked to the
 * page you were already on.
 *
 * `/careers` carries its own "Don't see your role?" band, which is the specific
 * ask this file's docblock argues should win over the generic one. Without this
 * the page closed on two stacked asks.
 *
 * ⚠️ The three legal routes are a DEPARTURE from V4, not a port of it.
 * Privacy.dc.html:60, Terms.dc.html:64 and Refunds.dc.html:56 all import the
 * footer with default props — the drawing keeps the band on them. We drop it on
 * the principle PageHero.tsx:6-11 already records for these same three pages:
 * a privacy policy should not invite you to book a sales call. Recorded in
 * doc/company-audit.md rather than silently applied.
 */
const NO_FOOTER_CTA_EXACT = [
  '/contact',
  '/careers',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
];

/** Roots whose DETAIL pages (`/root/<slug>`) render their own CtaBlock. */
const OWN_CTA_DETAIL_ROOTS = [
  '/industries',
  '/solutions',
  '/services',
  '/products',
  '/case-studies',
  '/insights',
];

export function pageOwnsCta(pathname: string | null): boolean {
  if (!pathname) return false;
  // Normalize the trailing slash this site adds, but keep "/" itself.
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (OWN_CTA_EXACT.includes(path)) return true;
  if (NO_FOOTER_CTA_EXACT.includes(path)) return true;

  // A wedge landing page ends in its own form band, which IS the conversion.
  // The V4 landing artboards import the footer with `show-cta="{{ false }}"`
  // for the same reason — two asks at the bottom of a page compete.
  if (isWedgePath(path)) return true;

  // A detail page is exactly one segment below the root. The index pages
  // (`/industries`, `/solutions`) have no CtaBlock and keep the footer band.
  return OWN_CTA_DETAIL_ROOTS.some((root) => {
    if (!path.startsWith(`${root}/`)) return false;
    const rest = path.slice(root.length + 1);
    return rest.length > 0 && !rest.includes('/');
  });
}

/** Renders the footer CTA only where the page has not supplied its own ask,
    and not at all where the page should close without one. */
export default function FooterCtaGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pageOwnsCta(pathname)) return null;
  return <>{children}</>;
}
