# Zasya Solutions — Copy Deck

Every word the site says, organized page → section, with a note on what each section is doing and
where its copy comes from.

**Companion to [`site-reference.md`](./site-reference.md)**, which covers structure, routes, the data
spine, SEO and operational state. This file covers wording. Where the two overlap, structure lives
there and words live here.

⚠️ **STALE. Do not quote this file as the site's current wording.**

**Last fully accurate: 2026-08-20.** Everything after that date — the V4 port of `/`, `/about`,
`/products`, `/estimate`, `/insights`, `/contact`, `/careers` and the three legal routes
(2026-08-28 → 09-01), and the SEO and spelling pass of 2026-09-02 — is **not** reflected below.

**Measured, not guessed.** `scripts/` has no harness for this, so the check was run ad hoc on
2026-09-02: pull every blockquoted sentence of 50 characters or more out of this file, normalize
quotes and whitespace, and grep the whole of `src/` for it. **95 of 189 sentences no longer exist
in the source.** Two caveats on that number, both real: a handful of "absent" lines are this file's
own notation (an eyebrow and a heading run together, `/` marking a line split) rather than copy that
changed, and a few are absent only because the spelling pass below rewrote them. The direction is
not in doubt — roughly half this deck describes a page that no longer says that.

Three sections on `/` alone are undocumented here: **"Where we usually enter"**, **"How engagements
run"** and **"Insights"**, all present in the built HTML and in none of §2.1.

**What was corrected in place on 2026-09-02:** British `-ise`/`-isation` spellings and `fulfilment`,
which now read `-ize`/`-ization` and `fulfillment` to match the house style adopted in the source.
That keeps the deck from disagreeing with the site on the one axis that is cheap to fix. **The
structural re-derivation is a backlog item, recorded in `doc/final-audit.md`.**

## How to read this

- **Verbatim copy is quoted.** Anything in `>` blockquote or "quotes" is the exact string on the page.
- **`{placeholders}`** are filled from the data spine at render — the surrounding words are fixed.
- **Intent** lines say what the section is for. They are editorial notes, not copy.
- **Source** says whether the words are hardcoded in JSX or come from `src/data/index.ts`.

Two rules the copy already follows, worth knowing before editing anything:

1. **A label may not rename what it links to.** Nav labels, footer links and homepage building blocks
   resolve their titles from the record they point at.
2. **No number ships without a claims-register row.** That is why so many sections carry mechanism
   instead of metrics.

---

# 1. Global chrome

## 1.1 Navigation — `components/v3/Nav.tsx`

**Intent:** six doors, not a menu. The three flat middle items are the markets that send.

| Position | Label | Opens | Sub-item copy |
|---|---|---|---|
| 1 | **Ecosystem** | `/ecosystem` | Four layer names + their `covers` list, from `ECOSYSTEM_LAYERS`. Then "All solutions →" and "All services →" |
| 2 | **Lifecycle Email** | `/solutions/email-marketing-automation` | — |
| 3 | **Logistics** | `/industries/logistics` | — |
| 4 | **Ecommerce** | `/industries/ecommerce` | — |
| 5 | **Work** | `/case-studies` | See below |
| 6 | **Company** | `/about` | See below |

**Work dropdown**
> Case studies — "Systems we built and still run"
> Products — "What we run our own company on"
> Industries — "Where we go deep"

**Company dropdown**
> About · Team · How we work · Careers
> Insights — "Articles & engineering notes"
> Foundation — "Skills, time and profit, given back"

**Nav button (desktop and mobile drawer):** "Book a value call"
**Burger aria-labels:** "Open menu" / "Close menu"

## 1.2 Footer CTA band — `components/v3/Footer.tsx`

**Intent:** the default ask, used on every page that has nothing more specific to say.
**Source:** hardcoded defaults on `V3Footer`.

> **Start a conversation**
> ## Let's find where value is leaking in your ecosystem.
> Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes we'll tell
> you plainly which parts should connect, where intelligence pays back — and what it takes to ship.
>
> `Book a value call` → /contact  ·  `Explore the ecosystem` → /ecosystem
> *30 min · free · no commitment*

## 1.3 `CtaBlock` — `components/CtaBlock.tsx`

**Intent:** the same ask, rendered by pages that override it with something specific. Its defaults are
deliberately identical to the footer band's — one offer, one name.

> **Start a conversation**
> ## Let's find where value is leaking in your ecosystem.
> Bring us the workflow, the channel, or the half-built thing that's stuck. In 30 minutes we'll tell
> you plainly which parts should connect, where intelligence pays back — and what it takes to ship.
>
> `Book a value call` → /contact  ·  `See customer stories` → /case-studies
> *30 min · free · no commitment*

Pages that override it: every solution, service, industry, product, case study and insight detail
page, plus `/foundation`.

## 1.4 Footer body

**Brand column**
> We build connected digital ecosystems — Experience, Operations, Data and Growth wired into one
> system, with intelligence applied where it creates real business value.
>
> `Book a value call`

**Column headings:** Solutions · Work · Resources · Company · Services
**Link labels that are not entity names:** "All solutions →", "All services →", "The ecosystem
model", "Estimate a project"

**The Zasya family band**

| Card | Copy | Kicker |
|---|---|---|
| Zasya **Solutions** | "Connected digital ecosystems — the site, the operations behind it, the data between them, and the growth on top." | *You are here* |
| Zasya **Media** | "Video editing, motion, podcast and product-video production. A division of Zasya Solutions — the video half of Growth." | zasyamedia.com → |
| Zasya **Foundation** | "Skills, time and profit put toward education, opportunity and community." | zasyafoundation.org → |

**Legal bar**
> © {year} Zasya Solutions · Digital ecosystem engineering
> Privacy · Terms · Refunds · LinkedIn

⚠️ "A division of Zasya Solutions" is fixed vocabulary for Zasya Media. "Initiative" and "backed by"
are out — both imply a separate entity.

---

# 2. Static pages

## 2.1 `/` — Homepage

### Hero
**Intent:** state the positioning in one sentence, then qualify the AI claim immediately.
**Source:** hardcoded.

> **Digital ecosystem engineering · since 2015**
> # We build connected / digital ecosystems / that create value.
> *(lines 2–3 in mint)*
>
> We connect fragmented platforms, workflows and customer journeys into one scalable ecosystem —
> using automation and AI only where they close a real gap.
>
> `Discuss your ecosystem` · `Explore our work`

**Hero aside — the console.** Chrome label "console.zasya — ecosystem map". Four rows from
`ECOSYSTEM_LAYERS` reading "{Layer} layer" + short covers + a status word: `CONNECTED`, `CONNECTED`,
`LIVE`, `MEASURED`. Fifth row: "Intelligence layer — sits across all four · context ·
prediction · personalization".

### Layer strip
> Experience / Operations / Data / Growth / Intelligence

### Section — The ecosystem model
**Intent:** name the problem as connection, not tooling. Sets up everything else.

> **The ecosystem model**
> ## Your business is already an ecosystem. The parts just aren't connected.
> Most companies aren't short of tools — they're short of connection. Value leaks in the handovers:
> manual re-entry, missing context, journeys that break between systems.

Four cells, from `ECOSYSTEM_LAYERS`: `LAYER 01` Experience · `LAYER 02` Operations · `LAYER 03` Data ·
`LAYER 04` Growth, each over its `covers` list. Growth carries the badge "VIDEO BY ZASYA MEDIA ↗".

**Intelligence band** (never rendered as a fifth layer):
> **ACROSS ALL FOUR**
> ### Intelligence
> Context, prediction, personalization and assist, added into the four layers where they remove
> friction. **We don't add AI everywhere — we apply it where it creates real business value.**

**Closing lines:**
> We don't begin with a technology. We begin with the ecosystem — how customers, people, processes,
> platforms and data interact.
>
> *Business-first · ecosystem-led · AI-enabled · value-driven*

### Section — Ecosystems we've built
**Intent:** three real systems, framed as problem → connection → change. Stats come from each case
study's own `metrics`, which are qualitative by design.

> **Ecosystems we've built**
> ## Problem, connected ecosystem, what changed.
> Three ecosystems running in production today. Each one started as a set of systems that didn't talk
> to each other.

| Lane | Title | Description |
|---|---|---|
| Operations ecosystem · logistics | Custom TMS and automated dispatch for a regional 3PL | "Dispatch, dynamic pricing, carrier integrations, invoicing with a dispute workflow and a warehouse module, connected into one operating layer — replacing spreadsheet-driven operations." |
| Commerce ecosystem · ecommerce ops | Shopify operations wired to the warehouse, for a custom-products brand | "A custom storefront and product configurator on top of multi-warehouse inventory, demand forecasting and two Flutter apps — handing fulfillment straight into Trend Transport, system to system." |
| Commerce ecosystem · DTC | A multi-year platform partnership for a DTC brand | "Shopify migration, subscriptions, fulfillment and a Klaviyo event pipeline, with order audit and fraud workflows — carried across successive platform generations." |

### Section — Building blocks
**Intent:** present capability as components of one system, not a service list.
**Source:** hrefs and framing copy hardcoded; **titles resolved from the linked record.**

> **Building blocks**
> ## Every ecosystem is built from connected blocks.
> These aren't six separate services. They're components we combine around the business problem — and
> connect to whatever you already run.

| # | Title (from data) | Framing copy (hardcoded) |
|---|---|---|
| 01 | AI Business Automation | "RAG, agents and evals wired into production with guardrails, cost caps and the observability to prove they work." |
| 02 | Application Modernization | "Legacy systems moved to cloud-native architecture without downtime, and without a two-year rewrite." |
| 03 | Ecommerce Operations Automation | "Orders, fulfillment and first-party attribution connected end to end, so ops stops living in spreadsheets." |
| 04 | Lifecycle Email | "Klaviyo builds, deliverability repair and lifecycle flows that turn email into a measured revenue channel." |
| 05 | Custom Software Development | "Bespoke systems built to fit the way your business actually runs — not the way a template assumes it does." |
| 06 | DevOps & Cloud | "CI/CD, observability and SRE practice, handed over with the runbooks your team needs to own it." |

### Section — Our own ecosystem
**Intent:** the dogfooding argument. Products earn the right to be opened up by running the company first.

> **Our own ecosystem**
> ## We don't only build ecosystems. We run our own.
> The same value we create for clients, we create for ourselves first. Our own products run our
> business every day — and once they've proven their worth in production, we open them up so you get
> the value too.
>
> `01 Built for our own teams` → `02 Hardened in production` → `03 Opened to everyone`

Four product cards, each showing `kind`, a `LIVE`/`BETA` pill and `summary` — see §4.4.

### Section — Industries
> **Industries**
> ## Different industries. Different ecosystems.
> Industries we know cold — with the integrations, data models and patterns already built.

Cards render as "{Industry} ecosystem" over the first three `focus` items.

### Section — How we work
> **How we work**
> ## How we engineer an ecosystem.
> Six steps: find where value leaks, map the ecosystem, connect it — then add intelligence where it
> earns its place.
>
> `Our full engineering process`

Six cards from `HOW_WE_WORK` — see §4.6.

### Section — Testimonial
**Intent:** the one approved client quote, used sparingly.

> **● Client · long-term partnership**
> > Really appreciate all the efforts. You guys are the best, and I'm looking forward to growing and
> > building new ventures together.
>
> **Eugene** — Long-term ecommerce & logistics client
> `Read the ecosystem story →`

### Section — Foundation
**Intent:** appears once, honestly, and links out. Carries no figures — positioning is explicit that
the Foundation is not a sales asset.

