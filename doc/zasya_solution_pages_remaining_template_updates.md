# Zasya Solution Pages — Remaining Template Update Instructions

**Purpose:**  
This document gives clear implementation instructions for the remaining solution-page changes after the latest AI Business Automation page review.

**Important note:**  
Selected Work / proof metrics are intentionally excluded from this document because those cards come from the Case Studies module. Case study proof labels, metrics, and safer claims should be handled separately in the case-study content update.

---

## 1. Current Status

The updated solution-page structure is mostly correct.

The latest AI Business Automation page already includes:

```text
Problem section
Who this is for
Common signs
What success looks like
What we build
Typical integrations
Implementation roadmap
Approach/principles section
Services involved
Related products
Related reading
FAQ
Solution-specific CTA heading
```

This is good and should be used as the baseline for all 9 solution pages.

---

## 2. Changes Still Required Across All 9 Solution Pages

Apply these changes globally through the shared solution-page template and page data.

Do not update only one page manually.

Required remaining changes:

```text
1. Improve H1s so they include business/search intent.
2. Make CTA button text solution-specific.
3. Replace generic CTA trust text if not proven.
4. Ensure roadmap and approach sections do not duplicate each other.
5. Ensure related products render only where relevant.
6. Confirm metadata: title, description, canonical.
7. Confirm schema: Service, FAQPage, BreadcrumbList, Organization.
8. Confirm sitemap inclusion for all indexable solution pages.
```

Selected Work proof cards will be updated separately through the case-study module.

---

## 3. Required Final Page Structure

Every solution page should follow this order:

```text
1. Header / navigation
2. Breadcrumb
3. Solution label / code
4. H1 with business/search intent
5. Answer-first intro
6. Outcome bullets
7. The problem
8. Who this is for
9. Common signs
10. What success looks like
11. What we build
12. Typical integrations
13. Implementation roadmap
14. Approach / principles
15. Services involved
16. Related products, if relevant
17. Selected work / case studies
18. Related reading
19. FAQ
20. Solution-specific CTA
21. Footer
```

---

## 4. H1 Update Instructions

### Current issue

Some solution pages still use short/generic H1s like:

```text
AI Business Automation
Workflow Automation
CRM & Lead Automation
```

These are clean but not strong enough for SEO or business intent.

### Required change

Each solution page should have:

```text
shortTitle = short navigation/display label
h1 = full SEO/business-intent heading
```

The short title can still appear in breadcrumbs, menu, or small label.

The H1 should be the longer intent-led heading.

### Data model requirement

Add or confirm these fields:

```ts
shortTitle: string;
h1: string;
```

Example:

```ts
shortTitle: "AI Business Automation",
h1: "AI Business Automation for Production Workflows"
```

---

## 5. Final Recommended H1s for All 9 Solution Pages

Use these final H1s:

```text
AI Business Automation
H1: AI Business Automation for Production Workflows

Workflow Automation
H1: Workflow Automation for Business Operations

Ecommerce Operations Automation
H1: Ecommerce Operations Automation for Growing Stores

Email Marketing Automation
H1: Email Marketing Automation for Revenue and Retention

Internal Tools & Dashboards
H1: Internal Tools and Dashboards for Operations Teams

CRM & Lead Automation
H1: CRM and Lead Automation for Faster Follow-Up

Logistics System Modernization
H1: Logistics System Modernization for EDI, API, Dispatch, and Tracking

Application Modernization
H1: Application Modernization for Legacy Systems

MVP to Platform
H1: MVP to Platform Development for Startups and Growing Teams
```

---

## 6. Metadata Instructions

Every solution page needs:

```text
Unique meta title
Unique meta description
Self-canonical URL
No duplicate “Zasya Solutions — Zasya Solutions”
```

### Title format

Use:

```text
[Solution Name + Outcome] | Zasya Solutions
```

### Final title tags

```text
AI Business Automation for Production Workflows | Zasya Solutions

Workflow Automation for Business Operations | Zasya Solutions

Ecommerce Operations Automation for Growing Stores | Zasya Solutions

Email Marketing Automation for Revenue & Retention | Zasya Solutions

Internal Tools & Dashboards for Operations Teams | Zasya Solutions

CRM & Lead Automation for Faster Follow-Up | Zasya Solutions

Logistics System Modernization for EDI, API & Tracking | Zasya Solutions

Application Modernization for Legacy Systems | Zasya Solutions

MVP to Platform Development | Zasya Solutions
```

### Final meta descriptions

#### AI Business Automation

```text
Build production-ready AI workflows, RAG systems, AI assistants, summaries, decision support, and intelligent dashboards with evaluation, cost controls, and observability.
```

#### Workflow Automation

