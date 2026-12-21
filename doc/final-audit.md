# Final pre-production audit

**Date:** 2026-09-02 · **Branch:** `v4-company-insights-conformance` · **Scope:** the whole site —
design conformance, unused files, copy, the docs that describe them, and the 2026-08-28 Search
Console export.

Six route families were already closed against the V4 artboards
(`v4-conformance.md`, `company-audit.md`, `insights-audit.md`). This pass is the one that looks at
all of it at once and answers a different question: **can this go to production?**

**Verdict: go, once it is merged.** The site is in good shape and measurably better than when this
pass started. The one blocker this audit opened — the WordPress cutover — **closed during the pass**
(§8.1): the CMS is already live on its own host and the code now points at it. What remains is a
merge and three environment values.

---

## 0. The headline: the runtime pass finally ran

Every prior audit closes with the same line — *"`scripts/measure.mjs` was not run; headless Chrome
did not start in this environment."* Four documents record it as open. **Chrome is installed at
`/Applications/Google Chrome.app`, so it ran.**

That matters more than a missing checkbox. `company-audit.md` §0a changed the hero ground on **every
route on the site** and closed with the honest caveat that rising contrast ratios were *"a
prediction, not a measurement."* This is the measurement.

| Probe | Result |
|---|---|
| horizontal overflow | **0** |
| tap targets under the floor | **0** |
| text under 10.5px | **0** |
| contrast below AA | **0** |
| orphan / wrap stretch | **0** |

**108 measurements — 36 routes × 390 / 768 / 1440 — 0 harness errors.** `ROUTES` was extended by the
four `/for/*` wedge pages, which no harness had ever loaded and which are the only routes carrying
their own `lp-*` layer instead of the shared `.v3-*` chassis.

**That clean sheet is the second run, not the first.** The first found four contrast defects, three
of them real and live. They are §1.

---

## 1. Contrast — three live defects the wedge and service pages had been shipping

None of these are new code. All three are the *same* three defect classes `v4-conformance.md` §2
closed in August — on pages that were written after that pass and never re-measured.

### 1a. Light-ground body prose on a dark band · `.v3-cell-body--prose` · **2.74:1** · 21 routes

`services/[slug]/page.tsx:721` renders `<p className="v3-cell-body--prose">` inside a
`HairlineCell bg="ink2"` on the page's `deep` band. The class sets `#4d6e71`, which is 5.58:1 on
white — correct for the ground it was designed against — and **2.74:1 on `--ink2`**.

The dark overrides that should have caught it (`v3.css:989`, `:987`) name `.v3-cell-body`. The
prose cut is applied *on its own*, not alongside the base, so neither rule ever reached it.

This is a side effect of §3's service-metre fix on 2026-08-31, which introduced the three ink bands
mid-page. Reading the diff would not have found it; the colour is right where the class was first
used and wrong where the metre change later put it.

**Fixed** — `.v3 [data-celld] .v3-cell-body--prose` and `.v3-hcell--ink2 .v3-cell-body--prose` now
take the same `rgba(255,255,255,0.5)` floor as the base, placed *below* it as the `v3.css` header
rule requires.

### 1b. The banned muted pairing, on all four wedge pages · **3.73:1**

