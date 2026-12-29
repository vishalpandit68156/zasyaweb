import { LIVE_SOLUTIONS, LIVE_SERVICES } from '@/data/livePages';
import { mergedSlugs } from '@/data/mergedPages';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SERVICE_PILLARS, INDUSTRIES, CASE_STUDIES, TESTIMONIALS, FEATURED_CLIENTS } from '@/data';
import type { Service } from '@/data';
import { insightsBySlug } from '@/lib/insights';
import { foldPillar, foldService } from '@/lib/folded';
import { accentPhrase } from '@/lib/headingAccent';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import QuoteSnippet from '@/components/QuoteSnippet';
import {
  ConsoleIndex,
  DetailHero,
  Figure,
  GridCellLink,
  serviceIcon,
  CaseCard,
  HairlineCell,
  HairlineGrid,
  IndexRow,
  Section,
  SectionHeader,
  SelfFillingGrid,
  ServiceArtwork,
  StatPair,
  StatusPill,
  ClientQuoteCarousel,
} from '@/components/v3';
import { pageMeta, NOT_FOUND_META } from '@/lib/seo';
import { serviceJsonLd } from '@/lib/serviceLd';
import Reveal from '@/components/lpx/Reveal';
import CodeHeroArt from '@/components/lpx/CodeHeroArt';
import { ProblemIcon, StackLayers, WeeksTrack, ScopeRoadmap } from '@/components/lpx/Infographics';
import './../../lpx.css';

/** Decorative illustrations for the custom-software work cards (no data in them). */
const CASE_ART = [
  '/images/custom-software-portal.png',
  '/images/custom-software-workflow.png',
  '/images/custom-software-tools.png',
];

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const merged = new Set(mergedSlugs('services'));
  const pillarParams = SERVICE_PILLARS.filter((p) => !merged.has(p.slug)).map((p) => ({ slug: p.slug }));
  const serviceParams = LIVE_SERVICES.filter((s) => !merged.has(s.slug)).map((s) => ({ slug: s.slug }));
  return [...pillarParams, ...serviceParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const url = `https://zasyasolutions.com/services/${slug}/`;
  // `seoTitle` is the page's own title and no longer carries the brand — one
  // place appends it, the root `template: '%s — Zasya Solutions'` in
  // layout.tsx. This used to set `absolute`, which suppresses the template, and
  // because these 21 strings were the ones that never had the suffix typed into
  // them, all 21 service and pillar URLs shipped a <title> with no brand in it
  // at all. `pageMeta` is the same object these four lines built by hand.
  const entity = SERVICE_PILLARS.find((p) => p.slug === slug) ?? LIVE_SERVICES.find((x) => x.slug === slug);
  if (entity) {
    return pageMeta({ title: entity.seoTitle, description: entity.seoDesc, url });
  }
  // An unknown slug renders notFound(); NOT_FOUND_META is what stops the 404
  // inheriting the root title and card as though it were a real page.
  return NOT_FOUND_META;
}

// ── Engagement timeline used in service detail ──────────────────────────────
const TIMELINE: NonNullable<Service['engagementProcess']> = [
  { phase: 'Week 1', title: 'Discovery & diagnosis' },
  { phase: 'Week 2', title: 'Technical design' },
  { phase: 'Weeks 3–N', title: 'Build sprints' },
  { phase: 'Final week', title: 'Handover & runbooks' },
];

