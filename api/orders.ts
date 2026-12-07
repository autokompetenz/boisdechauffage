import { ensureSchema, makeReference, sqlClient } from './_db.js';
import { sendOrderConfirmation } from './_mail.js';

type CartItem = {
  key: string;
  productId: string;
  name: string;
  speciesLabel: string;
  unitLabel: string;
  length: string;
  unitPriceEur: number;
  quantity: number;
  image: string;
};

type Customer = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  city: string;
  deliverySlot?: string;
  deliveryAccess?: string;
  deliveryNotes?: string;
};

const FREE_SHIPPING_THRESHOLD_EUR = 350;

function shippingForPostal(postalCode: string): { valid: boolean; zone: string; delay: string; shippingEur: number } {
  const cleaned = String(postalCode || '').replace(/\s+/g, '');
  if (!/^\d{5}$/.test(cleaned)) return { valid: false, zone: '', delay: '', shippingEur: 39 };
  const dept = cleaned.slice(0, 2);
  if (['21', '71', '58', '89', '25', '39', '70', '90'].includes(dept)) {
    return { valid: true, zone: 'Bourgogne-Franche-Comté (Départements proches)', delay: '24 à 48h ouvrées', shippingEur: 29 };
  }
  if (['75', '77', '78', '91', '92', '93', '94', '95', '69', '01', '42', '38', '67', '68', '45', '10', '51'].includes(dept)) {
    return { valid: true, zone: 'Axe Est / Île-de-France / Rhône-Alpes', delay: '48 à 72h ouvrées', shippingEur: 39 };
  }
  if (dept === '20') {
    return { valid: true, zone: 'Corse (Acheminement maritime)', delay: '5 à 7 jours ouvrés', shippingEur: 89 };
  }
  return { valid: true, zone: `France métropolitaine (Département ${dept})`, delay: '72 à 96h ouvrées', shippingEur: 59 };
}

function isValidCustomer(c: any): c is Customer {
  return c && typeof c.fullName === 'string' && c.fullName.trim()
    && typeof c.email === 'string' && /.+@.+\..+/.test(c.email)
    && typeof c.phone === 'string' && c.phone.trim()
    && typeof c.address === 'string' && c.address.trim()
    && typeof c.postalCode === 'string' && /^\d{5}$/.test(c.postalCode.trim())
    && typeof c.city === 'string' && c.city.trim();
}

function normalizeItems(items: any): CartItem[] | null {
  if (!Array.isArray(items) || items.length === 0) return null;
  const out: CartItem[] = [];
  for (const it of items) {
    const quantity = Number(it.quantity);
    const unitPriceEur = Number(it.unitPriceEur);
    if (!it || typeof it.name !== 'string' || typeof it.key !== 'string') return null;
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) return null;
    if (!Number.isFinite(unitPriceEur) || unitPriceEur < 0 || unitPriceEur > 100000) return null;
    out.push({
      key: String(it.key),
      productId: String(it.productId || ''),
      name: String(it.name),
      speciesLabel: String(it.speciesLabel || ''),
      unitLabel: String(it.unitLabel || ''),
      length: String(it.length || ''),
      unitPriceEur: Math.round(unitPriceEur * 100) / 100,
      quantity: Math.round(quantity),
      image: String(it.image || ''),
    });
  }
  return out;
}

function rowToOrder(r: any) {
  return {
    reference: r.reference,
    createdAtIso: new Date(r.created_at).toISOString(),
    status: r.status,
    paymentMethod: r.payment_method,
    customer: {
      fullName: r.customer_name,
      email: r.customer_email,
      phone: r.customer_phone,
      address: r.address,
      postalCode: r.postal_code,
      city: r.city,
      deliverySlot: r.delivery_slot,
      deliveryAccess: r.delivery_access,
      deliveryNotes: r.delivery_notes || '',
    },
    deliveryZone: r.delivery_zone || undefined,
    deliveryDelay: r.delivery_delay || undefined,
    subtotalEur: Number(r.subtotal_eur),
    shippingEur: Number(r.shipping_eur),
    totalEur: Number(r.total_eur),
    items: r.items,
  };
}

export default async function handler(req: any, res: any) {
  try {
    await ensureSchema();
    const sql = sqlClient();

    if (req.method === 'GET') {
      const reference = String(req.query?.reference || '').trim().toUpperCase();
      const email = String(req.query?.email || '').trim().toLowerCase();
      if (!reference || !email) {
        return res.status(400).json({ error: 'reference et email requis' });
      }
      const rows = await sql`
        SELECT reference, created_at, status, payment_method, customer_name, customer_email, customer_phone,
               address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay,
               subtotal_eur, shipping_eur, total_eur, items
        FROM orders
        WHERE reference = ${reference} AND lower(customer_email) = ${email}
        LIMIT 1
      `;
      if (!rows.length) return res.status(404).json({ error: 'Commande introuvable' });
      return res.status(200).json({ order: rowToOrder(rows[0]) });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const customer = body?.customer;
      const items = normalizeItems(body?.items);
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

      const rows = await sql`
        INSERT INTO orders (
          reference, status, payment_method, customer_name, customer_email, customer_phone,
          address, postal_code, city, delivery_slot, delivery_access, delivery_notes,
          delivery_zone, delivery_delay, subtotal_eur, shipping_eur, total_eur, items
        ) VALUES (
          ${reference}, ${'EN_ATTENTE_VIREMENT'}, ${'SEPA_IBAN'}, ${customer.fullName.trim()}, ${customer.email.trim().toLowerCase()}, ${customer.phone.trim()},
          ${customer.address.trim()}, ${customer.postalCode.trim()}, ${customer.city.trim()}, ${deliverySlot}, ${deliveryAccess}, ${String(customer.deliveryNotes || '').trim()},
          ${quote.valid ? quote.zone : null}, ${quote.valid ? quote.delay : null}, ${subtotalEur}, ${shippingEur}, ${totalEur}, ${JSON.stringify(items)}::jsonb
        )
        RETURNING reference, created_at, status, payment_method, customer_name, customer_email, customer_phone,
               address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay,
               subtotal_eur, shipping_eur, total_eur, items
      `;
      const order = rowToOrder(rows[0]);
      try {
        const settingsRows = await sql`SELECT value FROM site_settings WHERE key = 'payment' LIMIT 1`;
        const bank = settingsRows.length ? (settingsRows[0].value as any) : undefined;
        await sendOrderConfirmation(order, bank);
      } catch (mailErr) {
        console.error('[mail] confirmation email failed:', mailErr);
      }
      return res.status(201).json({ order });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur lors du traitement de la commande' });
  }
}
