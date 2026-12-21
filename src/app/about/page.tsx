import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY_FAQ } from '@/data';
import FAQSection from '@/components/FAQSection';
import CtaBlock from '@/components/CtaBlock';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'About Zasya Solutions — AI Automation & Custom Systems Partner Since 2015',
  description:
    'Zasya Solutions is a 10-year engineering partner — not a generic IT services company. We build AI-enabled workflows, custom systems, ecommerce automations, email marketing systems, and internal tools for growing businesses.',
  alternates: { canonical: 'https://zasyasolutions.com/about/' },
};

const PILLARS_CONTENT = [
  {
    n: '01',
    label: 'What we are not',
    t: 'Not a generic IT services company.',
    d: 'We are not selling staff-aug. We are not chasing ticket volume. We are not the agency that disappears after week six.',
  },
  {
    n: '02',
    label: 'What we are',
    t: 'An engineering-first execution team.',
    d: 'Systems thinkers. Product builders. Automation specialists. Senior engineers who own the outcome end to end.',
  },
  {
    n: '03',
    label: 'How we operate',
    t: 'Outcomes over activities.',
    d: 'Every engagement begins with three numbers your CFO and your head of engineering both care about. We report against them weekly. If they stop moving, we re-scope.',
  },
  {
    n: '04',
    label: 'Where we have been',
    t: '10+ years, three continents, 80+ engagements.',
    d: 'From seed-stage founders to enterprise incumbents, the common thread is teams who needed engineering that held up in production.',
  },
];

const PRINCIPLES = [
  { t: 'Empowerment', d: 'Every team member shapes outcomes through their own judgement, not a playbook.' },
  { t: 'Accountability', d: 'Transparency and ownership on every commitment we make.' },
  { t: 'Continuous growth', d: 'Challenges are opportunities to learn, adapt, and raise the bar.' },
  { t: 'Customer focus', d: 'We succeed only when our clients do. That is the whole deal.' },
];

const GROWTH_METRICS = [
  { value: '2015', label: 'started with a simple engineering thesis' },
  { value: '80+', label: 'engagements across systems, automation, and product delivery' },
  { value: '3', label: 'continents served with distributed execution experience' },
  { value: '10+', label: 'years of building systems that survive production reality' },
];

const GROWTH_STEPS = [
  {
    n: '01',
    title: 'We learned from delivery, not theory.',
    body: 'Early work taught us that most software problems are really workflow, decision, and operating model problems wearing a technical mask.',
  },
  {
    n: '02',
    title: 'We moved from implementation to outcome ownership.',
    body: 'Instead of only shipping tickets, we started shaping architecture, automation logic, rollout plans, and measurement models around the business result.',
  },
  {
    n: '03',
    title: 'We built repeatable systems without becoming templated.',
    body: 'That balance is why we can move fast like a product team while still adapting deeply to each client context.',
  },
];

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
  foundingDate: '2015',
  description:
    'AI automation and custom systems partner helping growing businesses build intelligent workflows, ecommerce automations, internal tools, and connected platforms.',
  areaServed: 'Worldwide',
};

