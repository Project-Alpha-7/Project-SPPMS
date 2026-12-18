// Demo data layer for the frontend prototype.
// Everything lives in this browser's localStorage. It stands in for the real backend
// (Supabase per brain/04-architecture) until development Stage 3 is built.
// Money is integer paise. Prices are DEMO RATES, not the press's real rates.

import { FINISHING, PACKAGING, QUANTITIES } from './finishing.js';

// v2: online-only payment, client finishing lists and feedback (older v1 demo data is replaced).
const KEY = 'pf-demo-v2';

export const ORDER_STATUSES = [
  'Submitted', 'Under Review', 'Modification Requested', 'Confirmed', 'Rejected',
  'In Production', 'Ready for Delivery', 'Dispatched', 'Delivered', 'Cancelled',
];
export const STAGES = ['Pre-Press', 'Printing', 'Quality Check', 'Finishing', 'Packing', 'Ready for Delivery', 'Dispatch', 'Delivered'];
export const STAGE_STATUSES = ['Pending', 'In Progress', 'Completed', 'On Hold', 'Issue'];
export const PAYMENT_STATUSES = ['Pending', 'Successful', 'Failed', 'Refunded'];
// Customers pay online only. No gateway is connected yet, so online payments are DEMO (no real charge).
export const PAYMENT_METHODS = {
  online: 'Online payment (demo mode)',
};
export const paymentMethodLabel = (m) => PAYMENT_METHODS[m] ?? 'Online payment (demo mode)';
// Order statuses in which the customer can pay online (after the press confirms the price).
export const PAYABLE_STATUSES = ['Confirmed', 'In Production', 'Ready for Delivery', 'Dispatched', 'Delivered'];

const finish = (id, label, perUnit, flat = 0) => ({ id, label, perUnit, flat });

