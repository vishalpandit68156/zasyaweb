import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/**
 * T-28776 traffic guard. `/` is the highest-traffic URL, and the Build →
 * Connect → Automate → Grow rebuild must not touch what search and social
 * already know it by: the <title>, the meta description, the hero H1 and lede,
 * the brand wording and the Organization JSON-LD.
 *
 * The values below were read from the base branch (T-28785-mcp-page) on
 * 2026-11-23 and are pinned verbatim. Changing one is a decision for the
 * owner, not a side effect of a layout change; this test is the reminder.
 */
const page = readFileSync(new URL('../src/app/page.tsx', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/app/layout.tsx', import.meta.url), 'utf8');

test('home <title> and meta description are unchanged', () => {
  assert.ok(page.includes("title: 'Zasya Solutions — Digital Ecosystem Builders',"));
  // T-29175 (Anil, 2026-11-24): the meta description moves to the Build / Connect / Automate / Grow frame.
  assert.ok(
    page.includes(
      "'Build, Connect, Automate, Grow. Zasya builds and connects your systems, automates the manual work and helps you grow. One group, three brands.',",
    ),
  );
  assert.ok(page.includes("url: 'https://zasyasolutions.com/',"));
});

test('hero H1 lines, eyebrow and lede are unchanged', () => {
  assert.ok(page.includes("titleLines={['We build connected', 'digital ecosystems', 'that create value.']}"));
  assert.ok(page.includes('accentFromLine={1}'));
  assert.ok(page.includes('eyebrow="Digital ecosystem engineering · since 2015"'));
  assert.ok(
    page.includes(
      'lede="We connect fragmented platforms, workflows and customer journeys into one scalable ecosystem — using automation and AI only where they close a real gap."',
    ),
  );
});

test('hero second line sits under the H1 (T-29233, Anil approved 2026-11-24)', () => {
  assert.ok(page.includes("Your business is already an ecosystem. The parts just aren't connected."));
});

test('Organization JSON-LD on the home page is unchanged', () => {
  const org = `const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zasya Solutions',
  url: 'https://zasyasolutions.com',
  logo: 'https://zasyasolutions.com/assets/logo-black.png',
  foundingDate: '2015',
};`;
  assert.ok(page.includes(org));
  assert.ok(page.includes('<JsonLd data={org} />'));
});

test('site-wide brand wording and the root Organization node are unchanged', () => {
  assert.ok(layout.includes("const BRAND_TITLE = 'Zasya Solutions — Digital Ecosystem Builders';"));
  // T-29175: the site-wide description follows the home meta onto the same four-part frame.
  assert.ok(
    layout.includes(
      "'Build, Connect, Automate, Grow. Zasya builds and connects your systems, automates the manual work and helps you grow. One group, three brands.';",
    ),
  );
  assert.ok(layout.includes("slogan: 'We build connected digital ecosystems that create value.',"));
  assert.ok(layout.includes("name: 'Zasya Solutions',"));
  assert.ok(layout.includes("foundingDate: '2015',"));
});
