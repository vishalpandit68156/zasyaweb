/**
 * The solution-page hero artwork — BrandGuidelines §11, "Convergent pipeline".
 *
 * Three sources converge into a hexagonal engine and split into two outcome
 * plates: inputs in, outcome out. Deliberately a different composition from
 * the industry artwork (`IndustryArtwork`) — an angular convergent pipeline
 * rather than a radial emitter platform — so the page families read apart on
 * sight, per §11's "one composition per family, never reused" rule.
 *
 * Geometry, color and label position are the artboard's own numbers, ported
 * as-is; only the animation keyframes moved to `v3.css` (`@keyframes` cannot
 * live in a style attribute). Labels are an absolutely-positioned HTML
 * overlay, not SVG `<text>` — §11: "the runtime cannot put dynamic values
 * inside `<text>`, and HTML keeps them selectable and editable."
 */

export type SolutionArtworkVariant =
  | 'workflow-automation'
  | 'ai-business-automation'
  | 'crm-lead-automation'
  | 'ecommerce-operations-automation'
  | 'email-marketing-automation'
  | 'internal-tools-dashboards'
  | 'logistics-system-modernization'
  | 'mvp-to-platform'
  | 'application-modernization';

/* 24-grid icon paths, scaled .95 at the input squares. */
const P: Record<string, string> = {
  db: 'M12 7c4.4 0 8-1.1 8-2.5S16.4 2 12 2 4 3.1 4 4.5 7.6 7 12 7M4 4.5v15C4 20.9 7.6 22 12 22s8-1.1 8-2.5v-15M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5',
  sheet: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  chat: 'M21 12a8 8 0 0 1-8 8H8l-5 3 1.4-4.6A8 8 0 0 1 13 4a8 8 0 0 1 8 8z',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4',
  ticket: 'M3 12h4.5l2 3h5l2-3H21M3 12 6 5h12l3 7v7H3z',
  form: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
  ad: 'M4 9h4l6-4v14l-6-4H4zM18 9.5a4 4 0 0 1 0 5',
  cart: 'M2 3h2.2l2.4 10.2h9.6l2.2-7H6M8.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6M16.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6',
  store: 'M3 9 5 4h14l2 5M3 9h18v11H3zM8 20v-6h8v6',
  box: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9',
  truck: 'M1 4h11v11H1zM12 8h4.5L21 12v3h-9M4.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6M17 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6',
  scan: 'M4 4h4M4 4v4M20 4h-4M20 4v4M4 20h4M4 20v-4M20 20h-4M20 20v-4M8 8v8M12 8v8M16 8v8',
  route: 'M5 20V8a3 3 0 0 1 3-3h8M5 20h11a3 3 0 0 0 3-3V9M16 2l3.5 3L16 8M19 22l-3.5-3L19 16',
  card: 'M2 6h20v12H2zM2 10h20M6 14.5h4',
  shield: 'M12 21s7-3.2 7-9V5.5L12 3 5 5.5V12c0 5.8 7 9 7 9M9.5 12l2 2 3.5-3.5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  code: 'M9 17 4 12l5-5M15 7l5 5-5 5',
  api: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7',
  spark: 'M12 2v5M12 17v5M2 12h5M17 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5',
  sync: 'M20 12a8 8 0 0 1-13.6 5.7M4 12a8 8 0 0 1 13.6-5.7M17 3v4h-4M7 21v-4h4',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  rocket: 'M13.5 3C17 4 20 7 21 10.5l-6 6-4.5-4.5zM10.5 12 6 16.5M9 18l-3 3M3 15l3 3M14.5 9.5h.01',
  legacy: 'M4 4h16v6H4zM4 14h16v6H4zM7.5 7h.01M7.5 17h.01',
};

interface SolutionSet {
  ins: [keyof typeof P, string][];
  gate: [keyof typeof P, string];
  outs: [string, string];
}

const SETS: Record<SolutionArtworkVariant, SolutionSet> = {
  'workflow-automation': {
    ins: [['db', 'CRM'], ['sheet', 'Spreadsheets'], ['mail', 'Inbox']],
    gate: ['sync', 'WORKFLOW ENGINE'],
    outs: ['One source of truth', 'Hours back each week'],
  },
  'ai-business-automation': {
    ins: [['doc', 'Documents'], ['ticket', 'Tickets'], ['chat', 'Messages']],
    gate: ['spark', 'AI DECISION LAYER'],
    outs: ['Auto-triage and drafts', 'People on edge cases'],
  },
  'crm-lead-automation': {
    ins: [['form', 'Forms'], ['ad', 'Ad platforms'], ['mail', 'Inbox']],
    gate: ['route', 'LEAD ROUTING'],
    outs: ['Right owner in minutes', 'No lead goes cold'],
  },
  'ecommerce-operations-automation': {
    ins: [['store', 'Storefront'], ['cart', 'Marketplaces'], ['box', '3PL / WMS']],
    gate: ['sync', 'ORDER & STOCK ENGINE'],
    outs: ['No oversells', 'Ops out of spreadsheets'],
  },
  'email-marketing-automation': {
    ins: [['cart', 'Orders'], ['chart', 'Behavior'], ['box', 'Catalog']],
    gate: ['mail', 'LIFECYCLE ENGINE'],
    outs: ['Flows fire on real state', 'Revenue per send'],
  },
  'internal-tools-dashboards': {
    ins: [['db', 'Databases'], ['api', 'APIs'], ['sheet', 'Ops sheets']],
    gate: ['grid', 'INTERNAL TOOLING'],
    outs: ['One place to act', 'Live numbers'],
  },
  'logistics-system-modernization': {
    ins: [['truck', 'Dispatch'], ['scan', 'Scan events'], ['route', 'Carriers']],
    gate: ['sync', 'LOGISTICS CORE'],
    outs: ['Exceptions caught early', 'One shipment truth'],
  },
  'mvp-to-platform': {
    ins: [['rocket', 'Product'], ['card', 'Billing'], ['shield', 'Permissions']],
    gate: ['grid', 'PLATFORM CORE'],
    outs: ['Multi-tenant ready', 'Grows without a rewrite'],
  },
  'application-modernization': {
    ins: [['legacy', 'Legacy app'], ['db', 'Data'], ['api', 'Integrations']],
    gate: ['code', 'MODERN STACK'],
    outs: ['Supportable codebase', 'Faster, safer releases'],
  },
};

