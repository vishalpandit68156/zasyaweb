#!/usr/bin/env node
/**
 * T-28778 viewport check for /email-marketing-agency/. Run against a running `next start`:
 *   node scripts/lifecycle-first-screen-check.mjs http://localhost:3401 [outDir]
 *
 * Playwright is not a dependency of this repo; it is loaded from the hrmreports
 * checkout (read-only). Override with PLAYWRIGHT_PATH.
 *
 * Asserts, at 390x844 and 1440x900, with NO scrolling: the offer line, the proof
 * figure and the "Book a value call" button each have their whole bounding box
 * inside the viewport; the page does not scroll sideways; the URL with a utm /
 * dc_cid query answers 200. With an outDir it also saves full-page screenshots.
 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT_PATH ?? '/Library/WebServer/Documents/workspace/Zasya/hrmreports/node_modules/playwright');
const base = process.argv[2] ?? 'http://localhost:3000';
const outDir = process.argv[3];
const QUERY = '?utm_source=apollo&utm_medium=email&utm_campaign=x&dc_cid=y';
const sizes = [
  { name: '390', width: 390, height: 844 },
  { name: '1440', width: 1440, height: 900 },
];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failed++; };

const browser = await pw.chromium.launch();
try {
  const res = await fetch(`${base}/email-marketing-agency/${QUERY}`);
  check(res.status === 200, `GET /email-marketing-agency/${QUERY} -> ${res.status}`);
  for (const { name, width, height } of sizes) {
    const ctx = await browser.newContext({ viewport: { width, height } });
    const page = await ctx.newPage();
    await page.goto(`${base}/email-marketing-agency/${QUERY}`, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const targets = {
      'offer line': page.getByText('Lifecycle email built on your real order and fulfilment data.', { exact: false }).first(),
      'proof figure': page.locator('.lp-heroproof').first(),
      'booking CTA': page.locator('main a[href="#start"]', { hasText: 'Book a value call' }).first(),
    };
    for (const [label, loc] of Object.entries(targets)) {
      const box = (await loc.count()) ? await loc.boundingBox() : null;
      const inside = !!box && box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height;
      check(inside, `${name}: ${label} inside ${width}x${height} without scrolling${box ? ` (y ${Math.round(box.y)}-${Math.round(box.y + box.height)})` : ' (not found)'}`);
    }
    const dc = page.locator('.lp-herolink a[href="/products/dialoncloud/"]').first();
    const dbox = (await dc.count()) ? await dc.boundingBox() : null;
    console.log(`INFO  ${name}: DialOnCloud link ${dbox ? `y ${Math.round(dbox.y)}-${Math.round(dbox.y + dbox.height)}` : 'not found'}`);
    const sw = await page.evaluate(() => ({ s: document.documentElement.scrollWidth, w: window.innerWidth }));
    check(sw.s === sw.w, `${name}: scrollWidth ${sw.s} == innerWidth ${sw.w}`);
    if (outDir) await page.screenshot({ path: `${outDir}/lifecycle-${name}.png`, fullPage: true });
    await ctx.close();
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
