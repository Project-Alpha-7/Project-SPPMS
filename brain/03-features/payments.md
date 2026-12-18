# Payments

Keep payment scope tight for the student MVP.

## Mode (client decision, 2026-12-18): online payment only
- Customers pay **online only** (UPI, card, net banking). Pay at pickup, cash and manual advance payment are removed.
- Checkout takes no payment. The customer pays after the press reviews the artwork and confirms the price: a
  **Pay now** button appears on the customer's private tracking link once the order is Confirmed (or later) and a
  balance is due.
- **No gateway is connected yet.** In the prototype Pay now records a **demo** payment (no real charge), labelled
  "Demo gateway (no real charge)". Don't claim real online payment is enabled.
- Admins can still record an online payment made outside the site (for example a direct UPI transfer) from the order
  page. It is marked as manually verified.

## When a real gateway is added
- Use the provider's test/sandbox environment first.
- **Never** store card numbers, CVV or banking credentials.
- Verify the payment result on the **backend** through a trusted gateway response or webhook.
- A browser redirect to a success page **does not** mark an order paid.
- Store the transaction reference, amount, currency and status.
- Handle the pending, successful, failed and refunded states.
- Duplicate webhook events must not create duplicate records (idempotency).

## Rules
- Payment status is independent of order and production status.
- A payment counts as successful only after trusted server-side verification or authorised manual confirmation.
- Payment state changes get an audit record.
