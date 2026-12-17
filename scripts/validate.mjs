import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from '../src/js/store.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Stitch design reference screens (imported as-is, see README "Design reference").
const SCREEN_NAMES = {
  desktop: [
    'admin-dashboard-overview', 'production-workflow-digital-job-cards', 'print-specification-preflight-order-tracking',
    'printflow-os-admin-login', 'printflow-os-order-management', 'printflow-os-payments', 'printflow-os-inventory', 'printflow-os-reports',
  ],
  mobile: [
    'printflow-mobile-home', 'printflow-mobile-product-catalogue', 'printflow-mobile-product-configurator',
    'printflow-mobile-artwork-upload', 'printflow-mobile-checkout', 'printflow-mobile-order-confirmation',
    'printflow-mobile-order-tracking', 'printflow-mobile-account-and-order-history',
  ],
};
const screens = Object.entries(SCREEN_NAMES).flatMap(([dev, names]) => names.map((n) => `public/screens/${dev}/${n}.html`));

// The responsive website (customer site + admin console).
const sitePages = [
  'index.html', 'products.html', 'configure.html', 'upload.html', 'checkout.html', 'confirmation.html', 'track.html',
  'account.html', 'legal.html', 'design.html',
  'admin/index.html', 'admin/dashboard.html', 'admin/orders.html', 'admin/order.html', 'admin/production.html',
  'admin/payments.html', 'admin/inventory.html', 'admin/reports.html',
];

const requiredRefs = [
  'design-source/material3-design-system.md',
  'public/js/tw-config.js',
  'public/css/site.css',
  ...sitePages.filter((p) => p !== 'design.html'),
];

let failed = 0;
const fail = (msg) => { failed++; console.error(`FAIL  ${msg}`); };
const ok = (msg) => console.log(`ok    ${msg}`);

for (const rel of [...screens, ...requiredRefs]) {
  const abs = join(root, rel);
  if (!existsSync(abs)) { fail(`missing: ${rel}`); continue; }
  const size = statSync(abs).size;
  if (size === 0) { fail(`empty: ${rel}`); continue; }
  ok(`${rel} (${size} bytes)`);
}

// Reference screens are the Stitch export as delivered; their images load from Google's image host.
const ALLOWED_REMOTE = 'lh3.googleusercontent.com/';

for (const rel of screens) {
  const abs = join(root, rel);
  if (!existsSync(abs)) continue;
  const html = readFileSync(abs, 'utf8');
  if (!/<\/html>\s*$/i.test(html.trim())) fail(`unterminated document: ${rel}`);
  if (!html.includes('cdn.tailwindcss.com')) fail(`tailwind config missing: ${rel}`);
  if (!html.includes('Outfit')) fail(`design typography (Outfit) missing: ${rel}`);
  if (!html.includes('darkMode')) fail(`theme (dark mode) config missing: ${rel}`);
  const remoteImgs = [...html.matchAll(/<img[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const src of remoteImgs) {
    if (src.includes(ALLOWED_REMOTE)) console.log(`warn  ${rel} remote Stitch image (reference only): ${src.slice(0, 60)}...`);
    else fail(`${rel} unexpected remote image: ${src}`);
  }
  const localImgs = [...html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)].map((m) => m[1]);
  for (const src of localImgs) {
    const target = join(root, 'public', src.replace(/^\//, ''));
    if (!existsSync(target)) fail(`${rel} broken image ref: ${src}`);
    else ok(`${rel} -> ${src}`);
  }
}

for (const rel of sitePages) {
  const abs = join(root, rel);
  if (!existsSync(abs)) continue;
  const html = readFileSync(abs, 'utf8');
  if (!html.includes('name="viewport"')) fail(`${rel} missing responsive viewport meta`);
  if (!html.includes('/js/tw-config.js') || !html.includes('/css/site.css')) fail(`${rel} missing shared theme (tw-config.js / site.css)`);
  if (!/<title>[^<]*INKORA[^<]*<\/title>/.test(html)) fail(`${rel} missing INKORA title`);
  if (!html.includes('/images/inkora.png')) fail(`${rel} missing INKORA icon`);
  if (!html.includes('DM+Sans') || !html.includes('Bodoni+Moda')) fail(`${rel} missing brand typography`);
  const entry = html.match(/<script type="module" src="([^"]+)"/)?.[1];
  if (entry && !existsSync(join(root, entry))) fail(`${rel} page script not found: ${entry}`);
  else ok(`site page ${rel}`);
}

// Live brand tokens are independent of the original reference screens.
const css = readFileSync(join(root, 'public/css/site.css'), 'utf8');
const tw = readFileSync(join(root, 'public/js/tw-config.js'), 'utf8');
for (const [label, present] of [
  ['light cyan', css.includes('--c-primary: 0 101 117')],
  ['dark cyan', css.includes('--c-primary: 99 216 228')],
  ['DM Sans', tw.includes('DM Sans') && tw.includes('var display = sans')],
  ['Roboto Mono', tw.includes('Roboto Mono')],
  ['page transitions', css.includes('@view-transition') && css.includes('inkora-sheet')],
  ['brand artwork', existsSync(join(root, 'public/images/inkora.png'))],
]) {
  if (!present) fail(`INKORA missing: ${label}`); else ok(`INKORA: ${label}`);
}

for (const p of PRODUCTS) {
  const path = p.image && join(root, 'public', p.image);
  if (!path || !existsSync(path) || !statSync(path).isFile() || statSync(path).size === 0) {
    fail(`Missing catalogue image for ${p.id}`);
  } else ok(`Product sample: ${p.image}`);
}

const imagesDir = join(root, 'public/images');
const imageFiles = existsSync(imagesDir)
  ? (await import('node:fs')).readdirSync(imagesDir).filter((f) => f !== 'manifest.json' && f !== 'gitkeep' && !f.startsWith('.'))
  : [];
if (imageFiles.length < 8) fail(`expected >= 8 imported images, found ${imageFiles.length}`);
else ok(`${imageFiles.length} imported images in public/images`);

for (const f of imageFiles) {
  const buf = readFileSync(join(imagesDir, f));
  const isJpeg = buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8;
  const isPng = buf.length > 8 && buf[0] === 0x89 && buf[1] === 0x50;
  const isWebp = buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF';
  const head = buf.toString('utf8', 0, Math.min(300, buf.length)).trimStart();
  const isSvg = head.startsWith('<svg') || head.startsWith('<?xml');
  if (!isJpeg && !isPng && !isWebp && !isSvg) fail(`not a valid image file: public/images/${f}`);
  else ok(`image integrity: public/images/${f}`);
}

const distScreens = join(root, 'dist/screens');
if (existsSync(distScreens)) {
  const count = screens.filter((rel) => existsSync(join(root, 'dist', rel.replace(/^public\//, '')))).length;
  if (count !== screens.length) fail(`dist build incomplete: ${count}/${screens.length} screens`);
  else ok(`dist build contains all ${screens.length} screens`);
  const pages = sitePages.filter((rel) => existsSync(join(root, 'dist', rel))).length;
  if (pages !== sitePages.length) fail(`dist build incomplete: ${pages}/${sitePages.length} site pages`);
  else ok(`dist build contains all ${sitePages.length} site pages`);
}

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log('\nAll validation checks passed');
