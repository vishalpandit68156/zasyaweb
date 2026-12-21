/**
 * Duplicate pages folded into one canonical page per topic (T-28775, story 302).
 *
 * The audit (docs/485) found the same topics repeated across /services,
 * /solutions, /industries and /insights: AI automation on 5 pages, email on 7,
 * logistics on 4. They split each other's signal. Each entry here is a URL that
 * now 301s to the page that keeps the topic.
 *
 * ── One list, three consumers ───────────────────────────────────────────────
 *   1. `next.config.ts` turns each entry into a permanent redirect and re-points
 *      every other rule that targeted a merged URL, so nothing is a two-hop
 *      chain (`applyMerges`).
 *   2. The `[slug]` routes drop merged slugs from `generateStaticParams`
 *      (`mergedSlugs`), so a merged page is not prerendered and next-sitemap,
 *      which reads the build, never lists it.
 *   3. Listings and related-link rows skip merged slugs (`isMergedPath`), so no
 *      internal link points at a redirecting URL.
 *
 * The data records (SOLUTIONS, SERVICE_PILLARS, local INSIGHTS) are NOT deleted:
 * other pages read them (/email-marketing-agency renders the email-marketing solution's
 * board). Only the public route retires.
 *
 * Kept as-is, on purpose (T-29171: the old lifecycle-email page 301s to /email-marketing-agency/ in next.config.ts; its URL is in sent outreach
 * emails), the /for/* wedges, case studies, the NativePHP post,
 * /services/web-development/.
 *
 * No imports: `next.config.ts` and the node tests both load this file.
 */
export const MERGED_PAGES: Record<string, string> = {
  // AI automation → /services/ai-automation/
  '/services/ai-workflow-automation/': '/services/ai-automation/',
  '/solutions/ai-business-automation/': '/services/ai-automation/',
  '/insights/ai-workflows/': '/services/ai-automation/',
  // Business process automation
  '/solutions/workflow-automation/': '/services/business-process-automation/',
  '/insights/automation-flows/': '/services/business-process-automation/',
  // Email
  '/solutions/email-marketing-automation/': '/services/email-marketing-systems/',
  // Industries
  '/solutions/ecommerce-operations-automation/': '/industries/ecommerce/',
  '/solutions/logistics-system-modernization/': '/industries/logistics/',
  // Custom software
  '/services/core-engineering/': '/services/custom-software-development/',
  '/solutions/mvp-to-platform/': '/services/custom-software-development/',
  // Service pages
  '/solutions/application-modernization/': '/services/application-modernization/',
  '/solutions/internal-tools-dashboards/': '/services/internal-tools/',
  '/services/cloud-devops-reliability/': '/services/devops-cloud/',
};

const withSlash = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/** True for a merged URL, with or without the trailing slash or query. */
export function isMergedPath(path: string): boolean {
  return withSlash(path.split(/[?#]/)[0]) in MERGED_PAGES;
}

/** Merged slugs under one section, e.g. `mergedSlugs('solutions')`. */
export function mergedSlugs(section: 'solutions' | 'services' | 'insights'): string[] {
  const prefix = `/${section}/`;
  return Object.keys(MERGED_PAGES)
    .filter((p) => p.startsWith(prefix))
    .map((p) => p.slice(prefix.length, -1));
}

/** The canonical for a merged path, or the path unchanged. */
export function canonicalFor(path: string): string {
  return MERGED_PAGES[withSlash(path.split(/[?#]/)[0])] ?? path;
}

/** Where WordPress put posts, by category (see the wildcards in next.config.ts). */
const LEGACY_INSIGHT_PREFIXES = ['/resources/blog', '/resources/insights', '/resources/uncategorized', '/blog'];

type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * Prepend the merge rules and re-point every other rule's destination at the
 * canonical. Prepended so they win over any wildcard further down.
 */
export function applyMerges<T extends Redirect>(rules: T[]): Redirect[] {
  const merged: Redirect[] = Object.entries(MERGED_PAGES).map(([source, destination]) => ({
    source,
    destination,
    permanent: true,
  }));
  const repointed = rules.map((r) => {
    const to = MERGED_PAGES[withSlash(r.destination)];
    return to ? { ...r, destination: to } : r;
  });
  // Legacy WordPress permalinks for a merged insight would otherwise ride the
  // `/<prefix>/:slug -> /insights/:slug/` wildcards and then 301 a second time.
  const legacy: Redirect[] = [];
  for (const [from, to] of Object.entries(MERGED_PAGES)) {
    if (!from.startsWith('/insights/')) continue;
    const slug = from.slice('/insights/'.length);
    for (const prefix of LEGACY_INSIGHT_PREFIXES) legacy.push({ source: `${prefix}/${slug}`, destination: to, permanent: true });
  }
  return [...merged, ...legacy, ...repointed];
}
