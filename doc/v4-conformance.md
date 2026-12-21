# V4 conformance audit

Every route checked against `../Homepage recreation setup (1)/BrandGuidelines.dc.html` and the 55
artboards beside it.

**HEAD audited:** `67e34a1 fix(ecosystem): the layer grid on gutters, as its artboard draws it`,
branch `feat/v4-port`, plus the uncommitted working tree (22 modified files, 8 untracked).
**Date:** 2026-08-28.
**Method:** two passes over one production build. A static pass reads the artboards as data
(`scripts/artboard-diff.mjs`) and diffs them against the rendered HTML; a runtime pass drives
headless Chrome over CDP (`scripts/measure.mjs`) at 390 / 768 / 1440 across 29 routes — **87
measurements, 0 errors**. Both harnesses are new and are described in §7.

**Verdict: the chassis is right and the pages are not.** Tokens, breakpoints, buttons and the
outcome card are faithful. But two type rules and the section metre were derived from Home and
Ecosystem — the two artboards the brand book itself flags as exceptions — and then applied
site-wide. Roughly 50 pages render section headings and eyebrows in a spec no artboard draws for
them. Separately, three colour defects make live text effectively invisible, one of them a whole
call-to-action block.

Nothing here is a redesign proposal. Every finding is "the drawing says X, the code does Y".

---

## Status — §1 and §2 fixed, 2026-08-28

Fixed and re-measured. **Contrast findings 14 → 0** across the same 87 measurements; overflow, tap
targets and the 10.5px floor stayed clean; build and lint pass.

**All five runtime checks now report zero on all 29 routes at 390 / 720 / 1440** — overflow, tap
targets, sub-10.5px text, contrast and orphan stretch — with 0 harness errors. Note that the wrap
number reaching zero is a correction to this report, not a repair to the site: see §4.

| § | Finding | Status |
|---|---|---|
| 1a | eyebrow built to the Home/Ecosystem cut | ✅ base is now the drawn 11.5px uppercase; display cut opt-in via `cut="display"` |
| 1b | `.v3-sechead .v3-h2` overriding the book's H2 | ✅ base `.v3-h2` carries section headers, optical hang restored |
| 2a | `/careers` 1.08:1, `/products` 1.12:1, `/ecosystem` 1.06:1 | ✅ all three |
| 2b | accent swapped in both directions | ✅ pills and eyebrows scoped by section tone; dark prose block un-deaded |
| 2c | rust/gold outside the palette, failing AA | ✅ hue held, darkened to 4.53 / 4.50 |
| 2d | faint whites on ink | ✅ 0.5 alpha floor, applied to all nine sub-0.5 text colours |
| — | `.v3-case-flow` chip, white on `--acc2` at 3.56 | ✅ found during remediation; field darkened to `--v3-acc-ink`, 5.16:1 |
| **3** | **section order and the metre** | **`industry-*` ✅ closed 2026-08-29; `solution-*` ✅ closed 2026-08-31 (see §3); `About` still open** |
| 4 | orphan stretch, 17 wrap findings | ⚠️ **withdrawn — all 17 were harness bugs, no site defect.** Detector rewritten and proved both ways; see §4 |
| 5e | eight unsourced numbers | ✅ **nine** stripped — a re-derived sweep found one more, `14+ lifecycle flows`, which the register carries as ⏳ not ✅ |
| **6, appendix** | **artboard gaps, imagery** | **open** |

Two defects were found *by* the fix and are worth recording, because both were invisible to reading:

- **`.v3-prose--dark` was entirely dead CSS.** It sat ~100 lines above the `.v3-prose` base it
  overrides, and equal specificity is decided by source order. Every dark prose paragraph on the
  site rendered in the light body ink. Moved below the base.
- **Home and Ecosystem draw their *hero* eyebrow in the display cut too**, which the first pass at
  §1a regressed to uppercase. Caught by re-measuring rather than by review. `.v3-hero--display` now
  carries it, and `About.dc.html:29` confirms every other hero is the uppercase base.

Both are now stated in the `v3.css` header, which went from three silent-breakage rules to five.

---

## 0. The rule set

The book stores its rules as data, not prose — 23 arrays inside its `<script>` block, extracted to
`book-rules.json` by the method in §7. Findings below cite these by section.

| § | Rules | Machine-checkable |
|---|---|---|
| 01 Voice | 5 sentence rules, 3 rewrites | no |
| 02 Logo | 5 don'ts, aspect ratio 300:47 | partly |
| 03 Colour | 8 swatches, 5 rules, 6 approved pairings | **yes** |
| 04 Type | 3 faces, 8-row scale | **yes** |
| 05 Cards | 6 patterns, outcome anatomy ×6, don'ts ×4, metric rules ×4 | **yes** |
| 06 Components | buttons, chips, kickers, crumbs, disclosure, pull quote | **yes** |
| 07 Layout | 8 metrics, 9-section canonical order | **yes** |
| 08 Responsive | 2 breakpoints, 9 `data-r` hooks, 6 rules | **yes** |
| 09 Collateral | 8 sizes, OG and square rules | n/a (off-site) |
| 10 Imagery | 5-rank preference order, 8 rules, figure map | partly |

Four amendments in `doc/brand-system.md` override the book. **Two of them are wrong**, and §1 below
is that finding. The other two hold: the §2 contrast floor (`--v3-acc-ink` / `--v3-muted` under
18px) and the §5 six-icon scope.

---

## 1. Type — the Home spec applied to every page · **defect** · ~50 routes

`doc/brand-system.md` §6 settles two type questions by counting artboards, and puts the winning
numbers on the classes `SectionHeader` renders. Both counts are wrong. Reproduce with
`node scripts/artboard-diff.mjs eyebrows` and `… h2`.

### 1a. The section eyebrow

§6a states: *"Every artboard sets the section eyebrow at 12.5/500/.02em with no transform"* and
*"Fifteen artboards set the section eyebrow identically; none of them uppercase it."*

Counted across the 59 page artboards:

| Spec | Occurrences | Files |
|---|---|---|
| Mono **400 · 11.5px · ls .14em · UPPERCASE · `--acc2`** | **44** | **28** |
| Mono 500 · 12.5px · ls .02em · sentence case | 11 | **2 — Home, Ecosystem** |

The 12.5px form exists in exactly the two artboards §7 of the same document already identifies as
the drawn-differently exceptions. `.v3-eyebrow` (`src/app/v3.css:423-432`) was built to it and is
global, so every section on the other ~50 pages opens in a label the drawing does not use.
Measured on `/about`: `JetBrains Mono, 500, 12.5px, ls 0.25px, text-transform none` — against
`About.dc.html:63`, which draws `11.5px · .14em · uppercase · var(--acc2)`. Every value differs,
and the tracking is 6.4× tighter.

### 1b. The H2 under an eyebrow

§6b states the eyebrow-led H2 is *600 · clamp(30,4vw,52) · lh 1*, with no optical hang.

| Spec | Occurrences | Files | Optical hang |
|---|---|---|---|
| **700 · clamp(27px,3.5vw,45px) · lh 1.02 · ls -.033em** | **87** | **14** | **87/87** |
| 700 · clamp(28px,3.6vw,46px) · lh 1.02 | 17 | 17 | 17/17 |
| 700 · clamp(30px,4.3vw,56px) · lh 1 | 15 | 15 | 15/15 |
| 600 · clamp(30px,4vw,52px) · lh 1 | 10 | **2 — Home, Ecosystem** | **0/10** |

