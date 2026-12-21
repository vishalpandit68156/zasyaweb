# Zasya Service Pages — Shared Component Update Instructions

**Purpose:**  
All service pages are using the same page structure/component. This document gives clear implementation instructions so the team can update the shared service-page template once and ensure the improvements apply consistently across all service pages.

**Primary goal:**  
Make every service page clearer, more SEO-friendly, more conversion-focused, and safer from a claims/proof perspective.

---

## 1. Important Implementation Note

Because all service pages share the same structure, do not update only one service page manually.

Update the shared service-page component/template/data model so the same improvements are available across every service page.

If one section is missing from the shared component, it will be missing from all service pages.

---

## 2. Final Required Page Structure for Every Service Page

Every service page should follow this order:

```text
1. Header / navigation
2. Breadcrumb
3. Service label / service code
4. H1 with search intent
5. Answer-first intro
6. Common challenges / Problems this service solves
7. What we deliver
8. Service-specific engagement process
9. Tech/tools/platforms
10. Who it is for
11. Related solutions
12. Related services
13. Why Zasya for this service
14. FAQ
15. Relevant industries
16. Case studies / selected work
17. Resources / further reading
18. Service-specific CTA
19. Footer
```

Current page is close, but the shared component still needs these mandatory improvements:

```text
1. H1 should be service-intent focused, not only service name.
2. Add optional “Types of work/projects we build” section.
3. Add optional “Built for…” / “Principles” section.
4. Make CTA service-specific.
5. Make case-study proof safer.
6. Make “Why Zasya” rhythm/copy consistent.
7. Ensure title/meta/schema rules are applied globally.
```

---

## 3. Data Model Updates Required

Each service page data object should support the following fields.

```ts
type ServicePage = {
  slug: string;
  code: string;
  category: string;

  // SEO
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;

  // Hero
  eyebrow: string;
  h1: string;
  shortTitle: string;
  intro: string;

  // Main content
  commonChallenges: string[];
  deliverables: string[];
  engagement: EngagementStep[];
  techStack: string[];
  audience: string[];

  // Optional but recommended
  projectTypes?: string[];
  principlesSection?: {
    title: string;
    body: string;
    bullets?: string[];
  };

  // Internal linking
  relatedSolutions: RelatedSolution[];
  relatedServices: RelatedService[];
  relatedIndustries: RelatedIndustry[];

  // Proof and resources
  selectedWork?: CaseStudyCard[];
  resources?: ResourceCard[];

  // FAQ
  faqs: FAQItem[];

  // CTA
  cta: {
    heading: string;
    body: string;
    primaryLabel: string;
    primaryUrl: string;
    secondaryLabel?: string;
    secondaryUrl?: string;
  };
};
```

Supporting types:

```ts
type EngagementStep = {
  label: string;       // Week 1 / Week 2 / Weeks 3–N / Final week
  title: string;
  description?: string;
};

type CaseStudyCard = {
  label: 'Verified client case study' |
         'Anonymized client case study' |
         'Internal product case study' |
         'Representative scenario' |
         'Capability proof';
  title: string;
  context?: string;
  description: string;
  outcomes?: string[];
  relatedServices?: string[];
  url?: string;
};

type FAQItem = {
  question: string;
  answer: string;
};
```

---

## 4. Global Component Changes

### 4.1 Hero H1

Current issue:

Some pages still use generic H1s such as:

```text
Web Development
UI / UX Design
Technical SEO
```

Update the shared template to use:

```text
h1
```

instead of only:

```text
serviceName
```

Example:

```text
Web Development for Fast, Scalable, Conversion-Ready Applications
```

The service name can still appear as the label or short title.

Recommended display:

```text
Service · 01
Web Development

H1:
Web Development for Fast, Scalable, Conversion-Ready Applications

Intro:
Zasya builds modern websites, web applications, landing pages, portals, and business platforms that are fast, secure, SEO-ready, and easy to maintain.
```

If design becomes too heavy, use:

```text
Short label: Web Development
Main H1: Web Development for Fast, Scalable, Conversion-Ready Applications
```

---

### 4.2 Common Challenges Section

This section is now good and should be mandatory on all pages.

Component label:

```text
Common challenges
Problems this service solves.
```

Rules:

```text
Minimum 4 bullets
Maximum 7 bullets
Use buyer pain, not generic capability language
Do not repeat deliverables
```

