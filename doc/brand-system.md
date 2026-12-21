# Brand system — what this repo decides

The full visual language lives in **`../../Homepage recreation setup/BrandGuidelines.dc.html`** —
ten sections covering voice, logo, colour, type, the six card patterns, components, layout rhythm,
responsive behaviour, collateral and imagery. It is live markup, not a picture of markup. **Read it
there; do not copy it here.** One source of truth.

This file records only the things that document cannot: which generation wins, and the two places
where the implementation deliberately departs from it.

---

## 1. V4 is the system

Four generations exist in the workspace and three of them still read as authoritative. They are not.

| | Where | Verdict |
|---|---|---|
| V1 | `tokens.css` — Montserrat + Oxanium, turquoise `#0ccad9`, shadows, 24px radii | **Retired.** Deleted from `public/assets/` 2026-08-27; it was served publicly and imported by nothing |
| V2 | `Zasya Brand Bridge.dc.html` — Archivo, ground `#0d2528`, radius 6px | **Superseded.** This is what shipped between 2026-08-17 and the V4 port |
| V3 | `Zasya Solutions Website Direction/V3/` | **Superseded.** Ported 2026-08-17; never designed the 17 sub-routes its own nav linked to |
| **V4** | **`Homepage recreation setup/`** — the 2026-08-31 snapshot, formerly `(1)`. The older `(2)` is gone; as of 2026-09-12 one unsuffixed directory is left and it is this one (it carries `lp-lifecycle-email.dc.html`) | **The system.** Brand book + artboards for every route including all 39 sub-routes, 3 landing pages and SiteCrumbs |

### The logo colour question is closed: mint wins

`V3/Logo Lockups.dc.html` left it open — *"Either the site accent moves to cyan and the logo stays
literal, or the logo mark adopts mint and the printed artwork becomes the outlier."*

**The mark adopts mint `#10D9A3`.** The printed artwork is the outlier. `BrandGuidelines.dc.html`
§02 already proceeds on this basis; it simply never said so out loud. Recorded here so nobody
reopens it.

Note the original source, `Zasya-Branding_compressed.pdf`, is **not present anywhere in the
workspace**. The V1 tokens cited it and cannot be checked against it.

---

## 2. Two amendments to §03/§04 — the contrast floor

The brand book fails WCAG AA at two of its own stated type sizes. Measured, not estimated:

| Book says | Ratio on `--tint #EEF3F0` | Used at | |
|---|---|---|---|
| `--acc2 #0C9A75` for section kickers | **3.17 : 1** | 11px mono | fails (4.5:1 needed) |
| caption `#8AA8A8` | **2.27 : 1** | 10.5px mono | fails badly |

§03's own pairing table concedes accent-2 is *"large only"* — and then §04 sets the 11px kicker in
it. That is a contradiction inside the book, not a disagreement with it.

**The rule this repo applies:** book hexes for fills and for text at 18px and above; the darkened
pair below that.

```css
--v3-acc-ink: #097C61;  /* 4.60:1 on tint, 5.16:1 on white — kickers, metrics, links under 18px */
--v3-muted:   #547174;  /* 4.69:1 on tint, 5.26:1 on white — metric captions, meta lines */
```

Both are the **minimum darkening that clears AA while holding the hue**, re-derived against
`#EEF3F0`. The previous values (`#098166`, `#5a787b`) were computed against the old tint `#f4fafa`
and drop to **4.31** and **4.25** against the new one — they do not carry over, and neither does any
value measured before 2026-08-27.

Everything else in the book's pairing table verifies: white on ink 16.75:1, accent on ink 9.15:1,
heading on white 13.94:1, body on white 5.55:1.

⚠️ **A colour is not a brand decision once it is under 4.5:1 at 11px — it is a defect.** The a11y
branch merged just before the V3 port fixed exactly this class of problem site-wide. Porting the
book verbatim would reverse it on every page.

---

## 2c. A third amendment — the italic heading accent

**The artboards contain no italic. All 65 of them, zero occurrences.** The device below was added on
2026-09-09 on the owner's direction and is an amendment to V4, not a port of it. It is recorded here
because the next person reconciling the site against the book would otherwise read it as drift and
strip it.

**The device.** One phrase inside a heading is wrapped in an `<em>` and rendered in italic accent —
the punch word, never a whole clause. `.v3 .v3-h1 em, .v3 .v3-h2 em` in `v3.css`.

