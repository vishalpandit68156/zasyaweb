# The insights family against V4 — audit

**Date:** 2026-09-01 · **Scope:** `/insights` and the article detail template, measured against
`Insights.dc.html`, `insight.dc.html`, `insight-ai-automation-guide.dc.html` and
`insight-nativephp-guide.dc.html` in `../Homepage recreation setup/`.

Sibling pass to `doc/company-audit.md`; the two site-wide findings in its §0 (hero ink, the footer
CTA band) apply here too and are not repeated.

⚠️ **The canvas directory no longer carries a `(1)` suffix.** When this audit was written, two
snapshots sat side by side and only `(1)` held the `insight*.dc.html` family. As of 2026-09-12 there
is exactly one directory, `../Homepage recreation setup/`, and it IS the `(1)` generation — it
carries `lp-lifecycle-email.dc.html`, the marker AGENTS.md names. `scripts/artboard-diff.mjs:46`
resolves it by prefix, so runs still work, but pin `ARTBOARDS="../Homepage recreation setup/"`
rather than the `(1)` path in this file's history.

---

## 0. The scoping fact, first: what the three detail artboards actually are

They are **not** "two with images and one without". They are three different jobs, and each says so
in its own script block:

| Artboard | Sections | What it is |
|---|---|---|
| `insight.dc.html` | 5 | **The live data-bound template.** Its cover band is wrapped in `<sc-if value="{{ hasCover }}">` (`:57`) and it states at `:110-116`: *"Guides with no featured image simply render without a cover — **the same template covers both cases**."* Its article band is a bare `{{ body }}` placeholder, but it carries the only complete WordPress-HTML type scale on the canvas (`.wp` rules, `:15-39`) |
| `insight-nativephp-guide.dc.html` | 5 | **The most complete drawing** — the only one that renders a real article body: unconditional cover (`:31`), a captioned inline figure (`:82-85`), a comparison table, a code block |
| `insight-ai-automation-guide.dc.html` | 4 | **The images-off variant, explicitly**: `:104-105`, *"Guide-type article: no imagery, one 820px measure, body sections only. The WP-blog type (images, tables, code) uses insight-nativephp-guide.dc.html."* |

**So the implementation is one template with one conditional, not two templates.** The hero is
byte-identical across all three.

The data agrees. The local `INSIGHTS` records carry no `image` field; WordPress posts do
(`src/lib/wp.ts:107-108, 129-130`). The branch is decided by the data, not by the route.

---

## 1. Section order and the metre

`artboard-diff sections`, canvas `(1)`:

```
insight.dc.html                       5   ink → white → white → tint → white
insight-nativephp-guide.dc.html       5   ink → white → white → tint → white
insight-ai-automation-guide.dc.html   4   ink → white → tint → white
Insights.dc.html                      4   ink → white → tint → ink
```

### 1a. The `white → white` in two of the drawings is not a break

The harness flags it; it is wrong to. The Cover band sets `padding-bottom:0`
(`insight.dc.html:58`, `nativephp:31`) and the article band's top padding drops to meet it
(`clamp(40px,5vw,64px)` against `clamp(48px,6vw,84px)` in the no-cover variant,
`ai-automation-guide:30`). The two read as **one continuous white ground** — one visual band, two DOM
elements, split only because `<sc-if>` needs an element to wrap.

**So the cover renders as the first child of the article `<Section>`, not as a sibling.** Rendering
it as its own band would put a real `white → white` in the metre where the drawing has none. This is
written into the code as well as here, so the next auditor does not "fix" it.

### 1b. `/insights/[slug]` was missing two drawn bands — **defect, fixed**

Rendered before: `hero → white(prose) → tint(apply, conditional) → accent`.

| Band | Drawn in | State |
|---|---|---|
| **Cover** | 2 of 3 | **absent.** `Insight.image` / `imageAlt` exist (`src/data/index.ts:8101, 8107`) and WordPress populates them — but the field was read **only by the JSON-LD** (`insights/[slug]/page.tsx:87`). Crawlers were served cover art no visitor ever saw |
| **"More from Insights"** | **3 of 3** | **absent.** A plain three-cell `HairlineGrid` + `GridCellLink` — both components already ship and are already used together on `/about`'s family grid |

