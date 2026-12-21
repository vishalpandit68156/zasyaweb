import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { Button, FamilyArtwork, GridCellLink, HairlineCell, HairlineGrid, PageHero, Section, SectionHeader } from '@/components/v3';
import { CASE_STUDIES } from '@/data';
import {
  ABOUT_BRANDS,
  ABOUT_DESCRIPTION,
  ABOUT_HOW,
  ABOUT_PHILOSOPHY,
  ABOUT_PROOF,
  ABOUT_TEAM,
  ABOUT_TITLE,
} from '@/data/about';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /about — the group story (T-28796). One group, three brands, under
 * "technology is the medium, not the point". All copy lives in `@/data/about`
 * so a test can read it; the claims rules are stated there.
 *
 * ⚠️ NO ORGANIZATION JSON-LD HERE. The root layout declares the one
 * Organization node (`#organization`); this page used to declare a second
 * (typed Organization + ProfessionalService) and the audit counted /about/ as
 * declaring it three times. `AboutPage.mainEntity` points at the root node by
 * `@id` instead of restating it. `tests/aboutPage.test.ts` pins the count at one
 * in the built HTML.
 */

export const metadata: Metadata = pageMeta(
  {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: 'https://zasyasolutions.com/about/',
  },
  // The brand is the subject of this title, not its signature.
  true,
);

const aboutPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: ABOUT_TITLE,
  url: 'https://zasyasolutions.com/about/',
  mainEntity: { '@id': 'https://zasyasolutions.com/#organization' },
};

const breadcrumbSchema = breadcrumbLd([{ name: 'About', url: 'https://zasyasolutions.com/about/' }]);

const proofStudies = ABOUT_PROOF.studies.map((s) => ({
  ...s,
  study: CASE_STUDIES.find((c) => c.slug === s.slug)!,
}));

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={ABOUT_PHILOSOPHY.eyebrow}
        titleLines={['Technology is the medium,', 'not the point.']}
        accentFromLine={1}
        lede={ABOUT_PHILOSOPHY.lede}
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href={ABOUT_TEAM.href} variant="ghost" arrow={false}>
              {ABOUT_TEAM.linkLabel}
            </Button>
          </>
        }
      />

      <Section>
        <SectionHeader eyebrow="Our approach" title="We simplify, so you can decide." titleMaxCh={24} />
        <HairlineGrid cols={3}>
          {ABOUT_PHILOSOPHY.points.map((pt, i) => (
            <HairlineCell key={pt.title}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{pt.title}</h3>
              <p className="v3-cell-body v3-cell-body--prose">{ABOUT_PHILOSOPHY.body[i]}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      <Section tone="tint">
        <div className="v3-splitcols">
          <SectionHeader
            eyebrow="One group, three brands"
            title="One root. Three ways it comes back out."
            lede="Zasya Solutions builds and connects. Zasya Media helps you grow. Zasya Foundation gives back."
            titleMaxCh={24}
            ledeMaxCh={56}
          />
          <div className="v3-artpanel">
            <FamilyArtwork />
          </div>
        </div>
        <HairlineGrid cols={3} className="v3-family-grid">
          {ABOUT_BRANDS.map((brand) => (
            <HairlineCell key={brand.title}>
              <span className="v3-cell-kicker">{brand.kicker}</span>
              <h3 className="v3-cell-title">{brand.title}</h3>
              <p className="v3-cell-body v3-cell-body--prose"><strong>{brand.role}</strong></p>
              <p className="v3-cell-body v3-cell-body--prose">{brand.body}</p>
              <div className="v3-hero-actions v3-foundation-actions">
                <Button
                  href={brand.href}
                  variant="out"
                  arrow={brand.href.startsWith('http') ? '↗' : '→'}
                >
                  {brand.linkLabel}
                </Button>
                {brand.externalHref && (
                  <Button href={brand.externalHref} variant="out" arrow="↗">
                    {brand.externalLabel}
                  </Button>
                )}
              </div>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      <Section>
        <SectionHeader eyebrow={ABOUT_HOW.eyebrow} title={ABOUT_HOW.title} lede={ABOUT_HOW.body} titleMaxCh={24} ledeMaxCh={64} />
        <div className="v3-hero-actions v3-foundation-actions">
          <Button href={ABOUT_HOW.href} variant="out">
            {ABOUT_HOW.linkLabel}
          </Button>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader eyebrow={ABOUT_TEAM.eyebrow} title={ABOUT_TEAM.title} lede={ABOUT_TEAM.body} titleMaxCh={26} ledeMaxCh={64} />
        <div className="v3-hero-actions v3-foundation-actions">
          <Button href={ABOUT_TEAM.href} variant="out">
            {ABOUT_TEAM.linkLabel}
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow={ABOUT_PROOF.eyebrow} title={ABOUT_PROOF.title} lede={ABOUT_PROOF.body} titleMaxCh={26} ledeMaxCh={64} />
        <HairlineGrid cols={3}>
          {proofStudies.map(({ href, study }) => (
            <GridCellLink
              key={href}
              href={href}
              kicker={study.tag}
              title={study.shortTitle}
              body={study.proofLabel}
              bodyCut="prose"
              detail
              detailLabel="Read the case study"
            />
          ))}
        </HairlineGrid>
        <div className="v3-hero-actions v3-foundation-actions">
          <Button href={ABOUT_PROOF.allHref} variant="out">
            {ABOUT_PROOF.allLabel}
          </Button>
        </div>
      </Section>

    </>
  );
}
