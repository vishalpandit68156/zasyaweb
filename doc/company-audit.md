# The company pages against V4 — audit

**Date:** 2026-09-01 · **Scope:** the ten company routes with an artboard — `/about`, `/team`,
`/careers`, `/contact`, `/how-we-work`, `/ecosystem`, `/estimate`, `/privacy-policy`,
`/terms-and-conditions`, `/refund-policy` — plus `/foundation`, which has none. Measured against the
V4 canvas at `../Homepage recreation setup (1)/`.

This is the same audit `doc/v4-conformance.md` §3 ran for `solution-*`, `industry-*`, `service-*`,
`case-*` and `/products`. Those five families are closed; **the company pages had never been
measured against their drawings at all.** The insights family is the sibling pass,
`doc/insights-audit.md`.

---

## 0. The two scoping facts, first

Both are site-wide. Neither is a company-page bug; this is simply the first pass to look at them.

### 0a. Every hero on the site was the wrong ink

`.v3-hero` grounded on `var(--ink2)` (`src/app/v3.css:571`). **All 61 page artboards on the canvas
draw the hero on `var(--ink)`** — censused, zero exceptions; the only two `--ink2` first-hits in the
directory are a chip rule inside `Insights.dc.html`'s `<style>` and the `EmailWorkMarquee`
component, neither of which is a hero. Only `.v3-hero--home` corrected it (`v3.css:6103`).

`--ink` is `#07221b`, `--ink2` `#0a2b23`. The delta is small, which is why it survived four family
audits that each recorded **"Hero · ink ✅"** against a hero that was not ink.

