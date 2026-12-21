import Link from 'next/link';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { SOLUTIONS } from '@/data';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Solutions — Outcome-Oriented Engagements',
  description:
    'Nine outcome-oriented solutions combining the right services, on the right timeline, against a specific business result. AI automation, ecommerce, logistics, modernization, and more.',
  alternates: { canonical: 'https://zasyasolutions.com/solutions/' },
  openGraph: {
    title: 'Solutions — Zasya Solutions',
    description: 'Outcome-oriented engagements scoped to the problem, priced to the value.',
    url: 'https://zasyasolutions.com/solutions/',
  },
};

const SOLUTION_ACCENTS = [
  '#25c9dd',
  '#88dfff',
  '#4ee4b4',
  '#ffcf6f',
  '#8dc8ff',
  '#6fe3e9',
  '#aaf7da',
  '#6ec7ff',
  '#d1f8ff',
];

const FEATURED_BLOCKS = [
  {
    eyebrow: 'Outcome first',
    title: 'Built around measurable business lift.',
    body: 'Every solution starts from the operating problem, the system constraints, and the result leadership actually wants to see after launch.',
  },
  {
    eyebrow: 'Stack aware',
    title: 'Connected to the tools you already run.',
    body: 'We combine product thinking, engineering, automation, and integration design so the answer fits the stack instead of replacing it blindly.',
  },
  {
    eyebrow: 'Production ready',
    title: 'Shipped with visibility, exceptions, and follow-through.',
    body: 'The final system is designed to survive real operations, not just a kickoff deck or a clean demo environment.',
  },
];

const FRAMEWORK_STEPS: [string, string, string, string[]][] = [
  [
    '01',
    'Audit the bottleneck',
    'Map systems, manual work, data gaps, ownership, and business constraints before touching implementation.',
    ['Workflow mapping', 'Constraint review', 'Opportunity sizing'],
  ],
  [
    '02',
    'Design the right layer',
    'Choose where automation, AI, custom engineering, reporting, and integrations actually belong.',
    ['Architecture decision', 'Stack fit', 'Exception handling'],
  ],
  [
    '03',
    'Ship with visibility',
    'Launch with dashboards, adoption signals, exception surfaces, and a clear next phase instead of a dead handoff.',
    ['Operational dashboards', 'Launch support', 'Next phase plan'],
  ],
];

function SolutionsHeroVisual() {
  return (
    <div className="solutions-page-hero-visual-shell" aria-hidden="true">
      <div className="solutions-page-hero-image-frame">
        <img src="/assets/hero-automation-flow.png" alt="" className="solutions-page-hero-image" />
      </div>
      <div className="solutions-page-hero-panel solutions-page-hero-panel-primary">
        <span>Audit</span>
        <strong>Map the workflow and system bottlenecks.</strong>
      </div>
      <div className="solutions-page-hero-panel solutions-page-hero-panel-secondary">
        <span>Ship</span>
        <strong>Build the right layer across the existing stack.</strong>
      </div>
      <svg className="solutions-page-hero-flow" viewBox="0 0 520 360">
        <defs>
          <linearGradient id="solutions-flow-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(37,201,221,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.85)" />
          </linearGradient>
        </defs>
        <path d="M62 256C132 192 180 162 244 176C304 188 326 238 390 214C426 200 458 170 486 116" />
        <circle cx="62" cy="256" r="16" />
        <circle cx="244" cy="176" r="16" />
        <circle cx="390" cy="214" r="16" />
        <circle cx="486" cy="116" r="16" />
      </svg>
      <div className="solutions-page-hero-metric solutions-page-hero-metric-left">
        <span>9 solutions</span>
        <strong>1 operating system mindset</strong>
      </div>
    </div>
  );
}

