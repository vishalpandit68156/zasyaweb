import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  captureFirstTouch,
  readLeadSource,
  sanitizeSource,
  sourceRowsHtml,
  sourceFromVisit,
  MAX_FIELD_LEN,
  TTL_MS,
} from '../src/lib/leadSource.ts';

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
  };
}
const throwing = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

test('AC1: first visit stores landing page, referrer, UTMs and click ids', () => {
  const s = memoryStorage();
  const got = captureFirstTouch(
    s,
    { url: 'https://zasyasolutions.com/email-marketing-agency/?utm_source=apollo&utm_campaign=test&gclid=G1&fbclid=F1&dc_cid=D1', referrer: 'https://www.google.com/' },
    1000,
  );
  assert.equal(got.utm_source, 'apollo');
  assert.equal(got.utm_campaign, 'test');
  assert.equal(got.gclid, 'G1');
  assert.equal(got.fbclid, 'F1');
  assert.equal(got.dc_cid, 'D1');
  assert.equal(got.landing_page, '/email-marketing-agency/');
  assert.equal(got.referrer, 'https://www.google.com/');
});

test('AC1: a second visit with different UTMs does not overwrite', () => {
  const s = memoryStorage();
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/?utm_source=apollo&utm_campaign=test', referrer: '' }, 1000);
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/services/?utm_source=meta', referrer: 'https://facebook.com/' }, 2000);
  const got = readLeadSource(s, { url: 'https://zasyasolutions.com/contact/', referrer: '' }, 3000);
  assert.equal(got.utm_source, 'apollo');
  assert.equal(got.landing_page, '/');
});

test('AC1: expired first touch (older than 90 days) is replaced', () => {
  const s = memoryStorage();
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/?utm_source=old', referrer: '' }, 1000);
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/?utm_source=new', referrer: '' }, 1000 + TTL_MS + 1);
  assert.equal(readLeadSource(s, undefined, 1000 + TTL_MS + 2).utm_source, 'new');
});

test('AC5: blocked storage never throws; source falls back to the current visit', () => {
  assert.doesNotThrow(() => captureFirstTouch(throwing, { url: 'https://zasyasolutions.com/?utm_source=x', referrer: '' }, 1));
  const got = readLeadSource(throwing, { url: 'https://zasyasolutions.com/a/?utm_source=x', referrer: '' }, 1);
  assert.equal(got.utm_source, 'x');
  assert.doesNotThrow(() => readLeadSource(null, { url: 'https://zasyasolutions.com/', referrer: '' }, 1));
});

test('AC5: corrupt stored JSON is ignored', () => {
  const s = memoryStorage();
  s.setItem('zasya_first_touch', '{not json');
  assert.doesNotThrow(() => readLeadSource(s, { url: 'https://zasyasolutions.com/', referrer: '' }, 1));
});

test('AC6: sanitizeSource caps length, drops unknown keys and non-strings', () => {
  const out = sanitizeSource({
    utm_source: 'a'.repeat(MAX_FIELD_LEN + 500),
    gclid: 123,
    evil: 'x',
    referrer: 'https://x.com/\u0000\u0007ok',
  });
  assert.equal(out.utm_source?.length, MAX_FIELD_LEN);
  assert.equal(out.gclid, undefined);
  assert.equal('evil' in out, false);
  assert.equal(out.referrer, 'https://x.com/ok');
  assert.deepEqual(sanitizeSource(null), {});
  assert.deepEqual(sanitizeSource('str'), {});
});

test('AC3: sourceRowsHtml lists every present field, escaped, none when empty', () => {
  const html = sourceRowsHtml(
    { landing_page: '/a/', referrer: 'https://g.com/?q="x"', utm_source: 'apollo<script>', gclid: 'G1' },
    esc,
  );
  assert.match(html, /Landing page/);
  assert.match(html, /\/a\//);
  assert.match(html, /Referrer/);
  assert.match(html, /utm_source/);
  assert.match(html, /gclid/);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.equal(sourceRowsHtml({}, esc), '');
});

test('referrer keeps origin + path only (no query string or fragment)', () => {
  const got = captureFirstTouch(memoryStorage(), { url: 'https://zasyasolutions.com/', referrer: 'https://mail.example.com/inbox?token=abc&email=a@b.com#x' }, 1);
  assert.equal(got.referrer, 'https://mail.example.com/inbox');
  assert.equal(sourceFromVisit({ url: 'https://zasyasolutions.com/', referrer: 'not a url' }).referrer, undefined);
});

test('T-28862: a later visit with UTMs or click ids replaces a direct first touch', () => {
  for (const q of ['utm_source=apollo', 'gclid=G1', 'fbclid=F1', 'dc_cid=D1']) {
    const s = memoryStorage();
    captureFirstTouch(s, { url: 'https://zasyasolutions.com/', referrer: '' }, 1000);
    const got = captureFirstTouch(s, { url: `https://zasyasolutions.com/pricing/?${q}`, referrer: '' }, 2000);
    assert.equal(got.landing_page, '/pricing/', q);
    assert.equal(readLeadSource(s, undefined, 3000).landing_page, '/pricing/', q);
  }
});

test('T-28862: a direct visit does not replace a direct first touch', () => {
  const s = memoryStorage();
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/a/', referrer: '' }, 1000);
  const got = captureFirstTouch(s, { url: 'https://zasyasolutions.com/b/', referrer: '' }, 2000);
  assert.equal(got.landing_page, '/a/');
});

test('T-28862: a first touch that has UTMs or click ids is never overwritten', () => {
  const s = memoryStorage();
  captureFirstTouch(s, { url: 'https://zasyasolutions.com/a/?utm_source=apollo', referrer: '' }, 1000);
  const got = captureFirstTouch(s, { url: 'https://zasyasolutions.com/b/?utm_source=other&gclid=G9', referrer: '' }, 2000);
  assert.equal(got.utm_source, 'apollo');
  assert.equal(got.landing_page, '/a/');
  const s2 = memoryStorage();
  captureFirstTouch(s2, { url: 'https://zasyasolutions.com/a/?gclid=G1', referrer: '' }, 1000);
  assert.equal(captureFirstTouch(s2, { url: 'https://zasyasolutions.com/b/?utm_source=x', referrer: '' }, 2000).gclid, 'G1');
});
