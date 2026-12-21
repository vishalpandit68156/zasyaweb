import { getServerSideSitemap } from 'next-sitemap';
import type { ISitemapField } from 'next-sitemap';
import { getAllInsights } from '@/lib/insights';

/**
 * THE SITEMAP FOR EVERY /insights/<slug> URL — local and WordPress alike.
 *
 * It used to cover WordPress posts only, on the reasoning that the static
 * next-sitemap build knows just the posts present at build time. That reasoning
 * was wrong in one direction and incomplete in the other:
 *
 *   - `generateStaticParams` in /insights/[slug] maps over `getAllInsights()`,
 *     which is local + WordPress, so every WP post that exists at build time is
 *     prerendered and next-sitemap picks it up. All 11 were therefore listed in
 *     BOTH sitemaps — and the static file gives no `lastmod` while this one
 *     does, so the same URL carried two contradictory freshness signals.
 *   - The 18 local insights were in the static file only, which means they
 *     shipped with no `lastmod` at all despite every one of them carrying a
 *     real `datePublished`.
 *
 * So insights are owned here, in one file, with real dates; the static config
 * drops `/insights/<slug>` and keeps the `/insights/` index. A post published
 * after the build still appears — that was the original point of this route and
 * it survives, because the list is refetched on the revalidate below.
 *
 * `autoLastmod` stays off in next-sitemap.config.js. Static pages have no date
 * anyone can source, and a build-time stamp on all of them would be a freshness
 * claim nobody can back — the same defect as an unsourced metric.
 */
export const revalidate = 302400;

export async function GET() {
  const insights = await getAllInsights();
  const fields: ISitemapField[] = insights.map((i) => ({
    loc: `https://zasyasolutions.com/insights/${i.slug}/`,
    // Local records carry `datePublished` and no `dateModified` (none is set on
    // any of the 18); WordPress supplies both from the REST `date`/`modified`
    // fields. `date` is the human display string and is not a valid lastmod, so
    // it is deliberately not in this chain.
    lastmod: i.dateModified || i.datePublished || undefined,
    changefreq: 'weekly',
    priority: 0.7,
  }));
  return getServerSideSitemap(fields);
}