export default async function ServiceOrPillarPage({ params }: Props) {
  const { slug } = await params;

  // ─── Pillar overview ───────────────────────────────────────────────────────
  const pillar = SERVICE_PILLARS.find((p) => p.slug === slug);
  if (pillar) {
    const subs = LIVE_SERVICES.filter((s) => s.pillar === pillar.slug);
    const relatedSolutions = (pillar.relatedSolutionSlugs ?? [])
      .map((sl) => LIVE_SOLUTIONS.find((x) => x.slug === sl))
      .filter(Boolean) as typeof LIVE_SOLUTIONS;
    const pillarInsights = await insightsBySlug(pillar.relatedInsightSlugs ?? []);
    // Copy from pages merged into this pillar (T-28775): whoFor extended in
    // place, the rest in the same bands a service page draws for it.
    const folded = foldPillar(pillar).record;

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: pillar.title,
      description: pillar.seoDesc,
      areaServed: 'Worldwide',
      provider: { '@id': 'https://zasyasolutions.com/#organization' },
      url: `https://zasyasolutions.com/services/${slug}/`,
      // The pillar's whole job is to be a parent of five services, and that
      // relation was stated in the nav and the footer and nowhere a crawler
      // reads. `hasOfferCatalog` is the same device the service pages use for
      // their deliverables.
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${pillar.title} — services`,
        itemListElement: subs.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            url: `https://zasyasolutions.com/services/${service.slug}/`,
          },
        })),
      },
    };

    // The service pages have carried one since the V3 port; the four pillar
    // pages sit at the same depth and emitted none.
    const pillarBreadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://zasyasolutions.com/services/' },
        { '@type': 'ListItem', position: 3, name: pillar.title, item: `https://zasyasolutions.com/services/${slug}/` },
      ],
    };

    // No artboard draws a pillar page, so this template has no drawing to
    // conform to — but §07's alternation is a rule about the page, not about
    // one drawing, and these four ran ink → white where every drawn detail
    // template runs ink → tint. Two of the four bands are conditional, so the
    // ground is computed over what renders rather than fixed per band.
    const pillarBands: { key: string; node: (tone: 'tint' | undefined) => ReactNode }[] = [
      {
        key: 'capabilities',
        node: (tone) => (
          <Section tone={tone}>
            <SectionHeader eyebrow="Capabilities" title="Services in this pillar." titleMaxCh={26} />
            <div className="v3-idx-list">
              {subs.map((sub, i) => (
                <IndexRow
                  key={sub.slug}
                  href={`/services/${sub.slug}`}
                  index={sub.num}
                  title={sub.title}
                  copy={sub.desc}
                  last={i === subs.length - 1}
                />
              ))}
            </div>
          </Section>
        ),
      },
      {
        key: 'who-for',
        node: (tone) => (
          <Section tone={tone}>
            <div className="v3-pairgrid" data-r="split">
              <div>
                <span className="v3-eyebrow">Who this is for</span>
                <h3 className="v3-pair-title">The teams we do this work with.</h3>
                <ul className="v3-prose">
                  {folded.whoFor.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="v3-eyebrow">What you get</span>
                <h3 className="v3-pair-title">Our operating standard, every engagement.</h3>
                <ul className="v3-prose">
                  {pillar.promises.map((pr) => (
                    <li key={pr}>{pr}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>
        ),
      },
      ...(folded.problems.length > 0
        ? [
            {
              key: 'folded-problems',
              node: (tone: 'tint' | undefined) => (
                <Section tone={tone}>
                  <div className="v3-twoup" data-r="split">
                    <SectionHeader eyebrow="The problem" title="Problems this service solves." titleMaxCh={26} />
                    <ol className="v3-numlist">
                      {folded.problems.map((prob, i) => (
                        <li key={prob}>
                          <span className="v3-numlist-n">{String(i + 1).padStart(2, '0')}</span>
                          <span className="v3-numlist-t">{prob}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Section>
              ),
            },
          ]
        : []),
      ...(folded.whatWeDeliver.length > 0
        ? [
            {
              key: 'folded-deliverables',
              node: (tone: 'tint' | undefined) => (
                <Section tone={tone}>
                  <div className="v3-twoup" data-r="split">
                    <SectionHeader eyebrow="What you get" title="Concrete deliverables, not activities." titleMaxCh={26} />
                    <ul className="v3-prose">
                      {folded.whatWeDeliver.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Section>
              ),
            },
          ]
        : []),
      ...(relatedSolutions.length > 0
        ? [
            {
              key: 'solutions',
              node: (tone: 'tint' | undefined) => (
                <Section tone={tone}>
                  <SectionHeader
                    eyebrow="Related solutions"
                    title={`Outcomes we deliver with ${pillar.title.toLowerCase()}.`}
                    titleMaxCh={26}
                  />
                  <SelfFillingGrid>
                    {relatedSolutions.map((sol) => (
                      <GridCellLink
                        key={sol.slug}
                        href={`/solutions/${sol.slug}`}
                        title={sol.title}
                        body={sol.desc}
                        bodyCut="prose"
                        detail
                        detailLabel="The solution"
                      />
                    ))}
                  </SelfFillingGrid>
                </Section>
              ),
            },
          ]
        : []),
    ];

    // "Further reading" closes the page: after the mechanism, the honest read,
    // why-Zasya and the FAQ, so the related posts do not sit mid-page where
    // they read like a footer. It used to be the last entry in `pillarBands`.
    const pillarReading =
      pillarInsights.length > 0 ? (
        <Section>
          <SectionHeader eyebrow="Reading" title="Further reading." titleMaxCh={26} />
          <div>
            {pillarInsights.map((a, i) => (
              <IndexRow
                key={a.slug}
                href={`/insights/${a.slug}`}
                index={String(i + 1).padStart(2, '0')}
                title={a.title}
                meta={`${a.tag} · ${a.read}`}
                last={i === pillarInsights.length - 1}
              />
            ))}
          </div>
        </Section>
      ) : null;

    return (
      <>
        <JsonLd data={serviceSchema} />
        <JsonLd data={pillarBreadcrumbSchema} />

        <DetailHero
          eyebrow="Service pillar"
          title={
            <>
              <span>{pillar.title}</span>
              <span className="v3-h1-accent">{pillar.tagline}</span>
            </>
          }
          sub={pillar.intro}
          secondaryHref="/services"
          secondaryLabel="All services"
        >
          <div className="v3-detail-side">
            <ConsoleIndex items={subs.map((service) => ({ number: service.num, title: service.title }))} />
            <StatPair
              stats={[
                { value: String(subs.length), label: 'Services in this pillar' },
                { value: String(relatedSolutions.length), label: 'Solution paths' },
              ]}
              tone="dark"
            />
          </div>
        </DetailHero>

        {pillarBands.map(({ key, node }, i) => (
          <Fragment key={key}>{node(i % 2 === 0 ? 'tint' : undefined)}</Fragment>
        ))}

        {folded.mechanism && (
          <Section tone="deep">
            <SectionHeader eyebrow="The mechanism" dot title="How one unit of work actually moves." tone="dark" titleMaxCh={26} />
            <Figure
              steps={folded.mechanism.steps}
              branches={folded.mechanism.branches}
              end={folded.mechanism.end}
              caption={folded.mechanism.caption}
              label={`How ${pillar.title.toLowerCase()} runs`}
            />
          </Section>
        )}

        {folded.principlesSection && (
          <Section tone="deep">
            <SectionHeader eyebrow="The honest read" title={folded.principlesSection.title} tone="dark" titleMaxCh={26} />
            {folded.principlesSection.fits && folded.principlesSection.refuses && (
              <div className="v3-pairgrid v3-pairgrid--dark" data-r="split">
                <div>
                  <h3 className="v3-pair-title">We use it when</h3>
                  <ul className="v3-prose v3-prose--dark">
                    {folded.principlesSection.fits.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="v3-pair-title">We refuse it when</h3>
                  <ul className="v3-prose v3-prose--dark">
                    {folded.principlesSection.refuses.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            <div className="v3-prose v3-prose--dark v3-section-action">
              <blockquote>{folded.principlesSection.body}</blockquote>
            </div>
          </Section>
        )}

        {folded.whyZasya.length > 0 && (
          <Section tone="deep">
            <SectionHeader eyebrow={`Why Zasya for ${pillar.title}`} title="What makes us different." tone="dark" titleMaxCh={26} />
            <SelfFillingGrid dark>
              {folded.whyZasya.map((w) => (
                <HairlineCell key={w.t} bg="ink2">
                  <h3 className="v3-cell-title">{w.t}</h3>
                  <p className="v3-cell-body--prose">{w.d}</p>
                </HairlineCell>
              ))}
            </SelfFillingGrid>
          </Section>
        )}

        {folded.faq.length > 0 && <FAQSection faqs={folded.faq} eyebrow={`${pillar.title} · FAQ`} tone="tint" />}

        {pillarReading}

        <CtaBlock />
      </>
    );
  }

  // ─── Service detail ────────────────────────────────────────────────────────
  const rawService = LIVE_SERVICES.find((x) => x.slug === slug);
  if (!rawService) notFound();
  // Copy from pages merged into this one (T-28775), appended to its own lists.
  const s = foldService(rawService).record;

  const relatedSolutions = (s.relatedSolutionSlugs ?? [])
    .map((sl) => LIVE_SOLUTIONS.find((x) => x.slug === sl))
    .filter(Boolean) as typeof LIVE_SOLUTIONS;

  const relatedIndustries = (s.relatedIndustrySlugs ?? [])
    .map((sl) => INDUSTRIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof INDUSTRIES;

  const relatedCases = (s.relatedCaseSlugs ?? [])
    .map((sl) => CASE_STUDIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof CASE_STUDIES;

  const testimonial = TESTIMONIALS.find((t) => t.id === (s.testimonialId ?? ''));
  // A named client's quote gets their portrait and title, not a bare cite.
  const namedClient = FEATURED_CLIENTS.find((c) => c.testimonialId === s.testimonialId);

  // Merged corpus, not the local INSIGHTS array — a WordPress article is
  // linkable from here too. See insightsBySlug() for why it goes through one
  // helper.
  const relatedInsights = await insightsBySlug(s.relatedInsightSlugs ?? []);

  const relatedServices = (s.relatedServiceSlugs ?? [])
    .map((sl) => LIVE_SERVICES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof LIVE_SERVICES;

  const engagement = s.engagementProcess ?? TIMELINE;

  // The hero eyebrow names the pillar this service sits under, which is what
  // the V4 artboard draws ("Service · Core Engineering"). It used to render
  // `s.num` — the C4 / A2 / R1 scheme — which indexes the service inside its
  // pillar and means nothing to a reader who has not seen the /services list.
  const pillarTitle = SERVICE_PILLARS.find((p) => p.slug === s.pillar)?.title;

  // Service + BreadcrumbList, and no FAQPage: see `serviceJsonLd`.
  const jsonLd = serviceJsonLd(s, slug);

  // ── The drawn order ─────────────────────────────────────────────────────
  // `service-ai-workflow-automation.dc.html` is the only complete service
  // artboard (doc/v4-conformance.md §6b); the other sixteen are three-section
  // stubs, so it stands in for all seventeen. It draws fourteen bands:
  //
  //   ① Hero·ink   ② Problems·tint   ③ Deliverables·white
  //   ④ Mechanism·ink   ⑤ Engagement·tint   ⑥ Where it fits·ink
  //   ⑦ Work·white   ⑧ Solutions·tint   ⑨ Related services·white
  //   ⑩ Difference·ink   ⑪ FAQ·tint   ⑫ Sectors·white
  //   ⑬ Further reading·tint   ⑭ CTA·accent
  //
  // Strip the three ink bands and the light ones alternate perfectly — which
  // is why ④, ⑥ and ⑩ can be absent without disturbing the metre.
  //
  // A *light* band cannot be gated the same way, and seven of these nine are.
  // `relatedCases` is empty on three services and `relatedIndustries` on three,
  // so a fixed `tone="tint"` per band ran `tint → tint` on exactly the slugs
  // with the least to say. Rather than pad those pages with weak pairings —
  // `content-map.md`: "empty beats a weak pairing" — the ground is decided
  // here, over the bands that actually render. Light bands alternate from
  // tint, as drawn, however many of them survive.
  const light: { key: string; node: (tone: 'tint' | undefined) => ReactNode }[] = [];

  // ② The header sits beside the list, not above it — the drawn `.8fr/1.2fr`
  //    split. The count is deliberately not asserted: the artboard says "Five
  //    failure modes" and `problems` runs four to six across the seventeen.
  if (s.problems && s.problems.length > 0) {
    light.push({
      key: 'problems',
      node: (tone) => (
        <Section tone={tone}>
          <div className="v3-twoup" data-r="split">
            <div>
              <SectionHeader eyebrow="The problem" title="Problems this service solves." titleMaxCh={26} />
              {s.slug === 'custom-software-development' && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="lpx-fig lpx-pimg" src="/images/custom-software-problems.png" alt="Spreadsheets, off-the-shelf tools, manual steps and admin by hand converging into one custom system" width={740} height={415} loading="lazy" decoding="async" />
              )}
            </div>
            <ul className="lpx-pcards">
              {s.problems!.map((prob, i) => (
                <li key={prob}>
                  <ProblemIcon i={i} />
                  <span>{prob}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ),
    });
  }

  // Named bands (T-28784): store builds, custom apps and logic, integrations,
  // proof. Same primitives as the industry pillar's "What we connect" band, and
  // in `light` so the tint/white metre is computed over what renders.
  (s.sections ?? []).forEach((sec, i) => {
    light.push({
      key: `section-${i}`,
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow={sec.eyebrow} title={sec.title} lede={sec.lede} titleMaxCh={26} ledeMaxCh={62} />
          <SelfFillingGrid>
            {sec.items.map((item) => (
              <HairlineCell key={item.name}>
                <h3 className="v3-cell-title">{item.name}</h3>
                <p className="v3-cell-body--prose">{item.body}</p>
                {item.link && (
                  <p className="v3-cell-body--prose">
                    <Link href={item.link.href}>{item.link.label} →</Link>
                  </p>
                )}
              </HairlineCell>
            ))}
          </SelfFillingGrid>
          {sec.link && (
            <div className="v3-section-action">
              <Link href={sec.link.href}>{sec.link.label} →</Link>
            </div>
          )}
        </Section>
      ),
    });
  });

  // ③ A framed two-cell pair with h3 headings at the card scale — not two
  //    section h2s in a `.v3-twoup--even`. That construction was the loudest
  //    type defect on the industry and solution pages and it was the same one
  //    here (doc/v4-conformance.md §3). The stack is a list, as drawn; chips
  //    were a V3 habit. `whoFor` closes the pair as the drawn "Built for these
  //    teams" strip rather than standing as a band of its own.
  light.push({
    key: 'deliverables',
    node: (tone) => (
      <Section tone={tone}>
        {s.slug === 'custom-software-development' && (
          <div className="lpx-stackrow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lpx-stackimg" src="/images/custom-software-dashboard.png" alt="" aria-hidden="true" width={1120} height={749} loading="lazy" decoding="async" />
            <StackLayers />
          </div>
        )}
        <div className="v3-pairgrid v3-pairgrid--wide" data-r="split">
          <div>
            <span className="v3-eyebrow">What you get</span>
            <h3 className="v3-pair-title">Concrete deliverables, not activities.</h3>
            <ul className="v3-prose">
              {s.whatWeDeliver.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="v3-eyebrow">The stack</span>
            <h3 className="v3-pair-title">What this is built on.</h3>
            <ul className="v3-outcard-list">
              {s.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        {s.whoFor && s.whoFor.length > 0 && (
          <div className="v3-pairfoot">
            <p className="v3-pairfoot-label">Built for these teams</p>
            <ul className="v3-outcard-list">
              {s.whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        )}
      </Section>
    ),
  });

  // ⑤ The phase label is the cell numeral, not a `.v3-step` rail: V3's rail is
  //    60px and sized for "01", and these read "Weeks 3–N". The drawn progress
  //    bar does not port — it renders a completion proportion nothing carries.
  light.push({
    key: 'engagement',
    node: (tone) => (
      <Section tone={tone}>
        <SectionHeader eyebrow="Typical engagement" title="How the weeks run." titleMaxCh={26} />
        {engagement.length === 4 && <WeeksTrack phases={engagement.map((e) => e.phase.toUpperCase())} />}
        <HairlineGrid cols={4}>
          {engagement.map((step) => (
            <HairlineCell key={step.phase}>
              <p className="v3-cell-n">{step.phase.toUpperCase()}</p>
              <h3 className="v3-cell-title">{step.title}</h3>
              {step.body && <p className="v3-cell-body--prose">{step.body}</p>}
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>
    ),
  });

  // ⑦ Proof, and it moved. It used to render after the FAQ and the industries
  //    band; the drawing puts the work before the pages that link away.
  if (relatedCases.length > 0) {
    light.push({
      key: 'work',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="Proof" title="Work in this area." titleMaxCh={26} />
          <HairlineGrid cols={s.slug === 'custom-software-development' && relatedCases.length === 3 ? 3 : 2}>
            {relatedCases.map((cs, ci) => (
              <CaseCard
                key={cs.slug}
                image={s.slug === 'custom-software-development' ? CASE_ART[ci % CASE_ART.length] : undefined}
                href={`/case-studies/${cs.slug}`}
                label={cs.tag}
                proof={cs.hasVideo ? 'Client video testimonial' : cs.proofLabel}
                title={cs.title}
                summary={cs.summary}
              />
            ))}
          </HairlineGrid>
          {testimonial && (
            <div className="v3-section-action">
              {namedClient ? (
                <ClientQuoteCarousel clients={[namedClient]} variant="card" />
              ) : (
                <QuoteSnippet {...testimonial} />
              )}
            </div>
          )}
        </Section>
      ),
    });
  }

  // ⑧
  if (relatedSolutions.length > 0) {
    light.push({
      key: 'solutions',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader
            eyebrow="Solutions"
            title="Where this shows up."
            lede="The outcome-oriented engagements this service powers."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={2}>
            {relatedSolutions.map((sol) => (
              <GridCellLink
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                title={sol.title}
                body={sol.desc}
                bodyCut="prose"
                detail
                detailLabel="The solution"
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  // ⑨ Self-filling: `relatedServiceSlugs` runs three to five, and a trailing
  //    partial row left an orphan cell hanging in a dead column.
  if (relatedServices.length > 0) {
    light.push({
      key: 'related-services',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="Related services" title="Services that work alongside this." titleMaxCh={26} />
          <SelfFillingGrid>
            {relatedServices.map((svc) => (
              <GridCellLink
                key={svc.slug}
                href={`/services/${svc.slug}`}
                icon={serviceIcon(svc.slug)}
                title={svc.title}
                body={svc.shortDescription ?? svc.desc}
                bodyCut="prose"
                detail
              />
            ))}
          </SelfFillingGrid>
        </Section>
      ),
    });
  }

  // ⑪ `FAQSection` grew a `tone` prop when the industry template hit this same
  //    problem; it defaults to tint, so it has to be told when it is the white
  //    one in the sequence.
  if (s.faq.length > 0) {
    light.push({
      key: 'faq',
      node: (tone) => <FAQSection faqs={s.faq} eyebrow={`${s.title} · FAQ`} tone={tone ?? 'light'} />,
    });
  }

  // ⑫
  if (relatedIndustries.length > 0) {
    light.push({
      key: 'industries',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader
            eyebrow="Industries"
            title="Relevant sectors."
            lede="Industries where this service is most commonly applied."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <SelfFillingGrid>
            {relatedIndustries.map((ind) => (
              <GridCellLink
                key={ind.slug}
                href={`/industries/${ind.slug}/`}
                title={ind.name}
                body={ind.desc}
                bodyCut="prose"
                detail
                detailLabel="The sector"
              />
            ))}
          </SelfFillingGrid>
        </Section>
      ),
    });
  }

  // ⑬ Index rows, as drawn — `[data-idx]`, a numeral and a mono meta line, not
  //    a card grid.
  if (relatedInsights.length > 0) {
    light.push({
      key: 'reading',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="Reading" title="Further reading." titleMaxCh={26} />
          <div>
            {relatedInsights.map((a, i) => (
              <IndexRow
                key={a.slug}
                href={`/insights/${a.slug}`}
                index={String(i + 1).padStart(2, '0')}
                title={a.title}
                meta={`${a.tag} · ${a.read}`}
                last={i === relatedInsights.length - 1}
              />
            ))}
          </div>
        </Section>
      ),
    });
  }

  // Alternate from tint over whatever survived, then look each band up by key
  // so the ink bands can still be written in their drawn positions below.
  const ground = new Map(light.map((b, i) => [b.key, i % 2 === 0 ? ('tint' as const) : undefined]));
  const band = (key: string) => light.find((b) => b.key === key)?.node(ground.get(key));

  return (
    <div className="lpx lpx--svc">
      <Reveal />
      {jsonLd.map((node, i) => (
        <JsonLd key={i} data={node} />
      ))}

      {/* ① */}
      <DetailHero
        eyebrow={pillarTitle ? `Service · ${pillarTitle}` : 'Service'}
        /* `h1Accent` is optional and absent on sixteen of the seventeen
           records, which is correct — sixteen service artboards draw an
           unaccented h1. `accentPhrase` returns the bare string when the field
           is unset, so this stays a plain heading everywhere but
           `ai-workflow-automation`, whose board is the one that draws an inline
           accent. See the field's note in `src/data/index.ts`. */
        title={accentPhrase(s.h1 ?? s.title, s.h1Accent)}
        sub={s.desc}
        note={s.heroNote}
        secondaryHref="/case-studies"
        secondaryLabel="See case studies"
        art
        h1MaxCh={22}
        meta={s.klaviyoBadge ? <StatusPill label="Klaviyo Partner Program" tone="accent" /> : undefined}
      >
        {s.slug === 'custom-software-development' ? <CodeHeroArt /> : <ServiceArtwork variant={s.slug} />}
      </DetailHero>

      {band('problems')}
      {(s.sections ?? []).map((_, i) => (
        <Fragment key={i}>{band(`section-${i}`)}</Fragment>
      ))}
      {band('deliverables')}

      {/* ④ §10's figure for a service page: "a pipeline with a decision gate".
          One figure per page at most, and it describes a mechanism we have
          actually built — so it is per-service data, and most services carry
          none. Ink, so gating it is metre-safe. */}
      {s.mechanism && (
        <Section tone="deep">
          <SectionHeader
            eyebrow="The mechanism"
            dot
            title="How one unit of work actually moves."
            tone="dark"
            titleMaxCh={26}
          />
          <Figure
            steps={s.mechanism.steps}
            branches={s.mechanism.branches}
            end={s.mechanism.end}
            caption={s.mechanism.caption}
            label={`How ${s.title.toLowerCase()} runs`}
          />
        </Section>
      )}

      {band('engagement')}

      {/* ⑥ The honest read — where the approach fits and where it does not. The
          opposed pair is `.v3-pairgrid` on ink rather than a second component:
          one primitive, two grounds (§05d). The pull-quote goes through
          `.v3-prose--dark`, one of the four sanctioned accent left borders,
          rather than minting a tenth. */}
      {s.principlesSection && (
        <Section tone="deep">
          <SectionHeader
            eyebrow="The honest read"
            title={s.principlesSection.title}
            tone="dark"
            titleMaxCh={26}
          />
          {s.principlesSection.fits && s.principlesSection.refuses && (
            <div className="v3-pairgrid v3-pairgrid--dark" data-r="split">
              <div>
                <h3 className="v3-pair-title">We use it when</h3>
                <ul className="v3-prose v3-prose--dark">
                  {s.principlesSection.fits.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="v3-pair-title">We refuse it when</h3>
                <ul className="v3-prose v3-prose--dark">
                  {s.principlesSection.refuses.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {s.slug === 'custom-software-development' ? (
            <div className="lpx-road-wrap">
              <div className="v3-prose v3-prose--dark v3-section-action">
                <blockquote>{s.principlesSection.body}</blockquote>
              </div>
              <ScopeRoadmap />
            </div>
          ) : (
            <div className="v3-prose v3-prose--dark v3-section-action">
              <blockquote>{s.principlesSection.body}</blockquote>
            </div>
          )}
        </Section>
      )}

      {band('work')}
      {band('solutions')}
      {band('related-services')}

      {/* ⑩ `deep`, not `dark`. All three drawn mid-page dark bands are `--ink`;
          `.v3-section--dark` is `--ink2`, which is the card surface. */}
      {s.whyZasya && s.whyZasya.length > 0 && (
        <Section tone="deep">
          <SectionHeader
            eyebrow={`Why Zasya for ${s.title}`}
            title="What makes us different."
            tone="dark"
            titleMaxCh={26}
          />
          <SelfFillingGrid dark>
            {s.whyZasya.map((w) => (
              <HairlineCell key={w.t} bg="ink2">
                <h3 className="v3-cell-title">{w.t}</h3>
                <p className="v3-cell-body--prose">{w.d}</p>
              </HairlineCell>
            ))}
          </SelfFillingGrid>
        </Section>
      )}

      {band('faq')}
      {band('industries')}
      {band('reading')}

      {/* ⑭ CLOSE — accent. `heroCTA` alone left the body, both labels and the
          trust line on `CtaBlock`'s defaults. The `cta` object is the same
          seven fields the solution pages pass, and each still falls back. */}
      <CtaBlock
        heading={s.cta?.heading ?? s.heroCTA}
        body={s.cta?.body}
        primaryLabel={s.cta?.primaryLabel}
        primaryUrl={s.cta?.primaryUrl}
        secondaryLabel={s.cta?.secondaryLabel}
        secondaryUrl={s.cta?.secondaryUrl}
        trustText={s.cta?.trustText}
      />
    </div>
  );
}
