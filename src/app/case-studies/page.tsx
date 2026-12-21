import Link from 'next/link';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { CASE_STUDIES } from '@/data';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Case Studies — Work with Numbers to Prove It',
  description: 'Every engagement begins with three measurable outcomes. Logistics, ecommerce, SaaS, and DevOps — case studies with real numbers.',
  alternates: { canonical: 'https://zasyasolutions.com/case-studies/' },
};

const CASE_ACCENTS = [
  { accent: '#59d9e6', soft: 'rgba(89,217,230,0.18)' },
  { accent: '#7dd7aa', soft: 'rgba(125,215,170,0.18)' },
  { accent: '#79b9ff', soft: 'rgba(121,185,255,0.18)' },
  { accent: '#b0d8ff', soft: 'rgba(176,216,255,0.16)' },
];

function CaseStudiesHeroVector() {
  return (
    <div className="case-studies-page-hero-visual" aria-hidden="true">
      <div className="case-studies-page-hero-panel case-studies-page-hero-panel-a">
        <span>Metrics first</span>
        <strong>Real numbers, not vague claims.</strong>
      </div>
      <div className="case-studies-page-hero-panel case-studies-page-hero-panel-b">
        <span>Production work</span>
        <strong>Systems shipped into real operations.</strong>
      </div>
      <svg className="case-studies-page-hero-svg" viewBox="0 0 520 360">
        <rect x="64" y="58" width="392" height="244" rx="38" />
        <rect x="110" y="112" width="88" height="112" rx="18" />
        <rect x="218" y="152" width="88" height="72" rx="18" />
        <rect x="326" y="96" width="88" height="128" rx="18" />
        <path d="M114 250L184 194L260 214L370 138" />
        <circle cx="114" cy="250" r="11" />
        <circle cx="184" cy="194" r="11" />
        <circle cx="260" cy="214" r="11" />
        <circle cx="370" cy="138" r="11" />
      </svg>
      <div className="case-studies-page-hero-metric">
        <span>Proof driven</span>
        <strong>Case studies with visible business lift</strong>
      </div>
    </div>
  );
}

function CaseVector({ index }: { index: number }) {
  const variant = index % 4;

  if (variant === 0) {
    return (
      <svg className="case-vector-svg" viewBox="0 0 220 160" aria-hidden="true">
        <rect className="case-vector-panel" x="18" y="18" width="184" height="124" rx="24" />
        <path className="case-vector-line" d="M48 102 C78 64 104 124 132 82 S174 58 190 92" />
        <circle className="case-vector-node" cx="48" cy="102" r="12" />
        <circle className="case-vector-node" cx="132" cy="82" r="12" />
        <circle className="case-vector-node" cx="190" cy="92" r="12" />
        <rect className="case-vector-card" x="46" y="42" width="48" height="18" rx="9" />
        <rect className="case-vector-card" x="116" y="104" width="56" height="18" rx="9" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg className="case-vector-svg" viewBox="0 0 220 160" aria-hidden="true">
        <rect className="case-vector-panel" x="18" y="22" width="184" height="116" rx="22" />
        <rect className="case-vector-card" x="40" y="48" width="62" height="54" rx="14" />
        <rect className="case-vector-card case-vector-card-alt" x="118" y="48" width="62" height="54" rx="14" />
        <path className="case-vector-line" d="M70 112 C88 132 132 132 150 112" />
        <circle className="case-vector-node" cx="70" cy="112" r="9" />
        <circle className="case-vector-node" cx="150" cy="112" r="9" />
        <path className="case-vector-stroke" d="M56 66h30M56 82h20M134 66h30M134 82h20" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg className="case-vector-svg" viewBox="0 0 220 160" aria-hidden="true">
        <rect className="case-vector-panel" x="16" y="20" width="188" height="120" rx="26" />
        <path className="case-vector-line" d="M52 112 L88 82 L116 96 L168 50" />
        <rect className="case-vector-card" x="44" y="50" width="36" height="72" rx="14" />
        <rect className="case-vector-card case-vector-card-alt" x="94" y="70" width="36" height="52" rx="14" />
        <rect className="case-vector-card" x="144" y="40" width="36" height="82" rx="14" />
        <circle className="case-vector-node" cx="168" cy="50" r="11" />
      </svg>
    );
  }

  return (
    <svg className="case-vector-svg" viewBox="0 0 220 160" aria-hidden="true">
      <rect className="case-vector-panel" x="18" y="18" width="184" height="124" rx="24" />
      <circle className="case-vector-hub" cx="110" cy="80" r="28" />
      <path className="case-vector-line" d="M110 52V34M110 108v20M82 80H48M138 80h34M91 60 64 44M129 100l27 18" />
      <circle className="case-vector-node" cx="110" cy="34" r="10" />
      <circle className="case-vector-node" cx="110" cy="128" r="10" />
      <circle className="case-vector-node" cx="48" cy="80" r="10" />
      <circle className="case-vector-node" cx="172" cy="80" r="10" />
      <path className="case-vector-stroke" d="M98 80h24M110 68v24" />
    </svg>
  );
}

