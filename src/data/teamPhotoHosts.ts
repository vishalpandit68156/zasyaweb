/**
 * Hosts a FolioRipple team photo may be served from. One list, read by two
 * places that must agree: `images.remotePatterns` in next.config.ts (what the
 * optimizer will fetch) and `teamPhotoUrl()` in src/lib/folioripple.ts (what
 * the team page will try to render). A photo on any other host — a
 * LinkedIn-linked avatar, say — would be a 400 from the optimizer and a broken
 * image on /team, so the page shows initials for it instead.
 *
 * The bucket is the one that matters: the team API returns `profile_picture`
 * as an S3 URL. The global S3 hostname covers older uploads that come back in
 * that form. The two folioripple.com entries stay for media the API may proxy
 * later.
 */
export const TEAM_PHOTO_HOSTS = [
  'portfolio-system-assets.s3.eu-north-1.amazonaws.com',
  'portfolio-system-assets.s3.amazonaws.com',
  'folioripple.com',
  'www.folioripple.com',
] as const;
