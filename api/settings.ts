import { ensureSchema, sqlClient } from './_db.js';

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
      const rows = await sql`SELECT key, value FROM site_settings WHERE key IN ('payment', 'promo')`;
      let payment = { ...DEFAULT_PAYMENT };
      let promo = { ...DEFAULT_PROMO };
      for (const row of rows) {
        if (row.key === 'payment') payment = { ...DEFAULT_PAYMENT, ...(row.value as any) };
        if (row.key === 'promo') promo = { ...DEFAULT_PROMO, ...(row.value as any) };
      }
      return res.status(200).json({ payment, promo });
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

      let payment = { ...DEFAULT_PAYMENT };
      let promo = { ...DEFAULT_PROMO };
      const existing = await sql`SELECT key, value FROM site_settings WHERE key IN ('payment', 'promo')`;
      for (const row of existing) {
        if (row.key === 'payment') payment = { ...DEFAULT_PAYMENT, ...(row.value as any) };
        if (row.key === 'promo') promo = { ...DEFAULT_PROMO, ...(row.value as any) };
      }

      if (body?.payment) {
        const p = body.payment || {};
        payment = {
          beneficiary: String(p.beneficiary || payment.beneficiary).trim().slice(0, 120),
          iban: String(p.iban || '').trim().slice(0, 64),
          bic: String(p.bic || '').trim().slice(0, 32),
          bankName: String(p.bankName || '').trim().slice(0, 120),
        };
        await sql`
          INSERT INTO site_settings (key, value, updated_at)
          VALUES ('payment', ${JSON.stringify(payment)}::jsonb, NOW())
          ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `;
      }

      if (body?.promo) {
        const p = body.promo || {};
        promo = {
          enabled: Boolean(p.enabled),
          title: String(p.title || DEFAULT_PROMO.title).trim().slice(0, 120),
          text: String(p.text || '').trim().slice(0, 300),
          videoUrl: String(p.videoUrl || '').trim().slice(0, 500),
          posterUrl: String(p.posterUrl || '').trim().slice(0, 500),
          ctaLabel: String(p.ctaLabel || '').trim().slice(0, 60),
          ctaHref: String(p.ctaHref || '').trim().slice(0, 200),
        };
        // basic safety: only allow http(s) URLs
        const isSafeUrl = (u: string) => !u || /^https?:\/\//i.test(u) || u.startsWith('/');
        if (!isSafeUrl(promo.videoUrl) || !isSafeUrl(promo.posterUrl) || (promo.ctaHref && !/^(https?:\/\/|\/)/.test(promo.ctaHref))) {
          return res.status(400).json({ error: 'URL promo invalide' });
        }
        await sql`
          INSERT INTO site_settings (key, value, updated_at)
          VALUES ('promo', ${JSON.stringify(promo)}::jsonb, NOW())
          ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `;
      }

      return res.status(200).json({ payment, promo });
    }

    res.setHeader('Allow', 'GET, PUT, POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
