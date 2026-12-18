# Ratings & feedback

Added 2026-12-18 at the client's request ("only if possible"). The client may send fuller specifications later.

## What it does (prototype)
- After an order is **Delivered**, the customer can rate it once from their **private tracking link** (`/track.html?t=<token>`):
  1–5 stars (required), optional "what went well" tags (Print quality, On-time delivery, Value for money, Packaging,
  Customer service) and an optional comment (max 500 characters).
- A lookup by order ID alone (public progress view) cannot rate. It asks the customer to open their tracking link.
- Admin **Feedback** page (`/admin/feedback.html`): average rating, count, star breakdown, tag counts, filters by rating
  and product, and a one-time **reply** the customer then sees on their tracking page.
- The admin order page shows the rating for that order.
- Seed orders carry demo feedback, labelled Demo.

## Data
Stored on the order as `feedback = { rating, tags[], comment, at, reply: { text, at } | null }`.
Backend: a `feedback` table (order_id unique, rating 1–5 check, tags, comment, created_at, reply, replied_by, replied_at).

## Rules for the backend
- One feedback per order (unique `order_id`). Only allowed when `order_status = 'Delivered'`.
- The customer proves ownership with the tracking token (or their account); enforce it in RLS / a server function,
  not only in the UI.
- Only admins can write the reply. Comments are shown escaped (never as HTML).

## Not built yet (wait for client specs)
- Showing ratings publicly (product pages, home page testimonials) and any moderation before publishing.
- Editing or deleting a rating, photo uploads, email/SMS requests to rate.
