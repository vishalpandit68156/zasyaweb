# The services family against V4 — audit

**Date:** 2026-08-31 · **Scope:** the 21 URLs under `/services` — `/services`, 4 pillar pages and
17 service detail pages — measured against the V4 canvas at
`../Homepage recreation setup (1)/`.

This is the same audit `doc/v4-conformance.md` §3 ran for `solution-*` (closed 2026-08-31) and
`industry-*` (closed 2026-08-29). The `service-*` row in that table is the one still open, and this
document is what closes it.

---

## 0. The scoping fact, first

`doc/v4-conformance.md` §6b: **16 of the 17 `service-*` artboards are 3-section stubs** — hero, a
positioning line, three numbered tiles, ~6.4KB each. Only
`service-ai-workflow-automation.dc.html` (14 sections, 40KB) is a complete design.

The decision taken for this pass is that the one complete drawing **is** the service template, and
all 17 slugs conform to it. That is the same move the solutions pass made from
`solution-ai-business-automation.dc.html`. It is recorded here rather than assumed, because §6b's
warning — "'port V4 as designed' cannot be verified for the service detail template" — stops being
true only once someone decides which drawing stands in for the missing sixteen.

### The drawn order

`service-ai-workflow-automation.dc.html`, 14 `<section>` elements at lines 24, 44, 62, 92, 161, 180,
206, 252, 268, 284, 299, 311, 328, 344:

```
Hero·ink → Problems·tint → Deliverables+Stack·white → Mechanism·ink → Engagement·tint
→ WhereItFits·ink → Work·white → WhereThisShowsUp·tint → RelatedServices·white
→ Difference·ink → FAQ·tint → Sectors·white → FurtherReading·tint → CTA·accent
```

**The structural fact that governs everything below.** Strip the three mid-page ink bands and the
light bands alone read `white → tint → white → tint → white → tint → white → tint` — perfect §07
alternation. So **an ink band may be gated off without breaking the metre; a light band may not.**
That is what makes `mechanism` and the opposed-pair band safe as optional fields, and what makes
three slugs' missing `relatedCaseSlugs` / `relatedIndustrySlugs` a defect rather than a shrug.

---

## 1. Section order and the metre — **defect**

The service branch of `src/app/services/[slug]/page.tsx` (lines 250-504) renders **17 bands with one
dark band**, against 14 with three. Two drawn dark bands are missing entirely and the sequence
carries an alternation break.

⚠️ **Tone naming.** All three drawn mid-page dark bands are `background:var(--ink)`.
`.v3-section--deep` is `--ink`; `.v3-section--dark` is `--ink2` (`src/app/v3.css:443-444`). The code
uses `tone="dark"` for both of its dark bands, so even the one band that survives is the wrong ink.

