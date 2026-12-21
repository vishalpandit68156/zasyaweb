import type { Insight } from '@/data';
import { RETIRED_SLUGS } from '@/data/retiredPosts';
import { toIsoDate, categoryLabel, resolveWpCategory, INSIGHT_TARGETS } from '@/data';
import { sanitizeWordPressHtml } from './sanitizeHtml';
import { applyWpFixes, WP_DESC_OVERRIDES } from './wpFixes';

/**
 * Headless WordPress integration. Pulls posts from the WP REST API and maps
 * them onto the shared Insight shape so they merge seamlessly into /insights.
 *
 * Three fetch paths keep every response under the 2MB data-cache ceiling:
 *   - fetchWordPressPosts(): lightweight LIST (no post body) for /insights and
 *     generateStaticParams. Full content of 100 posts blows past 2MB, so it's
 *     excluded here.
 *   - fetchReadTimes(): slug+content only, paged. Read-time needs the body the
 *     list omits; splitting it keeps two ~1MB responses instead of one ~2.6MB.
 *   - fetchWordPressPost(slug): full SINGLE post (with body) for a detail page.
 *
 * Cache/refresh: Next.js fetch data cache — no Redis, and nothing to add. The
 * data cache already collapses every caller (/insights, /, the sitemap, ~93
 * generateStaticParams pages) onto one upstream request per URL per window,
 * and this ships as a single PM2 process, so there is no cross-instance cache
 * to coordinate. A second store in front of a working one is just a second
 * thing that can be stale.
 *
 * The window is 3.5 days rather than 24h because nothing here changes daily.
 * A longer window would strand a fresh post for half a week, so every fetch is
 * tagged WP_CACHE_TAG and `/api/revalidate-insights` purges that tag on demand
 * — point a WordPress publish hook at it and new posts appear without waiting.
 */

/**
 * WordPress lives on its own host, and the fallback must not be the apex.
 *
 * It used to be `https://zasyasolutions.com` — the domain this site takes over.
 * That made the default a time bomb: the moment Next served the apex, /wp-json
 * would be gone, `fetchWordPressPosts()` would catch the failure and return
 * `[]`, and /insights would drop from ~100 posts to the 18 local ones **with no
 * error anywhere** — the failure mode of a silent catch is a quieter site, not
 * a broken one.
 *
 * `cms.zasyasolutions.com` is live and is the source of record (verified
 * 2026-09-02: same 84 posts as the apex, and it serves its own
 * /wp-content/uploads, which `next.config.ts` already allows).
 */
const WP_API_URL = process.env.WP_API_URL || 'https://cms.zasyasolutions.com';
const REVALIDATE_SECONDS = 302400; // 3.5 days — twice weekly

/** Cache tag every WP fetch carries, so one purge invalidates all three paths. */
export const WP_CACHE_TAG = 'wp-posts';

/** The one cache policy. Spelled once so no fetch here can drift off it. */
const wpCache = { next: { revalidate: REVALIDATE_SECONDS, tags: [WP_CACHE_TAG] } };

interface WpRendered { rendered: string }
interface WpPost {
  slug: string;
  date: string;      // ISO, site timezone
  modified: string;  // ISO
  title: WpRendered;
  excerpt: WpRendered;
  content?: WpRendered; // present only on the full single-post fetch
  _embedded?: {
    author?: Array<{ name?: string }>;
    'wp:featuredmedia'?: Array<{ source_url?: string; alt_text?: string }>;
    'wp:term'?: Array<Array<{ name?: string; taxonomy?: string }>>;
  };
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&#8217;|&#8216;/g, '’').replace(/&#8220;|&#8221;/g, '”')
    .replace(/&hellip;/g, '…')
    .trim();
}

