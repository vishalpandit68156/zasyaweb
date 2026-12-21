'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { EMAIL_SHOTS, topSrc, type EmailShotId } from '@/data/emailShots';

/**
 * The "Three stages, one data path." block from `lp-lifecycle-email.dc.html`.
 *
 * ── The shape is the board's, the semantics are not ─────────────────────────
 *
 * Tabs run in a wrapping ROW above the panel — not a vertical rail, which is
 * what this component was first built as. The panel underneath is two columns
 * with an accent border-top: the argument on the left, two of the creatives
 * that stage produces on the right.
 *
 * The board draws `role="tablist"` and `aria-selected` and nothing else — no
 * roving tabindex, no arrow keys, no panel binding. Those are added here:
 * arrow keys move between tabs, only the active tab is in the tab order, and
 * the panel is bound to its tab by id. A tablist you can only reach with a
 * mouse is a tablist that fails on a phone with a keyboard attached.
 *
 * ⚠️ `signal` IS THE POINT OF THE BLOCK. "Fires on · live inventory" is this
 * page's whole argument in three words — the flow fires on operational state
 * rather than on a site event. It sits over its own hairline for that reason.
 * Do not drop it to save a row.
 *
 * ⚠️ IMAGES ARE LOCAL. The board's `F[]` list hotlinks
 * `zasyasolutions.com/wp-content/uploads/`, which is the domain this site takes
 * over — every one 404s at cutover. `EmailWorkMarquee` already records the same
 * defect. These are built into `public/assets/emails/` by
 * `scripts/build-email-shots.mjs`, and `images` is typed against its manifest —
 * so an id that no longer exists is a build error, not a broken `<img>` inside
 * a `'use client'` component on a landing page.
 *
 * Nothing here carries a figure and nothing may: these are stage names and the
 * data each stage reads, not measurements.
 */
export interface Stage {
  n: string;
  label: string;
  title: string;
  body: string;
  signal: string;
  /** The pair of creatives shown beside this stage, by manifest id. */
  images: [EmailShotId, EmailShotId];
}

export default function StageSwitcher({ stages, cta }: { stages: Stage[]; cta?: ReactNode }) {
  const [active, setActive] = useState(0);

  if (stages.length === 0) return null;
  const current = stages[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next =
      e.key === 'ArrowRight'
        ? (active + 1) % stages.length
        : (active - 1 + stages.length) % stages.length;
    setActive(next);
    document.getElementById(`stage-tab-${next}`)?.focus();
  };

  return (
    <div className="v3-stages">
      <div className="v3-stages-tabs" role="tablist" aria-label="Lifecycle stages" onKeyDown={onKey}>
        {stages.map((stage, i) => (
          <button
            key={stage.label}
            id={`stage-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="lifecycle-stage-panel"
            tabIndex={i === active ? 0 : -1}
            className={`v3-stages-tab${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="v3-stages-n">{stage.n}</span>
            <span className="v3-stages-label">{stage.label}</span>
          </button>
        ))}
      </div>

      <div
        id="lifecycle-stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${active}`}
        className="v3-stages-panel"
        data-r="split"
        tabIndex={0}
      >
        <div className="v3-stages-copy">
          {/* "Stage 01 · Grow", not "Grow". The board carries the number down
              from the tab into the panel, which is what tells you which of the
              three you are reading when the tab row has scrolled off. */}
          <p className="v3-stages-eyebrow">
            Stage {current.n} · {current.label}
          </p>
          <h3 className="v3-stages-title">{current.title}</h3>
          <p className="v3-stages-body">{current.body}</p>
          <p className="v3-stages-signal">
            Fires on · <span>{current.signal}</span>
          </p>
          {cta && <div className="v3-stages-cta">{cta}</div>}
        </div>

        {/* Two sends from this stage, overlapping. Decorative — the copy beside
            them carries the meaning — so they are described generically rather
            than captioned with claims about individual campaigns.

            ⚠️ THE ALT USED TO NAME THE STAGE, and that contradicted the comment
            directly above it: "a lifecycle email from the retain stage" IS a
            claim about the individual campaign, asserting that this specific
            send is a retention send. The pairing below is chosen to sit
            sensibly beside each stage, but only the welcome sends are verifiable
            as such, so the alt says what we can stand behind and no more. */}
        <div className="v3-stages-art">
          {current.images.map((id, i) => (
            <span key={id} className={`v3-stages-shot v3-stages-shot--${i === 0 ? 'a' : 'b'}`}>
              <Image
                src={topSrc(id)}
                alt="A lifecycle email we designed and shipped"
                width={EMAIL_SHOTS[id].top.w}
                height={EMAIL_SHOTS[id].top.h}
                /* The shots are WIDEST at 1080, where `[data-r="split"]` folds
                   the panel to one column and 48% of it is 461px — the previous
                   `24vw` under-declared that by 1.78×, which is why they were
                   softest exactly where they were biggest. */
                sizes="(max-width: 720px) 43vw, (max-width: 1080px) 48vw, 310px"
              />
            </span>
          ))}
          <span className="v3-stages-fade" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
