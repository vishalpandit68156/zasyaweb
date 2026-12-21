# The case-studies family against V4 — audit

**Date:** 2026-08-31 · **Scope:** the 12 URLs under `/case-studies` — 1 index and **11** detail
pages — measured against the V4 canvas and BrandGuidelines.

This is the third and last detail family to be audited. `solution-*` closed 2026-08-31,
`industry-*` 2026-08-29, `service-*` 2026-08-31 (`doc/services-audit.md`).

---

## 0. The scoping problem, and the thing that solves it

`doc/v4-conformance.md:501` records all `case-*` artboards as 3-section stubs. Confirmed: **every one
is exactly 68 lines**, and its third section is a band that says so in its own words —

> **Draft · needs client sign-off.** This page is structural. The full narrative — problem,
> ecosystem, what changed — needs the client's permission to name them and the numbers we are allowed
> to quote. Until then it stays honest and short rather than padded with metrics nobody verified.

So V4 draws nothing to conform to. **But a complete case-study design does exist, and none of the
docs record it:**

`Zasya Solutions Website Direction/V2/case-studies/logistics-automation-system.dc.html` — **425
lines, eleven content sections**, carrying the real Trend Transport story. V3 shipped **no** case
detail page at all (`CaseStudyReference.tsx:30` says so), so the design died between V2 and V3 and
was never recovered. The other five V2 case files are a generic 6-section template carrying invented
narratives ("DTC fashion brand", "a fintech") and are not a content source.

**The decisive evidence that this is the right drawing: the data was authored for it.**

| V2 section | Field | Populated | Read by any case page today |
|---|---|---|---|
| §7 Capability chips | `systemHighlights` | 11/11, 9–21 items | **No** — only the wedge page reads it |
| §9 Services involved | `servicesInvolved` | 11/11, 2–8 slugs | **No — nothing reads it** |
| §10 Where this connects | `relatedSolutions` | 11/11, 1–5 slugs | **No — nothing reads it** |
| §1 Hero meta strip | `team`, `duration` | 11/11 | `duration` once, `team` **never** |

Three fields populated on every study, mapping one-to-one onto three drawn sections, read by nothing.
The content has been sitting in the spine waiting for the drawing to come back.

**Decision taken:** adopt the V2 eleven-section structure, rendered in the V4 chassis. V2's styling
does not come with it — it is Oxanium, 14px radii and rounded pill chips, all of which V4 retired.

---

## 1. Section order and the metre — **better than the other families were**

The alternation is **already computed**. `CaseStudyReference.tsx:162` and `:174` flip their tone
around the quote gate, so both shapes alternate correctly:

- 9 studies without an approved quote: `tint → light → tint → light → tint → light → dark → accent` ✔
- 2 studies with one: `tint → light → tint → light → dark → light → tint → dark → accent` ✔

**No `tint → tint` break exists.** Two latent conditions, neither triggered: an empty `metrics` would
put the page on `ink → light` where every drawn detail template runs `ink → tint`, and the
`relatedCaseSlugs` fallback at `[slug]/page.tsx:26` makes the closing band undroppable.

That is the good news. The defect is not the metre — it is that the page renders **nine bands that
match no drawing**, and omits nine that one does.

---

## 2. Dead weight — 9 of 31 fields render nowhere

| Field | Why it is dead | Fate |
|---|---|---|
| `servicesInvolved` | no renderer | **resurrect** — drawn §9 |
| `relatedSolutions` | no renderer | **resurrect** — drawn §10 |
| `systemHighlights` | only the wedge page | **resurrect** — drawn §7 |
| `team` | never rendered | **resurrect** — drawn hero meta strip |
| `cta` (7 fields) | detail page hardcodes `CtaBlock` at `[slug]/page.tsx:35-36` | **resurrect** |
| `heroCTA` | never rendered | fallback for `cta.heading` |
| `year` | never rendered | leave — `duration` is the honest span |
| `impactLabel` | never rendered, 8/11 set | leave, label as homeless |
| `solution` | short form of `approach`, never rendered | leave, label as homeless |
| `outcome` | **correctly** dead — internal long form, not for publication | keep dead, keep the rule |

---

## 3. Same defect classes the services pass fixed

