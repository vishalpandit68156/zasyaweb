/**
 * Builds the email creatives and client marks that ship in `public/assets/`,
 * and generates the two dimension manifests the renderers read.
 *
 *   node scripts/build-email-shots.mjs          — convert, write, enforce budget
 *   node scripts/build-email-shots.mjs --check  — verify what shipped, convert nothing
 *
 * WHY THIS IS COMMITTED AND NOT A SHELL ONE-LINER. The manifests are
 * load-bearing: if they and the files disagree, every `next/image` reserves the
 * wrong box and the page shifts on load. A generator makes "re-derive the
 * truth" a command instead of an investigation, and `--check` makes the size
 * budget and the greyscale assumption enforceable rather than aspirational —
 * `measure.mjs` already records what happens to a rule nothing enforces.
 *
 * The sources live outside the repo and are ~300MB, so a clean checkout cannot
 * rebuild them. That is the same position `artboard-diff.mjs` is in; this
 * follows its resolution pattern, including exiting 0 rather than throwing when
 * the directory is absent. A harness that throws where the caller reads
 * "nothing to do" is how a harness silently stops working.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const REPO = fileURLToPath(new URL('../', import.meta.url));
const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const OUT_MAIL = join(REPO, 'public/assets/emails');
const OUT_LOGO = join(REPO, 'public/assets/client-logos');
const OUT_PRODUCT = join(REPO, 'public/assets/product-logos');

/**
 * The rendered width every variant targets.
 *
 * Peak device pixels across the three renderers is 1038 — the campaign
 * scroller at a 390 viewport on a DPR-3 phone, where `.v3-campaigns` collapses
 * to one 346px column. 1080 covers it AND is a literal entry in Next's default
 * `deviceSizes`, which matters more than the round number: with `sizes` present
 * Next builds its srcset from `deviceSizes` alone and ignores the intrinsic
 * `width`, so any source narrower than the largest requested width is upscaled
 * by the optimiser rather than clamped. That is what was happening to the
 * previous 296–482px sources.
 */
const W = 1080;

/**
 * How much of an email the `-top` crop keeps, as a multiple of its width.
 *
 * It is the largest visible aspect ratio of the three consumers, plus margin:
 *   · marquee     `clamp(340px,44vw,540px)` / `clamp(200px,22vw,300px)` = 2.00 mid-clamp
 *     (cells grown 2026-09-09 for the full-bleed band; the RATIO is unchanged,
 *      which is why this constant did not have to move with them)
 *   · stage shot-a  473px visible / 294px wide = 1.61
 *   · stage shot-b  416px visible / 307px wide = 1.34
 * If `.v3-stages-art`'s `min-height` or the marquee cell clamps ever change,
 * this constant is a dependency and nothing else will say so.
 */
const CROP_ASPECT = 2.2;
const CROP_H = Math.round(W * CROP_ASPECT);

/* Budget. Enforced, not documented — see the header. */
const MAX_TOP = 200 * 1024;
const MAX_FULL = 450 * 1024;
const MAX_DIR = 5.0 * 1024 * 1024;

/**
 * Source → id, written out rather than derived from sort order.
 *
 * The mapping is a decision (which creative is `email-08`, which six run in the
 * scroller), so it is recorded where it can be reviewed. Deriving it from
 * `readdirSync` order means a re-export silently renumbers every id and the
 * stage pairings in `src/data/lifecycleEmail.ts` quietly point at other emails.
 *
 * `note` is internal traceability only. It is never rendered — see
 * `redaction-rules.mjs`: naming the client is a separate permission from
 * showing the work, and a brand in a filename or a URL is published text.
 */
