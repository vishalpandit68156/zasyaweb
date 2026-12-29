/**
 * Hero image for /services/custom-software-development.
 *
 * Illustration only: a glass business-portal window, a workflow card, an API
 * card and a database stack. It carries no figure, client or result. The edges
 * fade into the hero's own dark green so there is no visible box. Decorative,
 * so hidden from assistive tech; the page copy carries the meaning.
 */
/* eslint-disable @next/next/no-img-element */
export default function CodeHeroArt() {
  return (
    <div className="lpx-hero-img" aria-hidden="true">
      <img src="/images/custom-software-hero.webp" alt="" width={897} height={810} loading="eager" decoding="async" />
    </div>
  );
}
