'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const TQ = 'var(--tq)';
const INK = 'var(--ink)';
const MUTED = 'var(--muted)';
const LINE = 'var(--line)';
const MONO = 'var(--mono)';
const SERIF = 'var(--serif)';
const SANS = 'var(--sans)';
const ESTIMATE_MAX_WIDTH = 980;
const STEP_TITLE_STYLE = {
  fontFamily: SERIF,
  fontWeight: 400,
  fontSize: 'clamp(30px,3.2vw,40px)',
  color: INK,
  letterSpacing: '-0.025em',
  lineHeight: 1.1,
  marginBottom: 8,
} as const;
const STEP_LEAD_STYLE = {
  fontSize: 15,
  color: MUTED,
  marginBottom: 24,
  lineHeight: 1.65,
  maxWidth: '66ch',
} as const;

// ─── DATA ────────────────────────────────────────────────────────────────────

const PROJECT_TYPES = [
  { id: 'mvp',            label: 'MVP / Startup Product',      icon: '🚀', desc: 'Launch the first usable version of your product idea',       cats: ['Planning','UI/UX','Dev','Integrations'] },
  { id: 'saas',           label: 'SaaS Platform',              icon: '☁️', desc: 'Dashboards, subscriptions, users, roles, workflows',         cats: ['Planning','UI/UX','Dev','AI','Integrations'] },
  { id: 'business_app',   label: 'Business Web App / Portal',  icon: '🏢', desc: 'CRM, ERP-lite, internal tools, customer portals',            cats: ['Planning','UI/UX','Dev','AI','Integrations'] },
  { id: 'mobile_app',     label: 'Mobile App',                 icon: '📱', desc: 'React Native app for customers, teams, or operations',       cats: ['Planning','UI/UX','Dev','Integrations'] },
  { id: 'ai_automation',  label: 'AI / Automation System',     icon: '🤖', desc: 'AI agents, chatbots, RAG, workflow automation',              cats: ['Planning','AI','Dev','Integrations'] },
  { id: 'ecommerce',      label: 'Ecommerce / Shopify',        icon: '🛒', desc: 'Custom store flows, subscriptions, apps, and automations',   cats: ['Planning','UI/UX','Dev','Ecommerce','Integrations','SEO'] },
  { id: 'logistics',      label: 'Logistics / EDI / API',      icon: '🚚', desc: 'Freight, transport, shipment, inventory, and API systems',   cats: ['Planning','Dev','Integrations','AI'] },
  { id: 'modernization',  label: 'Modernize Existing App',     icon: '⚡', desc: 'Upgrade old code, improve UX, fix performance, add AI',     cats: ['Planning','Dev','AI'] },
  { id: 'website_growth', label: 'Website / SEO / Growth',     icon: '📈', desc: 'SEO, landing pages, content strategy, analytics',           cats: ['Planning','UI/UX','SEO','Website','Content'] },
  { id: 'creative_design',label: 'Creative / Design / Video',  icon: '🎨', desc: 'UI/UX, graphics, branding, video editing, social creatives', cats: ['UI/UX','Creative','Content'] },
];

const PROJECT_STAGE = [
  { id: 'idea',                 label: 'Just an idea',               desc: 'Need help turning it into a proper roadmap',                tag: 'Discovery needed' },
  { id: 'rough_notes',          label: 'Rough notes / requirements', desc: 'Have some ideas but need structure and planning',            tag: 'Discovery needed' },
  { id: 'figma_ready',          label: 'Figma / screens ready',      desc: 'Design is done, ready for technical build',                 tag: 'Build ready' },
  { id: 'existing_app',         label: 'Existing app — needs work',  desc: 'Need improvement, AI features, or automation added',        tag: 'Audit first' },
  { id: 'legacy_system',        label: 'Legacy / unstable system',   desc: 'Need technical review before committing to build',          tag: 'Tech audit' },
  { id: 'existing_website',     label: 'Existing website',           desc: 'Need SEO, conversion, performance, or design improvements', tag: 'Site audit' },
  { id: 'brand_content_needed', label: 'Need design / content only', desc: 'Creatives, videos, UI design, or digital content',          tag: 'Creative sprint' },
];

const COMPLEXITY = [
  { id: 'simple',     label: 'Simple',     mult: 0.85, desc: 'Standard workflows, limited custom logic' },
  { id: 'moderate',   label: 'Moderate',   mult: 1.0,  desc: 'Custom workflows, APIs, admin panel, reporting' },
  { id: 'advanced',   label: 'Advanced',   mult: 1.3,  desc: 'Multiple roles, integrations, automation, business logic' },
  { id: 'enterprise', label: 'Enterprise', mult: 1.6,  desc: 'Multi-system architecture, security, scale, compliance' },
];

const BUDGET_OPTIONS = [
  { id: 'under_1k', label: 'Under $1,000',    desc: 'Small audit, consulting, or content start' },
  { id: '1k_5k',    label: '$1,000–$5,000',   desc: 'Discovery, design, SEO, or a small milestone' },
  { id: '5k_15k',   label: '$5,000–$15,000',  desc: 'Focused MVP, module, or first release' },
  { id: '15k_30k',  label: '$15,000–$30,000', desc: 'Complete first version or serious business system' },
  { id: '30k_plus', label: '$30,000+',         desc: 'Larger product, enterprise system, or long-term build' },
  { id: 'not_sure', label: 'Not sure yet',     desc: 'I need guidance before deciding' },
];

interface Module { id: string; category: string; label: string; desc: string; timeline: string; usd: [number,number]; inr: [number,number]; }

