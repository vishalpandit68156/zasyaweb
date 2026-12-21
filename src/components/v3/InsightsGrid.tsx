'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, insightCategory, insightType } from '@/data';

/**
 * Filter sentinel for the format axis. Not a CategorySlug — deliberately, so a
 * stray guide value can never be mistaken for a topic — and namespaced so it
 * cannot collide with one.
 */
const GUIDES = 'type:guide';
import InsightCard, { type InsightCardData } from './InsightCard';
import { useInsightsFilter } from './InsightsBrowser';

/**
 * The filterable card grid on /insights — V4's `Insights.dc.html:92-273`, and
 * the successor to `InsightsFilter`, whose category logic it keeps.
 *
 * What carried over from that component, because it was the part worth having:
 * only offering chips that would return something (an empty filter is a dead
 * end the visitor discovers by clicking), the polite live count, and the empty
 * state with a working reset.
 *
 * ── Paging by reveal, not by slice ──────────────────────────────────────────
 *
 * The artboard draws a numbered pager. We show more on scroll instead, and
 * every matching card is rendered either way — off-page ones carry
 * `display:none` rather than being left out of the tree.
 *
 * That is the whole trick, and it is worth stating plainly: the corpus is
 * already in the payload (~90 headlines, no bodies — see `InsightCardData`),
 * so revealing more costs no network call. Slicing the array instead would
 * strip pages 2+ out of the HTML, and the posts would then be discoverable
 * only through the sitemap. Hidden `next/image` covers cost nothing either:
 * lazy loading is driven by intersection, and an element with `display:none`
 * never intersects, so their bytes are never requested.
 *
 * The IntersectionObserver is progressive enhancement over the button, not the
 * other way around. "Scroll to see more" is unreachable by keyboard alone, so
 * "Load more" is a real focusable control and the observer just clicks it for
 * you when you scroll.
 */

const PAGE_SIZE = 12;

export default function InsightsGrid({ posts }: { posts: InsightCardData[] }) {
  const { query, category, setCategory, clear } = useInsightsFilter();
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Only offer categories that would return something.
  const available = useMemo(() => {
    const present = new Set(posts.map((p) => insightCategory(p)));
    return CATEGORIES.filter((c) => present.has(c.slug));
  }, [posts]);

  // Format is a second axis, not a category. A Laravel security guide *is* web
  // development; putting "Guides" in CATEGORIES would force a format into a
  // taxonomy about subject and mislabel every guide. So it filters on type and
  // rides in the same chip row, and appears only once a guide exists.
  const hasGuides = useMemo(() => posts.some((p) => insightType(p) === 'guide'), [posts]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category === GUIDES) {
        if (insightType(post) !== 'guide') return false;
      } else if (category !== 'all' && insightCategory(post) !== category) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.desc.toLowerCase().includes(q) ||
        post.tag.toLowerCase().includes(q)
      );
    });
  }, [posts, category, query]);

  // A new filter is a new list — start it at the top of the first page rather
  // than however deep the previous one had been scrolled. Adjusted during
  // render rather than in an effect: an effect would paint the long list once
  // before trimming it, and React documents this exact case.
  // https://react.dev/reference/react/useState#storing-information-from-previous-renders
  const filterKey = `${category}\u0000${query}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setLimit(PAGE_SIZE);
  }

  const hasMore = shown.length > limit;
  const revealMore = useCallback(() => setLimit((n) => n + PAGE_SIZE), []);

  // Auto-reveal when the sentinel below the grid comes into view.
  const sentinel = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) revealMore();
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, revealMore]);

  const activeLabel = category === GUIDES ? 'Guides' : CATEGORIES.find((c) => c.slug === category)?.label;

  return (
    <div className="v3-ins">
      <div className="v3-ins-controls">
        <div className="v3-ins-chips" role="group" aria-label="Filter by category">
          <button
            type="button"
            data-chip
            data-on={category === 'all' ? '' : undefined}
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All
          </button>
          {hasGuides && (
            <button
              type="button"
              data-chip
              data-on={category === GUIDES ? '' : undefined}
              aria-pressed={category === GUIDES}
              onClick={() => setCategory(GUIDES)}
            >
              Guides
            </button>
          )}
          {available.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              data-chip
              data-on={category === cat.slug ? '' : undefined}
              aria-pressed={category === cat.slug}
              onClick={() => setCategory(cat.slug)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Announced politely so the count reaches a screen reader as it
            changes, without interrupting typing. */}
        <p className="v3-ins-count" role="status" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'article' : 'articles'}
          {category !== 'all' && activeLabel && ` in ${activeLabel}`}
          {query.trim() && ` matching “${query.trim()}”`}
        </p>
      </div>

      {shown.length === 0 ? (
        <div className="v3-ins-empty" id="insights-results">
          <p className="v3-ins-empty-title">No articles match your filters</p>
          <p className="v3-ins-empty-body">Try a different category or clear your search.</p>
          <button type="button" data-btn="out" onClick={clear}>
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="v3-ins-grid" id="insights-results">
            {shown.map((post, i) => (
              <InsightCard key={post.slug} insight={post} variant="grid" hidden={i >= limit} />
            ))}
          </div>

          {hasMore && (
            <div className="v3-ins-more">
              <div ref={sentinel} aria-hidden="true" />
              <button type="button" data-btn="out" onClick={revealMore}>
                Load more <em>↓</em>
              </button>
              <span className="v3-ins-more-count">
                Showing {Math.min(limit, shown.length)} of {shown.length}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
