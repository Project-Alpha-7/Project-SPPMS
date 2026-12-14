// Shared layout: customer header/footer/bottom nav, admin top bar, theme toggle, toast and small helpers.
// Visual language: Material Design 3 (Stitch export "PrintFlow OS — Google Material Design 3").
import { resetDemo } from './store.js';
import { initMotion } from './motion.js';

// Press details shown in header/footer. PLACEHOLDERS: replace with the press's real details.
export const SITE = {
  brand: 'PrintFlow',
  tagline: 'Online printing, from order to delivery.',
  phone: '+91 00000 00000',
  email: 'orders@printflow.example',
  address: 'Press address to be confirmed',
  hours: 'Mon–Sat, 9:00 am – 8:00 pm',
};

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fmtDate = (iso, withTime = false) => (iso ? new Date(iso).toLocaleString('en-IN', withTime
  ? { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }
  : { day: '2-digit', month: 'short', year: 'numeric' }) : '—');
export const param = (k) => new URLSearchParams(location.search).get(k);

export function statusChip(status) {
  const map = {
    Submitted: 'chip-info', 'Under Review': 'chip-warn', 'Modification Requested': 'chip-warn', Confirmed: 'chip-info',
    Rejected: 'chip-danger', 'In Production': 'chip-info', 'Ready for Delivery': 'chip-success', Dispatched: 'chip-success',
    Delivered: 'chip-success', Cancelled: 'chip-muted', Pending: 'chip-warn', Successful: 'chip-success', Failed: 'chip-danger',
    Refunded: 'chip-muted', 'Partially paid': 'chip-warn', Completed: 'chip-success', 'In Progress': 'chip-info', 'On Hold': 'chip-warn', Issue: 'chip-danger',
  };
  return `<span class="chip ${map[status] ?? 'chip-muted'}">${esc(status)}</span>`;
}

// ---------- theme ----------
function currentTheme() { return document.documentElement.classList.contains('dark') ? 'dark' : 'light'; }
function setTheme(t) {
  const root = document.documentElement;
  root.classList.toggle('dark', t === 'dark');
  root.classList.toggle('light', t !== 'dark');
  root.style.colorScheme = t;
  try { localStorage.setItem('pf-theme', t); } catch { /* ignore */ }
  $$('[data-theme-toggle]').forEach(syncToggle);
}
function syncToggle(btn) {
  const dark = currentTheme() === 'dark';
  btn.setAttribute('aria-pressed', String(dark));
  btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  btn.title = btn.getAttribute('aria-label');
  const icon = btn.querySelector('.material-symbols-outlined');
  if (icon) icon.textContent = dark ? 'light_mode' : 'dark_mode';
}
const themeButton = (extra = '') => `<button type="button" data-theme-toggle class="w-10 h-10 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ${extra}"><span class="material-symbols-outlined">dark_mode</span></button>`;

// ---------- toast ----------
export function toast(msg, kind = 'info') {
  let el = $('#pf-toast');
  if (!el) { el = document.createElement('div'); el.id = 'pf-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  const tone = kind === 'error' ? 'bg-error text-on-error' : kind === 'success' ? 'bg-success text-on-success' : 'bg-inverse-surface text-inverse-on-surface';
  el.className = `${tone} px-5 py-3 rounded-2xl shadow-lg text-body-md font-medium`;
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3200);
}

const logo = (href, sub = 'Print studio', suffix = '') => `
  <a href="${href}" class="flex items-center gap-2.5 shrink-0" aria-label="${SITE.brand} home">
    <span class="w-9 h-9 rounded-xl bg-primary-container text-on-primary-container inline-flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">print</span></span>
    <span class="flex flex-col leading-none">
      <span class="font-display text-[17px] font-semibold tracking-tight text-on-surface">${SITE.brand}${suffix ? ` <span class="text-primary">${suffix}</span>` : ''}</span>
      <span class="text-[11px] text-outline mt-1">${sub}</span>
    </span>
  </a>`;

// ---------- customer header, bottom nav & footer ----------
const NAV = [
  { href: '/', label: 'Home', key: 'home', icon: 'home' },
  { href: '/products.html', label: 'Products', key: 'products', icon: 'storefront' },
  { href: '/#how-it-works', label: 'How it works', key: 'how', icon: 'info', desktopOnly: true },
  { href: '/track.html', label: 'Track', key: 'track', icon: 'local_shipping' },
  { href: '/account.html', label: 'My orders', key: 'account', icon: 'receipt_long' },
];

