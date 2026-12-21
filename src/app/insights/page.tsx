import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { FEATURED_INSIGHTS } from '@/data';
import { getAllInsights } from '@/lib/insights';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import {
  InsightCard,
  InsightsGrid,
  InsightsProvider,
  InsightsSearchField,
  PageHero,
  Section,
  toCardData,
} from '@/components/v3';

/**
 * /insights — ported from V4 `Insights.dc.html`.
 *
 * ── What the V3 page was, and why it had to go ──────────────────────────────
 *
 * A hero, one featured card and then ninety-odd rows of `tag | title | date`.
 * It read as a sitemap of the blog rather than the blog. Every visual signal a
 * reader uses to choose an article — the cover, the size of the headline, how
 * recent it is relative to its neighbors — was absent.
 *
 * ── The covers were being fetched and thrown away ───────────────────────────
 *
 * `lib/wp.ts` has mapped the WordPress featured image onto `Insight.image`
 * since the integration was written, and `next.config.ts` has whitelisted the
 * uploads host for just as long. Until now the field was read in exactly one
 * place on the whole site: the Article JSON-LD on the detail route. Search
 * engines were being shown cover art that no human visitor ever saw.
 *
 * ── What V4 supplies and V4 does not ────────────────────────────────────────
 *
 * The artboard's fourteen articles are invented, its bylines with them. Layout
 * comes from the artboard; every word of every post comes from
 * `getAllInsights()` — the local INSIGHTS merged with the WordPress feed.
 *
 * Two deliberate departures from the drawing, both explained where they live:
 * cards without a cover render the artboard's *other* card rather than a grey
 * "Cover image" box (`InsightCard`), and the numbered pager is a reveal-on-
 * scroll list so no post is dropped out of the HTML (`InsightsGrid`).
 */

// Twice-weekly refresh; a WordPress publish hook can purge sooner through
// /api/revalidate-insights. See the cache note in lib/wp.ts.
export const revalidate = 302400;

/* "across a decade" was struck from the description and the hero lede.
   00-claims-register.md:203-205 retires it BY NAME alongside `11 yrs`,
   `10 yrs`, `Eleven years` and `since 2014` — a year count silently becomes
   false while nobody edits it. The age adds nothing to a blog hub, so it is
   dropped rather than restated; /how-we-work took the same route for the same
   phrase (see its header comment). If the age is ever wanted here, the only
   sanctioned form is "since 2015". */
export const metadata: Metadata = pageMeta({
  title: 'Insights — Guides and Engineering Notes',
  description: "Guides, engineering notes, and industry thinking — the in-depth knowledge we've accumulated shipping AI, automation, and reliable systems.",
  url: 'https://zasyasolutions.com/insights/',
});

export default async function InsightsPage() {
  const insights = await getAllInsights();

  // The mosaic is curated (FEATURED_INSIGHTS), the grid stays newest-first.
  // Both partition the same list, so a post can never appear in both — the
  // invariant the old slice(0, 3) gave for free and the reason the grid is
  // built by exclusion rather than by another slice.
  //
  // Any featured slug that no longer resolves is simply absent from `featured`;
  // the newest unfeatured articles top the mosaic back up to three. A retired
  // post therefore costs a slot, never the section.
  const bySlug = new Map(insights.map((i) => [i.slug, i]));
  const featured = FEATURED_INSIGHTS.map((sl) => bySlug.get(sl)).filter(Boolean) as typeof insights;
  const featuredSlugs = new Set(featured.map((i) => i.slug));
  const rest = insights.filter((i) => !featuredSlugs.has(i.slug));
  const mosaic = [...featured, ...rest.slice(0, Math.max(0, 3 - featured.length))];
  const mosaicSlugs = new Set(mosaic.map((i) => i.slug));

  const [lead, ...others] = mosaic;
  const secondary = others.slice(0, 2);
  const posts = insights.filter((i) => !mosaicSlugs.has(i.slug)).map(toCardData);

  /* Built here rather than at module scope: the corpus is the merged local +
     WordPress list and that is an async read. Listing the whole corpus, newest
     first, is the same order the page renders in — and it is the one place the
     hub states machine-readably that these 29 URLs are one collection. Dates go
     on each article's own page and in server-sitemap.xml, not here. */
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Insights',
    url: 'https://zasyasolutions.com/insights/',
    description: metadata.description,
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: insights.length,
      itemListElement: insights.map((i, n) => ({
        '@type': 'ListItem',
        position: n + 1,
        url: `https://zasyasolutions.com/insights/${i.slug}/`,
        name: i.title,
      })),
    },
  };

  return (
    <InsightsProvider>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Insights', url: 'https://zasyasolutions.com/insights/' }])} />
      <PageHero
        eyebrow="Insights & blog"
        titleLines={['Sharing expertise', 'and insights.']}
        accentFromLine={1}
        lede="Guides, engineering notes, and industry thinking — the in-depth knowledge we've accumulated shipping AI, automation, and reliable systems into real businesses."
        belowActions={<InsightsSearchField />}
      />

      {lead && (
        <Section>
          <span className="v3-eyebrow v3-ins-eyebrow">Latest &amp; featured</span>
          <div className="v3-ins-mosaic" data-r="mosaic">
            <InsightCard insight={toCardData(lead)} variant="featured" />
            {secondary.length > 0 && (
              <div className="v3-ins-mosaic-side">
                {secondary.map((article) => (
                  <InsightCard key={article.slug} insight={toCardData(article)} variant="compact" />
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      <Section tone="tint" className="v3-ins-section">
        <InsightsGrid posts={posts} />
      </Section>

      {/* NewsletterSignup is withdrawn until an ESP is wired.
          POST /api/subscribe emails the address to the team inbox and stops —
          no list, no storage, no unsubscribe link. Unindexed that was a small
          exposure; collecting addresses on an indexed, promoted page with no
          unsubscribe path is a GDPR/CAN-SPAM problem, so it comes off before
          the domain cutover rather than after.

          The route is deliberately left in place and unreferenced: it fails
          closed, costs nothing, and putting the band back once a real ESP with
          double opt-in exists is re-adding this one line. Do not re-render it
          before then. */}

      {/* The artboard hands this copy to SiteFooter; here it is the page's own
          CtaBlock, which means /insights must be listed in FooterCtaGate or the
          footer stacks a second band underneath it. */}
      <CtaBlock
        heading="Prefer to talk it through?"
        body="Skip the reading list. Bring us the problem and we'll tell you plainly where the value is."
      />
    </InsightsProvider>
  );
}