```text
Automate recurring approvals, reminders, reporting, notifications, and multi-tool workflows with reliable integrations, exception handling, and measurable process visibility.
```

#### Ecommerce Operations Automation

```text
Automate ecommerce operations including inventory sync, order flows, product feeds, lifecycle email, customer journeys, dashboards, and exception handling.
```

#### Email Marketing Automation

```text
Build email marketing systems for revenue, retention, and lifecycle growth with audits, flows, segmentation, campaigns, deliverability, reporting, and optimization.
```

#### Internal Tools & Dashboards

```text
Build admin panels, operations consoles, reporting dashboards, approval systems, partner portals, and internal workflows that replace spreadsheets and manual reporting.
```

#### CRM & Lead Automation

```text
Automate lead capture, routing, call/SMS/email follow-up, CRM updates, speed-to-lead workflows, and sales reporting for real estate and service businesses.
```

#### Logistics System Modernization

```text
Modernize logistics systems with EDI/API integrations, dispatch workflows, shipment tracking, exception handling, carrier connectors, inventory movement, and TMS-style tools.
```

#### Application Modernization

```text
Modernize legacy applications, outdated UI, fragile infrastructure, slow deployments, databases, APIs, and cloud readiness without disrupting daily business operations.
```

#### MVP to Platform

```text
Build production-ready MVPs and scalable platforms with auth, billing, dashboards, analytics, CI/CD, observability, and post-launch iteration support.
```

---

## 7. CTA Update Instructions

### Current issue

The CTA heading is now more specific on the AI Business Automation page, but the primary button still says:

```text
Book a triage call
```

This is acceptable, but weaker than a solution-specific CTA.

### Required change

Each solution page should use:

```text
cta.heading
cta.body
cta.primaryLabel
cta.primaryUrl
cta.secondaryLabel
cta.secondaryUrl
cta.trustText
```

### Global CTA body pattern

```text
Book a free 30-minute triage call. We’ll review your current workflow, identify the biggest gap, and suggest a practical next step.
```

Adjust slightly per solution if needed.

### Final CTA mapping

#### AI Business Automation

```text
Heading: Ready to discuss your AI automation use case?
Body: Book a free 30-minute triage call. We’ll review where AI can help, where simple automation is better, and what a safe first production workflow could look like.
Primary button: Discuss your AI automation use case →
Secondary button: See relevant work →
```

#### Workflow Automation

```text
Heading: Ready to audit a manual workflow?
Body: Book a free 30-minute triage call. We’ll review your recurring workflow, identify manual steps, and suggest where automation can create the most practical improvement.
Primary button: Audit your manual workflow →
Secondary button: See relevant work →
```

#### Ecommerce Operations Automation

```text
Heading: Ready to audit your ecommerce operations?
Body: Book a free 30-minute triage call. We’ll review your order, inventory, feed, customer journey, and reporting workflows to identify the highest-leverage automation opportunities.
Primary button: Audit your ecommerce operations →
Secondary button: See relevant work →
```

#### Email Marketing Automation

```text
Heading: Ready to improve your email revenue system?
Body: Book a free 30-minute triage call. We’ll review your lifecycle flows, segmentation, campaigns, reporting, and current gaps.
Primary button: Audit your email revenue system →
Secondary button: See relevant work →
```

#### Internal Tools & Dashboards

```text
Heading: Ready to plan your internal operations tool?
Body: Book a free 30-minute triage call. We’ll review your current process, reporting gaps, and internal workflow needs to suggest a practical tool roadmap.
Primary button: Plan your internal operations tool →
Secondary button: See relevant work →
```

#### CRM & Lead Automation

```text
Heading: Ready to improve your lead follow-up system?
Body: Book a free 30-minute triage call. We’ll review your lead capture, routing, call/SMS/email follow-up, and CRM update flow.
Primary button: Improve your lead follow-up system →
Secondary button: See relevant work →
```

#### Logistics System Modernization

```text
Heading: Ready to modernize a logistics workflow?
Body: Book a free 30-minute triage call. We’ll review your EDI/API, dispatch, tracking, carrier, or exception workflow and suggest a practical modernization path.
Primary button: Discuss logistics modernization →
Secondary button: See relevant work →
```

#### Application Modernization

```text
Heading: Ready to audit your legacy system?
Body: Book a free 30-minute triage call. We’ll review your current application, risk areas, deployment constraints, and modernization options.
Primary button: Audit your legacy system →
Secondary button: See relevant work →
```

#### MVP to Platform

```text
Heading: Ready to plan your MVP-to-platform roadmap?
Body: Book a free 30-minute triage call. We’ll review your product idea, current stage, core workflow, and technical foundation needed for launch and iteration.
Primary button: Plan your MVP-to-platform roadmap →
Secondary button: See relevant work →
```

---

## 8. CTA Trust Text

