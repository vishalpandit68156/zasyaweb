#!/usr/bin/env node
/**
 * shoot — product screenshots for `/products` and the homepage rail, captured
 * at a fixed frame so the four are interchangeable in one grid.
 *
 * §10 of the brand book ranks "a screenshot of the real system" first, and we
 * own all four products, so there is no licensing question here — only a
 * capture. What there IS is a publishing question, and it has bitten this repo
 * twice. Read §"The gate" below before adding a target.
 *
 * FRAME: 1600 × 1000 CSS px at deviceScaleFactor 2 → a 3200 × 2000 PNG. 8:5,
 * which is what the artboards draw and what three of the four shots already
 * are. `/products` renders these in a column that stretches to the height of
 * the copy beside it, cropped `object-position: top left`, so **the top-left
 * of the frame is the part that survives** — compose for it.
 *
 * NO NEW DEPENDENCIES, same as `measure.mjs`: this drives the Chrome already on
 * the machine over CDP. The connect/send/once plumbing below is that file's,
 * kept as a second copy on purpose — a shared harness module would couple a
 * throwaway capture tool to the conformance sweep, and the sweep is the one
 * that has to keep working.
 *
 * ⚠️ NODE ≥22. The transport is the global `WebSocket`. On this repo's default
 * node (v20.19.6) every connection attempt throws inside connect()'s catch and
 * the run reports "Chrome never came up on the debugging port", which is a
 * false diagnosis of Chrome. Run it with a 22+ or 24 runtime.
 *
 *   node scripts/shoot.mjs                    — every public target
 *   node scripts/shoot.mjs iamvector          — just this one
 *   node scripts/shoot.mjs --profile ~/dc     — reuse a signed-in Chrome profile
 *   node scripts/shoot.mjs --head             — show the window (for logging in)
 *
 * ── The gate ──────────────────────────────────────────────────────────────
 * A screenshot publishes whatever is legible in it, and the text sweeps in
 * `doc/v4-conformance.md` §5e cannot see pixels. Two rules, both learned here:
 *
 *   1. NO CLIENT DATA. Naming work and naming who it was for are two separate
 *      permissions (`00-claims-register.md`, `scripts/redaction-rules.mjs`).
 *      A campaign named after a client's vertical is a client name.
 *   2. NO PERFORMANCE NUMBERS. `shot-dialoncloud-campaigns.png` shipped a
 *      96.3% delivery rate, a 60.9% open rate and "1152.6% vs last month" on a
 *      page whose whole argument is deliverability. None had a register row.
 *      In-app counts of a demo workspace are fine — 3 overdue follow-ups is
 *      product state, not a claim. A rate is a claim.
 *
 * So: capture from a seeded demo or QA workspace, and read the frame back
 * before committing it.
 */

import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9334; // not measure.mjs's 9333, so both can be open at once
const W = 1600;
const H = 1000;
const DPR = 2;
const OUT = process.env.OUT || path.join(process.cwd(), 'public', 'assets', 'shots');

/**
 * What to point the camera at.
 *
 * `auth` marks a target behind a login. Headless Chrome starts signed out of
 * everything, so those need `--profile <dir> --head`, a one-time sign-in, and
 * a second run — or the PNG dropped into public/assets/shots by hand.
 *
 * `settle` is extra milliseconds after load for the target's own animations.
 * Everything else waits on the load event, never on a clock.
 */
export const TARGETS = [
  {
    slug: 'iamvector',
    file: 'shot-iamvector-home.png',
    url: 'https://iamvector.com/',
    caption: 'IamVector — icon & SVG library',
    settle: 1200,
    /* The marketing hero carries "200,000+ free SVG icons", which
       doc/brand-system.md §3b keeps off this site deliberately. It sits below
       the crop in both placements today — but the icon grid is the better
       frame anyway, because it shows the library rather than a claim about it.
       Point this at a search result once the URL is stable. */
  },
  {
    slug: 'folioripple',
    file: 'shot-folioripple-home.png',
    url: 'https://folioripple.com/',
    caption: 'FolioRipple — living career profiles',
    settle: 1200,
    /* A public profile page is the stronger frame — it shows the living record
       the copy describes, rather than the pitch for it. Swap the URL for one
       of our own team's public profiles when the roster is filled in. */
  },
  {
    slug: 'dialoncloud',
    file: 'shot-dialoncloud-home.png',
    url: 'https://dialoncloud.com/',
    caption: 'DialonCloud — communication engine',
    settle: 1500,
    /* The product's own published marketing page: demo data, no client, no
       claim. The Campaigns view inside the app is the frame this actually
       wants, but only from a seeded demo workspace — see rule 2 above. */
  },
  {
    slug: 'deskchime',
    file: 'shot-deskchime-dashboard.png',
    url: 'https://deskchime.com/',
    caption: 'Deskchime — performance workflows',
    auth: true,
    settle: 1500,
    /* The shot in public/ is a clean 3200×2000 capture of the product's own
       prototype and is the best of the four. Do not overwrite it with the
       marketing page. Listed so the frame spec is recorded, not because it
       needs re-shooting. */
  },
];