// perUnit values are paise per piece. setup is a flat paise charge per order.
export const PRODUCTS = [
  {
    id: 'visiting-card', name: 'Visiting Card', category: 'Stationery', icon: 'badge', unit: ['card', 'cards'],
    description: 'Business cards on premium board, single or double sided, with lamination and corner options.',
    sizes: ['90 × 54 mm', '89 × 51 mm (3.5 × 2 in)', '85 × 55 mm', '90 × 50 mm'], quantities: [100, 250, 500, 1000, 2000],
    materials: [{ id: 'art-card-300', label: 'Art Card 300 GSM', perUnit: 120 }, { id: 'art-card-350', label: 'Art Card 350 GSM', perUnit: 150 }, { id: 'textured-350', label: 'Textured 350 GSM', perUnit: 220 }],
    colours: ['Full Colour', 'Black only'], sides: true, methods: ['Digital', 'Offset'],
    finishes: [finish('matte', 'Matte lamination', 60), finish('gloss', 'Gloss lamination', 60), finish('velvet', 'Velvet (soft-touch) lamination', 120), finish('rounded', 'Rounded corners', 40), finish('spot-uv', 'Spot UV', 90, 30000)],
    setup: 25000, printPerUnit: 80,
  },
  {
    id: 'flyer', name: 'Flyer', category: 'Marketing', icon: 'description',
    description: 'A4, A5 and DL flyers for promotions and events.',
    sizes: ['A4 (210 × 297 mm)', 'A5 (148 × 210 mm)', 'DL (99 × 210 mm)'], quantities: [250, 500, 1000, 2500, 5000],
    materials: [{ id: 'gloss-130', label: 'Gloss Art 130 GSM', perUnit: 90 }, { id: 'matte-170', label: 'Matte Art 170 GSM', perUnit: 130 }],
    colours: ['Full Colour'], sides: true, methods: ['Digital', 'Offset'],
    finishes: [finish('none', 'No finishing', 0)], setup: 30000, printPerUnit: 110,
  },
  {
    id: 'brochure', name: 'Brochure', category: 'Marketing', icon: 'menu_book',
    description: 'Folded brochures (bi-fold, tri-fold) and multi-page booklets.',
    sizes: ['A4 tri-fold', 'A4 bi-fold', 'A5 booklet (8 pp)'], quantities: [100, 250, 500, 1000],
    materials: [{ id: 'art-150', label: 'Art Paper 150 GSM', perUnit: 400 }, { id: 'art-170', label: 'Art Paper 170 GSM', perUnit: 480 }],
    colours: ['Full Colour'], sides: true, methods: ['Digital', 'Offset'],
    finishes: [finish('folding', 'Folding / creasing', 150), finish('binding', 'Saddle-stitch binding', 600)], setup: 50000, printPerUnit: 600,
  },
  {
    id: 'poster', name: 'Poster', category: 'Large Format', icon: 'image',
    description: 'A3 to A1 posters for retail, events and display.',
    sizes: ['A3', 'A2', 'A1'], quantities: [10, 25, 50, 100, 250],
    materials: [{ id: 'gloss-170', label: 'Gloss Art 170 GSM', perUnit: 1200 }, { id: 'satin-200', label: 'Satin 200 GSM', perUnit: 1600 }],
    colours: ['Full Colour'], sides: false, methods: ['Digital'],
    finishes: [finish('none', 'No finishing', 0), finish('lamination', 'Matte lamination', 900)], setup: 20000, printPerUnit: 2500,
  },
  {
    id: 'invitation', name: 'Invitation', category: 'Stationery', icon: 'mail',
    description: 'Wedding, event and corporate invitation cards with envelopes.',
    sizes: ['5 × 7 in', 'A5', 'Square 6 × 6 in'], quantities: [50, 100, 250, 500],
    materials: [{ id: 'pearl-300', label: 'Pearl Board 300 GSM', perUnit: 1400 }, { id: 'textured-300', label: 'Textured 300 GSM', perUnit: 1200 }],
    colours: ['Full Colour'], sides: true, methods: ['Digital'],
    finishes: [finish('foil', 'Gold foil stamping', 1800, 50000), finish('envelope', 'Matching envelope', 900)], setup: 40000, printPerUnit: 1500,
  },
  {
    id: 'sticker', name: 'Sticker', category: 'Labels', icon: 'label',
    description: 'Paper and vinyl stickers, kiss-cut or die-cut to shape.',
    sizes: ['50 × 50 mm', '75 × 75 mm', '100 × 50 mm'], quantities: [100, 250, 500, 1000],
    materials: [{ id: 'paper', label: 'Paper sticker', perUnit: 150 }, { id: 'vinyl', label: 'Waterproof vinyl', perUnit: 400 }],
    colours: ['Full Colour'], sides: false, methods: ['Digital'],
    finishes: [finish('kiss-cut', 'Kiss-cut', 100), finish('die-cut', 'Die-cut to shape', 200, 30000)], setup: 20000, printPerUnit: 200,
  },
  {
    id: 'banner', name: 'Banner', category: 'Large Format', icon: 'flag',
    description: 'Flex banners and roll-up standees for shops and exhibitions.',
    sizes: ['2 × 3 ft', '3 × 6 ft', 'Roll-up 2.75 × 6.5 ft'], quantities: [1, 2, 5, 10],
    materials: [{ id: 'flex', label: 'Flex 340 GSM', perUnit: 40000 }, { id: 'star-flex', label: 'Star Flex 440 GSM', perUnit: 60000 }],
    colours: ['Full Colour'], sides: false, methods: ['Digital (large format)'],
    finishes: [finish('eyelets', 'Eyelets', 5000), finish('standee', 'Roll-up stand', 120000)], setup: 0, printPerUnit: 30000,
  },
  // ---- Business books: printed formats in pads/books, priced per book (DEMO RATES) ----
  ...[
    ['bill-book', 'Bill Book', 'receipt_long', 'Cash and credit bill books with your shop name, GST number and terms printed on every leaf.'],
    ['receipt-book', 'Receipt Book', 'receipt', 'Money receipt books for payments received, with serial numbers and a copy for your records.'],
    ['purchase-order-book', 'Purchase Order Book', 'shopping_cart', 'Purchase order books with item table, supplier details and signature boxes.'],
    ['voucher', 'Vouchers', 'request_quote', 'Cash, payment, debit and credit voucher books for office accounts.'],
  ].map(([id, name, icon, description]) => ({
    id, name, category: 'Business Books', icon, unit: ['book', 'books'], description,
    sizes: ['A5 (148 × 210 mm)', 'A4 (210 × 297 mm)', 'A6 (105 × 148 mm)', '1/3 A4 (99 × 210 mm)'],
    sizeFactors: { 'A4 (210 × 297 mm)': 1.8, 'A6 (105 × 148 mm)': 0.6, '1/3 A4 (99 × 210 mm)': 0.7 },
    quantities: [5, 10, 25, 50, 100],
    materials: [
      { id: 'maplitho-60', label: 'Maplitho 60 GSM with carbon sheets', perUnit: 5000 },
      { id: 'ncr', label: 'Carbonless (NCR) paper', perUnit: 8500 },
    ],
    extras: [
      { id: 'copies', label: 'Copies per set', options: [['Original only', 1], ['Duplicate (2 copies)', 1.9], ['Triplicate (3 copies)', 2.8]] },
      { id: 'sets', label: 'Sets per book', options: [['50 sets', 1], ['100 sets', 1.9]] },
    ],
    colours: ['Black only', 'Two colour', 'Full Colour'], colourFactors: { 'Two colour': 0.8 }, sides: false, methods: ['Offset', 'Digital'],
    finishes: [
      finish('numbering', 'Serial numbering', 1200), finish('perforation', 'Perforation for tear-off', 600),
      finish('hard-cover', 'Hard cover binding', 2500), finish('copy-colours', 'Coloured copy sheets (white / pink / yellow)', 800),
    ],
    setup: 30000, printPerUnit: 3500,
  })),
  // ---- Registers ----
  ...[
    ['attendance-register', 'Attendance Register', 'how_to_reg', 'Monthly attendance registers for staff or students, ruled with name, date and signature columns.'],
    ['stock-register', 'Stock Register', 'inventory_2', 'Stock and inventory registers with opening, receipt, issue and balance columns.'],
  ].map(([id, name, icon, description]) => ({
    id, name, category: 'Registers', icon, unit: ['register', 'registers'], description,
    sizes: ['Foolscap (8.5 × 13.5 in)', 'A4 (210 × 297 mm)', 'Long (8.5 × 17 in)'],
    sizeFactors: { 'Long (8.5 × 17 in)': 1.3 },
    quantities: [1, 5, 10, 25, 50],
    materials: [{ id: 'maplitho-70', label: 'Maplitho 70 GSM', perUnit: 9000 }, { id: 'maplitho-80', label: 'Maplitho 80 GSM', perUnit: 11000 }],
    extras: [{ id: 'pages', label: 'Pages per register', options: [['100 pages', 1], ['200 pages', 1.9], ['300 pages', 2.8], ['400 pages', 3.7]] }],
    colours: ['Black only', 'Two colour'], colourFactors: { 'Two colour': 0.8 }, sides: false, methods: ['Offset'],
    finishes: [finish('hard-bound', 'Hard bound (cloth spine)', 6000), finish('page-numbers', 'Page numbering', 1500), finish('index', 'Index pages', 2000)],
    setup: 25000, printPerUnit: 6000,
  })),
  {
    id: 'file-cover', name: 'File Cover', category: 'Stationery', icon: 'folder', unit: ['cover', 'covers'],
    description: 'Printed file covers and folders for offices, schools and hospitals, with an optional pocket.',
    sizes: ['Foolscap (9 × 14 in)', 'A4 folder (9.5 × 12.5 in)'], quantities: [100, 250, 500, 1000],
    materials: [{ id: 'kraft-300', label: 'Kraft Board 300 GSM', perUnit: 900 }, { id: 'art-card-300f', label: 'Art Card 300 GSM', perUnit: 1100 }, { id: 'duplex-350', label: 'Duplex Board 350 GSM', perUnit: 1000 }],
    colours: ['Full Colour', 'Black only'], sides: true, methods: ['Offset', 'Digital'],
    finishes: [finish('matte-fc', 'Matte lamination', 500), finish('pocket', 'Die-cut inner pocket', 600, 30000), finish('file-clip', 'File clip / lace', 400)],
    setup: 30000, printPerUnit: 700,
  },
  {
    id: 'office-pad', name: 'Office Pad', category: 'Stationery', icon: 'note_alt', unit: ['pad', 'pads'],
    description: 'Letterhead and memo pads, glued at the top with a board backing.',
    sizes: ['A4 (210 × 297 mm)', 'A5 (148 × 210 mm)', 'A6 (105 × 148 mm)'],
    sizeFactors: { 'A4 (210 × 297 mm)': 1.8, 'A6 (105 × 148 mm)': 0.6 }, quantities: [10, 25, 50, 100],
    materials: [{ id: 'maplitho-70p', label: 'Maplitho 70 GSM', perUnit: 3000 }, { id: 'bond-90', label: 'Bond Paper 90 GSM', perUnit: 5500 }],
    extras: [{ id: 'sheets', label: 'Sheets per pad', options: [['50 sheets', 1], ['100 sheets', 1.9]] }],
    colours: ['Full Colour', 'Black only'], sides: false, methods: ['Offset', 'Digital'],
    finishes: [finish('board-back', 'Hard board backing', 800)],
    setup: 25000, printPerUnit: 2500,
  },
  {
    id: 'id-card', name: 'ID Card', category: 'Stationery', icon: 'id_card', unit: ['card', 'cards'],
    description: 'Staff and student PVC ID cards in the standard card size. Send names and photos in one PDF with your artwork.',
    sizes: ['Standard CR80 (85.6 × 54 mm)'], quantities: [10, 25, 50, 100, 250, 500],
    materials: [{ id: 'pvc', label: 'PVC card 0.76 mm', perUnit: 3000 }, { id: 'laminated-paper', label: 'Laminated paper card', perUnit: 1200 }],
    extras: [{ id: 'orientation', label: 'Orientation', options: [['Vertical (portrait)', 1], ['Horizontal (landscape)', 1]] }],
    colours: ['Full Colour'], sides: true, methods: ['Digital (PVC card printer)'],
    finishes: [finish('slot', 'Slot punch for clip', 200), finish('lanyard', 'Printed lanyard', 3500), finish('holder', 'Plastic card holder', 1000)],
    setup: 20000, printPerUnit: 1500,
  },
  // ---- Photo products ----
  {
    id: 'photo-frame', name: 'Photo Frame', category: 'Photo Products', icon: 'filter_frames', unit: ['frame', 'frames'],
    description: 'Your photo printed and framed, ready to hang or stand on a desk.',
    sizes: ['4 × 6 in', '5 × 7 in', '8 × 10 in', '8 × 12 in', '12 × 18 in'],
    sizeFactors: { '5 × 7 in': 1.4, '8 × 10 in': 2.4, '8 × 12 in': 2.8, '12 × 18 in': 5 }, quantities: [1, 2, 5, 10, 25],
    materials: [{ id: 'synthetic-wood', label: 'Synthetic wood frame with glass', perUnit: 15000 }, { id: 'acrylic', label: 'Acrylic frame', perUnit: 20000 }, { id: 'canvas', label: 'Canvas wrap (no glass)', perUnit: 25000 }],
    colours: ['Full Colour'], sides: false, methods: ['Photo print'],
    finishes: [finish('mount', 'Mount board border', 4000), finish('stand', 'Table stand back', 2000), finish('gift-wrap', 'Gift wrap', 3000)],
    setup: 0, printPerUnit: 5000,
  },
  {
    id: 'polaroid', name: 'Polaroids', category: 'Photo Products', icon: 'photo_library', unit: ['print', 'prints'],
    description: 'Polaroid-style prints with the classic white border. Add a caption under each photo.',
    sizes: ['Classic (3.5 × 4.2 in)', 'Mini (2.1 × 3.4 in)', 'Square (3.5 × 3.5 in)'],
    sizeFactors: { 'Mini (2.1 × 3.4 in)': 0.7 }, quantities: [10, 20, 30, 50, 100],
    materials: [{ id: 'gloss-photo', label: 'Glossy photo paper 260 GSM', perUnit: 800 }, { id: 'matte-photo', label: 'Matte photo paper 260 GSM', perUnit: 800 }],
    colours: ['Full Colour', 'Black only'], sides: false, methods: ['Photo print'],
    finishes: [finish('captions', 'Printed captions', 300), finish('pegs', 'Mini pegs and string', 200, 9900), finish('box', 'Gift box', 0, 14900)],
    setup: 0, printPerUnit: 1200,
  },
  {
    id: 'photo-album', name: 'Photo Album', category: 'Photo Products', icon: 'auto_stories', unit: ['album', 'albums'],
    description: 'Printed photo books and wedding albums. The press lays out your photos and sends a proof first.',
    sizes: ['8 × 12 in', '10 × 10 in', '12 × 18 in', '12 × 36 in (open spread)'],
    sizeFactors: { '10 × 10 in': 1.1, '12 × 18 in': 1.8, '12 × 36 in (open spread)': 2.6 }, quantities: [1, 2, 3, 5, 10],
    materials: [{ id: 'lustre', label: 'Lustre photo paper', perUnit: 120000 }, { id: 'nt', label: 'Non-tearable (NT) sheets', perUnit: 150000 }, { id: 'layflat', label: 'Layflat photo pages', perUnit: 220000 }],
    extras: [{ id: 'pages', label: 'Pages', options: [['20 pages', 1], ['30 pages', 1.45], ['40 pages', 1.9], ['60 pages', 2.8]] }],
    colours: ['Full Colour'], sides: false, methods: ['Photo print'],
    finishes: [finish('leatherette', 'Leatherette hard cover', 60000), finish('acrylic-cover', 'Acrylic photo cover', 90000), finish('album-box', 'Album box / bag', 80000)],
    setup: 0, printPerUnit: 80000,
  },
  {
    id: 'custom', name: 'Custom Printing', category: 'Custom', icon: 'design_services',
    description: 'Packaging, boxes or anything else. Tell us what you need and the press will quote.',
    sizes: ['Custom size'], quantities: [50, 100, 250, 500, 1000],
    materials: [{ id: 'to-confirm', label: 'To be confirmed with press', perUnit: 0 }],
    colours: ['Full Colour', 'Pantone / spot'], sides: false, methods: ['To be confirmed'],
    finishes: [], setup: 0, printPerUnit: 0, quoteOnly: true,
  },
].map((p) => ({
  ...p,
  image: `/products/${p.id}.jpg`,
  // Client's finishing operations and quantity lists (src/js/finishing.js) replace the starter values.
  finishes: FINISHING[p.id] ?? p.finishes,
  quantities: QUANTITIES[p.id] ?? p.quantities,
  // Vouchers are ordered by the piece (100 to 5,000), so price them per voucher rather than per book.
  ...(p.id === 'voucher' ? {
    unit: ['voucher', 'vouchers'],
    materials: p.materials.map((m) => ({ ...m, perUnit: Math.round(m.perUnit / 50) })),
    printPerUnit: Math.round(p.printPerUnit / 50),
    extras: p.extras.filter((g) => g.id !== 'sets'),
  } : {}),
}));
export { PACKAGING };
export const product = (id) => PRODUCTS.find((p) => p.id === id);

