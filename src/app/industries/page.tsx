import Link from 'next/link';
import type { Metadata } from 'next';
import { INDUSTRIES } from '@/data';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Industries — Four Sectors We Know Cold',
  description: 'Ecommerce, logistics, real estate, and startups — industries we have built for, repeatedly, where our systems thinking translates directly into commercial outcomes.',
  alternates: { canonical: 'https://zasyasolutions.com/industries/' },
};

function IndustryIcon({ slug }: { slug: string }) {
  if (slug === 'ecommerce') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 8.5h11l-1 10h-9l-1-10Z" />
        <path d="M9 8.5a3 3 0 0 1 6 0" />
        <path d="M9.5 13h5" />
      </svg>
    );
  }

  if (slug === 'logistics') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7.5h10v8H4v-8Z" />
        <path d="M14 10h3.3l2.7 3v2.5h-6v-5.5Z" />
        <path d="M7.2 18.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z" />
        <path d="M17.8 18.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z" />
      </svg>
    );
  }

  if (slug === 'real-estate') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 11.2 12 5l7 6.2" />
        <path d="M7 10.5V19h10v-8.5" />
        <path d="M10 19v-5h4v5" />
        <path d="M16.5 7.5V5.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4.5c2.5 1.3 4 3.5 4 6.2 0 3.2-2.2 5.6-4 7.1-1.8-1.5-4-3.9-4-7.1 0-2.7 1.5-4.9 4-6.2Z" />
      <path d="M9 16.5 6.5 19" />
      <path d="M15 16.5l2.5 2.5" />
      <path d="M12 10.7h.01" />
    </svg>
  );
}

function IndustriesHeroVisual() {
  return (
    <div className="industries-page-hero-visual" aria-hidden="true">
      <div className="industries-page-hero-card industries-page-hero-card-a">
        <span>Ecommerce</span>
        <strong>Revenue ops, lifecycle, fulfilment.</strong>
      </div>
      <div className="industries-page-hero-card industries-page-hero-card-b">
        <span>Logistics</span>
        <strong>Dispatch, tracking, integrations.</strong>
      </div>
      <div className="industries-page-hero-card industries-page-hero-card-c">
        <span>Real estate</span>
        <strong>Lead speed, CRM, follow-ups.</strong>
      </div>
      <div className="industries-page-hero-card industries-page-hero-card-d">
        <span>Growing teams</span>
        <strong>MVPs, AI workflows, internal systems.</strong>
      </div>
      <svg className="industries-page-hero-lines" viewBox="0 0 520 360">
        <path d="M116 100C178 92 218 112 258 174" />
        <path d="M404 100C342 92 302 112 262 174" />
        <path d="M116 264C178 252 218 230 258 184" />
        <path d="M404 264C342 252 302 230 262 184" />
        <circle cx="260" cy="178" r="34" />
      </svg>
    </div>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <section className="hero-diagram industries-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout industries-page-hero-layout">
            <div className="hero-copy industries-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Industries · focused sectors
              </div>
              <h1 className="h1 hero-h1">
                Four sectors
                <em>we know cold</em>
              </h1>
              <p className="hero-sub">
                Ecommerce, logistics, real estate, and startups-growing teams. These are the business environments
                where our systems thinking, delivery model, and automation work translate directly into outcomes.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your industry use case <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/solutions" className="btn btn-outline">
                  Explore solutions
                </Link>
              </div>
              <div className="hero-meta">4 sectors · Practical systems thinking · Commercial outcomes</div>
            </div>
            <IndustriesHeroVisual />
          </div>
        </div>
      </section>

      <section className="section industries-open-section industries-page-grid">
        <div className="wrap industries-open-wrap">
          <div className="industries-open-head reveal">
            <div className="chip industries-open-chip"><span className="chip-dot" />Industries</div>
            <div className="industries-open-topline">
              <h2 className="industries-open-title">Deep focus on four <em>industries we know cold.</em></h2>
              <Link href="/contact" className="btn btn-outline industries-open-action">
                Start a conversation <span className="arr">→</span>
              </Link>
            </div>
          </div>
          <div className="industries-open-grid">
            {INDUSTRIES.map((ind, i) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className={`industries-open-item reveal d${i + 1}`}>
                <div className="industries-open-icon"><IndustryIcon slug={ind.slug} /></div>
                <h3>{ind.name === 'Startups & Growing Teams' ? 'Growing Teams' : ind.name}</h3>
                <p>{ind.desc}</p>
                <span className="industries-page-focus-label">Focus areas</span>
                <div className="industries-page-focus-list">
                  {ind.focus.slice(0, 3).map((focus) => (
                    <span key={focus}>{focus}</span>
                  ))}
                </div>
                <span className="industries-open-link">Learn more <span className="icon-arrow" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section industries-page-proof">
        <div className="wrap">
          <div className="industries-page-proof-head reveal">
            <div className="chip industries-page-proof-chip"><span className="chip-dot" />Why industry context matters</div>
            <h2 className="industries-page-proof-title">The tech changes, <em>but business context decides the right build.</em></h2>
            <p className="industries-page-proof-copy">
              We do not treat every industry like the same software problem. Operational bottlenecks, customer journeys,
              reporting needs, and handoffs change by sector, and the delivery approach needs to reflect that.
            </p>
          </div>

          <div className="industries-page-proof-grid">
            {[
              ['Operating context', 'The same integration can mean different things in ecommerce, logistics, or real estate.'],
              ['Workflow accuracy', 'Industry-specific edge cases are where most generic systems break down in production.'],
              ['Commercial impact', 'The right solution is the one that improves revenue, response time, visibility, or throughput in that sector.'],
            ].map(([title, body], index) => (
              <div key={title} className={`industries-page-proof-card reveal d${index + 1}`}>
                <div className="industries-page-proof-num">0{index + 1}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        heading="Need help with an industry-specific system?"
        body="Bring us the operational bottleneck, lead workflow, integration problem, or growth system you are trying to solve. We’ll help you scope the best-fit starting point clearly."
        primaryLabel="Discuss your use case"
        primaryUrl="/contact"
        secondaryLabel="Estimate project"
        secondaryUrl="/estimate"
        trustText="30 min · Free · No commitment"
      />
    </>
  );
}
