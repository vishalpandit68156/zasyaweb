import Link from 'next/link';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data';
import PageHero from '@/components/PageHero';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Products — Built by Zasya Solutions',
  description: 'Products built by Zasya across team workflows, design assets, communication automation, and resume-first portfolio creation.',
  alternates: { canonical: 'https://zasyasolutions.com/products/' },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Products built"
        accent="by Zasya."
        sub="We build and operate our own products across team workflows, design assets, communication automation, and resume-first portfolio creation. Each product reflects how we approach software: practical workflows, clean UX, automation where it matters, and systems that solve real problems."
        breadcrumbs={[{ label: 'Products' }]}
      />

      <section className="section">
        <div className="wrap">
          <div className="g-2" style={{ gap: 20 }}>
            {PRODUCTS.map((p, i) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className={`pd-card reveal d${i + 1}`}
                style={{ background: p.color, minHeight: 380, textDecoration: 'none' }}
              >
                <div className="pd-kind" style={{ color: p.accent === '#ffffff' ? 'rgba(255,255,255,0.7)' : 'var(--tq)' }}>{p.kind}</div>
                {p.status && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignSelf: 'flex-start',
                      marginTop: 10,
                      fontFamily: 'var(--mono)',
                      fontSize: 10.5,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      borderRadius: 999,
                      padding: '4px 10px',
                      border: p.status.toLowerCase().includes('beta') ? '1px solid rgba(245,158,11,0.45)' : '1px solid rgba(12,202,217,0.45)',
                      background: p.status.toLowerCase().includes('beta') ? 'rgba(245,158,11,0.12)' : 'rgba(12,202,217,0.12)',
                      color: p.status.toLowerCase().includes('beta') ? '#fbbf24' : 'var(--tq)',
                    }}
                  >
                    {p.status}
                  </div>
                )}
                <div className="pd-mark" style={{ color: p.accent, fontSize: 56 }}>{p.name}</div>
                <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 22, color: 'rgba(255,255,255,0.8)' }}>{p.tagline}</div>
                <div className="pd-desc" style={{ marginTop: 'auto' }}>{p.desc}</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {p.highlights.map((h) => (
                    <span key={h} style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.04em', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.15)', padding: '6px 10px', borderRadius: 6 }}>{h}</span>
                  ))}
                </div>
                <span className="label" style={{ color: 'var(--tq)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Learn more <span className="icon-arrow" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
