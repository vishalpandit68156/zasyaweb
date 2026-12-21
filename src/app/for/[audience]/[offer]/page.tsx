import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CASE_STUDIES, FEATURED_CLIENTS, INDUSTRIES, TESTIMONIALS } from '@/data';
import { WEDGES, findWedge, wedgeParams } from '@/data/wedges';
import JsonLd from '@/components/JsonLd';
import WedgeForm from '@/components/WedgeForm';
import FAQSection from '@/components/FAQSection';
import QuoteSnippet from '@/components/QuoteSnippet';
import {
  ClientQuoteCarousel,
  HairlineCell,
  LandingArtwork,
  LogoLockup,
  HairlineGrid,
  MechanismMap,
  Section,
  SectionHeader,
} from '@/components/v3';
import {
  BuiltByUs,
  ComparisonBlock,
  FounderNote,
  HeroArt,
  ProofBand,
  ReviewBlock,
  WorkBlock,
} from '@/components/WedgeBlocks';
import { BlockIcon } from '@/components/v3/BlockIcons';
import { getTeam } from '@/lib/folioripple';
import { resolveSender, type ResolvedSender } from '@/lib/sender';
import { socialMeta, NOT_FOUND_META } from '@/lib/seo';

/**
 * The wedge landing page — Tier 1 of the funnel.
 *
 * ONE TEMPLATE, EVERY DOOR. Rendered from `src/data/wedges.ts`. Design one page
 * and parameterise it; design four and you get four different pages.
 *
 * ── No nav and no footer, AND still a chassis page ──────────────────────────
 *
 * Those are two separate requirements, and the first version of this file only
 * met the first. It dropped the chrome correctly and then rebuilt hero,
 * sections and grids by hand, so it stopped looking like the rest of the site:
 * right tokens, wrong furniture.
 *
 * It is built on `PageHero`, `Section`, `SectionHeader` and `HairlineGrid` now,
 * which is safe because **none of those primitives contains navigation**. Every
 * link on a chassis page comes from `Nav`, `Footer`, or a caller-supplied prop.
 * So the page inherits the site's section rhythm, type scale, tint/dark bands
 * and hairline grids while carrying no menu at all.
 *
 * The only bespoke furniture left is the slim logo bar at the top and the legal
 * line at the bottom, which stand in for the chrome that was removed.
 *
 * ── The link rule ───────────────────────────────────────────────────────────
 *
 * FOUR LINKS: the logo (home), the privacy policy, **one link to this offer's
 * case study**, and nothing else. No solutions menu, no case-study index, no
 * "explore our work" — `../../zasya-strategy/04-funnel.md` §2. A prospect who
 * arrives from a cold email and starts browsing the 17-service menu has left
 * the funnel, and that menu is the thing the ecosystem positioning replaced.
 *
 * ⚠️ THIS RULE LAPSED ONCE, SILENTLY, AND THE COMMENT DID NOT NOTICE.
 * `ChromeGate` was deleted because the V4 landing artboards draw `SiteNav` and
 * `SiteFooter`, and from then until 2026-09-07 a built wedge served roughly
 * **sixty** links — the whole nav, the whole footer, both menus — while this
 * comment still claimed a budget of three. The two sources of record genuinely
 * disagree; the owner resolved it in favour of the funnel doc, and `SiteChrome`
 * now gates the chrome off every `/for/*` path.
 *
 * **Check it by counting, not by reading.** `grep -o 'href="[^"]*"'` over
 * `.next/server/app/for/**.html` after a build is the test; the JSX in this
 * file looked correct throughout the period it was wrong, because the links
 * were coming from the layout.
 *
 * WHY THE CASE STUDY IS NOT A LEAK. It is Tier 2 of the same funnel — 04-funnel
 * §1 models the journey as *touch 2 → case study, touch 3 → wedge* — so the
 * proof page is inside the funnel rather than outside it. It is the page a
 * prospect wants before handing over an email, and sending them there deepens
 * the sale instead of dispersing it. That is the whole test for adding a link
 * here: does it argue, or does it browse?
 *
 * ⚠️ IF YOU ADD A FIFTH LINK, justify it against that test in this comment.
 *
 * ONE OFFER SHAPE (T-29175). Both `kind`s now lead with a free audit and a
 * written plan, so the terms chips sit with the offer and "What happens next"
 * closes the argument. `kind` stays as a data field; it no longer changes the
 * layout.
 *
 * ⚠️ INDEXABLE, BUT NOT IN THE NAV. The launch gate is "no segment sends until
 * its landing page and case study are live AND indexable". These pages carry no
 * `noindex` of their own; site-wide indexing is still governed by
 * NEXT_PUBLIC_ALLOW_INDEXING.
 */

