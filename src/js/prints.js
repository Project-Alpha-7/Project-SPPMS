// Original sample artwork shared by the studio, product grid and order form.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const artwork = {
  poster: `
    <rect width="300" height="420" fill="#f9f2df"/>
    <text x="15" y="84" font-size="94" font-weight="650" letter-spacing="-8">Forma</text>
    <text x="21" y="107" letter-spacing="1.5" font-size="9">STUDIES IN COLOUR</text>
    <text x="278" y="107" font-size="9" text-anchor="end">Nº 01</text>
    <circle cx="198" cy="204" r="76" fill="#ff5424"/>
    <path fill="#009fb4" d="M0 400V168Q84 138 150 265T300 315V420H0Z"/>
    <g fill="none" stroke="#082a32" stroke-width="4">
      ${repeat(33, i => `<path d="M-5 ${300+i*5} C117 ${363+i*5} 155 ${142+i*6} 310 ${236+i*6}"/>`)}
    </g>`,
  flyer: `
    <rect width="300" height="420" fill="#ff612c"/>
    <text x="12" y="80" font-size="92" font-weight="750" letter-spacing="-7">Echo</text>
    <text x="16" y="135" font-size="61" letter-spacing="-4">Festival</text>
    <g transform="translate(148 304)" fill="#191c1a">
      ${repeat(36, i => `<path transform="rotate(${i*10})" d="M0 0 Q-88 -88 -14 -164 L6 -164 Q-69 -80 0 0"/>`)}
      <circle r="25"/>
    </g>`,
  invitation: `
    <rect width="300" height="420" fill="#003f4a"/>
    <g fill="none" stroke="#99d5c9" stroke-width="1">
      ${repeat(16, i => `<ellipse cx="150" cy="210" rx="${117+i*2}" ry="189" transform="rotate(${i*3-20} 150 210)"/>`)}
    </g>
    <g text-anchor="middle" fill="#fff6de">
      <text x="150" y="131" font-size="10" letter-spacing="3">SAVE THE DATE</text>
      <text x="150" y="220" font-family="Georgia,serif" font-size="47" font-style="italic">Lea &amp; Nico</text>
      <text x="150" y="286" font-size="12" letter-spacing="3">12 · 09 · 27</text>
    </g>`,
};

export function printArt(id) {
  return `<svg viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="#12252a">${artwork[id]}</svg>`;
}

export function productMedia(p) {
  if (artwork[p.id]) {
    return `<div class="print-preview"><div class="print-sheet">${printArt(p.id)}</div></div>`;
  }
  const objects = {
    brochure: '<div class="fold">Atlas<span>Architecture<br>Annual</span></div>',
    banner: '<div class="stand">Open<br>Studio<span>Art &amp; Design</span></div>',
    custom: '<div class="parcel">Sora</div>',
  };
  if (objects[p.id]) return `<div class="print-preview" aria-hidden="true">${objects[p.id]}</div>`;
  return `<img src="${p.image}" alt="" class="w-full h-full object-cover" loading="lazy" />`;
}
