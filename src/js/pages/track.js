import { initLayout, $, $$, esc, param, fmtDate, statusChip, toast } from '../layout.js';
import {
  getOrder, getOrderByToken, inr, orderValue, qtyLabel, amountDue, canPayOnline, payOnline,
  canRate, submitFeedback, FEEDBACK_TAGS,
} from '../store.js';
import { stars } from '../components.js';
import { timeline, pageHeader } from '../components.js';

initLayout();
$('#page-header').innerHTML = pageHeader('Order tracking', 'Track your order', 'Enter your Order ID, or open the tracking link from your confirmation.');

let token = param('t');
let number = param('id');
let lastStamp = null;

function find() { return token ? getOrderByToken(token) : number ? getOrder(number) : null; }

function render() {
  const o = find();
  $('#notfound').classList.add('hidden');
  if (!o) {
    $('#result').innerHTML = '';
    if (token || number) { $('#notfound').textContent = `We couldn't find an order with that ${token ? 'tracking link' : `ID (${number})`}. Check the ID and try again.`; $('#notfound').classList.remove('hidden'); }
    return;
  }
  if (o.updatedAt === lastStamp) return;
  if (document.activeElement?.closest('#feedback')) return;
  lastStamp = o.updatedAt;
  $('#oid').value = o.number;
  const done = o.stages.filter((s) => s.status === 'Completed').length;
  const pct = Math.round((done / o.stages.length) * 100);
  const banner = o.status === 'Modification Requested'
    ? `<div class="card p-5 border-tertiary bg-tertiary-container/30 flex flex-col sm:flex-row gap-4 sm:items-center">
        <span class="material-symbols-outlined text-tertiary text-[32px]">edit_note</span>
        <div class="flex-1"><div class="font-bold">The press has requested a change</div><p class="text-body-md mt-1">${esc(o.message)}</p></div>
        ${token ? `<a class="btn btn-primary" href="/upload.html?order=${encodeURIComponent(o.token)}"><span class="material-symbols-outlined">upload</span>Upload corrected file</a>` : '<span class="text-body-sm text-on-surface-variant">Open the tracking link from your confirmation to upload a corrected file.</span>'}
      </div>`
    : o.status === 'Rejected'
      ? `<div class="card p-5 border-error flex gap-4"><span class="material-symbols-outlined text-error text-[32px]">block</span><div><div class="font-bold">This order was declined</div><p class="text-body-md mt-1">${esc(o.history.filter((h) => h.to === 'Rejected').pop()?.note || 'Please contact the press for details.')}</p></div></div>`
      : o.message ? `<div class="card p-5 flex gap-4"><span class="material-symbols-outlined text-primary">chat</span><div><div class="font-bold">Message from the press</div><p class="text-body-md mt-1">${esc(o.message)}</p></div></div>` : '';

  $('#result').innerHTML = `
    ${banner}
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr),320px] mt-6">
      <section class="card p-5 md:p-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div><div class="field-label mb-0">Order</div><div class="font-headline-lg text-headline-lg tracking-wider">${esc(o.number)}</div></div>
          ${statusChip(o.status)}
        </div>
        <div class="mb-6">
          <div class="flex justify-between text-body-sm text-on-surface-variant mb-1"><span>Production progress</span><span>${done} of ${o.stages.length} stages</span></div>
          <div class="h-2 bg-surface-container rounded-full overflow-hidden"><div class="bar-fill h-full rounded-full" style="width:${pct}%"></div></div>
        </div>
        ${['Submitted', 'Under Review', 'Modification Requested', 'Rejected', 'Cancelled'].includes(o.status) && done === 0
          ? `<p class="text-body-md text-on-surface-variant">Production starts once the press confirms your order.</p><div class="mt-6 opacity-60">${timeline(o.stages)}</div>`
          : timeline(o.stages)}
      </section>
      <aside class="space-y-4">
        <div class="card p-5">
          <dl class="grid grid-cols-[auto,1fr] gap-x-4 gap-y-2 text-body-md">
            <dt class="text-on-surface-variant">Product</dt><dd>${esc(o.productName)}</dd>
            <dt class="text-on-surface-variant">Quantity</dt><dd>${qtyLabel(o.productId, o.config.quantity)}</dd>
            <dt class="text-on-surface-variant">Ordered</dt><dd>${fmtDate(o.createdAt)}</dd>
            <dt class="text-on-surface-variant">${o.confirmedTotal != null ? 'Confirmed quote' : 'Estimate'}</dt><dd>${o.estimate.quoteOnly && o.confirmedTotal == null ? 'Awaiting quote' : inr(orderValue(o))}</dd>
            <dt class="text-on-surface-variant">Payment</dt><dd>${statusChip(o.payment.status)}</dd>
            <dt class="text-on-surface-variant">Handover</dt><dd>${o.delivery.method === 'delivery' ? 'Delivery' : 'Pickup at press'}</dd>
          </dl>
        </div>
        ${payCard(o)}
        <div class="card p-4 text-body-sm text-on-surface-variant flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-success animate-pulse"></span>Updates automatically · last change ${fmtDate(o.updatedAt, true)}</div>
      </aside>
    </div>
    ${feedbackCard(o)}`;
}

