import type { Industry } from '@/data';
import { breadcrumbLd } from '@/lib/seo';

/**
 * JSON-LD for an industry page: a Service and a BreadcrumbList. Nothing else.
 *
 * No FAQPage, on purpose (T-28777). Google stopped showing FAQ rich results for
 * sites like this one, so the markup earned nothing and duplicated the on-page
 * Q&A, which stays: `FAQSection` renders it as readable text. Kept in one pure
 * function so a test can pin both facts without rendering React.
 */
export function industryJsonLd(ind: Industry, slug: string): object[] {
  const url = `https://zasyasolutions.com/industries/${slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: ind.h1 ? `${ind.h1.lead} ${ind.h1.accent.replace(/\.$/, '')} — Zasya Solutions` : `${ind.name} Engineering — Zasya Solutions`,
      description: ind.seoDesc,
      provider: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
      url,
    },
    breadcrumbLd([
      { name: 'Industries', url: 'https://zasyasolutions.com/industries/' },
      { name: ind.name, url },
    ]),
  ];
}
