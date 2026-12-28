'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FeaturedClient } from '@/data';
import { Button, PulseDot } from './Primitives';

/**
 * Named client quotes, one at a time.
 *
 * Two looks, picked by the ground the page puts it on:
 * - `band`: the dark homepage testimonial, with a portrait column on the left.
 *   The caller wraps it in a dark `Section`.
 * - `card`: a light pulled quote with a small portrait. Used on light grounds,
 *   so a page's light/dark rhythm is not broken by a dark band.
 *
 * With more than one client it rotates (WCAG 2.2.2): pauses on hover and on
 * keyboard focus, has a visible pause button, and never autoplays under
 * `prefers-reduced-motion`. Every slide sits in the same grid cell, so the
 * figure is always as tall as its longest quote and nothing below it jumps.
 *
 * Quotes come from `FeaturedClient.quote`, which resolves from TESTIMONIALS by
 * id. Never pass a trimmed or edited quote in: a paraphrase counts as fabricated.
 */

const INTERVAL_MS = 8000;
/** Past this length the band quote drops a size step. Henry's quote is about
 *  three times Eugene's, and at 40px it would run to nine lines. */
const LONG_QUOTE = 180;

interface Props {
  clients: FeaturedClient[];
  variant?: 'band' | 'card';
  /** Accessible name for the carousel region. */
  label?: string;
}

export default function ClientQuoteCarousel({ clients, variant = 'band', label = 'What clients say' }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  const count = clients.length;
  const rotating = count > 1;
  const playing = rotating && !paused && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, count]);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  if (count === 0) return null;

  const slides = clients.map((c, i) => (
    <Slide key={c.name} client={c} variant={variant} active={i === index} position={`${i + 1} of ${count}`} rotating={rotating} />
  ));

  if (!rotating) {
    return <div className={`v3-cq v3-cq--${variant}`}>{slides}</div>;
  }

  return (
    <section
      ref={rootRef}
      className={`v3-cq v3-cq--${variant}`}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="v3-cq-track" aria-live={playing ? 'off' : 'polite'}>
        {slides}
      </div>
      <div className="v3-cq-controls">
        <button
          type="button"
          className="v3-cq-btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play quotes' : 'Pause quotes'}
        >
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        </button>
        <div className="v3-cq-dots">
          {clients.map((c, i) => (
            <button
              key={c.name}
              type="button"
              className="v3-cq-dot"
              aria-label={`Show quote ${i + 1} of ${count}: ${c.name}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Slide({
  client: c,
  variant,
  active,
  position,
  rotating,
}: {
  client: FeaturedClient;
  variant: 'band' | 'card';
  active: boolean;
  position: string;
  rotating: boolean;
}) {
  const role = [c.title, c.company].filter(Boolean).join(' · ');
  const meta = c.meta?.join(' · ');
  const size = variant === 'band' ? 116 : 56;
  const long = c.quote.length > LONG_QUOTE;
  const [openRaw, setOpen] = useState(false);
  const open = openRaw && active;
  const clampable = c.quote.length > 150;

  // §10: never a stock face on a named person. A real photo, or the initial.
  // Either is decorative: the name beside it is the attribution.
  const portrait = c.photo ? (
    <Image src={c.photo} alt="" width={size} height={size} sizes={`${size}px`} className="v3-cq-photo" />
  ) : (
    <span className="v3-quote-monogram v3-cq-monogram" aria-hidden="true">
      {c.name.trim().charAt(0)}
    </span>
  );

  return (
    <figure
      className="v3-cq-slide"
      data-active={active || undefined}
      aria-hidden={rotating && !active ? true : undefined}
      inert={rotating && !active ? true : undefined}
      {...(rotating ? { role: 'group', 'aria-roledescription': 'slide', 'aria-label': position } : {})}
    >
      {variant === 'band' ? (
        <div className="v3-quote">
          <div className="v3-quote-who">
            {portrait}
            <p className="v3-quote-name">{c.name}</p>
            <p className="v3-quote-meta">{role}</p>
          </div>
          <div className="v3-quote-main">
            <p className="v3-eyebrow v3-eyebrow--dot">
              <PulseDot />
              {c.eyebrow}
            </p>
            <blockquote className={`v3-quote-text${long ? ' v3-quote-text--long' : ''}`}>{c.quote}</blockquote>
            {meta && <p className="v3-cq-meta">{meta}</p>}
            {c.caseHref && (
              <Button href={c.caseHref} variant="ghost">
                Read the ecosystem story
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="v3-cq-card" data-open={open || undefined} data-clamp={clampable || undefined}>
          <p className="v3-snippet-label">{c.eyebrow}</p>
          <blockquote className="v3-snippet-quote">&ldquo;{c.quote}&rdquo;</blockquote>
          {clampable && (
            <button type="button" className="v3-cq-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? 'Show less' : 'Read more'}
            </button>
          )}
          <figcaption className="v3-cq-by">
            {portrait}
            <span className="v3-cq-by-text">
              <b>{c.name}</b>
              <span>{role}</span>
              {meta && <span className="v3-cq-by-meta">{meta}</span>}
            </span>
          </figcaption>
        </div>
      )}
    </figure>
  );
}