Both now render. The cover is gated on `a.image`: no src, no band. A grey box is worse than no
picture, and this is the same self-hiding rule `logoStrip` and `artifacts` already follow.

Cover shape ported from `insight.dc.html:60-62`: `clamp(220px,34vw,420px)`, `2px solid var(--line)`,
`--ink2` fill behind the image, `object-fit: cover`.

"More from Insights" takes the drawn eyebrow ("Keep reading"), title, and `Read →` foot. Cells are
same-category-first then newest; `getAllInsights()` is already newest-first. The cell body is the
read time — the one meta line the hub cards already print. It is meta, not a sentence, so `meta` is
the correct cut here and not the §2c defect.

### 1c. The ground is computed, not written per band — **latent bug, fixed**

Two of the three light bands are conditional, so a fixed tone breaks §07 on precisely the sparsest
articles. That is the failure `CaseStudyReference.tsx:67-70` already records for case studies.

The real bug was worse than a break: when `apply` was null — and `insights/[slug]/page.tsx:46-49`
records that nine of eleven WordPress articles have no matching solution — the page rendered **one
light band and dead-ended into the footer**.

Seeded from white, because this template's first light band is the article itself:

| cover | apply | keep | light chain |
|---|---|---|---|
| ✓ | ✓ | ✓ | `white → tint → white` = the drawing |
| ✗ | ✓ | ✓ | `white → tint → white` = the drawing |
| any | ✗ | ✓ | `white → tint` |

Same two-line idiom as `CaseStudyReference.tsx:368-369` and `services/[slug]/page.tsx:612-613`.

**Verified across all 29 built article pages: 0 alternation breaks.** 10 pages render a cover, 19 do
not; both groups read `white → tint → white`.

### 1d. `/insights` hub — metre clean

`ink → white → tint`, plus the `--ink` newsletter band and the accent `CtaBlock`. Matches
`Insights.dc.html` band for band. **This route was not an offender.**

---

## 2. Typography

### 2a. Hardcoded font families — **clean**

No `font-family` literal anywhere in `src/app/insights/**`, `InsightCard.tsx`, `InsightsGrid.tsx`,
`InsightsSearchField.tsx` or `NewsletterSignup.tsx`. Every mono in the insights CSS goes through
`var(--v3-mono)`.

### 2b. Missing measures — **defect, fixed**

- `PageHero` carried no `h1MaxCh`. All three artboards cap it (34ch at `insight.dc.html:50` and
  `ai-automation-guide:26`, 32ch at `nativephp:25`), and every other detail template already passes
  one (20-26). Set to **34**, the template's own value and the majority.
- The "Apply this thinking" `SectionHeader` carried neither `titleMaxCh` nor `ledeMaxCh`, so a 20-40
  word solution `desc` ran at the section's full measure. Set to 26 / 62, the family values.

### 2c. The article section heading runs its own cut — **fixed**

`insight.dc.html:91` draws `700 / clamp(24px,3vw,38px) / lh 1.04 / -.03em` against the base `.v3-h2`
of `clamp(27px,3.5vw,45px)`. Added as `.v3-artsec .v3-h2`. The optical hang is **kept** — the drawing
carries it too (`margin:0 0 30px -.03em`), so only the size differs.

### 2d. `.v3-prose` measure — **fixed 2026-09-12, scoped**

`.v3-prose` was 68ch (≈600px) flush against the shell's left edge where the drawing is an 820px
column CENTRED, at 16/29 against the code's 15.5/28 — ~730px of dead space beside the body, and a
full-width cover above it sharing no axis with it.

Changing `.v3-prose` itself would reach `/products/[slug]`, `/solutions/[slug]`, `/services/[slug]`,
`/industries/[slug]`, `/about`, `/foundation`, the three legal routes, `not-found` and
`CaseStudyReference` — **five closed families, ~35 call sites**. So it was not changed. The measure
and the type scale are scoped to a new `.v3-artbody` wrapper that only this route renders:

