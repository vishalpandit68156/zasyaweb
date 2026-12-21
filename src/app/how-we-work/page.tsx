import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CtaBlock from '@/components/CtaBlock';

export const metadata: Metadata = {
  title: 'How We Work — A Process for People Who Have Shipped Before',
  description: 'Diagnose, design, build, operate, iterate. A practical five-step engagement process shaped by a decade of shipping real systems into real businesses.',
  alternates: { canonical: 'https://zasyasolutions.com/how-we-work/' },
};

const STEPS = [
  { n: '01', t: 'Diagnose', d: 'A focused two-week discovery. We map the actual problem, the data, the constraints, and the political reality. You get a written diagnosis at the end — whether or not we continue.' },
  { n: '02', t: 'Design', d: "A working technical design you can actually review. Architecture, interfaces, data model, rollout plan. We disagree with you here so we don't disagree later." },
  { n: '03', t: 'Build', d: 'Two-week sprints, trunk-based, observability from day one. You see progress weekly — not at a milestone eight weeks out.' },
  { n: '04', t: 'Operate', d: "We don't ship and leave. We hand over systems your team can run — with the on-call playbooks, dashboards, and documentation to prove it." },
  { n: '05', t: 'Iterate', d: 'We stay involved as long as you want us to. Most engagements continue in a steady-state mode with a lighter cadence after launch.' },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A process for people"
        accent="who have shipped before."
        sub="Most engagement processes are written for the agency. Ours is written for the team on the other side of the table."
        breadcrumbs={[{ label: 'How we work' }]}
      />

      <section className="section">
        <div className="wrap">
          {STEPS.map((s) => (
            <div key={s.n} className="pillar reveal">
              <div className="pillar-n">{s.n}</div>
              <div className="pillar-t">{s.t}</div>
              <div className="pillar-d">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