> **● Zasya Foundation**
> ## Value we create is value we give back.
> Growing together means more than software. Through the Zasya Foundation we put our skills, time,
> and profits toward education, opportunity, and community — the intention behind everything we build.
>
> `Visit Zasya Foundation ↗`

---

## 2.2 `/ecosystem`

**Intent:** the one page where the model is argued rather than listed. Carries **no numbers at all**.

### Hero
> **The ecosystem model**
> # We build connected / digital ecosystems / that create value.
>
> Your business is already an ecosystem. The parts just aren't connected. Most companies aren't short
> of tools — they're short of connection. Value leaks in the handovers: manual re-entry, missing
> context, journeys that break between systems.
>
> `Map your ecosystem` · `See it delivered`

### Section — Four layers
> **Four layers**
> ## One system, four layers, and the connections between them.
> We sell the connection, not the layer. A business buying a website in isolation is buying one layer
> and leaving the value in the handovers.

Then one article per layer, using each layer's `body` — see §4.5 — followed by the Intelligence band
(same copy as the homepage).

### Section — The flagship story
> **One owner, several businesses**
> ## One owner. Several businesses. One operating system.
> A logistics company and an ecommerce brand run on systems we built and still run — the same four
> layers, wired the same way, delivered a layer at a time over several years. Not separate projects.
> One ecosystem that happens to serve more than one business.

**The connection callout — the strongest single line on the site:**
> **● Trend Transport shipping handoff integration**
> The ecommerce brand hands fulfillment straight to the logistics company, system to system. Two
> businesses, one owner, one operating layer — which is the whole argument for building an ecosystem
> rather than a set of projects.

### Section — Video testimonial
> ## The owner, in his own words.
> A long-term client on what changed when the systems started talking to each other.
> `Read the ecosystem story`

### Section — We run on what we build
> **We run on what we build**
> ## Our own company is one of these ecosystems.
> The same value we create for clients, we create for ourselves first. Built for our own teams,
> hardened in production — and where it made sense, opened up. Each layer below is running on
> something we wrote.

Tools carry an `INTERNAL` or `ALSO OPEN` pill, what they do, and an optional **honesty line** — a
doc-stated correction rendered as copy rather than hidden (e.g. that a product has no AI in it).

**Graduation flow:**
> **● How a tool becomes a product**
> Built to solve our own problem → Hardened by running the business on it → Opened up, if it holds
>
> Most stay internal. That is the point — the ones we opened up are the ones that survived being
> depended on. `See the four you can use →`

### Closing
> ## Where is value leaking in yours?
> Bring us the workflow, the channel, or the half-built thing that's stuck. We will tell you plainly
> which parts should connect, and where intelligence pays back.
> `Book a value call`

---

## 2.3 `/solutions`

> **Solutions**
> # Solutions that solve / real problems and create / measurable value.
> Each one scoped to an outcome, built end to end, and measured by the value it creates — not by the
> tools we used.
> `Book a value call` · `See customer stories`

> **What we build**
> ## Solutions, engineered end to end.
> Every engagement starts with the problem worth solving. We scope to the outcome, build only what
> pays back, and hand you a system your team can own.

> **What you get**
> ## Outcomes, not deliverable lists.
> What each engagement is actually scoped to produce. These come from the work, not from a capability
> deck.

**Note:** no count is asserted anywhere — an earlier version said "Ten" twice while there were nine.
The only badge is "Klaviyo partner", a verifiable third-party status.

---

## 2.4 `/services`

> **Services**
> # The engineering team / that ships / what you need.
> Senior engineers and designers across every discipline your build needs — with weekly demos, full
> source ownership, and a clean handover.
> `Book a value call` · `See solutions`

> **Capabilities**
> ## Four practices, one senior team.
> Engage a single capability or a full cross-functional squad. Either way you work with senior people
> who own the outcome end to end.

Per pillar, a closing link: "{Pillar} in full →"

> **The stack**
> ## What we build on.
> Named here as a works-with, not as the pitch. The tool matters far less than whether the system
> holds together.

---

## 2.5 `/industries`

> **Industries**
> # Deep in your industry — / not just your stack.
> Industries we know cold, with the patterns, integrations, and edge cases already built — so value
> lands faster.
> `Book a value call` · `See solutions`

> **Where we go deep**
> ## Sector knowledge that shortens the build.
> Not a list of verticals we would take work in. These are the three where the integrations, data
> models and edge cases are already written.

> **What that means in practice**
> ## The patterns already built.

⚠️ **"three" is a hand-maintained count.** It must move if `INDUSTRIES` does. It said "four" while the
data held three until 2026-08-20.

---

## 2.6 `/case-studies`

> **Case studies**
> # Real work, / long-term clients.
> Client stories, product proof, and testimonials from systems we've helped build, improve, and
> support across ecommerce, logistics, CRM, email automation, internal tools, and product development.

> **Flagship ecosystem** — heading, body and connection callout as on `/ecosystem` (§2.2)
> `See the full ecosystem model`

**Video section:**
> **● Featured client testimonial**
> ## A long-term client on collaboration, effort, and future ventures
> After an in-person working session in Thailand, Eugene shared this short message appreciating the
> team's effort and ongoing collaboration across logistics, ecommerce operations, mobile app work, and
> new product opportunities.
> `View the Trend Transport case study`

> **Selected work**
> ## Systems built, improved, and supported.

Each card carries a proof chip: "Client video testimonial" where a video exists, otherwise the
study's own `proofLabel` — one of "Long-term client work", "Verified client work", "Internal product
proof".

---

## 2.7 `/products`

Rewritten 2026-09-01 with the V4 port. Five sections, ink → tint → white → ink → tint, and no
CTA band of its own — the footer's closes the page.

> **Built for ourselves first**
> # Four products we built / because we needed them.
> Each one started as an internal tool for a problem we hit ourselves. They run our own operations
> every day, which is the only product claim we can make without asking you to take our word for it.
> `Book a value call` · `See the ecosystem model`
> — We do not sell a product where a service fits better, or a service where the product already exists.

> **Why an agency ships products**
> ## Building our own tools is how we stay honest.
> An agency that only builds for clients never lives with its own decisions. We do — every day, in
> production, with our own team as the first users to complain.
>
> `01` We are the first user to complain. · `02` It runs in production before it is offered. ·
> `03` The pattern outlives the product.

> **The products**
> ## What each one is, and what it came out of.

Four rows, screenshot left and copy right. Per row: index, name, `LIVE`/`BETA`, the `kind` eyebrow,
`summary`, a **Built because** callout, and **Where this shows up in the work** — three links
resolved from `Product.worksIn`. Every word except the two labels comes from `PRODUCTS`.

⚠️ The old lede said *"trust them enough to **sell** them"*, which the page's own header comment and
`doc/brand-system.md:104` forbid. Nothing here has been sold.

> **Ecosystem fit**
> ## Each product sits on a layer of the same model.
> The [ecosystem model] is how we read a business: experience, operations, data, growth. Our own
> products were built on those layers too — which is why they slot into client systems instead of
> sitting beside them.

Then a four-row table: name · `layer` · `fit`, all three from `PRODUCTS`.

> **Three ways in**
> ## Adopt it, connect it, or borrow the pattern.
> Most engagements use one of these three. Which one is a scoping question, not a sales question.
>
> `01` Adopt the product as it is. → `Talk to us` · `02` Connect it to your systems. →
> `See solutions` · `03` Borrow the pattern, build yours. → `See services`

---

## 2.8 `/insights`

> **Insights & blog**
> # Field notes from / the engineering floor.
> Guides, engineering notes, and industry thinking — what we learned shipping AI, automation and
> reliable systems into real businesses.

> **Latest** → ## Most recent.
> **All articles** → ## Everything we've written.

> ## Want a practical point of view?
> Tell us what you're navigating. We'll give you an honest read on the next step.
> `Book a value call`

**Byline fallback:** "Zasya Engineering" on cards, "Zasya Engineering team" on articles.

---

## 2.9 `/about`

> **About Zasya**
> # Growing together — / by creating value.
> An engineering partner that helps growing companies put AI and automation to work. We start from
> your problem, find where value is real, and build it end to end.
> `Book a value call` · `Meet the team`

### Our story
> **Our story**
> ## Other people's hardest problems, since 2015.
>
> We started in 2015 building software for other people's hardest problems — and never stopped.
>
> Along the way we built our own products to run our own business: communication, outreach, identity,
> and hiring tools that had to work every day. That discipline — shipping systems we depend on
> ourselves — is what we bring to every client engagement.
>
> Today we're a team of senior engineers and designers based in Shimla, Himachal Pradesh, helping
> growing companies modernize software, automate operations, and put AI to work where it genuinely
> creates value.

⚠️ A four-stat bar (11 yrs / 120+ / 30+ / 99.9%) was removed here — none of the four had a source.

### What we value
> **What we value** → ## How we work with you.

| # | Value | Copy |
|---|---|---|
| 01 | Outcomes over output | "We scope to the result you hired us for — not a feature list. We say what we will and won't build." |
| 02 | Senior from day one | "Senior engineers on your problem from sprint one. No handoffs to a junior bench." |
| 03 | Trade-offs in writing | "We write down the decisions and the trade-offs before we build, so there are no surprises later." |
| 04 | We build for ourselves too | "Our own product ecosystem runs our business — we ship the same engineering we sell." |

### FAQ
> **Questions** → ## The things clients ask first.

⚠️ **These six answers are also submitted to search engines as `FAQPage` structured data.** Three were
rewritten because the old versions were being published as facts.

**1. What makes Zasya different from a typical software agency?**
> Three things: we scope to outcomes, not features; we staff senior engineers from day one with no
> handoffs to a junior bench; and we write down the trade-offs before we start building. Most agencies
> optimize for starting engagements. We optimize for the outcome the client actually hired us to
> achieve.

**2. Do you work with startups or only enterprise clients?**
> Both. We have built seed-stage MVPs and modernized established enterprise platforms. The engagement
> structure is different, but the engineering standards are the same.

*Was: "…modernized enterprise platforms with 200+ engineers." The figure read as Zasya's own headcount
against a team of 27, and had no source.*

**3. Where is your team based?**
> Our team is based in Shimla, Himachal Pradesh, and we work with clients remotely across regions.
> Building from the hills is an important part of our story — and of our belief that serious
> technology work can happen from anywhere.

*Was: "Primarily India, with engineers distributed across Asia and Europe" — which contradicted this
page's own PostalAddress.*

**4. What is your typical engagement length?**
> It depends on scope, and we scope to your timeline rather than to a template. Discovery is usually a
> couple of weeks. Builds are structured so something real is working early — weeks, not quarters —
> and we keep shipping from there. Some engagements wrap quickly; others become long-term
> partnerships. Either way we agree a practical first milestone and a clear end state before starting.

**5. Can we hire your engineers full-time?**
> We don't operate as a staffing agency, and our engineers are not available for direct hire during
> engagements. After an engagement ends, any arrangement between an engineer and a client is handled
> separately.

**6. How do you handle IP and confidentiality?**
> Client work, data and intellectual property are handled in confidence, and we sign NDAs before
> substantive conversations. Project-specific IP terms are defined in the agreement before the work
> begins.

*Was: "Full IP transfer to the client is standard in every build engagement." Flagged as legal
exposure — it asserts a default we do not commit to on every contract.*

---

## 2.10 `/team`

> **Team**
> # Senior people who / own the outcome.
> No bench, no handoffs. The people who scope your work are the people who ship it.
> `Book a value call` · `Join us`

Section headings are the group names from `team.json`: Leadership · Engineering · Design & Creative ·
Growth, Marketing & SEO · Quality Assurance · Business Development.