The dominant drawn form is *exactly the book's own H2 row*, which base `.v3-h2`
(`src/app/v3.css:408-415`) already implements correctly. The override
`.v3-sechead .v3-h2` (`src/app/v3.css:552-559`) replaces it with the Home/Ecosystem cut and adds
`margin-left: 0`, which deletes the −.045em optical hang that 87 of 87 drawn headings carry.
Measured on `/about`: `600, 52px, margin-left 0px`, where that artboard draws 700 at 44px and 54px
with the hang.

**Scope.** `SectionHeader` is called ~111 times across the app; 14 of those are Home and Ecosystem.
The remaining ~97 render both defects.

**Why it happened, and it is worth recording.** `brand-system.md` §7 warns in as many words: *"do
not read the homepage as evidence that the system changed."* §6 of the same file then reads the
homepage as evidence that the system changed. The failure mode is not carelessness — it is that
nothing could reproduce the counts. `scripts/artboard-diff.mjs` now can.

---

## 2. Colour — §03 · **defect**

Ratios are measured in the browser with alpha composited over the resolved ground, not estimated.

### 2a. Invisible text · **three routes**

| Ratio | Where | Cause |
|---|---|---|
| **1.08:1** | `/careers` — the "Don't see your role?" CTA heading and lede | `careers/page.tsx:135` applies `v3-eco-cta--light` inside `<Section tone="tint">`. **That class is defined nowhere in the stylesheets.** The base rule wins: `.v3-eco-cta .v3-lead { color: rgba(255,255,255,.68) }` (`v3.css:2071-2073`) — white on `#EEF3F0`. |
| **1.12:1** / 1.63:1 | `/products` — the three flow chips | `products/page.tsx:70` called `<FlowStrip>` in a tint section without `tone="light"`. The default is `dark`. **Moot since 2026-09-01**: the V4 port deleted the strip, which `Products.dc.html` draws nowhere. `.v3-chip--light` survives for the other callers. |
| **1.06:1** | `/ecosystem` — the `INTERNAL` pill | `.v3-pill--dim { color: rgba(255,255,255,.5) }` (`v3.css:663`) at 10.5px. |

The `/products` one is notable because the fix already exists and the stylesheet predicts the
failure. `v3.css:792-795`: *"The flow strip was drawn for a dark section and its inks are hardcoded
for one… Dropped onto a light ground it renders as bare numerals with an invisible frame."*
`v3-chip--light` is defined immediately below and is not used. One prop.

### 2b. The accent swapped · §03 *"Accent 2 on light, accent on dark. Swapping them fails contrast in both directions."*

Both directions are live:

- ~~**Mint on light — 1.83:1.** `.v3-eyebrow` base colour is `var(--acc)`. The `--light` correction
  only exists as `.v3-sechead--light .v3-eyebrow`, so a bare eyebrow outside a section header keeps
  mint: `case-studies/page.tsx:126`, and the same on `/ecosystem` and `/industries/logistics`.
  `.v3-pill--accent` does the same on `/services` and `/products`.~~ **Fixed.** `v3.css:563-564`
  scopes the correction by *section* rather than by `.v3-sechead` — `.v3-section--light
  .v3-eyebrow, .v3-section--tint .v3-eyebrow { color: var(--v3-acc-ink) }` — and names these three
  routes in its own comment; `.v3-pill--accent` and `--dim` got the same treatment at `v3.css:1015`.
  Re-verified 2026-09-12 by reading the cascade: `<Section>` defaults to `tone="light"` and emits
  `.v3-section--light`, so a bare eyebrow inside one resolves to `--v3-acc-ink`. **This entry stood
  after the fix landed and was re-reported as live in a later audit** — strike a finding when you fix
  it, or the next reader re-fixes what is already correct. The `/case-studies` eyebrow it named is
  now inside a `SectionHeader` in any case.
- **Light inks on dark.** `#097C61` (`--v3-acc-ink`, a *light-ground* amendment colour) at 15px on
  `/team` → **2.94:1**. Body `#4D6E71` at 15.5px on `/products/deskchime` and `/products/iamvector`
  → **2.74:1**.

### 2c. Colours outside the palette · `/`

`.v3-foundation-pill--rust` `#C15A3A` (**3.9:1**) and `--gold` `#A9801F` (**3.31:1**) at 12px
(`v3.css:1930-1931`). §03 lists eight swatches and neither is among them; its fifth rule is *"Never
introduce a colour for status."* Both also miss AA. `--mint` beside them is correct.

### 2d. Faint whites on ink · **drift**

| Ratio | Element | Routes |
|---|---|---|
| 2.87 | `.v3-hero-works-label` `rgba(255,255,255,.32)` 11.5px | `/` |
| 4.20 | `.v3-chapter-meta` `rgba(255,255,255,.45)` 11px | `/ecosystem` |
| 4.24 / 4.28 | mono meta spans at `.44` / `.45` | `/` and **12 detail routes** |

The 4.2–4.28 band is a near-miss on 4.5 and is systemic rather than local — one alpha value, raised
once, clears all of it.

⚠️ **`measure.mjs`'s contrast check was blind on every dark hero until 2026-09-12, and a clean
`contrast ·` from before that date proves nothing about one.** Its `bgOf()` read only
`background-color`, and `.v3-field` paints the hero with a `background:` shorthand carrying three
gradients — a shorthand of images resets `background-color` to transparent. So the walk sailed past
the ink ground, reached `body`, and measured hero text against **white**: mint on ink reported 1.83
(its mint-on-*white* ratio) where it actually measures **9.15**, and `rgba(255,255,255,.7)` reported
a flat 1.00. Eleven false failures on two routes, all of them on the one surface this floor exists
to police. `bgOf()` now falls back to the last opaque colour stop in `background-image`; verified
both ways — the ground resolves to `[7,34,27]` and an injected dark green on it still measures 1.32.

The numbers in the table above are *not* from that probe — 2.87 and 4.20 are real white-on-ink
ratios, which the broken version could not have produced — so they stand.

---

## 3. Section order and the metre — §07 · **defect** · all detail templates

§07 is unambiguous: *"Sections alternate between the light pair (white, tint)"* and *"Sections may
be dropped, never reordered."*

The nine `solution-*` artboards draw the book's canonical order **exactly** — Hero·ink, Thesis·tint,
Opposed pair·white, Workflows·tint, Scope·white, Related·tint, Proof·white, FAQ·tint, CTA·accent.
The code does not.

