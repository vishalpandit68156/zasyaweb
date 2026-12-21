'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ShortVideo } from '@/data/lifecycleEmail';

/**
 * A row of YouTube Shorts, scrolled sideways.
 *
 * WHY A SCROLLER AND NOT A TRANSFORM CAROUSEL. The track is a native
 * `overflow-x` row with scroll-snap, so touch swipe, trackpads and shift-wheel
 * work with no JS at all; the buttons only call `scrollBy`. Every card stays in
 * the DOM and in the tab order — nothing is `inert` the way a one-at-a-time
 * carousel has to be.
 *
 * WHY A POSTER UNTIL CLICKED. Eight YouTube iframes cost several MB of script
 * before anyone presses play. Each card is a button over a still; the player is
 * mounted only for the card that was clicked, from `youtube-nocookie.com`
 * because the site has no consent banner and the nocookie host sets nothing
 * until playback.
 *
 * POSTERS ARE THE SHORT'S THUMBNAIL, not a video frame. YouTube serves the
 * thumbnail set in Studio only in landscape: `maxresdefault.jpg` is 1280×720
 * with the 9:16 cover centred on a blurred copy of itself, and
 * `object-fit: cover` crops back to the cover. (`oar*.jpg` are vertical but
 * are frames from the video, and `oardefault` is a grey placeholder for any
 * Short with a designed cover — checked 2026-10-28. Do not switch to them.)
 *
 * ⚠️ `unoptimized`, ON PURPOSE. Two reasons:
 *   · Freshness. A thumbnail changed in Studio keeps its URL, and the
 *     optimizer holds images for `minimumCacheTTL` (30 days, next.config.ts) —
 *     a cover set on a new Short would not show for a month. YouTube's CDN
 *     serves the current one.
 *   · Sharpness. The optimizer resizes the WHOLE landscape image before the
 *     card crops it, so a card-width request leaves ~200 real pixels for the
 *     cover. The original keeps all 405.
 * The cost is the 1280px JPEG (~110–170KB) per card, lazy-loaded.
 *
 * No breakpoints: the card width is a clamp, so the row shows more or fewer
 * cards as the shell narrows and the two allowed media queries stay unspent.
 */

interface Props {
  items: ShortVideo[];
  /** Accessible name for the scroller region. */
  label?: string;
  /** Rendered on the arrows' row, pushed to its far end — the channel link. */
  action?: ReactNode;
}

export function ShortsSlider({ items, label = 'YouTube Shorts', action }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    // 2px of slack: snap and subpixel widths rarely land on exactly 0 or max.
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, [sync]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    // One card plus its gap, read from the layout so it follows the clamp.
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const by = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * by, behavior: reduced ? 'auto' : 'smooth' });
  };

  if (items.length === 0) return null;

  return (
    <div className="v3-shorts" role="region" aria-label={label}>
      <ul ref={trackRef} className="v3-shorts-track">
        {items.map((v) => (
          <li key={v.id} className="v3-shorts-item">
            <div className="v3-shorts-frame">
              {playing === v.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="v3-shorts-poster"
                  onClick={() => setPlaying(v.id)}
                  aria-label={`Play: ${v.title}`}
                >
                  <Image
                    src={v.thumb ?? `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`}
                    alt=""
                    fill
                    unoptimized
                  />
                  <span className="v3-shorts-play" aria-hidden="true" />
                </button>
              )}
            </div>
            <h3 className="v3-shorts-title">{v.title}</h3>
          </li>
        ))}
      </ul>
      <div className="v3-shorts-controls">
        <button
          type="button"
          className="v3-cq-btn"
          onClick={() => step(-1)}
          disabled={atStart}
          aria-label="Previous videos"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className="v3-cq-btn"
          onClick={() => step(1)}
          disabled={atEnd}
          aria-label="Next videos"
        >
          <span aria-hidden="true">→</span>
        </button>
        {action && <div className="v3-shorts-action">{action}</div>}
      </div>
    </div>
  );
}