const ALL_MODULES: Module[] = [
  // Planning
  { id:'discovery',         category:'Planning',     label:'Discovery & Product Roadmap',        desc:'Clarify scope, users, features, workflows, risks, and milestones',            timeline:'1–2 wks',  usd:[800,2500],    inr:[50000,200000] },
  { id:'technical_audit',   category:'Planning',     label:'Technical Audit',                    desc:'Review existing code, architecture, performance, and security',               timeline:'1–3 wks',  usd:[1000,3500],   inr:[75000,300000] },
  { id:'mvp_scope',         category:'Planning',     label:'MVP Scope & Prioritization',         desc:'Define what to build first and what to delay',                               timeline:'1–2 wks',  usd:[700,2000],    inr:[50000,150000] },
  // UI/UX
  { id:'uiux',              category:'UI/UX',        label:'UI/UX Design & Prototype',           desc:'Wireframes, key screens, user journeys, clickable Figma prototype',           timeline:'1–4 wks',  usd:[1000,5000],   inr:[75000,400000] },
  { id:'landing_page_design',category:'UI/UX',       label:'Landing Page Design',                desc:'High-converting landing page design for campaigns',                            timeline:'1–2 wks',  usd:[500,2000],    inr:[35000,150000] },
  { id:'design_system',     category:'UI/UX',        label:'Design System / Component Library',  desc:'Reusable UI components, visual rules, brand consistency',                     timeline:'2–6 wks',  usd:[1500,6000],   inr:[125000,500000] },
  // Creative
  { id:'graphic_design',    category:'Creative',     label:'Graphic Design Assets',              desc:'Social creatives, banners, campaign assets, brand visuals',                   timeline:'Ongoing',  usd:[300,2000],    inr:[20000,150000] },
  { id:'brand_identity',    category:'Creative',     label:'Brand Identity Support',             desc:'Logo, brand colors, typography, social templates, visual direction',           timeline:'1–4 wks',  usd:[800,4000],    inr:[60000,300000] },
  // Dev
  { id:'frontend',          category:'Dev',          label:'Frontend Web App',                   desc:'Responsive web interface using modern frontend stack',                         timeline:'3–8 wks',  usd:[2500,9000],   inr:[200000,750000] },
  { id:'backend',           category:'Dev',          label:'Backend API & Database',             desc:'Business logic, database, APIs, authentication, architecture',                 timeline:'3–10 wks', usd:[3000,12000],  inr:[250000,1000000] },
  { id:'admin',             category:'Dev',          label:'Admin Panel / CMS',                  desc:'Manage users, content, data, settings, and operations',                       timeline:'2–6 wks',  usd:[1500,6000],   inr:[125000,500000] },
  { id:'mobile',            category:'Dev',          label:'Mobile App (React Native)',          desc:'Cross-platform mobile app for iOS and Android',                               timeline:'4–12 wks', usd:[4000,18000],  inr:[350000,1500000] },
  { id:'devops',            category:'Dev',          label:'Deployment & DevOps Setup',          desc:'Server setup, CI/CD, environments, backups, monitoring',                      timeline:'1–4 wks',  usd:[1000,5000],   inr:[75000,400000] },
  { id:'qa',                category:'Dev',          label:'QA, Testing & Launch Support',       desc:'Functional testing, regression checks, release support',                      timeline:'1–4 wks',  usd:[800,4000],    inr:[50000,300000] },
  // AI
  { id:'ai_chatbot',        category:'AI',           label:'AI Chatbot / Assistant',             desc:'Chat-based assistant for support, operations, or internal workflows',          timeline:'2–6 wks',  usd:[2000,8000],   inr:[150000,650000] },
  { id:'rag',               category:'AI',           label:'RAG / Knowledge Base AI',            desc:'AI that answers from documents, data, FAQs, or internal knowledge',            timeline:'3–8 wks',  usd:[3500,12000],  inr:[300000,1000000] },
  { id:'ai_workflow',       category:'AI',           label:'AI Workflow Automation',             desc:'Automate repetitive work using AI, APIs, rules, and human review',             timeline:'2–8 wks',  usd:[2500,10000],  inr:[200000,800000] },
  { id:'internal_copilot',  category:'AI',           label:'Internal Team Copilot',              desc:'AI assistant for support teams, sales, HR, or operations',                    timeline:'3–8 wks',  usd:[3500,12000],  inr:[300000,1000000] },
  { id:'automation',        category:'AI',           label:'Workflow Automation',                desc:'Automate approvals, reminders, reports, handoffs, and data movement',          timeline:'2–8 wks',  usd:[2000,10000],  inr:[150000,800000] },
  // Integrations
  { id:'integrations',      category:'Integrations', label:'Third-party API Integrations',       desc:'Payment, CRM, ERP, shipping, WhatsApp, SMS, or other APIs',                   timeline:'1–6 wks',  usd:[1000,8000],   inr:[75000,650000] },
  { id:'payments',          category:'Integrations', label:'Payment / Subscription Integration', desc:'Razorpay, Stripe, subscription billing, invoicing, payment workflows',         timeline:'1–4 wks',  usd:[1000,5000],   inr:[75000,400000] },
  { id:'edi_api',           category:'Integrations', label:'EDI / API Data Exchange',            desc:'Modernize EDI, shipment, freight, order, and inventory data flows',            timeline:'3–10 wks', usd:[4000,18000],  inr:[350000,1500000] },
  // Ecommerce
  { id:'shopify',           category:'Ecommerce',    label:'Shopify / Ecommerce Customization',  desc:'Custom checkout flows, product logic, subscription flow, app integrations',    timeline:'1–6 wks',  usd:[1000,8000],   inr:[75000,650000] },
  { id:'inventory_sync',    category:'Ecommerce',    label:'Inventory / Order Sync',             desc:'Sync orders, stock, products, and reports across platforms',                   timeline:'2–8 wks',  usd:[2500,10000],  inr:[200000,800000] },
  // SEO
  { id:'seo_audit',         category:'SEO',          label:'SEO Audit',                          desc:'Technical SEO, on-page, indexing, speed, content, and structure review',      timeline:'1–2 wks',  usd:[400,1500],    inr:[25000,100000] },
  { id:'technical_seo',     category:'SEO',          label:'Technical SEO Implementation',       desc:'Fix crawlability, metadata, schema, canonical, sitemap, speed, and indexing', timeline:'2–6 wks',  usd:[1000,6000],   inr:[75000,500000] },
  { id:'seo_content',       category:'SEO',          label:'SEO Content Strategy',               desc:'Keyword planning, content clusters, landing page copy, article roadmap',       timeline:'2–6 wks',  usd:[800,4000],    inr:[60000,300000] },
  // Website
  { id:'landing_page_build',category:'Website',      label:'Landing Page Build',                 desc:'Conversion-focused page with design, copy, development, and tracking',         timeline:'1–4 wks',  usd:[800,5000],    inr:[60000,400000] },
  { id:'website_redesign',  category:'Website',      label:'Website Redesign',                   desc:'Improve UI, messaging, performance, SEO structure, and conversion',            timeline:'3–10 wks', usd:[2500,12000],  inr:[200000,1000000] },
  { id:'analytics',         category:'Website',      label:'Analytics & Conversion Tracking',    desc:'GA4, pixels, events, conversion tracking, dashboards, and reporting',          timeline:'1–3 wks',  usd:[500,2500],    inr:[35000,200000] },
  // Content
  { id:'video_editing',     category:'Content',      label:'Video Editing',                      desc:'Product explainers, reels, tutorials, documentary-style edits, social videos', timeline:'Per video', usd:[200,2000],    inr:[15000,150000] },
  { id:'product_explainer', category:'Content',      label:'Product Explainer Video',            desc:'Script, editing, motion graphics, voiceover coordination',                    timeline:'1–3 wks',  usd:[500,3000],    inr:[35000,250000] },
  { id:'social_content',    category:'Content',      label:'Social Media Content Pack',          desc:'LinkedIn, Twitter/X, Instagram, Facebook content and creatives',               timeline:'Monthly',  usd:[400,2500],    inr:[30000,200000] },
  { id:'brand_story',       category:'Content',      label:'Brand Story & Thought Leadership',   desc:'Founder posts, case studies, articles, company storytelling',                  timeline:'Monthly',  usd:[500,3000],    inr:[35000,250000] },
];

