# Content map — which page needs which writing, and why

Companion to `site-reference.md`. That file says what the site *is*; this one says what the
content has to *do*, page by page, and what is missing.

Written 2026-08-28, from the GSC audit and the live data — not from intuition. Regenerate the
coverage tables from `src/data/index.ts` rather than editing them by hand when they drift.

---

## Why this file exists

Search sends this site almost nothing except its own name. Over the three months to
2026-08-26: **359 clicks, 96% of them branded**, and **8 non-brand clicks** in total. The 26
commercial pages drew 7 clicks between them; the blog drew 85% of all impressions and converted
none of it.

The corpus is now 24 articles — 13 written for the current positioning, 11 legacy posts that
still earn clicks. The retired 65 are in `src/data/retiredPosts.ts`.

Two articles carry the site's entire non-brand search performance:

| Article | Clicks/qtr | Position |
|---|---:|---:|
| `what-is-ziptie-ai-search-analytics` | 22 | 7.8 |
| `what-is-nativephp-a-detailed-guide-for-beginners-and-developers` | 21 | 12.1 |

Until 2026-08-28 **neither rendered a route into a service**. Both now do. That is the shape of
the problem this file exists to prevent: writing that ranks and sells nothing.

---

## The rule for pairing an article to a page

A page links reading that answers **the objection a buyer has while on that page** — not the
newest thing published, and not the most loosely related.

- `/services/technical-seo` links the AI-search article because a buyer there is asking *"can
  they actually measure this?"*
- `/services/ui-ux-design` links the UX-law posts because a buyer there is asking *"is this
  taste, or method?"*
- An article with no honest home stays unlinked, and the page stays empty. **Empty beats a weak
  pairing** — a page that recommends something irrelevant teaches the reader to ignore its
  recommendations.

Mechanically: `relatedInsightSlugs` on the record, resolved through `insightsBySlug()`
(`src/lib/insights.ts`) so WordPress articles are linkable too, and the reverse direction via
`INSIGHT_TARGETS` (`src/data/index.ts`), which gives every article an "Apply this thinking"
destination — a solution where one fits, a service otherwise.

---

## Coverage today

**All 30 commercial pages carry related reading**, every article is linked from at least one page,
and no declared slug fails to resolve. Verified by `node scripts/check-guides.mjs`, which is the
gate rather than this table — regenerate the table from `src/data/index.ts` when it drifts.

> **Correction, 2026-08-28.** An earlier version of this file said "31 pages, one gap:
> `/solutions/dialoncloud`". There is no such page. `dialoncloud` is a nested `productProof.slug`
> inside the email-marketing-automation solution, and a slug-grep that did not distinguish
> top-level records from nested ones invented the gap. There are 30 pages. The checker now parses
> records by their top-level brace for exactly this reason.

### Service pillars

| Page | Supporting articles |
|---|---|
| `/services/ai-automation/` | `ai-automation-guide`, `ai-workflows`, `rag-vs-fine-tuning`, `ai-coding-agents-in-an-existing-codebase` |
| `/services/cloud-devops-reliability/` | `migration-strategies`, `legacy-system-risks`, `logistics-tech-modernization` |
| `/services/core-engineering/` | `mvp-engineering-guide`, `ci-cd-pipelines`, `what-is-nativephp-a-detailed-guide-for-beginners-and-developers` |
| `/services/growth-engineering-creative/` | `conversion-optimization`, `klaviyo-email-strategy`, `a-step-by-step-guide-to-implementing-schema-markup` |

### Services

| Page | Supporting articles |
|---|---|
| `/services/ai-workflow-automation/` | `ai-automation-guide`, `rag-vs-fine-tuning`, `ai-coding-agents-in-an-existing-codebase` |
| `/services/api-integrations/` | `logistics-tech-modernization` |
| `/services/application-modernization/` | `legacy-system-risks`, `migration-strategies` |
| `/services/business-process-automation/` | `ai-automation-guide` |
| `/services/custom-software-development/` | `mvp-engineering-guide`, `what-to-require-from-a-backend-team` |
| `/services/devops-cloud/` | `ci-cd-pipelines`, `deployment-strategies` |
| `/services/email-marketing-systems/` | `klaviyo-email-strategy` |
| `/services/graphic-design/` | `icon-system-design-guide` |
| `/services/internal-tools/` | `ecommerce-automation-playbook` |
| `/services/mobile-app-development/` | `mvp-engineering-guide` |
| `/services/paid-ads-campaign-management/` | `conversion-optimization` |
| `/services/performance-optimization/` | `ci-cd-pipelines` |
| `/services/rag-knowledge-systems/` | `rag-vs-fine-tuning`, `ai-automation-guide` |
| `/services/technical-seo/` | `what-is-ziptie-ai-search-analytics`, `a-step-by-step-guide-to-implementing-schema-markup`, `ai-automation-guide` |
| `/services/ui-ux-design/` | `ultimate-guide-to-understanding-the-goal-gradient-effect`, `what-is-the-aesthetics-usability-effect`, `the-doherty-threshold-to-improve-performance-laws-of-ux`, `the-significance-of-the-4-cs-in-ux-design`, `how-anecdotes-and-stories-illustrate-the-importance-of-user-experience-design`, `mvp-engineering-guide` |
| `/services/video-production/` | `how-to-create-an-app-video-creating-app` |
| `/services/web-development/` | `what-is-nativephp-a-detailed-guide-for-beginners-and-developers`, `9-practical-tools-to-speed-up-and-simplify-web-development`, `why-do-developers-need-vpn-and-how-can-it-help-with-web-development`, `mvp-engineering-guide`, `laravel-security-practical-rules` |

