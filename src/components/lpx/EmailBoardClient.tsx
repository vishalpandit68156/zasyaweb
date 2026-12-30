'use client';

import { useState } from 'react';

/** Poster with a pill; the video mounts only after the click. */
export function PosterVideo({ poster, src, label, pill }: { poster?: string; src: string; label: string; pill: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <div className="em-film">
        <video controls autoPlay playsInline aria-label={label}>
          <source src={src} type="video/mp4" />
        </video>
      </div>
    );
  }
  return (
    <div className="em-film">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {poster && <img src={poster} alt="" loading="lazy" decoding="async" />}
      <button type="button" className="em-film-btn" onClick={() => setOn(true)}>
        <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M1 1l10 6-10 6z" fill="currentColor" /></svg>
        {pill}
      </button>
    </div>
  );
}

export interface ShortItem { id: string; title: string; thumb?: string }

/** Four shorts: poster until clicked, then the nocookie player. */
export function ShortsFour({ items }: { items: ShortItem[] }) {
  const [on, setOn] = useState<string | null>(null);
  return (
    <ul className="em-shorts">
      {items.map((s) => (
        <li key={s.id}>
          <div className="em-short-poster">
            {on === s.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`}
                title={s.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setOn(s.id)} aria-label={`Play: ${s.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.thumb ?? `https://i.ytimg.com/vi/${s.id}/maxresdefault.jpg`} alt="" loading="lazy" decoding="async" />
              </button>
            )}
          </div>
          <button type="button" className="em-short-cap" onClick={() => setOn(s.id)}>
            <span className="em-play" aria-hidden="true">
              <svg viewBox="0 0 12 14" width="11" height="13"><path d="M1 1l10 6-10 6z" fill="currentColor" /></svg>
            </span>
            <span>{s.title}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
