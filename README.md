# Khaibar Rubika Store

Mobile-first Arabic/Persian prototype for a Rubika store.

## Current mobile interface
- Black, crimson and silver mobile-app styling.
- Arabic / Persian language toggle.
- Single-account price: **100,000 toman**.
- Wholesale price: **95,000 toman per account**, starting at **5 accounts**.
- Direct quantity buttons for 1, 5 and 10; plus/minus touch controls; editable numeric keypad input (1–99).
- Styled receipt upload card with image preview, filename and file size.
- Customer pages: Home, Store, Order Tracking.
- Admin-only UI: Inventory, Orders, Phrases and Settings behind a first-use PIN setup.
- Admin receipt preview, manual payment approval, stock allocation and two-sided delivery confirmation.
- 50 Arabic/Persian feedback-request messages (requests for genuine customer feedback only).
- Khaibar emblem used as favicon, installable PWA icon and Apple home-screen icon.

## GitHub Pages
The site entry point is `index.html` in the repository root. Deployment is configured through `.github/workflows/deploy-pages.yml`.

## Important prototype limitations
- All app data is currently stored in the browser's localStorage. It is not shared between customers, phones, browsers or the admin. Customer orders made from another phone will not appear in the manager's browser until a real server/database is connected.
- The admin PIN is a front-end access gate only, not server-side authentication. Do not enter real card data, account details, receipts, or passwords into this prototype.
- The receipt image is not proof of payment. Confirm incoming funds independently before approving an order.
- No payment provider, Rubika account integration, or automated login-code forwarding is included.
- Before real transactions, implement server-side authentication and role checks, shared database, private receipt storage, transactional stock reservation, audit logs, payment reconciliation and security review.
- This project is not affiliated with Rubika.