| # | Drawn band · surface | Code today | Tone | Finding |
|---|---|---|---|---|
| 1 | Hero · ink | `page.tsx:256-268` | ✅ | no `note` slot filled; secondary reads `All services` where the drawing reads `See case studies`; still passes the deprecated `crumbs` prop (`Blocks.tsx:286-287`) |
| 2 | Problems · tint | `page.tsx:270-279` | ✅ | flat `<ul className="v3-prose">`; drawn is an `.8fr/1.2fr` split of numbered rows over hairlines (artboard 45-58) |
| 3 | Deliverables + Stack · white | `page.tsx:281-302` | ✅ | `.v3-twoup--even` with **two section `h2`s** — the exact construction §3 recorded as fixed for solutions. Stack renders as `TechTag` chips; drawn is a `<ul>` (artboard 76-80). The drawn "Built for these teams" footer strip (84-89) is a separate band in code, at 318-327 |
| 4 | **Mechanism · ink** | **absent** | — | §10's mandated service figure. See §5 |
| 5 | Engagement · tint | `page.tsx:306-316` | ✅ | cells render title only — `engagementProcess` carries no `body`, where solutions' `roadmap` does |
| 6 | **Where it fits · ink** | `page.tsx:389-396` | ❌ **white** | `principlesSection` is this band, on the wrong ground and missing both opposed lists |
| 7 | Work · white | `page.tsx:468-489` | ✅ | **out of order** — renders after FAQ and Industries |
| 8 | Where this shows up · tint | `page.tsx:398-416` | ✅ | body joins `sol.outcomes`; drawn is a sentence with `The solution →` |
| 9 | Related services · white | `page.tsx:418-433` | ✅ | mono `bodyCut`; drawn is prose with `DETAIL →` |
| 10 | Difference · ink | `page.tsx:435-447` | ❌ **dark (`--ink2`)** | wrong ink; `HairlineGrid` where the drawing is `data-g6 data-g6d` |
| 11 | FAQ · tint | `page.tsx:449-451` | ✅ | — |
| 12 | Sectors · white | `page.tsx:453-466` | ❌ **tint** | **the alternation break.** FAQ·tint → Industries·tint. `FAQSection` grew a `tone` prop for exactly this case (`FAQSection.tsx:31-41`); `industries/[slug]/page.tsx:298` passes it, `services/[slug]/page.tsx:450` does not |
| 13 | Further reading · tint | `page.tsx:491-500` | ✅ | `HairlineGrid` + `GridCellLink`; drawn is `[data-idx]` index rows (artboard 332-340), i.e. `IndexRow` (`Blocks.tsx:20`) |
| 14 | CTA · accent | `page.tsx:502` | ✅ | `heading` only — no body, labels or trust line, where solutions pass a 7-field `cta` object |

### Bands drawn nowhere

| Band | Code | Populated | Note |
|---|---|---|---|
| `projectTypes` — "Types of projects we take on." | 329-341 | 9/17 | no drawn home |
| `serviceSections` — "What we cover." | 343-356 | 10/17 | no drawn home |
| `aiTool` | 358-387 | **1/17** | no drawn home. ⚠️ It is the only mid-page `/contact` button on `/services/technical-seo` |
| `whoFor` — "Built for these teams." | 318-327 | 16/17 | **not** homeless — it is the Deliverables footer strip, drawn as part of band 3 |

§07 permits dropping, never reordering. The copy is kept in the data file under the same
"authored copy with no drawn home" comment `src/data/index.ts:582-601` uses for solutions.

**Arithmetic:** 17 − 3 drops − 1 merge + 1 new = 14.

### The pillar branch is a separate shape

`page.tsx:70-184`, 4 URLs: hero → `IndexRow` list → whoFor/promises → related solutions →
resources → CTA. **No artwork, no FAQ, no hero note, no `BreadcrumbList`.** `ServicePillar`
(`src/data/index.ts:2455`) has no `faq` and no `desc`. No artboard draws a pillar page at all, so
this is recorded rather than conformed.

### ⚠️ Three slugs will break the metre when conformed

Drawn bands 7 (Work) and 12 (Sectors) are **light** bands. `email-marketing-systems`,
`video-production` and `graphic-design` set neither `relatedCaseSlugs` nor `relatedIndustrySlugs`,
so on those three the conformed page runs `tint(5) → tint(8)` and `tint(11) → tint(13)` — two new
breaks in place of the one being fixed. These are slug references, not authored copy, and 14 of 17
already carry them. Populating the three is the metre-safe fix.

---

## 2. Typography — **defect**

### 2a. Nine hardcoded mono families that do not resolve

`next/font` emits **hashed** family names. That is why `--v3-mono` exists, and the comment at
`src/app/v3.css:56-58` says so explicitly. Every artwork component writes the literal instead, so
each one falls through to the system monospace:

```
src/components/v3/ServiceArtwork.tsx:84        src/components/v3/SolutionArtwork.tsx:117
src/components/v3/GrowthLoopArtwork.tsx:108    src/components/v3/GrowthLoopArtwork.tsx:150
src/components/v3/IndustryArtwork.tsx:81       src/components/v3/EcosystemArtwork.tsx:56
src/components/v3/FamilyArtwork.tsx:21         src/components/v3/CaseArtwork.tsx:122
src/components/v3/ProcessArtwork.tsx:28        src/components/v3/ProcessArtwork.tsx:96 (SVG attr)
```

