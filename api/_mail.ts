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
  bankName: process.env.BANK_NAME || '[Nom de la banque]',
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
  const subject = `Confirmation de commande ${order.reference} - Brennholz Schneble GmbH`;

  const itemsText = order.items
    .map((it) => `- ${it.name} (${it.length}) x${it.quantity} — ${formatEur(it.unitPriceEur * it.quantity)}`)
    .join('\n');

  const text = `Bonjour ${order.customer.fullName},

Nous avons bien reçu votre commande ${order.reference}.

Récapitulatif :
${itemsText}

Sous-total : ${formatEur(order.subtotalEur)}
Livraison : ${order.shippingEur === 0 ? 'Offerte' : formatEur(order.shippingEur)}
Total à régler : ${formatEur(order.totalEur)}

Coordonnées pour le virement bancaire (SEPA) :
Bénéficiaire : ${BANK.beneficiary}
IBAN : ${BANK.iban}
BIC : ${BANK.bic}
Banque : ${BANK.bankName}
Référence de virement (obligatoire) : ${order.reference}
Montant : ${formatEur(order.totalEur)}

Adresse de livraison :
${order.customer.fullName}
${order.customer.address}
${order.customer.postalCode} ${order.customer.city}
${order.deliveryZone ? `Zone : ${order.deliveryZone}` : ''}
${order.deliveryDelay ? `Délai estimé : ${order.deliveryDelay}` : ''}

Votre commande est préparée après réception du virement.

Suivi de commande : ${(process.env.SITE_URL || 'https://brennholz-schneblegmbh.com').replace(/\/$/,'')}/suivi

Cordialement,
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
    <h2 style="margin:0 0 8px">Confirmation de commande</h2>
    <p style="margin:0 0 16px;color:#334155">Bonjour ${order.customer.fullName}, nous avons bien reçu votre commande <strong>${order.reference}</strong>.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0">${itemsHtml}
      <tr><td style="padding:8px">Sous-total</td><td style="padding:8px;text-align:right">${formatEur(order.subtotalEur)}</td></tr>
      <tr><td style="padding:8px">Livraison</td><td style="padding:8px;text-align:right">${order.shippingEur === 0 ? 'Offerte' : formatEur(order.shippingEur)}</td></tr>
      <tr><td style="padding:10px 8px;font-weight:bold;border-top:2px solid #0f172a">Total à régler</td><td style="padding:10px 8px;text-align:right;font-weight:bold;border-top:2px solid #0f172a">${formatEur(order.totalEur)}</td></tr>
    </table>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:20px 0">
      <h3 style="margin:0 0 10px;font-size:16px">Virement bancaire (SEPA)</h3>
      <p style="margin:4px 0"><strong>Bénéficiaire :</strong> ${BANK.beneficiary}</p>
      <p style="margin:4px 0"><strong>IBAN :</strong> ${BANK.iban}</p>
      <p style="margin:4px 0"><strong>BIC :</strong> ${BANK.bic}</p>
      <p style="margin:4px 0"><strong>Banque :</strong> ${BANK.bankName}</p>
      <p style="margin:4px 0"><strong>Référence de virement (obligatoire) :</strong> ${order.reference}</p>
      <p style="margin:4px 0"><strong>Montant :</strong> ${formatEur(order.totalEur)}</p>
    </div>
    <p style="margin:0 0 6px"><strong>Adresse de livraison</strong></p>
    <p style="margin:0 0 16px;color:#334155">${order.customer.fullName}<br/>${order.customer.address}<br/>${order.customer.postalCode} ${order.customer.city}
    ${order.deliveryZone ? `<br/>Zone : ${order.deliveryZone}` : ''}${order.deliveryDelay ? `<br/>Délai estimé : ${order.deliveryDelay}` : ''}</p>
    <p style="margin:0 0 10px"><a href="${(process.env.SITE_URL || 'https://brennholz-schneblegmbh.com').replace(/\/$/,'')}/suivi" style="color:#164E38;font-weight:600">Suivre ma commande</a></p>
    <p style="color:#334155">Votre commande sera préparée après réception du virement.</p>
    <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0"/>
    <p style="font-size:12px;color:#64748b;margin:0">Brennholz Schneble GmbH · In der Lach 6, 66919 Herschberg<br/>kontakt@brennholz-schneblegmbh.com</p>
  </div>`;

  await transporter.sendMail({ from, to, subject, text, html });
  return { sent: true };
}
