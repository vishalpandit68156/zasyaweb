import './aliasHook.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * T-29175: free audit on the /for pages, revenue band on the lead forms,
 * US spelling, and the copy-review fixes.
 */
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const { WEDGES } = await import('../src/data/wedges.ts');
const { REVENUE_BANDS, wedgePayload, lifecyclePayload } = await import('../src/lib/leadPayload.ts');
const { EMAIL_AGENCY } = await import('../src/data/emailAgency.ts');

test('no price on any /for offer page: body, terms, metas, JSON-LD', () => {
  assert.equal(WEDGES.length, 4);
  for (const w of WEDGES) {
    const id = `${w.audience}/${w.offer}`;
    assert.ok(!/\$\s?\d/.test(JSON.stringify(w)), `${id} still carries a dollar figure`);
    assert.ok(!('offerPrice' in w), `${id} still has offerPrice`);
    assert.ok(
      !/\bprice[ds]?\b|\bfixed fee\b|monthly fee|fixed-price/i.test(
        JSON.stringify([w.terms, w.cta, w.seoDesc, w.heroLede, w.lede, w.offerLede, w.objections]),
      ),
      `${id} still talks price`,
    );
    assert.ok(w.seoDesc.length <= 155, `${id} meta is ${w.seoDesc.length}`);
  }
  const page = read('src/app/for/[audience]/[offer]/page.tsx');
  assert.ok(!/priceCurrency|offerPrice|'@type': 'Offer'/.test(page), 'JSON-LD must not emit an Offer price');
  assert.ok(!/What it costs/.test(page), 'the Terms section is now What happens next');
});

test('every /for lead offer is a free audit plus a written plan, no obligation', () => {
  for (const w of WEDGES) {
    const hero = `${w.heroLede ?? w.lede}`;
    assert.match(hero, /Free .*(audit|review).* plan/i, `${w.offer} hero`);
    assert.match(hero, /written/i, `${w.offer} hero`);
    assert.match(hero, /no obligation/i, `${w.offer} hero`);
  }
});

test('revenue band options are exactly the five agreed', () => {
  assert.deepEqual([...REVENUE_BANDS], ['Under $25k', '$25k–$100k', '$100k–$500k', '$500k+', 'Not sure']);
});

test('wedge payload carries the revenue band next to name, email and source', () => {
  const p = wedgePayload({
    name: 'A', email: 'a@b.co', honeypot: '', requestLabel: 'X (a/b)', revenue: '$25k–$100k',
    source: { utm_source: 'apollo' },
  });
  assert.equal(p.revenue, '$25k–$100k');
  assert.equal(p.name, 'A');
  assert.equal(p.utm_source, 'apollo');
  assert.match(p.message, /^Requested: X \(a\/b\)/);
  assert.match(p.message, /Monthly revenue: \$25k–\$100k/);
});

test('lifecycle payload carries the revenue band as a field and in the message block', () => {
  const p = lifecyclePayload({
    name: 'A', email: 'a@b.co', store: 'shop.example', platform: 'Shopify', esp: 'Klaviyo', size: '10k – 50k',
    problem: 'flows leak', honeypot: '', revenue: '$100k–$500k', source: {},
  });
  assert.equal(p.revenue, '$100k–$500k');
  assert.equal(p.company, 'shop.example');
  assert.match(p.message, /Monthly revenue: \$100k–\$500k/);
});

test('an unset revenue band is left out, not sent as an empty string', () => {
  const p = wedgePayload({ name: 'A', email: 'a@b.co', honeypot: '', requestLabel: 'X', revenue: '', source: {} });
  assert.ok(!('revenue' in p));
  assert.ok(!/Monthly revenue/.test(p.message));
});

