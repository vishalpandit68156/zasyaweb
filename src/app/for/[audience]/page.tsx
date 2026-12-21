import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { WEDGES, primaryOfferFor } from '@/data/wedges';
import { NOT_FOUND_META } from '@/lib/seo';

/**
 * `/for/<audience>` with no offer → that audience's primary offer.
 *
 * WHY IT EXISTS. The audience segment is the stable half of the URL — that is
 * the whole reason the scheme puts it first (see `src/data/wedges.ts`). Someone
 * who trims the last segment out of a link, or a colleague forwarded the URL
 * with the offer lopped off, should land on the door rather than a 404.
 *
 * WHICH OFFER WINS. The first entry for that audience in WEDGES, so array
 * ordering is the ranking. It matters once Shopify brands has both the Flow
 * Coverage Teardown and the First Three Flows Build: the bare URL sends people
 * to whichever is listed first, and that is a deliberate ordering decision
 * rather than an accident of which was written first.
 *
 * NOT A next.config REDIRECT. The destination depends on the WEDGES array, and
 * duplicating that mapping into next.config.ts would be a second source of
 * truth that silently rots when an offer is renamed.
 */

interface Props {
  params: Promise<{ audience: string }>;
}

export async function generateStaticParams() {
  return [...new Set(WEDGES.map((wedge) => wedge.audience))].map((audience) => ({ audience }));
}

/**
 * This route was the only page on the site with no metadata export.
 *
 * It redirects, so nothing here is ever painted — but a crawler that follows the
 * link before the redirect resolves, and any tool that reads the head without
 * executing one, sees whatever the root layout left behind. Pointing the
 * canonical at the destination costs one export and removes the only way this
 * URL could compete with the page it exists to send people to.
 *
 * `robots: noindex` because the sitemap already drops it (`transform` in
 * next-sitemap.config.js) and the two should agree rather than merely not
 * contradict.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { audience } = await params;
  const wedge = primaryOfferFor(audience);
  // An unknown audience renders notFound() below, so this branch is a 404.
  if (!wedge) return NOT_FOUND_META;
  const target = `https://zasyasolutions.com/for/${wedge.audience}/${wedge.offer}/`;
  return {
    title: wedge.seoTitle,
    description: wedge.seoDesc,
    alternates: { canonical: target },
    robots: { index: false, follow: true },
  };
}

export default async function AudienceIndex({ params }: Props) {
  const { audience } = await params;
  const wedge = primaryOfferFor(audience);
  if (!wedge) notFound();
  redirect(`/for/${wedge.audience}/${wedge.offer}/`);
}

export const dynamicParams = false;
