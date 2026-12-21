import { SOLUTIONS, SERVICES, SERVICE_PILLARS, INDUSTRIES, PRODUCTS, CASE_STUDIES } from '@/data';
import { WEDGES } from '@/data/wedges';
import { getAllInsights } from './insights';

/**
 * Labels for the breadcrumb trail, resolved once on the server.
 *
 * ── Why a map and not a prettifier ──────────────────────────────────────────
 *
 * `Breadcrumbs` runs on the client, because a trail needs the pathname and a
 * server component cannot read one. It must not import `src/data/index.ts` to
 * do it — that file is 7,775 lines and every byte would ship to the browser.
 * So the server builds this map, which is a few dozen short strings, and hands
 * it over.
 *
 * The labels come from the records themselves rather than from de-slugifying
 * the URL. AGENTS.md: a label that renames the record it links to is a defect.
 * `ai-business-automation` prettifies to "Ai Business Automation", and
 * `myspacover-ecommerce-automation` to something no one has ever called it.
 *
 * A slug that is not in here gets no leaf crumb at all rather than a guessed
 * one. The trail simply ends at the section, which is honest and still useful.
 *
 * ── Why this is async ───────────────────────────────────────────────────────
 *
 * Insight titles are the one set that is not a static import: the corpus is the
 * local INSIGHTS merged with the WordPress feed. Without them `/insights/<slug>`
 * ended at "Insights" while its own BreadcrumbList JSON-LD declared three
 * levels including the article — the visible trail and the structured data
 * describing that same trail disagreed, which is the exact defect the note
 * above about `title` vs `shortTitle` exists to prevent.
 *
 * The cost is one `getAllInsights()` call per render of the root layout, plus
 * the titles themselves in every page's payload — measured at ~3 KB on a 61 KB
 * page with a 29-article corpus, and it grows with the corpus. Worth watching
 * if the corpus reaches the hundreds; not worth optimizing at this size. It is
 * the same cached fetch `/insights` already makes (3.5-day data cache, one
 * upstream request per window), it is build-time for every prerendered route,
 * and `fetchWordPressPosts()` returns [] on any failure — so a WordPress outage
 * costs the leaf crumb on article pages and nothing else.
 */
export type CrumbLabels = Record<string, string>;

/** Section roots. These are page names, not record names, so they are literal. */
const SECTIONS: CrumbLabels = {
  about: 'About',
  careers: 'Careers',
  'case-studies': 'Case Studies',
  contact: 'Contact',
  ecosystem: 'Ecosystem',
  estimate: 'Estimate',
  foundation: 'Foundation',
  'how-we-work': 'How We Work',
  industries: 'Industries',
  insights: 'Insights',
  /* Top level, with no Solutions parent — which is exactly what
     `lp-lifecycle-email.dc.html` draws (`current="Lifecycle email"`), and the
     difference from `solutions/email-marketing-automation` is the point: they
     are two pages, not one page reached two ways. */
  'email-marketing-agency': 'Email marketing agency',
  'privacy-policy': 'Privacy Policy',
  products: 'Products',
  'refund-policy': 'Refund Policy',
  services: 'Services',
  solutions: 'Solutions',
  team: 'Team',
  'terms-and-conditions': 'Terms and Conditions',
};

export async function buildCrumbLabels(): Promise<CrumbLabels> {
  const labels: CrumbLabels = { ...SECTIONS };
  // `shortTitle`, not `title` — the two other places that name a solution page
  // both use it: the /solutions card the visitor just clicked, and this page's
  // own BreadcrumbList JSON-LD (solutions/[slug]/page.tsx). Using `title` here
  // meant the visible trail renamed the card that led to it, and contradicted
  // the structured data describing that same trail. Solutions are the only
  // section where the two fields differ; products, industries, services and
  // insights already agree with their JSON-LD.
  for (const w of WEDGES) labels[`for/${w.audience}/${w.offer}`] = w.crumb;
  for (const s of SOLUTIONS) labels[`solutions/${s.slug}`] = s.shortTitle;
  for (const s of SERVICES) labels[`services/${s.slug}`] = s.title;
  for (const p of SERVICE_PILLARS) labels[`services/${p.slug}`] = p.title;
  for (const i of INDUSTRIES) labels[`industries/${i.slug}`] = i.name;
  for (const p of PRODUCTS) labels[`products/${p.slug}`] = p.name;
  for (const c of CASE_STUDIES) labels[`case-studies/${c.slug}`] = c.title;
  // Article titles run long; `.v3-crumb-leaf` already caps the crumb at 46ch
  // and ellipsises it, keeping the full string in the DOM for assistive tech
  // and crawlers. So the record's own title goes in whole — no second, shorter
  // title to author and keep in sync.
  for (const i of await getAllInsights()) labels[`insights/${i.slug}`] = i.title;
  return labels;
}
