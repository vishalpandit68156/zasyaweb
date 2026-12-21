/**
 * The landing-page artwork — BrandGuidelines' fifth composition, a LEAK MAP.
 *
 * One left-to-right chain of five stages with two of the handovers broken, each
 * draining into a dotted tray. The other four families all describe a system
 * that works — emitter (industry), pipeline (solution), closed circle
 * (ecosystem), split (case), rising arc (growth loop). This one shows where
 * value escapes, which is the entire offer on a diagnostic landing page.
 *
 * WHY IT EARNS ITS PLACE ABOVE THE FOLD. `src/data/wedges.ts` already says of
 * the mechanism ladder that it is "the highest-value block on the page and it
 * needs no assets at all" — a prospect who sees their own process drawn back at
 * them with the leaks marked has been shown we understand the work, which is
 * what a stock photograph cannot do. This is that argument made as a picture,
 * and it is likewise asset-free.
 *
 * ⚠️ NO NUMBERS, EVER. The stage names are labels and the leak notes are
 * descriptions of a failure mode. The moment a tray carries a figure — a
 * percentage, a dollar amount, a recovery rate — it becomes a claim and needs a
 * row in `../../zasya-strategy/00-claims-register.md`. The captions below are
 * scope statements ("five working days", "every handover marked present, absent
 * or unknown"), which are commitments about what we will do rather than
 * assertions about what we achieved.
 *
 * Geometry, label anchors and copy are the artboard's own
 * (`LandingArtwork.dc.html`), ported as-is; only the keyframes moved to v3.css.
 */

export type LandingVariant = 'dispatch-to-invoice' | 'flow-coverage' | 'lifecycle-email' | 'store-to-warehouse';

interface LandingSet {
  stages: [string, string, string, string, string];
  leaks: [string, string];
  caption: string;
  label: string;
}

const SETS: Record<LandingVariant, LandingSet> = {
  'dispatch-to-invoice': {
    stages: ['Quote', 'Dispatch', 'Tracking', 'Delivery', 'Invoice'],
    leaks: ['Shipment data re-keyed by hand', 'Evidence hunted after the dispute'],
    caption: 'every handover marked present, absent or unknown',
    label:
      'A dispatch-to-invoice chain with two broken handovers draining into loss: data re-keyed by hand, ' +
      'and dispute evidence hunted after the fact',
  },
  'flow-coverage': {
    stages: ['Subscribe', 'Browse', 'Cart', 'Purchase', 'Post-purchase'],
    leaks: ['No cart recovery sequence', 'No win-back after lapse'],
    caption: 'every flow marked live, partial or missing',
    label: 'A customer journey with two missing lifecycle flows: cart recovery and win-back',
  },
  'store-to-warehouse': {
    stages: ['Order', 'Stock', 'Warehouse', 'Shipping', 'Support'],
    leaks: ['Orders exported by hand', 'Tracking never gets back'],
    caption: 'every connection marked connected, disconnected or unknown',
    label:
      'A store-to-warehouse chain with two broken connections: orders exported by hand, ' +
      'and tracking that never gets back to the store',
  },
  'lifecycle-email': {
    stages: ['Subscribe', 'Welcome', 'Nurture', 'Purchase', 'Retention'],
    leaks: ['Welcome stops at one email', 'Nothing fires on lapse'],
    caption: 'the flows you have, the flows you do not, and which one to build first',
    label:
      'A lifecycle email program with two gaps: a welcome that stops at one email, ' +
      'and no reactivation on lapse',
  },
};

/* The stacked phone version (under 720px) breaks the chain after these stage
   indexes, which are the same two joins the SVG breaks: stages 2 and 3, and
   stages 4 and 5. */
const LEAK_AFTER = [1, 3];

/* Stage label anchors — the artboard's percentages, evenly spaced across the
   five boxes. */
const STAGE_LEFT = ['10%', '30%', '50%', '70%', '90%'];

