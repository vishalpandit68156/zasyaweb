'use client';
import { useState } from 'react';
import { BOOKING_LABEL, BOOKING_URL } from '@/lib/booking';
import { Button, PulseDot } from '@/components/v3';
import { browserLeadSource } from '@/lib/leadSource';
import { trackLeadIfAccepted } from '@/lib/analytics';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

/**
 * The project roadmap estimator — /estimate.
 *
 * ── Ported off inline styles 2026-08-20 ─────────────────────────────────────
 *
 * Every rule now lives in the `v3-est-*` block at the foot of `src/app/v3.css`.
 * Three things that were wrong are worth naming, because they are the reason
 * the port happened rather than side effects of it.
 *
 * **It drew two accents at once.** The file read `var(--tq)` for some accents,
 * which resolves through the `.v3` alias block to mint `#10d9a3` — and
 * hardcoded `rgba(12, 202, 217, …)`, the old V2 turquoise, for fourteen others.
 * Selection rings, chips and the results glow were turquoise while the progress
 * rail beside them was mint.
 *
 * **`CAT_COLORS` was a ten-color palette.** #9b87f5, #f59e0b, #a855f7, #ef4444
 * and six more, one per module category, on a site that is ink, tint, line and
 * one mint. Categories are mono eyebrows now — the same treatment every other
 * label on the site gets. Nothing was encoded by color alone, so nothing is
 * lost; the category name was always written out next to its swatch.
 *
 * **The options were not keyboard reachable.** Every selectable card was a
 * `<div onClick>` with no role, no tabindex and no key handler — ten project
 * types, seven stages, thirty-odd modules, four complexity levels and six
 * budgets, none of them focusable. They are `<button type="button">` now, which
 * is the whole fix.
 *
 * ── What was deliberately NOT touched ───────────────────────────────────────
 *
 * The logic. `PROJECT_TYPES`, `PROJECT_STAGE`, `ALL_MODULES`, `STAGE_STRATEGY`,
 * `getMilestone`, `getConf`, the USD/INR arrays and the `/api/contact` submit
 * path are unchanged. This was a restyle, and the pricing is somebody else's
 * decision to revise.
 *
 * The emoji on the project-type cards. They appear nowhere else on the site and
 * are a fair thing to question, but removing them is a content call rather than
 * a styling one.
 *
 * ⚠️ PRICES ARE NOT CLAIMS-REGISTER NUMBERS. Everything this tool prints is a
 * forward-looking range for work not yet scoped — a commitment about what we
 * would charge, not an assertion about what we achieved. That is why the
 * "This is not a fixed quote." card is not optional furniture.
 */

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
  const [status,          setStatus]         = useState<SubmitStatus>('idle');
  const [errorMsg,        setErrorMsg]       = useState('');
  const [showResults,     setShowResults]    = useState(false);


  const submitted = status === 'sent';
  const sending   = status === 'sending';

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

  // Was three hardcoded color objects — mint, amber, violet — two of them off
  // the palette entirely. The tone is an attribute now and the CSS owns it; the
  // word "Confidence: Medium" is what actually carries the meaning.
  const confTone = conf === 'High' ? 'high' : conf === 'Medium' ? 'medium' : 'discovery';

  const reset = () => { setShowResults(false); setShowAllModules(false); setStep(0); setProjectType(null); setProjectStage(null); setSelectedMods([]); setComplexity('moderate'); setBudget('not_sure'); setStatus('idle'); setErrorMsg(''); };

  // The estimator collects far more than /api/contact has fields for. Rather
  // than lose the selections, fold them into the message body so the whole
  // qualified lead arrives in one email.
  const buildMessage = () => {
    const label = <T extends { id: string; label: string }>(list: T[], id: string | null) =>
      list.find(x => x.id === id)?.label ?? '—';

    const lines = [
      `Project type:  ${label(PROJECT_TYPES, projectType)}`,
      `Stage:         ${label(PROJECT_STAGE, projectStage)}`,
      `Complexity:    ${label(COMPLEXITY, complexity)}`,
      `Budget:        ${label(BUDGET_OPTIONS, budget)}`,
      `Currency:      ${currency.toUpperCase()}`,
      '',
      `Selected modules (${pickedMods.length}):`,
      ...pickedMods.map(m => `  • [${m.category}] ${m.label} — ${m.timeline}, ${fmtModRange(m)}`),
      '',
      `Total roadmap estimate: ${fmtRoadmap()}`,
    ];

    if (milestone) {
      lines.push(
        `First milestone quoted: ${fmtMilestone(milestone)} over ${milestone.timeline}`,
        `Confidence: ${conf}`,
      );
    }

    if (form.notes.trim()) lines.push('', 'Their notes:', form.notes.trim());

    return lines.join('\n');
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const honeypot = (new FormData(e.currentTarget).get('honeypot') as string) ?? '';
    const source = browserLeadSource();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          message: buildMessage(),
          budget: BUDGET_OPTIONS.find(b => b.id === budget)?.label ?? budget,
          honeypot,
          ...source,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        trackLeadIfAccepted('estimator', source, json);
        setStatus('sent');
      } else {
        setStatus('error');
        setErrorMsg(json.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  }

  return (
    <div className="v3-est">

      {/* ── Standalone header (hidden when embedded in /estimate) ── */}
      {!embedded && (
        <div className="v3-est-bar">
          <div className="v3-est-shell v3-est-bar-inner">
            <div>
              <p className="v3-est-bar-label">
                <PulseDot />
                Project Roadmap Estimator
              </p>
              <p className="v3-est-bar-sub">
                Select modules you need — get a practical starting plan.{' '}
                <em>You do not need to build everything at once.</em>
              </p>
            </div>
            <CurrencyToggle currency={currency} onChange={setCurrency} dark />
          </div>
        </div>
      )}

      <div className={`v3-est-shell v3-est-body${embedded ? ' v3-est-body--embedded' : ''}`}>
        {embedded && (
          <div className="v3-est-curwrap">
            <CurrencyToggle currency={currency} onChange={setCurrency} />
          </div>
        )}

        {/* ── Progress ── */}
        {!showResults && (
          <div className="v3-est-progress">
            {STEPS.map((s, i) => (
              <div key={s} className="v3-est-progress-item" {...(i <= step ? { 'data-done': '' } : {})}>
                <div className="v3-est-progress-bar" />
                <div className="v3-est-progress-label">
                  {String(i + 1).padStart(2, '0')} {s}
                </div>
              </div>
            ))}
          </div>
        )}

        {showResults && !submitted && (
          <p className="v3-est-done">✓ Roadmap complete — review your estimate below</p>
        )}

        {/* Sticky selected chips on step 2 */}
        {step === 2 && selectedMods.length > 0 && !showResults && (
          <div className="v3-est-sticky">
            <span className="v3-est-sticky-count">{selectedMods.length} selected</span>
            <div className="v3-est-sticky-list">
              {pickedMods.map(m => (
                <span key={m.id} className="v3-est-sticky-chip">
                  {m.label}
                  <button type="button" onClick={() => toggle(m.id)} aria-label={`Remove ${m.label}`}>✕</button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 0: Project Type ── */}
        {step === 0 && !showResults && (
          <>
            <h3 className="v3-est-h2">What are you building?</h3>
            <p className="v3-est-lead">Choose the category closest to your project.</p>
            <div className="v3-est-grid">
              {PROJECT_TYPES.map(pt => (
                <button
                  key={pt.id}
                  type="button"
                  className="v3-est-opt"
                  onClick={() => { if (pt.id !== projectType) setShowAllModules(false); setProjectType(pt.id); }}
                  aria-pressed={projectType === pt.id}
                  {...(projectType === pt.id ? { 'data-sel': '' } : {})}
                >
                  {projectType === pt.id && <span className="v3-est-opt-check" aria-hidden="true">✓</span>}
                  <span className="v3-est-opt-icon" aria-hidden="true">{pt.icon}</span>
                  <span className="v3-est-opt-title">{pt.label}</span>
                  <span className="v3-est-opt-desc">{pt.desc}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── Step 1: Stage ── */}
        {step === 1 && !showResults && (
          <>
            <h3 className="v3-est-h2">What stage are you at?</h3>
            <p className="v3-est-lead">This shapes the recommended first milestone.</p>
            <div className="v3-est-list">
              {PROJECT_STAGE.map(st => (
                <button
                  key={st.id}
                  type="button"
                  className="v3-est-row"
                  onClick={() => { if (st.id !== projectStage) setShowAllModules(false); setProjectStage(st.id); }}
                  aria-pressed={projectStage === st.id}
                  {...(projectStage === st.id ? { 'data-sel': '' } : {})}
                >
                  <span className="v3-est-radio" aria-hidden="true" />
                  <span className="v3-est-row-main">
                    <span className="v3-est-row-title">{st.label}</span>
                    <span className="v3-est-row-desc">{st.desc}</span>
                  </span>
                  <span className="v3-est-row-tag">{st.tag}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── Step 2: Modules (filtered to project type) ── */}
        {step === 2 && !showResults && (
          <>
            <h3 className="v3-est-h2">What support do you need?</h3>
            <p className="v3-est-lead v3-est-lead--tight">
              Pick one or more modules. You can plan them in phases — you don&apos;t need all at once.
            </p>
            {stageStrategy && (
              <div className="v3-est-note">
                <p className="v3-est-note-label">Step-based suggestions</p>
                <p className="v3-est-note-body">{stageStrategy.note}</p>
              </div>
            )}
            {hasDeferredModules && (
              <div className="v3-est-filter">
                <span className="v3-est-filter-state">
                  {showAllModules ? 'Showing all modules.' : 'Showing recommended modules first.'}
                </span>
                <button type="button" className="v3-est-toggle" onClick={() => setShowAllModules(v => !v)}>
                  {showAllModules ? 'Show Recommended Only' : 'Show All Options'}
                </button>
              </div>
            )}
            {visibleGroups.map(({ cat, mods }) => (
              <div key={cat} className="v3-est-catgroup">
                <p className="v3-est-cathead">{cat}</p>
                <div className="v3-est-grid v3-est-grid--mods">
                  {mods.map(m => {
                    const sel = selectedMods.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        className="v3-est-opt v3-est-mod"
                        onClick={() => toggle(m.id)}
                        aria-pressed={sel}
                        {...(sel ? { 'data-sel': '' } : {})}
                      >
                        {sel && <span className="v3-est-opt-check" aria-hidden="true">✓</span>}
                        <span className="v3-est-mod-cat">{m.category}</span>
                        <span className="v3-est-mod-title">{m.label}</span>
                        <span className="v3-est-mod-desc">{m.desc}</span>
                        {/* Timeline hint only — pricing appears on the results screen */}
                        <span className="v3-est-mod-time">⏱ {m.timeline}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {!showAllModules && hasDeferredModules && (
              <p className="v3-est-hint">
                Need broader scope? Use <strong>Show All Options</strong> to include lower-priority
                modules for this stage.
              </p>
            )}
          </>
        )}

        {/* ── Step 3: Complexity ── */}
        {step === 3 && !showResults && (
          <>
            <h3 className="v3-est-h2">How complex is the requirement?</h3>
            <p className="v3-est-lead">
              This adjusts your estimate. Start conservative — we refine it in discovery.
            </p>
            <div className="v3-est-list">
              {COMPLEXITY.map(cx => (
                <button
                  key={cx.id}
                  type="button"
                  className="v3-est-row"
                  onClick={() => setComplexity(cx.id)}
                  aria-pressed={complexity === cx.id}
                  {...(complexity === cx.id ? { 'data-sel': '' } : {})}
                >
                  <span className="v3-est-radio" aria-hidden="true" />
                  <span className="v3-est-row-main">
                    <span className="v3-est-row-title">{cx.label}</span>
                    <span className="v3-est-row-desc">{cx.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── Step 4: Budget ── */}
        {step === 4 && !showResults && (
          <>
            <h3 className="v3-est-h2">What&apos;s your starting budget comfort?</h3>
            <p className="v3-est-lead">
              We use this to shape a practical first milestone — not to lock you in.
            </p>
            <div className="v3-est-grid v3-est-grid--wide">
              {BUDGET_OPTIONS.map(b => (
                <button
                  key={b.id}
                  type="button"
                  className="v3-est-opt"
                  onClick={() => setBudget(b.id)}
                  aria-pressed={budget === b.id}
                  {...(budget === b.id ? { 'data-sel': '' } : {})}
                >
                  {budget === b.id && <span className="v3-est-opt-check" aria-hidden="true">✓</span>}
                  <span className="v3-est-opt-title">{b.label}</span>
                  <span className="v3-est-opt-desc">{b.desc}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ── Nav buttons ── */}
        {!showResults && (
          <div className="v3-est-nav">
            <Button
              variant="out"
              arrow={false}
              disabled={step === 0}
              onClick={() => step > 0 && setStep(step - 1)}
            >
              ← Back
            </Button>
            <Button
              variant="pri"
              arrow={false}
              disabled={!canNext()}
              onClick={() => {
                if (!canNext()) return;
                if (step < 4) setStep(step + 1);
                else setShowResults(true);
              }}
            >
              {step === 4 ? 'See my roadmap →' : 'Next →'}
            </Button>
          </div>
        )}

        {/* ── Results ── */}
        {showResults && milestone && !submitted && (
          <div>
            {/* Summary card */}
            <div className="v3-est-hero">
              <div className="v3-est-hero-glow" aria-hidden="true" />
              <div className="v3-est-hero-inner">
                <p className="v3-est-hero-eyebrow">Your recommended starting plan</p>
                <p className="v3-est-hero-title">
                  Start with: <span>{milestone.label}</span>
                </p>
                <p className="v3-est-conf" data-conf={confTone}>● Confidence: {conf}</p>
                <div className="v3-est-figs">
                  {([
                    { label: 'Starting range', value: fmtMilestone(milestone), sub: 'Initial investment', tone: 'acc' },
                    { label: 'Timeline', value: milestone.timeline, sub: 'First milestone', tone: '' },
                    ...(selectedMods.length > 0
                      ? [{ label: 'Full roadmap', value: fmtRoadmap(), sub: 'All selected modules', tone: 'dim' }]
                      : []),
                  ] as { label: string; value: string; sub: string; tone: string }[]).map(m => (
                    <div key={m.label} className="v3-est-fig">
                      <p className="v3-est-fig-label">{m.label}</p>
                      <p className={`v3-est-fig-value${m.tone ? ` v3-est-fig-value--${m.tone}` : ''}`}>{m.value}</p>
                      <p className="v3-est-fig-sub">{m.sub}</p>
                    </div>
                  ))}
                </div>
                <p className="v3-est-hero-note">{milestone.note}</p>
                <div className="v3-est-hero-pills">
                  {[
                    PROJECT_TYPES.find(p => p.id === projectType)?.label,
                    PROJECT_STAGE.find(s => s.id === projectStage)?.label,
                    COMPLEXITY.find(c => c.id === complexity)?.label + ' complexity',
                    selectedMods.length + ' module' + (selectedMods.length !== 1 ? 's' : ''),
                  ].map((pill, i) => pill && (
                    <span key={i} className="v3-est-hero-pill">{pill}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Smart suggestion */}
            {projectType && SMART[projectType] && (
              <div className="v3-est-card v3-est-card--flag">
                <p className="v3-est-card-eyebrow">Smart Build Suggestion</p>
                <p className="v3-est-card-body">{SMART[projectType]}</p>
              </div>
            )}

            {/* Selected modules — pricing shown only here */}
            {pickedMods.length > 0 && (
              <div className="v3-est-card">
                <p className="v3-est-card-label">Your Selected Modules</p>
                {pickedMods.map(m => (
                  <div key={m.id} className="v3-est-picked">
                    <div className="v3-est-picked-main">
                      <span className="v3-est-picked-cat">{m.category}</span>
                      <div>
                        <div className="v3-est-picked-title">{m.label}</div>
                        <div className="v3-est-picked-time">⏱ {m.timeline}</div>
                      </div>
                    </div>
                    <div className="v3-est-picked-price">{fmtModRange(m)}</div>
                  </div>
                ))}
                <div className="v3-est-total">
                  <span className="v3-est-total-label">Total roadmap estimate</span>
                  <span className="v3-est-total-value">{fmtRoadmap()}</span>
                </div>
                <p className="v3-est-total-note">
                  We don&apos;t recommend building everything at once. Start with the highest-value
                  milestone first.
                </p>
              </div>
            )}

            {/* Disclaimer */}
            <div className="v3-est-card v3-est-card--plain">
              <p className="v3-est-card-title">This is not a fixed quote.</p>
              <p className="v3-est-card-note">
                It is an initial planning estimate based on typical project patterns. Final scope
                depends on requirements, design clarity, integrations, data complexity, and launch
                expectations. Our goal is to help you avoid overbuilding and start with a practical
                first milestone.
              </p>
            </div>

            {/* Lead form */}
            <form onSubmit={handleSubmit} className="v3-est-form">
              <h3 className="v3-est-form-title">Want us to shape this into a practical roadmap?</h3>
              <p className="v3-est-form-lead">
                Share your details and we&apos;ll help you identify the smartest first milestone —
                what to build fast, what to automate, and what to plan for later.
              </p>

              {/* Honeypot — hidden from real users, filled by bots */}
              <input name="honeypot" type="text" tabIndex={-1} aria-hidden="true" className="v3-form-hp" autoComplete="off" />

              <div className="v3-est-form-grid">
                {([
                  ['name', 'Name *', 'Your name', 'text', 'name', true],
                  ['email', 'Email *', 'you@company.com', 'email', 'email', true],
                  ['phone', 'Phone', '+91 or +1...', 'tel', 'tel', false],
                  ['company', 'Company', 'Company name', 'text', 'organization', false],
                ] as [string, string, string, string, string, boolean][]).map(([k, lbl, ph, type, ac, req]) => (
                  <div key={k}>
                    <label data-lbl htmlFor={`est-${k}`}>{lbl}</label>
                    <input
                      data-in
                      id={`est-${k}`}
                      name={k}
                      value={form[k as keyof typeof form]}
                      onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))}
                      type={type}
                      placeholder={ph}
                      autoComplete={ac}
                      required={req}
                      aria-required={req || undefined}
                      disabled={sending}
                    />
                  </div>
                ))}
              </div>
              <div className="v3-est-form-notes">
                <label data-lbl htmlFor="est-notes">Anything specific to share?</label>
                <textarea
                  data-in
                  id="est-notes"
                  name="notes"
                  value={form.notes}
                  onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                  placeholder="Describe your idea, timeline, or any constraints..."
                  rows={3}
                  disabled={sending}
                />
              </div>

              {status === 'error' && (
                <div role="alert" className="v3-form-error">
                  {errorMsg}
                </div>
              )}

              <div className="v3-est-form-actions">
                <Button type="submit" variant="pri" disabled={sending} arrow={sending ? false : '→'}>
                  {sending ? 'Sending…' : 'Plan my first milestone'}
                </Button>
                <Button variant="out" arrow={false} disabled={sending} onClick={reset}>
                  Start over
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* ── Success ── */}
        {submitted && (
          <div className="v3-est-success">
            <div className="v3-est-success-mark" aria-hidden="true">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                <path d="M1.5 8l5.5 5.5 11-11" stroke="var(--acc)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="v3-est-success-title">We&apos;ve received your roadmap request.</h3>
            <p className="v3-est-success-body">
              Our team will review your selected modules and reach out to help you shape this into a
              practical first milestone. We&apos;ll focus on what creates value fastest, what can be
              automated, and what to plan for later.
            </p>
            {milestone && (
              <div className="v3-est-success-figs">
                <div>
                  <div className="v3-est-success-fig-value v3-est-success-fig-value--acc">{fmtMilestone(milestone)}</div>
                  <div className="v3-est-success-fig-label">STARTING RANGE</div>
                </div>
                <div>
                  <div className="v3-est-success-fig-value">{milestone.timeline}</div>
                  <div className="v3-est-success-fig-label">TIMELINE</div>
                </div>
              </div>
            )}
            <div className="v3-est-success-actions">
              <Button href={BOOKING_URL} variant="pri">{BOOKING_LABEL}</Button>
              <Button variant="out" arrow={false} onClick={reset}>Start a new estimate</Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/** USD / INR switch. Two instances — the standalone header bar and the embedded page. */
function CurrencyToggle({
  currency,
  onChange,
  dark = false,
}: {
  currency: string;
  onChange: (next: string) => void;
  dark?: boolean;
}) {
  return (
    <div className={`v3-est-cur${dark ? ' v3-est-cur--dark' : ''}`} role="group" aria-label="Currency">
      {['USD', 'INR'].map(c => {
        const on = currency === c.toLowerCase();
        return (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c.toLowerCase())}
            aria-pressed={on}
            {...(on ? { 'data-on': '' } : {})}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