// Product-specific option groups (extras). cfg.extras maps group id -> chosen option label.
export function extrasChosen(p, cfg) {
  return (p.extras ?? []).map((g) => {
    const opt = g.options.find(([label]) => label === cfg.extras?.[g.id]) ?? g.options[0];
    return { id: g.id, label: g.label, value: opt[0], factor: opt[1] };
  });
}

// "1 book", "25 books", "1,000 cards". Takes a product (or id) so order displays use the right unit.
export function qtyLabel(pOrId, q) {
  const p = typeof pOrId === 'string' ? product(pOrId) : pOrId;
  const [one, many] = p?.unit ?? ['pc', 'pcs'];
  const n = Number(q) || 0;
  return `${n.toLocaleString('en-IN')} ${n === 1 ? one : many}`;
}

export const DELIVERY_CHARGE = 8000; // ₹80 flat demo delivery charge
export const GST_RATE = 0.18;

export function estimate(cfg) {
  const p = product(cfg.productId);
  if (!p) return null;
  const q = Number(cfg.quantity) || 0;
  const mat = p.materials.find((m) => m.id === cfg.material) ?? p.materials[0];
  const sidesFactor = p.sides && cfg.sides === 'Double' ? 1.6 : 1;
  const colourFactor = p.colourFactors?.[cfg.colour] ?? (cfg.colour === 'Black only' ? 0.6 : 1);
  // Size and extra options (copies per set, pages, sheets...) scale the per-unit material and print cost.
  const sizeFactor = p.sizeFactors?.[cfg.size] ?? 1;
  const extraFactor = extrasChosen(p, cfg).reduce((f, x) => f * x.factor, 1);
  const unitFactor = sizeFactor * extraFactor;
  const tier = q >= 1000 ? 0.8 : q >= 500 ? 0.9 : 1; // volume discount
  const lines = [];
  const add = (label, amount) => { if (amount) lines.push({ label, amount: Math.round(amount) }); };
  add('Base / setup charge', p.setup);
  add(`Material: ${mat.label}`, mat.perUnit * q * unitFactor * tier);
  add(`Printing (${cfg.colour ?? p.colours[0]}${p.sides ? `, ${cfg.sides ?? 'Single'} sided` : ''})`, p.printPerUnit * q * unitFactor * sidesFactor * colourFactor * tier);
  for (const fid of cfg.finishes ?? []) {
    const f = p.finishes.find((x) => x.id === fid);
    if (f) add(`Finishing: ${f.label}`, f.perUnit * q + f.flat);
  }
  for (const pid of cfg.packaging ?? []) {
    const k = PACKAGING.find((x) => x.id === pid);
    if (k) add(`Packaging: ${k.label}`, k.perUnit * q + k.flat);
  }
  if (cfg.deliveryMethod === 'delivery') add('Delivery', DELIVERY_CHARGE);
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const tax = Math.round(subtotal * GST_RATE);
  return { lines, subtotal, tax, total: subtotal + tax, quoteOnly: !!p.quoteOnly };
}

