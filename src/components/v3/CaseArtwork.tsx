/**
 * The case-study hero artwork — BrandGuidelines §11, "State change".
 *
 * Scattered dashed boxes on the left, one vertical seam marking the
 * engagement, connected solid rows on the right. The artboard states its own
 * job plainly: "the other compositions describe capability; this one only
 * claims that something moved." It is the only one of the six that makes a
 * before/after claim, which is why it is on the case studies and nowhere else.
 *
 * Geometry, color and label position are the artboard's own numbers, ported
 * as-is; only the animation keyframes moved to `v3.css`. Labels are an
 * absolutely-positioned HTML overlay, not SVG `<text>` — §11: "the runtime
 * cannot put dynamic values inside `<text>`, and HTML keeps them selectable."
 *
 * ⚠️ THE VIEWBOX IS 560×520, not the 560×560 the other five use. It is wider
 * than it is tall because the composition runs left to right; do not "correct"
 * it to match its siblings.
 *
 * ── The plates are named, and §11 says they are not (2026-09-12) ────────────
 *
 * The book gives this family "No node labels at all: BEFORE, AFTER, and the
 * seam named for the engagement", which left three strings varying across
 * twelve pages — one glyph, one seam word, one caption. Every other artwork on
 * the site carries between three and eight per-variant slots and Solutions is
 * explicitly "Named per engagement"; this one carried the fewest, and the
 * twelve case pages were reported as looking identical. They were.
 *
 * The same §11 also says: **"Labels earn their place — Every node carries a
 * real label naming a real part of the stack. An unlabelled node ring is
 * decoration, and decoration gets cut."** Fourteen unlabelled shapes is
 * decoration by the book's own test, so the six "after" plates now name the
 * parts that ended up running together. The plates were widened 72 → 96 to make
 * room; nothing else about the composition moved.
 *
 * The eight "before" boxes stay unlabelled on purpose — scattered and unnamed
 * is the argument that half of the drawing is making.
 */

export type CaseArtworkVariant =
  | 'logistics'
  | 'shopify-ops'
  | 'shopify-store'
  | 'klaviyo'
  | 'dialer'
  | 'team-workflow'
  | 'icons'
  | 'portfolio'
  | 'firstaid'
  | 'content'
  /* The two below are not in the artboard's enum — V4 drew ten case boards and
     CASE_STUDIES carries twelve. See CASE_ARTWORK_VARIANT. */
  | 'marketplace-ops'
  | 'production-partnership';

/* 24-grid glyphs, as every §11 artwork uses. Several are shared with
   ServiceArtwork and SolutionArtwork and are byte-identical to those. `phone`
   is the artboard's own, which is ServiceArtwork's minus its `M11 19h2`
   handset line — kept as drawn rather than reconciled, per "ported as-is". */
const ICONS: Record<string, string> = {
  build: 'M3 21l3.2-9L15 3.2 20.8 9l-8.8 8.8zM13 5.2 18.8 11',
  sync: 'M20 12a8 8 0 0 1-13.6 5.7M4 12a8 8 0 0 1 13.6-5.7M17 3v4h-4M7 21v-4h4',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  cart: 'M2 3h2.2l2.4 10.2h9.6l2.2-7H6M8.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6M16.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6',
  truck: 'M1 4h11v11H1zM12 8h4.5L21 12v3h-9M4.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6M17 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6',
  spark: 'M12 2v5M12 17v5M2 12h5M17 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4',
  phone: 'M7 2h10v20H7zM10.5 5h3',
  /* Added 2026-09-12, to the same 24-grid the nine above use.
     `check` — a clipboard with a tick, for an audit/compliance engagement.
     `box`   — a package, for inventory and warehouse work. */
  check: 'M9 3h6v3H9zM7 5H5v16h14V5h-2M8.5 13l2.5 2.5 4.5-4.5',
  box: 'M12 3l9 4.5v9L12 21l-9-4.5v-9zM3 7.5 12 12l9-4.5M12 12v9',
};

