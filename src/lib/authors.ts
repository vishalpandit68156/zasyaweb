import { getAuthor, type Insight } from '@/data';

/**
 * One byline resolver for both insight surfaces.
 *
 * This logic lived inside `app/insights/[slug]/page.tsx` as a private
 * `resolveAuthor()`. The V4 featured card prints the same byline on
 * `/insights`, and a second copy would be a second answer to "who wrote this"
 * — the exact failure AGENTS.md's "one name per thing" rule exists to stop.
 *
 * It carries `wpAuthorName` rather than importing it from `lib/wp.ts`, which
 * is where it used to live: the /insights cards are a client component, and
 * importing the WordPress fetch module for a five-token string helper would
 * pull the whole REST layer into the browser bundle.
 *
 * Two author sources, one rule: a *named human* gets Person schema and a
 * visible byline; anything else attributes to the organization. WordPress
 * carries the name inline as the `wp:Name` pseudo-slug; local insights point
 * at an `AUTHORS` record, which stays Organization while `placeholder` is true.
 */

export interface ResolvedAuthor {
  /** Byline as printed. Never empty. */
  displayName: string;
  /** JSON-LD `author` node — Person for a named human, Organization otherwise. */
  schema: Record<string, unknown>;
  /**
   * The AUTHORS record behind a named human, for surfaces that print more than
   * a byline — today only the article footer on /insights/[slug].
   *
   * Absent for `wp:` names (WordPress hands us a string and nothing else) and
   * for the Organization fallback. Nothing populates it right now, because the
   * only AUTHORS record is `placeholder: true` — which is the point: the
   * article footer grows a role and a bio the day a real author is added,
   * without a second lookup living next to this one.
   */
  profile?: { role?: string; bio?: string; linkedin?: string };
}

const ORGANIZATION = { '@type': 'Organization', name: 'Zasya Solutions' } as const;

/** Resolve a "wp:Name" pseudo-slug into a display author name. */
export function wpAuthorName(authorSlug?: string): string | null {
  return authorSlug?.startsWith('wp:') ? authorSlug.slice(3) : null;
}

export function resolveInsightAuthor(insight?: Pick<Insight, 'author'> | null): ResolvedAuthor {
  const wpName = wpAuthorName(insight?.author);
  if (wpName) {
    return {
      displayName: wpName,
      schema: { '@type': 'Person', name: wpName, worksFor: ORGANIZATION },
    };
  }

  const author = getAuthor(insight?.author);
  if (author && !author.placeholder && author.name) {
    return {
      displayName: author.name,
      schema: {
        '@type': 'Person',
        name: author.name,
        jobTitle: author.role,
        ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
        worksFor: ORGANIZATION,
      },
      profile: { role: author.role, bio: author.bio, linkedin: author.linkedin },
    };
  }

  return { displayName: 'Zasya Engineering team', schema: { ...ORGANIZATION } };
}

/** Just the byline, for cards that have no use for the schema half. */
export const insightAuthorName = (insight?: Pick<Insight, 'author'> | null): string =>
  resolveInsightAuthor(insight).displayName;
