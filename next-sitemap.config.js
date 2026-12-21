/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://zasyasolutions.com',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  trailingSlash: true,
  sitemapSize: 5000,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
    ],
    additionalSitemaps: [],
  },
  transform: async (config, path) => {
    const priorityMap = {
      '/':              1.0,
      '/solutions':     0.9,
      '/services':      0.9,
      '/case-studies':  0.8,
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
    };
    const base = path.replace(/\/$/, '');
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorityMap[base] ?? config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
