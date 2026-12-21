import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CtaBlock from '@/components/CtaBlock';
import SectionHead from '@/components/SectionHead';

export const metadata: Metadata = {
  title: 'Team — The People Doing the Work',
  description: 'The Zasya team is small, senior, and full-time. No bench, no outsourcing, no mystery resourcing.',
  alternates: { canonical: 'https://zasyasolutions.com/team/' },
};

const TEAM_GROUPS = [
  {
    group: 'Founder & Leadership',
    desc: 'Strategy, client relationships, and company direction.',
    roles: ['Founder & CEO — Product vision, business strategy, and client partnerships.'],
  },
  {
    group: 'Engineering',
    desc: 'Senior engineers who own outcomes end to end — from design to production.',
    roles: [
      'Head of Engineering — Architecture, technical standards, and team delivery.',
      'Principal Engineer — Backend systems, infrastructure, and high-scale ecommerce platforms.',
      'AI Engineer — Production RAG systems, LLM workflow automation, and evaluation pipelines.',
    ],
  },
  {
    group: 'Design & Creative',
    desc: 'Systems-oriented designers who think in product and interaction flows.',
    roles: [
      'Head of Design — Product design, UI systems, and front-end experience.',
    ],
  },
  {
    group: 'Growth & SEO',
    desc: 'Growth engineering — email systems, technical SEO, and conversion workflows.',
    roles: [
      'Growth Engineer — Email marketing systems, Klaviyo, lifecycle automation, and technical SEO.',
    ],
  },
  {
    group: 'AI & Automation',
    desc: 'Specialists focused on intelligent workflow design and AI integration.',
    roles: [
      'Automation Engineer — Business process automation, integration design, and workflow architecture.',
    ],
  },
  {
    group: 'Operations',
    desc: 'Delivery coordination, engagement management, and client success.',
    roles: [
      'Head of Operations — Delivery management, sprint coordination, and client communication.',
    ],
  },
];

const PRINCIPLES = [
  { n: '01', t: 'Small and senior', d: 'We keep the team intentionally small. Every person on an engagement is experienced enough to own it.' },
  { n: '02', t: 'No bench', d: 'We do not carry idle headcount. When you work with us, you get the people who designed the solution.' },
  { n: '03', t: 'No outsourcing', d: 'Work stays in-house. No mystery resourcing, no offshore relay, no junior handoffs.' },
  { n: '04', t: 'Full-time', d: 'Our team works with you full-time during engagements — not split across three clients simultaneously.' },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="The people"
        accent="doing the work."
        sub="The Zasya team is small, senior, and full-time. No bench, no outsourcing, no mystery resourcing."
        breadcrumbs={[{ label: 'Team' }]}
      />

      {/* How we staff engagements */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How we staff" title="Senior engineers," accent="not headcount." lead="Every engagement is staffed from our core team. No contractors, no offshore relay, no junior-to-senior handoffs mid-project." />
          <div className="g-4" style={{ gap: 14, marginTop: 36 }}>
            {PRINCIPLES.map((p, i) => (
              <div key={p.n} className={`card reveal d${i + 1}`} style={{ padding: '24px 22px' }}>
                <div className="eyebrow" style={{ marginBottom: 14, color: 'var(--tq)' }}>{p.n}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 19, color: 'var(--ink)', letterSpacing: '-0.015em', marginBottom: 10, lineHeight: 1.2 }}>{p.t}</div>
                <div className="body-sm" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team groups */}
      <section className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <SectionHead eyebrow="Team structure" title="Built around" accent="disciplines." lead="Our team is organized around the disciplines that drive outcomes — engineering, AI, design, growth, and operations." />
          <div className="g-2" style={{ gap: 20, marginTop: 36 }}>
            {TEAM_GROUPS.map((g, i) => (
              <div key={g.group} className={`card reveal d${(i % 2) + 1}`}>
                <div className="eyebrow" style={{ marginBottom: 10 }}>{g.group}</div>
                <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 20 }}>{g.desc}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {g.roles.map((r, j) => (
                    <div key={j} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <span className="icon-arrow" aria-hidden="true" style={{ color: 'var(--teal)', marginTop: 2 }} />
                      <span style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