/**
 * T-30340: "Who you'll hear from". ONE line (photo, name, title), never a grid
 * or a card set. Initials stand in when there is no usable photo, the same way
 * /team/ does it. The photo is decorative next to the name, so its alt is empty.
 */
function SenderLine({ sender }: { sender: ResolvedSender }) {
  const initials = sender.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  return (
    <div className="wedge-sender">
      <p className="wedge-sender-label">Who you&rsquo;ll hear from</p>
      <div className="wedge-sender-row">
        {sender.photo ? (
          <div className="v3-person-photo wedge-sender-photo">
            <Image src={sender.photo} alt="" width={112} height={112} sizes="56px" />
          </div>
        ) : (
          <div className="v3-person-photo v3-person-photo--initials wedge-sender-photo" aria-hidden="true">
            <span>{initials}</span>
          </div>
        )}
        <p className="wedge-sender-who">
          <b>{sender.name}</b>
          <span>{sender.title}</span>
        </p>
      </div>
    </div>
  );
}

interface Props {
  params: Promise<{ audience: string; offer: string }>;
}

export async function generateStaticParams() {
  return wedgeParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { audience, offer } = await params;
  const wedge = findWedge(audience, offer);
  if (!wedge) return NOT_FOUND_META;
  const url = `https://zasyasolutions.com/for/${audience}/${offer}/`;
  return {
    title: wedge.seoTitle,
    description: wedge.seoDesc,
    alternates: { canonical: url },
    ...socialMeta({ title: wedge.seoTitle, description: wedge.seoDesc, url }),
  };
}