| Template | Artboard | Rendered | Break |
|---|---|---|---|
| ~~`solution-*` ×9~~ | 9: ink→**tint**→white→tint→white→tint→white→tint→accent | ~~13: ink→**white**→tint→white→**white**→**white**→tint→white→tint→white→**tint**→**tint**→accent~~ → **now 9: ink→tint→white→tint→white→tint→white→tint→accent** | ✅ **fixed 2026-08-31** |
| ~~`industry-*` ×3~~ | 10: ink→**tint**→white→… | ~~11: ink→**white**→tint→… →tint→**tint**→accent~~ → **now 10: ink→tint→white→tint→white→tint→white→tint→white→accent** | ✅ **fixed 2026-08-29** |
| ~~`service-*` ×17~~ | 14, with **3 ink bands** mid-page | ~~15, with **1**~~ → **now 14, with 3** | ✅ **fixed 2026-08-31** |
| ~~`case-*` ×11~~ | V4 draws no usable detail page; **V2 draws 11 sections** | ~~9, matching neither~~ → **now 11, computed alternation** | ✅ **fixed 2026-08-31** |
| ~~`/products`~~ | 5: ink→tint→white→ink→tint | ~~3: ink→**tint**→dark, and the page carried a `FlowStrip` and a card grid the artboard draws nowhere~~ → **now 5: ink→tint→white→ink→tint** | ✅ **fixed 2026-09-01** |
| ~~`About`~~ | ~~4: ink→**white**→tint→white~~ → **7: ink→white→ink→tint→tint→ink→white** | ~~5: ink→**tint**→white→tint→accent~~ → **now 8: ink→white→deep→tint→white→deep→tint→accent** | ✅ **fixed 2026-09-01** |
| ~~`/products/[slug]` ×4~~ | **no artboard** (§6a); `solution-*` adopted as the stand-in, 9 drawn | ~~12: ink→tint→white→tint→white→tint→**ink2**→white→tint→white→tint→accent~~ → **now 9: ink→tint→white→tint→white→tint→white→tint→accent**, + the ecosystem band on deep after the close | ✅ **fixed 2026-09-11** |
| `Team` `Careers` `Contact` `HowWeWork` `Ecosystem` `Estimate` `Privacy` `Terms` `Refunds` | never measured | measured 2026-09-01 | ✅ **closed** — `doc/company-audit.md` |
| `insight-*` ×3 · `Insights` | never measured | measured 2026-09-01 | ✅ **closed** — `doc/insights-audit.md` |

Note the inversion flips direction between About and the detail templates, so this is not one
consistent offset — the alternation simply is not being tracked against the drawings.

⚠️ **The About row above was STALE and has been corrected, not confirmed** (2026-09-01). It described
a pre-V4 About: canvas `(1)` added the About family and Foundation bands, so the real counts are
**7 drawn against 8 rendered**, not 4 against 5. More importantly, **`About.dc.html` breaks §07 on
its own** — it draws `tint → tint` at bands 4→5 with nothing between — so About cannot be made
conformant by copying its drawing exactly. See `doc/company-audit.md` §1a for how that was resolved.

### `/products/[slug]` — closed 2026-09-11

The last detail template, and the one that had never been measured: it has no row above because it
was never in this table. Three facts explain why it looked like a different site.

1. **It has no artboard** (§6a) — the only *content* detail template in that list.
2. **The V4 port skipped it.** In `19a0b77` the diff is `services/[slug] +768`,
   `solutions/[slug] +540`, **`products/[slug] +34`**. It got a token touch-up, not a rebuild.
3. So every defect this audit closed on the sibling templates was still open there.

**`solution-*` is adopted as the stand-in drawing**, the same move §6b records twice: the one
complete `service-*` artboard stood in for all seventeen services, and a V2 case-study drawing for
all twelve studies. A product page is structurally a solution page — hero, capability lists, an
integrations pair, related records, proof, FAQ.

| Was | Drawn | Now |
|---|---|---|
| twelve bands, tone hardcoded on each `Section` | nine, alternating | nine, and the alternation is **computed** — same construction as `services/[slug]`, so a conditional band can no longer flip every band after it |
| the thesis on white as band 3, under two list bands | tint, second band | `tone` from the sequence, band ②, in the `.v3-twoup` split the `solution-*` boards draw |
| integrations and access as two section `h2`s in one band | a framed pair, headings `h3` at `clamp(18,2vw,22)` | `.v3-pairgrid--wide` + `.v3-pair-title` |
| capabilities and use cases as `IndexRow` | a 3-col hairline grid | `HairlineGrid cols={3}`. `IndexRow` is a `60px 1fr 1.25fr` grid and this page passed neither `copy` nor `meta`, so the widest column of all 10–19 rows was empty — the only one of eight callers that did |
| **two** related grids, "Connected Zasya services." and "Connected Zasya solutions.", above a third of case cards | one related band | merged into `Connected work`, `kicker` naming the kind. Three consecutive card grids under near-identical headings is what made the foot of the page unreadable |
| `GridCellLink` with the default `bodyCut="meta"` | a sentence at 14/24 | `bodyCut="prose"`, plus `icon` and `detail`. **This was the visible defect** — the related cells rendered their body at 11.5px JetBrains Mono. Of thirteen `GridCellLink` call sites site-wide, these two were the only ones not passing it (`insights/[slug]:279` is meta on purpose and says so) |
| `whoFor` as "Built for these teams.", a two-column bullet list | drawn nowhere | band removed, field kept and annotated — the same call `solution-*` made about its own `whoFor` |
| `.v3-legal-n` — the legal pages' numbering class — as the ecosystem band's sub-label | — | `.v3-cell-n` |
| the ecosystem band mid-page, on `--ink2` | — | after the accent close, on `deep`, where `solutions/[slug]` puts `productProof` |
| a dead `@deprecated crumbs` prop | — | dropped |
| `titleMaxCh` on 2 of 10 headers, `lede` on none | every drawn h2 caps at 26ch, ledes at 62ch | passed on every header |
| uncapped bands | six cells, three-to-five rows | capped — see §5a |

**No new CSS.** Every class used already existed and was already drawn.

✅ **The residual is closed, 2026-09-12.** The hero `ConsoleIndex` listed the first four highlights,
which the capabilities band drew again as cells 01–04. The sibling consoles on `services/[slug]` list
*sub-services* — a set that appears nowhere else on their page — so the product console was the one
with no distinct content to carry. It now draws `shot`, the product's own 3200×2000 capture, in a new
`.v3-hero-shot` frame: `aspect-ratio: 16/10` so the hero frame matches the source and this one is not
cropped at all, with `.v3-console`'s 2px `--dline` edge on `--ink2`, which is the cut that sat there
before.

This is the products' answer to BrandGuidelines §11 — every other detail family has one of the eight
drawn SVG compositions in its hero aside, and products had none. They are the one family that does
not need a drawing for it.

⚠️ **A screenshot publishes whatever is legible in it, and this one is now above the fold.**
`scripts/shoot.mjs` holds the gate; two of the four files were already replaced for showing live
client data. `shot-iamvector-home.png` carries "200,000+ free SVG icons", which
`doc/brand-system.md` §3b keeps off this site deliberately — that string has been promoted from a
mid-page row to a hero, and the recapture `shoot.mjs` already records as outstanding is now worth
more than it was. See §5e.

### `Products.dc.html` draws `object-position: top left` against an empty slot · **departure, 2026-09-12**

`/products`' four screenshots read as pushed left in their frames, each cut by a different amount on
the right. The drawn value is the cause, and the drawing could not have known:

```html
<sc-for list="{{ products }}" as="p" hint-placeholder-count="4">
  <img src="{{ p.src }}" alt="{{ p.slot }}" style="…object-fit:cover;object-position:top left…" />
```

`{{ p.src }}` is a template slot — no real capture was ever in that frame when the anchor was chosen.

What it cost. All four files are 3200×2000 (1.6:1) and `.v3-prodrow` is `align-items: stretch`, so
the row's height comes from the **copy** column. At 1440 the shot column is ~662px wide, where an
image at ratio 1.6 stands 414px tall — but the copy stacks head, kind, summary, `builtBecause` and
three 40px `worksIn` rows and runs ~440–465px. Every row is taller than the image's own ratio, so
`cover` scales to the height and crops **horizontally**, and `left` took the entire 42–82px slice off
the right edge. Four summary lengths (111–197 characters), four different one-sided slices.

