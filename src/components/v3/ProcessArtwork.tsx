/**
 * The process-page hero artwork — BrandGuidelines §11 composition 08,
 * "Ascending ladder".
 *
 * Six steps rising left to right, each standing on the one before, with the
 * climb running through them. The only composition that gains height, because
 * the argument on `/how-we-work` is compounding rather than scale — it reads
 * apart on sight from the solution pipeline, the industry emitter and the
 * ecosystem orbit, per §11's "one composition per family, never reused".
 *
 * Geometry and label positions are the artboard's own numbers, ported as-is
 * (`ProcessArtwork.dc.html`); only the keyframes moved to `v3.css`, because
 * `@keyframes` cannot live in a style attribute.
 *
 * The rung labels come in as a prop rather than being typed here: the six
 * steps are `HOW_WE_WORK` in `src/data/index.ts`, and a label in a component
 * that renames the record it draws is a defect.
 */

/* Rung centres as a share of the viewBox width, so the overlay tracks the SVG
   at any size. 52/148/244/340/436/532 of 584. */
const RUNG_LEFT = ['8.9%', '25.3%', '41.8%', '58.2%', '74.7%', '91.1%'];

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 'clamp(10.5px,1.95cqw,11.5px)',
  lineHeight: 1.3,
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  textAlign: 'center',
  color: '#fff',
};

interface Props {
  /** Six rung labels, in order. Pass `HOW_WE_WORK.map((s) => s.t)`. */
  steps: string[];
  caption?: string;
}

export function ProcessArtwork({
  steps,
  caption = 'value early, then compounded — no step skipped, none repeated for its own sake',
}: Props) {
  const rungs = steps.slice(0, 6);
  const label =
    `Six steps rising left to right — ${rungs.join(', ').toLowerCase()} — ` +
    'each one standing on the one before it';

  return (
    <div
      style={{
        position: 'relative',
        containerType: 'inline-size',
        width: '100%',
        maxWidth: 'min(100%,560px)',
        margin: '0 auto',
      }}
    >
      <svg viewBox="0 0 584 420" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <filter id="prBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <g stroke="#10d9a3" strokeOpacity=".12" strokeWidth="1">
          <path d="M20,300 H564M20,270 H564M20,240 H564M20,210 H564M20,180 H564M20,150 H564" />
        </g>

        <g stroke="#10d9a3" strokeOpacity=".4" strokeWidth="1.4" fill="none">
          <path d="M52,300 V336M148,270 V336M244,240 V336M340,210 V336M436,180 V336M532,150 V336" />
          <path d="M20,336 H564" />
        </g>

        <g stroke="#10d9a3" strokeOpacity=".45" strokeWidth="1.5" fill="none">
          <path d="M52,300 H100 V270 H148 M148,270 H196 V240 H244 M244,240 H292 V210 H340 M340,210 H388 V180 H436 M436,180 H484 V150 H532" />
        </g>
        <g stroke="var(--acc)" strokeWidth="2" fill="none" strokeLinecap="round">
          <path
            className="v3-pr-climb"
            d="M52,300 H100 V270 H148 H196 V240 H244 H292 V210 H340 H388 V180 H436 H484 V150 H532"
          />
        </g>

        <g className="v3-pr-step" filter="url(#prBlur)" fill="none" stroke="#10d9a3" strokeOpacity=".45" strokeWidth="4">
          <path d="M14,300 H90M110,270 H186M206,240 H282M302,210 H378M398,180 H474M494,150 H570" />
        </g>
        <g stroke="var(--acc)" strokeWidth="3" strokeLinecap="round">
          <path d="M14,300 H90M110,270 H186M206,240 H282M302,210 H378M398,180 H474M494,150 H570" />
        </g>

        <g
          fontFamily="var(--v3-mono)"
          fontSize="12"
          letterSpacing="1"
          textAnchor="middle"
          fill="#10d9a3"
          fillOpacity=".85"
        >
          <text x="52" y="286">01</text>
          <text x="148" y="256">02</text>
          <text x="244" y="226">03</text>
          <text x="340" y="196">04</text>
          <text x="436" y="166">05</text>
          <text x="532" y="136">06</text>
        </g>
      </svg>

      <div style={overlayFont}>
        {rungs.map((step, i) => (
          <span
            key={step}
            style={{ position: 'absolute', left: RUNG_LEFT[i], top: '82%', transform: 'translateX(-50%)', width: '17%' }}
          >
            {step}
          </span>
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '3%',
            transform: 'translateX(-50%)',
            width: '92%',
            textTransform: 'none',
            // 0.5, not the artboard's .44. v4-conformance §2d sets a 0.5 alpha floor on
            // white text over ink — .44 measures under AA's 4.5 at this size.
            color: 'rgba(255,255,255,.5)',
          }}
        >
          {caption}
        </span>
      </div>
    </div>
  );
}
