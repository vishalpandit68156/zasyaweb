# Zasya Solutions — Website Reference

Complete description of the site as built: every route, the global header and footer, every section
on every page, what each section pulls from, and the wording system in use.

**Source:** `zasya-website/src` (Next 16 App Router). Accurate as of 2026-08-20.
**Not a strategy document.** Positioning, claims and IA decisions live in `../../zasya-strategy/`.
This describes what is built, not what was decided.

**Companion:** [`site-copy.md`](./site-copy.md) carries the actual words — every page, section by
section, with the verbatim copy and a note on what each section is doing. Structure lives here; copy
lives there.

---

## 1. Stack and shape

Next 16 App Router, React 19, TypeScript, self-hosted (PM2 behind Apache, GitLab CI). `trailingSlash:
true`. Almost all page content comes from one content spine, `src/data/index.ts` (7,776 lines).

Design is the V3 direction, and it is the only design system on the site: `src/app/v3.css` (~3,090
lines, everything scoped under `.v3`, which sits on `<body>`). `src/app/globals.css` is 79 lines —
reset, three base tokens, the `#contact-form` scroll offset, and the reduced-motion block. Tailwind
v4 is installed and effectively unused.

The blog is hybrid: 13 hand-written local insights merged with ~80 WordPress posts pulled over REST
with 24 h revalidation.

**Fonts:** Inter (display), Roboto (body), JetBrains Mono (mono, eyebrows, numerals). Inter
replaced Archivo in the V4 port — `src/app/layout.tsx` loads all three through `next/font`, and
the class layer reads them through `--v3-display` / `--v3-sans` / `--v3-mono` (`v3.css:59-61`)
because `next/font` emits hashed family names. **Never write a family literal in a component:**
the literal does not match the hashed name, so it silently falls through to the system face.
That was the state of all nine artwork components until 2026-08-31 (doc/services-audit.md §2a).
**Palette:** accent `#10d9a3` (mint) on `--ink #08191b` / `--ink2 #0d2528`; tint band `#f4fafa`;
hairline `#d3e3e3`. Accessible variants `--v3-acc-ink #098166` and `--v3-muted #5a787b` are used
wherever the accent or muted grey would otherwise be small text on a light ground.

---

## 2. Route inventory

| Route | Type | Content source | Own CTA block? |
|---|---|---|---|
| `/` | static | hardcoded JSX + `ECOSYSTEM_LAYERS`, `PRODUCTS`, `INDUSTRIES`, `HOW_WE_WORK`, `CASE_STUDIES`, `EUGENE` | no (footer CTA) |
| `/ecosystem` | static | `ECOSYSTEM_LAYERS`, `INTELLIGENCE`, `EUGENE_ECOSYSTEM`, `INTERNAL_STACK` | no |
| `/solutions` | index | `SOLUTIONS` (9) | no |
| `/solutions/[slug]` | dynamic ×9 | `SOLUTIONS` | **yes** |
| `/services` | index | `SERVICE_PILLARS` (4) + `SERVICES` (17) | no |
| `/services/[slug]` | dynamic ×21 | pillar **or** service record (one route, two templates) | **yes** |
| `/industries` | index | `INDUSTRIES` (3) | no |
| `/industries/[slug]` | dynamic ×3 | `INDUSTRIES` + `WEDGES` | **yes** |
| `/case-studies` | index | `CASE_STUDIES` (11), `EUGENE_ECOSYSTEM` | no |
| `/case-studies/[slug]` | dynamic ×11 | `CASE_STUDIES` via `CaseStudyReference` | **yes** |
| `/products` | index | `PRODUCTS` (4) | no |
| `/products/[slug]` | dynamic ×5 | `PRODUCTS` | **yes** |
| `/insights` | index (ISR 3.5 d) | 13 local + ~80 WordPress | **yes** |
| `/insights/[slug]` | dynamic 24 | local body blocks or sanitized WP HTML | **yes** |
| `/about` | static | hardcoded JSX (4 values + 6 FAQs) | no |
| `/team` | static | `team.json` (27 people, 6 groups) via `lib/folioripple` | no |
| `/careers` | static | `src/data/openRoles.md` (4 roles) | no |
| `/how-we-work` | static | `HOW_WE_WORK` (6 steps) | no |
| `/foundation` | static | hardcoded JSX | **yes** |
| `/contact` | static | `ContactForm` | no |
| `/estimate` | static shell | `RoadmapEstimator` (client, 5-step wizard) | no (wizard has own) |
| `/for/[audience]` | redirect | `WEDGES` → primary offer | n/a |
| `/for/[audience]/[offer]` | dynamic ×4 | `WEDGES` | own closing form |
| `/privacy-policy` | static | 15 numbered sections | no |
| `/terms-and-conditions` | static | 20 numbered sections | no |
| `/refund-policy` | static | 12 numbered sections | no |
| `/404` | static | `PageHero` adapter | no |
| `/llms.txt` | route handler | generated from the data spine | — |
| `/server-sitemap.xml` | route handler | WordPress post URLs | — |
| `/api/contact` | POST | Resend + honeypot + rate limit | — |

**163 pages** are generated at build. Insights dominate the count.

---

## 3. Global header — `components/v3/Nav.tsx`

Sticky bar. Left: logo lockup (184 px, links home). Centre: link groups. Right: "Book a value call"
primary button (hidden below ~720 px) and the burger.

**Breakpoint 1080 px.** Above it, hover/focus dropdowns; below it, a full-screen accordion drawer
with body scroll lock, Escape-to-close and route-change auto-close.

**Six top-level items:**

| # | Label | Href | Dropdown | Contents |
|---|---|---|---|---|
| 1 | **Ecosystem** | `/ecosystem` | yes | Experience · Operations · Data · Growth, rendered from `ECOSYSTEM_LAYERS`, each linking to `/ecosystem#<layer>` with that layer's `covers` as the description. Footer links: "All solutions →", "All services →" |
| 2 | **Lifecycle Email** | `/solutions/email-marketing-automation` | no | — |
| 3 | **Logistics** | `/industries/logistics` | no | — |
| 4 | **Ecommerce** | `/industries/ecommerce` | no | — |
| 5 | **Work** | `/case-studies` | yes | Case studies ("Systems we built and still run") · Products ("What we run our own company on") · Industries ("Where we go deep") |
| 6 | **Company** | `/about` | yes | About · Team · How we work · Careers · Insights ("Articles & engineering notes") · Foundation ("Skills, time and profit, given back") |

The three flat middle items are the markets that send (outbound motion), deliberately promoted above
the service menu. Active state is path-prefix based, so `/solutions/*` and `/services/*` both light
up "Ecosystem".

Wedge pages (`/for/*`) are never linked from nav or footer.

---

## 4. Global footer — `components/v3/Footer.tsx`

Five bands.

**1 — CTA band** (suppressed on pages that render their own `CtaBlock`; see §5)
- Eyebrow `Start a conversation`
- H2 *"Let's find where value is leaking in your ecosystem."*
- Body *"Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes
  we'll tell you plainly which parts should connect, where intelligence pays back — and what it takes
  to ship."*