export const inr = (paise) => {
  const p = Math.round(paise);
  const d = p % 100 === 0 ? 0 : 2;
  return '₹' + (p / 100).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
};

// ---------- persistence ----------
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.orders) return s; } catch { /* ignore */ }
  const s = seed();
  save(s);
  return s;
}
function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ } }
export function resetDemo() { localStorage.removeItem(KEY); return load(); }

const rand = (n, alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789') => {
  const a = new Uint32Array(n); crypto.getRandomValues(a);
  return [...a].map((x) => alphabet[x % alphabet.length]).join('');
};
const newOrderNumber = () => `SP-${new Date().getFullYear()}-${rand(5)}`;
const newToken = () => rand(24, 'abcdefghijkmnpqrstuvwxyz23456789');

function freshStages() {
  return STAGES.map((name, i) => ({ name, seq: i + 1, status: 'Pending', updatedAt: null, by: null, note: '' }));
}

export function getState() { return load(); }
export function listOrders() { return load().orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }
export function getOrder(number) { return load().orders.find((o) => o.number.toUpperCase() === String(number).trim().toUpperCase()); }
export function getOrderByToken(token) { return load().orders.find((o) => o.token === token); }

export function createOrder(draft) {
  const s = load();
  const est = estimate(draft.config);
  const now = new Date().toISOString();
  const order = {
    number: newOrderNumber(), token: newToken(), createdAt: now, updatedAt: now, demo: false,
    productId: draft.config.productId, productName: product(draft.config.productId).name,
    config: draft.config, files: draft.files ?? [], customer: draft.customer, delivery: draft.delivery,
    estimate: est, confirmedTotal: null, quoteNote: '',
    status: 'Submitted', payment: { method: 'online', status: 'Pending', records: [] }, feedback: null,
    stages: freshStages(), message: '', notes: [],
    history: [{ at: now, from: null, to: 'Submitted', by: 'Customer', note: 'Order submitted online' }],
  };
  s.orders.push(order);
  save(s);
  return order;
}

