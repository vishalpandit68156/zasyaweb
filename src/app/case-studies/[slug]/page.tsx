import { LIVE_SOLUTIONS, LIVE_SERVICES } from '@/data/livePages';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CASE_STUDIES, EUGENE } from '@/data';
import JsonLd from '@/components/JsonLd';
import CtaBlock from '@/components/CtaBlock';
import CaseStudyReference from '@/components/CaseStudyReference';
import { pageMeta, breadcrumbLd, NOT_FOUND_META } from '@/lib/seo';

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() { return CASE_STUDIES.map((study) => ({ slug: study.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  // An unknown slug renders notFound(); NOT_FOUND_META is what stops the 404
  // inheriting the root title and card as though it were a real page.
  if (!study) return NOT_FOUND_META;
  const title = study.seoTitle ?? study.title;
  const description = study.seoDesc ?? study.summary;
  const url = `https://zasyasolutions.com/case-studies/${slug}/`;
  // `seoTitle` used to end "| Zasya Solutions" and this set `absolute` so the
  // brand was not appended twice. The suffix is out of the data now — one
  // separator, appended in one place by the root template — so the plain form
  // is correct and `study.title` works as a fallback without special-casing.
  return pageMeta({ title, description, url });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) notFound();

  const related = (study.relatedCaseSlugs.length
    ? study.relatedCaseSlugs
        .map((item) => CASE_STUDIES.find((candidate) => candidate.slug === item))
        .filter((item): item is typeof CASE_STUDIES[number] => Boolean(item))
    : CASE_STUDIES.filter((item) => item.slug !== study.slug)
  ).slice(0, 3);

  const url = `https://zasyasolutions.com/case-studies/${slug}/`;

  // `about` and `mentions` name the services and solutions this build actually
  // used, from the same two fields the page now renders. It is the one place a
  // crawler can see that a case study and a service page describe one thing.
  const about = [
    ...study.servicesInvolved
      .map((s) => LIVE_SERVICES.find((x) => x.slug === s))
      .filter(Boolean)
      .map((s) => ({ '@type': 'Service', name: s!.title, url: `https://zasyasolutions.com/services/${s!.slug}/` })),
    ...study.relatedSolutions
      .map((s) => LIVE_SOLUTIONS.find((x) => x.slug === s))
      .filter(Boolean)
      .map((s) => ({ '@type': 'Service', name: s!.title, url: `https://zasyasolutions.com/solutions/${s!.slug}/` })),
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    description: study.summary,
    // @id-joined rather than restated inline: a duplicate Organization node is
    // a second entity as far as a crawler is concerned.
    author: { '@id': 'https://zasyasolutions.com/#organization' },
    publisher: { '@id': 'https://zasyasolutions.com/#organization' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(about.length > 0 ? { about } : {}),
    url,
  };

  // `breadcrumbLd`, not a second hand-rolled BreadcrumbList. The listing page
  // has always used the helper; this route wrote its own, so one trail shape
  // had two implementations that nothing kept in step.
  const breadcrumbSchema = breadcrumbLd([
    { name: 'Case studies', url: 'https://zasyasolutions.com/case-studies/' },
    { name: study.shortTitle, url },
  ]);

  // One video exists on this site and it belongs to one study. Matched by
  // EUGENE.caseHref so the path has a single source of truth.
  const ownsVideo = study.hasVideo && EUGENE.videoSrc && EUGENE.caseHref === `/case-studies/${slug}`;
  const videoSchema = ownsVideo
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: `${study.client} — client testimonial`,
        description: study.summary,
        contentUrl: `https://zasyasolutions.com${EUGENE.videoSrc}`,
        // Full datetime with timezone. The bare '2026-08-20' this replaced was
        // flagged by Search Console ("Invalid datetime value", "missing a
        // timezone"). Lives on EUGENE with the file it describes.
        uploadDate: EUGENE.videoUploadDate,
        duration: EUGENE.videoDuration,
        thumbnailUrl: `https://zasyasolutions.com${EUGENE.videoPoster}`,
      }
    : null;

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />
      {videoSchema && <JsonLd data={videoSchema} />}

      <CaseStudyReference study={study} related={related} />

      {/* The detail board's own closing words — case-*.dc.html:60. The default
          band asks where value is leaking, which is the question this page has
          just spent 2,000 words answering for somebody else. `cta` overrides it
          per study where one is written; every field still falls back. */}
      <CtaBlock
        heading={study.cta?.heading ?? study.heroCTA ?? 'Want this, for your operation?'}
        body={
          study.cta?.body ??
          'Bring us the workflow that is stuck. In 30 minutes we will tell you plainly which parts should connect — and what it takes to ship.'
        }
        primaryLabel={study.cta?.primaryLabel}
        primaryUrl={study.cta?.primaryUrl}
        secondaryLabel={study.cta?.secondaryLabel}
        secondaryUrl={study.cta?.secondaryUrl}
      />
    </>
  );
}
