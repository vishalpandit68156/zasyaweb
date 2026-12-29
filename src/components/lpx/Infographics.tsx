/**
 * Drawn explainers for the service pages. Illustration only: every label is a
 * phrase already on the page (problems, deliverables, engagement phases, the
 * "honest read" paragraph). No figures, clients or results.
 */

const TOOLS = ['Spreadsheets', 'Off-the-shelf tools', 'Manual steps', 'Admin by hand'];

/** Problems: scattered tools converging into one system. */
export function ProblemsMap() {
  return (
    <figure className="lpx-fig lpx-pmap" aria-label="Several disconnected tools replaced by one custom system">
      <svg viewBox="0 0 520 340" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="pmG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#10d9a3" stopOpacity=".15" />
            <stop offset="1" stopColor="#10d9a3" stopOpacity=".95" />
          </linearGradient>
        </defs>
        {/* tangled links between the tools */}
        <g className="pm-tangle" fill="none" strokeWidth="1.4" strokeDasharray="4 5">
          <path d="M120 60 C 190 120, 60 200, 120 130" />
          <path d="M120 130 C 200 170, 70 250, 120 280" />
          <path d="M120 60 C 230 100, 60 240, 120 280" />
          <path d="M120 200 C 40 160, 190 120, 120 60" />
        </g>
        {/* flows into the system */}
        <g className="pm-flow" fill="none" strokeWidth="2" stroke="url(#pmG)">
          {[60, 130, 200, 270].map((y, i) => (
            <path key={y} d={`M178 ${y} C 280 ${y}, 290 170, 346 170`} style={{ ['--i' as string]: i }} />
          ))}
        </g>
        {TOOLS.map((t, i) => (
          <g key={t} transform={`translate(24 ${i * 70 + 36})`}>
            <rect className="pm-tool" width="154" height="48" rx="12" />
            <text x="77" y="29" textAnchor="middle" className="pm-tt">{t}</text>
          </g>
        ))}
        <g transform="translate(346 118)">
          <rect className="pm-sys-glow" x="-8" y="-8" width="170" height="116" rx="22" />
          <rect className="pm-sys" width="154" height="104" rx="16" />
          <text x="77" y="46" textAnchor="middle" className="pm-st">One custom</text>
          <text x="77" y="68" textAnchor="middle" className="pm-st">system</text>
        </g>
      </svg>
    </figure>
  );
}

const LAYERS = [
  ['Customer portals', 'Admin panels'],
  ['Workflow systems', 'Business logic engines'],
  ['API-ready backend', 'Reporting and analytics'],
  ['Auth and permissions', 'Billing and tenancy'],
  ['CI/CD and monitoring', 'Runbooks and handover'],
];

/** Deliverables: the build as five layers. */
export function StackLayers() {
  return (
    <figure className="lpx-fig lpx-layers" aria-label="The build as five layers, from customer portals down to CI/CD and handover">
      <ol>
        {LAYERS.map(([a, b], i) => (
          <li key={a} style={{ ['--i' as string]: i, ['--w' as string]: `${100 - i * 5}%` }}>
            <span className="ly-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="ly-a">{a}</span>
            <span className="ly-b">{b}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Engagement: a track the phases sit on. Data-driven, so any service can use it. */
export function WeeksTrack({ phases }: { phases: string[] }) {
  return (
    <div className="lpx-fig lpx-track" aria-hidden="true" style={{ ['--n' as string]: phases.length }}>
      <div className="tk-line"><i /></div>
      <ol>
        {phases.map((p, i) => (
          <li key={p} style={{ ['--i' as string]: i }}>
            <span className="tk-dot" />
            <span className="tk-lbl">{p}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Honest read: the first release is one journey, the rest comes after. */
export function ScopeRoadmap() {
  return (
    <figure className="lpx-fig lpx-road" aria-label="The first release covers one core user journey, then usage is instrumented and iteration follows">
      <svg viewBox="0 0 520 300" role="img" aria-hidden="true">
        <path className="rd-path" d="M40 220 C 140 220, 150 120, 250 120 S 380 70, 480 70" fill="none" strokeWidth="2.5" />
        <path className="rd-later" d="M250 120 C 300 190, 380 200, 480 210" fill="none" strokeWidth="1.5" strokeDasharray="4 6" />
        <g>
          <circle className="rd-n rd-n1" cx="40" cy="220" r="12" />
          <circle className="rd-n" cx="250" cy="120" r="12" />
          <circle className="rd-n" cx="480" cy="70" r="12" />
          <circle className="rd-ghost" cx="480" cy="210" r="12" />
        </g>
        <g className="rd-t">
          <text x="24" y="256" textAnchor="start">Core user journey</text>
          <text x="228" y="98" textAnchor="end">Usage instrumented</text>
          <text x="470" y="40" textAnchor="end">Iteration</text>
          <text x="470" y="246" textAnchor="end" className="rd-tg">Later features</text>
        </g>
      </svg>
    </figure>
  );
}
