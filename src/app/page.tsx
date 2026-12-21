import Link from 'next/link';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import {
  SOLUTIONS, SERVICE_PILLARS,
  CASE_STUDIES, PRODUCTS, INDUSTRIES, INSIGHTS,
} from '@/data';
import CtaBlock from '@/components/CtaBlock';
import ICPLaneSelector from '@/components/ICPLaneSelector';
import ProductStickyShowcase from '@/components/ProductStickyShowcase';
import SectionHead from '@/components/SectionHead';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: { absolute: 'Zasya Solutions | Software Engineering, AI Automation & Growth Systems' },
  description: 'Zasya Solutions helps growing businesses build AI-enabled workflows, custom software, ecommerce automations, email marketing systems, internal tools, and growth systems that reduce manual work and create business value.',
  alternates: { canonical: 'https://zasyasolutions.com/' },
  openGraph: {
    title: 'Zasya Solutions | Software Engineering, AI Automation & Growth Systems',
    description: 'Zasya Solutions helps growing businesses build AI-enabled workflows, custom software, ecommerce automations, email marketing systems, internal tools, and growth systems that reduce manual work and create business value.',
    url: 'https://zasyasolutions.com/',
  },
};

const AUTOMATE_ITEMS = [
  { n: '01', t: 'Sales follow-ups', d: 'Auto-responders, SMS sequences, and lead routing designed for faster first response.', href: '/solutions/crm-lead-automation' },
  { n: '02', t: 'Ecommerce operations', d: 'Order flows, inventory sync, returns, product feeds, customer journeys across stores.', href: '/solutions/ecommerce-operations-automation' },
  { n: '03', t: 'Internal reporting', d: 'Live dashboards instead of weekly spreadsheets. Numbers your team actually trusts.', href: '/solutions/internal-tools-dashboards' },
  { n: '04', t: 'AI summaries', d: 'Meeting recaps, ticket triage, content briefs — running quietly across your stack.', href: '/solutions/ai-business-automation' },
  { n: '05', t: 'CRM workflows', d: 'Stage transitions, owner handoffs, reminders, hygiene rules — without manual upkeep.', href: '/solutions/crm-lead-automation' },
  { n: '06', t: 'Lead journeys', d: 'Multi-step nurture, scoring, hand-off to sales — connected end to end.', href: '/solutions/crm-lead-automation' },
  { n: '07', t: 'Email campaigns', d: 'Lifecycle flows, segmentation, deliverability, reporting — built and run as a system.', href: '/solutions/email-marketing-automation' },
  { n: '08', t: 'Logistics operations', d: 'EDI/API, dispatch, tracking, exception handling — replacing spreadsheet-based ops.', href: '/solutions/logistics-system-modernization' },
];