| Defect | Evidence |
|---|---|
| **Titles double-suffix.** `seoTitle` already ends `\| Zasya Solutions`; passed as a bare string it goes through the root `template: '%s — Zasya Solutions'` → *"…Case Study \| Zasya Solutions — Zasya Solutions"* | `[slug]/page.tsx:17-19` |
| `generateMetadata` returns `{}` on a miss | `:16` |
| `Article` JSON-LD **inlines** author and publisher instead of `@id`-joining the root Organization | `:27` vs `layout.tsx:74` |
| No `BreadcrumbList` — the global `Breadcrumbs` is markup only | vs `solutions/[slug]:159` |
| No `VideoObject` on `trend-transport` despite `hasVideo: true` | vs `solutions/[slug]:138` |
| No `ItemList` / `CollectionPage` on the index | `case-studies/page.tsx` |
| Index and leaf share sitemap priority **0.8 / 0.8** | `next-sitemap.config.js:98,112` |
| Deprecated `crumbs` prop still passed | `CaseStudyReference.tsx:83` |
| Four `SectionHeader`s carry no `titleMaxCh` | `:123, :132, :141, :164` |
| No `h1MaxCh`, though every `case-*` artboard draws the h1 at 26ch | `:79-104` |

**A fourth hand-rolled case card.** `CaseStudyReference.tsx:191-197` renders `.v3-case` longhand with
`item.title` (the long form) instead of `shortTitle`, no chips and no `READ THE BUILD →` foot, while
the index, solutions, services and industries all use `CaseCard`. `doc/v4-conformance.md:356-360`
records that `CaseCard` was extracted precisely to kill these duplicates — *"four copies of a card is
four chances for the next one to drift."*

**`CaseStudyCard`** (`:215-228`) is exported with **zero importers**, flagged as dead in its own
docblock and in `AGENTS.md:158`.

---

## 4. Imagery — the half of §10 that is missing

BrandGuidelines §10:821, for a case study: *"No figure. Real screenshots of the delivered system,
plus the metric band. The work speaks."* And §10:800-806 ranks **a screenshot of the real system as
first choice**, a labelled placeholder **last**.

**`CaseStudy` has no image field at all.** Meanwhile four real product screenshots sit in
`public/assets/shots/` — `shot-deskchime-dashboard.png`, `shot-dialoncloud-dashboard.webp`,
`shot-folioripple-home.png`, `shot-iamvector-home.png` — used by no case page. Four of the ten V4
stubs already reference their canvas equivalents.

Coverage is exactly the split the draft notice names: real screenshots exist for the **four
own-product** studies; the **six client** studies have none.

⚠️ **§10 and §11 do not conflict about the hero artwork**, though it reads that way. §10 bans a
**mechanism figure in the body**; §11:767 defines composition **06 · Case studies · "State change"**
as this family's page artwork — *"it claims only that something moved — the metrics on the page do the
quantifying."* `CaseArtwork` is that composition and keeps its place. Its 10 variants
(`CaseArtwork.tsx:83-94`) are the only fully-complete part of V4's case-study design.

---

## 5. Metrics — no change needed, and why

§05:892-895 says *"Two metrics per card, never one and never three."* That is a rule about the
**proof card**. The **detail band** is drawn three-up: V2 `:233-239` renders Centralized / Automated /
Real-time, each with a caption — which is exactly what `CaseStudyReference.tsx:111-117` already
renders. **No conflict, no change.**

`CaseCard` stays metric-free: the 2026-08-29 removal was deliberate and is recorded in its own
docblock (`CaseCard.tsx:19-38`).

Standing: real numbers in `metrics` on **1 of 12** — `gojiberry-klaviyo-automation` (`$14K+`,
`45–55%`, `76%`) and `agency-production-partnership` (`11`, `4 months`, `0`). The other nine are
state words, by design, because the register clears no figures for those clients.

---

## 6. Proof gates

| Gate | Passing |
|---|---|
| `testimonialId` → quote band renders | **2 of 12** — `trend-transport` (T031), `id-assist` (T001) |
| Quote written but suppressed | **8** — and 6 of those are attributed to *"Zasya, on building X"*, i.e. our own voice. They would not be testimonials even if approved |
| No quote at all | **1** — `agency-production-partnership`, deliberately (`src/data/index.ts:6565-6590`) |
| `hasVideo` | **1** — `trend-transport` |
| `LogoStrip` renders | **0** — no case surface even mounts it |
| `CASE_PHOTOS` cleared | **0 of 3** — all still `PLACEHOLDER_CREDIT`, which **hard-fails the build** when `NEXT_PUBLIC_ALLOW_INDEXING=true` |

The three template rules at `CaseStudyReference.tsx:38-56` — the quote gate, `safeOutcomes` never
`outcome`, and no number outside `metrics` — are correct and survive this pass unchanged.

---

## 7. Internal linking

