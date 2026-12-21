# Case-study evidence — what HRM Insights can and cannot support

**Date:** 2026-08-31 · **Method:** read-only. No database was queried and no content was written to
any page. Sources are the proof constants and audit scripts checked into
`../../hrmreports/scripts/`, which are the same values those scripts seed into `pitch_proof_points`.

⚠️ **Everything below is a candidate, not an approval.** `doc/content-map.md`: *"Each entry is a
candidate, not an approval. Drafts go through the guardrails above and need a human sign-off before
they ship: these are internal company documents, and the decision to make any of them public is not
an engineering one."*

---

## 0. The two constraints that govern every number here

**1 · Hours are a seven-week floor, not a total.** `hrmreports/src/lib/sessionsCoverage.js` fixes
`SESSIONS_COVERAGE_START_UTC = 2026-07-01T08:55:45Z`, first fully covered day **2026-07-02**. The
repo's own audits say it repeatedly — *"⚠️ THIS IS NOT A YEAR. An earlier version counted from
2026-01-01 and labelled the result '2026 hours' … every number it produced was seven weeks of logged
time wearing an eight-month label."* Ticket history reaches back to 2025-12, so **the ticket span is
the honest duration measure and the hours are not.**

**2 · Tier A / Tier B.** A case study with no tracker project may carry narrative and may **never**
carry an hour, a ticket count or a metric. Self-initiated work is Tier B — `seed-media-motions.mjs`
marks its packaging illustration point `metric: null, // Tier B: self-initiated. No number, ever.`

---

## 1. ✅ Resolved 2026-08-31 — MySpaCover is cleared to be named

**Confirmed by Eugene, who owns it.** Reading (1) of the three below was the right one: the
permission exists and the **hrmreports register is stale**, not the website.

The corroboration was already in this repo. `src/data/index.ts:239` records the claims-register row
naming MySpaCover as **✅ cleared**, and the 2026-08-17 correction beside it narrows only *which*
businesses are Eugene's — "The Beard Club is a separate client" — never MySpaCover's clearance.
`EUGENE_ECOSYSTEM.businesses` (`:398`) lists Trend Transport and MySpaCover as one owner's two
businesses. So `myspacover-ecommerce-automation` naming its client was correct all along.

### What is still open

| Account | Named on site | Permission | State |
|---|---|---|---|
| **MySpaCover** | yes | **confirmed — Eugene** | ✅ closed |
| **Trend Transport** | yes | Eugene's other business; same owner, same clearance | ✅ closed |
| **Everlast Welders** | no | `unconfirmed` | ⏳ **open — a different, unrelated owner.** Eugene's confirmation does not reach it |
| **The Beard Club** | yes | `unconfirmed` | ⏳ **open** — `index.ts:241` is explicit that this is a separate client |
| **Gojiberry** | yes | `unconfirmed` in the register; carries the site's only cleared *numbers* | ⏳ open on the name, settled on the figures |
| The 13 lifecycle-email brands | no | `anonymised_only` by contract | 🔒 permanently blocked |

### Two follow-ups this creates

1. **`hrmreports/scripts/seed-commerce-proof.mjs` is now wrong** — its two MySpaCover points read
   `permission: "unconfirmed"` and should read the cleared state. That is a write in the other repo
   (and re-seeding writes to `pitch_proof_points`), so it is flagged here rather than done.
2. **The narrative headroom I claimed does not exist.** ⚠️ **Correction.** An earlier draft of this
   document said the register's MySpaCover paragraphs were "far more specific than the page". They
   are not — checked line by line, `whatWeBuilt` (`src/data/index.ts`, 15 entries) already contains
   **every mechanism both register claims name**: bin-level inventory, inbound shipment tracking,
   demand forecasting, the agent workflow for flagged orders, bulk order status tooling, the
   configurator, the dimension-matching engine, the order-management app, tracking-ID generation,
   customer email templates and both Flutter apps.

   The site is in fact **ahead** of the register: it names Trend Transport as the receiving logistics
   company, where the register anonymises that to "the owner's logistics company". The register's
   claim text is prose over the same list; the site holds it as structured data.

   So Eugene's confirmation changes nothing on the page. That is a good outcome — it means the study
   was neither under-claiming nor over-claiming — but it is not the unlock I described.

<details>
<summary>The original three readings, kept for the record</summary>

The register carried `permission: "unconfirmed"` on both MySpaCover proof points while the live site
named the client. Either (1) the permission existed and the register was stale, (2) the page was ahead
of its clearance, or (3) `permission_status` was only ever maintained for outbound email and never
intended to gate the website. **(1) was correct.**

Worth noting for next time: (3) is still partly true as a *process* observation — the two registers
are maintained independently and disagreed for months without anything catching it.

</details>

---

## 2. Strengthen — the eleven live studies against the register

| Study | What the register holds | Verdict |
|---|---|---|
| `myspacover-ecommerce-automation` | Two detailed capability claims (inventory platform; configurator storefront + order app). **No metric on either.** | **Nothing to add — see the correction below.** The page already carries every mechanism both claims name, and one the register anonymises. |
| `the-beard-club-ecommerce-platform` | Named in the DTC motion; the only account in our own `clients` table | Narrative only, no metric — and the **name is not yet cleared** (§1). Separate client from Eugene. |
| `gojiberry-klaviyo-automation` | Already carries the site's only cleared numbers — `$14K+`, `45–55%`, `76%` | **Already the strongest study.** Nothing to add. |
| `agency-production-partnership` | `13 brands, 144.9 logged hours, May–Aug 2026`; `audit-email-vertical.mjs` traced **11 of the 13** to real tickets | **Site is correct and conservative.** It publishes `11 / 4 months / 0` — the traced count, not the claimed 13, and no hours. Leave it. |
| `trend-transport-logistics-automation` | Doc 160; the capability list the site's `whatWeBuilt` was sourced from | Narrative already ported. No metric cleared. |
| `kitcheck-platform-support` | Doc 142 | Narrative only. |
| `dialoncloud-crm-dialer` · `deskchime-…` · `iamvector-…` · `folioripple-…` | Own products. Docs 144, 216, and the `product-content/` files | **Tier B — our own work.** `seed-media-motions.mjs` is explicit: *"488.5 hours is OUR time on OUR work; quoting it to a prospect states what we spent, not what they got."* No metric, ever. |
| `id-assist-ai-content-workflow` | Client unnamed on the site by choice; approved quote | Correct as it stands. |

