import type { Metadata } from 'next';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Zasya Foundation — Aligning Work with Intent',
  description: 'Zasya Foundation supports orphanages, old age homes, hospitals, and community initiatives across Himachal Pradesh. Technology for good, starting at home.',
  alternates: { canonical: 'https://zasyasolutions.com/foundation/' },
};

const INITIATIVES = [
  { n: '01', t: 'Orphanage Support', d: 'Regular visits, supplies, and educational support for children who need it most.' },
  { n: '02', t: 'Old Age Home Visits', d: 'Companionship, care packages, and help with daily needs for elderly residents.' },
  { n: '03', t: 'Hospital Aid', d: 'Supporting patients and families who cannot afford treatment or basic medical supplies.' },
  { n: '04', t: 'Community Technology', d: 'Building tools like Sarathi to connect volunteers, artisans, and families at the panchayat level. Smriti helps families stay connected to cultural events and occasions.' },
  { n: '05', t: 'Volunteer Events', d: 'Organizing team participation in community service, awareness campaigns, and local drives across Himachal Pradesh.' },
];

export default function FoundationPage() {
  return (
    <>
      {/* Custom foundation hero — dark inside a light wrapper */}
      <section style={{ padding: '40px 0 80px', background: 'var(--bg-2)' }}>
        <div className="wrap">
          <div style={{ background: 'var(--ink)', borderRadius: 24, padding: '72px 64px', position: 'relative', overflow: 'hidden' }}>
            <div className="page-hero-grid" />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="chip chip-dark" style={{ marginBottom: 28 }}>
                <span className="chip-dot" />Zasya Foundation
              </div>
              <h1 className="h1" style={{ color: '#fff', maxWidth: 880 }}>Aligning <em>work</em> with intent.</h1>
              <p className="lead" style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 640, marginTop: 28 }}>
                We believe success comes with responsibility. While we build technology for a living, we also know that many around us need something far more basic — a warm meal, a safe place, someone who shows up. Through Zasya Foundation, our team gives time, resources, and technology to orphanages, old age homes, hospitals, and community initiatives across Himachal Pradesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="g-3" style={{ gap: 20 }}>
            {INITIATIVES.map((it, i) => (
              <div key={it.t} className={`card reveal d${(i % 3) + 1}`}>
                <div className="eyebrow" style={{ marginBottom: 12 }}>{it.n}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.015em' }}>{it.t}</h3>
                <p className="body-sm" style={{ marginTop: 12 }}>{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder quote */}
      <section style={{ padding: '0 0 64px' }}>
        <div className="wrap">
          <div style={{ background: '#081a1c', borderRadius: 20, padding: '48px 52px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -80, right: -80, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle,rgba(12,202,217,.1) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <blockquote style={{ position: 'relative', maxWidth: 680 }}>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(20px,2.5vw,28px)', color: '#fff', fontStyle: 'italic', lineHeight: 1.55, marginBottom: 20 }}>
                &ldquo;Technology is our craft. Impact is our intent. If all we leave behind is code and revenue, we&rsquo;ve missed the point.&rdquo;
              </p>
              <cite style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--tq)', fontStyle: 'normal', letterSpacing: '0.04em' }}>
                &mdash; Anil Sharma, Founder
              </cite>
            </blockquote>
          </div>
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <a href="https://foundation.zasyasolutions.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--tq)', textDecoration: 'none', letterSpacing: '0.03em' }}>
              Learn more about Zasya Foundation <span className="icon-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
