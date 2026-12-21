import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { INDUSTRIES, SOLUTIONS, SERVICES, CASE_STUDIES } from '@/data';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((x) => x.slug === slug);
  if (!ind) return {};
  return {
    title: ind.seoTitle,
    description: ind.seoDesc,
    alternates: { canonical: `https://zasyasolutions.com/industries/${slug}/` },
    openGraph: { title: ind.seoTitle, description: ind.seoDesc, url: `https://zasyasolutions.com/industries/${slug}/` },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((x) => x.slug === slug);
  if (!ind) notFound();

  const relatedSolutions = (ind.relatedSolutions ?? [])
    .map((sl) => SOLUTIONS.find((x) => x.slug === sl))
    .filter(Boolean) as typeof SOLUTIONS;

  // Collect services that belong to solutions relevant to this industry (deduplicated)
  const relatedServiceSlugs = [...new Set(relatedSolutions.flatMap((sol) => sol.services ?? []))].slice(0, 6);
  const relatedServices = relatedServiceSlugs.map((sl) => SERVICES.find((x) => x.slug === sl)).filter(Boolean) as typeof SERVICES;

  const relatedCases = (ind.relatedCases ?? [])
    .map((sl) => CASE_STUDIES.find((x) => x.slug === sl))
    .filter(Boolean) as typeof CASE_STUDIES;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${ind.name} Engineering — Zasya Solutions`,
    description: ind.seoDesc,
    provider: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/industries/${slug}/`,
  };

  const faqSchema = ind.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ind.faq.map((f) => ({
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
      { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://zasyasolutions.com/industries/' },
      { '@type': 'ListItem', position: 3, name: ind.name, item: `https://zasyasolutions.com/industries/${slug}/` },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={`Industry · ${ind.name}`}
        title={ind.name}
        accent="engineering."
        sub={ind.desc}
        breadcrumbs={[{ label: 'Industries', href: '/industries' }, { label: ind.name }]}
      />

      {/* Industry problem */}
      <section className="section">
        <div className="wrap">
          <div className="g-asym-lg" style={{ gap: 72, alignItems: 'start' }}>
            <div>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.08em' }}>— The problem</span>
              <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 400, letterSpacing: '-.025em', lineHeight: 1.12, fontSize: 'clamp(26px,3vw,38px)', color: 'var(--ink-2)', marginTop: 14 }}>What this industry runs into.</h2>
            </div>
            <p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--ink-3)' }}>{ind.problem}</p>
          </div>
        </div>
      </section>

      {/* What teams struggle with + What Zasya builds */}
      <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="g-2" style={{ gap: 64 }}>
            <div>
              <SectionHead eyebrow="What teams struggle with" title="The common" accent="pain points." />
              <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 0 }}>
                {ind.struggles.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 13, color: '#e05252', flexShrink: 0, marginTop: 1 }}>✗</span>
                    <span style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHead eyebrow="What Zasya builds" title="Specific" accent="deliverables." />
              <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {ind.builds.map((b, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <span className="icon-arrow" aria-hidden="true" style={{ color: 'var(--teal)', marginTop: 2 }} />
                    <span style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.65 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant automations */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Relevant automations" title="Workflows that pay" accent="for themselves." lead="The highest-ROI automations in this industry — ranked by operational impact." />
          <div className="g-2" style={{ gap: 12, marginTop: 36 }}>
            {ind.automations.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 20px', border: '1px solid var(--line)', borderRadius: 10 }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--tq)', fontWeight: 600, flexShrink: 0, marginTop: 2 }}>0{i + 1}</span>
                <span style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Focus areas" title="Where we go" accent="deep." />
          <div className="g-4" style={{ gap: 20 }}>
            {ind.focus.map((f, i) => (
              <div key={f} className={`card reveal d${i + 1}`}>
                <div className="eyebrow" style={{ marginBottom: 12 }}>0{i + 1}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.015em' }}>{f}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related solutions */}
      {relatedSolutions.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)' }}>
          <div className="wrap">
            <SectionHead
              eyebrow="Solutions"
              title="What we build"
              accent={`for ${ind.name.toLowerCase()}.`}
              lead="Outcome-oriented engagements we run most often in this sector."
            />
            <div className="g-3" style={{ gap: 20 }}>
              {relatedSolutions.map((sol, i) => (
                <Link key={sol.slug} href={`/solutions/${sol.slug}`} className={`card solution-card reveal d${i + 1}`} style={{ textDecoration: 'none' }}>
                  <div className="sc-num">{sol.num} / {sol.tag}</div>
                  <div className="sc-title">{sol.title}</div>
                  <div className="sc-desc">{sol.desc}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
                    {sol.outcomes.slice(0, 2).map((o) => (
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
      {relatedServices.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Services" title="The capability" accent="stack." lead="Individual services we draw on for engagements in this sector." />
            <div className="svc-list reveal" style={{ marginTop: 32 }}>
              {relatedServices.map((sv) => (
                <Link key={sv.slug} href={`/services/${sv.slug}`} className="svc-row" style={{ textDecoration: 'none' }}>
                  <div className="svc-num">{sv.num}</div>
                  <div className="svc-name">{sv.title}</div>
                  <div className="svc-desc">{sv.desc}</div>
                  <span className="svc-arr">→</span>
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
            <SectionHead eyebrow="Proof" title="Work in" accent={`${ind.name.toLowerCase()}.`} />
            <div className="g-2" style={{ gap: 20 }}>
              {relatedCases.map((c, i) => (
                <Link key={c.slug} href={`/case-studies/${c.slug}`} className={`card reveal d${i + 1}`} style={{ cursor: 'pointer', textDecoration: 'none' }}>
                  <div className="eyebrow" style={{ marginBottom: 12 }}>{c.tag}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--ink)', letterSpacing: '-0.02em' }}>{c.title}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(100px,1fr))', gap: 14, marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
                    {c.metrics.slice(0, 3).map((m) => (
                      <div key={m.l}>
                        <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 22, color: 'var(--teal)' }}>{m.v}</div>
                        <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--muted)', marginTop: 3 }}>{m.l}</div>
                      </div>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {ind.faq.length > 0 && (
        <FAQSection faqs={ind.faq} eyebrow={`${ind.name} — FAQ`} />
      )}

      <CtaBlock />
    </>
  );
}