**This is the visible font inconsistency.** It is not confined to services — it is every hero
artwork on the site, which is why the mono in the artwork does not match the mono in the eyebrow
three inches below it. All ten read `var(--v3-mono)`.

### 2b. Artwork scale drift

| Component | Base size | Label tracking |
|---|---|---|
| Service / Solution / GrowthLoop | 11 | `.2em` (Service) vs `.18em` (Solution), both at 10.5 |
| Industry / Ecosystem | 11.5 | — |
| Family / Process | `clamp()` | — |

### 2c. Service-vs-solution type divergence

| Slot | Solutions | Services |
|---|---|---|
| `SectionHeader` measures | `titleMaxCh` 26 / `ledeMaxCh` 62-70 on **10 headers** | **zero** — every h2 runs the full clamp at full measure |
| Deliverables heading | `.v3-pair-title` h3, clamp(18,2vw,22) | **two `SectionHeader` h2s**, clamp(27,3.5vw,45) |
| Grid-cell body | `bodyCut="prose"` → Roboto 14/24 | default `bodyCut="meta"` → **mono 11.5/20** at `page.tsx:402, 424, 462, 496` and pillar `164, 175` |
| Engagement cell | title + prose sentence | title only |
| Hero mono note | `.v3-hero-note` mono 11/21 | **not rendered** |
| List scale | one per kind | **two for the same kind** — `.v3-prose li` 15.5/28 and `.v3-outcard-list .v3-linelist` 14/22 (`page.tsx:321`) |

### 2d. `.v3-figure-cap` does not match its drawing

`src/app/v3.css:5168-5175` is mono 10.5, `.08em`, **uppercase**, `margin-top:18px`, no rule.
The drawing (artboard 157) is 11/20, `.05em`, **sentence case**, `padding-top:20px` over a
`1px solid var(--hair2)` top border, `max-width:70ch`.

### 2e. Contrast

The drawn "Below threshold" branch label is `rgba(255,255,255,.44)` (artboard 140) — below the 0.5
alpha floor §2d set and §3 applied to all seven artwork components. Raise on port.

### 2f. Doc defect

`doc/site-reference.md:29` still lists **"Archivo (display)"**. The V4 port replaced Archivo with
Inter — `src/app/layout.tsx:14-18` says so in a comment, and `--v3-display` resolves to
`var(--font-inter)` (`v3.css:59`). The doc is stale, and it is the reason "the fonts look
inconsistent" reads as a live question rather than a settled one.

---

## 3. SEO — **gap**

| Gap | Evidence |
|---|---|
| **Service titles double-suffix.** `title: service.seoTitle` goes through the root `template: '%s — Zasya Solutions'` (`layout.tsx:33`); solutions use `title: { absolute: … }` and render bare | `services/[slug]/page.tsx:38-54` vs `solutions/[slug]/page.tsx:26-36` |
| Service `Service` JSON-LD **inlines** its provider instead of `@id`-joining the root `Organization`, and carries no `alternateName`, `category`, `areaServed` or `hasOfferCatalog` | `page.tsx:219-226` vs `solutions/[slug]/page.tsx:120-142` |
| Pillar pages emit **no `BreadcrumbList`** and **no `FAQPage`** | `page.tsx:79-86` |
| Neither `/services` nor `/solutions` emits `ItemList` / `CollectionPage` | `services/page.tsx:38`, `solutions/page.tsx:30` |
| Sitemap gives the 4 pillar URLs the **same 0.8** as the 17 leaf services — one regex, one segment deep, matches both | `next-sitemap.config.js:87-95` |
| No `autoLastmod` → every URL ships without `lastmod` | `next-sitemap.config.js` |
| `generateMetadata` returns `{}` on a miss rather than 404 metadata | `page.tsx:56` |
| Neither index page calls `socialMeta()`, so both inherit the root OG card | `services/page.tsx:38`, `solutions/page.tsx:30` |

### What the numbers say about the cost

From `../zasyasolutions.com-Performance-on-Search-2026-08-28/` (Web, last 3 months):

