'use client';

import { useState } from 'react';

/**
 * The ecosystem model diagram from `Home.dc.html`.
 *
 * ── What it argues ──────────────────────────────────────────────────────────
 *
 * These five are **the customer's** systems, not ours, and not the four layers.
 * ERP, ecommerce, CRM, support and analytics are the stack a mid-sized business
 * already owns; the section's whole point is that they are all present and none
 * of them talk. That is why the copy above it reads "your business is already
 * an ecosystem — the parts just aren't connected."
 *
 * Do not relabel these as Experience / Operations / Data / Growth. Those are
 * the layers we build, they live on `/ecosystem` and in the hero strip, and
 * conflating the two turns the argument into a diagram of our own service list.
 *
 * ── Two divergences from the artboard ───────────────────────────────────────
 *
 * 1. The artboard's rows are `<div onMouseEnter>` — invisible to a keyboard.
 *    Ours are buttons, so the highlight is reachable by tab as well as pointer.
 * 2. Three greys in the artboard (`#6b8f92`, `#8aacaf`, `#8aa8a8`) fail WCAG AA
 *    at the sizes they are used, which is the amendment already recorded in
 *    `doc/brand-system.md` §2. They render as `--v3-muted` here.
 *
 * Everything else — geometry, motion, the pause-until-hover behavior — is the
 * artboard's.
 */

interface System {
  n: string;
  t: string;
  d: string;
  icon: React.ReactNode;
}

/* 18×18, currentColor, transcribed from `ECO_ICONS` in Home.dc.html. */
const ERP = (
  <>
    <rect x="2" y="9" width="5" height="7" rx="1" fill="currentColor" opacity=".9" />
    <rect x="6.5" y="5" width="5" height="11" rx="1" fill="currentColor" />
    <rect x="11" y="7" width="5" height="9" rx="1" fill="currentColor" opacity=".9" />
    <line x1="2" y1="16.5" x2="16" y2="16.5" stroke="currentColor" strokeWidth="1.2" />
  </>
);
const ECOM = (
  <>
    <path d="M3.5 5h11l-1.5 8.5H5L3.5 5Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
    <path d="M6.5 5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="6.5" cy="14.5" r="1" fill="currentColor" />
    <circle cx="11.5" cy="14.5" r="1" fill="currentColor" />
  </>
);
const CRM = (
  <>
    <circle cx="9" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M3 15c0-3.31 2.69-5 6-5s6 1.69 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </>
);
const SUPPORT = (
  <>
    <path d="M3 9a6 6 0 0 1 12 0" stroke="currentColor" strokeWidth="1.4" />
    <rect x="2" y="9" width="3" height="4.5" rx="1" fill="currentColor" />
    <rect x="13" y="9" width="3" height="4.5" rx="1" fill="currentColor" />
    <path d="M15 13.5c0 1.5-1.5 2.5-3 2.5H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="9" cy="16" r="1" fill="currentColor" />
  </>
);
const ANALYTICS = (
  <>
    <rect x="2" y="10" width="3.2" height="5" rx=".8" fill="currentColor" opacity=".7" />
    <rect x="7.4" y="6" width="3.2" height="9" rx=".8" fill="currentColor" />
    <rect x="12.8" y="3" width="3.2" height="12" rx=".8" fill="currentColor" opacity=".7" />
    <line x1="2" y1="15.5" x2="16" y2="15.5" stroke="currentColor" strokeWidth="1.2" />
  </>
);

const SYSTEMS: System[] = [
  { n: '01', t: 'ERP', d: 'Enterprise operations', icon: ERP },
  { n: '02', t: 'Ecommerce', d: 'Digital transactions', icon: ECOM },
  { n: '03', t: 'CRM', d: 'Customer relationships', icon: CRM },
  { n: '04', t: 'Support', d: 'Service operations', icon: SUPPORT },
  { n: '05', t: 'Analytics', d: 'Business intelligence', icon: ANALYTICS },
];

/** CRM — the middle row — is where the diagram rests. */
const REST = 2;

/** Four strands of intelligence, laid across whichever systems connect. */
const STRANDS = ['AI', 'Automation', 'Data', 'Decision-making'];

/**
 * The wheel. Nodes sit on a circle starting at twelve o'clock; each pair is
 * joined by an arc bowed outward, and every node is spoked back to the hub.
 * The active node grows, pulses and gets a dashed spoke.
 */