Example for Web Development:

```text
Website is slow or difficult to maintain
Pages are not SEO-ready and miss organic traffic
Landing pages get visits but do not convert
Internal portals and dashboards are scattered across tools
Existing platform is hard to extend without breaking things
Business needs a web app, not just a brochure site
```

---

### 4.3 What We Deliver Section

Keep this section.

Component label:

```text
— What we deliver
Concrete deliverables, not activities.
```

Rules:

```text
Minimum 6 bullets
Maximum 10 bullets
Use nouns/deliverables
Avoid vague items like “strategy” alone
```

Good:

```text
Business websites and marketing sites
Landing pages and campaign microsites
Web applications and dashboards
Customer portals and self-service platforms
SEO-ready architecture
Core Web Vitals optimization
```

Avoid:

```text
Better website
Modern design
Growth
```

---

### 4.4 Typical Engagement Section

Keep the section but make it service-specific.

Component label:

```text
— Typical engagement
```

Required structure:

```text
Week 1
[service-specific discovery step]

Week 2
[service-specific design/planning step]

Weeks 3–N
[service-specific build/production step]

Final week
[service-specific handover/launch step]
```

Do not use the same generic labels across all pages.

Bad:

```text
Discovery & diagnosis
Technical design
Build sprints
Handover & runbooks
```

Good for Web Development:

```text
Week 1
Website/app discovery, scope, and architecture

Week 2
UX, technical design, SEO, and content structure

Weeks 3–N
Frontend, backend, integrations, and QA sprints

Final week
Launch, analytics, handover, and maintenance plan
```

Good for Technical SEO:

```text
Week 1
Crawl, GSC, and technical discovery

Week 2
Prioritized SEO roadmap and engineering fixes plan

Weeks 3–N
Technical implementation, structured data, performance, and content architecture improvements

Final week
Validation, reporting, monitoring, and next-step roadmap
```

---

### 4.5 Optional “Types of Work” Section

Add support for an optional section after “Who it’s for” or after “What we deliver.”

Component title examples:

```text
Types of web projects we build
Types of AI workflows we automate
Types of assets we create
Types of internal tools we build
```

This section should render only if `projectTypes` exists.

Example for Web Development:

```text
Types of web projects we build

- Marketing websites
- SEO-ready business websites
- Landing pages for campaigns
- Web applications
- Admin dashboards
- Customer portals
- Internal platforms
- Ecommerce frontends
- API-connected web systems
```

Example for Video Production:

```text
Types of videos we produce

- Product explainer videos
- SaaS/product demo videos
- YouTube video editing
- Shorts and reels
- Tutorial videos
- Launch videos
- Ad videos
- Motion graphics
- Thumbnail design
```

---

### 4.6 Optional “Principles / Built For” Section

Add support for an optional section after “What we deliver” or after “Tech we use.”

Component examples:

```text
Built for SEO, speed, and maintainability
```

```text
Where AI fits — and where it does not
```

```text
Designed to be built
```

```text
Creative production connected to growth
```

This section should render only if `principlesSection` exists.

Example for Web Development:

```text
Built for SEO, speed, and maintainability

Every web build includes crawlable structure, clean routing, Core Web Vitals awareness, structured data readiness, responsive UI, analytics readiness, and maintainable code.
```

Example for AI Workflow Automation:

```text
Where AI fits — and where it does not

We do not add AI where a simple rule, integration, or scheduled automation is enough. We use AI where the work involves language, context, classification, summarization, unstructured data, or judgement. Every workflow is designed with logs, review points, fallbacks, and cost limits.
```

Example for UI/UX Design:

```text
Designed to be built

We do not stop at visual screens. Our UI/UX work includes interaction states, edge cases, responsive behavior, component logic, and handoff details so engineering can move faster with fewer assumptions.
```

---

### 4.7 Related Solutions Section

Keep this section.

Component label:

```text
Solutions
Where this shows up
The outcome-oriented engagements this service powers.
```

Rules:

```text
Show 2–4 related solutions
Use real solution URLs
Avoid aggressive metrics unless verified
Prefer descriptive outcome bullets
```

Important: if related solution cards currently include risky claims like:

```text
40–60% lower infra cost
3× faster release cycles
4–10 weeks to launch
Investor-ready foundation
```

either verify them or soften them.

Safer examples:

