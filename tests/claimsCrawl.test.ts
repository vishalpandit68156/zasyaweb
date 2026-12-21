import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// T-28863: the claims crawl's classifier and extractor, run on fixture HTML.
// scripts/claims-lib.mjs is plain ESM so the crawl script and this test share it.
const { classify, extractSurfaces, scanHtml, scanText, AI } = await import('../scripts/claims-lib.mjs');
const { ALLOWLIST, OWNER_REVIEW } = await import('../scripts/claims-allowlist.mjs');

const PAGE = '/fixture-page/';
const CLAIMS = ['50 retailers', '30-50 retailers', '500k users', 'cut from 40 hours to 4'];
// Tokens the extractor reports for those four phrases.
const TOKENS = ['50 retailers', '30-50 retailers', '500k', '40 hours', '4'];

const fixture = `<!doctype html><html><head>
<title>Fixture</title>
<meta name="description" content="Trusted by ${CLAIMS[0]}, ${CLAIMS[1]}, ${CLAIMS[2]}, ${CLAIMS[3]}.">
<meta property="og:description" content="We served ${CLAIMS[0]}, ${CLAIMS[1]}, ${CLAIMS[2]}, ${CLAIMS[3]}.">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', description: `Known for ${CLAIMS.join(', ')}.`, position: 3 })}</script>
</head><body>
<p>Results: ${CLAIMS.join(', ')}.</p>
<img src="/x.png" alt="Chart: ${CLAIMS.join(', ')}">
<button aria-label="Open ${CLAIMS.join(', ')}">Open</button>
</body></html>`;

const unmapped = (rows: string[][]) => rows.filter((r) => r[5] === 'UNMAPPED');

test('extractor reads body, meta, og, alt, aria-label and JSON-LD', () => {
  const surfaces = new Set(extractSurfaces(fixture).map((s: { surface: string }) => s.surface));
  for (const s of ['body', 'meta', 'og', 'alt', 'aria', 'jsonld']) assert.ok(surfaces.has(s), `surface ${s}`);
});

test('every fixture claim is UNMAPPED in the body, meta, og, alt, aria-label and JSON-LD', () => {
  const rows = scanHtml(PAGE, fixture) as string[][];
  for (const surface of ['body', 'meta', 'og', 'alt', 'aria', 'jsonld']) {
    const bad = new Set(unmapped(rows).filter((r) => r[1] === surface).map((r) => r[3]));
    for (const tok of TOKENS) assert.ok(bad.has(tok), `${tok} must be UNMAPPED in ${surface}; got ${[...bad].join(' | ')}`);
  }
  // JSON-LD structural keys are not text: position 3 is not a claim.
  assert.ok(!unmapped(rows).some((r) => r[1] === 'jsonld' && r[3] === '3'));
});

test('no blanket under-100 pass: small bare numbers are UNMAPPED unless a rule names them', () => {
  assert.equal(classify(PAGE, '7', 'we shipped 7 retailers'), 'UNMAPPED');
  assert.equal(classify(PAGE, '99', 'about 99 clients'), 'UNMAPPED');
  assert.equal(classify(PAGE, '3–6 months', 'results in 3–6 months'), 'UNMAPPED');
  assert.equal(classify(PAGE, '2k', 'a 2k list'), 'UNMAPPED');
  assert.equal(classify('/privacy-policy/', '37', 'clause 37 applies'), 'UNMAPPED'); // no page-wide legal class
});

test('explicit shapes stay allowed: years, dates, step and week labels, read time, 1:1', () => {
  assert.equal(classify(PAGE, '2026', '© 2026 Zasya'), 'year');
  assert.equal(classify(PAGE, '2', 'WEEK 2 CI/CD design', 'WEEK ', ' CI/CD'), 'step-label');
  assert.equal(classify(PAGE, '03', '03 Build', '', ' Build'), 'step-label');
  assert.equal(classify(PAGE, '9 min', 'Mar 5, 2026 · 9 min read', 'Mar 5, 2026 · ', ' read'), 'read-time');
  assert.equal(classify(PAGE, '5', 'Mar 5, 2026', 'Mar ', ', 2026'), 'date');
  const rows = scanText(PAGE, 'body', 'Show quote 1 of 2. Weekly 1:1s and 3PL ops, 1st Floor.') as string[][];
  assert.deepEqual(unmapped(rows), []);
});

