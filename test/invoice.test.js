const assert = require('node:assert/strict');
const test = require('node:test');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

test('invoice matches checkout for mixed GST slabs and a capped pre-tax coupon', () => {
  const items = [
    { id: 1, name: 'Rice', hsn: '1006', price: 1000, qty: 2 },
    { id: 2, name: 'Ghee', hsn: '0405', price: 1000, qty: 1 }
  ];
  const coupon = 'SAVE10';
  const billed = pricing.computeTotals(items, coupon);
  const { subtotal, discount, tax, total } = billed;
  const order = { id: 1, items, coupon, subtotal, discount, tax, total };

  const figures = invoice.computeInvoiceFigures(order);
  const { rows, ...totals } = figures;
  assert.deepEqual(totals, {
    subtotal: 3000, discount: 150, tax: 209, cgst: 104.5, sgst: 104.5, total: 3059
  });
  assert.deepEqual(rows.map(({ gstPercent, lineTax }) => [gstPercent, lineTax]), [
    [5, 95],
    [12, 114]
  ]);
  assert.equal(figures.total, billed.total);
  const html = invoice.render(order);
  assert.match(html, /<td class="r">5%<\/td><td class="r">₹95\.00<\/td>/);
  assert.match(html, /<td class="r">12%<\/td><td class="r">₹114\.00<\/td>/);
  assert.match(html, /Invoice Total<\/td><td class="r">₹3059\.00<\/td>/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