const CAT_COLORS: Record<string,string> = {
  Planning:'#0ccad9', 'UI/UX':'#9b87f5', Creative:'#f59e0b',
  Dev:'#3b82f6', AI:'#a855f7', Integrations:'#0ea5e9',
  Ecommerce:'#14b8a6', SEO:'#6366f1', Website:'#8b5cf6', Content:'#ef4444',
};

const SMART: Record<string,string> = {
  mvp:            'You do not need to build every feature in version one. Identify the core user journey, build the smallest valuable workflow, and add automation, analytics, and AI in later milestones.',
  saas:           'SaaS products grow best when the first milestone delivers real value to a small cohort. Focus on core subscription flows, user management, and one key workflow before expanding.',
  business_app:   'Internal tools often start with too many requirements. Scope the highest-ROI workflow first — typically reporting, approvals, or data visibility.',
  mobile_app:     'Mobile apps benefit from a lean MVP: one core user journey, minimal screens, fast feedback. React Native lets you ship iOS and Android from a single codebase.',
  ai_automation:  'AI does not always require a full product rebuild. The best first step is often an AI assistant, document search, or workflow layer on top of your existing system.',
  ecommerce:      'A focused first milestone can be a Shopify customization, subscription flow, inventory sync, checkout improvement, or automation around order handling.',
  logistics:      'For logistics systems, start by mapping current data flows: EDI files, manual Excel processes, shipment updates, carrier APIs, and internal reporting.',
  modernization:  'Modernization should be phased — avoid rewriting everything at once. Start with the highest-pain area: a slow page, a manual workflow, a broken integration, or a security gap.',
  website_growth: 'For websites and SEO, the best starting point is usually an audit. Identify technical issues, content gaps, conversion problems, and quick wins before committing to a larger plan.',
  creative_design:'Start with a focused sprint: landing page design, product explainer, social media pack, UI refresh, or brand visual direction.',
};

const STEPS = ['Project Type', 'Stage', 'Modules', 'Complexity', 'Budget'];
const CX_MULT: Record<string,number> = { simple:0.85, moderate:1, advanced:1.15, enterprise:1.25 };