- `/services` — **0 clicks**, 147 impressions, position **12.85**.
- Every commercial page combined — **7 clicks**. 64 of 132 indexed pages are `/resources/blog/*`.
- The highest-impression zero-click queries are service-shaped and off-positioning:
  `devops as a service` 2,823 impressions at position 54.4 · `schema markup implementation` 690 at
  63.4 · `cloud migration` 521 at 78.9 · `cloud migration as a service` 415 at 79.2.

Position 54-79 on service-intent queries is not a metadata problem alone, but a service page with a
thinner entity graph than its sibling solution page is not helping.

---

## 4. GEO — **gap**

- ~~**`/llms.txt` omits all 17 service detail pages.**~~ **Closed.** `src/app/llms.txt/route.ts`
  now maps `SERVICE_PILLARS` and nests each pillar's services beneath it, indented one level, so all
  four practices and all 17 leaf services are named with their own URL and `shortDescription`. The
  indentation is what states the grouping; verify with `curl -s localhost:3000/llms.txt` after any
  change to `SERVICES`, since the file is generated and a new service appears in it automatically.
- **FAQ coverage.** All 17 services carry `faq`, so `FAQPage` emits. But no **pillar** page does
  (`ServicePillar` has no `faq` field), and `/services/email-marketing-systems` carries only 2
  disclosure rows against §06's "three to five per page".
- **No `ItemList` on `/services`.** A generative engine reading the index gets 21 links and no
  machine-readable statement of what the collection is.
- The claims-register line already in `llms.txt` — *"Where a number is not sourced, it is omitted
  rather than estimated"* — is the right posture and should survive this pass untouched.

---

## 5. Content — **gap**

### 5a. Fields solutions have and services do not

| Solution field | Service equivalent |
|---|---|
| `heroNote` (required, 9/9) | **none** — no service hero renders a note |
| `roadmap[].body` (9/9) | `engagementProcess` has `phase` + `title` only |
| `cta` — 7 fields (9/9) | `heroCTA` string only |
| `scope[6]` (required) | drawn as `Mechanism` on the service side instead — **also absent** |
| index-card `promise` / `outcomes` / `layers` | none; `/services` cards carry a one-liner |

### 5b. The §10 figure is already built and wired to nothing

`Figure` in `src/components/v3/Figures.tsx:63-95` implements §10's *"a service page gets a pipeline
with a decision gate"*, is exported from `src/components/v3/index.ts:21`, and is used by **zero
pages**. Its CSS is fully ported too: `[data-node]`, `[data-node="gate"]`, `[data-node="end"]`,
`[data-nk/nt/nd]` (`v3.css:5109-5140`), `.zline` / `.zlinev` (`5095-5108`) with the reduced-motion
opt-out (`5219-5220`), and `[data-r="mechrow"]` folding 4→2→1 (`6104`, `6201`).

It cannot render the drawn band as shaped — the drawing forks (4 nodes → gate → two parallel
branches → one sink), and `Figure` is a flat row. It also derives its kicker from array position
(`Figures.tsx:81`), which cannot produce the drawn `05a` / `05b` / `06`. What is missing is a fork,
not a component.

Missing CSS for the fork: a base rule for `[data-r="flowgap"]` (only the ≤1080 override exists at
`v3.css:6108`); the `[data-r2="flowgap"]` half of `chassis.css:80`, which was never ported; and
rules for the fork row, join row, branch column and branch label.

### 5c. Two more dead classes

- **`.v3-pair-note`** (`v3.css:2548-2552`) has **zero consumers**. It was added in the solutions
  pass for the drawn pairgrid note and never wired. Its drawn home is the service Deliverables
  in-cell note (artboard 81).
- The **"Built for these teams" strip** needs one new rule. It is a *sibling* of `.v3-pairgrid`,
  not a child — `> *` at `v3.css:2538` would give it card padding and a white ground.

### 5d. What the product content can legitimately supply

`Products Doc/*.md` Part 1 carries a sanctioned proof device per product — the *"What this proves
about Zasya"* line. `hrmreports.md:55-56` is the strongest of them, and it is a **capability**
sentence with no numbers in it, which is exactly why it is usable.

