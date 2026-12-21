import { LIVE_SERVICES, LIVE_SOLUTIONS } from '@/data/livePages';
import { Fragment, type ReactNode } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CASE_STUDIES, PRODUCTS } from '@/data';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';
import {
  Button,
  CaseCard,
  DetailHero,
  GridCellLink,
  HairlineCell,
  HairlineGrid,
  Section,
  SectionHeader,
  StatusPill,
  serviceIcon,
} from '@/components/v3';
import { pageMeta, NOT_FOUND_META } from '@/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * The drawn bands cap; these did not.
 *
 * `solution-*` draws Scope at six cells on all nine artboards and §06 puts
 * disclosure rows at "three to five per page". This template rendered every
 * array it was given, so `folioripple` ran 14 capabilities, 19 use cases and
 * 10 FAQs — 45 rows across three consecutive bands, against a sibling
 * template that caps at six.
 *
 * ⚠️ NOTHING IS DELETED. The surplus stays in `src/data/index.ts` and is still
 * read by `llms.txt`; these two numbers decide only what the *page* draws. The
 * product copy carries honesty clauses that `doc/v4-conformance.md` §5e marks
 * non-negotiable — DialonCloud being the system your own AI connects to over
 * MCP rather than an AI of its own, telephony being entirely Twilio — so an
 * item is reordered into the first six, never dropped
 * to make room.
 */