function estimateRead(text: string): string {
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min`;
}

/** Every category term on a post, flattened across the embedded term groups. */
function categoryNames(post: WpPost): string[] {
  const terms = post._embedded?.['wp:term'] || [];
  return terms
    .flat()
    .filter((t) => t.taxonomy === 'category' && t.name)
    .map((t) => t.name as string);
}

/**
 * WordPress categories that mean "this is not an insight". The `Case Study`
 * posts are a 2024 portfolio import that belongs on /case-studies — they are
 * excluded here and redirected in next.config.ts, never 404'd.
 */
const EXCLUDED_CATEGORIES = new Set(['Case Study']);

/**
 * Two reasons a post never reaches /insights, and they are not the same reason.
 *
 * A `Case Study` post belongs on another page. A post in RETIRED_SLUGS belongs
 * on none: the 2026-08-28 GSC audit retired 65 off-positioning posts, and
 * src/data/retiredPosts.ts gives each one a 301 to the commercial page closest
 * to its topic. Filtering here rather than waiting for the posts to be drafted
 * in WordPress is what stops /insights listing 65 cards that bounce the reader
 * straight off the page — and it keeps the site right whether or not the CMS
 * side of the prune has happened yet.
 *
 * Neither kind is ever 404'd; both are redirected.
 */
const isExcluded = (post: WpPost): boolean =>
  RETIRED_SLUGS.has(post.slug) ||
  categoryNames(post).some((n) => EXCLUDED_CATEGORIES.has(n));

/**
 * A WordPress excerpt cut to a length a search engine will actually print.
 *
 * The old `.slice(0, 200)` produced two defects at once, on 15 of the 30
 * article pages: a meta description ~40 characters past the ~160 Google
 * renders, and — because 200 lands wherever it lands — a cut in the middle of a
 * word, so the snippet ended "…and how to sta". `desc` is the `<meta name=
 * "description">`, the OG description and the card blurb on `/insights`, so one
 * bad cut showed up in three places.
 *
 * Cuts at the last word boundary at or before 157 and adds an ellipsis, so the
 * result is always <= 160 and always ends on a whole word. Text already short
 * enough is returned untouched, without a trailing ellipsis it did not earn.
 */
function clampExcerpt(text: string, max = 160): string {
  const t = text.trim().replace(/\s+/g, ' ');
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 3);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\u2014-]+$/, '') + '…';
}

function baseFields(post: WpPost): Insight {
  const title = stripTags(post.title.rendered);
  const desc = WP_DESC_OVERRIDES[post.slug] ?? clampExcerpt(stripTags(post.excerpt.rendered));
  const authorName = post._embedded?.author?.[0]?.name?.trim();
  const category = resolveWpCategory(post.slug, categoryNames(post));
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const alt = media?.alt_text?.trim();
  return {
    slug: post.slug,
    // `tag` is the display label, `category` the filter key. Raw WP category
    // names are unusable as either — 70 of 81 posts are just "Blog".
    tag: categoryLabel(category),
    category,
    date: new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    datePublished: toIsoDate(post.date),
    dateModified: toIsoDate(post.modified),
    // Excerpt-based estimate: a placeholder the list fetch overwrites with the
    // real value, and the honest fallback if that fetch fails.
    read: estimateRead(stripTags(post.excerpt.rendered)),
    title,
    desc,
    // Was hardcoded '', which meant the "Apply this thinking" block never
    // rendered on a WordPress article. See INSIGHT_TARGETS in src/data.
    relatedSolution: INSIGHT_TARGETS[post.slug]?.solution ?? '',
    ...(INSIGHT_TARGETS[post.slug]?.service ? { relatedService: INSIGHT_TARGETS[post.slug].service } : {}),
    body: [],
    source: 'wordpress',
    image: media?.source_url,
    ...(alt ? { imageAlt: alt } : {}),
    // A present WP author name is a real person → publishable byline (Person schema).
    ...(authorName ? { author: `wp:${authorName}` } : {}),
  };
}

/**
 * Runaway backstop on every paged fetch, not an expected limit. Both loops
 * warn rather than truncate silently when they hit it.
 */
const MAX_PAGES = 6;

/**
 * Read-time per slug, computed from the post body.
 *
 * The list fetch omits `content` to stay under the cache ceiling, so estimating
 * from the excerpt there scores every post at "1 min". This pulls slug+content
 * on its own so the number is real. Any failure leaves the map empty and the
 * excerpt estimate stands — wrong but present beats a broken page.
 */
async function fetchReadTimes(): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  let totalPages = 1;
  try {
    for (let page = 1; page <= Math.min(totalPages, MAX_PAGES); page++) {
      const url = `${WP_API_URL}/wp-json/wp/v2/posts?_fields=slug,content&per_page=50&page=${page}&status=publish`;
      const res = await fetch(url, wpCache);
      if (!res.ok) {
        console.warn(`[wp] read-time fetch page ${page} failed: ${res.status} ${res.statusText}`);
        break;
      }
      if (page === 1) totalPages = Number(res.headers.get('X-WP-TotalPages')) || 1;
      const rows = (await res.json()) as Array<{ slug: string; content?: WpRendered }>;
      if (!Array.isArray(rows)) break;
      for (const row of rows) {
        if (row.content) out.set(row.slug, estimateRead(stripTags(row.content.rendered)));
      }
    }
    if (totalPages > MAX_PAGES) {
      console.warn(`[wp] ${totalPages} pages of posts — read-time computed for the first ${MAX_PAGES * 50}. Raise MAX_PAGES.`);
    }
  } catch (err) {
    console.warn('[wp] read-time fetch error — falling back to excerpt estimates:', err instanceof Error ? err.message : err);
  }
  return out;
}

/**
 * Lightweight list of published WordPress posts (no body). Returns [] on any
 * failure so a WP outage never breaks the build or the /insights routes.
 *
 * Paged, like fetchReadTimes(). This used to request a single `per_page=100`
 * page and never look at X-WP-TotalPages, so post 101 would have vanished from
 * /insights, the sitemap and generateStaticParams with nothing in the log —
 * and the corpus is in the nineties. A partial page still returns what it got:
 * some posts beat none.
 */
export async function fetchWordPressPosts(): Promise<Insight[]> {
  const collected: WpPost[] = [];
  let totalPages = 1;
  try {
    const fields = 'slug,date,modified,title,excerpt,_links';
    for (let page = 1; page <= Math.min(totalPages, MAX_PAGES); page++) {
      const url = `${WP_API_URL}/wp-json/wp/v2/posts?_embed=author,wp:featuredmedia,wp:term&_fields=${fields}&per_page=50&page=${page}&status=publish`;
      const res = await fetch(url, wpCache);
      if (!res.ok) {
        console.warn(`[wp] posts list page ${page} failed: ${res.status} ${res.statusText}`);
        break;
      }
      if (page === 1) totalPages = Number(res.headers.get('X-WP-TotalPages')) || 1;
      const rows = (await res.json()) as WpPost[];
      if (!Array.isArray(rows)) break;
      collected.push(...rows);
    }
    if (totalPages > MAX_PAGES) {
      console.warn(`[wp] ${totalPages} pages of posts — listed the first ${MAX_PAGES * 50}. Raise MAX_PAGES.`);
    }
  } catch (err) {
    console.warn('[wp] posts list fetch error — serving local insights only:', err instanceof Error ? err.message : err);
    return [];
  }
  if (collected.length === 0) return [];
  const readTimes = await fetchReadTimes();
  return collected
    .filter((p) => !isExcluded(p))
    .map((post) => {
      const base = baseFields(post);
      const read = readTimes.get(post.slug);
      return read ? { ...base, read } : base;
    });
}

/**
 * Full single WordPress post by slug, including sanitized HTML body. Returns
 * null when the slug isn't a WP post, is excluded from /insights, or on any
 * fetch failure.
 */
export async function fetchWordPressPost(slug: string): Promise<Insight | null> {
  try {
    const url = `${WP_API_URL}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed&status=publish`;
    const res = await fetch(url, wpCache);
    if (!res.ok) return null;
    const posts = (await res.json()) as WpPost[];
    const post = Array.isArray(posts) ? posts[0] : undefined;
    if (!post) return null;
    // Enforced here as well as in the list so exclusion stays one concept: if a
    // redirect is ever dropped, the URL 404s rather than quietly resurrecting
    // the post under /insights.
    if (isExcluded(post)) return null;
    const base = baseFields(post);
    const html = post.content ? applyWpFixes(post.slug, sanitizeWordPressHtml(post.content.rendered)) : '';
    return {
      ...base,
      read: post.content ? estimateRead(stripTags(post.content.rendered)) : base.read,
      html,
    };
  } catch (err) {
    console.warn(`[wp] post "${slug}" fetch error:`, err instanceof Error ? err.message : err);
    return null;
  }
}