**Fixed at the base.** `.v3-hero` is now `var(--ink)` and the Home override is gone. Nothing depended
on the old ground: every `.v3-hero*` rule is layout and type, and `.v3-hero-card` paints its own
`--ink2`, so Home's cards still read as raised panels — more so, against a darker ground. Contrast
only improves: `v3.css:29` records the white-alpha floor as derived **on `--ink`** (".45 gives 4.37
on `--ink`, 4.20 on `--ink2`"), so every hero ratio rises.

Two comments that asserted the old ground were corrected (`insights/[slug]/page.tsx`, `v3.css:3704`).

### 0b. V4's footer draws no accent CTA band

`SiteFooter.dc.html:40` is one `<footer background:var(--ink)>` with a small accent button inline in
its first column (`:46`). It contains **zero `<section>` elements** and consumes neither `show-cta`
nor `cta-title` nor `cta-body` — six artboards pass those props to a component that ignores them.
`Contact.dc.html:92` passes `show-cta="{{ false }}"` for a prop that does not exist.

So the accent `v3-cta` band that `Footer.tsx:303` renders on every ungated route is a **V3
carry-over the V4 chrome does not draw**. `FooterCtaGate`'s docblock said it was "ported from
`SiteFooter.dc.html` where the CTA was part of the footer design" — true of V3's footer, not V4's.
Corrected.

**Decision: gate the five routes where the band is actively wrong; keep the other four.** This is a
departure from the drawing in both directions and is recorded rather than presented as conformance.

| Route | Band | Why |
|---|---|---|
| `/contact` | **off** | Ports `Contact.dc.html:92`. The band's primary button is `href="/contact"` (`Footer.tsx:309`) — on `/contact` it linked to the page you were already on |
| `/careers` | **off** | The page carries its own "Don't see your role?" ask. Two stacked asks; `FooterCtaGate`'s own docblock argues the specific one wins |
| `/privacy-policy` `/terms-and-conditions` `/refund-policy` | **off** | ⚠️ **A departure.** `Privacy.dc.html:60`, `Terms.dc.html:64` and `Refunds.dc.html:56` all import the footer with **default** props — the drawing keeps the band. Dropped on the principle `PageHero.tsx:6-11` already records for these same three pages: a privacy policy should not invite you to book a sales call |
| `/about` `/team` `/how-we-work` `/estimate` | **kept** | ⚠️ Also a departure — the drawing has no such band on any of them. Kept because it converts, and because the artboards plainly *intend* one: they pass `cta-title`/`cta-body` to a footer that drops them |

Implemented as a **second list**, `NO_FOOTER_CTA_EXACT`, not by appending to `OWN_CTA_EXACT`. That
constant means "renders its own `CtaBlock`" and carries a maintenance check —
`grep -rln "CtaBlock" src/app` — which four of these five routes would have failed.

---

## 1. Section order and the metre

Method from `doc/services-audit.md` §0: strip the ink bands, and the light bands alone must read
`white → tint → white → tint`. Tone mapping is `v3.css:443-445` — `--deep` is `--ink`, `--dark` is
`--ink2`.

### 1a. `/about` — **defect, and the artboard is part of it**

`node scripts/artboard-diff.mjs sections` reports `About.dc.html` as
**7 sections: `ink → white → ink → tint → tint → ink → white`**.

⚠️ **`doc/v4-conformance.md` §3's About row was stale** — it recorded "4 drawn: ink→white→tint→white
vs 5 rendered". Canvas `(1)` added the About family and Foundation bands (AGENTS.md says so), so the
real counts are **7 drawn against 8 rendered**. The row has been corrected, not confirmed.

**The drawing itself breaks §07** at bands 4→5 (`:91` tint → `:120` tint, nothing between). About
cannot be made conformant by copying it exactly — two of its four light grounds have to move
whichever end you start from.

| Band | Drawn | Was | Now |
|---|---|---|---|
| Our story | white | tint | `light` |
| Why we exist | **ink** | `dark` (--ink2) | **`deep`** |
| What we value | tint | white | **`tint`** |
| The Zasya family | tint ⚠️ | tint | **`light`** — the one deliberate departure |
| Foundation | **ink** | `dark` (--ink2) | **`deep`** |
| Questions | white | tint | `tint` |

Resolved by keeping every drawn **ink** band in its drawn position, matching the drawn opening
(`ink` hero → white story, the most visible transition on the page), and flipping the single light
band the drawing gets wrong. §07's alternation is the machine-checked rule; which ground a given
section takes is not. Verified in the built HTML:
`ink → white → deep → tint → white → deep → tint → accent`, 0 breaks.

**The hero claim cells are now ported** — see §4.

### 1b. `/team`, `/how-we-work` — wrong ink only

Both alternate correctly. `team/page.tsx` and `how-we-work/page.tsx` each ran one `tone="dark"`
(`--ink2`) where the drawing is `var(--ink)` (`Team.dc.html:65`, `HowWeWork.dc.html:81`) → `deep`.

`/team`'s `gi % 2 === 0 ? 'light' : 'tint'` is **correct and agrees with the drawing** —
`Team.dc.html`'s own `GROUPS` array alternates `#fff` / `var(--tint)` starting white.

### 1c. `/careers`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/refund-policy` — metre clean

One or two light bands each; nothing to break. Their findings are type and structure, below.

### 1d. `/ecosystem` — metre clean, ink correct

The only route in the family whose accent close is genuinely drawn (`Ecosystem.dc.html:185`) and
already correctly gated. Its `tone="dark"` is right: the drawn Intelligence band **is** `--ink2`
(`:86`). Findings are type only.

### 1e. `/estimate` — the artboard and the route are different pages

`Estimate.dc.html` draws a "tell us what is stuck, one engineer comes back with a number" page —
hero, a three-step explainer, a proof band, **no interactive tool anywhere in it**. The route is a
five-step self-serve calculator. The drawing cannot be ported over the top of it.

**Decision: keep the tool, port the frame.** Added: the hero's mono note through `DetailHero`'s
unused `note` slot, the second hero button, the drawn "How the estimate works" tint band above the
tool, and the proof band below it. Kept: the tool, and the page's own h1/lede — the drawn ones
describe a contact page, and AGENTS.md's rule is to port the layout and take the words from the data.

Metre now `ink → tint → white → tint → accent`, 0 breaks. The tool's bare `<section>` carries
`v3-section--light` as a **marker** so the band is legible to a metre check; it paints nothing, and
the estimator contains none of the three descendants that class styles — verified, not assumed.

Two drawn strings were **not ported**; see §5.

### 1f. Bands in code that no artboard draws

§07 permits dropping, never reordering, and says nothing about additions that hold the metre.

| Band | Verdict |
|---|---|
| `/how-we-work` "In more detail" | **kept** — renders real `HOW_WE_WORK[].long` copy and the light chain stays `white → tint` |
| `/ecosystem` flagship story + Eugene video | **kept** — already recorded as deliberate at `ecosystem/page.tsx:44-46`, and metre-neutral |
| `/careers` "Don't see your role?" | **kept**, and the footer band gated instead (§0b) |

### 1g. Bands drawn that the code does not render

| Band | Verdict |
|---|---|
| `/team`'s five other group bands | **not a code defect.** `getTeam()` buckets on `member.group`; the FolioRipple API returns none, so everyone lands in one group. Data backlog, already in AGENTS.md |
| `/ecosystem` "In practice" | already recorded as deliberate at `ecosystem/page.tsx:47` |
| legal ×3 "Placeholder — needs a lawyer" tint card | **correctly absent** — the artboards are 5-section stubs; the shipped policies are 273-307-line documents, so the placeholder has nothing to warn about |

---

## 2. Structure

### 2a. `/contact` did not render its only tint surface — **fixed**

`Contact.dc.html:38` draws band 2 as a **hairline grid**: `1.25fr .75fr`, `gap:2px`,
`background:var(--line)`, inside a `2px solid var(--line)` border, with the details aside on
`var(--tint)` (`:64`) and each item at `26px 28px` over a `2px` rule.

`.v3-contact` was a **gutter** grid (`1.35fr/0.85fr`, `gap: clamp(28px,4vw,60px)`) and
`.v3-contact-aside` had no background — so `/contact`'s one drawn tint surface did not exist, and the
page used a gutter on a route `doc/brand-system.md` §7 does not license one for. Ported.

⚠️ The aside's own 2px gaps are **tint on tint and invisible by design** — the visible rule between
rows is each item's `border-bottom`. Both are needed; dropping the border because "the gap is the
rule" would have removed every rule in that column.

### 2b. `/careers` role chip — **fixed**

`Careers.dc.html:49-50` draws the employment type as an outline chip beside the title. `IndexRow` has
had a `badge` slot the whole time; the code folded type into `meta`, running location and type
together as one string.

---

## 3. Typography

### 3a. Hardcoded font families — **clean**

The ten-file defect `doc/services-audit.md` §2a records is closed for this family. Every artwork
component on these routes reads `var(--v3-mono)`. The one `fontFamily` literal in the tree is
`opengraph-image.tsx:21`, a Satori render outside the font pipeline.

### 3b. Header measures — **defect, fixed**

| Route | Was | Drawn | Now |
|---|---|---|---|
| `/team` | `titleMaxCh={34}` | `Team.dc.html:39` = 26ch | 26 |
| `/how-we-work` | 24 / 30 | `:44` = 22ch, `:84` = 26ch | 22 / 26 |
| `/about` "What we value" | 22 | `About.dc.html:94` = 20ch | 20 |
| **`/foundation`** | **five headers, zero measures** | no artboard | house values, 26 / 62 |

`/foundation` was the last route in the family carrying `doc/services-audit.md` §2c in full. It has
no drawing, so it takes the measures the services pass adopted rather than an invented layout.

### 3c. Two heading-cut defects on `/ecosystem` — **fixed**

- The four layer h2s ran the **base** `.v3-h2` (700, `clamp(27,3.5vw,45)`) where `Ecosystem.dc.html:65`
  draws `600 / clamp(28px,3.4vw,44px) / lh 1.02 / -.032em`. That is neither the base cut nor
  `SectionHeader`'s display cut (`clamp(30,4vw,52)`) — it is the layer block's own. Added to
  `.v3-ecolayer-h`, which already carried the correct 20ch measure and nothing else.
- The Eugene video band was a bare `<Section>` with **no header at all**, so
  `VideoTestimonial`'s `<h3 className="v3-h2">` was the band's only heading and the page ran
  `h1 → h3`. ⚠️ **The component is not the defect** — its comment ("the enclosing Section owns the
  h2") is correct, and `/industries/[slug]` honours it. Fixed on the ecosystem page by giving the
  band a `SectionHeader`; `heading`/`copy` became optional and the component's visible eyebrow is now
  tied to the same condition, so it cannot stack a second eyebrow under a `SectionHeader`.
  `/industries/logistics` renders unchanged — verified.

### 3d. Legal `h2` — **fixed**

`.v3-legal-sec h2` was `700 / clamp(20px,2.2vw,27px) / -.028em`. All three artboards draw
`600 / 23px / -.024em` (`:35`), a bucket `artboard-diff h2` puts at 15 occurrences across the three
files with an optical hang of 0/15 — which the code already matched. Aligned to the drawing.

`.v3-legal-n`, the mono numeral column the artboards do not draw, is **kept**: the stubs have 5
sections, the shipped policies have 14-15, and at that length the numbering earns its place.

### 3e. `/estimate` ran six `h2`s in one section — **fixed**

`RoadmapEstimator.tsx:441, 466, 493, 552, 580` plus the success-branch title at `:792` were all
`<h2>`, inside the single `<section>` the tool occupies. Demoted to `<h3>`. The class names stay:
they are the visual scale, not the level — the same convention `VideoTestimonial` already uses. The
size stays too; it is a wizard-UI decision, and the page's real section `h2` (`clamp(27,3.5vw,45)`)
is still the larger of the two.

---

## 4. Content

### 4a. `/about`'s hero claim cells — ported, with every body rewritten

`About.dc.html:42-57` draws three ink cells under the hero body. `PageHero`'s `footer` slot was free
and is exactly the right slot. **The three drawn titles are clean and ship verbatim. Not one of the
three drawn bodies could:**

| Drawn body | Why it did not ship |
|---|---|
| "**Eleven years** connecting systems across freight, commerce and product teams — the same senior people throughout." | `Eleven years` is struck **by name** at `00-claims-register.md:170`, which cites *this page*. §0 (`:203`) retires every year count: "2015, 'since 2015', no year counts." The drawn **title** already uses the sanctioned form. The staffing-continuity clause is a second, unsourced claim |
| "**Nine products**, each built to close a gap in our own business. The company runs on all of them." | `PRODUCTS` is **4**. No register row says nine. It also contradicts `ecosystem/page.tsx`'s recorded test — "the test for a row here is 'do we run on it', not 'did we build it'" |
| "The systems on **our case studies** are in daily production use — not launched and handed over to silence." | A blanket claim over all 11 studies. The register clears only the specific form (`:144`, `:226`), and the Tier A/B rule in `11-docs-capability-audit.md` bars generalising it |

What ships:

| Title (drawn) | Body (rewritten) |
|---|---|
| Engineering since 2015. | Connecting systems across freight, commerce and product teams. |
| We did it to ourselves first. | `{PRODUCTS.length}` products, each built to close a gap in our own business. This site's team and careers pages run on one of them. |
| Still running what we built. | Three ecosystems running in production today — not launched and handed over to silence. |

- The product count is **read from the data**, never typed. A hardcoded count is exactly the thing
  that goes stale.
- "This site's team and careers pages run on one of them" is checkable in the repo
  (`src/lib/folioripple.ts`) and is the strongest version of "we did it to ourselves first".
- "Three ecosystems running in production today" is the register's cleared form (`:144`) and is
  already live at `page.tsx:499`. The names Trend Transport / MySpaCover / The Beard Club are
  **not** added: `wedges.ts:33` records them as ⏳ permission-pending, and the rule there is that copy
  may repeat a name the site already publishes but must not open a new surface for one. The unnamed
  form says the same thing and needs no permission.

The cells stay on `--ink2` as drawn; against the now-`--ink` hero (§0a) they read as raised panels,
which is what the drawing shows. Body alpha `.58` clears the 0.5 floor in `doc/brand-system.md` §2.

### 4b. `/estimate` — two drawn strings not ported

| Drawn | Why |
|---|---|
| `Three steps, **about a week**.` (`:40`) | A delivery-time claim with no register row. `doc/services-audit.md` §6 struck `Weeks 2–3` and `Weeks 4–6` on exactly this reasoning. Ships as **"Three steps."** |
| `…we will say so on the call. **That has happened more than once.**` (`:68`) | A frequency claim about our own sales record — the same class as "We refuse this work more often than we sell it", which §6 also refused. The **first** sentence is posture, not a claim, and ships |

The drawn proof band's left cell is an `<image-slot>`. Every asset slot on this site is empty and
AGENTS.md is explicit that a grey placeholder box is disqualifying, so the band ships **text-only**
rather than gated on a file that does not exist. The drawn "In production" eyebrow went with the
image — with no screenshot it has no referent.

**Safe and carried:** `30 min · free · no commitment · one engineer, not an account manager`
(`:34`). The first three terms are already the shipped `CtaBlock` defaults, cleared by
`services-audit` §6; the fourth is a staffing posture that agrees with the live `/how-we-work` lede.

### 4c. A live register violation found on the way — fixed

Not on a company page and not in the brief: **`/insights` said "across a decade"** at
`insights/page.tsx:53` (meta description) and `:85` (hero lede). `00-claims-register.md:204` retires
that phrase **by name** alongside `11 yrs`, `10 yrs`, `Eleven years` and `since 2014`, and
`how-we-work/page.tsx` records having already stripped the identical phrase. Dropped rather than
restated, matching that precedent. See `doc/insights-audit.md`.

### 4d. Two content traps in the drawings, not ported

- `Privacy.dc.html:52` prints the registered office as "Hall No. **103**, **ITPI** Building, **IDA**
  Complex" against `layout.tsx`'s "Hall No. **102**, **STPI** Building, **SDA** Complex" — wrong on
  all three tokens. The shipped address wins.
  **Resolved 2026-09-16.** The artboard was corrected in place, and the cause was addressed rather
  than the instance: the address had been hardcoded in seven blocks across five files, so nothing in
  the repo was able to disagree with a drifted copy. It now lives in `src/lib/company.ts` and every
  block reads from there. Verified against the Google Business Profile listing, which matches
  character for character apart from a landmark line ("near SBI") deliberately kept out of
  `streetAddress`.
- `Estimate.dc.html:29-30` draws a hero for a contact page, not a calculator. See §1e.

---

## 5. SEO

### 5a. Eleven routes advertised the homepage — **fixed, and this was the expensive one**

`socialMeta()` was called by eight route files, none of them a company page except `/about`. The rest
set **no `openGraph` at all**, so Next handed each of them the root object wholesale
(`layout.tsx:42-50`) — including `title: 'Zasya Solutions — Meaningful Automation for Modern
Businesses'` **and** `url: 'https://zasyasolutions.com/'`. **Pasting `/careers` into LinkedIn
produced a card for the homepage.**

Fixed on `/team`, `/careers`, `/contact`, `/how-we-work`, `/ecosystem`, `/estimate`, `/foundation`,
`/insights` and the three legal routes. Verified: all twelve now emit their own `og:url`.

A helper was added rather than repeating the strings. `pageMeta()` (`src/lib/seo.ts`) takes title,
description and url **once** and returns the whole `Metadata` object — `<title>`, description,
canonical and both social halves. Every caller was previously writing the same two long strings twice
in one object, which is the drift the data layer's "one name per thing" rule exists to prevent.
`/about` was collapsed onto it too.

### 5b. JSON-LD — **fixed**

`grep -rn BreadcrumbList src/components` returns nothing: the layout's `Breadcrumbs` is presentation
only, so a page that does not build one ships no breadcrumb markup.

| Route | Added |
|---|---|
| `/about` | `AboutPage`, `mainEntity`-joined by `@id` to the root `Organization` rather than restating it |
| `/team` | `BreadcrumbList`; each `Person` now carries the `url` of the FolioRipple profile the row already links, and `image` where one exists — emitted only where set |
| `/careers` | `BreadcrumbList` + `CollectionPage` with an `ItemList` of roles |
| `/contact`, `/how-we-work`, `/ecosystem` | `BreadcrumbList` |
| `/estimate` | `WebPage` + `BreadcrumbList` — it emitted none at all |

A `breadcrumbLd()` helper replaced the hand-written object, which was about to be copied six more
times.

⚠️ **No `JobPosting` on `/careers`, deliberately.** Google requires `datePosted`; `getJobs()`
(`src/lib/folioripple.ts:211-226`) returns `id, title, summary, location, type, applyUrl` and no
date. `careers/page.tsx:22-27` already recorded this. Synthesising one from build time would stamp
every role with a date that changes on every deploy — worse than no markup. `ItemList` states what
the page holds without asserting a date we do not have. **The fix is upstream**, in what the
FolioRipple API exposes.

---

## 6. GEO

`src/app/llms.txt/route.ts`:

- **`/estimate/` added.** A live, self-serve tool page with no `noindex`, and until this pass no
  JSON-LD, no `socialMeta` and no line in the one file written for answer engines.
- Legal pages stay out; the wedge landing pages stay out, per the keep-out warning at `:27-31`.
- The insights enumeration is `doc/insights-audit.md` §4.

---

## 7. What is already correct

Recorded so the next reader does not re-audit it.

- `/ecosystem`'s metre, ink and CTA gating are all correct, and it is the one route here whose accent
  close is genuinely drawn.
- `/team`'s computed group alternation matches the drawing's own `GROUPS` array.
- Hardcoded font families are closed for this family (§3a).
- The three legal routes carry `BreadcrumbList` + `WebPage`; `/foundation` carries those plus
  `Organization`.
- `/foundation` is correctly in `OWN_CTA_EXACT` and never doubled its CTA.
- `FooterCtaGate`'s core argument — the page's specific ask beats the generic one — is right, and is
  what decided `/careers`.

---

## How to reproduce

```bash
export ARTBOARDS="../Homepage recreation setup (1)/"   # the auto-resolver picks (2)
node scripts/artboard-diff.mjs sections    # then h2, eyebrows, cards, hooks
npm run build                              # then grep the built HTML for the band sequence
node scripts/check-guides.mjs
BASE=http://localhost:3000 node scripts/measure.mjs    # Node >= 22, headless Chrome
```

---

## 8. Closure — 2026-09-01

| § | Finding | State |
|---|---|---|
| 0a | every hero on the site grounded on `--ink2` against 61/61 artboards drawing `--ink` | **fixed** at the base; Home's override deleted |
| 0b | an accent CTA band V4's footer does not draw, on every ungated route | **fixed** — gated on 5 routes via a second list; kept on 4 as a recorded departure |
| 1a | About: 2 wrong inks, a `tint → tint` break, and a stale row in `v4-conformance.md` §3 | **fixed**; the doc row corrected from 4/5 to 7/8 |
| 1b | `/team` and `/how-we-work` running `--ink2` where the drawing is `--ink` | **fixed** — `deep` |
| 1e | `/estimate` sharing no structure with its artboard | **fixed** — tool kept, frame ported, metre `ink → tint → white → tint` |
| 2a | `/contact` rendering a gutter grid with no aside ground, losing its only tint surface | **fixed** — hairline grid ported |
| 2b | the drawn role-type chip folded into `meta` | **fixed** — `IndexRow`'s `badge` slot wired |
| 3b | four routes' header measures wrong or absent; `/foundation` had none at all | **fixed** |
| 3c | `/ecosystem` layer h2s on the wrong cut, and an `h1 → h3` gap in the video band | **fixed** on the page; the component and `/industries/*` untouched |
| 3d | legal `h2` at 700/clamp(20,2.2vw,27) against a drawn 600/23px | **fixed** |
| 3e | six `h2`s inside the estimator's single section | **fixed** — demoted to `h3` |
| 4a | three drawn hero claim cells, every body failing the register | **ported** with all three bodies rewritten to cleared forms; product count read from the data |
| 4b | two unsourced strings in the `/estimate` drawing | **not ported** |
| 5a | eleven routes whose OG card advertised the homepage's title and URL | **fixed** — `pageMeta()`, verified per route |
| 5b | six routes with no `BreadcrumbList`; `/estimate` with no JSON-LD at all; `/about` with no page type | **fixed** |
| 6 | `/estimate` absent from `llms.txt` | **fixed** |

**Verified:** 0 metre breaks across all 12 routes in the built HTML; CTA gating correct on all 9
routes checked in both directions; all 8 banned claim strings absent site-wide; every JSON-LD type
present; all 12 `og:url` values their own canonical. `npm run build` passes, `npx tsc --noEmit`
passes, `node scripts/check-guides.mjs` passes.

### Open, deliberately

- **`/team` renders one flat group against six drawn.** The FolioRipple roster has no `group` field.
  Data backlog, already recorded in AGENTS.md; it fixes itself as the roster is filled in.
- **`/careers` cannot emit `JobPosting`** until the API returns `datePosted` (§5b).
- **`/foundation` has no artboard.** This pass fixed its header measures and touched nothing else.
  Do not invent a layout for a route with no drawing.
- **`/about`'s artboard breaks §07 on its own** (§1a). Conformance there is a judgement, recorded
  here, not a measurement.
- **Four routes keep an accent CTA band V4 does not draw** (§0b). A decision, revisitable.
- **`scripts/measure.mjs` was not run** — it drives headless Chrome, which did not start in this
  environment, the same blocker `services-audit` §8 records. The runtime pass (overflow, tap targets,
  sub-10.5px text, contrast, orphan stretch) still needs a run before this is called finished.
  ⚠️ §0a changes a ground colour on every route, so the contrast probe in particular is owed a run —
  the arithmetic says every ratio rises, but that is a prediction, not a measurement.
- **Pre-existing lint errors are untouched**: `ContactForm.tsx:27`, `RoadmapEstimator.tsx:243` and
  `:373`, `Nav.tsx:237` — all `react-hooks/set-state-in-effect`, none in a line this pass edited.