```css
.v3-artbody { max-width: 820px; margin-inline: auto; min-width: 0; }
.v3-artbody .v3-prose { max-width: none; }
.v3-artbody .v3-prose p  { font-size: 16px; line-height: 29px; margin: 0 0 20px; }
.v3-artbody .v3-prose li { font-size: 16px; line-height: 28px; }
```

Verified: `v3-artbody` appears in the built HTML of 29 pages, all of them `/insights/*`, and
`.v3-prose{max-width:68ch}` is byte-identical in the built CSS.

`.v3-prose h2` is `700 / clamp(22,2.5vw,32) / lh 1.14 / -.03em` against a drawn
`700 / clamp(23,2.6vw,30) / lh 1.16 / -.028em`. Within 1-2px. Not touched.

### 2e. A dead class — **fixed**

`className="v3-ins-section"` was applied at `insights/page.tsx` and **defined nowhere in either
stylesheet** — the §5d failure mode where a modifier silently does nothing. Defined from
`Insights.dc.html:92`: a `2px solid var(--line)` top rule and a tighter top padding
(`clamp(36px,4vw,52px)`) than the shared section rhythm. `--v3-pad` already equalled the drawn bottom
padding. The rule is what separates that band from the white mosaic above it.

*(The other class named in `v4-conformance.md` §5d, `.v3-eco-cta--light`, is no longer undefined —
`v3.css:2486-2487` defines it. That row is stale.)*

---

## 3. Content — a live claims-register violation

**`/insights` said "across a decade"** in two places: the meta description (`insights/page.tsx:53`)
and the hero lede (`:85`) — *"the in-depth knowledge we've accumulated across a decade of
shipping…"*.

`00-claims-register.md:203-205` retires that phrase **by name**, alongside `11 yrs`, `10 yrs`,
`Eleven years` and `since 2014`: *"A year count is a claim that silently becomes false while nobody
edits it; 'since 2015' never does."* `how-we-work/page.tsx` records having already stripped the
identical phrase from that page.

**Dropped rather than restated**, matching that precedent — the age adds nothing to a blog hub. If it
is ever wanted here, the only sanctioned form is "since 2015". Recorded in the source beside the
change.

---

## 4. GEO

`llms.txt` listed `/insights/` as **a single index line**, where case studies are enumerated one per
record (`:103-105`). The 18 local insights are now enumerated the same way — the same gap the
services pass closed for the 17 service pages.

⚠️ **`AGENTS.md` says `INSIGHTS` (13). It is 18** — counted in the export and confirmed by
`check-guides.mjs` ("18 local insights"). Corrected in `AGENTS.md` as part of this pass.

⚠️ **Local insights only.** The ~80 WordPress-sourced posts are a network fetch (`src/lib/wp.ts`) and
this route is `force-static`, so enumerating them would make the file build-dependent on an upstream
that can be down. The index line remains the entry point for those. The reasoning lives in the route
source, not in the generated file.

---

## 5. What is already correct

- **The images-off card fallback on the hub is already a correct port and was not touched.**
  `InsightCard.tsx:135` (`shape = cover ? 'cover' : 'bare'`) with `v3.css:3754, 3859-3866` reproduces
  the drawn bare card — `6px solid var(--acc2)` top border, larger title, category kicker,
  `date · N min` foot — drawn seven times in `Insights.dc.html`. This is the one place the "with and
  without images" question was **already** answered correctly.
- Thumb heights 330 / 130 / 172 match the drawing exactly, as does the `scale(1.05)` hover.
- The hub's metre matches band for band (§1d).
- `.v3-artmeta` is `rgba(255,255,255,.55)`, above the 0.5 alpha floor — the artboard draws `.44`
  (`insight.dc.html:53`), which is below it. The code was already right and the drawing wrong.
