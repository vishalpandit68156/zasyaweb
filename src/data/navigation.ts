import { CASE_STUDIES, INDUSTRIES, SERVICES, SERVICE_PILLARS } from '@/data';
import { LIVE_SOLUTIONS } from '@/data/livePages';

/**
 * Navigation, footer columns and the home-page band: one source (T-28776).
 *
 * The reading order is Build → Connect → Automate → Grow
 * (`zasya-strategy/positioning-2026-11.md` §3). The four layers (Experience,
 * Operations, Data, Growth) stay on `/ecosystem/` as the explainer; they are
 * not the nav.
 *
 * ⚠️ EVERY HREF HERE IS CANONICAL AND ENDS IN "/". `trailingSlash: true` makes
 * a bare `/about` a 308, and `MERGED_PAGES` entries 301. A nav that points at
 * either costs every visitor a redirect and tells crawlers the redirecting URL
 * is the real one. `tests/homeNav.test.ts` asserts both, and the crawl in the
 * task's acceptance test asserts a 200 for each one after a build.
 *
 * ⚠️ TITLES COME FROM THE RECORD A LINK OPENS (`svc()` and friends), never from
 * a label typed here. Same defect AGENTS.md describes: a visitor clicks one word
 * and lands on another. Only links with no record (the ecosystem page, Zasya
 * Media) carry their own words.
 *
 * Plain TypeScript, no JSX, so the node test runner can import it.
 */

export interface NavItem {
  href: string;
  title: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  /** The group's own page. A canonical page, never a fragment. */
  href: string;
  /** The group is active when the current path is any of these, or below one. */
  activePaths: string[];
  items?: NavItem[];
  footerLinks?: NavItem[];
}

/** The two verticals the home page and footer lead with, in order. */
export const HOME_VERTICAL_SLUGS = ['logistics', 'ecommerce'] as const;

export const ZASYA_MEDIA_URL = 'https://zasyamedia.com';

function svc(slug: string, title?: string): NavItem {
  // `/services/<slug>/` is a service or, for ai-automation, a pillar page.
  const s = SERVICES.find((x) => x.slug === slug) ?? SERVICE_PILLARS.find((x) => x.slug === slug);
  if (!s) throw new Error(`navigation: no service or pillar "${slug}"`);
  return { href: `/services/${slug}/`, title: title ?? s.shortTitle ?? s.title };
}

function industry(slug: string): NavItem {
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) throw new Error(`navigation: no industry "${slug}"`);
  return { href: `/industries/${slug}/`, title: i.name };
}

const ECOSYSTEM_ITEM: NavItem = {
  href: '/ecosystem/',
  title: 'The ecosystem model',
  description: 'how the four layers connect',
};

const DIALONCLOUD_ITEM: NavItem = {
  href: '/products/dialoncloud/',
  title: 'DialOnCloud',
  description: 'Campaigns across email, SMS and calls',
};

const ZASYA_MEDIA_ITEM: NavItem = {
  href: ZASYA_MEDIA_URL,
  title: 'Zasya Media',
  description: 'Creative, video, design and ads',
  external: true,
};