export default function CaseStudiesPage() {
  return (
    <>
      <section className="hero-diagram case-studies-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout case-studies-page-hero-layout">
            <div className="hero-copy case-studies-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Case studies · measurable outcomes
              </div>
              <h1 className="h1 hero-h1">
                Work with
                <em>numbers to prove it</em>
              </h1>
              <p className="hero-sub">
                Every engagement begins with measurable outcomes. These are selected stories from logistics,
                ecommerce, SaaS, and systems modernization where the work led to visible business lift.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your project <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/solutions" className="btn btn-outline">
                  Explore solutions
                </Link>
              </div>
              <div className="hero-meta">Real systems · Operational lift · Publicly shareable proof</div>
            </div>
            <CaseStudiesHeroVector />
          </div>
        </div>
      </section>

      <section className="section case-showcase-section case-studies-page-grid">
        <span className="case-float case-float-one" />
        <span className="case-float case-float-two" />
        <div className="wrap">
          <div className="case-studies-page-head reveal">
            <div className="chip case-studies-page-chip"><span className="chip-dot" />Selected work</div>
            <h2 className="case-studies-page-title">Examples of shipped systems, <em>with measurable business lift.</em></h2>
            <p className="case-studies-page-copy">
              These case studies show what the work looked like, what changed operationally, and where the business
              impact became visible after launch.
            </p>
          </div>
          <div className="case-showcase-grid">
            {CASE_STUDIES.map((cs, i) => {
              const accent = CASE_ACCENTS[i % CASE_ACCENTS.length];

              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className={`case-showcase-card reveal d${(i % 3) + 1}`}
                  style={{
                    '--case-accent': accent.accent,
                    '--case-accent-soft': accent.soft,
                  } as CSSProperties}
                >
                  <div className="case-card-sheen" />
                  <div className="case-vector-wrap">
                    <CaseVector index={i} />
                  </div>
                  <div className="case-showcase-content">
                    <div className="case-showcase-top">
                      <span className="case-showcase-tag">{cs.tag}</span>
                      <span className="case-showcase-index">0{i + 1}</span>
                    </div>
                    <h3>{cs.title}</h3>
                    <p>{cs.summary}</p>
                    <div className="case-showcase-metrics">
                      {cs.metrics.slice(0, 3).map((m) => (
                        <div key={m.l}>
                          <strong>{m.v}</strong>
                          <span>{m.l}</span>
                        </div>
                      ))}
                    </div>
                    <span className="case-showcase-link">View case study <span className="icon-arrow" aria-hidden="true" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section case-studies-page-proof">
        <div className="wrap">
          <div className="case-studies-page-proof-head reveal">
            <div className="chip chip-dark case-studies-page-proof-chip"><span className="chip-dot" />What these projects prove</div>
            <h2 className="case-studies-page-proof-title">The stack changes, <em>but delivery rigor stays constant.</em></h2>
            <p className="case-studies-page-proof-copy">
              Different clients, different systems, different environments. The common thread is disciplined scope,
              production-ready implementation, and outcomes that leadership can actually recognize afterward.
            </p>
          </div>
          <div className="case-studies-page-proof-grid">
            {[
              ['Measured before launch', 'The work is scoped against what success should look like operationally and commercially.'],
              ['Built for production', 'Integrations, dashboards, exceptions, and visibility are treated as part of the system, not afterthoughts.'],
              ['Communicated in outcomes', 'We care about shipping clean software, but we report the result in business terms the team can act on.'],
            ].map(([title, body], index) => (
              <div key={title} className={`case-studies-page-proof-card reveal d${index + 1}`}>
                <div className="case-studies-page-proof-num">0{index + 1}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        heading="Need a system that creates measurable lift?"
        body="Bring us the product, workflow, or operations problem you are trying to solve. We’ll help you scope what the first useful outcome should be and how to build toward it."
        primaryLabel="Discuss your project"
        primaryUrl="/contact"
        secondaryLabel="Estimate project"
        secondaryUrl="/estimate"
        trustText="30 min · Free · No commitment"
      />
    </>
  );
}
