/**
 * Legacy WordPress posts retired at cutover (2026-08-28 GSC audit).
 *
 * The 84 live posts produced 66 clicks in three months against 47,750
 * impressions, and the topics that carry those impressions — cheap-SEO
 * listicles, PHP tutorials, UX-law explainers — are not what Zasya sells any
 * more. They trained Google to send "affordable seo services" buyers. Eleven
 * posts that actually earn clicks are kept — they still resolve through the
 * `/resources/blog/:slug` wildcard and still appear on /insights; these 65 are
 * retired.
 *
 * ── Two consumers, one list ────────────────────────────────────────────────
 *
 * `next.config.ts` reads RETIRED_POSTS and turns each entry into 301s — the
 * legacy URL, its trailing-slash variant, and the same pair for
 * `/insights/<slug>`. `src/lib/wp.ts` reads RETIRED_SLUGS and drops these posts
 * out of the WordPress feed, which removes them from /insights, the detail
 * route, generateStaticParams and /server-sitemap.xml at once.
 *
 * They have to agree. A post hidden from the feed but not redirected 404s; a
 * post redirected but still in the feed renders a card that bounces the reader
 * straight off the page to a service page. Both halves come from this file so
 * neither can drift.
 *
 * Retiring also means *drafting the post in WordPress* — that is what stops the
 * CMS serving it directly. The site does not depend on that having happened.
 *
 * Keys are exact live permalinks, read from the WP REST API rather than
 * assumed: WordPress puts the post category in the path, so these sit under
 * three different prefixes, not one.
 */
