import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { WP_CACHE_TAG } from '@/lib/wp';

/**
 * On-demand cache purge for the WordPress feed.
 *
 * The data cache holds WP responses for 3.5 days (see the header comment in
 * `lib/wp.ts`). That is the right window for a corpus that changes a couple of
 * times a month — and the wrong one for the hour after somebody publishes. So
 * WordPress calls this route from a publish/update hook and the tag goes stale
 * immediately, instead of the site sitting on a stale list for half a week.
 *
 * `revalidateTag(tag, 'max')` is stale-while-revalidate: the next visitor is
 * served the cached list while the fresh one is fetched behind them, so the
 * post appears on the request after that rather than the request itself. The
 * blocking variant (`updateTag`) is Server-Actions-only in Next 16 and cannot
 * be reached from a route handler — see
 * `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/updateTag.md`.
 *
 * Auth is a shared secret in a header. Without `WP_REVALIDATE_SECRET` set the
 * route refuses everything: an unauthenticated purge endpoint is a free way to
 * make the site refetch WordPress on demand.
 */

export async function POST(req: NextRequest) {
  const secret = process.env.WP_REVALIDATE_SECRET;
  if (!secret) {
    console.warn('[wp] revalidate called but WP_REVALIDATE_SECRET is not set — refusing.');
    return NextResponse.json({ ok: false, error: 'Not configured' }, { status: 503 });
  }

  const presented = req.headers.get('x-wp-secret');
  if (presented !== secret) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag(WP_CACHE_TAG, 'max');
  return NextResponse.json({ ok: true, tag: WP_CACHE_TAG });
}