`object-position: top center`. `top` is kept — it is the half of the drawn value that is right, since
these are captures of pages whose nav and hero sit at the top. The rows still crop by different
amounts, because the copy-driven stretch is drawn and `v3.css` records it as "the whole difference
from the 180px letterbox this replaced"; they now crop symmetrically. Equalising the heights is a
design decision and would need the drawing changed.

Same category as the roadmap's `Week 1 / Weeks 3–5` labels above — the drawing ahead of, or blind to,
the data. Listed in `doc/brand-system.md` §3 with the others.

**And the same measurement found a second defect in the same four images.** `sizes` on the index
shot read `(max-width: 720px) 100vw, 50vw`, but `data-r="split"` folds that row to one column at
**1080** (`v3.css:8359`). Between 721 and 1080 the shot is full-width while the browser was being
told 50vw, so Next served a 384px file into a 687px slot — a **1.79× upscale**, which
`scripts/measure.mjs` flags as `soft-img` at 768 and which no amount of recapturing would have
fixed. Now `(max-width: 1080px) 100vw, 50vw`; `soft-img` is clean at 390/768/1440.

⚠️ **The fold breakpoint and the `sizes` breakpoint are the same number, and nothing enforces that.**
Any `next/image` inside a `data-r` container has to use that container's fold width. `measure.mjs`'s
`soft-img` column is the only thing that catches a mismatch, and it only catches it if the route is
in `ROUTES` — which is how this survived: `/products` was measured, but the defect sits at 768, and
768 is the one width between the two breakpoints.

### Company routes and `insight-*` — closed 2026-09-01

Two passes, two documents: **`doc/company-audit.md`** (the ten company routes plus `/foundation`) and
**`doc/insights-audit.md`** (the hub and the article template). Between them they also closed two
**site-wide** defects that four earlier family audits had each recorded as passing:

1. **Every hero on the site grounded on `--ink2`**, against 61 of 61 page artboards drawing `--ink`.
   `.v3-hero` is now `--ink` and `.v3-hero--home`'s override is gone. This changes the hero ground on
   every route in every closed family — all of which had recorded "Hero · ink ✅".
2. **V4's `SiteFooter.dc.html` draws no accent CTA band at all.** The `v3-cta` band is a V3
   carry-over. It is now suppressed on `/contact`, `/careers` and the three legal routes, and kept —
   as a recorded departure — on `/about`, `/team`, `/how-we-work` and `/estimate`.

### `service-*` — closed 2026-08-31

Seventeen rendered bands to the drawn fourteen, on the one template all 21 slugs render.
Verified in the built HTML for all 21 URLs: every light band alternates from tint, and
`ai-workflow-automation` reproduces the drawing exactly —
`ink → tint → white → ink → tint → ink → white → tint → white → ink → tint → white → tint → accent`.

⚠️ **Read §6b first.** Only `service-ai-workflow-automation.dc.html` is a complete drawing; the other
sixteen are three-section stubs. This pass adopts that one artboard as the service template for all
seventeen. That is a decision, not a measurement, and it is the thing to revisit if the remaining
sixteen are ever drawn.

| Was | Drawn | Now |
|---|---|---|
| problems as a flat `<ul class="v3-prose">` | header beside the list in a `.8fr/1.2fr` split, numbered rows over hairlines | `.v3-twoup` + new `.v3-numlist`. The artboard's "Five failure modes" is dropped — `problems` runs four to six across the seventeen |
| deliverables + stack as `.v3-twoup--even`, two section `h2`s, stack as `TechTag` chips | a framed two-cell pair, `h3` at `clamp(18,2vw,22)`, tracks `1.1fr .9fr`, stack as a list | `.v3-pairgrid--wide` + `.v3-pair-title` — the identical correction the solution and industry templates already took |
| `whoFor` as its own band | a strip welded to the bottom of that pair | new `.v3-pairfoot`; the band is gone, the copy is not |
| **no Mechanism band** | §10's "pipeline with a decision gate", on ink | new optional `mechanism` field → `Figure`, which **already existed and had no callers**. Set on two services so far |
| `principlesSection` as a lede paragraph on white | "The honest read" on ink: two opposed lists and a pull-quote | `tone="deep"`, new `.v3-pairgrid--dark`, new `fits`/`refuses` on seven services |
| engagement cells title-only | a sentence under each title | `engagementProcess[].body`, 68 authored. The drawn `Weeks 2–3` / `Weeks 4–6` are narrower than the data's — same call §3 made for solutions. The drawn `[25,50,75,100]%` progress bar is not ported |
| proof after the FAQ and the industries band | before the pages that link away | reordered |
| `whyZasya` on `tone="dark"` (`--ink2`) | `--ink` | `tone="deep"`, and `SelfFillingGrid` because `whyZasya` runs three **or four** and a fourth left an orphan cell |
| industries on tint, straight after the FAQ's tint | white | the one alternation break in the old sequence; `FAQSection`'s `tone` prop now gets passed |
| further reading as a card grid | `[data-idx]` index rows | `IndexRow` |
| `CtaBlock heading={heroCTA}` | a full CTA | new `cta` object, seven fields, authored for all seventeen |
| no hero note | a mono line over a `--hair2` rule | new `heroNote`, authored for all seventeen |
| no `titleMaxCh` / `ledeMaxCh` anywhere | 26ch / 62ch on every drawn h2 | passed on every header |
| grid-cell bodies at mono 11.5/20 | prose 14/24 wherever the body is a sentence | `bodyCut="prose"` on all four link grids |
| three bands drawn nowhere: `projectTypes`, `serviceSections`, `aiTool` | — | renderers removed, fields kept and labelled. §07 permits dropping, never reordering |

⚠️ **`aiTool`'s band carried `/services/technical-seo`'s only mid-page `/contact` button.** The page
still closes on `CtaBlock`. Same note this section already records for the two link-bearing bands
dropped from solutions.

**The alternation is computed, not written per band.** Seven of the nine light bands are conditional,
and `relatedCases` is empty on two services and `relatedIndustries` on two, so a fixed `tone` per band
ran `tint → tint` on precisely the pages with the least to say. The ground is now assigned over the
bands that actually render, which is what makes all 21 URLs hold the metre. Padding those two pages
with weak case pairings was the alternative, and `content-map.md` is explicit that empty beats a weak
pairing. `email-marketing-systems` did gain a case link — Gojiberry is a Klaviyo lifecycle engagement,
which is that service exactly.

**The four pillar pages ran `ink → white`** where every drawn detail template runs `ink → tint`. No
artboard draws a pillar page, but the alternation is a rule about the page rather than about one
drawing, so they were corrected the same way.

### `case-*` — closed 2026-08-31

**The drawing was not missing. It was two generations back.**

V4's ten `case-*` artboards are 68-line stubs whose third band admits it —
*"This page is structural. The full narrative … needs the client's permission."* V3 drew no case
detail page at all. So §6b's "there is no complete drawing to check them against" was true of V4 and
V3, and false of the canvas as a whole:
`Zasya Solutions Website Direction/V2/case-studies/logistics-automation-system.dc.html` is 425 lines
and draws **eleven** content sections, carrying the real Trend Transport story.

