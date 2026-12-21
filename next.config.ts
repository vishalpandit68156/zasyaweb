import type { NextConfig } from "next";
// Relative, not `@/data/...`: next.config.ts is compiled outside the app and
// the tsconfig path alias does not apply to it.
import { RETIRED_POSTS } from "./src/data/retiredPosts";
import { TEAM_PHOTO_HOSTS } from "./src/data/teamPhotoHosts";
import { applyMerges } from "./src/data/mergedPages";
import { mergeCsp } from "./src/lib/csp";

/**
 * WordPress posts categorised "Case Study" — a May 2024 portfolio import. Their
 * live permalinks are /resources/case-study/<slug>, not /resources/blog/<slug>:
 * WordPress builds the path from the post's category, so the blog rules below
 * never covered them. They are excluded from /insights in src/lib/wp.ts, so
 * there is no /insights/<slug> to fall back on either — without these rules the
 * eight URLs 404 at cutover.
 *
 * Two have a curated equivalent. The other six have no case study of their own
 * yet, so they land on the index — a weaker destination, and a content backlog
 * item rather than a permanent answer.
 */
const CASE_STUDY_DESTINATIONS: Record<string, string> = {
  'id-assist':                  '/case-studies/id-assist-ai-content-workflow/',
  'the-beard-club':             '/case-studies/the-beard-club-ecommerce-platform/',
  'orthopedic-website':         '/case-studies/',
  'automotive-servies-website': '/case-studies/',
  'legal-website':              '/case-studies/',
  'thoughtweaver':              '/case-studies/',
  'hohohello-dear-santa':       '/case-studies/',
  'mobile-car-wash':            '/case-studies/',
};

const caseStudyRedirects = Object.entries(CASE_STUDY_DESTINATIONS).flatMap(
  ([slug, destination]) => [
    // The real indexed URL.
    { source: `/resources/case-study/${slug}`,  destination, permanent: true },
    { source: `/resources/case-study/${slug}/`, destination, permanent: true },
    // Guard: these slugs are filtered out of the feed, so /insights/<slug> is a
    // 404. Any stray internal or external link to one lands somewhere useful.
    { source: `/insights/${slug}`,  destination, permanent: true },
    { source: `/insights/${slug}/`, destination, permanent: true },
  ],
);

const retiredPostRedirects = Object.entries(RETIRED_POSTS).flatMap(
  ([path, destination]) => {
    const slug = path.split('/').filter(Boolean).pop();
    return [
      { source: path,  destination, permanent: true },
      { source: `${path}/`, destination, permanent: true },
      // Guard, same reasoning as the case studies above: once the post is
      // drafted there is no /insights/<slug> to fall back on, and internal
      // links written before the prune would 404.
      { source: `/insights/${slug}`,  destination, permanent: true },
      { source: `/insights/${slug}/`, destination, permanent: true },
    ];
  },
);

type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * Gives every slash-only rule its unslashed twin, placed directly ahead of it
 * so array order — which redirects() depends on — is unchanged.
 *
 * Most rules below are written in both forms by hand; 24 are slash-only. Under
 * `skipTrailingSlashRedirect` (see src/proxy.ts) the bare form of those misses
 * here, gets its slash from the proxy, and only then matches: two hops. A twin
 * that already exists is not added twice.
 */
function withBareTwins(rules: Redirect[]): Redirect[] {
  const sources = new Set(rules.map((r) => r.source));
  return rules.flatMap((r) => {
    const bare = r.source.replace(/\/$/, '');
    return r.source.endsWith('/') && bare && !sources.has(bare)
      ? [{ ...r, source: bare }, r]
      : [r];
  });
}

const WWW_HOST = [{ type: 'host' as const, value: 'www.zasyasolutions.com' }];

