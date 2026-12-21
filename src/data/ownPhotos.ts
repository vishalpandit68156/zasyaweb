/**
 * OUR OWN PHOTOGRAPHS — and why they are not in `photos.ts`.
 *
 * `photos.ts` is the LICENSED library. Its `Photo` type makes `credit`
 * mandatory and binds it to "<Photographer> · Unsplash";
 * `findUncreditedPhotos()` scans `ALL_PHOTOS` for the ones still on the service
 * credit. A first-party photograph has no photographer to credit and no license
 * to satisfy, so it would either sit in that list forever or be excluded from
 * the module's own census. Neither is true, so it lives here instead.
 *
 * ⚠️ NEVER GIVE ONE OF THESE A `credit`. BrandGuidelines §10 asks for a visible
 * credit on every LICENSED photograph. Writing "Photo · Unsplash" under a
 * picture of our own team would be a false statement about provenance, which is
 * the exact failure §10 exists to prevent, inverted.
 *
 * ⚠️ AND NEVER GIVE ONE THE `illustrative` BADGE. §10 4a's badge says "this
 * picture is not the system we built". These pictures ARE what they show. The
 * badge here would assert the opposite of the truth.
 *
 * §10 4a still binds the `alt`: it describes the picture and claims nothing.
 * No headcount and no date goes in a caption without a source — AGENTS.md's
 * "no invented metrics" does not stop at the body copy. Both captions below are
 * deliberately undated for that reason; add the month and year when whoever
 * took the picture confirms them.
 */

export interface OwnPhoto {
  /** Repo-local, under /public/assets. Never a remote host. */
  src: string;
  /** Describes the picture. Names no individual and claims nothing. */
  alt: string;
  /** The exported file's own pixels — the band asserts the same ratio in CSS. */
  width: number;
  height: number;
  /** Where and what. Ours, so it is a caption and never a license credit. */
  caption: string;
}

/**
 * Cut from the original at `1323x567+0+425` — the top 43% was sky. What sky
 * remains above the group is not slack, it is what the band's top fade
 * dissolves into; see `.v3-photoband[data-band="foundation"]` in v3.css.
 */
export const FOUNDATION_CHANSHAL: OwnPhoto = {
  src: '/assets/foundation/foundation-chanshal-cleanup.webp',
  width: 1323,
  height: 567,
  alt: 'About twenty people in outdoor jackets stand on a grassy mountain pass holding a Zasya Foundation banner, beside a road sign reading H.P.P.W.D. Chanshal Pass, with filled refuse sacks gathered on the ground in front of them.',
  caption: 'Chanshal Pass, Himachal Pradesh · a Zasya Foundation clean-up drive',
};

/**
 * Cut from the original at `5690x3197+0+330`, then resized to 2048 wide. The
 * ceiling and the tile floor are what the vertical fade eats; horizontally
 * there is nothing to give, which is why the team band masks its ends at 3%
 * and lets the scrim do the rest.
 */
export const TEAM_GROUP: OwnPhoto = {
  src: '/assets/team/team-group-photo.webp',
  width: 2048,
  height: 1151,
  alt: 'The Zasya team posed in three rows on a low stage at an indoor event, most in black t-shirts carrying the Zasya mark, with balloons behind them and two young children seated at the front.',
  caption: 'The Zasya team, at a company get-together',
};