⚠️ Two constraints on that source, both from the docs themselves:
- `content-map.md`: **never name the internal tool publicly** — "our internal delivery tool", not
  HRM Insights. `hrmreports.md` also flags it as *"internal agency-ops tool — not a public SaaS"*.
- It contains **no client metrics, no outcome numbers, no testimonials**. Not one result claim. So
  it can support "we run production AI batch pipelines and governance reporting on our own
  delivery" and can never support a figure.

The richer engineering framing lives at
`../../hrmreports/scripts/product-content/03-hrm-insights.md`, which is the current source of
record for all product content.

---

## 6. Claims-register review of the drawn copy

`AGENTS.md`: *"No invented metrics… every number on a public page traces to a row in the claims
register."* The drawing predates that check. **Do not port:**

| Artboard line | String | Why |
|---|---|---|
| 132 | `Above threshold · ~80% of volume` | an outcome claim about our own deployed systems. Not the 80/20 *idiom* §5e permits — that describes which exceptions follow a pattern; this quantifies deflection we achieved. No register row |
| 398 | `Volume is high enough that a 70% deflection rate pays for the build` | same class of claim, and it would ship into the new `fits` list |
| 39 | `We refuse this work more often than we sell it.` | a comparative frequency claim about our own sales record. This is the string that would become `heroNote` |
| 81 | `Model choice is a decision we revisit quarterly.` | an unsourced cadence commitment about internal practice |
| 49 | `Five failure modes, in the order they usually show up.` | coupled to `problems.length`, which runs 4-6 across the 17 (`ai-workflow-automation` has **6**) — self-falsifying on 16 of 17 slugs |
| 210 | `Two workflows in production.` | coupled to `relatedCaseSlugs.length` — 0, 1 or 2 by slug |
| 315 | `These three are where we have already built it.` | coupled to `relatedIndustrySlugs.length` — 0 or 3 |
| 388-391 | `Weeks 2–3` / `Weeks 4–6` | **narrower** than the data's open-ended `Weeks 3–N`. §3 made the same call for solutions: a week count is a claim about delivery time. Take the data's |
| 392 | the `[25,50,75,100]%` progress bar | draws a proportional completion claim the code has no equivalent for. Do not introduce it |
| 436-446 | six literal `PLACEHOLDER —` strings in the Work band | the drawing is explicitly unfinished there. `CASE_STUDIES` also has no image field, so the drawn screenshot has no source |

**Copy drift against the data**, same band:
- artboard 246 drops "a proactive" from `TESTIMONIALS` T002 (`src/data/index.ts:8782-8783`).
- artboard 247 attributes it to `Upwork client feedback, AI workflow engagement`; the record's
  `source` is `Upwork client feedback` (`index.ts:8784`).

Per `AGENTS.md:66` — *"Port the layout; take every word from `src/data/index.ts`"* — the data wins
both.

**Safe to carry:** `30 min · free · no commitment` (already the shipped `CtaBlock` defaults),
read times sourced from `a.read`, and the `01 · intake … 06` sequence numerals.

---

## 7. What is already correct

- Fonts are correctly tokenised at the CSS layer — `--v3-display` / `--v3-sans` / `--v3-mono`
  (`v3.css:59-61`) over `next/font` variables (`layout.tsx:17-19`). No Tailwind config exists and
  no `@tailwind` directive is present, so nothing competes with them. The defect in §2a is nine
  components bypassing a system that is itself sound.
- All 17 services carry `faq`, `problems`, `engagementProcess`, `whyZasya`, `relatedServiceSlugs`,
  `relatedInsightSlugs`, `relatedSolutionSlugs`, `h1` and `shortDescription`.
- Breadcrumbs are global and correct (`layout.tsx:171`, labels from `src/lib/crumbs.ts:81-82`).
- `FooterCtaGate` already suppresses the footer CTA on service detail pages.
- The bidirectional service↔solution link pairs are deliberate and recorded
  (`src/data/index.ts:711-752`).
- The mechanism CSS, `Figure`, and `FAQSection`'s `tone` prop are all built. Most of this pass is
  wiring, not authoring.

---

## How to reproduce