The decisive evidence that it is the right drawing is that **the data was authored for it**:
`systemHighlights`, `servicesInvolved` and `relatedSolutions` are populated on all twelve studies and
were read by nothing. Three fields waiting for three drawn sections.

**Structure from V2, chassis from V4.** None of V2's styling came with it — Oxanium, 14px radii and
rounded pill chips are all retired.

| Was | Drawn | Now |
|---|---|---|
| no meta strip | a hairline row under the h1: Field / Engagement / Model / Delivery | three cells from `tag`, `duration` and `team`. **"Model" has no field behind it and was not invented** |
| `hasVideo` rendered nothing but a chip | a video panel with the pull-quote beside it | `VideoTestimonial`, the component `/ecosystem` already uses. Path resolved from `EUGENE.caseHref`, so it stays one source of truth |
| problem and approach two bands apart | side by side, so the reader compares | `.v3-pairgrid` |
| `systemHighlights` read by nothing | 12 capability chips | `TechTag` row |
| `servicesInvolved` read by nothing | numbered service tiles | `GridCellLink` → `/services/<slug>` |
| `relatedSolutions` read by nothing | "Where this connects" | `GridCellLink` → `/solutions/<slug>` |
| no imagery field at all | §10 rank 01, screenshots of the real system | new `shots`, set on the four own-product studies. **The six client studies carry none** — a screenshot of someone else's system is a permission question, not a capture one, and §10 ranks the labelled placeholder last |
| a fourth hand-rolled `.v3-case` card | — | `CaseCard`. `CaseStudyCard` deleted |
| `outcome` prose blob | a checkmark list | `safeOutcomes` as a list. Rule 2 unchanged |
| `CtaBlock` hardcoded in the route | a per-study close | the `cta` object, every field still falling back |

**The metric band did not change**, and the question of whether it should was answered by the drawing:
V2 renders it three-up (`:233-239`, Centralized / Automated / Real-time), which is what the code
already did. §05's *"two metrics, never one and never three"* is a rule about the proof **card**, not
the band. `CaseCard` stays metric-free — that 2026-08-29 removal was deliberate.

**Alternation is computed**, as on `service-*`. Six bands are conditional and the sparsest study
(`agency-production-partnership`) drops four of them. Verified in the built HTML: **11 of 11 URLs
alternate from tint with zero breaks.**

⚠️ **The audit's orphan finding was wrong and is corrected in place.**
`iamvector-design-asset-platform` was called a zero-inbound orphan; that missed `Product.worksIn`,
which carries typed `case:` references resolved at `products/page.tsx:69`. All four product case
studies are linked from `/products`. The real gap was narrower — the product *detail* pages linked
services and solutions and no case — and is now closed by deriving the band from the same `worksIn`
refs rather than adding a second field.

### `solution-*` — closed 2026-08-31

Thirteen bands to the drawn nine, on the one template all nine slugs render.
Verified in the rendered HTML: `ink → tint → white → tint → white → tint → white → tint → accent`.

| Was | Drawn | Now |
|---|---|---|
| the thesis on white, then a second tinted band pairing `signs` with `whoFor` | one tint band, a `.85/1.15` split whose right column is the lede *followed by* the four symptom bullets | one `Section tone="tint"`; `whoFor` has no drawn home |
| deliverables + integrations as `.v3-twoup--even`, two section `h2`s | a framed two-cell pair, second cell tinted, headings `h3` at `clamp(18,2vw,22)`, tracks `1.1fr .9fr` | `.v3-pairgrid` + new `.v3-pairgrid--wide` + `.v3-pair-title` |
| roadmap on white | tint | `tone="tint"`; cell labels stay `PHASE / 0n` — the drawn `Week 1 / Weeks 3–5` are duration claims the data does not carry |
| **no Scope band at all** | `Scope` / "What gets automated.", six numbered cells, on all nine artboards | new required `scope` field, six each, `HairlineGrid cols={3}`. Copy ported from the artboards; **63 strings, zero numbers**, so no register row is implicated |
| capability stack as `IndexRow` on white | a 3-col hairline card grid on tint, body 14/24, mono `Detail →` | `HairlineGrid cols={3}` + `GridCellLink bodyCut="prose" detail` |
| no hero note | a mono line over a `--hair2` rule, on all nine | new required `heroNote`, into `DetailHero`'s existing `note` slot |
| hero ghost CTA "All solutions" | "See case studies" | corrected |
| outcome chips in the hero `meta` | drawn nowhere; §05 bans repeating the index card's three outcomes | dropped |
| `productProof` mid-page, before the FAQ | after the accent close, on ink — three sibling artboards draw it as a tenth band | moved, `tone="deep"` |
| no `titleMaxCh`/`ledeMaxCh` | every drawn h2 caps at 26ch, ledes at 62ch | passed on every header |
| four bands drawn nowhere: `Our approach`, `What success looks like`, `Built from real products`, `More on this` | — | removed. §07 permits dropping, never reordering |

**The copy is kept, not deleted.** `whoFor`, `approach`, `credibilityStrip`, `successLooks` and
`contextNote` are now optional on `Solution` with one comment saying they are authored copy with no
drawn home. `approach` and `credibilityStrip` were already in that state — set on all nine, read by
nothing — and are only labelled now.

⚠️ **The two link-bearing bands were among the four removed.** `More on this` was the only link from
a solution page into `/insights` and `Built from real products` the only one into `/products`; the
footer carries neither. If that internal linking is wanted back, the band to draw is `productProof`,
which three sibling artboards already draw.

⚠️ **`beforeAfter` is wired and set on none of the nine.** Populating it inserts a tint band between
Scope (white) and Services (tint) and puts the page back off its metre. §10's figure map does want a
before/after on solution pages — as a *figure inside a drawn band*, not a tenth section.

**Residual, recorded rather than fixed:** `/solutions/email-marketing-automation` renders four blocks
its own `solution-*` artboard does not draw — `rootCause`, `flowMap`, `team` and `productProof`. They
were ported from `lp-lifecycle-email.dc.html`, and the two drawings disagree about that page. A
design question, not an implementation one.

### Type — two same-page inconsistencies, fixed 2026-08-31

Found by a computed-style census of the rendered page, not by reading CSS.

- **`.v3-cell-body` renders a sentence in JetBrains Mono at 11.5px.** The roadmap phase bodies took
  the base class while the services cells beside them took `--prose` (Roboto 14/24) — two faces for
  the same kind of copy, on one page, visible without measuring. The roadmap now takes `--prose`.
  The base class is correct where it carries what it was written for: `proofStat` and `beforeAfter`
  source lines, which are meta, not prose.
- **`.v3-ctaband-title` was `clamp(32,4.6vw,60)` / lh .99 / ls -.035 / 20ch**, rendering 60px at
  1440. Fifteen artboards draw the CTA heading and all fifteen agree: `clamp(30,4.3vw,56)` / lh 1 /
  ls -.036 / 21ch. Corrected — this is shared `CtaBlock` chrome, so it moves every page that closes
  on a call to action.

Not a defect, checked because it looks like one: `.v3-foot-all` renders "All solutions →" in mono at
12px and "All services →" in the body face at 13px. `SiteFooter.dc.html` draws exactly that — the
services-head instance sets `font-size:13px` and inherits the proportional face, the column instance
inherits the links column's mono. Same class, two drawn contexts.