export function LandingArtwork({ variant = 'dispatch-to-invoice' }: { variant?: string }) {
  const set = SETS[variant as LandingVariant] ?? SETS['dispatch-to-invoice'];

  return (
    /* TWO VERSIONS, ONE DESCRIPTION. The wide chain needs about 700px before the
       stage labels collide, so under 720px (the site's one phone breakpoint) it
       is hidden and `.la-stack` is shown instead: the same five stages in order,
       the same two leaks, stacked, at a readable size. v3.css does the swap.
       The wrapper is the only image role, so assistive tech hears the
       description once whichever version is visible; everything inside it is
       presentational, which is why the svg is aria-hidden. */
    <div className="la-art" role="img" aria-label={set.label}>
      <div className="la-wide">
        <svg
          viewBox="0 0 1200 400"
          aria-hidden="true"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        >
          <defs>
            <filter id="laBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <marker id="laArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9z" fill="#10d9a3" fillOpacity=".7" />
            </marker>
          </defs>

          {/* The two handovers that hold. */}
          <g stroke="#10d9a3" strokeOpacity=".45" strokeWidth="1.6" fill="none">
            <path d="M195,153 H285" />
            <path d="M675,153 H765" />
          </g>
          {/* The spine, with the travelling dash. */}
          <g stroke="var(--acc)" strokeWidth="2" fill="none" strokeLinecap="round">
            <path className="la-run" d="M45,153 H1155" />
          </g>

          {/* The two that do not — dashed, and pulsing. */}
          <g className="la-gap" stroke="#10d9a3" strokeOpacity=".5" strokeWidth="1.6" fill="none" strokeDasharray="6 9">
            <path d="M435,153 H525M915,153 H1005" />
          </g>

          <g fill="#0a2b23" fillOpacity=".95" stroke="var(--acc)" strokeWidth="1.6">
            <rect x="45" y="120" width="150" height="66" rx="4" />
            <rect x="285" y="120" width="150" height="66" rx="4" />
            <rect x="525" y="120" width="150" height="66" rx="4" />
            <rect x="765" y="120" width="150" height="66" rx="4" />
            <rect x="1005" y="120" width="150" height="66" rx="4" />
          </g>

          {/* The drain into each tray. */}
          <g
            stroke="#10d9a3"
            strokeOpacity=".55"
            strokeWidth="1.4"
            fill="none"
            strokeDasharray="5 7"
            markerEnd="url(#laArrow)"
          >
            <path d="M480,190 V262" />
            <path d="M960,190 V262" />
          </g>
          <g className="la-drip" fill="var(--acc)">
            <circle cx="480" cy="200" r="3.4" />
            <circle cx="960" cy="200" r="3.4" style={{ animationDelay: '-1.7s' }} />
          </g>

          <g filter="url(#laBlur)" fill="none" stroke="#10d9a3" strokeOpacity=".3" strokeWidth="3">
            <rect x="350" y="272" width="260" height="58" rx="4" />
            <rect x="830" y="272" width="260" height="58" rx="4" />
          </g>
          <g
            fill="#10d9a3"
            fillOpacity=".06"
            stroke="var(--acc)"
            strokeOpacity=".65"
            strokeWidth="1.4"
            strokeDasharray="7 6"
          >
            <rect x="350" y="272" width="260" height="58" rx="4" />
            <rect x="830" y="272" width="260" height="58" rx="4" />
          </g>

          <line x1="45" y1="360" x2="1155" y2="360" stroke="#10d9a3" strokeOpacity=".18" strokeWidth="1" />
        </svg>

        {/* Labels sit in HTML over the SVG rather than as <text>, so they wrap,
            inherit the mono face and stay selectable. */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            fontFamily: 'var(--v3-mono)',
            fontSize: '11.5px',
            lineHeight: 1.35,
            letterSpacing: '.04em',
            textAlign: 'center',
          }}
        >
          {set.stages.map((stage, i) => (
            <span
              key={stage}
              style={{
                position: 'absolute',
                left: STAGE_LEFT[i],
                top: '38.25%',
                transform: 'translate(-50%,-50%)',
                width: '12%',
                color: '#fff',
              }}
            >
              {stage}
            </span>
          ))}
          {set.leaks.map((leak, i) => (
            <span
              key={leak}
              style={{
                position: 'absolute',
                left: i === 0 ? '40%' : '80%',
                top: '75.25%',
                transform: 'translate(-50%,-50%)',
                width: '21%',
                color: 'rgba(16,217,163,.92)',
              }}
            >
              {leak}
            </span>
          ))}
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: '95%',
              transform: 'translate(-50%,-50%)',
              letterSpacing: '.06em',
              /* The artboard draws .44; raised to the 0.5 white-alpha floor
                 stated at the top of v3.css. Same amendment as the other
                 hero-artwork captions. */
              color: 'rgba(255,255,255,.5)',
              whiteSpace: 'nowrap',
            }}
          >
            {set.caption}
          </span>
        </div>
      </div>

      <div className="la-stack">
        {set.stages.map((stage, i) => (
          <div key={stage} className="la-stack-part">
            <div className="la-st">{stage}</div>
            {i < set.stages.length - 1 &&
              (LEAK_AFTER.includes(i) ? (
                <div className="la-join la-join--leak">
                  <span className="la-tray">{set.leaks[LEAK_AFTER.indexOf(i)]}</span>
                </div>
              ) : (
                <div className="la-join" />
              ))}
          </div>
        ))}
        <p className="la-stack-caption">{set.caption}</p>
      </div>
    </div>
  );
}
