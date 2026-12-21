/**
 * The about-page artwork — BrandGuidelines §11 composition 07,
 * "One root, three trunks".
 *
 * Skills, time and profit enter at a single root; Solutions, Media and the
 * Foundation leave at the top. The only composition that grows upward, because
 * it describes the company rather than a system it builds — which is what
 * keeps it apart from the industry emitter, the solution pipeline and the
 * ecosystem orbit, per §11's one-composition-per-family rule.
 *
 * Geometry and label positions are the artboard's own numbers, ported as-is
 * (`FamilyArtwork.dc.html`); only the keyframes moved to `v3.css`.
 */

const BRANCH_LEFT = ['19.6%', '50%', '80.4%'];

const overlayFont: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
  fontFamily: 'var(--v3-mono)',
  fontSize: 'clamp(10.5px,2.1cqw,12px)',
  lineHeight: 1.35,
  letterSpacing: '.06em',
  textAlign: 'center',
};

interface Props {
  /** The three parts of the family, left to right. */
  branches?: [string, string, string];
  root?: string;
}

export function FamilyArtwork({
  branches = ['Zasya Solutions', 'Zasya Media', 'Zasya Foundation'],
  root = 'Skills · time · profit',
}: Props) {
  const label =
    `One root — ${root.replace(/ · /g, ', ').toLowerCase()} — carried up into ` +
    `${branches[0]}, ${branches[1]} and the ${branches[2]}`;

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
      <svg viewBox="0 0 560 420" role="img" aria-label={label} style={{ display: 'block', width: '100%', height: 'auto' }}>
        <defs>
          <radialGradient id="fmGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d6fff0" />
            <stop offset="40%" stopColor="#10d9a3" stopOpacity=".8" />
            <stop offset="100%" stopColor="#10d9a3" stopOpacity="0" />
          </radialGradient>
          <filter id="fmBlur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <g stroke="#10d9a3" strokeOpacity=".4" strokeWidth="1.4" fill="none">
          <path d="M280,326 V262" />
          <path d="M110,262 H450" />
          <path d="M110,262 V150M280,262 V150M450,262 V150" />
        </g>
        <g stroke="var(--acc)" strokeWidth="1.8" fill="none" strokeLinecap="round">
          <path className="v3-fm-rise" d="M280,326 V262 H110 V150" />
          <path className="v3-fm-rise" d="M280,326 V262 V150" style={{ animationDelay: '-1.8s' }} />
          <path className="v3-fm-rise" d="M280,326 V262 H450 V150" style={{ animationDelay: '-3.6s' }} />
        </g>
        <g fill="var(--acc)">
          <circle cx="110" cy="262" r="3" />
          <circle cx="280" cy="262" r="3" />
          <circle cx="450" cy="262" r="3" />
        </g>

        <g fill="#0a2b23" fillOpacity=".96" stroke="var(--acc)" strokeWidth="1.6">
          <rect x="40" y="90" width="140" height="60" rx="4" />
          <rect x="210" y="90" width="140" height="60" rx="4" />
          <rect x="380" y="90" width="140" height="60" rx="4" />
        </g>

        <g>
          <circle className="v3-fm-root" filter="url(#fmBlur)" cx="280" cy="352" r="34" fill="url(#fmGlow)" />
          <circle cx="280" cy="352" r="26" fill="#07221b" fillOpacity=".95" stroke="var(--acc)" strokeWidth="1.6" />
          <rect x="273" y="345" width="14" height="14" transform="rotate(45 280 352)" fill="var(--acc)" />
        </g>
      </svg>

      <div style={overlayFont}>
        {branches.map((branch, i) => (
          <span
            key={branch}
            style={{
              position: 'absolute',
              left: BRANCH_LEFT[i],
              top: '28.5%',
              transform: 'translate(-50%,-50%)',
              width: '24%',
              color: '#fff',
            }}
          >
            {branch}
          </span>
        ))}
        <span
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '2%',
            transform: 'translateX(-50%)',
            width: '80%',
            letterSpacing: '.14em',
            textTransform: 'uppercase',
            color: 'rgba(16,217,163,.9)',
          }}
        >
          {root}
        </span>
      </div>
    </div>
  );
}
