import { NextResponse, type NextRequest } from 'next/server';

/**
 * The trailing-slash redirect, moved to after the legacy redirects.
 *
 * WHY THIS EXISTS. `trailingSlash: true` makes Next add the slash BEFORE it
 * reads `redirects()` in next.config.ts, so every legacy URL took two hops:
 * `/resources/blog/x` → 308 `/resources/blog/x/` → 308 the real destination.
 * The unslashed rule written beside each slashed one never fired. Found in the
 * 2026-09 SEO audit's `?q=` URL and then confirmed on every legacy path tried.
 *
 * `skipTrailingSlashRedirect` in next.config.ts turns Next's version off, and
 * this puts it back one step later — config redirects run before proxy — so a
 * legacy URL matches its own rule in one hop and everything else still gets
 * its slash exactly as before.
 *
 * The test is the one Next documents for this flag: no slash added to a path
 * whose last segment has a file extension (`/sitemap.xml`, `/llms.txt`,
 * `/assets/*.png`), except under `.well-known`. 308 to match what Next sent;
 * `NextResponse.redirect` defaults to 307. The query string is kept.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.endsWith('/') ||
    /((?!\.well-known(?:\/.*)?)(?:[^/]+\/)*[^/]+\.\w+)/.test(pathname)
  ) {
    return NextResponse.next();
  }
  // A plain URL, not `request.nextUrl.clone()`: NextURL re-formats its
  // pathname through trailingSlash and dropped the added slash, which made
  // `/about` a 308 to `/about` — a loop. A relative Location is not an option
  // either; Next parses it with `new URL()` and 500s. The host in `request.url`
  // does not leak: Next rewrites a same-host Location to a relative one on the
  // way out (next/dist/server/web/adapter.js, `getRelativeURL`), so the live
  // site sends `/about/`, not whatever host Apache proxied to.
  const url = new URL(request.url);
  url.pathname = `${pathname}/`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  // Build output never needs a slash, and running on it would add a proxy
  // call to every script, stylesheet and optimised image.
  matcher: ['/((?!_next/).*)'],
};