**Net: no new number can be added to any live study today.** One (`gojiberry`) already carries every
figure that is cleared; one (`agency-production`) already publishes the conservative version of the
only other volume claim we own. The rest have no cleared figure and the honest position is the one
the pages already take.

Where there **is** headroom: `myspacover` and `trend-transport` narrative. The register's capability
paragraphs are more concrete than what the site publishes, name no numbers, and would need only the
naming decision in §1 resolved.

---

## 3. New candidates

Ranked by how close each is to shippable.

### Tier A — tracker project, client work, evidence exists

| Candidate | Doc | Evidence | Blocker |
|---|---|---|---|
| **Everlast Welders — importer operations platform** | 78 | The most detailed single claim in the register: store/location modules with member access, SKU master, inbound receiving with settlement, settle-return allocation, Amazon + eBay auth, webhooks, UPS module with PDF and bulk labels, dealer/distributor PO ordering. Per-mechanism ticket counts verified in `seed-commerce-proof.mjs` | `permission: unconfirmed`. **Anonymised variant already written** — "a US importer of industrial and DIY durables" — so this could ship anonymously today |
| **"The same system, built twice"** | — | Everlast and MySpaCover, two unrelated US owners, same operations spine; *"the second one did not start from a blank page"* | The strongest *positioning* claim we own and it names no one in its anonymised form. Not a case study — a **cross-case argument**, better suited to `/solutions/ecommerce-operations-automation` |
| **TrackFlow — field/warehouse scanning** | 80, 83, 97 | Three docs, three device targets (TC60, TC26-Zebra, Android) | Unknown permission; no proof point written yet |
| **BookTix** | 75 | 135 tickets from 2026-03-13 | No proof point; permission unknown |
| **42 / toby — prediction markets web app** | 50 | 221 tickets from 2025-12-29 | Same |
| **Kenneth — Proof MVP** | 33, 43 | 57 tickets from 2026-05-29; two written docs incl. a stack-rationale piece | Same |
| **Henry — Intercom/N8N automation** | — | 359 tickets from 2025-12-04 — the largest ticket span in the automation vertical | No doc, no proof point |

### Zasya Media — a whole vertical with no case study on the site

Three named engagements with claims **and** anonymised variants already written
(`seed-media-motions.mjs`), and metrics deliberately expressed as ticket spans:

| Candidate | Metric as written | Note |
|---|---|---|
| Music-artist documentary channel | `121 tickets across three months` | Named claim references "Music Deconstructed" |
| Documentary explainer channel | `100 tickets across ten weeks` | Named claim references "Joseph" |
| Car-documentary channel | `metric: null` | "Golden Era Garage" |
| Packaging illustration systems | `metric: null` | **Tier B, self-initiated — no number, ever** |

`/services/video-production` and `/services/graphic-design` are the two services with **no case study
and no industry link at all** (`doc/services-audit.md` §8). This vertical is exactly the evidence
those two pages lack. Whether Zasya Media work belongs under Zasya Solutions case studies is a
positioning decision — `Products Doc` records Zasya Media as *"a division of Zasya Solutions"*.

---

## 4. Blocked, and staying blocked

- **The 13 lifecycle-email brands.** *"None of the 13 is cleared to be named. They are our
  counterparties' clients, and naming one on our own page is what ends the relationship that produced
  the work."* The site's anonymous `agency-production-partnership` is the correct handling and needs
  no change.
- **RankFi.** Named in doc 241, and `seed-media-motions.mjs` records the refusal explicitly: no
  tracker project, no tickets, no client row. *"Listed here so the refusal is visible in the plan
  output rather than being an absence nobody notices."*
- **Any hours figure.** See §0. `81.4` of the email vertical's `144.9` hours are filed under
  non-delivery projects, so even the internal cost picture is not settled.
- **Own-product hours.** Tier B. Our time on our work is not a client outcome.

---

## 5. What I did not do

- **No database was queried.** Everything above comes from constants checked into the hrmreports
  repo. The live `pitch_proof_points` table may have moved on — in particular `permission_status`
  may have been updated since these seed scripts were written, which would change §1 entirely.
  Confirming that needs a read-only query, or a `node scripts/export-doc.mjs <id>` run.
- **The 54 portfolio docs were not read.** Only their titles and ids, from the mapping tables in
  `link-vertical-docs.mjs`. Reading the bodies needs the export script and the database.
- **No copy was written and no case study was drafted.** Per the decision taken, this pass is the
  audit and the candidate list.

**Next, in order:** (a) resolve the same naming question for **Everlast**, which is the single most detailed claim we own
and whose anonymised variant is already written, so it can ship either way; (c) decide whether Zasya
Media work belongs under Zasya Solutions case studies, which is what `/services/video-production` and
`/services/graphic-design` need to stop being the only two services with no proof at all.