function customerHeader(active) {
  const pill = (n) => `<a href="${n.href}" class="nav-pill" ${n.key === active ? 'aria-current="page"' : ''}>${n.label}</a>`;
  return `
  <div class="m3-bar border-b border-outline-variant">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      ${logo('/')}
      <nav class="hidden lg:flex items-center gap-1" aria-label="Main">${NAV.map(pill).join('')}</nav>
      <div class="flex items-center gap-1.5 sm:gap-2">
        <a href="tel:${SITE.phone.replace(/\s/g, '')}" class="hidden xl:inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant hover:text-primary mr-2"><span class="material-symbols-outlined text-[18px]">call</span>${SITE.phone}</a>
        ${themeButton()}
        <a href="/products.html" class="btn btn-primary hidden sm:inline-flex"><span class="material-symbols-outlined text-[18px]">add</span>Start an order</a>
      </div>
    </div>
  </div>`;
}

function bottomNav(active) {
  const items = NAV.filter((n) => !n.desktopOnly);
  return `<div class="grid grid-cols-${items.length} max-w-lg mx-auto">${items.map((n) => `
    <a href="${n.href}" ${n.key === active ? 'aria-current="page"' : ''}><span class="ind"><span class="material-symbols-outlined text-[22px]">${n.icon}</span></span>${n.label}</a>`).join('')}</div>`;
}

function customerFooter() {
  const col = (title, items) => `<div><h3 class="font-label-md text-label-md uppercase text-white/45 mb-4">${title}</h3><ul class="space-y-2.5">${items.map(([h, t]) => `<li><a href="${h}" class="text-body-md text-white/70 hover:text-white transition-colors">${t}</a></li>`).join('')}</ul></div>`;
  return `
  <div class="cmyk-strip"></div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
    <div class="lg:col-span-2 space-y-5">
      <a href="/" class="flex items-center gap-2.5" aria-label="${SITE.brand} home">
        <span class="w-9 h-9 rounded-xl bg-white/10 text-white inline-flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">print</span></span>
        <span class="font-display text-[19px] font-semibold text-white">${SITE.brand}</span>
      </a>
      <p class="text-body-md text-white/60 max-w-sm">${SITE.tagline} Configure your job, upload artwork, get an instant estimate and follow every production stage online.</p>
      <ul class="space-y-2 text-body-md text-white/70">
        <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#A8C7FA]">call</span>${SITE.phone}</li>
        <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#A8C7FA]">mail</span>${SITE.email}</li>
        <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#A8C7FA]">schedule</span>${SITE.hours}</li>
        <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#A8C7FA]">location_on</span>${SITE.address}</li>
      </ul>
    </div>
    ${col('Products', [['/configure.html?product=visiting-card', 'Visiting cards'], ['/configure.html?product=flyer', 'Flyers'], ['/configure.html?product=brochure', 'Brochures'], ['/configure.html?product=banner', 'Banners'], ['/products.html', 'All products']])}
    ${col('Help', [['/track.html', 'Track an order'], ['/#how-it-works', 'How it works'], ['/#file-guidelines', 'File guidelines'], ['/account.html', 'My orders']])}
    ${col('Company', [['/#contact', 'Contact'], ['/legal.html#privacy', 'Privacy notice'], ['/legal.html#terms', 'Terms of service'], ['/admin/', 'Staff &amp; admin login']])}
  </div>
  <div class="border-t border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row gap-3 sm:items-center justify-between text-body-sm text-white/50">
      <span>© ${new Date().getFullYear()} ${SITE.brand}. All rights reserved.</span>
      <span class="flex items-center gap-3"><span class="demo-flag">Prototype · demo data</span><a href="/admin/" class="inline-flex items-center gap-1 hover:text-white"><span class="material-symbols-outlined text-[16px]">admin_panel_settings</span>Admin</a></span>
    </div>
  </div>`;
}

// ---------- admin top bar (no sidebar, per the M3 design) ----------
const ADMIN_NAV = [
  { href: '/admin/dashboard.html', label: 'Overview', icon: 'space_dashboard', key: 'dashboard' },
  { href: '/admin/orders.html', label: 'Orders', icon: 'receipt_long', key: 'orders' },
  { href: '/admin/production.html', label: 'Production', icon: 'precision_manufacturing', key: 'production' },
  { href: '/admin/payments.html', label: 'Payments', icon: 'payments', key: 'payments' },
  { href: '/admin/inventory.html', label: 'Inventory', icon: 'inventory_2', key: 'inventory' },
  { href: '/admin/reports.html', label: 'Reports', icon: 'monitoring', key: 'reports' },
];
export const ADMIN_SESSION = 'pf-admin-session';

