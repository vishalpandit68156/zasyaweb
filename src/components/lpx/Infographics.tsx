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
const FLOW_ICON = {
  pin: ['M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z', 'M12 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z'],
  bars: ['M4 20v-5h4v5zM10 20V9h4v11zM16 20V4h4v16z'],
  loop: ['M20 11a8 8 0 0 0-14-4.5L4 9', 'M4 4v5h5', 'M4 13a8 8 0 0 0 14 4.5L20 15', 'M20 20v-5h-5'],
  layers: ['M12 3 3 8l9 5 9-5-9-5Z', 'm3 13 9 5 9-5', 'm3 17.5 9 5 9-5'],
};

function FlowIcon({ k }: { k: keyof typeof FLOW_ICON }) {
  return (
    <svg className="fl-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {FLOW_ICON[k].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

/** v1 scope: three boxes in a row, then "later features" off a dashed line. Same four labels as before. */
export function ScopeRoadmap() {
  return (
    <figure className="lpx-fig lpx-flow" aria-label="The first release covers one core user journey, then usage is instrumented and iteration follows; later features come after">
      <div className="fl-row" aria-hidden="true">
        <div className="fl-box"><FlowIcon k="pin" /><span>Core user journey</span></div>
        <i className="fl-arr" />
        <div className="fl-box"><FlowIcon k="bars" /><span>Usage instrumented</span></div>
        <i className="fl-arr" />
        <div className="fl-box"><FlowIcon k="loop" /><span>Iteration</span></div>
      </div>
      <div className="fl-later" aria-hidden="true">
        <div className="fl-dash"><FlowIcon k="layers" /><span>Later features</span></div>
        <i className="fl-elbow" />
      </div>
    </figure>
  );
}
