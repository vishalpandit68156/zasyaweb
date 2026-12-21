import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SERVICE_PILLARS, SERVICES, SOLUTIONS, INDUSTRIES, CASE_STUDIES, INSIGHTS } from '@/data';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const pillarParams = SERVICE_PILLARS.map((p) => ({ slug: p.slug }));
  const serviceParams = SERVICES.map((s) => ({ slug: s.slug }));
  return [...pillarParams, ...serviceParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pillar = SERVICE_PILLARS.find((p) => p.slug === slug);
  if (pillar) {
    return {
      title: pillar.seoTitle,
      description: pillar.seoDesc,
      alternates: { canonical: `https://zasyasolutions.com/services/${slug}/` },
      openGraph: { title: pillar.seoTitle, description: pillar.seoDesc, url: `https://zasyasolutions.com/services/${slug}/` },
    };
  }
  const service = SERVICES.find((s) => s.slug === slug);
  if (service) {
    return {
      title: service.seoTitle,
      description: service.seoDesc,
      alternates: { canonical: `https://zasyasolutions.com/services/${slug}/` },
      openGraph: { title: service.seoTitle, description: service.seoDesc, url: `https://zasyasolutions.com/services/${slug}/` },
    };
  }
  return {};
}

// ── Engagement timeline used in service detail ──────────────────────────────
const TIMELINE = [
  ['Week 1', 'Discovery & diagnosis'],
  ['Week 2', 'Technical design'],
  ['Weeks 3–N', 'Build sprints'],
  ['Final week', 'Handover & runbooks'],
];

