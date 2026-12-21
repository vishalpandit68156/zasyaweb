/**
 * The lifecycle-email hero artwork — BrandGuidelines §11, "Rising arc with a
 * return loop".
 *
 * Growth that comes from the loop closing, not from more sends. Deliberately
 * unlike the other families — emitter (industry), pipeline (solution), closed
 * circle (ecosystem), split (case).
 *
 * NO NUMBERS ON THE AXIS, and none may be added. This is a composition, not
 * evidence: the moment a tick carries a figure it becomes a claim and needs a
 * row in `00-claims-register.md`. The stage names are labels, not measurements.
 *
 * Geometry and label positions are the artboard's own numbers, ported as-is
 * (`GrowthLoopArtwork.dc.html`); only the keyframes moved to `v3.css`.
 */

export type GrowthLoopVariant = 'lifecycle-email' | 'flow-coverage';

interface GrowthLoopSet {
  stages: [string, string, string, string];
  loop: string;
  caption: string;
  label: string;
}

const SETS: Record<GrowthLoopVariant, GrowthLoopSet> = {
  'lifecycle-email': {
    stages: ['Subscribe', 'Welcome', 'Nurture', 'Purchase'],
    loop: 'RETAIN',
    caption: 'one loop that compounds — not a calendar of sends',
    label:
      'Lifecycle email as a compounding loop: subscribe, welcome, nurture and purchase on a rising arc, ' +
      'with retention returning customers to the start',
  },
  'flow-coverage': {
    stages: ['Signup', 'Onboard', 'Activate', 'Expand'],
    loop: 'RENEW',
    caption: 'the flows you have, and the one worth building next',
    label:
      'Flow coverage as a compounding loop: signup, onboarding, activation and expansion on a rising arc, ' +
      'with renewal returning to the start',
  },
};

/* Stage label anchors. The first three sit on the arc in muted text; the
   fourth is the tip, so it takes full white. */
const STAGE_POS: { left: string; top: string }[] = [
  { left: '12.5%', top: '79.3%' },
  { left: '37.5%', top: '48.9%' },
  { left: '62.5%', top: '26.7%' },
  { left: '87.5%', top: '12.6%' },
];

export function GrowthLoopArtwork({ variant = 'lifecycle-email' }: { variant?: string }) {
  const set = SETS[variant as GrowthLoopVariant] ?? SETS['lifecycle-email'];

  return (
    <div style={{ width: '100%', maxWidth: 'min(100%,500px)', margin: '0 auto' }}>
      <div style={{ position: 'relative' }}>
        <svg viewBox="0 0 560 532" role="img" aria-label={set.label} style={{ display: 'block', width: '100%', height: 'auto' }}>
          <defs>
            <linearGradient id="glFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10d9a3" stopOpacity=".22" />
              <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
            </linearGradient>
            <filter id="glGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          <g stroke="#10d9a3" strokeOpacity=".2" strokeWidth="1" strokeDasharray="2 6">
            <path d="M490,95 H48M350,170 H48M210,288 H48M70,450 H48" />
          </g>
          <path d="M48,86 V486" stroke="#10d9a3" strokeOpacity=".22" strokeWidth="1" />

          <path d="M70,450 Q280,175 490,95 L490,478 L70,478 Z" fill="url(#glFill)" />
          <line x1="48" y1="478" x2="512" y2="478" stroke="#10d9a3" strokeOpacity=".16" strokeWidth="1" />

          <g stroke="#10d9a3" strokeOpacity=".2" strokeWidth="1" strokeDasharray="3 6">
            <path d="M70,450 V478M210,288 V478M350,170 V478M490,95 V478" />
          </g>

          <path d="M70,450 Q280,175 490,95" fill="none" stroke="#10d9a3" strokeOpacity=".45" strokeWidth="1.5" />
          <path className="v3-gl-dash" d="M70,450 Q280,175 490,95" fill="none" stroke="var(--acc)" strokeWidth="2.2" strokeLinecap="round" />

          <g className="v3-gl-loop" fill="none" stroke="#10d9a3" strokeWidth="1.4" strokeDasharray="6 7" strokeLinecap="round">
            <path d="M490,112 V512 H352" />
            <path d="M208,512 H70 V466" />
          </g>
          <path className="v3-gl-loop" d="M70,458 64,470 76,470z" fill="#10d9a3" stroke="none" />

          <g className="v3-gl-rise">
            <g fill="var(--ink3)" stroke="var(--acc)" strokeWidth="1.8">
              <rect x="62" y="442" width="16" height="16" rx="2" />
              <rect x="202" y="280" width="16" height="16" rx="2" />
              <rect x="342" y="162" width="16" height="16" rx="2" />
            </g>
            <circle className="v3-gl-tip" cx="490" cy="95" r="19" fill="none" stroke="#10d9a3" strokeWidth="4" filter="url(#glGlow)" />
            <rect x="480" y="85" width="20" height="20" rx="2" fill="var(--acc)" stroke="var(--acc)" strokeWidth="1.8" />
          </g>
        </svg>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            fontFamily: 'var(--v3-mono)',
            fontSize: 11,
            lineHeight: 1.3,
            letterSpacing: '.05em',
            color: 'rgba(255,255,255,.72)',
            textAlign: 'center',
          }}
        >
          {set.stages.map((stage, i) => (
            <span
              key={stage}
              style={{
                position: 'absolute',
                left: STAGE_POS[i].left,
                top: STAGE_POS[i].top,
                transform: 'translate(-50%,-100%)',
                width: '24%',
                ...(i === 3 ? { color: '#fff' } : null),
              }}
            >
              {stage}
            </span>
          ))}
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: '96.2%',
              transform: 'translate(-50%,-50%)',
              width: '26%',
              fontSize: 10.5,
              letterSpacing: '.16em',
              color: 'rgba(16,217,163,.92)',
            }}
          >
            {set.loop}
          </span>
        </div>
      </div>
      <p
        style={{
          margin: '10px 0 0',
          fontFamily: 'var(--v3-mono)',
          fontSize: 11,
          lineHeight: '19px',
          letterSpacing: '.06em',
          // 0.5, not the artboard's .44. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .44 measures 3.84:1 at this size, under AA's 4.5.
            color: 'rgba(255,255,255,.5)',
          textAlign: 'center',
          textWrap: 'pretty',
        }}
      >
        {set.caption}
      </p>
    </div>
  );
}
