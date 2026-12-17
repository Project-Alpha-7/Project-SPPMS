# Customer Platform

## Landing page
Purpose: explain the service and get customers started on an order.
Sections: brand header and nav · hero with **"Start Your Printing Order"** · product categories · how it
works · supported file formats · contact info · **Track an existing order** · footer with terms and privacy.

## Product catalogue
Starting products: Visiting Card · Brochure · Flyer · Poster · Invitation · Sticker · Banner · Custom Printing.

Added 2026-12-18 at the client's request (options drafted, awaiting client confirmation):
- **Business Books** (Bill Book, Receipt Book, Purchase Order Book, Vouchers): A4/A5/A6/⅓ A4; copies per set (original, duplicate, triplicate); 50 or 100 sets per book; carbon or carbonless (NCR) paper; serial numbering, perforation, hard cover, coloured copy sheets. Sold per book.
- **Registers** (Attendance, Stock): Foolscap/A4/Long; 100–400 pages; Maplitho 70/80 GSM; hard bound, page numbering, index pages.
- **Stationery** (File Cover, Office Pad, ID Card): file covers in Foolscap/A4 board with pocket; pads of 50/100 sheets; PVC ID cards in CR80 size with slot punch, lanyard, holder.
- **Photo Products** (Photo Frame, Polaroids, Photo Album): size-based pricing (4×6 in to 12×18 in), frame/paper types, album pages 20–60 and covers.

Data model: a product can carry `unit` (book, register, pad…), `sizeFactors` and `colourFactors` (price multipliers) and `extras` (extra option groups such as copies per set, each option with a price factor). The chosen extras are stored in `config.extras`.
Each product has a description, an optional sample image, available sizes, materials, finishing options and
a pricing configuration.

## Product configuration

| Field | Example |
| --- | --- |
| Product | Visiting Card |
| Size | 90 × 54 mm |
| Quantity | 500 |
| Material | Art Card |
| GSM | 300 |
| Colour | Full Colour |
| Sides | Single / Double |
| Printing method | Digital / Offset, if applicable |
| Finish | Matte / Gloss / None |
| Additional finishing | Rounded corners, lamination, folding, binding, etc. |

Not every field applies to every product, so the options for each product must be configurable.
Validate required fields.

## Artwork upload (MVP)
- Accept **PDF, JPG, PNG**.
- Enforce a configurable file-size limit.
- Check the extension **and** MIME type on the server.
- Show upload progress and clear errors.
- Store files in private, access-controlled storage, linked to the right order.
- The admin views and downloads files through a protected (short-lived signed) link.
- Allow replacement uploads when a modification is requested.

An uploaded file is **not** automatically print-ready. The admin does the actual pre-press review.
Checks to **not** promise in the MVP: page dimensions, resolution, bleed, colour mode, font embedding,
PDF integrity.

## Price estimate
See [pricing.md](pricing.md). Show it before submission and label it as an **estimate**.

## Delivery and pickup
Capture: name · phone · email (depending on the notification method) · delivery or pickup · address and
PIN code (for delivery) · preferred delivery date (a request, not a promise) · customer notes.

## Payment option
See [payments.md](payments.md).

## Confirmation page
Shows the Order ID, a summary of the order, the estimate and how to track it.

## Tracking and order history
See [qr-and-tracking.md](qr-and-tracking.md).

## UX priorities
Simple step-by-step ordering · clear product cards · easy spec controls · upload feedback · visible
estimate · clear delivery/pickup choice · strong confirmation page · mobile-first tracking.
