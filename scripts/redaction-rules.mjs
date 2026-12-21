/**
 * What must not be published, in one place.
 *
 * Used twice: `import-doc.mjs` screens a freshly exported internal doc, and
 * `check-guides.mjs` re-screens what actually shipped in src/data. Those are
 * different moments and both matter — a draft can pass the scan and then have a
 * name reintroduced during the rewrite, and nothing would have caught it.
 *
 * One definition on purpose. Two copies of a safety check is how one of them
 * quietly stops matching and nobody notices until it has published something.
 */
import fs from 'node:fs';
import path from 'node:path';

/**
 * Clients cleared for naming are the ones already named in a published case
 * study. Anything else a document names is a client we hold no permission for —
 * the claims register is explicit that describing work and naming who it was
 * for are two separate permissions.
 */
export function knownClients(repoRoot = process.cwd()) {
  const src = fs.readFileSync(path.join(repoRoot, 'src', 'data', 'index.ts'), 'utf8');
  const seg = src.slice(src.indexOf('export const CASE_STUDIES'), src.indexOf('export const PRODUCTS'));
  return [...new Set([...seg.matchAll(/client:\s*"([^"]+)"/g)].map((m) => m[1]))];
}

/**
 * Matched ignoring whitespace entirely: the register spells one client
 * "MySpaCover" while the source document writes "My Spa Cover". An exact
 * word-boundary match passed that silently — the failure that makes a scan
 * worse than no scan, because it buys confidence it has not earned.
 */
const spaceInsensitive = (name) =>
  name
    .replace(/\s+/g, '')
    .split('')
    .map((ch) => ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s*');

export function buildRules(repoRoot = process.cwd()) {
  const clients = knownClients(repoRoot);
  return [
    ['client named', new RegExp(`\\b(?:${clients.map(spaceInsensitive).join('|')})\\b`, 'gi')],
    ['client-shaped label', /\bClient\s*:\s*\S+/gi],
    /**
     * Brand-shaped names we hold no record of. Two clients in one source doc
     * appear in no case study, so no allowlist can catch them by name. Internal
     * CamelCase raises a false positive here, and that is the right trade: on a
     * redaction scan a name wrongly raised costs a glance, and a name wrongly
     * missed is published.
     */
    ['possible client (brand-shaped name)', /\b[A-Z][a-z]{2,}(?:[A-Z][a-z]{2,})+\b/g],
    ['email address', /\b[\w.+-]+@[\w-]+\.[\w.]{2,}\b/g],
    ['internal tool named', /\bHRM\s?Reports?\b|\bSEO Agent\b|\bYouTube Copilot\b/gi],
    /** Internal strategy and runbook paths — some source docs cite them inline. */
    ['internal doc path', /\b[\w-]+\/\d{2}-[\w-]+\.md\b|\bzasya-strategy\/\S+/gi],
    ['internal host', /\b(?:localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|\S+\.local)\b/gi],
    ['credential-shaped', /\b(?:api[_-]?key|secret|password|token|bearer|passphrase)\b\s*[:=]\s*\S+/gi],
    /**
     * The claims register's first rule: no public number without a source. A
     * figure that survives has to arrive with one or be cut.
     */
    ['unsourced figure', /\b\d+(?:\.\d+)?\s?%|\b\d+x\b|\b\d{3,}\+/g],
    ['non-public link', /https?:\/\/(?!(?:www\.)?zasyasolutions\.com)[^\s)]+/gi],
  ];
}

/** Every hit, with the line it sits on. Reports; never edits. */
export function scan(text, rules) {
  const lines = String(text).split(/\r?\n/);
  const hits = [];
  for (const [label, re] of rules) {
    lines.forEach((line, i) => {
      for (const m of line.matchAll(re)) {
        hits.push({ label, line: i + 1, text: m[0].trim().slice(0, 90) });
      }
    });
  }
  return hits;
}