export default async function ServiceOrPillarPage({ params }: Props) {
  const { slug } = await params;

  // ─── Pillar overview ───────────────────────────────────────────────────────
  const pillar = SERVICE_PILLARS.find((p) => p.slug === slug);
  if (pillar) {
    const subs = SERVICES.filter((s) => s.pillar === pillar.slug);
    const relatedSolutions = (pillar.relatedSolutionSlugs ?? [])
      .map((sl) => SOLUTIONS.find((x) => x.slug === sl))
      .filter(Boolean) as typeof SOLUTIONS;

    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: pillar.title,
      description: pillar.seoDesc,
      provider: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
      url: `https://zasyasolutions.com/services/${slug}/`,
    };

    return (
      <>
        <JsonLd data={serviceSchema} />

        <PageHero
          eyebrow={`Pillar ${pillar.num} · Services`}
          title={pillar.title}
          sub={pillar.intro}
          breadcrumbs={[{ label: 'Services', href: '/services' }, { label: pillar.title }]}
        />

        {/* Sub-services list */}
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="Capabilities" title="Services in this" accent="pillar." />
            <div className="svc-list reveal">
              {subs.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="svc-row" style={{ textDecoration: 'none' }}>
                  <div className="svc-num">{s.num}</div>
                  <div className="svc-name">{s.title}</div>
                  <div className="svc-desc">{s.desc}</div>
                  <span className="svc-arr">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Who this is for + Promises */}
        <section className="section" style={{ background: 'var(--bg-2)' }}>
          <div className="wrap">
            <div className="g-2 reveal" style={{ gap: 64, alignItems: 'flex-start' }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 14 }}>Who this is for</div>
                <h3 className="h3" style={{ marginBottom: 24 }}>The teams we do this work with.</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {pillar.whoFor.map((w, i) => (
                    <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', fontSize: 15.5, lineHeight: 1.55, color: 'var(--body)' }}>
                      <span style={{ color: 'var(--tq)', fontFamily: 'var(--mono)', fontSize: 13, marginTop: 1 }}>0{i + 1}</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="eyebrow" style={{ marginBottom: 14 }}>What you get</div>
                <h3 className="h3" style={{ marginBottom: 24 }}>Our operating standard, every engagement.</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {pillar.promises.map((w, i) => (
                    <li key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', fontSize: 15.5, lineHeight: 1.55, color: 'var(--body)' }}>
                      <span style={{ color: 'var(--tq)', fontFamily: 'var(--mono)', fontSize: 13, marginTop: 1 }}>✓</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Related solutions */}
        {relatedSolutions.length > 0 && (
          <section className="section">
            <div className="wrap">
              <SectionHead eyebrow="Related solutions" title="Outcomes we" accent={`deliver with ${pillar.title}.`} />
              <div className="g-3" style={{ gap: 20 }}>
                {relatedSolutions.map((sol, i) => (
                  <Link key={sol.slug} href={`/solutions/${sol.slug}`} className={`card solution-card reveal d${(i % 3) + 1}`} style={{ textDecoration: 'none' }}>
                    <div className="sc-num">{sol.num} / {sol.tag}</div>
                    <div className="sc-title">{sol.title}</div>
                    <div className="sc-desc">{sol.desc}</div>
                    <span className="sc-arrow">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBlock />
      </>
    );
  }

  // ─── Service detail ────────────────────────────────────────────────────────
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const relatedSolutions = (s.relatedSolutionSlugs ?? [])
    .map((sl) => SOLUTIONS.find((x) => x.slug === sl))
    .filter(Boolean) as typeof SOLUTIONS;

  const relatedIndustries = (s.relatedIndustrySlugs ?? [])
    .map((sl) => INDUSTRIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof INDUSTRIES;

  const relatedCases = (s.relatedCaseSlugs ?? [])
    .map((sl) => CASE_STUDIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof CASE_STUDIES;

  const relatedInsights = (s.relatedInsightSlugs ?? [])
    .map((sl) => INSIGHTS.find((x) => x.slug === sl))
    .filter(Boolean) as typeof INSIGHTS;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.seoDesc,
    provider: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/services/${slug}/`,
  };

  const faqSchema = s.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <>
      <JsonLd data={serviceSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <PageHero
        eyebrow={`Service · ${s.num}`}
        title={s.title}
        sub={s.desc}
        breadcrumbs={[{ label: 'Services', href: '/services' }, { label: s.title }]}
      >
        {s.klaviyoBadge && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 8, border: '1px solid rgba(12,202,217,.25)', background: 'rgba(12,202,217,.06)', marginTop: 24 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#0ccad9' }} />
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: '#0ccad9', letterSpacing: '.04em', fontWeight: 600 }}>Official Klaviyo Partner</span>
          </div>
        )}
      </PageHero>

      {/* Problems this service solves */}
      {s.problems && s.problems.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Common challenges" title="Problems this" accent="service solves." />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14, marginTop: 36 }}>
              {s.problems.map((prob, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '16px 18px', background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }}>
                  <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(12,202,217,.12)', border: '1px solid rgba(12,202,217,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <svg width="8" height="6" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#0ccad9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <span style={{ fontSize: 14.5, color: 'var(--ink-3)', lineHeight: 1.55 }}>{prob}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables + Engagement timeline */}
      <section className="section">
        <div className="wrap">
          <div className="g-2" style={{ gap: 64 }}>
            {/* What we deliver */}
            <div className="reveal">
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.08em' }}>— What we deliver</span>
              <h3 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 28, color: 'var(--ink-2)', marginTop: 14, marginBottom: 24, letterSpacing: '-.02em' }}>Concrete deliverables, not activities.</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {s.whatWeDeliver.map((item, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 12, alignItems: 'start' }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(12,202,217,.12)', border: '1px solid rgba(12,202,217,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#0ccad9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <span style={{ fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.55 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement timeline + Stack */}
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 20, padding: 32 }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.08em' }}>— Typical engagement</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 20 }}>
                  {(s.engagementProcess ?? TIMELINE.map(([t, d]) => ({ phase: t, title: d }))).map((step, i, arr) => (
                    <div key={step.phase} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 16, padding: '16px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--line)' : 'none' }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '.04em' }}>{step.phase}</div>
                      <div style={{ fontFamily: 'var(--serif)', fontSize: 17, color: 'var(--ink)', letterSpacing: '-0.015em' }}>{step.title}</div>
                    </div>
                  ))}
                </div>
              </div>
              {s.stack.length > 0 && (
                <div style={{ background: '#081a1c', border: '1px solid rgba(255,255,255,.06)', borderRadius: 14, padding: '22px 24px' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '.08em' }}>— Tech we use</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                    {s.stack.map((t) => (
                      <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: '#0ccad9', background: 'rgba(12,202,217,.08)', border: '1px solid rgba(12,202,217,.2)', borderRadius: 6, padding: '5px 11px' }}>{t}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      {s.whoFor && s.whoFor.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Who it's for" title="Built for" accent="these teams." />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 32 }}>
              {s.whoFor.map((w) => (
                <span key={w} style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--teal)', background: 'rgba(10,160,146,.08)', border: '1px solid rgba(10,160,146,.2)', padding: '8px 16px', borderRadius: 20 }}>{w}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service areas */}
      {s.serviceSections && s.serviceSections.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="Service areas" title="What we" accent="cover." />
            <div className="g-2" style={{ gap: 16, marginTop: 36 }}>
              {s.serviceSections.map((sec, i) => (
                <div key={i} className={`card reveal d${(i % 2) + 1}`}>
                  <div className="eyebrow" style={{ marginBottom: 10 }}>0{i + 1}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--ink)', letterSpacing: '-0.015em', marginBottom: 10 }}>{sec.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{sec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI Tool / Copilot differentiator */}
      {s.aiTool && (
        <section className="section" style={{ background: '#040e0f', borderTop: '1px solid rgba(255,255,255,.06)' }}>
          <div className="wrap">
            <div className="g-2" style={{ gap: 48, alignItems: 'start' }}>
              <div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#0ccad9', textTransform: 'uppercase', letterSpacing: '.08em' }}>— Built-in tool</span>
                <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 'clamp(22px,2.6vw,34px)', color: '#fff', letterSpacing: '-.025em', lineHeight: 1.2, marginTop: 14, marginBottom: 16 }}>
                  {s.aiTool.name}<em>.</em>
                </h2>
                <p style={{ fontSize: 16, color: 'rgba(255,255,255,.7)', lineHeight: 1.65, marginBottom: 28 }}>{s.aiTool.desc}</p>
                <Link
                  href="/contact"
                  style={{ display: 'inline-block', background: 'var(--teal)', color: '#fff', fontFamily: 'var(--mono)', fontSize: 12.5, letterSpacing: '.03em', padding: '13px 26px', borderRadius: 8, textDecoration: 'none' }}
                >
                  {s.aiTool.ctaLabel} <span className="icon-arrow" aria-hidden="true" />
                </Link>
                {s.aiTool.ctaNote && (
                  <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,.4)', lineHeight: 1.6, marginTop: 16 }}>{s.aiTool.ctaNote}</p>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>What it does</span>
                {s.aiTool.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span style={{ width: 22, height: 22, borderRadius: 6, background: 'rgba(12,202,217,.12)', border: '1px solid rgba(12,202,217,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#0ccad9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,.65)', lineHeight: 1.6 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related solutions */}
      {relatedSolutions.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Solutions" title="Where this shows up" lead="The outcome-oriented engagements this service powers." />
            <div className="g-2" style={{ gap: 20 }}>
              {relatedSolutions.map((sol, i) => (
                <Link key={sol.slug} href={`/solutions/${sol.slug}`} className={`card solution-card reveal d${i + 1}`} style={{ textDecoration: 'none' }}>
                  <div className="sc-num">{sol.num} / {sol.tag}</div>
                  <div className="sc-title">{sol.title}</div>
                  <div className="sc-desc">{sol.desc}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                    {sol.outcomes.map((o) => (
                      <span key={o} style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--teal)', background: 'rgba(10,160,146,.08)', border: '1px solid rgba(10,160,146,.2)', padding: '4px 9px', borderRadius: 6 }}>{o}</span>
                    ))}
                  </div>
                  <span className="sc-arrow">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      {s.relatedServiceSlugs && s.relatedServiceSlugs.length > 0 && (() => {
        const relatedSvcs = s.relatedServiceSlugs!
          .map((sl) => SERVICES.find((x) => x.slug === sl))
          .filter(Boolean) as typeof SERVICES;
        return relatedSvcs.length > 0 ? (
          <section className="section">
            <div className="wrap">
              <SectionHead eyebrow="Related services" title="Services that work" accent="alongside this." />
              <div className="g-3" style={{ gap: 16, marginTop: 36 }}>
                {relatedSvcs.map((svc, i) => (
                  <Link key={svc.slug} href={`/services/${svc.slug}`} className={`card reveal d${(i % 3) + 1}`} style={{ textDecoration: 'none' }}>
                    <div className="eyebrow" style={{ marginBottom: 10 }}>{svc.num} · {svc.pillar.replace(/-/g, ' ')}</div>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--ink)', letterSpacing: '-0.015em', marginBottom: 10, lineHeight: 1.3 }}>{svc.title}</h3>
                    <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6 }}>{svc.desc.slice(0, 110)}…</p>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, color: 'var(--teal)', fontFamily: 'var(--mono)', fontSize: 12 }}>Explore <span className="icon-arrow" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null;
      })()}

      {/* Why Zasya */}
      {s.whyZasya && s.whyZasya.length > 0 && (
        <section className="section" style={{ background: '#040e0f' }}>
          <div className="wrap">
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#0ccad9', textTransform: 'uppercase', letterSpacing: '.08em' }}>— Why Zasya for {s.title}</span>
            <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 'clamp(24px,3vw,36px)', color: '#fff', letterSpacing: '-.025em', lineHeight: 1.15, marginTop: 14, marginBottom: 36 }}>What makes us different<em>.</em></h2>
            <div className="g-3" style={{ gap: 20 }}>
              {s.whyZasya.map((w, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 14, padding: '28px 26px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(12,202,217,.1)', border: '1px solid rgba(12,202,217,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none"><path d="M1 5.5l4 4 8-8" stroke="#0ccad9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 17, color: '#fff', marginBottom: 10 }}>{w.t}</div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', lineHeight: 1.65 }}>{w.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {s.faq.length > 0 && (
        <FAQSection faqs={s.faq} eyebrow={`${s.title} — FAQ`} />
      )}

      {/* Related industries */}
      {relatedIndustries.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Industries" title="Relevant" accent="sectors." lead="Industries where this service is most commonly applied." />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32 }}>
              {relatedIndustries.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--teal)', background: 'rgba(10,160,146,.08)', border: '1px solid rgba(10,160,146,.2)', padding: '10px 18px', borderRadius: 20, textDecoration: 'none' }}>
                  {ind.name} <span className="icon-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related case studies */}
      {relatedCases.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead eyebrow="Case studies" title="Work in" accent="this area." />
            <div className="g-2" style={{ gap: 20, marginTop: 36 }}>
              {relatedCases.map((cs, i) => (
                <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className={`card reveal d${(i % 2) + 1}`} style={{ textDecoration: 'none' }}>
                  <div className="eyebrow" style={{ marginBottom: 10 }}>{cs.tag} · {cs.year}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--ink)', letterSpacing: '-0.015em', marginBottom: 10, lineHeight: 1.3 }}>{cs.title}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>{cs.summary}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {cs.metrics.slice(0, 3).map((m) => (
                      <span key={m.l} style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--teal)', background: 'rgba(10,160,146,.08)', border: '1px solid rgba(10,160,146,.2)', padding: '4px 9px', borderRadius: 6 }}>{m.v} {m.l}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related insights */}
      {relatedInsights.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Resources" title="Further" accent="reading." />
            <div className="g-2" style={{ gap: 16, marginTop: 36 }}>
              {relatedInsights.map((a, i) => (
                <Link key={a.slug} href={`/insights/${a.slug}`} className={`card reveal d${(i % 2) + 1}`} style={{ textDecoration: 'none' }}>
                  <div className="eyebrow" style={{ marginBottom: 10 }}>{a.tag} · {a.read}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 17, color: 'var(--ink)', letterSpacing: '-0.015em', lineHeight: 1.3 }}>{a.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBlock />
    </>
  );
}
