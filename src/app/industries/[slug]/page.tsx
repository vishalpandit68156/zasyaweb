import { LIVE_SOLUTIONS, LIVE_SERVICES } from '@/data/livePages';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { INDUSTRIES, CASE_STUDIES, TESTIMONIALS, PRODUCTS, EUGENE, clientsFor, type ClientVertical } from '@/data';
import JsonLd from '@/components/JsonLd';
import { WEDGES } from '@/data/wedges';
import QuoteSnippet from '@/components/QuoteSnippet';
import VideoTestimonial from '@/components/VideoTestimonial';
import CtaBlock from '@/components/CtaBlock';
import FAQSection from '@/components/FAQSection';
import { Button, CaseCard, ClientQuoteCarousel, DetailHero, EmailWorkMarquee, GridCellLink, HairlineCell, HairlineGrid, IndexRow, IndustryArtwork, INDUSTRY_ARTWORK_VARIANT, ProofQuotes, PromoAside, Section, SectionHeader, StatTile } from '@/components/v3';
import Image from 'next/image';
import Link from 'next/link';
import { foldIndustry } from '@/lib/folded';
import { socialMeta, NOT_FOUND_META } from '@/lib/seo';
import { industryJsonLd } from '@/lib/industryLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((x) => x.slug === slug);
  if (!ind) return NOT_FOUND_META;
  return {
    title: ind.seoTitle,
    description: ind.seoDesc,
    alternates: { canonical: `https://zasyasolutions.com/industries/${slug}/` },
    ...socialMeta({ title: ind.seoTitle, description: ind.seoDesc, url: `https://zasyasolutions.com/industries/${slug}/` }),
  };
}