const CAP_CELLS = 6;
const CAP_FAQ = 5;

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return NOT_FOUND_META;
  // Authored, not composed. `${name} — ${tagline}` ran to 122 characters on
  // IamVector, and `heroDesc` — the hero's body paragraph — was being served as
  // the meta description at 384-481 characters on all four products.
  return pageMeta({
    title: p.seoTitle,
    description: p.seoDesc,
    url: `https://zasyasolutions.com/products/${slug}/`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) notFound();

  const heroCtas = p.primaryCTAs && p.primaryCTAs.length > 0
    ? p.primaryCTAs
    : [
        { label: 'Request access', href: '/contact' },
        { label: 'Book a demo', href: '/contact' },
      ];

  const primaryCta = heroCtas[0];
  const secondaryCta = heroCtas[1];
  const tertiaryCta = heroCtas[2];
  const statusTone = p.status?.toLowerCase().includes('beta') ? 'beta' : 'live';

  const relatedServices = (p.relatedServiceSlugs ?? [])
    .map((serviceSlug) => LIVE_SERVICES.find((s) => s.slug === serviceSlug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  // `worksIn` already carries typed `case:<slug>` references and /products
  // resolves them (worksInLinks, products/page.tsx:100). The four product detail
  // pages rendered services and solutions and no case at all — so the page
  // describing the software did not link the page describing what it did.
  const relatedCases = p.worksIn
    .filter((ref) => ref.startsWith('case:'))
    .map((ref) => CASE_STUDIES.find((c) => c.slug === ref.slice('case:'.length)))
    .filter(Boolean) as typeof CASE_STUDIES;

  const relatedSolutions = (p.relatedSolutionSlugs ?? [])
    .map((solutionSlug) => LIVE_SOLUTIONS.find((s) => s.slug === solutionSlug))
    .filter((s): s is NonNullable<typeof s> => !!s);

  /**
   * One band, not two.
   *
   * These shipped as "Connected Zasya services." and "Connected Zasya
   * solutions." — the same hairline grid twice, under two headings that differ
   * by one word, immediately above a third grid of case cards. Three
   * consecutive card bands is what made the foot of this page unreadable.
   *
   * `kicker` carries the kind because the icon cannot: `SERVICE_ICON` is an
   * exhaustive map over `SERVICES` and nothing else has one (see the note on
   * the set in components/v3/BlockIcons.tsx), so a mixed band would otherwise
   * have glyphs on half its cells and nothing on the rest.
   */
  const connectedWork: Array<{
    key: string;
    kicker: string;
    href: string;
    title: string;
    body: string;
    icon: ReturnType<typeof serviceIcon>;
  }> = [
    ...relatedServices.map((sv) => ({
      key: `service-${sv.slug}`,
      kicker: 'Service',
      href: `/services/${sv.slug}`,
      title: sv.title,
      body: sv.desc,
      icon: serviceIcon(sv.slug),
    })),
    ...relatedSolutions.map((sl) => ({
      key: `solution-${sl.slug}`,
      kicker: 'Solution',
      href: `/solutions/${sl.slug}`,
      title: sl.title,
      body: sl.desc,
      icon: null,
    })),
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    description: p.heroDesc ?? p.desc,
    applicationCategory: p.kind,
    operatingSystem: 'Web',
    author: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/products/${slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://zasyasolutions.com/products/' },
      { '@type': 'ListItem', position: 3, name: p.name, item: `https://zasyasolutions.com/products/${slug}/` },
    ],
  };

  // The page draws five; the schema still answers all of them. A cap on the
  // rendered band is a layout decision and `FAQPage` is not a layout.
  const faqSchema = p.faq && p.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: p.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  /**
   * The light half of the metre, computed rather than written down.
   *
   * §07: "sections alternate between the light pair (white, tint)" and
   * "sections may be dropped, never reordered". Every band below the hero is
   * conditional on data that three of the four products carry and the fourth
   * may not, and the tone used to be hardcoded on each `Section` — so dropping
   * one band flipped every band after it onto the wrong ground. The white
   * "What makes it different" band was one `whatMakesDifferent` away from
   * running `tint → tint`, which is the same §07 break `About.dc.html` was
   * corrected for.
   *
   * Same construction as `services/[slug]:610`, for the same reason. A band
   * added here inherits the alternation instead of having to remember it.
   */
  const lightBands: Array<{ key: string; node: (tone: 'light' | 'tint') => ReactNode }> = [];

  // ② The thesis. This was band 3, on white, below two list bands — so the one
  //    paragraph saying why the product exists sat under a table of features.
  if (p.whatMakesDifferent) {
    lightBands.push({
      key: 'thesis',
      node: (tone) => (
        <Section tone={tone}>
          <div className="v3-twoup" data-r="two">
            <SectionHeader eyebrow="Differentiator" title="What makes it different." titleMaxCh={26} />
            <div>
              {p.differentCells ? null : <p className="v3-thesis-lede">{p.whatMakesDifferent}</p>}
            </div>
          </div>
          {p.differentCells && (
            <HairlineGrid cols={3}>
              {p.differentCells.map((c, i) => (
                <HairlineCell key={c.title}>
                  <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="v3-cell-title">{c.title}</h3>
                  <p className="v3-cell-body v3-cell-body--prose">{c.body}</p>
                </HairlineCell>
              ))}
            </HairlineGrid>
          )}
        </Section>
      ),
    });
  }

  // ③ The opposed pair — the construction the `solution-*` boards draw for two
  //    related half-bands, an h3 at clamp(18,2vw,22) rather than two section
  //    `h2`s competing for the same band.
  lightBands.push({
    key: 'pair',
    node: (tone) => (
      <Section tone={tone}>
        <div className="v3-pairgrid v3-pairgrid--wide" data-r="split">
          <div>
            <span className="v3-eyebrow">Typical integrations</span>
            <h3 className="v3-pair-title">Connects with your stack.</h3>
            <ul className="v3-outcard-list">
              {p.integrations.map((intg) => (
                <li key={intg}>{intg}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="v3-eyebrow">Access</span>
            <h3 className="v3-pair-title">How to get started.</h3>
            <div className="v3-prose">
              <p>{p.access}</p>
            </div>
            <div className="v3-section-action">
              <Button href={primaryCta?.href ?? '/contact'} variant="pri">
                {primaryCta?.label ?? 'Contact team'}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    ),
  });

  // ④ Capabilities. Was an `IndexRow` list: a `60px 1fr 1.25fr` grid whose
  //    third and widest column this page never filled — every other IndexRow
  //    caller passes `copy` or `meta` — so ten rows each carried half a row of
  //    dead space. The drawn band for a list of named things is the hairline
  //    grid, and it has somewhere to put the name.
  lightBands.push({
    key: 'capabilities',
    node: (tone) => (
      <Section tone={tone}>
        <SectionHeader
          eyebrow="Product highlights"
          title="Key capabilities."
          lede="What the product does, in the order it matters to the teams running it."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {p.highlights.slice(0, CAP_CELLS).map((h, i) => (
            <HairlineCell key={h}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{h}</h3>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>
    ),
  });

  // ⑤ Where it fits. Same correction as ④, and the rows are no longer links:
  //    all eighteen used to point at the same href, so a page of use cases was
  //    eighteen links to /contact.
  lightBands.push({
    key: 'usecases',
    node: (tone) => (
      <Section tone={tone}>
        <SectionHeader
          eyebrow="Use cases"
          title="Where it fits."
          lede="The workflows this was built around, and the ones it has been put to since."
          titleMaxCh={26}
          ledeMaxCh={62}
        />
        <HairlineGrid cols={3}>
          {p.useCases.slice(0, CAP_CELLS).map((uc, i) => (
            <HairlineCell key={uc}>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{uc}</h3>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>
    ),
  });

  // ⑥ Connected work — the merged band. `bodyCut="prose"` is the whole reason
  //    the foot of this page read in a different typeface from the rest of the
  //    site: the default `meta` cut sets the body at 11.5px JetBrains Mono,
  //    which is right for a dot-separated line of facts and wrong for a
  //    sentence. Every other caller on the site passes it; this was the one
  //    that did not. See the note on `bodyCut` in components/v3/Blocks.tsx.
  if (connectedWork.length > 0) {
    lightBands.push({
      key: 'connected',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader
            eyebrow="Connected work"
            title="Where this shows up in the work."
            lede="The services and solution paths this product came out of — and the ones it is still wired into."
            titleMaxCh={26}
            ledeMaxCh={62}
          />
          <HairlineGrid cols={3}>
            {connectedWork.map((c) => (
              <GridCellLink
                key={c.key}
                href={c.href}
                icon={c.icon}
                kicker={c.kicker}
                title={c.title}
                body={c.body}
                bodyCut="prose"
                detail
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  // ⑦ Proof.
  if (relatedCases.length > 0) {
    lightBands.push({
      key: 'proof',
      node: (tone) => (
        <Section tone={tone}>
          <SectionHeader eyebrow="Proof" title="What we built with it." titleMaxCh={26} />
          <HairlineGrid cols={2}>
            {relatedCases.map((c) => (
              <CaseCard
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                label={c.client}
                proof={c.hasVideo ? 'Client video testimonial' : c.proofLabel}
                title={c.shortTitle ?? c.title}
                summary={c.summary}
              />
            ))}
          </HairlineGrid>
        </Section>
      ),
    });
  }

  // ⑧ FAQ takes its ground from the same sequence. `FAQSection` grew the `tone`
  //    prop for exactly this — a block that fixes its own ground breaks the
  //    alternation wherever the page needs the other one.
  if (p.faq.length > 0) {
    lightBands.push({
      key: 'faq',
      node: (tone) => (
        <FAQSection faqs={p.faq.slice(0, CAP_FAQ)} eyebrow={`${p.name} · FAQ`} tone={tone} />
      ),
    });
  }

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* ① The hero ground is --ink for every product, not p.color. V3 has no
          per-page hero tint in any of its 16 mockups; the per-product accent
          rides the product name instead. */}
      <DetailHero
        eyebrow={p.kind}
        title={
          <>
            <span className="v3-h1-accent" style={{ color: p.accent }}>{p.name}</span>
            <span>{p.tagline}</span>
          </>
        }
        sub={p.heroSub ?? p.heroDesc ?? p.desc}
        note={p.heroNote}
        primaryHref={primaryCta?.href ?? '/contact'}
        primaryLabel={primaryCta?.label ?? 'Contact team'}
        secondaryHref={secondaryCta?.href}
        secondaryLabel={secondaryCta?.label}
      >
        <div className="v3-detail-side">
          {p.status && <StatusPill label={p.status} tone={statusTone === 'live' ? 'solid' : 'dim'} />}
          {/* The product itself, where the other detail families draw an SVG
              composition (BrandGuidelines §11). This was a `ConsoleIndex` of
              `highlights.slice(0, 4)` — the same four the capabilities band
              draws again as cells 01-04, about 600px further down.

              ⚠️ A screenshot publishes whatever is legible in it, and this one
              is above the fold. `scripts/shoot.mjs` carries the gate; two of
              the four files were already replaced for showing live client data.
              Re-read it and doc/v4-conformance.md §5e before recapturing. */}
          <div className="v3-hero-shot">
            <Image
              src={p.shot}
              alt={p.shotCaption}
              fill
              sizes="(max-width: 1080px) 100vw, 40vw"
              priority
            />
            <span className="v3-hero-shot-cap">{p.shotCaption}</span>
          </div>
          {tertiaryCta && (
            <Button href={tertiaryCta.href} variant="plain" className="v3-detail-tertiary">
              {tertiaryCta.label}
            </Button>
          )}
        </div>
      </DetailHero>

      {lightBands.map(({ key, node }, i) => (
        <Fragment key={key}>{node(i % 2 === 0 ? 'tint' : 'light')}</Fragment>
      ))}

      <CtaBlock />

      {/* ⑩ After the close, on ink — where `solutions/[slug]` puts `productProof`
          for the same reason: three sibling artboards draw that band as a tenth
          section rather than a mid-page interruption.

          The sub-label was `.v3-legal-n`, the legal pages' numbering class, on a
          product page. `.v3-cell-n` is the same mono cut with a home here. */}
      {(p.builtByProofLine || p.whatProves) && (
        <Section tone="deep">
          <SectionHeader eyebrow="Built by Zasya Solutions" title="One of our own products." tone="dark" titleMaxCh={26} />
          <div className="v3-prose v3-prose--dark">
            {p.ecosystemLine ? (
              <p>{p.ecosystemLine}</p>
            ) : (
              <>
                <p>
                  This product is one of Zasya&apos;s own products: practical workflows, clean user experience, and automation where it adds value.
                </p>
                {p.whatProves && (
                  <>
                    <p className="v3-cell-n">What this proves about Zasya</p>
                    <p>{p.whatProves}</p>
                  </>
                )}
              </>
            )}
          </div>
        </Section>
      )}
    </>
  );
}
