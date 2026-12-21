import type { Metadata } from 'next';

/**
 * Social card metadata for a route that sets its own `openGraph`.
 *
 * WHY THIS EXISTS. Next replaces the parent `openGraph` object wholesale the
 * moment a child sets one — not field by field. The bundled docs say it
 * outright: "All `openGraph` fields from `app/layout.js` are **replaced** in
 * `app/blog/page.js` because `app/blog/page.js` sets `openGraph` metadata"
 * (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md`).
 *
 * Every detail route did set one — `{ title, description, url }` — so all of
 * them silently dropped the root's `og:image`, `og:type`, `og:site_name` and
 * `og:locale`, and none of them ever set `twitter`, so the card title fell back
 * to the site-wide default and contradicted the page's own `<title>`.
 *
 * That is nine route families — solutions, services, industries, products, case
 * studies, insights, wedges and /about — and it is invisible in the app: the
 * page looks right, and only a paste into LinkedIn, Slack, WhatsApp, iMessage or
 * Gmail shows a bare link. Outreach is exactly that paste.
 *
 * The docs prescribe this same fix: pull the shared nested fields into one
 * variable and spread it. Keeping it in a function rather than a bare object
 * means the per-page `title`/`description`/`url` cannot be forgotten, and the
 * `twitter` block cannot drift away from the `openGraph` one.
 *
 * THE IMAGE IS NAMED, NOT INHERITED. `src/app/opengraph-image.tsx` is a file
 * convention, and the convention only reaches a route that has not replaced the
 * object. Since these routes have, the path is stated. `metadataBase` in
 * `src/app/layout.tsx` resolves it to an absolute URL, which is what every
 * scraper requires.
 */

/**
 * The generated 1200x630 card. Mirrors `alt` in `src/app/opengraph-image.tsx`.
 *
 * THE TRAILING SLASH IS LOAD-BEARING. `trailingSlash: true` in `next.config.ts`
 * makes `/opengraph-image` a 308 to `/opengraph-image/`. Scrapers are not
 * browsers and several will not follow a redirect for an image, so the slashed
 * form is stated. Verified: `/opengraph-image` → 308, `/opengraph-image/` → 200
 * `image/png`.
 */
export const OG_IMAGE = {
  url: '/opengraph-image/',
  width: 1200,
  height: 630,
  alt: 'Zasya Solutions — Connected digital ecosystems that create value',
};

/**
 * What a `generateMetadata` returns for a slug that does not resolve.
 *
 * WHY `return {}` IS WRONG. An empty object does not mean "no metadata" — it
 * means "inherit the parent's", and Next then hands the page the ROOT object
 * wholesale: the homepage's title, its description, and an `openGraph` carrying
 * `url: 'https://zasyasolutions.com/'` and the site card. So a 404 at
 * `/solutions/typo` announced itself as the homepage to every scraper, and a
 * crawler that reached it saw an indexable page with a canonical-less card.
 *
 * Five routes returned `{}` (industries, insights, solutions, products and the
 * wedge offers) while two already returned this exact object by hand
 * (`services/[slug]`, `case-studies/[slug]`). Naming it once is what stops the
 * next dynamic route from picking the wrong one of the two patterns.
 *
 * `absolute` on the title suppresses the root `'%s — Zasya Solutions'`
 * template, which would otherwise append the brand to a string that already
 * ends in it.
 */
export const NOT_FOUND_META: Metadata = {
  title: { absolute: 'Not found — Zasya Solutions' },
  robots: { index: false, follow: false },
};