⚠️ **Correction.** An earlier draft of this section called
`iamvector-design-asset-platform` a true orphan with zero inbound links. That was wrong: it missed
`Product.worksIn`, which carries typed cross-references (`solution:` / `service:` / `case:` / `path:`)
resolved by `worksInLinks()` at `src/app/products/page.tsx:69-92`. **All four "Zasya Products" case
studies are linked from `/products`** — `src/data/index.ts:6839, 6958, 7076, 7208`. No case study is
an orphan.

The real gap is narrower and still worth closing: `worksIn` is resolved **only on the `/products`
index**. The four product *detail* pages — the pages that describe the software each of those case
studies is about — render related services and related solutions, and no case link at all
(`src/app/products/[slug]/page.tsx`).

Standing inbound counts, external to `/case-studies` itself:

| Study | External inbound |
|---|---|
| `myspacover-ecommerce-automation` | 13 |
| `trend-transport-logistics-automation` | 12+ |
| `kitcheck-platform-support` | 9 |
| `gojiberry-klaviyo-automation` | 8 |
| `deskchime-team-workflow-automation` · `dialoncloud-crm-dialer` · `the-beard-club-…` | 5 each |
| `id-assist-ai-content-workflow` | 3 |
| `agency-production-partnership` | 2 (one wedge, one product) |
| `folioripple-resume-portfolio` | 2 (one solution, one product) |
| `iamvector-design-asset-platform` | 1 (`/products`) |

`iamvector-design-asset-platform` remains the thinnest — one inbound link, and it is the product
index rather than any page about design or asset work.

## 8. Count drift

The array holds **11**. `AGENTS.md:37`, `doc/site-reference.md:313`, `CaseStudyReference.tsx:18` and
`doc/v4-conformance.md:501` all say ten. `agency-production-partnership` was added later and is
missing from every list. The index page computes its own eyebrow from `CASE_STUDIES.length`, so the
page says 11 while the docs say 10.

---

## 9. The index page

Renders `ink → dark → light → tint → accent` — a **dark band directly under an ink hero**, which is
the only alternation question on the family. It is a deliberate flagship band (Eugene's two studies
plus the four-layer ecosystem strip) that `CaseStudies.dc.html` does not draw at all; the drawing has
Hero → Featured testimonial → Selected work, three sections.

Not being changed in this pass. It is a designed departure with a recorded reason, unlike the detail
template, which is a departure with none.

---

## How to reproduce

```bash
node scripts/artboard-diff.mjs sections    # case-* rows read 3 — the stub fact, not a regression
node scripts/check-guides.mjs
```

---

## 10. Closure — 2026-08-31

| § | Finding | State |
|---|---|---|
| 0 | no drawing to conform to | **resolved** — V2's eleven-section design adopted; recorded in `doc/v4-conformance.md` §3 |
| 1 | 9 bands matching no drawing | **fixed** — 11 bands, computed alternation, 11/11 URLs verified, 0 breaks |
| 2 | 9 dead fields | **4 resurrected** (`systemHighlights`, `servicesInvolved`, `relatedSolutions`, `team`) + `cta`; `year`, `solution`, `impactLabel` labelled homeless; `outcome` stays correctly dead |
| 3 | double-suffixed titles, `{}` on miss, inlined `Article` provider, no `BreadcrumbList`, no `VideoObject`, no `ItemList`, index=leaf priority, deprecated `crumbs`, missing measures | **all fixed** |
| 3 | fourth hand-rolled case card | **fixed** — `CaseCard`; `CaseStudyCard` deleted |
| 4 | no image field, §10's first-choice imagery absent | **fixed** — `shots` on the four own-product studies |
| 5 | metric band | **no change needed** — the drawing is three-up; §05's pair rule governs cards |
| 7 | "true orphan" | **the finding was wrong** — corrected in §7. Real gap (product detail pages) closed |
| 8 | count drift, ten vs eleven | **fixed** in `AGENTS.md`, `doc/site-reference.md`, `doc/v4-conformance.md` |

### Open, deliberately

- **`/case-studies` index untouched.** Its `ink → dark` opening is a designed departure with a
  recorded reason (the flagship ecosystem band), unlike the detail template, which was a departure
  with none.