const LIFECYCLE_EMAIL_ITEM: NavItem = { href: '/email-marketing-agency/', title: 'Email marketing agency', description: 'Klaviyo email that runs on your store data' };

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'build',
    label: 'Build',
    href: '/services/custom-software-development/',
    activePaths: [
      '/services/custom-software-development',
      '/services/web-development',
      '/services/mobile-app-development',
      '/services/internal-tools',
      '/services/shopify-development',
      '/services/application-modernization',
    ],
    items: [
      svc('custom-software-development'),
      svc('web-development'),
      svc('mobile-app-development'),
      svc('internal-tools'),
      svc('shopify-development'),
      svc('application-modernization'),
    ],
    footerLinks: [{ href: '/services/', title: 'All services →' }],
  },
  {
    id: 'connect',
    label: 'Connect',
    href: '/services/api-integrations/',
    activePaths: ['/services/api-integrations', '/ecosystem'],
    items: [svc('api-integrations'), ECOSYSTEM_ITEM],
  },
  {
    id: 'automate',
    label: 'Automate',
    href: '/services/ai-automation/',
    activePaths: [
      '/services/ai-automation',
      '/services/business-process-automation',
      '/services/rag-knowledge-systems',
      '/services/mcp-server-development',
    ],
    items: [
      svc('ai-automation'),
      svc('business-process-automation'),
      svc('rag-knowledge-systems'),
      svc('mcp-server-development'),
    ],
  },
  {
    id: 'grow',
    label: 'Grow',
    href: '/email-marketing-agency/',
    activePaths: ['/email-marketing-agency', '/services/email-marketing-systems', '/products/dialoncloud'],
    items: [LIFECYCLE_EMAIL_ITEM, DIALONCLOUD_ITEM, ZASYA_MEDIA_ITEM],
  },
  // The two markets we go deep in. Flat links, no dropdown. NOT the `/for/*`
  // wedge pages: those are share-only and nothing in the nav may point at one.
  { id: 'logistics', label: 'Logistics', href: '/industries/logistics/', activePaths: ['/industries/logistics'] },
  { id: 'ecommerce', label: 'Ecommerce', href: '/industries/ecommerce/', activePaths: ['/industries/ecommerce'] },
  {
    id: 'work',
    label: 'Work',
    href: '/case-studies/',
    activePaths: ['/case-studies', '/products', '/industries'],
    items: [
      { href: '/case-studies/', title: 'Case studies', description: 'Systems we built and still run' },
      { href: '/products/', title: 'Products', description: 'What we run our own company on' },
      { href: '/industries/', title: 'Industries', description: 'Where we go deep' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    href: '/about/',
    activePaths: ['/about', '/team', '/how-we-work', '/careers', '/insights', '/foundation', '/contact'],
    items: [
      { href: '/about/', title: 'About' },
      { href: '/team/', title: 'Team' },
      { href: '/how-we-work/', title: 'How we work' },
      { href: '/careers/', title: 'Careers' },
      { href: '/insights/', title: 'Insights', description: 'Articles & engineering notes' },
      { href: '/foundation/', title: 'Foundation', description: 'Skills, time and profit, given back' },
      { href: '/contact/', title: 'Contact' },
    ],
  },
];

/* ── Footer ─────────────────────────────────────────────────────────────── */

export interface FooterColumnData {
  id: string;
  heading: string;
  /** The column heading's own page, where it has one. */
  href?: string;
  links: NavItem[];
}

/**
 * The four step columns carry every live service, so nothing that used to be
 * one click from the footer is orphaned. Merged services are skipped by
 * construction: each slug below is a canonical page.
 */
export const FOOTER_STEP_COLUMNS: FooterColumnData[] = [
  {
    id: 'build',
    heading: 'Build',
    href: '/services/custom-software-development/',
    links: [
      svc('custom-software-development'),
      svc('web-development'),
      svc('mobile-app-development'),
      svc('internal-tools'),
      svc('shopify-development'),
      svc('ui-ux-design'),
      svc('application-modernization'),
      svc('devops-cloud'),
      svc('performance-optimization'),
      { href: '/services/', title: 'All services →' },
    ],
  },
  {
    id: 'connect',
    heading: 'Connect',
    href: '/services/api-integrations/',
    links: [svc('api-integrations'), industry('logistics'), ECOSYSTEM_ITEM],
  },
  {
    id: 'automate',
    heading: 'Automate',
    href: '/services/ai-automation/',
    links: [
      svc('ai-automation'),
      svc('business-process-automation'),
      svc('rag-knowledge-systems'),
      svc('mcp-server-development'),
    ],
  },
  {
    id: 'grow',
    heading: 'Grow',
    href: '/email-marketing-agency/',
    links: [
      { href: '/email-marketing-agency/', title: 'Email marketing agency' },
      svc('email-marketing-systems'),
      DIALONCLOUD_ITEM,
      svc('technical-seo'),
      svc('video-production'),
      svc('graphic-design'),
      svc('paid-ads-campaign-management'),
      { ...ZASYA_MEDIA_ITEM, description: undefined },
    ],
  },
];

/** The band under the four step columns: company, and the indexes beneath. */
export const FOOTER_MORE_COLUMNS: FooterColumnData[] = [
  {
    id: 'company',
    heading: 'Company',
    links: [
      { href: '/about/', title: 'About' },
      { href: '/team/', title: 'Team' },
      { href: '/careers/', title: 'Careers' },
      { href: '/how-we-work/', title: 'How we work' },
      { href: '/contact/', title: 'Contact' },
      { href: '/foundation/', title: 'Foundation' },
    ],
  },
  {
    id: 'explore',
    heading: 'Explore',
    links: [
      { href: '/case-studies/', title: 'Case studies' },
      { href: '/products/', title: 'Products' },
      { href: '/insights/', title: 'Insights' },
      { href: '/estimate/', title: 'Estimate a project' },
    ],
  },
  {
    id: 'industries',
    heading: 'Industries',
    href: '/industries/',
    // Logistics first, then ecommerce; no startups page (positioning §2, §10 decision 5).
    links: HOME_VERTICAL_SLUGS.map((slug) => industry(slug)),
  },
  {
    id: 'solutions',
    heading: 'Solutions',
    href: '/solutions/',
    links: LIVE_SOLUTIONS.map((s) => ({ href: `/solutions/${s.slug}/`, title: s.shortTitle })),
  },
];

/** The legal links under the footer. */
export const FOOTER_LEGAL: NavItem[] = [
  { href: '/privacy-policy/', title: 'Privacy' },
  { href: '/terms-and-conditions/', title: 'Terms' },
  { href: '/refund-policy/', title: 'Refunds' },
];

/* ── Home band ──────────────────────────────────────────────────────────── */

export interface HomeStep {
  id: 'build' | 'connect' | 'automate' | 'grow';
  n: string;
  name: string;
  copy: string;
  /** The one proof: a case study, linked by its canonical URL. */
  proof: { slug: string; line: string };
  /** The step's canonical page, then any further canonical pages it names. */
  page: NavItem;
  more: NavItem[];
}

/**
 * Proof is one case study per step, none repeated. Gojiberry is not used for
 * Grow: its name is unpermitted outside `/case-studies` (positioning §10,
 * decision 6). The Beard Club's Klaviyo event pipeline is the named Grow proof
 * in positioning §3.
 */
export const HOME_STEPS: HomeStep[] = [
  {
    id: 'build',
    n: '01',
    name: 'Build',
    copy: 'Software that fits how your business runs: custom software, web and mobile apps, internal tools, and Shopify stores and custom apps.',
    proof: { slug: 'trend-transport-logistics-automation', line: 'Trend Transport: a custom TMS and dispatch system for a regional 3PL' },
    page: svc('custom-software-development'),
    more: [svc('shopify-development')],
  },
  {
    id: 'connect',
    n: '02',
    name: 'Connect',
    copy: 'Your systems become one connected system: ERP, WMS and TMS, carriers, ecommerce and CRM joined through APIs and EDI, so data moves once instead of being re-keyed.',
    proof: { slug: 'myspacover-ecommerce-automation', line: 'MySpaCover: fulfillment handed straight to a freight business, system to system' },
    page: svc('api-integrations'),
    more: [ECOSYSTEM_ITEM],
  },
  {
    id: 'automate',
    n: '03',
    name: 'Automate',
    copy: 'Workflows that stop being manual, with AI only where it removes friction. Bring your own AI: we connect it to your systems, with rules, approvals and reporting around it.',
    proof: { slug: 'importer-operations-platform', line: 'A US importer: marketplace orders and shipping labels, synced automatically' },
    page: svc('ai-automation'),
    more: [svc('mcp-server-development')],
  },
  {
    id: 'grow',
    n: '04',
    name: 'Grow',
    copy: 'Taking it to the right people: lifecycle email on your own data, DialOnCloud for campaigns across email, SMS and calls that works with the AI you already use, and creative to go with it.',
    proof: { slug: 'the-beard-club-ecommerce-platform', line: 'The Beard Club: a Klaviyo event pipeline on a multi-year Shopify platform' },
    page: LIFECYCLE_EMAIL_ITEM,
    more: [DIALONCLOUD_ITEM],
  },
];

export const HOME_CREATIVE = {
  title: 'Creative & ads by Zasya Media',
  body: 'Video, design and ads, produced by the division of Zasya Solutions that does it for a living.',
  link: { href: ZASYA_MEDIA_URL, title: 'Visit Zasya Media', external: true },
};

/** Throws if a home step names a case study that does not exist. */
export function homeStepCase(step: HomeStep) {
  const study = CASE_STUDIES.find((c) => c.slug === step.proof.slug);
  if (!study) throw new Error(`home step ${step.id}: no case study "${step.proof.slug}"`);
  return study;
}