interface SocialMetaInput {
  /** The page's own title. Same string as the `<title>`, not the site default. */
  title: string;
  /** The page's own description. Same string as `meta[name=description]`. */
  description: string;
  /** Absolute canonical URL, trailing slash included to match `trailingSlash: true`. */
  url: string;
  /**
   * `article` for a published piece with an author and a date; `website`
   * otherwise. Only `/insights/[slug]` passes `article` today.
   */
  type?: 'website' | 'article';
  /**
   * THE THREE FIELDS `og:type=article` IS SUPPOSED TO COME WITH.
   *
   * `/insights/[slug]` declared `type: 'article'` and then shipped none of
   * them, so the card announced itself as an article with no date and no
   * byline. The values already existed on the page — `publishedIso`,
   * `modifiedIso` and the resolved author all go into the Article JSON-LD a few
   * lines below the metadata export — they just had nowhere to go in the OG
   * object.
   *
   * Optional, and emitted only when passed: on a `website` card these
   * properties are meaningless, and the other 20 callers pass nothing.
   * `publishedTime`/`modifiedTime` must be ISO 8601 — the human `date` string
   * ("Aug 28, 2026") is not a valid value.
   */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

/**
 * Returns the `openGraph` and `twitter` halves of a route's metadata, already
 * carrying the image, type, site name and locale that setting `openGraph` would
 * otherwise discard.
 *
 * Spread it into the returned object rather than nesting it:
 *
 *     return {
 *       title: s.seoTitle,
 *       description: s.seoDesc,
 *       alternates: { canonical: url },
 *       ...socialMeta({ title: s.seoTitle, description: s.seoDesc, url }),
 *     };
 */
/**
 * `BreadcrumbList` JSON-LD, with Home already at position 1.
 *
 * The visible `Breadcrumbs` component in the layout is presentation only — it
 * emits no structured data — so a page that does not build one of these ships
 * no breadcrumb markup at all. Six company routes were in that state.
 *
 *     <JsonLd data={breadcrumbLd([{ name: 'Team', url: '.../team/' }])} />
 */
export function breadcrumbLd(trail: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zasyasolutions.com/' },
      ...trail.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: c.name,
        item: c.url,
      })),
    ],
  };
}

/**
 * A whole static route's metadata from one set of strings.
 *
 * WHY THIS EXISTS. `socialMeta` has to be spread alongside `title`,
 * `description` and `alternates.canonical`, and every caller was writing the
 * same two long strings twice in the same object. Eleven company and index
 * routes were missing the spread entirely, so Next handed them the ROOT
 * openGraph object wholesale — including the homepage's title and
 * `url: 'https://zasyasolutions.com/'`. Pasting /careers into LinkedIn
 * produced a card for the homepage.
 *
 * Passing the strings once means the <title>, the meta description and the OG
 * card cannot disagree, which is the same "one name per thing" rule the data
 * layer already follows.
 *
 * Use `socialMeta` directly only where the three do NOT share a string, or
 * where the route is dynamic and builds its own object.
 */
export function pageMeta(
  { title, description, url, type = 'website' }: SocialMetaInput,
  /**
   * Suppress the root `template: '%s — Zasya Solutions'` for this one page.
   *
   * Almost never wanted: the template is what keeps one separator and one
   * brand token across the whole site, and passing a title that already spells
   * the brand shipped it twice on five routes (`/privacy-policy`,
   * `/refund-policy`, `/terms-and-conditions`, `/foundation` and the 404).
   * The exception is a title where the brand is the subject rather than the
   * signature — "About Zasya Solutions" is the phrase people search, and
   * appending the brand again to it reads as a stutter.
   *
   * The OG and Twitter cards keep the same string either way, so the social
   * card and the tab title cannot disagree.
   */
  titleAbsolute = false,
): Metadata {
  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    ...socialMeta({ title, description, url, type }),
  };
}

export function socialMeta({
  title,
  description,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
}: SocialMetaInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type,
      siteName: 'Zasya Solutions',
      locale: 'en_US',
      title,
      description,
      url,
      images: [OG_IMAGE],
      // Spread conditionally: Next emits `article:*` properties for any key
      // present, so an undefined value would ship an empty tag rather than no
      // tag. Only the article routes pass these.
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      ...(type === 'article' && authors?.length ? { authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