const nextConfig: NextConfig = {
  // T-30362: scripts/deploy.sh builds into a SEPARATE folder (NEXT_DIST_DIR) while
  // the live app keeps reading `.next`, then swaps the folders. Unset (dev, CI,
  // `npm run build` by hand) it is the usual `.next`. `next start` must run with
  // NEXT_DIST_DIR unset, i.e. from `.next`, after the swap.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  trailingSlash: true,
  // Next's own slash redirect runs before redirects() below and made every
  // legacy URL a two-hop chain. src/proxy.ts adds the slash instead, after
  // these rules have had their turn. Do not remove one without the other:
  // without the proxy, unslashed URLs stop redirecting at all.
  skipTrailingSlashRedirect: true,
  images: {
    // 30 days, up from Next's 4-hour default — the 2026-09 SEO audit flagged
    // repeat visits re-fetching every optimised image. Next has no way to
    // invalidate this cache, so a replaced file keeps its old render until the
    // window ends or `.next/cache/images` is deleted on the host. Change the
    // file NAME when an image must change sooner.
    minimumCacheTTL: 2592000,
    // WordPress featured media. All 80 live covers are on this one host and
    // path; the narrow pattern keeps the optimizer from being pointed anywhere
    // else. `search: ''` rejects query strings.
    remotePatterns: [
      {
        // The homepage's licensed photography, hotlinked as the artboard does.
        // Serving it from our own origin would be redistribution we have not
        // decided on; the credit gate in src/data/photos.ts is the control that
        // matters either way.
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        // LEGACY, and the only reason it is still here: the data cache holds the
        // WordPress feed for 3.5 days, so an entry written before the switch
        // still carries apex image URLs. Dropping this entry today would make
        // the optimizer reject those with a 400 and /insights would render a
        // grid of broken covers until the window rolled over.
        //
        // Safe to delete once 3.5 days have passed since the first production
        // deploy on cms — or immediately after a POST /api/revalidate-insights,
        // which purges the tag and refetches every URL from cms.
        protocol: 'https',
        hostname: 'zasyasolutions.com',
        port: '',
        pathname: '/wp-content/uploads/**',
        search: '',
      },
      {
        // Where WordPress actually lives. `WP_API_URL` points here, and the
        // REST response returns media on this same host — verified 2026-09-02,
        // so this is the entry that carries every cover on /insights.
        protocol: 'https',
        hostname: 'cms.zasyasolutions.com',
        port: '',
        pathname: '/wp-content/uploads/**',
        search: '',
      },
      // Team photos served by FolioRipple, which is where the roster lives.
      // Without these the optimizer rejects every portrait with a 400 and the
      // team page renders a grid of broken images — the host allowlist is not
      // optional for remote photos.
      //
      // The list is shared with teamPhotoUrl() in src/lib/folioripple.ts, which
      // drops any photo on a host not listed here so the card shows initials
      // rather than a broken image. Add a host there, not here.
      ...TEAM_PHOTO_HOSTS.map((hostname) => ({
        protocol: 'https' as const,
        hostname,
        port: '',
        pathname: '/**',
      })),
    ],
  },
  async headers() {
    // The site sends no CSP today (T-28779). `SITE_CSP` is the one place a policy
    // would be written; the DialOnCloud widget origin is added to it only when
    // NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC is set. Null → no header, as before.
    const SITE_CSP: string | null = null;
    const csp = mergeCsp(SITE_CSP, process.env.NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC);
    return [
      ...(csp ? [{ source: '/:path*', headers: [{ key: 'Content-Security-Policy', value: csp }] }] : []),
      {
        // Everything in public/assets: logos, product shots, team and email
        // images. Next serves public files with `max-age=0`; the 4 hours seen
        // live was Cloudflare's Browser Cache TTL filling the gap, and it
        // defers to a longer origin value. Not `immutable` and not a year: these names
        // carry no content hash, so a logo replaced under the same filename
        // would be pinned in browsers for as long as this says. Rename to bust.
        // It is also the upstream TTL the image optimiser reads for these files.
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
    ];
  },
  async redirects() {
    // T-28775: merged duplicate pages 301 to one canonical; applyMerges also re-points
    // every rule below that targeted a merged URL, so nothing is a two-hop chain.
    return [
      // T-29092: www -> apex in ONE hop, path and query kept (Next keeps the query
      // on redirects). Must stay FIRST so www never chains through the rules below.
      // statusCode 301, not `permanent`, which would send 308. The Cloudflare
      // Redirect Rule is the primary fix; this covers a request that bypasses it.
      // Next strips the slash from a redirect destination, and src/proxy.ts only
      // adds it back on the apex, so slashed sources keep their slash explicitly:
      // one hop, not two.
      ...[
        { source: '/', destination: 'https://zasyasolutions.com/' },
        { source: '/:path+/', destination: 'https://zasyasolutions.com/:path+/' },
        { source: '/:path*', destination: 'https://zasyasolutions.com/:path*' },
      ].map((r) => ({ ...r, has: WWW_HOST, statusCode: 301 })),
      // T-29171: /lifecycle-email/ is now the email marketing agency page. Next keeps the query
      // string (utm, dc_cid) on a redirect; the URL is in sent outreach, so it stays a 301 (statusCode, not `permanent`, which sends 308).
      // Outside withBareTwins: that helper's Redirect type has no statusCode.
      { source: '/lifecycle-email',       destination: '/email-marketing-agency/', statusCode: 301 },
      { source: '/lifecycle-email/',      destination: '/email-marketing-agency/', statusCode: 301 },
      ...withBareTwins(applyMerges([
      ...caseStudyRedirects,
      // ⚠️ ORDER MATTERS. redirects() matches in array order, so these must stay
      // ABOVE the /resources/blog/:slug → /insights/:slug/ wildcard below.
      // Under it every one of them is dead and 65 retired posts 404.
      ...retiredPostRedirects,
      // ── Company pages (Section 10) ──────────────────────────────────
      { source: '/our-company/career',    destination: '/careers/', permanent: true },
      { source: '/our-company/career/',   destination: '/careers/', permanent: true },
      { source: '/apply-for-job',         destination: '/careers/', permanent: true },
      { source: '/apply-for-job/',        destination: '/careers/', permanent: true },
      { source: '/our-company/our-teams', destination: '/team/',    permanent: true },
      { source: '/our-company/our-teams/',destination: '/team/',    permanent: true },
      { source: '/our-company/our-story', destination: '/about/',   permanent: true },
      { source: '/our-company/our-story/',destination: '/about/',   permanent: true },

      // ── Contact (Section 11) ────────────────────────────────────────
      { source: '/contact-us',  destination: '/contact/', permanent: true },
      { source: '/contact-us/', destination: '/contact/', permanent: true },

      // ── Estimate (Section 18) ───────────────────────────────────────
      { source: '/estimate-project',  destination: '/estimate/', permanent: true },
      { source: '/estimate-project/', destination: '/estimate/', permanent: true },

      // ── Retired sector (2026-08-20) ─────────────────────────────────
      // Real Estate had one proof behind it and that proof has no project in
      // the delivery tracker, so nothing about it could carry a number. The
      // page is gone; the URL is not left to 404. Startups is the nearest
      // honest destination — Klapty was a product build, not property work.
      { source: '/industries/real-estate',  destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industries/real-estate/', destination: '/industries/startups-growing-teams/', permanent: true },

      // ── Old industry pages (Section 17) ────────────────────────────
      // Sourced from page-sitemap.xml on the live WordPress install. These were
      // written as /industry/<slug> (singular); WordPress serves /industries/
      // (plural), so the old rules could never fire and the four live URLs would
      // have 404'd. /industries/ecommerce is not listed — the new site has that
      // exact route, so it resolves natively and a rule would shadow it.
      { source: '/industries/logistics-transportation/', destination: '/industries/logistics/',              permanent: true },
      { source: '/industries/logistics-transportation',  destination: '/industries/logistics/',              permanent: true },
      { source: '/industries/call-center-solutions/',    destination: '/solutions/crm-lead-automation/',     permanent: true },
      { source: '/industries/call-center-solutions',     destination: '/solutions/crm-lead-automation/',     permanent: true },
      { source: '/industries/fintech/',                  destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industries/fintech',                   destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industries/edtech/',                   destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industries/edtech',                    destination: '/industries/startups-growing-teams/', permanent: true },

      // ── Blog consolidated into /insights ───────────────────────────
      // Old /resources surface + WordPress posts now live under /insights
      // (headless WP merged in). Preserve post slugs on the way over.
      //
      // WordPress puts the post's category in the permalink, so the 84 live
      // posts are spread across four prefixes, not one: blog (67), insights (6),
      // uncategorized (3) and case-study (8, handled by caseStudyRedirects
      // above — those slugs are filtered out of the feed and need per-slug
      // destinations, so they must stay ahead of any wildcard here).
      // The insights/uncategorized posts pass the wp.ts category filter and are
      // already in the sitemap under /insights/<slug>/, so a prefix swap is all
      // they need.
      { source: '/resources',                     destination: '/insights/',       permanent: true },
      { source: '/resources/',                    destination: '/insights/',       permanent: true },
      { source: '/resources/blog',                destination: '/insights/',       permanent: true },
      { source: '/resources/blog/',               destination: '/insights/',       permanent: true },
      // One post's public permalink segment does not match its REST `slug`
      // ("e-commerce-" vs "ecommerce-"), and src/lib/wp.ts builds our URL from
      // the slug — so the wildcard below sends the live URL to a 404. Verified
      // to be the only such post of the 84; must stay ahead of the wildcard.
      //
      // It points at /industries/ecommerce/ rather than at the /insights/ URL
      // its slug implies, because the `ecommerce-` slug is ALSO a RETIRED_POSTS
      // entry (src/data/retiredPosts.ts:45) bound for /industries/ecommerce/.
      // Sending it to /insights/ first made three hops through a page that is
      // not in the prerender manifest — the retired post is out of the WP feed,
      // so that URL does not exist. One hop, to where it was always going.
      { source: '/resources/blog/e-commerce-growth-strategy-the-power-of-core-functionality-ux-security',
        destination: '/industries/ecommerce/', permanent: true },
      { source: '/resources/blog/e-commerce-growth-strategy-the-power-of-core-functionality-ux-security/',
        destination: '/industries/ecommerce/', permanent: true },
      { source: '/resources/blog/:slug',          destination: '/insights/:slug/', permanent: true },
      { source: '/resources/insights/:slug',      destination: '/insights/:slug/', permanent: true },
      { source: '/resources/uncategorized/:slug', destination: '/insights/:slug/', permanent: true },

      // The WordPress case study index, distinct from the eight posts.
      { source: '/resources/case-studies',  destination: '/case-studies/', permanent: true },
      { source: '/resources/case-studies/', destination: '/case-studies/', permanent: true },

      // ── /blog alias ────────────────────────────────────────────────
      // Never a live URL, so there is no equity to preserve. This is for typed
      // URLs and the branded "zasya blog" navigational query.
      { source: '/blog',       destination: '/insights/',       permanent: true },
      { source: '/blog/',      destination: '/insights/',       permanent: true },
      { source: '/blog/:slug', destination: '/insights/:slug/', permanent: true },

      // ── WordPress category archives (Section 14) ───────────────────
      { source: '/resources/category/blog/app-development/',            destination: '/insights/',                permanent: true },
      { source: '/resources/category/blog/business/',                   destination: '/insights/',                permanent: true },
      { source: '/resources/category/blog/e-commerce/',                 destination: '/industries/ecommerce/',    permanent: true },
      { source: '/resources/category/blog/seo-and-digital-marketing/',  destination: '/services/technical-seo/', permanent: true },
      { source: '/resources/category/blog/ui-ux-design/',               destination: '/services/ui-ux-design/',  permanent: true },
      { source: '/resources/category/blog/web-design/',                 destination: '/services/web-development/', permanent: true },
      { source: '/resources/category/blog/website-development/',        destination: '/services/web-development/', permanent: true },
      { source: '/resources/category/uncategorized/',                   destination: '/insights/',                permanent: true },
      { source: '/resources/category/case-study/',                      destination: '/case-studies/',            permanent: true },

      // ── Old digital-journey service URLs (Section 15) ──────────────
      { source: '/services/digital-journey/application-facelift/',                   destination: '/solutions/application-modernization/',  permanent: true },
      { source: '/services/digital-journey/database-facelift/',                      destination: '/services/application-modernization/',   permanent: true },
      { source: '/services/digital-journey/ui-ux-facelift/',                         destination: '/services/ui-ux-design/',                permanent: true },
      { source: '/services/digital-journey/graphic-designing/',                      destination: '/services/graphic-design/',              permanent: true },
      { source: '/services/digital-journey/devops-automation/',                      destination: '/services/cloud-devops-reliability/',    permanent: true },
      { source: '/services/digital-journey/seo-implementation-and-enhancement/',    destination: '/services/technical-seo/',               permanent: true },
      { source: '/services/digital-journey/cloud-migration/',                        destination: '/services/cloud-devops-reliability/',    permanent: true },

      // ── Old application-development service URLs (Section 15) ──────
      { source: '/services/application-development/saas-applications/',              destination: '/solutions/mvp-to-platform/',           permanent: true },
      { source: '/services/application-development/generative-ai/',                 destination: '/services/ai-automation/',              permanent: true },
      { source: '/services/application-development/voip-sip-technologies/',         destination: '/solutions/crm-lead-automation/',       permanent: true },
      { source: '/services/application-development/mobile-application-development/',destination: '/services/mobile-app-development/',     permanent: true },
      { source: '/services/application-development/custom-plugin-development/',     destination: '/services/custom-software-development/', permanent: true },

      // ── Remaining live WordPress pages (page-sitemap.xml) ──────────
      // Section parents and one-off pages that had no rule. Each of these
      // returns 200 on the live site today, so each would have become a 404.
      { source: '/our-company',                                 destination: '/about/',                   permanent: true },
      { source: '/our-company/',                                destination: '/about/',                   permanent: true },
      { source: '/services/application-development',            destination: '/services/',                permanent: true },
      { source: '/services/application-development/',           destination: '/services/',                permanent: true },
      { source: '/services/application-development/technologies',  destination: '/services/',             permanent: true },
      { source: '/services/application-development/technologies/', destination: '/services/',             permanent: true },
      { source: '/services/digital-journey',                    destination: '/services/',                permanent: true },
      { source: '/services/digital-journey/',                   destination: '/services/',                permanent: true },
      { source: '/graphic-designing',                           destination: '/services/graphic-design/', permanent: true },
      { source: '/graphic-designing/',                          destination: '/services/graphic-design/', permanent: true },
      { source: '/leadership',                                  destination: '/team/',                    permanent: true },
      { source: '/leadership/',                                 destination: '/team/',                    permanent: true },
      { source: '/reseller-chrome-extension',                   destination: '/products/',                permanent: true },
      { source: '/reseller-chrome-extension/',                  destination: '/products/',                permanent: true },

      // Theme leftovers. Both return 200 and sit in the live sitemap, so they
      // are indexable today and would otherwise become 404s.
      { source: '/new-home-page',       destination: '/', permanent: true },
      { source: '/new-home-page/',      destination: '/', permanent: true },
      { source: '/slider-page-sample',  destination: '/', permanent: true },
      { source: '/slider-page-sample/', destination: '/', permanent: true },

      // ── Paginated + bare archives (2026-08-28 GSC audit) ───────────
      // The rules above cover /author/:name and the named category archives,
      // but not their /page/N pagination or the bare category root. All seven
      // are indexed today — zero clicks, 45 impressions — and 404 without this.
      { source: '/author/:name/page/:page',            destination: '/insights/', permanent: true },
      { source: '/resources/blog/page/:page',          destination: '/insights/', permanent: true },
      { source: '/resources/category/blog',            destination: '/insights/', permanent: true },
      { source: '/resources/category/blog/page/:page', destination: '/insights/', permanent: true },
      { source: '/resources/category/blog/ux-design/',      destination: '/services/ui-ux-design/',       permanent: true },
      { source: '/resources/category/blog/saas/',           destination: '/solutions/mvp-to-platform/',   permanent: true },
      { source: '/resources/category/blog/it-management/',  destination: '/services/internal-tools/',     permanent: true },

      // WordPress author archives. The new site has no per-author feed, and the
      // index carries the same posts, so that is the honest destination.
      { source: '/author/:name',  destination: '/insights/', permanent: true },

      // ── Email marketing slug change ────────────────────────────────
      // The live WordPress page is /solutions/email-marketing and that URL is
      // already out in sent outreach email. The rebuilt page lives under the
      // -automation slug, so the old link has to keep resolving.
      { source: '/solutions/email-marketing',  destination: '/solutions/email-marketing-automation/', permanent: true },
      { source: '/solutions/email-marketing/', destination: '/solutions/email-marketing-automation/', permanent: true },

      // ── Legacy WordPress non-page surfaces ─────────────────────────
      // None of these appear in Search Console's Pages export — GSC only lists
      // indexable HTML — so the 131/131 sitemap replay never covered them. They
      // are live and crawled today, and every one 404s the moment the apex
      // stops being WordPress.

      // Yoast's sitemap index is what Google actually polls for this domain;
      // next-sitemap serves /sitemap.xml instead. The child sitemaps are listed
      // separately because Google fetches them by their own URLs, not only
      // through the index.
      { source: '/sitemap_index.xml',   destination: '/sitemap.xml', permanent: true },
      { source: '/post-sitemap.xml',    destination: '/sitemap.xml', permanent: true },
      { source: '/page-sitemap.xml',    destination: '/sitemap.xml', permanent: true },
      { source: '/category-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/author-sitemap.xml',  destination: '/sitemap.xml', permanent: true },

      // RSS. The new site publishes no feed, so /insights is the honest
      // destination — the same reasoning as the author archives above.
      { source: '/feed',           destination: '/insights/', permanent: true },
      { source: '/feed/',          destination: '/insights/', permanent: true },
      { source: '/comments/feed',  destination: '/insights/', permanent: true },
      { source: '/comments/feed/', destination: '/insights/', permanent: true },

      // Every image indexed in Google Images sits under this prefix, and
      // WordPress has moved to cms. Without this the whole image-search profile
      // 404s at cutover. Cross-host, so it must be an absolute destination.
      //
      // This is NOT the same thing as the apex entry in images.remotePatterns
      // above: that one lets the optimizer keep serving already-cached apex URLs
      // through the revalidate window, and is scheduled for removal. This one
      // preserves inbound image equity and stays.
      {
        source: '/wp-content/uploads/:path*',
        destination: 'https://cms.zasyasolutions.com/wp-content/uploads/:path*',
        permanent: true,
      },
    ])),
    ];
  },
};

export default nextConfig;
