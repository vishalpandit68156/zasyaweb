/**
 * Minimal server-side HTML sanitizer for first-party WordPress content merged
 * into /insights. This is NOT a general-purpose sanitizer for untrusted input —
 * it assumes the source is our own headless WordPress. It defends against
 * malformed markup and accidental script injection by:
 *   - dropping disallowed elements entirely (script/style/iframe/object/…)
 *   - stripping all on* event-handler attributes
 *   - neutralizing javascript:/data: URLs on href/src
 *
 * Runs server-side only (during ISR render). If WordPress ever accepts
 * third-party authors, replace this with a vetted library (isomorphic-dompurify).
 */

const BLOCKED_ELEMENTS = /<\s*(script|style|iframe|object|embed|form|link|meta|base|noscript)\b[\s\S]*?(<\/\s*\1\s*>|$)/gi;
const SELF_CLOSING_BLOCKED = /<\s*(script|style|iframe|object|embed|form|link|meta|base|noscript)\b[^>]*\/?\s*>/gi;
const EVENT_HANDLER_ATTR = /\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
const DANGEROUS_URL_ATTR = /\s+(href|src)\s*=\s*("\s*(javascript|data|vbscript):[^"]*"|'\s*(javascript|data|vbscript):[^']*'|(javascript|data|vbscript):[^\s>]+)/gi;

export function sanitizeWordPressHtml(html: string): string {
  if (!html) return '';
  let out = html;
  // Remove blocked elements (with content) then any stragglers.
  out = out.replace(BLOCKED_ELEMENTS, '');
  out = out.replace(SELF_CLOSING_BLOCKED, '');
  // Strip event handlers and dangerous URL schemes.
  out = out.replace(EVENT_HANDLER_ATTR, '');
  out = out.replace(DANGEROUS_URL_ATTR, '');
  return out;
}
