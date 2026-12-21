import { SERVICES, SOLUTIONS } from '@/data';
import { mergedSlugs } from '@/data/mergedPages';

/**
 * Solutions that still have their own page (T-28775). The rest 301 to a
 * canonical (see `mergedPages.ts`), so listings, related rows and the footer
 * read this instead of SOLUTIONS and never link to a redirecting URL.
 */
const MERGED_SOLUTIONS = new Set(mergedSlugs('solutions'));
export const LIVE_SOLUTIONS = SOLUTIONS.filter((s) => !MERGED_SOLUTIONS.has(s.slug));

const MERGED_SERVICES = new Set(mergedSlugs('services'));
/** Services that still have their own page (`ai-workflow-automation` 301s to /services/ai-automation/). */
export const LIVE_SERVICES = SERVICES.filter((s) => !MERGED_SERVICES.has(s.slug));
