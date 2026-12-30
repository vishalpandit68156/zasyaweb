/**
 * Hero hologram for /services/web-development.
 *
 * Illustration only: three translucent browser planes stacked in perspective,
 * rising from a projector disc on a beam of light. No words, figures or clients.
 * Drawn in SVG so it stays sharp and fades into the hero ground; decorative,
 * so hidden from assistive tech.
 */
export default function HologramHeroArt() {
  const plane = (y: number, o: number, k: string) => (
    <g key={k} transform={`translate(0 ${y})`} opacity={o}>
      <path d="M150 120 L450 120 L520 200 L80 200 Z" fill="url(#hg-fill)" stroke="#10d9a3" strokeWidth="1.5" />
      <path d="M150 120 L450 120 L460 132 L140 132 Z" fill="#10d9a3" opacity="0.28" />
      <circle cx="162" cy="126" r="2.6" fill="#10d9a3" />
      <circle cx="173" cy="126" r="2.6" fill="#10d9a3" opacity="0.7" />
      <circle cx="184" cy="126" r="2.6" fill="#10d9a3" opacity="0.45" />
      <path d="M118 158 L270 158 M112 170 L236 170 M104 182 L200 182" stroke="#10d9a3" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M318 152 L440 152 L452 184 L310 184 Z" fill="none" stroke="#10d9a3" strokeWidth="1.4" opacity="0.9" />
    </g>
  );
  return (
    <div className="lpx-hero-img lpx-holo" aria-hidden="true">
      <svg viewBox="0 0 600 560" width="600" height="560" role="presentation" focusable="false">
        <defs>
          <linearGradient id="hg-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#10d9a3" stopOpacity="0.30" />
            <stop offset="1" stopColor="#10d9a3" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="hg-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#10d9a3" stopOpacity="0.45" />
            <stop offset="1" stopColor="#10d9a3" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="hg-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#10d9a3" stopOpacity="0.55" />
            <stop offset="1" stopColor="#10d9a3" stopOpacity="0" />
          </radialGradient>
          <pattern id="hg-scan" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill="#10d9a3" opacity="0.18" />
          </pattern>
        </defs>
        <ellipse cx="300" cy="470" rx="230" ry="46" fill="url(#hg-disc)" />
        <ellipse cx="300" cy="470" rx="190" ry="36" fill="none" stroke="#10d9a3" strokeWidth="1.5" opacity="0.8" />
        <ellipse cx="300" cy="470" rx="130" ry="24" fill="none" stroke="#10d9a3" strokeWidth="1" opacity="0.5" />
        <path d="M150 470 L230 130 L370 130 L450 470 Z" fill="url(#hg-beam)" />
        <g className="lpx-holo-planes">
          {plane(250, 0.55, 'a')}
          {plane(130, 0.8, 'b')}
          {plane(10, 1, 'c')}
        </g>
        <rect x="60" y="20" width="480" height="470" fill="url(#hg-scan)" opacity="0.5" />
      </svg>
    </div>
  );
}
