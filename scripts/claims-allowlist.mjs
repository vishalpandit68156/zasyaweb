/**
 * T-28863: exact (page, token) pairs the crawl lets through. Nothing here is a
 * blanket rule: a new number on any page, in any surface (body, meta, og, alt,
 * aria-label, JSON-LD, llms.txt), is UNMAPPED until a pair is added by hand.
 *
 * OWNER_REVIEW: the agency-wedge counts with NO register row (the '11 brands, four
 * months' figure is unsourced). They stay live and flagged until Anil finds a
 * source or strips them. T-29175 removed every price and turnaround ($750, $500,
 * $2,400, '5 working days', '3 working days') from the /for pages, so the
 * priced rows that used to sit here are gone: a price coming back is UNMAPPED.
 *
 * ALLOWLIST kinds, all carried over from the T-28783 "trivial", "legal" and
 * "estimate" classes and now exact:
 *   count     a count or index of things on the page (list numbers, "6 services")
 *   estimate  a FAQ / process duration or range that is not a stated result
 *   legal     a clause number or address on a legal page
 * An allowlisted pair is still refused when the words around it state a result
 * ("cut from 40 hours to 4", "grew 3x"): see RESULT in claims-lib.mjs.
 */
// T-29233: the agency wedge's "11 DTC and wellness brands" / "four continuous months" rows are gone with the copy.
export const OWNER_REVIEW = new Set([]);

