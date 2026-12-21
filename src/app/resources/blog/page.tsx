import Link from 'next/link';
import type { Metadata } from 'next';
import { INSIGHTS } from '@/data';

export const metadata: Metadata = {
  title: 'Blog | Zasya Solutions',
  description: 'Practical articles on software engineering, AI automation, growth systems, and delivery lessons from real implementation work.',
  alternates: { canonical: 'https://zasyasolutions.com/resources/blog/' },
  openGraph: {
    title: 'Blog | Zasya Solutions',
    description: 'Practical articles on software engineering, AI automation, growth systems, and delivery lessons from real implementation work.',
    url: 'https://zasyasolutions.com/resources/blog/',
  },
};

export default function BlogPage() {
  const featured = INSIGHTS.slice(0, 6);

  return (
    <section className="section">
      <div className="wrap">
        <div className="chip" style={{ marginBottom: 20 }}><span className="chip-dot" />Resources</div>
        <h1 className="h1" style={{ color: 'var(--ink)' }}>
          Zasya <em>Blog.</em>
        </h1>
        <p className="lead" style={{ marginTop: 20, maxWidth: 720 }}>
          Broader articles and practical guides from our engineering, automation, and product work.
        </p>

        <div className="g-3" style={{ gap: 20, marginTop: 40 }}>
          {featured.map((ins) => (
            <Link key={ins.slug} href={`/insights/${ins.slug}`} className="card" style={{ textDecoration: 'none', display: 'block' }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>{ins.tag}</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 24, lineHeight: 1.2, color: 'var(--ink)', letterSpacing: '-0.02em', marginBottom: 12 }}>{ins.title}</h2>
              <p className="body-sm">{ins.desc}</p>
              <span className="label" style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--tq)' }}>Read article <span className="icon-arrow" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