### Contrast — the hero-artwork captions, fixed 2026-08-31

Every one of the seven artwork components hardcoded its caption at `rgba(255,255,255,.42)` or
`.44` over ink — 3.84:1 at 11px, under AA and under the 0.5 alpha floor §2d established for exactly
this. The floor had been applied to the stylesheet and not to the inline styles in these seven
components, which is why §2d read as closed. All seven raised to `.5`.

**Re-measured after all of the above: 87 measurements across 29 routes at 390 / 768 / 1440, and
every one clean** — zero overflow, zero wrap, zero tap-target failures, zero text under 10.5px and
**zero contrast findings**, where the same sweep reported 24 before the artwork fix.

⚠️ **`scripts/measure.mjs` needs Node ≥22.** It uses the global `WebSocket`, and on Node 20 every
connection attempt throws inside `connect()`'s catch and the run reports "Chrome never came up on the
debugging port" — which is a false diagnosis of Chrome. This repo's default `node` is v20.19.6; run
the harness with a 22+ or 24 runtime.

### `industry-*` — closed 2026-08-29

The eleventh band was the video testimonial. `ind.hasVideo` rendered `VideoTestimonial` in a
`<Section tone="tint">` of its own, and **no industry artboard draws one** — all three draw ten
sections. So `/industries/logistics` ran one band longer than its drawing and everything after the
video inherited the wrong ground. The video is proof of the same work the Work band already
carries, so it now renders inside that band and the metre closes at the drawn ten.

Fixed with it, since they were the same "the drawing says X" pass and are recorded here so nobody
re-audits them:

| Was | Drawn | Now |
|---|---|---|
| the opposed pair as `.v3-twoup--even`, two `SectionHeader`s | a framed two-cell hairline grid, second cell tinted, headings `h3` at `clamp(18,2vw,22)` | `.v3-pairgrid` + `.v3-pair-title` |
| case cards as `GridCellLink`, metrics joined into one 11.5px mono string | lane · title · body · chip · **two `[data-metric]`** | the extracted `CaseCard` (see below) |
| `SelfFillingGrid` on three grids | `data-r="c3"`, fixed thirds | `HairlineGrid cols={3}` |
| solution cells: mono 11.5px body, no foot | `14px/24px` body, mono `Detail →` | `GridCellLink` gained `bodyCut="prose"` and `detail` |
| thesis paragraph as `.v3-prose-lead` (Inter 600, `clamp(19,2vw,25)`/1.14) | body face, `clamp(17,1.9vw,21)`/1.56 | `.v3-thesis-lede` |
| no `titleMaxCh`/`ledeMaxCh` on any header | every drawn `h2` caps at `26ch`, ledes at `62ch` | passed on all eight headers |
| `.v3-h1--split` `clamp(32,4vw,54)`; split `1.04/0.96` | `clamp(34,4.6vw,60)`, `max-width:20ch`; split `1.16/0.84` | corrected |
| no hero footnote | a mono line over a `--hair2` rule | `DetailHero` `note` → `.v3-hero-note`, copy in `INDUSTRIES[].heroNote` |
| `FAQSection` hardcoded `tone="tint"` | FAQ on white | `tone` prop; default `tint` unchanged for its other ~32 callers |
| console rows carried `INDUSTRIES[].letter` | no numeral column, bar reads `zasya — industries` | `ConsoleIndex` `label`, `number` now optional |

**The `.v3-thesis-lede` split is worth recording**, because it is §1's failure shape again.
`.v3-prose-lead` implements `clamp(19,2vw,25)`/1.14 — a spec **`About.dc.html` draws and nothing
else does** — and it was carrying the industry thesis, which all three `industry-*` artboards draw
at `clamp(17,1.9vw,21)`/1.56 in the body face. Counted across the 59 page artboards before
changing anything: 3 occurrences of the industry spec (the three industry pages), 1 of About's.
So the shared class was left alone and the drawn one added, rather than bending `.v3-prose-lead`
toward whichever page was being looked at.

**`CaseCard` (`src/components/v3/CaseCard.tsx`) is new**, and it removes a fourth copy rather than
adding a fifth: the same card was written longhand on `/case-studies` twice, `/solutions/[slug]`
and `/services/[slug]`. Two of those had already drifted to `StatPair` where the `solution-*`
artboards draw `[data-metric]`; they now render the drawn shape. §5d's warning applies — four
copies of a card is four chances for the next one to drift.

**Not ported, deliberately.** The artboards draw three chips per case card
(`Klaviyo · Segmentation · Deliverability`). `CASE_STUDIES` has no such field — only `proofLabel`,
which `/case-studies` already renders as one chip. Inventing three would be writing copy into a
component, which `AGENTS.md` forbids ("port the layout; take every word from `src/data/index.ts`"),
so one chip ships and the drawing is the thing that is ahead of the data here.

The trailing `accent` on every rendered page is the shared footer CTA gate and is correct per §07
(*"closes on the accent call to action"*); it is not counted as a difference.

---

## 4. Responsive — §08 · **defect**

Reproduce with `node scripts/measure.mjs`.

**Clean, across all 87 measurements:** zero viewport overflow, zero tap-target failures, zero text
below the 10.5px floor. Those three are the failure modes `react-port.md` §5 says are invisible on a
desktop monitor, and the site passes all three at 390, 768 and 1440.

**Orphan stretch — WITHDRAWN. There is none.** This section originally reported 17 findings across
five elements. **All 17 were defects in the harness, not the site**, and the correction is recorded
here rather than deleted because the first version of this report asserted them.

Two bugs, both of which inflate rather than hide:

1. **Flex lines were grouped by rounding `top`.** Centre-aligned items of different heights sit at
   different `top` values on the *same* line. `.v3-foundation`'s three children measure
   96 + 724 + 222 px with two 43px gaps — **exactly** its 1128px container, one line — and were
   reported as three wrapped rows. Lines are now grouped by vertical overlap.
2. **Being the widest item was treated as the defect.** A breadcrumb leaf is wide because the page
   title is long, not because it stretched; `ol.v3-crumbs` measured 179px inside a 1218px
   container, having absorbed nothing. The check now requires the lone item to actually fill the
   row (≥80% of the container) and to be able to grow.

A third refinement removed the last five: below 720 every item is alone on its own line and fills
the width, which is §08's *"everything becomes a single column"* working correctly, not an orphan.
The check now also requires at least one line to hold two or more items — the defect is an item
stretching *beside* siblings that shared a line.

**The corrected detector was proved in both directions** against a synthetic page: a genuine orphan
(three `flex: 1 1 180px` peers in a 400px row, the third wrapping alone and growing to the full
400px) is caught, and a centre-aligned one-line row of mixed heights — the exact shape of
`.v3-foundation` — is not. Re-run across all 29 routes: **wrap 0**.

The lesson is the one §7 already records about the contrast probe. A measurement harness that has
not been shown to produce a false negative *and* a true positive is not evidence yet, and the
failure mode here was the noisy direction — 17 confident findings, none real.

**Two breakpoints — correct.** `v3.css` has exactly `1080` and `720`, the responsive layer sits
last, and the retired `900`/`880`/`620`/`560`/`480` values survive only as comments recording what
they replaced. No third breakpoint anywhere.

---

## 5. Components and content

### 5a. §06 disclosure rows — *"Three to five per page"* · **drift**

