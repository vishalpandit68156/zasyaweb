import Image from 'next/image';
import { EMAIL_SHOTS, fullSrc, type EmailFullId } from '@/data/emailShots';

/**
 * "Six lifecycle emails, at full height." — the panel grid from
 * `lp-lifecycle-email.dc.html`.
 *
 * Each cell is a fixed-height window onto a whole email that scrolls inside
 * itself, offer to footer. That is the point of the band and the reason it is
 * not another marquee: the marquee shows nineteen tops, this shows six wholes.
 *
 * ⚠️ SOURCES ARE LOCAL. The artboard hotlinks these from
 * `zasyasolutions.com/wp-content/uploads/`, the domain this site takes over —
 * every one would 404 at cutover. Same defect `EmailWorkMarquee` already
 * records. They are built by `scripts/build-email-shots.mjs`.
 *
 * `EmailFullId` is narrower than `EmailShotId` on purpose: only six creatives
 * carry a full-length variant, so referencing any other id here is a build
 * error rather than a broken image on a landing page.
 *
 * The scroll container is focusable so a keyboard can reach it, and it is
 * labeled, because an unlabelled scrollable region is a trap.
 */
const PANELS: EmailFullId[] = ['email-01', 'email-03', 'email-06', 'email-12', 'email-15', 'email-17'];

export function CampaignScroller() {
  return (
    <div className="v3-campaigns">
      {PANELS.map((id, i) => {
        const dim = EMAIL_SHOTS[id].full;
        return (
          <div
            key={id}
            className="v3-campaign-frame"
            tabIndex={0}
            role="group"
            aria-label={`Lifecycle email ${i + 1} of ${PANELS.length} — scroll to read the whole send`}
          >
            <Image
              src={fullSrc(id)}
              alt="A complete lifecycle email we designed and shipped, from the offer through to the footer"
              width={dim.w}
              height={dim.h}
              /* Matched to the 3 → 2 → 1 grid, measured against the 1330px
                 shell rather than the viewport: a third of it is ~442px, and
                 the widest a panel ever gets is one column at 390. The `30vw`
                 this replaced was declared against a grid that was silently
                 fitting five columns, so it over-fetched by 1.64× on desktop. */
              sizes="(max-width: 720px) 92vw, (max-width: 1080px) 47vw, 442px"
            />
          </div>
        );
      })}
    </div>
  );
}
