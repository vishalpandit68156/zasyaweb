import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { CASE_STUDIES, EUGENE } from '@/data';
import { CaseCard, HairlineGrid, PageHero, Section, SectionHeader } from '@/components/v3';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import VideoTestimonial from '@/components/VideoTestimonial';

/**
 * /case-studies — ported from V4 `CaseStudies.dc.html`.
 *
 * The drawn grid is not portable: its ten cards are anonymised, and only six
 * distinct hrefs serve all ten — several point at the wrong page entirely (the
 * ecommerce operations card links to the email-growth page, the Shopify card
 * to the SaaS MVP page). The real CASE_STUDIES data drives the grid instead,
 * which is also why the count in the hero eyebrow is computed rather than
 * written: this page has been wrong about how many studies exist twice.
 *
 * ⚠️ The Eugene flagship band is gone, and this reverses what this docblock
 * used to argue. It was a dark section between the hero and the video — a
 * SectionHeader, the .v3-connection callout, a two-card chapter grid and the
 * four-layer built summary — none of which the artboard draws, and all of
 * which /ecosystem already renders from the same EUGENE_ECOSYSTEM record. Two
 * copies of one story is one chance for them to drift, and it cost this page
 * roughly 1,000px directly above the work people open it to see. The story
 * lives on /ecosystem now; his two studies lead the grid below, because
 * CASE_STUDIES already orders them first. Do not restore the band here — if
 * this page needs to point at the ecosystem argument, link to it.
 */

// `pageMeta`, not a bare object. Setting only `title`/`description` leaves the
// route inheriting the ROOT `openGraph` wholesale — its title, its description
// and `url: 'https://zasyasolutions.com/'` — so pasting this page into LinkedIn
// produced a card for the homepage. `doc/company-audit.md` §5a fixed exactly
// this on eleven company routes; the five catalog indexes were outside that
// pass and kept the defect.
export const metadata: Metadata = pageMeta({
  title: 'Case Studies — Real Work, Real Clients',
  description:
    'Systems we built and still run — including one owner whose logistics and ecommerce businesses hand work to each other, system to system, with no re-keying.',
  url: 'https://zasyasolutions.com/case-studies/',
});

/** Same device as /services and /solutions — the catalog said what it was in
 *  prose and in nothing a crawler reads. */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Case studies',
  url: 'https://zasyasolutions.com/case-studies/',
  description: metadata.description,
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: CASE_STUDIES.length,
    itemListElement: CASE_STUDIES.map((study, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://zasyasolutions.com/case-studies/${study.slug}/`,
      name: study.shortTitle ?? study.title,
    })),
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Case studies', url: 'https://zasyasolutions.com/case-studies/' }])} />

      <PageHero
        eyebrow={`${CASE_STUDIES.length} case studies`}
        dot={false}
        titleLines={['Real work,', 'long-term clients.']}
        accentFromLine={1}
        lede="Client stories, product proof, and testimonials from systems we've helped build, improve, and support across ecommerce, logistics, CRM, email automation, internal tools, and product development."
      />

      {/* ── The client video ────────────────────────────────────────────────
          V3 draws a static "0:00 / 1:52" scrubber over a mock player. The
          previous page copied that onto a real <video> that has its own
          controls, where it was simply a wrong readout that never moved. Gone;
          the element below is the actual video. */}
      <Section>
        {/* No SectionHeader. CaseStudies.dc.html:41-44 draws the eyebrow, the
            heading and the lede inside the right cell of the two-up, beside the
            player — not stacked above the band. Stacking them cost ~200px and
            read as two headings deep. `headingLevel={2}` because with no
            SectionHeader the heading below is this band's h2; at the default 3
            it would open an h1 → h3 gap. `eyebrow` is passed separately so the
            <video> can keep an aria-label that names Eugene. */}
        <VideoTestimonial
          videoSrc={EUGENE.videoSrc}
          eyebrow="Featured client testimonial"
          headingLevel={2}
          heading="A long-term client on collaboration, effort, and future ventures"
          copy="After an in-person working session in Thailand, Eugene shared this short message appreciating the team's effort and ongoing collaboration across logistics, ecommerce operations, mobile app work, and new product opportunities."
          quote={EUGENE.quote}
          quoter={`${EUGENE.name}, ${EUGENE.title}, ${EUGENE.company}`}
          ctaLabel="View the Trend Transport case study"
          ctaHref={EUGENE.caseHref ?? '/case-studies'}
          label="Eugene's client video testimonial"
        />
      </Section>

      {/* ── Everything else ─────────────────────────────────────────────── */}
      <Section tone="tint">
        <SectionHeader
          eyebrow="Selected work"
          title="Systems built, improved, and supported."
          titleMaxCh={26}
        />
        {/* All twelve, not a remainder. The two that used to be pulled out
            into the flagship band are back in the one grid, and CASE_STUDIES
            already orders them first. 12 % 3 === 0, so HairlineGrid stops
            injecting the two filler cells the ten-card version ended on. */}
        <HairlineGrid cols={3}>
          {CASE_STUDIES.map((study) => (
            <CaseCard
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              label={study.client}
              proof={study.hasVideo ? 'Client video testimonial' : study.proofLabel}
              title={study.shortTitle ?? study.title}
              summary={study.summary}
            />
          ))}
        </HairlineGrid>
      </Section>

      {/* CaseStudies.dc.html:138 writes this page its own closing words. It had
          been falling through to the footer's generic band, which asks about a
          leaking system — the wrong question directly under ten pieces of
          finished work. ⚠️ Registered in FooterCtaGate's OWN_CTA_EXACT. */}
      <CtaBlock
        heading="Your project could be next."
        body="Tell us what's stuck. We'll tell you plainly where the value is and what it takes to ship."
      />
    </>
  );
}