function SolutionsSignalVector({ index }: { index: number }) {
  if (index % 3 === 0) {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        <rect x="18" y="18" width="184" height="114" rx="30" />
        <rect x="54" y="44" width="44" height="14" rx="7" />
        <rect x="116" y="86" width="54" height="14" rx="7" />
        <path d="M46 98C74 76 98 92 122 74C140 60 154 44 174 54C184 58 190 70 194 84" />
        <circle cx="46" cy="98" r="10" />
        <circle cx="122" cy="74" r="10" />
        <circle cx="194" cy="84" r="10" />
      </svg>
    );
  }

  if (index % 3 === 1) {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        <rect x="20" y="24" width="180" height="102" rx="28" />
        <rect x="40" y="46" width="64" height="44" rx="14" />
        <rect x="118" y="46" width="64" height="44" rx="14" />
        <path d="M72 104C90 120 130 120 148 104" />
        <circle cx="72" cy="104" r="9" />
        <circle cx="148" cy="104" r="9" />
        <path d="M52 58H92M52 72H82M130 58H170M130 72H160" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 150" aria-hidden="true">
      <rect x="26" y="22" width="168" height="106" rx="30" />
      <circle cx="110" cy="74" r="20" />
      <path d="M110 36V18M110 130V112M72 74H40M180 74H148M78 46L60 28M142 102L160 120M142 46L160 28M78 102L60 120" />
    </svg>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className="hero-diagram solutions-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout solutions-page-hero-layout">
            <div className="hero-copy solutions-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Solutions · outcome oriented
              </div>
              <h1 className="h1 hero-h1">
                Business solutions that
                <em>turn friction into working systems</em>
              </h1>
              <p className="hero-sub">
                Nine solution tracks designed around real operating problems: AI workflows, ecommerce systems, internal
                tools, reporting, growth infrastructure, modernization, and connected operations.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your use case <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/estimate" className="btn btn-outline">
                  Estimate project
                </Link>
              </div>
              <div className="hero-meta">9 solutions · Scoped to outcomes · Built for production</div>
            </div>
            <SolutionsHeroVisual />
          </div>
        </div>
      </section>

      <section className="section solutions-page-story">
        <div className="wrap">
          <div className="solutions-page-story-head reveal">
            <div className="chip solutions-page-chip"><span className="chip-dot" />How solutions are shaped</div>
            <h2 className="solutions-page-h2">
              The homepage design system, <em>applied to the solutions layer.</em>
            </h2>
            <p className="solutions-page-lead">
              These engagements are grouped by the business result they create, but each one still follows the same
              operating logic: audit the real bottleneck, design the right system, ship the right layer, and measure
              the result after launch.
            </p>
          </div>

          <div className="solutions-page-story-grid">
            {FEATURED_BLOCKS.map((item, index) => (
              <div key={item.title} className={`solutions-page-story-card reveal d${index + 1}`}>
                <div className="solutions-page-story-vector">
                  <SolutionsSignalVector index={index} />
                </div>
                <div className="solutions-page-story-kicker">{item.eyebrow}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section solutions-page-grid-section">
        <span className="solutions-page-grid-glow solutions-page-grid-glow-one" />
        <span className="solutions-page-grid-glow solutions-page-grid-glow-two" />
        <div className="wrap solutions-page-grid-wrap">
          <div className="solutions-page-grid-head reveal">
            <div className="chip chip-dark solutions-page-chip"><span className="chip-dot" />All solutions</div>
            <h2 className="solutions-page-h2 solutions-page-h2-light">
              Nine ways we scope, design,
              <em>and ship outcome-oriented systems.</em>
            </h2>
            <p className="solutions-page-lead solutions-page-lead-light">
              Each card below is a full solution track. Some are automation-heavy, some are engineering-heavy, and some
              blend growth, integrations, reporting, and product delivery into one operating system.
            </p>
          </div>

          <div className="solutions-page-grid">
            {SOLUTIONS.map((solution, index) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className={`solutions-page-card reveal d${(index % 3) + 1}`}
                style={{ '--solution-accent': SOLUTION_ACCENTS[index % SOLUTION_ACCENTS.length] } as CSSProperties}
              >
                <div className="solutions-page-card-top">
                  <div className="solutions-page-card-num">{solution.num}</div>
                  <div className="solutions-page-card-tag">{solution.tag}</div>
                </div>
                <h3>{solution.shortTitle}</h3>
                <p>{solution.desc}</p>
                <div className="solutions-page-card-outcomes">
                  {solution.outcomes.slice(0, 3).map((outcome) => (
                    <span key={outcome}>{outcome}</span>
                  ))}
                </div>
                <div className="solutions-page-card-link">
                  Explore solution <span className="icon-arrow" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section solutions-page-framework">
        <div className="wrap">
          <div className="solutions-page-framework-layout">
            <div className="solutions-page-framework-copy reveal">
              <div className="chip solutions-page-chip"><span className="chip-dot" />Delivery framework</div>
              <h2 className="solutions-page-h2">
                One delivery rhythm, <em>across every solution.</em>
              </h2>
              <p className="solutions-page-lead">
                Even when the outcome changes, the way we work does not. We audit the real bottleneck, design the right
                layer, and ship with visibility instead of hand-wavy reporting.
              </p>
              <Link href="/how-we-work" className="btn btn-outline solutions-page-framework-cta">
                Our delivery process <span className="arr">→</span>
              </Link>
            </div>

            <div className="solutions-page-framework-rail reveal d2">
              {FRAMEWORK_STEPS.map(([num, title, body, tags]) => (
                <div key={num} className="solutions-page-framework-step">
                  <div className="solutions-page-framework-step-num">{num}</div>
                  <div className="solutions-page-framework-step-body">
                    <h3>{title}</h3>
                    <p>{body}</p>
                    <div className="solutions-page-framework-tags">
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="solutions-page-framework-link">
                      Explore the step <span className="icon-arrow" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