- **Six client studies carry no screenshot.** Permission, not capture. Empty beats a placeholder.
- **`CASE_PHOTOS` still hold `PLACEHOLDER_CREDIT`** — unrelated to this pass, and still a build
  blocker the moment `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- **`scripts/measure.mjs` not run** — headless Chrome will not start in this environment. Outstanding
  from the services pass too.
- **The naming question in `doc/case-evidence-candidates.md` §1** is the highest-value open item on
  this family, and it is not an engineering decision.

---

## 11. Post-pass correction — the duplicate capability chips

Resurrecting `systemHighlights` (§10) surfaced a defect that had been invisible while only one of the
two fields had a renderer: **85 of 153 highlights across the twelve studies — 56% — were byte-identical
to a deliverable on the same page.**

| Study | `whatWeBuilt` | `systemHighlights` | identical |
|---|---|---|---|
| `kitcheck-platform-support` | 12 | 12 | **12 (100%)** |
| `deskchime-team-workflow-automation` | 15 | 16 | 15 (93%) |
| `the-beard-club-ecommerce-platform` | 13 | 14 | 13 (92%) |
| `myspacover-ecommerce-automation` | 15 | 15 | 13 (86%) |
| `gojiberry-klaviyo-automation` | 13 | 14 | 10 (71%) |
| `trend-transport-logistics-automation` | 13 | 12 | 8 (66%) |
| `dialoncloud-crm-dialer` | 15 | 21 | 13 (61%) |
| `folioripple-resume-portfolio` | 10 | 14 | 1 (7%) |
| `iamvector-…` · `id-assist-…` · `agency-…` | 9 / 6 / 6 | 11 / 9 / 10 | **0** |

Rendering both verbatim printed the same list twice on one page — as numbered cells, then as chips.
On `kitcheck` it was all twelve.

**Fixed by deduping at render**, not by pruning the data: the chips band carries what the build list
does not already say, and disappears where that is nothing. `kitcheck`'s band self-hides; `iamvector`,
`id-assist` and `agency-production` keep their full, genuinely distinct sets. The next edit to
`whatWeBuilt` re-runs the comparison for free.

Verified after the fix: **11 of 11 URLs still alternate from tint, 0 breaks.**

The four studies with 0% overlap are the ones where the two fields were authored to mean different
things. The seven above them are where they were not — worth knowing if anyone edits either field.

---

## 12. Round two — 2026-08-31

**Three paraphrase quotes deleted.** `myspacover`, `the-beard-club` and `gojiberry` carried text we
had written in the client's voice, attributed to a *team* because no person said it. They were
suppressed by `quoteIsApproved`, which meant a fabricated testimonial sat one boolean from
publication. Deleted, not suppressed, with a comment at each site saying why and forbidding a
replacement. `quote`/`quoter` are now optional — a required field invites the next person to fill it.
**No rendered output changed.** The five `"Zasya, on building X"` quotes are untouched: honestly
attributed to us, never claiming to be testimony.

**A twelfth case study — `importer-operations-platform`.** The most detailed claim in the register,
shipped **anonymised**: "a US importer of industrial and DIY durables". Every sentence is the
`anonymised` variant from `hrmreports/scripts/seed-commerce-proof.mjs`, which anonymises the carrier
as well as the client. **No numbers** — that proof point cites `TICKETS` as its source where the two
MySpaCover points beside it cite the claims register; counted is not cleared. Wired into four
services and two solutions; lands with **6 inbound links**.

**`CaseStudy.testimonialId` — the gap that made the deletions possible.** Thirty testimonials are on
file, **27 of them Upwork client feedback**, each carrying a `source`. Solutions, services and
industries have referenced that store since the V3 port. Case studies could not: the field did not
exist, so the only way to put a client's words on a case study was to type them inline with an
attribution string and no provenance. That is precisely how three studies acquired our prose under a
client's name. The field now exists and the renderer prefers it over the inline pair.

⚠️ **Nine testimonials are on file and rendered nowhere** — T014, T018, T019, T021, T022, T024, T027,
T028, T029. They are real, and they are generic praise ("Excellent job", "highly recommended") that
names no engagement. Attaching one to a case study would be the weak pairing `content-map.md`
forbids, so none was. They are listed here so the absence is a decision rather than an oversight.

**The two creative services now close on Zasya Media.** `/services/video-production` and
`/services/graphic-design` are the only services with no case study, and per the decision taken they
will not get one — Media work stays on zasyamedia.com. Their CTA secondary now points there instead
of at `/services`. No new band; §07 undisturbed.

**`iamvector-design-asset-platform`** went from 2 inbound to 4 (`ui-ux-design`, `graphic-design` —
both genuine: it is design tooling we built).

Verified: 12 case URLs and 21 service URLs, **0 metre breaks**; `check-guides` PASS; `tsc`, `build`
and `eslint` clean; `quoteIsApproved` still exactly 2; no claim-shaped number in the new study.

### Still open

`agency-production-partnership` (1 inbound) and `id-assist` (2) were left alone — no genuine
additional relationship exists, and empty beats a weak pairing.
