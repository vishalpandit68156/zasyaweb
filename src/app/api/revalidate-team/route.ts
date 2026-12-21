import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { TEAM_CACHE_TAG } from '@/lib/folioripple';

/**
 * On-demand cache purge for the FolioRipple roster behind /team.
 *
 * The team fetch is cached for 24 hours (see `lib/folioripple.ts`), which is
 * right for a roster and wrong for the hour after someone updates a photo or
 * designation on FolioRipple. Call this after an edit and the tag goes stale
 * immediately:
 *
 *   curl -X POST https://zasyasolutions.com/api/revalidate-team/ \
 *     -H "x-revalidate-secret: $TEAM_REVALIDATE_SECRET"
 *
 * Same semantics as `/api/revalidate-insights`: `revalidateTag(tag, 'max')` is
 * stale-while-revalidate, so the next visitor still gets the cached page and
 * triggers the refetch; the visit after that sees the change.
 *
 * Auth is a shared secret in a header. Without `TEAM_REVALIDATE_SECRET` set the
 * route refuses everything: an unauthenticated purge endpoint is a free way to
 * make the site refetch FolioRipple on demand.
 */

export async function POST(req: NextRequest) {
  const secret = process.env.TEAM_REVALIDATE_SECRET;
  if (!secret) {
    console.warn('[folioripple] revalidate called but TEAM_REVALIDATE_SECRET is not set — refusing.');
    return NextResponse.json({ ok: false, error: 'Not configured' }, { status: 503 });
  }

  const presented = req.headers.get('x-revalidate-secret');
  if (presented !== secret) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag(TEAM_CACHE_TAG, 'max');
  return NextResponse.json({ ok: true, tag: TEAM_CACHE_TAG });
}
