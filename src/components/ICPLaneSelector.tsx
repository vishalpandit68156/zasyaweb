'use client';
import { useState } from 'react';
import Link from 'next/link';

const ICP_TABS = [
  {
    id: 'ecommerce', label: 'Ecommerce',
    href: '/industries/ecommerce',
    intro: 'You sell online. Revenue depends on lifecycle flows, checkout speed, inventory sync, product feeds, and attribution you can trust. Your storefront may work, but operations, email, and reporting often become disconnected as the business grows.',
    pills: ['Email Marketing Automation', 'Ecommerce Operations Automation', 'Technical SEO', 'Paid Ads & Campaign Management'],
  },
  {
    id: 'logistics', label: 'Logistics',
    href: '/industries/logistics',
    intro: "You move things. EDI handles overnight files, customers expect real-time updates, and operations teams often become the manual integration layer between dispatch, tracking, and finance systems.",
    pills: ['Logistics System Modernization', 'Internal Tools & Dashboards', 'API Integrations', 'DevOps & Cloud'],
  },
  {
    id: 'real-estate', label: 'Real Estate',
    href: '/industries/real-estate',
    intro: 'You sell property or service. Inquiries land in a form, sit for hours, and competitors close them first. Speed-to-lead, follow-up, and CRM hygiene are the difference between pipeline and noise.',
    pills: ['CRM & Lead Automation', 'Call/SMS/Email Orchestration', 'Workflow Automation', 'Sales Reporting'],
  },
  {
    id: 'startups', label: 'Startups & Growing Teams',
    href: '/industries/startups-growing-teams',
    intro: "You're building something new. Your AI prototype wowed the demo; now it needs to survive real traffic and a real cost ceiling. Or your MVP needs to ship in weeks, not quarters — without becoming a rewrite at Series A.",
    pills: ['MVP to Platform', 'AI Business Automation', 'Internal Tools', 'DevOps from Day One'],
  },
];

export default function ICPLaneSelector() {
  const [active, setActive] = useState(0);
  const tab = ICP_TABS[active];

  return (
    <section className="icp-section" id="teams-like-yours">
      <div className="wrap icp-wrap">
        <div className="icp-head">
          <div className="chip chip-dark icp-chip"><span className="chip-dot" />For teams like yours</div>
          <h2 className="icp-title">We work best with <em>teams like yours.</em></h2>
          <p className="icp-lead">
            Pick your world and see the operating problems we help solve.
          </p>
        </div>
        <div className="icp-tab-bar" role="tablist" aria-label="Industry focus">
          {ICP_TABS.map((t, i) => (
            <button key={t.id} className={`icp-tab${active === i ? ' active' : ''}`} onClick={() => setActive(i)} type="button">
              {t.label}
            </button>
          ))}
        </div>
        <div className="icp-content">
          <div className="icp-copy">
            <p className="icp-intro">{tab.intro}</p>
            <div className="icp-solutions-label">Relevant solutions</div>
            <div className="icp-pill-list">
              {tab.pills.map((p) => (
                <span key={p} className="icp-solution-pill">{p}</span>
              ))}
            </div>
            <div className="icp-actions">
              <Link href={tab.href} className="btn btn-tq icp-action-primary">
                Learn more <span className="arr">→</span>
              </Link>
              <Link href="/solutions" className="btn btn-dark-on-light icp-action-secondary">
                See all solutions
              </Link>
            </div>
            <div className="icp-meta">30 min · Free · No commitment</div>
          </div>
          <div className="icp-proof" aria-hidden="true">
            <span className="icp-proof-glow" />
          </div>
        </div>
      </div>
    </section>
  );
}