interface StageStrategy { note: string; deferModuleIds: string[]; }
const STAGE_STRATEGY: Record<string, StageStrategy> = {
  idea: {
    note: 'You are early-stage, so we prioritize discovery and core build modules first. Advanced modules can be added in later milestones.',
    deferModuleIds: ['mobile', 'devops', 'qa', 'rag', 'internal_copilot', 'edi_api', 'inventory_sync', 'social_content', 'brand_story'],
  },
  rough_notes: {
    note: 'With rough requirements, we prioritize planning and focused core modules first. Broader integrations can follow after scope freeze.',
    deferModuleIds: ['mobile', 'devops', 'qa', 'rag', 'internal_copilot', 'edi_api', 'inventory_sync', 'brand_story'],
  },
  figma_ready: {
    note: 'Since design is ready, we prioritize implementation modules first and move broad discovery modules to optional.',
    deferModuleIds: ['discovery', 'mvp_scope', 'landing_page_design', 'brand_identity'],
  },
  existing_app: {
    note: 'For an existing app, we prioritize audit, modernization, and system improvements before content-heavy add-ons.',
    deferModuleIds: ['graphic_design', 'brand_identity', 'social_content', 'brand_story', 'product_explainer'],
  },
  legacy_system: {
    note: 'Legacy systems usually need technical diagnosis and modernization first. Creative and campaign modules are kept optional.',
    deferModuleIds: ['graphic_design', 'brand_identity', 'video_editing', 'product_explainer', 'social_content', 'brand_story', 'landing_page_design'],
  },
  existing_website: {
    note: 'For an existing website, we prioritize SEO, conversion, and performance modules first.',
    deferModuleIds: ['mobile', 'edi_api', 'internal_copilot', 'rag', 'automation', 'admin'],
  },
  brand_content_needed: {
    note: 'You selected design/content stage, so we prioritize creative and content modules. Technical build modules are optional.',
    deferModuleIds: ['backend', 'frontend', 'admin', 'mobile', 'devops', 'qa', 'ai_chatbot', 'rag', 'ai_workflow', 'internal_copilot', 'automation', 'integrations', 'payments', 'edi_api', 'inventory_sync'],
  },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function fmt(n: number, cur: string): string {
  if (cur === 'inr') {
    if (n >= 100000) return `₹${(n/100000).toFixed(1)}L`;
    if (n >= 1000)   return `₹${(n/1000).toFixed(0)}K`;
    return `₹${n}`;
  }
  if (n >= 1000) return `$${(n/1000).toFixed(1)}k`;
  return `$${n}`;
}

interface MilestoneResult { label:string; minUSD:number; maxUSD:number; minINR:number; maxINR:number; timeline:string; note:string; }

function getMilestone(mods: string[], stage: string|null, type: string|null, budget: string): MilestoneResult {
  const needsDisc = ['idea','rough_notes','legacy_system'].includes(stage ?? '');
  const isWeb = ['website_growth','creative_design'].includes(type ?? '');
  if (budget === 'under_1k') return { label: isWeb ? 'Audit / Strategy Sprint' : 'Initial Consulting Sprint', minUSD:300, maxUSD:1000, minINR:20000, maxINR:75000, timeline:'3–7 days', note:'Best for understanding direction, identifying quick wins, or planning the next milestone.' };
  if (needsDisc)             return { label:'Discovery & Roadmap Sprint',          minUSD:800,  maxUSD:3000, minINR:50000,  maxINR:250000, timeline:'1–2 weeks', note:'Best for converting an idea or unclear scope into a practical roadmap.' };
  if (mods.length <= 3)      return { label:'Focused First Milestone',             minUSD:1500, maxUSD:6000, minINR:100000, maxINR:500000, timeline:'2–4 weeks', note:'Best for starting small with a focused, measurable outcome.' };
  return                            { label:'Discovery + First Build Milestone',   minUSD:2500, maxUSD:9000, minINR:200000, maxINR:750000, timeline:'3–6 weeks', note:'Best for projects with multiple modules that should be delivered in phases.' };
}

function getConf(stage: string|null, mods: string[], cx: string): string {
  if (['figma_ready','existing_website'].includes(stage ?? '') && mods.length <= 4) return 'High';
  if (['idea','rough_notes','existing_app'].includes(stage ?? '')) return 'Medium';
  if (stage === 'legacy_system' || cx === 'enterprise') return 'Needs Discovery';
  return 'Medium';
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function RoadmapEstimator({ embedded = false }: { embedded?: boolean }) {
  const [step,            setStep]           = useState(0);
  const [projectType,     setProjectType]    = useState<string|null>(null);
  const [projectStage,    setProjectStage]   = useState<string|null>(null);
  const [selectedMods,    setSelectedMods]   = useState<string[]>([]);
  const [showAllModules,  setShowAllModules] = useState(false);
  const [complexity,      setComplexity]     = useState('moderate');
  const [budget,          setBudget]         = useState('not_sure');
  const [currency,        setCurrency]       = useState('usd');
  const [form,            setForm]           = useState({ name:'', email:'', phone:'', company:'', notes:'' });
  const [submitted,       setSubmitted]      = useState(false);
  const [showResults,     setShowResults]    = useState(false);

  const toggle = (id: string) => setSelectedMods(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const canNext = () => {
    if (step === 0) return !!projectType;
    if (step === 1) return !!projectStage;
    if (step === 2) return selectedMods.length > 0;
    return true;
  };

  // Modules relevant to the chosen project type
  const relevantCats = PROJECT_TYPES.find(p => p.id === projectType)?.cats ?? [];
  const groups = relevantCats
    .filter((c, i, a) => a.indexOf(c) === i)
    .map(cat => ({ cat, mods: ALL_MODULES.filter(m => m.category === cat) }))
    .filter(g => g.mods.length > 0);
  const stageStrategy = projectStage ? STAGE_STRATEGY[projectStage] : null;
  const deferredIdSet = new Set(stageStrategy?.deferModuleIds ?? []);
  const groupsPrioritized = groups
    .map(({ cat, mods }) => ({ cat, mods: mods.filter(m => !deferredIdSet.has(m.id)) }))
    .filter(g => g.mods.length > 0);
  const groupsDeferred = groups
    .map(({ cat, mods }) => ({ cat, mods: mods.filter(m => deferredIdSet.has(m.id)) }))
    .filter(g => g.mods.length > 0);
  const hasDeferredModules = groupsDeferred.some(g => g.mods.length > 0);
  const visibleGroups = showAllModules ? groups : groupsPrioritized;

  const pickedMods   = ALL_MODULES.filter(m => selectedMods.includes(m.id));
  const fmMul        = CX_MULT[complexity] ?? 1;
  const cxMult       = COMPLEXITY.find(c => c.id === complexity)?.mult ?? 1;
  const roadmapTot   = pickedMods.reduce((a, m) => ({ minUSD: a.minUSD+m.usd[0], maxUSD: a.maxUSD+m.usd[1], minINR: a.minINR+m.inr[0], maxINR: a.maxINR+m.inr[1] }), { minUSD:0, maxUSD:0, minINR:0, maxINR:0 });
  const milestone    = showResults ? getMilestone(selectedMods, projectStage, projectType, budget) : null;
  const conf         = showResults ? getConf(projectStage, selectedMods, complexity) : null;

  const fmtMilestone = (m: MilestoneResult) => currency === 'inr'
    ? `${fmt(Math.round(m.minINR * fmMul), 'inr')} – ${fmt(Math.round(m.maxINR * fmMul), 'inr')}`
    : `${fmt(Math.round(m.minUSD * fmMul), 'usd')} – ${fmt(Math.round(m.maxUSD * fmMul), 'usd')}`;

  const fmtRoadmap = () => currency === 'inr'
    ? `${fmt(Math.round(roadmapTot.minINR * cxMult), 'inr')}+`
    : `${fmt(Math.round(roadmapTot.minUSD * cxMult), 'usd')}+`;

  const fmtModRange = (m: Module) => currency === 'inr'
    ? `${fmt(Math.round(m.inr[0]*fmMul),'inr')} – ${fmt(Math.round(m.inr[1]*fmMul),'inr')}`
    : `${fmt(Math.round(m.usd[0]*fmMul),'usd')} – ${fmt(Math.round(m.usd[1]*fmMul),'usd')}`;

  const confStyle = conf === 'High'
    ? { background:'rgba(12,202,217,.1)', border:'1px solid rgba(12,202,217,.25)', color:'var(--tq)' }
    : conf === 'Medium'
    ? { background:'rgba(245,158,11,.1)', border:'1px solid rgba(245,158,11,.25)', color:'#f59e0b' }
    : { background:'rgba(139,92,246,.1)', border:'1px solid rgba(139,92,246,.25)', color:'#a78bfa' };

  const reset = () => { setShowResults(false); setStep(0); setProjectType(null); setProjectStage(null); setSelectedMods([]); setComplexity('moderate'); setBudget('not_sure'); setSubmitted(false); };

  useEffect(() => {
    setShowAllModules(false);
  }, [projectType, projectStage]);

  return (
    <div style={{ fontFamily: SANS }}>

      {/* ── Header ── */}
      {!embedded && (
        <div style={{ background: INK, borderBottom: `3px solid ${TQ}`, padding: '16px 0 14px' }}>
          <div className="wrap-tight" style={{ maxWidth: ESTIMATE_MAX_WIDTH, display:'flex', justifyContent:'space-between', alignItems:'center', gap:16, flexWrap:'wrap' }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
                <div style={{ width:7, height:7, borderRadius:'50%', background:TQ, boxShadow:'0 0 0 3px rgba(12,202,217,.2)' }}/>
                <span style={{ fontFamily:MONO, fontSize:11, color:TQ, letterSpacing:'.1em', textTransform:'uppercase' }}>Project Roadmap Estimator</span>
              </div>
              <p style={{ fontSize:14.5, color:'rgba(255,255,255,.45)', lineHeight:1.6, margin:0 }}>
                Select modules you need — get a practical starting plan.&nbsp;
                <span style={{ color:'rgba(255,255,255,.22)' }}>You do not need to build everything at once.</span>
              </p>
            </div>
            <div style={{ display:'flex', background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:8, padding:3, gap:2 }}>
              {['USD','INR'].map(c => (
                <button key={c} onClick={() => setCurrency(c.toLowerCase())} style={{ fontFamily:MONO, fontSize:11, fontWeight:700, padding:'5px 14px', borderRadius:6, border:'none', cursor:'pointer', letterSpacing:'.06em', background: currency === c.toLowerCase() ? TQ : 'transparent', color: currency === c.toLowerCase() ? INK : 'rgba(255,255,255,.4)', transition:'all .15s' }}>{c}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="wrap-tight" style={{ maxWidth: ESTIMATE_MAX_WIDTH, padding: embedded ? '16px 0 80px' : '40px 0 80px' }}>
        {embedded && (
          <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:24 }}>
            <div style={{ display:'flex', background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:8, padding:3, gap:2 }}>
              {['USD','INR'].map(c => (
                <button key={c} onClick={() => setCurrency(c.toLowerCase())} style={{ fontFamily:MONO, fontSize:11, fontWeight:700, padding:'5px 14px', borderRadius:6, border:'none', cursor:'pointer', letterSpacing:'.06em', background: currency === c.toLowerCase() ? TQ : 'transparent', color: currency === c.toLowerCase() ? INK : MUTED, transition:'all .15s' }}>{c}</button>
              ))}
            </div>
          </div>
        )}

        {/* ── Progress ── */}
        {!showResults && (
          <div style={{ display:'flex', gap:4, marginBottom:36 }}>
            {STEPS.map((s, i) => (
              <div key={s} style={{ flex:1 }}>
                <div style={{ height:3, borderRadius:2, background: i <= step ? TQ : 'var(--line)', transition:'background .3s' }}/>
                <div style={{ fontFamily:MONO, fontSize:11, color: i <= step ? INK : MUTED, marginTop:5, letterSpacing:'.04em' }}>
                  {String(i+1).padStart(2,'0')} {s}
                </div>
              </div>
            ))}
          </div>
        )}

        {showResults && !submitted && (
          <div style={{ marginBottom:24, fontFamily:MONO, fontSize:11, color:TQ, letterSpacing:'.08em', textTransform:'uppercase' }}>
            ✓ Roadmap complete — review your estimate below
          </div>
        )}

        {/* Sticky selected chips on step 2 */}
        {step === 2 && selectedMods.length > 0 && !showResults && (
          <div style={{ background:'rgba(10,35,39,.97)', borderBottom:'1px solid rgba(12,202,217,.15)', padding:'8px 0', marginBottom:16, display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', position:'sticky', top:72, zIndex:10 }}>
            <span style={{ fontFamily:MONO, fontSize:10.5, color:'rgba(255,255,255,.45)', textTransform:'uppercase', letterSpacing:'.06em', flexShrink:0 }}>{selectedMods.length} selected</span>
            <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
              {pickedMods.map(m => (
                <span key={m.id} style={{ fontFamily:MONO, fontSize:10.5, color:TQ, background:'rgba(12,202,217,.1)', border:'1px solid rgba(12,202,217,.2)', padding:'3px 9px', borderRadius:20, display:'flex', alignItems:'center', gap:5 }}>
                  {m.label}
                  <button onClick={() => toggle(m.id)} style={{ cursor:'pointer', fontSize:11, color:'rgba(12,202,217,.5)', background:'none', border:'none', lineHeight:1, padding:0 }}>✕</button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 0: Project Type ── */}
        {step === 0 && !showResults && (
          <>
            <h2 style={STEP_TITLE_STYLE}>What are you building?</h2>
            <p style={STEP_LEAD_STYLE}>Choose the category closest to your project.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(195px,1fr))', gap:10 }}>
              {PROJECT_TYPES.map(pt => (
                <div key={pt.id} onClick={() => setProjectType(pt.id)} style={{ padding:'18px 16px', borderRadius:12, cursor:'pointer', transition:'all .18s', border: projectType === pt.id ? `2px solid ${TQ}` : `1.5px solid ${LINE}`, background: projectType === pt.id ? 'rgba(12,202,217,.05)' : '#fff', position:'relative' }}>
                  {projectType === pt.id && <div style={{ position:'absolute', top:10, right:10, width:18, height:18, background:TQ, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, color:INK, fontWeight:900 }}>✓</div>}
                  <div style={{ fontSize:22, marginBottom:8 }}>{pt.icon}</div>
                  <div style={{ fontWeight:700, fontSize:14.5, color:INK, marginBottom:4, lineHeight:1.3, paddingRight: projectType === pt.id ? 20 : 0 }}>{pt.label}</div>
                  <div style={{ fontSize:13, color:MUTED, lineHeight:1.55 }}>{pt.desc}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Step 1: Stage ── */}
        {step === 1 && !showResults && (
          <>
            <h2 style={STEP_TITLE_STYLE}>What stage are you at?</h2>
            <p style={STEP_LEAD_STYLE}>This shapes the recommended first milestone.</p>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {PROJECT_STAGE.map(st => (
                <div key={st.id} onClick={() => setProjectStage(st.id)} style={{ padding:'16px 20px', borderRadius:12, cursor:'pointer', transition:'all .18s', border: projectStage === st.id ? `2px solid ${TQ}` : `1.5px solid ${LINE}`, background: projectStage === st.id ? 'rgba(12,202,217,.05)' : '#fff', display:'flex', alignItems:'center', gap:16 }}>
                  <div style={{ width:20, height:20, borderRadius:'50%', flexShrink:0, border: projectStage === st.id ? `6px solid ${TQ}` : '2px solid #c8dfe0', transition:'border .15s' }}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:15, color:INK }}>{st.label}</div>
                    <div style={{ fontSize:13, color:MUTED, marginTop:2 }}>{st.desc}</div>
                  </div>
                  <span style={{ fontFamily:MONO, fontSize:10.5, color:TQ, background:'rgba(12,202,217,.08)', border:'1px solid rgba(12,202,217,.2)', padding:'3px 9px', borderRadius:5, whiteSpace:'nowrap' }}>{st.tag}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Step 2: Modules (filtered to project type) ── */}
        {step === 2 && !showResults && (
          <>
            <h2 style={STEP_TITLE_STYLE}>What support do you need?</h2>
            <p style={{ ...STEP_LEAD_STYLE, marginBottom: 28 }}>Pick one or more modules. You can plan them in phases — you don't need all at once.</p>
            {stageStrategy && (
              <div style={{ background:'var(--bg-2)', border:`1px solid ${LINE}`, borderLeft:`4px solid ${TQ}`, borderRadius:10, padding:'12px 14px', marginBottom:16 }}>
                <div style={{ fontFamily:MONO, fontSize:10.5, fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:TQ, marginBottom:4 }}>Step-based suggestions</div>
                <div style={{ fontSize:13.5, color:'var(--ink-2)', lineHeight:1.6 }}>{stageStrategy.note}</div>
              </div>
            )}
            {hasDeferredModules && (
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap', marginBottom:18 }}>
                <div style={{ fontSize:13, color:MUTED }}>
                  {showAllModules ? 'Showing all modules.' : 'Showing recommended modules first.'}
                </div>
                <button
                  onClick={() => setShowAllModules(v => !v)}
                  style={{ padding:'8px 14px', borderRadius:999, border:`1.5px solid ${LINE}`, background:'#fff', fontFamily:MONO, fontSize:10.5, fontWeight:600, letterSpacing:'.06em', textTransform:'uppercase', color:INK }}
                >
                  {showAllModules ? 'Show Recommended Only' : 'Show All Options'}
                </button>
              </div>
            )}
            {visibleGroups.map(({ cat, mods }) => (
              <div key={cat} style={{ marginBottom:28 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12, paddingBottom:8, borderBottom:`1px solid ${LINE}` }}>
                  <span style={{ fontFamily:MONO, fontSize:11, fontWeight:600, letterSpacing:'.09em', textTransform:'uppercase', color: CAT_COLORS[cat] ?? TQ }}>{cat}</span>
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(215px,1fr))', gap:9 }}>
                  {mods.map(m => {
                    const sel = selectedMods.includes(m.id);
                    const cc = CAT_COLORS[m.category] ?? TQ;
                    return (
                      <div key={m.id} onClick={() => toggle(m.id)} style={{ padding:'14px 14px 12px', borderRadius:11, cursor:'pointer', transition:'all .16s', border: sel ? `2px solid ${TQ}` : `1.5px solid ${LINE}`, background: sel ? 'rgba(12,202,217,.04)' : '#fff', display:'flex', flexDirection:'column', position:'relative' }}>
                        {sel && <div style={{ position:'absolute', top:9, right:9, width:17, height:17, background:TQ, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:8, color:INK, fontWeight:900 }}>✓</div>}
                        <div style={{ display:'inline-flex', marginBottom:6 }}>
                          <span style={{ fontSize:10, fontWeight:700, letterSpacing:'.09em', textTransform:'uppercase', padding:'2px 7px', borderRadius:4, background:`${cc}20`, color:cc }}>{m.category}</span>
                        </div>
                        <div style={{ fontWeight:700, fontSize:14, color:INK, marginBottom:5, lineHeight:1.35, paddingRight: sel ? 20 : 0 }}>{m.label}</div>
                        <div style={{ fontSize:12.5, color:MUTED, lineHeight:1.55, flex:1 }}>{m.desc}</div>
                        {/* Timeline hint only — no pricing shown on cards */}
                        <div style={{ marginTop:10, fontFamily:MONO, fontSize:11, color:'var(--muted-2)', background:'var(--bg-2)', padding:'3px 8px', borderRadius:5, alignSelf:'flex-start' }}>⏱ {m.timeline}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            {!showAllModules && hasDeferredModules && (
              <div style={{ fontSize:12.5, color:MUTED, lineHeight:1.6, marginTop:-6 }}>
                Need broader scope? Use <strong style={{ color:INK }}>Show All Options</strong> to include lower-priority modules for this stage.
              </div>
            )}
          </>
        )}

        {/* ── Step 3: Complexity ── */}
        {step === 3 && !showResults && (
          <>
            <h2 style={STEP_TITLE_STYLE}>How complex is the requirement?</h2>
            <p style={STEP_LEAD_STYLE}>This adjusts your estimate. Start conservative — we refine it in discovery.</p>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {COMPLEXITY.map(cx => (
                <div key={cx.id} onClick={() => setComplexity(cx.id)} style={{ padding:'18px 22px', borderRadius:12, cursor:'pointer', transition:'all .18s', border: complexity === cx.id ? `2px solid ${TQ}` : `1.5px solid ${LINE}`, background: complexity === cx.id ? 'rgba(12,202,217,.05)' : '#fff', display:'flex', alignItems:'center', gap:16 }}>
                  <div style={{ width:20, height:20, borderRadius:'50%', flexShrink:0, border: complexity === cx.id ? `6px solid ${TQ}` : '2px solid #c8dfe0', transition:'border .15s' }}/>
                  <div>
                    <div style={{ fontWeight:700, fontSize:15, color:INK }}>{cx.label}</div>
                    <div style={{ fontSize:13, color:MUTED, marginTop:3 }}>{cx.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Step 4: Budget ── */}
        {step === 4 && !showResults && (
          <>
            <h2 style={STEP_TITLE_STYLE}>What's your starting budget comfort?</h2>
            <p style={STEP_LEAD_STYLE}>We use this to shape a practical first milestone — not to lock you in.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10 }}>
              {BUDGET_OPTIONS.map(b => (
                <div key={b.id} onClick={() => setBudget(b.id)} style={{ padding:'18px 16px', borderRadius:12, cursor:'pointer', transition:'all .18s', border: budget === b.id ? `2px solid ${TQ}` : `1.5px solid ${LINE}`, background: budget === b.id ? 'rgba(12,202,217,.05)' : '#fff', position:'relative' }}>
                  {budget === b.id && <div style={{ position:'absolute', top:10, right:10, width:17, height:17, background:TQ, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:8, color:INK, fontWeight:900 }}>✓</div>}
                  <div style={{ fontWeight:700, fontSize:15, color:INK, marginBottom:4 }}>{b.label}</div>
                  <div style={{ fontSize:13, color:MUTED, lineHeight:1.55 }}>{b.desc}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Nav buttons ── */}
        {!showResults && (
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:32, paddingTop:24, borderTop:`1px solid ${LINE}` }}>
            <button onClick={() => step > 0 && setStep(step-1)} style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'10px 22px', borderRadius:8, fontSize:13, fontWeight:600, background:'transparent', border:`1.5px solid ${LINE}`, color: step > 0 ? INK : '#ccc', cursor: step > 0 ? 'pointer' : 'default', opacity: step > 0 ? 1 : 0.4, fontFamily:SANS, transition:'all .15s' }}><span className="icon-arrow is-left" aria-hidden="true" /> Back</button>
            <button onClick={() => { if (!canNext()) return; if (step < 4) setStep(step+1); else setShowResults(true); }} style={{ padding:'10px 26px', borderRadius:8, fontSize:13, fontWeight:700, background: canNext() ? TQ : 'var(--bg-3)', border:'none', color: canNext() ? INK : MUTED, cursor: canNext() ? 'pointer' : 'default', fontFamily:SANS, transition:'all .2s' }}>
              <span style={{ display:'inline-flex', alignItems:'center', gap:8 }}>
                {step === 4 ? 'See my roadmap' : 'Next'}
                <span className="icon-arrow" aria-hidden="true" />
              </span>
            </button>
          </div>
        )}

        {/* ── Results ── */}
        {showResults && milestone && !submitted && (
          <div>
            {/* Hero card */}
            <div style={{ background:INK, borderRadius:20, padding:'32px 28px', marginBottom:16, position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:-80, right:-80, width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(12,202,217,.12) 0%,transparent 70%)', pointerEvents:'none' }}/>
              <div style={{ position:'relative' }}>
                <div style={{ fontFamily:MONO, fontSize:11, color:TQ, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:8 }}>Your recommended starting plan</div>
                <div style={{ fontWeight:800, fontSize:'clamp(18px,3vw,24px)', color:'#fff', marginBottom:16, lineHeight:1.25 }}>
                  Start with: <span style={{ color:TQ }}>{milestone.label}</span>
                </div>
                <div style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:11, fontWeight:700, fontFamily:MONO, padding:'4px 12px', borderRadius:20, marginBottom:22, ...confStyle }}>
                  ● Confidence: {conf}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))', gap:12, marginBottom:20 }}>
                  {([
                    { label:'Starting range', value: fmtMilestone(milestone), sub:'Initial investment',   color:TQ },
                    { label:'Timeline',        value: milestone.timeline,       sub:'First milestone',     color:'#fff' },
                    ...(selectedMods.length > 0 ? [{ label:'Full roadmap', value: fmtRoadmap(), sub:'All selected modules', color:'rgba(255,255,255,.65)' }] : []),
                  ] as {label:string;value:string;sub:string;color:string}[]).map((m, i) => (
                    <div key={i} style={{ background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)', borderRadius:10, padding:'12px 14px' }}>
                      <div style={{ fontFamily:MONO, fontSize:10, color:'rgba(255,255,255,.3)', letterSpacing:'.08em', textTransform:'uppercase', marginBottom:4 }}>{m.label}</div>
                      <div style={{ fontFamily:SERIF, fontWeight:700, fontSize:20, lineHeight:1, color:m.color }}>{m.value}</div>
                      <div style={{ fontFamily:MONO, fontSize:10, color:'rgba(255,255,255,.2)', marginTop:3 }}>{m.sub}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize:12.5, color:'rgba(255,255,255,.45)', lineHeight:1.65 }}>{milestone.note}</div>
                <div style={{ display:'flex', gap:7, flexWrap:'wrap', marginTop:18, paddingTop:16, borderTop:'1px solid rgba(255,255,255,.08)' }}>
                  {[
                    PROJECT_TYPES.find(p => p.id === projectType)?.label,
                    PROJECT_STAGE.find(s => s.id === projectStage)?.label,
                    COMPLEXITY.find(c => c.id === complexity)?.label + ' complexity',
                    selectedMods.length + ' module' + (selectedMods.length !== 1 ? 's' : ''),
                  ].map((pill, i) => pill && (
                    <span key={i} style={{ fontFamily:MONO, fontSize:10.5, color:TQ, background:'rgba(12,202,217,.08)', border:'1px solid rgba(12,202,217,.18)', padding:'3px 10px', borderRadius:6 }}>{pill}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Smart suggestion */}
            {projectType && SMART[projectType] && (
              <div style={{ background:'#fff', border:`1.5px solid ${LINE}`, borderLeft:`4px solid ${TQ}`, borderRadius:10, padding:'14px 18px', marginBottom:14 }}>
                <div style={{ fontFamily:MONO, fontSize:10.5, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase', color:TQ, marginBottom:5 }}>Smart Build Suggestion</div>
                <div style={{ fontSize:14.5, color:'var(--ink-2)', lineHeight:1.65 }}>{SMART[projectType]}</div>
              </div>
            )}

            {/* Selected modules — pricing shown only here */}
            {pickedMods.length > 0 && (
              <div style={{ background:'#fff', border:`1.5px solid ${LINE}`, borderRadius:14, padding:'20px 22px', marginBottom:14 }}>
                <div style={{ fontWeight:700, fontSize:11.5, color:INK, marginBottom:16, fontFamily:MONO, letterSpacing:'.06em', textTransform:'uppercase' }}>Your Selected Modules</div>
                {pickedMods.map((m, idx) => {
                  const cc = CAT_COLORS[m.category] ?? TQ;
                  return (
                    <div key={m.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', padding:'10px 0', borderBottom: idx < pickedMods.length-1 ? '1px solid var(--line-soft)' : 'none', gap:12 }}>
                      <div style={{ display:'flex', gap:10, alignItems:'flex-start', flex:1 }}>
                        <span style={{ fontSize:10, fontWeight:700, letterSpacing:'.07em', textTransform:'uppercase', padding:'3px 7px', borderRadius:4, background:`${cc}18`, color:cc, flexShrink:0, marginTop:2 }}>{m.category}</span>
                        <div>
                          <div style={{ fontSize:14.5, color:INK, fontWeight:600 }}>{m.label}</div>
                          <div style={{ fontFamily:MONO, fontSize:11, color:MUTED, marginTop:2 }}>⏱ {m.timeline}</div>
                        </div>
                      </div>
                      <div style={{ fontFamily:MONO, fontSize:12.5, fontWeight:600, color:'#0aa092', whiteSpace:'nowrap', textAlign:'right' }}>{fmtModRange(m)}</div>
                    </div>
                  );
                })}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:14, marginTop:6, borderTop:`1.5px solid ${LINE}` }}>
                  <div style={{ fontSize:13, color:MUTED }}>Total roadmap estimate</div>
                  <div style={{ fontFamily:SERIF, fontWeight:700, fontSize:22, color:INK }}>{fmtRoadmap()}</div>
                </div>
                <div style={{ fontSize:13, color:MUTED, marginTop:8, lineHeight:1.6 }}>We don't recommend building everything at once. Start with the highest-value milestone first.</div>
              </div>
            )}

            {/* Disclaimer */}
            <div style={{ background:'#fff', border:`1px solid ${LINE}`, borderRadius:10, padding:'14px 18px', marginBottom:16 }}>
              <div style={{ fontWeight:700, fontSize:14.5, color:INK, marginBottom:5 }}>This is not a fixed quote.</div>
              <div style={{ fontSize:14.5, color:MUTED, lineHeight:1.65 }}>It is an initial planning estimate based on typical project patterns. Final scope depends on requirements, design clarity, integrations, data complexity, and launch expectations. Our goal is to help you avoid overbuilding and start with a practical first milestone.</div>
            </div>

            {/* Lead form */}
            <div style={{ background:'#fff', border:`1.5px solid ${LINE}`, borderRadius:16, padding:'28px 26px' }}>
              <h3 style={{ fontFamily:SERIF, fontSize:24, color:INK, letterSpacing:'-0.02em', marginBottom:6 }}>Want us to shape this into a practical roadmap?</h3>
              <p style={{ fontSize:14.5, color:MUTED, marginBottom:24, lineHeight:1.65 }}>Share your details and we'll help you identify the smartest first milestone — what to build fast, what to automate, and what to plan for later.</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:14, marginBottom:14 }}>
                {([['name','Name *','Your name','text'],['email','Email *','you@company.com','email'],['phone','Phone','+91 or +1...','text'],['company','Company','Company name','text']] as [string,string,string,string][]).map(([k,lbl,ph,type]) => (
                  <div key={k}>
                    <label style={{ fontFamily:MONO, fontSize:10.5, color:MUTED, letterSpacing:'.05em', textTransform:'uppercase', display:'block', marginBottom:5 }}>{lbl}</label>
                    <input value={form[k as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} type={type} placeholder={ph} className="field-input" />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:20 }}>
                <label style={{ fontFamily:MONO, fontSize:10.5, color:MUTED, letterSpacing:'.05em', textTransform:'uppercase', display:'block', marginBottom:5 }}>Anything specific to share?</label>
                <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Describe your idea, timeline, or any constraints..." className="field-area" rows={3} />
              </div>
              <div style={{ display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
                <button onClick={() => { if (form.name && form.email) setSubmitted(true); }} className="btn btn-primary" style={{ opacity: form.name && form.email ? 1 : 0.5, cursor: form.name && form.email ? 'pointer' : 'default' }}>
                  Plan my first milestone <span className="arr">→</span>
                </button>
                <button onClick={reset} style={{ padding:'12px 20px', borderRadius:999, fontSize:13, fontWeight:600, background:'transparent', border:`1.5px solid ${LINE}`, color:MUTED, cursor:'pointer', fontFamily:SANS }}>
                  Start over
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Success ── */}
        {submitted && (
          <div style={{ textAlign:'center', padding:'60px 24px' }}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'rgba(12,202,217,.1)', border:'1px solid rgba(12,202,217,.4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none"><path d="M1.5 8l5.5 5.5 11-11" stroke="var(--tq)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h2 style={{ fontFamily:SERIF, fontSize:32, color:INK, letterSpacing:'-0.02em', marginBottom:10 }}>We've received your roadmap request.</h2>
            <p style={{ fontSize:15, color:MUTED, lineHeight:1.7, maxWidth:500, margin:'0 auto 32px' }}>Our team will review your selected modules and reach out to help you shape this into a practical first milestone. We'll focus on what creates value fastest, what can be automated, and what to plan for later.</p>
            {milestone && (
              <div style={{ background:INK, borderRadius:16, padding:'24px 32px', display:'inline-flex', gap:40, marginBottom:24, flexWrap:'wrap', justifyContent:'center' }}>
                <div>
                  <div style={{ fontFamily:SERIF, fontWeight:700, fontSize:28, color:TQ, lineHeight:1 }}>{fmtMilestone(milestone)}</div>
                  <div style={{ fontFamily:MONO, fontSize:10.5, color:'rgba(255,255,255,.3)', marginTop:4, letterSpacing:'.06em' }}>STARTING RANGE</div>
                </div>
                <div>
                  <div style={{ fontFamily:SERIF, fontWeight:700, fontSize:28, color:'#fff', lineHeight:1 }}>{milestone.timeline}</div>
                  <div style={{ fontFamily:MONO, fontSize:10.5, color:'rgba(255,255,255,.3)', marginTop:4, letterSpacing:'.06em' }}>TIMELINE</div>
                </div>
              </div>
            )}
            <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/contact" className="btn btn-primary">Book a call <span className="arr">→</span></Link>
              <button onClick={reset} className="btn btn-outline">Start a new estimate</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