**It is not the accent the boards draw.** 24 board h1s carry an accent and **21 tint a whole row**,
which is what `PageHero`'s `accentFromLine` implements and what fourteen index heroes ship. Three
boards accent an inline phrase — `lp-lifecycle-email`, `Solutions`, `service-ai-workflow-automation`
— and the italic belongs to that third case. A further 40 board h1s carry no accent at all.

⚠️ **A heading takes one device or the other.** A tinted row has nothing left to emphasise, so an
`<em>` inside a row that already carries `.v3-h1-accent` is a mistake, not a stronger accent.

**Contrast.** `--acc` is 9.15:1 on ink and every h1 on the site sits on ink, so the h1 rule is
unconditioned. An h2 is not — it sits on whatever ground its band paints, and `#10D9A3` on white is
about **1.9:1**. Light-ground h2 accents therefore take `--acc2` (4.6:1 on white), which §2 permits
because the floor for the book hexes is 18px and an h2 starts at 27px.

**It has a load-bearing dependency.** Inter must be loaded *with* its italic face —
`style: ['normal', 'italic']` in `src/app/layout.tsx`. Without it every `<em>` in the system falls
back to a browser shear of the upright face: passable in body copy, visibly soft at the h1's clamp
ceiling of 62px. Removing that option breaks no build and silently degrades three surfaces.

---

## 3. Where the artboards are wrong about content

V4 is a visual design, not a content source — the same lesson the V3 port learned twice. Its
`Products.dc.html` describes IamVector as identity-and-access management (it is an icon and SVG
library) and still calls FolioRipple "Portfolio Automation", and `Insights.dc.html` carries
fourteen invented articles.

⚠️ **Two of the original four examples are stale for canvas `(1)` — corrected 2026-09-01.** They were
true of an older export:
- **`Team.dc.html` does not invent six colleagues.** Its script block carries the **real 27-person
  `ROSTER`** — Anil Sharma, Kshitij Sharma, Anoop Rajta, Himesh Sharma and the rest, cross-checked
  against `src/data/team.json`.
- **`Careers.dc.html` does not advertise six jobs that do not exist.** Its role list is an
  `<sc-for list="{{ roles }}">` fed from live state (`:41`), i.e. the same FolioRipple fetch the
  route uses. It invents nothing.

The rule below still stands unchanged — it is the two examples that were out of date, not the
principle.

**Port the layout; take every word from `src/data/index.ts` and `../Products Doc/`.** Numbers go
through `../../zasya-strategy/00-claims-register.md` as always — no number ships without a row.

⚠️ **A drawing can also be wrong about content it never had. Added 2026-09-12.** The category above
is the artboards asserting the wrong *words*; this is the artboards specifying layout against an
empty box. `Products.dc.html` sets the product screenshot to `object-fit: cover;
object-position: top left` — but it renders that row through
`<sc-for list="{{ products }}" hint-placeholder-count="4">` with `src="{{ p.src }}"`, a template
slot. No real capture was ever in the frame when the anchor was chosen, and against the actual
3200×2000 files `left` took the whole horizontal crop off the right edge of all four rows, by a
different amount each. Corrected to `top center`; see `doc/v4-conformance.md` §3.

**So a spec drawn over a placeholder is worth re-deriving rather than porting.** Grep an artboard for
`{{` before trusting a value that only means something once real content is in it — crops, anchors,
`min-height`, line clamps. The words have `src/data/index.ts` to check them against; these have
nothing, which is why this one shipped and stayed.

### 3a. Two promises the register does not catch, and one it should have

The 2026-08-31 snapshot adds two operational commitments that no document in
`../../zasya-strategy/` records. Neither is a number, so neither trips the claims register — and
both are promises a client can hold the company to. **Both were confirmed 2026-08-31 and shipped
as drawn:**

- **A dedicated success manager who answers the same day** (`HowWeWork.dc.html`, and again on the
  lifecycle team block). True for the agency model, which is adding dedicated growth managers.
- **The Foundation is profit-share funded** (`About.dc.html`) — a floor the company holds to in a
  lean year, rising as profit does. The *shape* of that is on the page; the **size is not**, and
  may not be added without a register row. `/foundation` states no amount either; keep them
  agreeing.

**The brand strip did not ship at all.** `lp-lifecycle-email.dc.html` names six client brands as
plain text. `LogoStrip` already refuses exactly this — *"the client's name in a logo wall IS the
claim"* — and this solution's `logoStrip` holds five of those names src-less for that reason. A
text row would have been the same assertion with the gate removed.

### 3b. Nothing has been sold, and the copy said otherwise on four pages

