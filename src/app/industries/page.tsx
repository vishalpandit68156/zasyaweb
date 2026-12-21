import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import Link from 'next/link';
import { CASE_STUDIES, INDUSTRIES } from '@/data';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import { Button, HairlineCell, HairlineGrid, PageHero, Section, SectionHeader } from '@/components/v3';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /industries — V3's hero, then `Industries.dc.html`'s (V4) index, aside and
 * CTA. Layout from the artboard; every word in the cells from `INDUSTRIES` and
 * `CASE_STUDIES` (see `sectorProof`). The artboard's own H1, "Three industries.
 * Not a list of fifteen.", is not ported: it hardcodes the count this header
 * says must stay a data change.
 *
 * ⚠️ V3 lists five sectors — Ecommerce, Logistics, SaaS, Fintech, Edtech — and
 * says "Five industries we know cold". Three of them have no page, no data
 * record and no delivered work behind them. Porting it as designed would have
 * created three more dead links of exactly the kind the homepage already had
 * with /industries/saas and /industries/fintech.
 *
 * It is now THREE, not four: Real Estate was retired 2026-08-20 for having a
 * single unverifiable proof behind it. SaaS and Fintech are both answered by
 * `startups-growing-teams`, which is where the payments work actually lives.
 * See the note above INDUSTRIES in src/data/index.ts.
 *
 * The count is not asserted anywhere in the copy, so adding or removing a
 * sector is a data change and not a copy hunt. Keep it that way.
 */

// `pageMeta`, not a bare object. Setting only `title`/`description` leaves the
// route inheriting the ROOT `openGraph` wholesale — its title, its description
// and `url: 'https://zasyasolutions.com/'` — so pasting this page into LinkedIn
// produced a card for the homepage. `doc/company-audit.md` §5a fixed exactly
// this on eleven company routes; the five catalog indexes were outside that
// pass and kept the defect.
export const metadata: Metadata = pageMeta({
  title: 'Industries — Deep in Your Sector',
  description:
    'Ecommerce, logistics, and startups and growing teams — the integrations, data models and edge cases already built, because we have shipped them before.',
  url: 'https://zasyasolutions.com/industries/',
});

/** Same device as /services, /solutions and /case-studies. This page carried no
 *  structured data at all, so the three sectors were three links and nothing a
 *  crawler could read as a set. */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Industries',
  url: 'https://zasyasolutions.com/industries/',
  description: metadata.description,
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: INDUSTRIES.length,
    itemListElement: INDUSTRIES.map((ind, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://zasyasolutions.com/industries/${ind.slug}/`,
      name: ind.name,
    })),
  },
};

/**
 * The proof line under each sector, from the first of its `relatedCases`.
 *
 * `Industries.dc.html` draws one per cell and writes its own words for them —
 * and the startups cell's "Multi-tenant from the first release" exists in no
 * record, against a product (FolioRipple) that is not among that sector's
 * related cases at all. So the drawing's slot is kept and its words are not.
 *
 * `metricsAreCleared` decides the form, exactly as it does on the case-study
 * template (`CaseStudyReference.tsx`): cleared figures render as the accent
 * `StatPair`; anything else is a characterisation of the system, set at body
 * weight under "What the system does" rather than dressed as a result.
 */
function sectorProof(caseSlugs: string[]) {
  const study = CASE_STUDIES.find((c) => c.slug === caseSlugs[0]);
  if (!study || study.metrics.length === 0) return null;
  const pair = study.metrics.slice(0, 2);
  if (study.metricsAreCleared) {
    // The figures are registered on the case-study page only; here they are
    // described, with a link, so this page carries no number of its own.
    return (
      <div className="v3-ind-proof">
        <p className="v3-ind-proof-label">What the system does</p>
        <p className="v3-ind-proof-body">
          Klaviyo lifecycle flows that drive real email revenue.{' '}
          <Link href={`/case-studies/${study.slug}/`}>Read the {study.client} case study →</Link>
        </p>
      </div>
    );
  }
  return (
    <div className="v3-ind-proof">
      <p className="v3-ind-proof-label">What the system does</p>
      <p className="v3-ind-proof-body">
        {pair.map((m) => `${m.v} ${m.l.toLowerCase()}.`).join(' ')}
      </p>
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Industries', url: 'https://zasyasolutions.com/industries/' }])} />

      <PageHero
        titleLines={['Deep in your industry', 'not just your stack.']}
        accentFromLine={1}
        lede="Industries we know cold, with the patterns, integrations, and edge cases already built — so value lands faster."
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href="/solutions" variant="ghost" arrow={false}>
              See solutions
            </Button>
          </>
        }
      />

      <Section>
        <SectionHeader
          eyebrow="Where the work concentrates"
          title="Sector knowledge that shortens the build."
          lede="Not a list of verticals we would take work in. These are the three where the integrations, data models and edge cases are already written."
          titleMaxCh={26}
          ledeMaxCh={64}
        />

        {/* Industries.dc.html's index: one cell per sector, in the case-card
            shape — name, the line that says why us, what we build, the proof
            and the way in. It replaced a list of rows that carried the name and
            one sentence, which left the page at 130 words: the 2026-09 SEO
            audit's "low content" flag. */}
        <HairlineGrid cols={3}>
          {INDUSTRIES.map((industry) => (
            <HairlineCell key={industry.slug} className="v3-case v3-ind">
              <h3 className="v3-ind-name">
                <Link href={`/industries/${industry.slug}`}>{industry.name}</Link>
              </h3>
              <p className="v3-ind-note">{industry.heroNote}</p>
              <p className="v3-case-desc">{industry.desc}</p>
              {sectorProof(industry.relatedCases)}
              {/* Not a second link: the name covers the cell. See CaseCard. */}
              <span aria-hidden="true" className="v3-case-more">
                {`THE ${industry.name.toUpperCase()} WORK →`}
              </span>
            </HairlineCell>
          ))}
        </HairlineGrid>

        {/* Industries.dc.html:78. The positioning brief's own argument —
            `12-positioning-and-site-direction.md`: automation is a solution,
            not an industry — said where a visitor from an unlisted sector
            decides whether to leave. No claim in it, so no register row. */}
        <div className="v3-ind-aside">
          <p className="v3-ind-aside-title">Automation isn&rsquo;t an industry.</p>
          <p className="v3-ind-aside-body">
            Reconciliation, ops and AI workflow work sits inside these sectors and on
            the <Link href="/solutions">solution pages</Link>, because what those buyers
            share is a stack that doesn&rsquo;t reconcile, not a market they sell into. If
            your sector isn&rsquo;t here, the same approach still applies; we just won&rsquo;t
            pretend to sector expertise we haven&rsquo;t earned.
          </p>
        </div>
      </Section>

      {/* ⚠️ `/industries` is registered in FooterCtaGate's OWN_CTA_EXACT, or
          this band and the footer's generic one stack on the same green. */}
      <CtaBlock
        heading="Your sector, or close enough to it?"
        body="Tell us how the work actually flows in your business. The patterns transfer further than the industry label suggests, and we will be straight with you if they don't."
        secondaryLabel="All solutions"
        secondaryUrl="/solutions"
      />
    </>
  );
}
