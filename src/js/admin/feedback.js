// Admin: customer ratings and feedback, with a reply that the customer sees on their tracking page.
import { initLayout, $, esc, fmtDate, toast } from '../layout.js';
import { listFeedback, feedbackSummary, replyFeedback, PRODUCTS, FEEDBACK_TAGS } from '../store.js';
import { stars } from '../components.js';
import { kpi, sectionCard } from './common.js';

if (initLayout()) {
  const state = { rating: 'All', product: 'All' };

  const render = () => {
    const sum = feedbackSummary();
    const all = listFeedback();
    const list = all.filter((o) => (state.rating === 'All' || o.feedback.rating === Number(state.rating))
      && (state.product === 'All' || o.productId === state.product));
    const unanswered = all.filter((o) => !o.feedback.reply).length;
    const tagCounts = FEEDBACK_TAGS.map((t) => ({ t, n: all.filter((o) => o.feedback.tags.includes(t)).length }));
    const products = PRODUCTS.filter((p) => all.some((o) => o.productId === p.id));

    $('#app').innerHTML = `
      <div class="grid gap-4 grid-cols-1 sm:grid-cols-3">
        ${kpi({ label: 'Average rating', value: sum.count ? `${sum.avg.toFixed(1)} / 5` : '—', note: sum.count ? `From ${sum.count} rating${sum.count > 1 ? 's' : ''}` : 'No ratings yet', tone: 'cyan' })}
        ${kpi({ label: 'Ratings received', value: String(sum.count), note: 'One per delivered order', tone: 'key' })}
        ${kpi({ label: 'Awaiting reply', value: String(unanswered), tone: 'magenta' })}
      </div>
      <div class="grid gap-6 grid-cols-1 lg:grid-cols-[minmax(0,1fr),minmax(0,2fr)]">
        ${sectionCard('Rating breakdown', `<ul class="space-y-2">${sum.stars.map((s) => {
          const pct = sum.count ? Math.round((s.count / sum.count) * 100) : 0;
          return `<li class="flex items-center gap-3 text-body-md"><span class="w-12 shrink-0">${s.stars} star</span>
            <span class="flex-1 h-2 rounded-full bg-surface-container overflow-hidden"><span class="block h-full bg-tertiary rounded-full" style="width:${pct}%"></span></span>
            <span class="w-8 text-right tabular-nums">${s.count}</span></li>`;
        }).join('')}</ul>
          <div class="mt-5 field-label">Mentioned as going well</div>
          <div class="flex flex-wrap gap-2">${tagCounts.map(({ t, n }) => `<span class="chip ${n ? '' : 'chip-muted'}">${esc(t)} · ${n}</span>`).join('')}</div>`)}
        ${sectionCard('Customer feedback', `
          <div class="flex flex-wrap gap-3 mb-4">
            <div><label class="field-label" for="f-rating">Rating</label><select id="f-rating" class="field">${['All', 5, 4, 3, 2, 1].map((r) => `<option value="${r}" ${String(r) === String(state.rating) ? 'selected' : ''}>${r === 'All' ? 'All ratings' : `${r} star${r > 1 ? 's' : ''}`}</option>`).join('')}</select></div>
            <div><label class="field-label" for="f-product">Product</label><select id="f-product" class="field"><option value="All">All products</option>${products.map((p) => `<option value="${p.id}" ${p.id === state.product ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
          </div>
          ${list.length ? `<ul class="divide-y divide-outline-variant">${list.map((o) => {
            const fb = o.feedback;
            return `<li class="py-4">
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">${stars(fb.rating)}<span class="font-bold">${esc(o.customer.name)}</span>
                <a class="text-primary text-body-sm" href="/admin/order.html?id=${encodeURIComponent(o.number)}">${esc(o.number)}</a>
                <span class="text-body-sm text-on-surface-variant">${esc(o.productName)} · ${fmtDate(fb.at)}</span>${o.demo ? '<span class="demo-flag">Demo</span>' : ''}</div>
              ${fb.tags.length ? `<div class="flex flex-wrap gap-2 mt-2">${fb.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
              ${fb.comment ? `<p class="text-body-md mt-2">${esc(fb.comment)}</p>` : '<p class="text-body-sm text-on-surface-variant mt-2">No comment.</p>'}
              ${fb.reply
                ? `<div class="mt-3 p-3 rounded-lg bg-surface-container text-body-md"><div class="text-body-sm font-bold mb-1">Your reply · ${fmtDate(fb.reply.at)}</div>${esc(fb.reply.text)}</div>`
                : `<form class="mt-3 flex flex-col sm:flex-row gap-2" data-reply="${esc(o.number)}">
                    <label class="sr-only" for="r-${esc(o.number)}">Reply to ${esc(o.customer.name)}</label>
                    <input id="r-${esc(o.number)}" name="reply" class="field flex-1" maxlength="500" required placeholder="Write a reply the customer will see" />
                    <button class="btn btn-outline" type="submit">Reply</button></form>`}
            </li>`;
          }).join('')}</ul>` : '<p class="text-on-surface-variant">No feedback matches these filters.</p>'}`)}
      </div>`;
  };

  $('#app').addEventListener('change', (e) => {
    if (e.target.id === 'f-rating') { state.rating = e.target.value; render(); }
    if (e.target.id === 'f-product') { state.product = e.target.value; render(); }
  });
  $('#app').addEventListener('submit', (e) => {
    const form = e.target.closest('[data-reply]');
    if (!form) return;
    e.preventDefault();
    const text = form.reply.value.trim();
    if (!text) return;
    replyFeedback(form.dataset.reply, text);
    toast('Reply saved. The customer sees it on their tracking page.', 'success');
    render();
  });
  render();
  window.addEventListener('storage', (e) => { if (e.key === 'pf-demo-v2' && !document.activeElement?.closest('[data-reply]')) render(); });
}
