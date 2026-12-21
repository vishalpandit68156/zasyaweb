'use client';

import { useInsightsFilter } from './InsightsBrowser';

/**
 * The hero's search field (`Insights.dc.html:42-45`).
 *
 * It sits inside the dark hero and filters the grid two sections below,
 * through `InsightsProvider`. `type="search"` rather than the artboard's
 * `type="text"`: it earns the browser's clear button for free, which the
 * artboard has no equivalent of.
 *
 * The magnifier is decorative — the label names the field for a screen reader,
 * so the icon carries `aria-hidden`.
 */
export default function InsightsSearchField() {
  const { query, setQuery } = useInsightsFilter();

  return (
    <div className="v3-ins-search">
      <label htmlFor="insights-search" className="v3-sr-only">
        Search articles, guides and notes
      </label>
      <svg
        className="v3-ins-search-icon"
        width="17"
        height="17"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <input
        id="insights-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles, guides & notes…"
        // The results land in the list below, which announces its own count.
        aria-controls="insights-results"
      />
    </div>
  );
}
