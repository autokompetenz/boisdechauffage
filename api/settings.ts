import { ensureSchema, sqlClient } from './_db.js';

const DEFAULT_PAYMENT = {
  beneficiary: 'Brennholz Schneble GmbH',
  iban: process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __',
  bic: process.env.BANK_BIC || '___________',
  bankName: process.env.BANK_NAME || '[Nom de la banque]',
};

function requireAdmin(req: any, res: any): boolean {
  const secret = process.env.ADMIN_SECRET;
  const provided = String(req.headers['x-admin-secret'] || '');
  if (!secret) { res.status(500).json({ error: 'ADMIN_SECRET non configuré' }); return false; }
  if (!provided || provided !== secret) { res.status(401).json({ error: 'Non autorisé' }); return false; }
  return true;
}

export default async function handler(req: any, res: any) {
  try {
    await ensureSchema();
    const sql = sqlClient();

    if (req.method === 'GET') {
      const rows = await sql`SELECT value FROM site_settings WHERE key = 'payment' LIMIT 1`;
      const payment = rows.length ? { ...DEFAULT_PAYMENT, ...(rows[0].value as any) } : DEFAULT_PAYMENT;
      return res.status(200).json({ payment });
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const p = body?.payment || {};
      const payment = {
        beneficiary: String(p.beneficiary || DEFAULT_PAYMENT.beneficiary).trim().slice(0, 120),
        iban: String(p.iban || '').trim().slice(0, 64),
        bic: String(p.bic || '').trim().slice(0, 32),
        bankName: String(p.bankName || '').trim().slice(0, 120),
      };
      await sql`
        INSERT INTO site_settings (key, value, updated_at)
        VALUES ('payment', ${JSON.stringify(payment)}::jsonb, NOW())
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
      `;
      return res.status(200).json({ payment });
    }

    res.setHeader('Allow', 'GET, PUT, POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