```bash
node scripts/artboard-diff.mjs sections    # then eyebrows, h2, cards, hooks
BASE=http://localhost:3000 node scripts/measure.mjs   # Node >= 22
node scripts/check-guides.mjs
```

Search Console evidence: `../zasyasolutions.com-Performance-on-Search-2026-08-28/`.

---

## 8. Closure — 2026-08-31

Everything in §1–§5 above is fixed unless noted. The per-change table lives in
`doc/v4-conformance.md` §3 under "`service-*` — closed 2026-08-31"; this is the summary.

| § | Finding | State |
|---|---|---|
| 1 | 17 bands against a drawn 14; `tint → tint` at FAQ → Industries; `dark` where the drawing is `ink`; Work band out of order | **fixed** — all 21 URLs verified on the metre in the built HTML, 0 breaks |
| 1 | pillar pages ran `ink → white` | **fixed** |
| 2a | nine artwork components hardcoding a mono family `next/font` had hashed away | **fixed** — all ten sites now read `var(--v3-mono)` |
| 2b | artwork base size 11 vs 11.5; label tracking `.2em` vs `.18em` | **fixed** — normalised to the conformed Solution artwork |
| 2c | no `titleMaxCh`/`ledeMaxCh`; mono `bodyCut` on sentence bodies; two h2s inside a card; two list scales | **fixed** |
| 2d | `.v3-figure-cap` uppercase micro-label where the drawing is a sentence over a rule | **fixed** |
| 2e | branch label under the 0.5 alpha floor | **fixed on port** — never shipped at `.44` |
| 2f | `site-reference.md:29` still said "Archivo (display)" | **fixed**, with the reason the literal must never be written in a component |
| 3 | service titles double-suffixed through the root template | **fixed** — `title: { absolute }` |
| 3 | `Service` schema inlining its provider, no `category` / `areaServed` / `hasOfferCatalog` | **fixed** — `@id`-joined |
| 3 | pillars emitting no `BreadcrumbList` | **fixed** (pillars also gained `hasOfferCatalog` over their services) |
| 3 | no `ItemList` on either index | **fixed** — `CollectionPage` + `ItemList` on `/services` and `/solutions` |
| 3 | pillars and leaf services at identical sitemap priority | **fixed** — pillars 0.85, leaves 0.8 |
| 3 | `generateMetadata` returning `{}` on a miss | **fixed** |
| 4 | the 17 service pages absent from `llms.txt` | **fixed** — all 17 listed, nested under their practice |
| 5 | no `heroNote`, no engagement `body`, no `cta`, no figure | **fixed** — 17 hero notes, 68 engagement sentences, 17 CTA objects, 7 `fits`/`refuses` pairs, 2 mechanisms |
| 6 | ten strings in the drawing that no register row supports | **not ported.** The two proportions, the sales-record claim, the quarterly-cadence line, the three array-length counts, the narrowed week ranges and the progress bar are all absent from the shipped pages |

### Open, deliberately

- **`autoLastmod` stays off.** Stamping every URL with build time tells a crawler all 163 pages
  changed on any deploy. The transform already reads the flag, so turning it on is one word — but it
  wants a real per-page date beside it, not instead of one.
- **`relatedCaseSlugs` / `relatedIndustrySlugs` are still empty on `video-production` and
  `graphic-design`.** No case study covers either. `content-map.md` — "empty beats a weak pairing" —
  so the metre was fixed in the renderer rather than by inventing pairings. Both pages render ten
  bands instead of twelve and alternate correctly.
- **`mechanism` is set on two services.** §10 allows one figure per page and requires that it describe
  a mechanism we have actually built, so it is authored per service rather than templated.
- **Sixteen `service-*` artboards are still three-section stubs.** Adopting the one complete drawing
  is a decision, recorded in `doc/v4-conformance.md` §3, not a measurement.
- **`scripts/measure.mjs` was not run** — it drives headless Chrome, which would not start in this
  environment. The runtime pass (overflow, tap targets, sub-10.5px text, contrast, orphan stretch)
  still needs a run before this is called finished. `scripts/check-guides.mjs` passes.