`/ecosystem` badged two tools **ALSO SOLD**, `/products` closed on *"These four are the ones you
can buy"*, and the homepage claimed *"every product we sell"*. None of that is true. Each product
is live on its own access terms — subscriptions on DialonCloud and Deskchime, invite-only for
agencies plus a free tier with limited AI credits on FolioRipple — and no sale has happened.

**The distinction is `Open` vs `Internal`, never sold vs unsold.** `InternalTool.status` carries
it, the pill reads `ALSO OPEN`, and the copy says *opened up* — which is the verb the graduation
flow under that table was already using. Corrected 2026-08-31.

The real terms live in `PRODUCTS[].access`, which renders on `/products/<slug>` and is the only
place they belong:

| | Access, confirmed 2026-08-31 |
|---|---|
| Deskchime | Start free, then a subscription |
| DialonCloud | Subscription |
| FolioRipple | Beta. Invite-only for agencies; free for everyone else, with limited AI credits |
| IamVector | Free. No sign-up, no attribution. Sign in only to save collections and bulk export |

⚠️ **`access` says how someone gets in, never what it costs.** A plan name or a figure is a number
and needs a register row. IamVector's public "200,000+ icons" is the same thing and is deliberately
not on this site.

⚠️ This is not a synonym swap. "Buy" asserts a transaction, the way a client's name in a logo wall
asserts a relationship — the same failure mode `LogoStrip` exists to prevent, in prose.

---

## 4. §11 gains two compositions, and the lifecycle page overrides its family

The artwork family is eight compositions now, not six: **07 one root, three trunks** (`/about`)
and **08 the ascending ladder** (`/how-we-work`), plus the book's own new rule that index pages
carry no artwork by decision. They are `FamilyArtwork` and `ProcessArtwork` in `components/v3/`.

One departure. §11 says one composition per page family, never reused — and
`/solutions/email-marketing-automation` renders `GrowthLoopArtwork`, a rising arc with a return
loop, where its eight siblings render the convergent pipeline. That page is the **"Lifecycle
Email" nav item**, not a leaf: the artboard draws it as a landing page, and the pipeline's
argument ("inputs in, outcome out") is not the argument a compounding programme makes. The
override is a field on the record (`heroArt`), so it is one page opting out rather than the rule
being loosened — **a second page wanting it is a design question, not an implementation one.**

---

## 5. One amendment to §05 — the system has six icons

§05's Do-not list for the outcome card ends: *"Add an icon. The system has no
icon set, and inventing one breaks it."*

`Home.dc.html` draws one anyway — six icons, on the building-block cards
(`ai`, `modernize`, `cart`, `email`, `code`, `cloud`). The homepage design is
vetted, so this is a decision rather than an oversight, and it is recorded here
so the next reader does not treat the cards as a mistake or the rule as dead.

**The scope is exactly six, on exactly one card pattern.** They live in
`src/components/v3/BlockIcons.tsx` and nothing else imports them. The outcome
card on `/solutions` still has none, and §05's ban holds there — which is the
distinction that keeps this an amendment rather than an opening.

Adding a seventh means drawing it into the artboards first. An icon set that
grows on demand is precisely what §05 was written to prevent, and the sentence
above is the only reason it has not.

### 5a. The set is now seventeen — anchored to `SERVICES`, 2026-08-31

The scope above was extended, deliberately, and the anchor is the point.

The ask was visual weight on the solution pages, which carry one hero artwork
and then nothing but type. The first idea was an icon per Scope line. **That was
rejected**: 54 lines across the nine solutions, needing roughly eleven invented
concepts to cover them, and a keyword pass could not even classify 13 of the 54.
A set defined by loose concepts has no natural edge, which is exactly the
open-ended growth §05 exists to stop.

**The set is instead one icon per `SERVICES` record.** Seventeen services,
seventeen icons, five of which are the original six reused — `code` C1, `ai` A1,
`cloud` R1, `modernize` R2, `email` G1. Twelve are new. `cart` stays homepage-only.

The property that makes this an amendment rather than an opening: **the set
cannot grow without a new service existing.** An eighteenth icon requires an
eighteenth service, which is a business decision made elsewhere and recorded in
`src/data/index.ts`. That is a real edge, where "a concept that needed a picture"
is not.

They render on the capability stack on all nine `/solutions/*` pages and on the
related-services grid on all seventeen `/services/*` pages, through
`GridCellLink`'s `icon` prop. `SERVICE_ICON` in `components/v3/BlockIcons.tsx` is
the map and is exhaustive; `serviceIcon()` returns `null` for anything unknown,
so a new service renders no icon rather than a wrong one.

