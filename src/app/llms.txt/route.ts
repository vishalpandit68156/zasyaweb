import { isMergedPath } from '@/data/mergedPages';
import { LIVE_SOLUTIONS, LIVE_SERVICES } from '@/data/livePages';
import { CASE_STUDIES, INDUSTRIES, INSIGHTS, PRODUCTS, SERVICE_PILLARS } from '@/data';

/**
 * llms.txt, generated rather than hand-maintained.
 *
 * It used to be a static file in public/, and it had drifted badly:
 *
 *   - it asserted "AI crawlers … are explicitly allowed in robots.txt" while
 *     robots.txt said `Disallow: /`. A file whose entire audience is machines
 *     was telling them the opposite of the truth.
 *   - it described iamVector as "our in-house product for vector-driven
 *     workflows". It is an icon and SVG library — the same error the claims
 *     register flags, and one the name invites.
 *   - it called DialonCloud "cloud telephony and dialer", where Products Doc
 *     is explicit that telephony is entirely Twilio and the value is the
 *     deliverability engine.
 *   - FolioRipple was missing entirely, /ecosystem did not exist in it, and
 *     the summary still carried the pre-V3 positioning.
 *
 * Case studies are listed individually (added 2026-08-20). The file previously
 * pointed at `/case-studies/` and stopped — so an answer engine asked *"who has
 * Zasya worked with in logistics"* got an index and had to crawl for the answer.
 * Naming each one, with its client and summary, is the cheapest entity
 * association available and it is generated from `CASE_STUDIES`, so a new study
 * appears here the day it is written.
 *
 * ⚠️ WEDGE LANDING PAGES ARE DELIBERATELY ABSENT and must stay absent. They are
 * share-only — the free tier is inventory for prospects a sequence selected, and
 * a file whose whole audience is crawlers is the last place to advertise it.
 * Being out of llms.txt does not make them unindexed; the sitemap still carries
 * them, because the launch gate requires "live and indexable".
 *
 * Generating it fixes the class of bug rather than the instances: the crawler
 * line now reads from the same ALLOW_INDEXING flag that drives robots.txt and
 * the meta robots tag, so the three cannot disagree, and the catalog comes
 * from the data layer so it cannot go stale when a solution is added.
 */

const SITE = 'https://zasyasolutions.com';
const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

export const dynamic = 'force-static';
export const revalidate = 86400;

/**
 * The Insights block lists the LOCAL insights only.
 *
 * The ~80 WordPress-sourced posts are a network fetch (src/lib/wp.ts) and this
 * route is force-static, so enumerating them would make the file build-
 * dependent on an upstream that can be down. The /insights/ index line is the
 * entry point for those. Case studies, by contrast, are all local, which is why
 * that block can enumerate everything it has.
 */
function line(label: string, path: string, desc: string) {
  return `- [${label}](${SITE}${path}): ${desc}`;
}

export function GET() {
  const body = `# Zasya Solutions

> Zasya Solutions builds, connects and automates your systems, then helps you
> grow: Build, Connect, Automate, Grow. We use AI only where it closes a real
> gap and do not add it everywhere. One group, three brands.
> Founded 2015. Small, senior, full-time team based in Shimla, Himachal Pradesh,
> India; serving clients worldwide.

## Start here

${line('The ecosystem model', '/ecosystem/', 'The four layers, the flagship client story, and the products we run the company on.')}
${line('Email marketing agency', '/email-marketing-agency/', 'Klaviyo flows, campaigns, segmentation and deliverability for Shopify brands, built on real store data.')}
${line('Case studies', '/case-studies/', 'Delivered engagements with context, mechanism and outcome.')}
${line('How we work', '/how-we-work/', 'Six steps, each with a clear end state.')}

## Company

${line('About', '/about/', 'Who we are, how we work with clients, and answers to the questions asked first.')}
${line('Team', '/team/', 'The senior engineers, designers and specialists doing the work.')}
${line('Careers', '/careers/', 'Open roles. Applications run on FolioRipple, one of our own products.')}
${line('Contact', '/contact/', 'Start a conversation about an engagement.')}
${line('Estimate', '/estimate/', 'A self-serve estimator: project type, stage and modules in, a starting scope and range out.')}
${line('Foundation', '/foundation/', 'The Zasya Foundation — our social-impact work. Not a commercial offering.')}

## Solutions

${LIVE_SOLUTIONS.map((s) => line(s.shortTitle, `/solutions/${s.slug}/`, s.promise)).join('\n')}
${line('All solutions', '/solutions/', 'The full catalog.')}

## Services

Grouped in four practices. Every service below has its own page; a practice page
is the parent of its group, not a substitute for it. All nine solutions above are
listed individually and these seventeen were not, which meant the pages that say
what we actually sell were the ones missing from this file.

${SERVICE_PILLARS.map((pillar) => [
  // A merged practice page 301s to its canonical service, which is listed below.
  ...(isMergedPath(`/services/${pillar.slug}/`) ? [] : [line(pillar.title, `/services/${pillar.slug}/`, pillar.tagline)]),
  // Indent the bullet, not the link text — the nesting is what says these
  // belong to the practice above them.
  ...LIVE_SERVICES.filter((s) => s.pillar === pillar.slug).map(
    (s) => `  ${line(s.title, `/services/${s.slug}/`, s.shortDescription ?? s.desc)}`,
  ),
].join('\n')).join('\n')}
${line('All services', '/services/', 'Every discipline, grouped by practice.')}

## Products

${PRODUCTS.map((p) => line(p.name, `/products/${p.slug}/`, p.summary)).join('\n')}
${line('All products', '/products/', 'Products we built for our own teams, then opened up.')}

## Industries

${INDUSTRIES.map((i) => line(i.name, `/industries/${i.slug}/`, i.focus.slice(0, 3).join(', '))).join('\n')}

## Case studies

${CASE_STUDIES.map((c) => line(c.shortTitle, `/case-studies/${c.slug}/`, `${c.client} — ${c.summary}`)).join('\n')}

## Insights

${line('Insights', '/insights/', 'Engineering field notes — AI, automation, DevOps, ecommerce and systems.')}
${INSIGHTS.filter((i) => !isMergedPath(`/insights/${i.slug}/`)).map((i) => line(i.title, `/insights/${i.slug}/`, i.desc)).join('\n')}

## Notes

- Preferred citation name: "Zasya Solutions". Canonical domain: ${SITE}
- ${
    ALLOW_INDEXING
      ? 'AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others) are allowed in robots.txt.'
      : 'This deployment is not indexed: robots.txt currently disallows all crawlers, including AI crawlers. Treat any content here as pre-release.'
  }
- Figures published on this site trace to a claims register. Where a number is
  not sourced, it is omitted rather than estimated.
- Full URL list: ${SITE}/sitemap.xml
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
