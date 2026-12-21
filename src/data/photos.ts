/**
 * The licensed photography on the homepage and the case studies.
 *
 * ── What the license actually requires: nothing ──────────────────────────────
 *
 * ⚠️ THE PREVIOUS VERSION OF THIS COMMENT WAS WRONG, and a build gate was
 * built on it. It read "Unsplash's own terms require the photographer's name,
 * not just the service." They do not. Verified against unsplash.com/license on
 * 2026-09-11: *"No permission needed (though attribution is appreciated!)"*,
 * and in the longform, images may be used *"for free, including for commercial
 * purposes, without permission from or attributing the photographer or
 * Unsplash."* Attribution is encouraged, never required. (Unsplash+ is a
 * separate license; none of these seven are Unsplash+.)
 *
 * So `Photo · Unsplash` was never a license violation waiting to happen. It is
 * a credit to the service rather than the photographer — which BrandGuidelines
 * §10 ("every licensed photograph carries a visible credit") is satisfied by on
 * its own terms, and which the artboard itself shipped.
 *
 * ── Why the gate is gone ────────────────────────────────────────────────────
 *
 * `assertCreditsResolved()` used to throw at module load whenever
 * `NEXT_PUBLIC_ALLOW_INDEXING` was 'true', which made seven photographer names
 * a launch blocker on a false premise. The owner directed on 2026-09-11 that
 * the site become indexable with nothing withheld; the correct resolution, once
 * the license position was checked, is to stop blocking rather than to delete
 * seven photographs or invent seven names. The call is removed from
 * `src/app/layout.tsx`.
 *
 * `findUncreditedPhotos()` below is KEPT and still works. Upgrading these to
 * real names remains worth doing — it is what the photographers get out of the
 * arrangement, and `react-log.md` §4c was right that the IDs do not resolve
 * from the URL alone. Whoever downloaded them can read the names straight off
 * their Unsplash download history; then set `credit` to
 * "<Photographer> · Unsplash" and this list empties.
 *
 * ⚠️ NEVER INVENT A CREDIT. A wrong name attached to someone's photograph is
 * worse than the service credit it replaced. That is the one part of the
 * original warning that still stands.
 *
 * ── §10 4a: a photograph is never evidence ──────────────────────────────────
 *
 * Every `alt` below describes the picture and claims nothing about a system we
 * built. That caption belongs to a screenshot. Where a photo sits beside a
 * claim about our work it also carries a visible `illustrative` badge.
 */

export interface Photo {
  /** Unsplash photo id, for looking the photographer up. */
  id: string;
  src: string;
  /** Describes the photograph. Never asserts what it depicts is ours. */
  alt: string;
  /** "<Photographer> · Unsplash". SERVICE_CREDIT until a name is known. */
  credit: string;
}

/**
 * The credit shown when the photographer's name is not yet known. It is a real
 * credit, not a placeholder — the Unsplash license asks for nothing more. Named
 * `PLACEHOLDER_CREDIT` while a build gate treated it as unfinished work.
 */
export const SERVICE_CREDIT = 'Photo · Unsplash';

const u = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format`;

/** Keyed by the case-study slug it sits on. */
export const CASE_PHOTOS: Record<string, Photo> = {
  'trend-transport-logistics-automation': {
    id: 'photo-1698077671410-139c80ac4fb8',
    src: u('photo-1698077671410-139c80ac4fb8', 800, 520),
    alt: 'A line of heavy freight trucks at a depot',
    credit: SERVICE_CREDIT,
  },
  'myspacover-ecommerce-automation': {
    id: 'photo-1587293852726-70cdb56c2866',
    src: u('photo-1587293852726-70cdb56c2866', 800, 520),
    alt: 'A warehouse aisle stacked with pallets',
    credit: SERVICE_CREDIT,
  },
  'the-beard-club-ecommerce-platform': {
    id: 'photo-1511140973288-19bf21d7e771',
    src: u('photo-1511140973288-19bf21d7e771', 800, 520),
    alt: 'Someone shopping on a phone',
    credit: SERVICE_CREDIT,
  },
};

/** The operational photograph on the industries section. */
export const INDUSTRIES_PHOTO: Photo = {
  id: 'photo-1686061593213-98dad7c599b9',
  src: u('photo-1686061593213-98dad7c599b9', 900, 760),
  alt: 'A control room of live operational dashboards',
  credit: SERVICE_CREDIT,
};

/** The three insight cards, in the order the section renders them. */
export const INSIGHT_PHOTOS: Photo[] = [
  {
    id: 'photo-1553413077-190dd305871c',
    src: u('photo-1553413077-190dd305871c', 760, 460),
    alt: 'A workbench of tools laid out in rows',
    credit: SERVICE_CREDIT,
  },
  {
    id: 'photo-1758691737124-05c5bffe46f0',
    src: u('photo-1758691737124-05c5bffe46f0', 760, 460),
    alt: 'A loading bay seen from inside',
    credit: SERVICE_CREDIT,
  },
  {
    id: 'photo-1633098096956-afdc8bcc8552',
    src: u('photo-1633098096956-afdc8bcc8552', 760, 460),
    alt: 'Shipping containers stacked at a port',
    credit: SERVICE_CREDIT,
  },
];

const ALL_PHOTOS: Photo[] = [
  ...Object.values(CASE_PHOTOS),
  INDUSTRIES_PHOTO,
  ...INSIGHT_PHOTOS,
];

/**
 * Every photo still credited to the service rather than a photographer.
 *
 * Not a gate any more, and nothing calls it in a build — it is here for whoever
 * picks the names up from the Unsplash download history. Empty return means all
 * seven carry a real name.
 */
export function findUncreditedPhotos(): string[] {
  return ALL_PHOTOS.filter((p) => p.credit === SERVICE_CREDIT).map((p) => p.id);
}
