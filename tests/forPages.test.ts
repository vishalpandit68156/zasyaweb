import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// T-30339: what each audit page says it needs and does must match what we can
// actually do. flow-coverage works inside the visitor's read-only Klaviyo;
// first-three-flows looks at the public store; leak-audit reads only public
// pages. The agency wedge is not touched here.
const { WEDGES } = await import('../src/data/wedges.ts');
const { BOOKING_URL } = await import('../src/lib/booking.ts');

const get = (audience: string, offer: string) => {
  const w = WEDGES.find((x) => x.audience === audience && x.offer === offer);
  assert.ok(w, `${audience}/${offer} exists`);
  return w;
};
const freight = get('freight-operators', 'leak-audit');
const coverage = get('shopify-brands', 'flow-coverage');
const first3 = get('shopify-brands', 'first-three-flows');
const audits = [freight, coverage, first3];

/** Every string a visitor can read on the page, from the wedge data. */
const copy = (w: unknown) => JSON.stringify(w);

test('flow-coverage: asks for read-only Klaviyo access and does not say no access is needed', () => {
  const text = copy(coverage);
  assert.match(coverage.next.join(' '), /read-only access to your Klaviyo account/);
  assert.doesNotMatch(text, /no access to your account/i);
  assert.ok(coverage.objections.some((o) => o.q === 'Do you need access to our Klaviyo?' && /read-only/.test(o.a)));
});

test('first-three-flows: public copy works from the store, not from Klaviyo setup', () => {
  const text = copy(first3);
  assert.doesNotMatch(text, /Klaviyo setup/);
  assert.doesNotMatch(first3.flow?.trigger ?? '', /Kickoff call/);
  assert.doesNotMatch(copy(first3.flow), /Kickoff call/);
  assert.equal(first3.flow?.steps.length, 4);
  assert.ok(first3.objections.some((o) => o.q === 'Do we need Klaviyo first?' && /^No\./.test(o.a)));
});

test('leak-audit: reads only public surfaces and no longer promises a delivery-to-invoice time', () => {
  assert.doesNotMatch(copy(freight), /How long delivery-to-invoice actually takes/);
  assert.match(freight.next[0], /no access to your systems/);
  const cost = freight.objections.find((o) => o.q === 'What does it cost?');
  assert.match(cost?.a ?? '', /^Nothing\. .*Your name, email and website to start/);
});

test('every audit page asks for the website first and has the booking link', () => {
  for (const w of audits) {
    assert.match(w.next[0], /name, email and website/, `${w.offer} next[0]`);
    assert.ok(w.booking, `${w.offer} has booking`);
    assert.equal(w.booking?.href, BOOKING_URL);
  }
});

test('no audit page says a name and email are enough to start', () => {
  for (const w of audits) assert.doesNotMatch(copy(w), /name and email/i, w.offer);
});

test('no dollar amounts and no em dashes in the new audit copy', () => {
  for (const w of audits) assert.doesNotMatch(copy(w), /\$\d/, w.offer);
  for (const s of [
    ...first3.next, first3.heroLede, first3.offerLede, first3.lede,
    ...coverage.next, ...freight.deliverable!.sections, ...first3.deliverable!.sections,
    first3.flow!.legend ?? '', ...first3.flow!.steps.map((x) => x.leak ?? ''),
  ]) {
    assert.doesNotMatch(s, /—/, s);
  }
});

test('the agency wedge keeps its own two-field copy', () => {
  const agency = get('email-agencies', 'production-partnership');
  assert.equal(agency.formVariant, 'agency');
  assert.match(agency.formSub ?? '', /Only name and work email are needed/);
});

// ── T-30340: design pass (leak-map on phones, icons on the cards, sender line) ──
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const agency = get('email-agencies', 'production-partnership');
const everyWedge = WEDGES;