/** Which named clients speak to which industry page. */
const CLIENT_VERTICAL: Record<string, ClientVertical | undefined> = {
  ecommerce: 'ecommerce',
  'startups-growing-teams': 'startups',
};

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const rawIndustry = INDUSTRIES.find((x) => x.slug === slug);
  if (!rawIndustry) notFound();
  // Copy from pages merged into this one (T-28775), appended to its own lists.
  const ind = foldIndustry(rawIndustry).record;

  // The wedge door this industry is allowed to advertise, if one is built.
  const wedge = WEDGES.find((w) => w.industrySlug === slug);

  const relatedSolutions = (ind.relatedSolutions ?? [])
    .map((sl) => LIVE_SOLUTIONS.find((x) => x.slug === sl))
    .filter(Boolean) as typeof LIVE_SOLUTIONS;

  // Collect services that belong to solutions relevant to this industry (deduplicated)
  const relatedServiceSlugs = [...new Set(relatedSolutions.flatMap((sol) => sol.services ?? []))].slice(0, 6);
  const relatedServices = relatedServiceSlugs.map((sl) => LIVE_SERVICES.find((x) => x.slug === sl)).filter(Boolean) as typeof LIVE_SERVICES;

  const relatedCases = (ind.relatedCases ?? [])
    .map((sl) => CASE_STUDIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof CASE_STUDIES;

  const testimonial = TESTIMONIALS.find((t) => t.id === (ind.testimonialId ?? ''));

  // Named clients whose words fit this industry. Logistics is absent on
  // purpose: Eugene's video already carries that page, and Henry's quote does
  // not speak to logistics.
  const vertical = CLIENT_VERTICAL[ind.slug];
  const namedClients = vertical ? clientsFor(vertical, true) : [];

  // Resolve product screenshots from PRODUCTS rather than from filenames typed
  // into the industry record, so a caption here can never rename the product it
  // shows. Gate on the cleared *content*, not on the field existing — the same
  // mistake `hasClearedLogos` exists to prevent on the solution template: a
  // defined field whose entries all resolve to nothing still rendered a Section,
  // shipping an empty band with full padding that read as breathing room.
  const productShots = (ind.productShots?.slugs ?? [])
    .map((sl) => PRODUCTS.find((p) => p.slug === sl))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p?.shot));

  // NO STAT PAIR IN THIS HERO, deliberately. It used to render
  // `${ind.automations.length}+ High-value workflows` and
  // `${relatedSolutions.length}+ Solution paths` — array lengths dressed as
  // credentials, with a `+` on an exact count. Counting our own cross-links and
  // publishing the total as a number is the exact move the claims register
  // exists to stop; see `../../zasya-strategy/00-claims-register.md`. The
  // console index carries the hero on its own.

  const jsonLd = industryJsonLd(ind, slug);

  return (
    <>
      {jsonLd.map((node, i) => (
        <JsonLd key={i} data={node} />
      ))}

      <DetailHero
        eyebrow="Industry"
        title={
          <>
            <span>{ind.h1?.lead ?? ind.name}</span>
            <span className="v3-h1-accent">{ind.h1?.accent ?? 'engineering.'}</span>
          </>
        }
        sub={ind.desc}
        note={
          ind.heroProof ? (
            <>
              {ind.heroProof.text}{' '}
              <Link href={ind.heroProof.href}>{ind.heroProof.linkLabel} →</Link>
            </>
          ) : (
            ind.heroNote
          )
        }
        secondaryHref="/case-studies"
        secondaryLabel="See case studies"
        art
        h1MaxCh={ind.h1 ? 26 : 20}
      >
        <IndustryArtwork variant={INDUSTRY_ARTWORK_VARIANT[ind.slug]} />
      </DetailHero>

      {/* THE PROOF STRIP. All three artboards draw this dark band immediately
          under the hero and none of it was ported — the template ran ten
          sections against an eleven- and twelve-section drawing. It matters
          most on the page we send cold: evidence before argument.

          Every numeric value here is already published elsewhere in
          src/data/index.ts. Where nothing is cleared, the tile is qualitative
          by design; see the field comment on `Industry.proofStrip`. */}
      {ind.proofStrip && (
        <Section tone="dark">
          <SectionHeader
            eyebrow="In production"
            dot
            title={ind.proofStrip.title}
            tone="dark"
            titleMaxCh={26}
          />
          {/* Value white, label accent — not `accentValue`, which flips the
              pair. All three artboards draw the figure in white and the mono
              label in --acc.

              `md`, not `lg`. The `lg` step is sized for a numeral — most values
              in these strips are phrases ("Quote → invoice", "Shopify + 3PL",
              "Team workflow"), and at 56px a phrase broke to two lines and
              overpowered the section heading above it. */}
          <HairlineGrid cols={3} tone="dark">
            {ind.proofStrip.tiles.map((tile) => (
              <HairlineCell key={tile.label} bg="ink">
                {tile.value ? (
                  <StatTile value={tile.value} label={tile.label} size="md" tone="dark" />
                ) : (
                  <h3 className="v3-cell-title">{tile.label}</h3>
                )}
                <p className="v3-cell-body--prose">{tile.copy}</p>
              </HairlineCell>
            ))}
          </HairlineGrid>
          {ind.proofStrip.note && (
            <div className="v3-section-action">
              <p className="v3-sourcenote">
                {ind.proofStrip.note}
                {ind.proofStrip.noteLink && (
                  <>
                    {' '}
                    <Link href={ind.proofStrip.noteLink.href}>{ind.proofStrip.noteLink.label} →</Link>
                  </>
                )}
              </p>
            </div>
          )}
        </Section>
      )}

      <Section tone="tint">
        {ind.problemPoints ? (
          <>
            <SectionHeader eyebrow="The thesis" title="What this industry runs into." titleMaxCh={26} />
            <HairlineGrid cols={3}>
              {ind.problemPoints.map((pt, i) => (
                <HairlineCell key={pt}>
                  <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="v3-cell-title">{pt}</h3>
                </HairlineCell>
              ))}
            </HairlineGrid>
          </>
        ) : (
          <div className="v3-twoup" data-r="two">
            <SectionHeader eyebrow="The thesis" title="What this industry runs into." titleMaxCh={26} />
            <div className="v3-prose">
              <p className="v3-thesis-lede">{ind.problem}</p>
            </div>
          </div>
        )}
      </Section>

      {ind.pillar && (
        <>
          {/* The pillar (T-28777): what we connect, EDI and APIs together,
              per-partner onboarding, then AI on top. Each section ends in one
              internal link; the targets link back to this page. */}
          <Section>
            <SectionHeader eyebrow={ind.pillar.connect.eyebrow} title={ind.pillar.connect.title} lede={ind.pillar.connect.lede} titleMaxCh={26} ledeMaxCh={62} />
            <HairlineGrid cols={3} tone="light">
              {ind.pillar.connect.items.map((item) => (
                <HairlineCell key={item.name}>
                  <h3 className="v3-cell-title">{item.name}</h3>
                  <p className="v3-cell-body--prose">{item.body}</p>
                </HairlineCell>
              ))}
            </HairlineGrid>
            {ind.pillar.connect.bridge && (
              <div className="v3-prose v3-section-action">
                <p>
                  {ind.pillar.connect.bridge.text}{' '}
                  <Link href={ind.pillar.connect.bridge.link.href}>{ind.pillar.connect.bridge.link.label} →</Link>
                </p>
              </div>
            )}
            <div className="v3-section-action">
              <Link href={ind.pillar.connect.link.href}>{ind.pillar.connect.link.label} →</Link>
            </div>
          </Section>

          <Section tone="tint">
            <div className="v3-twoup" data-r="two">
              <SectionHeader eyebrow={ind.pillar.hybrid.eyebrow} title={ind.pillar.hybrid.title} titleMaxCh={26} />
              <div className="v3-prose">
                {ind.pillar.hybrid.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <ul>
                  {ind.pillar.hybrid.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section>
            <div className="v3-twoup" data-r="two">
              <SectionHeader eyebrow={ind.pillar.onboarding.eyebrow} title={ind.pillar.onboarding.title} lede={ind.pillar.onboarding.lede} titleMaxCh={26} ledeMaxCh={62} />
              <div className="v3-prose">
                <ul>
                  {ind.pillar.onboarding.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p>
                  <Link href={ind.pillar.onboarding.link.href}>{ind.pillar.onboarding.link.label} →</Link>
                </p>
              </div>
            </div>
          </Section>

          <Section tone="tint">
            <div className="v3-twoup" data-r="two">
              <SectionHeader eyebrow={ind.pillar.ai.eyebrow} title={ind.pillar.ai.title} lede={ind.pillar.ai.lede} titleMaxCh={26} ledeMaxCh={62} />
              <div className="v3-prose">
                <ul>
                  {ind.pillar.ai.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p>
                  <Link href={ind.pillar.ai.link.href}>{ind.pillar.ai.link.label} →</Link>
                </p>
              </div>
            </div>
          </Section>
        </>
      )}

      {/* The claim and its answer, in one frame. Two SectionHeaders side by
          side put a clamp(27,3.5vw,45) section heading inside each half; the
          artboards draw a card h3 at clamp(18,2vw,22), and the second cell
          carries the tint so the pair reads as opposed rather than parallel. */}
      <Section>
        <div className="v3-pairgrid" data-r="split">
          <div>
            <span className="v3-eyebrow">What breaks first</span>
            <h3 className="v3-pair-title">The common pain points.</h3>
            <ul className="v3-prose">
              {ind.struggles.map((struggle) => (
                <li key={struggle}>{struggle}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="v3-eyebrow">What we ship</span>
            <h3 className="v3-pair-title">Specific deliverables.</h3>
            <ul className="v3-prose">
              {ind.builds.map((build) => (
                <li key={build}>{build}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHeader
          eyebrow="High-value automation"
          title="Workflows that pay for themselves."
          lede="The highest-value automations in this sector — ranked by operational impact."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        {/* Cells, not IndexRows. Every one of these used to be a link to
            /contact — five identical destinations presented as an index of five
            distinct things, which is what an IndexRow promises. They are a list
            of workflows; the section CTA at the foot of the page carries the
            one link. */}
        {/* Fixed thirds, not the self-filling grid. A trailing row that
            spreads puts a two-item row at half width where every industry
            artboard draws it at a third — most visibly on "What we build",
            where one leftover card ran the full measure. */}
        <HairlineGrid cols={3} tone="light">
          {ind.automations.map((automation, i) => (
            <HairlineCell key={automation}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{automation}</h3>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      <Section>
        <SectionHeader eyebrow="Focus areas" title="Where we go deep." titleMaxCh={26} />
        {/* Titles only. The cell body used to be
            `ind.builds[i % ind.builds.length]` — two lists that were never
            written to pair, aligned by index. On /industries/ecommerce that put
            "Technical SEO" above "Email lifecycle flows for acquisition,
            post-purchase, retention…" and "Email marketing automation" above
            "Inventory sync preventing stockouts". The deliverables are already
            on this page, in their own section, next to the struggles they
            answer. */}
        <HairlineGrid cols={3} tone="light">
          {ind.focus.map((f, i) => (
            <HairlineCell key={f}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{f}</h3>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      {relatedSolutions.length > 0 && (
        <Section tone="tint">
          <SectionHeader
            eyebrow="Solutions"
            title={`What we build for ${ind.name.toLowerCase()}.`}
            lede="Outcome-oriented engagements we run most often in this sector."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={3} tone="light">
            {relatedSolutions.map((sol) => (
              <GridCellLink
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                title={sol.title}
                body={sol.desc}
                bodyCut="prose"
                detail
              />
            ))}
          </HairlineGrid>
        </Section>
      )}

      {relatedServices.length > 0 && (
        <Section>
          <SectionHeader
            eyebrow="Services"
            title="The capability stack."
            lede="Individual services we draw on for engagements in this sector."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <div className="v3-idx-list">
            {relatedServices.map((service, i) => (
              <IndexRow
                key={service.slug}
                href={`/services/${service.slug}`}
                index={String(i + 1).padStart(2, '0')}
                title={service.title}
                copy={service.desc}
                last={i === relatedServices.length - 1}
              />
            ))}
          </div>
        </Section>
      )}

      {/* ONE PROOF BAND, NOT TWO.
          The video used to stand as its own tinted section. It is proof of the
          same work this band already carries, and splitting it out pushed every
          band after it onto the wrong ground in the light/dark alternation, so
          it sits here.

          ⚠️ THE SECTION COUNT IN THIS COMMENT WAS WRONG. It read "all three
          draw ten sections" and used that as the argument. Against the current
          canvas export they draw twelve (ecommerce), eleven (logistics) and
          twelve (startups) — the count never supported the claim, and it hid
          the fact that the proof strip under the hero had never been ported at
          all. The decision above is still right; it just does not rest on a
          count. Re-check with `node scripts/artboard-diff.mjs` rather than
          trusting a number written into a comment. */}
      {(relatedCases.length > 0 || ind.hasVideo || namedClients.length > 0) && (
        <Section tone="tint">
          <SectionHeader eyebrow="Proof" title={`Work in ${ind.name.toLowerCase()}.`} titleMaxCh={26} />
          {/* `c.title`, not `shortTitle`: the artboards draw the full title
              here, and the sibling solution and service templates already
              render it. `shortTitle` is the /case-studies index shorthand. */}
          {relatedCases.length > 0 && (
            <HairlineGrid cols={2} tone="light">
              {relatedCases.map((c) => (
                <CaseCard
                  key={c.slug}
                  href={`/case-studies/${c.slug}`}
                  label={c.client}
                  proof={c.hasVideo ? 'Client video testimonial' : c.proofLabel}
                  title={c.title}
                  summary={c.summary}
                />
              ))}
            </HairlineGrid>
          )}
          {namedClients.length > 0 && (
            <div className="v3-section-action">
              <ClientQuoteCarousel clients={namedClients} variant="card" label="Named clients" />
            </div>
          )}
          {testimonial && (
            <div className="v3-section-action">
              <QuoteSnippet {...testimonial} />
            </div>
          )}
          {ind.hasVideo && (
            <div className="v3-section-block">
              <VideoTestimonial
                videoSrc={EUGENE.videoSrc}
                heading="A long-term logistics client on working with Zasya"
                copy="After an in-person working session in Thailand, Eugene shared this short message appreciating the Zasya team's effort and ongoing collaboration across logistics operations, dispatch automation, and new product opportunities."
                quote={EUGENE.quote}
                quoter={`${EUGENE.name}, ${EUGENE.title}, ${EUGENE.company}`}
                label="Client video testimonial"
                ctaLabel="View the Trend Transport case study"
                ctaHref="/case-studies/trend-transport-logistics-automation"
              />
            </div>
          )}
        </Section>
      )}

      {/* Email design work — ecommerce only, which is the one industry artboard
          that draws it, because it is the one with lifecycle email to show.
          The marquee carries its own creatives from /assets/emails/;
          this band supplies only the heading, copy and link. */}
      {ind.emailWork && (
        <Section tone="deep">
          <SectionHeader
            eyebrow={ind.emailWork.eyebrow}
            dot
            title={ind.emailWork.title}
            lede={ind.emailWork.lede}
            tone="dark"
            titleMaxCh={30}
            ledeMaxCh={64}
          />
          <EmailWorkMarquee />
          {ind.emailWork.href && (
            <div className="v3-section-action">
              <Button href={ind.emailWork.href} variant="pri">
                {ind.emailWork.linkLabel ?? 'See the work'}
              </Button>
            </div>
          )}
        </Section>
      )}

      {/* Shipped interfaces. These are our own products, so unlike a client
          logo there is no permission gate — but the shot and the caption still
          come from PRODUCTS, never from a filename retyped here. */}
      {ind.productShots && productShots.length > 0 && (
        <Section tone="tint">
          <SectionHeader
            eyebrow="Shipped interfaces"
            title={ind.productShots.title}
            lede={ind.productShots.lede}
            titleMaxCh={24}
          />
          <HairlineGrid cols={3}>
            {productShots.map((product) => (
              <HairlineCell key={product.slug} className="v3-shotcell">
                <span className="v3-shotframe">
                  <Image
                    src={product.shot}
                    alt={product.shotCaption}
                    fill
                    sizes="(max-width: 720px) 100vw, 33vw"
                  />
                </span>
                <span className="v3-shotmeta">
                  <span className="v3-shotname">{product.name}</span>
                  <span className="v3-shotdesc">{product.summary}</span>
                </span>
              </HairlineCell>
            ))}
          </HairlineGrid>
        </Section>
      )}

      {/* The client-feedback band every industry board draws as a dc-import.
          Missed by the first conformance pass because it is not a labeled
          section — see ProofQuotes. */}
      {ind.proofQuoteIds && <ProofQuotes ids={ind.proofQuoteIds} />}

      {ind.faq.length > 0 && (
        <FAQSection faqs={ind.faq} eyebrow="Questions" tone="light" />
      )}

      {/* THE WARM PATH INTO A WEDGE.
          Wedge landing pages are kept out of the global nav and footer on
          purpose — the offer is priced for a qualified cold prospect ("first 10
          free") and advertising it to all traffic burns that inventory. But a
          reader who has scrolled an industry page has self-qualified, so this
          one page may carry the specific offer instead of the generic call.

          Driven from WEDGES, so the link exists only where a door has actually
          been built and cannot point at one that has not. */}
      {wedge ? (
        <CtaBlock
          heading={wedge.title}
          body={wedge.lede}
          primaryLabel={wedge.cta}
          primaryUrl={`/for/${wedge.audience}/${wedge.offer}/`}
          secondaryLabel="All industries"
          secondaryUrl="/industries"
          /* The offer's own terms, not a restatement. The ecommerce artboard
             draws "72 hrs · free · no commitment" under a teardown whose offer
             record says three working days — the drawing and the price list
             disagree, and the price list is the one we have to honor. */
          trustText={wedge.terms.join(' · ')}
        />
      ) : ind.cta ? (
        <CtaBlock {...ind.cta} />
      ) : (
        <CtaBlock
          heading={`Building in ${ind.name.toLowerCase()}?`}
          body="We already know the stack and the edge cases. In 30 minutes we'll tell you where the value is."
          secondaryLabel="All industries"
          secondaryUrl="/industries"
        />
      )}

      {ind.promo && <PromoAside {...ind.promo} />}
    </>
  );
}