- Buttons **Book a value call** → `/contact`; **Explore the ecosystem** → `/ecosystem`
- Trust note `30 min · free · no commitment`

**2 — five-column link grid**
1. Brand: logo (210 px), positioning paragraph, "Book a value call".
2. **Solutions** — all 9, generated from `SOLUTIONS`, plus "All solutions →".
3. **Work** — Case studies, Products, Industries.
4. **Resources** — Insights, The ecosystem model, Estimate a project.
5. **Company** — About, Team, Careers, How we work, Contact, Foundation.

**3 — full-width Services band.** All 17 services grouped under their 4 pillar headings (each heading
a link), generated from `SERVICE_PILLARS` + `SERVICES`, closed by "All services →". Empty pillars
self-hide.

**4 — "The Zasya family"** — three hairline cells: *Zasya Solutions* (inert, "You are here"), *Zasya
Media* → zasyamedia.com ("A division of Zasya Solutions — the video half of Growth"), *Zasya
Foundation* → zasyafoundation.org.

**5 — legal bar** — `© <year> Zasya Solutions · Digital ecosystem engineering` + Privacy · Terms ·
Refunds · LinkedIn.

The footer exposes ~40 internal links against the nav's 6 top-level items. Footer is the exhaustive
surface; nav is the curated one.

---

## 5. Global CTA logic

Two CTA bands exist and are arbitrated by path, not by props.

- `Footer.tsx` renders a CTA band by default.
- `CtaBlock.tsx` is rendered by individual pages.
- `FooterCtaGate.tsx` hides the footer band on `/foundation` and on any single-segment detail page
  under `/industries`, `/solutions`, `/services`, `/products`, `/case-studies`, `/insights`.

**Both bands say the same thing.** `CtaBlock`'s defaults are the footer's wording — eyebrow `Start a
conversation`, H2 *"Let's find where value is leaking in your ecosystem."*, primary **Book a value
call** → `/contact`, secondary **See customer stories** → `/case-studies`, trust `30 min · free · no
commitment`. Pages override the heading, body and buttons where they have something more specific.

`ChromeGate.tsx` removes nav **and** footer entirely on `/for/*` wedge pages.

---

## 6. Page-by-page section maps

### 6.1 `/` — Homepage

| # | Section | Tone | Contents |
|---|---|---|---|
| 1 | Hero (split) | dark | Eyebrow `Digital ecosystem engineering · since 2015`. H1 in three lines, lines 2–3 mint: **"We build connected / digital ecosystems / that create value."** Buttons *Discuss your ecosystem*, *Explore our work*. Aside: animated "console.zasya — ecosystem map" listing the four layers with status pills (CONNECTED / CONNECTED / LIVE / MEASURED) and an Intelligence row. |
| 2 | Layer word strip | — | `Experience / Operations / Data / Growth / Intelligence` |
| 3 | The ecosystem model | tint | H2 "Your business is already an ecosystem. The parts just aren't connected." + four hairline cells (LAYER 01–04, name, covers); Growth carries the `VIDEO BY ZASYA MEDIA ↗` badge. Below, a flush **Intelligence** band (eyebrow `ACROSS ALL FOUR`) — never a fifth layer. Closes with the kicker `Business-first · ecosystem-led · AI-enabled · value-driven`. |
| 4 | Ecosystems we've built | light | Three case cards — Trend Transport (Operations · logistics), MySpaCover (Commerce · ecommerce ops), The Beard Club (Commerce · DTC) — each with lane, linked title, description and two metrics from that study. |
| 5 | Building blocks | tint | Six numbered index rows. Hrefs are a curated editorial selection (4 solutions + 2 services); **titles are resolved from the linked record** by `blockTitle()`, so a label can never rename its destination. Renders: AI Business Automation · Application Modernization · Ecommerce Operations Automation · Lifecycle Email · Custom Software Development · DevOps & Cloud. |
| 6 | Our own ecosystem | dark | Flow strip `01 Built for our own teams → 02 Hardened in production → 03 Opened to everyone` + four product cards (logo plate, name, LIVE/BETA pill, `kind`, `summary`). |
| 7 | Industries | light | Grid rendering the three industries as "<Name> ecosystem" cards. |
| 8 | How we work | tint | Six process cards from `HOW_WE_WORK` + "Our full engineering process". |
| 9 | Testimonial | dark | `ClientQuoteCarousel`, order set in `page.tsx`: Eugene Yesin (photo, CEO · Trend Transport, T031, "Read the ecosystem story →") then Henry Fuentes (photo, Founder · ScaledbyDesign, T032). Rotates every 8s, pauses on hover/focus, pause button, no autoplay under reduced motion. |
| 10 | Foundation | light | Copy only + "Visit Zasya Foundation ↗". No figures. |

### 6.2 `/ecosystem`

Not a V3-designed page; assembled from the positioning doc using V3 primitives. **Contains no numbers
anywhere, by design.**

1. **Hero** — same H1 as the homepage; lede is the "value leaks in the handovers" argument. Buttons
   *Map your ecosystem*, *See it delivered*.
2. **Four layers, argued** (tint) — one full-width article per layer: LAYER n, name, `covers`, body,
   then tag-links to that layer's solutions and services. Growth carries the Media badge. Followed by
   the Intelligence band.
