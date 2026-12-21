import type { ShortVideo } from '@/data/lifecycleEmail';

/**
 * The newest Shorts on `@ZasyaMedia`, for the slider on /email-marketing-agency.
 *
 * WHY THE DATA API AND NOT THE RSS FEED. `youtube.com/feeds/videos.xml` is the
 * keyless route and it is dead: on 2026-10-28 it returned 404 for this channel
 * and for Google's own, from YouTube's "RSS Feeds server" itself. It also never
 * separated Shorts from long-form. The Data API does both properly.
 *
 * WHY `UUSH`. Every channel has an auto-generated playlist of only its Shorts,
 * newest first: the channel id with `UC` swapped for `UUSH`. One
 * `playlistItems.list` call costs 1 unit of the 10,000-a-day free quota, and the
 * data cache makes that one call per window, so the quota is not a concern.
 *
 * Cache/refresh: same model as `wp.ts` — the Next data cache, no second store.
 * Three hours is short enough that an upload shows up the same day, and the
 * page is ISR because this fetch carries a revalidate window. The fetch is
 * tagged YOUTUBE_CACHE_TAG so a purge route can be added later if same-hour
 * matters.
 *
 * FALLBACK, NOT FAILURE. No key, a quota error, a network error or an empty
 * response all return `fallback` — the hand-picked list in `lifecycleEmail.ts`
 * — so the band never renders empty because YouTube was unreachable. The catch
 * logs, because a silent catch here would leave the site on the fallback list
 * indefinitely with nobody aware the live list had stopped.
 */

const CHANNEL_ID = 'UCtZGyhvidARsa6wuTAbiBqA'; // @ZasyaMedia
const SHORTS_PLAYLIST = `UUSH${CHANNEL_ID.slice(2)}`;
const REVALIDATE_SECONDS = 10800; // 3 hours

export const YOUTUBE_CACHE_TAG = 'youtube-shorts';

interface Thumb { url: string; width?: number; height?: number }
interface PlaylistItem {
  snippet?: {
    title?: string;
    resourceId?: { videoId?: string };
    thumbnails?: Partial<Record<'maxres' | 'standard' | 'high' | 'medium' | 'default', Thumb>>;
  };
}

/* Removed and private uploads stay in the playlist under these placeholder
   titles, with no usable thumbnail. */
const UNAVAILABLE = new Set(['Private video', 'Deleted video']);

export async function fetchLatestShorts(limit: number, fallback: ShortVideo[]): Promise<ShortVideo[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return fallback;

  const url =
    'https://www.googleapis.com/youtube/v3/playlistItems' +
    `?part=snippet&maxResults=${limit}&playlistId=${SHORTS_PLAYLIST}&key=${encodeURIComponent(key)}`;

  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS, tags: [YOUTUBE_CACHE_TAG] } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { items?: PlaylistItem[] };

    const shorts = (data.items ?? []).flatMap(({ snippet: s }): ShortVideo[] => {
      const id = s?.resourceId?.videoId;
      if (!id || !s.title || UNAVAILABLE.has(s.title)) return [];
      // "… Is Failing 🛑 #shorts": hashtags are for YouTube's search, not a card.
      const title = s.title.replace(/\s*#[\p{L}\p{N}_]+/gu, '').trim();
      if (!title) return [];
      // The thumbnail set in YouTube Studio — the designed cover, where there
      // is one. Landscape, with the 9:16 cover centred; see ShortsSlider for
      // how it is cropped without going soft. Largest first.
      const t = s.thumbnails;
      const thumb = (t?.maxres ?? t?.standard ?? t?.high ?? t?.medium)?.url;
      return [{ id, title, thumb }];
    });

    return shorts.length > 0 ? shorts : fallback;
  } catch (err) {
    console.warn('[youtube] Shorts fetch failed, showing the fallback list:', err);
    return fallback;
  }
}
