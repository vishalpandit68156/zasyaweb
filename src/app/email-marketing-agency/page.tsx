import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import { SOLUTIONS, TESTIMONIALS, HENRY } from '@/data';
import { EMAIL_BOARD } from '@/data/emailBoard';
import { PosterVideo, ShortsFour } from '@/components/lpx/EmailBoardClient';
import { EMAIL_AGENCY } from '@/data/emailAgency';
import { LIFECYCLE_EMAIL } from '@/data/lifecycleEmail';
import JsonLd from '@/components/JsonLd';
import FAQSection from '@/components/FAQSection';
import LifecycleForm from '@/components/LifecycleForm';
import DeskChimeInline from '@/components/DeskChimeInline';
import { Button, HairlineCell, HairlineGrid, Section, SectionHeader } from '@/components/v3';
import { socialMeta } from '@/lib/seo';
import { fetchLatestShorts } from '@/lib/youtube';
import Reveal from '@/components/lpx/Reveal';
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
const B = EMAIL_BOARD;
const henry = HENRY;
const PAGE_URL = 'https://zasyasolutions.com/email-marketing-agency/';

export const metadata: Metadata = {
  title: { absolute: E.seoTitle },
  description: E.seoDesc,
  alternates: { canonical: PAGE_URL },
  ...socialMeta({ title: E.seoTitle, description: E.seoDesc, url: PAGE_URL }),
};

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
  const shortFour = B.shortIds.map((id) => {
    const live = shorts.find((x) => x.id === id);
    const fallback = lp.shorts.items.find((x) => x.id === id);
    return { id, title: live?.title ?? fallback?.title ?? '', thumb: live?.thumb };
  });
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
    <div className="lpx lpx--em">
      <Reveal />
      <JsonLd data={schema} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqSchema} />

      {/* Board layout (T-29185 "ZC. Email marketing agency"): hero, strip, proof, who, film, stages, what, ESP, leaks, compare, engine, inbox, shorts, quotes */}
      <header className="em-hero">
        <nav className="em-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <b>Email marketing agency</b>
        </nav>
        <div className="em-shell em-hero-in">
          <h1>{E.h1}</h1>
          <p>{E.hero.lede}</p>
          <div className="em-hero-cta">
            <Button href={E.hero.primaryHref} variant="pri">{E.hero.primaryLabel}</Button>
            <Button href={E.hero.secondaryHref} variant="ghost" arrow={false}>{E.hero.secondaryLabel}</Button>
          </div>
        </div>
        <div className="em-strip" aria-hidden="true">
          {B.strip.map((id, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={id} src={`/assets/emails/${id}-top.webp`} alt="" width={198} height={436} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
          ))}
        </div>
      </header>

      <section id="proof" className="em-mint">
        <div className="em-shell em-mint-in">
          <div>
            <h2>{E.headings.proof}</h2>
            <p>{B.proofBody}</p>
            <Link href={E.proof.href} className="em-mint-link">{E.proof.linkLabel} <span aria-hidden="true">→</span></Link>
          </div>
          <ul>
            {E.proof.stats.map((st, i) => (
              <li key={st.value}>
                <b>{st.value}</b>
                <span>{B.proofStatLabels[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="em-sec em-sec--white">
        <div className="em-shell">
          <h2 className="em-h2">{E.headings.who}</h2>
          <p className="em-lede em-lede--green">{E.who.lede}</p>
          <ul className="em-who">
            {E.who.points.map((pt) => (
              <li key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.body}</p>
              </li>
            ))}
          </ul>
          {walkthrough && (
            <>
              <h2 className="em-h2 em-h2--film">{E.headings.watch}</h2>
              <PosterVideo poster={walkthrough.poster} src={walkthrough.src} label={walkthrough.label} pill={B.watchLabel} />
            </>
          )}
        </div>
      </section>

      <section className="em-sec em-sec--dark">
        <div className="em-shell">
          <h2 className="em-h2 em-h2--w">{E.headings.framework}</h2>
          <div className="em-stages">
            {B.stages.map((st) => (
              <div key={st.word} className="em-stage">
                <p className="em-stage-word">{st.word}</p>
                <h3>{st.title[0]}<br />{st.title[1]}</h3>
                <p className="em-stage-body">{st.body}</p>
                <div className="em-fires">
                  <span>Fires on</span>
                  <b>{st.fires}</b>
                </div>
                <ul>
                  {st.items.map((it) => (
                    <li key={it}>
                      {st.kind === 'check' ? (
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8.4l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      ) : (
                        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M2 4.5l6 4.5 6-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                      )}
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="em-sec em-sec--tint">
        <div className="em-shell">
          <h2 className="em-h2">{E.headings.what}</h2>
          <ul className="em-what">
            {E.what.cards.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="em-sec em-sec--white">
        <div className="em-shell">
          <h2 className="em-h2 em-h2--narrow">{B.esp.title}</h2>
          <p className="em-lede em-lede--narrow">{B.esp.lede}</p>
          <div className="em-split">
            <div className="em-split-l">
              <h3>{B.esp.theirs.label}</h3>
              <div className="em-chain">
                {B.esp.theirs.chain.map((c, i) => (
                  <Fragment key={c}>{i > 0 && <i aria-hidden="true">---</i>}<span className="em-chip">{c}</span></Fragment>
                ))}
              </div>
              <p>{B.esp.theirs.body}</p>
            </div>
            <div className="em-split-r">
              <h3>{B.esp.ours.label}</h3>
              <div className="em-chain">
                {B.esp.ours.chain.map((c, i, arr) => (
                  <Fragment key={c}>{i > 0 && <i aria-hidden="true">---</i>}<span className={`em-chip ${i === arr.length - 1 ? 'em-chip--w' : 'em-chip--m'}`}>{c}</span></Fragment>
                ))}
              </div>
              <p>{B.esp.ours.body}</p>
            </div>
          </div>

          <h2 className="em-h2 em-h2--narrow em-h2--gap">{E.headings.leaks}</h2>
          <ul className="em-leaks">
            {B.leaks.map((l) => (
              <li key={l.title}>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="em-sec em-sec--tint">
        <div className="em-shell">
          <h2 className="em-h2 em-h2--narrow">{B.compare.title[0]}<br />{B.compare.title[1]}<br />{B.compare.title[2]}</h2>
          <div className="em-vs" role="table" aria-label="Typical email agency compared with Zasya Solutions">
            <div className="em-vs-row em-vs-row--h" role="row">
              <p role="columnheader">{B.compare.head[0]}</p>
              <p role="columnheader">{B.compare.head[1]}</p>
              <p role="columnheader">{B.compare.head[2]}</p>
            </div>
            {B.compare.rows.map((r) => (
              <div key={r[0]} className="em-vs-row" role="row">
                <p role="rowheader">{r[0]}</p>
                <p role="cell"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg><span>{r[1]}</span></p>
                <p role="cell"><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2.5 7.4l3 3L11.5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span>{r[2]}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="em-sec em-sec--dark em-engine">
        <div className="em-shell em-engine-in">
          <div className="em-engine-l">
            <h2 className="em-h2 em-h2--w">{B.engine.title[0]}<br />{B.engine.title[1]}<br />{B.engine.title[2]}</h2>
            <p className="em-lede em-lede--w">{B.engine.lede}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/shots/shot-dialoncloud-home.png" alt="DialOnCloud, the multi-channel campaign platform" width={1200} height={760} loading="lazy" decoding="async" />
            <Link href={lp.engine.ctaHref} className="em-mintlink">{lp.engine.ctaLabel} <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="em-engine-r">
            {B.engine.facts.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="em-sec em-sec--white">
        <div className="em-shell">
          <h2 className="em-h2 em-h2--narrow">{B.inbox.title}</h2>
          <p className="em-lede em-lede--narrow">{B.inbox.lede}</p>
          <div className="em-path" aria-hidden="true">
            <span className="em-path-a">send.yourdomain.com</span>
            <i />
            <span className="em-path-b">Inbox</span>
          </div>
          <ul className="em-inbox">
            {B.inbox.cards.map((c) => (
              <li key={c.title}>
                <span className="em-ico" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {c.icon === 'shield' && <path d="M10 2.5l6 2.2v4.6c0 3.8-2.6 6.4-6 8.2-3.4-1.8-6-4.4-6-8.2V4.7z M7 9.8l2.2 2.2L13 8" />}
                    {c.icon === 'filter' && <path d="M3 4h14l-5.4 6.4V16l-3.2-1.8v-3.8z" />}
                    {c.icon === 'gauge' && <path d="M3.5 14a6.5 6.5 0 1113 0 M10 14l3-4" />}
                    {c.icon === 'doc' && <path d="M5 2.8h7l3 3v11.4H5z M7.5 10.6l1.8 1.8 3.4-3.6" />}
                  </svg>
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="em-sec em-sec--tint">
        <div className="em-shell">
          <div className="em-shorts-head">
            <div>
              <h2 className="em-h2">{B.shortsTitle}</h2>
              <p className="em-lede">{B.shortsLede}</p>
            </div>
            <a className="em-greenlink" href={lp.shorts.channelHref} target="_blank" rel="noopener noreferrer">{lp.shorts.channelLabel} <span aria-hidden="true">→</span></a>
          </div>
          <ShortsFour items={shortFour} />
        </div>
      </section>

      <section className="em-sec em-sec--white em-quotes">
        <div className="em-shell">
          <figure className="em-feat">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {henry.photo && <img src={henry.photo} alt={`${henry.name}, ${henry.title}, ${henry.company}`} width={140} height={140} loading="lazy" decoding="async" />}
            <div>
              <blockquote>“{henry.quote}”</blockquote>
              <figcaption><b>{henry.name}</b>, {henry.title}, {henry.company}</figcaption>
            </div>
          </figure>
          <ul className="em-q4">
            {lp.quoteIds.map((id) => {
              const t = TESTIMONIALS.find((x) => x.id === id);
              return t ? <li key={id}>“{t.quote}”</li> : null;
            })}
          </ul>
        </div>
      </section>

      {/* 12 First 30 days (replaces the thin four-step "How it works") */}
      <Section tone="deep" density="tight">
        <SectionHeader eyebrow={lp.phases.eyebrow} dot title={emphasise(E.headings.phases, lp.phases.titleEmphasis)} tone="dark" titleMaxCh={24} />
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
