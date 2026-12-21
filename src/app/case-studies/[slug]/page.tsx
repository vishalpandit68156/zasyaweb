import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CASE_STUDIES } from '@/data';
import SectionHead from '@/components/SectionHead';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((x) => x.slug === slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: `${cs.title} — ${cs.summary}`,
    alternates: { canonical: `https://zasyasolutions.com/case-studies/${slug}/` },
    openGraph: { title: cs.title, description: cs.summary, url: `https://zasyasolutions.com/case-studies/${slug}/` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((x) => x.slug === slug);
  if (!cs) notFound();

  const others = CASE_STUDIES.filter((c) => c.slug !== cs.slug).slice(0, 2);

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: cs.summary,
    author: { '@type': 'Organization', name: 'Zasya Solutions' },
    publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/case-studies/${slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: 'https://zasyasolutions.com/case-studies/' },
      { '@type': 'ListItem', position: 3, name: cs.title, item: `https://zasyasolutions.com/case-studies/${slug}/` },
    ],
  };

  return (
    <>
      <JsonLd data={caseStudySchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Custom hero with project meta */}
      <section className="page-hero page-hero-dark" style={{ padding: '64px 0 72px' }}>
        <div className="page-hero-grid" />
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/case-studies">Case Studies</Link>
            <span className="sep">/</span>
            <span>{cs.title}</span>
          </div>
          <div className="chip chip-dark" style={{ marginTop: 24, marginBottom: 28 }}>
            <span className="chip-dot" />{cs.tag}
          </div>
          <h1 className="h1" style={{ color: '#fff', maxWidth: 1000 }}>{cs.title}</h1>
          <div className="g-4" style={{ gap: 24, marginTop: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {[['Client', cs.client], ['Year', cs.year], ['Duration', cs.duration], ['Team', cs.team]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>{label}</div>
                <div style={{ color: '#fff', fontSize: 15, marginTop: 8 }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote + metrics */}
      <section className="section" style={{ background: 'var(--ink)', color: '#fff', paddingTop: 0, paddingBottom: 96 }}>
        <div className="wrap">
          <div style={{ background: 'var(--dark-2)', borderRadius: 20, padding: '56px 64px', border: '1px solid rgba(255,255,255,0.06)' }} className="reveal">
            <div style={{ fontFamily: 'var(--serif)', fontSize: 36, lineHeight: 1.3, color: '#fff', fontStyle: 'italic', letterSpacing: '-0.015em', maxWidth: 820 }}>
              &ldquo;{cs.quote}&rdquo;
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.06em', color: 'var(--tq)', marginTop: 24, textTransform: 'uppercase' }}>
              — {cs.quoter}
            </div>
          </div>
          <div className="g-3" style={{ gap: 0, marginTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {cs.metrics.map((m, i) => (
              <div key={m.l} style={{ padding: '36px 32px', borderRight: i < cs.metrics.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 64, color: 'var(--tq)', letterSpacing: '-0.03em', lineHeight: 1 }}>{m.v}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', marginTop: 12 }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="section">
        <div className="wrap-tight">
          <div className="prose reveal">
            <h2>The problem</h2>
            <p>{cs.problem}</p>
            <h2>Our approach</h2>
            <p>{cs.solution}</p>
            <blockquote>Every engagement begins with three numbers — agreed upfront, tracked weekly, honoured at the end.</blockquote>
            <h2>The outcome</h2>
            <p>{cs.outcome}</p>
          </div>
        </div>
      </section>

      {/* Other case studies */}
      {others.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-2)' }}>
          <div className="wrap">
            <SectionHead eyebrow="Other work" title="Related case studies" />
            <div className="g-2" style={{ gap: 20 }}>
              {others.map((c, i) => (
                <Link key={c.slug} href={`/case-studies/${c.slug}`} className={`card reveal d${i + 1}`} style={{ cursor: 'pointer', textDecoration: 'none' }}>
                  <div className="eyebrow" style={{ marginBottom: 12 }}>{c.tag}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: 14 }}>{c.title}</h3>
                  <p className="body-sm">{c.summary}</p>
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
