#!/usr/bin/env node
/**
 * measure — the harness `doc/brand-system.md` §8 refers to, rebuilt.
 *
 * §8 describes a `measure.js` that "now implements 2.5.8 properly — pass on
 * size (>=24x24) or on spacing — with buttons still held to 44". No such file
 * exists anywhere in this workspace, so every rule it describes is currently
 * enforced by nothing.
 *
 * The canvas export's own `react-port.md` §5 is the reason it has to run
 * rather than be read: three failure modes are invisible on a desktop monitor,
 * and all three found real defects in the HTML that reading the markup did not.
 *
 * NO NEW DEPENDENCIES. Node 24 ships a global WebSocket, so this drives the
 * Chrome already on the machine over CDP directly. Playwright would pull ~300MB
 * and a second browser onto a 16GB box for something 200 lines can do.
 *
 * ONE PAGE AT A TIME, closed between URLs. A page-per-route fan-out is exactly
 * what exhausts this machine.
 *
 *   node scripts/measure.mjs                 — every route, three viewports
 *   node scripts/measure.mjs / /about        — just these
 *   node scripts/measure.mjs --w 390 /       — one viewport
 */

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333;
const BASE = process.env.BASE || 'http://localhost:3000';
const OUT = process.env.OUT || '/private/tmp/claude-501/-Library-WebServer-Documents-workspace-Zasya-Zasya-New/c2e49a02-0bbd-41a2-9424-f99e8830d58f/scratchpad/measure';

/** Every route worth measuring; dynamic routes get three representative slugs. */
export const ROUTES = [
  '/', '/ecosystem', '/about', '/team', '/careers', '/how-we-work', '/foundation',
  '/contact', '/estimate',
  '/services', '/solutions', '/products', '/industries', '/case-studies', '/insights',
  '/services/ai-workflow-automation', '/services/web-development', '/services/graphic-design',
  '/solutions/workflow-automation', '/solutions/ai-business-automation', '/solutions/mvp-to-platform',
  // The email pair. `/email-marketing-agency` is the only route carrying all three
  // image renderers (marquee, stage switcher, campaign scroller) and the
  // solution page is the only one whose `logoStrip` band can render at all,
  // so neither is covered by anything else in this list.
  '/email-marketing-agency', '/solutions/email-marketing-automation',
  '/industries/logistics', '/industries/ecommerce', '/industries/startups-growing-teams',
  // All four, and `folioripple` is the one that matters: it is the long-content
  // outlier (14 highlights, 19 use cases, 10 FAQ rows against a template that
  // now draws six/six/five) and the only Beta status pill. `dialoncloud` is the
  // widest integrations pair. Two slugs could not see either.
  '/products/deskchime', '/products/dialoncloud', '/products/iamvector', '/products/folioripple',
  '/privacy-policy', '/terms-and-conditions', '/refund-policy',
  // Two families the harness never covered. Both are detail templates with
  // conditional bands, which is exactly where a metre or overflow defect hides.
  // ⚠️ Local insight slugs, so they are always present without a network call —
  // but local insights carry no `image`, so NEITHER exercises the cover branch.
  // Only a WordPress slug does, and hardcoding one makes this harness depend on
  // a live upstream. Run one by hand when checking covers.
  '/insights/what-to-require-from-a-backend-team', '/insights/laravel-security-practical-rules',
  '/case-studies/trend-transport-logistics-automation',
  // The four wedge landing pages. They are the only routes carrying their own
  // `lp-*` layer rather than the shared `.v3-*` chassis, so nothing the other
  // 32 routes measure says anything about them.
  '/for/shopify-brands/first-three-flows', '/for/shopify-brands/flow-coverage', '/for/shopify-brands/integration-audit',
  '/for/freight-operators/leak-audit', '/for/email-agencies/production-partnership',
];

const args = process.argv.slice(2);
let widths = [390, 768, 1440];
const wi = args.indexOf('--w');
if (wi >= 0) { widths = [Number(args[wi + 1])]; args.splice(wi, 2); }
const routes = args.length ? args : ROUTES;

/* ── CDP over one browser socket, flattened sessions ────────────────────── */

let ws, nextId = 1;
const pending = new Map();
const waiters = new Set();

/** Resolve on the next matching CDP event, or after `ms`. */
function once(method, sessionId, ms = 30000) {
  return new Promise((res) => {
    const w = { method, sessionId, res };
    waiters.add(w);
    setTimeout(() => { waiters.delete(w); res(null); }, ms);
  });
}

