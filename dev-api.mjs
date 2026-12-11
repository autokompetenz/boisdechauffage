import 'dotenv/config';
import express from 'express';
import { neon } from '@neondatabase/serverless';

import nodemailer from 'nodemailer';

function formatEur(n){ return Number(n).toFixed(2).replace('.', ',') + ' €'; }
async function sendOrderConfirmation(order, bankOverride){
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if(!host || !user || !pass){ console.warn('[mail] SMTP not configured, skipping', order.reference); return; }
  const bank = {
    beneficiary: bankOverride?.beneficiary || 'Brennholz Schneble GmbH',
    iban: bankOverride?.iban || process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __',
    bic: bankOverride?.bic || process.env.BANK_BIC || '___________',
    bankName: bankOverride?.bankName || process.env.BANK_NAME || '[Bankname fehlt]',
  };
  const transporter = nodemailer.createTransport({ host, port: Number(process.env.SMTP_PORT||465), secure: String(process.env.SMTP_PORT||'465')==='465', auth:{user, pass} });
  const from = process.env.MAIL_FROM || `Brennholz Schneble GmbH <${user}>`;
  const itemsText = order.items.map(it=>`- ${it.name} (${it.length}) x${it.quantity} — ${formatEur(it.unitPriceEur*it.quantity)}`).join('\n');
  const text = `Guten Tag ${order.customer.fullName},\n\nwir haben Ihre Bestellung ${order.reference} erhalten.\n\nBestellübersicht:\n${itemsText}\n\nZwischensumme: ${formatEur(order.subtotalEur)}\nLieferung: ${order.shippingEur===0?'Kostenlos':formatEur(order.shippingEur)}\nGesamtbetrag: ${formatEur(order.totalEur)}\n\nSEPA-Überweisung:\nKontoinhaber: ${bank.beneficiary}\nIBAN: ${bank.iban}\nBIC: ${bank.bic}\nBank: ${bank.bankName}\nVerwendungszweck (Pflicht): ${order.reference}\nBetrag: ${formatEur(order.totalEur)}\n\nLieferadresse:\n${order.customer.fullName}\n${order.customer.address}\n${order.customer.postalCode} ${order.customer.city}\n\nIhre Bestellung wird nach Zahlungseingang vorbereitet.\n\nBestellung verfolgen: ${(process.env.SITE_URL || 'https://brennholz-schneblegmbh.com').replace(/\/$/,'')}/suivi\n\nMit freundlichen Grüßen\nBrennholz Schneble GmbH\nkontakt@brennholz-schneblegmbh.com`;
  await transporter.sendMail({ from, to: order.customer.email, subject: `Bestellbestätigung ${order.reference} - Brennholz Schneble GmbH`, text });
}

const app = express();
app.use(express.json({ limit: '8mb' }));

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
  await sql`CREATE TABLE IF NOT EXISTS site_settings (key TEXT PRIMARY KEY, value JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`;
  initialized = true;
}

const FREE_SHIPPING_THRESHOLD_EUR = 350;
function shippingForPostal(postalCode) {
  const cleaned = String(postalCode || '').replace(/\s+/g, '');
  if (!/^\d{5}$/.test(cleaned)) return { valid: false, zone: '', delay: '', shippingEur: 39 };
  const dept = cleaned.slice(0, 2);
  if (['21', '71', '58', '89', '25', '39', '70', '90'].includes(dept)) return { valid: true, zone: 'Nahe Region (PLZ-Zone)', delay: '24 bis 48 Werktage', shippingEur: 29 };
  if (['75', '77', '78', '91', '92', '93', '94', '95', '69', '01', '42', '38', '67', '68', '45', '10', '51'].includes(dept)) return { valid: true, zone: 'Erweiterte Lieferzone', delay: '48 bis 72 Werktage', shippingEur: 39 };
  if (dept === '20') return { valid: true, zone: 'Sonderzone (Zustellung nach Absprache)', delay: '5 bis 7 Werktage', shippingEur: 89 };
  return { valid: true, zone: `Lieferzone ${dept}`, delay: '72 bis 96 Werktage', shippingEur: 59 };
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
    try {
      const srows = await sql`SELECT value FROM site_settings WHERE key = 'payment' LIMIT 1`;
      const bank = srows.length ? srows[0].value : undefined;
      await sendOrderConfirmation(order, bank);
    } catch(mailErr) { console.error('[mail] confirmation email failed:', mailErr); }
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

const DEFAULT_PAYMENT = {
  beneficiary: 'Brennholz Schneble GmbH',
  iban: process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __',
  bic: process.env.BANK_BIC || '___________',
  bankName: process.env.BANK_NAME || '[Nom de la banque]',
};
const DEFAULT_PROMO = {
  enabled: true,
  title: 'Découvrez notre bois en vidéo',
  text: 'Découvrez notre production, notre stockage et la qualité de nos palettes.',
  videoUrl: '/video-promo.mp4',
  posterUrl: '',
  ctaLabel: 'Voir le catalogue',
  ctaHref: '/catalogue',
};

const DEFAULT_CUSTOM_PRODUCTS = [];
function sanitizeCustomProducts(input) {
  if (!Array.isArray(input)) return [];
  return input.slice(0, 100).map((p, i) => {
    const id = String(p?.id || `custom-${Date.now()}-${i}`).trim().slice(0, 80).replace(/[^a-zA-Z0-9_-]/g, '-');
    const allowedLengths = ['25 cm','33 cm','50 cm','20 cm (Unique)','Standard'];
    const lengths = Array.isArray(p?.availableLengths) && p.availableLengths.length ? p.availableLengths.filter((l) => allowedLengths.includes(l)) : ['25 cm','33 cm','50 cm'];
    const def = lengths.includes(p?.defaultLength) ? p.defaultLength : (lengths[0] || '33 cm');
    const allowedCats = ['hardwood','pallet','kindling','pellets','briketts','accessories'];
    const cat = allowedCats.includes(p?.category) ? p.category : 'hardwood';
    const sanitizeImg = (v) => {
      const raw = String(v || '').trim();
      if (!raw) return '';
      if (raw.startsWith('data:image/')) return raw.slice(0, 500000);
      if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) return raw.slice(0, 500);
      return '';
    };
    const images = Array.isArray(p?.images) ? p.images.map(sanitizeImg).filter(Boolean).slice(0, 10) : [];
    const primary = sanitizeImg(p?.image) || images[0] || '';
    const finalImages = images.length ? images : (primary ? [primary] : []);
    return {
      id,
      name: String(p?.name || 'Bois de chauffage').trim().slice(0, 100),
      speciesLabel: String(p?.speciesLabel || 'Bois sec').trim().slice(0, 120),
      category: cat,
      unitLabel: String(p?.unitLabel || 'par stère').trim().slice(0, 60),
      basePriceEur: Math.max(0, Number(p?.basePriceEur || 0)),
      moisture: String(p?.moisture || '< 20%').trim().slice(0, 60),
      calorificPower: String(p?.calorificPower || '—').trim().slice(0, 80),
      dryingMethod: String(p?.dryingMethod || 'Séchage naturel').trim().slice(0, 120),
      origin: String(p?.origin || 'Sélection européenne (origine contrôlée)').trim().slice(0, 120),
      description: String(p?.description || '').trim().slice(0, 500),
      recommendedFor: String(p?.recommendedFor || 'Chauffage').trim().slice(0, 160),
      availableLengths: lengths,
      defaultLength: def,
      lengthSurchargeEur: (p?.lengthSurchargeEur && typeof p.lengthSurchargeEur === 'object') ? p.lengthSurchargeEur : {},
      image: primary,
      images: finalImages,
      imageAlt: String(p?.imageAlt || p?.name || 'Bois de chauffage').trim().slice(0, 160),
      stockNote: String(p?.stockNote || 'Disponible').trim().slice(0, 80),
    };
  }).filter((p) => p.name && p.basePriceEur > 0);
}

