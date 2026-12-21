import Link from 'next/link';
import type { Metadata } from 'next';
import { INSIGHTS } from '@/data';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Insights — Field Notes from the Engineering Floor',
  description: 'Frameworks, trade-offs, and lessons from the engineers doing the work. AI, automation, DevOps, ecommerce, and systems engineering.',
  alternates: { canonical: 'https://zasyasolutions.com/insights/' },
};

function InsightVector({ index }: { index: number }) {
  const variant = index % 3;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="10" width="32" height="24" rx="8" />
        <path d="M14 28L20 22L26 26L34 18" />
        <circle cx="14" cy="28" r="2.5" />
        <circle cx="26" cy="26" r="2.5" />
        <circle cx="34" cy="18" r="2.5" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="10" />
        <path d="M24 10V6M24 42v-4M10 24H6M42 24h-4M14.5 14.5l-3-3M36.5 36.5l-3-3M33.5 14.5l3-3M11.5 36.5l3-3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="10" y="10" width="28" height="28" rx="10" />
      <path d="M18 18h12M18 24h12M18 30h8" />
    </svg>
  );
}

function InsightsHeroVisual() {
  return (
    <div className="insights-page-hero-visual" aria-hidden="true">
      <div className="insights-page-hero-note insights-page-hero-note-a">
        <span>Engineering POV</span>
        <strong>Trade-offs explained clearly.</strong>
      </div>
      <div className="insights-page-hero-note insights-page-hero-note-b">
        <span>Field notes</span>
        <strong>Lessons from real builds and systems.</strong>
      </div>
      <svg className="insights-page-hero-svg" viewBox="0 0 520 360">
        <rect x="88" y="62" width="344" height="232" rx="34" />
        <rect x="128" y="108" width="110" height="20" rx="10" />
        <rect x="128" y="146" width="220" height="16" rx="8" />
        <rect x="128" y="178" width="188" height="16" rx="8" />
        <rect x="128" y="210" width="154" height="16" rx="8" />
        <circle cx="370" cy="152" r="24" />
        <path d="M370 128v48M346 152h48" />
      </svg>
      <div className="insights-page-hero-metric">
        <span>Written from the floor</span>
        <strong>Frameworks, systems, and practical trade-offs</strong>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  const featured = INSIGHTS.slice(0, 6);

  return (
    <>
      <section className="hero-diagram insights-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout insights-page-hero-layout">
            <div className="hero-copy insights-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Insights · engineering field notes
              </div>
              <h1 className="h1 hero-h1">
                Field notes from
                <em>the engineering floor</em>
              </h1>
              <p className="hero-sub">
                Frameworks, trade-offs, operating lessons, and system design notes from the engineers doing the work
                across AI, automation, product delivery, reliability, and growth systems.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your use case <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/solutions" className="btn btn-outline">
                  Explore solutions
                </Link>
              </div>
              <div className="hero-meta">Practical frameworks · Real trade-offs · Built from shipped work</div>
            </div>
            <InsightsHeroVisual />
          </div>
        </div>
      </section>

      <section className="section insights-page-grid">
        <span className="insights-bg-glow insights-bg-glow-one" />
        <span className="insights-bg-glow insights-bg-glow-two" />
        <div className="wrap">
          <div className="insights-page-head reveal">
            <div className="chip insights-page-chip"><span className="chip-dot" />Latest insights</div>
            <h2 className="insights-page-title">Frameworks, lessons, and systems thinking <em>from the work itself.</em></h2>
            <p className="insights-page-copy">
              These articles are built to help teams think more clearly about engineering decisions, workflow design,
              AI trade-offs, and operational systems before they commit to the wrong build.
            </p>
          </div>

          <div className="insights-glass-grid">
            {featured.map((ins, i) => (
              <Link key={ins.slug} href={`/insights/${ins.slug}`} className={`insights-glass-card reveal d${(i % 3) + 1}`}>
                <div className="insights-card-top">
                  <div className="insights-vector">
                    <InsightVector index={i} />
                  </div>
                  <span className="insights-tag">{ins.tag}</span>
                </div>
                <h3>{ins.title}</h3>
                <p>{ins.desc}</p>
                <span className="insights-link">Read article</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section insights-page-bridge">
        <div className="wrap">
          <div className="insights-page-bridge-layout reveal">
            <div className="insights-page-bridge-copy">
              <div className="chip chip-dark insights-page-bridge-chip"><span className="chip-dot" />How to use this</div>
              <h2 className="insights-page-bridge-title">
                Read by decision type,
                <em>not just by topic.</em>
              </h2>
              <p className="insights-page-bridge-text">
                Some notes help with architecture calls, some help teams choose automation scope, and others help
                you spot delivery risk early. Use the archive like an operating playbook, not a blog roll.
              </p>
            </div>
            <div className="insights-page-bridge-grid">
              <article className="insights-page-bridge-card">
                <span>01</span>
                <h3>Planning clarity</h3>
                <p>Use these pieces when you need to frame a system, define scope, or avoid building the wrong layer first.</p>
              </article>
              <article className="insights-page-bridge-card">
                <span>02</span>
                <h3>Execution decisions</h3>
                <p>Compare trade-offs in AI, tooling, automation design, and operations before the work becomes expensive to unwind.</p>
              </article>
              <article className="insights-page-bridge-card">
                <span>03</span>
                <h3>Operational discipline</h3>
                <p>Pull lessons on reliability, reporting, and team workflows that make systems easier to run after launch.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section insights-page-list">
        <div className="wrap">
          <div className="insights-page-list-head reveal">
            <div className="chip insights-page-list-chip"><span className="chip-dot" />All writing</div>
            <h2 className="insights-page-list-title">Browse the full archive, <em>in one clean list.</em></h2>
          </div>
          <div className="reveal insights-page-list-rail">
            {INSIGHTS.map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="article-row insights-page-article-row" style={{ textDecoration: 'none' }}>
                <div className="article-tag">{a.tag}</div>
                <div>
                  <div className="article-t">{a.title}</div>
                  <div className="body-sm" style={{ marginTop: 6, maxWidth: 560 }}>{a.desc}</div>
                </div>
                <div className="article-meta">{a.date} · {a.read}</div>
                <span className="icon-arrow" aria-hidden="true" style={{ color: 'var(--muted-2)' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        heading="Need help thinking through a system clearly?"
        body="Bring us the workflow, architecture question, automation idea, or delivery challenge you are working through. We’ll help you scope the smartest next step clearly."
        primaryLabel="Discuss your use case"
        primaryUrl="/contact"
        secondaryLabel="Estimate project"
        secondaryUrl="/estimate"
        trustText="30 min · Free · No commitment"
      />
    </>
  );
}