const SOURCES = [
  ['email-01', 'Chanceux - Your Mood, Your Collection.jpg', 'fragrance · browse prompt'],
  ['email-02', 'Frame 2147223489.jpg', 'gastropub · menu promo'],
  ['email-03', 'Halloween.jpg', 'energy drink · seasonal offer'],
  ['email-04', 'Memorial day.jpg', 'bags · seasonal offer'],
  ['email-05', 'NEW CLIENT- nuvibody.com.jpg', 'footwear · Black Friday'],
  ['email-06', 'Sand-Free. Stress-Free.jpg', 'bags · product launch'],
  ['email-07', 'Walks, Play & Style – Your Dog’s Favorites Await.jpg', 'pet · category push'],
  ['email-08', 'Welcome 18.jpg', 'cannabis · welcome, code'],
  ['email-09', 'Welcome email 1.jpg', 'intimates · welcome, code'],
  ['email-10', 'black friday.jpg', 'audio · countdown offer'],
  ['email-11', 'Discover the Flavors of Boustan.png', 'food · menu discovery'],
  ['email-12', 'Frank And Oak.png', 'apparel · welcome, code'],
  ['email-13', 'MT90 - VALENTINE 2.png', 'apparel · seasonal offer'],
  ['email-14', 'Mackage.png', 'outerwear · collection'],
  ['email-15', 'Over 250 styles, made to fit you. Limited time only!.png', 'footwear · range push'],
  ['email-16', 'Subject line_ A Cleaner Home, A Happier Cat 🐾.png', 'pet · education'],
  ['email-17', 'Sylvian Grant.png', 'jewellery · brand story'],
  ['email-18', 'Viho Vape - Strawberry Ice.png', 'vape · flavour launch'],
  ['email-19', 'Welcome 14.png', 'sleep · product education'],
];

/**
 * The six that also get a full-length variant, for the campaign scroller.
 *
 * Chosen to run offer→footer across six distinct verticals, and from the
 * shorter half of the set: excluding the two giants (23,328px and 19,438px
 * tall) from this band alone is worth ~40% of the full-length budget, and both
 * still appear in the marquee through their crops.
 *
 * `email-11` was in this set and came out: it is 2560px wide and photo-dense
 * end to end, and would not fit the full-length ceiling even at q56. A send
 * that has to be degraded that far to ship is the wrong one to put in the band
 * whose entire claim is the quality of the design. It stays in the marquee.
 */
const FULL_SET = new Set(['email-01', 'email-03', 'email-06', 'email-12', 'email-15', 'email-17']);

/**
 * Client marks. White-on-transparent, so they render as-is on the dark hero and
 * are inverted by CSS on the light `--tint` band — see `.v3-logostrip-img` in
 * `v3.css`. `--check` asserts every one is greyscale, which is what makes that
 * `invert(1)` exact rather than approximate.
 */
const LOGOS = [
  ['logo-client-beard-club.png', 'Group.png', 'The Beard Club'],
  ['logo-client-10x-health.png', 'Logos_10XHealth-Dual-02 1.png', '10X Health'],
  ['logo-client-trend-transport.png', 'Mask group (1).png', 'Trend Transport'],
  ['logo-client-mavuno-harvest.png', 'Mask group (2).png', 'Mavuno Harvest'],
  ['logo-client-myspacover.png', 'Mask group.png', 'MySpaCover'],
  ['logo-client-lockedin-ai.png', 'logo-on-dark-tm 1.png', 'LockedIn AI'],
];

/**
 * Our own product marks, from `../logo-brand/`. Same contract as `LOGOS` — white
 * on transparent, greyscale — but a separate table because they are a separate
 * claim: these are platforms we built, not brands we worked for. The wall on
 * `/email-marketing-agency` renders both sets and its label is worded to cover both.
 *
 * ⚠️ THE SOURCE FILENAMES CARRY NO INFORMATION and three of the four are white
 * on transparent, so they are invisible in a file preview on a light ground.
 * They were identified by compositing each one on `#141414`. Do not re-derive a
 * mapping here from a filename; if a source is replaced, composite it and look.
 *
 * ⚠️ THESE ARE RE-ENCODED THROUGH `greyscale()`, NOT BYTE-COPIED like `LOGOS`.
 * `logo (1) 1.png` (iamVector) carries 857 unique colours from anti-alias
 * fringing — channel means 0.32193 / 0.32174 / 0.32193, which is grey to the
 * eye and not grey to `isGreyscale()`, and one such pixel fails `--check`.
 * `toColourspace('srgb')` is load-bearing on top of that: `greyscale()` alone
 * emits a 1-channel PNG, and `isGreyscale()` reads `data[i] !== data[i + 1]`
 * against `info.channels`, so a grey+alpha buffer compares luma to alpha and
 * fails for the opposite reason.
 */