function send(method, params = {}, sessionId) {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    setTimeout(() => pending.has(id) && (pending.delete(id), rej(new Error(`timeout ${method}`))), 60000);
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
          if (m.error) rej(new Error(m.error.message)); else res(m.result);
          return;
        }
        /* CDP events, not responses. Without these the run is a race:
           Page.navigate resolves as soon as navigation is COMMITTED, so the
           probe that follows can evaluate against the outgoing about:blank
           context. That is why the gate passed at one viewport and failed at
           the next two — it was timing, not the page. */
        if (m.method) for (const w of [...waiters]) {
          if (w.method === m.method && (!w.sessionId || w.sessionId === m.sessionId)) {
            waiters.delete(w); w.res(m.params);
          }
        }
      };
      return;
    } catch { await new Promise((r) => setTimeout(r, 500)); }
  }
  throw new Error('Chrome never came up on the debugging port');
}

/* ── The probe. Runs in the page; returns plain JSON. ────────────────────── */

const PROBE = `(() => {
const vw = innerWidth, out = { vw, path: location.pathname };
const sel = (el) => {
  if (!el || !el.tagName) return '?';
  const c = (el.className && typeof el.className === 'string')
    ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '';
  return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + c;
};
const vis = (el) => {
  const s = getComputedStyle(el);
  if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
  /* The mobile nav drawer stays in the DOM at desktop and is moved off-canvas
     rather than hidden, so display/visibility alone let it through and it
     reported contrast failures for text no one at 1440 can see. */
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return false;
  if (r.right <= 0 || r.left >= innerWidth) return false;
  return true;
};

/* 1 — overflow (react-port.md §5.1) */
out.scrollWidth = document.documentElement.scrollWidth;
out.overflow = out.scrollWidth - vw;
if (out.overflow > 1) {
  out.overflowers = [...document.querySelectorAll('body *')]
    .filter(vis).map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter((x) => x.r.right > vw + 1 && x.r.width > 1)
    /* the innermost offender is the cause; ancestors merely inherit it */
    .filter((x) => ![...x.el.children].some((c) => c.getBoundingClientRect().right > vw + 1))
    .slice(0, 6).map((x) => ({ sel: sel(x.el), right: Math.round(x.r.right), w: Math.round(x.r.width) }));
}

/* 2 — orphan stretch in wrap rows (react-port.md §5.2 / book §08) */
out.wrapRows = [];
for (const el of document.querySelectorAll('body *')) {
  const s = getComputedStyle(el);
  if (s.display !== 'flex' || s.flexWrap !== 'wrap') continue;
  const kids = [...el.children].filter(vis);
  if (kids.length < 3) continue;
  const rects = kids.map((k) => k.getBoundingClientRect()).filter((r) => r.width > 0);
  if (rects.length < 3) continue;
  /* The defect react-port.md §3 describes is specific: a row ACTUALLY wraps, and
     the item that wrapped inherits the whole free space, becoming a banner
     beside its siblings. Two things make that easy to get wrong.

     GROUPING. A flex line must be found by vertical OVERLAP, not by rounding
     'top'. Centre-aligned items of different heights have different tops on the
     SAME line, and bucketing by top reported .v3-foundation's 96 + 724 + 222
     (which sum, with gaps, to exactly its 1128px container) as three wrapped
     rows. That one mistake produced every wrap finding in the first sweep.

     STRETCH. Being the widest item is not the defect — a long breadcrumb leaf is
     wide because its title is long. The defect is absorbing the free space, so
     require the lone item to fill most of the container AND to be able to grow. */
  const lines = [];
  for (const r of rects.slice().sort((a, b) => a.top - b.top)) {
    const line = lines.find((L) => r.top < L.bottom - 1 && r.bottom > L.top + 1);
    if (line) { line.items.push(r); line.top = Math.min(line.top, r.top); line.bottom = Math.max(line.bottom, r.bottom); }
    else lines.push({ top: r.top, bottom: r.bottom, items: [r] });
  }
  if (lines.length < 2) continue;
  /* If EVERY item is alone on its own line the row has simply become a single
     column, which is what §08 asks for below 720 — "everything becomes a single
     column" — and each item filling the width is the point, not a defect. The
     orphan is only an orphan when it stretches BESIDE siblings that shared a
     line. Without this, all five remaining findings were phone-width stacks. */
  if (!lines.some((L) => L.items.length >= 2)) continue;
  const cs2 = getComputedStyle(el);
  const inner = el.clientWidth - parseFloat(cs2.paddingLeft || 0) - parseFloat(cs2.paddingRight || 0);
  const lone = lines.filter((L) => L.items.length === 1).map((L) => L.items[0]);
  const others = rects.filter((r) => !lone.includes(r)).map((r) => r.width);
  const median = others.length ? others.sort((a, b) => a - b)[Math.floor(others.length / 2)] : 0;
  for (const r of lone) {
    const kid = kids[rects.indexOf(r)];
    const grows = kid && Number(getComputedStyle(kid).flexGrow) > 0;
    if (!grows) continue;
    if (r.width < inner * 0.8) continue;
    if (median && r.width / median < 1.8) continue;
    out.wrapRows.push({
      sel: sel(el), n: kids.length, lines: lines.length,
      orphan: Math.round(r.width), container: Math.round(inner), median: Math.round(median),
    });
  }
}

/* 3 — tap targets. WCAG 2.5.8 as written, plus the house floors.
      brand-system.md §8: a flat 36px floor is the WRONG check and reports
      ~60 false positives; 2.5.8 passes on size OR on spacing. */
const targets = [...document.querySelectorAll('a[href], button, summary, [role=button]')]
  .filter(vis).map((el) => ({ el, r: el.getBoundingClientRect() }))
  .filter((x) => x.r.width > 0 && x.r.height > 0);
const inProse = (el) => {
  const p = el.parentElement;
  return p && /^(P|LI|TD|DD|BLOCKQUOTE)$/.test(p.tagName) && getComputedStyle(el).display.startsWith('inline');
};
const kind = (el) => {
  if (el.closest('[data-fl]') || el.hasAttribute('data-fl')) return 'footer';
  if (el.closest('[data-crumb]') || el.hasAttribute('data-crumb') || /crumb/.test(el.className || '')) return 'crumb';
  if (el.tagName === 'BUTTON' || el.hasAttribute('data-btn') || /v3-btn|\\bbtn\\b/.test(el.className || '')) return 'button';
  return 'link';
};
out.taps = [];
for (const { el, r } of targets) {
  const k = kind(el);
  const floor = k === 'button' ? 44 : k === 'crumb' ? 40 : k === 'footer' ? (vw <= 1080 ? 36 : 0) : 0;
  if (floor && r.height + 0.5 < floor) {
    out.taps.push({ sel: sel(el), kind: k, h: +r.height.toFixed(1), need: floor, rule: 'house' });
    continue;
  }
  if (k !== 'link' && k !== 'footer') continue;
  if (inProse(el)) continue;
  if (r.width >= 24 && r.height >= 24) continue;           /* passes on size */
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const clash = targets.some(({ el: o, r: q }) => {
    if (o === el) return false;
    const dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy;
    return Math.hypot(dx, dy) < 24;
  });
  if (clash) out.taps.push({ sel: sel(el), kind: k, h: +r.height.toFixed(1), w: +r.width.toFixed(1), rule: '2.5.8 spacing' });
}

/* 4 + 5 — the type floor and the contrast floor, on real text only */
const lum = (c) => {
  const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const parse = (s) => (s.match(/[\\d.]+/g) || []).map(Number);
const ratio = (f, b) => { const a = lum(f), c = lum(b); return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05); };
/* Composite a partly-transparent colour over its ground. Reading only the
   first three channels treated rgba(255,255,255,.7) on ink as pure white and
   reported a 1.12 failure for text that actually measures about 8.7:1. */
const over = (fg, bg) => {
  const a = fg.length > 3 ? fg[3] : 1;
  return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a));
};
/* A gradient ground, which \`background-color\` does not report.

   ⚠️ THIS IS WHY THE CHECK WAS BLIND ON EVERY DARK HERO. \`.v3-field\` paints the
   hero with \`background: <gradient>, <gradient>, linear-gradient(...)\` — a
   shorthand carrying only images, which resets \`background-color\` to
   transparent. So the walk below sailed past the ink ground, reached \`body\`,
   and measured hero text against WHITE: mint on ink reported 1.83 (its
   mint-on-white ratio) when it actually measures 8.3, and \`rgba(255,255,255,.7)\`
   reported a flat 1.00. Every dark hero produced a page of false failures, on
   exactly the surface the contrast floor exists to police.

   The last colour in the shorthand is the bottom-most layer, which is the base
   ground in every \`.v3-field\`-shaped rule here — so read colour stops and take
   the last opaque one. This does not evaluate gradient geometry: a stop that is
   opaque somewhere and transparent elsewhere is read at its opaque value, which
   is the safe direction for a floor check but not a general solution. Sampling
   the rendered pixel is the only exact answer and needs a screenshot per node. */
const COLOR_RE = /rgba?\\(([^)]+)\\)/g;
const gradientBase = (img) => {
  if (!img || img === 'none') return null;
  const cols = [...img.matchAll(COLOR_RE)]
    .map((m) => m[1].split(/[\\s,\\/]+/).filter(Boolean).map(Number))
    .filter((c) => c.length >= 3 && c.every((v) => !Number.isNaN(v)));
  if (!cols.length) return null;
  const norm = (c) => (c.length < 4 ? [c[0], c[1], c[2], 1] : c.slice(0, 4));
  for (let i = cols.length - 1; i >= 0; i--) {
    const c = norm(cols[i]);
    if (c[3] >= 0.999) return c;
  }
  const last = norm(cols[cols.length - 1]);
  return last[3] > 0.02 ? last : null;
};
const bgOf = (el) => {
  /* Walk to the document element, not to an arbitrary depth: the ground on
     /ecosystem sits five or more levels above the text that reads against it. */
  for (let n = el; n; n = n.parentElement) {
    const cs = getComputedStyle(n);
    const p = parse(cs.backgroundColor);
    if (p.length >= 3 && (p.length < 4 || p[3] >= 0.999)) return p.slice(0, 3);
    if (p.length === 4 && p[3] > 0.02) return over(p, bgOf(n.parentElement || document.body));
    const g = gradientBase(cs.backgroundImage);
    if (g) {
      return g[3] >= 0.999
        ? g.slice(0, 3)
        : over(g, bgOf(n.parentElement || document.body));
    }
  }
  return [255, 255, 255];
};
out.tiny = []; out.contrast = [];
const seenT = new Set(), seenC = new Set();
const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n = walk.nextNode(); n; n = walk.nextNode()) {
  const t = n.nodeValue.trim();
  if (t.length < 2) continue;
  const el = n.parentElement;
  if (!el || !vis(el)) continue;
  /* <video>/<audio> fallback text never paints in a browser that plays them */
  if (el.closest('video, audio, noscript')) continue;
  /* Clip-based screen-reader text paints nothing a sighted user sees, and
     display/visibility checks do not catch it. .v3-sr-only is exactly this. */
  const cs0 = getComputedStyle(el);
  if (cs0.clipPath === 'inset(50%)' || /rect\\(0/.test(cs0.clip || '') ||
      el.closest('.v3-sr-only, .sr-only, [hidden]')) continue;
  /* aria-hidden text is not addressed to anybody: it is decorative, or it is a
     honeypot. The wedge forms' honeypot label is white on white BY DESIGN — a
     bot that can read it fills it and gets dropped — and it reported as four
     1.00:1 failures, one per landing page, until this line existed. A probe
     that cries wolf on intentional invisibility is a probe nobody trusts. */
  if (el.closest('[aria-hidden="true"]')) continue;
  const s = getComputedStyle(el);
  const fs = parseFloat(s.fontSize);
  const key = sel(el) + '|' + Math.round(fs);
  if (fs < 10.5 && !seenT.has(key)) { seenT.add(key); out.tiny.push({ sel: sel(el), px: +fs.toFixed(2), text: t.slice(0, 34) }); }
  /* 18px is the book's own "large only" boundary; above it 3:1 is the bar */
  if (fs >= 18) continue;
  const bold = Number(s.fontWeight) >= 700;
  const need = (fs >= 18.66 && bold) ? 3 : 4.5;
  const bg = bgOf(el);
  const cr = ratio(over(parse(s.color), bg), bg);
  if (cr + 0.02 < need && !seenC.has(key)) {
    seenC.add(key);
    out.contrast.push({ sel: sel(el), px: +fs.toFixed(1), color: s.color, ratio: +cr.toFixed(2), need, text: t.slice(0, 34) });
  }
}

/* 6 — images rendered above their own resolution.

   A 'sizes' string that under-declares its box does not overflow, does not
   fail contrast and does not shift the layout — it just ships a soft image, and
   nothing in this harness could see it. Two of the three email renderers were
   doing exactly that: 'StageSwitcher' declared '24vw' for a box that is 48% of
   a folded panel at 1080, so it fetched a derivative 1.78× too small.

   The check is resolution, not markup: an <img> whose natural width is less
   than the CSS box it paints into, times DPR, is being upscaled by the browser.
   That is true whatever the cause — a bad 'sizes', a source smaller than every
   size it is asked for, or a fixed width on a fluid box.

   Only real, laid-out images: 'naturalWidth === 0' is still loading, and SVGs
   have no meaningful natural size. 1.15 rather than 1.0 because a derivative
   lands on the nearest 'deviceSizes' step, so a few percent under is the
   normal quantisation and not a defect. */
out.softImages = [];
for (const img of document.querySelectorAll('img')) {
  if (!vis(img) || !img.naturalWidth) continue;
  if ((img.currentSrc || img.src).split('?')[0].endsWith('.svg')) continue;
  const box = img.getBoundingClientRect().width * devicePixelRatio;
  if (box < 8) continue;
  const scale = box / img.naturalWidth;
  if (scale > 1.15) {
    out.softImages.push({
      sel: sel(img),
      src: (img.currentSrc || img.src).slice(-72),
      natural: img.naturalWidth,
      need: Math.round(box),
      scale: +scale.toFixed(2),
      sizes: img.sizes || '(none)',
    });
  }
}

/* 7 — the type tokens, computed. Catches drift a markup diff cannot see. */
out.type = {};
for (const q of ['.v3-h1', '.v3-h2', '.v3-sechead .v3-h2', '.v3-eyebrow', '.v3-lead', '.v3-btn', '[data-btn]']) {
  const el = document.querySelector(q);
  if (!el) continue;
  const s = getComputedStyle(el);
  out.type[q] = {
    family: s.fontFamily.split(',')[0].replace(/['"]/g, ''),
    weight: s.fontWeight, size: s.fontSize, lh: s.lineHeight,
    ls: s.letterSpacing, tt: s.textTransform,
    ml: s.marginLeft,
    pad: s.padding, border: s.borderWidth,
  };
}
return out;
})()`;

