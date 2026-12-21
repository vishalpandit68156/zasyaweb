import type { Metadata } from 'next';
import { CAREERS } from '@/data';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';

export const metadata: Metadata = {
  title: 'Careers — Come Build Things That Ship',
  description: 'We hire senior engineers who want to own outcomes, not just write code. Remote-first, India-based team. Open roles in engineering, design, and operations.',
  alternates: { canonical: 'https://zasyasolutions.com/careers/' },
};

const WHY_ZASYA = [
  { t: 'Ownership', d: 'You own outcomes end to end — from scoping to shipping to on-call.' },
  { t: 'Variety', d: 'Real engagements across ecommerce, logistics, real estate, automation, AI workflows, and custom business systems.' },
  { t: 'No theatre', d: 'No status meetings for the sake of status. Ship, measure, repeat.' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Come build"
        accent="things that ship."
        sub="We hire senior engineers who want to own outcomes, not just write code. Remote-first, India-based team."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Open roles" title="We are hiring." />
          <div className="svc-list reveal">
            {CAREERS.map((r, i) => (
              <div key={r.role} className="svc-row careers-row">
                <div className="svc-num">0{i + 1}</div>
                <div className="svc-name">{r.role}</div>
                <div className="body-sm">{r.dept}</div>
                <div className="body-sm">{r.loc} · {r.type}</div>
                <span className="svc-arr">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Why Zasya" title="Senior engineers," accent="treated as such." />
          <div className="g-3" style={{ gap: 20 }}>
            {WHY_ZASYA.map((item, i) => (
              <div key={item.t} className={`card reveal d${i + 1}`}>
                <div className="eyebrow" style={{ marginBottom: 12 }}>0{i + 1}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--ink)', letterSpacing: '-0.02em' }}>{item.t}</h3>
                <p className="body-sm" style={{ marginTop: 12 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
