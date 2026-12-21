export default function SystemDiagram() {
  return (
    <svg viewBox="0 0 1160 340" style={{ width: '100%', height: 'auto', display: 'block' }} fill="none">
      <defs>
        <linearGradient id="flow-in" x1="0" x2="1">
          <stop offset="0" stopColor="#0ccad9" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0ccad9" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="flow-out" x1="0" x2="1">
          <stop offset="0" stopColor="#0ccad9" stopOpacity="0.9" />
          <stop offset="1" stopColor="#0ccad9" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Grid lanes */}
      <line x1="0" y1="80" x2="1160" y2="80" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      <line x1="0" y1="170" x2="1160" y2="170" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <line x1="0" y1="260" x2="1160" y2="260" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

      {/* Inbound paths: sources → AUTOMATE hub */}
      <path d="M 120 80 C 300 80, 360 170, 540 170" stroke="url(#flow-in)" strokeWidth="1.4" />
      <path d="M 120 170 C 280 170, 380 170, 540 170" stroke="url(#flow-in)" strokeWidth="1.4" />
      <path d="M 120 260 C 300 260, 360 170, 540 170" stroke="url(#flow-in)" strokeWidth="1.4" />

      {/* Outbound paths: AUTOMATE hub → outcomes */}
      <path d="M 620 170 C 800 170, 860 80, 1040 80" stroke="url(#flow-out)" strokeWidth="1.4" />
      <path d="M 620 170 C 780 170, 880 170, 1040 170" stroke="url(#flow-out)" strokeWidth="1.4" />
      <path d="M 620 170 C 800 170, 860 260, 1040 260" stroke="url(#flow-out)" strokeWidth="1.4" />

      {/* Source nodes — left column */}
      {([
        [120, 80,  'CRM'],
        [120, 170, 'ECOMMERCE'],
        [120, 260, 'LOGISTICS'],
      ] as [number, number, string][]).map(([x, y, l]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="5" fill="#0aa092" />
          <circle cx={x} cy={y} r="12" fill="none" stroke="#0aa092" strokeOpacity="0.25" />
          <text x={x + 18} y={y + 4} fill="rgba(255,255,255,0.65)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="0.07em">{l}</text>
        </g>
      ))}

      {/* Central AUTOMATE hub — larger, brighter */}
      <circle cx={580} cy={170} r="22" fill="rgba(12,202,217,0.15)" stroke="#0ccad9" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx={580} cy={170} r="8" fill="#0ccad9" />
      <circle cx={580} cy={170} r="36" fill="none" stroke="#0ccad9" strokeOpacity="0.12" />
      <text x={580} y={222} fill="rgba(255,255,255,0.8)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="0.1em" textAnchor="middle">AUTOMATE</text>

      {/* Outcome nodes — right column */}
      {([
        [1040, 80,  'DECISIONS'],
        [1040, 170, 'REPORTS'],
        [1040, 260, 'ACTIONS'],
      ] as [number, number, string][]).map(([x, y, l]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="5" fill="#0ccad9" />
          <circle cx={x} cy={y} r="12" fill="none" stroke="#0ccad9" strokeOpacity="0.3" />
          <text x={x - 18} y={y + 4} fill="rgba(255,255,255,0.75)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="0.07em" textAnchor="end">{l}</text>
        </g>
      ))}

      {/* Lane labels */}
      <text x="0" y="70" fill="rgba(255,255,255,0.3)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.12em">01 · CONNECT</text>
      <text x="0" y="160" fill="rgba(255,255,255,0.3)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.12em">02 · AUTOMATE</text>
      <text x="0" y="250" fill="rgba(255,255,255,0.3)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" letterSpacing="0.12em">03 · DELIVER</text>

      {/* Bottom dashed line */}
      {Array.from({ length: 40 }).map((_, i) => (
        <line key={i} x1={i * 30} y1={310} x2={i * 30 + 18} y2={310} stroke="rgba(255,255,255,0.08)" />
      ))}
    </svg>
  );
}