interface CaseSet {
  icon: keyof typeof ICONS;
  /** The label on the seam itself — what kind of engagement moved this. */
  seam: string;
  /** One line under it, lower case, on what the after state actually is. */
  caption: string;
  /**
   * The six connected plates, named.
   *
   * ⚠️ NINE CHARACTERS, HARD. The artwork caps at 440px (§11 "Three sizes, no
   * others"), so the 560-wide viewBox scales by 0.786 and a 96-wide plate
   * renders about 75px. At the 10.5px floor that is roughly ten characters
   * inside the padding, and a longer label overflows its plate rather than
   * wrapping — `whiteSpace: nowrap` below makes that visible instead of silent.
   * Pick the shorter word: "Shipping", not "Fulfillment".
   */
  plates: [string, string, string, string, string, string];
}

const SETS: Record<CaseArtworkVariant, CaseSet> = {
  logistics: { icon: 'truck', seam: 'System rebuild', caption: 'pricing, tracking and invoicing on one platform', plates: ['Pricing', 'Orders', 'Invoicing', 'Tracking', 'Carriers', 'Warehouse'] },
  'shopify-ops': { icon: 'cart', seam: 'Operations build', caption: 'storefront, stock and warehouse on one system', plates: ['Store', 'Orders', 'Inventory', 'Warehouse', 'Mobile', 'Shipping'] },
  'shopify-store': { icon: 'build', seam: 'Platform partnership', caption: 'storefront, subscriptions and fulfillment', plates: ['Store', 'Quiz', 'Subs', 'Payments', 'Shipping', 'Klaviyo'] },
  klaviyo: { icon: 'mail', seam: 'Audit-led rebuild', caption: 'segmentation, hygiene and lifecycle flows', plates: ['Segments', 'Flows', 'Campaigns', 'Hygiene', 'Copy', 'Revenue'] },
  dialer: { icon: 'sync', seam: 'Multi-channel build', caption: 'calls, SMS and email on one engine', plates: ['Calls', 'SMS', 'Email', 'Contacts', 'Campaigns', 'Reports'] },
  'team-workflow': { icon: 'grid', seam: 'Workflow platform', caption: '1:1s, goals and reviews in one place', plates: ['Feedback', 'Follow-up', '1:1s', 'Goals', 'Applaud', 'Reminders'] },
  icons: { icon: 'spark', seam: 'Open-source build', caption: 'search that finds what you mean', plates: ['Search', 'Icons', 'Exports', 'Saved', 'Editor', 'Figma'] },
  portfolio: { icon: 'doc', seam: 'Product build', caption: 'one living profile instead of a folder of PDFs', plates: ['Resume', 'Profile', 'Projects', 'Reviews', 'Jobs', 'Hiring'] },
  /* ⚠️ DEPARTS FROM THE ARTBOARD, AND ON PURPose: the board draws `phone` here.
     KitCheck is a cloud compliance platform and its `whatWeBuilt` list contains
     no mobile app, so a handset glyph asserts a deliverable that does not
     exist. `check` — a clipboard and a tick — is what the engagement is.
     AGENTS.md: port the layout, but V4 "is a visual design, not a content
     source", and this was a content error in the drawing. */
  firstaid: { icon: 'check', seam: 'Compliance build', caption: 'stock, expiry and audit in one flow', plates: ['Kits', 'Stock', 'Expiry', 'Audits', 'Reorder', 'Billing'] },
  /* Seam changed from the board's "Workflow platform", which it shared verbatim
     with `team-workflow` — two unrelated studies carrying one label. This one
     is an AI build; DeskChime's is the workflow platform. */
  content: { icon: 'spark', seam: 'AI workflow build', caption: 'briefing, drafting and review as one pipeline', plates: ['Sources', 'Prompts', 'Drafts', 'Questions', 'Review', 'Export'] },
  /* ── Not drawn by V4; written to the grammar of the ten above ───────────
     Seam is a two-word noun phrase naming the engagement, caption is lower
     case and says what the after state is. Glyphs are reused rather than
     invented: the drawn set already uses `spark` for two variants, so reuse
     is the artboard's own precedent and not a shortcut. ─────────────────── */
  'marketplace-ops': { icon: 'box', seam: 'Operations platform', caption: 'stores, marketplaces and warehouse on one SKU master', plates: ['SKUs', 'Stock', 'Amazon', 'eBay', 'Returns', 'Dealers'] },
  'production-partnership': { icon: 'mail', seam: 'Production partnership', caption: 'lifecycle email shipped under the agency\'s brand', plates: ['Templates', 'Flows', 'Campaigns', 'Audits', 'Segments', 'Handoff'] },
};