- All three artboards' hero shape is identical, and the code's hero already matched it apart from the
  measure (§2b) and the ground (`company-audit` §0a).

### `.v3-ins-count` — a deliberate departure, not a defect

`.v3-ins-count` is mono 11.5 with uppercase tracking and is fed a full sentence by
`InsightsGrid.tsx:145-149` — *"12 articles in Web Development matching 'laravel'"* — where the
artboard only ever prints *"14 articles"* (`Insights.dc.html:105`).

**Kept.** That element is inside `role="status" aria-live="polite"`. The extra clauses are what make
the live region useful: a bare "9 articles" does not tell a screen-reader user *why* the count
changed. A static drawing has no filter state, so the artboard could only ever show the resting case.
The drawing's `white-space:nowrap` is **not** ported — with the sentence in place it would overflow
at 720.

---

## How to reproduce

```bash
# MANDATORY — the auto-resolver picks canvas (2), which has no insight*.dc.html
export ARTBOARDS="../Homepage recreation setup/"
node scripts/artboard-diff.mjs sections
node scripts/artboard-diff.mjs h2

node scripts/check-guides.mjs
npm run build      # then check the band sequence per article in the built HTML
```

Check **both** branches: an article with a WordPress featured image and one without. Both must
alternate, and the cover must not appear as an empty box on the second.

---

## 6. Closure — 2026-09-01

| § | Finding | State |
|---|---|---|
| 0 | the three detail artboards read as "two with images, one without" | **corrected** — they are one template, one worked example with imagery, one without. Implemented as a single template with one conditional |
| 1b | the Cover band drawn in 2 of 3 artboards and rendered by none; `image` read only by the JSON-LD | **fixed** — renders, gated on a real src |
| 1b | "More from Insights" drawn in 3 of 3 and rendered by none | **fixed** |
| 1c | a fixed tone on conditional bands; an article with no `apply` rendering one light band and dead-ending | **fixed** — computed ground, 0 breaks across 29 article pages |
| 2b | no `h1MaxCh`; no measures on the Apply header | **fixed** — 34 / 26 / 62 |
| 2c | article section headings on the base cut against a smaller drawn one | **fixed** — `.v3-artsec .v3-h2` |
| 2e | `.v3-ins-section` applied but defined nowhere | **fixed** — defined from the drawing |
| 3 | `across a decade` live on two surfaces, retired by name in the register | **fixed** |
| 4 | the insights absent from `llms.txt` while case studies are enumerated | **fixed** — 13 local insights listed |

**Verified:** 29 article pages built, **0 alternation breaks**; 10 with covers and 19 without, both
groups reading `white → tint → white`; the cover renders through `next/image` with a real srcset;
`across a decade` returns zero occurrences site-wide. `check-guides.mjs` passes — 30 pages, every one
carrying further reading.

### Open, deliberately

- **The article body does not hold 820px below ~1442px, and that is deliberate.** `.v3-artgrid`
  floors its two side tracks at 208px so the margin TOC stays usable, and the body absorbs the
  squeeze: 820 at full width, ~686 at 1280, ~610 at 1200, ~594 at the 1080 fold. The drawing holds
  820 from ~932px up. The alternative — `minmax(0,1fr)` side tracks — degrades them continuously
  from 255px to 76px with no width at which they cleanly fail, which is a layout asking for a third
  breakpoint. Both side tracks are identical, so the body is centred at every width. Reverts by
  changing both floors to `minmax(0,1fr)`.
- **`what-is-nativephp-…` renders no TOC, and correctly.** It carries 32 h3 and 39 h4 and **zero
  h2**, and `ArticleToc` needs two h2s to render. It is one of the site's two largest impression
  sources, so promoting its h3s to h2 in WordPress would earn it an outline — a CMS content fix,
  not a code one. The other 28 articles all get a TOC.
- **WordPress covers with no `alt_text` render `alt=""`.** That is the honest fallback — `imageAlt`
  is used whenever WordPress supplies one — but it is a content backlog in the WP media library, not
  a code fix.