export default async function WedgePage({ params }: Props) {
  const { audience, offer } = await params;
  const wedge = findWedge(audience, offer);
  const industry = INDUSTRIES.find((x) => x.slug === wedge?.industrySlug);
  if (!wedge) notFound();

  // Read from the same roster /team/ uses, so the title and photo cannot drift.
  // getTeam() is cached for a day, so the page stays statically rendered.
  const sender = wedge.sender ? resolveSender(wedge.sender, await getTeam()) : undefined;
  const hasLeaks = Boolean(wedge.flow?.steps.some((step) => step.leak));
  const pageUrl = `https://zasyasolutions.com/for/${audience}/${offer}/`;

  /**
   * ── Structured data, and why a wedge earns it more than a catalog page ──
   *
   * Every other detail route on this site carries Service + FAQPage +
   * BreadcrumbList. These pages carried nothing at all, which was backwards:
   * a wedge is the only page here that states **a fixed scope**, which is what
   * an answer engine repeats when someone asks what a thing is. (It also stated
   * a price and a turnaround until T-29175; both are gone from copy and markup.)
   *
   * ⚠️ NO BreadcrumbList. A breadcrumb asserts a hierarchy — Home › For ›
   * Audience › Offer — and `/for/` is not a browsable index. It does not exist
   * as a page and must not, because the whole design is one road in and one road
   * out. Emitting a trail that implies otherwise would put a menu in the search
   * result that the page itself refuses to render.
   *
   * ⚠️ NO FAQPage either — **and this one now needs care, because the page does
   * render an objections accordion.** The block was added 2026-09-07 on the
   * owner's instruction: these URLs go into cold email, and an objection the
   * reader cannot resolve on the page is a closed tab, not a booked call.
   * The schema did not follow it. A wedge still refuses to describe itself to
   * an answer engine as a browsable Q&A, for the same reason it emits no
   * BreadcrumbList — one road in, one road out. Rendering a `<details>` list is
   * a courtesy to the reader; emitting `FAQPage` is an invitation to browse.
   *
   * No `Offer`: every door is a free audit and plan now (T-29175), and a price
   * must never reach structured data.
   */
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: wedge.seoTitle,
    description: wedge.seoDesc,
    provider: {
      '@type': 'Organization',
      name: 'Zasya Solutions',
      url: 'https://zasyasolutions.com',
    },
    url: pageUrl,
    serviceType: wedge.eyebrow,
    audience: { '@type': 'Audience', audienceType: wedge.eyebrow },
  };

  // Pulled, never re-typed — these lines already passed the claims register.
  const study = wedge.caseSlug ? CASE_STUDIES.find((c) => c.slug === wedge.caseSlug) : undefined;
  const highlights = study?.systemHighlights ?? [];
  // The gate, not a preference: a case study is quoted only where the client
  // cleared it. Two studies qualify — trend-transport-logistics-automation
  // (T031) and id-assist-ai-content-workflow (T001) — and neither is email
  // work, which is why the Shopify and agency doors name a client through
  // `namedQuoteId` instead (see `namedClient` below).
  //
  // Resolution order matches `CaseStudyReference`: a referenced `testimonialId`
  // carries its own source and wins; `quoteIsApproved` is the legacy inline
  // path, kept so a study that has not been migrated still renders. Reading
  // only the flag silently dropped this band when the two approved quotes moved
  // into TESTIMONIALS.
  const referenced = study?.testimonialId
    ? TESTIMONIALS.find((t) => t.id === study.testimonialId)
    : undefined;
  const quote = referenced
    ? { quote: referenced.quote, quoter: referenced.source }
    : study?.quoteIsApproved && study.quote && study.quoter
      ? { quote: study.quote, quoter: study.quoter }
      : undefined;
  // A named client picked by the wedge itself wins over the study's quote: it
  // carries a name, title and photo, and was chosen for this audience. The
  // Shopify and agency doors use it, so they no longer lead with unnamed
  // reviews.
  const namedClient = wedge.namedQuoteId
    ? FEATURED_CLIENTS.find((c) => c.testimonialId === wedge.namedQuoteId)
    : undefined;

  // Unnamed reviews, resolved by id so no quote is ever re-typed. An id that
  // does not resolve is dropped rather than rendered blank, and an empty list
  // hides the band.
  const quoteBand = (wedge.quoteIds ?? [])
    .map((id) => TESTIMONIALS.find((t) => t.id === id))
    .filter((t): t is (typeof TESTIMONIALS)[number] => Boolean(t?.quote));

  const terms = (
    <ul className="wedge-termlist">
      {wedge.terms.map((term) => (
        <li key={term}>{term}</li>
      ))}
    </ul>
  );

  const proofLink = wedge.proofBlock?.named
    ? CASE_STUDIES.find((c) => c.slug === wedge.proofBlock?.named?.caseSlug)
    : undefined;
  const formProps = {
    requestLabel: wedge.requestLabel,
    cta: wedge.cta,
    variant: wedge.formVariant ?? 'revenue',
    websitePlaceholder: wedge.websitePlaceholder,
  } as const;
  const showNext = !wedge.heroSteps;

  return (
    <div className="wedge">
      <JsonLd data={serviceSchema} />
      {/* THE STAND-IN CHROME. `SiteChrome` gates the real nav, crumbs and
          footer off every `/for/*` path, so this bar and the legal strip are
          the page's only branding and its only legal link. T-29461: the bar is
          the logo and ONE call to action, nothing else (the old "Engineering
          since 2015" note is gone). An unbranded page asking for an email
          address reads as a phishing attempt. */}
      <header className="wedge-topbar">
        <div className="v3-shell wedge-topbar-inner">
          <LogoLockup href="#top" width={150} />
          <a className="wedge-topbtn" href="#review">
            {wedge.headerCta ?? 'Get it free'}
          </a>
        </div>
      </header>
      <div>
        {/* Hero. Desktop: copy and art stacked left, form right. Phone: copy,
            then the form, then the art (grid areas, so the DOM order is the
            reading order and the form is never pushed below the picture). */}
        <section className="wedge-hero" id="top">
          <div className="v3-shell wedge-hero-grid" data-art={wedge.heroArt ? '' : undefined}>
            <div className="wedge-hero-copy">
              <p className="v3-eyebrow">{wedge.eyebrow}</p>
              <h1 className="wedge-h1">{wedge.title}</h1>
              <p className="wedge-hero-lede">{wedge.heroLede ?? wedge.lede}</p>
            </div>
            {wedge.heroArt && (
              <div className="wedge-hero-art">
                <HeroArt art={wedge.heroArt} />
              </div>
            )}
            <div className="wedge-hero-form">
              <div className="wedge-card" id="review">
                <h2 className="wedge-card-title">{wedge.formTitle ?? wedge.cta}</h2>
                <p className="wedge-card-sub">{wedge.formSub ?? 'Name, email and website. No call required.'}</p>
                <WedgeForm {...formProps} idPrefix="hero" />
                {wedge.booking && (
                  <a className="wedge-tlink wedge-tlink--center" href={wedge.booking.href}>
                    {wedge.booking.label} →
                  </a>
                )}
              </div>
              {wedge.heroSteps && (
                <ol className="wedge-steps">
                  {wedge.heroSteps.map((step, i) => (
                    <li key={step}>
                      <span aria-hidden="true">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>

        {/* The leak map. Straight under the hero, before we ask for anything —
            a reader who sees their own process drawn back at them with the two
            failure points marked has been shown we understand the work. Asset
            free, claim free; see LandingArtwork. */}
        {wedge.leakMap && (
          <Section tone="deep">
            <SectionHeader
              eyebrow={wedge.leakMap.eyebrow}
              dot
              title={wedge.leakMap.title}
              lede={wedge.leakMap.lede}
              tone="dark"
              titleMaxCh={24}
              ledeMaxCh={68}
            />
            <LandingArtwork variant={wedge.leakMap.artwork} />
          </Section>
        )}

        {/* What you get and how it runs, merged into one band. A wedge with a
            `review` block draws it as numbered rows plus a month track; the
            others keep the deliverables grid with the mechanism map under it. */}
        {wedge.review ? (
          <ReviewBlock review={wedge.review} />
        ) : (
          <Section>
            <SectionHeader
              eyebrow="The offer"
              title="What you get."
              lede={wedge.offerLede ?? 'Fixed scope, fixed shape. You know before you start what lands at the end.'}
              titleMaxCh={22}
              ledeMaxCh={60}
            />
            <HairlineGrid cols={2}>
              {wedge.deliverables.map((item, i) => (
                <HairlineCell key={item}>
                  {wedge.deliverableIcons && (
                    <span className="v3-cell-icon">
                      <BlockIcon name={wedge.deliverableIcons[i]} />
                    </span>
                  )}
                  <p className="wedge-deliverable-item">{item}</p>
                </HairlineCell>
              ))}
            </HairlineGrid>
            <div className="wedge-terms-band">{terms}</div>
            {wedge.flow && (
              // The heading changes with the shape of the data. A ladder with
              // marked joins is an argument about where value falls out; the
              // same ladder with none is just our process.
              <div className="wedge-flow-block">
                <h3 className="wedge-h3">{hasLeaks ? 'Where it leaks.' : 'How a month runs.'}</h3>
                <p className="wedge-lede">
                  {hasLeaks
                    ? 'The steps are not the problem \u2014 the joins between them are. Each marked handover is a place value falls out of the process.'
                    : 'Every step has an owner and a date. Nothing waits on someone remembering to chase it.'}
                </p>
                <div className="wedge-flow">
                  <MechanismMap trigger={wedge.flow.trigger} steps={wedge.flow.steps} legend={wedge.flow.legend} />
                </div>
              </div>
            )}
          </Section>
        )}

        {wedge.proofBlock ? (
          <ProofBand block={wedge.proofBlock} linkHref={proofLink ? `/case-studies/${proofLink.slug}/` : undefined} />
        ) : (
          <Section tone="tint">
            <SectionHeader
              eyebrow="The evidence"
              title={wedge.proof.heading}
              lede={wedge.proof.body}
              titleMaxCh={24}
              ledeMaxCh={72}
            />
            {highlights.length > 0 && (
              <ul className="wedge-chiplist">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {!wedge.proof.named && (
              // Permission is per-claim and lives in pitch_proof_points. An
              // unnamed proof says so rather than implying a name was withheld
              // for modesty.
              <p className="wedge-proof-note">Named on request, with the client&rsquo;s permission.</p>
            )}
            {study && (
              <Link href={`/case-studies/${study.slug}/`} className="wedge-proof-link">
                Read the full build →
              </Link>
            )}
          </Section>
        )}

        {wedge.founder && <FounderNote founder={wedge.founder} />}

        {wedge.work && <WorkBlock work={wedge.work} />}

        {namedClient ? (
          // The homepage testimonial band, with the client's portrait.
          <Section tone="dark" className="v3-testimonial">
            <span className="v3-testimonial-bg" aria-hidden="true" />
            <ClientQuoteCarousel clients={[namedClient]} variant="band" />
          </Section>
        ) : quote && (
          // The same dark quote band the homepage uses, so the one approved
          // client quote on the site looks the same wherever it appears.
          <Section tone="dark">
            <figure className="v3-quote">
              <p className="v3-eyebrow">Client · long-term partnership</p>
              <blockquote className="v3-quote-text">{quote.quote}</blockquote>
              <figcaption className="v3-quote-by">
                <b>{wedge.quoteByline ?? quote.quoter}</b>
              </figcaption>
            </figure>
          </Section>
        )}

        {/* The unnamed-review band. It sits after the approved named quote, not
            instead of it: where a real named quote exists it leads, and this is
            the fallback that stops the two Shopify doors carrying no client
            words at all. Rendered with `label` and `source` exactly as stored —
            see the field comment in src/data/wedges.ts. */}
        {quoteBand.length > 0 && (
          <Section tone="tint">
            <SectionHeader
              eyebrow="Client feedback"
              title="What clients said afterwards."
              lede="Reviews left on the platforms the work was contracted through. Where a client asked to stay unnamed, we say so rather than inventing a name."
              titleMaxCh={24}
              ledeMaxCh={64}
            />
            <div className="wedge-quotes">
              {quoteBand.map((t) => (
                <QuoteSnippet key={t.id} quote={t.quote} source={t.source} label={t.label} />
              ))}
            </div>
          </Section>
        )}

        {wedge.deliverable && (
          <Section>
            <SectionHeader
              eyebrow="The deliverable"
              title="What you actually receive."
              lede={wedge.deliverable.intro}
              titleMaxCh={24}
              ledeMaxCh={64}
            />
            <ol className="wedge-doc">
              {wedge.deliverable.sections.map((section) => (
                <li key={section}>{section}</li>
              ))}
            </ol>
            {sender && <SenderLine sender={sender} />}
          </Section>
        )}

        {showNext && (
          <Section tone="tint">
            <SectionHeader eyebrow="After the audit" title="What happens next." titleMaxCh={20} />
            <ol className="wedge-doc">
              {wedge.next.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Section>
        )}

        {wedge.comparison && <ComparisonBlock cmp={wedge.comparison} />}

        {wedge.builtByUs && <BuiltByUs block={wedge.builtByUs} />}

        {/* Objections, immediately before the closing ask — the last doubt gets
            answered in the paragraph above the form, not after it. No FAQPage
            schema; see the schema comment above. */}
        {wedge.objections && wedge.objections.length > 0 && (
          <FAQSection
            faqs={wedge.objections}
            eyebrow="Before you ask"
            title="The objections we hear first."
            tone="light"
            marker="svg"
          />
        )}

        {/* The closing ask. A page this long needs the form twice — the second
            is where a reader who scrolled the whole argument converts. Same
            component, different id prefix so the honeypots do not collide. */}
        <Section tone="deep" className="wedge-close">
          <div className="wedge-close-inner">
            <div>
              <p className="v3-eyebrow">{wedge.eyebrow}</p>
              <h2 className="wedge-close-title">{wedge.closeTitle ?? wedge.cta}</h2>
              {wedge.closeLede && <p className="wedge-close-lede">{wedge.closeLede}</p>}
              <ul className="wedge-termlist wedge-termlist--dark">
                {wedge.terms.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              {wedge.booking && (
                <a className="wedge-ghost" href={wedge.booking.href}>
                  {wedge.booking.closeLabel}
                </a>
              )}
            </div>
            <div className="wedge-card wedge-card--dark">
              <WedgeForm {...formProps} idPrefix="close" />
            </div>
          </div>
        </Section>
      </div>
      <footer className="wedge-legal">
        <div className="v3-shell wedge-legal-inner">
          <span>© {new Date().getFullYear()} Zasya Solutions</span>
          <Link href="/privacy-policy/">Privacy policy</Link>
          {industry && <Link href={`/industries/${industry.slug}/`}>{industry.name}</Link>}
        </div>
      </footer>
    </div>
  );
}

/** Guards against a wedge landing in the array without a route to render it. */
export const dynamicParams = false;

// Referenced so an empty WEDGES array fails the build rather than shipping a
// route that renders nothing.
if (process.env.NODE_ENV !== 'production' && WEDGES.length === 0) {
  throw new Error('WEDGES is empty — src/app/for/[audience]/[offer] has nothing to render');
}
