<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Zasya Solutions — marketing site

Next 16 App Router, self-hosted (PM2 behind Apache), deployed by GitLab CI. **Not Vercel** — the
README is unmodified `create-next-app` boilerplate; ignore it.

## Read this first

**`../../zasya-strategy/` is the source of truth for positioning, copy, claims, IA and the funnel.**
Before changing any public-facing copy, read:

- `../../zasya-strategy/00-claims-register.md` — **no number ships without a row here**
- `../../zasya-strategy/01-positioning.md` — the ecosystem model and language rules
- `../../zasya-strategy/03-site-ia.md` — nav, page inventory, build order
- `../../zasya-strategy/12-positioning-and-site-direction.md` — **the current brief.** Which
  industries survive the evidence, why automation is a solution and not an industry, the wedge
  landing pages, and the deploy gate
- `../../zasya-strategy/11-docs-capability-audit.md` — the evidence behind 12, and the
  **Tier A / Tier B rule**: a case study with no tracker project may carry narrative and may never
  carry an hour, a ticket count or a metric

Do not copy any of those into this repo. One source of truth; a second copy is a second answer.

## The one hard rule

**No invented metrics.** The company's own rule, from `../Products Doc/README.md`: *"true picture
only."* Every number on a public page traces to a row in the claims register.

This was violated: the homepage shipped `68% faster dispatch`, `₹4.2Cr annual savings`, `4.1×
revenue per send`, `+27% customer LTV`, `$12k → $800/mo` — none of which exist in `src/data/index.ts`
— and *replaced* Gojiberry's real numbers (`$14K+`, `45–55%` opens, `76%` of revenue from flows)
with invented ones. If you are writing a figure into a component, stop and check the register.

## Current direction: the V4 port

The V3 port finished 2026-08-17 — every route on one layer, every fabricated metric stripped. The
site is now being moved to **V4**, the first design generation that is actually complete:
`../Homepage recreation setup/` carries a written brand system plus artboards for every route,
including the 39 sub-routes V3 never designed, three landing pages and a breadcrumb component.

⚠️ **The `(1)` / `(2)` pair is gone; one directory is left and it is the `(1)` generation.** Two
snapshots of the same canvas used to sit side by side, with folder names that said nothing about
which was newer — `(1)` was 2026-08-31, `(2)` was 2026-08-29, and only `(1)` carried the three
`insight*.dc.html` artboards. As of 2026-09-12 there is exactly one directory, without a suffix.
**Verify it is the right generation before trusting it**: `(1)` is the one that carries
`lp-lifecycle-email.dc.html` (walkthrough video, the email-creative marquee, the named-team block),
the About family and Foundation bands, "Who you actually work with" on HowWeWork, and three artwork
compositions. The current directory has all of them. `scripts/artboard-diff.mjs:46` resolves the
canvas by prefix, so it finds this one either way.

Positioning is unchanged:

> **We build connected digital ecosystems that create value.**
> Experience · Operations · Data · Growth, with Intelligence across all four.

**`doc/brand-system.md` is the entry point.** It records what the brand book cannot: that V4 wins
over the three older generations, that the logo mark adopts mint, and the two contrast amendments
where the book fails WCAG AA at its own stated type sizes. The book itself —
`../Homepage recreation setup/BrandGuidelines.dc.html` — is the full system. Read it there.

**Port V4 as designed — do not redesign it.** But V4 is a visual design, not a content source, and
it repeats every content failure V3 had: six invented colleagues on `Team`, six jobs that do not
exist on `Careers`, IamVector as "identity and access management" on `Products`, fourteen invented
articles on `Insights`, and ten case studies marked *draft, needs client sign-off*. **Port the
layout; take every word from `src/data/index.ts`.**

## Architecture

