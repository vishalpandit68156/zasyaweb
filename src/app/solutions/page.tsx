import { LIVE_SOLUTIONS } from '@/data/livePages';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';

import JsonLd from '@/components/JsonLd';
import { Button, OutcomeCard, PageHero, Section, SectionHeader, SelfFillingGrid } from '@/components/v3';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';

/**
 * /solutions — ported from V3 `Solutions.dc.html`.
 *
 * Two things did not survive the port.
 *
 * THE COUNT. V3 lists ten solutions and says "Ten" twice; the previous page
 * said "Ten" twice as well, in its meta description and its hero. There are
 * nine. Both were wrong by one, in copy, while the grid beneath them mapped
 * over the real data. The count is now simply not asserted — same treatment
 * the services page gets, and for the same reason: a number that has to be
 * hand-edited whenever the list changes will eventually be wrong.
 *
 * THE PROOF CHIPS. V3 gives each solution three, and thirteen of the thirty
 * are numeric with no source anywhere — 40–60% lower infra, 3× faster
 * releases, 30+ AI systems live, 99.5% uptime, 30%+ revenue recovered, 60%
 * less manual ops, 4× revenue per send, 2× open rates, 99.95%+ uptime,
 * Sub-15min rollbacks, Ship 20×/day, 4–10 weeks to launch — plus a 120+ / 85+
 * / 30+ / 99.9% stat bar. All stripped. The chips here come from each
 * solution's own `outcomes`, which is real data written against real work.
 *
 * "Klaviyo partner" is the one V3 chip that stays; it is a verifiable
 * third-party status, cleared in the register.
 */

// `pageMeta`, not a bare object. Setting only `title`/`description` leaves the
// route inheriting the ROOT `openGraph` wholesale — its title, its description
// and `url: 'https://zasyasolutions.com/'` — so pasting this page into LinkedIn
// produced a card for the homepage. `doc/company-audit.md` §5a fixed exactly
// this on eleven company routes; the five catalog indexes were outside that
// pass and kept the defect.
export const metadata: Metadata = pageMeta({
  title: 'Solutions — Outcome-Oriented Engagements',
  description:
    'Outcome-scoped engagements, not a service menu. Each starts where value leaks between systems: modernization, ecommerce ops, logistics, lifecycle email.',
  url: 'https://zasyasolutions.com/solutions/',
});

/** Same device as /services — the catalog said what it was only in prose. */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Solutions',
  url: 'https://zasyasolutions.com/solutions/',
  description: metadata.description,
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: LIVE_SOLUTIONS.length,
    itemListElement: LIVE_SOLUTIONS.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://zasyasolutions.com/solutions/${s.slug}/`,
      name: s.title,
    })),
  },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Solutions', url: 'https://zasyasolutions.com/solutions/' }])} />

      <PageHero
        titleLines={['Solutions that solve', 'real problems and create', 'measurable value.']}
        accentFromLine={2}
        lede="Each one scoped to an outcome, built end to end, and measured by the value it creates — not by the tools we used."
        actions={
          <>
            <Button href={BOOKING_URL} variant="pri">
              {BOOKING_LABEL}
            </Button>
            <Button href="/case-studies" variant="ghost" arrow={false}>
              See customer stories
            </Button>
          </>
        }
      />

      <Section tone="tint">
        <SectionHeader
          eyebrow="Named outcomes, not disciplines"
          title="Solutions, engineered end to end."
          lede="Every engagement starts with the problem worth solving. We scope to the outcome, build only what pays back, and hand you a system your team can own."
          titleMaxCh={26}
          ledeMaxCh={66}
        />

        {/* One section, not two. This page used to list all nine as index rows
            and then list the same nine again below as "What you get" — §05's
            fourth Do-not, with the outcomes set in chips, which is its first.
            The outcome card carries both jobs. */}
        <SelfFillingGrid>
          {LIVE_SOLUTIONS.map((solution) => (
            <OutcomeCard
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              category={solution.tag}
              index={solution.num}
              title={solution.shortTitle}
              promise={solution.promise}
              body={solution.desc}
              outcomes={solution.outcomes}
              layers={solution.layers}
              badge={solution.klaviyoBadge ? 'Klaviyo partner' : undefined}
            />
          ))}
        </SelfFillingGrid>

        <p className="v3-outcard-legend">
          The bars show which layers a solution touches — Experience, Operations, Data, Growth,
          left to right. Where two solutions share a layer, they share a data model too.
        </p>
        <div className="v3-section-action">
          <Button href="/ecosystem" variant="out">
            The four layers
          </Button>
        </div>
      </Section>

    </>
  );
}