### Current text

```text
Free · No commitment · Teams across 5 continents
```

### Issue

Only use “Teams across 5 continents” if it is true, intended, and easy to prove.

### Safer replacement

Use this globally:

```text
Free triage call · No commitment · Practical next step
```

Alternative:

```text
Free triage call · No pressure · Clear next step
```

Recommended:

```text
Free triage call · No commitment · Practical next step
```

---

## 9. Roadmap and Approach Section Rules

### Current status

AI Business Automation now has:

```text
Implementation roadmap
Our approach — Where AI should not be used
```

This is good because the roadmap explains phases and the approach explains principles.

### Required rule for all solution pages

Keep both sections only when they are different:

```text
Implementation roadmap = delivery phases
Approach / principles = decision logic, operating philosophy, trade-offs
```

If they repeat, rewrite the approach section into principles.

---

## 10. Recommended Approach / Principles Sections by Solution

### AI Business Automation

```text
Title: Where AI should not be used

Body:
We do not recommend AI where a rule, integration, or scheduled workflow will solve the problem more reliably. We use AI where the task depends on language, context, judgment, classification, summarization, retrieval, or decision support.
```

### Workflow Automation

```text
Title: Automation does not always need AI

Body:
Many workflows do not need AI. If the rules are predictable, we automate with triggers, integrations, conditions, and exception handling. AI is added only when context, language, or judgment is actually required.
```

### Ecommerce Operations Automation

```text
Title: Connect operations with growth

Body:
Ecommerce growth works better when operations, email, product feeds, landing pages, creative assets, and paid campaigns are connected. We can support the automation layer as well as the campaign, reporting, and creative systems around it.
```

### Email Marketing Automation

```text
Title: Email as a lifecycle system, not just campaigns

Body:
We do not treat email as isolated newsletters or template design. We map customer journeys, build flows, improve segmentation, monitor reporting, and connect email with ecommerce, paid campaigns, forms, and retention workflows.
```

### Internal Tools & Dashboards

```text
Title: When custom internal tools make sense

Body:
Custom internal tools make sense when spreadsheets, generic dashboards, or off-the-shelf tools cannot match your process, access rules, approval paths, or reporting needs. We build only when the workflow is valuable enough to justify a dedicated system.
```

### CRM & Lead Automation

```text
Title: Follow-up speed is a system problem

Body:
Lead follow-up should not depend only on individual discipline. The system should capture, route, acknowledge, remind, and track every lead so sales teams can focus on conversations instead of chasing manual updates.
```

### Logistics System Modernization

```text
Title: EDI to API modernization without breaking operations

Body:
Many logistics teams still rely on EDI, FTP, spreadsheets, and manual reconciliation. We help modernize these workflows by creating API-ready integration layers while still supporting legacy EDI where the ecosystem requires it.
```

### Application Modernization

```text
Title: Modernize without stopping the business

Body:
We prefer incremental modernization where possible. Instead of forcing a full rewrite, we identify the highest-risk parts of the system, create safer interfaces, improve deployment and monitoring, and replace fragile modules in phases.
```

### MVP to Platform

```text
Title: What we intentionally do not build in v1

Body:
We do not build every feature in the first version. We scope the first release around one core user journey, instrument usage, and create a foundation that can support iteration without a rewrite.
```

---

## 11. Related Products Rules

### Current status

AI Business Automation correctly shows:

```text
Deskchime
Portfolio Automation
```

### Required rule

Only show related products where there is a real connection.

Do not force products onto every solution page.

### Recommended mapping

```text
AI Business Automation
- Deskchime
- Portfolio Automation

Workflow Automation
- Deskchime
- DialonCloud

Ecommerce Operations Automation
- IamVector only if discussing creative/assets/product discovery support; otherwise omit

Email Marketing Automation
- DialonCloud only if discussing multi-channel outreach
- IamVector optional for visual/creative assets

Internal Tools & Dashboards
- Deskchime
- Portfolio Automation

CRM & Lead Automation
- DialonCloud

Logistics System Modernization
- Omit unless there is a specific related case/product proof

Application Modernization
- IamVector optional if discussing frontend/search/product modernization

MVP to Platform
- Deskchime
- IamVector
- DialonCloud
- Portfolio Automation
```

### Section title

Use:

```text
Products that reflect this capability
```

Subheading:

```text
These Zasya-owned products are built using the same product thinking and engineering approach we bring to client engagements.
```

---

## 12. “What Success Looks Like” Section Check

The AI Business Automation page has this section correctly.

Ensure all 9 pages include it.

Final copy by solution:

### AI Business Automation

```text
Success means AI is no longer a demo sitting outside the business workflow. The system helps with real tasks, produces reviewable outputs, logs decisions, controls cost, and gives teams confidence to use AI in production.
```

