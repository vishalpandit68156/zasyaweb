/**
 * The industry-page hero artwork — BrandGuidelines §11, "Radial emitter".
 *
 * Five labeled nodes lift off a glowing platform on circuit traces: many
 * moving parts, one operating layer. The SVG counterpart to the homepage
 * hero PNG — five LABELED nodes so the artwork states the actual stack for
 * the industry instead of reading as generic tech decoration.
 *
 * Geometry, color and label position are the artboard's own numbers, ported
 * as-is; only the animation keyframes moved to `v3.css`. Labels are an
 * absolutely-positioned HTML overlay, not SVG `<text>`.
 *
 * `INDUSTRIES[].slug` is `startups-growing-teams`; the artboard's variant key
 * is the shorter `startups` — the one place a route slug and an artwork
 * variant diverge. Callers pass the artwork variant explicitly rather than
 * the route slug.
 */

export type IndustryArtworkVariant = 'ecommerce' | 'logistics' | 'startups';

/** `INDUSTRIES[].slug` → this component's `variant`. */
export const INDUSTRY_ARTWORK_VARIANT: Record<string, IndustryArtworkVariant> = {
  ecommerce: 'ecommerce',
  logistics: 'logistics',
  'startups-growing-teams': 'startups',
};

const P: Record<string, string> = {
  cart: 'M2 3h2.2l2.4 10.2h9.6l2.2-7H6M8.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6M16.5 19.5a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6',
  box: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9',
  feed: 'M4 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2M4 14a6 6 0 0 1 6 6M4 8a12 12 0 0 1 12 12M4 3.5A16.5 16.5 0 0 1 20.5 20',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  truck: 'M1 4h11v11H1zM12 8h4.5L21 12v3h-9M4.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6M17 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6',
  route: 'M5 20V8a3 3 0 0 1 3-3h8M5 20h11a3 3 0 0 0 3-3V9M16 2l3.5 3L16 8M19 22l-3.5-3L19 16',
  scan: 'M4 4h4M4 4v4M20 4h-4M20 4v4M4 20h4M4 20v-4M20 20h-4M20 20v-4M8 8v8M12 8v8M16 8v8',
  alert: 'M12 3l9.5 17H2.5zM12 9v5M12 17h.01',
  rocket: 'M13.5 3C17 4 20 7 21 10.5l-6 6-4.5-4.5zM10.5 12 6 16.5M9 18l-3 3M3 15l3 3M14.5 9.5h.01',
  card: 'M2 6h20v12H2zM2 10h20M6 14.5h4',
  shield: 'M12 21s7-3.2 7-9V5.5L12 3 5 5.5V12c0 5.8 7 9 7 9M9.5 12l2 2 3.5-3.5',
  tools: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
};

interface IndustrySet {
  label: string;
  base: string;
  nodes: [keyof typeof P, string][];
}

const SETS: Record<IndustryArtworkVariant, IndustrySet> = {
  ecommerce: {
    label: 'The ecommerce stack Zasya wires into one operating layer: orders, inventory, product feeds, lifecycle email and ops reporting',
    base: 'ONE OPERATING LAYER',
    nodes: [['cart', 'Orders'], ['box', 'Inventory'], ['feed', 'Product feeds'], ['mail', 'Lifecycle email'], ['chart', 'Ops reporting']],
  },
  logistics: {
    label: 'The logistics stack Zasya wires into one operating layer: dispatch, routing, scan events, exception handling and ops reporting',
    base: 'ONE OPERATING LAYER',
    nodes: [['truck', 'Dispatch'], ['route', 'Routing'], ['scan', 'Scan events'], ['alert', 'Exceptions'], ['chart', 'Ops reporting']],
  },
  startups: {
    label: 'The startup stack Zasya builds as one system: MVP product, billing, permissions, internal tooling and analytics',
    base: 'ONE SYSTEM, NOT FIVE TOOLS',
    nodes: [['rocket', 'MVP product'], ['card', 'Billing'], ['shield', 'Permissions'], ['tools', 'Internal tools'], ['chart', 'Analytics']],
  },
};

/* cx, cy per node; labels sit 50px below centre, traces start below the label */
const POS: [number, number][] = [
  [280, 72],
  [138, 142],
  [422, 142],
  [92, 268],
  [468, 268],
];

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 11,
  lineHeight: 1.3,
  letterSpacing: '.04em',
  color: 'rgba(255,255,255,.7)',
  whiteSpace: 'nowrap',
  textAlign: 'center',
};

const LABEL_POS = [
  { left: '50%', top: '20.5%', transform: 'translateX(-50%)' },
  { left: '24.6%', top: '33%', transform: 'translateX(-50%)' },
  { left: '75.4%', top: '33%', transform: 'translateX(-50%)' },
  { left: '16.4%', top: '55.5%', transform: 'translateX(-50%)' },
  { left: '83.6%', top: '55.5%', transform: 'translateX(-50%)' },
];