/* Input square centres. */
const INX = [100, 280, 460];

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 11,
  lineHeight: 1.35,
  letterSpacing: '.04em',
  color: 'rgba(255,255,255,.68)',
  textAlign: 'center',
};

export function SolutionArtwork({ variant }: { variant: string }) {
  const set = SETS[variant as SolutionArtworkVariant] ?? SETS['workflow-automation'];
  const label =
    `How Zasya wires this solution: ${set.ins.map((i) => i[1]).join(', ')} converge into a ` +
    `${set.gate[1].toLowerCase()}, producing ${set.outs.join(' and ').toLowerCase()}`;
  const gateIcon = P[set.gate[0]];

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%,440px)', margin: '0 auto' }}>
      <svg viewBox="0 0 560 560" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="saSpine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10d9a3" stopOpacity=".15" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity=".5" />
          </linearGradient>
          <filter id="saBlur" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <g stroke="#10d9a3" strokeOpacity=".08" strokeWidth="1">
          <path d="M40,170 H520M40,360 H520" />
        </g>

        <g stroke="#10d9a3" strokeOpacity=".34" strokeWidth="1.25" fill="none">
          <path d="M100,112 V170 H280 V190" />
          <path d="M280,112 V190" />
          <path d="M460,112 V170 H280 V190" />
          <path d="M212.5,307 H150 V400" />
          <path d="M347.5,307 H410 V400" />
        </g>
        <g stroke="var(--acc)" strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path className="v3-sa-dash" d="M100,112 V170 H280 V190" />
          <path className="v3-sa-dash" d="M460,112 V170 H280 V190" style={{ animationDelay: '-1.8s' }} />
          <path className="v3-sa-dash" d="M347.5,307 H410 V400" style={{ animationDelay: '-3.6s' }} />
        </g>

        <g className="v3-sa-in">
          <g fill="#07221b" fillOpacity=".9" stroke="var(--acc)" strokeOpacity=".85" strokeWidth="1.5">
            <rect x="72" y="56" width="56" height="56" rx="4" />
            <rect x="252" y="56" width="56" height="56" rx="4" />
            <rect x="432" y="56" width="56" height="56" rx="4" />
          </g>
          <g fill="none" stroke="var(--acc)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {set.ins.map(([icon], i) => (
              <path
                key={icon + i}
                d={P[icon]}
                transform={`translate(${INX[i] - 11.4},72.6) scale(.95)`}
              />
            ))}
          </g>
        </g>

        <g>
          <path
            className="v3-sa-gate"
            filter="url(#saBlur)"
            d="M280,190 347.5,229 347.5,307 280,346 212.5,307 212.5,229z"
            fill="none"
            stroke="#10d9a3"
            strokeWidth="4"
          />
          <path
            d="M280,190 347.5,229 347.5,307 280,346 212.5,307 212.5,229z"
            fill="#0a2b23"
            fillOpacity=".95"
            stroke="var(--acc)"
            strokeWidth="1.8"
          />
          <path
            d={gateIcon}
            transform="translate(263,251) scale(1.42)"
            fill="none"
            stroke="var(--acc)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g fill="#10d9a3" fillOpacity=".07" stroke="var(--acc)" strokeOpacity=".7" strokeWidth="1.5">
          <rect x="84" y="400" width="132" height="56" rx="4" />
          <rect x="344" y="400" width="132" height="56" rx="4" />
        </g>
        <line x1="84" y1="490" x2="476" y2="490" stroke="#10d9a3" strokeOpacity=".22" strokeWidth="1" />
      </svg>

      <div style={overlayFont}>
        <span style={{ position: 'absolute', left: '17.9%', top: '22.5%', transform: 'translateX(-50%)', width: '30%' }}>
          {set.ins[0][1]}
        </span>
        <span style={{ position: 'absolute', left: '50%', top: '22.5%', transform: 'translateX(-50%)', width: '30%' }}>
          {set.ins[1][1]}
        </span>
        <span style={{ position: 'absolute', left: '82.1%', top: '22.5%', transform: 'translateX(-50%)', width: '30%' }}>
          {set.ins[2][1]}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '65.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.18em',
            fontSize: 10.5,
            color: 'rgba(16,217,163,.9)',
            whiteSpace: 'nowrap',
          }}
        >
          {set.gate[1]}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '26.8%',
            top: '73%',
            transform: 'translateX(-50%)',
            width: '23%',
            fontSize: 10.5,
            color: '#fff',
          }}
        >
          {set.outs[0]}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '73.2%',
            top: '73%',
            transform: 'translateX(-50%)',
            width: '23%',
            fontSize: 10.5,
            color: '#fff',
          }}
        >
          {set.outs[1]}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '89.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.06em',
            // 0.5, not the artboard's .42. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .42 measures 3.84:1 at this size, under AA's 4.5.
            color: 'rgba(255,255,255,.5)',
            whiteSpace: 'nowrap',
          }}
        >
          designed, built and owned by one team
        </span>
      </div>
    </div>
  );
}