test('leak map: no fixed 700px scroller; a stacked phone version sits under the 720 breakpoint', () => {
  const tsx = read('src/components/v3/LandingArtwork.tsx');
  const css = read('src/app/v3.css');
  assert.doesNotMatch(tsx, /overflowX/, 'no inline sideways scroller');
  assert.doesNotMatch(tsx, /scroller is correct|one place a horizontal scroller/i, 'stale comment gone');
  assert.match(tsx, /la-stack/, 'stacked markup exists');
  // The description is announced once: one role="img" wrapper, the svg hidden from AT.
  assert.equal((tsx.match(/role="img"/g) ?? []).length, 1);
  assert.equal((tsx.match(/aria-label=/g) ?? []).length, 1);
  assert.match(tsx, /<svg[^>]*aria-hidden="true"/);
  const block = css.slice(css.indexOf('.la-stack'));
  assert.match(css, /@media \(max-width: 720px\)[^{]*\{[^@]*\.la-wide/, 'wide version hidden under 720');
  assert.doesNotMatch(css.slice(css.indexOf('.la-stack'), css.indexOf('.la-stack') + 4000), /font-size:\s*(?:[0-9]|10)(?:\.[0-4]\d*)?px/, 'no text under 10.5px');
  assert.ok(block.length > 0);
  assert.match(css, /\.la-stack[\s\S]*\.la-gap|\.la-join--leak[^{]*\{[^}]*\}/, 'leak joins styled');
});

test('leak map: stack has the same five stages in order, the leaks after stages 2 and 4, and no digits in copy', () => {
  const tsx = read('src/components/v3/LandingArtwork.tsx');
  assert.match(tsx, /LEAK_AFTER\s*=\s*\[1,\s*3\]/);
  assert.doesNotMatch(tsx, /rgba\(255,\s*255,\s*255,\s*\.(?:[0-4]\d*)\)/, 'white alpha at least .5');
});

test('icons: the closed set gains exactly doc and truck, recorded in the header and the brand doc', () => {
  const icons = read('src/components/v3/BlockIcons.tsx');
  const keys = [...icons.matchAll(/^  ([a-z]+): /gm)].map((m) => m[1]);
  for (const k of ['seo', 'video', 'doc', 'truck']) assert.ok(keys.includes(k), `${k} glyph exists`);
  assert.equal(keys.length, 20, 'eighteen before, plus doc and truck');
  assert.match(icons.slice(0, icons.indexOf('const PATHS')), /T-30340/);
  assert.match(read('doc/brand-system.md'), /T-30340/);
});

test('icons: freight cards carry seo, doc, video, truck in order; a grid is all icons or none', () => {
  assert.deepEqual(freight.deliverableIcons, ['seo', 'doc', 'video', 'truck']);
  for (const w of everyWedge) {
    if (!w.deliverableIcons) continue;
    assert.equal(w.deliverableIcons.length, w.deliverables.length, `${w.offer}: one icon per card`);
    for (const i of w.deliverableIcons) assert.equal(typeof i, 'string');
  }
  // Shopify and agency pages: no icons unless every card fits, and they do not.
  for (const w of [coverage, first3, agency]) assert.equal(w.deliverableIcons, undefined, w.offer);
});

test('sender: freight only, with the live title stored as the default', () => {
  assert.deepEqual(freight.sender, { name: 'Anoop Rajta', title: 'Director, Ecommerce & Logistics Solutions' });
  for (const w of [coverage, first3, agency]) assert.equal(w.sender, undefined, w.offer);
  assert.doesNotMatch(JSON.stringify(freight.sender), /—/);
});

test('sender: resolves title and photo from the roster by name, and degrades sensibly', async () => {
  const { resolveSender } = await import('../src/lib/sender.ts');
  const stored = freight.sender!;
  const live = { source: 'folioripple', groups: [{ group: 'x', members: [{ name: 'Anoop Rajta ', role: 'Live Title', photo: 'https://www.folioripple.com/a.jpg' }] }] };
  assert.deepEqual(resolveSender(stored, live as never), { name: 'Anoop Rajta', title: 'Live Title', photo: 'https://www.folioripple.com/a.jpg' });
  // Live roster, person without a usable photo: initials, live title.
  const noPhoto = { source: 'folioripple', groups: [{ group: 'x', members: [{ name: 'Anoop Rajta', role: 'Live Title' }] }] };
  assert.deepEqual(resolveSender(stored, noPhoto as never), { name: 'Anoop Rajta', title: 'Live Title', photo: undefined });
  // Outage fallback roster carries the older title: the stored live title wins, the local photo is kept.
  const local = { source: 'local', groups: [{ group: 'x', members: [{ name: 'Anoop Rajta', role: 'Engineering & Technology Head', photo: '/assets/team/Anoop-Sir.jpg' }] }] };
  assert.deepEqual(resolveSender(stored, local as never), { name: 'Anoop Rajta', title: stored.title, photo: '/assets/team/Anoop-Sir.jpg' });
  // Not found at all: stored title, initials.
  const none = { source: 'folioripple', groups: [{ group: 'x', members: [] }] };
  assert.deepEqual(resolveSender(stored, none as never), { name: 'Anoop Rajta', title: stored.title, photo: undefined });
});

test('page: sender sits after "What you actually receive" and before "What happens next"', () => {
  const page = read('src/app/for/[audience]/[offer]/page.tsx');
  const a = page.indexOf('title="What you actually receive."');
  const b = page.indexOf('<SenderLine');
  const c = page.indexOf('title="What happens next."');
  assert.ok(a > 0 && b > a && c > b, 'order: deliverable, sender, next');
  assert.match(page, /Who you(?:'|&rsquo;|\\u2019)ll hear from/);
});

// ── T-30349: the Shopify integration audit page ──
const { primaryOfferFor } = await import('../src/data/wedges.ts');
const integ = get('shopify-brands', 'integration-audit');

test('integration audit: appended last, and the bare Shopify link still lands on flow-coverage', () => {
  assert.equal(WEDGES[WEDGES.length - 1], integ);
  assert.equal(primaryOfferFor('shopify-brands')?.offer, 'flow-coverage');
});

test('integration audit: shape, no sender, no icons, no industry or solution link', () => {
  assert.equal(integ.verticalId, 8);
  assert.equal(integ.kind, 'diagnostic');
  assert.equal(integ.sender, undefined);
  assert.equal(integ.deliverableIcons, undefined);
  assert.equal(integ.industrySlug, undefined);
  assert.equal(integ.solutionSlug, undefined);
  assert.equal(integ.leakMap?.artwork, 'store-to-warehouse');
  assert.equal(integ.caseSlug, 'the-beard-club-ecommerce-platform');
  assert.equal(integ.namedQuoteId, 'T032');
  assert.equal(integ.deliverables.length, 4);
  assert.equal(integ.requestLabel, 'Free Shopify Integration Audit (shopify-brands/integration-audit)');
  assert.equal(integ.booking?.href, BOOKING_URL);
  assert.equal(integ.websitePlaceholder, 'yourstore.com');
});

test('integration audit: public-only promises, no prices, no em dashes, no time promises', () => {
  const text = copy({ ...integ, booking: undefined }); // the booking label names the 30-minute call
  assert.match(integ.next[0], /No call and no access to your systems/);
  assert.match(integ.next[0], /name, email and website/);
  assert.doesNotMatch(text, /—|\\u2014/);
  assert.doesNotMatch(text, /\$\d/);
  assert.doesNotMatch(text, /\b\d+\s*(?:hours?|days?|weeks?|minutes?|%)/i);
  assert.doesNotMatch(text, /name and email/i);
  assert.ok(integ.objections?.some((o) => o.q === 'What does it cost?' && /^Nothing\. .*Your name, email and website to start/.test(o.a)));
  assert.equal(integ.objections?.length, 4);
  assert.equal(integ.deliverable?.sections.length, 6);
  assert.equal(integ.flow?.steps.length, 7);
});

test('integration audit: the leak-map artwork has its variant, stages and leaks', () => {
  const tsx = read('src/components/v3/LandingArtwork.tsx');
  assert.match(tsx, /'store-to-warehouse'/);
  for (const w of ['Order', 'Stock', 'Warehouse', 'Shipping', 'Support', 'Orders exported by hand', 'Tracking never gets back']) {
    assert.ok(tsx.includes(w), w);
  }
  assert.ok(tsx.includes('every connection marked connected, disconnected or unknown'));
});

test('integration audit: listed wherever the other /for/ pages are', () => {
  for (const f of ['scripts/check-for-pages.mjs', 'scripts/claims-allowlist.mjs', 'scripts/measure.mjs', 'public/sitemap-0.xml']) {
    assert.ok(read(f).includes('shopify-brands/integration-audit'), f);
  }
});