/* ── Drive ───────────────────────────────────────────────────────────────── */

mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu',
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
  '--user-data-dir=/tmp/zasya-measure-profile', 'about:blank',
], { stdio: 'ignore' });

const results = [];
try {
  await connect();
  for (const route of routes) {
    for (const w of widths) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      try {
        await send('Emulation.setDeviceMetricsOverride',
          { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 720 }, sessionId);
        await send('Page.enable', {}, sessionId);
        const loaded = once('Page.loadEventFired', sessionId);
        await send('Page.navigate', { url: BASE + route }, sessionId);
        await loaded;
        /* WAIT FOR THE STYLESHEET, NOT FOR A CLOCK.
           A fixed sleep measured the page unstyled: every element came back at
           h=18, the bare line-box height, and the control pages reported 26 and
           15 tap-target failures that do not exist. Next serves its CSS through
           the client bundle in dev, so `load` alone is not enough either —
           poll until a known padded control is actually padded. */
        const ready = await send('Runtime.evaluate', {
          expression: `new Promise((res) => {
            const t0 = Date.now();
            const tick = () => {
              /* Viewport-independent: v3.css defines --acc on .v3, which sits on
                 <body>. Keying on a padded control instead failed at 390 and 768,
                 where the nav CTA it looked for is hidden behind the burger — the
                 gate then rejected every mobile measurement as unstyled. */
              const cs = getComputedStyle(document.body);
              const styled =
                cs.getPropertyValue('--acc').trim().toLowerCase() === '#10d9a3' &&
                /Roboto|Inter/i.test(cs.fontFamily || '');
              if (styled || Date.now() - t0 > 25000)
                return res({ styled, waited: Date.now() - t0 });
              requestAnimationFrame(tick);
            };
            tick();
          })`,
          returnByValue: true, awaitPromise: true,
        }, sessionId);
        if (!ready.result.value?.styled) throw new Error('stylesheet never applied — measurement would be false');
        const { result, exceptionDetails } = await send('Runtime.evaluate',
          { expression: PROBE, returnByValue: true, awaitPromise: false }, sessionId);
        if (exceptionDetails) throw new Error(exceptionDetails.text + ' ' + (exceptionDetails.exception?.description || ''));
        const r = { route, w, ...result.value };
        results.push(r);
        const n = (a) => (a ? a.length : 0);
        console.log(
          `${route.padEnd(42)} ${String(w).padStart(4)}  ` +
          `overflow ${r.overflow > 1 ? String(r.overflow) + 'px' : '·'}  ` +
          `wrap ${n(r.wrapRows) || '·'}  taps ${n(r.taps) || '·'}  ` +
          `<10.5px ${n(r.tiny) || '·'}  contrast ${n(r.contrast) || '·'}  ` +
          `soft-img ${n(r.softImages) || '·'}`
        );
      } catch (e) {
        console.log(`${route.padEnd(42)} ${String(w).padStart(4)}  ERROR ${e.message}`);
        results.push({ route, w, error: e.message });
      } finally {
        await send('Target.closeTarget', { targetId }).catch(() => {});
      }
    }
  }
} finally {
  writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 2));
  console.log(`\n${results.length} measurements → ${OUT}/results.json`);
  ws?.close();
  chrome.kill();
}
