# Decision Log

Add new decisions at the top. Format: date · decision · why · source.

| Date | Decision | Why | Source |
| --- | --- | --- | --- |
| 2026-12-14 | Visual polish "mix all": keep M3 structure and blue, add ROG-style dark cinematic bands, energy gradient (blue → violet → red), angled accents and premium motion. | User asked for ROG-level polish and chose "mix all" of M3 / ROG / dark-premium. | User, in chat |
| 2026-12-14 | Redesign to **Material Design 3** from the user's updated Stitch export: Google Blue `#0B57D0`, Outfit/Roboto/Roboto Mono, rounded cards, pill buttons. Desktop gets a top app bar (admin too, no sidebar); phones and tablets get a bottom navigation bar. | User updated the UI in Stitch and asked for all pages to follow it. | User, in chat |
| 2026-11-24 | Hosting: **Vercel** static hosting for the Vite build; code in GitHub at `github.com/Project-Alpha-7/Project-SPPMS` (`main` branch, auto-deploy on push). | Free student tier, HTTPS, git integration, default `*.vercel.app` domain for the platform QR. Settles the hosting open question. | User request (chat) |
| 2026-11-24 | Customer side is a **responsive website** (PC, tablet, phone), not a mobile-app layout. Professional shared header and footer. Admin reachable at `/admin/` and linked from the footer. | User request | User, in chat |
| 2026-11-24 | Frontend built as a Vite multi-page site with vanilla JS modules and Tailwind (CDN), reusing the Stitch tokens. No React yet. | Fastest way to a working, responsive prototype on top of the Stitch HTML/Tailwind output. Moving to React is optional (see open questions). | Implementation choice |
| 2026-11-24 | Browser-only demo data layer (`src/js/store.js`) until the backend exists. Seed orders labelled demo, demo pricing rates, demo admin sign-in. | Makes the full lifecycle demonstrable now. It is designed to be swapped for Supabase calls. | Blueprint §11 rule 14 (label demo data) |
| 2026-11-24 | Order IDs look like `SP-YYYY-XXXXX` (random, unambiguous characters). Tracking links use a separate random 24-character token. | Unique and not sequential. The token is unguessable. | Blueprint §7.3, §11 |
| 2026-11-24 | Blueprint v2 is the source of truth over the PDF v1 | v2 is the later, revised scope (customer online ordering) | Blueprint §3.3 note |
| 2026-11-24 | Machine monitoring is an optional demo panel only, labelled as demo data | v2 puts real sensor data out of scope and forbids presenting simulated values as real | Blueprint §3.3, §11 rule 14 |
| 2026-11-24 | Use v2's production stages (Pre-Press … Delivered). v1's Design/Plate Making/Lamination/Cutting are folded into them. | One consistent stage model | See source-reconciliation |
| 2026-11-24 | Tracking URLs use unguessable tokens, not sequential Job IDs | Tracking security | Blueprint §7.3 |
| 2026-11-24 | Frontend tooling: Vite (already in repo). The recommended stack is React + Supabase (Option A). | Least custom backend for a short project | Blueprint §9.2; **stack not yet formally confirmed** |
| 2026-12-17 | Add Netlify as a hosting option next to Vercel (`netlify.toml`: `npm run build`, publish `dist`, Node 22) | Static Vite site deploys the same on both | Either host works until the backend is added |
| 2026-12-18 | Add 12 client-requested products (business books, registers, file covers, office pads, ID cards, photo frames, polaroids, albums) with drafted print options and demo rates | Client request; options follow common Indian print-shop practice until the client confirms | Open questions list the confirmations needed |
| 2026-12-18 | Brand renamed INKORA → **PRINEX** | Client request | Logo file renamed to `prinex.png`; demo emails use prinex.example |
| 2026-12-18 | **Online payment only.** Pay at pickup, cash and manual advance removed. Customer pays from the tracking link after the press confirms the price | Client request | No gateway yet, so payments are demo (no real charge). See 03-features/payments.md |
| 2026-12-18 | Client's finishing operations (per product), common packaging options and preset quantities adopted, plus custom quantity (1–1,00,000) | Client request | Lists in `src/js/finishing.js`; prices remain demo rates |
| 2026-12-18 | Vouchers are ordered and priced per voucher (client quantities 100–5,000), not per book | The client's quantity list only makes sense per piece | Confirm with client |
| 2026-12-18 | Ratings & feedback: one rating per delivered order via the private tracking link, admin replies | Client request (basic version; full specs may follow) | See 03-features/ratings-feedback.md |
