import { LIVE_SERVICES } from '@/data/livePages';
import { mergedSlugs } from '@/data/mergedPages';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SOLUTIONS, CASE_STUDIES, TESTIMONIALS, FEATURED_CLIENTS } from '@/data';
import { WEDGES } from '@/data/wedges';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import QuoteSnippet from '@/components/QuoteSnippet';
import { Button, CaseCard, ClientQuoteCarousel, DetailHero, EmailWorkMarquee, Walkthrough, FlowStrip, GridCellLink, HairlineCell, HairlineGrid, PromoAside, Section, SectionHeader, StatTile, StatusPill, LogoStrip, ArtifactGallery, hasClearedLogos, hasArrivedArtifacts, SolutionArtwork, serviceIcon } from '@/components/v3';
import { pageMeta, NOT_FOUND_META } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const merged = new Set(mergedSlugs('solutions'));
  return SOLUTIONS.filter((s) => !merged.has(s.slug)).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) return NOT_FOUND_META;
  // Plain `title`, not `{ absolute }`: the brand is appended once, by the root
  // template. See the note in services/[slug].
  return pageMeta({
    title: s.seoTitle,
    description: s.seoDesc,
    url: `https://zasyasolutions.com/solutions/${slug}/`,
  });
}


export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) notFound();

  const relatedServices = (s.services ?? []).map((sl) => LIVE_SERVICES.find((x) => x.slug === sl)).filter(Boolean) as typeof LIVE_SERVICES;
  const relatedCases = (s.relatedCases ?? []).map((sl) => CASE_STUDIES.find((x) => x.slug === sl)).filter(Boolean) as typeof CASE_STUDIES;
  const testimonial = TESTIMONIALS.find((t) => t.id === (s.testimonialId ?? ''));
  // A named client's quote gets their portrait and title, not a bare cite.
  const namedClient = FEATURED_CLIENTS.find((c) => c.testimonialId === s.testimonialId);
  // The wedge door this solution is allowed to advertise, if one is built.
  const wedge = WEDGES.find((w) => w.solutionSlug === slug);

  const pageUrl = `https://zasyasolutions.com/solutions/${slug}/`;

  /**
   * `@id` so this node and the two the root layout emits (Organization and
   * ProfessionalService) describe one company rather than three. Three
   * Organization nodes at three levels of detail with nothing joining them is
   * what a parser sees today.
   */
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://zasyasolutions.com/#organization',
    name: 'Zasya Solutions',
    url: 'https://zasyasolutions.com',
    logo: 'https://zasyasolutions.com/assets/logo-black.png',
  };

  /**
   * `name` is `title`, not `shortTitle`. `shortTitle` is the nav label — this
   * page was telling answer engines its entity was called "Lifecycle Email",
   * a two-word fragment, while its own `<title>` and `<h1>` said otherwise.
   * `title` is the record's full name and had no renderer, so nothing else
   * moves. The nav label survives as `alternateName`.
   *
   * `serviceType` previously carried `tag` — "Growth" — which is the internal
   * ecosystem layer, not a type of service. A wrong value is worse than none,
   * so the layer moves to `category`, where a taxonomy grouping belongs.
   *
   * `hasOfferCatalog` reuses `builds`, which is already the itemised
   * deliverable list rendered under "Specific deliverables." No new copy, and
   * nothing here is a metric, so no claims-register row is implicated.
   */
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    alternateName: s.shortTitle,
    description: s.seoDesc,
    provider: { '@id': 'https://zasyasolutions.com/#organization' },
    url: pageUrl,
    category: s.tag,
    areaServed: 'Worldwide',
    ...(s.builds.length > 0 ? {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: s.title,
        itemListElement: s.builds.map((build) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: build },
        })),
      },
    } : {}),
  };

  /**
   * The walkthrough is a real hosted video and had no markup at all, so the one
   * asset on the page that search and answer engines cannot read from the DOM
   * was also invisible to them in structured data. `uploadDate` is required by
   * Google for a video result; it comes from the record rather than a literal
   * so it cannot quietly describe the wrong file.
   */
  const videoSchema = s.walkthrough ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: s.walkthrough.title,
    description: s.walkthrough.lede,
    contentUrl: s.walkthrough.src.split('#')[0],
    uploadDate: s.walkthrough.uploadDate,
    /* The poster may be a site-relative path or a full URL — the current one is
       hosted off-site. Prefixing the domain unconditionally produced
       `https://zasyasolutions.comhttps://…`, which is malformed structured data
       and exactly the class of error nothing would have flagged. */
    thumbnailUrl: s.walkthrough.poster
      ? /^https?:\/\//.test(s.walkthrough.poster)
        ? s.walkthrough.poster
        : `https://zasyasolutions.com${s.walkthrough.poster}`
      : undefined,
    publisher: { '@id': 'https://zasyasolutions.com/#organization' },
  } : null;

  const faqSchema = s.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://zasyasolutions.com/solutions/' },
      { '@type': 'ListItem', position: 3, name: s.shortTitle, item: pageUrl },
    ],
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={serviceSchema} />
      {videoSchema && <JsonLd data={videoSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      {/* The outcome chips that used to sit in `meta` are gone. No `solution-*`
          artboard draws them — the drawn hero is eyebrow, h1, lede, two buttons
          and the mono note — and §05's don't-list is explicit that the index
          card's three outcomes are not to be repeated lower down the page.
          /solutions already carries them, on the card that links here. */}
      <DetailHero
        eyebrow={s.tag ? `Solution · ${s.tag}` : 'Solution'}
        title={s.h1}
        sub={s.desc}
        secondaryHref="/case-studies"
        secondaryLabel="See case studies"
        art
        h1MaxCh={22}
        note={s.heroNote}
        meta={s.klaviyoBadge ? <StatusPill label="Klaviyo Partner Program" tone="accent" /> : undefined}
      >
        {/* BrandGuidelines §11: one composition per page family, and a solution
            page is the pipeline family — "inputs in, outcome out".

            ⚠️ THE EMAIL PAGE USED TO OVERRIDE THIS with `heroArt: 'growth-loop'`,
            on the argument that lifecycle email is a compounding loop rather
            than a pipeline. True about the *program*, wrong about the *page*:
            `solution-email-marketing-automation.dc.html` draws `SolutionArtwork`
            like every other solution board, and the growth loop belongs to
            /email-marketing-agency, which is where that argument is made. The override
            was the single biggest reason the two pages read as the same page.
            The family is the distinction; do not reintroduce a per-page
            exception here. */}
        <SolutionArtwork variant={s.slug} />
      </DetailHero>

      {/* ── Thesis ─────────────────────────────────────────────────────────
          BrandGuidelines §07 fixes the band order for a detail page and says
          sections may be dropped, never reordered. The V4 blocks below
          (proofStat, walkthrough, emailWork, productProof) were drawn for
          `lp-lifecycle-email`, a landing page, and had been prepended here —
          so the argument opened on proof and stated the problem three times.
          They now sit in the Proof band where the
          drawing puts them. Each is still gated on its own field, so the
          eight solutions that set none of them render exactly as before. */}

      {/* ② Problems — tint, and one band rather than two.
          Every `solution-*` artboard draws a single `.85fr/1.15fr` split whose
          right column is the thesis paragraph *followed by* four symptom
          bullets. This had shipped as two bands: the paragraph on white and the
          bullets in a second, tinted band paired with `whoFor`. That is what
          opened the light half on the wrong ground and put the first `tint→tint`
          run on the page. `whoFor` has no drawn home — see the note on the
          field in src/data/index.ts. */}
      <Section tone="tint">
        <SectionHeader eyebrow="The problem" title="Why this matters now." lede={s.problem} titleMaxCh={26} ledeMaxCh={62} />
        <HairlineGrid cols={2}>
          {s.signs.map((sign) => (
            <HairlineCell key={sign}>
              <p className="v3-cell-body--prose">{sign}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      {/* The refusal band is gone. BrandGuidelines §01 rule 3 still holds —
          "the refusals are the most credible sentences on the site" — but §07
          outranks it on where a band may go, and no `solution-*` artboard draws
          one. `contextNote` stays in the spine so a drawn home can be given to
          it later; see the note on the field in src/data/index.ts. */}

      {/* One lifecycle flow, drawn. Replaces the `successLooks` prose wall on
          pages that have a flow to show. The chips are V3's own flow vocabulary,
          which is dark-only — hence the section tone. */}
      {s.flowMap && (
        <Section tone="dark">
          <SectionHeader
            eyebrow="What a flow actually looks like"
            title="One flow, start to finish."
            lede={s.flowMap.caption}
            tone="dark"
          />
          <div className="v3-section-action">
            <StatusPill label={`Trigger · ${s.flowMap.trigger}`} tone="accent" />
          </div>
          <div className="v3-section-action">
            <FlowStrip
              steps={s.flowMap.steps.map((step, i) => ({
                index: String(i + 1).padStart(2, '0'),
                label: step.label,
              }))}
            />
          </div>
        </Section>
      )}

      {/* ③ Deliverables — the claim and what it is built on, in one frame.
          Two `SectionHeader`s side by side put a clamp(27,3.5vw,45) display
          heading inside each half of what the artboards draw as a card; the
          drawn heading is an h3 at clamp(18,2vw,22) and the second cell carries
          the tint. Same construction the industry pages were corrected to, with
          the uneven track the `solution-*` artboards draw. */}
      <Section>
        <div className="v3-pairgrid v3-pairgrid--wide" data-r="split">
          <div>
            <span className="v3-eyebrow">What we build</span>
            <h3 className="v3-pair-title">Specific deliverables.</h3>
            <ul className="v3-prose">
              {s.builds.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="v3-eyebrow">Typical integrations</span>
            <h3 className="v3-pair-title">Connects with your stack.</h3>
            <ul className="v3-outcard-list">
              {s.integrations.map((intg) => (
                <li key={intg}>{intg}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ④ How the engagement runs — tint, which is the only thing that moved.
          The artboards label these cells `Week 1 / Week 2 / Weeks 3–5 / Final
          week`; `roadmap[].phase` carries `01`–`04` and no duration. A week
          count is a claim about delivery time, so the drawn labels are the
          drawing being ahead of the data — the same call recorded for the
          three chips on the case cards (doc/v4-conformance.md §3). */}
      {s.roadmap.length > 0 && (
        <Section tone="tint">
          <SectionHeader
            eyebrow="Implementation roadmap"
            title="How an engagement unfolds."
            lede="Each phase has a defined deliverable. You can see working software weekly, not at the end."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={4}>
            {s.roadmap.map((r) => (
              <HairlineCell key={r.phase}>
                <p className="v3-cell-n">PHASE / {r.phase}</p>
                <h3 className="v3-cell-title">{r.title}</h3>
                {/* `--prose`: the phase body is a sentence, and the cell beside it in
                    the services grid renders one at 14/24 in the body face. Without
                    it this ran as 11.5px JetBrains Mono — two faces for the same kind
                    of copy, on one page. */}
                <p className="v3-cell-body v3-cell-body--prose">{r.body}</p>
              </HairlineCell>
            ))}
          </HairlineGrid>
        </Section>
      )}

      {/* ⑤ Scope — the band that had never been built. Six numbered cells on
          every one of the nine artboards; `scope` is required and fixed at six
          for the reason recorded on the field. Titles only, no body, and the
          cells are not links: they are a list of what gets automated, not an
          index of six destinations. */}
      <Section>
        <SectionHeader eyebrow="Scope" title="What gets automated." titleMaxCh={26} />
        <HairlineGrid cols={3} tone="light">
          {s.scope.map((item, i) => (
            <HairlineCell key={item}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{item}</h3>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      {/* "What success looks like" is gone with the refusal band, and for the
          same reason — authored prose that no drawn band carries. `successLooks`
          stays in the spine; see the note on the field in src/data/index.ts. */}

      {/* Before / after — both columns derived from the linked case study.
          ⚠️ Wired, and set on none of the nine, so it renders nowhere today.
          No `solution-*` artboard draws this band: populating `beforeAfter`
          would insert a tint band between Scope (white) and Services (tint)
          and put the page back off its drawn metre. The book's §10 figure map
          does want a before/after on solution pages — as a *figure*, inside a
          drawn band, not as a tenth section. Draw it before filling it. */}
      {s.beforeAfter && (
        <Section tone="tint">
          <SectionHeader eyebrow="Before and after" title="What changed, specifically." />
          <div className="v3-twoup v3-twoup--even" data-r="two">
            <div>
              <p className="v3-cell-n">BEFORE</p>
              <ul className="v3-prose">
                {s.beforeAfter.before.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="v3-cell-n">AFTER</p>
              <ul className="v3-prose">
                {s.beforeAfter.after.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="v3-section-action">
            <p className="v3-cell-body">{s.beforeAfter.source}</p>
          </div>
        </Section>
      )}

      {/* ⑥ Services — tint, and a hairline card grid rather than an index list.
          The artboards draw three columns of title · sentence · `Detail →`.
          `IndexRow` renders a numbered table row, and `GridCellLink`'s default
          `bodyCut="meta"` set the sentence at the 11.5px mono meta size, which
          is the defect its own doc comment names. */}
      {relatedServices.length > 0 && (
        <Section tone="tint">
          <SectionHeader
            eyebrow="Services involved"
            title="The capability stack."
            lede="Solutions combine services. Here is what we typically bring to this engagement."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={3}>
            {relatedServices.map((sv) => (
              <GridCellLink
                key={sv.slug}
                href={`/services/${sv.slug}`}
                icon={serviceIcon(sv.slug)}
                title={sv.title}
                body={sv.desc}
                bodyCut="prose"
                detail
              />
            ))}
          </HairlineGrid>
        </Section>
      )}

      {/* The product grid and the related-reading grid are gone: neither is
          drawn on any `solution-*` artboard, and between them they were half
          the reason this template ran four bands long.

          ⚠️ They were also this page's only links into /products and /insights,
          and the footer carries neither. If that internal linking is wanted
          back, the band to draw is `productProof` — three sibling artboards
          already draw it, on ink, after the call to action. Do not restore
          these two by re-adding a section here. */}

      {relatedCases.length > 0 && (
        <Section>
          <SectionHeader eyebrow="Selected work" title="Proof from the field." titleMaxCh={26} />
          <HairlineGrid cols={2}>
            {relatedCases.map((cs) => (
              <CaseCard
                key={cs.slug}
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
      )}

      {/* Proof — real numbers, read before the argument starts. Every value here
          is copied from a CASE_STUDIES entry; see the note in src/data/index.ts. */}
      {s.proofStat && (
        <Section tone="tint">
          <SectionHeader eyebrow="Proof" title="The numbers from this work." />
          <HairlineGrid cols={3}>
            {s.proofStat.stats.map((stat) => (
              <HairlineCell key={stat.label}>
                <StatTile value={stat.value} label={stat.label} size="lg" accentValue />
              </HairlineCell>
            ))}
          </HairlineGrid>
          <div className="v3-section-action">
            <p className="v3-cell-body">{s.proofStat.source}</p>
          </div>
        </Section>
      )}

      {s.walkthrough && (
        <Walkthrough
          eyebrow={s.walkthrough.eyebrow}
          title={s.walkthrough.title}
          lede={s.walkthrough.lede}
          note={s.walkthrough.note}
          src={s.walkthrough.src}
          poster={s.walkthrough.poster}
          label={s.walkthrough.label}
        />
      )}

      {/* The creatives are ours to show — our design work, not a client's
          account data — which is why this band renders where `artifacts` and
          `logoStrip` still cannot. */}
      {s.emailWork && (
        <Section tone="deep">
          <SectionHeader
            eyebrow={s.emailWork.eyebrow}
            dot
            title={s.emailWork.title}
            lede={s.emailWork.lede}
            tone="dark"
            titleMaxCh={26}
            ledeMaxCh={64}
          />
          <EmailWorkMarquee />
          <p className="v3-emailwork-note">{s.emailWork.note}</p>
        </Section>
      )}

      {/* Logos are their own band, gated on their own data.
          They used to render INSIDE the proof section above, which meant a
          solution with cleared logos but no `proofStat` could never show them —
          the permission had been granted and the page would still have drawn
          nothing. Invisible today either way: every entry is src-less, so
          LogoStrip returns null by design. See components/v3/Blocks.tsx. */}
      {/* ⚠️ GATED ON CLEARED CONTENT, NOT ON THE DATA EXISTING. `s.logoStrip` is
          defined on this solution and every entry is src-less, so LogoStrip
          returns null — and this Section used to render anyway, putting an
          empty tinted band with full section padding on the page. It read as
          breathing room, which is why it survived the whole port. */}
      {hasClearedLogos(s.logoStrip?.logos) && s.logoStrip && (
        <Section tone="tint">
          <LogoStrip intro={s.logoStrip.intro} logos={s.logoStrip.logos} />
        </Section>
      )}

      {/* Screenshots of the shipped work. Self-hiding while the images are
          outstanding — see the component for why a placeholder grid is worse
          than no grid. */}
      {hasArrivedArtifacts(s.artifacts?.items) && s.artifacts && (
        <Section>
          <ArtifactGallery intro={s.artifacts.intro} items={s.artifacts.items} />
        </Section>
      )}

      {s.faq.length > 0 && (
        <FAQSection faqs={s.faq} eyebrow={`${s.shortTitle} · FAQ`} />
      )}

      {/* The cross-link up to the paired landing page. Reciprocal — the LP
          links back down here. Each says what the *other* page is for rather
          than restating its own name. */}
      {s.landingPage && (
        <Section tone="tint">
          <div className="v3-crosslink">
            <p className="v3-cell-body">{s.landingPage.note}</p>
            <Button href={s.landingPage.href} variant="out">
              {s.landingPage.label}
            </Button>
          </div>
        </Section>
      )}

      {/* THE WARM PATH INTO A WEDGE — the same trade /industries/[slug] makes.
          Wedge landing pages stay out of the nav and footer because the offer
          is priced for a qualified cold prospect ("first 10 free") and showing
          it to all traffic burns that inventory. A reader who has scrolled a
          solution page has self-qualified, so this one page may name the offer
          instead of making the generic call.

          ⚠️ UNLESS THE SOLUTION HAS A LANDING PAGE. Where one exists, the LP
          owns the offer and this page defers to the generic value call — the
          two pages were closing on a byte-identical CTA, which is the last
          place a catalog entry and a landing page should agree. A reader
          browsing the menu has not asked for a priced offer; a reader who
          scrolled the LP has.

          Driven from WEDGES, so the link exists only where a door has actually
          been built and cannot point at one that has not. */}
      {wedge && !s.landingPage ? (
        <CtaBlock
          heading={wedge.title}
          body={wedge.lede}
          primaryLabel={wedge.cta}
          primaryUrl={`/for/${wedge.audience}/${wedge.offer}/`}
          secondaryLabel="See relevant work"
          secondaryUrl="/case-studies"
        />
      ) : (
        <CtaBlock
          heading={s.cta?.heading ?? s.heroCTA}
          body={s.cta?.body}
          primaryLabel={s.cta?.primaryLabel}
          primaryUrl={s.cta?.primaryUrl}
          secondaryLabel={s.cta?.secondaryLabel}
          secondaryUrl={s.cta?.secondaryUrl}
          trustText={s.cta?.trustText}
        />
      )}

      {/* Zasya-owned product proving the same capability end to end.
          After the call to action, on ink — which is where
          `solution-crm-lead-automation`, `solution-internal-tools-dashboards`
          and `solution-mvp-to-platform` all draw it, as a tenth band past the
          accent close. It had been rendering mid-page, before the FAQ.
          Only `email-marketing-automation` sets the data today; the three
          slugs whose artboards draw the band do not have it, and inventing
          copy for them is not this change. */}
      {s.productProof && (
        <Section tone="deep">
          <div className="v3-twoup" data-r="two">
            <SectionHeader eyebrow={s.productProof.eyebrow} title={s.productProof.heading} tone="dark" titleMaxCh={26} />
            <div>
              <div className="v3-prose v3-prose--dark">
                <p className="v3-prose-lead">{s.productProof.body}</p>
                <ul>
                  {s.productProof.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="v3-section-action">
                <Button href={`/products/${s.productProof.slug}`} variant="pri">
                  Explore the platform
                </Button>
              </div>
            </div>
          </div>
        </Section>
      )}

      {s.promo && <PromoAside {...s.promo} />}
    </>
  );
}
