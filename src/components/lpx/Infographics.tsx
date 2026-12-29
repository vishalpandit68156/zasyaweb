/**
 * Drawn explainers for the service pages. Illustration only: every label is a
 * phrase already on the page (problems, deliverables, engagement phases, the
 * "honest read" paragraph). No figures, clients or results.
 */

const ICON_PATHS: string[][] = [
  ['M12 3 3 8l9 5 9-5-9-5Z', 'm3 13 9 5 9-5', 'm3 17.5 9 5 9-5'],
  ['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
  ['m8 7-5 5 5 5', 'm16 7 5 5-5 5', 'm14 4-4 16'],
  ['M3 5h18v14H3z', 'M3 9h18', 'M7 16v-3M11 16v-5M15 16v-2'],
  ['M3 6h18v12H3z', 'M3 10h18', 'M6 15h4'],
  ['M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z', 'M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6', 'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'],
];

/** A small line icon for a problem card. Decorative; the card text carries the meaning. */
export function ProblemIcon({ i }: { i: number }) {
  const d = ICON_PATHS[i % ICON_PATHS.length];
  return (
    <svg className="lpx-pico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {d.map((x) => <path key={x} d={x} />)}
    </svg>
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

/** Engagement: four numbered steps on one line. Data-driven, so any four-phase service can use it. */
export function WeeksSteps({ steps }: { steps: { phase: string; title: string; body?: string }[] }) {
  return (
    <ol className="lpx-fig lpx-steps" style={{ ['--n' as string]: steps.length }}>
      {steps.map((st, i) => (
        <li key={st.phase} style={{ ['--i' as string]: i }}>
          <span className="st-dot" aria-hidden="true">{i + 1}</span>
          <p className="st-ph">{st.phase.toUpperCase()}</p>
          <h3 className="st-t">{st.title}</h3>
          {st.body && <p className="st-b">{st.body}</p>}
        </li>
      ))}
    </ol>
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