function AboutHeroVisual() {
  return (
    <div className="about-page-hero-visual" aria-hidden="true">
      <div className="about-page-hero-note about-page-hero-note-a">
        <span>Since 2015</span>
        <strong>Built with long-term operating discipline.</strong>
      </div>
      <div className="about-page-hero-note about-page-hero-note-b">
        <span>Execution first</span>
        <strong>Systems, workflows, and products shipped end to end.</strong>
      </div>
      <svg className="about-page-hero-svg" viewBox="0 0 520 360">
        <defs>
          <linearGradient id="aboutHeroGradient" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(98,223,234,1)" />
            <stop offset="100%" stopColor="rgba(88,128,255,0.9)" />
          </linearGradient>
        </defs>
        <rect x="96" y="70" width="328" height="220" rx="34" />
        <rect x="134" y="112" width="94" height="18" rx="9" />
        <rect x="134" y="150" width="202" height="16" rx="8" />
        <rect x="134" y="184" width="174" height="16" rx="8" />
        <rect x="134" y="218" width="142" height="16" rx="8" />
        <path d="M228 208C254 182 278 164 304 164C330 164 346 186 364 204C382 222 394 232 408 232" />
        <circle cx="228" cy="208" r="18" />
        <circle cx="304" cy="164" r="18" />
        <circle cx="364" cy="204" r="18" />
        <circle cx="408" cy="232" r="18" />
      </svg>
      <div className="about-page-hero-metric">
        <span>Operating thesis</span>
        <strong>Good engineering compounds into commercial outcomes.</strong>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={orgSchema} />

      <section className="hero-diagram about-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout about-page-hero-layout">
            <div className="hero-copy about-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />
                About Zasya
              </div>
              <h1 className="h1 hero-h1">
                AI automation and
                <em>custom systems for growing businesses.</em>
              </h1>
              <p className="hero-sub">
                We started in 2015 with a simple belief: that good engineering, honestly practiced, could compound into
                real commercial outcomes. Over a decade later, that is still the whole thesis.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your use case <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/how-we-work" className="btn btn-outline">
                  How we work
                </Link>
              </div>
              <div className="hero-meta">Engineering-first · Outcome-led · Built to hold up in production</div>
            </div>
            <AboutHeroVisual />
          </div>
        </div>
      </section>

      <section className="section about-page-story">
        <div className="wrap">
          <div className="about-page-story-head reveal">
            <div className="chip about-page-story-chip">
              <span className="chip-dot" />
              What defines us
            </div>
            <h2 className="about-page-story-title">
              A delivery partner shaped by <em>clarity, ownership, and staying power.</em>
            </h2>
            <p className="about-page-story-copy">
              We are most useful when a team needs more than implementation alone. We help define the right system,
              connect the moving parts, and stay accountable to the result after the first launch.
            </p>
          </div>

          <div className="about-page-pillars">
            {PILLARS_CONTENT.map((item, i) => (
              <article key={item.n} className={`about-page-pillar reveal d${(i % 3) + 1}`}>
                <div className="about-page-pillar-top">
                  <span className="about-page-pillar-num">{item.n}</span>
                  <span className="about-page-pillar-label">{item.label}</span>
                </div>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-page-growth">
        <div className="wrap">
          <div className="about-page-growth-layout">
            <div className="about-page-growth-copy reveal">
              <div className="chip chip-dark about-page-growth-chip">
                <span className="chip-dot" />
                Growth and proof
              </div>
              <h2 className="about-page-growth-title">
                How we grew, <em>and why teams trust us with harder work.</em>
              </h2>
              <p className="about-page-growth-text">
                We did not grow by looking bigger than we are. We grew by solving harder workflow problems, staying
                involved after launch, and becoming the team clients call when disconnected systems start costing real
                money.
              </p>

              <div className="about-page-growth-metrics">
                {GROWTH_METRICS.map((item) => (
                  <div key={item.value} className="about-page-growth-metric">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-page-growth-rail">
              {GROWTH_STEPS.map((item, i) => (
                <article key={item.n} className={`about-page-growth-step reveal d${(i % 3) + 1}`}>
                  <span className="about-page-growth-step-num">{item.n}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section about-page-principles">
        <div className="wrap">
          <div className="about-page-principles-layout">
            <div className="about-page-principles-copy reveal">
              <div className="chip about-page-principles-chip">
                <span className="chip-dot" />
                Principles
              </div>
              <h2 className="about-page-principles-title">
                The operating standards <em>behind the work.</em>
              </h2>
              <p className="about-page-principles-text">
                These are the rules we actually use while building. They shape how we scope, communicate, decide, and
                stay accountable when delivery gets complicated.
              </p>
              <blockquote className="about-page-quote">
                <p>
                  &ldquo;Technology is our craft. Impact is our intent. If all we leave behind is code and revenue,
                  we&rsquo;ve missed the point.&rdquo;
                </p>
                <cite>ANIL SHARMA · FOUNDER</cite>
              </blockquote>
            </div>

            <div className="about-page-principles-grid">
              {PRINCIPLES.map((item, i) => (
                <div key={item.t} className={`about-page-principle-card reveal d${(i % 2) + 1}`}>
                  <span className="about-page-principle-num">0{i + 1}</span>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection faqs={COMPANY_FAQ} eyebrow="About Zasya — FAQ" />

      <CtaBlock />
    </>
  );
}