const PRODUCT_LOGOS = [
  ['logo-product-dialoncloud.png', 'Mask group (5).png', 'DialOnCloud'],
  ['logo-product-iamvector.png', 'logo (1) 1.png', 'iamVector'],
  ['logo-product-folioripple.png', 'folioripple-logo-horizontal 1.png', 'FolioRipple'],
  ['logo-product-deskchime.png', 'Logo-white 1.png', 'Deskchime'],
];

function resolveDir(envVar, fallback, sentinel) {
  const dir = (process.env[envVar] || join(ROOT, fallback)).replace(/\/?$/, '/');
  if (!existsSync(dir) || !existsSync(join(dir, sentinel))) return null;
  return dir;
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

/** Every channel equal at every opaque pixel. `invert(1)` is only exact here. */
async function isGreyscale(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + 3] === 0) continue;
    if (data[i] !== data[i + 1] || data[i + 1] !== data[i + 2]) return false;
  }
  return true;
}

/**
 * Encode to WebP under a hard byte ceiling, stepping quality down until it fits.
 *
 * The ceiling is the contract; the quality is the variable. A photo-dense send
 * (a food menu, an outerwear shoot) carries far more entropy at the same pixel
 * count than a type-led one, so a single fixed quality either overshoots the
 * budget on those or wastes bytes on all the rest. Stepping down is also
 * self-reporting — the log says which files needed it, which is the signal that
 * a source is unusually heavy.
 */
async function encode(pipeline, path, quality, cap, id) {
  for (const q of [quality, quality - 6, quality - 12, quality - 18]) {
    const info = await pipeline.clone().resize({ width: W }).webp({ quality: q, effort: 5 }).toFile(path);
    const size = statSync(path).size;
    if (size <= cap) {
      if (q !== quality) console.log(`    ${id} ${basename(path)} needed q${q} to fit ${kb(cap)}`);
      return { w: info.width, h: info.height, size };
    }
  }
  throw new Error(`${id}: ${basename(path)} will not fit ${kb(cap)} even at q${quality - 18}`);
}

/** Cap at 3: a 2160×23328 JPEG decodes to ~200MB raw, and this box has 16GB. */
async function mapLimit(items, limit, fn) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (i < items.length) {
        const n = i++;
        out[n] = await fn(items[n], n);
      }
    }),
  );
  return out;
}