⚠️ **No plate outside the homepage.** `.v3-block-icon` is a 16px-radius rounded
plate. §07's "no rounded card corners" is scoped to Home and Ecosystem (§7
below), so everywhere else the icon renders bare in `--v3-acc-ink` via
`.v3-cell-icon` — a plate inside a hairline cell is a second card shape inside a
card.

Geometry is unchanged from the original six and every one of the seventeen holds
it: 24×24 viewBox, 1.75 stroke, round caps and joins, `currentColor`. Checked as
a contact sheet rather than one at a time, which is how `process` and `tools`
were caught rendering optically lighter than their siblings and rebalanced.

### 5b. Two more, for the `/for/` audit pages only, T-30340

`doc` (a written document) and `truck` (a freight operator's core) were added to
`BlockIcons.tsx` because the approved landing-page mockup (T-29185) draws them
beside `seo` and `video` on the freight page's "What you get" cards. The set is
now twenty glyphs. They are **not** service icons: `SERVICE_ICON` does not map to
them, so the solutions and services pages are unchanged. Same geometry (24×24,
1.75 stroke, round caps and joins, `currentColor`), rendered bare in
`--v3-acc-ink`, `aria-hidden`.

Rule for the cards: a wedge's `deliverableIcons` is one icon per deliverable, so
a grid has an icon on every card or on none. The two Shopify pages and the
email-agency page carry none because their cards do not each fit a glyph.

---

## 6. Three type tokens where the book and the drawings disagree

§04's type scale is a table of specs. Where a spec and the artboards conflict,
the artboards win **only** when they are unanimous — one drawing disagreeing
with the book is a drawing to fix, not a rule to change. These three are
unanimous, and all three were shipped to the book's numbers first.

### 6a. The section eyebrow is not the card kicker

The book has one small-mono row: *"Kicker · Mono 400 · 11 · ls .14em ·
uppercase"*. That is the label on a **card**. Every artboard also carries a
second, larger mono label above a section heading — **Mono 500 · 12.5px ·
ls .02em · sentence case**, accent 2 on light and accent on dark — and the book
never names it.

`.v3-eyebrow` had been built to the kicker row, so every section on the site
opened with `INDUSTRIES` where the design says `Industries`. Fifteen artboards
set the section eyebrow identically; none of them uppercase it. `.v3-eyebrow`
now carries the section spec. Card kickers were never on that class
(`.v3-layer-n`, `.v3-post-cat`, `.v3-case-lane` and friends) and are unchanged.

### 6b. An H2 under an eyebrow is a lighter cut

The book sets H2 at *Inter 700 · clamp(27,3.5vw,45) · lh 1.02*, with the
−.045em optical hang every heading carries. The artboards use two H2s and are
consistent about which goes where:

| | Weight · size · leading | Hang |
|---|---|---|
| Under an eyebrow (Home ×9, Ecosystem ×1) | 600 · clamp(30,4vw,52) · lh 1 | none |
| Opening a section alone (About, Team, Careers, CaseStudies, Products, HowWeWork ×7) | 700 · clamp(30,4vw,54) · lh 1 | −.045em |

~~The eyebrow-led form is the one `SectionHeader` renders, so the 600 lives on
`.v3-sechead .v3-h2` and `.v3-h2` keeps the book's numbers.~~

⚠️ **This was wrong, and the code has said so since 2026-08-28 — corrected here 2026-09-11.**
The table above rests on a count of ten drawings. `node scripts/artboard-diff.mjs h2` counts all
fifty-nine:

    700 · clamp(27,3.5vw,45) · lh 1.02 · ls -.033em    87×, 14 files, hang 87/87
    600 · clamp(30,4vw,52)   · lh 1                    10×,  2 files, hang  0/10

The ten *are* the 600 — and they are Home and Ecosystem, the same pair §7 already records as drawn
differently. So the 600 is those two artboards' cut, not the system's, and putting it on
`.v3-sechead .v3-h2` applied a two-page exception to every section header on the site.

`v3.css:820-836` reversed it: base `.v3-h2` is the book's 700 cut and carries the hang, and the 600
is opt-in through `.v3-sechead--display`, which only Home and Ecosystem pass (`cut="display"`).
See `doc/v4-conformance.md` §1b. **Read the CSS, not this table, for which cut is the default** —
a page conforming to the paragraph above would be reintroducing the defect.

**Open, unchanged:** the bare form's size is 30–54 in the drawings against the book's 27–45. Nothing
renders it through a shared class yet, so it has not been touched.

H1 is *not* in this list — seventeen artboards agree with the book at Inter
700, and Home's hero at 600 is one deliberate instance, overridden locally.

### 6c. Ledes and buttons

Lede: **16.5px / 29px**, in 24 places across the artboards, against the book's
"16–17 · lh 28–30". The range is right and the site sat at the bottom of it.

Buttons: **padding 12px 22px on a 2px border**, in all fifteen the artboards
draw. Ours were 13px 24px on 1.5px. The book specs neither, so there is no
conflict — only a default that had never been checked against a drawing. Ghost
buttons take `rgba(255,255,255,.22)`.

---

## 7. The hairline grid is the system. Home and Ecosystem are the exception.

§07 is the most emphatic sentence in the book:

> hairline grid — not gutters — is the most recognisable thing about the
> layout. No drop shadows. No rounded card corners.

`Home.dc.html` draws all three: `gap:16px` gutters, `border-radius:var(--rad)`,
and a `translateY(-4px)` + `0 18px 40px -22px` hover shadow on every card grid
it has. So does `Ecosystem.dc.html`.

Before treating that as licence to change anything, count:

| | Artboards |
|---|---|
| 2px hairline grid | **51** |
| 16px gutter + bordered, rounded, lifting cards | **2** — Home, Ecosystem |

Home contains **no** hairline grid at all.

By §6's rule — the drawings beat the book only where they are unanimous — the
book stands. It is simply that the two pages carrying the ecosystem argument
are drawn the other way, and both are vetted. So:

- **`.v3-hgrid` is the default and is correct on the other 51 pages.** Do not
  convert them, and do not read the homepage as evidence that the system
  changed.
- **`.v3-cardgrid` / `.v3-card` are scoped to Home, Ecosystem and the footer's
  family band** (`SiteFooter.dc.html` draws that band as three separate cards
  on a 12px gutter).
- **A third page wanting cards is a design question, not an implementation
  one.** Draw it first.

One recipe serves all of them — `.v3-card` and `.v3-door` share a selector. A
fifth private variant of *white card, 2px line, lifts on hover* is how a design
system stops being one.

### The rhythm that goes with it

`.v3-sechead` owns the gap between a section header and whatever follows it,
and it is the **only** thing that may set it. The artboards put `margin-top:40px`
on the block itself, where it is the sole source of that gap; copying that
number onto a block *and* keeping the header's margin doubles it. That shipped:
four homepage sections sat at 86px and four at 46px, alternating down the page.

The value is **36px** — the artboards' own majority (36 in 18 places, 34 in
three, 38 in one; Home alone says 40). One number, held in one rule.