export const RETIRED_POSTS: Record<string, string> = {

  // → /careers/
  '/resources/blog/how-culture-plays-its-role-in-influencing-businesses-vis-a-vis-it-industry':         '/careers/',
  '/resources/blog/prioritizing-employee-well-being-is-important-in-the-workplace':                     '/careers/',

  // → /foundation/
  '/resources/blog/the-era-of-covid-19-who-will-feed-stray-abandoned-animals':                          '/foundation/',

  // → /industries/ecommerce/
  '/resources/blog/boost-your-online-business-with-custom-e-commerce-solutions':                        '/industries/ecommerce/',
  '/resources/blog/custom-e-commerce-portals-development':                                              '/industries/ecommerce/',
  '/resources/blog/e-commerce-development-in-custom-php-using-laravel-framework':                       '/industries/ecommerce/',
  '/resources/blog/ecommerce-growth-strategy-the-power-of-core-functionality-ux-security':              '/industries/ecommerce/',

  // → /industries/startups-growing-teams/
  '/resources/blog/make-your-startup-business-grow-with-zasya-solutions':                               '/industries/startups-growing-teams/',
  '/resources/insights/the-future-is-now-shaping-tomorrows-fintech-with-strategic-financial-solutions': '/industries/startups-growing-teams/',

  // → /insights/
  '/resources/blog/how-the-coronavirus-covid-19-pandemic-is-affecting-small-businesses-marketers':      '/insights/',

  // → /services/ai-automation/
  '/resources/blog/digital-transformation-services-the-complete-guide-for-growing-businesses':          '/services/ai-automation/',
  '/resources/insights/agentic-ai-the-future-of-intelligent-automation':                                '/services/ai-automation/',
  '/resources/uncategorized/ai-agents-for-business':                                                    '/services/ai-automation/',
  '/resources/uncategorized/digital-transformation-it-services':                                        '/services/ai-automation/',

  // → /services/cloud-devops-reliability/
  '/resources/blog/devops-as-a-service-everything-you-need-to-know':                                    '/services/cloud-devops-reliability/',
  '/resources/blog/steps-to-enable-https-on-your-server':                                               '/services/cloud-devops-reliability/',
  '/resources/blog/the-importance-of-server-management-for-your-startup-business':                      '/services/cloud-devops-reliability/',
  '/resources/insights/what-is-cloud-migration-and-why-it-matters':                                     '/services/cloud-devops-reliability/',

  // → /services/mobile-app-development/
  '/resources/blog/5-benefits-of-hybrid-mobile-app-development':                                        '/services/mobile-app-development/',
  '/resources/blog/advantages-of-ionic-and-angularjs-over-native-apps':                                 '/services/mobile-app-development/',
  '/resources/blog/advantages-of-mobile-development-with-zasya-solution':                               '/services/mobile-app-development/',
  '/resources/blog/benefits-of-hiring-ionic-developers-for-your-startup':                               '/services/mobile-app-development/',
  '/resources/blog/create-better-business-opportunities-with-mobile-app-development':                   '/services/mobile-app-development/',
  '/resources/blog/how-to-make-mobile-apps':                                                            '/services/mobile-app-development/',
  '/resources/blog/ionic-mobile-app-development-and-its-advantages':                                    '/services/mobile-app-development/',
  '/resources/blog/level-up-your-business-with-innovative-mobile-application-designs':                  '/services/mobile-app-development/',
  '/resources/blog/the-role-of-blockchain-in-mobile-app-security':                                      '/services/mobile-app-development/',
  '/resources/blog/why-does-your-business-need-a-mobile-friendly-website':                              '/services/mobile-app-development/',

  // → /services/paid-ads-campaign-management/
  '/resources/blog/7-strategies-for-expanding-your-business-on-social-media':                           '/services/paid-ads-campaign-management/',
  '/resources/blog/cost-effective-digital-marketing-services-for-small-businesses':                     '/services/paid-ads-campaign-management/',
  '/resources/blog/utilizing-the-power-of-content-for-successful-digital-marketing':                    '/services/paid-ads-campaign-management/',

  // → /services/technical-seo/
  '/resources/blog/10-local-seo-tactics-for-your-business-website':                                     '/services/technical-seo/',
  '/resources/blog/15-affordable-seo-services-for-small-businesses':                                    '/services/technical-seo/',
  '/resources/blog/5-game-changing-seo-techniques-you-should-implement':                                '/services/technical-seo/',
  '/resources/blog/discover-the-secret-to-effective-internal-link-building':                            '/services/technical-seo/',
  '/resources/blog/does-seo-work-for-small-businesses':                                                 '/services/technical-seo/',
  '/resources/blog/google-search-console-tips-every-webmaster-should-know':                             '/services/technical-seo/',
  '/resources/blog/how-to-dominate-search-rankings-with-off-page-seo-strategies':                       '/services/technical-seo/',
  '/resources/blog/mistakes-small-business-owners-make-when-using-seo':                                 '/services/technical-seo/',
  '/resources/blog/on-page-seo-best-practices':                                                         '/services/technical-seo/',
  '/resources/blog/strategies-for-internal-linking-to-improve-seo':                                     '/services/technical-seo/',
  '/resources/blog/the-importance-of-seo-for-online-businesses':                                        '/services/technical-seo/',
  '/resources/blog/what-are-benefits-of-following-image-seo-optimization':                              '/services/technical-seo/',
  '/resources/blog/what-are-the-benefits-of-utilizing-meta-tags-for-seo':                               '/services/technical-seo/',
  '/resources/blog/what-is-geo-a-complete-guide-to-generative-engine-optimization':                     '/services/technical-seo/',
  '/resources/blog/why-seo-services-are-important-for-fashion-and-beauty-industry':                     '/services/technical-seo/',
  '/resources/uncategorized/how-does-optimizing-website-speed-contribute-to-seo-success':               '/services/technical-seo/',

  // → /services/ui-ux-design/
  '/resources/blog/5-important-facts-about-jakobs-law':                                                 '/services/ui-ux-design/',
  '/resources/blog/boost-your-websites-conversion-rate-with-hicks-law':                                 '/services/ui-ux-design/',
  '/resources/blog/the-influence-of-micro-interaction-on-web-development':                              '/services/ui-ux-design/',
  '/resources/insights/future-ready-ui-ux-design-services-for-businesses':                              '/services/ui-ux-design/',

  // → /services/web-development/
  '/resources/blog/9-reasons-of-importance-of-website-maintenance':                                     '/services/web-development/',
  '/resources/blog/advantages-of-hiring-a-software-development-company':                                '/services/web-development/',
  '/resources/blog/advantages-of-website-development-for-business-growth':                              '/services/web-development/',
  '/resources/blog/enhance-your-online-business-with-php-development-developers':                       '/services/web-development/',
  '/resources/blog/four-reasons-why-you-need-to-hire-a-professional-web-maintenance-agency':            '/services/web-development/',
  '/resources/blog/hire-a-software-developer-today-to-make-your-firm-grow':                             '/services/web-development/',
  '/resources/blog/how-to-choose-the-right-custom-software-development-company':                        '/services/web-development/',
  '/resources/blog/importance-of-using-custom-website-solutions-to-make-your-webpage-unique':           '/services/web-development/',
  '/resources/blog/importance-of-web-development-services':                                             '/services/web-development/',
  '/resources/blog/laravel-development-and-its-major-benefits':                                         '/services/web-development/',
  '/resources/blog/the-benefits-of-proactive-web-maintenance-services-for-your-online-business':        '/services/web-development/',
  '/resources/blog/the-four-benefits-of-laravel-development':                                           '/services/web-development/',
  '/resources/insights/understanding-the-importance-of-custom-website-development':                     '/services/web-development/',
  '/resources/insights/what-do-web-developers-do':                                                      '/services/web-development/',
};

/**
 * The same set keyed by slug, for the feed filter — `/insights/<slug>` carries
 * no category prefix, so the paths above cannot be matched against it directly.
 */
export const RETIRED_SLUGS: ReadonlySet<string> = new Set(
  Object.keys(RETIRED_POSTS).map((path) => path.split('/').filter(Boolean).pop() as string),
);