> **The team, on our own software**
> Everyone here also keeps a profile on **FolioRipple** — the portfolio and career-page product we
> built. Our own team and hiring run on it, which is the shortest honest answer to whether we would
> use what we sell.
> `View the team on FolioRipple ↗` · `Open roles & apply ↗`

---

## 2.11 `/careers`

> **Careers**
> # Build systems / people rely on.
> A senior team that ships real software into real businesses. If you like ownership and hate
> busywork, you'll fit right in.
> `See open roles` · `Meet the team`

**With roles open:**
> **Open roles** → ## Come build with us.
> Applications run on FolioRipple — which we built, and which you can go and look at.

⚠️ This deck previously opened that lede with "Every role is based in Shimla." — `careers/page.tsx:96`
does not ship it, and never has. The deck was corrected to match what renders. Restoring the sentence
to the page is the other way to close the gap, and a defensible one: it is a location signal on a page
that currently carries none.

**With none open:**
> ## Nothing open right now.
> No roles are open at the moment. We are still glad to hear from good engineers and designers.

> **Apply**
> Every role and its application form lives on our careers portal — running on **FolioRipple**, a
> product we built and sell. You are applying through our own software.
> `Open the careers portal ↗`

> ## Don't see your role?
> We're always glad to meet good engineers and designers. Tell us what you'd want to work on.
> `Get in touch`

---

## 2.12 `/contact`

> **Contact**
> # Tell us what / you're building.
> Bring us the workflow, the channel, or the half-built thing that's stuck. We reply within one
> business day.

**Form labels:** Name · Email · Company · Role · "What are you building?" · Budget range
**Placeholders:** "Your full name" · "you@company.com" · "Company name" · "Your role" · "Tell us about
the problem, the timeline, and what you have tried so far."
**Budget options:** Still scoping · Under $50k · $50k – $150k · $150k – $500k · $500k+
**Submit:** "Send message" / "Sending…"
**Under the form:** *"No lists, no sequences. A person reads it."*

**Aside**

| Label | Value |
|---|---|
| Email | hello@zasyasolutions.com |
| Where we are | Shimla, Himachal Pradesh — "Working with clients remotely across regions" |
| Response time | Within one business day |
| Prefer a call? | "Book a 30-minute value call — free, no commitment." → `Book a value call` (scrolls to the form) |
| Creative production | "Video, motion, podcast and product-video work is handled by Zasya Media, our own division." → `Zasya Media ↗` |

---

## 2.13 `/foundation`

**Intent:** states intent without asking for anything and without a single figure.

> **Zasya Foundation**
> # Aligning work with intent.
> Zasya Foundation is our way of giving structure to something we have always believed: growth should
> create value beyond ourselves. While Zasya Solutions builds technology for businesses, Zasya
> Foundation focuses on people, communities, and local initiatives across Himachal Pradesh —
> supporting orphanages, old age homes, hospitals, community programs, and technology-led social
> impact.

> **Why we started** → ## Making responsibility more intentional.
> Zasya was built from Shimla with the belief that meaningful work can begin from anywhere. Over the
> years, as our team and business grew, we also felt a stronger responsibility toward the people and
> communities around us.
>
> Zasya Foundation was created to make that responsibility more intentional, not as a one-time
> activity, but as a long-term commitment to show up where help is needed.
>
> For us, giving back is not separate from our work. It is part of the reason we want to keep growing
> with the right intent.

> **What we support** → ## Focus areas we want to serve consistently.
> Our work will keep evolving, but these are the areas where we want to begin with consistency and
> practical contribution.

| # | Area | Copy |
|---|---|---|
| 01 | Orphanage Support | "Regular visits, essential supplies, learning support, and activities for children who need care, encouragement, and consistent attention." |
| 02 | Old Age Home Visits | "Visits, companionship, care packages, and support for elderly residents who often need time, dignity, and human connection more than anything else." |
| 03 | Hospital Aid | "Helping patients and families with basic medical needs, treatment support, supplies, and practical assistance during difficult moments." |
| 04 | Community Technology | "Exploring and building community-focused tools like Sarathi and Smriti — systems that can help with volunteer coordination, local support, cultural reminders, family connection, and panchayat-level community participation." |
| 05 | Volunteer Events | "Encouraging Zasya team members to participate in local service activities, awareness drives, donation campaigns, and community-led initiatives across Himachal Pradesh." |

> **Technology for community** → ## Using our strongest skill for local impact.
> Our strongest skill is building systems. Through Zasya Foundation, we want to use that skill for
> local communities too.
>
> That may include tools for volunteer coordination, panchayat-level support, local artisan
> visibility, family reminders, cultural events, donation tracking, or connecting people who need help
> with people who can offer it.
>
> > **Technology cannot replace compassion, but it can help organize it better.**
> > *Core belief*

> **How we work** → ## Practical help, local participation, and long-term consistency.
> Sometimes support means supplies. Sometimes it means time. Sometimes it means helping organize
> people, information, or technology around a community need.

| # | Principle | Copy |
|---|---|---|
| 01 | Practical help first | "We focus on what is genuinely useful in the moment: supplies, support, coordination, or local participation." |
| 02 | Local participation | "We work with people, groups, and institutions in Himachal Pradesh to ensure support is grounded in real local context." |
| 03 | Consistency over one-time activity | "We want the Foundation to become a long-term habit of responsibility inside Zasya, not a one-off campaign." |

> We do not want the Foundation to become only a donation page. We want it to become a habit of
> responsibility inside Zasya.

> **Recent initiatives** → ## Recent activities are published on our main website.
> `Visit our main website to view recent activities ↗`

> > "Technology is our craft. Impact is our intent. If all we leave behind is code and revenue, we've
> > missed the point."
> > — Zasya, on why we build

**Closing CTA (overrides the default):**
> ## Want to collaborate with Zasya Foundation?
> If you know an orphanage, old age home, hospital, school, local group, or community initiative in
> Himachal Pradesh that needs support, we would be glad to hear from you.
> `Visit Zasya Foundation` · `Suggest an initiative`
> *Local initiatives · Volunteer participation · Practical support*

---

## 2.14 `/404`

> **404**
> # Page not / found.
> The page you're looking for doesn't exist or has moved.
>
> It may have been moved, renamed, or never existed. If you followed a link that should work, let us
> know.
> `Back to homepage` · `Browse services`

**Note:** no sales CTA in the hero — the `PageHero` adapter makes that row opt-in precisely so legal
pages and 404 do not sell.

---

# 3. Template copy

The fixed words on data-driven routes. These appear on every record of that type, so a change here
changes 9, 17 or 21 pages at once.

## 3.1 `/solutions/[slug]` — 9 pages

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `Solution · {num}` | `{h1}` · secondary link "All solutions" · badge "Official Klaviyo Partner" |
| Proof | Proof | The numbers from this work. |
| Problem | The problem | Why this matters now. |
| Fit | Who this is for | The right fit. |
| Signs | Common signs | You might need this. |
| Flow | What a flow actually looks like | One flow, start to finish. · pill `Trigger · {trigger}` |
| Outcome *(when no flow)* | Outcome | What success looks like. |
| Build | What we build | Specific deliverables. |
| Integrations | Typical integrations | Connects with your stack. |
| Before/after | Before and after | What changed, specifically. · column labels `BEFORE` / `AFTER` |
| Roadmap | Implementation roadmap | How an engagement unfolds. |
| | | *"Each phase has a defined deliverable. You can see working software weekly, not at the end."* · cells labelled `PHASE / {n}` |
| Product proof | *(per record)* | *(per record)* · button "Explore the platform" |
| Approach | Our approach | `{contextNote.title}.` |
| Services | Services involved | The capability stack. |
| | | *"Solutions combine services. Here is what we typically bring to this engagement."* |
| Products | Products that reflect this capability | Built from real products. |
| | | *"These Zasya-owned products are built using the same product thinking and engineering approach we bring to client engagements."* |
| Work | Selected work | Proof from the field. |
| Reading | Related reading | More on this. |
| FAQ | `{shortTitle} — FAQ` | |

## 3.2 `/services/[slug]` — 21 pages

**Pillar template**

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `Pillar {num} · Services` | `{title}` + `{tagline}` in mint · "All services" · stat pair "Services in this pillar" / "Solution paths" |
| Capabilities | Capabilities | Services in this pillar. |
| Fit | Who this is for | The teams we do this work with. |
| Promise | What you get | Our operating standard, every engagement. |
| Solutions | Related solutions | Outcomes we deliver with {pillar}. |

**Service template**

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `Service · {num}` | `{h1}` · badge "Official Klaviyo Partner" |
| Problems | Common challenges | Problems this service solves. |
| Deliver | What we deliver | Concrete deliverables, not activities. |
| Stack | Tech we use | The stack behind this service. |
| Engagement | Typical engagement | How the weeks run. |
| Fit | Who it's for | Built for these teams. |
| Project types | Typical engagements | Types of projects we take on. |
| Areas | Service areas | What we cover. |
| Tool | Built-in tool | `{aiTool.name}.` / What it does → Inside the tool. |
| Principles | How we work | *(per record)* |
| Solutions | Solutions | Where this shows up. *"The outcome-oriented engagements this service powers."* |
| Related | Related services | Services that work alongside this. |
| Why | `Why Zasya for {title}` | What makes us different. |
| FAQ | `{title} — FAQ` | |
| Industries | Industries | Relevant sectors. *"Industries where this service is most commonly applied."* |
| Cases | Case studies | Work in this area. |
| Reading | Resources | Further reading. |

**Default engagement timeline** (overridable per service):
> `WEEK 1` Discovery & diagnosis · `WEEK 2` Technical design · `WEEKS 3–N` Build sprints ·
> `FINAL WEEK` Handover & runbooks

## 3.3 `/industries/[slug]` — 3 pages

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `Industry · {name}` | `{name}` + "engineering." · "See case studies" |
| Thesis | The thesis | What this industry runs into. |
| Pain | What breaks first | The common pain points. |
| Ship | What we ship | Specific deliverables. |
| Automation | High-value automation | Workflows that pay for themselves. |
| | | *"The highest-value automations in this sector — ranked by operational impact."* |
| Focus | Focus areas | Where we go deep. |
| Solutions | Solutions | What we build for {industry}. *"Outcome-oriented engagements we run most often in this sector."* |
| Services | Services | The capability stack. *"Individual services we draw on for engagements in this sector."* |
| Proof | Proof | Work in {industry}. |
| FAQ | Questions | |

**Video section (Logistics only):**
> ## A long-term logistics client on working with Zasya
> After an in-person working session in Thailand, Eugene shared this short message appreciating the
> Zasya team's effort and ongoing collaboration across logistics operations, dispatch automation, and
> new product opportunities.

**Closing CTA — with no wedge built for that sector:**
> ## Building in {industry}?
> We already know the stack and the edge cases. In 30 minutes we'll tell you where the value is.
> `All industries`

**With a wedge:** the wedge's own title, lede and CTA are used instead — the one place on the public
site where a wedge offer is advertised.

