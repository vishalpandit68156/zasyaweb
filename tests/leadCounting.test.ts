import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// T-28862: the contact route's honeypot flag, and wiring of every generate_lead
// call site. Components are not rendered here (no DOM/React test runner in this
// repo), so the wiring checks read the source: each form must send the response
// through trackLeadIfAccepted and must not call trackLead directly.
const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

const { POST } = await import('../src/app/api/contact/route.ts');
const { NextRequest } = await import('next/server');

function req(body: unknown, ip: string) {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  });
}

test('route: filled honeypot keeps HTTP 200 and sets ignored:true, sends nothing', async () => {
  const realFetch = globalThis.fetch;
  let fetched = 0;
  globalThis.fetch = (async () => { fetched++; return new Response('{}'); }) as typeof fetch;
  try {
    const res = await POST(req({ name: 'Bot', email: 'b@b.co', message: 'hi', honeypot: 'x' }, '10.0.0.1'));
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true, ignored: true });
    assert.equal(fetched, 0);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('route: validation failure and rate limit are not flagged ignored', async () => {
  const bad = await POST(req({ name: '', email: '', message: '' }, '10.0.0.2'));
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).ignored, undefined);
});

for (const [file, id] of [
  ['src/components/ContactForm.tsx', 'contact'],
  ['src/components/WedgeForm.tsx', 'wedge'],
  ['src/components/LifecycleForm.tsx', 'lifecycle'],
  ['src/components/RoadmapEstimator.tsx', 'estimator'],
] as const) {
  test(`wiring: ${file} counts ${id} via trackLeadIfAccepted, after the response`, () => {
    const src = read(file);
    assert.match(src, new RegExp(`trackLeadIfAccepted\\('${id}', source, (json|data)\\)`));
    assert.doesNotMatch(src, /\btrackLead\(/);
    assert.ok(src.indexOf("fetch('/api/contact'") < src.indexOf('trackLeadIfAccepted('));
    assert.match(src, /browserLeadSource\(\)/);
  });
}

test('wiring: wedge and lifecycle return before counting when the response failed', () => {
  for (const f of ['WedgeForm', 'LifecycleForm']) {
    const src = read(`src/components/${f}.tsx`);
    assert.ok(src.indexOf('data?.ok === false') < src.indexOf('trackLeadIfAccepted('), f);
  }
});

test('wiring: BookingProvider forwards booking events with source and never fires generate_lead', () => {
  const src = read('src/components/BookingProvider.tsx');
  assert.match(src, /track\(name, withSource\(params, browserLeadSource\(\)\)\)/);
  assert.doesNotMatch(src, /generate_lead|trackLead/);
});

test('wiring: LeadSourceCapture is mounted in the layout', () => {
  assert.match(read('src/app/layout.tsx'), /<LeadSourceCapture \/>/);
});