### Solutions

| Page | Supporting articles |
|---|---|
| `/solutions/ai-business-automation/` | `rag-vs-fine-tuning`, `ai-workflows` |
| `/solutions/application-modernization/` | `legacy-system-risks`, `migration-strategies` |
| `/solutions/crm-lead-automation/` | `automation-flows` |
| `/solutions/ecommerce-operations-automation/` | `automation-flows`, `conversion-optimization` |
| `/solutions/email-marketing-automation/` | `automation-flows`, `email-deliverability-before-volume` |
| `/solutions/internal-tools-dashboards/` | `ci-cd-pipelines` |
| `/solutions/logistics-system-modernization/` | `ci-cd-pipelines` |
| `/solutions/mvp-to-platform/` | `ci-cd-pipelines`, `ai-workflows` |
| `/solutions/workflow-automation/` | `ci-cd-pipelines` |

---

## Gaps — what to write next

**No page is without supporting reading.** Both named gaps are closed: `/services/graphic-design`
by `icon-system-design-guide`, and the `/solutions/dialoncloud` "gap" did not exist (see the
correction above).

What remains is not a coverage gap but a demand one. The positioning still has almost no organic
footprint: queries about AI, automation, workflows, RAG and MVPs drew 1,611 impressions last
quarter, and every click among them went to an article about somebody else's tool. Five guides now
exist to compete for that; none of them has been indexed on a live domain yet.

One pattern is proven and repeatable: the Ziptie review reached position 2–4 within weeks on a
*"what is X / why choose X / X vs Y"* explainer about a third-party tool. Aim that shape at tools
genuinely in the delivery stack.

**Creative depth belongs on Zasya Media, not here.** Graphic design and video are a separate
property's proposition. The main site keeps enough to prove the capability exists and to convert a
buyer who lands on those service pages — one strong guide each is the ceiling, not the floor.

## Guides — the second authoring path

Two sources, on purpose:

- **WordPress** (`cms.zasyasolutions.com`) is the blog. It is already a CMS with a feed, a cache, a
  sitemap and a revalidate webhook, and non-engineers can publish to it without a deploy.
- **The repo** is where long technical guides live, as local `INSIGHTS` entries with
  `kind: "guide"`. They are written from the internal knowledge base, and the pull request is the
  redaction review — a gate that discipline alone does not provide.

`insightType()` reads an explicit `kind` and falls back to the old source rule, so provenance no
longer decides format: a 20,000-word guide written in the repo is no longer labelled an
"Engineering note" for the sole reason that it did not come from WordPress. `/insights` grows a
"Guides" chip that filters on type — a second axis, deliberately not a category, because a guide
about Laravel security genuinely *is* web development and forcing format into the topic taxonomy
would mislabel every one of them.

### The five guides

| Guide | Source doc | Target | Audience |
|---|---|---|---|
| `icon-system-design-guide` | Vector Graphics & Icon Pack Illustration | `/services/graphic-design` | Whoever briefs an icon system |
| `ai-coding-agents-in-an-existing-codebase` | AI-Assisted Engineering (id **267**) | `/services/ai-automation`, `/services/ai-workflow-automation` | Engineering leads adopting agents |
| `what-to-require-from-a-backend-team` | Backend Security Guidelines | `/services/custom-software-development` | Whoever signs off the build |
| `laravel-security-practical-rules` | Laravel Security — Practical Guide | `/services/web-development` | Developers |
| `email-deliverability-before-volume` | Deliverability and domains + The send gate | `/solutions/email-marketing-automation` | Whoever owns outbound |

**The two security guides are deliberately split by audience, not by topic.** Their source
documents overlap heavily, and publishing both wholesale would have put two near-identical pages in
competition for the same queries. One is a buyer's question list with no code; the other is a
developer's checklist. Each names its audience in its first paragraph and links the other. If a
future edit blurs that line, they start cannibalising and both lose.

