import { SOLUTIONS } from './index';
import { LIFECYCLE_EMAIL } from './lifecycleEmail';

/**
 * The one rule about placeholder content: it must never reach an indexed site.
 *
 * ⚠️ THIS GUARDED IMAGE SLOTS ONLY UNTIL 2026-09-09. It now also holds a set of
 * placeholder FIGURES — `retention.stats` on `/email-marketing-agency`, transcribed
 * from a reference screenshot at the owner's direction while real numbers are
 * gathered. Same rule, higher stakes: a grey box is an absent promise, and a
 * fabricated revenue figure is a false one. `AGENTS.md` calls invented metrics
 * the one hard rule, and the site has shipped them once already.
 *
 * ── Why this file exists ────────────────────────────────────────────────────
 *
 * Before 2026-08-20 the empty asset slots on `/solutions/email-marketing-automation`
 * held `src: ""`, and `LogoStrip` / `ArtifactGallery` filter those out and
 * return `null`. That is a good failure mode — the page simply had no logo wall
 * and no gallery, and it read as a deliberate design rather than a broken one.
 * `../../zasya-strategy/02-proof-inventory.md` §4 is the rule behind it:
 * **empty beats fake.**
 *
 * Wiring labeled placeholders in gives up that safety in exchange for being
 * able to review the layout before the real files exist. That is a reasonable
 * trade *while the site is unindexed* and a bad one the day it goes live: a
 * grey box captioned "Klaviyo revenue dashboard" on a public page is worse than
 * no gallery at all, because it looks like a broken promise instead of an
 * absent one.
 *
 * A comment asking someone to remember would not survive the launch. A build
 * failure will.
 *
 * ── How it fails ────────────────────────────────────────────────────────────
 *
 * `NEXT_PUBLIC_ALLOW_INDEXING` is the single flag that already drives
 * robots.txt, the meta robots tag and the llms.txt crawler line. When it flips
 * to `'true'`, this throws at module load and the build stops with the exact
 * list of slots still holding a placeholder.
 *
 * To clear it: drop the real file, point `src` at it, and this passes. To
 * withdraw a slot instead, set `src: ''` — the renderers hide it again, which is
 * always a legitimate answer and never a workaround.
 *
 * ⚠️ DO NOT "FIX" A FAILING BUILD BY DELETING THIS CHECK. The failure is the
 * feature. If a launch is blocked on it, the correct move is `src: ''` on the
 * slots whose permission has not landed — the page has looked fine without them
 * for months.
 */

/** Anything served from here is scaffolding, not proof. */
export const PLACEHOLDER_PREFIX = '/assets/placeholders/';

export function isPlaceholder(src: string | undefined | null): boolean {
  return Boolean(src && src.startsWith(PLACEHOLDER_PREFIX));
}

/** Every slot still holding a placeholder, as `page → what it stands in for`. */
export function findPlaceholders(): string[] {
  const found: string[] = [];
  for (const solution of SOLUTIONS) {
    const where = `/solutions/${solution.slug}`;
    for (const logo of solution.logoStrip?.logos ?? []) {
      if (isPlaceholder(logo.src)) found.push(`${where} · logoStrip · ${logo.name}`);
    }
    for (const item of solution.artifacts?.items ?? []) {
      if (isPlaceholder(item.src)) found.push(`${where} · artifacts · ${item.alt}`);
    }
  }

  /* The lifecycle landing page keeps its copy in its own file, so it is walked
     separately rather than through SOLUTIONS. One flag covers the whole set —
     the figures are placeholders together or not at all.

     The `in` check, rather than a plain property read: `LIFECYCLE_EMAIL` is
     `as const`, so the flag's ABSENCE removes the property from the type and a
     direct `retention.placeholder` stops compiling. It is absent right now —
     the three retention figures ship by the owner's decision of 2026-09-11, see
     the note above them in `lifecycleEmail.ts`. This walk stays wired so that
     re-adding `placeholder: true` to that block is all it takes to block an
     indexed build again. */
  const retention: { placeholder?: boolean; stats: readonly { value: string; label: string }[] } =
    LIFECYCLE_EMAIL.retention;
  if (retention.placeholder) {
    for (const stat of retention.stats) {
      found.push(`/email-marketing-agency · retention stat · ${stat.value} ${stat.label}`);
    }
  }

  return found;
}

/**
 * Throws when the site is about to be indexed with placeholders still in place.
 *
 * Called from `src/app/layout.tsx`, which every route renders through — so
 * there is no page that can be built around it.
 */
export function assertNoPlaceholders(): void {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') return;
  const found = findPlaceholders();
  if (found.length === 0) return;
  throw new Error(
    `NEXT_PUBLIC_ALLOW_INDEXING is true, but ${found.length} placeholder(s) are still wired.\n` +
      `A grey box captioned with a client's name must not be published, and a\n` +
      `figure we cannot source must not be published at all.\n\n` +
      found.map((f) => `  - ${f}`).join('\n') +
      `\n\nAssets: drop the real files and update src, or set src: '' to hide the slot again.\n` +
      `Figures: put the row in ../../zasya-strategy/00-claims-register.md §E, then replace\n` +
      `the value and delete the placeholder flag. If it has no source, delete the figure.\n` +
      `See src/data/placeholders.ts.`
  );
}
