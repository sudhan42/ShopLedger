# ShopLedger

## Stack

- Node.js with CommonJS modules, Express 4, and `body-parser` for JSON requests.
- Express serves the plain HTML, CSS, and JavaScript in `public/`.
- Products, orders, customers, settlements, and audit entries are stored in `data/db.json`.

## Module map

- `routes/customers.js` lists Khata accounts and records settlements.
- `routes/orders.js` lists, retrieves, places, and cancels orders.
- `routes/products.js` serves the product catalog and active coupons.
- `routes/reports.js` serves the dashboard, GST reconciliation, pricing previews, and data export.
- `lib/coupons.js` normalizes coupon codes, checks eligibility, and computes discounts.
- `lib/dates.js` handles date formatting and fiscal-year lookup.
- `lib/inventory.js` looks up products, checks availability, updates stock and reservations, and summarizes inventory.
- `lib/invoice.js` recomputes invoice figures and renders printable HTML.
- `lib/ledger.js` manages Khata balances, credit limits, and settlements.
- `lib/orders.js` creates, retrieves, filters, and cancels order records.
- `lib/pricing.js` computes checkout totals, allocating discounts across lines before applying GST.
- `lib/reports.js` builds dashboard summaries and compares stored order figures with invoice calculations.
- `lib/store.js` reads and writes the JSON data file and maintains the audit log.
- `lib/tax.js` resolves item GST rates and splits GST into CGST and SGST.

## Commands

- Start the app with `npm start` from the repository root.
- Run tests with `node --test`. The repository currently has no test files, and `npm test` is a placeholder.

## Rules

1. Write characterization tests before changing behavior.
2. Change only the module or modules the ticket is about.
3. Tests must use in-memory data and must never read or write `data/db.json`.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket

The invoice total and GST breakdown do not match what the customer was billed.

Allowed files: `lib/invoice.js` (`lib/tax.js` only if truly needed).
