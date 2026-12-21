/** @type {import('next-sitemap').IConfig} */

// Indexing is OFF by default (staging/pre-prod). Set NEXT_PUBLIC_ALLOW_INDEXING=true
// in the production environment to allow crawlers. Keep this in sync with the meta
// robots gate in src/app/layout.tsx.
const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

/**
 * ⚠️ `{ userAgent: '*', allow: '/' }` COMES FIRST AND ALLOWS EVERYTHING, so
 * every named block below it is documentation rather than enforcement. Deleting
 * a name from this array does not turn that crawler away — it only stops saying
 * so. The only thing that excludes a bot is an explicit `disallow` for it, which
 * is what the last group does.
 *
 * Grouped by what each one gives back, because that is the only basis on which
 * this list can be argued about.
 */
const allowPolicies = [
  { userAgent: '*', allow: '/' },

  /* ── Answer engines: these produce citations and referral traffic ──────────
     The USER-TRIGGERED fetchers matter most — they go out when a person asks an
     assistant a question and it opens a citation. Blocking one does not keep us
     out of a training set, it keeps us out of the answer. */
  { userAgent: 'OAI-SearchBot', allow: '/' },
  { userAgent: 'ChatGPT-User', allow: '/' },
  { userAgent: 'PerplexityBot', allow: '/' },
  { userAgent: 'PerplexityUser', allow: '/' },
  // Anthropic split its agents after this file was first written: ClaudeBot is
  // the training crawler (below), while these two are the search index and the
  // user-triggered fetch.
  { userAgent: 'Claude-SearchBot', allow: '/' },
  { userAgent: 'Claude-User', allow: '/' },
  // NOT crawlers — these two are usage controls on content already fetched by
  // Googlebot and Applebot. `Google-Extended` governs Gemini and AI Overviews
  // grounding; disallowing it would NOT remove the site from Google Search.
  { userAgent: 'Google-Extended', allow: '/' },
  { userAgent: 'Applebot-Extended', allow: '/' },

  /* ── Training corpora: no referral, but this is what puts "Zasya Solutions"
     in a model's knowledge for questions like "who builds logistics automation
     in India". For a services firm that is worth the crawl. */
  { userAgent: 'GPTBot', allow: '/' },
  { userAgent: 'ClaudeBot', allow: '/' },
  { userAgent: 'anthropic-ai', allow: '/' },
  { userAgent: 'Meta-ExternalAgent', allow: '/' },

  /* ── Turned away (2026-09-11). Extraction with nothing coming back.
     CCBot is Common Crawl: one fetch, then redistribution into an unbounded set
     of downstream datasets we never see and cannot enumerate. Bytespider is
     ByteDance's, sends no referral and has a poor record of honouring this file
     — the `disallow` is a statement of intent as much as a control.
     These are the ONLY two lines here that change a crawler's behaviour. */
  { userAgent: 'CCBot', disallow: '/' },
  { userAgent: 'Bytespider', disallow: '/' },
];