function mutate(number, fn) {
  const s = load();
  const o = s.orders.find((x) => x.number === number);
  if (!o) throw new Error('Order not found');
  fn(o);
  o.updatedAt = new Date().toISOString();
  save(s);
  return o;
}

export function setStatus(number, to, { by = 'Admin', note = '', message } = {}) {
  return mutate(number, (o) => {
    o.history.push({ at: new Date().toISOString(), from: o.status, to, by, note });
    o.status = to;
    if (message !== undefined) o.message = message;
  });
}

export function updateStage(number, stageName, status, { by = 'Admin', note = '' } = {}) {
  return mutate(number, (o) => {
    const idx = o.stages.findIndex((st) => st.name === stageName);
    const st = o.stages[idx];
    if (status === 'Completed' && o.stages.slice(0, idx).some((p) => p.status !== 'Completed')) {
      throw new Error(`Complete the earlier stages before ${stageName}.`);
    }
    if (['In Production', 'Ready for Delivery', 'Dispatched', 'Delivered'].includes(o.status) === false && o.status !== 'Confirmed') {
      throw new Error('Production can only start after the order is confirmed.');
    }
    st.status = status; st.updatedAt = new Date().toISOString(); st.by = by; st.note = note;
    // Derive order status from stages
    const done = (n) => o.stages.find((x) => x.name === n).status === 'Completed';
    let next = o.status;
    if (done('Delivered')) next = 'Delivered';
    else if (done('Dispatch')) next = 'Dispatched';
    else if (done('Ready for Delivery')) next = 'Ready for Delivery';
    else if (o.stages.some((x) => x.status !== 'Pending')) next = 'In Production';
    if (next !== o.status) o.history.push({ at: st.updatedAt, from: o.status, to: next, by, note: `${stageName}: ${status}` });
    o.status = next;
  });
}

