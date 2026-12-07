import 'dotenv/config';
import express from 'express';
import { neon } from '@neondatabase/serverless';

import nodemailer from 'nodemailer';

function formatEur(n){ return Number(n).toFixed(2).replace('.', ',') + ' €'; }
async function sendOrderConfirmation(order){
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if(!host || !user || !pass){ console.warn('[mail] SMTP not configured, skipping', order.reference); return; }
  const transporter = nodemailer.createTransport({ host, port: Number(process.env.SMTP_PORT||465), secure: String(process.env.SMTP_PORT||'465')==='465', auth:{user, pass} });
  const from = process.env.MAIL_FROM || `Brennholz Schneble GmbH <${user}>`;
  const itemsText = order.items.map(it=>`- ${it.name} (${it.length}) x${it.quantity} — ${formatEur(it.unitPriceEur*it.quantity)}`).join('\n');
  const text = `Bonjour ${order.customer.fullName},\n\nNous avons bien reçu votre commande ${order.reference}.\n\nRécapitulatif :\n${itemsText}\n\nSous-total : ${formatEur(order.subtotalEur)}\nLivraison : ${order.shippingEur===0?'Offerte':formatEur(order.shippingEur)}\nTotal à régler : ${formatEur(order.totalEur)}\n\nVirement bancaire (SEPA) :\nBénéficiaire : Brennholz Schneble GmbH\nIBAN : ${process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __'}\nBIC : ${process.env.BANK_BIC || '___________'}\nBanque : ${process.env.BANK_NAME || '[Nom de la banque]'}\nRéférence de virement (obligatoire) : ${order.reference}\nMontant : ${formatEur(order.totalEur)}\n\nAdresse de livraison :\n${order.customer.fullName}\n${order.customer.address}\n${order.customer.postalCode} ${order.customer.city}\n\nVotre commande sera préparée après réception du virement.\n\nCordialement,\nBrennholz Schneble GmbH\nkontakt@brennholz-schneblegmbh.com`;
  await transporter.sendMail({ from, to: order.customer.email, subject: `Confirmation de commande ${order.reference} - Brennholz Schneble GmbH`, text });
}

const app = express();
app.use(express.json());

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL manquant');
  return neon(url);
}

let initialized = false;
async function ensureSchema() {
  if (initialized) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      reference TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      status TEXT NOT NULL DEFAULT 'EN_ATTENTE_VIREMENT',
      payment_method TEXT NOT NULL DEFAULT 'SEPA_IBAN',
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      address TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      city TEXT NOT NULL,
      delivery_slot TEXT NOT NULL DEFAULT 'indifferent',
      delivery_access TEXT NOT NULL DEFAULT 'hayon_transpalette',
      delivery_notes TEXT NOT NULL DEFAULT '',
      delivery_zone TEXT,
      delivery_delay TEXT,
      subtotal_eur NUMERIC(10,2) NOT NULL,
      shipping_eur NUMERIC(10,2) NOT NULL,
      total_eur NUMERIC(10,2) NOT NULL,
      items JSONB NOT NULL
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS orders_email_idx ON orders (lower(customer_email), created_at DESC)`;
  initialized = true;
}

const FREE_SHIPPING_THRESHOLD_EUR = 350;
function shippingForPostal(postalCode) {
  const cleaned = String(postalCode || '').replace(/\s+/g, '');
  if (!/^\d{5}$/.test(cleaned)) return { valid: false, zone: '', delay: '', shippingEur: 39 };
  const dept = cleaned.slice(0, 2);
  if (['21', '71', '58', '89', '25', '39', '70', '90'].includes(dept)) return { valid: true, zone: 'Bourgogne-Franche-Comté (Départements proches)', delay: '24 à 48h ouvrées', shippingEur: 29 };
  if (['75', '77', '78', '91', '92', '93', '94', '95', '69', '01', '42', '38', '67', '68', '45', '10', '51'].includes(dept)) return { valid: true, zone: 'Axe Est / Île-de-France / Rhône-Alpes', delay: '48 à 72h ouvrées', shippingEur: 39 };
  if (dept === '20') return { valid: true, zone: 'Corse (Acheminement maritime)', delay: '5 à 7 jours ouvrés', shippingEur: 89 };
  return { valid: true, zone: `France métropolitaine (Département ${dept})`, delay: '72 à 96h ouvrées', shippingEur: 59 };
}
function isValidCustomer(c) {
  return c && typeof c.fullName === 'string' && c.fullName.trim()
    && typeof c.email === 'string' && /.+@.+\..+/.test(c.email)
    && typeof c.phone === 'string' && c.phone.trim()
    && typeof c.address === 'string' && c.address.trim()
    && typeof c.postalCode === 'string' && /^\d{5}$/.test(c.postalCode.trim())
    && typeof c.city === 'string' && c.city.trim();
}
function normalizeItems(items) {
  if (!Array.isArray(items) || items.length === 0) return null;
  const out = [];
  for (const it of items) {
    const quantity = Number(it.quantity);
    const unitPriceEur = Number(it.unitPriceEur);
    if (!it || typeof it.name !== 'string' || typeof it.key !== 'string') return null;
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) return null;
    if (!Number.isFinite(unitPriceEur) || unitPriceEur < 0 || unitPriceEur > 100000) return null;
    out.push({ key: String(it.key), productId: String(it.productId || ''), name: String(it.name), speciesLabel: String(it.speciesLabel || ''), unitLabel: String(it.unitLabel || ''), length: String(it.length || ''), unitPriceEur: Math.round(unitPriceEur * 100) / 100, quantity: Math.round(quantity), image: String(it.image || '') });
  }
  return out;
}
function makeReference() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BS-${year}-${rand}`;
}
function rowToOrder(r) {
  return {
    reference: r.reference,
    createdAtIso: new Date(r.created_at).toISOString(),
    status: r.status,
    paymentMethod: r.payment_method,
    customer: { fullName: r.customer_name, email: r.customer_email, phone: r.customer_phone, address: r.address, postalCode: r.postal_code, city: r.city, deliverySlot: r.delivery_slot, deliveryAccess: r.delivery_access, deliveryNotes: r.delivery_notes || '' },
    deliveryZone: r.delivery_zone || undefined,
    deliveryDelay: r.delivery_delay || undefined,
    subtotalEur: Number(r.subtotal_eur),
    shippingEur: Number(r.shipping_eur),
    totalEur: Number(r.total_eur),
    items: r.items,
  };
}

