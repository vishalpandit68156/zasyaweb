import Link from 'next/link';
import type { Metadata } from 'next';
import { SERVICE_PILLARS } from '@/data';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'Services — Four Engineering Pillars',
  description: 'Every Zasya engagement is staffed across four engineering pillars: Core Engineering, AI & Automation, Cloud & DevOps, and Growth Engineering. Most projects involve work in two or three.',
  alternates: { canonical: 'https://zasyasolutions.com/services/' },
  openGraph: {
    title: 'Services — Zasya Solutions',
    description: 'Four engineering pillars. One operating standard.',
    url: 'https://zasyasolutions.com/services/',
  },
};

const SERVICE_DETAILS: Record<string, { desc: string; tags: string[] }> = {
  'core-engineering': {
    desc: 'Reliable digital systems for growing businesses.',
    tags: ['Custom Software Development', 'Web Development', 'Mobile App Development', 'Internal Tools', 'API Integrations'],
  },
  'ai-automation': {
    desc: 'Smarter business systems through practical AI and automation.',
    tags: ['AI Workflow Automation', 'RAG & Knowledge Systems', 'Business Process Automation'],
  },
  'cloud-devops-reliability': {
    desc: 'Modernized, stable, scalable software systems.',
    tags: ['DevOps & Cloud', 'Application Modernization', 'Performance Optimization'],
  },
  'growth-engineering-creative': {
    desc: 'Technical execution, creative systems, and production output that support visibility, conversion, and growth.',
    tags: ['Email Marketing Systems', 'Technical SEO', 'UI / UX Design', 'Paid Ads & Campaign Management', 'Video Production', 'Graphic Design'],
  },
};

function ServicesHeroVisual() {
  return (
    <div className="services-page-hero-visual" aria-hidden="true">
      <div className="services-page-hero-screen">
        <div className="services-page-hero-node services-page-hero-node-a">
          <span>01</span>
          <strong>Core Engineering</strong>
        </div>
        <div className="services-page-hero-node services-page-hero-node-b">
          <span>02</span>
          <strong>AI & Automation</strong>
        </div>
        <div className="services-page-hero-node services-page-hero-node-c">
          <span>03</span>
          <strong>Cloud & DevOps</strong>
        </div>
        <div className="services-page-hero-node services-page-hero-node-d">
          <span>04</span>
          <strong>Growth Engineering</strong>
        </div>
        <svg className="services-page-hero-lines" viewBox="0 0 520 360">
          <path d="M124 96C182 84 210 108 250 158" />
          <path d="M392 114C336 108 306 126 270 164" />
          <path d="M154 270C194 232 216 214 250 188" />
          <path d="M372 274C332 236 304 214 270 190" />
          <circle cx="260" cy="174" r="34" />
          <path d="M246 174H274M260 160V188" />
        </svg>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className="hero-diagram services-page-hero">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout services-page-hero-layout">
            <div className="hero-copy services-page-hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Services · four pillars
              </div>
              <h1 className="h1 hero-h1">
                Four engineering pillars,
                <em>one operating standard</em>
              </h1>
              <p className="hero-sub">
                Every Zasya engagement is staffed across engineering, automation, cloud, and growth systems.
                Most projects involve work in two or three pillars, and we organize delivery that way.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your use case <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
                </Link>
                <Link href="/solutions" className="btn btn-outline">
                  Explore solutions
                </Link>
              </div>
              <div className="hero-meta">4 pillars · Cross-functional delivery · Built for real systems</div>
            </div>
            <ServicesHeroVisual />
          </div>
        </div>
      </section>

      <section className="section services-modern services-page-pillars">
        <div className="wrap">
          <div className="services-modern-layout">
            <div className="services-modern-intro">
              <div className="chip services-modern-chip"><span className="chip-dot" />Services</div>
              <h2 className="services-modern-heading">Four engineering pillars, <em>one operating standard.</em></h2>
              <p className="services-modern-copy">
                Most engagements involve work across pillars. We organize the team that way.
              </p>
              <Link href="/contact" className="btn btn-outline services-modern-cta">
                Start a conversation <span className="arr">→</span>
              </Link>
            </div>

            <div className="services-modern-list">
              {SERVICE_PILLARS.map((pillar) => {
                const item = SERVICE_DETAILS[pillar.slug];
                return (
                  <Link key={pillar.slug} href={`/services/${pillar.slug}`} className="services-modern-row">
                    <div className="services-modern-icon">{pillar.num}</div>
                    <h3>{pillar.title}</h3>
                    <p>{item.desc}</p>
                    <div className="services-modern-tags">
                      {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <div className="services-modern-link">Explore the pillar <span className="icon-arrow" aria-hidden="true" /></div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section services-page-proof">
        <div className="wrap">
          <div className="services-page-proof-head reveal">
            <div className="chip services-page-proof-chip"><span className="chip-dot" />How we staff work</div>
            <h2 className="services-page-proof-title">The team shape changes, <em>the delivery standard does not.</em></h2>
            <p className="services-page-proof-copy">
              Some projects lean heavier into engineering. Others depend on automation, cloud reliability, or growth systems.
              We pull the right mix for the problem, but the operating standard stays consistent across every engagement.
            </p>
          </div>

          <div className="services-page-proof-grid">
            {[
              ['Cross-pillar delivery', 'Most projects span multiple disciplines, so the work is structured that way from day one.'],
              ['Production thinking', 'Architecture, workflows, integrations, and reporting are designed to survive real operations.'],
              ['Business-fit execution', 'We shape the technical layer around the business constraint, not the other way around.'],
            ].map(([title, body], index) => (
              <div key={title} className={`services-page-proof-card reveal d${index + 1}`}>
                <div className="services-page-proof-num">0{index + 1}</div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock
        heading="Need the right service mix for your project?"
        body="Bring us the workflow, product, or operational problem you are solving. We’ll help you figure out which pillars matter most and what the smartest starting point looks like."
        primaryLabel="Discuss your project"
        primaryUrl="/contact"
        secondaryLabel="Estimate project"
        secondaryUrl="/estimate"
        trustText="30 min · Free · No commitment"
      />
    </>
  );
}