test('an allowlisted pair is refused when the words around it state a result', () => {
  const [pair] = [...ALLOWLIST].filter((k: string) => /^\/[^|]+\|\d+ (days|weeks|months)$/.test(k));
  const [page, tok] = pair.split('|');
  assert.equal(classify(page, tok, `a step of ${tok}`, 'a step of ', ''), 'allowlisted');
  assert.equal(classify(page, tok, `cut from ${tok} to 4`, 'cut from ', ' to 4'), 'UNMAPPED');
});

test('owner-review items stay live and flagged', () => {
  // T-29233: the agency wedge's eleven-brands rows were removed with the copy.
  assert.ok(![...OWNER_REVIEW].some((k: string) => /production-partnership/.test(k)));
  for (const [page, tok] of [] as string[][]) {
    assert.ok(OWNER_REVIEW.has(`${page}|${tok}`), `${page}|${tok}`);
    assert.equal(classify(page, tok, 'ctx'), 'owner-review');
  }
  // T-29175: the prices are gone from the /for pages, and a price coming back is UNMAPPED, not owner-review.
  for (const [page, tok] of [['/for/freight-operators/leak-audit/', '$750'], ['/for/shopify-brands/flow-coverage/', '$500'], ['/for/shopify-brands/first-three-flows/', '$2,400']]) {
    assert.equal(classify(page, tok, 'ctx'), 'UNMAPPED', `${page}|${tok}`);
  }
});

test('Gojiberry figures count as registered only on the pages the register covers', () => {
  for (const page of ['/case-studies/gojiberry-klaviyo-automation/', '/solutions/email-marketing-automation/', '/email-marketing-agency/']) assert.equal(classify(page, '$14K+', 'ctx'), 'registered', page);
  for (const page of ['/industries/', '/industries/ecommerce/', '/for/shopify-brands/flow-coverage/']) assert.equal(classify(page, '$14K+', 'ctx'), 'UNMAPPED', page);
});

test('"your own AI" is not an AI claim; "our own AI" and "our AI" are', () => {
  const hits = (t: string) => [...t.matchAll(AI)].map((m) => m[0]);
  assert.deepEqual(hits('Bring your own AI to the build.'), []);
  assert.deepEqual(hits('Your AI, our guardrails.'), []);
  assert.deepEqual(hits('You can run your own AI model here.'), []);
  assert.deepEqual(hits('We run our own AI in production.'), ['our own AI']);
  assert.deepEqual(hits('Our AI reads the order.'), ['Our AI']);
  assert.deepEqual(hits('We tuned our AI.'), ['our AI']);
  const rows = scanText(PAGE, 'body', 'Bring your own AI. Your AI, our guardrails.') as string[][];
  assert.equal(rows.filter((r) => r[2] === 'ai').length, 0);
});

test('CI runs the crawl after the build, before deploy, and on merge request pipelines', () => {
  const ci = readFileSync(new URL('../.gitlab-ci.yml', import.meta.url), 'utf8');
  assert.match(ci, /^stages:\n {2}- verify\n {2}- deploy/m);
  assert.match(ci, /^claims_crawl:/m);
  const job = ci.slice(ci.indexOf('claims_crawl:'), ci.indexOf('deploy_staging:'));
  assert.match(job, /stage: verify/);
  assert.match(job, /merge_request_event/);
  assert.match(job, /npm run build/);
  assert.match(job, /node scripts\/claims-crawl\.mjs/);
  assert.match(job, /NEXT_PUBLIC_ALLOW_INDEXING: "true"/);
});