~~4 of 33 FAQ blocks are outside the range: `services/email-marketing-systems` (2),
`products/dialoncloud` (6), `products/iamvector` (7), `products/folioripple` (**9**). Three of the
four are product pages — which have no artboard (§6a below).~~

✅ **The three product rows are closed, 2026-09-11.** The recount was 6 / 7 / **10**, not 6 / 7 / 9 —
`folioripple` had gained one. `/products/[slug]` now draws `faq.slice(0, 5)`. **The surplus is not
deleted**: it stays in `src/data/index.ts`, still answers in the `FAQPage` schema, and is still read
by `llms.txt` — the cap is a layout decision and `FAQPage` is not a layout. §5e's honesty clauses are
unaffected, since nothing was removed from the spine.

`services/email-marketing-systems` (2 rows, under the floor) is untouched and still open.

### 5b. §06 pull quote — *"The accent left border is permitted here and nowhere else"* · **drift**

Ten accent left-borders exist. Four are legitimately quotes (`.v3-prose blockquote`,
`.v3-prose--dark blockquote`, `.v3-video-quote`, `.v3-snippet`). Of the other six, two are drawn in
the artboards and stand — `.wedge-doc` at 3px matches `lp-*`. Four are drawn nowhere:
`.v3-legal-address` (`v3.css:2136`), `.v3-est-note` (`3658`), `.v3-est-card--flag` (`3855`),
`.v3-ecomodel-row[data-on='1']` (`1418`). `.v3-mech-leak` (`4090`) is **dashed** where `lp-*` draws
**dotted**.

### 5c. §06 chips · **note**

One row of six (`src/data/index.ts:3286`) against a stated maximum of five. The chips flagged as
"over three words" are slash-separated tool lists — `Node.js / Python / Go` — which are three items,
not the clauses §06 bans. Not counted as defects.

### 5d. Dead class names · **note**

Fifteen class names are applied in TSX and have **zero** selector occurrences in either stylesheet.
Only `.v3-eco-cta--light` causes a visible failure (§2a) because it is a modifier and modifying is
its entire job. The other fourteen — `.v3-stat`, `.v3-person`, `.v3-proc`, `.v3-step-rail`,
`.v3-logostrip`, `.v3-foot-col` and friends — are inert semantic hooks and measure clean. Listed
because a modifier hiding among them is exactly how §2a happened.

⚠️ **Updated 2026-09-01.** Two rows here are stale:
- **`.v3-eco-cta--light` is no longer undefined** — `v3.css:2486-2487` defines it, and the §2a
  contrast failure it caused is closed.
- **`.v3-ins-section` was a sixteenth**, missed by the original census: applied at
  `insights/page.tsx` with no rule anywhere. It is the second modifier in this list to have been
  doing nothing, which is the point the paragraph above makes. Now defined from
  `Insights.dc.html:92` — see `doc/insights-audit.md` §2e.

### 5e. Claims · §01 and `00-claims-register.md`

**All 26 stripped strings from the register return zero live occurrences.** Every hit in `src/` is
inside a comment explaining the removal, and Gojiberry's real numbers (`$14K+`, `45–55%`, `76%`) are
intact on both surfaces. The V4 rewrite of Home did not reintroduce anything.

**Live numbers with no register row — all stripped 2026-08-28.** Nine, not the eight first
reported: a re-derived sweep of `src/data/index.ts` also caught `"14+ lifecycle flow architecture
and build"`, which the register carries at line 63 as **⏳ pending, not ✅** — *"a 14-flow lifecycle
on Klaviyo · Gojiberry · Not in the case study."*

| Was | Now |
|---|---|
| *"**We** typically find **20–35% savings** on first audit of an unmanaged cloud environment"* | *"…gives cost back through right-sizing, reserved instances, and eliminating idle resources. The audit reports the figure for your account — **we will not quote one before we have looked at it**."* |
| *"Often **20–35%** on first audit"* | *"…are where it comes from. The audit reports the figure for your environment rather than a generic one."* |
| *"typically saves **40–60%** of handling time"* | *"the reply is drafted and routed, with a human approving before it sends"* |
| *"recovers **15–30%** of initially declined transactions"* ×2 | *"retries timed to the decline reason, so soft declines are retried and hard declines are not"* / *"retry schedule set by the decline reason rather than a fixed interval"* |
| *"**90%** of native performance at **40–60%** of the cost"* | *"one codebase instead of two, and performance a user cannot tell apart"* |
| *"**15–25%** of shipments encounter an exception"* | *"shipments hit exceptions every day"* |
| *"ignores **70%+** of true cost"* | *"ignores the operations, support and rework cost carried by other teams"* |
| *"**14+** lifecycle flow architecture and build"* | *"Lifecycle flow architecture and build"* |

**Every replacement names the mechanism rather than reaching for an adjective**, because §01's second
voice rule is *"Numbers or state words, never adjectives"* — swapping `20–35%` for "significant"
would trade a sourcing defect for a voice defect. The cloud-cost answer now says what we will not
do, which is §01's third rule and the most credible sentence available when the honest answer is
that we do not know yet.

Verified: the nine strings return zero occurrences; the sourced Gojiberry figures (`$14K+`,
`45–55%`, `76%`) are untouched at two surfaces each; build passes.

**Deliberately left** — numbers that are not claims about our results: the 80/20 idiom used for
exception patterns, `10× traffic` and `3×`-scope-creep as hypotheticals, canary percentages
(`1%, 5%, 20%`) as a description of the technique, `1,000+ labelled examples` as an entry criterion,
and win-back timings (`60/90/120 days`). Each describes a mechanism or a threshold rather than
asserting an outcome we achieved.

---

## 6. Artboard coverage — **gap**

### 6a. Four routes have no artboard

`/foundation`, `/products/[slug]`, `/not-found`, `/for/[audience]`. Three of the four FAQ-length
violations (§5a) are on `/products/[slug]`, which is the route with no drawing.

⚠️ **`/products/[slug]` is resolved 2026-09-11 — the gap stands as a *fact*, the way the `service-*`
and `case-*` rows below do.** Sixteen service drawings are still stubs and products still has no
drawing of its own; what has changed is that the decision about which drawing stands in for it has
been made and written down. `solution-*` is the adopted template. See §3.

The other three are not the same problem and are not blocked on a drawing: `/for/[audience]` has its
own four `lp-*` boards and its own `lp-*` class layer, and `/foundation` and `/not-found` use the
`PageHero` adapter built precisely for routes V4 never designed.

⚠️ **Corrected 2026-09-01: `/insights/[slug]` has THREE artboards**, not none — `insight.dc.html`,
`insight-ai-automation-guide.dc.html` and `insight-nativephp-guide.dc.html`. They were missed because
they exist **only in canvas `(1)`**, and `scripts/artboard-diff.mjs` resolves the newest-sorted
directory, which is `(2)`. Any run touching this family must pin
`ARTBOARDS="../Homepage recreation setup (1)/"` or it silently measures nothing. See
`doc/insights-audit.md` §0.

### 6b. Twenty-six artboards are stubs

`AGENTS.md` and `brand-system.md` both describe V4 as carrying artboards *"for every route including
all 39 sub-routes"*. Files exist, but:

- **16 of 17 `service-*` artboards are 3-section stubs** — hero, a positioning line, three numbered
  tiles, ~6.4KB each. Only `service-ai-workflow-automation.dc.html` (14 sections, 40KB) is a
  complete design.
