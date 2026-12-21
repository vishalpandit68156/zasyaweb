import type { TocItem } from '@/lib/toc';

/**
 * "On this page" — the article's h2 outline. Sits in the left margin of the
 * 820px column above 1080, and folds into a disclosure above it below.
 *
 * ── FEWER THAN TWO ENTRIES RENDERS NOTHING ──────────────────────────────────
 * A one-row table of contents is noise, and several WordPress posts carry no
 * h2 at all. The page checks the same condition to decide whether to wrap the
 * body in `.v3-artgrid`, because an article with no TOC must not pay the
 * grid's 208px side floors — two articles side by side would otherwise have
 * different measures for no visible reason.
 *
 * Server-rendered, and the anchors are minted at ISR time in lib/toc.ts — no
 * client-side DOM walk, nothing to hydrate, and no active-section observer.
 * The reading progress bar is the position affordance; if an active state is
 * ever wanted, extend THAT component rather than adding a second scroll
 * listener. (AGENTS.md records `RevealWrapper` being deleted for mounting an
 * IntersectionObserver on every page to observe nothing.)
 *
 * The <details> is `open` at every width. Folding it on small screens would
 * need a client `matchMedia`, which would put the number 1080 in a second
 * place and add a hydration flash for no gain.
 */
export default function ArticleToc({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;

  return (
    <nav className="v3-arttoc" aria-labelledby="v3-arttoc-label">
      <details open>
        <summary id="v3-arttoc-label" className="v3-eyebrow">
          On this page
        </summary>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