**The AI guidelines existed twice in the knowledge base** — 266 and 267. 267 is the real one: 86
headings, structured, edited later. 266 is an older flat paste with no headings at all. It should
be archived so this cannot be got wrong again.

### A note on register

The language guardrail below forbids naming vendors and libraries — that rule is about *marketing
copy*, where a product name is jargon standing in for a benefit. A technical guide written for
developers is a different register: `laravel-security-practical-rules` names the framework in its
title because that is what the reader is searching for, and a guide that refused to name what it is
about would be useless. The rule that still applies in both registers: never name an internal tool,
and never name a client without separate permission.

### Moving a doc out of the knowledge base

    (in hrmreports)      node scripts/export-doc.mjs <id> > /tmp/doc-<id>.json
    (in zasya-website)   node scripts/import-doc.mjs /tmp/doc-<id>.json

The export owns the database credentials; the website repo never gains a driver it must not use at
runtime. The import converts the Tiptap JSON into `InsightSection[]` — a structural mapping, since
the editor already recorded what is a heading and what is a list — writes the draft to a scratch
path, and runs the redaction scan.

**The scan reports; it never cleans.** Nothing is stripped automatically, every hit is printed with
its line, and the exit code is non-zero while any finding stands, so it cannot be piped into
something that commits. A scrubber would buy trust it cannot earn: the miss you do not see is the
one that publishes.

It checks for named clients (space-insensitively — the register spells one client `MySpaCover`
while the source doc writes "My Spa Cover", and an exact match passed it silently), brand-shaped
names we hold no record of, emails, internal hosts and tools, credential-shaped strings, non-public
links, and bare figures. **A clean scan is not clearance.** It checks patterns, not judgement.

## Guardrails

These are not style preferences. Each exists because it was got wrong once.

### From the claims register

- **No public number without a source.** The same case study was once quoted at 75% and 76% two
  days apart; neither had a source, so neither could be defended. *"If you cannot say where a
  figure came from, it is not a figure — it is a memory."*
- **Empty beats fake.** A section with no number is honest. A section with an unsourced number
  is a liability that reads as confidence.
- **Naming a client is a separate permission from quoting the work.** Permission to describe a
  project is not permission to name who it was for.

### Language

- No model IDs, vendor names or library names in public copy. "We use AI to…", not the product.
- Never name an internal tool publicly — "our internal delivery tool", not its name. The one
  sanctioned exception is the SEO tool already branded on `/services/technical-seo`.
- Explain the outcome, not the pipeline.

### Standing honesty flags

- **DialonCloud and Smriti have no AI.** Never imply otherwise — relevant to the gap above.
- **iamVector** uses AI to enrich icons for keyword search. It is an icon library, **not** a
  vector database; the name invites the error.

---

## Source material — the internal docs knowledge base

The internal delivery tool holds 120 published docs (`status = 'published'`; two more are archived). Most are client project records and are
**not** publishable. A candidate has to teach something a buyer cares about *and* survive
redaction — if the value is the internal detail, there is no article in it.

Hard exclusions: client names, employee data, credentials, internal metrics, infrastructure
specifics, and the name of the internal tool itself.

### Shortlist

| Source doc | Target page | Fills | Redaction needed |
|---|---|---|---|
| AI-Assisted Engineering — Guidelines & Best Practices (~24k) | `/services/ai-automation/`, `/services/ai-workflow-automation/` | The positioning gap. Strongest candidate | Low — written framework- and vendor-agnostic on purpose. Duplicated in the KB; reconcile the two before drafting |
| Backend Security — Engineering Guidelines (~45k) | `/services/web-development/`, `/services/custom-software-development/` | Engineering credibility | Low. Too long for one article — split into 2–3 |
| Laravel Security — Practical Guide (~21k) | `/services/web-development/` | Same, narrower | Low |
| Vector Graphics & Icon Pack Illustration (~10k) | `/services/graphic-design/` | **The graphic-design gap directly** | Low — no client names in the doc |
| Product Design & Print Illustration (~10k) | **Zasya Media**, not here | Creative depth belongs on that property | Low |
| Video Editing Expertise (~8k) | `/services/video-production/` | Deepens a thin page | **High** — names clients and channels, and carries a portfolio link. Describe the work, not who it was for |

Each entry is a *candidate*, not an approval. Drafts go through the guardrails above and need a
human sign-off before they ship: these are internal company documents, and the decision to make
any of them public is not an engineering one.

---

## Where the mosaic comes from

`/insights` sorts newest-first, but the three mosaic slots are curated in `FEATURED_INSIGHTS`
(`src/data/index.ts`) — the flagship AI guide, the best-performing article, and a wedge industry.
It used to be `slice(0, 3)`, which made the most valuable space on the page a publishing
accident. A slug that stops resolving is skipped and the newest remaining article fills in, so
retiring a post costs a slot and never the section.
