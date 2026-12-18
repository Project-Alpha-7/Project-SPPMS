// Client's finishing operations, packaging options and quantity lists (received 2026-12-18).
// Kept apart from the product definitions in store.js so they are easy to check against the client's list.
// Prices are DEMO RATES in paise: [label, perUnit, flat]. perUnit is per piece/book/register...; flat is once per order.
// A 0 price means "included / priced by the press".

const ops = (list) => list.map(([label, perUnit = 0, flat = 0]) => ({
  id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), label, perUnit, flat,
}));

const businessBook = (order) => ops(order.map((k) => ({
  'Perforation': ['Perforation', 600],
  'Sequential Numbering': ['Sequential Numbering', 1200],
  'Padding': ['Padding', 500],
  'Binding': ['Binding', 1500],
  'Back-Board Attachment': ['Back-Board Attachment', 800],
  'Cover Attachment': ['Cover Attachment', 1500],
  'NCR Sheet Assembly': ['NCR Sheet Assembly', 1000],
  'Stapling': ['Stapling', 300],
}[k])));

export const FINISHING = {
  'visiting-card': ops([
    ['Standard Cutting'], ['Custom Shape Die Cutting', 60, 30000], ['Corner Rounding', 40], ['Matte Lamination', 60],
    ['Gloss Lamination', 60], ['Soft-Touch Lamination', 120], ['Spot UV Coating', 90, 30000], ['Gold Foil Stamping', 150, 40000],
    ['Silver Foil Stamping', 150, 40000], ['Embossing', 120, 50000], ['Debossing', 120, 50000],
  ]),
  flyer: ops([
    ['Standard Trimming'], ['Custom Size Cutting', 30, 20000], ['Half Folding', 40], ['Tri-Folding', 60], ['Z-Folding', 60],
    ['Perforation', 50, 15000], ['Matte Lamination', 150], ['Gloss Lamination', 150], ['UV Coating', 120],
  ]),
  brochure: ops([
    ['Half Folding', 100], ['Tri-Folding', 150], ['Z-Folding', 150], ['Gate Folding', 200], ['Accordion Folding', 250],
    ['Double Parallel Folding', 220], ['Creasing', 80], ['Matte Lamination', 400], ['Gloss Lamination', 400],
    ['Spot UV Coating', 300, 30000], ['Die Cutting', 300, 50000],
  ]),
  poster: ops([
    ['Standard Trimming'], ['Custom Size Cutting', 500], ['Matte Lamination', 900], ['Gloss Lamination', 900], ['UV Coating', 700],
    ['Foam Board Mounting', 6000], ['Eyelet Punching', 1000],
  ]),
  invitation: ops([
    ['Creasing', 200], ['Half Folding', 300], ['Gate Folding', 500], ['Die Cutting', 800, 50000], ['Corner Rounding', 150],
    ['Gold Foil Stamping', 1800, 50000], ['Silver Foil Stamping', 1800, 50000], ['Embossing', 1500, 60000], ['Debossing', 1500, 60000],
    ['Matte Lamination', 600], ['Gloss Lamination', 600], ['Envelope Insertion', 900],
  ]),
  sticker: ops([
    ['Kiss Cutting', 100], ['Die Cutting', 200, 30000], ['Sheet Cutting', 50], ['Roll Cutting', 150, 20000],
    ['Custom Shape Cutting', 250, 30000], ['Matte Lamination', 150], ['Gloss Lamination', 150], ['Transparent Lamination', 180],
    ['UV Coating', 120], ['Individual Sticker Separation', 100],
  ]),
  banner: ops([
    ['Edge Hemming', 8000], ['Eyelet Punching', 5000], ['Grommet Fitting', 8000], ['Rope Attachment', 6000],
    ['Pole Pocket Making', 10000], ['Reinforced Edges', 12000], ['Custom Trimming', 3000], ['Heat Welding', 15000],
  ]),
  // Custom jobs are quoted by the press, so their finishing carries no demo price.
  custom: ops([
    ['Standard Cutting'], ['Custom Shape Die Cutting'], ['Matte Lamination'], ['Gloss Lamination'], ['Folding'], ['Binding'],
    ['Creasing'], ['Embossing'], ['Debossing'], ['Foil Stamping'], ['Perforation'], ['Special Finishing'],
  ]),
  'bill-book': businessBook(['Perforation', 'Sequential Numbering', 'Padding', 'Binding', 'Back-Board Attachment', 'Cover Attachment', 'NCR Sheet Assembly', 'Stapling']),
  'receipt-book': businessBook(['Perforation', 'Sequential Numbering', 'Padding', 'Binding', 'Back-Board Attachment', 'Cover Attachment', 'NCR Sheet Assembly', 'Stapling']),
  'purchase-order-book': businessBook(['Sequential Numbering', 'Perforation', 'Padding', 'Binding', 'Cover Attachment', 'Back-Board Attachment', 'NCR Sheet Assembly', 'Stapling']),
  'attendance-register': ops([
    ['Wire-O Binding', 6000], ['Spiral Binding', 4000], ['Perfect Binding', 5000], ['Case Binding', 9000],
    ['Hard Cover Attachment', 6000], ['Corner Rounding', 1000], ['Ribbon Bookmark', 1500], ['Elastic Closure', 2000],
  ]),
  'stock-register': ops([
    ['Spiral Binding', 4000], ['Wire-O Binding', 6000], ['Perfect Binding', 5000], ['Case Binding', 9000],
    ['Hard Cover Binding', 6000], ['Section Dividers', 3000], ['Corner Rounding', 1000], ['Ribbon Bookmark', 1500], ['Elastic Closure', 2000],
  ]),
  voucher: ops([
    ['Perforation', 20], ['Sequential Numbering', 30], ['Padding', 10], ['NCR Sheet Assembly', 30], ['Cutting', 5],
    ['Stapling', 5], ['Back-Board Attachment', 15],
  ]),
  'file-cover': ops([
    ['Die Cutting', 300, 40000], ['Creasing', 100], ['Folding', 100], ['Pasting / Gluing', 200], ['Pocket Pasting', 400],
    ['Matte Lamination', 500], ['Gloss Lamination', 500], ['Spot UV Coating', 400, 30000], ['Foil Stamping', 600, 40000],
    ['Embossing', 600, 50000], ['Button / String Attachment', 800],
  ]),
  'office-pad': ops([
    ['Padding', 500], ['Top Gluing', 400], ['Side Gluing', 400], ['Back-Board Attachment', 800], ['Cover Attachment', 1500],
    ['Perforation', 600], ['Corner Rounding', 500],
  ]),
  'id-card': ops([
    ['Matte Finish', 200], ['Gloss Finish', 200], ['Rounded Corner Cutting', 100], ['Hole Punching', 100], ['Slot Punching', 200],
    ['Protective Overlay', 800], ['Lanyard Attachment', 3500], ['Card Holder Attachment', 1000],
  ]),
  'photo-frame': ops([
    ['Photo Trimming'], ['Mounting', 4000], ['Matte Lamination', 2000], ['Gloss Lamination', 2000], ['Acrylic Cover Fitting', 6000],
    ['Glass Cover Fitting', 5000], ['Frame Assembly'], ['Wall Hook Attachment', 1000], ['Stand Attachment', 2000],
  ]),
  polaroid: ops([
    ['Custom Shape Cutting', 300], ['White Border Finishing'], ['Matte Finish', 100], ['Gloss Finish', 100], ['Lamination', 300],
    ['Rounded Corner Cutting', 100], ['Individual Packaging', 500],
  ]),
  'photo-album': ops([
    ['Photo Mounting', 30000], ['Page Trimming'], ['Perfect Binding', 40000], ['Lay-Flat Binding', 120000], ['Spiral Binding', 20000],
    ['Hard Cover Binding', 60000], ['Cover Lamination', 20000], ['Embossing', 40000], ['Foil Stamping', 40000],
    ['Protective Sheet Insertion', 15000],
  ]),
};

