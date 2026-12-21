import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Dynamic: static imports are all linked before aliasHook registers.
const { widgetSrc, widgetOrigin, widgetEnabled, handleWidgetMessage, WIDGET_EVENTS } = await import('../src/lib/dialoncloudWidget.ts');
const { widgetCspSources, mergeCsp } = await import('../src/lib/csp.ts');

const SRC = 'https://widget.example.test/w.js';

test('flag gate: unset, empty, non-https and malformed values are off', () => {
  assert.equal(widgetSrc(undefined), null);
  assert.equal(widgetSrc(''), null);
  assert.equal(widgetSrc('   '), null);
  assert.equal(widgetSrc('http://widget.example.test/w.js'), null);
  assert.equal(widgetSrc('javascript:alert(1)'), null);
  assert.equal(widgetSrc('not a url'), null);
  assert.equal(widgetSrc(SRC), SRC);
});

test('route gate: on for normal pages, off for /for/* wedge pages', () => {
  assert.equal(widgetEnabled(SRC, '/'), true);
  assert.equal(widgetEnabled(SRC, '/products/dialoncloud/'), true);
  assert.equal(widgetEnabled(SRC, '/for/shopify-brands/flow-coverage/'), false);
  assert.equal(widgetEnabled(SRC, '/for/'), false);
  assert.equal(widgetEnabled(SRC, null), true);
  assert.equal(widgetEnabled(undefined, '/'), false);
  assert.equal(widgetEnabled('', '/products/'), false);
});

test('origin is derived from the URL, not the path', () => {
  assert.equal(widgetOrigin(SRC), 'https://widget.example.test');
  assert.equal(widgetOrigin('https://cdn.example.test:8443/a/b.js?x=1'), 'https://cdn.example.test:8443');
  assert.equal(widgetOrigin(undefined), null);
});

test('event contract: widget messages become track() calls, anything else is ignored', () => {
  const calls: Array<[string, Record<string, unknown> | undefined]> = [];
  const t = (e: string, p?: Record<string, unknown>) => void calls.push([e, p]);
  const origin = 'https://widget.example.test';
  assert.deepEqual(WIDGET_EVENTS, { open: 'dialoncloud_widget_open', lead: 'dialoncloud_widget_lead' });

  assert.equal(handleWidgetMessage({ origin, data: { source: 'dialoncloud-widget', type: 'open' } }, origin, t), true);
  assert.equal(handleWidgetMessage({ origin, data: { source: 'dialoncloud-widget', type: 'lead', form_id: 'chat' } }, origin, t), true);
  assert.deepEqual(calls, [
    ['dialoncloud_widget_open', {}],
    ['dialoncloud_widget_lead', { form_id: 'chat' }],
  ]);
  calls.length = 0;
  // wrong origin, wrong source, unknown type, junk payloads
  assert.equal(handleWidgetMessage({ origin: 'https://evil.test', data: { source: 'dialoncloud-widget', type: 'open' } }, origin, t), false);
  assert.equal(handleWidgetMessage({ origin, data: { source: 'other', type: 'open' } }, origin, t), false);
  assert.equal(handleWidgetMessage({ origin, data: { source: 'dialoncloud-widget', type: 'purchase' } }, origin, t), false);
  assert.equal(handleWidgetMessage({ origin, data: 'open' }, origin, t), false);
  assert.equal(handleWidgetMessage({ origin, data: null }, origin, t), false);
  assert.deepEqual(calls, []);
});

test('event contract: params are limited to flat primitives, no PII keys pass through', () => {
  const calls: Array<[string, Record<string, unknown> | undefined]> = [];
  const t = (e: string, p?: Record<string, unknown>) => void calls.push([e, p]);
  const origin = 'https://widget.example.test';
  handleWidgetMessage({ origin, data: { source: 'dialoncloud-widget', type: 'lead', form_id: 'chat', email: 'a@b.test', nested: { a: 1 } } }, origin, t);
  assert.deepEqual(calls[0][1], { form_id: 'chat' });
});

test('CSP builder: unset adds nothing and leaves a base policy untouched', () => {
  assert.deepEqual(widgetCspSources(undefined), {});
  assert.deepEqual(widgetCspSources(''), {});
  assert.deepEqual(widgetCspSources('http://x.test/w.js'), {});
  assert.equal(mergeCsp(null, undefined), null);
  assert.equal(mergeCsp("default-src 'self'; script-src 'self'", undefined), "default-src 'self'; script-src 'self'");
});

test('CSP builder: set adds the origin to script-src, connect-src and frame-src', () => {
  assert.deepEqual(widgetCspSources(SRC), {
    'script-src': ['https://widget.example.test'],
    'connect-src': ['https://widget.example.test'],
    'frame-src': ['https://widget.example.test'],
  });
  const merged = mergeCsp("default-src 'self'; script-src 'self' https://a.test", SRC)!;
  assert.match(merged, /script-src 'self' https:\/\/a\.test https:\/\/widget\.example\.test/);
  assert.match(merged, /connect-src https:\/\/widget\.example\.test/);
  assert.match(merged, /frame-src https:\/\/widget\.example\.test/);
  assert.match(merged, /^default-src 'self'/);
});

test('CSP builder: with no site policy there is nothing to widen, even when set', () => {
  assert.equal(mergeCsp(null, SRC), null);
});