/**
 * Case slug → artwork variant.
 *
 * No variant key equals a `CASE_STUDIES[].slug`, so the mapping has to be
 * written down. Same situation as `INDUSTRY_ARTWORK_VARIANT`, at ten times the
 * size — and, like that one, the map is the single place the two vocabularies
 * meet.
 *
 * ⚠️ THE CANVAS DRAWS TEN BOARDS AND `CASE_STUDIES` CARRIES TWELVE. The two
 * without a drawn board are `importer-operations-platform` and
 * `agency-production-partnership`, and both are mapped here as of 2026-09-12.
 *
 * `agency-production-partnership` was previously left unmapped, on the reasoning
 * that "every seam label here names a build, and that engagement is not one".
 * That was a true observation about the drawn SETS table rather than a rule
 * about the composition: §11 says the artwork "only claims that something
 * moved", and something did move — delivery went from a hiring decision per
 * retainer to continuous production. The seam names the engagement, not a
 * build, which is what `shopify-store`'s "Platform partnership" already does.
 *
 * A slug with no entry here still degrades safely: `CaseStudyReference` falls
 * back to the `ConsoleIndex` aside, so an unmapped study renders no artwork
 * rather than a wrong one.
 */
export const CASE_ARTWORK_VARIANT: Record<string, CaseArtworkVariant> = {
  'trend-transport-logistics-automation': 'logistics',
  'myspacover-ecommerce-automation': 'shopify-ops',
  'the-beard-club-ecommerce-platform': 'shopify-store',
  'gojiberry-klaviyo-automation': 'klaviyo',
  'dialoncloud-crm-dialer': 'dialer',
  'kitcheck-platform-support': 'firstaid',
  'deskchime-team-workflow-automation': 'team-workflow',
  'iamvector-design-asset-platform': 'icons',
  'folioripple-resume-portfolio': 'portfolio',
  'id-assist-ai-content-workflow': 'content',
  'importer-operations-platform': 'marketplace-ops',
  'agency-production-partnership': 'production-partnership',
};

/* The scattered "before" boxes, and the leader lines between them. */
const LOOSE: [number, number][] = [
  [42, 118],
  [126, 96],
  [60, 186],
  [150, 176],
  [36, 256],
  [132, 252],
  [76, 322],
  [164, 330],
];

/* The connected "after" plates: two columns, three rows.
   Widened from the board's 72 to 96 and shifted left to 330/438 so a label fits
   inside one. 330–426 and 438–534 leaves a 12 gap between the columns and 26
   inside the 560 viewBox, which stays 560×520 — see the header. */
const PLATE_W = 96;
const PLATES: [number, number][] = [
  [330, 114],
  [438, 114],
  [330, 198],
  [438, 198],
  [330, 282],
  [438, 282],
];

/* Plate centres as percentages of the viewBox, for the HTML label overlay —
   §11 keeps labels out of SVG <text>. x: (330+48)/560, (438+48)/560.
   y: (114+17)/520, (198+17)/520, (282+17)/520. */
const PLATE_ANCHOR = PLATES.map(([x, y]) => ({
  left: `${((x + PLATE_W / 2) / 560) * 100}%`,
  top: `${((y + 17) / 520) * 100}%`,
}));

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 11,
  lineHeight: 1.35,
  letterSpacing: '.1em',
  textTransform: 'uppercase',
  textAlign: 'center',
};