```text
Modernization roadmap
Cloud-ready architecture
Reduced release friction
```

```text
Launch-ready product foundation
Analytics from day one
Scalable architecture
```

---

### 4.8 Related Services Section

This is now added and should stay.

Component label:

```text
Related services
Services that work alongside this.
```

Rules:

```text
Show 3–5 related services
Use short descriptions
Avoid truncating descriptions mid-word if possible
Each card should link to service page
```

Implementation improvement:

Current card descriptions are being cut like:

```text
We improve the technical foundation of websites so search engines can crawl, understand, index, and rank impor…
```

Better: either use a custom `shortDescription` field or clamp visually after full words.

Add field:

```ts
shortDescription: string;
```

Use manually written short text instead of auto-truncated long text.

Example:

```text
Technical SEO
Improve crawlability, Core Web Vitals, structured data, and organic visibility.

UI/UX Design
Design product flows, dashboards, websites, and developer-ready interfaces.

Performance Optimization
Improve frontend, backend, database, and infrastructure performance.
```

---

### 4.9 Why Zasya Section

Keep the section.

Component label:

```text
— Why Zasya for [Service Name]
What makes us different.
```

Rules:

```text
Use 3 differentiators
Each differentiator should have title + short body
Keep claims practical and believable
Avoid overclaiming
```

Fix inconsistent demo rhythm.

Current Web Development copy says:

```text
You see working software every two weeks, not at the end of a long project.
```

But engagement/process may imply weekly or regular demos.

Use safer copy:

```text
You see working software in regular demos, not only at the end of a long project.
```

Recommended generic differentiator patterns:

Engineering services:

```text
Business workflow first
We understand the business process before writing code.

Full-stack ownership
The same team can handle frontend, backend, integrations, and deployment.

Built to maintain
We document, hand over, and build systems your team can keep improving.
```

AI services:

```text
AI where it actually helps
We use AI for context-heavy work, not for every automation.

Evaluation and logging first
AI workflows are tested, monitored, and auditable.

Cost-aware by default
Production AI workflows include cost controls and fallback paths.
```

Growth services:

```text
Creative and technical together
SEO, paid ads, design, email, and content connect to one growth system.

Conversion-focused
We care about leads, sales, and engagement, not only assets.

Built with data
We use GSC, analytics, campaign data, and user behavior to guide decisions.
```

---

### 4.10 FAQ Section

Keep this section.

Component label:

```text
— [Service Name] — FAQ
Questions we hear every time.
```

Rules:

```text
Minimum 3 FAQs
Maximum 6 FAQs
Every FAQ must have answer content in the code, not only the question
FAQ schema should use the same visible Q&A
```

Do not include FAQPage schema if answers are hidden/not present in the HTML.

---

### 4.11 Industries Section

Keep this section.

Rules:

```text
Show 2–4 relevant industries
Each links to industry page
Use the four focused industries only:
- Ecommerce
- Logistics
- Real Estate
- Startups & Growing Teams
```

---

### 4.12 Case Studies / Selected Work Section

Keep the section, but update proof safety.

Current Web Development card uses:

```text
10wk To first paying user
₹2.4Cr Seed raised post-launch
98% Uptime since
```

This is risky unless fully verifiable and approved.

Use safer classification.

Component must support a visible label:

```text
Verified client case study
Anonymized client case study
Internal product case study
Representative scenario
Capability proof
```

Recommended safer Web Development case card:

```text
Label:
Representative scenario

Title:
From pitch deck to production-ready MVP

Description:
A founder had a validated problem and a product direction but needed a launch-ready web platform. We helped shape the first version, build the core product flow, and prepare the foundation for analytics, iteration, and handover.

Outcomes:
- Production-ready first release
- Analytics and event tracking from day one
- Maintainable platform foundation
```

Avoid exact funding claims unless approved:

```text
₹2.4Cr Seed raised post-launch
```

Also avoid:

```text
Free · No commitment · Teams across 5 continents
```

unless this is true and intentional.

Safer CTA footer label:

```text
Free triage call · No commitment · Practical next step
```

---

### 4.13 Resources Section

Keep resources.

Rules:

```text
Show only live resources
Resources should match the page intent
Do not show unrelated DevOps article on every service page
```

For Web Development, good resources:

```text
Engineering an MVP that does not need a rewrite
Technical SEO migration checklist
Core Web Vitals guide
Landing page conversion checklist
```

