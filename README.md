# Khaibar Rubika Store

Mobile-first Arabic/Persian prototype for a Rubika store workflow.

## Included
- Mobile-first black, crimson, and silver interface.
- Arabic / Persian language toggle.
- Single-account price: **100,000 toman**.
- Wholesale price: **95,000 toman per account** (default threshold: 5 accounts; adjustable in settings).
- Inventory records, order creation, 8-digit tracking code, receipt attachment, manual payment review, and buyer/seller delivery confirmations.
- Local backup export and basic PWA manifest/service worker.

## Publish with GitHub Pages
The site entry point is `index.html` in the repository root. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub will show the published URL in that section.

## Important limitations
This is a front-end prototype. Inventory, orders, receipt images, and settings are stored in the current browser using local storage. They are **not shared between customers or devices**. There is no hosted database, payment gateway verification, or Rubika integration yet. A receipt image is not proof of payment; verify incoming funds with your bank before approving an order.

The app deliberately does not collect, extract, store, or forward passwords, one-time login codes, or recovery codes. Account handoff must use an authorized and secure process.

Do not use this prototype for real transactions until admin authentication, server-side inventory reservation, private receipt storage, audit logs, payment reconciliation, and security review are implemented. The project is not affiliated with Rubika.