---

## 8. The footer's tap floor is a touch rule

§06 states it flatly, with no width attached:

> Buttons and primary links. List and footer links get 36px minimum. A
> block-level link is a tap target whatever its type size — only a link sitting
> inline inside a run of prose is exempt.

`react-port.md` §1 puts `.footer-link { min-height: 36px }` **inside
`@media (max-width: 1080px)`**, and `SiteFooter.dc.html`'s own `<style>` sets no
desktop floor at all. So unlike §6 and §7 this is not the drawings out-voting
the book on a visual — it is the book stating an accessibility rule and the
drawings scoping it to touch.

**The drawings are right, and the arithmetic is why.** Applied at every width,
the floor made each footer row 36px of target plus an 11px gap — a **47px
pitch** where the artboard draws 16.8px of text on the same gap, a **27.6px
pitch**. That ran the whole footer at roughly 1.7× its drawn height, and the
services band at 43.8px against 24.6px. It is the single largest visual
difference the footer had left.

Dropping it above 1080 costs nothing at WCAG AA. **2.5.8 Target Size (Minimum)
is met by a 24×24 target *or* by spacing** — an undersized target passes when no
other target's 24px-diameter circle intersects its own. At a 27.6px pitch the
centres are 27.6px apart against the 24px the test needs, so the artboard's own
desktop footer passes on spacing, with room.

Below 1080, where the pointer is a finger, the full 36px is back.

### What this does **not** change

- **Buttons keep 44px** everywhere — AAA, and a house choice.
- **Breadcrumbs keep 40px** at every width. The trail is a single horizontal
  row, so the floor sets the bar's height and costs no vertical rhythm; there is
  nothing to buy by scoping it.
- **Cards, nav and list links elsewhere** are untouched. `[data-fl]` is
  footer-only — nine uses, all in `Footer.tsx`.

### The harness was enforcing the house rule, not the standard

`measure.js` had a flat 36px floor for every link, which would have reported
~60 false positives the moment this landed. It now implements 2.5.8 properly —
pass on size (≥24×24) or on spacing — with buttons still held to 44. Leaving a
check wrong so it stays green is worse than the defect it hides.