async function readSettings(sql) {
  const rows = await sql`SELECT key, value FROM site_settings WHERE key IN ('payment', 'promo', 'custom_products')`;
  let payment = { ...DEFAULT_PAYMENT };
  let promo = { ...DEFAULT_PROMO };
  let customProducts = [...DEFAULT_CUSTOM_PRODUCTS];
  for (const row of rows) {
    if (row.key === 'payment') payment = { ...DEFAULT_PAYMENT, ...(row.value || {}) };
    if (row.key === 'promo') promo = { ...DEFAULT_PROMO, ...(row.value || {}) };
    if (row.key === 'custom_products' && Array.isArray(row.value)) customProducts = sanitizeCustomProducts(row.value);
  }
  return { payment, promo, customProducts };
}

app.get('/api/settings', async (req, res) => {
  try {
    await ensureSchema();
    const sql = getSql();
    return res.json(await readSettings(sql));
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur' }); }
});

async function upsertSettings(req, res) {
  try {
    if (!requireAdmin(req, res)) return;
    await ensureSchema();
    const sql = getSql();
    const current = await readSettings(sql);
    let { payment, promo, customProducts } = current;

    if (req.body?.payment) {
      const p = req.body.payment || {};
      payment = {
        beneficiary: String(p.beneficiary || payment.beneficiary).trim().slice(0,120),
        iban: String(p.iban || '').trim().slice(0,64),
        bic: String(p.bic || '').trim().slice(0,32),
        bankName: String(p.bankName || '').trim().slice(0,120),
      };
      await sql`INSERT INTO site_settings (key, value, updated_at) VALUES ('payment', ${JSON.stringify(payment)}::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
    }
    if (req.body?.promo) {
      const p = req.body.promo || {};
      promo = {
        enabled: Boolean(p.enabled),
        title: String(p.title || DEFAULT_PROMO.title).trim().slice(0,120),
        text: String(p.text || '').trim().slice(0,300),
        videoUrl: String(p.videoUrl || '').trim().slice(0,500),
        posterUrl: String(p.posterUrl || '').trim().slice(0,500),
        ctaLabel: String(p.ctaLabel || '').trim().slice(0,60),
        ctaHref: String(p.ctaHref || '').trim().slice(0,200),
      };
      const isSafeUrl = (u) => !u || /^https?:\/\//i.test(u) || u.startsWith('/');
      if (!isSafeUrl(promo.videoUrl) || !isSafeUrl(promo.posterUrl) || (promo.ctaHref && !/^(https?:\/\/|\/)/.test(promo.ctaHref))) {
        return res.status(400).json({ error: 'URL promo invalide' });
      }
      await sql`INSERT INTO site_settings (key, value, updated_at) VALUES ('promo', ${JSON.stringify(promo)}::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
    }
    if (req.body?.customProducts !== undefined) {
      customProducts = sanitizeCustomProducts(req.body.customProducts);
      await sql`INSERT INTO site_settings (key, value, updated_at) VALUES ('custom_products', ${JSON.stringify(customProducts)}::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`;
    }
    return res.json({ payment, promo, customProducts });
  } catch (err) { console.error(err); return res.status(500).json({ error: 'Erreur serveur' }); }
}
app.put('/api/settings', upsertSettings);
app.post('/api/settings', upsertSettings);

const port = Number(process.env.API_PORT || 3001);
app.listen(port, () => console.log(`[dev-api] listening on http://localhost:${port}`));