function Wheel({ active }: { active: number }) {
  const cx = 110;
  const cy = 110;
  const r = 74;
  const n = SYSTEMS.length;

  const nodes = Array.from({ length: n }, (_, i) => {
    const a = Math.PI * (-0.5 + (2 * i) / n);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  });

  const arc = (i: number) => {
    const [x1, y1] = nodes[i];
    const [x2, y2] = nodes[(i + 1) % n];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = mx - cx;
    const dy = my - cy;
    const len = Math.hypot(dx, dy);
    return `M${x1},${y1} Q${mx + (dx / len) * 22},${my + (dy / len) * 22} ${x2},${y2}`;
  };

  return (
    <svg
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className="v3-eco-wheel"
    >
      <circle cx={cx} cy={cy} r={100} stroke="rgba(16,217,163,.1)" strokeWidth="1" />
      <g className="v3-eco-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle
          cx={cx}
          cy={cy}
          r={100}
          stroke="var(--acc)"
          strokeWidth="1"
          strokeDasharray="4 14"
          opacity=".22"
        />
      </g>
      <circle cx={cx} cy={cy} r={52} stroke="rgba(16,217,163,.08)" strokeWidth="1" />

      {nodes.map((_, i) => (
        <path
          key={`arc${i}`}
          d={arc(i)}
          stroke="rgba(16,217,163,.18)"
          strokeWidth="1"
          strokeDasharray="3 6"
          fill="none"
        />
      ))}

      {nodes.map(([x, y], i) => (
        <line
          key={`spoke${i}`}
          x1={cx}
          y1={cy}
          x2={x}
          y2={y}
          stroke={i === active ? 'var(--acc)' : 'rgba(16,217,163,.25)'}
          strokeWidth={i === active ? 1.5 : 1}
          strokeDasharray={i === active ? '5 5' : '3 7'}
          className={i === active ? 'v3-eco-flowline' : undefined}
        />
      ))}

      {nodes.map(([x, y], i) => (
        <g key={`node${i}`}>
          {i === active && <circle cx={x} cy={y} r={14} fill="rgba(16,217,163,.15)" className="v3-eco-halo" />}
          <circle
            cx={x}
            cy={y}
            r={i === active ? 8 : 5.5}
            fill={i === active ? 'var(--acc)' : '#1a4540'}
            stroke={i === active ? 'none' : 'rgba(16,217,163,.35)'}
            strokeWidth="1"
            className="v3-eco-node"
          />
          {i === active && <circle cx={x} cy={y} r={3} fill="#04211a" />}
        </g>
      ))}

      <circle cx={cx} cy={cy} r={18} fill="rgba(16,217,163,.12)" />
      <circle cx={cx} cy={cy} r={13} fill="var(--acc2)" />
      <circle cx={cx} cy={cy} r={6} fill="var(--acc)" />
      <circle cx={cx} cy={cy} r={2.5} fill="#fff" opacity=".9" />
    </svg>
  );
}

export default function EcosystemModel() {
  const [active, setActive] = useState(REST);

  return (
    <div className="v3-ecomodel" data-r="ecomodel">
      <div className="v3-ecomodel-rows" onMouseLeave={() => setActive(REST)}>
        <div className="v3-ecomodel-head">
          <span className="v3-ecomodel-headlabel">Connected systems</span>
          <span className="v3-ecomodel-count">{SYSTEMS.length} systems</span>
        </div>
        <div className="v3-ecomodel-list">
          {SYSTEMS.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.t}
                type="button"
                className="v3-ecomodel-row"
                data-on={on ? '1' : '0'}
                aria-pressed={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="v3-ecomodel-badge" aria-hidden="true">
                  {on ? (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      {s.icon}
                    </svg>
                  ) : (
                    s.n
                  )}
                </span>
                <span className="v3-ecomodel-text">
                  <span className="v3-ecomodel-title">{s.t}</span>
                  <span className="v3-ecomodel-desc">{s.d}</span>
                </span>
                <span className="v3-ecomodel-sig" aria-hidden="true">
                  <span className="v3-ecomodel-dash" />
                  <span className="v3-ecomodel-dot" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="v3-ecomodel-intel">
        <span className="v3-ecomodel-grid" aria-hidden="true" />
        <div className="v3-ecomodel-intel-body">
          <p className="v3-ecomodel-intel-kicker">INTELLIGENCE</p>
          <h3 className="v3-ecomodel-intel-title">One connected ecosystem</h3>
          {/* The one live readout. It is decorative reinforcement of the row
              that already says which system is highlighted, so it is polite
              rather than assertive. */}
          <p className="v3-ecomodel-active" aria-live="polite">
            Active → {SYSTEMS[active].t}
          </p>
          <div className="v3-ecomodel-wheel">
            <Wheel active={active} />
          </div>
          <ul className="v3-ecomodel-strands">
            {STRANDS.map((strand) => (
              <li key={strand}>
                <span aria-hidden="true" />
                {strand}
              </li>
            ))}
          </ul>
          <p className="v3-ecomodel-intel-note">
            Five disconnected systems, engineered into <b>one intelligent layer</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