- **Content spine:** `src/data/index.ts` — 7,606 lines, exports `SOLUTIONS` (9), `SERVICE_PILLARS`
  (4), `SERVICES` (17), `CASE_STUDIES` (**12** — `scripts/check-guides.mjs` prints the live count and
  asserts it against the prose in this file; two studies are anonymous, `agency-production-partnership`
  by contract and `importer-operations-platform` until permission is asked), `PRODUCTS` (4), `INDUSTRIES` (**3** — Real Estate was
  retired 2026-08-20 and 301s to `startups-growing-teams`), `INSIGHTS` (**18** — was 13 when this list was written; `scripts/check-guides.mjs` prints the live count), `TESTIMONIALS` (32 — T031 is Eugene's video quote, referenced by both `EUGENE` and the Trend Transport study rather than copied into either; T032 is Henry Fuentes, the one named client with a photo),
  `HOW_WE_WORK`, `FEATURED_CLIENTS` (`HENRY`, `EUGENE` — rendered by `ClientQuoteCarousel`; `clientsFor(vertical)` picks per page). Most dynamic routes are generated from it.
- **One name per thing.** `SERVICES[].num` is the single service numbering scheme (C1–C5 / A1–A3 /
  R1–R3 / G1–G6) and every surface renders it rather than re-indexing. `PRODUCTS[].summary` is the
  single product one-liner, read by the homepage, `/products` and `llms.txt` — it replaced four
  divergent override maps. A label in a component that renames the record it links to is a defect;
  resolve the title from the data (see `blockTitle()` in `src/app/page.tsx`).
- **One positioning string, one card.** `BRAND_TITLE` and `BRAND_DESCRIPTION` in
  `src/app/layout.tsx` feed the fallback `<title>`, the OG title, the Twitter title and the
  Organization `description`; `OG_IMAGE` in `src/lib/seo.ts` is exported so the root can state its
  own card rather than let the file convention emit `/opengraph-image?<hash>`, which `trailingSlash`
  turns into a 308 scrapers may not follow. Four of those surfaces used to carry four different
  strings, all of them the retired "Meaningful automation for modern businesses" — a tagline that
  exists nowhere in `zasya-strategy/`. **Every route builds metadata through `pageMeta()`**; setting
  a bare `{ title, description }` inherits the root `openGraph` wholesale and ships a social card
  advertising the homepage. See `doc/final-audit.md` §9.
- **Hardcoded copy** lives in JSX on `/` and `/about`, plus the legal pages, `/foundation`,
  `Nav.tsx` and `Footer.tsx`. That is where the claims problems are.
- **Styling:** `src/app/v3.css` (everything scoped under `.v3`, which sits on `<body>`) is the
  design system. `src/app/globals.css` is down to 79 lines — reset, three base tokens, the
  `#contact-form` scroll offset and the reduced-motion block. The legacy V2 layer and its token
  aliases were deleted 2026-08-20 once the last two consumers (the case study template and the
  estimator) were ported, so **the "keep `.v3` a class to win specificity contests" constraint in
  the `v3.css` header no longer binds** — nothing bespoke is left for it to outrank. Tailwind v4 is
  installed but barely used. **Do not reintroduce a second token layer.**
  Three rules from the brand book that a reviewer checks against, because breaking them is silent:
  **two breakpoints only** (1080 / 720 — a third means the layout is wrong), **nothing below
  10.5px**, and **no text under 18px in `--acc2` or `#8AA8A8`** — use `--v3-acc-ink` / `--v3-muted`,
  see `doc/brand-system.md` §2.
- **Blog:** hybrid — 18 local insights inline, 11 posts pulled from WordPress REST (`src/lib/wp.ts`),
  merged in `src/lib/insights.ts` (local wins on slug collision). The data cache holds the feed for
  3.5 days and every fetch is tagged `wp-posts`, so `POST /api/revalidate-insights` (shared secret in
  `x-wp-secret`, `WP_REVALIDATE_SECRET`) purges it from a WordPress publish hook rather than waiting
  the window out. **There is no Redis and none is wanted** — the data cache already collapses all
  callers onto one upstream request per URL per window, and this is a single PM2 process.
  The hub stays at **`/insights`** — `/blog` is a 301 alias only. WordPress builds permalinks from
  the post category, so legacy post URLs span `/resources/{blog,insights,uncategorized,case-study}/`,
  not just `/resources/blog/`. **Derive redirect sources from the live `post-sitemap.xml` and
  `page-sitemap.xml`, never from assumption** — a guessed-at set left ~30 indexed URLs 404ing and 10
  rules pointed at a `/industry/*` prefix that does not exist. See `doc/site-reference.md` §9.1.
- **Proof layer on `/solutions/[slug]`:** `proofStat`, `flowMap`, `productProof` and `beforeAfter`
  render inline in V3 markup; `logoStrip` and `artifacts` are the `LogoStrip` and `ArtifactGallery`
  components in `components/v3/Blocks.tsx`. Each is gated on its own data — `logoStrip` used to render
  inside the `proofStat` block, so a solution with cleared logos and no stats could never show them.
  **All of it is self-hiding.** An entry without a `src` is
  dropped and a block with nothing left renders `null`, so the page shows real proof or no section at
  all. Empty is honest; a grey box labelled "Client" is disqualifying — and a logo needs both the file
  *and* written permission (`02-proof-inventory.md` §4). All 16 asset slots are empty today, so both
  blocks are invisible by design; they appear on their own when a file lands.
- **Dead code: the list is now empty.** ~~`CAREERS` and `COMPANY_FAQ` exports (superseded, and
  `COMPANY_FAQ` *contradicts* `/about` on team location and IP terms), `ClientTestimonialCard`,
  `V2RoleList`.~~ All four are **gone as of the 2026-09-02 audit** — a census of every file under
  `src/components`, `src/lib` and `src/data` found no module without an importer and no live
  reference to any of the four names. The only hits left are comments explaining the removal.
  ~~`CaseStudyCard` in `components/CaseStudyReference.tsx` has no importers — kept, not extended.~~
  **Deleted 2026-08-31** in the case-studies pass. The related band it existed for now uses
  `CaseCard`, which is the one case card the whole site shares.
  `RevealWrapper` and the `.reveal` rules were deleted: nothing had ever carried the class, so an
  IntersectionObserver was mounting on every page to observe nothing.

## Known broken

Most of the original list is fixed; what remains is listed with why.

- **Nothing is indexed or measured *here*.** `NEXT_PUBLIC_ALLOW_INDEXING`, `NEXT_PUBLIC_GA_ID` and
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` are all unset locally, so `robots.txt` disallows
  everything, every page carries `noindex`, and no analytics loads. One flag flips robots.txt, the
  meta tag and `llms.txt` together — they read from the same value and cannot disagree.
  **Analytics is GA4 via gtag.js as of 2026-09-11** (`ga4-init` in `layout.tsx`), gated on
  `NEXT_PUBLIC_GA_ID`; property `G-SG7HLJCCER` is set in the production `.env` only, which is what
  keeps staging out of the data. The dormant GTM container loader it replaced is gone — do not
  reintroduce one without deciding which system owns the GA4 tag, since both would count pageviews.
  There is still **no consent banner and no Consent Mode v2** anywhere in the repo.
- **`public/robots.txt` is tracked but regenerated by `next-sitemap` on every build.** A local build
  with `NEXT_PUBLIC_ALLOW_INDEXING=true` rewrites it in place. The committed copy is now the
  allow-list version, because the owner directed on 2026-09-11 that the site be fully indexable —
  but the file's content is still decided by the *building* environment's `.env`, so a staging build
  with the flag off regenerates the disallow-all version regardless of what is committed. It stays
  committed rather than gitignored because a *missing* robots.txt is permissive by default.
  **Staging's `.env` must keep the flag off**: a crawlable staging host is a second copy of the
  whole site competing with production, which is the one way this launch can lose ranking.
- **Two launch gates were removed on 2026-09-11, by the owner's decision, and the reasons differ.**
  - `assertNoPlaceholders()` **still stands** and still guards all 16 image slots. What changed is
    that the three `/email-marketing-agency` retention figures no longer carry `placeholder: true`, so they
    ship: `$150M+ Client revenue`, `100+ Brands served`, `42% Avg. % of rev. from email & SMS`.
    **These have no claims-register row, and `00-claims-register.md` §0 struck two of them on
    2026-09-09 for having no source.** The owner was shown that and directed they stay. The honest
    replacements are one edit away and named in `src/data/lifecycleEmail.ts`.
  - `assertCreditsResolved()` **is gone entirely, and it was built on a false premise.** It blocked
    an indexed build until seven Unsplash photographs carried photographer names, asserting the
    licence required them. It does not — verified against unsplash.com/license: *"without permission
    from or attributing the photographer or Unsplash."* Attribution is appreciated, never required.
    `findUncreditedPhotos()` survives for whoever wants to add the names anyway.
- **Crawler posture is a decision, not a default** (`allowPolicies` in `next-sitemap.config.js`).
  `User-agent: *` allows everything and comes first, so every named allow block is documentation —
  only an explicit `disallow` changes a crawler's behaviour. Two do: **CCBot and Bytespider are
  turned away**, as extraction that returns nothing. The answer engines that produce citations
  (`OAI-SearchBot`, `ChatGPT-User`, `Perplexity*`, `Claude-User`, `Claude-SearchBot`) and the
  training crawlers that build model knowledge (`GPTBot`, `ClaudeBot`, `Meta-ExternalAgent`) are
  allowed. `Google-Extended` and `Applebot-Extended` are **not crawlers** — they govern AI use of
  content already fetched, and disallowing `Google-Extended` would not remove the site from Google
  Search.
- ~~**No production deploy job.**~~ **Fixed 2026-08-29.** `.gitlab-ci.yml` now has
  `deploy_production` as well: branch `main` only, `when: manual`, and it **aborts** unless the
  target host's `.env` contains `NEXT_PUBLIC_ALLOW_INDEXING=true` — a build with indexing off would
  replace a site Google knows with one that is `noindex`. It needs seven masked CI/CD variables
  (`PROD_SSH_HOST`, `PROD_SSH_USER`, `PROD_TARGET_DIR`, `PROD_PM2_APP`, `SSH_PRIVATE_KEY`,
  `CI_DEPLOY_USER`, `CI_DEPLOY_PASSWORD`). The CMS move it was waiting on is done — see the
  `WP_API_URL` note under Env.
- **`/team` reads a different FolioRipple endpoint from `/careers`.** `/careers` uses the keyed v1
  API (`FOLIORIPPLE_API_KEY`). `/team` uses the unauthenticated public team-page endpoint,
  `/api/c/zasyasolutions/team`, because v1's `/team` carries no group field (verified 2026-09-21)
  and the page is laid out by FolioRipple group — name as eyebrow, description as heading, order as
  set there. As of 2026-09-21 it returns all 27 members across four groups. Group assignments are
  FolioRipple data, not code. **`team.json` is an outage fallback only.** The roster is cached
  24h and tagged `folioripple-team`; `POST /api/revalidate-team` (shared secret in
  `x-revalidate-secret`, `TEAM_REVALIDATE_SECRET`) purges it after a FolioRipple edit.
- **Eugene's third business is unnamed on the site.** The only spelling in the codebase was a typo.
  See `00-claims-register.md` §D2 — a ✅ row there was wrong and three other docs were built on it.
- **No Tier 1 / Tier 2 funnel pages exist.** `04-funnel.md` gates the first cold email on them.
- **The newsletter band on `/insights` is a notification, not a list.** `POST /api/subscribe` emails
  the address to `CONTACT_NOTIFY_EMAIL` and stops there — nothing stores it, nothing sends a
  campaign, and there is no unsubscribe link because there is no list to leave. Swap the send for a
  real ESP call when one is picked; the component talks to that route's JSON contract, not to Resend.

Fixed, for the record: `/insights` renders the WordPress featured images it had been fetching and
discarding since the integration was written (the field was read only by the detail page's JSON-LD,
so crawlers saw cover art no visitor did); `fetchWordPressPosts()` is paged, where it used to request
one `per_page=100` page and would have dropped post 101 silently; `/estimate` now posts to
`/api/contact`; the two homepage 404s are gone; the
`/insights` filter is bound to the real taxonomy; `llms.txt` is generated rather than hand-written
(it used to claim AI crawlers were allowed while robots.txt blocked them, and described iamVector as
"vector-driven workflows"); the `v2-*` layer, Oxanium and the dead exports are deleted.

## Commands

```bash
npm run dev
npm run build && npm run start
npm run lint
```

⚠️ This machine is 16 cores / 16 GB. Cap parallelism on anything heavy; never run a bare
whole-project lint or build alongside another heavy job.

## Deploy

`.gitlab-ci.yml` has **two** jobs, both SSH + `git reset --hard` + `npm install && npm run build` +
`pm2 restart`. `deploy_staging` (the live site) has since moved its logic into `scripts/deploy.sh`
(T-30362): the app is never stopped, the build goes into `.next-new` and is swapped in, a failed
install/build leaves everything as it was, and a failed health check after the restart rolls back
(header of the script, tests in `tests/deployScript.test.ts`). `deploy_production` is unchanged.

- `deploy_staging` — branch `develop`, automatic.
- `deploy_production` — branch `main`, **manual**, and gated: it greps the target `.env` for
  `NEXT_PUBLIC_ALLOW_INDEXING=true` and aborts if it is missing, because a production build with
  indexing off ships `noindex` plus `Disallow: /` and that failure is silent.

**Before the first production run**, confirm the target host's `.env` carries
`WP_API_URL=https://cms.zasyasolutions.com`. Nothing in CI checks it, and the failure is silent —
see Env below.

## Env

**`.env.example` is the handover document — it carries the per-variable reasoning and the failure
mode of each, and CI never creates a `.env`.** It lives on each host, maintained by hand;
`.gitlab-ci.yml` only greps it. `NEXT_PUBLIC_*` is inlined at *build* time, so editing `.env`
without redeploying changes nothing for those four.

| Variable | Scope | Production | Staging | Silent failure if unset |
|---|---|---|---|---|
| `RESEND_API_KEY` | server | required | required | `/api/contact` + `/api/subscribe` fail; submission lost |
| `CONTACT_NOTIFY_EMAIL` | server | required | required | submissions go nowhere |
| `CONTACT_FROM_EMAIL` | server | required, Resend-verified domain | same | Resend rejects the send |
| `NEXT_PUBLIC_GA_ID` | **build** | `G-SG7HLJCCER` | **unset** | no analytics; booking conversions are no-ops |
| `NEXT_PUBLIC_ALLOW_INDEXING` | **build** | `true` | `false` | `noindex` + `Disallow: /` + llms.txt says pre-release; **prod deploy aborts** |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | **build** | GSC token | unset | no verification tag; GSC never starts collecting |
| `WP_API_URL` | server | `https://cms.zasyasolutions.com` | same | `/insights` drops to 18 local posts, 11 URLs 404 |
| `WP_REVALIDATE_SECRET` | server | recommended | optional | purge route refuses all; new posts wait out 3.5 days |
| `TEAM_REVALIDATE_SECRET` | server | recommended | optional | purge route refuses all; roster edits wait out 24h |
| `FOLIORIPPLE_API_KEY` | server | required | required | `/careers` bakes empty (`/team` needs no key) |
| `YOUTUBE_API_KEY` | server | recommended | optional | `/email-marketing-agency` Shorts slider shows the hand-picked fallback; new uploads never appear |

Local `.env.local` sets the three Resend keys and the FolioRipple key. The seven masked GitLab
CI/CD variables are a separate set, listed at the foot of `.env.example`.

**`WP_API_URL` is `https://cms.zasyasolutions.com`, and the apex is not an acceptable value.**
WordPress has moved; the apex goes away when this site takes `zasyasolutions.com`. Pointing this at
the apex does not throw — `fetchWordPressPosts()` catches and returns `[]` — so `/insights` would
silently fall from 29 posts to the 18 local ones and all 11 `/insights/<wp-slug>` URLs would 404. A
quieter site, not a broken one, which is why nothing would page you about it.

**11, not 80.** cms carries 84 posts, but 65 are in `RETIRED_POSTS` and 8 are `Case Study`
category, so exactly **11 WordPress posts reach `/insights`** — confirmed against
`server-sitemap.xml`, which lists 11. The "~80 posts pulled from WordPress" line under Architecture
predates the 2026-08-28 prune. What makes the 11 matter is which 11: they include
`what-is-ziptie-ai-search-analytics` and `what-is-nativephp-…`, the site's two largest sources of
impressions (11,100 between them in the GSC export).

Verified 2026-09-02: cms returns the same 84 posts as the apex, serves its own
`/wp-content/uploads` (allowed in `next.config.ts`), and is `Disallow: /` in robots.txt. The default
in `src/lib/wp.ts` is now cms, so an unset variable is safe rather than fatal.

⚠️ **cms serves `index, follow` and a self-canonical at the page level.** Only its robots.txt keeps
it out of the index. If that file is ever relaxed, cms becomes a duplicate of every `/insights`
article. The durable fix is `noindex` on the WordPress side, or a canonical pointing at
`zasyasolutions.com/insights/<slug>` — a CMS-side setting, not something this repo can do.

`FOLIORIPPLE_API_KEY` is sent as `x-api-key` (not Bearer) and is scoped to one workspace — no key is
a 401, another workspace's URL is a 403. **Server-side only; never `NEXT_PUBLIC_`.** The build
prerenders `/team` and `/careers`, so it has to exist as a masked GitLab CI/CD variable or staging
bakes an empty careers page until the first revalidate.

## Standing design and QA rules (owner, 2026-12-28 — apply every time, unasked)

Act as senior UI/UX designer + responsive engineer. On **every** page or component built or changed:

1. **Layout/spacing:** one consistent spacing scale; no random values; no overlap, clipping or stray whitespace; sections breathe.
2. **Responsive:** check 320, 375, 390, 430 · 768, 1024 · 1280, 1440 · 1600, 1920. Adapt the layout per size, never just shrink. No horizontal scroll. (Site rule: two breakpoints, 1080 / 720.)
3. **Type:** one hierarchy; check size, weight, line-height, tracking; no clipped or awkwardly wrapped text; readable on mobile. Use the site's own fonts, not new ones.
4. **Components:** header/nav, hero, buttons, cards, forms, images, footer, mobile menu — consistent tokens, reusable pieces.
5. **Visual:** strong hierarchy, consistent colour and contrast, correct image aspect ratios, no needless gradients or decoration, real hover/focus/active/disabled states, subtle motion only.
6. **Function:** every link, button and form works; keyboard and a11y; no broken images, console errors or build errors.
7. **QA before saying done:** run locally, screenshot the whole page at the viewports above, fix every visible problem, re-test after fixing, check console/build. Never leave visual bugs for the owner to find.
8. **Rules:** inspect the project first; follow existing conventions; no new dependencies; never break existing behaviour; don't invent design that conflicts with the design system; copy comes from `src/data/` (claims register rule still applies).

## Design skill: ui-ux-pro-max (added 2026-12-29)

`.claude/skills/ui-ux-pro-max/` is the MIT-licensed skill from
github.com/nextlevelbuilder/ui-ux-pro-max-skill (local data only, no network). Use it for UI/UX
checks and ideas. **It never overrides this site's brand system** (`doc/brand-system.md`, `v3.css`
tokens, the site's own fonts) or the copy rules above: take its guidance, not its palettes or fonts.

## Design skill: web-design (added 2026-12-29)

`.claude/skills/web-design/` is the MIT-licensed skill from github.com/xiaopu-ai/web-design (SKILL.md is
written in Chinese; it produces a DESIGN.md spec first, then code). Its `scripts/` fetch reference pages
and Unsplash images from the network, so they only run where network access is allowed. **It never
overrides this site's brand system** (`doc/brand-system.md`, `v3.css`/`lpx.css` tokens, the site's own
fonts), the copy rules, or the claims register: take its guidance, not its palettes, fonts or sample
design systems. Do not write a second DESIGN.md that competes with `doc/brand-system.md`.