/* ── CDP, same plumbing as measure.mjs ───────────────────────────────────── */

let ws, nextId = 1;
const pending = new Map();
const waiters = new Set();

function once(method, sessionId, ms = 30000) {
  return new Promise((res, rej) => {
    const w = { method, sessionId, res };
    waiters.add(w);
    setTimeout(() => { waiters.delete(w); rej(new Error(`timeout ${method}`)); }, ms);
  });
}

function send(method, params = {}, sessionId) {
  const id = nextId++;
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
}

async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      const { webSocketDebuggerUrl } = await r.json();
      ws = new WebSocket(webSocketDebuggerUrl);
      await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
      ws.onmessage = (ev) => {
        const m = JSON.parse(ev.data);
        if (m.id && pending.has(m.id)) {
          const { res, rej } = pending.get(m.id);
          pending.delete(m.id);
          if (m.error) rej(new Error(m.error.message));
          else res(m.result);
          return;
        }
        /* Page.navigate resolves on COMMIT, not on load. Without the event
           waiters the capture races the outgoing document. */
        if (m.method) for (const w of [...waiters]) {
          if (w.method === m.method && (!w.sessionId || w.sessionId === m.sessionId)) {
            waiters.delete(w); w.res(m.params);
          }
        }
      };
      return;
    } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error(
    'Chrome never came up on the debugging port. If this is Node 20, that is the '
    + 'real cause: the global WebSocket does not exist and every attempt threw.',
  );
}

/* ── Drive ───────────────────────────────────────────────────────────────── */

const argv = process.argv.slice(2);
const head = argv.includes('--head');
const profileIx = argv.indexOf('--profile');
const profile = profileIx >= 0 ? argv[profileIx + 1] : '/tmp/zasya-shoot-profile';
const names = argv.filter((a) => !a.startsWith('--') && a !== profile);

const picked = names.length ? TARGETS.filter((t) => names.includes(t.slug)) : TARGETS.filter((t) => !t.auth);
if (!picked.length) {
  console.error(`no targets matched. known: ${TARGETS.map((t) => t.slug).join(', ')}`);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  ...(head ? [] : ['--headless=new']),
  `--remote-debugging-port=${PORT}`, '--disable-gpu',
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
  `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

try {
  await connect();
  /* One page at a time, closed between targets. A page-per-target fan-out is
     what exhausts this machine. */
  for (const t of picked) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    try {
      await send('Emulation.setDeviceMetricsOverride',
        { width: W, height: H, deviceScaleFactor: DPR, mobile: false }, sessionId);
      await send('Page.enable', {}, sessionId);
      const loaded = once('Page.loadEventFired', sessionId);
      await send('Page.navigate', { url: t.url }, sessionId);
      await loaded;
      /* Fonts, not a clock — a fixed sleep is how measure.mjs captured unstyled
         pages and reported failures that did not exist. The settle after it is
         for the target's own entrance animations, which no promise exposes. */
      await send('Runtime.evaluate', {
        expression: 'document.fonts ? document.fonts.ready.then(() => true) : true',
        awaitPromise: true,
      }, sessionId);
      if (t.settle) await new Promise((r) => setTimeout(r, t.settle));

      /* REFUSE TO WRITE AN INTERSTITIAL.
         iamvector.com sits behind Cloudflare, which serves headless Chrome a
         "Performing security verification" page on some paths. That page loads,
         its fonts resolve, and it screenshots perfectly — so without this check
         the run reports success and silently replaces a good product shot with
         a Cloudflare holding page. It did exactly that once. */
      const { result: guard } = await send('Runtime.evaluate', {
        expression: `({ title: document.title, text: document.body.innerText.slice(0, 400) })`,
        returnByValue: true,
      }, sessionId);
      const blocked = /just a moment|security verification|attention required|checking your browser|verify you are human|access denied/i;
      if (blocked.test(guard.value.title) || blocked.test(guard.value.text)) {
        console.error(`${t.slug.padEnd(12)} SKIPPED — bot interstitial, not the product:`);
        console.error(`${''.padEnd(12)} ${guard.value.title || guard.value.text.split('\n')[0]}`);
        console.error(`${''.padEnd(12)} retry with --head --profile <dir>, or capture by hand`);
        continue;
      }

      const { data } = await send('Page.captureScreenshot',
        { format: 'png', captureBeyondViewport: false }, sessionId);
      const file = path.join(OUT, t.file);
      writeFileSync(file, Buffer.from(data, 'base64'));
      console.log(`${t.slug.padEnd(12)} ${W * DPR}×${H * DPR}  ${file}`);
      console.log(`${''.padEnd(12)} caption: ${t.caption}`);
      console.log(`${''.padEnd(12)} ⚠️  read the frame back before committing — client names, rates`);
    } finally {
      await send('Target.closeTarget', { targetId });
    }
  }
} finally {
  ws?.close();
  chrome.kill();
}
