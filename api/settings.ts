import { ensureSchema, sqlClient } from './_db.js';

const DEFAULT_PAYMENT = {
  beneficiary: 'Brennholz Schneble GmbH',
  iban: process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __',
  bic: process.env.BANK_BIC || '___________',
  bankName: process.env.BANK_NAME || '[Nom de la banque]',
};

const DEFAULT_PROMO = {
  enabled: true,
  title: 'Entdecken Sie unser Holz im Video',
  text: 'Entdecken Sie unsere Produktion, Lagerung und die Qualität unserer Paletten.',
  videoUrl: '/video-promo.mp4',
  posterUrl: '',
  ctaLabel: 'Voir le catalogue',
  ctaHref: '/catalogue',
};

const DEFAULT_CUSTOM_PRODUCTS: any[] = [];

function sanitizeCustomProducts(input: any): any[] {
  if (!Array.isArray(input)) return [];
  return input.slice(0, 100).map((p: any, i: number) => {
    const id = String(p?.id || `custom-${Date.now()}-${i}`).trim().slice(0, 80).replace(/[^a-zA-Z0-9_-]/g, '-');
    const allowedLengths = ['25 cm','33 cm','50 cm','20 cm (Unique)','Standard'];
    const lengths = Array.isArray(p?.availableLengths) && p.availableLengths.length ? p.availableLengths.filter((l: any) => allowedLengths.includes(l)) : ['25 cm','33 cm','50 cm'];
    const def = lengths.includes(p?.defaultLength) ? p.defaultLength : (lengths[0] || '33 cm');
    const allowedCats = ['hardwood','pallet','kindling','pellets','briketts','accessories'];
    const cat = allowedCats.includes(p?.category) ? p.category : 'hardwood';
    const sanitizeImg = (v: any) => {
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
  }).filter((p: any) => p.name && p.basePriceEur > 0);
}

function requireAdmin(req: any, res: any): boolean {
  const secret = process.env.ADMIN_SECRET;
  const provided = String(req.headers['x-admin-secret'] || '');
  if (!secret) { res.status(500).json({ error: 'ADMIN_SECRET non configuré' }); return false; }
  if (!provided || provided !== secret) { res.status(401).json({ error: 'Non autorisé' }); return false; }
  return true;
}

export const config = { api: { bodyParser: { sizeLimit: '8mb' } } };

export default async function handler(req: any, res: any) {
  try {
    await ensureSchema();
    const sql = sqlClient();

    if (req.method === 'GET') {
      const rows = await sql`SELECT key, value FROM site_settings WHERE key IN ('payment', 'promo', 'custom_products')`;
      let payment = { ...DEFAULT_PAYMENT };
      let promo = { ...DEFAULT_PROMO };
      let customProducts: any[] = [...DEFAULT_CUSTOM_PRODUCTS];
      for (const row of rows) {
        if (row.key === 'payment') payment = { ...DEFAULT_PAYMENT, ...(row.value as any) };
        if (row.key === 'promo') promo = { ...DEFAULT_PROMO, ...(row.value as any) };
        if (row.key === 'custom_products' && Array.isArray(row.value)) customProducts = sanitizeCustomProducts(row.value);
      }
      return res.status(200).json({ payment, promo, customProducts });
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

      let payment = { ...DEFAULT_PAYMENT };
      let promo = { ...DEFAULT_PROMO };
      let customProducts: any[] = [...DEFAULT_CUSTOM_PRODUCTS];
      const existing = await sql`SELECT key, value FROM site_settings WHERE key IN ('payment', 'promo', 'custom_products')`;
      for (const row of existing) {
        if (row.key === 'payment') payment = { ...DEFAULT_PAYMENT, ...(row.value as any) };
        if (row.key === 'promo') promo = { ...DEFAULT_PROMO, ...(row.value as any) };
        if (row.key === 'custom_products' && Array.isArray(row.value)) customProducts = sanitizeCustomProducts(row.value);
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

      if (body?.customProducts !== undefined) {
        customProducts = sanitizeCustomProducts(body.customProducts);
        await sql`
          INSERT INTO site_settings (key, value, updated_at)
          VALUES ('custom_products', ${JSON.stringify(customProducts)}::jsonb, NOW())
          ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
        `;
      }

      return res.status(200).json({ payment, promo, customProducts });
    }