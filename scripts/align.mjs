/**
 * One left edge, or it is a defect.
 *
 * Every horizontal container on a page — the nav bar, the breadcrumb bar, the
 * hero, each section, the CTA band, the footer — has to start its content at
 * the same x. The artboards say so in two different constructions, which is
 * how they came apart:
 *
 *   · a section pads itself and centres a 1330 box inside it
 *   · a bar sets `max-width:1442px` and pads *inside* that
 *
 * 1442 = 1330 + 2x56, so both put the edge in the same place. `v3.css` states
 * that once as `--v3-shell-outer`; this checks that the rendered page agrees.
 *
 * IT HAS TO RUN. Two of the three defects this found were invisible at the
 * width a developer works at: the breadcrumb bar carried `margin: 0`, which
 * cancelled `.v3-shell`'s own `margin: 0 auto`, so it stayed pinned to the
 * viewport's left edge — but only once the viewport passed the shell's
 * max-width. At 1440 it looked perfect. At 2560 it was 559px out.
 *
 * Same construction as scripts/measure.mjs: the Chrome already on the machine,
 * over CDP, one page at a time. Needs `npm run start` on :3000 first.
 *
 *   node scripts/align.mjs
 */
import { spawn } from 'node:child_process';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9444;  /* not measure.mjs's 9333, so the two can run apart */
const BASE = 'http://localhost:3000';
/* `/products/dialoncloud/` is here because the product *detail* template was
   the one detail family this harness never opened — `/products/` measures the
   index, which is a different page. It was also the one template the V4 port
   skipped, so nothing had ever checked its left edge. */
const ROUTES = ['/', '/ecosystem/', '/case-studies/', '/case-studies/trend-transport-logistics-automation/', '/services/', '/industries/', '/insights/', '/products/', '/products/dialoncloud/', '/about/', '/contact/'];
const WIDTHS = [2560, 1440, 390];

const PROBE = `(() => {
  const x = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return Math.round(r.left + parseFloat(cs.paddingLeft || 0));
  };
  const first = (...sels) => { for (const s of sels) { const e = document.querySelector(s); if (e) return e; } return null; };
  return {
    nav:     x(first('.v3-nav-inner')),
    crumbs:  x(first('.v3-crumbs')),
    hero:    x(first('.v3-hero-body')),
    section: x(first('.v3-section .v3-shell')),
    cta:     x(first('.v3-ctaband-inner', '.v3-cta-inner')),
    footer:  x(first('.v3-foot > *')),
  };
})()`;

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', '--user-data-dir=/tmp/align-profile', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let version;
for (let i = 0; i < 60; i++) {
  try { version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); break; } catch { await sleep(250); }
}
if (!version) { chrome.kill(); throw new Error('chrome did not start'); }

let id = 0;
function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    const pending = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    };
    ws.onopen = () => resolve({
      send: (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); }),
      close: () => ws.close(),
    });
    ws.onerror = reject;
  });
}

const rows = [];
for (const route of ROUTES) {
  for (const width of WIDTHS) {
    const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const c = await connect(t.webSocketDebuggerUrl);
    await c.send('Page.enable');
    await c.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
    await c.send('Page.navigate', { url: BASE + route });
    await sleep(1400);
    const r = await c.send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
    rows.push({ route, width, ...(r.result?.result?.value ?? {}) });
    c.close();
    await fetch(`http://127.0.0.1:${PORT}/json/close/${t.id}`);
  }
}
chrome.kill();

const KEYS = ['nav', 'crumbs', 'hero', 'section', 'cta', 'footer'];
let bad = 0;
console.log('route'.padEnd(34), 'w'.padStart(5), ...KEYS.map((k) => k.padStart(8)), '  verdict');
for (const row of rows) {
  const vals = KEYS.map((k) => row[k]).filter((v) => v !== null && v !== undefined);
  const ok = new Set(vals).size <= 1;
  if (!ok) bad++;
  console.log(
    row.route.padEnd(34), String(row.width).padStart(5),
    ...KEYS.map((k) => String(row[k] ?? '—').padStart(8)),
    '  ' + (ok ? 'aligned' : 'MISALIGNED')
  );
}
console.log(bad === 0 ? '\nAll containers share one left edge on every route and width.' : `\n${bad} row(s) misaligned.`);