// Online payment (the only payment mode). Only the customer's private tracking link can pay.
function payCard(o) {
  if (!canPayOnline(o)) return '';
  if (!token) return `<div class="card p-5 text-body-md"><div class="font-bold">Payment due: ${inr(amountDue(o))}</div><p class="text-body-sm text-on-surface-variant mt-1">Open the tracking link from your confirmation to pay online.</p></div>`;
  return `<div class="card p-5">
      <div class="flex items-center justify-between gap-2"><div class="font-bold">Amount due</div><span class="demo-flag">Demo mode</span></div>
      <div class="font-headline-sm text-headline-sm mt-1">${inr(amountDue(o))}</div>
      <p class="text-body-sm text-on-surface-variant mt-1">Pay online by UPI, card or net banking. Demo: no real money is charged.</p>
      <button type="button" class="btn btn-primary w-full mt-4" data-pay><span class="material-symbols-outlined">lock</span>Pay now</button>
    </div>`;
}

// Rating and feedback: once per order, after delivery, from the private tracking link.
function feedbackCard(o) {
  if (o.feedback) {
    const fb = o.feedback;
    return `<section class="card p-5 md:p-6 mt-6">
      <h2 class="font-title-md text-title-md">Your rating</h2>
      <div class="mt-2 flex items-center gap-3">${stars(fb.rating, 'text-[24px]')}<span class="text-body-sm text-on-surface-variant">${fmtDate(fb.at)}</span></div>
      ${fb.tags.length ? `<div class="flex flex-wrap gap-2 mt-3">${fb.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
      ${fb.comment ? `<p class="text-body-md mt-3">${esc(fb.comment)}</p>` : ''}
      ${fb.reply ? `<div class="mt-4 p-4 rounded-lg bg-surface-container text-body-md"><div class="font-bold text-body-sm mb-1">Reply from PRINEX</div>${esc(fb.reply.text)}</div>` : ''}
      <p class="text-body-sm text-on-surface-variant mt-4">Thank you for your feedback.</p>
    </section>`;
  }
  if (!canRate(o)) return '';
  if (!token) return `<section class="card p-5 mt-6 text-body-md">Your order has been delivered. Open the tracking link from your confirmation to rate it.</section>`;
  return `<section class="card p-5 md:p-6 mt-6">
    <h2 class="font-title-md text-title-md">How was your order?</h2>
    <p class="text-body-md text-on-surface-variant mt-1">Rate your experience. Your feedback goes to the PRINEX team.</p>
    <form id="feedback" class="mt-4 space-y-4" novalidate>
      <fieldset>
        <legend class="field-label">Rating *</legend>
        <div class="star-input">
          ${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="star-${n}" value="${n}" class="sr-only" /><label for="star-${n}" title="${n} star${n > 1 ? 's' : ''}"><span class="material-symbols-outlined icon-fill" aria-hidden="true">star</span><span class="sr-only">${n} star${n > 1 ? 's' : ''}</span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend class="field-label">What went well? (optional)</legend>
        <div class="flex flex-wrap gap-2">${FEEDBACK_TAGS.map((t) => `<label class="cursor-pointer"><input type="checkbox" name="tags" value="${esc(t)}" class="sr-only peer" /><span class="chip peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-2 ring-primary">${esc(t)}</span></label>`).join('')}</div>
      </fieldset>
      <div>
        <label class="field-label" for="fb-comment">Comments (optional)</label>
        <textarea id="fb-comment" name="comment" rows="3" maxlength="500" class="field" placeholder="Tell us about the print quality, delivery or service"></textarea>
      </div>
      <p id="fb-error" class="field-error hidden" role="alert"></p>
      <button class="btn btn-primary" type="submit"><span class="material-symbols-outlined">send</span>Submit feedback</button>
    </form>
  </section>`;
}

$('#result').addEventListener('click', (e) => {
  if (!e.target.closest('[data-pay]')) return;
  try {
    payOnline(token);
    toast('Payment successful (demo, no real charge)', 'success');
    lastStamp = null; render();
  } catch (err) { toast(err.message, 'error'); }
});
$('#result').addEventListener('change', (e) => {
  if (e.target.name === 'rating') $('#fb-error')?.classList.add('hidden');
});
$('#result').addEventListener('submit', (e) => {
  if (e.target.id !== 'feedback') return;
  e.preventDefault();
  const f = e.target;
  const rating = f.querySelector('[name="rating"]:checked')?.value;
  if (!rating) { $('#fb-error').textContent = 'Choose a star rating.'; $('#fb-error').classList.remove('hidden'); return; }
  try {
    submitFeedback(token, { rating: Number(rating), tags: $$('[name="tags"]:checked', f).map((x) => x.value), comment: f.comment.value });
    toast('Thank you for your feedback', 'success');
    lastStamp = null; render();
  } catch (err) { $('#fb-error').textContent = err.message; $('#fb-error').classList.remove('hidden'); }
});

$('#lookup').addEventListener('submit', (e) => {
  e.preventDefault();
  number = $('#oid').value.trim().toUpperCase();
  token = null;
  history.replaceState(null, '', `?id=${encodeURIComponent(number)}`);
  lastStamp = null;
  render();
});

// "Real-time": react to changes made in other tabs (admin) and poll as a fallback.
window.addEventListener('storage', (e) => { if (e.key === 'pf-demo-v2') render(); });
setInterval(render, 4000);
render();