### Workflow Automation

```text
Success means recurring work no longer depends on memory, screenshots, manual reminders, or spreadsheet updates. Workflows run with logs, exceptions are surfaced to the right person, and teams can see what was automated and where human action is still needed.
```

### Ecommerce Operations Automation

```text
Success means ecommerce operations are no longer scattered across disconnected platform dashboards, spreadsheets, and manual checks. Orders, inventory, product feeds, customer journeys, and exceptions move through a connected workflow that the team can monitor and improve.
```

### Email Marketing Automation

```text
Success means email is no longer just a campaign calendar. Key customer journeys are mapped, lifecycle flows are active, segmentation is meaningful, deliverability is monitored, and reporting helps the team understand what is driving revenue, retention, and engagement.
```

### Internal Tools & Dashboards

```text
Success means the team has one reliable place to manage the workflow, see live data, take action, and understand what changed. Spreadsheets become supporting data sources, not the operating system of the business.
```

### CRM & Lead Automation

```text
Success means every lead is captured, routed, acknowledged, followed up, and measured without depending on a sales rep remembering the next step. Sales leadership can see response time, contact rate, source quality, and pipeline movement.
```

### Logistics System Modernization

```text
Success means logistics teams no longer act as the manual integration layer between carriers, WMS, TMS, ERP, and finance systems. Shipment events, exceptions, tracking, reconciliation, and partner onboarding become visible, structured, and easier to automate.
```

### Application Modernization

```text
Success means the business can keep operating while the system becomes easier to maintain, deploy, extend, monitor, and scale. Modernization should reduce risk, not create a rewrite project that blocks the business.
```

### MVP to Platform

```text
Success means the first version is small enough to launch, but strong enough to support real users, analytics, iteration, and future product development without needing an immediate rewrite.
```

---

## 13. Schema Requirements

Confirm these are implemented in the actual page code.

Every solution page must include:

```text
Organization schema
BreadcrumbList schema
Service schema
FAQPage schema
```

FAQPage schema should only be added if FAQ answers are present in the HTML.

---

## 14. Sitemap and Canonical Requirements

Every solution page must:

```text
Return 200
Be indexable
Have self-canonical URL
Be included in sitemap-solutions.xml
Not have duplicate query/index variants
Not redirect
```

---

## 15. Implementation Checklist for Shared Solution Template

Update the shared solution-page template/data model so it supports:

```text
[ ] shortTitle separate from h1
[ ] Intent-led H1
[ ] Unique metaTitle
[ ] Unique metaDescription
[ ] Self canonical
[ ] Outcome bullets
[ ] Problem section
[ ] Who this is for
[ ] Common signs
[ ] What success looks like
[ ] What we build
[ ] Typical integrations
[ ] Implementation roadmap
[ ] Approach / principles section
[ ] Services involved
[ ] Related products conditional section
[ ] Selected work from case-study module
[ ] Related reading
[ ] FAQ with answers
[ ] Solution-specific CTA heading
[ ] Solution-specific CTA button label
[ ] Safer CTA trust text
[ ] Service schema
[ ] FAQPage schema
[ ] BreadcrumbList schema
[ ] Organization schema
```

---

## 16. Page Completion Checklist

Before marking each solution page complete:

```text
[ ] H1 has been updated
[ ] Meta title added and no duplicate brand text
[ ] Meta description added
[ ] Self-canonical confirmed
[ ] What success looks like section added
[ ] Approach section is not duplicate of roadmap
[ ] CTA heading is solution-specific
[ ] CTA button text is solution-specific
[ ] Trust text changed to safer version
[ ] Related products added only where relevant
[ ] Related services are correct
[ ] Related reading is relevant and live
[ ] FAQ answers exist
[ ] FAQ schema added
[ ] Service schema added
[ ] Breadcrumb schema added
[ ] Page included in sitemap-solutions.xml
```

---

## 17. Separate Task: Case Study / Selected Work Update

Do not block solution template work on case-study rewrite.

Handle this separately:

```text
1. Update case study data model with proof labels.
2. Add safer labels: Verified, Anonymized, Internal product, Representative scenario, Capability proof.
3. Remove or verify exact aggressive metrics.
4. Update selected work cards globally.
5. Make sure selected work cards on solution pages inherit the safer case-study data.
```

This should be done as a separate case-study/content module task.

---

## 18. Final Summary

The solution page structure is now mostly correct.

The remaining work is template/data polish:

```text
1. Intent-led H1s
2. Solution-specific CTA buttons
3. Safer CTA trust line
4. Non-duplicated approach/principles section
5. Conditional related product section
6. Metadata/canonical/schema confirmation
7. Sitemap confirmation
```

Selected Work proof safety should be handled separately through the case-study module.
