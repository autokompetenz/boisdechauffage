import nodemailer from 'nodemailer';

type OrderLike = {
  reference: string;
  createdAtIso: string;
  customer: { fullName: string; email: string; phone: string; address: string; postalCode: string; city: string };
  subtotalEur: number;
  shippingEur: number;
  totalEur: number;
  deliveryZone?: string;
  deliveryDelay?: string;
  items: Array<{ name: string; length: string; quantity: number; unitPriceEur: number; unitLabel: string }>;
};

const DEFAULT_BANK = {
  beneficiary: 'Brennholz Schneble GmbH',
  iban: process.env.BANK_IBAN || 'DE__ ____ ____ ____ ____ __',
  bic: process.env.BANK_BIC || '___________',
  bankName: process.env.BANK_NAME || '[Bankname fehlt]',
};

export type BankSettings = { beneficiary: string; iban: string; bic: string; bankName: string };

function formatEur(n: number) {
  return n.toFixed(2).replace('.', ',') + ' €';
}

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendOrderConfirmation(order: OrderLike, bankOverride?: Partial<BankSettings>) {
  if (!isMailConfigured()) {
    console.warn('[mail] SMTP not configured, skipping confirmation email for', order.reference);
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_PORT || '465') === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from = process.env.MAIL_FROM || `Brennholz Schneble GmbH <${process.env.SMTP_USER}>`;
  const BANK = { ...DEFAULT_BANK, ...(bankOverride || {}) };
  const to = order.customer.email;
  const subject = `Bestellbestätigung ${order.reference} - Brennholz Schneble GmbH`;

  const itemsText = order.items
    .map((it) => `- ${it.name} (${it.length}) x${it.quantity} — ${formatEur(it.unitPriceEur * it.quantity)}`)
    .join('\n');

  const text = `Guten Tag ${order.customer.fullName},

wir haben Ihre Bestellung ${order.reference} erhalten.

Bestellübersicht:
${itemsText}

Zwischensumme: ${formatEur(order.subtotalEur)}
Lieferung: ${order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}
Gesamtbetrag: ${formatEur(order.totalEur)}

Bankverbindung für die SEPA-Überweisung:
Kontoinhaber: ${BANK.beneficiary}
IBAN: ${BANK.iban}
BIC: ${BANK.bic}
Bank: ${BANK.bankName}
Verwendungszweck (Pflicht): ${order.reference}
Betrag: ${formatEur(order.totalEur)}

Lieferadresse:
${order.customer.fullName}
${order.customer.address}
${order.customer.postalCode} ${order.customer.city}
${order.deliveryZone ? `Zone: ${order.deliveryZone}` : ''}
${order.deliveryDelay ? `Voraussichtliche Lieferzeit: ${order.deliveryDelay}` : ''}

Ihre Bestellung wird nach Zahlungseingang vorbereitet.

Bestellung verfolgen: ${(process.env.SITE_URL || 'https://brennholz-schneblegmbh.com').replace(/\/$/,'')}/suivi

Mit freundlichen Grüßen
Brennholz Schneble GmbH
In der Lach 6, 66919 Herschberg
kontakt@brennholz-schneblegmbh.com
`;

  const itemsHtml = order.items
    .map(
      (it) =>
        `<tr><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb">${it.name} (${it.length}) × ${it.quantity}</td><td style="padding:6px 8px;border-bottom:1px solid #e5e7eb;text-align:right;white-space:nowrap">${formatEur(it.unitPriceEur * it.quantity)}</td></tr>`
    )
    .join('');

  const html = `
  <div style="font-family:Arial,sans-serif;color:#0f172a;line-height:1.5;max-width:640px;margin:0 auto">
    <h2 style="margin:0 0 8px">Bestellbestätigung</h2>
    <p style="margin:0 0 16px;color:#334155">Guten Tag ${order.customer.fullName}, wir haben Ihre Bestellung <strong>${order.reference}</strong> erhalten.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0">${itemsHtml}
      <tr><td style="padding:8px">Zwischensumme</td><td style="padding:8px;text-align:right">${formatEur(order.subtotalEur)}</td></tr>
      <tr><td style="padding:8px">Lieferung</td><td style="padding:8px;text-align:right">${order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}</td></tr>
      <tr><td style="padding:10px 8px;font-weight:bold;border-top:2px solid #0f172a">Gesamtbetrag</td><td style="padding:10px 8px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${formatEur(order.totalEur)}</td></tr>
    </table>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:20px 0">
      <h3 style="margin:0 0 10px;font-size:16px">SEPA-Überweisung</h3>
      <p style="margin:4px 0"><strong>Kontoinhaber:</strong> ${BANK.beneficiary}</p>
      <p style="margin:4px 0"><strong>IBAN:</strong> ${BANK.iban}</p>
      <p style="margin:4px 0"><strong>BIC:</strong> ${BANK.bic}</p>
      <p style="margin:4px 0"><strong>Bank:</strong> ${BANK.bankName}</p>
      <p style="margin:4px 0"><strong>Verwendungszweck (Pflicht):</strong> ${order.reference}</p>
      <p style="margin:4px 0"><strong>Betrag:</strong> ${formatEur(order.totalEur)}</p>
    </div>
    <p style="margin:0 0 6px"><strong>Lieferadresse</strong></p>
    <p style="margin:0 0 16px;color:#334155">${order.customer.fullName}<br/>${order.customer.address}<br/>${order.customer.postalCode} ${order.customer.city}
    ${order.deliveryZone ? `<br/>Zone: ${order.deliveryZone}` : ''}${order.deliveryDelay ? `<br/>Voraussichtliche Lieferzeit: ${order.deliveryDelay}` : ''}</p>
    <p style="margin:0 0 10px"><a href="${(process.env.SITE_URL || 'https://brennholz-schneblegmbh.com').replace(/\/$/,'')}/suivi" style="color:#164E38;font-weight:600">Bestellung verfolgen</a></p>
    <p style="color:#334155">Ihre Bestellung wird nach Zahlungseingang vorbereitet.</p>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0"/>
    <p style="font-size:12px;color:#64748b;margin:0">Brennholz Schneble GmbH · In der Lach 6, 66919 Herschberg<br/>kontakt@brennholz-schneblegmbh.com</p>
  </div>`;

  await transporter.sendMail({ from, to, subject, text, html });
  return { sent: true };
}