const ALLOW_ROWS = [
  // /
  ["/", "30 min", 'count'],
  ["/", "30 minutes", 'count'],
  // /about/
  ["/about/", "30 min", 'count'],
  ["/about/", "30 minutes", 'count'],
  // /case-studies/
  ["/case-studies/", "12", 'count'],
  ["/case-studies/", "30 min", 'count'],
  // /case-studies/agency-production-partnership/
  ["/case-studies/agency-production-partnership/", "30 min", 'count'],
  // /case-studies/deskchime-team-workflow-automation/
  ["/case-studies/deskchime-team-workflow-automation/", "30 min", 'count'],
  // /case-studies/dialoncloud-crm-dialer/
  ["/case-studies/dialoncloud-crm-dialer/", "30 min", 'count'],
  // /case-studies/folioripple-resume-portfolio/
  ["/case-studies/folioripple-resume-portfolio/", "30 min", 'count'],
  // /case-studies/gojiberry-klaviyo-automation/
  ["/case-studies/gojiberry-klaviyo-automation/", "30 min", 'count'],
  ["/case-studies/gojiberry-klaviyo-automation/", "30", 'count'],
  ["/case-studies/gojiberry-klaviyo-automation/", "90", 'count'],
  // /case-studies/iamvector-design-asset-platform/
  ["/case-studies/iamvector-design-asset-platform/", "30 min", 'count'],
  // /case-studies/id-assist-ai-content-workflow/
  ["/case-studies/id-assist-ai-content-workflow/", "30 min", 'count'],
  // /case-studies/importer-operations-platform/
  ["/case-studies/importer-operations-platform/", "30 min", 'count'],
  ["/case-studies/importer-operations-platform/", "30 minutes", 'count'],
  // /case-studies/kitcheck-platform-support/
  ["/case-studies/kitcheck-platform-support/", "30 min", 'count'],
  // /case-studies/myspacover-ecommerce-automation/
  ["/case-studies/myspacover-ecommerce-automation/", "30 min", 'count'],
  // /case-studies/the-beard-club-ecommerce-platform/
  ["/case-studies/the-beard-club-ecommerce-platform/", "30 min", 'count'],
  // /case-studies/trend-transport-logistics-automation/
  ["/case-studies/trend-transport-logistics-automation/", "30 min", 'count'],
  // /contact/
  ["/contact/", "$150k", 'legal'],
  ["/contact/", "$500k", 'legal'],
  ["/contact/", "$50k", 'legal'],
  ["/contact/", "102", 'legal'],
  ["/contact/", "171009", 'legal'],
  ["/contact/", "30 minutes", 'count'],
  // /ecosystem/
  ["/ecosystem/", "30 min", 'count'],
  ["/ecosystem/", "30 minutes", 'count'],
  // /estimate/
  ["/estimate/", "30 min", 'count'],
  ["/estimate/", "30 minutes", 'count'],
  // /for/freight-operators/
  ["/for/freight-operators/", "12", '?'],
  // /for/freight-operators/leak-audit/
  ["/for/freight-operators/leak-audit/", "10", 'count'],
  ["/for/freight-operators/leak-audit/", "12", 'count'],
  // /for/shopify-brands/flow-coverage/
  ["/for/shopify-brands/flow-coverage/", "10", 'count'],
  ["/for/shopify-brands/flow-coverage/", "15", 'count'],
  // /how-we-work/
  ["/how-we-work/", "30 min", 'count'],
  ["/how-we-work/", "30 minutes", 'count'],
  // /industries/
  ["/industries/", "30 min", 'count'],
  // /industries/ecommerce/
  ["/industries/ecommerce/", "10", 'count'],
  ["/industries/ecommerce/", "2", 'count'],
  ["/industries/ecommerce/", "5", 'count'],
  // /industries/logistics/
  ["/industries/logistics/", "10", 'count'],
  ["/industries/logistics/", "5", 'count'],
  // /industries/startups-growing-teams/
  ["/industries/startups-growing-teams/", "30 min", 'count'],
  ["/industries/startups-growing-teams/", "30 minutes", 'count'],
  // /insights/
  ["/insights/", "24", 'count'],
  ["/insights/", "30 min", 'count'],
  ["/insights/", "4", 'count'],
  ["/insights/", "9", 'count'],
  // /email-marketing-agency/ (T-29171 / T-29190): the registered Gojiberry set, plus the restored lifecycle rows
  // the old /lifecycle-email/ carried (phase day windows, "30 days", and "5" in a Short's own title).
  ["/email-marketing-agency/", "13–21", 'estimate'],
  ["/email-marketing-agency/", "1–5", 'estimate'],
  ["/email-marketing-agency/", "22–30", 'estimate'],
  ["/email-marketing-agency/", "30 days", 'estimate'],
  ["/email-marketing-agency/", "5", 'count'],
  ["/email-marketing-agency/", "6–12", 'estimate'],
  // /privacy-policy/
  ["/privacy-policy/", "10", 'legal'],
  ["/privacy-policy/", "102", 'legal'],
  ["/privacy-policy/", "11", 'legal'],
  ["/privacy-policy/", "12", 'legal'],
  ["/privacy-policy/", "13", 'legal'],
  ["/privacy-policy/", "14", 'legal'],
  ["/privacy-policy/", "15", 'legal'],
  ["/privacy-policy/", "171009", 'legal'],
  // /products/
  ["/products/", "30 min", 'count'],
  ["/products/", "30 minutes", 'count'],
  // /products/deskchime/
  ["/products/deskchime/", "1", 'count'],
  ["/products/deskchime/", "30 min", 'count'],
  ["/products/deskchime/", "30 minutes", 'count'],
  // /products/dialoncloud/
  ["/products/dialoncloud/", "30 min", 'count'],
  ["/products/dialoncloud/", "30 minutes", 'count'],
  // /products/folioripple/
  ["/products/folioripple/", "30 min", 'count'],
  ["/products/folioripple/", "30 minutes", 'count'],
  // /products/iamvector/
  ["/products/iamvector/", "30 min", 'count'],
  ["/products/iamvector/", "30 minutes", 'count'],
  // /refund-policy/
  ["/refund-policy/", "10", 'legal'],
  ["/refund-policy/", "102", 'legal'],
  ["/refund-policy/", "11", 'legal'],
  ["/refund-policy/", "12", 'legal'],
  ["/refund-policy/", "15 days", 'legal'],
  ["/refund-policy/", "171009", 'legal'],
  // /services/
  ["/services/", "3", 'count'],
  ["/services/", "30 min", 'count'],
  ["/services/", "30 minutes", 'count'],
  ["/services/", "6", 'count'],
  // /services/ai-automation/
  ["/services/ai-automation/", "1", 'count'],
  ["/services/ai-automation/", "10", 'count'],
  ["/services/ai-automation/", "3", 'count'],
  ["/services/ai-automation/", "30 min", 'count'],
  ["/services/ai-automation/", "30 minutes", 'count'],
  // /services/api-integrations/
  ["/services/api-integrations/", "3", 'count'],
  ["/services/api-integrations/", "30 min", 'count'],
  // /services/application-modernization/
  ["/services/application-modernization/", "3", 'count'],
  ["/services/application-modernization/", "30 min", 'count'],
  ["/services/application-modernization/", "4–9 months", 'estimate'],
  ["/services/application-modernization/", "6–8 weeks", 'estimate'],
  // /services/business-process-automation/
  ["/services/business-process-automation/", "3", 'count'],
  ["/services/business-process-automation/", "30 min", 'count'],
  // /services/custom-software-development/
  ["/services/custom-software-development/", "10", 'count'],
  ["/services/custom-software-development/", "3", 'count'],
  ["/services/custom-software-development/", "30 min", 'count'],
  ["/services/custom-software-development/", "5", 'count'],
  // /services/devops-cloud/
  ["/services/devops-cloud/", "3", 'count'],
  ["/services/devops-cloud/", "30 min", 'count'],
  // /services/email-marketing-systems/
  ["/services/email-marketing-systems/", "3", 'count'],
  ["/services/email-marketing-systems/", "30 min", 'count'],
  // /services/graphic-design/
  ["/services/graphic-design/", "3", 'count'],
  ["/services/graphic-design/", "30 min", 'count'],
  // /services/growth-engineering-creative/
  ["/services/growth-engineering-creative/", "0", 'count'],
  ["/services/growth-engineering-creative/", "30 min", 'count'],
  ["/services/growth-engineering-creative/", "30 minutes", 'count'],
  ["/services/growth-engineering-creative/", "6", 'count'],
  // /services/internal-tools/
  ["/services/internal-tools/", "3", 'count'],
  ["/services/internal-tools/", "30 days", 'estimate'],
  ["/services/internal-tools/", "30 min", 'count'],
  ["/services/internal-tools/", "3–5 weeks", 'estimate'],
  ["/services/internal-tools/", "8–14 weeks", 'estimate'],
  // /services/mcp-server-development/
  ["/services/mcp-server-development/", "3", 'count'],
  ["/services/mcp-server-development/", "30 min", 'count'],
  // /services/mobile-app-development/
  ["/services/mobile-app-development/", "3", 'count'],
  ["/services/mobile-app-development/", "30 min", 'count'],
  // /services/paid-ads-campaign-management/
  ["/services/paid-ads-campaign-management/", "3", 'count'],
  ["/services/paid-ads-campaign-management/", "30 min", 'count'],
  // /services/performance-optimization/
  ["/services/performance-optimization/", "1", 'count'],
  ["/services/performance-optimization/", "3", 'count'],
  ["/services/performance-optimization/", "30 min", 'count'],
  // /services/rag-knowledge-systems/
  ["/services/rag-knowledge-systems/", "3", 'count'],
  ["/services/rag-knowledge-systems/", "30 min", 'count'],
  // /services/shopify-development/
  ["/services/shopify-development/", "3", 'count'],
  ["/services/shopify-development/", "30 min", 'count'],
  // /services/technical-seo/
  ["/services/technical-seo/", "3", 'count'],
  ["/services/technical-seo/", "30 min", 'count'],
  // /services/ui-ux-design/
  ["/services/ui-ux-design/", "3", 'count'],
  ["/services/ui-ux-design/", "30 min", 'count'],
  ["/services/ui-ux-design/", "4", 'count'],
  // /services/video-production/
  ["/services/video-production/", "2–3 weeks", 'estimate'],
  ["/services/video-production/", "3", 'count'],
  ["/services/video-production/", "30 min", 'count'],
  ["/services/video-production/", "60–90", 'estimate'],
  // /services/web-development/
  ["/services/web-development/", "3", 'count'],
  ["/services/web-development/", "30 min", 'count'],
  ["/services/web-development/", "30 minutes", 'count'],
  ["/services/web-development/", "9", 'count'],
  // /solutions/
  ["/solutions/", "30 min", 'count'],
  ["/solutions/", "30 minutes", 'count'],
  // /solutions/crm-lead-automation/
  ["/solutions/crm-lead-automation/", "30", 'count'],
  ["/solutions/crm-lead-automation/", "5", 'count'],
  ["/solutions/crm-lead-automation/", "60", 'count'],
  // /team/
  ["/team/", "30 min", 'count'],
  ["/team/", "30 minutes", 'count'],
  // /terms-and-conditions/
  ["/terms-and-conditions/", "10", 'legal'],
  ["/terms-and-conditions/", "102", 'legal'],
  ["/terms-and-conditions/", "11", 'legal'],
  ["/terms-and-conditions/", "12", 'legal'],
  ["/terms-and-conditions/", "13", 'legal'],
  ["/terms-and-conditions/", "14", 'legal'],
  ["/terms-and-conditions/", "15", 'legal'],
  ["/terms-and-conditions/", "16", 'legal'],
  ["/terms-and-conditions/", "17", 'legal'],
  ["/terms-and-conditions/", "171009", 'legal'],
  ["/terms-and-conditions/", "18", 'legal'],
  ["/terms-and-conditions/", "19", 'legal'],
  ["/terms-and-conditions/", "20", 'legal'],
  // T-29175: the "Monthly revenue" select on the lead forms. These are answer
  // options a visitor picks from, not claims. /for/* uses WedgeForm.
  ...[
    '/email-marketing-agency/',
    '/for/email-agencies/production-partnership/',
    '/for/freight-operators/leak-audit/',
    '/for/shopify-brands/first-three-flows/',
    '/for/shopify-brands/flow-coverage/',
    '/for/shopify-brands/integration-audit/',
  ].flatMap((page) => ['$25k', '$100k', '$500k'].map((tok) => [page, tok, 'form-option'])),
  // T-29461: the agency door. Each pair below has a row in
  // ../../zasya-strategy/00-claims-register.md (section E, T-29461 rows):
  //   50+ and 5   HRM ticket count of 27 Nov 2026
  //   18+         owner-attested, Anil 27 Nov 2026 (earlier work tracked outside HRM)
  //   2,000+ and "12 months"   HRM: 2,029 client email tickets, Dec 2025 to Nov 2026
  //   30 minutes  length of the DeskChime Discovery Call, Anil 28 Nov 2026 (was 20)
  // 1 / 2 / 3 are the numerals of the three steps under the form; the four client-count
  // bands are options in the optional "Retained ecommerce clients" select.
  ...['50+', '18+', '5', '2,000+', '12 months', '30 minutes'].map((tok) => ['/for/email-agencies/production-partnership/', tok, 'registered']),
  ...['1', '2', '3'].map((tok) => ['/for/email-agencies/production-partnership/', tok, 'count']),
  // T-29425: the same 30-minute booking link on the audit doors. Same source as the agency row
  // above: length of the DeskChime Discovery Call, Anil 28 Nov 2026.
  ...['/for/freight-operators/leak-audit/', '/for/shopify-brands/flow-coverage/', '/for/shopify-brands/first-three-flows/', '/for/shopify-brands/integration-audit/'].map((page) => [page, '30 minutes', 'registered']),
  ...['1\u20134', '5\u201310', '11\u201325', '26+', '26'].map((tok) => ['/for/email-agencies/production-partnership/', tok, 'form-option']),
];
export const ALLOWLIST = new Set(ALLOW_ROWS.map(([page, tok]) => page + '|' + tok));

/**
 * T-29171: non-numeric claims that need a register row. The crawl scans figures, so these are
 * checked by tests/emailAgencyPage.test.ts and listed here with their source.
 *   page /email-marketing-agency/ . "Enrolled in the Klaviyo Partner Program"
 *   source: Anil, 2026-11-24, Starter tier partner account, no referred clients.
 *   Text only. Never a badge or logo; never a tier, certification or referred-client claim.
 */
export const TEXT_CLAIMS = [
  {
    page: '/email-marketing-agency/',
    text: 'Enrolled in the Klaviyo Partner Program',
    source: 'Anil, 2026-11-24: Starter tier partner account, no referred clients',
  },
];
