import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * T-28796: /about is the group story. One group, three brands, under
 * "technology is the medium, not the point" (zasya-strategy/positioning-2026-11.md §0).
 */
const about = await import('../src/data/about.ts');
const { CASE_STUDIES } = await import('../src/data/index.ts');
const { BOOKING_URL } = await import('../src/lib/booking.ts');

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const aboutPage = read('src/app/about/page.tsx');
const allCopy = JSON.stringify([about.ABOUT_GROUP_LINE, about.ABOUT_PHILOSOPHY, about.ABOUT_BRANDS, about.ABOUT_HOW, about.ABOUT_TEAM, about.ABOUT_PROOF]);

test('philosophy: technology is the medium, not the point', () => {
  assert.match(about.ABOUT_PHILOSOPHY.title, /medium, not the point/i);
  const text = `${about.ABOUT_PHILOSOPHY.lede} ${about.ABOUT_PHILOSOPHY.body.join(' ')}`;
  assert.match(text, /right decision at the right time/i);
  assert.match(text, /data and evidence/i);
});

test('three brands with the right roles and working links', () => {
  assert.deepEqual(about.ABOUT_BRANDS.map((b) => b.title), ['Zasya Solutions', 'Zasya Media', 'Zasya Foundation']);
  const [solutions, media, foundation] = about.ABOUT_BRANDS;
  assert.match(solutions.role, /builds and connects/i);
  assert.match(media.role, /grow/i);
  assert.match(media.body, /Zasya Media, a division of Zasya Solutions/);
  assert.equal(media.href, 'https://zasyamedia.com');
  assert.match(foundation.role, /gives back/i);
  assert.equal(foundation.href, '/foundation/');
  assert.equal(foundation.externalHref, 'https://zasyafoundation.org');
  for (const b of about.ABOUT_BRANDS) {
    if (b.href.startsWith('/')) assert.match(b.href, /^\/[^?#]*\/$/, `${b.href} must be canonical with a trailing slash`);
  }
});

test('the site already links zasyafoundation.org before /about does', () => {
  assert.ok(read('src/app/foundation/page.tsx').includes('https://zasyafoundation.org'));
  assert.ok(read('src/components/v3/Footer.tsx').includes('https://zasyafoundation.org'));
});

test('how we work, team and proof link to real canonical pages', () => {
  assert.equal(about.ABOUT_HOW.href, '/how-we-work/');
  assert.equal(about.ABOUT_TEAM.href, '/team/');
  assert.ok(about.ABOUT_PROOF.studies.length >= 3);
  for (const s of about.ABOUT_PROOF.studies) {
    assert.ok(CASE_STUDIES.some((c: { slug: string }) => `/case-studies/${c.slug}/` === s.href), `${s.href} is not a case study`);
  }
  assert.ok(existsSync(new URL('../src/app/how-we-work/page.tsx', import.meta.url)));
  assert.ok(existsSync(new URL('../src/app/team/page.tsx', import.meta.url)));
});

test('the page renders every section from the data and the booking CTA', () => {
  for (const k of ['ABOUT_PHILOSOPHY', 'ABOUT_BRANDS', 'ABOUT_HOW', 'ABOUT_TEAM', 'ABOUT_PROOF']) assert.ok(aboutPage.includes(k), k);
  assert.ok(aboutPage.includes('BOOKING_URL'));
  assert.ok(BOOKING_URL.startsWith('https://'));
});

test('no digits and no "our AI" in the About copy', () => {
  assert.equal(/\d/.test(allCopy.replace(/\/[a-z0-9\-/]+\//g, '')), false, 'a number slipped into the copy');
  assert.equal(/\bour (own )?AI\b/i.test(allCopy + aboutPage), false);
});

test('title and description are within 60/160 and unique across pages', () => {
  assert.ok(about.ABOUT_TITLE.length <= 60, `title ${about.ABOUT_TITLE.length}`);
  assert.ok(about.ABOUT_DESCRIPTION.length <= 160 && about.ABOUT_DESCRIPTION.length >= 70, `desc ${about.ABOUT_DESCRIPTION.length}`);
  assert.ok(aboutPage.includes('ABOUT_TITLE') && aboutPage.includes('ABOUT_DESCRIPTION'));
  const others: string[] = [];
  (function walk(d: string) {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('page.tsx') && !p.includes('/about/')) others.push(readFileSync(p, 'utf8'));
    }
  })(new URL('../src/app', import.meta.url).pathname);
  assert.equal(others.some((s) => s.includes(about.ABOUT_TITLE) || s.includes(about.ABOUT_DESCRIPTION)), false);
});

test('/about declares no Organization of its own (the root layout owns it)', () => {
  assert.equal(/'@type':\s*\[?\s*'Organization'/.test(aboutPage), false);
  assert.ok(aboutPage.includes('@id') );
});

test('how-we-work, team and ecosystem link in to /about/ in the body; the footer band echoes the story', () => {
  for (const p of ['how-we-work', 'team', 'ecosystem']) {
    assert.match(read(`src/app/${p}/page.tsx`), /href="\/about\/"/, `${p} must link to /about/`);
  }
  const footer = read('src/components/v3/Footer.tsx');
  assert.ok(footer.includes('{ABOUT_GROUP_LINE}'));
  assert.match(about.ABOUT_GROUP_LINE, /three brands/);
  assert.match(footer, /href="\/about\/"/);
});

test('Organization JSON-LD on the built /about/ appears exactly once', { skip: !existsSync(new URL('../.next/server/app/about.html', import.meta.url)) }, () => {
  const html = read('.next/server/app/about.html');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.ok(blocks.length >= 3);
  const types = blocks.flatMap((b) => [b['@type']].flat());
  assert.equal(types.filter((t) => t === 'Organization').length, 1);
  assert.equal(html.split('"@type":"Organization"').length - 1, 1);
});