3. **The flagship story** (dark) — `EUGENE_ECOSYSTEM` heading and body, a highlighted "connection"
   callout (two of the owner's businesses wired system to system), a four-cell grid of what was built
   per layer, then chapter links to the constituent case studies with client / title / duration.
4. **Video testimonial** — `public/videos/eugene-testimonial.mp4`.
5. **We run on what we build** (tint) — per layer, the internal tools we run on: name, INTERNAL /
   ALSO OPEN pill, what it does, and an optional **honesty line** (doc-stated corrections rendered as
   copy). Closes with the graduation flow and a link to `/products`.
6. **Closing** (dark) — "Where is value leaking in yours?" + Book a value call.

### 6.3 `/solutions`

1. Hero — "Solutions that solve / real problems and create / measurable value."
2. **What we build** — nine index rows (`num`, `shortTitle`, `tag` as meta, `desc` as copy).
   Lifecycle Email carries a `Klaviyo partner` badge.
3. **What you get** (tint) — up to three `outcomes` per solution as tech tags.

No count is asserted in the copy.

### 6.4 `/solutions/[slug]` (×9)

The longest template on the site. Sections in render order, most conditional on data presence:

1. Breadcrumb bar + **DetailHero** (`Solution · 01`, `h1`, `desc`, optional Klaviyo pill, all
   `outcomes` as pills, console index of all nine solutions).
2. **Proof** (tint) — `proofStat.stats` as three large stat tiles + source line.
3. **Logos** (tint) — `LogoStrip`, gated on its own data. Self-hiding.
4. **Artifacts** — screenshot gallery. Self-hiding.
5. **The problem** — "Why this matters now."
6. **Who this is for / Common signs** (tint) — two lists.
7. **Flow map** (dark) — trigger pill + numbered flow strip, when `flowMap` exists.
8. **What success looks like** — only when there is no `flowMap`.
9. **What we build / Typical integrations** — `builds` list + `integrations` tags.
10. **Before and after** (tint) — two columns derived from the linked case study + source line.
11. **Implementation roadmap** — four phase cells.
12. **Product proof** (dark) — a Zasya product proving the same capability.
13. **Our approach** (tint) — `contextNote`, only when there is no `productProof`.
14. **Services involved** — index rows into `/services/*`.
15. **Products that reflect this capability** (tint).
16. **Selected work** — related case cards + optional approved testimonial.
17. **Related reading** (tint).
18. **FAQ** — `<details>` list, also emitted as `FAQPage` JSON-LD.
19. **CtaBlock**.

**The nine solutions:** `ai-business-automation` (01) · `workflow-automation` (02) ·
`ecommerce-operations-automation` (03) · `email-marketing-automation` (04, "Lifecycle Email", Klaviyo
badge) · `internal-tools-dashboards` (05) · `crm-lead-automation` (06) ·
`logistics-system-modernization` (07) · `application-modernization` (08) · `mvp-to-platform` (09).

### 6.5 `/services`

1. Hero — "The engineering team / that ships / what you need."
2. **Capabilities** — per pillar: number, linked title, tagline, then index rows for its services
   under their own `num`, closed by "<Pillar> in full →".
3. **The stack** (tint) — first 28 unique `stack` entries across all services, as tags.

**Numbering.** One scheme, `SERVICES[].num`, rendered identically on the index, in the detail hero
eyebrow and in every console index: pillar letter + position within the pillar.

| Pillar | Tagline | Services |
|---|---|---|
| `core-engineering` | Reliable digital systems for growing businesses. | C1 Custom Software Development · C2 Web Development · C3 Mobile App Development · C4 Internal Tools · C5 API Integrations |
| `ai-automation` | Smarter business systems through practical AI and automation. | A1 AI Workflow Automation · A2 RAG & Knowledge Systems · A3 Business Process Automation |
| `cloud-devops-reliability` | Modernized, stable, scalable software systems. | R1 DevOps & Cloud · R2 Application Modernization · R3 Performance Optimization |
| `growth-engineering-creative` | — | G1 Email Marketing Systems · G2 Technical SEO · G3 UI/UX Design · G4 Paid Ads & Campaign Management · G5 Video Production · G6 Graphic Design |

### 6.6 `/services/[slug]` (×21 — one route, two templates)

**Pillar template (4 pages):** DetailHero (`Pillar 01 · Services`, title + tagline in mint, `intro`,
console index of its services, stat pair) → Services in this pillar → Who this is for / What you get →
Related solutions → CtaBlock.

**Service template (17 pages), conformed 2026-08-31.** Fourteen bands, from
`service-ai-workflow-automation.dc.html` — the only complete service drawing, adopted as the template
for all seventeen (`doc/v4-conformance.md` §3, §6b):

DetailHero (`Service · <Pillar>`, `h1`, `desc`, `heroNote`, optional Klaviyo pill, `ServiceArtwork`)
→ ② The problem `tint` → ③ Deliverables + stack, with the "Built for these teams" strip `white`
→ ④ **The mechanism** `ink`, §10's pipeline-with-a-decision-gate, per-service
→ ⑤ Typical engagement `tint` (four cells, `phase` / `title` / `body`; default `Week 1 Discovery &
diagnosis / Week 2 Technical design / Weeks 3–N Build sprints / Final week Handover & runbooks`,
overridable per service) → ⑥ **The honest read** `ink`, `fits` opposed to `refuses`, plus a pull-quote
→ ⑦ Proof `white` → ⑧ Solutions `tint` → ⑨ Related services `white` → ⑩ Why Zasya `ink`
→ ⑪ FAQ `tint` → ⑫ Industries `white` → ⑬ Further reading `tint` → ⑭ CtaBlock `accent`.

⚠️ **The light grounds above are the drawn default, not a fixed property of each band.** Seven of the
nine light bands are conditional, so the page assigns the ground over the bands that actually render —
alternating from tint, as drawn. A band that hardcodes its own ground reintroduces the `tint → tint`
break this pass removed. `FAQSection` takes a `tone` prop for exactly this reason.

Three fields no longer have a renderer — `projectTypes`, `serviceSections`, `aiTool`. The copy is kept
in `SERVICES[]` under an "authored copy with no drawn home" comment; adding a renderer for one means
drawing the band first.

### 6.7 `/industries`

1. Hero — "Deep in your industry — / not just your stack."
2. **Where we go deep** — index rows per industry.
3. **What that means in practice** (tint) — up to four `focus` tags per industry.

**The three industries:** Ecommerce (E) · Logistics (L, has video) · Startups & Growing Teams (S).
Real Estate was retired and 301s to Startups. The count is stated in the lede and must be kept in step
with the data.

### 6.8 `/industries/[slug]` (×3)

DetailHero (`Industry · Logistics`, "<Name> engineering.", console index of all industries) → **The
thesis** → **What breaks first / What we ship** → **High-value automation** (numbered hairline cells —
a list of workflows, not links) → **Focus areas** (numbered cells, titles only) → **Solutions** →
**Services** (deduped from related solutions, capped at 6) → **Proof** (case cards + testimonial) →
**Video testimonial** (Logistics only) → **FAQ** → **CtaBlock**, which becomes the wedge CTA where a
wedge exists for that industry (Logistics → the Leak Audit) and the generic "Building in <industry>?"
otherwise.

The hero carries no stat pair: a count of internal cross-links is not a credential.

### 6.9 `/case-studies`

1. Hero — "Real work, / long-term clients."
2. **Flagship ecosystem** (dark) — `EUGENE_ECOSYSTEM` heading and body, the connection callout, two
   chapter cards, a four-layer "what was built" strip, and "See the full ecosystem model".
3. **Featured client testimonial** — the real `<video>` element + Eugene's quote + link to the Trend
   Transport study.
4. **Selected work** (tint) — the remaining studies as cards: `client · tag`, linked short
   title, summary, a proof chip.

**The twelve studies:** trend-transport-logistics-automation (Logistics, video, approved quote) ·
myspacover-ecommerce-automation · the-beard-club-ecommerce-platform · gojiberry-klaviyo-automation ·
dialoncloud-crm-dialer · kitcheck-platform-support · deskchime-team-workflow-automation ·
iamvector-design-asset-platform · folioripple-resume-portfolio · id-assist-ai-content-workflow
(approved quote) · agency-production-partnership (anonymous by contract, no quote to approve).

Proof labels: `Long-term client work` (4) · `Verified client work` (2) · `Internal product proof` (4) ·
`White-label client work` (1).

### 6.10 `/case-studies/[slug]` (×12)

Rendered by `components/CaseStudyReference.tsx`. **Structure from the V2 case artboard, chassis from
V4** — V4's ten `case-*` boards are three-section stubs whose last band reads "draft, needs client
sign-off", so there was no V4 detail design to port. The nine-band description that used to sit here
was replaced on 2026-08-31 and again on 2026-09-12.

Six bands are conditional, so **the ground is computed** from the bands that actually render rather
than written per band; the quote band is fixed `deep` so gating it cannot disturb the alternation.

1. **DetailHero** (ink) — `<tag>` eyebrow, title, `summary`, and `CaseArtwork` for the study's
   variant. A slug with no variant falls back to a proof chip + `ConsoleIndex` of all studies.
2. **Meta strip** (deep) — `tag` / `duration` / `team` as *Field · Engagement · Delivery*. Facts
   about the engagement, never results.
3. **Video** — only on the one study that owns the client video, and only with a sourced quote.
4. **Proof** *or* **At a glance** — three `metrics`. `metricsAreCleared` decides which: with it, the
   band is "What this engagement produced." in large accent stat tiles; without it, "What the system
   does." at body weight in build-band cells. One study carries the flag.
5. **The engagement** — `projectContext` in a split two-up.
6. **Challenge / approach** — `problem` + `approach` as an opposed pair (`.v3-pairgrid`).
7. **The running system** — `shots[]`, where a capture exists and is ours to publish.
8. **The build** — `whatWeBuilt` as numbered hairline cells.
9. **Capabilities** — `systemHighlights`, **deduped against `whatWeBuilt`**; the band disappears if
   nothing survives.
10. **The outcome** — `safeOutcomes`, never `outcome`.
11. **Services involved** / **Related solutions** — resolved from the target records, not relabelled.
12. **Client quote** (deep) — from a referenced `testimonialId`, two of the twelve studies.
13. **More work** — three related `CaseCard`s. 14. **CtaBlock**.

### 6.11 `/products`

Hero "Products we built / for ourselves." → flow strip → **The products**: two-column cards with logo
plate, name, LIVE/BETA pill, `kind`, `summary`, three highlight tags, and two links ("How we use it
→", "Visit <name> ↗") → dark closing band "These four are open beyond our own team." pointing at
`/ecosystem` for the internal-only tools.

**The four products:** Deskchime (Continuous Performance Management, Live) · IamVector (Icon & SVG
Library, Live) · DialonCloud (Communication & Lead Automation, Live) · FolioRipple (AI Resume Builder
& Living Professional Profile Platform, Beta / Early access).

### 6.12 `/products/[slug]` (×4)

Rebuilt 2026-09-11 to the `solution-*` metre — this was the one detail template the V4 port never
ran on. See `doc/v4-conformance.md` §3.

DetailHero · ink (kind as eyebrow, product name in its own accent colour + tagline, status pill,
**the product screenshot** in a 16:10 `.v3-hero-shot` frame with its caption, `heroNote`, up to three
CTAs — the screenshot replaced a console index of the top four capabilities, which the capabilities
band drew again below; it is the products' equivalent of the SVG artwork the other detail families
carry) → **What makes it different**
→ **Integrations / Access** (`.v3-pairgrid--wide`) → **Key capabilities** (six cells) → **Where it
fits** (six cells) → **Connected work** (services + solutions in one band) → **Proof** (case cards)
→ **FAQ** (five rows) → CtaBlock · accent → **Built by Zasya Solutions** · deep.

Nine bands plus the close. **The light grounds are computed, not written down** — the template
builds a `lightBands` array and assigns `i % 2 === 0 ? 'tint' : 'light'`, the same construction as
`/services/[slug]`, so a band that drops out on one of the four products cannot flip every band
after it onto the wrong ground.

Three caps, and nothing is deleted to meet them: `highlights` and `useCases` draw six,
`faq` draws five. The surplus stays in `PRODUCTS`, still answers in the `FAQPage` schema and is still
read by `llms.txt`. `whoFor` is no longer rendered — kept and annotated on the field, the same call
`solution-*` made about its own.

### 6.13 `/insights` (ISR 3.5 d)

V4 `Insights.dc.html`. Hero "Sharing expertise / and insights." with the search field inside it →
**Latest & featured** — a `1.5fr / 1fr` mosaic: the newest post as a full card with its cover, the
next two stacked beside it → **the card grid** (tint) — category chips, a live count, and
`auto-fill minmax(300px, 1fr)` cards → **Newsletter** (dark, posts to `/api/subscribe`) → CtaBlock
"Prefer to talk it through?" (so `/insights` is listed in `FooterCtaGate`).

**Every article has a destination.** `INSIGHT_TARGETS` (`src/data/index.ts`) gives each WordPress
article a solution or a service for the "Apply this thinking" block. Local insights carry
`relatedSolution` in their own record; WordPress posts had it hardcoded to `''`, so the block never
rendered on any of them — including the site's two biggest non-brand search entry points. The block
accepts a service target as well as a solution because nine of the eleven are UX, SEO or web-dev
pieces that no solution honestly describes.

Which page links which article, and why, is `doc/content-map.md`.

**The corpus is 24 posts, not 84.** `src/data/retiredPosts.ts` retires 65 off-positioning legacy
posts, and `isExcluded()` in `src/lib/wp.ts` drops them from the WordPress feed — which takes them
out of this page, `/insights/[slug]`, `generateStaticParams` and `/server-sitemap.xml` in one place.
What remains is the 13 local `INSIGHTS` plus 11 WordPress posts that earn clicks. The filter lives
in the feed rather than in this page on purpose: the redirects for those 65 URLs are already live,
so listing them here would render cards that 301 the reader straight off the page.

The category chips need no matching change — `InsightsGrid` builds them with
`CATEGORIES.filter((c) => present.has(c.slug))`, so a category with no posts loses its chip on its
own. All eight survive the prune.

**One card component, three sizes.** `InsightCard` renders `featured` / `compact` / `grid`, and the
presence of `Insight.image` picks the sub-shape: a WordPress cover with its category and type badges
overlaid, or — for the ~14 posts with no featured media — the artboard's other card, opened by a 6px
`--acc2` rule with the category as a kicker. No placeholder image ships.

**Search and chips are one piece of state** in different sections: `InsightsProvider` (context) wraps
the page, `InsightsSearchField` sits in the hero, `InsightsGrid` reads both. The provider is a client
component wrapping server-rendered children, so the mosaic never enters the bundle.

**Paging is reveal, not slice.** Every matching card is in the HTML; past the first 12 they carry
`display:none`, and an IntersectionObserver (with a real "Load more" button behind it) reveals 12
more. Nothing is refetched — the whole corpus is already in the payload — and no post drops out of
the crawlable HTML.

**Taxonomy (8):** AI & Automation · Web Development · SEO & Marketing · Business & Strategy ·
Ecommerce · DevOps · Modernization · UI/UX Design. `business` is the catch-all and loses every tie.
WordPress terms map in via `WP_CATEGORY_MAP`, local posts via `LOCAL_TAG_MAP`, with per-slug overrides.

### 6.14 `/insights/[slug]` (24)

Breadcrumb bar → PageHero (tag eyebrow, title, description, meta footer `date · read · By <author>`)
→ body (sanitized WordPress HTML, or local `p / h2 / h3 / blockquote / ul / ol / figure` blocks — `ol` and `figure` were added 2026-08-28 so an illustrated listicle can be authored locally at all; `figure` images live in `public/assets/insights/`) → **Apply this
thinking** (tint) — the related solution with "See the solution" / "Talk to engineering" and its
outcome tags → CtaBlock.

A named WordPress author or a non-placeholder local author emits `Person` schema; otherwise the byline
falls back to "Zasya Engineering team" and `Organization`.

### 6.15 `/about`

Hero "Growing together — / by creating value." → **Our story** (tint) — "Other people's hardest
problems, since 2015.", three paragraphs ending on Shimla → **What we value** — four cards (Outcomes
over output · Senior from day one · Trade-offs in writing · We build for ourselves too) →
**Questions** (tint) — six native `<details>` FAQs, also emitted as `FAQPage` JSON-LD:

1. What makes Zasya different from a typical software agency?
2. Do you work with startups or only enterprise clients?
3. Where is your team based? *(Shimla — matches the PostalAddress)*
4. What is your typical engagement length?
5. Can we hire your engineers full-time?
6. How do you handle IP and confidentiality?

### 6.16 `/team`

Hero "Senior people who / own the outcome." → one alternating light/tint section per group, each a
grid of portraits with name and role → dark "The team, on our own software" band linking to the same
roster on FolioRipple and to the careers portal.

**Six groups, 27 people:** Leadership · Engineering · Design & Creative · Growth, Marketing & SEO ·
Quality Assurance · Business Development. Emits `Organization.employee[]` for all 27.

### 6.17 `/careers`

Hero "Build systems / people rely on." → **Open roles** (`#roles`) — index rows from `openRoles.md`,
each linking out to FolioRipple; heading and lede switch to a "nothing open" variant when the list is
empty → **Apply** portal band → tint band "Don't see your role?".

**Four open roles:** SEO Executive and Content Writer · Klaviyo Expert · Full Stack Developer ·
Digital Marketing Expert / Social Media Specialist. All Shimla-based.

### 6.18 `/how-we-work`

Hero "Audit, architect, build, / automate, measure, improve." → **The process** — six cards (short
copy) → **In more detail** (tint) — six rail-numbered steps with the `long` copy. Emits `HowTo`.

**The six steps:** 01 Audit & discovery · 02 Architecture · 03 Build · 04 Automate · 05 Measure ·
06 Improve.

### 6.19 `/foundation`

Hero "Aligning work with intent." → **Why we started** → **What we support** (tint) — five cards
(Orphanage Support, Old Age Home Visits, Hospital Aid, Community Technology, Volunteer Events) →
**Technology for community** (pull-quote "Technology cannot replace compassion, but it can help
organize it better.") → **How we work** (tint) — three cards → **Recent initiatives** → dark quote
band → CtaBlock pointing at zasyafoundation.org. Carries no figures.

### 6.20 `/contact`

Hero "Tell us what / you're building." → two-column body:
- **Form** (`ContactForm` → `/api/contact`): Name*, Email*, Company, Role, "What are you building?"*,
  Budget range (Still scoping / Under $50k / $50k–$150k / $150k–$500k / $500k+), hidden honeypot, UTM
  capture. Note beneath: *"No lists, no sequences. A person reads it."*
- **Aside:** Email `hello@zasyasolutions.com` · Where we are: Shimla, Himachal Pradesh · Response
  time: Within one business day · Prefer a call? (scrolls to `#contact-form`) · Creative production →
  Zasya Media.

### 6.21 `/estimate`

DetailHero "Estimate your first *build milestone*" + `RoadmapEstimator` — a client-side five-step
wizard (**Project Type → Stage → Modules → Complexity → Budget**) with a progress rail, sticky
selected-module chips, and a results view producing a first-milestone recommendation, a confidence
read and a lead form posting to `/api/contact`. Renders behind `<Suspense>` because it reads
`useSearchParams` for UTM capture.

Styled by the `v3-est-*` block in `v3.css`. Every selectable option is a `<button type="button">`
with `aria-pressed`, so the whole wizard is keyboard reachable. Module categories are mono eyebrows;
nothing is encoded by colour alone. Prices are forward-looking commitments, not claims-register
figures, which is why the "This is not a fixed quote." card is not optional.

### 6.22 `/for/[audience]/[offer]` — wedge landing page

**No nav, no footer.** Slim logo bar in, legal line out. Exactly three links: logo → home, privacy
policy, and one link to the offer's case study.

Sections: Hero (split, two-field form in the aside) → **The offer** ("What you get." — deliverables
grid; diagnostic variants show terms here) → **The mechanism** ("Where it leaks." — flow strip) →
**The evidence** (proof heading/body, `systemHighlights` chips, case-study link) → approved client
quote (dark) → **The deliverable** (numbered sections of the document) → **Terms** (productised
variants only) → closing form band (deep tone).

**Five wedges built**, covering three audiences (Shopify brands has three entry offers, so a
bare `/for/shopify-brands` resolves to whichever is listed first in `WEDGES`):

| Route | Kind | Offer | Terms | Linked from |
|---|---|---|---|---|
| `freight-operators/leak-audit` | diagnostic | Dispatch-to-Invoice Leak Audit | 5 working days · first 10 free · $750 after | `/industries/logistics` |
| `email-agencies/production-partnership` | productised | Production capacity for agencies | Fixed monthly fee, scaled by volume · first month at half volume | share-only |
| `shopify-brands/flow-coverage` | diagnostic | Flow Coverage Teardown | 3 working days · first 10 free · $500 after | `/industries/ecommerce` |
| `shopify-brands/first-three-flows` | productised | First Three Flows Build | $2,400 fixed · no free tier · live inside one month | share-only |
| `shopify-brands/integration-audit` | diagnostic | Free Shopify Integration Audit | Free audit · written plan you keep · no obligation | share-only |

The mechanism section renders `MechanismMap`, which marks the handovers in a flow rather than drawing
a plain step strip; its heading switches between "Where it leaks." and "How a month runs." depending
on whether the flow has leak points marked.

### 6.23 Legal pages

Identical shell: `Legal` eyebrow hero, "Last updated: 7 May 2026", intro, numbered `<article>`
sections, closing "Contact us" section with a postal address.

- **Privacy Policy** — 15 sections (Who we are · Information we collect · How we use it · Contact
  forms · Newsletter · Cookies and analytics · Third-party tools · Data security · Data retention ·
  Disclosure · Your rights · External links · Children's privacy · Changes · Contact).
- **Terms & Conditions** — 20 sections (Definitions · Use of the website · Website content · Services
  and project engagement · Estimates, proposals, timelines · Payments · Intellectual property ·
  Client materials · Third-party services · **AI-enabled services** · Case studies, testimonials and
  portfolio references · Confidentiality · Disclaimer of warranties · Limitation of liability ·
  Indemnity · External links · Privacy · Changes · Governing law · Contact).
- **Refund Policy** — 12 sections (Scope · Custom services generally non-refundable once work begins ·
  Advance payments · Milestone-based projects · Retainers · Digital products · Third-party costs ·
  Refund review process · Refund method and timeline · No guarantee of refund · Our commitment ·
  Contact).

---

## 7. Content spine — `src/data/index.ts` (7,776 lines)

| Export | Count | Drives |
|---|---|---|
| `ECOSYSTEM_LAYERS` | 4 | nav dropdown, home, /ecosystem, /case-studies |
| `INTELLIGENCE` | 1 | home, /ecosystem — never rendered as a fifth layer |
| `MEDIA_BADGE` | 1 | Growth-layer badge |
| `INTERNAL_STACK` | keyed by layer | /ecosystem "we run on what we build" |
| `EUGENE_ECOSYSTEM`, `EUGENE` | 1 each | flagship story + video testimonial |
| `SOLUTIONS` | 9 | /solutions, footer, nav layers |
| `SERVICE_PILLARS` | 4 | /services, footer services band |
| `SERVICES` | 17 | /services, footer, cross-links |
| `CASE_STUDIES` | 11 | /case-studies, proof blocks, wedge proof |
| `PRODUCTS` | 4 | /products, home, /ecosystem, llms.txt |
| `INDUSTRIES` | 3 | /industries, home |
| `INSIGHTS` | 13 local | /insights (merged with ~80 WP posts) |
| `TESTIMONIALS` | 30 | quote snippets on detail pages |
| `HOW_WE_WORK` | 6 | home + /how-we-work |
| `CATEGORIES` | 8 | insights filter |
| `AUTHORS` | 1 real | insight bylines |
| `FOLIORIPPLE_PORTAL` | 1 | /team, /careers |

**Copy fields that repeat across dozens of pages:**

- Solution: `h1`, `desc`, `problem`, `whoFor[]`, `signs[]`, `builds[]`, `integrations[]`,
  `roadmap[]`, `outcomes[]`, `faq[]`, plus optional proof blocks (`proofStat`, `flowMap`,
  `beforeAfter`, `productProof`, `logoStrip`, `artifacts`).
- Service: `desc`, `whatWeDeliver[]`, `stack[]`, `problems[]`, `projectTypes[]`, `serviceSections[]`,
  `whyZasya[]`, `aiTool`, `principlesSection`, `faq[]`.
- Case study: `summary`, `projectContext`, `problem`, `approach`, `whatWeBuilt[]`,
  `systemHighlights[]`, `safeOutcomes[]` (published) vs `outcome` (internal), `metrics[]`, `quote` +
  `quoteIsApproved`.
- Industry: `desc`, `focus[]`, `problem`, `struggles[]`, `builds[]`, `automations[]`, `faq[]`.
- Product: `tagline` (SEO title + hero), `summary` (the one-liner every surface reads), `kind`,
  `heroDesc`, `highlights[]`, `useCases[]`, `whoFor[]`, `integrations[]`, `access`,
  `whatMakesDifferent`, `whatProves`, `faq[]`.

### One name per thing

Three invariants the codebase enforces, each written into the file that owns it:

- **`SERVICES[].num`** is the only service numbering. Surfaces render it; none re-index.
- **`PRODUCTS[].summary`** is the only product one-liner. Homepage, `/products` and `llms.txt` all
  read it.
- **A component may not rename what it links to.** Curated link lists carry hrefs and framing copy;
  titles resolve from the target record (`blockTitle()` in `src/app/page.tsx`).
- **`relatedInsightSlugs`** is the only name for "further reading on this page". Solutions spelled
  it `relatedInsights` until 2026-08-28 while services used the longer form — one concept, two
  names, and the shorter one lied about holding `Insight` objects. Everything resolves through
  `insightsBySlug()` (`src/lib/insights.ts`), which reads the *merged* corpus: resolving against
  the local `INSIGHTS` array meant a WordPress article could never be linked from anywhere, which
  silently excluded the two best-performing articles on the site.

---

## 8. Wording system

### 8.1 The positioning sentence
> **We build connected digital ecosystems that create value.**
> Experience · Operations · Data · Growth, with Intelligence across all four.

Used verbatim as the H1 on both `/` and `/ecosystem`.

### 8.2 Recurring vocabulary
- **"value"** is the load-bearing word: *value call, value leaking, creates value, measurable value,
  value-driven*. It appears in the primary CTA, the footer paragraph, the homepage H1, the About H1
  and most section ledes.
- **"connected / connection / handovers"** is the mechanism vocabulary: "Value leaks in the
  handovers", "we sell the connection, not the layer".
- **"ecosystem"** is used at four scales: the client's business, each of the four layers, Zasya's own
  internal tooling, and the Zasya brand family.
- **Honesty framing** is an explicit device: "Empty is honest", the `honesty` lines on internal tools
  ("no AI anywhere in it"), "Named on request, with the client's permission", "we say plainly where
  simple automation beats AI", "This is not a fixed quote."
- **AI is deliberately de-emphasised.** "We don't add AI everywhere — we apply it where it creates
  real business value" is the governing sentence, and Intelligence is a band across the four layers,
  not a layer.

### 8.3 CTA label inventory
| Label | Where |
|---|---|
| **Book a value call** | nav, footer ×2, `CtaBlock` default, DetailHero default, most page heroes |
| Discuss your ecosystem | home hero |
| Map your ecosystem | /ecosystem hero |
| Explore the ecosystem | footer CTA band |
| Explore our work / See customer stories / See it delivered / See case studies | secondary buttons |
| See solutions | /services, /industries, /how-we-work |
| Meet the team / Join us / Get in touch | /about, /team, /careers |
| Book the Dispatch-to-Invoice Leak Audit | wedge |
| Contact team / Request access / Book a demo | product pages |
| Plan my first milestone | estimator |
| 30 min · free · no commitment | trust line, both CTA bands |

### 8.4 Voice patterns
Short declarative section titles ending in a full stop ("One flow, start to finish.", "The right
fit.", "Concrete deliverables, not activities."). Eyebrows are mono labels ("The problem", "Who this
is for", "What we ship"). Ledes are one or two sentences with an em-dash pivot. Negative constructions
are common and load-bearing ("not a list of verticals we would take work in", "Outcomes, not
deliverable lists.", "No step finishes on a status update.").

### 8.5 The numbers rule
Every figure on a public page traces to a row in the strategy claims register. The consequences are
visible throughout: `/ecosystem` carries no numbers at all, `/about` has no stat bar, `/solutions`
and `/services` assert no counts, industry heroes carry no derived stat pair, case-study metrics are
largely qualitative, and only two of twelve case studies are cleared to show a client quote.

Prices in the estimator and on wedge pages are a different class of number — forward commitments about
what we will do, not assertions about what we achieved.

---

## 9. SEO and machine-readable layer

- **Titles:** root default is a long keyword string; template `%s — Zasya Solutions`. Most pages set
  their own `title`, `description` and canonical (with trailing slash).
- **OG/Twitter:** `summary_large_image`; card generated by `src/app/opengraph-image.tsx`.
  `/insights/<slug>` additionally carries `article:published_time`, `article:modified_time` and
  `article:author`, from the same values as its Article schema — `socialMeta()` takes them as
  optional inputs and emits them only for `type: 'article'`.
- **Unknown slugs:** every dynamic route returns `NOT_FOUND_META` (`src/lib/seo.ts`) —
  `noindex, nofollow` plus an absolute "Not found" title. Five routes used to `return {}`, which is
  not "no metadata" but "inherit the parent's", so a 404 announced itself as the homepage.
- **JSON-LD in the root layout:** `Organization` (founded 2015, Shimla address, five `sameAs`
  profiles, `knowsAbout`), `WebSite`, `ProfessionalService` — the three joined by `@id`
  (`#organization` / `#website` / `#professionalservice`) so they read as one entity described three
  ways rather than three unlinked graphs. **No `SearchAction`**, deliberately: the `/insights` filter
  is React state, not a `?q=` route, so there is no endpoint to name.
  The `PostalAddress` on `Organization` and `ProfessionalService` — and the one on `/about`'s and
  `/contact`'s page-level schema — all spread `POSTAL_ADDRESS` from `src/lib/company.ts`. That is the
  one place the address is written; see `doc/company-audit.md` §4d for what the seven hardcoded copies
  cost. `/contact`'s block carried only `addressLocality`/`addressRegion`/`addressCountry` until
  2026-09-16, which made the same rendered page answer "where are you" two different ways.
- **Per-page JSON-LD:** `Service` (solutions, services, industries), `SoftwareApplication` (products),
  `Article` (case studies, insights), `FAQPage` (about + any entity with `faq`), `HowTo`
  (/how-we-work), `ContactPage`, `BreadcrumbList` on most detail routes, `Organization.employee` on
  /team. All six catalogue indexes now carry `CollectionPage` + `ItemList` + `BreadcrumbList` —
  `/insights`, `/products` and `/industries` had no structured data at all.
- **robots + sitemap:** `next-sitemap` generates both at build. Priorities are hand-mapped (`/` 1.0,
  solutions/services 0.9, indexes 0.8, legal 0.4). `/for/<audience>` (a redirect) is excluded;
  `/for/<audience>/<offer>` stays in.
- **Insight URLs are owned by `/server-sitemap.xml`,** all 29 of them — local and WordPress — each
  with a real `lastmod` from `dateModified || datePublished`. They were previously in both files:
  `generateStaticParams` reads the merged corpus, so every WP post present at build time was
  prerendered into the static sitemap as well, the same 11 URLs listed twice with a `lastmod` in one
  and none in the other. `transform` in `next-sitemap.config.js` now drops `/insights/<slug>`; the
  `/insights/` index stays. `autoLastmod` remains off, so static pages still ship no `lastmod` —
  there is no per-page date behind them that anyone could source.
- **`/llms.txt`** is generated from the data spine: positioning summary, then Start here / Company /
  Solutions / Services / Products / Industries / Insights, and a crawler-status note reading from the
  same flag as robots.txt.

### 9.1 Redirect map — `next.config.ts`

387 permanent redirects, sourced from the live WordPress `post-sitemap.xml`, `page-sitemap.xml` and
REST API rather than from memory — an earlier pass guessed the legacy URL shape and guessed wrong
twice. 95 are written inline; the other 292 are generated from two maps, `CASE_STUDY_DESTINATIONS`
(8 posts) and `RETIRED_POSTS` (65 posts, in `src/data/retiredPosts.ts`). The most recent 10 cover
the legacy non-page surfaces: the five Yoast sitemap paths → `/sitemap.xml`, the four feed paths →
`/insights/`, plus a cross-host `/wp-content/uploads/*` rule pointing at `cms.`.

Verified against the 2026-08-28 GSC export: all 132 indexed URLs resolve in one hop, and no
`destination` points at a slug that does not exist.

**WordPress puts the post category in the permalink**, so the 84 live posts sit under four prefixes,
not one: `/resources/blog/` (67), `/resources/insights/` (6), `/resources/uncategorized/` (3) and
`/resources/case-study/` (8). The first three prefix-swap to `/insights/<slug>/` — those posts pass
the `EXCLUDED_CATEGORIES` filter in `src/lib/wp.ts` and are already in the sitemap. The case study
eight are filtered *out* of the feed, so they have no `/insights/<slug>/` to land on and take
per-slug destinations from `CASE_STUDY_DESTINATIONS`. **Those explicit rules must stay ahead of the
prefix wildcards** — `redirects()` matches in array order.

The rest: the old `/our-company/*` pages and section parents, `/contact-us`, `/estimate-project`,
the retired `/industries/real-estate`, four old `/industries/*` sector pages (**plural** — the live
WordPress paths; a `/industry/*` singular set was removed, it could never have fired), the
`/resources` and `/resources/case-studies` indexes, the category archives, `/author/:name`,
`/graphic-designing`, `/leadership`, `/reseller-chrome-extension`, the old
`/services/digital-journey/*` and `/services/application-development/*` trees, and the
`/solutions/email-marketing` slug change.

**The 2026-08-28 prune — `RETIRED_POSTS`.** 65 of the 76 non-case-study posts are retired at
cutover. The GSC export is unambiguous about why: the 84 live posts drew 47,750 impressions and 66
clicks in three months, and the topics carrying those impressions — cheap-SEO listicles, PHP
tutorials, UX-law explainers — are not what Zasya sells. They had trained Google to send
*"affordable seo services for small business"* traffic, at positions 50–78.

Eleven posts that actually earn clicks are kept and still resolve through the `/resources/blog/:slug`
wildcard: the Ziptie review (22 clicks, pos 7.8), the NativePHP guide (21 clicks), the four UX-law
posts, and five long-tail pieces. Everything else takes a per-slug 301 to the commercial page closest
to its topic — never a 410, which discards inbound link equity and spikes the Coverage report for no
gain.

Retiring has two halves, and the site no longer waits on the slower one. `RETIRED_SLUGS` (derived
from the same map) is read by `isExcluded()` in `src/lib/wp.ts`, so these posts are already out of
`/insights`, `/insights/[slug]`, `generateStaticParams` and `/server-sitemap.xml` — the redirects
and the listing agree without anyone touching WordPress. The posts should still be **drafted, not
deleted**, on the `cms.` host during the migration: that is what stops WordPress serving them
directly, from a second host, under its own URLs.

Keys in `RETIRED_POSTS` are exact live permalinks read from the REST API, so they carry the right
prefix per post. Each generates four rules: the legacy URL, its trailing-slash variant, and the same
pair for `/insights/<slug>` — the same guard the case studies use, because a drafted post has no
`/insights/<slug>` left to fall back on. **The `...retiredPostRedirects` spread must stay above the
`/resources/blog/:slug` wildcard**; below it every one of those rules is dead and 65 posts 404.

Expect impressions to fall roughly 60–70% (~52k → ~18k) once the prune lands. That is the intended
result, not a regression — it trades 33k impressions that produced 8 non-brand clicks for a clean
topical signal.

`/blog` and `/blog/:slug` alias to `/insights/`. Neither was ever a live URL, so there is no equity
in it — it exists for typed URLs and the branded "zasya blog" query. **The article hub stays at
`/insights`**: the directory token is not a ranking factor, and for AI retrieval the `Article`
JSON-LD on `/insights/[slug]` settles content type well before any path heuristic is consulted.

Verify after any change by replaying both live sitemaps against a local build — every URL must reach
200 in one hop, and every `source` in `redirects()` must appear in a live sitemap or be a deliberate
alias. A `source` matching neither is a dead rule.

---

## 10. Conversion surfaces

| Surface | Route | Fields | Endpoint |
|---|---|---|---|
| Contact form | `/contact` | name*, email*, company, role, message*, budget, honeypot, UTM | `/api/contact` |
| Wedge form ×2 (hero + close) | `/for/*` | name*, email*, honeypot, request label | `/api/contact` |
| Roadmap estimator | `/estimate` | 5-step wizard + lead form (name*, email*, phone, company, notes) | `/api/contact` |
| Email link | `/contact` aside, footer | `hello@zasyasolutions.com` | mailto |

`/api/contact` uses Resend, a honeypot, rate limiting and an auto-reply.

---

## 11. Design system inventory

**Primitives** (`components/v3/Primitives.tsx`): `PulseDot`, `PulseNode`, `LogoLockup`, `StatusPill`
(dim/accent/solid), `TechTag`, `Button` (pri/ghost/out/plain, `→` or `↗` arrow, optional `onClick` for
in-page actions).

**Layout** (`components/v3/Layout.tsx`): `GridBackdrop`, `HairlineGrid` (2–5 cols, auto-pads the last
row), `HairlineCell`, `SectionHeader` (eyebrow + H2 + lede with `titleMaxCh` / `ledeMaxCh` measures),
`PageHero` (line-per-span headings, `accentFromLine`, single/split), `Section`
(light/tint/dark/deep, 1330 px shell).

**Blocks** (`components/v3/Blocks.tsx`): `IndexRow` (the most repeated element on the site), `StatTile`,
`StatPair`, `ProcessCard`, `GridCellLink`, `FlowChip`, `FlowStrip`, `MechanismMap` (a flow with its
handovers marked — the wedge pages' highest-value block, and it needs no assets), `DetailHero`,
`ConsoleIndex`, `LogoStrip` (self-hiding), `ArtifactGallery` (self-hiding).

**Gates:** `ChromeGate` (removes nav + footer on `/for/*`), `FooterCtaGate` (removes the footer CTA on
pages with their own).

**Composed components:** `CaseStudyReference`, `RoadmapEstimator`, `CtaBlock`, `FAQSection`,
`QuoteSnippet`, `VideoTestimonial`, `ContactForm`, `WedgeForm`, `InsightsFilter`, `PageHero` (an
adapter over the V3 hero that adds breadcrumbs and makes the sales CTA row opt-in, so legal pages and
404 do not sell), `JsonLd`.

**Page-specific class families inside the V3 layer:** `wedge-*` (landing pages) and `v3-est-*` (the
estimator). Both live in `v3.css` under the `.v3` scope.

**Section rhythm:** pages alternate `light → tint → light → dark`; dark bands are reserved for the
flagship story, product and internal proof, "why Zasya", client quotes, and closing asks.

**Forms:** one system — `.v3-form`, `.v3-form-row`, `.v3-form-hp`, `.v3-form-error`, and the
`[data-lbl]` / `[data-in]` label and field attributes. Used by the contact form, the wedge form and
the estimator alike.

---

## 12. Current operational state

Facts about how the deployment is configured today, and the mechanism behind each.

| | |
|---|---|
| **Indexing** | `NEXT_PUBLIC_ALLOW_INDEXING` is unset. Every page carries `noindex`, `robots.txt` is `Disallow: /`, and `llms.txt` says the deployment is not indexed. One flag drives all three, so they cannot disagree. |
| **Analytics** | GA4 via gtag.js (`ga4-init` in `layout.tsx`), gated on `NEXT_PUBLIC_GA_ID` — property `G-SG7HLJCCER`, set in the production `.env` only, so local and staging builds load no tag and send no hits. Replaced a GTM container loader that was never configured. Pageviews on client-side route changes rely on GA4 enhanced measurement's history-change trigger; the two DeskChime conversions in `BookingProvider.tsx` fire as the custom events `deskchime_date_selected` and `deskchime_event_scheduled`, whose params need registering as custom dimensions in the GA4 UI before they surface in reports. No consent banner, no Consent Mode v2. |
| **Search Console** | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is unset; no verification meta tag is emitted. |
| **robots.txt** | Tracked in git but regenerated by `next-sitemap` on every build. A local build with the indexing flag on rewrites it in place. |
| **Proof assets** | All 16 logo and artifact slots are empty. `LogoStrip` and `ArtifactGallery` return `null` when nothing has a `src`, so both blocks are invisible until a file lands. A logo needs the file *and* written permission. |
| **Client quotes** | Two of twelve case studies reference an approved `testimonialId`. The other ten render no quote. |
| **Wedges** | All four doors are built. `/industries/logistics` and `/industries/ecommerce` carry their wedge CTA; `/industries/startups-growing-teams` falls back to the generic one. The two share-only offers are reachable by link alone, which is deliberate. |
| **Guides** | Five, `kind: "guide"`, authored in the repo from the internal knowledge base. `/insights/[slug]` emits `TechArticle` for them and `Article` for everything else. `node scripts/check-guides.mjs` is the gate: block count, structure, tag resolution, both link directions, and the redaction rules re-run against the shipped body. |
| **Content sources** | Two. WordPress (`cms.`) is the blog; the repo holds long technical guides as local `INSIGHTS` with `kind: "guide"`. `insightType()` reads `kind` and falls back to the `source` rule, so format is no longer inferred from provenance. `/insights` carries a "Guides" chip filtering on type — a second axis, not a category. Import pipeline and redaction rules: `doc/content-map.md`. |
| **WordPress dependency** | `WP_API_URL` still defaults to `https://zasyasolutions.com` and every insight cover image is `zasyasolutions.com/wp-content/uploads/**`. Both point at the domain this site takes over, so `/insights` and all 24 post pages break the moment DNS flips. `next.config.ts` already allows `cms.zasyasolutions.com` in `remotePatterns`; the move itself, and setting `WP_API_URL` to match, is a launch blocker. The CMS host must also serve `Disallow: /` — a second indexable copy of 84 posts is the one way this migration can actively lose rankings. |
| **Team photos** | All 27 are served from `public/assets/team/` (~10 MB). They previously hotlinked `zasyasolutions.com/wp-content/uploads/` — the domain this site takes over — and would have 404'd at cutover; local files carry no ordering dependency on the WordPress move. `src/lib/folioripple.ts` will source the roster from FolioRipple once `FOLIORIPPLE_TEAM_API` is set. |
| **Deploy** | `.gitlab-ci.yml` has one job, `deploy_staging`, on `develop`. There is no production deploy job. |
| **Lint** | Three pre-existing errors: one unescaped apostrophe in `app/page.tsx`, two `set-state-in-effect` warnings in `RoadmapEstimator` (UTM capture and the module-filter reset). |
| **Internal links** | `trailingSlash: true`, and most internal `href`s are written without the slash, so a hard navigation to e.g. `/contact` takes a 308 to `/contact/`. Client-side navigation absorbs it. |