async function build() {
  const mailSrc = resolveDir('EMAIL_SRC', 'Email-designs', 'Mackage.png');
  const logoSrc = resolveDir('LOGO_SRC', 'logos', 'Group.png');
  const productSrc = resolveDir('PRODUCT_LOGO_SRC', 'logo-brand', 'folioripple-logo-horizontal 1.png');
  if (!mailSrc || !logoSrc || !productSrc) {
    console.log('build-email-shots: sources not present in this checkout — nothing to do.');
    console.log(`  expected ${join(ROOT, 'Email-designs')}, ${join(ROOT, 'logos')} and ${join(ROOT, 'logo-brand')}`);
    console.log('  set EMAIL_SRC / LOGO_SRC / PRODUCT_LOGO_SRC to point elsewhere. Shipped files are unchanged.');
    return;
  }

  /* Dedupe by content, not filename: a re-export renames, it does not rewrite. */
  const seen = new Map();
  for (const e of readdirSync(mailSrc)) {
    if (!/\.(jpe?g|png)$/i.test(e)) continue;
    const h = createHash('md5').update(readFileSync(join(mailSrc, e))).digest('hex');
    if (seen.has(h)) console.log(`  duplicate skipped: ${e} (same bytes as ${seen.get(h)})`);
    else seen.set(h, e);
  }

  mkdirSync(OUT_MAIL, { recursive: true });
  mkdirSync(OUT_LOGO, { recursive: true });
  mkdirSync(OUT_PRODUCT, { recursive: true });
  for (const f of readdirSync(OUT_MAIL)) rmSync(join(OUT_MAIL, f));

  const rows = await mapLimit(SOURCES, 3, async ([id, file, note]) => {
    const src = join(mailSrc, file);
    if (!existsSync(src)) throw new Error(`missing source for ${id}: ${file}`);
    const meta = await sharp(src).metadata();

    const top = await encode(
      sharp(src).extract({
        left: 0,
        top: 0,
        width: meta.width,
        height: Math.min(meta.height, Math.round(meta.width * CROP_ASPECT)),
      }),
      join(OUT_MAIL, `${id}-top.webp`),
      76,
      MAX_TOP,
      id,
    );

    let full = null;
    if (FULL_SET.has(id)) {
      full = await encode(sharp(src), join(OUT_MAIL, `${id}-full.webp`), 74, MAX_FULL, id);
    }
    console.log(`  ${id}  top ${kb(top.size)}${full ? `  full ${kb(full.size)}` : ''}   ${note}`);
    return { id, top: { w: W, h: CROP_H }, full: full && { w: full.w, h: full.h }, note };
  });

  const logos = [];
  for (const [out, file, name] of LOGOS) {
    const src = join(logoSrc, file);
    if (!existsSync(src)) throw new Error(`missing logo source: ${file}`);
    const meta = await sharp(src).metadata();
    writeFileSync(join(OUT_LOGO, out), readFileSync(src));
    logos.push({ out, w: meta.width, h: meta.height, name });
    console.log(`  ${out}  ${meta.width}×${meta.height}   ${name}`);
  }

  const products = [];
  for (const [out, file, name] of PRODUCT_LOGOS) {
    const src = join(productSrc, file);
    if (!existsSync(src)) throw new Error(`missing product logo source: ${file}`);
    const meta = await sharp(src).metadata();
    await sharp(src).greyscale().toColourspace('srgb').ensureAlpha().png().toFile(join(OUT_PRODUCT, out));
    products.push({ out, w: meta.width, h: meta.height, name });
    console.log(`  ${out}  ${meta.width}×${meta.height}   ${name}`);
  }

  writeManifests(rows, logos, products);
  await audit();
}

