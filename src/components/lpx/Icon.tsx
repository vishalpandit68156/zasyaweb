/**
 * Stroke icons for the lpx card tiles (decoration only; aria-hidden).
 * 24px grid, 1.7 stroke, currentColor, so the tile's CSS sets the colour.
 */
const P: Record<string, string> = {
  audit: 'M11 4a7 7 0 1 0 4.2 12.6L20 21M8 11h6M11 8v6',
  flows: 'M5 6h5v5H5zM14 13h5v5h-5zM10 8.5h2.5a2 2 0 0 1 2 2V13',
  calendar: 'M5 6h14v13H5zM5 10h14M9 4v4M15 4v4',
  segment: 'M4 6h16M7 12h10M10 18h4',
  plug: 'M9 4v5M15 4v5M7 9h10v3a5 5 0 0 1-10 0zM12 17v3',
  move: 'M4 8h13l-3-3M20 16H7l3 3',
  inbox: 'M4 13l2-7h12l2 7v5H4zM4 13h5l1 2h4l1-2h5',
  signal: 'M4 18l5-6 4 3 7-9M15 6h5v5',
  data: 'M5 7c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M16 6a3 3 0 0 1 0 5.5M18 19a5 5 0 0 0-3-4.6',
  bolt: 'M13 3L5 13h6l-1 8 8-10h-6z',
};
export default function Icon({ name }: { name: keyof typeof P | string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[name] ?? P.bolt} />
    </svg>
  );
}