export function setQuote(number, totalPaise, note) {
  return mutate(number, (o) => { o.confirmedTotal = totalPaise; o.quoteNote = note; });
}
export function addNote(number, text, by = 'Admin') {
  return mutate(number, (o) => { o.notes.push({ at: new Date().toISOString(), by, text }); });
}
export function recordPayment(number, { amount, method, reference, status = 'Successful', by = 'Admin', verification = 'Manual (admin)' }) {
  return mutate(number, (o) => {
    o.payment.records.push({ at: new Date().toISOString(), amount, method, reference, status, by, verification });
    const paid = o.payment.records.filter((r) => r.status === 'Successful').reduce((s, r) => s + r.amount, 0);
    const due = o.confirmedTotal ?? o.estimate.total;
    o.payment.status = paid >= due ? 'Successful' : paid > 0 ? 'Partially paid' : 'Pending';
  });
}
export function replaceFiles(number, files) {
  return mutate(number, (o) => {
    o.files = files;
    o.history.push({ at: new Date().toISOString(), from: o.status, to: 'Under Review', by: 'Customer', note: 'Corrected artwork uploaded' });
    o.status = 'Under Review';
    o.message = '';
  });
}
// Customer pays the balance online from the tracking page. DEMO: no gateway, no real charge.
// With a real gateway the backend must verify the gateway response before marking the order paid.
export const amountDue = (o) => Math.max(0, orderValue(o) - paidAmount(o));
export const canPayOnline = (o) => PAYABLE_STATUSES.includes(o.status) && (o.confirmedTotal != null || !o.estimate.quoteOnly) && amountDue(o) > 0;
export function payOnline(token) {
  const o = getOrderByToken(token);
  if (!o || !canPayOnline(o)) throw new Error('This order cannot be paid online right now.');
  return recordPayment(o.number, {
    amount: amountDue(o), method: 'Online (UPI / card / net banking)', reference: `PAY-DEMO-${rand(8)}`,
    by: 'Customer', verification: 'Demo gateway (no real charge)',
  });
}

// ---------- ratings and feedback ----------
// One rating per order, given by the customer (via the private tracking token) after delivery.
export const FEEDBACK_TAGS = ['Print quality', 'On-time delivery', 'Value for money', 'Packaging', 'Customer service'];
export const canRate = (o) => o.status === 'Delivered' && !o.feedback;
export function submitFeedback(token, { rating, tags = [], comment = '' }) {
  const o = getOrderByToken(token);
  if (!o) throw new Error('Order not found');
  if (!canRate(o)) throw new Error('Feedback can be given once, after the order is delivered.');
  const r = Number(rating);
  if (!Number.isInteger(r) || r < 1 || r > 5) throw new Error('Choose a rating from 1 to 5 stars.');
  return mutate(o.number, (x) => {
    x.feedback = {
      rating: r, tags: tags.filter((t) => FEEDBACK_TAGS.includes(t)), comment: String(comment).trim().slice(0, 500),
      at: new Date().toISOString(), reply: null,
    };
  });
}
export function replyFeedback(number, text) {
  return mutate(number, (o) => {
    if (!o.feedback) throw new Error('No feedback on this order');
    o.feedback.reply = { text: String(text).trim().slice(0, 500), at: new Date().toISOString() };
  });
}
export const listFeedback = () => listOrders().filter((o) => o.feedback).sort((a, b) => b.feedback.at.localeCompare(a.feedback.at));
export function feedbackSummary() {
  const list = listFeedback();
  const count = list.length;
  const avg = count ? list.reduce((s, o) => s + o.feedback.rating, 0) / count : 0;
  const stars = [5, 4, 3, 2, 1].map((n) => ({ stars: n, count: list.filter((o) => o.feedback.rating === n).length }));
  return { count, avg, stars };
}

