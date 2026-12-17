# Khaibar Rubika Store

Mobile-first Arabic/Persian prototype for a Rubika store.

## Current mobile interface
- Black, crimson and silver mobile-app styling.
- Arabic / Persian language toggle.
- Single-account price: **100,000 toman**.
- Wholesale price: **95,000 toman per account**, starting at **5 accounts**.
- Quantity picker uses direct plus/minus controls, numeric input (1–99), and quick choices (1, 5, 10).
- Redesigned receipt uploader with image preview, filename, file size, change and remove controls.
- Customer pages: Home, Store, Order Tracking.
- Admin-only UI: Inventory, Orders, Phrases and Settings behind a first-use PIN setup.
- Admin receipt preview, manual payment approval, stock allocation and two-sided delivery confirmation.
- Message library: 500 bilingual Arabic/Persian pairs (1,000 language-specific messages), split between review requests and a respectful follow-up reminder category.
- Messages ask for genuine customer feedback; no fabricated review is posted as if written by a buyer.
- Khaibar emblem used as favicon, installable PWA icon and Apple home-screen icon.

## GitHub Pages
The site entry point is `index.html` in the repository root. Deployment is configured through `.github/workflows/deploy-pages.yml`.

## Important prototype limitations
- All app data is currently stored in the browser's localStorage. It is not shared between customers, phones, browsers or the admin.
- The admin PIN is a front-end access gate only, not server-side authentication. Do not enter real card data, account details, receipts, or passwords into this prototype.
- The receipt image is not proof of payment. Confirm incoming funds independently before approving an order.
- No payment provider, Rubika account integration, or automated login-code forwarding is included.
- The 3-minute follow-up phrase category is a ready-to-use message library, not a background auto-send service. Reliable scheduled sending requires a backend, order timestamps, a messaging integration and customer consent. If no customer review is submitted, the store may send a reminder but must not publish a fabricated customer testimonial.
- Before real transactions, implement server-side authentication and role checks, shared database, private receipt storage, transactional stock reservation, audit logs, payment reconciliation and security review.
- This project is not affiliated with Rubika.