- **All 10 `case-*` artboards are 3-section stubs**, 68 lines each — and there are twelve studies,
  so `agency-production-partnership` has no artboard at all.

  ⚠️ **Resolved 2026-08-31 — see §3.** A complete case-study design does exist, in V2:
  `Zasya Solutions Website Direction/V2/case-studies/logistics-automation-system.dc.html`, 425 lines
  and eleven content sections. It died between V2 and V3 and no doc recorded it. It has been adopted
  as the case-study template, the same way the one complete `service-*` artboard was adopted for the
  seventeen services.

⚠️ **Updated 2026-08-31 for `service-*`.** The single complete service artboard has been adopted
as the template for all seventeen and the code now conforms to it (§3). The gap is unchanged as a
*fact* — sixteen drawings are still stubs — but it is no longer blocking, because the decision
about which drawing stands in for them has been made and written down.

So "port V4 as designed" cannot be verified for the case-study detail template — there
is no complete drawing to check them against. That is a scoping fact, not a defect in the code, and
it should be stated before anyone treats those two templates as audited.

### 6c. The drawings have their own §08 defect

43 of 230 multi-column grids **in the artboards** carry no `data-r` fold hook, against §08's *"a
multi-column grid without one is a bug, not a choice"* — concentrated in the `solution-*` (line 66)
and `industry-*` (line 69) two-column splits. Worth knowing before porting those sections verbatim.

---

## 7. What is correct

Recorded so the next reader does not re-audit it.

- **Tokens.** All eight §03 swatches, three hairline values kept distinct, `--rad`, the shell,
  gutter and section padding all match `chassis.css`.
- **Base type.** `.v3-h1` (Inter 700, clamp(34,4.7vw,62), ls -.036em) and base `.v3-h2` (Inter 700,
  clamp(27,3.5vw,45), lh 1.02, ls -.033em) match the book exactly. §1b is an override on top of a
  correct base, not a broken base.
- **Buttons.** `12px 22px` on a 2px border with `min-height: 44px` — the artboards' own majority
  (17 occurrences). `.v3-nav-cta`'s `10px 18px` is a local override that `Ecosystem.dc.html` draws
  verbatim.
- **The outcome card** is §05's anatomy line for line: category kicker left, index right, Inter 600
  title, accent-2 promise, body, "What you get", layer bars and `Detail →` in the foot. `outcomes`
  is `.slice(0, 3)` in code and all nine solutions supply exactly three. **No icon** — §05's ban
  holds on `/solutions`.
- **The card exception is contained.** Across all 59 page artboards, drop shadows appear in exactly
  two: Home (20) and Ecosystem (3). Every other artboard is 0. `.v3-card` / `.v3-door` usage in the
  code is confined to `page.tsx`, `ecosystem/page.tsx` and the footer band — with one exception
  worth a decision: `src/components/v3/InsightCard.tsx` (new, untracked) uses the card pattern, and
  §7 calls a third page wanting cards *"a design question, not an implementation one"*.
- **Two breakpoints**, responsive layer last, no third (§4).
- **Overflow, tap targets and the 10.5px floor: clean at 390 / 768 / 1440 on 29 routes** (§4).
- **The claims register holds** (§5e).

---

## Appendix — imagery (§10)

Input for the image phase, not a verdict.

**The credit gate is built and unfinished.** All seven Unsplash photographs still carry
`PLACEHOLDER_CREDIT` (`src/data/photos.ts`). The file throws at module load when
`NEXT_PUBLIC_ALLOW_INDEXING` flips to `true`, so **enabling indexing will hard-fail the build until
six photographer names are looked up.** Since turning indexing on is the next gate in
`03-site-ia.md` §5, this is the item most likely to block a launch. The six IDs are listed in
`react-port.md` §4c and in `photos.ts`; the seventh placement reuses one of them.

**Rules already satisfied:**

- §10 4a — the `illustrative` badge mechanism exists (`components/v3/Figures.tsx:150-162`) and is
  used on the homepage operations photo (`app/page.tsx:718-722`). Every `alt` describes the
  photograph rather than claiming it is a system we built.
- §10 4b — no stock face on a named person; the monogram stands until a real photo exists.
- The `logoStrip` / `artifacts` slots on `/solutions/[slug]` are all empty and self-hiding, by
  design. Empty is honest.
- **`team.json` no longer hotlinks.** All 27 faces are local under `public/assets/team/`. The
  "Known broken" entry in `AGENTS.md` about 27 faces 404ing on cutover is **stale and should be
  removed**.

**Assets drawn but unused.** The artboards ship 19 files in `assets/`; the site references 8. Idle
and available: `shot-deskchime.png`, `shot-dialoncloud.png`, `shot-dialoncloud-full.png`,
`shot-folioripple.png`, `shot-iamvector.png`, `hero-banner.png`. §10 ranks *"a screenshot of the
real system"* as first choice and we own all four products, so these are the cheapest upgrade
available — five product screenshots already drawn, already licensed, not on any page.

**Where §10 wants a figure and the route has none** — per the book's figure map: service pages want
a pipeline with a decision gate, solution pages a before/after, industry pages a leak map, case
studies no figure at all. Auditing which routes currently render one belongs to the image phase.

---

## How to reproduce

Both harnesses are new, read-only, and add no dependencies.

```bash
# static — the artboards as data
node scripts/artboard-diff.mjs eyebrows   # §1a census
node scripts/artboard-diff.mjs h2         # §1b census
node scripts/artboard-diff.mjs sections   # §3 section order and tone
node scripts/artboard-diff.mjs cards      # radius / shadow / lift, per artboard
node scripts/artboard-diff.mjs hooks      # §6c unhooked grids

# runtime — one build, one Chrome, one page at a time
npm run build && npx next start -H 127.0.0.1 -p 3100
BASE=http://127.0.0.1:3100 node scripts/measure.mjs
```

`scripts/measure.mjs` is the harness `brand-system.md` §8 refers to, which did not exist in this
workspace. It drives the installed Chrome over CDP using Node 24's global `WebSocket` — no
Playwright, no Puppeteer, one page at a time on a 16GB machine. It implements 2.5.8 as written
(pass on size **or** spacing) with buttons at 44, crumbs at 40 and footer links at 36 below 1080
only, because a flat 36px floor is the wrong check and reports ~60 false positives.

**Three harness bugs were found and fixed by the control run** on `/` and `/ecosystem`, which are
ported and vetted and must therefore come back near-clean:

1. A fixed sleep measured pages before their stylesheet applied — every element returned the bare
   18px line-box height and the controls reported 26 and 15 tap failures that do not exist. There is
   now a readiness gate keyed on `--acc` resolving, and it refuses to emit a measurement rather than
   emit a false one.
2. `Page.navigate` resolves on commit, not on load, so the probe could evaluate against the
   outgoing document. Fixed by waiting on `Page.loadEventFired`.
3. Contrast ignored foreground alpha and stopped its background walk early, reporting `1.12:1` for
   `/careers` hero text that actually measures about 8.7:1. Alpha is now composited over the
   resolved ground. **This is why §2a lists three invisible-text findings and not ten** — the
   others were the harness.

A harness that agrees with itself is not evidence, so §1a, §1b, §2a (all three), §2c and §3's About
row were additionally confirmed by hand against artboard and source.

Measurements: `<scratchpad>/measure/results.json`, 87 records.