function adminBar(active, title) {
  const user = sessionStorage.getItem(ADMIN_SESSION) || 'Admin';
  const pills = ADMIN_NAV.map((n) => `<a href="${n.href}" class="nav-pill text-[13px]" ${n.key === active ? 'aria-current="page"' : ''}><span class="material-symbols-outlined text-[18px]">${n.icon}</span>${n.label}</a>`).join('');
  return `
    <div class="m3-bar border-b border-outline-variant">
      <div class="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div class="flex items-center gap-6 min-w-0">
          ${logo('/admin/dashboard.html', 'Admin console', 'OS')}
          <nav class="hidden lg:flex items-center gap-1" aria-label="Admin">${pills}</nav>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <div class="hidden sm:flex items-center p-0.5 rounded-full bg-surface-container-low border border-outline-variant">
            <a href="/" class="px-3 py-1 rounded-full text-[12px] font-medium text-on-surface-variant hover:text-on-surface">Portal</a>
            <span class="px-3 py-1 rounded-full text-[12px] font-medium bg-surface-container-lowest text-primary shadow-sm">Admin</span>
          </div>
          <span class="demo-flag hidden md:inline">Demo data</span>
          ${themeButton()}
          <div class="relative">
            <button type="button" id="admin-menu-btn" class="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-surface-container-low" aria-haspopup="menu" aria-expanded="false">
              <span class="w-8 h-8 rounded-full bg-primary text-on-primary inline-flex items-center justify-center"><span class="material-symbols-outlined text-[18px]">person</span></span>
              <span class="hidden md:inline text-body-md text-on-surface">${esc(user)}</span>
              <span class="material-symbols-outlined text-[18px] text-on-surface-variant">expand_more</span>
            </button>
            <div id="admin-menu" role="menu" class="popover absolute right-0 mt-2 w-56 card p-2 z-50">
              <a role="menuitem" href="/" class="flex items-center gap-3 px-3 py-2 rounded-xl text-body-md hover:bg-surface-container-low"><span class="material-symbols-outlined text-[20px]">storefront</span>Customer site</a>
              <button role="menuitem" type="button" data-reset-demo class="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-body-md hover:bg-surface-container-low"><span class="material-symbols-outlined text-[20px]">restart_alt</span>Reset demo data</button>
              <button role="menuitem" type="button" data-logout class="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-body-md text-error hover:bg-surface-container-low"><span class="material-symbols-outlined text-[20px]">logout</span>Sign out</button>
            </div>
          </div>
        </div>
      </div>
      <nav class="lg:hidden flex gap-1 overflow-x-auto no-scrollbar px-3 pb-2" aria-label="Admin sections">${pills}</nav>
    </div>`;
}

// ---------- boot ----------
export function initLayout() {
  const body = document.body;
  const shell = body.dataset.shell;
  const page = body.dataset.page;

  if (shell === 'customer') {
    const h = document.createElement('header'); h.className = 'sticky top-0 z-40'; h.innerHTML = customerHeader(page);
    const f = document.createElement('footer'); f.className = 'site-footer pb-20 lg:pb-0'; f.innerHTML = customerFooter();
    const bn = document.createElement('nav');
    bn.className = 'bottom-nav m3-bar lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-outline-variant pb-[env(safe-area-inset-bottom)]';
    bn.setAttribute('aria-label', 'Primary');
    bn.innerHTML = bottomNav(page);
    body.prepend(h); body.append(f, bn);
    initMotion();
  }

  if (shell === 'admin') {
    if (!sessionStorage.getItem(ADMIN_SESSION)) { location.replace(`/admin/?next=${encodeURIComponent(location.pathname + location.search)}`); return false; }
    const header = document.createElement('header');
    header.className = 'sticky top-0 z-40';
    header.innerHTML = adminBar(page, body.dataset.title || document.title);
    body.prepend(header);
    // Page title sits outside <main>, because page scripts replace main's contents.
    const main = $('main');
    main.classList.add('mx-auto', 'w-full', '!pt-4');
    const title = document.createElement('div');
    title.className = 'max-w-[1600px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8';
    title.innerHTML = `<p class="font-label-md text-label-md uppercase text-outline">PrintFlow OS · Admin</p><h1 class="font-headline-lg text-headline-lg md:font-headline-xl md:text-headline-xl text-on-surface mt-1">${esc(body.dataset.title || document.title)}</h1>`;
    main.before(title);

    const btn = $('#admin-menu-btn'), menu = $('#admin-menu');
    const close = () => { delete menu.dataset.open; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); const open = !('open' in menu.dataset); if (open) menu.dataset.open = ''; else delete menu.dataset.open; btn.setAttribute('aria-expanded', String(open)); });
    document.addEventListener('click', (e) => { if (!menu.contains(e.target)) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    $('[data-logout]').addEventListener('click', () => { sessionStorage.removeItem(ADMIN_SESSION); location.href = '/admin/'; });
    $('[data-reset-demo]').addEventListener('click', () => {
      if (confirm('Reset all demo orders and inventory in this browser?')) { resetDemo(); location.reload(); }
    });
  }

  $$('[data-theme-toggle]').forEach((btn) => {
    syncToggle(btn);
    btn.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
  });
  // Keep tabs in sync
  window.addEventListener('storage', (e) => { if (e.key === 'pf-theme' && e.newValue) setTheme(e.newValue); });
  return true;
}