For AI Workflow Automation:

```text
RAG vs fine-tuning
Designing AI workflows that survive real users
AI automation safety checklist
```

For Technical SEO:

```text
Website migration SEO checklist
Schema markup guide
GSC CTR analysis guide
JavaScript SEO audit guide
```

---

### 4.14 CTA Section

Make CTA service-specific.

Current generic CTA:

```text
Let's figure out what's slowing you down.
Book a free 30-minute triage call...
```

Replace heading/body/button per page.

Component data:

```ts
cta: {
  heading: string;
  body: string;
  primaryLabel: string;
  primaryUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}
```

Example for Web Development:

```text
Heading:
Ready to plan your web platform?

Body:
Book a free 30-minute triage call. We’ll review your current website, app, or platform idea and suggest the most practical next step.

Primary:
Plan your web platform →

Secondary:
See relevant work →
```

Example for Technical SEO:

```text
Heading:
Ready to audit your technical SEO?

Body:
Book a free triage call. We’ll review crawlability, indexing, performance, structured data, and GSC signals to identify the highest-impact fixes.

Primary:
Audit your technical SEO →

Secondary:
See relevant work →
```

---

## 5. Global SEO Implementation Rules

### 5.1 Meta title

Use this format:

```text
[Service H1 or primary keyword + outcome] | Zasya Solutions
```

Do not output:

```text
Zasya Solutions — Zasya Solutions
```

Example:

```text
Web Development for Fast, Scalable Applications | Zasya Solutions
```

---

### 5.2 Meta description

Every service page needs a unique meta description.

Use this formula:

```text
Zasya helps [audience] [solve problem] with [service deliverables] so they can [business outcome].
```

Example for Web Development:

```text
Zasya builds fast, secure, SEO-ready websites, web applications, landing pages, portals, and dashboards using modern frontend, backend, and cloud technologies.
```

---

### 5.3 Canonical

Each service page must have a self-canonical.

Example:

```text
https://zasyasolutions.com/services/web-development/
```

---

### 5.4 Schema

Every service page should include:

```text
Organization schema
BreadcrumbList schema
Service schema
FAQPage schema
```

Do not add FAQPage schema unless visible FAQ answers exist in the HTML.

---

### 5.5 Sitemap

Every indexable service page should be included in:

```text
/sitemap-services.xml
```

Do not include:

```text
Noindex pages
Redirected pages
404 pages
Draft pages
```

---

## 6. Service-Specific CTA Mapping

Apply these CTA headings/buttons across all service pages.

```text
Custom Software Development
Heading: Ready to plan your custom software build?
Button: Plan your custom software build →

Web Development
Heading: Ready to plan your web platform?
Button: Plan your web platform →

Mobile App Development
Heading: Ready to discuss your mobile app?
Button: Discuss your mobile app →

Internal Tools
Heading: Ready to plan your internal tool?
Button: Plan your internal tool →

API Integrations
Heading: Ready to connect your business systems?
Button: Connect your systems →

AI Workflow Automation
Heading: Ready to discuss your AI automation use case?
Button: Discuss your AI automation use case →

RAG & Knowledge Systems
Heading: Ready to build your knowledge system?
Button: Build your knowledge system →

Business Process Automation
Heading: Ready to audit a manual workflow?
Button: Audit your manual workflow →

DevOps & Cloud
Heading: Ready to improve your deployment pipeline?
Button: Improve your deployment pipeline →

Application Modernization
Heading: Ready to audit your legacy system?
Button: Audit your legacy system →

Performance Optimization
Heading: Ready to improve performance and reliability?
Button: Improve performance →

Email Marketing Systems
Heading: Ready to audit your email revenue system?
Button: Audit your email system →

Technical SEO
Heading: Ready to audit your technical SEO?
Button: Audit your technical SEO →

Paid Ads & Campaign Management
Heading: Ready to plan your paid campaign?
Button: Plan your paid campaign →

UI/UX Design
Heading: Ready to review your product experience?
Button: Review your product experience →

Video Production
Heading: Ready to discuss your video production requirement?
Button: Discuss video production →

Graphic Design
Heading: Ready to discuss your graphic design requirement?
Button: Discuss graphic design →
```

---

## 7. Required Fixes Based on Current Web Development Page

The current Web Development page is about 85% ready.

