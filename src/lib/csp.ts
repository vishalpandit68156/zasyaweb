/**
 * Content-Security-Policy helpers (T-28779).
 *
 * ⚠️ THE SITE SENDS NO CSP TODAY (checked: nothing in next.config.ts, src/proxy.ts,
 * or the live response headers). So there is no policy to widen, and emitting a
 * bare `script-src` here would BLOCK GA4, the DeskChime embed and every inline
 * script. This module therefore only knows how to widen a policy that exists:
 * with the env var unset it returns the policy untouched, and with no policy it
 * returns null. When a CSP is introduced (here or in Apache), pass it through
 * `mergeCsp` and the DialOnCloud widget origin joins it automatically, and only
 * when `NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC` is set.
 *
 * No imports: `next.config.ts` and the node tests both load this file.
 */

export type CspSources = Partial<Record<'script-src' | 'connect-src' | 'frame-src', string[]>>;

/** The origin of an https widget URL, or null for anything else. */
function httpsOrigin(src: string | undefined | null): string | null {
  const raw = (src ?? '').trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' ? u.origin : null;
  } catch {
    return null;
  }
}

/** What the widget needs allowed: its own origin, nothing else. {} when off. */
export function widgetCspSources(src: string | undefined | null): CspSources {
  const origin = httpsOrigin(src);
  if (!origin) return {};
  return { 'script-src': [origin], 'connect-src': [origin], 'frame-src': [origin] };
}

/**
 * Adds the widget origin to `base`. Null in, null out (there is no policy to
 * widen); env unset, `base` back unchanged. A directive that is absent is added
 * with the origin alone; one that exists gets the origin appended.
 */
export function mergeCsp(base: string | null, src: string | undefined | null): string | null {
  if (base === null) return null;
  const add = widgetCspSources(src);
  const names = Object.keys(add) as Array<keyof CspSources>;
  if (names.length === 0) return base;

  const parts = base.split(';').map((p) => p.trim()).filter(Boolean);
  for (const name of names) {
    const origins = add[name]!;
    const i = parts.findIndex((p) => p === name || p.startsWith(`${name} `));
    if (i === -1) parts.push(`${name} ${origins.join(' ')}`);
    else parts[i] = `${parts[i]} ${origins.filter((o) => !parts[i].split(/\s+/).includes(o)).join(' ')}`.trim();
  }
  return parts.join('; ');
}
