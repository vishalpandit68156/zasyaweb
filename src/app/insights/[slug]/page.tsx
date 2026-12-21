import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { INSIGHTS, SOLUTIONS, type InsightSection } from '@/data';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = INSIGHTS.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.desc,
    alternates: { canonical: `https://zasyasolutions.com/insights/${slug}/` },
    openGraph: { title: a.title, description: a.desc, url: `https://zasyasolutions.com/insights/${slug}/` },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const a = INSIGHTS.find((x) => x.slug === slug);
  if (!a) notFound();

  const relSol = a.relatedSolution ? SOLUTIONS.find((x) => x.slug === a.relatedSolution) : null;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.desc,
    datePublished: a.date,
    author: { '@type': 'Organization', name: 'Zasya Solutions' },
    publisher: { '@type': 'Organization', name: 'Zasya Solutions', url: 'https://zasyasolutions.com' },
    url: `https://zasyasolutions.com/insights/${slug}/`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://zasyasolutions.com/insights/' },
      { '@type': 'ListItem', position: 3, name: a.title, item: `https://zasyasolutions.com/insights/${slug}/` },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Light hero for editorial feel */}
      <section className="page-hero" style={{ padding: '64px 0 48px', background: 'var(--bg-2)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap-tight">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <Link href="/insights">Insights</Link>
            <span className="sep">/</span>
            <span>{a.title}</span>
          </div>
          <div className="chip" style={{ marginTop: 24, marginBottom: 28 }}>
            <span className="chip-dot" />{a.tag}
          </div>
          <h1 className="h1" style={{ maxWidth: 820, fontSize: 'clamp(36px,4vw,56px)', color: 'var(--ink)' }}>{a.title}</h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 640 }}>{a.desc}</p>
          <div style={{ display: 'flex', gap: 20, marginTop: 32, fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted)', letterSpacing: '0.04em' }}>
            <span>{a.date}</span>
            <span>·</span>
            <span>{a.read} read</span>
            <span>·</span>
            <span>Zasya Engineering team</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="section">
        <div className="wrap-tight">
          <div className="prose reveal">
            {a.body.map((block: InsightSection, i: number) => {
              if (block.type === 'h2') return <h2 key={i}>{block.content as string}</h2>;
              if (block.type === 'h3') return <h3 key={i}>{block.content as string}</h3>;
              if (block.type === 'blockquote') return <blockquote key={i}>{block.content as string}</blockquote>;
              if (block.type === 'ul') return (
                <ul key={i}>
                  {(block.content as string[]).map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              );
              return <p key={i}>{block.content as string}</p>;
            })}
          </div>
        </div>
      </section>

      {/* Related solution cross-link */}
      {relSol && (
        <section style={{ padding: '72px 0', background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.08em' }}>— Apply this thinking</span>
            <div className="g-asym-r" style={{ gap: 48, alignItems: 'center', marginTop: 24 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 28, color: 'var(--ink-2)', letterSpacing: '-.02em', marginBottom: 14 }}>{relSol.title}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--muted)', marginBottom: 24 }}>{relSol.desc}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link href={`/solutions/${relSol.slug}`} className="btn btn-primary btn-sm">
                    See the solution <span className="arr">→</span>
                  </Link>
                  <Link href="/contact" className="btn btn-outline btn-sm">Talk to engineering</Link>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {relSol.outcomes.map((o) => (
                  <span key={o} style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--teal)', background: 'rgba(10,160,146,.08)', border: '1px solid rgba(10,160,146,.2)', padding: '8px 14px', borderRadius: 8 }}>✓ {o}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <CtaBlock />
    </>
  );
}