// Common packaging options, offered on every product.
export const PACKAGING = ops([
  ['Individual Packaging', 200], ['Transparent Sleeve Packing', 300], ['Shrink Wrapping', 50, 5000],
  ['Bundle Packing', 0, 3000], ['Carton Packing', 0, 15000], ['Protective Packaging', 100, 10000],
]);

// Preset quantities. Every product also accepts a custom quantity.
export const QUANTITIES = {
  'visiting-card': [100, 200, 250, 500, 1000, 2000, 5000],
  flyer: [100, 250, 500, 1000, 2000, 5000, 10000],
  brochure: [100, 250, 500, 1000, 2000, 5000],
  poster: [1, 5, 10, 25, 50, 100, 250, 500],
  invitation: [25, 50, 100, 150, 200, 250, 500, 1000],
  sticker: [50, 100, 250, 500, 1000, 2000, 5000],
  banner: [1, 2, 5, 10, 20, 25, 50, 100],
  custom: [1, 10, 25, 50, 100, 250, 500, 1000],
  'bill-book': [1, 5, 10, 25, 50, 100],
  'receipt-book': [1, 5, 10, 25, 50, 100],
  'purchase-order-book': [1, 5, 10, 25, 50, 100],
  'attendance-register': [1, 5, 10, 25, 50],
  'stock-register': [1, 5, 10, 25, 50],
  voucher: [100, 250, 500, 1000, 2000, 5000],
  'file-cover': [25, 50, 100, 250, 500, 1000],
  'office-pad': [10, 25, 50, 100, 250, 500],
  'id-card': [1, 5, 10, 25, 50, 100, 250, 500],
  'photo-frame': [1, 2, 5, 10, 25, 50],
  polaroid: [10, 20, 25, 50, 100, 200, 500],
  'photo-album': [1, 2, 5, 10, 25, 50],
};
export const MAX_CUSTOM_QTY = 100000;