export function CaseArtwork({ variant }: { variant: string }) {
  const set = SETS[variant as CaseArtworkVariant] ?? SETS.logistics;
  const label =
    'Before and after this engagement: scattered disconnected systems on the left, ' +
    `connected rows on the right, joined by a ${set.seam.toLowerCase()}`;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%,440px)', margin: '0 auto' }}>
      <svg viewBox="0 0 560 520" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <filter id="caBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Before: nothing lines up, and nothing quite reaches the next thing.

            ⚠️ These opacities are multiplied by `v3-ca-settle`'s group opacity
            (v3.css) — raise one and you must check the other. Together they
            hold the before side at ≥3:1 on ink, which WCAG 1.4.11 asks of a
            graphic you need in order to read the meaning. Half a before/after
            diagram is exactly that. */}
        <g className="v3-ca-loose" stroke="#10d9a3" strokeOpacity=".68" strokeWidth="1.4" fill="none" strokeDasharray="4 5">
          {LOOSE.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="46" height="34" rx="3" />
          ))}
        </g>
        <g className="v3-ca-loose" stroke="#10d9a3" strokeOpacity=".62" strokeWidth="1.2" fill="none" strokeDasharray="5 8">
          <path d="M88,135 H120M106,203 H144M82,273 H126M122,339 H160" />
        </g>

        {/* The seam: the engagement itself, with its glyph in the hexagon. */}
        <g className="v3-ca-seam">
          <line x1="280" y1="70" x2="280" y2="392" stroke="#10d9a3" strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="7 7" />
          <path
            filter="url(#caBlur)"
            d="M280,196 313,214 313,250 280,268 247,250 247,214z"
            fill="none"
            stroke="#10d9a3"
            strokeOpacity=".5"
            strokeWidth="3"
          />
          <path
            d="M280,196 313,214 313,250 280,268 247,250 247,214z"
            fill="#0a2b23"
            fillOpacity=".95"
            stroke="var(--acc)"
            strokeWidth="1.6"
          />
          <path
            d={ICONS[set.icon]}
            transform="translate(268,220) scale(1)"
            fill="none"
            stroke="var(--acc)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* After: rails, a signal running along them, and plates on a grid. */}
        <g stroke="#10d9a3" strokeOpacity=".55" strokeWidth="1.4" fill="none">
          <path d="M378,148 H486M378,232 H486M378,316 H486M432,148 V316" />
        </g>
        <g stroke="var(--acc)" strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path className="v3-ca-run" d="M330,148 H534M330,232 H534M330,316 H534" />
        </g>
        <g fill="#0a2b23" fillOpacity=".95" stroke="var(--acc)" strokeWidth="1.6">
          {PLATES.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={PLATE_W} height="34" rx="3" />
          ))}
        </g>
      </svg>

      <div style={overlayFont}>
        <span style={{ position: 'absolute', left: '22%', top: '10%', transform: 'translate(-50%,-100%)', color: 'rgba(255,255,255,.5)' }}>
          Before
        </span>
        <span style={{ position: 'absolute', left: '86.8%', top: '10%', transform: 'translate(-50%,-100%)', color: 'var(--acc)' }}>
          After
        </span>
        {/* The six plates, named — the only thing on this composition that says
            which engagement you are looking at. Mint on the plate's own
            #0a2b23 fill measures 8.3:1. 10.5px is the site floor and the
            letter-spacing is tightened from the overlay's .1em so a nine-letter
            word clears the plate; `nowrap` makes an over-long label overflow
            visibly rather than wrap into the plate below it. */}
        {set.plates.map((label, i) => (
          <span
            key={label}
            style={{
              position: 'absolute',
              left: PLATE_ANCHOR[i].left,
              top: PLATE_ANCHOR[i].top,
              transform: 'translate(-50%,-50%)',
              fontSize: 10.5,
              letterSpacing: '.04em',
              whiteSpace: 'nowrap',
              color: 'var(--acc)',
            }}
          >
            {label}
          </span>
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '18%',
            transform: 'translateX(-50%)',
            width: '88%',
            letterSpacing: '.14em',
            color: 'rgba(16,217,163,.92)',
            textWrap: 'pretty',
          }}
        >
          {set.seam}
        </span>
        {/* The only lower-case label in the family: it is a sentence about the
            system, not a tag. */}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '4%',
            transform: 'translateX(-50%)',
            width: '96%',
            letterSpacing: '.06em',
            textTransform: 'none',
            // 0.5, not the artboard's .44. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .44 measures under AA's 4.5 at this size.
            color: 'rgba(255,255,255,.5)',
            textWrap: 'pretty',
          }}
        >
          {set.caption}
        </span>
      </div>
    </div>
  );
}
