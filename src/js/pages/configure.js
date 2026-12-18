import { initLayout, $, $$, esc, param } from '../layout.js';
import { product, estimate, PRODUCTS, PACKAGING, extrasChosen, qtyLabel } from '../store.js';
import { MAX_CUSTOM_QTY } from '../finishing.js';
import { breakdownTable, steps } from '../components.js';
import { productMedia } from '../prints.js';
import { getDraft, saveDraft } from '../draft.js';
import { tick } from '../motion.js';

initLayout();
$('#steps').innerHTML = steps(1);

const p = product(param('product')) ?? PRODUCTS[0];
document.title = `Configure ${p.name} — PRINEX`;
const prev = getDraft();
const saved = prev?.config?.productId === p.id ? prev.config : null;
const cfg = saved ?? {
  productId: p.id, size: p.sizes[0], quantity: p.quantities[Math.min(2, p.quantities.length - 1)], material: p.materials[0].id,
  colour: p.colours[0], sides: p.sides ? 'Single' : undefined, method: p.methods[0], finishes: [], packaging: [], notes: '',
};
// Drop options a saved draft may still hold from an older catalogue.
cfg.finishes = (cfg.finishes ?? []).filter((id) => p.finishes.some((f) => f.id === id));
cfg.packaging = (cfg.packaging ?? []).filter((id) => PACKAGING.some((k) => k.id === id));
const isCustomQty = !p.quantities.includes(Number(cfg.quantity));
cfg.extras = Object.fromEntries(extrasChosen(p, cfg).map((x) => [x.id, x.value]));

$('#product-head').innerHTML = `
  <div class="sm:w-44 shrink-0 aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant">
    ${productMedia(p)}
  </div>
  <div class="flex-1">
    <p class="font-label-md text-label-md uppercase text-primary">${esc(p.category)}</p>
    <h1 class="font-headline-lg text-headline-lg mt-1">${esc(p.name)}</h1>
    <p class="text-body-md text-on-surface-variant mt-2">${esc(p.description)}</p>
    <a href="/products.html" class="inline-flex items-center gap-1 text-body-md text-primary mt-3 hover:underline"><span class="material-symbols-outlined text-[18px]">swap_horiz</span>Change product</a>
  </div>`;

const choice = (name, value, label, sub, checked, type = 'radio') => `
  <label class="relative flex flex-col gap-0.5 p-3 rounded-lg border-[1.5px] cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5 border-outline-variant hover:border-outline">
    <input type="${type}" name="${name}" value="${esc(value)}" class="sr-only peer" ${checked ? 'checked' : ''} />
    <span class="font-bold text-body-md text-on-surface">${esc(label)}</span>
    ${sub ? `<span class="text-body-sm text-on-surface-variant">${esc(sub)}</span>` : ''}
    <span class="material-symbols-outlined icon-fill tick-pop absolute top-2 right-2 text-[18px] text-primary" aria-hidden="true">check_circle</span>
  </label>`;
const group = (title, inner, cols = 'grid-cols-2 sm:grid-cols-3') => `<fieldset><legend class="field-label">${title}</legend><div class="grid ${cols} gap-3">${inner}</div></fieldset>`;