Apply these exact fixes to Web Development and use the same pattern for all pages.

### 7.1 Change H1

Current:

```text
Web Development
```

Change to:

```text
Web Development for Fast, Scalable, Conversion-Ready Applications
```

or:

```text
Web Development for Fast, SEO-Ready Websites and Applications
```

Recommended:

```text
Web Development for Fast, Scalable, Conversion-Ready Applications
```

---

### 7.2 Add project types section

Add after “What we deliver” or after “Who it’s for.”

```text
Types of web projects we build

- Marketing websites
- SEO-ready business websites
- Landing pages for campaigns
- Web applications
- Admin dashboards
- Customer portals
- Internal platforms
- Ecommerce frontends
- API-connected web systems
```

---

### 7.3 Add principle section

Add:

```text
Built for SEO, speed, and maintainability

Every web build includes crawlable structure, clean routing, Core Web Vitals awareness, structured data readiness, responsive UI, analytics readiness, and maintainable code.
```

---

### 7.4 Make proof safer

Current proof:

```text
10wk To first paying user
₹2.4Cr Seed raised post-launch
98% Uptime since
```

Replace with:

```text
Label:
Representative scenario

Title:
From pitch deck to production-ready MVP

Outcomes:
- Production-ready first release
- Analytics and event tracking from day one
- Maintainable platform foundation
```

Only keep exact metrics if they are real, approved, and easy to prove.

---

### 7.5 Replace CTA

Current:

```text
Let's figure out what's slowing you down.
```

Replace with:

```text
Ready to plan your web platform?

Book a free 30-minute triage call. We’ll review your current website, app, or platform idea and suggest the most practical next step.

Plan your web platform →
See relevant work →
```

---

### 7.6 Fix “Why Zasya” demo copy

Current:

```text
You see working software every two weeks, not at the end of a long project.
```

Change to:

```text
You see working software in regular demos, not only at the end of a long project.
```

---

## 8. Implementation Checklist for Shared Component

Before marking the shared service-page component complete:

```text
[ ] Supports service-intent H1 separate from service short title
[ ] Supports common challenges section
[ ] Supports deliverables section
[ ] Supports service-specific engagement steps
[ ] Supports optional projectTypes section
[ ] Supports optional principlesSection
[ ] Supports tech stack
[ ] Supports audience/who-it-is-for
[ ] Supports related solutions
[ ] Supports related services
[ ] Related services use short descriptions, not ugly truncation
[ ] Supports Why Zasya differentiators
[ ] Supports FAQ with visible answers
[ ] Supports relevant industries
[ ] Supports case study labels
[ ] Supports safer case study outcome language
[ ] Supports resources/further reading
[ ] Supports service-specific CTA
[ ] Uses correct meta title, meta description, canonical
[ ] Adds Service schema
[ ] Adds FAQPage schema
[ ] Adds BreadcrumbList schema
[ ] Adds Organization schema
[ ] Avoids duplicated brand name in title
```

---

## 9. Content Checklist for Each Service Page

Before marking any service page complete:

```text
[ ] H1 is not generic
[ ] Intro clearly explains the service
[ ] Common challenges are buyer-focused
[ ] Deliverables are concrete
[ ] Engagement process is service-specific
[ ] Project types section added where useful
[ ] Principles section added where useful
[ ] Tech/tools are relevant
[ ] Audience list is specific
[ ] Related solutions are correct
[ ] Related services are correct
[ ] Why Zasya has 3 strong differentiators
[ ] FAQs have real answers
[ ] Industries are from the four focus industries
[ ] Case study proof is labelled safely
[ ] Exact metrics are verified or removed
[ ] Resources are relevant and live
[ ] CTA is service-specific
[ ] Meta title is unique
[ ] Meta description is unique
[ ] Schema is present
```

---

## 10. Final Recommendation

The service-page structure is good and should not be redesigned from scratch.

The team should now update the shared component/template so every page gets:

```text
1. Stronger intent-led H1
2. Optional project types section
3. Optional principles section
4. Safer case study/proof labels
5. Related service cards with clean short descriptions
6. Service-specific CTA
7. Clean SEO metadata and schema
```

Once these are implemented globally, every Zasya service page will better communicate:

```text
Zasya understands the problem.
Zasya knows the workflow.
Zasya can build the system.
Zasya can connect engineering, automation, growth, and creative execution.
```
