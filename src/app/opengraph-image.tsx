import { ImageResponse } from 'next/og';

// Site-wide social share card (1200x630). Inherited by every route unless a
// segment defines its own opengraph-image. Brand colors mirror the V2 theme.
//
// ⚠️ THE POSITIONING IS PAINTED INTO THIS IMAGE, not just described by it. Until
// 2026-09-02 the card read "Meaningful automation for modern businesses" — a
// tagline that appears nowhere in `../../zasya-strategy/` and had been retired
// from every page but never from the picture. This is the most-seen Zasya
// surface off-site: it is what renders in LinkedIn, Slack, WhatsApp and iMessage
// whenever anyone pastes a link, including in outreach. Keep `alt` and the
// painted line saying the same thing, and keep both matching `OG_IMAGE.alt` in
// `src/lib/seo.ts`.
export const alt = 'Zasya Solutions — Connected digital ecosystems that create value';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0d2528',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 44, height: 44, borderRadius: 6, background: '#10d9a3' }} />
          <div style={{ fontSize: 30, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
            Zasya Solutions
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em', maxWidth: 940 }}>
            <span style={{ color: '#ffffff' }}>Connected digital ecosystems&nbsp;</span>
            <span style={{ color: '#10d9a3' }}>that create value</span>
          </div>
          <div style={{ fontSize: 28, color: '#8aa8a8', lineHeight: 1.4, maxWidth: 860 }}>
            We build and connect your systems, automate the manual work and help you grow.
            One group, three brands.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ height: 6, width: 56, background: '#10d9a3' }} />
          <div style={{ fontSize: 24, color: '#8aa8a8', letterSpacing: '0.02em' }}>
            zasyasolutions.com
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
