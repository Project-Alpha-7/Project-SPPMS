# Open Questions (Stage 1: confirm before building)

These need answers from the printing press or the mentor. Move each answer into
[decision-log.md](decision-log.md) once settled.

## Requirements (Blueprint Stage 1)
- [ ] Final product list. Client added 12 products on 2026-12-18 (Bill Book, Receipt Book, Purchase Order Book, Attendance Register, Stock Register, Vouchers, File Cover, Office Pad, ID Card, Photo Frame, Polaroids, Photo Album); Visiting Card was already in. Do the original 7 (Flyer, Brochure, Poster, Invitation, Sticker, Banner, Custom) stay?
- [ ] Client to confirm the print options drafted for the new products (sizes, copies per set, sets/pages/sheets per book, papers, finishes). They follow common Indian print-shop practice, not the client's own spec.
- [ ] "Vouchers": office voucher books (cash/payment/debit/credit, as built) or gift/discount vouchers? Now priced per voucher (client quantities 100–5,000).
- [ ] Which payment gateway (Razorpay, PhonePe, Paytm, Cashfree…) and does the press have merchant approval? Needed to make online-only payment real.
- [ ] Must customers pay before production starts, or can production start while payment is pending?
- [ ] Ratings: should ratings be shown publicly (product pages / home page), and moderated first? Client to send specifications.
- [ ] Prices for each finishing and packaging option (currently demo rates).
- [ ] Which configuration fields apply to each product, and what are the allowed values? (Prototype values in `src/js/store.js` `PRODUCTS` are placeholders.)
- [ ] Confirm the order statuses and production stages, or whether the press uses different names.
- [ ] Customer/admin/staff permissions. Is the production staff role in the MVP?
- [ ] **How does the press actually calculate prices?** The prototype uses clearly labelled **demo rates**, 18% GST and a ₹80 delivery charge. Replace them with the press's rules.
- [ ] Payment mode: pay at pickup, manual, advance or a sandbox gateway? (Prototype offers all three. Online is "demo mode".)
- [ ] Is guest ordering allowed, or are customer accounts required? (Prototype: guest checkout. "My orders" lists orders from this browser.)
- [ ] Notification method: in-app only, or email too? (Prototype requires email at checkout.)
- [x] Max artwork file size. 25 MB used in the prototype. Confirm with the press.
- [x] Currency: INR, stored in paise.

## Press details (placeholders in `SITE`, `src/js/layout.js`)
- [ ] Real phone, email, address, opening hours
- [ ] Real privacy notice and terms (`legal.html` holds draft placeholder text)

## Technical
- [ ] Confirm the backend: Supabase (auth, Postgres, storage, realtime) to replace `src/js/store.js`?
- [ ] Keep vanilla JS multi-page, or move the frontend to React? The current build works without React.
- [x] Hosting provider, which decides the default domain used for the platform QR (admin dashboard generates it from the current URL). **Settled 2026-11-24: Vercel** (see decision-log). Regenerate the QR after the first deploy.
- [ ] Are the inventory module and any machine demo panel in the MVP? (Inventory is built with manual updates. No machine panel.)

## Design
- [x] Visual identity: **Material Design 3** (Stitch export v3, 2026-12-14): Google Blue, Outfit/Roboto/Roboto Mono, pill shapes. Implemented site-wide with light/dark themes. (Replaced the earlier CMYK editorial look.)
- [ ] Brand name shown to customers: SPPMS or PrintFlow? (Site uses PrintFlow / PrintFlow OS.)
- [ ] A real logo. The current one is a stand-in (see 05-design/design-system.md).
- [x] Missing Stitch screens generated (10 on 2026-11-24) and imported as references.
