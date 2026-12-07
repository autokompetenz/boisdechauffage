import { ensureSchema, sqlClient } from './_db.js';

function requireAdmin(req: any, res: any): boolean {
  const secret = process.env.ADMIN_SECRET;
  const provided = String(req.headers['x-admin-secret'] || '');
  if (!secret) {
    res.status(500).json({ error: 'ADMIN_SECRET non configuré' });
    return false;
  }
  if (!provided || provided !== secret) {
    res.status(401).json({ error: 'Non autorisé' });
    return false;
  }
  return true;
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

const ALLOWED = ['EN_ATTENTE_VIREMENT', 'VIREMENT_RECU', 'PREPAREE', 'EXPEDIEE', 'LIVREE', 'ANNULEE'];

export default async function handler(req: any, res: any) {
  try {
    if (!requireAdmin(req, res)) return;
    await ensureSchema();
    const sql = sqlClient();

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT reference, created_at, status, payment_method, customer_name, customer_email, customer_phone,
               address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay,
               subtotal_eur, shipping_eur, total_eur, items
        FROM orders
        ORDER BY created_at DESC
        LIMIT 200
      `;
      return res.status(200).json({ orders: rows.map(rowToOrder) });
    }

    if (req.method === 'PATCH' || req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const reference = String(body?.reference || '').trim().toUpperCase();
      const status = String(body?.status || '').trim().toUpperCase();
      if (!reference || !ALLOWED.includes(status)) {
        return res.status(400).json({ error: 'reference ou statut invalide' });
      }
      const rows = await sql`
        UPDATE orders SET status = ${status}
        WHERE reference = ${reference}
        RETURNING reference, created_at, status, payment_method, customer_name, customer_email, customer_phone,
               address, postal_code, city, delivery_slot, delivery_access, delivery_notes, delivery_zone, delivery_delay,
               subtotal_eur, shipping_eur, total_eur, items
      `;
      if (!rows.length) return res.status(404).json({ error: 'Commande introuvable' });
      return res.status(200).json({ order: rowToOrder(rows[0]) });
    }

    res.setHeader('Allow', 'GET, PATCH, POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
