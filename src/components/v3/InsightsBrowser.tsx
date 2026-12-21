'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * Shared filter state for /insights.
 *
 * V4 moves the search field into the hero (`Insights.dc.html:42-45`) and
 * leaves the category chips down with the grid, two sections apart. They drive
 * one list, so they need one piece of state.
 *
 * A context is the cheap way to get it without turning the page into a client
 * component: a client provider can wrap *server-rendered* children, so the
 * featured mosaic between the hero and the grid keeps rendering on the server
 * and never enters the bundle. Only the search input, the grid and the
 * newsletter form ship JS.
 *
 * Deliberately not in the URL. `?q=` would make every keystroke a navigation
 * on a page whose entire corpus is already in the payload, and the site has no
 * `useSearchParams` anywhere — adding the first one for a filter that costs a
 * millisecond is a poor trade.
 */

interface InsightsFilterState {
  query: string;
  setQuery: (q: string) => void;
  category: string;
  setCategory: (c: string) => void;
  clear: () => void;
}

const InsightsFilterContext = createContext<InsightsFilterState | null>(null);

export function InsightsProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const value = useMemo<InsightsFilterState>(
    () => ({
      query,
      setQuery,
      category,
      setCategory,
      clear: () => {
        setQuery('');
        setCategory('all');
      },
    }),
    [query, category],
  );

  return <InsightsFilterContext.Provider value={value}>{children}</InsightsFilterContext.Provider>;
}

export function useInsightsFilter(): InsightsFilterState {
  const ctx = useContext(InsightsFilterContext);
  if (!ctx) {
    throw new Error('useInsightsFilter must be used inside <InsightsProvider>');
  }
  return ctx;
}
