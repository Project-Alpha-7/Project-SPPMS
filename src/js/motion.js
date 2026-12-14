// Motion layer for the customer site (Emil Kowalski skills: animate, choreograph, emil-design-eng).
// Rules followed: transform/opacity only, ease-out, interruptible CSS transitions, run once,
// nothing on the high-frequency admin console, everything off under prefers-reduced-motion.

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---- Scroll reveal (choreograph): cards and blocks rise in once, staggered per batch ----
const REVEAL_SELECTOR = [
  'main .card', 'main .glass-dark', 'main section > h2', 'main [data-reveal]', 'main ol > li',
].join(',');
let io;
let batch = [];
let flushQueued = false;

function flush() {
  flushQueued = false;
  batch.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
  batch.forEach((el, i) => {
    el.style.setProperty('--rd', `${Math.min(i, 6) * 55}ms`);
    el.classList.add('is-revealed');
    const done = (e) => {
      if (e && e.target !== el) return;
      el.getAnimations?.().forEach((a) => { if (a instanceof CSSTransition) a.finish(); });
      el.classList.remove('will-reveal', 'is-revealed');
      el.style.removeProperty('--rd');
      el.removeEventListener('transitionend', done);
    };
    el.addEventListener('transitionend', done);
    setTimeout(done, 1400); // safety: never leave an element half-revealed
  });
  batch = [];
}

function watch(root = document) {
  if (!io) return;
  root.querySelectorAll?.(REVEAL_SELECTOR).forEach((el) => {
    if (el.dataset.revealed || el.closest('.hero-band .reveal, .reveal, dialog, header, footer, .bottom-nav')) return;
    el.dataset.revealed = '1';
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92 && r.bottom > 0 && document.readyState === 'complete' && performance.now() > 1500) return; // already on screen after load: leave it
    el.classList.add('will-reveal');
    io.observe(el);
  });
}

function queue(el) {
  if (!el.classList.contains('will-reveal') || batch.includes(el)) return;
  io.unobserve(el);
  batch.push(el);
  // setTimeout, not rAF: rAF never fires in background tabs, which would leave content hidden.
  if (!flushQueued) { flushQueued = true; setTimeout(flush, 0); }
}

// Fallback that never depends on IntersectionObserver/rAF: check positions on scroll and on a timer.
let sweepTimer = 0;
function sweepVisible() {
  sweepTimer = 0;
  const pending = document.querySelectorAll('.will-reveal:not(.is-revealed)');
  // In view, or already scrolled past: reveal (nothing above the viewport is ever left blank).
  pending.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) queue(el); });
  return pending.length;
}
// Light polling while anything is pending: scroll events don't fire when the page isn't rendering.
let poll = 0;
function startPoll() {
  if (poll) return;
  poll = setInterval(() => { if (!sweepVisible()) { clearInterval(poll); poll = 0; } }, 400);
}
const scheduleSweep = () => { if (!sweepTimer) sweepTimer = setTimeout(sweepVisible, 120); };

function initReveal() {
  if (reduce() || !('IntersectionObserver' in window)) return;
  // Hidden on load (background tab, prerender): skip the effect entirely, content stays visible.
  if (document.visibilityState !== 'visible') return;
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) queue(e.target); });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  addEventListener('scroll', scheduleSweep, { passive: true });
  addEventListener('resize', scheduleSweep, { passive: true });
  addEventListener('beforeprint', () => document.querySelectorAll('.will-reveal').forEach((el) => el.classList.remove('will-reveal')));
  setTimeout(sweepVisible, 900);
  startPoll();
  const main = document.querySelector('main');
  if (!main) return;
  watch(main);
  // Pages render their content after load (product grid, tracking): watch new nodes too.
  new MutationObserver((muts) => {
    muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) watch(n.parentElement || n); }));
    scheduleSweep();
    startPoll();
  }).observe(main, { childList: true, subtree: true });
}

// ---- Hero spotlight (ROG feel): a glow that follows the pointer, desktop only ----
function initSpotlight() {
  if (reduce() || !finePointer()) return;
  document.querySelectorAll('[data-spotlight]').forEach((band) => {
    const spot = document.createElement('div');
    spot.className = 'spotlight';
    spot.setAttribute('aria-hidden', 'true');
    band.prepend(spot);
    let raf = 0, x = 0, y = 0;
    band.addEventListener('pointermove', (e) => {
      const r = band.getBoundingClientRect();
      x = e.clientX - r.left; y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; spot.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`; });
    });
    band.addEventListener('pointerenter', () => spot.classList.add('on'));
    band.addEventListener('pointerleave', () => spot.classList.remove('on'));
  });
}

// ---- Value tick (emil-design-eng: feedback without layout shift) ----
export function tick(el) {
  if (!el || reduce() || !el.animate) return;
  el.getAnimations?.().forEach((a) => a.cancel()); // interruptible: restart from current, never queue
  el.animate([
    { transform: 'translateY(6px)', opacity: 0.35 },
    { transform: 'translateY(0)', opacity: 1 },
  ], { duration: 260, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
}

export function initMotion() {
  initReveal();
  initSpotlight();
}
