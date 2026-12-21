/**
 * The deliverability band's artwork — the path a marketing send actually takes.
 *
 * Your primary domain at the top, the marketing subdomain it branches to, four
 * gates on the way down, the inbox at the bottom. The transactional branch hangs
 * off to the side and goes nowhere, which is the whole argument of gate 01: a
 * campaign problem cannot reach the mail that carries receipts and quotes.
 *
 * ⚠️ THE GATES ARE NUMBERED, NOT NAMED. The names live in the rows beside this,
 * from the same array — a picture that repeats its own captions is a second copy
 * of the list, not a diagram. The numerals are the join between the two.
 *
 * ⚠️ NO FIGURES, and none may be added. The one number this band states — the
 * 0.3% complaint threshold — is Gmail's and Yahoo's published bulk-sender limit
 * and it is attributed in the row copy. A figure drawn INTO the artwork reads as
 * a measurement of our sending, which is a claim and needs a row in
 * `00-claims-register.md`.
 *
 * Composition: a gated vertical path, deliberately none of the five family
 * compositions BrandGuidelines §11 assigns to a page hero — emitter (industry),
 * convergent pipeline (solution), closed circle (ecosystem), split (case),
 * rising arc (growth loop). This is a band artwork, not a hero, and it is the
 * only one of its shape on the site.
 *
 * Labels are an absolutely-positioned HTML overlay rather than SVG `<text>`,
 * per §11 — it keeps them selectable and lets them wrap.
 */

const GATE_Y = [268, 338, 408, 478] as const;

/** Node and gate label anchors, as percentages of the 440x620 viewBox. */
const pct = (x: number, y: number) => ({ left: `${(x / 440) * 100}%`, top: `${(y / 620) * 100}%` });

export function SendPathArtwork({ count = 4 }: { count?: number }) {
  const gates = GATE_Y.slice(0, count);

  return (
    <div className="lp-sendpath">
      <div style={{ position: 'relative' }}>
        <svg
          viewBox="0 0 440 620"
          role="img"
          aria-label="The path a marketing send takes: your primary domain branches to a dedicated sending subdomain, passes four gates — authentication, list hygiene, bulk-sender rules and consent — and arrives in the inbox. Transactional and sales mail stays on the primary domain, untouched."
          style={{ display: 'block', width: '100%', height: 'auto' }}
        >
          <defs>
            <linearGradient id="spSpine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10d9a3" stopOpacity=".25" />
              <stop offset="100%" stopColor="#10d9a3" stopOpacity=".85" />
            </linearGradient>
            <filter id="spGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          {/* The primary domain. Neutral: it is the reader's, not ours. */}
          <rect x="110" y="20" width="220" height="46" rx="4" fill="var(--ink3)" stroke="#10d9a3" strokeOpacity=".28" strokeWidth="1.4" />

          {/* The branch that goes nowhere — transactional and sales mail, left
              on the primary domain. Dashed and muted: it is the path this band
              promises NOT to touch. */}
          <path d="M220,66 V104 H70" fill="none" stroke="#10d9a3" strokeOpacity=".22" strokeWidth="1.2" strokeDasharray="3 6" />
          <rect x="16" y="104" width="108" height="38" rx="4" fill="none" stroke="#10d9a3" strokeOpacity=".2" strokeWidth="1.2" strokeDasharray="3 6" />

          {/* Primary → sending subdomain. */}
          <path d="M220,66 V160" fill="none" stroke="#10d9a3" strokeOpacity=".35" strokeWidth="1.4" />
          <rect x="110" y="160" width="220" height="46" rx="4" fill="var(--ink3)" stroke="var(--acc)" strokeWidth="1.8" />

          {/* The spine, brightening on the way down — the send is cleaner at
              each gate than it was above it. */}
          <path d="M220,206 V556" fill="none" stroke="url(#spSpine)" strokeWidth="2" />

          {/* The gates. A rotated square, because a diamond on a line reads as
              something the line has to pass through. */}
          {gates.map((y, i) => (
            <g key={y}>
              <path d={`M70,${y} H196`} fill="none" stroke="#10d9a3" strokeOpacity=".16" strokeWidth="1" strokeDasharray="2 6" />
              <rect
                x="206"
                y={y - 14}
                width="28"
                height="28"
                rx="3"
                transform={`rotate(45 220 ${y})`}
                fill="var(--ink3)"
                stroke="var(--acc)"
                strokeWidth="1.8"
                opacity={0.55 + i * 0.15}
              />
            </g>
          ))}

          {/* Arrival. The glow is the only filled element in the composition,
              so the eye lands where the send does. */}
          <circle cx="220" cy="580" r="26" fill="none" stroke="#10d9a3" strokeWidth="4" filter="url(#spGlow)" opacity=".55" />
          <rect x="150" y="556" width="140" height="48" rx="4" fill="rgba(16,217,163,.14)" stroke="var(--acc)" strokeWidth="1.8" />
        </svg>

        <div className="lp-sendpath-labels" aria-hidden="true">
          <span className="lp-sendpath-node" style={pct(220, 43)}>
            yourdomain.com
          </span>
          <span className="lp-sendpath-aside" style={pct(70, 123)}>
            transactional · sales
          </span>
          <span className="lp-sendpath-node lp-sendpath-node--on" style={pct(220, 183)}>
            send.yourdomain.com
          </span>
          {gates.map((y, i) => (
            <span key={y} className="lp-sendpath-n" style={pct(220, y)}>
              {String(i + 1).padStart(2, '0')}
            </span>
          ))}
          <span className="lp-sendpath-node lp-sendpath-node--in" style={pct(220, 580)}>
            inbox
          </span>
        </div>
      </div>
    </div>
  );
}
