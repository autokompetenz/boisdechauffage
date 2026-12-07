import { neon } from '@neondatabase/serverless';

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL manquant');
  }
  return neon(url);
}

let initialized = false;

export async function ensureSchema() {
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
  await sql`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  initialized = true;
}

export function sqlClient() {
  return getSql();
}

export function makeReference() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BS-${year}-${rand}`;
}
