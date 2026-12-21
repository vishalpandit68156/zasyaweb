import { LOGO_ASSETS, type LogoAssetPath } from '@/data/logoAssets';

/**
 * How tall to draw a client mark so that a row of them reads evenly.
 *
 * A fixed height is the obvious rule and it is wrong, because marks are not the
 * same shape. The six in `LOGO_ASSETS` run from 7.41:1 (a long wordmark) to
 * 1.00:1 (a square lockup — an illustration with the name set underneath it).
 * At a shared 34px the wordmarks are comfortable and the square one is 34px
 * tall in total, which puts its name at about five pixels. It was legible in
 * the file and illegible on the page, and nothing in the build would have said
 * so.
 *
 * Constant AREA rather than constant height is how a logo wall is normally set:
 * solve `w × h = area` with `w / h` fixed, which is `h = √(area · h₀ / w₀)`.
 * The wide marks come out shorter and wider, the square one taller and
 * narrower, and every mark occupies the same amount of the row.
 *
 * The width cap still applies on top — see `.v3-logostrip-img` — so a mark that
 * would run past it is bounded there rather than here.
 */
export function logoBox(src: LogoAssetPath, area: number): { w: number; h: number } {
  const { w, h } = LOGO_ASSETS[src];
  const height = Math.round(Math.sqrt((area * h) / w));
  return { w: Math.round((height * w) / h), h: height };
}

/** The proof band on `/solutions/*`. Roughly a 34px wordmark, which is what it drew before. */
export const LOGO_AREA_STRIP = 4200;

/**
 * The wall under the email marquee on `/email-marketing-agency`.
 *
 * Was `LOGO_AREA_HERO = 2900` until 2026-09-09, when the marks moved out of the
 * hero and into their own card grid. A card gives a mark more room than a
 * wrapping row under an h1 did, so the area goes up — but the marks are still
 * height-clamped in CSS (`.lp-logos-mark img`), which is what actually stops a 7.41:1
 * wordmark and a 1:1 lockup reading as ragged beside each other. This constant
 * decides the ORDER within that clamp, not the absolute size.
 */
export const LOGO_AREA_WALL = 3400;