function AutomationDashboardPreview({ className = '' }: { className?: string }) {
  return (
    <div className={`connected-dashboard ${className}`} aria-hidden="true">
      <div className="connected-dashboard-screen">
        <div className="connected-dashboard-stats">
          {[
            ['All Bot Visits', '32.6K', '+12k'],
            ['AI Citations', '72.3K', '+12k'],
            ['Human Referrals', '13.2K', '+0.3k'],
            ['AI Indexing', '18.2K', '+0.2k'],
          ].map(([label, value, delta]) => (
            <div key={label} className="connected-dashboard-stat">
              <span>{label}</span>
              <strong>{value} <em>{delta}</em></strong>
            </div>
          ))}
        </div>
        <div className="connected-chart">
          <svg viewBox="0 0 720 320" aria-hidden="true">
            <path className="chart-gridline" d="M52 252H668" />
            <path className="chart-gridline" d="M52 194H668" />
            <path className="chart-gridline" d="M52 136H668" />
            <path className="chart-line chart-line-white" d="M58 134 L82 150 L111 126 L165 132 L190 148 L220 108 L260 128 L306 114 L350 145 L405 116 L442 96 L481 82 L512 42 L548 78 L563 134 L600 116 L650 114" />
            <path className="chart-line chart-line-amber" d="M58 186 L72 146 L90 182 L124 158 L162 186 L184 144 L216 178 L258 171 L305 152 L348 177 L392 160 L432 168 L472 178 L520 170 L558 160 L585 238 L624 238 L652 178" />
            <path className="chart-line chart-line-cyan" d="M58 214 L92 210 L118 198 L154 206 L186 246 L220 244 L260 235 L300 228 L344 210 L384 200 L430 220 L468 230 L518 218 L562 220 L604 226 L645 145" />
            <path className="chart-line chart-line-red" d="M58 236 L90 240 L122 218 L160 218 L202 226 L248 234 L294 210 L340 212 L386 222 L434 214 L476 224 L518 222 L556 208 L590 224 L622 216 L652 216" />
            <path className="chart-line chart-line-purple" d="M58 286 L82 280 L98 294 L124 268 L147 286 L178 270 L205 298 L242 290 L280 300 L334 298 L384 298 L428 296 L472 292 L512 284 L552 292 L596 282 L624 292 L652 290" />
          </svg>
          <div className="connected-tooltip">
            <div className="connected-tooltip-head"><span>All visits</span><span>Feb 24</span></div>
            {[
              ['ChatGPT', '276'],
              ['Anthropic', '121'],
              ['Perplexity', '97'],
              ['Google AI', '63'],
              ['Microsoft', '29'],
              ['Others', '32'],
            ].map(([label, value], i) => (
              <div key={label} className="connected-tooltip-row">
                <i style={{ '--tip-color': ['#7aa7ff', '#ff7a4f', '#18d1d9', '#ffffff', '#9a6cff', '#5d6670'][i] } as CSSProperties} />
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const HOW_WE_WORK = [
  { n: '01', t: 'Audit & discovery', d: "A focused diagnosis of the actual problem, the data, and the constraints — not the wishlist. We say what we will and will not build." },
  { n: '02', t: 'Architecture', d: "A working technical design. Architecture, interfaces, data model, integrations. We disagree with you here so we don't disagree later." },
  { n: '03', t: 'Build', d: 'Short delivery cycles, trunk-based development, and observability from day one. You see working software in regular demos, not only at the end.' },
  { n: '04', t: 'Automate', d: 'We layer in workflows, AI, and integrations only where they pay back — and explain plainly where traditional automation beats AI.' },
  { n: '05', t: 'Measure', d: 'Dashboards and reporting from launch. We instrument outcomes, not just uptime — so the business value is visible from week one.' },
  { n: '06', t: 'Improve', d: 'A standing review cycle. We tune, extend, and harden — and hand over the runbooks your team needs to own it.' },
];

const JOURNEY_MILESTONES = [
  { y: '2015', l: 'Founded as a software services partner' },
  { y: '2018', l: 'First in-house product shipped' },
  { y: '2021', l: 'Automation & integration engagements scale' },
  { y: '2024+', l: 'AI-enabled workflows and automation become a sharper focus' },
];

const JOURNEY_GRAPH_POINTS = [
  { x: '9%', y: '72%' },
  { x: '34%', y: '56%' },
  { x: '62%', y: '36%' },
  { x: '88%', y: '18%' },
];

const SOLUTION_SLIDES = Array.from(
  { length: Math.ceil(SOLUTIONS.length / 3) },
  (_, i) => SOLUTIONS.slice(i * 3, i * 3 + 3),
);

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

function WorkVector({ index }: { index: number }) {
  const variant = index % 6;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect x="18" y="20" width="60" height="52" rx="16" />
        <path d="M32 38h32M32 50h22" />
        <circle cx="68" cy="66" r="10" />
        <path d="m74 72 8 8" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <path d="M24 68V34l24-14 24 14v34L48 82 24 68Z" />
        <path d="M48 20v26M24 34l24 12 24-12M48 46v36" />
        <circle cx="48" cy="46" r="8" />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect x="18" y="28" width="24" height="24" rx="8" />
        <rect x="54" y="28" width="24" height="24" rx="8" />
        <rect x="36" y="58" width="24" height="24" rx="8" />
        <path d="M42 40h12M48 52v6" />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <path d="M22 62c14-26 28 18 52-16" />
        <path d="M70 34h10v10" />
        <circle cx="24" cy="62" r="8" />
        <circle cx="48" cy="52" r="8" />
        <circle cx="72" cy="46" r="8" />
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect x="20" y="24" width="56" height="48" rx="16" />
        <path d="M34 58V44M48 58V36M62 58V50" />
        <path d="M32 66h32" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="24" />
      <path d="M48 24v10M48 62v10M24 48h10M62 48h10M31 31l7 7M58 58l7 7M65 31l-7 7M38 58l-7 7" />
      <path d="M42 48l5 5 11-13" />
    </svg>
  );
}

function JourneyGraph() {
  return (
    <div className="journey-graph-panel">
      <div className="journey-graph-head">
        <span>Growth path</span>
        <strong>2015 - now</strong>
      </div>
      <div className="journey-graph-canvas">
        <span className="journey-orbit journey-orbit-one" />
        <span className="journey-orbit journey-orbit-two" />
        <svg className="journey-graph-svg" viewBox="0 0 520 300" aria-hidden="true">
          <defs>
            <linearGradient id="journeyGrowthGradient" x1="42" y1="228" x2="484" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0ccad9" />
              <stop offset="58%" stopColor="#43f1ff" />
              <stop offset="100%" stopColor="#6f8cff" />
            </linearGradient>
          </defs>
          <path className="journey-grid-line" d="M34 238H486" />
          <path className="journey-grid-line" d="M34 164H486" />
          <path className="journey-grid-line" d="M34 90H486" />
          <path className="journey-growth-base" d="M42 228 C112 208 142 178 194 178 C268 178 286 106 352 104 C416 102 440 62 484 48" />
          <path className="journey-growth-line" d="M42 228 C112 208 142 178 194 178 C268 178 286 106 352 104 C416 102 440 62 484 48" />
          <path className="journey-vector-spark" d="M426 64h38M445 45v38" />
          <path className="journey-vector-spark journey-vector-spark-alt" d="M96 202h24M108 190v24" />
        </svg>
        {JOURNEY_MILESTONES.map((m, i) => (
          <div
            key={m.y}
            className="journey-point"
            style={{
              '--jx': JOURNEY_GRAPH_POINTS[i].x,
              '--jy': JOURNEY_GRAPH_POINTS[i].y,
            } as CSSProperties}
          >
            <span className="journey-point-dot" />
            <div className="journey-point-card">
              <strong>{m.y}</strong>
              <span>{m.l}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FoundationVisual() {
  return (
    <div className="foundation-visual-panel">
      <span className="foundation-visual-orbit foundation-visual-orbit-one" />
      <span className="foundation-visual-orbit foundation-visual-orbit-two" />
      <div className="foundation-visual-core">
        <svg viewBox="0 0 360 300" aria-hidden="true">
          <defs>
            <linearGradient id="foundationCoreGradient" x1="58" y1="232" x2="300" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0ccad9" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#6f8cff" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          <path className="foundation-visual-backline" d="M72 202 C102 132 152 172 180 116 C214 48 266 78 294 126" />
          <path className="foundation-visual-flow" d="M72 202 C102 132 152 172 180 116 C214 48 266 78 294 126" />
          <rect className="foundation-visual-card" x="42" y="64" width="104" height="76" rx="22" />
          <rect className="foundation-visual-card foundation-visual-card-alt" x="200" y="132" width="116" height="88" rx="24" />
          <circle className="foundation-visual-node" cx="72" cy="202" r="14" />
          <circle className="foundation-visual-node" cx="180" cy="116" r="14" />
          <circle className="foundation-visual-node" cx="294" cy="126" r="14" />
          <path className="foundation-visual-icon" d="M74 96h38M74 112h24M232 164h52M232 182h34" />
          <path className="foundation-visual-heart" d="M180 170c-22-16-42-32-42-55 0-17 13-30 30-30 9 0 17 5 22 12 5-7 13-12 22-12 17 0 30 13 30 30 0 23-20 39-42 55l-10 7-10-7Z" />
        </svg>
      </div>
      <div className="foundation-floating-card foundation-floating-card-one">
        <span>01</span>
        <strong>Community care</strong>
      </div>
      <div className="foundation-floating-card foundation-floating-card-two">
        <span>02</span>
        <strong>Education support</strong>
      </div>
      <div className="foundation-floating-card foundation-floating-card-three">
        <span>03</span>
        <strong>Health initiatives</strong>
      </div>
    </div>
  );
}

function InsightVector({ index }: { index: number }) {
  const variant = index % 3;

  if (variant === 0) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect x="18" y="22" width="60" height="48" rx="16" />
        <path d="M32 40h32M32 54h18" />
        <circle cx="66" cy="66" r="10" />
        <path d="m73 73 8 8" />
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect x="18" y="24" width="26" height="26" rx="9" />
        <rect x="54" y="24" width="24" height="24" rx="9" />
        <rect x="36" y="58" width="24" height="24" rx="9" />
        <path d="M44 37h10M48 50v8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path d="M18 66 C30 42 42 72 56 48 S76 30 82 52" />
      <path d="M72 36h12v12" />
      <circle cx="18" cy="66" r="7" />
      <circle cx="56" cy="48" r="7" />
      <circle cx="82" cy="52" r="7" />
    </svg>
  );
}

export default function Home() {
  const showcaseCases = CASE_STUDIES.slice(0, 4);
  const caseAccents = [
    { accent: '#12d8e8', soft: 'rgba(18,216,232,0.16)' },
    { accent: '#7cdb92', soft: 'rgba(124,219,146,0.16)' },
    { accent: '#8aa8ff', soft: 'rgba(138,168,255,0.18)' },
    { accent: '#ffb35c', soft: 'rgba(255,179,92,0.16)' },
  ];
  const caseCompactCopy = [
    { title: 'Dispatch cut by 68%', summary: 'Routing, exception handling, and live ops visibility.' },
    { title: 'Email rebuilt for revenue', summary: 'Lifecycle flows and attribution connected for growth.' },
    { title: 'MVP shipped in 10 weeks', summary: 'Production SaaS foundation from pitch to paid users.' },
    { title: '14 systems unified', summary: 'A single integration layer for retail operations.' },
  ];
  const workCompactCopy = [
    { title: 'Audit', text: 'Find the real bottlenecks, data gaps, and business constraints.' },
    { title: 'Architect', text: 'Design the system map, integrations, and delivery path.' },
    { title: 'Build', text: 'Ship production-ready workflows in tight, visible cycles.' },
    { title: 'Automate', text: 'Remove repeat work with smart rules, AI, and integrations.' },
    { title: 'Measure', text: 'Track outcomes, adoption, exceptions, and operational lift.' },
    { title: 'Improve', text: 'Tune, harden, document, and keep the system moving.' },
  ];
  const featuredInsights = INSIGHTS.slice(0, 3);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Zasya Solutions',
    url: 'https://zasyasolutions.com',
    logo: 'https://zasyasolutions.com/assets/logo-black.png',
    description: 'Meaningful automation for modern businesses — AI workflows, ecommerce systems, custom engineering, and growth infrastructure.',
    email: 'hello@zasyasolutions.com',
    foundingDate: '2015',
    areaServed: 'Worldwide',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1st Floor, Hall No. 102, STPI Building, SDA Complex, Kasumpti',
      addressLocality: 'Shimla',
      addressRegion: 'Himachal Pradesh',
      postalCode: '171009',
      addressCountry: 'IN',
    },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'hello@zasyasolutions.com' },
    sameAs: [
      'https://www.linkedin.com/company/zasya-solutions',
      'https://x.com/zasyasolutions',
      'https://www.instagram.com/zasyasolutions/',
      'https://www.facebook.com/zasyasolutions',
      'https://www.youtube.com/@zasyasolutions',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Zasya Solutions',
    url: 'https://zasyasolutions.com',
  };

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={websiteSchema} />
      {/* ── Hero ── */}
      <section className="hero-diagram">
        <div className="hero-grid" />
        <div className="wrap hero-content">
          <div className="hero-main-layout">
            <div className="hero-copy">
              <div className="chip chip-dark hero-kicker">
                <span className="chip-dot" />Meaningful automation · Est. 2015
              </div>
              <h1 className="h1 hero-h1">
                Meaningful automation<em>for modern businesses</em>
              </h1>
              <p className="hero-sub">
                We help growing companies build AI-enabled workflows, custom software, ecommerce automations, email marketing systems, internal tools, and connected platforms that reduce manual work, improve decisions, and create real business value.
              </p>
              <div className="hero-cta">
                <Link href="/contact" className="btn btn-tq">
                  Discuss your automation idea <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
              </Link>
                <Link href="/solutions" className="btn btn-outline">Explore solutions</Link>
              </div>
              <div className="hero-meta">
                30 min · Free · No commitment
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <img src="/assets/home-hero-diagram.svg" alt="" />
            </div>
          </div>
        </div>
        <div className="hero-marquee-band">
          <div className="marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-track" aria-hidden={dup === 1 ? true : undefined}>
                {['AI workflows', 'Internal tools', 'Ecommerce automation', 'Email systems', 'Modernization', 'Real estate CRM', 'Logistics platforms', 'MVPs that scale'].map((t) => (
                  <span key={t} className="marquee-item">{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Connected systems + automation map ── */}
      <section className="connected-automation-section">
        <div className="wrap connected-automation-wrap">
          <div className="connected-showcase">
            <div className="connected-copy connected-copy-primary">
              <div className="chip connected-chip"><span className="chip-dot" />Connected systems</div>
              <h2 className="connected-title">Most teams do not need <em>more tools.</em></h2>
              <p>
                Most teams do not need more tools. They need connected systems that reduce repeat work, improve visibility, and move business workflows forward.
              </p>
              <p>
                Zasya brings engineering, AI, automation, growth, and creative production together to build those systems.
              </p>
            </div>
            <AutomationDashboardPreview className="connected-visual connected-visual-top" />
            <AutomationDashboardPreview className="connected-visual connected-visual-bottom" />
            <div className="connected-copy connected-copy-automate">
              <div className="chip connected-chip"><span className="chip-dot" />What we help you automate</div>
              <h2 className="connected-title">The work your team should <em>not be doing by hand.</em></h2>
              <p>
                Most growth-stage businesses lose hours to repetitive workflows that connect their tools, follow up with customers, and move data between systems. We build the layer that handles all of it.
              </p>
            </div>
          </div>
          <div className="connected-card-grid">
            {AUTOMATE_ITEMS.map((w, i) => (
              <Link key={w.n} href={w.href} className="connected-card">
                <span>{w.n}</span>
                <strong>{w.t}</strong>
                <p>{w.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ICP Lane Selector ── */}
      <ICPLaneSelector />

      {/* ── Four Engineering Pillars ── */}
      <section className="section services-modern" id="services">
        <div className="wrap">
          <div className="services-modern-layout">
            <div className="services-modern-intro">
              <div className="chip services-modern-chip"><span className="chip-dot" />Services</div>
              <h2 className="services-modern-heading">Four engineering pillars, <em>one operating standard.</em></h2>
              <p className="services-modern-copy">
                Most engagements involve work across pillars. We organize the team that way.
              </p>
              <Link href="/services" className="btn btn-outline services-modern-cta">
                All services <span className="arr">→</span>
              </Link>
            </div>
          <div className="services-modern-list">
            {SERVICE_PILLARS.map((p) => {
              const details: Record<string, { desc: string; tags: string[] }> = {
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
              const item = details[p.slug];
              return (
                <Link key={p.slug} href={`/services/${p.slug}`} className="services-modern-row">
                  <div className="services-modern-icon">{p.num}</div>
                  <h3>{p.title}</h3>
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

      {/* ── Solutions + Estimator ── */}
      <section className="section solutions-showcase-section" id="solutions">
        <div className="wrap solutions-showcase-wrap">
          <div className="solutions-estimator-bar reveal">
            <div className="solutions-estimator-copy">
              <h3>Not sure about scope? Try our <em>Project Estimator</em></h3>
              <p>Get a quick ballpark timeline and budget range — no signup needed.</p>
            </div>
            <Link href="/estimate" className="btn btn-tq solutions-estimator-cta">
              Estimate my project <span className="arr">→</span>
            </Link>
          </div>

          <div className="solutions-showcase-head reveal">
            <div className="chip chip-dark solutions-showcase-chip"><span className="chip-dot" />Solutions</div>
            <h2 className="solutions-showcase-title">
              <span className="solutions-showcase-title-line">Nine ways we <em>turn business bottlenecks</em></span>
              <span className="solutions-showcase-title-line solutions-showcase-title-line-accent"><em>into working systems.</em></span>
            </h2>
            <p className="solutions-showcase-lead">Outcome-oriented engagements, scoped to the problem and built around the value they create.</p>
            <Link href="/solutions" className="btn btn-outline solutions-showcase-action">All solutions</Link>
          </div>

          <div className="solutions-showcase-slider">
            {SOLUTION_SLIDES.map((_, i) => (
              <input
                key={`solutions-slide-toggle-${i + 1}`}
                className="solutions-showcase-toggle"
                type="radio"
                name="solutions-slider"
                id={`solutions-slide-${i + 1}`}
                defaultChecked={i === 0}
              />
            ))}

            <div className="solutions-showcase-viewport">
              <div className="solutions-showcase-rail">
                {SOLUTION_SLIDES.map((slide, slideIndex) => (
                  <div key={`solutions-slide-${slideIndex + 1}`} className="solutions-showcase-slide">
                    {slide.map((s, cardIndex) => (
                      <Link
                        key={s.slug}
                        href={`/solutions/${s.slug}`}
                        className={`solutions-showcase-card reveal d${(cardIndex % 3) + 1} ${cardIndex === 1 ? 'is-active' : ''}`}
                      >
                        <div className="solutions-showcase-card-num">{s.num} / {s.tag}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                        <span className="solutions-showcase-card-arrow" aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="solutions-showcase-controls">
              <div className="solutions-showcase-dots" aria-label="Solutions pages">
                {SOLUTION_SLIDES.map((_, i) => (
                  <label
                    key={`solutions-dot-${i + 1}`}
                    htmlFor={`solutions-slide-${i + 1}`}
                    className={`solutions-showcase-dot solutions-showcase-dot-${i + 1}`}
                    aria-label={`Show solutions page ${i + 1}`}
                  />
                ))}
              </div>

              {SOLUTION_SLIDES.map((_, i) => {
                const prev = i === 0 ? SOLUTION_SLIDES.length : i;
                const next = i === SOLUTION_SLIDES.length - 1 ? 1 : i + 2;

                return (
                  <div
                    key={`solutions-arrows-${i + 1}`}
                    className={`solutions-showcase-arrow-set solutions-showcase-arrow-set-${i + 1}`}
                  >
                    <label
                      htmlFor={`solutions-slide-${prev}`}
                      className="solutions-showcase-nav solutions-showcase-nav-prev"
                      aria-label="Previous solutions"
                    >
                      <span className="icon-arrow is-left" aria-hidden="true" />
                    </label>
                    <label
                      htmlFor={`solutions-slide-${next}`}
                      className="solutions-showcase-nav solutions-showcase-nav-next"
                      aria-label="Next solutions"
                    >
                      <span className="icon-arrow" aria-hidden="true" />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="section industries-open-section" id="industries">
        <div className="wrap industries-open-wrap">
          <div className="industries-open-head reveal">
            <div className="chip industries-open-chip"><span className="chip-dot" />Industries</div>
            <div className="industries-open-topline">
              <h2 className="industries-open-title">Deep focus on four 
              <em> industries<br /> we know cold. </em> </h2>
              <Link href="/industries" className="btn btn-outline industries-open-action">
                All industries <span className="arr">→</span>
              </Link>
            </div>
          </div>
          <div className="industries-open-grid">
            {INDUSTRIES.map((ind, i) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}`} className={`industries-open-item reveal d${i + 1}`}>
                <div className="industries-open-icon"><IndustryIcon slug={ind.slug} /></div>
                <h3>{ind.name === 'Startups & Growing Teams' ? 'Growing Teams' : ind.name}</h3>
                <p>{ind.desc}</p>
                <span className="industries-open-link">Learn more <span className="icon-arrow" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <ProductStickyShowcase products={PRODUCTS} />

      {/* ── Featured case studies ── */}
      <section className="section case-showcase-section">
        <span className="case-float case-float-one" />
        <span className="case-float case-float-two" />
        <div className="wrap">
          <div className="case-showcase-head reveal">
            <div className="chip case-showcase-chip"><span className="chip-dot" />Selected work</div>
            <h2 className="case-showcase-title">
              Examples of the systems <em>and workflows <br></br> we help build.</em>
            </h2>
            <p className="case-showcase-lead">
              Selected work from recent engagements, shaped as modern operating systems for teams that need cleaner data, faster decisions, and less manual work.
            </p>
            <Link href="/case-studies" className="btn btn-outline case-showcase-action">
              All case studies <span className="icon-arrow" aria-hidden="true" />
            </Link>
          </div>
          <div className="case-showcase-grid">
            {showcaseCases.map((cs, i) => {
              const accent = caseAccents[i % caseAccents.length];
              const compact = caseCompactCopy[i] ?? { title: cs.title, summary: cs.summary.split('.')[0] };

              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className={`case-showcase-card reveal d${i + 1} ${i === 0 ? 'case-showcase-feature' : ''}`}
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
                    <h3>{compact.title}</h3>
                    <p>{compact.summary}</p>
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

      {/* ── How we work ── */}
      <section className="section work-process-section">
        <span className="work-process-glow work-process-glow-one" />
        <span className="work-process-glow work-process-glow-two" />
        <div className="wrap">
          <SectionHead
            invert
            eyebrow="How we work"
            title="Audit, architect, build,"
            accent="automate, measure, improve."
            lead="A practical six-step process — shaped by a decade of shipping real systems into real businesses."
          />
          <div className="work-timeline">
            {HOW_WE_WORK.map((s, i) => {
              const compact = workCompactCopy[i] ?? { title: s.t, text: s.d };

              return (
                <div key={s.n} className={`work-timeline-step reveal d${(i % 3) + 1}`}>
                  <div className="work-timeline-icon">
                    <WorkVector index={i} />
                  </div>
                  <div className="work-timeline-node" />
                  <div className="work-timeline-number">{s.n}</div>
                  <div className="work-timeline-copy">
                    <h3>{compact.title}</h3>
                    <p>{compact.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="work-process-cta reveal">
            <Link href="/how-we-work" className="btn btn-tq">
              Our full engineering process <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 10-year journey ── */}
      <section className="section journey-section">
        <span className="journey-float journey-float-one" />
        <span className="journey-float journey-float-two" />
        <div className="wrap">
          <div className="journey-layout reveal">
            <div className="journey-copy">
              <div className="chip journey-chip"><span className="chip-dot" />Our 10-year journey</div>
              <h2 className="h2">Entering our next decade of <em>meaningful technology.</em></h2>
              <p className="lead journey-lead">
                For over a decade, Zasya Solutions has helped businesses build digital products, platforms, and workflows. As we move into our next phase, our focus is sharper: intelligent automation, AI-enabled systems, ecommerce growth workflows, email marketing systems, and custom software that creates long-term business value.
              </p>
              <Link href="/about" className="btn btn-outline journey-link">
                Our 10-year journey <span className="arr">→</span>
              </Link>
            </div>
            <div className="journey-visual reveal d2">
              <div className="journey-image-panel">
                <img
                  src="/assets/journey-decade-graphic.svg"
                  alt="Zasya 10-year journey timeline"
                  className="journey-image-graphic"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Foundation ── */}
      <section className="section foundation-showcase-section">
        <span className="foundation-bg-glow foundation-bg-glow-one" />
        <span className="foundation-bg-glow foundation-bg-glow-two" />
        <div className="wrap">
          <div className="foundation-showcase-layout reveal">
            <div className="foundation-showcase-visual reveal d2">
              <FoundationVisual />
            </div>
            <div className="foundation-showcase-copy">
              <div className="chip foundation-chip"><span className="chip-dot" />Zasya Foundation</div>
              <h2 className="h2">Technology should create value <em>meaningful technology.</em></h2>
              <p className="lead foundation-lead">
                Zasya Foundation reflects our belief that growth is meaningful only when it contributes back. As we enter our next decade, we are committed to building not only better software, but a better ecosystem around us — supporting orphanages, hospitals, old age homes, and local initiatives.
              </p>
              <blockquote className="foundation-quote">
                <p>&ldquo;Technology is our craft. Impact is our intent. If all we leave behind is code and revenue, we&rsquo;ve missed the point.&rdquo;</p>
                <cite>— Anil Sharma, Founder</cite>
              </blockquote>
              <Link href="/foundation" className="btn btn-outline foundation-link">
                About the foundation <span className="arr">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Insights strip ── */}
      {featuredInsights.length > 0 && (
        <section className="section insights-showcase-section">
          <span className="insights-bg-glow insights-bg-glow-one" />
          <span className="insights-bg-glow insights-bg-glow-two" />
          <div className="wrap">
            <SectionHead
              eyebrow="Insights"
              title="Have an automation idea?"
              accent="AI, automation, and systems."
              lead="What we learn from building — published as we go."
              action={<Link href="/insights" className="btn btn-tq reveal d2 insights-showcase-action">All insights <span className="arr" style={{ background: 'var(--ink)', color: 'var(--tq)' }}>→</span></Link>}
            />
            <div className="insights-glass-grid">
              {featuredInsights.map((ins, i) => (
                <Link key={ins.slug} href={`/insights/${ins.slug}`} className={`insights-glass-card reveal d${i + 1}`}>
                  <div className="insights-card-top">
                    <div className="insights-vector">
                      <InsightVector index={i} />
                    </div>
                    <span className="insights-tag">{ins.tag}</span>
                  </div>
                  <h3>{ins.title}</h3>
                  <p>{ins.desc}</p>
                  <span className="insights-link">Read article <span className="arr">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Final CTA ── */}
      <CtaBlock
        primaryLabel="Discuss your idea"
        primaryUrl="/contact"
        secondaryLabel="Estimate project"
        secondaryUrl="/estimate"
        trustText="30 min · Free · No commitment"
      />
    </>
  );
}
