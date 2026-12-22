import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildInvoice, findClient, nextNumber, pdfName } from './make-invoice.mjs';

const ledger = () => ({
  settings: { from: 'Visnalize', currency: 'USD', terms: '' },
  clients: [
    { id: 'a', name: 'Seo Orbit', billTo: 'Seo Orbit\nmail@a' },
    { id: 'b', name: 'LEARN SEO CLUB LTD', billTo: 'LEARN SEO CLUB LTD' },
  ],
  invoices: [
    { number: '0009', date: '2026-01-01', customerId: 'a', items: [{ desc: 'Sponsored post: publish only', qty: 1, rate: 40 }] },
    { number: '0010', date: '2026-02-01', customerId: 'a', items: [{ desc: 'Sponsored post: publish only', qty: 1, rate: 25 }, { desc: 'Sponsored post: remove tag', qty: 1, rate: 25 }] },
    { number: '0011', date: '2026-03-01', customerId: 'b', items: [{ desc: 'Sponsored post: publish only', qty: 1, rate: 30 }] },
  ],
});

test('next number keeps the padding', () => {
  assert.equal(nextNumber(ledger().invoices), '0012');
  assert.equal(nextNumber([]), '0001');
});

test('client match is exact first, then a unique part', () => {
  const { clients } = ledger();
  assert.equal(findClient(clients, 'seo orbit').id, 'a');
  assert.equal(findClient(clients, 'learn').id, 'b');
  assert.throws(() => findClient(clients, 'seo'), /several clients/);
  assert.equal(findClient(clients, 'nobody'), null);
});

test('uses the client\'s latest price and lists several posts', () => {
  const { invoice } = buildInvoice(ledger(), {
    client: 'Seo Orbit', urls: ['https://x/1', 'https://x/2'], items: [{ desc: 'Sponsored post: remove tag' }], date: '2026-12-11',
  });
  assert.deepEqual(invoice.items.map(it => [it.qty, it.rate]), [[2, 25], [1, 25]]);
  assert.equal(invoice.due, '2026-12-18');
  assert.equal(invoice.customerId, 'a');
  assert.match(invoice.notes, /- https:\/\/x\/2$/);
});

test('a new client needs a bill-to and a price', () => {
  const opts = { client: 'New Co', urls: ['https://x/1'], date: '2026-12-11' };
  assert.throws(() => buildInvoice(ledger(), opts), /--bill-to/);
  assert.throws(() => buildInvoice(ledger(), { ...opts, billTo: 'New Co\nStreet' }), /No past price/);
  const { invoice, newClient } = buildInvoice(ledger(), { ...opts, billTo: 'New Co\nStreet', rate: '50' });
  assert.equal(newClient.name, 'New Co');
  assert.equal(invoice.items[0].rate, 50);
  assert.equal(invoice.notes, 'Sponsored post published at: https://x/1');
});

test('PDF name is only the invoice number', () => {
  assert.equal(pdfName('0058'), 'Invoice 0058.pdf');
});