// T-30362: scripts/deploy.sh builds into a separate dist folder and must not
// touch the live public/ until the build has succeeded. NEXT_DIST_DIR is where
// next-sitemap reads the build (it defaults to `.next`); SITEMAP_OUT_DIR is where
// it writes robots.txt and the sitemaps (it defaults to `public`). Unset, both
// are the old behaviour. The deploy script copies the output into public/ itself.
module.exports = {
  sourceDir: process.env.NEXT_DIST_DIR || '.next',
  outDir: process.env.SITEMAP_OUT_DIR || 'public',
  siteUrl: 'https://zasyasolutions.com',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  // Left off deliberately. `autoLastmod` stamps every URL with build time, so a
  // deploy that touched one page would tell a crawler all 163 changed today.
  // The transform below already reads it, so turning it on is one word — but it
  // should be turned on alongside a real per-page date, not instead of one. A
  // freshness signal nobody can source is the same defect as a metric nobody
  // can source (AGENTS.md).
  autoLastmod: false,
  priority: 0.7,
  trailingSlash: true,
  sitemapSize: 5000,
  // Dynamic WP-post sitemap is served by src/app/server-sitemap.xml (declared in
  // additionalSitemaps below); keep it out of the static build.
  // NOTE: the `/for/<audience>` redirect is dropped in `transform` below, not
  // here. `exclude` globs match across path separators in this tool, so
  // '/for/*' also removed the wedge OFFER pages — which must stay indexable.
  exclude: ['/server-sitemap.xml'],
  robotsTxtOptions: {
    policies: ALLOW_INDEXING ? allowPolicies : [{ userAgent: '*', disallow: '/' }],
    additionalSitemaps: ['https://zasyasolutions.com/server-sitemap.xml'],
  },
  transform: async (config, path) => {
    // `/for/<audience>` with no offer is a redirect to that audience's primary
    // offer, not a page — a sitemap listing a 307 is a defect. The offer pages
    // one level deeper stay IN: the launch gate requires each wedge landing
    // page to be "live and indexable". They are out of the NAV, not out of the
    // index. See src/app/for/[audience]/page.tsx.
    if (/^\/for\/[^/]+\/?$/.test(path)) return null;

    // `/llms.txt` and `/opengraph-image` are route handlers that return a text
    // file and a PNG. They were being listed as pages, and `trailingSlash: true`
    // gave them a slash each — so the sitemap advertised `/llms.txt/` and
    // `/opengraph-image/` as indexable HTML. Neither is a page.
    if (/^\/(llms\.txt|opengraph-image)\/?$/.test(path)) return null;

    // Insight DETAIL pages are owned by src/app/server-sitemap.xml, which has
    // the dates. They were listed in both files: `generateStaticParams` reads
    // the merged corpus, so every WordPress post present at build time is
    // prerendered and landed here too — the same 11 URLs the dynamic sitemap
    // already emitted, here without a `lastmod` and there with one. The index
    // `/insights/` stays; it is a page, and it has no date to carry.
    if (/^\/insights\/[^/]+\/?$/.test(path)) return null;

    // A wedge landing page is a conversion page — the end of a paid sequence,
    // and the page most likely to be the first thing a prospect ever sees of
    // us. It outranks a catalogue index. Prefix-matched rather than listed,
    // because the set grows every time a motion unpauses and a per-URL list
    // would silently leave the new one at the default.
    if (/^\/for\/[^/]+\/[^/]+\/?$/.test(path)) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: 0.9,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      };
    }

    // The four service *practice* pages sit at the same depth as the seventeen
    // service pages and were caught by the same regex below, so a parent index
    // and the leaf it lists carried identical weight. A practice page is a
    // grouping; the service page is the one that answers the query.
    if (/^\/services\/(core-engineering|ai-automation|cloud-devops-reliability|growth-engineering-creative)\/?$/.test(path)) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: 0.85,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      };
    }

    // Detail pages under a catalogue. They are the pages that actually answer a
    // query — the index above them is a list — but every one of them fell
    // through to the 0.7 default while the index it belongs to sat at 0.9.
    if (/^\/(solutions|services|industries|case-studies|products)\/[^/]+\/?$/.test(path)) {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: 0.8,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      };
    }

    const priorityMap = {
      '/':              1.0,
      // The positioning lives here, not on /solutions — /ecosystem is the page
      // the whole V3 direction was written around. It had no entry at all until
      // 2026-08-20, so it defaulted to 0.7 and ranked below a catalogue.
      '/ecosystem':     0.9,
      '/solutions':     0.9,
      '/services':      0.9,
      // The index outranks its leaves, the same split /services carries. A
      // catalogue and the page it lists are not equal weight.
      '/case-studies':  0.9,
      '/industries':    0.8,
      '/products':      0.8,
      '/insights':      0.8,
      '/contact':       0.8,
      '/about':         0.7,
      '/careers':       0.7,
      '/how-we-work':   0.7,
      '/estimate':      0.7,
      '/team':          0.6,
      '/foundation':    0.6,
      '/privacy-policy': 0.4,
      '/terms-and-conditions': 0.4,
      '/refund-policy': 0.4,
    };
    const base = path.replace(/\/$/, '') || '/';
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorityMap[base] ?? config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
