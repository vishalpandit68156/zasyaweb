import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SOLUTIONS, clientsFor } from '@/data';
import { EMAIL_AGENCY } from '@/data/emailAgency';
import { LIFECYCLE_EMAIL } from '@/data/lifecycleEmail';
import JsonLd from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';
import LifecycleForm from '@/components/LifecycleForm';
import DeskChimeInline from '@/components/DeskChimeInline';
import {
  LogoGroups,
  Button,
  ClientQuoteCarousel,
  EmailWorkMarquee,
  HairlineCell,
  HairlineGrid,
  PageHero,
  ProofQuotes,
  RootCause,
  SendPathArtwork,
  Section,
  SectionHeader,
  ShortsSlider,
  StageSwitcher,
  StatTile,
  StatusPill,
} from '@/components/v3';
import { socialMeta } from '@/lib/seo';
import { fetchLatestShorts } from '@/lib/youtube';
import Reveal from '@/components/lpx/Reveal';
import Icon from '@/components/lpx/Icon';
import './../lpx.css';

/** Headings stay in the site's own plain type: no accent styling added. */
function acc(text: string) {
  return text;
}

/**
 * The email marketing agency page (T-29171). It replaces the old lifecycle-email
 * page, which now 301s here (next.config.ts).
 *
 * Built only from existing v3 components, as sections: a hero, cells, a step row,
 * a proof strip and a short FAQ. Copy lives in `src/data/emailAgency.ts`; read its
 * header before editing, in particular the rule on the Klaviyo partner line (text
 * only, no badge, no tier).
 *
 * The lead surfaces are the old page's, unchanged: `LifecycleForm` (the free audit,
 * `#brief`) and the DeskChime calendar (`#start`). The form is the `generate_lead`
 * source that release-check exercises.
 */
const E = EMAIL_AGENCY;
const lp = LIFECYCLE_EMAIL;
const PAGE_URL = 'https://zasyasolutions.com/email-marketing-agency/';

export const metadata: Metadata = {
  title: { absolute: E.seoTitle },
  description: E.seoDesc,
  alternates: { canonical: PAGE_URL },
  ...socialMeta({ title: E.seoTitle, description: E.seoDesc, url: PAGE_URL }),
};

