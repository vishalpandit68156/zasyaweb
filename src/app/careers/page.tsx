import Link from 'next/link';
import type { Metadata } from 'next';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { FOLIORIPPLE_PORTAL } from '@/data';
import { getJobs } from '@/lib/folioripple';
import { Button, IndexRow, PageHero, Section, SectionHeader } from '@/components/v3';

/**
 * /careers — ported from V3 `Careers.dc.html`.
 *
 * ⚠️ V3 lists six invented roles — Senior Frontend Engineer, Platform/DevOps,
 * AI Engineer, Product Designer, Engineering Manager, Technical Program
 * Manager, all "Remote / India". They are the same six fake roles as the dead
 * CAREERS export that AGENTS.md warns against. Advertising jobs that do not
 * exist wastes real candidates' time.
 *
 * Roles come from the FolioRipple jobs API (src/lib/folioripple.ts). They used
 * to come from src/data/openRoles.md, a hand-maintained file that had drifted
 * into exactly the failure the paragraph above warns about: it advertised an
 * "SEO Executive and Content Writer" against a job id the API calls "Digital
 * Marketer", and two of its four ids no longer existed at all. One source, and
 * it is the one the applications actually run on.
 *
 * There are no per-role pages on this domain. Each posting is a single
 * paragraph — `description` and `roleSummary` are byte-identical — which is not
 * enough body copy to own a URL, and Google's JobPosting markup wants a
 * `datePosted` the API does not return. The summary renders on the index row
 * instead, and the row links straight to the FolioRipple application form.
 *
 * Applications run on FolioRipple — one of our own products. Worth saying out
 * loud rather than leaving as an unexplained external domain: a candidate who
 * notices that the hiring flow is software the company built has learned
 * something real about us, and "we run on what we build" is otherwise just a
 * line on the ecosystem page.
 */

export const metadata: Metadata = pageMeta({
  title: 'Careers — Build Systems People Rely On',
  description: 'A senior team shipping real software into real businesses. If you like ownership and hate busywork, see what is open on FolioRipple, a product we built.',
  url: 'https://zasyasolutions.com/careers/',
});

export default async function CareersPage() {
  const roles = await getJobs();

  /* NO JobPosting, deliberately. Google requires `datePosted` and getJobs()
     (src/lib/folioripple.ts) does not return one — see the header comment
     above. Synthesising it from build time would put a date on every role that
     changes on every deploy, which is worse than no markup. `ItemList` states
     what the page holds without asserting a date we do not have; the fix is
     upstream, in what the FolioRipple API exposes. */
  const rolesSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Careers at Zasya Solutions',
    url: 'https://zasyasolutions.com/careers/',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: roles.length,
      itemListElement: roles.map((role, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: role.title,
        url: role.applyUrl,
      })),
    },
  };

  return (
    <>
      <JsonLd data={rolesSchema} />
      <JsonLd data={breadcrumbLd([{ name: 'Careers', url: 'https://zasyasolutions.com/careers/' }])} />
      <PageHero
        titleLines={['Build systems', 'people rely on.']}
        accentFromLine={1}
        lede="A senior team that ships real software into real businesses. If you like ownership and hate busywork, you'll fit right in."
        actions={
          <>
            <Button href="#roles" variant="pri">
              See open roles
            </Button>
            <Button href="/team" variant="ghost" arrow={false}>
              Meet the team
            </Button>
          </>
        }
      />

      <Section id="roles">
        <SectionHeader
          eyebrow="Open roles"
          title={roles.length > 0 ? 'Come build with us.' : 'Nothing open right now.'}
          lede={
            roles.length > 0
              ? 'Applications run on FolioRipple — which we built, and which you can go and look at.'
              : 'No roles are open at the moment. We are still glad to hear from good engineers and designers.'
          }
          titleMaxCh={22}
          ledeMaxCh={62}
        />

        {roles.length > 0 && (
          <div className="v3-idx-list">
            {roles.map((role, i) => (
              <IndexRow
                key={role.id}
                href={role.applyUrl}
                external
                index={String(i + 1).padStart(2, '0')}
                title={role.title}
                /* Careers.dc.html:49-50 draws the employment type as an outline
                   chip beside the title, not as a meta term. IndexRow already
                   has the badge slot; it was folded into `meta` instead, which
                   ran location and type together as one string. */
                badge={role.type ? { label: role.type, tone: 'dim' as const } : undefined}
                meta={role.location}
                copy={role.summary}
                last={i === roles.length - 1}
              />
            ))}
          </div>
        )}
        <div className="v3-portal">
          <div>
            <p className="v3-portal-label">Apply</p>
            <p className="v3-portal-body">
              Every role and its application form lives on our careers portal — running on{' '}
              <Link href={FOLIORIPPLE_PORTAL.productHref}>{FOLIORIPPLE_PORTAL.product}</Link>, a product we
              built and sell. You are applying through our own software.
            </p>
          </div>
          <a href={FOLIORIPPLE_PORTAL.careers} target="_blank" rel="noopener noreferrer" data-btn="pri">
            Open the careers portal <em>↗</em>
          </a>
        </div>
      </Section>

      <Section tone="tint">
        <div className="v3-eco-cta v3-eco-cta--light">
          {/* Typographic apostrophes, matching every other run of prose on the
              site — and the reason eslint stopped flagging these three. */}
          <h2 className="v3-h2">Don’t see your role?</h2>
          <p className="v3-lead">
            We’re always glad to meet good engineers and designers. Tell us what you’d want to work
            on.
          </p>
          <Button href="/contact" variant="out">
            Get in touch
          </Button>
        </div>
      </Section>
    </>
  );
}
