import { LIVE_SERVICES } from '@/data/livePages';
import { canonicalFor } from '@/data/mergedPages';
import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd } from '@/lib/seo';
import { SERVICE_PILLARS } from '@/data';
import JsonLd from '@/components/JsonLd';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';
import {
  Button,
  HairlineCell,
  HairlineGrid,
  PageHero,
  Section,
  SectionHeader,
  StatusPill,
} from '@/components/v3';

/**
 * /services — ported from V3 `Services.dc.html`.
 *
 * THE COUNT IS GONE. V3 is titled "Eleven Disciplines, One Senior Team" and
 * lists 01–11. The previous page kept its own local DISCIPLINES array of 11,
 * a second service taxonomy that re-labeled and re-ordered the real one —
 * `custom-software-development` was rendered as "SaaS Development". Between
 * them, 10 of the 21 real service pages were unreachable from this index,
 * including all four pillar pages. `03-site-ia.md` §2 lists them.
 *
 * Everything is now rendered from SERVICE_PILLARS and SERVICES, grouped by
 * pillar, so all 21 are reachable and the page cannot drift from the data
 * again. No count is claimed anywhere.
 *
 * THE NUMBERS ARE THE DATA'S. `SERVICES[].num` runs C1–C5 / A1–A3 / R1–R3 /
 * G1–G6 — pillar letter, then position within that pillar. This page used to
 * ignore it and re-index `01…n` per pillar, so a service wore two different
 * numbers depending on which page you were looking at. Render `service.num`
 * and there is only one.
 */

// `pageMeta`, not a bare object. Setting only `title`/`description` leaves the
// route inheriting the ROOT `openGraph` wholesale — its title, its description
// and `url: 'https://zasyasolutions.com/'` — so pasting this page into LinkedIn
// produced a card for the homepage. `doc/company-audit.md` §5a fixed exactly
// this on eleven company routes; the five catalog indexes were outside that
// pass and kept the defect.
export const metadata: Metadata = pageMeta({
  title: 'Services — One Senior Team',
  description:
    'Four capability groups (engineering, AI and automation, cloud and reliability, growth) run by one senior team, so the parts you buy are built to connect.',
  url: 'https://zasyasolutions.com/services/',
});

/**
 * The index said what it was in prose and in nothing a crawler reads. An
 * `ItemList` is the difference between "a page with 21 links on it" and "the
 * catalog of what this company sells, in order" — and the ordered `position`
 * carries the pillar grouping that the visual layout carries for a reader.
 */
const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Services',
  url: 'https://zasyasolutions.com/services/',
  description: metadata.description,
  mainEntity: {
    '@type': 'ItemList',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: LIVE_SERVICES.length,
    itemListElement: SERVICE_PILLARS.flatMap((pillar) =>
      LIVE_SERVICES.filter((s) => s.pillar === pillar.slug).map((s) => s),
    ).map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://zasyasolutions.com/services/${s.slug}/`,
      name: s.title,
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Services', url: 'https://zasyasolutions.com/services/' }])} />

      <PageHero
        titleLines={['The engineering team', 'that ships', 'what you need.']}
        accentFromLine={2}
        lede="Senior engineers and designers across every discipline your build needs — with weekly demos, full source ownership, and a clean handover."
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
          eyebrow="The individual disciplines"
          title="Four practices, one senior team."
          lede="Engage a single capability or a full cross-functional squad. Either way you work with senior people who own the outcome end to end."
          titleMaxCh={24}
          ledeMaxCh={62}
        />
      </Section>

      {/* ── The four practices, one anchored section each ──────────────────
          Services.dc.html:50 gives each group its own full-width section on
          alternating ground, with a card grid inside it. This was four
          `.v3-pillar` blocks stacked inside one Section, each a list of
          numbered rows — which gave the four practices no anchor to land on
          and rendered seventeen services as one long ladder.

          ⚠️ The ids are the pillar slugs, not the artboard's g1..g4. They mean
          something, they already exist as routes, and they cannot go stale
          when a practice is reordered. */}
      {SERVICE_PILLARS.map((pillar, i) => {
        const services = LIVE_SERVICES.filter((s) => s.pillar === pillar.slug);
        return (
          <Section key={pillar.slug} id={pillar.slug} tone={i % 2 === 0 ? 'tint' : 'light'}>
            <SectionHeader
              eyebrow={`Group ${pillar.num} · ${services.length} services`}
              title={pillar.title}
              lede={pillar.tagline}
              titleMaxCh={24}
              ledeMaxCh={58}
            />

            <HairlineGrid cols={3}>
              {services.map((service) => (
                <HairlineCell key={service.slug} className="v3-svc">
                  {/* The service's own number, not its position in this list.
                      Re-indexing per page is how Internal Tools came to be
                      "04" here and "Service · C4" in its own hero. The
                      artboard's card has no number slot; ours keeps one. */}
                  <p className="v3-svc-n">{service.num}</p>
                  <h3 className="v3-svc-title">
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>
                  <p className="v3-svc-desc">{service.desc}</p>
                  {service.klaviyoBadge && (
                    <StatusPill label="Klaviyo partner" tone="accent" size="xs" />
                  )}
                  <span aria-hidden="true" className="v3-svc-more">
                    DETAIL →
                  </span>
                </HairlineCell>
              ))}
            </HairlineGrid>

            <div className="v3-section-action">
              <Link href={canonicalFor(`/services/${pillar.slug}/`)} className="v3-pillar-all">
                {pillar.title} in full →
              </Link>
            </div>
          </Section>
        );
      })}

      {/* "The stack" — 28 tool names in one block — was here. Services.dc.html
          draws no such section, and it was the clearest case of the thing §05
          already forbids: a wall of chips a reader has to scan to learn
          nothing. Its own lede admitted as much ("the tool matters far less
          than whether the system holds together"), which is an argument for
          deleting the wall, not for printing it. Each service's stack is still
          named on its own detail page, where it answers a question somebody is
          actually asking. */}
    </>
  );
}
