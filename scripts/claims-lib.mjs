/**
 * T-28863: the claims crawl's extractor and classifier, split out of
 * claims-crawl.mjs so tests/claimsCrawl.test.ts can run them on fixture HTML.
 *
 * Classes (anything else is UNMAPPED and fails the run):
 *   registered    a row in zasya-strategy/00-claims-register.md (named below)
 *   editorial     inside an /insights/ article: third-party or illustrative figures
 *   owner-review  a named (page, token) pair with no register row that the owner
 *                 must confirm or strip. Exact page + token (claims-allowlist.mjs)
 *   year / iso-date / date / term / step-label / error-code / read-time
 *                 explicit shape rules: a year, an ISO date, "Step 2", "Week 3",
 *                 a zero-padded step index "03", an HTTP code next to the word
 *                 error, "5 min read". Never a blanket "<100" or "range" pass.
 *   derived / structural / form-option / title / illustrative / third-party
 *                 as in T-28783, each tied to a page or a shape
 *   allowlisted   an exact (page, token) pair in claims-allowlist.mjs, reviewed:
 *                 a count of things on the page, a FAQ/process estimate, a legal
 *                 clause number. A result-verb context ("cut from 40 hours to 4",
 *                 "grew 3x") is NEVER allowlisted, whatever the pair.
 */
import { ALLOWLIST, OWNER_REVIEW } from './claims-allowlist.mjs';