/** The tick and cross in the contrast table. currentColor; the column rules in v3.css set the colors. */
function VsMark({ kind }: { kind: 'no' | 'yes' }) {
  return (
    <svg
      className={`lp-vs-mark lp-vs-mark--${kind}`}
      viewBox="0 0 20 20"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" />
      {kind === 'yes' ? (
        <path
          d="M6 10.4l2.7 2.7L14.2 7.6"
          fill="none"
          stroke="var(--on-acc)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M7 7l6 6M13 7l-6 6"
          fill="none"
          stroke="var(--tint)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function emphasise(text: string, phrase: string) {
  const at = text.indexOf(phrase);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <strong>{phrase}</strong>
      {text.slice(at + phrase.length)}
    </>
  );
}

export default async function EmailMarketingAgencyPage() {
  const shorts = await fetchLatestShorts(lp.shorts.limit, lp.shorts.items);
  const walkthrough = SOLUTIONS.find((x) => x.slug === 'email-marketing-automation')?.walkthrough;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Email Marketing Automation Agency — Zasya Solutions',
    description: E.seoDesc,
    provider: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: PAGE_URL,
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Email marketing agency', item: PAGE_URL },
    ],
  };
  // FAQPage, as the old page emitted: this is the deep read a warm prospect is sent to.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: E.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="lpx">
      <Reveal />
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema} />

      {/* 1 Hero */}
      <div className="lpx-herowrap">
      <div className="lpx-floaters" aria-hidden="true">
        <span className="lpx-fl lpx-fl--k"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4v16l16-8z" /></svg>Klaviyo</span>
        <span className="lpx-fl lpx-fl--s"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>Shopify</span>
        <span className="lpx-fl lpx-fl--d">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/assets/logo-dialoncloud-white.png" alt="" width="96" height="32" /></span>
      </div>
      <PageHero
        eyebrow={E.hero.eyebrow}
        dot
        titleNode={<span>{acc(E.h1)}</span>}
        lede={E.hero.lede}
        variant="centred"
        h1MaxCh={24}
        actions={
          <>
            <Button href={E.hero.primaryHref} variant="pri">
              {E.hero.primaryLabel}
            </Button>
            <Button href={E.hero.secondaryHref} variant="ghost" arrow={false}>
              {E.hero.secondaryLabel}
            </Button>
          </>
        }
      />
      </div>

      {/* 2 Email design work (visual proof), the walkthrough video and the one client's figures */}
      <Section id="proof" tone="deep" density="tight" className="lp-emailwork">
        <div className="lpx-sr">
          <SectionHeader eyebrow="Our email work" dot title={acc(E.headings.design)} lede={lp.flowDesign.lede} tone="dark" titleMaxCh={26} ledeMaxCh={64} />
        </div>
        <div className="lp-emailwork-bleed">
          <div className="lp-emailwork-tilt">
            <EmailWorkMarquee />
          </div>
          <div className="lpx-badge" aria-hidden="true">
            <b>{E.proof.stats[0].value}</b>
            <span>{E.proof.stats[0].label}</span>
          </div>
        </div>
      </Section>

      <Section tone="deep" density="tight">
        <LogoGroups groups={[lp.logoGroups.platform, lp.logoGroups.built]} />
      </Section>

      {/* 3 Who it is for */}
      <Section tone="light" density="tight">
        <SectionHeader eyebrow={E.who.eyebrow} title={acc(E.headings.who)} lede={E.who.lede} titleMaxCh={26} ledeMaxCh={64} />
        <HairlineGrid cols={3}>
          {E.who.points.map((pt, i) => (
            <HairlineCell key={pt.title}>
              <span className="lpx-ico"><Icon name={['audit', 'move', 'plug'][i % 3]} /></span>
              <h3 className="v3-cell-title">{pt.title}</h3>
              <p className="v3-cell-body v3-cell-body--prose">{pt.body}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
        {walkthrough && (
          <div className="lp-herovideo">
            <p className="lp-retention-body">{E.headings.watch}</p>
            <video controls preload="metadata" playsInline poster={walkthrough.poster} aria-label={walkthrough.label}>
              <source src={walkthrough.src} type="video/mp4" />
              Your browser cannot play this video. <a href={walkthrough.src}>Open it directly</a>.
            </video>
          </div>
        )}
      </Section>

      {/* 5 Framework: three stages, with the email each stage sends */}
      <Section tone="deep" density="tight">
        <SectionHeader eyebrow={lp.framework.eyebrow} dot title={acc(E.headings.framework)} tone="dark" titleMaxCh={26} />
        <StageSwitcher
          stages={[...lp.framework.stages]}
          cta={
            <Button href="#brief" variant="pri">
              {E.hero.primaryLabel}
            </Button>
          }
        />
      </Section>

      {/* 4 What we do */}
      <Section tone="tint" density="tight">
        <SectionHeader eyebrow={E.what.eyebrow} title={acc(E.headings.what)} titleMaxCh={26} />
        <HairlineGrid cols={3}>
          {E.what.cards.map((c, i) => (
            <HairlineCell key={c.title}>
              <span className="lpx-ico"><Icon name={['audit', 'flows', 'calendar', 'segment', 'data', 'move'][i % 6]} /></span>
              <p className="v3-cell-n">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="v3-cell-title">{c.title}</h3>
              <p className="v3-cell-body v3-cell-body--prose">{c.body}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>

      {/* Proof figures, then the leaks */}
      <Section tone="deep" density="tight">
        <div className="lp-retention">
          <div className="lp-retention-say">
            <h2 className="lp-retention-title">{E.headings.proof}</h2>
            <p className="lp-retention-body">{E.proof.body}</p>
            <Button href={E.proof.href} variant="pri">
              {E.proof.linkLabel}
            </Button>
          </div>
          <ul className="lp-proof-grid">
            {E.proof.stats.map((stat) => (
              <li key={stat.label} className="lp-proof-cell">
                <StatTile value={stat.value} label={stat.label} size="lg" tone="dark" accentValue />
              </li>
            ))}
            <li className="lp-proof-cell lp-proof-cell--badge">
              <p className="lp-proof-badge-label">Works with</p>
              <ul className="lp-proof-badge-row" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {E.partnerPills.map((label, i) => (
                  <li key={label}>
                    <StatusPill label={label} tone={i === E.partnerPills.length - 1 ? 'own' : 'accent'} size="xs" />
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </Section>

      {/* 6 Leaks, then the root cause */}
      <Section density="tight">
        <SectionHeader eyebrow={lp.leaks.eyebrow} title={acc(E.headings.leaks)} titleMaxCh={26} />
        <HairlineGrid cols={4}>
          {lp.leaks.cards.map((card, i) => (
            <HairlineCell key={card.tag}>
              <span className="lpx-ico"><Icon name={['inbox', 'signal', 'data', 'users'][i % 4]} /></span>
              <p className="v3-cell-n">{card.tag}</p>
              <h3 className="v3-cell-title">{card.title}</h3>
              <p className="v3-cell-body--prose">{card.body}</p>
            </HairlineCell>
          ))}
        </HairlineGrid>
      </Section>
      <RootCause {...lp.rootCause} tone="dark" />

      {/* 7 Them vs us */}
      <Section tone="tint" density="tight">
        <SectionHeader eyebrow={lp.contrast.eyebrow} title={acc(lp.contrast.title)} titleMaxCh={30} />
        <div className="lp-vs">
          <p className="lp-vs-corner" aria-hidden="true" />
          <p className="lp-vs-head">{lp.contrast.themLabel}</p>
          <p className="lp-vs-head lp-vs-head--us">{lp.contrast.usLabel}</p>
          {lp.contrast.rows.map((row) => (
            <Fragment key={row.label}>
              <p className="lp-vs-label">{row.label}</p>
              <p className="lp-vs-cell lp-vs-cell--them">
                <VsMark kind="no" />
                {row.them}
              </p>
              <p className="lp-vs-cell lp-vs-cell--us">
                <VsMark kind="yes" />
                {row.us}
              </p>
            </Fragment>
          ))}
        </div>
      </Section>

      {/* 8 The engine behind the flows (DialOnCloud) */}
      <Section tone="deep" density="tight">
        <SectionHeader eyebrow={lp.engine.eyebrow} title={acc(E.headings.engine)} tone="dark" titleMaxCh={32} />
        <div className="lp-engine" data-r="split">
          <div className="lp-engine-argue">
            <Image src="/assets/logo-dialoncloud.png" alt="DialOnCloud" width={170} height={112} className="lp-engine-mark" sizes="82px" />
            <p className="lp-engine-lead">{lp.engine.lead}</p>
            <p className="lp-engine-body">{lp.engine.body}</p>
            <p className="lp-engine-note">{lp.engine.note}</p>
            <div className="lp-engine-cta">
              <Button href={lp.engine.ctaHref} variant="pri">
                {lp.engine.ctaLabel}
              </Button>
            </div>
          </div>
          <ol className="lp-engine-facts">
            {lp.engine.facts.map((f) => (
              <li key={f.n}>
                <span className="lp-engine-n">{f.n}</span>
                <span className="lp-engine-t">{f.title}</span>
                <span className="lp-engine-b">{f.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 9 Shorts */}
      {shorts.length > 0 && (
        <Section tone="dark" density="tight">
          <SectionHeader eyebrow={lp.shorts.eyebrow} title={acc(E.headings.shorts)} lede={lp.shorts.lede} tone="dark" titleMaxCh={26} ledeMaxCh={70} />
          <ShortsSlider
            items={shorts}
            label={E.headings.shorts}
            action={
              <Button href={lp.shorts.channelHref} variant="ghost" arrow="↗" external>
                {lp.shorts.channelLabel}
              </Button>
            }
          />
        </Section>
      )}

      {/* 10 Client quotes and the brands we build for */}
      <Section>
        <div className="v3-section-block">
          <ClientQuoteCarousel clients={clientsFor('ecommerce').map((c) => ({ ...c, company: undefined }))} variant="card" label="Long-term clients" />
        </div>
      </Section>
      <ProofQuotes ids={[...lp.quoteIds]} />

      {/* 11 Deliverability */}
      <Section tone="dark">
        <SectionHeader eyebrow={lp.deliverability.eyebrow} dot title={acc(E.headings.deliverability)} lede={lp.deliverability.lede} tone="dark" titleMaxCh={28} ledeMaxCh={70} />
        <div className="lp-send">
          <SendPathArtwork count={lp.deliverability.cards.length} />
          <ol className="lp-send-rows">
            {lp.deliverability.cards.map((card) => (
              <li key={card.tag}>
                <p className="lp-send-tag">{card.tag}</p>
                <h3 className="lp-send-title">{card.title}</h3>
                <p className="lp-send-body">{card.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="v3-section-action">
          <p className="v3-sourcenote v3-sourcenote--lead">{lp.deliverability.note}</p>
        </div>
      </Section>

      {/* 12 First 30 days (replaces the thin four-step "How it works") */}
      <Section tone="tint" density="tight">
        <SectionHeader eyebrow={lp.phases.eyebrow} title={emphasise(E.headings.phases, lp.phases.titleEmphasis)} titleMaxCh={24} />
        <ol className="lp-phases">
          {lp.phases.items.map((phase, i) => (
            <li key={phase.tag} className="lp-phase">
              <span className="lp-phase-rail" aria-hidden="true">
                <span className="lp-phase-node">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <p className="lp-phase-window">{phase.window}</p>
              <h3 className="v3-cell-title lp-phase-title">{phase.title}</h3>
              <ul className="lp-phase-points">
                {phase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="v3-section-action">
          <p className="v3-cell-body v3-cell-body--prose">{lp.phases.note}</p>
        </div>
      </Section>

      {/* 13 Why us. The Klaviyo line is plain text: no badge, no tier. */}
      <Section tone="light" density="tight">
        <SectionHeader eyebrow={E.why.eyebrow} title={acc(E.headings.why)} titleMaxCh={26} />
        <HairlineGrid cols={3}>
          <HairlineCell>
            <p className="v3-cell-body v3-cell-body--prose">{E.why.store}</p>
          </HairlineCell>
          <HairlineCell>
            <p className="v3-cell-body v3-cell-body--prose">
              {E.why.dialoncloud.text} <Link href={E.why.dialoncloud.href}>{E.why.dialoncloud.linkLabel}</Link>
            </p>
          </HairlineCell>
          <HairlineCell>
            <p className="v3-cell-body v3-cell-body--prose">{E.why.partner}</p>
          </HairlineCell>
        </HairlineGrid>
      </Section>

      {/* 14 FAQ */}
      <FAQSection faqs={[...E.faqs]} eyebrow="Before you ask" title={E.headings.faq} tone="tint" />

      {/* 15 Closing CTA: the calendar, then the written free-audit form (kept from the old page) */}
      <Section tone="dark" id="start">
        <SectionHeader eyebrow={E.closing.eyebrow} dot title={acc(E.headings.closing)} lede={E.closing.lede} tone="dark" titleMaxCh={26} ledeMaxCh={64} />
        <div className="lpx-cta">
        <DeskChimeInline url={LIFECYCLE_EMAIL.start.bookingUrl} />
        <details id="brief" data-faq className="lp-brief" open>
          <summary>
            {E.closing.briefSummary}
            <i aria-hidden="true">+</i>
          </summary>
          <div>
            <p className="v3-cell-body">{E.closing.briefLede}</p>
            <LifecycleForm />
          </div>
        </details>
        </div>
      </Section>
    </div>
  );
}
