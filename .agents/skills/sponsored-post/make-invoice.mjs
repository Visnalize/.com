#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const HERE = dirname(fileURLToPath(import.meta.url));
const APP = join(HERE, 'invoice-maker.html');
const STORE_DIR = '/Volumes/DevSSD/Projects/invoices';
const MAIN_ITEM = 'Sponsored post: publish only';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const USAGE = `Make an invoice for a sponsored post order.

  node make-invoice.mjs --client "<name>" --url <post url> [options]

  --client    Client name as saved in the app (exact, or a unique part of it)
  --bill-to   Full "Bill to" text for a new client, lines separated by \\n
  --url       Published post URL; repeat for several posts (one line, qty = count)
  --rate      Price per post; default is this client's last price
  --item      Extra line "description=rate", e.g. "Sponsored post: remove tag=25"
  --date      Invoice date, YYYY-MM-DD; default today
  --ledger    Backup JSON; default ${join(STORE_DIR, 'invoice-maker-backup.json')}
  --out       Folder for the PDF; default ${STORE_DIR}
  --dry-run   Print the invoice and write nothing
  --no-reveal Do not show the PDF in Finder`;

const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

// Payoneer refuses invoice uploads whose file name has more than the number.
export const pdfName = (number) => `Invoice ${number}.pdf`;

export function nextNumber(invoices) {
  const nums = invoices.map(v => v.number).filter(n => /^\d+$/.test(n));
  if (!nums.length) return '0001';
  return String(Math.max(...nums.map(Number)) + 1).padStart(Math.max(...nums.map(n => n.length)), '0');
}

export function findClient(clients, query) {
  const q = query.trim().toLowerCase();
  const exact = clients.filter(c => c.name.toLowerCase() === q);
  if (exact.length === 1) return exact[0];
  const part = clients.filter(c => c.name.toLowerCase().includes(q));
  if (part.length === 1) return part[0];
  if (part.length > 1) throw new Error(`"${query}" matches several clients: ${part.map(c => c.name).join(', ')}`);
  return null;
}

export function lastRate(invoices, customerId, desc) {
  const past = invoices.filter(v => v.customerId === customerId).sort((a, b) => b.date.localeCompare(a.date));
  return past.flatMap(v => v.items).find(it => it.desc === desc)?.rate;
}

export function buildInvoice(ledger, { client, billTo, urls, rate, items = [], date }) {
  let c = findClient(ledger.clients, client);
  let newClient = null;
  if (!c) {
    if (!billTo) throw new Error(`No client matches "${client}". Pass --bill-to to add a new client.`);
    c = newClient = { id: randomUUID(), name: billTo.split('\n')[0].trim(), billTo };
  }
  if (!urls.length) throw new Error('Pass at least one --url.');

  const priced = (desc, given) => {
    const r = given ?? lastRate(ledger.invoices, c.id, desc);
    if (r == null) throw new Error(`No past price for "${desc}" with ${c.name}. Pass the price.`);
    return Number(r);
  };
  const lines = [{ desc: MAIN_ITEM, qty: urls.length, rate: priced(MAIN_ITEM, rate) }];
  for (const it of items) lines.push({ desc: it.desc, qty: 1, rate: priced(it.desc, it.rate) });

  const s = ledger.settings || {};
  const invoice = {
    id: randomUUID(), number: nextNumber(ledger.invoices), date, due: addDays(date, 7),
    from: s.from || '', billTo: c.billTo, shipTo: '', customerId: c.id, currency: s.currency || 'USD',
    items: lines, discount: '', tax: '', shipping: '', paid: '',
    notes: urls.length === 1
      ? `Sponsored post published at: ${urls[0]}`
      : `Sponsored posts published at:\n${urls.map(u => `- ${u}`).join('\n')}`,
    terms: s.terms || '', savedAt: Date.now(),
  };
  return { invoice, client: c, newClient };
}

function writeJson(path, data) {
  writeFileSync(path + '.tmp', JSON.stringify(data, null, 1));
  renameSync(path + '.tmp', path);
}

function printPdf(invoice, logo, pdfPath) {
  if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}. Set CHROME to its path.`);
  const url = pathToFileURL(APP).href + '#invoice=' + encodeURIComponent(JSON.stringify({ invoice, logo }));
  const profile = mkdtempSync(join(tmpdir(), 'invoice-chrome-'));
  try {
    execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profile}`,
      `--print-to-pdf=${pdfPath}`, url], { stdio: 'ignore', timeout: 60000 });
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
}

function main() {
  const { values: a } = parseArgs({
    options: {
      client: { type: 'string' }, 'bill-to': { type: 'string' }, url: { type: 'string', multiple: true, default: [] },
      rate: { type: 'string' }, item: { type: 'string', multiple: true, default: [] }, date: { type: 'string' },
      ledger: { type: 'string' }, out: { type: 'string' }, 'dry-run': { type: 'boolean' }, 'no-reveal': { type: 'boolean' }, help: { type: 'boolean' },
    },
  });
  if (a.help || !a.client) return console.log(USAGE);

  const ledgerPath = resolve(a.ledger || join(STORE_DIR, 'invoice-maker-backup.json'));
  const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'));
  const items = a.item.map(s => {
    const i = s.lastIndexOf('=');
    return i < 0 ? { desc: s } : { desc: s.slice(0, i).trim(), rate: s.slice(i + 1) };
  });
  const { invoice, client, newClient } = buildInvoice(ledger, {
    client: a.client, billTo: a['bill-to']?.replace(/\\n/g, '\n'), urls: a.url, rate: a.rate, items,
    date: a.date || new Date().toISOString().slice(0, 10),
  });
  const total = invoice.items.reduce((t, it) => t + it.qty * it.rate, 0);
  const summary = `Invoice ${invoice.number} · ${client.name}${newClient ? ' (new client)' : ''} · ${invoice.currency} ${total} · due ${invoice.due}`;
  if (a['dry-run']) return console.log(summary + '\n' + JSON.stringify(invoice.items, null, 1));

  const outDir = resolve(a.out || STORE_DIR);
  mkdirSync(outDir, { recursive: true });
  const pdf = join(outDir, pdfName(invoice.number));
  printPdf(invoice, ledger.settings?.logo, pdf);

  if (newClient) ledger.clients.push(newClient);
  ledger.invoices.push(invoice);
  writeJson(ledgerPath, ledger);

  console.log(`${summary}\nPDF:    ${pdf}\nLedger: ${ledgerPath}`);
  if (process.platform === 'darwin' && !a['no-reveal']) execFileSync('open', ['-R', pdf]);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(); } catch (e) { console.error(e.message); process.exit(1); }
}