`#6c8a88` at 13.5px (`.wedge-card-sub`), 12px (`.wedge-proof-note`) and 11.5px
(`.wedge-field span` — the form's field labels). The `v3.css` header states the rule outright:
*"NO TEXT UNDER 18px IN `--acc2` OR `#8AA8A8`. Use `--v3-acc-ink` and `--v3-muted`."*

**Fixed** — all three now `var(--v3-muted)`, 5.26:1 on white, same hue.

### 1c. `--acc2` on white at 13px · **3.17:1** · `.wedge-proof-link`

The exact pairing the header rule names, with the exact ratio it quotes. "Read the full build →" is
the only outbound proof link on each landing page.

**Fixed** — `var(--v3-acc-ink)`, 5.16:1.

### 1d. The fourth finding was the harness, not the site

The probe reported `label` "Company" at **1.00:1**, white on white, once per wedge page. It is the
**honeypot** — `aria-hidden="true"`, `tabIndex={-1}`, and invisible on purpose, because a bot that
can read it fills it and gets dropped by `/api/contact`.

`measure.mjs` already skipped `.v3-sr-only`, `[hidden]`, `<noscript>` and clip-based screen-reader
text. It now skips `[aria-hidden="true"]` subtrees too. This is the same correction §4 of
`v4-conformance.md` made when 17 wrap findings turned out to be harness bugs: **a probe that cries
wolf on intentional invisibility is a probe nobody reads.**

---

## 2. Typography — clean, and the "wrong font name" question is answered

**There is no wrong font name anywhere in the repo.** Checked directly:

- `layout.tsx:19-21` loads exactly three faces through `next/font/google` — Inter, Roboto,
  JetBrains Mono — which is exactly what BrandGuidelines §04 draws and what a census of the canvas's 76 `.dc.html`
  artboards confirms (`JetBrainsMono` 1083 uses, `Inter` 920, `Roboto` 11).
- Every consumer goes through `--v3-display` / `--v3-sans` / `--v3-mono` (`v3.css:59-61`). **Zero**
  hardcoded families in any `.tsx` or `.css`; the eleven `fontFamily` values in the artwork
  components are all `var(--v3-mono)`.
- The only `Oxanium` strings left in the codebase are three comments explaining that it was removed.
- The runtime pass reads the computed faces on every route: no drift.

The one place the brand faces do **not** apply is `src/app/opengraph-image.tsx`, which renders at
the edge with `fontFamily: 'sans-serif'`. That is a constraint of the OG image runtime, not a
defect, but it does mean the social card is the one Zasya surface not set in Inter. Recorded, not
changed.

---

## 3. SEO — the measurable half of the GSC question

Numbers below are from the built HTML of all **100 routes in `sitemap-0.xml`**, not from the source.

| | Before | After |
|---|---|---|
| `<title>` with **no brand at all** | **21** (17 services + 4 pillars) | **0** |
| `<title>` with the brand **twice** | **6** | **0** |
| `<title>` over 60 chars, excluding article pages | **19 of 45** `seoTitle` strings, plus 5 page-level titles | **0** |
| `<meta description>` over 160 chars | **16 rendered**, **29 of 45** in the data | **0** |
| Longest description | **481** (`/products/folioripple`) | **≤160** |

### 3a. Two opposite bugs from one cause

The root template is `'%s — Zasya Solutions'`. A route either lets it fire or sets
`title: { absolute }` to suppress it. Both choices were being made wrongly, in opposite directions:

- **`/services/[slug]` (21 routes) and `/solutions/[slug]` set `absolute`** — and those were exactly
  the `seoTitle` strings that never had a brand suffix typed into them. Result: 21 service and
  pillar pages shipped a `<title>` with **no brand in it at all**.
- **Five routes passed a plain string that already spelled the brand** — `/privacy-policy`,
  `/refund-policy`, `/terms-and-conditions`, `/foundation` and the 404 — so the template appended it
  a second time: *"Privacy Policy | Zasya Solutions — Zasya Solutions"*.

The site also used **two separators** for the same job: `|` hardcoded in 21 data strings, `—` in the
template.

**Fixed by making one rule true everywhere.** The brand suffix is out of the data (21 strings
stripped); `/services`, `/solutions`, `/case-studies` and `/products` now call the existing
`pageMeta()` helper instead of hand-building the same four-key object; and `pageMeta` gained one
optional `titleAbsolute` flag for the single legitimate exception — `/about`, where "About Zasya
Solutions" is the phrase people search and the brand is the subject rather than the signature.

### 3b. Products were the one family with no authored SEO strings

`/products/[slug]` composed its title as `${name} — ${tagline}` and served **`heroDesc` — the hero's
body paragraph — as the meta description**, at 384 to 481 characters on all four products.
IamVector's title ran to 122.

`PRODUCTS` now carries `seoTitle` and `seoDesc` like every other content family. Titles are 30–41
characters, descriptions 111–147.

### 3c. WordPress excerpts were cut mid-word at 200

`wp.ts` did `.slice(0, 200)`, which is both past what Google prints and a cut that lands wherever it
lands — 15 of the 30 article pages ended their description in the middle of a word. `desc` feeds the
meta description, the OG description *and* the `/insights` card, so one bad cut appeared three
times. Replaced with `clampExcerpt()`: last word boundary at or before 157, ellipsis, always ≤160.

### 3d. Article titles are over 60 on purpose

25 `/insights/*` pages still exceed 60 characters, because the `<title>` is the article headline.
That is normal for editorial content and the headline is the ranking asset — trimming it would mean
rewriting the H1 too. **Left alone, deliberately.** Note that ~2/3 of these are WordPress posts,
where we could not author a separate SEO title without building the override map AGENTS.md
explicitly warns against.

One is a WordPress content defect worth reporting upstream: *"The Doherty Threshold to Improve
Performance| Laws of UX"* is missing the space before its pipe.

---

## 4. Search Console reconciliation — the cutover will not cost traffic

Source: `zasyasolutions.com-Performance-on-Search-2026-08-28/Pages.csv`, 132 indexed URLs (131 on
this domain plus one on `samadhanadmin.`).

**Replayed every one against the production build. 131 of 131 return 200.** No 404s, no 5xx, no
redirect loops.

| Hops to 200 | URLs |
|---|---|
| 0 (direct) | 1 |
| 1 | 11 |
| 2 | 118 |
| 3 | 1 |

**The 2-hop majority is `trailingSlash: true`, and it is not a defect.** Next normalizes the slash
*before* it evaluates custom redirects, so `/our-company/career` → 308 → `/our-company/career/` →
308 → `/careers/`. Google follows chains of this length without loss.

It does mean something for `next.config.ts`: **35 of the 85 literal `source` entries are the
unslashed variant of a rule, and they can never match** — normalization fires first. They are dead
config. **Left in place deliberately**: they cost nothing, and they become live the moment anyone
changes `trailingSlash`. Recorded here so the next reader does not spend an afternoon proving it.

The single 3-hop URL is `/resources/blog/e-commerce-growth-strategy-…`, which lands on
`/industries/ecommerce/` via a retired-post rule. Correct destination, one hop more than needed.

---

## 5. Copy

### 5a. Spelling was mixed and is now not

The site ran both spellings of the same words, sometimes on the same page: `modernization` 97 /
`modernisation` 5, `optimization` 43 / `optimisation` 8, `organization` 15 / `organisation` 5,
`prioritize` 6 / `prioritise` 5.

House style is **American `-ize`** — already the majority everywhere, and it matches the GSC query
set. **102 occurrences normalized across 11 files**, plus `fulfilment` → `fulfillment` (the site
had both in visible copy) and `modelling` → `modeling`. Verified: zero `-ise` forms remain outside
the genuine exclusions (`promise`, `enterprise`, `expertise`, `otherwise`, …).

Deliberately **not** touched: `ProgrammeTeam` and other identifiers, and the British spellings
inside code comments in files with no copy in them — renaming a component is not a spelling fix.

### 5b. Claims register — still clean

All 26 stripped strings from `00-claims-register.md` return zero live occurrences. Gojiberry's real
numbers survive on both surfaces. Nothing in this pass introduced a figure: every title and
description rewrite is a **trim of wording that was already on the page**.

DialonCloud still says *"No AI in the product"* — the honesty flag `Products Doc/README.md` cares
about most — and IamVector is nowhere described as identity and access management.

### 5c. `Products Doc/` documents twelve products; the site ships four

Eight carry finished Part-1 website copy in the marketing voice, shaped for `src/data/index.ts`.
`PRODUCTS` has four. Missing, with copy ready to lift:

| Product | Doc | Blocker |
|---|---|---|
| SEO Agent | `seo-agent.md` | favicon only — needs a real logo |
| HRM Insights | `hrmreports.md` | favicon only — needs a real logo |
| YouTube Copilot | `youtube-ai.md` | has logo + dark variant |
| Smriti By Zasya | `smriti.md` | has app icon |

**Backlog, by decision. It does not block production** — the four live products are complete,
honest and measured. But it does mean the ecosystem story ("we run our own business on what we
build") is being told with a third of its evidence.

---

## 6. Unused files

- **`public/assets/v3/` — deleted.** Five files, a whole leftover directory from the V3 generation,
  referenced by nothing.
- **No unused modules.** Every file under `src/components`, `src/lib` and `src/data` has an
  importer. The four names AGENTS.md still listed as dead code — `CAREERS`, `COMPANY_FAQ`,
  `ClientTestimonialCard`, `V2RoleList` — are all gone; only comments explaining their removal
  remain. AGENTS.md corrected.
- **No broken asset paths.** Every `/assets/**` and `/videos/**` string in `src` resolves to a file.
- **20 unreferenced files remain in `public/assets/`, and they stay.** Seven product/brand logo
  variants and seven `placeholders/artifact-*.svg`. These are **not** obviously dead: the proof
  layer is self-hiding by design and AGENTS.md records all 16 asset slots as deliberately empty
  pending written permission. Deleting a staged asset is easy; noticing later that it was staged is
  not. **They need a decision, not a sweep.**

---

## 7. Docs

| Doc | State |
|---|---|
| `AGENTS.md` | **Corrected.** It claimed *"No production deploy job… no path to production at all."* `deploy_production` has existed since 2026-08-29 — branch `main`, manual, and it aborts unless the target `.env` has `NEXT_PUBLIC_ALLOW_INDEXING=true`. The dead-code list and the Deploy section were rewritten, and the `WP_API_URL` cutover blocker is now stated under Env where someone deploying will actually see it. |
| `doc/site-copy.md` | **Marked stale, spelling synced, re-derivation deferred.** Header said *"Accurate as of 2026-08-20"*, before the whole V4 port. Measured: pull every blockquoted sentence ≥50 chars and grep `src/` for it — **95 of 189 no longer exist**. Three sections on `/` alone are undocumented (*"Where we usually enter"*, *"How engagements run"*, *"Insights"*). The 13 British spellings were fixed in place; the structural rewrite is a backlog item, and the file now says so at the top instead of pretending. |
| `v4-conformance.md`, `company-audit.md`, `insights-audit.md` | Accurate. Their *"`measure.mjs` was not run"* caveats are now discharged by §0 above. |

---

## 8. Production readiness

### Blockers — one closed in-pass, two remaining

1. ~~**`WP_API_URL` points at the domain this site takes over.**~~ **CLOSED during this audit.**

   The finding was real: the value — and the fallback in `src/lib/wp.ts` — was
   `https://zasyasolutions.com`, both the WordPress REST origin and the cutover target. The moment
   Next served the apex, `/wp-json` would be gone; `fetchWordPressPosts()` catches and returns `[]`,
   so `/insights` would drop from **29 posts to 18, silently**, and all **11** `/insights/<wp-slug>`
   URLs would 404.

   **The count is 11, not ~80** — cms serves 84 posts, but 65 are in `RETIRED_POSTS` and 8 are
   `Case Study`, so 11 reach the hub (`server-sitemap.xml` lists exactly 11; `check-guides.mjs`
   reports 18 local + 11 = 29 in the corpus). A smaller blast radius than the raw post count
   suggests — but **the 11 include `what-is-ziptie-ai-search-analytics` and `what-is-nativephp-…`,
   the two largest sources of impressions in the whole GSC export (11,100 combined)**, so the loss
   would have landed precisely on the traffic worth protecting.

   **The CMS move had already happened; only the code had not been told.** Probed 2026-09-02:

   | Check | `cms.zasyasolutions.com` |
   |---|---|
   | `/wp-json/wp/v2/posts` | **200** |
   | `x-wp-total` | **84** — identical to the apex |
   | featured media host | `cms.zasyasolutions.com/wp-content/uploads/**`, already allowlisted |
   | `robots.txt` | `Disallow: /` |
   | our use of `post.link` | **none** — no cms URL can leak into the site |

   `WP_API_URL` and the `wp.ts` fallback now both point at cms, so an **unset** variable is safe
   rather than fatal. The apex entry in `images.remotePatterns` is kept and labelled legacy: the
   data cache holds the feed for 3.5 days, so entries written before the switch still carry apex
   image URLs and would render as broken covers if the pattern were dropped today. It can go 3.5
   days after the first production deploy, or immediately after one
   `POST /api/revalidate-insights`.

   ⚠️ **One thing this leaves open, on the WordPress side.** cms is kept out of the index by
   `robots.txt` alone — its pages still serve `<meta name="robots" content="index, follow">` and a
   **self-canonical**. Relax that robots.txt and cms instantly becomes a duplicate of every
   `/insights` article. The durable fix is `noindex` on cms, or a canonical pointing at
   `zasyasolutions.com/insights/<slug>`. A CMS setting; this repo cannot do it.

2. **Nothing is merged.** 45 modified files and 4 new ones sit on `v4-company-insights-conformance`;
   `deploy_production` runs `git reset --hard origin/main`.
3. **Three env values decide whether the site is visible or measurable**, all unset locally:
   `NEXT_PUBLIC_ALLOW_INDEXING`, `NEXT_PUBLIC_GA_ID` (GA4 `G-SG7HLJCCER`, gtag.js — it replaced
   `NEXT_PUBLIC_GTM_ID` on 2026-09-11), `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. CI gates the first.
   **Nothing gates the other two**, so the site can ship indexed and unmeasured — which is the worst
   version of a launch, because the traffic change is invisible. `NEXT_PUBLIC_*` is inlined at build
   time, so adding the ID to the target `.env` without rerunning the deploy ships no tag.

### Cleared in this pass

- The runtime conformance pass, run and clean (§0).
- Three live contrast defects (§1).
- Every metadata defect measurable from the build (§3).
- Every indexed URL verified to resolve (§4).
- `global-error.tsx` added: the tree had **no error boundary anywhere**, so an uncaught client error
  rendered Next's unstyled default page on the domain Google is about to index.
- Lint back to its documented baseline — the three `react/no-unescaped-entities` errors on
  `/careers` are fixed; the 4 `react-hooks/set-state-in-effect` errors are pre-existing and
  untouched (`ContactForm.tsx:27`, `RoadmapEstimator.tsx:243` and `:373`, `Nav.tsx:237`).

### Open, deliberately

- **Four products documented and unshipped** (§5c).
- **20 staged-or-dead asset files** awaiting a decision (§6).
- **`site-copy.md` needs structural re-derivation** (§7).
- **`.v3-prose` runs a 68ch measure against a drawn 820px column** — `v4-conformance.md` §2d, reaches
  five closed families, needs its own pass.
- **Four FAQ blocks outside the drawn 3–5 range**; `/products/folioripple` runs nine.
- **The Eugene testimonial is still unnamed** — three TODOs in `src/data/index.ts` for the real
  name, title, headshot and LinkedIn, on a testimonial that renders on `/ecosystem` and a case study.
- **The newsletter has no list.** `POST /api/subscribe` emails an address to
  `CONTACT_NOTIFY_EMAIL` and stops. No storage, no unsubscribe, because there is nothing to leave.
- **`/team` renders one flat group against six drawn** — FolioRipple roster backlog, fixes itself.
- **`opengraph-image.tsx` renders in `sans-serif`**, the one Zasya surface not set in Inter (§2).

---

## 9. Meta intent — the positioning audit · 2026-09-02

§3 fixed metadata **mechanics**: lengths, the brand suffix, duplicated brands, a 481-character
description. It never asked whether the words were the right words. This section did, reading every
title and description on the 100 sitemap routes against `../../zasya-strategy/01-positioning.md` —
the ecosystem model, the four Layers, and the five language rules — plus what answer engines read.

**The finding in one line: the pages were repositioned, the machine-readable layer was not.**

### 9a. The entity layer was still selling the old positioning

`/` said *"Digital Ecosystem Builders"* and `llms.txt` said *"builds connected digital ecosystems"*,
while the Organization schema, the fallback `<title>`, the OG title, the Twitter title and **the
generated social card** all still said **"Meaningful automation for modern businesses"** — a tagline
that appears **nowhere in `zasya-strategy/`**. Eight places. LLMs and knowledge graphs read JSON-LD
preferentially, so this was the worst surface to leave stale.

Two further schema defects on the same node:

- `description` opened *"Zasya Solutions is an AI automation and custom systems partner…"* — leading
  with the one word §4 rules out. **"Not an AI company."**
- `knowsAbout` was ten service names with nothing in it about connecting systems — the 17-item menu
  §7 says the ecosystem model replaced.

**Fixed.** One `BRAND_TITLE` and one `BRAND_DESCRIPTION` in `layout.tsx` now feed the fallback title,
both card titles and the Organization description; `slogan` carries the positioning line;
`knowsAbout` is led by Digital Ecosystem Engineering, Systems Integration, API Integration and
Workflow Automation. The OG card is redrawn and its two `alt` strings match it.

### 9b. Two social-card defects found while verifying, neither in the original scope

| # | Defect | Scope |
|---|---|---|
| 1 | **The five catalogue index pages shipped a card for the homepage.** `/services/`, `/solutions/`, `/case-studies/`, `/industries/`, `/products/` set only `title` and `description`, so Next handed them the root `openGraph` wholesale — homepage title, homepage description, `og:url` pointing at `/`. | 5 routes |
| 2 | **`og:image` was a 308 on six routes.** Left implicit, the `opengraph-image.tsx` file convention emits `/opengraph-image?<hash>` with no trailing slash, and `trailingSlash: true` redirects it. `seo.ts` already documents why that breaks scrapers; routes using `socialMeta` emitted the slashed 200 form, the root and the five indexes did not — so **the homepage was one of them.** | 6 routes |

Defect 1 is the same class `company-audit.md` §5a recorded as fixed on eleven company routes. The
five catalogue indexes were outside that pass and kept it. **All six routes now use `pageMeta()`**,
which is where the correct behaviour already lived.

### 9c. Copy that sold the layer instead of the connection

Language rule §8.3: *"If a sentence would still be true about a list of unconnected projects, it is
the wrong sentence."*

- **`/about`** carried the pre-ecosystem positioning verbatim — *"helping growing companies modernize
  software, automate operations, and put AI to work"* — on the page a buyer reads to find out who
  you are. Rewritten around connecting what a company already runs.
- **The five index descriptions** were capability lists, true of any agency with the same menu.
- **10 of 12 case studies opened `See how Zasya built…`** — 18 characters of no information at the
  front of every snippet, a CTA where an answer engine wants a fact, and a near-identical opener
  across a whole family. **Now 0.**
- **The flagship proof was missing from its own meta.** Positioning Pillar 1 calls the Trend
  Transport ↔ MySpaCover handoff *"the ecosystem argument demonstrated rather than asserted"* and
  *"the single strongest asset in the company."* Both case studies described standalone builds and
  **no description on the site mentioned the connection.** Both now carry it, in both directions,
  from facts already in the `whatWeBuilt` lists — no new claim.

### 9d. Three language-rule violations

Rule §8.4: *"Never lead with a model or vendor name."*

| Route | Was | Now |
|---|---|---|
| `/services/email-marketing-systems` | Klaviyo Build & Management | Email Marketing Systems, Klaviyo Builds |
| `/case-studies/gojiberry-klaviyo-automation` | Klaviyo Email Automation Case Study | Ecommerce Email Automation, Klaviyo |
| `/case-studies/the-beard-club-ecommerce-platform` | Shopify Ecommerce Platform Case Study | Ecommerce Platform Rebuild, Shopify |

Each keeps the platform term for search intent; none opens on it. Rule §8.2 fixes the five Layer
names as proper nouns — `/`'s description, `llms.txt` and the OG card lowercased them, and now do
not.

### 9e. What the numbers do and do not show

| Measure | Before | After |
|---|---|---|
| Titles over 60 chars, excluding article pages | 0 | **0** |
| Descriptions over 160 | 0 | **0** |
| Brand missing / duplicated in `<title>` | 0 / 0 | **0 / 0** |
| `og:url` not matching the page's own canonical | 5 | **0** |
| `og:image` in the redirecting form | 6 | **0** |
| `See how Zasya built…` openers | 10 | **0** |
| Places the retired tagline ships | 8 | **0** |
| Descriptions naming the flagship handoff | 0 | **3** |
| Duplicate descriptions across non-article routes | — | **0** |
| Connection language, keyword proxy, non-article routes | 13/71 | **22/71** |

⚠️ **On the coverage number, and how it moved.** The proxy is a fixed regex —
`ecosystem|connect|wired|integrat|handoff|between systems|one system|end to end` — and it was **not
re-picked at any point to produce a better figure**. After the top-of-funnel pass alone it read
**13/71 → 15/71**, which was reported as the honest and unimpressive result it was. It reached
**22/71** only after §9g rewrote the 28 depth pages.

It still under-counts. `/case-studies/` reads *"hand work to each other, system to system"* and
`/products/` *"run our own company on"*; the proxy catches neither. Treat it as a floor, and the
per-surface list as the real account.

### 9f. Open — nine wedge numbers with no register row

`src/data/wedges.ts` ships `$2,400` ×3, `$500` ×2, `$750` ×3, `11 DTC`, `12-minute` ×2,
`15-minute`, `five-day`, `three-day`. `00-claims-register.md` was last edited 2026-08-20, before the
wedge pages landed, and has **no wedge section at all**. Two of these are in live meta descriptions.

**Nothing in `zasya-strategy/` was edited** — one source of truth, and the register is not this
repo's to write. Proposed categorisation, for a decision:

| Number | Kind | Reading |
|---|---|---|
| `$2,400`, `$500`, `$750`, `five-day`, `three-day`, `12-minute`, `15-minute` | **Offer terms** | Prices and durations Zasya sets. A register row records them; it does not license them. |
| **`11 DTC and wellness brands`** | **Work-volume claim** | A count of past work. This is the one that behaves like `68% faster dispatch` and needs evidence behind it. |

### 9g. The depth pages — the call above was wrong, and the GSC export says so

This section originally recorded a decision to leave the 21 service, 9 solution and 3 industry
descriptions keyword-led, reasoning that *"these pages rank on intent"* and a rewrite would dilute
it. **That reasoning does not survive the data.**

Checked against `zasyasolutions.com-Performance-on-Search-2026-08-28`:

| Check | Result |
|---|---|
| New-site `/services/*`, `/solutions/*`, `/industries/*` routes | 33 |
| …that appear anywhere in the GSC export | **1** — `/industries/ecommerce`, 34 impressions, **position 36.7, 0 clicks** |
| `/services/*` total, all URLs | 655 impressions, **4 clicks** |
| `/solutions/*` total | 46 impressions, **0 clicks** |
| Best non-brand commercial query | *"devops as a service"* — 2,823 impressions, **position 54.4, 0 clicks** |

Every service and solution URL carrying impressions is an **old-site** path —
`/services/application-development/…`, `/services/digital-journey/…`, `/industries/edtech`,
`/solutions/email-marketing` — at positions 20–55. **There is no ranking equity on the new URLs to
protect**, because the new URLs have never ranked. Preserving keyword-list descriptions was
protecting nothing.

**So all 28 were rewritten** — 17 services, 4 service pillars, 4 solutions whose descriptions were
noun lists, and the 3 industries. The other 5 solutions were already problem-first and were left
(`workflow-automation` opens *"Every week your team re-keys the same data between the same tools"*,
which is the connection argument stated better than a rewrite would).

**The method, so this does not become boilerplate:** keep the head keyword phrase — it is still the
topic signal, and these pages have to rank eventually — and replace the trailing generic clause
(*"engineered to scale"*, *"built to be shipped"*, *"production-ready"*) with a clause naming what
**that specific capability** connects to. Twenty-eight different sentences, no shared tail. Two
examples:

> `/services/internal-tools` — *"…reading live data from the systems of record, not a re-keyed copy
> of them."*
>
> `/solutions/logistics-system-modernization` — *"…including taking fulfillment straight in from a
> connected storefront."*

No numbers were introduced: the only digits in any `seoDesc` remain `1:1s`, `3PLs` and the
already-flagged `11 DTC` (§9f).

### 9h. Deliberately not changed

- **Article descriptions.** An article's meta describes the article; positioning language does not
  belong there. Two thirds are WordPress-sourced anyway, where authoring a separate SEO description
  would mean the override map `AGENTS.md` warns against.
- **The three legal routes.** A privacy policy is not a positioning surface.
- **The four wedge pages.** Already mechanism-led and specific to their offer — they were written
  after the positioning, not before it.
- **The company routes** — `/contact` (*"Bring us the workflow, the channel, or the half-built thing
  that is stuck"*), `/team` (*"No bench, no handoffs"*), `/how-we-work`, `/careers`, `/estimate`,
  `/foundation`. Reviewed and already on-voice.
- **`llms.txt` was already right** — it carried the ecosystem line, the "we don't add AI everywhere"
  qualifier, the founding date and the location before this pass. Only the Layer capitalisation
  changed. It is the model the rest of the meta was brought up to.
- **`opengraph-image.tsx` still renders in `sans-serif`** (§2) — an OG runtime constraint, not a
  positioning question.


## How to reproduce

```bash
cd zasya-website
npm run build
npx next start -p 3001 &

BASE=http://localhost:3001 node scripts/measure.mjs   # 108 measurements, expect 0 on all five
node scripts/check-guides.mjs                         # 30 pages, all carrying further reading

export ARTBOARDS="../Homepage recreation setup (1)/"  # MANDATORY — (2) has no insight artboards
node scripts/artboard-diff.mjs sections
node scripts/artboard-diff.mjs h2

# the GSC replay — the check that decides whether cutover costs traffic
tail -n +2 "../zasyasolutions.com-Performance-on-Search-2026-08-28/Pages.csv" \
  | sed -E 's#^https?://zasyasolutions\.com##; s#,[0-9].*$##' | sed 's#^$#/#' | sort -u \
  | while read -r p; do case "$p" in http*) continue;; esac
      echo "$(curl -s -o /dev/null -w '%{http_code}' -L "http://localhost:3001$p") $p"; done \
  | grep -v '^200 '        # expect no output
```