export function IndustryArtwork({ variant }: { variant: string }) {
  const set = SETS[variant as IndustryArtworkVariant] ?? SETS.ecommerce;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%,440px)', margin: '0 auto' }}>
      <svg
        viewBox="0 0 560 560"
        role="img"
        aria-label={set.label}
        style={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="iaHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10d9a3" stopOpacity=".26" />
            <stop offset="58%" stopColor="#10d9a3" stopOpacity=".06" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="iaBeamG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10d9a3" stopOpacity="0" />
            <stop offset="72%" stopColor="#10d9a3" stopOpacity=".14" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity=".32" />
          </linearGradient>
          <radialGradient id="iaCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6fff0" />
            <stop offset="42%" stopColor="#10d9a3" stopOpacity=".9" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
          </radialGradient>
          <filter id="iaBlur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <ellipse cx="280" cy="320" rx="270" ry="260" fill="url(#iaHalo)" />

        <g className="v3-ia-beam">
          <rect x="135" y="30" width="6" height="400" fill="url(#iaBeamG)" />
          <rect x="276" y="0" width="8" height="430" fill="url(#iaBeamG)" />
          <rect x="419" y="30" width="6" height="400" fill="url(#iaBeamG)" />
        </g>

        <g stroke="#10d9a3" strokeOpacity=".34" strokeWidth="1.25" fill="none">
          <path d="M280,134 V430" />
          <path d="M138,204 V372 H268" />
          <path d="M422,204 V372 H292" />
          <path d="M92,330 V408 H260" />
          <path d="M468,330 V408 H300" />
        </g>
        <g stroke="var(--acc)" strokeWidth="1.7" fill="none" strokeLinecap="round">
          <path className="v3-ia-dash" d="M138,204 V372 H268" />
          <path className="v3-ia-dash" d="M468,330 V408 H300" style={{ animationDelay: '-2.2s' }} />
          <path className="v3-ia-dash" d="M280,134 V430" style={{ animationDelay: '-4.4s' }} />
        </g>

        <g fill="var(--acc)">
          <circle cx="196" cy="252" r="2.6" opacity=".7" />
          <circle cx="366" cy="228" r="2.2" opacity=".55" />
          <circle cx="152" cy="352" r="2" opacity=".5" />
          <circle cx="412" cy="316" r="2.4" opacity=".62" />
          <circle cx="330" cy="330" r="1.8" opacity=".45" />
        </g>

        <g className="v3-ia-cluster">
          <g filter="url(#iaBlur)" fill="none" stroke="#10d9a3" strokeOpacity=".5" strokeWidth="3">
            {POS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="30" />
            ))}
          </g>
          <g fill="#07221b" fillOpacity=".92" stroke="var(--acc)" strokeWidth="1.5">
            {POS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="30" />
            ))}
          </g>
          <g fill="none" stroke="var(--acc)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {set.nodes.map(([icon], i) => {
              const [x, y] = POS[i];
              return <path key={icon + i} d={P[icon]} transform={`translate(${x - 10.8},${y - 10.8}) scale(.9)`} />;
            })}
          </g>
        </g>

        <g>
          <ellipse cx="280" cy="440" rx="190" ry="43" fill="none" stroke="#10d9a3" strokeOpacity=".24" strokeWidth="1.2" />
          <ellipse cx="280" cy="440" rx="152" ry="34" fill="none" stroke="#10d9a3" strokeOpacity=".4" strokeWidth="1.4" />
          <ellipse cx="280" cy="440" rx="113" ry="25" fill="none" stroke="#10d9a3" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="15 10" />
          <ellipse cx="280" cy="440" rx="72" ry="16" fill="#10d9a3" fillOpacity=".14" stroke="#10d9a3" strokeOpacity=".62" strokeWidth="1" />
          <ellipse className="v3-ia-core" cx="280" cy="440" rx="48" ry="13" fill="url(#iaCore)" />
        </g>

        <line x1="196" y1="515" x2="364" y2="515" stroke="#10d9a3" strokeOpacity=".28" strokeWidth="1" />
      </svg>

      <div style={overlayFont}>
        {set.nodes.map(([, name], i) => (
          <span key={name} style={{ position: 'absolute', ...LABEL_POS[i] }}>
            {name}
          </span>
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '87.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.2em',
            color: 'rgba(16,217,163,.85)',
          }}
        >
          {set.base}
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '93.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.06em',
            // 0.5, not the artboard's .42. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .42 measures under AA's 4.5 at this size.
            color: 'rgba(255,255,255,.5)',
          }}
        >
          built and run by one senior team
        </span>
      </div>
    </div>
  );
}
