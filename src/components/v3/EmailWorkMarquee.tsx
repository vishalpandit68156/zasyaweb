import Image from 'next/image';
import { EMAIL_SHOTS, topSrc, type EmailShotId } from '@/data/emailShots';

/**
 * The email design portfolio — a continuous track of real creatives.
 *
 * WHY A TRACK AND NOT A GRID. These are full emails, several thousand pixels
 * tall. Cropped into a grid they become nineteen identical grey rectangles, and
 * there is no honest way to caption nineteen of them individually — none has a
 * metric of its own, and inventing one would need a register row it cannot
 * have. A moving row shows the top of each email, which is the part that
 * decides whether the rest gets read.
 *
 * WHY THE FILES ARE LOCAL. The artboard hotlinks these from
 * `zasyasolutions.com/wp-content/uploads/`. That is the domain this site takes
 * over, so every one of them 404s at cutover — the same defect AGENTS.md
 * records against `team.json`. They are built into `public/assets/emails/` by
 * `scripts/build-email-shots.mjs`.
 *
 * WHY `-top` AND NOT THE WHOLE EMAIL. The cell crops to roughly the first
 * screenful; shipping the full send here would download eight thousand pixels
 * to paint four hundred. The crop is cut to `CROP_ASPECT` in that script, which
 * is derived from this cell's own clamps — change them and read its comment.
 *
 * The track is rendered twice and animated to -50%, so the loop is seamless.
 * The second pass carries the same sources, so it resolves to the same
 * optimized URLs and paints from cache rather than popping in, and it is
 * `aria-hidden` so a screen reader hears nineteen items and not thirty-eight.
 *
 * Pauses on hover and on focus-within; under `prefers-reduced-motion` the
 * animation stops and the wrapper becomes a manual scroller (`v3.css`).
 */

/* Ordered by `scripts/build-email-shots.mjs`. Every creative in the set
   appears — the band is a survey, so breadth is the point. */
const SHOTS = Object.keys(EMAIL_SHOTS) as EmailShotId[];

const cellStyle: React.CSSProperties = {
  position: 'relative',
  display: 'block',
  flex: 'none',
  /* Grown 2026-09-09, when the /email-marketing-agency instance went full-bleed and
     the row stopped being confined to the 1330px shell.
     ⚠️ THE RATIO IS THE DEPENDENCY, not the numbers: `CROP_ASPECT` in
     `scripts/build-email-shots.mjs` is 2.2 and the shipped `-top` files are cut
     to it. These clamps hold at 2.0 mid-clamp — the same ratio as the smaller
     cell they replace — so the crop still overfills the cell and nothing
     letterboxes. Push the height past 2.2× the width and it will. */
  width: 'clamp(200px,22vw,300px)',
  height: 'clamp(340px,44vw,540px)',
  overflow: 'hidden',
  background: 'var(--ink3)',
};

/* The bottom of every cell is a hard crop through the middle of an email. The
   scrim makes that read as "continues below" rather than as a rendering fault. */
const scrimStyle: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: 78,
  background: 'linear-gradient(transparent,rgba(7,34,27,.72))',
  pointerEvents: 'none',
};

export function EmailWorkMarquee({
  onDark = true,
  /**
   * Run the track right-to-left instead. `lp-lifecycle-email.dc.html` draws the
   * marquee twice — once under "Campaign design" and again, reversed, under
   * "Email design" — so the second pass reads as a different band rather than
   * as the same one repeated.
   */
  reverse = false,
}: { onDark?: boolean; reverse?: boolean }) {
  const frame = onDark ? 'var(--dline)' : 'var(--line)';
  const fade = onDark ? 'var(--ink)' : '#fff';

  const pass = (hidden: boolean) =>
    SHOTS.map((id, i) => (
      <span key={(hidden ? 'b' : 'a') + id} style={cellStyle}>
        <Image
          src={topSrc(id)}
          alt={
            hidden
              ? ''
              : `Email campaign template designed and built by Zasya Solutions (${i + 1} of ${SHOTS.length})`
          }
          width={EMAIL_SHOTS[id].top.w}
          height={EMAIL_SHOTS[id].top.h}
          sizes="(max-width: 720px) 176px, 236px"
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
        <span style={scrimStyle} />
      </span>
    ));

  return (
    <div
      className="v3-ew-wrap"
      style={{ position: 'relative', overflow: 'hidden', border: `2px solid ${frame}`, background: 'var(--ink2)' }}
    >
      <div className={`v3-ew-track${reverse ? ' v3-ew-track--rev' : ''}`}>
        {pass(false)}
        <div aria-hidden="true" style={{ display: 'contents' }}>
          {pass(true)}
        </div>
      </div>
      <span
        style={{
          position: 'absolute',
          inset: '0 auto 0 0',
          width: 'clamp(28px,6%,72px)',
          background: `linear-gradient(90deg,${fade},transparent)`,
          pointerEvents: 'none',
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: '0 0 0 auto',
          width: 'clamp(28px,6%,72px)',
          background: `linear-gradient(270deg,${fade},transparent)`,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
