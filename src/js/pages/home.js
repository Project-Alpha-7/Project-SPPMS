import { initLayout, $, $$, SITE, esc } from '../layout.js';
import { product } from '../store.js';
import { productCard } from '../components.js';
import { printArt } from '../prints.js';

initLayout();

const featured = ['visiting-card', 'flyer', 'brochure', 'poster'];
$('#home-products').innerHTML = featured.map(id => productCard(product(id))).join('');
$('#contact-list').innerHTML = [
  ['Phone', SITE.phone], ['Email', SITE.email], ['Hours', SITE.hours], ['Address', SITE.address],
].map(([key, value]) => `<div><dt>${key}</dt><dd>${esc(value)}</dd></div>`).join('');

$('#track-open').addEventListener('click', () => $('#tracking').showModal());
$('#quick-track').addEventListener('submit', () => {
  $('#qt-id').value = $('#qt-id').value.trim();
});

// Cut each motif from a repeated vector shape, keeping the artwork sharp at any size.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const bloom = `<svg viewBox="-100 -100 200 200" class="bloom">
  ${repeat(36, i => `<path transform="rotate(${i * 10})" d="M0 0 Q-48 -49 -7 -99 L4 -99 Q-38 -44 0 0"/>`)}
  <circle r="17"/>
</svg>`;
const waves = `<svg class="waves" viewBox="0 0 400 240" fill="none" stroke="currentColor" stroke-width="2">
  ${repeat(29, i => `<ellipse cx="${54 + i * 11}" cy="120" rx="84" ry="124" transform="rotate(${i * 6} ${54 + i * 11} 120)"/>`)}
</svg>`;

const samples = [
  {
    product: 'visiting-card', label: 'Visiting cards',
    art: `<strong>Forma<sup>®</sup></strong>${bloom}<small>Independent<br>Design Studio</small><small>Milano, IT<br>Est. 2018</small>`,
  },
  {
    product: 'flyer', label: 'Flyers',
    art: `<strong>Echo<br>Festival</strong>${waves}<small>Open Air<br>Music &amp; Arts</small><b>24—26<br>JUL</b>`,
  },
  {
    product: 'invitation', label: 'Invitations',
    art: `<small>Save the date</small><strong>Lea <i>&amp;</i> Nico</strong><small>12 · 09 · 27</small>`,
  },
];

const scene = $('.scene');
const proof = $('.proof');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let selected = 0;
function showSample(direction) {
  selected = (selected + direction + samples.length) % samples.length;
  const { product, label, art } = samples[selected];
  proof.dataset.product = product;
  $('.cover .paper').innerHTML = art;
  $('.middle .paper').innerHTML = selected === 0 ? waves : bloom;
  $('.lower .paper').innerHTML = '<span>PRINT SERIES &nbsp; № 0' + (selected + 1) + '</span><i></i>';
  $('#sample-count').textContent = `0${selected + 1} / 0${samples.length}`;
  $('#sample-link').textContent = label;
  $('#sample-link').href = '/configure.html?product=' + product;
  if (reduced.matches) return;
  $$('.stock').forEach((layer, i) => {
    layer.getAnimations().filter(a => a.id === 'sample').forEach(a => a.cancel());
    layer.animate([
      { opacity: 0, translate: `${direction * 15}% ${-12 - i * 5}%`, rotate: `${direction * 6}deg` },
      { opacity: 1, translate: '0 0', rotate: '0deg' },
    ], { id: 'sample', duration: 590, delay: i * 65, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
  });
}
showSample(0);
$$('.arrows button').forEach((button, i) => button.addEventListener('click', () => showSample(i ? 1 : -1)));

// Only animate in response to input. Scrolling brings the loose sheets together.
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
function tilt(x, y) {
  proof.style.setProperty('--lean', x * 9 + 'deg');
  proof.style.setProperty('--pitch', y * -8 + 'deg');
}
scene.addEventListener('pointermove', e => {
  if (!pointer.matches || reduced.matches) return;
  const rect = scene.getBoundingClientRect();
  tilt((e.clientX - rect.left) / rect.width - .5, (e.clientY - rect.top) / rect.height - .5);
});
scene.addEventListener('pointerleave', () => tilt(0, 0));

let frame;
let sceneHeight = Math.max(scene.offsetHeight, 1);
function syncScroll() {
  frame = null;
  const distance = reduced.matches ? 0 : Math.max(0, scrollY);
  const progress = Math.min(distance / sceneHeight, 1);
  proof.style.setProperty('--stack', progress);
}
function scheduleScroll() {
  frame ??= requestAnimationFrame(syncScroll);
}
addEventListener('scroll', scheduleScroll, { passive: true });
addEventListener('resize', () => {
  sceneHeight = Math.max(scene.offsetHeight, 1);
  scheduleScroll();
});
reduced.addEventListener('change', () => {
  if (reduced.matches) proof.getAnimations({ subtree: true }).forEach(a => a.cancel());
  tilt(0, 0);
  syncScroll();
});
syncScroll();

// Pair each finish with a product that offers it in the configurator.
const papers = {
  poster: {
    material: 'satin-200', action: 'Explore posters',
    use: 'A soft sheen keeps colours rich without a mirror-like reflection. Try it for a photo poster that will hang under lights.',
  },
  flyer: {
    material: 'matte-170', action: 'Explore flyers',
    use: 'A smooth, low-glare surface makes small type easy to read. A good fit for a menu, event programme or detailed handout.',
  },
  invitation: {
    material: 'pearl-300', action: 'Explore invitations',
    use: 'A firm board with a subtle shimmer that catches the light. Leave some unprinted space around the lettering to show the finish.',
  },
};
const specimens = $('.specimens');
specimens.innerHTML = Object.keys(papers).map(id =>
  `<div class="specimen" data-print="${id}">${printArt(id)}</div>`
).join('');

function selectPaper(id) {
  const { material, use, action } = papers[id];
  specimens.dataset.active = id;
  $('#paper-name').textContent = product(id).materials.find(m => m.id === material).label;
  $('#paper-use').textContent = use;
  $('#paper-link span').textContent = action;
  $('#paper-link').href = '/configure.html?product=' + id;
}
$('.stock-options').addEventListener('change', e => selectPaper(e.target.value));
selectPaper($('.stock-options input:checked').value);