export const paidAmount = (o) => o.payment.records.filter((r) => r.status === 'Successful').reduce((s, r) => s + r.amount, 0);
export const orderValue = (o) => o.confirmedTotal ?? o.estimate.total;

// ---------- inventory (optional module, manual updates) ----------
export function listInventory() { return load().inventory; }
export function adjustInventory(id, delta, reason) {
  const s = load();
  const it = s.inventory.find((x) => x.id === id);
  it.quantity = Math.max(0, +(it.quantity + delta).toFixed(2));
  it.updatedAt = new Date().toISOString();
  s.inventoryLog.unshift({ at: it.updatedAt, item: it.name, delta, reason });
  save(s);
  return it;
}
export function inventoryLog() { return load().inventoryLog; }

// ---------- seed data (clearly labelled demo) ----------
function seed() {
  const day = (d, h = 10) => { const t = new Date(); t.setDate(t.getDate() - d); t.setHours(h, 15, 0, 0); return t.toISOString(); };
  const mk = (n, productId, quantity, cfg, customer, status, completedStages, d, paid = false, feedback = null) => {
    const config = { productId, quantity, ...cfg };
    const est = estimate({ ...config, deliveryMethod: customer.delivery });
    const stages = freshStages().map((st, i) => (i < completedStages
      ? { ...st, status: 'Completed', updatedAt: day(d - 1 - i * 0.2), by: 'Admin' }
      : i === completedStages && status === 'In Production' ? { ...st, status: 'In Progress', updatedAt: day(0), by: 'Admin' } : st));
    const o = {
      number: `SP-2026-${n}`, token: `demo${n.toLowerCase()}tok${n.toLowerCase()}`, createdAt: day(d), updatedAt: day(Math.max(0, d - 1)), demo: true,
      productId, productName: product(productId).name, config, files: [{ name: `${productId}-artwork.pdf`, size: 2400000, type: 'application/pdf' }],
      customer: { name: customer.name, phone: customer.phone, email: customer.email },
      delivery: { method: customer.delivery, address: customer.address ?? '', pin: customer.pin ?? '', date: '', notes: '' },
      estimate: est, confirmedTotal: ['Submitted', 'Under Review', 'Modification Requested', 'Rejected'].includes(status) ? null : est.total, quoteNote: '',
      status, payment: { method: 'online', status: paid ? 'Successful' : 'Pending', records: paid ? [{ at: day(d - 1), amount: est.total, method: 'Online (UPI / card / net banking)', reference: `PAY-DEMO-${n}`, status: 'Successful', by: 'Customer', verification: 'Demo gateway (no real charge)' }] : [] },
      feedback: feedback ? { ...feedback, at: day(Math.max(0, d - 9)), reply: feedback.reply ? { text: feedback.reply, at: day(Math.max(0, d - 10)) } : null } : null,
      stages, message: status === 'Modification Requested' ? 'Please add 3 mm bleed on all sides and re-upload the PDF.' : '',
      notes: [], history: [{ at: day(d), from: null, to: 'Submitted', by: 'Customer', note: 'Order submitted online' }],
    };
    if (status === 'Rejected') o.history.push({ at: day(d - 1), from: 'Submitted', to: 'Rejected', by: 'Admin', note: 'Artwork contains copyrighted logos without authorisation.' });
    else if (status !== 'Submitted') o.history.push({ at: day(d - 1), from: 'Submitted', to: status === 'Under Review' || status === 'Modification Requested' ? status : 'Confirmed', by: 'Admin', note: '' });
    return o;
  };
  const vc = { size: '90 × 54 mm', material: 'art-card-300', colour: 'Full Colour', sides: 'Double', method: 'Digital', finishes: ['standard-cutting', 'matte-lamination'] };
  return {
    version: 2,
    orders: [
      mk('7QK2M', 'visiting-card', 500, vc, { name: 'Ananya Rao', phone: '+91 98450 11223', email: 'ananya@example.com', delivery: 'pickup' }, 'In Production', 2, 3),
      mk('3HF9T', 'flyer', 1000, { size: 'A5 (148 × 210 mm)', material: 'gloss-130', colour: 'Full Colour', sides: 'Single', method: 'Offset', finishes: [] }, { name: 'Brew Bros Café', phone: '+91 99000 44556', email: 'hello@brewbros.example', delivery: 'delivery', address: '12 MG Road, Bengaluru', pin: '560001' }, 'Submitted', 0, 0),
      mk('9PL4X', 'banner', 2, { size: '3 × 6 ft', material: 'flex', colour: 'Full Colour', method: 'Digital (large format)', finishes: ['eyelet-punching', 'edge-hemming'] }, { name: 'Sri Lakshmi Textiles', phone: '+91 97411 22334', email: 'sales@slt.example', delivery: 'pickup' }, 'Under Review', 0, 1),
      mk('5TR8C', 'sticker', 500, { size: '50 × 50 mm', material: 'vinyl', colour: 'Full Colour', method: 'Digital', finishes: ['die-cutting'] }, { name: 'Kavya Menon', phone: '+91 90080 77889', email: 'kavya@example.com', delivery: 'delivery', address: '44 Indiranagar 2nd Stage, Bengaluru', pin: '560038' }, 'Modification Requested', 0, 2),
      mk('2WD6V', 'brochure', 250, { size: 'A4 tri-fold', material: 'art-150', colour: 'Full Colour', sides: 'Double', method: 'Offset', finishes: ['tri-folding'] }, { name: 'GreenLeaf Realty', phone: '+91 98860 55667', email: 'ops@greenleaf.example', delivery: 'delivery', address: '7 Whitefield Main Rd, Bengaluru', pin: '560066' }, 'Ready for Delivery', 6, 6, true),
      mk('8MN3B', 'invitation', 100, { size: '5 × 7 in', material: 'pearl-300', colour: 'Full Colour', sides: 'Single', method: 'Digital', finishes: ['envelope-insertion'] }, { name: 'Rahul & Priya', phone: '+91 99860 33445', email: 'rp.wedding@example.com', delivery: 'pickup' }, 'Delivered', 8, 12, true, { rating: 5, tags: ['Print quality', 'On-time delivery'], comment: 'The cards came out beautifully and were ready a day early.', reply: 'Thank you both, and congratulations!' }),
      mk('3PX9L', 'polaroid', 20, { size: 'Classic (3.5 × 4.2 in)', material: 'gloss-photo', colour: 'Full Colour', method: 'Photo print', finishes: ['white-border-finishing'], packaging: ['individual-packaging'] }, { name: 'Meera Iyer', phone: '+91 90190 44321', email: 'meera.iyer@example.com', delivery: 'delivery', address: '18 Jayanagar 4th Block, Bengaluru', pin: '560011' }, 'Delivered', 8, 5, true),
      mk('6BK2D', 'bill-book', 10, { size: 'A5 (148 × 210 mm)', material: 'ncr', colour: 'Black only', method: 'Offset', finishes: ['sequential-numbering', 'perforation'], extras: { copies: 'Duplicate (2 copies)', sets: '50 sets' } }, { name: 'Sharma General Stores', phone: '+91 98801 22110', email: 'sharma.stores@example.com', delivery: 'pickup' }, 'Delivered', 8, 15, true, { rating: 4, tags: ['Value for money'], comment: 'Good quality bill books. Numbering was correct.' }),
      mk('4ZX7R', 'poster', 25, { size: 'A2', material: 'gloss-170', colour: 'Full Colour', method: 'Digital', finishes: ['standard-trimming'] }, { name: 'City Arts Club', phone: '+91 91080 99001', email: 'events@cityarts.example', delivery: 'pickup' }, 'Rejected', 0, 5),
    ],
    inventory: [
      { id: 'a4', name: 'A4 Paper 80 GSM', category: 'Paper', unit: 'reams', quantity: 120, min: 40, updatedAt: day(1) },
      { id: '13x19', name: '13×19 Art Paper 300 GSM', category: 'Paper', unit: 'reams', quantity: 25, min: 30, updatedAt: day(2) },
      { id: 'art-card', name: 'Art Card 350 GSM', category: 'Board', unit: 'packs', quantity: 18, min: 10, updatedAt: day(1) },
      { id: 'vinyl', name: 'Vinyl Sticker Roll', category: 'Media', unit: 'rolls', quantity: 4, min: 3, updatedAt: day(4) },
      { id: 'flex', name: 'Flex 340 GSM', category: 'Media', unit: 'rolls', quantity: 2, min: 3, updatedAt: day(3) },
      { id: 'ink-c', name: 'Cyan Ink', category: 'Ink', unit: '%', quantity: 18, min: 25, updatedAt: day(0) },
      { id: 'ink-m', name: 'Magenta Ink', category: 'Ink', unit: '%', quantity: 52, min: 25, updatedAt: day(0) },
      { id: 'ink-y', name: 'Yellow Ink', category: 'Ink', unit: '%', quantity: 60, min: 25, updatedAt: day(0) },
      { id: 'ink-k', name: 'Black Ink', category: 'Ink', unit: '%', quantity: 70, min: 25, updatedAt: day(0) },
    ],
    inventoryLog: [],
  };
}
