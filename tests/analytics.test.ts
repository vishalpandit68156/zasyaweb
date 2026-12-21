import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { track, trackLead, withSource } from '../src/lib/analytics.ts';

type Call = [string, string, Record<string, unknown> | undefined];
let calls: Call[];
beforeEach(() => {
  calls = [];
  (globalThis as unknown as { window: unknown }).window = {
    gtag: (c: string, n: string, p?: Record<string, unknown>) => calls.push([c, n, p]),
  };
});

test('track is a silent no-op without gtag', () => {
  (globalThis as unknown as { window: unknown }).window = {};
  assert.doesNotThrow(() => track('x'));
  delete (globalThis as { window?: unknown }).window;
  assert.doesNotThrow(() => track('x'));
});

test('AC2: trackLead fires generate_lead with form_id and source params', () => {
  trackLead('contact', { utm_source: 'apollo', landing_page: '/a/' });
  assert.deepEqual(calls, [['event', 'generate_lead', { form_id: 'contact', utm_source: 'apollo', landing_page: '/a/' }]]);
});

test('AC4: withSource merges source params into event params without overriding event keys', () => {
  const p = withSource({ booking_id: 'b1', utm_source: 'event-wins' }, { utm_source: 'apollo', gclid: 'G1' });
  assert.deepEqual(p, { booking_id: 'b1', utm_source: 'event-wins', gclid: 'G1' });
});

test('T-28862: trackLeadIfAccepted fires for a real accept, not for an ignored (honeypot) response', async () => {
  const { trackLeadIfAccepted } = await import('../src/lib/analytics.ts');
  trackLeadIfAccepted('contact', { utm_source: 'a' }, { ok: true });
  assert.equal(calls.length, 1);
  calls = [];
  trackLeadIfAccepted('contact', {}, { ok: true, ignored: true });
  trackLeadIfAccepted('contact', {}, { ok: false });
  trackLeadIfAccepted('contact', {}, null);
  assert.deepEqual(calls, []);
});