app.get('/api/orders', async (req, res) => {
  try {
    await ensureSchema();
    const sql = getSql();
    const reference = String(req.query.reference || '').trim().toUpperCase();
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!reference || !email) return res.status(400).json({ error: 'reference et email requis' });
    const rows = await sql`SELECT reference, created_at, status, payment_method, customer_name, customer_email, customer_phone, address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items FROM orders WHERE reference = ${reference} AND lower(customer_email) = ${email} LIMIT 1`;
    if (!rows.length) return res.status(404).json({ error: 'Commande introuvable' });
    return res.json({ order: rowToOrder(rows[0]) });
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur lors du traitement de la commande' }); }
});

app.post('/api/orders', async (req, res) => {
  try {
    await ensureSchema();
    const sql = getSql();
    const customer = req.body?.customer;
    const items = normalizeItems(req.body?.items);
    if (!isValidCustomer(customer)) return res.status(400).json({ error: 'Coordonnées de livraison invalides' });
    if (!items) return res.status(400).json({ error: 'Panier invalide' });
    const subtotalEur = Math.round(items.reduce((s, it) => s + it.unitPriceEur * it.quantity, 0) * 100) / 100;
    const quote = shippingForPostal(customer.postalCode);
    const shippingEur = subtotalEur >= FREE_SHIPPING_THRESHOLD_EUR ? 0 : quote.shippingEur;
    const totalEur = Math.round((subtotalEur + shippingEur) * 100) / 100;
    let reference = makeReference();
    for (let i = 0; i < 5; i++) {
      const exists = await sql`SELECT 1 FROM orders WHERE reference = ${reference} LIMIT 1`;
      if (!exists.length) break;
      reference = makeReference();
    }
    const deliverySlot = ['indifferent', 'matin', 'apres-midi'].includes(String(customer.deliverySlot)) ? String(customer.deliverySlot) : 'indifferent';
    const deliveryAccess = ['hayon_transpalette', 'a_preciser'].includes(String(customer.deliveryAccess)) ? String(customer.deliveryAccess) : 'hayon_transpalette';
    const rows = await sql`INSERT INTO orders (reference, status, payment_method, customer_name, customer_email, customer_phone, address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items) VALUES (${reference}, ${'EN_ATTENTE_VIREMENT'}, ${'SEPA_IBAN'}, ${customer.fullName.trim()}, ${customer.email.trim().toLowerCase()}, ${customer.phone.trim()}, ${customer.address.trim()}, ${customer.postalCode.trim()}, ${customer.city.trim()}, ${deliverySlot}, ${deliveryAccess}, ${String(customer.deliveryNotes || '').trim()}, ${quote.valid ? quote.zone : null}, ${quote.valid ? quote.delay : null}, ${subtotalEur}, ${shippingEur}, ${totalEur}, ${JSON.stringify(items)}::jsonb) RETURNING reference, created_at, status, payment_method, customer_name, customer_email, customer_phone, address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items`;
    const order = rowToOrder(rows[0]);
    try { await sendOrderConfirmation(order); } catch(mailErr) { console.error('[mail] confirmation email failed:', mailErr); }
    return res.status(201).json({ order });
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur lors du traitement de la commande' }); }
});


function requireAdmin(req, res) {
  const secret = process.env.ADMIN_SECRET;
  const provided = String(req.headers['x-admin-secret'] || '');
  if (!secret) { res.status(500).json({ error: 'ADMIN_SECRET non configuré' }); return false; }
  if (!provided || provided !== secret) { res.status(401).json({ error: 'Non autorisé' }); return false; }
  return true;
}
const ALLOWED = ['EN_ATTENTE_VIREMENT', 'VIREMENT_RECU', 'PREPAREE', 'EXPEDIEE', 'LIVREE', 'ANNULEE'];

app.get('/api/admin-orders', async (req, res) => {
  try {
    if (!requireAdmin(req, res)) return;
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`SELECT reference, created_at, status, payment_method, customer_name, customer_email, customer_phone, address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items FROM orders ORDER BY created_at DESC LIMIT 200`;
    return res.json({ orders: rows.map(rowToOrder) });
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur' }); }
});

app.patch('/api/admin-orders', async (req, res) => {
  try {
    if (!requireAdmin(req, res)) return;
    await ensureSchema();
    const sql = getSql();
    const reference = String(req.body?.reference || '').trim().toUpperCase();
    const status = String(req.body?.status || '').trim().toUpperCase();
    if (!reference || !ALLOWED.includes(status)) return res.status(400).json({ error: 'reference ou statut invalide' });
    const rows = await sql`UPDATE orders SET status = ${status} WHERE reference = ${reference} RETURNING reference, created_at, status, payment_method, customer_name, customer_email, customer_phone, address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items`;
    if (!rows.length) return res.status(404).json({ error: 'Commande introuvable' });
    return res.json({ order: rowToOrder(rows[0]) });
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur' }); }
});

const port = Number(process.env.API_PORT || 3001);
app.listen(port, () => console.log(`[dev-api] listening on http://localhost:${port}`));