export const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const squash = (s) => s.replace(/\s+/g, ' ').trim();
export const bodyText = (h) => squash(dec(h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')));

const UNIT = '(?:yrs?|years?|days?|weeks?|months?|hours?|hrs?|minutes?|mins?|engineers?|clients?|systems?|projects?|countries|people|teams?|brands?|working days|products?|customers?|partners?|stores?|integrations?|workflows?|flows?|ecosystems?|sites?|apps?|offices?|employees?|developers?|retailers?|merchants?|users?|orders?|shipments?|leads?|subscribers?|emails?)';
const RANGE = '\\d[\\d,.]*(?:\\s?[–-]\\s?\\d[\\d,.]*)?';
// Alternatives, in order: ISO date, "1:1" (the meeting), then a number with an
// optional suffix. A bare number may not run into a letter or digit ("3PL", "1st").
export const NUM = new RegExp(`\\b\\d{4}-\\d{2}-\\d{2}(?:T[\\d:.]+Z?)?\\b|\\b1:1(?=s?\\b)|\\b1-on-1\\b|(?:[₹$€£]\\s?)?\\b${RANGE}(?:\\+|%|×|x\\b|k\\b|K\\b|M\\b|Cr\\b|\\s?${UNIT}\\b|(?![A-Za-z\\d]))`, 'g');
export const WORDNUM = /\b(?:ten|eleven|twelve|twenty|thirty|forty|fifty|hundred)\s+(?:[A-Za-z&-]+\s+){0,2}(?:brands|clients|customers|products|projects|stores|systems|engineers|months|years|teams|partners)\b/gi;
// "our own AI" / "our AI", but not "your own AI" / "bring your own AI": the
// lookbehind refuses a letter before "our", which is what "your" supplies.
export const AI = /(\d+\+?\s+AI systems[^.]{0,60}|AI Implementation[^.]{0,60}|RAG, agents and evals[^.]{0,60}|AI systems in production|(?<![A-Za-z])our (?:own )?AI\b|proprietary AI|AI[- ]powered|production[- ]grade AI)/gi;

// A context that states a result. Generic allowlists never apply to these.
const RESULT = /\b(cut|cuts|cutting|reduc\w*|sav(?:e|es|ed|ing)|boost\w*|increas\w*|grow(?:s|th)?|grew|rais\w*|lift\w*|doubl\w*|tripl\w*|improv\w*|faster|more than|up to|achiev\w*|generat\w*|drove|driv\w*|deliver(?:s|ed|ing)|uplift|pay(?:s)? back|payback|compound\w*|revenue|roi|retention|conversion|fewer|less|from\s+[\d$₹€£]\S*(?:\s+\S+){0,2}\s+to)\b|%/i;

const GOJIBERRY_PAGES = /^\/(case-studies\/gojiberry-klaviyo-automation|solutions\/email-marketing-automation|email-marketing-agency)\/$/;
const HENRY_CTX = /Client · 10\+|more than 10 years|past ten years|10\+ years · Startup products|Henry Fuentes/;

/** @returns {string} a class name, or 'UNMAPPED' */
export function classify(page, tok, ctx, pre = '', post = '') {
  if (page.startsWith('/insights/') && page !== '/insights/') return 'editorial';
  if (OWNER_REVIEW.has(page + '|' + tok)) return 'owner-review';
  if (/^(19|20)\d\d$/.test(tok) || /^(19|20)\d\d[–-]\d\d$/.test(tok)) return 'year';
  if (/^\d{4}-\d{2}-\d{2}(T[\d:.]+Z?)?$/.test(tok)) return 'iso-date';
  if (tok === '1:1' || tok === '1-on-1') return 'term'; // the one-to-one meeting, not a count
  if (/^\d+$/.test(tok) && /\b\d+ of \d+\b/.test(ctx.slice(Math.max(0, ctx.indexOf(tok) - 20)))) return 'step-label'; // "1 of 2" carousel position
  if (/^\d{1,2}$/.test(tok) && /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s*$/.test(pre) && /^,?\s*(19|20)\d\d\b/.test(post)) return 'date'; // "Mar 5, 2026"
  if (/\b(Step|Week|Phase|Stage|Layer|Day|Month)\s*$/i.test(pre) && /^\d{1,2}$/.test(tok)) return 'step-label';
  if (/^0[1-9]$/.test(tok)) return 'step-label';
  if ((tok === '404' || tok === '500') && /error|status|not found/i.test(ctx)) return 'error-code';
  if (/^\d{1,2} min$/.test(tok) && /[A-Za-z&]\s·\s$/.test(pre)) return 'read-time'; // article card: "Category · 8 min"
  if (/^\d{1,2} ?min(ute)?s?$/.test(tok) && /^\s*(read\b|call|chat|intro|walkthrough|session)/i.test(post)) return 'read-time';
  if (/^\$14K\+?$|^45[–-]55%?$|^55%$|^76%$/.test(tok) && GOJIBERRY_PAGES.test(page)) return 'registered';
  if (/^10\+( years)?$|^10 years$|^ten years$/.test(tok) && HENRY_CTX.test(ctx)) return 'registered';
  if (/^\d+ products$/.test(tok) && page === '/about/') return 'derived'; // PRODUCTS.length in about/page.tsx
  if (/^\d\d \+$/.test(tok) || tok === '5 systems') return 'structural';
  if (/^\d+[kM]$/.test(tok) && page === '/email-marketing-agency/') return 'form-option';
  if (['5–50', '90 days'].includes(tok) && /^\/(insights|services)\//.test(page) || page === '/llms.txt') return 'title';
  if (page === '/solutions/email-marketing-automation/' && tok === '15%') return 'illustrative';
  if (page === '/email-marketing-agency/' && tok === '0.3%') return 'third-party';
  if (page === '/solutions/mvp-to-platform/' && ['100', '10×', '100 customers'].includes(tok)) return 'illustrative';
  if (page === '/solutions/email-marketing-automation/' && tok === '6+') return 'illustrative';
  if (tok === '20 workflows' && /^\/(insights|services)\//.test(page) || page === '/llms.txt') return 'title';
  if (['two systems'].includes(tok)) return 'illustrative';
  if (!RESULT.test(pre + tok + post)) {
    if (ALLOWLIST.has(page + '|' + tok)) return 'allowlisted';
  }
  return 'UNMAPPED';
}

// ---- surfaces ---------------------------------------------------------------
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i')); return m ? dec(m[2] ?? m[3]) : null; };
const META_KEEP = /^(description|keywords|twitter:title|twitter:description|twitter:image:alt|og:title|og:description|og:image:alt|article:tag|article:section|article:published_time|article:modified_time)$/;
const LD_SKIP_KEYS = new Set(['@context', '@type', '@id', 'url', 'sameAs', 'image', 'logo', 'inLanguage', 'identifier', 'mainEntityOfPage', 'item', 'contentUrl', 'embedUrl', 'thumbnailUrl', 'position', 'numberOfItems', 'postalCode', 'streetAddress', 'datePublished', 'dateModified', 'dateCreated', 'uploadDate', 'startDate', 'endDate', 'validThrough', 'datePosted']);

function ldStrings(node, key, out) {
  if (node == null) return;
  if (Array.isArray(node)) { for (const n of node) ldStrings(n, key, out); return; }
  if (typeof node === 'object') { for (const [k, v] of Object.entries(node)) if (!LD_SKIP_KEYS.has(k)) ldStrings(v, k, out); return; }
  if (typeof node === 'string' && /^(https?:)?\/\//.test(node)) return;
  out.push(squash(String(node)));
}

/** Every text surface a visitor, a crawler or a screen reader can read. */
export function extractSurfaces(html) {
  const s = [{ surface: 'body', text: bodyText(html) }];
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (title) s.push({ surface: 'meta', text: squash(dec(title[1])) });
  for (const tag of html.match(/<meta\s[^>]*>/gi) ?? []) {
    const key = attr(tag, 'name') ?? attr(tag, 'property');
    const content = attr(tag, 'content');
    if (!key || content == null || !META_KEEP.test(key)) continue;
    s.push({ surface: /^og:/.test(key) ? 'og' : 'meta', text: squash(content) });
  }
  for (const tag of html.match(/<img\s[^>]*>/gi) ?? []) { const a = attr(tag, 'alt'); if (a) s.push({ surface: 'alt', text: squash(a) }); }
  for (const tag of html.match(/<[a-z][a-z0-9]*\b[^>]*\saria-label\s*=[^>]*>/gi) ?? []) { const a = attr(tag, 'aria-label'); if (a) s.push({ surface: 'aria', text: squash(a) }); }
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let json; try { json = JSON.parse(dec(m[1])); } catch { try { json = JSON.parse(m[1]); } catch { s.push({ surface: 'jsonld', text: squash(m[1]) }); continue; } }
    const out = []; ldStrings(json, '', out);
    for (const t of out) s.push({ surface: 'jsonld', text: t });
  }
  return s;
}

/** Scan one text surface; returns [page, surface, kind, token, context, class][]. */
export function scanText(page, surface, t) {
  const rows = []; const seen = new Set();
  const ctxOf = (m, len) => t.slice(Math.max(0, m.index - 60), m.index + len + 60);
  for (const m of t.matchAll(NUM)) {
    const tok = m[0].trim().replace(/[,.]$/, '');
    const ctx = ctxOf(m, tok.length);
    const key = tok + '|' + ctx; if (seen.has(key)) continue; seen.add(key);
    rows.push([page, surface, 'number', tok, ctx, classify(page, tok, ctx, t.slice(Math.max(0, m.index - 20), m.index), t.slice(m.index + m[0].length, m.index + m[0].length + 12))]);
  }
  for (const m of t.matchAll(WORDNUM)) {
    const tok = m[0].trim(); const ctx = ctxOf(m, tok.length);
    const key = 'w' + tok + ctx; if (seen.has(key)) continue; seen.add(key);
    rows.push([page, surface, 'number', tok, ctx, classify(page, tok, ctx)]);
  }
  for (const m of t.matchAll(AI)) {
    const ctx = ctxOf(m, m[0].length);
    const key = 'ai' + m[0] + ctx; if (seen.has(key)) continue; seen.add(key);
    rows.push([page, surface, 'ai', m[0].trim(), ctx, 'ai-claim (owner)']);
  }
  return rows;
}

export function scanHtml(page, html) {
  const rows = []; const seen = new Set();
  for (const { surface, text } of extractSurfaces(html)) for (const r of scanText(page, surface, text)) {
    const k = r.join('\u0001'); if (seen.has(k)) continue; seen.add(k); rows.push(r);
  }
  return rows;
}