$('#options').innerHTML = [
  group('Size', p.sizes.map((s) => choice('size', s, s, '', s === cfg.size)).join('')),
  group('Quantity', p.quantities.map((q) => choice('quantity', q, qtyLabel(p, q), '', !isCustomQty && q === Number(cfg.quantity))).join('')
    + choice('quantity', 'custom', 'Custom quantity', 'Enter your own', isCustomQty)
    + `<div id="custom-qty-wrap" class="col-span-full ${isCustomQty ? '' : 'hidden'}">
        <label class="field-label" for="custom-qty">How many ${esc(p.unit?.[1] ?? 'pieces')}?</label>
        <input id="custom-qty" type="number" inputmode="numeric" min="1" max="${MAX_CUSTOM_QTY}" step="1" class="field max-w-xs" value="${isCustomQty ? Number(cfg.quantity) || '' : ''}" placeholder="e.g. 750" />
        <p id="custom-qty-error" class="field-error hidden" role="alert"></p>
      </div>`, 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'),
  ...(p.extras ?? []).map((g) => group(g.label, g.options.map(([label]) => choice(`x-${g.id}`, label, label, '', label === cfg.extras[g.id])).join(''), g.options.length > 3 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3')),
  group('Paper / material', p.materials.map((m) => choice('material', m.id, m.label, '', m.id === cfg.material)).join(''), 'grid-cols-1 sm:grid-cols-3'),
  group('Colour', p.colours.map((c) => choice('colour', c, c, '', c === cfg.colour)).join('')),
  p.sides ? group('Sides', ['Single', 'Double'].map((s) => choice('sides', s, `${s} sided`, '', s === cfg.sides)).join(''), 'grid-cols-2') : '',
  group('Printing method', p.methods.map((m) => choice('method', m, m, '', m === cfg.method)).join('')),
  p.finishes.length ? group('Finishing (optional)', p.finishes.map((f) => choice('finishes', f.id, f.label, '', cfg.finishes.includes(f.id), 'checkbox')).join(''), 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3') : '',
  group('Packaging (optional)', PACKAGING.map((k) => choice('packaging', k.id, k.label, '', cfg.packaging.includes(k.id), 'checkbox')).join(''), 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'),
].join('');
$('#notes').value = cfg.notes ?? '';

function read() {
  const f = $('#cfg');
  const v = (n) => f.querySelector(`[name="${n}"]:checked`)?.value;
  const custom = v('quantity') === 'custom';
  $('#custom-qty-wrap').classList.toggle('hidden', !custom);
  const qty = custom ? Math.floor(Number($('#custom-qty').value)) : Number(v('quantity'));
  Object.assign(cfg, {
    size: v('size'), quantity: qty, material: v('material'), colour: v('colour'),
    sides: p.sides ? v('sides') : undefined, method: v('method'),
    finishes: $$('[name="finishes"]:checked', f).map((x) => x.value), packaging: $$('[name="packaging"]:checked', f).map((x) => x.value),
    notes: $('#notes').value.trim(),
    extras: Object.fromEntries((p.extras ?? []).map((g) => [g.id, v(`x-${g.id}`)])),
  });
}
const qtyValid = () => Number.isInteger(cfg.quantity) && cfg.quantity >= 1 && cfg.quantity <= MAX_CUSTOM_QTY;
function update() {
  read();
  const err = $('#custom-qty-error');
  const showErr = !$('#custom-qty-wrap').classList.contains('hidden') && $('#custom-qty').value !== '' && !qtyValid();
  err.textContent = showErr ? `Enter a whole number from 1 to ${MAX_CUSTOM_QTY.toLocaleString('en-IN')}.` : '';
  err.classList.toggle('hidden', !showErr);
  const prev = $('[data-total]')?.textContent;
  $('#breakdown').innerHTML = breakdownTable(estimate(cfg));
  if (prev && prev !== $('[data-total]')?.textContent) tick($('[data-total]'));
}
$('#cfg').addEventListener('change', update);
$('#custom-qty').addEventListener('input', update);
$('#cfg').addEventListener('submit', (e) => {
  e.preventDefault();
  read();
  if (!qtyValid()) {
    $('#custom-qty-wrap').classList.remove('hidden');
    $('#custom-qty-error').textContent = `Enter a quantity from 1 to ${MAX_CUSTOM_QTY.toLocaleString('en-IN')}.`;
    $('#custom-qty-error').classList.remove('hidden');
    $('#custom-qty').focus();
    return;
  }
  const d = getDraft() ?? {};
  saveDraft({ ...d, config: { ...cfg }, files: d.config?.productId === p.id ? d.files ?? [] : [] });
  location.href = '/upload.html';
});
update();