test('both forms render the select and post through the payload builders; the route reports it', () => {
  for (const f of ['src/components/WedgeForm.tsx', 'src/components/LifecycleForm.tsx']) {
    const s = read(f);
    assert.match(s, /REVENUE_BANDS/, f);
    assert.match(s, /Monthly revenue/, f);
    assert.match(s, /(wedgePayload|lifecyclePayload)\(/, f);
    assert.match(s, /trackLeadIfAccepted\(/, f);
  }
  const route = read('src/app/api/contact/route.ts');
  assert.match(route, /revenue/);
  assert.match(route, /Monthly revenue/);
});

test('generate_lead is untouched: same two calls, same event names', () => {
  assert.match(read('src/components/WedgeForm.tsx'), /trackLeadIfAccepted\('wedge', source, data\)/);
  assert.match(read('src/components/LifecycleForm.tsx'), /trackLeadIfAccepted\('lifecycle', source, data\)/);
});

test('US spelling across src (cancellation / cancelled stay: valid US)', () => {
  const uk =
    /\b(behaviours?|behavioural|catalogues?|colour(?:ed|s|ful)?|fulfilments?|generalis(?:e|ed|es|ing|ation)|honour(?:ed|s)?|judgements?|labelled|licences?|materialis(?:e|ed|es)|neighbours?|programmes?|specialis(?:e|ed|es|ing)|stabilis(?:e|ed|es)|summaris(?:e|ed|es)|organis(?:e|ed|es|ing|ation|ations))\b/gi;
  const hits: string[] = [];
  for (const f of walk(join(root, 'src'))) {
    if (!/\.(ts|tsx)$/.test(f) || f.endsWith('wpFixes.ts')) continue;
    const text = readFileSync(f, 'utf8');
    for (const m of text.matchAll(uk)) hits.push(`${f.slice(root.length)}: ${m[0]}`);
  }
  assert.deepEqual(hits, []);
});

test('"ecosystem" is brand wording only on /about/ and /ecosystem/; the company frame is Build, Connect, Automate, Grow', () => {
  const home = read('src/app/page.tsx');
  const meta = home.match(/description:\s*\n?\s*'([^']+)'/)?.[1] ?? '';
  assert.ok(meta.length > 0 && meta.length <= 155, `home meta is ${meta.length}`);
  assert.match(meta, /Build/i);
  assert.match(meta, /Connect/i);
  assert.match(meta, /Automate/i);
  assert.match(meta, /Grow/i);
  assert.ok(!/ecosystem|Experience, Operations/i.test(meta));
  for (const f of ['src/app/layout.tsx', 'src/components/v3/Footer.tsx', 'src/app/opengraph-image.tsx']) {
    assert.ok(!/Experience, Operations, Data and Growth/.test(read(f)), f);
  }
  assert.ok(!/Experience,\s*\n?\s*Operations/.test(read('src/app/llms.txt/route.ts')));
});

test('/email-marketing-agency/ has six "What we do" cards, the sixth is the Klaviyo migration', () => {
  assert.equal(EMAIL_AGENCY.what.cards.length, 6);
  const last = EMAIL_AGENCY.what.cards[5];
  assert.equal(last.title, 'Migration to Klaviyo');
  assert.match(last.body, /Mailchimp or Omnisend/);
  assert.ok(!/\d/.test(last.body), 'no numbers');
  assert.match(EMAIL_AGENCY.what.cards[4].body, /fulfillment/);
});

test('T-29141 lines: no payback promise, no stat tile holding a non-number', () => {
  const data = read('src/data/index.ts');
  assert.ok(!/pay back fast/i.test(data));
  assert.ok(!/value:\s*['"](Flow-led revenue|Healthier opens)['"]/.test(data));
  assert.ok(!/strong email revenue, healthy open rates/.test(read('src/data/wedges.ts')));
});

test('app-video post: unsourced figures are removed from the rendered body', async () => {
  const { applyWpFixes } = await import('../src/lib/wpFixes.ts');
  const html =
    '<p class="wp-block-paragraph">With millions of applications available in different stores, being a developer has become a business of the future. In recent years, this booming new market in India has created almost 20,000 jobs. Apple has announced that it has provided developers around $ 20 billion worldwide. Then, why not begin writing an app and see if you can be successful.</p>';
  const out = applyWpFixes('how-to-create-an-app-video-creating-app', html);
  assert.ok(!/20,000|billion/.test(out));
  assert.match(out, /business of the future\. Then, why not begin/);
});

test('WordPress posts: US spelling in text, never inside tags or URLs; cancellation stays', async () => {
  const { applyWpFixes } = await import('../src/lib/wpFixes.ts');
  const out = applyWpFixes('x', '<p>A behaviour and a catalogue, cancellation, per cent. <a href="/colour-guide/" title="colour">Judgement</a></p>');
  assert.equal(out, '<p>A behavior and a catalog, cancellation, percent. <a href="/colour-guide/" title="colour">Judgment</a></p>');
});

test('WordPress meta descriptions are authored and at most 155 characters', async () => {
  const { WP_DESC_OVERRIDES } = await import('../src/lib/wpFixes.ts');
  assert.equal(Object.keys(WP_DESC_OVERRIDES).length, 3);
  for (const [slug, d] of Object.entries(WP_DESC_OVERRIDES) as [string, string][]) {
    assert.ok(d.length <= 155 && !/…$/.test(d), slug);
  }
});

test('T-29425: wedge booking buttons point at the real DeskChime link, never a placeholder', async () => {
  const { BOOKING_URL } = await import('../src/lib/booking.ts');
  const withBooking = WEDGES.filter((w: any) => w.booking);
  assert.ok(withBooking.length > 0, 'at least one wedge has a booking link');
  for (const w of withBooking as any[]) {
    assert.equal(w.booking.href, BOOKING_URL);
    assert.ok(!w.booking.href.startsWith('#'));
  }
});
