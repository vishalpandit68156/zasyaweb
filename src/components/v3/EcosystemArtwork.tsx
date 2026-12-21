/**
 * The ecosystem-page hero artwork — BrandGuidelines §11, "Closed circle".
 *
 * The four layers sit on one orbit around a pulsing value core, with a flow
 * travelling the ring: nothing is a silo. Deliberately a CLOSED CIRCLE —
 * four layers on one orbit feeding a value core — unlike the industry
 * emitter and the solution pipeline. Fixed composition, no variants: it is
 * the one figure §11 names as "allowed to be the page's centrepiece."
 *
 * Geometry, color and label position are the artboard's own numbers, ported
 * as-is; only the animation keyframes moved to `v3.css`. Labels are an
 * absolutely-positioned HTML overlay, not SVG `<text>`.
 *
 * Not to be confused with `EcosystemModel` (homepage-only): that one argues
 * the customer's own disconnected stack (ERP, CRM, support...); this one
 * draws the four layers Zasya itself builds (Experience/Operations/Data/
 * Growth) as a closed system. Different subject, different page.
 */

const ICONS: Record<string, string> = {
  experience: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  operations: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  data: 'M12 7c4.4 0 8-1.1 8-2.5S16.4 2 12 2 4 3.1 4 4.5 7.6 7 12 7M4 4.5v15C4 20.9 7.6 22 12 22s8-1.1 8-2.5v-15M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5',
  growth: 'M3 17l6-6 4 4 8-8M15 7h6v6',
};

const LAYERS: [keyof typeof ICONS, string][] = [
  ['experience', 'Experience'],
  ['operations', 'Operations'],
  ['data', 'Data'],
  ['growth', 'Growth'],
];

/* top-left, top-right, bottom-right, bottom-left — clockwise from Experience */
const POS: [number, number][] = [
  [161, 161],
  [399, 161],
  [399, 399],
  [161, 399],
];

const LABEL_POS = [
  { left: '28.7%', top: '19.5%', transform: 'translate(-50%,-100%)' },
  { left: '71.3%', top: '19.5%', transform: 'translate(-50%,-100%)' },
  { left: '71.3%', top: '80.5%', transform: 'translateX(-50%)' },
  { left: '28.7%', top: '80.5%', transform: 'translateX(-50%)' },
];

const label =
  'The Zasya ecosystem model: experience, operations, data and growth on one orbit, connected through a shared value core';

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 11,
  lineHeight: 1.3,
  letterSpacing: '.04em',
  color: 'rgba(255,255,255,.72)',
  textAlign: 'center',
  whiteSpace: 'nowrap',
};

export function EcosystemArtwork() {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%,440px)', margin: '0 auto' }}>
      <svg viewBox="0 0 560 560" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <radialGradient id="eaCoreG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6fff0" />
            <stop offset="38%" stopColor="#10d9a3" stopOpacity=".75" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
          </radialGradient>
          <filter id="eaBlur" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <circle className="v3-ea-ring2" cx="280" cy="280" r="228" fill="none" stroke="#10d9a3" strokeOpacity=".12" strokeWidth="1" strokeDasharray="3 13" />
        <circle cx="280" cy="280" r="168" fill="none" stroke="#10d9a3" strokeOpacity=".22" strokeWidth="1.2" />
        <circle className="v3-ea-ring" cx="280" cy="280" r="168" fill="none" stroke="var(--acc)" strokeOpacity=".8" strokeWidth="1.8" strokeDasharray="10 96" strokeLinecap="round" />

        <g className="v3-ea-spoke" stroke="#10d9a3" strokeOpacity=".4" strokeWidth="1.2">
          <path d="M372,188 316,244M188,188 244,244M188,372 244,316M372,372 316,316" />
        </g>

        <g>
          <circle className="v3-ea-core" cx="280" cy="280" r="70" fill="url(#eaCoreG)" />
          <circle cx="280" cy="280" r="56" fill="#07221b" fillOpacity=".9" stroke="var(--acc)" strokeWidth="1.6" />
          <circle cx="280" cy="280" r="40" fill="none" stroke="#10d9a3" strokeOpacity=".35" strokeWidth="1" strokeDasharray="4 6" />
        </g>

        <g>
          <g filter="url(#eaBlur)" fill="none" stroke="#10d9a3" strokeOpacity=".5" strokeWidth="3">
            {POS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="40" />
            ))}
          </g>
          <g fill="#0a2b23" fillOpacity=".96" stroke="var(--acc)" strokeWidth="1.6">
            {POS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="40" />
            ))}
          </g>
          <g fill="none" stroke="var(--acc)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {LAYERS.map(([icon], i) => {
              const [x, y] = POS[i];
              return <path key={icon} d={ICONS[icon]} transform={`translate(${x - 13.2},${y - 13.2}) scale(1.1)`} />;
            })}
          </g>
        </g>
      </svg>

      <div style={overlayFont}>
        {LAYERS.map(([, name], i) => (
          <span key={name} style={{ position: 'absolute', ...LABEL_POS[i] }}>
            {name}
          </span>
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            fontSize: 10.5,
            letterSpacing: '.2em',
            color: 'rgba(16,217,163,.92)',
          }}
        >
          VALUE
        </span>
        <span
          style={{
            position: 'absolute',
            left: '50%',
            top: '91.5%',
            transform: 'translateX(-50%)',
            letterSpacing: '.06em',
            // 0.5, not the artboard's .42. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .42 measures under AA's 4.5 at this size.
            color: 'rgba(255,255,255,.5)',
          }}
        >
          four layers, one connected system
        </span>
      </div>
    </div>
  );
}
