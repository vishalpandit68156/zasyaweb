import { SERVICE_PILLARS } from '@/data';
import type { Service } from '@/data';
import { breadcrumbLd } from '@/lib/seo';

/**
 * JSON-LD for a service page: a Service and a BreadcrumbList. Nothing else.
 *
 * No FAQPage, on purpose (T-28784, the same call T-28777 made for industries).
 * Google stopped showing FAQ rich results for sites like this one, so the markup
 * earned nothing and duplicated the on-page Q&A, which stays: `FAQSection`
 * renders it as readable text. Kept in one pure function so a test can pin both
 * facts without rendering React.
 *
 * `provider` joins the root Organization node by @id rather than restating it —
 * an inline duplicate is a second entity as far as a crawler is concerned.
 */
export function serviceJsonLd(s: Service, slug: string): object[] {
  const url = `https://zasyasolutions.com/services/${slug}/`;
  const pillarTitle = SERVICE_PILLARS.find((p) => p.slug === s.pillar)?.title;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      ...(s.shortTitle ? { alternateName: s.shortTitle } : {}),
      description: s.seoDesc,
      ...(pillarTitle ? { category: pillarTitle } : {}),
      areaServed: 'Worldwide',
      provider: { '@id': 'https://zasyasolutions.com/#organization' },
      url,
      ...(s.whatWeDeliver.length > 0
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${s.title} — what you get`,
              itemListElement: s.whatWeDeliver.map((item) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: item },
              })),
            },
          }
        : {}),
    },
    breadcrumbLd([
      { name: 'Services', url: 'https://zasyasolutions.com/services/' },
      { name: s.title, url },
    ]),
  ];
}
