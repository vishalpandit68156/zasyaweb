import { mergedSlugs } from '@/data/mergedPages';
import { INSIGHTS, type Insight } from '@/data';
import { fetchWordPressPosts, fetchWordPressPost } from './wp';

/**
 * Single source of truth for the /insights surface: hand-authored local
 * insights merged with headless WordPress posts. Local entries win on slug
 * collisions (curated content is canonical). Sorted newest-first by ISO date.
 *
 * This is the LIGHTWEIGHT list (no post bodies) — used by the index page and
 * generateStaticParams. Full article bodies load per-slug via getInsight().
 */
export async function getAllInsights(): Promise<Insight[]> {
  const wpPosts = await fetchWordPressPosts();
  const localSlugs = new Set(INSIGHTS.map((i) => i.slug));

  const merged: Insight[] = [...INSIGHTS];
  for (const post of wpPosts) {
    if (localSlugs.has(post.slug)) {
      console.warn(`[insights] WordPress post "${post.slug}" collides with a local insight — keeping local.`);
      continue;
    }
    merged.push(post);
  }

  // T-28775: posts folded into a service page 301 there; keep them out of the hub,
  // static params, sitemap and related rows.
  const retired = new Set(mergedSlugs('insights'));
  return merged.filter((i) => !retired.has(i.slug)).sort((a, b) => isoOf(b).localeCompare(isoOf(a)));
}

/**
 * Resolve a list of slugs against the whole corpus, in the order given.
 *
 * The "related reading" blocks on /services, /solutions and their pillars used
 * to resolve against the local INSIGHTS array alone, which meant a WordPress
 * article could never be linked from anywhere on the site — including the two
 * that bring in the most non-brand search traffic. Reading the merged corpus is
 * the whole fix; going through one helper is what stops the next page that
 * wants related reading from reintroducing the same half-view.
 *
 * Unknown slugs are dropped rather than throwing: a typo or a retired post
 * should cost one card, not the page. The verification step walks every slug on
 * every page precisely because that silence is otherwise how the links rot.
 */
export async function insightsBySlug(slugs: string[]): Promise<Insight[]> {
  if (slugs.length === 0) return [];
  const all = await getAllInsights();
  const bySlug = new Map(all.map((i) => [i.slug, i]));
  return slugs.map((slug) => bySlug.get(slug)).filter((i): i is Insight => Boolean(i));
}

/**
 * Resolve one insight with its full body. Local insights carry their body
 * inline; WordPress posts are fetched individually (keeps each response under
 * the 2MB data-cache limit).
 */
export async function getInsight(slug: string): Promise<Insight | undefined> {
  const local = INSIGHTS.find((i) => i.slug === slug);
  if (local) return local;
  return (await fetchWordPressPost(slug)) ?? undefined;
}

function isoOf(i: Insight): string {
  return i.datePublished || i.date || '';
}