function writeManifests(rows, logos, products) {
  const mail = [
    '/* GENERATED by scripts/build-email-shots.mjs — do not edit by hand.',
    ' *',
    ' * Intrinsic dimensions for the email creatives, so the three renderers stop',
    ' * declaring their own. Two of them used to hardcode 480×2560 for every file',
    ' * against real widths of 296–482, which reserved the wrong box on every one.',
    ' *',
    ' * `full` is null for a creative that ships as a crop only — the campaign',
    ' * scroller is the one band that reads a whole email, and a full-length',
    ' * variant nothing scrolls is dead weight in the repo.',
    ' *',
    ' * `note` is internal traceability. It is never rendered: showing the work is',
    ' * a separate permission from naming who it was for.',
    ' */',
    'export const EMAIL_SHOTS = {',
    ...rows.map(
      (r) =>
        `  '${r.id}': { top: { w: ${r.top.w}, h: ${r.top.h} }, full: ${r.full ? `{ w: ${r.full.w}, h: ${r.full.h} }` : 'null'}, note: ${JSON.stringify(r.note)} },`,
    ),
    '} as const;',
    '',
    'export type EmailShotId = keyof typeof EMAIL_SHOTS;',
    '',
    '/** Ids carrying a full-length variant — the only ones the scroller may use. */',
    `export type EmailFullId = ${rows.filter((r) => r.full).map((r) => `'${r.id}'`).join(' | ')};`,
    '',
    'export const topSrc = (id: EmailShotId) => `/assets/emails/${id}-top.webp`;',
    'export const fullSrc = (id: EmailFullId) => `/assets/emails/${id}-full.webp`;',
    '',
  ].join('\n');
  writeFileSync(join(REPO, 'src/data/emailShots.ts'), mail);

  const logo = [
    '/* GENERATED by scripts/build-email-shots.mjs — do not edit by hand.',
    ' *',
    ' * Intrinsic dimensions for the client marks and our own product marks.',
    ' * `LogoStrip` hardcoded 160×48 against real ratios of 1.00 to 7.41, so a',
    ' * square mark reserved 160px of width to paint 34px — real layout shift in',
    ' * a mid-page band.',
    ' *',
    ' * Every file here is greyscale-on-transparent, which is what makes the',
    ' * `invert(1)` on light grounds in `v3.css` exact. `--check` enforces it.',
    ' *',
    ' * ⚠️ The two prefixes are two different claims. `/assets/client-logos/` is a',
    ' * brand we did work for and needs written permission plus a claims-register',
    ' * row; `/assets/product-logos/` is a platform we built. Do not move a file',
    ' * between them to make a row look fuller.',
    ' */',
    'export const LOGO_ASSETS = {',
    ...logos.map((l) => `  '/assets/client-logos/${l.out}': { w: ${l.w}, h: ${l.h} },`),
    ...products.map((l) => `  '/assets/product-logos/${l.out}': { w: ${l.w}, h: ${l.h} },`),
    '} as const;',
    '',
    'export type LogoAssetPath = keyof typeof LOGO_ASSETS;',
    '',
  ].join('\n');
  writeFileSync(join(REPO, 'src/data/logoAssets.ts'), logo);
  console.log('\n  wrote src/data/emailShots.ts and src/data/logoAssets.ts');
}

async function audit() {
  const fail = [];
  let total = 0;

  for (const f of readdirSync(OUT_MAIL)) {
    const size = statSync(join(OUT_MAIL, f)).size;
    total += size;
    const cap = f.endsWith('-full.webp') ? MAX_FULL : MAX_TOP;
    if (size > cap) fail.push(`${f} is ${kb(size)}, over the ${kb(cap)} ceiling`);
  }
  if (total > MAX_DIR) fail.push(`public/assets/emails is ${kb(total)}, over the ${kb(MAX_DIR)} budget`);

  /* The manifest must describe what actually shipped, or every reserved box is wrong. */
  const manifest = readFileSync(join(REPO, 'src/data/emailShots.ts'), 'utf8');
  for (const [id] of SOURCES) {
    if (!existsSync(join(OUT_MAIL, `${id}-top.webp`))) fail.push(`${id}-top.webp missing`);
    if (!manifest.includes(`'${id}':`)) fail.push(`${id} absent from emailShots.ts`);
  }
  for (const id of FULL_SET) {
    if (!existsSync(join(OUT_MAIL, `${id}-full.webp`))) fail.push(`${id}-full.webp missing`);
  }

  for (const [dir, table] of [[OUT_LOGO, LOGOS], [OUT_PRODUCT, PRODUCT_LOGOS]]) {
    for (const [out, , name] of table) {
      const p = join(dir, out);
      if (!existsSync(p)) { fail.push(`${out} missing`); continue; }
      if (!(await isGreyscale(p))) {
        fail.push(`${out} (${name}) is not greyscale — the invert(1) on light grounds would produce a colour negative`);
      }
    }
  }

  console.log(`\n  emails ${kb(total)} / ${kb(MAX_DIR)} budget`);
  if (fail.length) {
    console.error('\nFAIL:');
    for (const f of fail) console.error(`  · ${f}`);
    process.exit(1);
  }
  console.log('  check passed.');
}

if (process.argv.includes('--check')) await audit();
else await build();