## 3.4 `/products/[slug]` — 4 pages

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `{kind}` | `{name}` (in the product's accent) + `{tagline}` · default CTAs "Request access" / "Book a demo" |
| Highlights | Product highlights | Key capabilities. |
| Differentiator | Differentiator | What makes it different. |
| Use cases | Use cases | Where it fits. |
| Fit | Who it's for | Built for these teams. |
| Integrations | Integrations | Connects with your stack. |
| Access | Access | How to get started. · button "Contact team" |
| Built by | Built by Zasya Solutions | Part of our own product ecosystem. |
| FAQ | `{name} — FAQ` | |

**"Built by" fixed paragraph:**
> This product is part of Zasya's in-house product ecosystem. It reflects how we think about software:
> practical workflows, clean user experience, automation where it adds value, and systems that solve
> real business problems.

Followed by the label **What this proves about Zasya** and the record's own `whatProves`.

## 3.5 `/case-studies/[slug]` — 11 pages

| Section | Eyebrow | Title |
|---|---|---|
| Hero | `Case study · {tag}` | `{title}` · chip is "Client video testimonial" or `{proofLabel}` |
| Proof | Proof | What this engagement produced. |
| Problem | The problem | What was in the way. |
| Solution | The solution | What we built. |
| Outcome | The outcome | What changed. |
| Quote | `Client · {duration}` | **only when a `testimonialId` resolves** — 2 of 12 |
| Context | Project context | Built around the real workflow. |
| Deliverables | Deliverables | What we built, specifically. |
| Related | More case studies | Other systems we built. |

⚠️ The outcome section renders `safeOutcomes` — the cleared wording — never the internal `outcome`
field.

## 3.6 `/insights/[slug]` — ~93 pages

Hero is the article's own `tag`, `title` and `desc`; meta line reads `{date} · {read} read · By
{author}`.

> **Apply this thinking** → ## {related solution title}
> `See the solution` · `Talk to engineering`

---

# 4. Data-record headline copy

The customer-facing headline fields for every record. Full body copy (`problem`, `builds[]`,
`whoFor[]`, `signs[]`, FAQ answers, roadmap bodies) lives in `src/data/index.ts`.

## 4.1 Solutions (9)

### 01 · AI Business Automation

`/solutions/ai-business-automation` · tag **AI & Automation**

> **H1** — AI Where It Pays Back, and Nowhere Else
>
> **Sub** — AI workflows, GenAI assistants, RAG, AI summaries, decision support, and intelligent dashboards — applied where they move a business outcome.

- **Outcome chips:** Production-ready AI workflows · Evaluation and cost controls · Human-in-the-loop design
- **What success looks like:** Success means AI is no longer a demo sitting outside the business workflow. The system helps with real tasks, produces reviewable outputs, logs decisions, controls cost, and gives teams confidence to use AI in production.
- **Closing ask:** Ready to discuss your AI automation use case?
- **SEO title:** AI Business Automation — Deciding Where It Pays Back | Zasya Solutions
- **SEO description:** Most AI projects fail on the use case, not the model. We stress-test the business case first, build the eval harness before choosing anything, and say plainly where AI should not be used.
- **FAQ (5):**
    - When does AI actually make sense vs. plain automation?
    - How do you stop AI systems from hallucinating in production?
    - What models do you work with?
    - Do we need a large dataset to start?
    - How long until something is in production?

### 02 · Workflow Automation

`/solutions/workflow-automation` · tag **Automation**

> **H1** — Get the Hours Back That Recurring Work Eats
>
> **Sub** — Reduce manual work and recurring effort across approvals, reminders, reporting, and notifications — connected across the tools your team already uses.

- **Outcome chips:** Recurring work runs reliably · Exceptions surfaced to the right person · Hours and errors tracked per workflow
- **What success looks like:** Success means recurring work no longer depends on memory, screenshots, manual reminders, or spreadsheet updates. Workflows run with logs, exceptions are surfaced to the right person, and teams can see what was automated and where human action is still needed.
- **Closing ask:** Ready to audit a manual workflow?
- **SEO title:** Workflow Automation — Hours Back From Recurring Work | Zasya Solutions
- **SEO description:** Every week your team re-keys the same data between the same tools. We find where the hours go, automate the paths worth automating, and measure what came back.
- **FAQ (4):**
    - Should we use a no-code platform like Make or Zapier?
    - How do you decide what to automate first?
    - What about exceptions that need a human?
    - Can you automate inside our existing tools?

### 03 · Ecommerce Operations Automation

`/solutions/ecommerce-operations-automation` · tag **Ecommerce**

> **H1** — Ecommerce Operations Automation for Growing Stores
>
> **Sub** — Shopify and custom ecommerce automation — inventory sync, order flows, product feeds, customer journeys, and operational dashboards built around your stack.

- **Outcome chips:** Connected order, inventory, and feed workflows · Lifecycle email and SMS automation · Unified ops visibility and exception handling
- **What success looks like:** Success means ecommerce operations are no longer scattered across disconnected platform dashboards, spreadsheets, and manual checks. Orders, inventory, product feeds, customer journeys, and exceptions move through a connected workflow that the team can monitor and improve.
- **Closing ask:** Ready to audit your ecommerce operations?
- **SEO title:** Ecommerce Operations Automation for Growing Stores | Zasya Solutions
- **SEO description:** Automate ecommerce operations including inventory sync, order flows, product feeds, lifecycle email, customer journeys, dashboards, and exception handling.
- **FAQ (4):**
    - Does this only work on Shopify?
    - How quickly do automations pay back?
    - Can you automate reporting too?
    - What about returns and post-purchase?

### 04 · Lifecycle Email

`/solutions/email-marketing-automation` · tag **Growth**

> **H1** — Lifecycle Email Automation for Revenue and Retention
>
> **Sub** — Audit-led email strategy, lifecycle flows, segmentation, campaigns, retention, and reporting — full account ownership for brands who want the outcome owned.
>
> *Corrected 2026-08-31: the sub and `promise` both ended "not template design", which `../../zasya-strategy/09-email-vertical.md` §3 showed is untrue of the delivered work. See `01-positioning.md` Pillar 3.*

- **Outcome chips:** Revenue-focused lifecycle email optimization · Lifecycle flows and segmentation · Deliverability and reporting setup
- **What success looks like:** Success means email is no longer just a campaign calendar. Key customer journeys are mapped, lifecycle flows are active, segmentation is meaningful, deliverability is monitored, and reporting helps the team understand what is driving revenue, retention, and engagement.
- **Closing ask:** Ready to improve your email revenue system?
- **SEO title:** Email Marketing Automation for Revenue & Retention | Zasya Solutions
- **SEO description:** Email that earns while you sleep. We take ownership of the lifecycle — audit, flows, segmentation and reporting — and attribute revenue back to the flows that produced it.
- **FAQ (5):**
    - Do you only design templates, or run the system end to end?
    - Are you a Klaviyo partner?
    - Can you optimize our existing account instead of rebuilding?
    - Do you run campaigns ongoing?
    - What does deliverability mean and why does it matter?

### 05 · Internal Tools & Dashboards

`/solutions/internal-tools-dashboards` · tag **Operations**

> **H1** — Retire the Spreadsheet Your Operation Actually Runs On
>
> **Sub** — Admin panels, internal portals, reporting dashboards, operations tools, and team workflows — purpose-built to replace spreadsheets and reduce manual work.

- **Outcome chips:** Operations-specific tooling · Approval routing and audit trails · Live data, not CSV exports
- **What success looks like:** Success means the team has one reliable place to manage the workflow, see live data, take action, and understand what changed. Spreadsheets become supporting data sources, not the operating system of the business.
- **Closing ask:** Ready to plan your internal operations tool?
- **SEO title:** Replace the Spreadsheet Running Your Operations | Zasya Solutions
- **SEO description:** There is a spreadsheet holding your operation together and one person who understands it. We replace it with a tool built alongside the team that uses it, on live data.
- **FAQ (4):**
    - What kinds of tools do you build?
    - Can you build on Retool or Appsmith?
    - How do you handle access control?
    - How long does v1 take?

### 06 · CRM & Lead Automation

`/solutions/crm-lead-automation` · tag **Sales & CRM**

> **H1** — CRM and Lead Automation for Faster Follow-Up
>
> **Sub** — Lead capture, follow-ups, call/SMS/email workflows, and CRM automation for real estate and service businesses — built on top of the tools you already use.

- **Outcome chips:** Speed-to-lead workflows · CRM-connected follow-up sequences · Pipeline reporting and source attribution
- **What success looks like:** Success means every lead is captured, routed, acknowledged, followed up, and measured without depending on a sales rep remembering the next step. Sales leadership can see response time, contact rate, source quality, and pipeline movement.
- **Closing ask:** Ready to improve your lead follow-up system?
- **SEO title:** CRM & Lead Automation for Faster Follow-Up | Zasya Solutions
- **SEO description:** Automate lead capture, routing, call/SMS/email follow-up, CRM updates, speed-to-lead workflows, and sales reporting for real estate and service businesses.
- **FAQ (4):**
    - Do you replace our CRM?
    - Can you connect calls and SMS?
    - How fast can speed-to-lead get?
    - Does this work for real estate specifically?

### 07 · Logistics System Modernization

`/solutions/logistics-system-modernization` · tag **Logistics**

> **H1** — Logistics System Modernization for EDI, API, Dispatch, and Tracking
>
> **Sub** — EDI/API workflows, freight, dispatch, tracking, inventory movement, and TMS-style systems — built for the way modern logistics actually operates.

- **Outcome chips:** Carrier-agnostic integration layer · Event-driven dispatch and tracking · Exception automation and observability
- **What success looks like:** Success means logistics teams no longer act as the manual integration layer between carriers, WMS, TMS, ERP, and finance systems. Shipment events, exceptions, tracking, reconciliation, and partner onboarding become visible, structured, and easier to automate.
- **Closing ask:** Ready to modernize a logistics workflow?
- **SEO title:** Logistics System Modernization for EDI, API & Tracking | Zasya Solutions
- **SEO description:** Modernize logistics systems with EDI/API integrations, dispatch workflows, shipment tracking, exception handling, carrier connectors, inventory movement, and TMS-style tools.
- **FAQ (4):**
    - How many carriers do you integrate?
    - Can you integrate with our existing WMS?
    - What happens when a carrier API goes down?
    - Can the platform support new carriers as we expand?

### 08 · Application Modernization

`/solutions/application-modernization` · tag **Modernization**

> **H1** — Replace a Legacy System Without Stopping the Business
>
> **Sub** — Migrate legacy systems to modern, cloud-native architectures without disrupting the business.

- **Outcome chips:** Incremental modernization without disruption · CI/CD and observability from day one · Architecture that supports faster releases
- **What success looks like:** Success means the business can keep operating while the system becomes easier to maintain, deploy, extend, monitor, and scale. Modernization should reduce risk, not create a rewrite project that blocks the business.
- **Closing ask:** Ready to audit your legacy system?
- **SEO title:** Legacy System Replacement Without Downtime | Zasya Solutions
- **SEO description:** The legacy system is not the problem — what it costs you every month is. How we replace one in stages, with the business still running and no big-bang cutover.
- **FAQ (4):**
    - How long does modernization take?
    - Rewrite or migrate incrementally?
    - Will our team be able to maintain the new system?
    - How do you handle undocumented legacy behaviour?

### 09 · MVP to Platform

`/solutions/mvp-to-platform` · tag **Product**

> **H1** — MVP to Platform Development for Startups and Growing Teams
>
> **Sub** — Idea validation, MVP, product workflows, dashboards, and scalable platform development — engineered for real users from day one.

- **Outcome chips:** Scoped v1 that supports real users · Auth, billing, and observability from sprint one · Post-launch iteration foundation
- **What success looks like:** Success means the first version is small enough to launch, but strong enough to support real users, analytics, iteration, and future product development without needing an immediate rewrite.
- **Closing ask:** Ready to plan your MVP-to-platform roadmap?
- **SEO title:** MVP to Platform Development | Zasya Solutions
- **SEO description:** Build production-ready MVPs and scalable platforms with auth, billing, dashboards, analytics, CI/CD, observability, and post-launch iteration support.
- **FAQ (4):**
    - How fast can you ship?
    - Will the MVP survive scale?
    - Do you help with product strategy?
    - What happens after launch?


## 4.2 Service pillars (4)

### 01 · Core Engineering

`/services/core-engineering`

> **Tagline** (renders in mint beside the title) — Reliable digital systems for growing businesses.
>
> **Intro** — We design and build the digital systems your business depends on — custom software, web and mobile applications, internal tools, admin dashboards, customer portals, and the API platforms that connect them.

- **SEO title:** Core Engineering Services
- **SEO description:** Custom software, web and mobile apps, internal tools, admin dashboards, customer portals, and API platforms — engineered to scale.

### 02 · AI & Automation

`/services/ai-automation`

> **Tagline** (renders in mint beside the title) — Smarter business systems through practical AI and automation.
>
> **Intro** — We build AI-enabled workflows, automation systems, RAG knowledge tools, GenAI assistants, LLM applications, and decision-support systems that reduce manual work and help teams operate smarter. We use AI where the work involves language, context, judgement, summarization, retrieval, classification, or decision support — and reliable automation everywhere else.

- **SEO title:** AI & Automation Services
- **SEO description:** AI workflow automation, RAG knowledge systems, GenAI assistants, LLM applications, business process automation, and AI-enabled decision support — practical AI built for production.

### 03 · Cloud, DevOps & Reliability

`/services/cloud-devops-reliability`

> **Tagline** (renders in mint beside the title) — Modernized, stable, scalable software systems.
>
> **Intro** — We modernize and stabilize the software systems that growing businesses run on — cloud setup, CI/CD, application modernization, performance engineering, monitoring, and deployment automation.

- **SEO title:** Cloud, DevOps & Reliability Engineering
- **SEO description:** Cloud setup, CI/CD, application modernization, performance engineering, monitoring, and deployment automation. Built so your systems can grow without breaking.

### 04 · Growth Engineering & Creative Production

`/services/growth-engineering-creative`

> **Tagline** (renders in mint beside the title) — Technical execution, creative systems, and production output that support visibility, conversion, and growth.
>
> **Intro** — Growth is not only about campaigns. It needs the right systems, the right message, and the right creative assets. Zasya combines technical SEO, email marketing, UI/UX, video production, graphic design, and campaign assets to help businesses communicate better, convert better, and grow with consistency.

- **SEO title:** Growth Engineering & Creative Production
- **SEO description:** Technical SEO, email marketing systems, UI/UX design, product videos, YouTube creator editing, presentation decks, campaign creatives, and brand assets — built as systems that compound.


## 4.3 Services (17)

### C1 · Custom Software Development

`/services/custom-software-development` · pillar `core-engineering`

> **H1** — Custom Software Development for Platforms, Portals, and Workflow Systems
>
> **Sub** — We design and build custom software systems around your business workflows — including platforms, dashboards, portals, internal tools, SaaS-style products, and workflow systems that off-the-shelf tools cannot solve.

- **Closing ask:** Plan your custom software build
- **SEO title:** Custom Software Development for Workflows and Platforms
- **SEO description:** We build custom platforms, workflow systems, SaaS-style products, admin panels, portals, and business software engineered around your specific requirements.
- **FAQ (4):**
    - How do you scope a custom build?
    - What stacks do you work in?
    - Do we own the code?
    - Can you build SaaS-style products with multi-tenancy and billing?

### C2 · Web Development

`/services/web-development` · pillar `core-engineering`

> **H1** — Web Development for Fast, Scalable, Conversion-Ready Applications
>
> **Sub** — Zasya builds modern websites, web applications, landing pages, portals, and business platforms that are fast, secure, SEO-ready, and easy to maintain.

- **Closing ask:** Plan your web platform
- **SEO title:** Web Development for Fast, Scalable, Conversion-Ready Applications
- **SEO description:** Modern websites, web applications, landing pages, portals, and business platforms — fast, secure, SEO-ready, and easy to maintain.
- **FAQ (3):**
    - What frameworks do you use for web development?
    - How do you handle ongoing maintenance after delivery?
    - Can you build landing pages for paid campaigns?

### C3 · Mobile App Development

`/services/mobile-app-development` · pillar `core-engineering`

> **H1** — Mobile App Development for Products, Operations, and Customer Experiences
>
> **Sub** — We build mobile applications for iOS and Android using production-ready architecture, thoughtful UX, secure APIs, push notifications, and scalable backend systems.

- **Closing ask:** Discuss your mobile app
- **SEO title:** Mobile App Development for Products, Operations, and Customer Experiences
- **SEO description:** iOS and Android mobile apps built with production-ready architecture, thoughtful UX, secure APIs, push notifications, and scalable backend systems.
- **FAQ (3):**
    - Should I build native or cross-platform?
    - How do you handle app store submissions?
    - Can you build an app that works offline?

### C4 · Internal Tools

`/services/internal-tools` · pillar `core-engineering`

> **H1** — Internal Tools and Dashboards for Teams That Need Better Operations
>
> **Sub** — We build internal tools, admin dashboards, operations consoles, approval systems, reporting tools, and team workflows that replace spreadsheets and reduce manual coordination.

- **Closing ask:** Plan your internal tool
- **SEO title:** Internal Tools & Dashboards — Admin Panels, Consoles and Portals
- **SEO description:** Admin dashboards, operations consoles, approval workflows, reporting tools, partner portals, and team systems that replace spreadsheets and reduce manual coordination.
- **FAQ (3):**
    - Custom or low-code?
    - How long does v1 take?
    - Can you add role-based access and audit logging?

### C5 · API Integrations

`/services/api-integrations` · pillar `core-engineering`

> **H1** — API Integration Services for Connected, Reliable Business Systems
>
> **Sub** — We connect CRMs, ERPs, ecommerce platforms, payment systems, logistics tools, telephony systems, marketing platforms, and internal databases through reliable API integrations and custom connectors.

- **Closing ask:** Connect your business systems
- **SEO title:** API Integration Services for Connected Business Systems
- **SEO description:** CRM, ERP, ecommerce, payment, logistics, telephony, and marketing platform integrations — with proper error handling, retry logic, and monitoring.
- **FAQ (3):**
    - What is the difference between an integration and a webhook?
    - Can you integrate with a system that has no API?
    - Do you handle integration monitoring and alerts?

### A1 · AI Workflow Automation

`/services/ai-workflow-automation` · pillar `ai-automation`

> **H1** — AI Workflow Automation for Repetitive, Context-Heavy Business Tasks
>
> **Sub** — We use AI to automate business workflows that involve context, language, summarization, classification, routing, and decision support — wired into the tools your team already uses.

- **Closing ask:** Discuss your AI automation use case
- **SEO title:** AI Workflow Automation for Repetitive, Context-Heavy Business Tasks
- **SEO description:** AI summarization, ticket triage, lead qualification, content briefs, document review, routing, and human-in-the-loop workflows — built into the tools your team already uses.
- **FAQ (3):**
    - When does AI beat plain automation?
    - How do you keep cost under control?
    - Can you build a GenAI assistant or copilot?

### A2 · RAG & Knowledge Systems

`/services/rag-knowledge-systems` · pillar `ai-automation`

> **H1** — RAG and Knowledge Systems for Searchable, Reliable Business Intelligence
>
> **Sub** — We build retrieval-augmented generation systems that turn documents, SOPs, support history, product data, and internal knowledge into searchable, auditable, AI-assisted systems.

- **Closing ask:** Build your knowledge system
- **SEO title:** RAG & Knowledge Systems for Searchable, Reliable Business Intelligence
- **SEO description:** Document ingestion, embedding pipelines, hybrid search, knowledge assistants, citation-backed answers, and permission-aware retrieval — production RAG systems that your team can trust.
- **FAQ (3):**
    - RAG or fine-tuning?
    - Can it work on our internal documents?
    - How do you prevent hallucinations?

### A3 · Business Process Automation

`/services/business-process-automation` · pillar `ai-automation`

> **H1** — Business Process Automation for Recurring Manual Work Across Your Stack
>
> **Sub** — We automate recurring business processes across CRMs, spreadsheets, finance tools, project systems, marketing platforms, communication tools, and internal databases — so your team stops doing the same manual work every week.

- **Closing ask:** Audit your manual workflow
- **SEO title:** Business Process Automation for Recurring Manual Work
- **SEO description:** Approval workflows, CRM updates, report generation, notification systems, task handoffs, finance sync, and exception queues — built on the tools your team already uses.
- **FAQ (3):**
    - How quickly do we see ROI?
    - Will this break our existing tools?
    - Do you handle complex multi-step workflows?

### R1 · DevOps & Cloud

`/services/devops-cloud` · pillar `cloud-devops-reliability`

> **H1** — DevOps and Cloud Services for Faster, Safer Software Delivery
>
> **Sub** — We help teams move from manual deployments and fragile infrastructure to automated pipelines, monitored systems, scalable cloud environments, and reliable release processes.

- **Closing ask:** Improve your deployment pipeline
- **SEO title:** DevOps and Cloud Services for Faster, Safer Software Delivery
- **SEO description:** CI/CD pipelines, AWS/GCP/Azure infrastructure, Kubernetes, Docker, monitoring dashboards, infrastructure as code, and deployment automation — engineered for teams that ship with confidence.
- **FAQ (3):**
    - Do you manage our infrastructure on an ongoing basis?
    - Can you reduce our cloud bill?
    - We already have infrastructure — can you improve it?

### R2 · Application Modernization

`/services/application-modernization` · pillar `cloud-devops-reliability`

> **H1** — Application Modernization for Legacy Systems and Growing Platforms
>
> **Sub** — We help businesses modernize outdated applications, reduce technical debt, improve performance, migrate to cloud-ready architectures, and make systems easier to maintain and extend — without disrupting the business.

- **Closing ask:** Audit your legacy system
- **SEO title:** Application Modernization Services for Legacy Systems and Growing Platforms
- **SEO description:** Legacy system audit, codebase modernization, database migration, cloud-ready architecture, API layer creation, UI/UX updates, and zero-downtime rollout — incremental, not big-bang.
- **FAQ (3):**
    - Rewrite or migrate?
    - How long does modernization take?
    - Can you modernize without downtime?

### R3 · Performance Optimization

`/services/performance-optimization` · pillar `cloud-devops-reliability`

> **H1** — Performance Optimization for Faster Websites, Apps, and Platforms
>
> **Sub** — We improve website, application, database, and infrastructure performance so users get faster experiences and teams get more reliable systems — with every improvement measured and reported.

- **Closing ask:** Improve performance and reliability
- **SEO title:** Performance Optimization for Faster Websites, Apps, and Platforms
- **SEO description:** Core Web Vitals, frontend performance, database query optimization, caching strategy, image optimization, infrastructure right-sizing, and load testing — measured improvements your users and dashboards will show.
- **FAQ (3):**
    - Where do you start?
    - Can you reduce our cloud bill?
    - Do you fix Core Web Vitals?

### G1 · Email Marketing Systems

`/services/email-marketing-systems` · pillar `growth-engineering-creative`

> **H1** — Email Marketing Systems — Klaviyo Lifecycle Automation and Deliverability
>
> **Sub** — End-to-end email marketing — Klaviyo setup and optimization, lifecycle flows, deliverability engineering, and managed campaign services.

- **Closing ask:** Audit your email revenue system
- **SEO title:** Klaviyo Build & Management Services — Email Marketing Systems
- **SEO description:** End-to-end email marketing as a service — Klaviyo setup and optimization, lifecycle flows, segmentation, deliverability engineering, and campaign management. Official Klaviyo partner.
- **FAQ (2):**
    - Are you a Klaviyo partner?
    - Can you optimize our existing Klaviyo account?

### G2 · Technical SEO

`/services/technical-seo` · pillar `growth-engineering-creative`

> **H1** — Technical SEO for Crawlable, Indexable, High-Performing Websites
>
> **Sub** — We improve the technical foundation of websites so search engines can crawl, understand, index, and rank important pages more effectively — combining technical audits, Core Web Vitals, structured data, GSC analysis, content architecture, and engineering fixes.

- **Closing ask:** Audit your technical SEO
- **SEO title:** Technical SEO Services for Stronger Organic Visibility
- **SEO description:** Technical SEO audit, Core Web Vitals, structured data, GSC analysis, crawl/indexing fixes, content cluster architecture, internal linking, and programmatic SEO — engineered for compounding organic growth.
- **FAQ (4):**
    - What is the Zasya SEO Copilot?
    - How long until we see results?
    - Do you implement fixes or just recommend them?
    - Can you help with programmatic SEO?

### G3 · UI / UX Design

`/services/ui-ux-design` · pillar `growth-engineering-creative`

> **H1** — UI/UX Design for Digital Products, Websites, and Business Systems
>
> **Sub** — We design user interfaces, product experiences, design systems, dashboards, portals, landing pages, and workflows that are clear, usable, and ready for development — not just ready for a presentation.

- **Closing ask:** Review your product experience
- **SEO title:** UI/UX Design for Digital Products, Websites, and Business Systems
- **SEO description:** User journey mapping, wireframes, high-fidelity UI, design systems, dashboard design, mobile app design, landing page design, and developer handoff — built to be shipped, not presented.
- **FAQ (4):**
    - Do you do user research or just design?
    - Can you build a design system for our team?
    - Do you design mobile apps?
    - Can you improve an existing product design without a full redesign?

### G4 · Paid Ads & Campaign Management

`/services/paid-ads-campaign-management` · pillar `growth-engineering-creative`

> **H1** — Paid Ads and Campaign Management for Growth-Focused Businesses
>
> **Sub** — We help businesses plan, launch, manage, and improve paid campaigns across Meta, Google, Amazon, and other digital channels — connected to the right landing pages, creatives, tracking, and reporting.

- **Closing ask:** Plan your paid campaign
- **SEO title:** Paid Ads and Campaign Management for Growth-Focused Businesses
- **SEO description:** Meta ads, Google ads, Amazon ads, campaign structure, audience planning, ad creative direction, conversion tracking, pixel setup, A/B testing, retargeting, and campaign reporting — not just media buying.
- **FAQ (4):**
    - Do you manage ad accounts directly?
    - Can you set up tracking and attribution from scratch?
    - Do you design the ad creatives?
    - Can you help with retargeting?

### G5 · Video Production

`/services/video-production` · pillar `growth-engineering-creative`

> **H1** — Video Production for Products, Brands, and YouTube Creators
>
> **Sub** — Zasya helps businesses, product teams, and creators produce high-quality videos for product explainers, tutorials, YouTube channels, campaigns, launches, ads, and social media. From scripting and structure to editing, motion graphics, thumbnails, and distribution-ready formats.

- **Closing ask:** Discuss your video production requirement
- **SEO title:** Video Production for Products, Brands & YouTube Creators
- **SEO description:** Product explainers, SaaS demos, YouTube video editing, shorts and reels, campaign ads, motion graphics, and thumbnails — concept to distribution-ready delivery.
- **FAQ (5):**
    - Do you handle scriptwriting?
    - Can you edit YouTube videos for a creator channel?
    - Do you produce shorts and reels from existing video content?
    - Can you create motion graphics without a recorded video?
    - How long does a product explainer take to produce?

### G6 · Graphic Design

`/services/graphic-design` · pillar `growth-engineering-creative`

> **H1** — Graphic Design for Brands, Campaigns, Decks, and Digital Assets
>
> **Sub** — Zasya creates graphic assets that help businesses communicate clearly across campaigns, presentations, social media, ads, product launches, and brand touchpoints — from pitch decks and logos to ad creatives and thumbnails.

- **Closing ask:** Discuss your graphic design requirement
- **SEO title:** Graphic Design for Brands, Campaigns, Decks & Digital Assets
- **SEO description:** Logo design, brand identity, pitch and presentation decks, social media creatives, ad graphics, YouTube thumbnails, marketing collateral, and product visuals — production-ready and brief-accurate.
- **FAQ (5):**
    - Can you work within an existing brand system?
    - Do you design presentation decks?
    - Can you create social media graphics on a recurring basis?
    - Do you design logos and brand identity?
    - What formats do you deliver in?


## 4.4 Products (4)

### Deskchime — Live

`/products/deskchime` · kind **Continuous Performance Management**

> **Tagline** (SEO title + hero) — Follow-ups, feedback, goals, and accountability — automated.
>
> **Summary** (homepage · /products · llms.txt) — Continuous performance management — 1:1s, feedback, goals, reviews and recognition in one place. It runs our own performance workflows every day.

- **Hero description:** Deskchime is a modern performance and follow-through platform for teams that care about growth and accountability. It helps managers and teams keep commitments visible, automate recurring feedback, turn 1-on-1 notes into action items, track goals, celebrate wins, and use AI to reduce manual coordination. It can join and capture your meetings, so notes and action items are written up for you instead of by you.
- **What makes it different:** Deskchime connects team rituals that are usually scattered across meetings, notes, spreadsheets, and chat. Follow-ups, feedback, goals, recognition, and insights live in one workflow so teams can move from intention to accountability. AI handles the writing-heavy parts — meeting notes, summaries, and draft feedback — so managers spend time on people, not paperwork.

### IamVector — Live

`/products/iamvector` · kind **Icon & SVG Library**

> **Tagline** (SEO title + hero) — Free SVG icons and visual assets for designers, developers, and creators.
>
> **Summary** (homepage · /products · llms.txt) — An icon and SVG library for designers and developers, delivered across the web, Figma and Canva, with search built to actually find what you mean.

- **Hero description:** IamVector helps creators find and use free SVG, PNG, and WEBP icons faster. We use AI to enrich every icon with clearer labels, tags, and descriptions, so search returns more relevant results and the right icon is easier to find. With searchable icon collections, category browsing, design tools, a Figma plugin, saved collections, and user dashboards, it supports both quick asset discovery and repeat design workflows.
- **What makes it different:** IamVector combines searchable open-source icons, practical asset tools, saved collections, and creator-friendly workflows in one platform. Behind the scenes, AI enriches the icon library so search understands what each icon actually is — meaning faster, more relevant results for the person looking. It is useful for quick downloads as well as repeat design and development work.

### DialonCloud — Live

`/products/dialoncloud` · kind **Communication & Lead Automation**

> **Tagline** (SEO title + hero) — Call, SMS, and email workflows for lead-driven teams.
>
> **Summary** (homepage · /products · llms.txt) — Multi-channel outreach built on a deliverability-grade email engine: suppression, per-org and provider rate limits, warmup, and a reputation breaker that backs off on its own. No AI in the product.

- **Hero description:** DialonCloud is a communication platform for businesses that depend on fast follow-up. It brings calls, SMS, and email into one place, so inquiries get answered faster and sales teams can track every conversation clearly. Its email engine is built for deliverability — messages are engineered to reach the inbox, not the spam folder — and reps can call leads straight from the browser.
- **What makes it different:** DialonCloud is not just a dialer. Its strength is engineering: an email engine tuned for deliverability and sender reputation, in-browser calling, and reliable automation flows that keep sending and following up even at volume. It becomes a communication layer that connects calls, SMS, email, CRM updates, campaign outreach, and customer follow-up.

### FolioRipple — Beta / Early access

`/products/folioripple` · kind **AI Resume Builder & Living Professional Profile Platform**

> **Tagline** (SEO title + hero) — Every achievement creates a ripple.
>
> **Summary** (homepage · /products · llms.txt) — Resume-first portfolios and case studies for professionals and agencies. Import a resume, get a living profile.

- **Hero description:** FolioRipple starts with what you already have. Upload a resume, let AI help turn raw experience into stronger summaries, project stories, and role-ready content, then publish a professional profile with real work proof behind it — and keep adding to it as your journey grows. Agencies and teams use the same platform to maintain consistent team profiles, run a branded career page, collect applications, and turn applicant resumes into structured profiles they can actually review.
- **What makes it different:** Most tools treat a resume as a one-time document. FolioRipple treats it as the starting point of a profile that keeps growing — every new project, skill, certificate, recommendation, and award adds to the same professional record instead of triggering a rewrite. It starts from the resume rather than asking anyone to rebuild their history from scratch, and the same platform serves three connected journeys: individuals building proof-backed profiles, agencies maintaining team profiles and client-ready portfolios, and applicants who come in through a branded intake page and leave with a profile of their own.


## 4.5 Industries (3)

### E · Ecommerce

`/industries/ecommerce`

> **Sub** — Ecommerce operations automation, email marketing, SEO, product feeds, inventory sync, and retention flows for DTC and marketplace operators.

- **Focus areas:** Ecommerce operations automation · Email marketing automation · Technical SEO · Inventory & feeds · Conversion optimization
- **The thesis:** Growing ecommerce operations hit a ceiling that looks different at every scale but follows the same pattern: multi-channel complexity, manual ops that do not scale, inventory logic that breaks under real conditions, and email that stays a broadcast instead of becoming a lifecycle system. More headcount is not the answer — a purpose-built automation layer is.
- **SEO title:** Ecommerce Engineering & Automation
- **SEO description:** Ecommerce operations automation, email marketing, technical SEO, product feeds, inventory sync, and retention flows for DTC and marketplace operators.

### L · Logistics

`/industries/logistics`

> **Sub** — EDI/API workflows, shipment tracking, dispatch automation, freight systems, inventory movement, and operational dashboards for 3PLs and shippers.

- **Focus areas:** EDI to API modernization · Real-time tracking · Automated dispatch · Internal tools · API integrations
- **The thesis:** Logistics operations run on integration debt accumulated across years of adding carriers, WMS platforms, and partners without a unified data layer. Every system speaks a different language. Every carrier has a different API. The ops team becomes the integration — manually reconciling, re-keying, and exception-handling work that should never reach a human.
- **SEO title:** Logistics Technology Engineering
- **SEO description:** EDI/API workflows, shipment tracking, dispatch automation, freight systems, inventory movement, and operational dashboards for 3PLs and shippers.

### S · Startups & Growing Teams

`/industries/startups-growing-teams`

> **Sub** — MVPs, multi-tenant platforms, payments and billing, internal tools, AI workflows, and automation systems for early-stage and scaling teams.

- **Focus areas:** MVP to platform · Multi-tenant architecture · Payments & billing · AI business automation · DevOps from day one
- **The thesis:** Most early-stage software is built twice: once quickly to validate an idea, then again correctly when the first version breaks under real users. The second build is expensive, disruptive, and avoidable. The right foundation from the start — auth, billing, observability, CI/CD — lets teams iterate forever on the same codebase without a rewrite.
- **SEO title:** SaaS & Startup Product Engineering
- **SEO description:** MVPs, multi-tenant platforms, payments and billing, internal tools, AI workflows and automation for early-stage and scaling product teams.


## 4.6 Case studies (11)

| Client | Tag | Title | Proof label | Metrics | Quote cleared? |
|---|---|---|---|---|---|
| **Trend Transport**<br>`trend-transport-logistics-automation` | Logistics | Trend Transport Logistics Automation | Long-term client work | Centralized — Operations platform<br>Automated — Invoicing & reporting<br>Real-time — Field & shipment visibility | **yes** |
| **MySpaCover**<br>`myspacover-ecommerce-automation` | Ecommerce | MySpaCover Ecommerce Operations Automation | Long-term client work | Connected — Shopify + inventory + mobile<br>Replaced — Spreadsheet-based operations<br>Mobile-first — Warehouse & field workflows | no |
| **The Beard Club**<br>`the-beard-club-ecommerce-platform` | Ecommerce | The Beard Club Ecommerce Platform | Long-term client work | Multi-year — Platform partnership<br>Connected — Shopify, subscriptions & fulfillment<br>Zero disruption — Platform migrations | no |
| **Gojiberry**<br>`gojiberry-klaviyo-automation` | Email Automation | Gojiberry Klaviyo Automation | Verified client work | $14K+ — Email revenue generated<br>45–55% — Open rates achieved<br>76% — Revenue from automated flows | no |
| **Zasya Products**<br>`dialoncloud-crm-dialer` | CRM & Automation | DialOnCloud CRM & Dialer Automation | Internal product proof | Unified — Calls, SMS & email<br>Structured — Lead follow-up workflows<br>Real-time — Campaign & agent visibility | no |
| **KitCheck**<br>`kitcheck-platform-support` | Platform Support | KitCheck First-Aid-Kit Management Platform | Long-term client work | Cloud-based — First-aid-kit management<br>Automated — Expiry reminders & reordering<br>Multi-year — Platform partnership | no |
| **Zasya Products**<br>`deskchime-team-workflow-automation` | Workflow Automation | Deskchime Team Workflow Automation | Internal product proof | Automated — Recurring team workflows<br>AI-enabled — Summaries & feedback drafting<br>Event-based — Workflow automation triggers | no |
| **Zasya Products**<br>`iamvector-design-asset-platform` | Design Platform | IamVector Design Asset Platform | Internal product proof | Free — Open-source asset platform<br>Multi-format — SVG, PNG & WEBP exports<br>SEO-led — Discovery-first architecture | no |
| **Zasya Products**<br>`folioripple-resume-portfolio` | AI Product | FolioRipple | Internal product proof | Resume-first — Profile creation workflow<br>AI-assisted — Writing & profile generation<br>Dual-use — Individuals & agency workflows | no |
| **Verified client**<br>`id-assist-ai-content-workflow` | AI Automation | ID-Assist AI Content Workflow | Verified client work | AI-assisted — Content generation workflows<br>Structured — Instructional content system<br>Automated — Content creation pipeline | **yes** |
| **Retention agencies (names withheld by agreement)**<br>`agency-production-partnership` | Email Production | Agency Production Partnership | White-label client work | 11 — DTC and wellness brands<br>4 months — Continuous production<br>0 — Client-facing appearances | no |

**Summaries**

- **Trend Transport** — A centralized logistics automation platform for pricing, orders, invoicing, tracking, reporting, warehouse visibility, carrier pricing, and mobile field operations.
- **MySpaCover** — A connected Shopify, order management, inventory, warehouse scanning, mobile field update, and shipping handoff system for custom ecommerce operations.
- **The Beard Club** — A long-term ecommerce platform engagement covering Shopify migration, subscriptions, fulfillment, Klaviyo event sync, order audit tools, and growth workflows.
- **Gojiberry** — An audit-led Klaviyo rebuild focused on segmentation, list hygiene, lifecycle flows, targeted campaigns, email copy, and revenue visibility.
- **Zasya Products** — A communication automation platform for calls, SMS, email campaigns, contacts, scripts, tasks, logs, Twilio integration, and real-time dashboards.
- **KitCheck** — A cloud-based first-aid-kit management platform for audits, stock tracking, expiry reminders, replacement ordering, subscription workflows, and compliance operations.
- **Zasya Products** — A team workflow platform for feedback, follow-ups, one-on-ones, goals, recognition, event-based automations, and AI-assisted summaries.
- **Zasya Products** — A live open-source design asset platform for searching, previewing, saving, and downloading SVG icons with collections, editing tools, and a Figma plugin.
- **Zasya Products** — A resume-first portfolio and career-page platform where individuals create public profiles and case studies, and agencies manage job listings, applications, and candidate workflows.
- **Verified client** — An AI-assisted platform for creating, structuring, and managing instructional content with automated workflows for generation, review, and refinement.
- **Retention agencies (names withheld by agreement)** — Lifecycle email produced as the delivery layer behind other retention agencies — flows, campaigns and master template systems for 11 DTC and wellness brands, built to each agency's design system and shipped under their name.

---

# 5. `/estimate` — the roadmap estimator

**Intent:** qualify a lead by making them scope their own project, then hand them a defensible
starting range rather than a price. Every number here is a forward commitment, not a claims-register
figure — which is why the disclaimer card is not optional furniture.

## 5.1 Page shell

> **Project Estimator**
> # Estimate your first *build milestone*
> Get a practical starting range for budget and timeline based on your project type, stage, and
> required modules. Built for planning, not vanity pricing.

**Standalone header** (only when the estimator is not embedded):
> **● PROJECT ROADMAP ESTIMATOR**
> Select modules you need — get a practical starting plan. *You do not need to build everything at
> once.*

**Progress rail:** `01 Project Type` · `02 Stage` · `03 Modules` · `04 Complexity` · `05 Budget`
**Currency toggle:** USD / INR

## 5.2 The five questions

| Step | Question | Sub-line |
|---|---|---|
| 01 | **What are you building?** | Choose the category closest to your project. |
| 02 | **What stage are you at?** | This shapes the recommended first milestone. |
| 03 | **What support do you need?** | Pick one or more modules. You can plan them in phases — you don't need all at once. |
| 04 | **How complex is the requirement?** | This adjusts your estimate. Start conservative — we refine it in discovery. |
| 05 | **What's your starting budget comfort?** | We use this to shape a practical first milestone — not to lock you in. |

**Step 01 — project types**

| | Label | Description |
|---|---|---|
| 🚀 | MVP / Startup Product | Launch the first usable version of your product idea |
| ☁️ | SaaS Platform | Dashboards, subscriptions, users, roles, workflows |
| 🏢 | Business Web App / Portal | CRM, ERP-lite, internal tools, customer portals |
| 📱 | Mobile App | React Native app for customers, teams, or operations |
| 🤖 | AI / Automation System | AI agents, chatbots, RAG, workflow automation |
| 🛒 | Ecommerce / Shopify | Custom store flows, subscriptions, apps, and automations |
| 🚚 | Logistics / EDI / API | Freight, transport, shipment, inventory, and API systems |
| ⚡ | Modernize Existing App | Upgrade old code, improve UX, fix performance, add AI |
| 📈 | Website / SEO / Growth | SEO, landing pages, content strategy, analytics |
| 🎨 | Creative / Design / Video | UI/UX, graphics, branding, video editing, social creatives |

⚠️ This emoji set appears nowhere else on the site.

**Step 02 — stage**

| Label | Description | Tag |
|---|---|---|
| Just an idea | Need help turning it into a proper roadmap | Discovery needed |
| Rough notes / requirements | Have some ideas but need structure and planning | Discovery needed |
| Figma / screens ready | Design is done, ready for technical build | Build ready |
| Existing app — needs work | Need improvement, AI features, or automation added | Audit first |
| Legacy / unstable system | Need technical review before committing to build | Tech audit |
| Existing website | Need SEO, conversion, performance, or design improvements | Site audit |
| Need design / content only | Creatives, videos, UI design, or digital content | Creative sprint |

**Step 03 — modules.** ~33 modules in 10 categories (Planning, UI/UX, Creative, Dev, AI,
Integrations, Ecommerce, SEO, Website, Content), each with a label, a one-line description and a
timeline hint. Cards show the timeline only — **pricing is withheld until the results screen.**
Filter copy: "Showing recommended modules first." / "Showing all modules." with the toggle
`Show All Options` / `Show Recommended Only`, and the hint *"Need broader scope? Use **Show All
Options** to include lower-priority modules for this stage."*

Each stage also injects a **Step-based suggestions** callout explaining what was prioritized and why.

**Step 04 — complexity**

| Label | Description |
|---|---|
| Simple | Standard workflows, limited custom logic |
| Moderate | Custom workflows, APIs, admin panel, reporting |
| Advanced | Multiple roles, integrations, automation, business logic |
| Enterprise | Multi-system architecture, security, scale, compliance |

**Step 05 — budget**

| Label | Description |
|---|---|
| Under $1,000 | Small audit, consulting, or content start |
| $1,000–$5,000 | Discovery, design, SEO, or a small milestone |
| $5,000–$15,000 | Focused MVP, module, or first release |
| $15,000–$30,000 | Complete first version or serious business system |
| $30,000+ | Larger product, enterprise system, or long-term build |
| Not sure yet | I need guidance before deciding |

**Navigation:** `← Back` · `Next →` · `See my roadmap →`

## 5.3 Results

> ✓ Roadmap complete — review your estimate below
>
> **YOUR RECOMMENDED STARTING PLAN**
> ## Start with: *{milestone}*
> ● Confidence: {High / Medium / Needs Discovery}
>
> `STARTING RANGE` {range} — Initial investment
> `TIMELINE` {weeks} — First milestone
> `FULL ROADMAP` {total} — All selected modules

**Milestone labels:** Initial Consulting Sprint · Audit / Strategy Sprint · Discovery & Roadmap
Sprint · Focused First Milestone · Discovery + First Build Milestone

**Milestone notes**, one per outcome:
- "Best for understanding direction, identifying quick wins, or planning the next milestone."
- "Best for converting an idea or unclear scope into a practical roadmap."
- "Best for starting small with a focused, measurable outcome."
- "Best for projects with multiple modules that should be delivered in phases."

**Smart Build Suggestion** — a per-project-type paragraph. Example (AI / Automation):
> AI does not always require a full product rebuild. The best first step is often an AI assistant,
> document search, or workflow layer on top of your existing system.

**Selected modules card** ends with:
> Total roadmap estimate — {total}
> We don't recommend building everything at once. Start with the highest-value milestone first.

**The disclaimer** — the honesty device that makes the whole tool defensible:
> **This is not a fixed quote.**
> It is an initial planning estimate based on typical project patterns. Final scope depends on
> requirements, design clarity, integrations, data complexity, and launch expectations. Our goal is to
> help you avoid overbuilding and start with a practical first milestone.

**Lead form**
> ### Want us to shape this into a practical roadmap?
> Share your details and we'll help you identify the smartest first milestone — what to build fast,
> what to automate, and what to plan for later.
>
> Name * · Email * · Phone · Company · "Anything specific to share?"
> `Plan my first milestone →` · `Start over`

**Success**
> ## We've received your roadmap request.
> Our team will review your selected modules and reach out to help you shape this into a practical
> first milestone. We'll focus on what creates value fastest, what can be automated, and what to plan
> for later.
>
> `Book a value call` · `Start a new estimate`

---

# 6. Wedge landing pages — `/for/{audience}/{offer}`

**Intent:** one page, one offer, one ask. No nav, no footer, exactly three links out. Copy is written
for a named cold-outreach segment, not for site traffic.

**⚠️ These are share-only.** Nothing in the nav or footer may link to one — the free tier is inventory
for qualified prospects. The single exception is the matching industry page, where a reader has
already self-qualified.

## 6.1 Template copy

| Section | Eyebrow | Title | Lede |
|---|---|---|---|
| Hero | `{wedge.eyebrow}` | `{wedge.title}` | `{wedge.lede}` · form card headed `{wedge.cta}` with "Two fields. No call required to start." |
| Offer | The offer | What you get. | Fixed scope, fixed shape. You know before you start what lands at the end. |
| Mechanism | The mechanism | **Where it leaks.** *(when leak points are marked)* | The steps are not the problem — the joins between them are. Each marked handover is a place value falls out of the process. |
| | | **How a month runs.** *(otherwise)* | Every step has an owner and a date. Nothing waits on someone remembering to chase it. |
| Evidence | The evidence | `{wedge.proof.heading}` | `{wedge.proof.body}` |
| Quote | `Client · long-term partnership` | *only when the cited study has `quoteIsApproved`* | |
| Deliverable | The deliverable | What you actually receive. | `{wedge.deliverable.intro}` |
| Terms | Terms | What it costs. | *(productised offers only — diagnostics show terms with the offer)* |
| Close | `{wedge.eyebrow}` | `{wedge.cta}` | terms repeated + the form again |

**Unnamed proof line:** *"Named on request, with the client's permission."*
**Proof link:** `Read the full build →`
**Footer:** `© {year} Zasya Solutions` · Privacy

## 6.2 The four doors

### `/for/freight-operators/leak-audit` — diagnostic
> **For US freight, trucking and 3PL operators**
> # Find where dispatch-to-invoice is leaking money.
> Rate quoting is a person, not a system. Shipment data gets re-keyed between tools and invoicing lags
> behind delivery. Disputes are settled by hunting for evidence. We map your public quote, tracking
> and contact surface against the leak points we found rebuilding a US freight operator's core — and
> mark each one present, absent, or unknown.
>
> `Book the Dispatch-to-Invoice Leak Audit`
> *5 working days · First 10 free, with a publication clause · $750 after that*

Proof: **Built on Trend Transport** · linked from `/industries/logistics`

### `/for/email-agencies/production-partnership` — productised
> **For email, retention and Klaviyo agencies**
> # Production capacity that never appears in front of your client.
> You already own the client and the plan. What breaks is delivery — a freelancer disappears mid-month
> and takes the design system with them, an in-house designer costs more than the retainer…
>
> `Book a production capacity call`
> *Fixed monthly fee, scaled by volume · First month at half volume, to prove turnaround before either
> side commits*

Share-only — no industry page links to it.

### `/for/shopify-brands/flow-coverage` — diagnostic
> **For Shopify brands already sending email**
> # Find out which revenue-bearing flows you are actually running.
> Flows get built once and never revisited, and revenue leaks between them. Nobody owns retention — it
> is whoever has time this week — so nothing tells you what share of revenue…
>
> `Request the Flow Coverage Teardown`
> *3 working days · First 10 free, with a publication clause · $500 after that*

Linked from `/industries/ecommerce`

### `/for/shopify-brands/first-three-flows` — productised
> **For Shopify brands with no lifecycle email yet**
> # Welcome, checkout and post-purchase. Built, tested, live.
> Every send is a manual campaign, so nothing runs while you sleep and nothing follows a customer who
> left. We build the three flows that earn first — welcome, abandoned checkout…
>
> `Book the First Three Flows Build`
> *$2,400 fixed · No free tier · Live inside one month*

Share-only. Second offer for the same audience, so `/for/shopify-brands` resolves to whichever is
listed first in `WEDGES`.

---

# 7. Page metadata copy

What search engines and link previews show. Record-level SEO copy is in §4.

| Route | Title | Description |
|---|---|---|
| *(default)* | Zasya Solutions — Meaningful Automation for Modern Businesses \| AI Workflows, Custom Software, Ecommerce Automation | Zasya Solutions builds AI-enabled workflows, custom software, ecommerce automations, email marketing systems, internal tools, and connected platforms that reduce manual work and create real business value. |
| `/` | Zasya Solutions — Digital Ecosystem Builders | We build connected digital ecosystems — experience, operations, data, growth and intelligence working as one — and make them create measurable value. |
| `/ecosystem` | The Ecosystem Model | Experience, Operations, Data and Growth wired into one system, with intelligence applied where it creates real business value. The model, and the work that proves it. |
| `/solutions` | Solutions — Outcome-Oriented Engagements | Outcome-scoped engagements that solve real problems — from application modernization and AI implementation to ecommerce automation and logistics integration. |
| `/services` | Services — One Senior Team | Senior engineers and designers across engineering, AI and automation, cloud and reliability, and growth — engage one capability or a full cross-functional squad. |
| `/industries` | Industries — Deep in Your Sector | Sector depth in ecommerce, logistics, and startups and growing teams — with the patterns, integrations and edge cases already built. |
| `/case-studies` | Case Studies — Real Work, Long-Term Clients | Client stories, product proof, and testimonials from systems Zasya has helped build, improve, and support across ecommerce, logistics, CRM, email automation, internal tools, and product development. |
| `/products` | Products — The Zasya Ecosystem | Products we built for our own teams, hardened in production, then opened up — performance management, outreach, design assets, and professional profiles. |
| `/insights` | Insights — Field Notes from the Engineering Floor | Guides, engineering notes, and industry thinking from shipping AI, automation and reliable systems into real businesses. |
| `/about` | About Zasya Solutions — Growing Together | An engineering partner since 2015, helping growing companies modernize software, automate operations, and put AI to work where it creates value. |
| `/team` | Team — Senior People Who Own the Outcome | No bench, no handoffs. The people who scope your work are the people who ship it — meet the team across engineering, design, growth, QA and delivery. |
| `/careers` | Careers — Build Systems People Rely On | A senior team shipping real software into real businesses. If you like ownership and hate busywork, see what is open. |
| `/how-we-work` | How We Work — Audit, Architect, Build, Automate, Measure, Improve | A practical six-step process built to create value early and compound it — each step with a clear end state. |
| `/foundation` | Zasya Foundation \| Social Impact Initiative by Zasya Solutions | Zasya Foundation is the social-impact initiative connected to Zasya Solutions, supporting orphanages, old age homes, hospitals, volunteer activities, and community technology initiatives across Himachal Pradesh. |
| `/contact` | Contact — Tell Us What You're Building | Bring us the workflow, the channel, or the half-built thing that is stuck. We reply within one business day. |
| `/estimate` | Project Roadmap Estimator — Build Your Software Roadmap | Select the modules you need and get a practical starting plan for your MVP, SaaS, AI workflow, automation, ecommerce, or website project. No signup needed. |
| `/404` | 404 — Page Not Found — Zasya Solutions | The page you are looking for does not exist. |

**Title template:** `%s — Zasya Solutions`
**Slogan in Organization schema:** "Meaningful automation for modern businesses."

⚠️ The default title and the slogan still use the **pre-V3 "meaningful automation"** positioning
rather than the ecosystem one. Every page that sets its own title overrides it, so it surfaces only
where a page has none.

## 7.1 `/llms.txt` summary

> Zasya Solutions builds connected digital ecosystems. We wire experience, operations, data and growth
> into one system, and apply intelligence across those layers only where it closes a real gap — we do
> not add AI everywhere. Founded 2015. Small, senior, full-time team based in Shimla, Himachal
> Pradesh, India; serving clients worldwide.

Closing notes include: *"Figures published on this site trace to a claims register. Where a number is
not sourced, it is omitted rather than estimated."*

---

# 8. Repeated strings

Phrases that appear on more than one surface. Change one and you must change all of them.

| String | Appears in |
|---|---|
| **Book a value call** | nav, mobile drawer, footer CTA band, footer brand column, `CtaBlock` default, `DetailHero` default, `/solutions`, `/services`, `/industries`, `/about`, `/team`, `/how-we-work`, `/products`, `/ecosystem` closing, `/insights` closing, estimator success |
| **30 min · free · no commitment** | footer CTA band, `CtaBlock` default |
| **Let's find where value is leaking in your ecosystem.** | footer CTA band, `CtaBlock` default |
| "Bring us the workflow, the channel, or the half-built thing that's stuck…" | footer CTA band, `CtaBlock` default, `/contact` hero, `/ecosystem` closing |
| **We build connected / digital ecosystems / that create value.** | `/` hero, `/ecosystem` hero |
| "Your business is already an ecosystem. The parts just aren't connected." | `/` section 3 heading, `/ecosystem` hero lede |
| "Most companies aren't short of tools — they're short of connection…" | `/` section 3 lede, `/ecosystem` hero lede |
| Intelligence band (eyebrow, name, body, emphasis) | `/`, `/ecosystem` |
| `01 Built for our own teams → 02 Hardened in production → 03 Opened to everyone` | `/` section 6, `/products` |
| **One owner. Several businesses. One operating system.** + connection callout | `/ecosystem`, `/case-studies` |
| Eugene's quote | `/`, `/case-studies`, `/ecosystem` video, `/industries/logistics` video, `/case-studies/trend-transport-…` |
| "After an in-person working session in Thailand…" | `/case-studies` (team wording), `/industries/logistics` (Zasya team wording) — **two near-identical variants** |
| **Client video testimonial** | `/case-studies` cards, case study detail chip, `/industries/logistics` |
| **See customer stories** | `/solutions` hero, `CtaBlock` default secondary |
| **See solutions** | `/services`, `/industries`, `/how-we-work` |
| **Meet the team** | `/about`, `/careers` |
| **Specific deliverables.** | `/solutions/[slug]` "What we build", `/industries/[slug]` "What we ship" |
| **Built for these teams.** | `/services/[slug]` "Who it's for", `/products/[slug]` "Who it's for" |
| **Connects with your stack.** | `/solutions/[slug]`, `/products/[slug]` |
| **The capability stack.** | `/solutions/[slug]` "Services involved", `/industries/[slug]` "Services" |
| **Official Klaviyo Partner** / **Klaviyo partner** | solution + service detail heroes / `/solutions` + `/services` index badges — **two capitalisations of one status** |
| "A division of Zasya Solutions" | footer family card, `/contact` aside (as "our own division") |
| **Shimla, Himachal Pradesh** | `/about` story + FAQ, `/foundation`, llms.txt — locality only, in prose |
| **Registered office, full** | `/contact` aside, `/privacy-policy` §1 + §15, `/terms-and-conditions` §20, `/refund-policy` §12, Organization + ProfessionalService + ContactPage schema — **all read from `src/lib/company.ts`; do not retype it into a page** |
| **since 2015** | `/` hero eyebrow, `/about` title + story + meta, llms.txt, Organization schema |

---

# 9. Vocabulary rules

Fixed language, recorded where it is enforced in code.

| Rule | Where |
|---|---|
| **Zasya Media is "a division of Zasya Solutions"** — never "initiative", never "backed by"; both imply a separate entity | `MEDIA_BADGE`, footer family card |
| **Intelligence is never a fifth layer** — it is a band across all four | `INTELLIGENCE`, rendered flush against the layer grid on `/` and `/ecosystem` |
| **IamVector means SVG, never vector search or embeddings** | product record, llms.txt |
| **DialonCloud has no AI in it** — sell the deliverability engineering; telephony is entirely Twilio | product `summary`, llms.txt |
| **Deskchime is performance management, not team chat** | product record |
| **FolioRipple is named in full** — never "Portfolio Automation" | product record, `/team`, `/careers` |
| **No year counts** — "a decade", "11 yrs" and similar were stripped site-wide; they need editing every January to stay true | `/how-we-work` lede, `/about` |
| **No invented metrics** — every figure traces to a claims-register row | site-wide; see `StatTile`'s own comment |
| **A quote renders only when `quoteIsApproved`** | case study detail, wedge pages |
| **Empty beats fake** — proof blocks self-hide rather than render placeholders | `LogoStrip`, `ArtifactGallery` |
