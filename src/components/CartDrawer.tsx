import { ArrowLeft, CheckCircle2, Minus, Plus, Printer, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BANK_COORDINATES,
  FREE_SHIPPING_THRESHOLD_EUR,
  formatEur,
  getShippingQuote,
} from '../data/products';
import { CartItem, CustomerDetails, DeliveryAccess, DeliverySlot, OrderRecord, PaymentSettings } from '../types/shop';
import { CopyField } from './CopyField';

type DrawerStep = 'cart' | 'shipping' | 'payment' | 'history';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  savedOrders: OrderRecord[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCreateOrder: (customer: CustomerDetails) => Promise<OrderRecord>;
  paymentSettings?: PaymentSettings;
}

const INITIAL_CUSTOMER: CustomerDetails = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  postalCode: '',
  city: '',
  deliverySlot: 'indifferent',
  deliveryAccess: 'hayon_transpalette',
  deliveryNotes: '',
};

const STEPS: { id: DrawerStep; label: string }[] = [
  { id: 'cart', label: 'Warenkorb' },
  { id: 'shipping', label: 'Lieferung' },
  { id: 'payment', label: 'Bestätigung' },
];

export function CartDrawer({
  isOpen,
  items,
  savedOrders,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCreateOrder,
  paymentSettings,
}: CartDrawerProps) {
  const bank = {
    accountHolder: paymentSettings?.beneficiary || BANK_COORDINATES.accountHolder,
    iban: paymentSettings?.iban || BANK_COORDINATES.iban,
    bic: paymentSettings?.bic || BANK_COORDINATES.bic,
    bankName: paymentSettings?.bankName || BANK_COORDINATES.bankName,
  };
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customer, setCustomer] = useState<CustomerDetails>(INITIAL_CUSTOMER);
  const [formError, setFormError] = useState<string | null>(null);
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'payment' && !activeOrder) {
      setStep('cart');
    }
  }, [isOpen, step, activeOrder]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceEur * item.quantity, 0);
  const shippingQuote = getShippingQuote(customer.postalCode, subtotal);
  const shipping =
    items.length === 0
      ? 0
      : shippingQuote.valid
      ? shippingQuote.shippingEur
      : subtotal >= FREE_SHIPPING_THRESHOLD_EUR
      ? 0
      : 39;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_EUR - subtotal);
  const activeStepIndex = STEPS.findIndex((s) => s.id === (step === 'history' ? 'cart' : step));

  const handleClose = () => {
    if (step === 'payment') {
      setStep('cart');
    }
    onClose();
  };

  const handleCustomerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.email.trim() || !customer.phone.trim()) {
      setFormError('Bitte geben Sie Name, E-Mail-Adresse und Telefonnummer an.');
      return;
    }
    if (!customer.address.trim() || !/^\d{5}$/.test(customer.postalCode.trim()) || !customer.city.trim()) {
      setFormError('Bitte geben Sie eine vollständige Adresse mit gültiger Postleitzahl ein.');
      return;
    }
    setFormError(null);
    setIsSubmitting(true);
    try {
      const createdOrder = await onCreateOrder({
        ...customer,
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        postalCode: customer.postalCode.trim(),
        city: customer.city.trim(),
        deliveryNotes: customer.deliveryNotes.trim(),
      });
      setActiveOrder(createdOrder);
      setStep('payment');
    } catch (err: any) {
      setFormError(err?.message || 'Bestellung konnte nicht gespeichert werden. Bitte Verbindung prüfen und erneut versuchen.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintReceipt = (order: OrderRecord) => {
    const slotLabel = order.customer.deliverySlot === 'matin' ? 'Vormittag (08:00–12:00)' : order.customer.deliverySlot === 'apres-midi' ? 'Nachmittag (12:00–18:00)' : 'Egal';
    const accessLabel = order.customer.deliveryAccess === 'a_preciser' ? 'Accès à préciser' : 'Hebebühne + Hubwagen (standard)';
    const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Bestellung ${order.reference}</title>
    <style>body{font-family:Arial,sans-serif;margin:32px;color:#111;line-height:1.4}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:20px 0 8px}.muted{color:#555}.box{border:1px solid #ddd;border-radius:8px;padding:12px;margin:10px 0}table{width:100%;border-collapse:collapse;margin-top:8px}td,th{padding:8px 6px;border-bottom:1px solid #eee;text-align:left;font-size:13px}.right{text-align:right}.total{font-size:16px;font-weight:700}.mono{font-family:ui-monospace,SFMono-Regular,monospace}</style></head>
    <body>
      <h1>Brennholz Schneble GmbH — Bestellschein / virement SEPA</h1>
      <p class="muted">Referenz <strong class="mono">${order.reference}</strong> · ${new Date(order.createdAtIso).toLocaleString('de-DE')} · Status: Warten auf Überweisung</p>
      <div class="box"><h2>Kunde / Lieferung</h2>
        <div>${order.customer.fullName}</div><div>${order.customer.address}</div><div>${order.customer.postalCode} ${order.customer.city}</div>
        <div>${order.customer.email} · ${order.customer.phone}</div>
        <div>Zeitfenster : ${slotLabel} · Accès : ${accessLabel}</div>
        ${order.deliveryZone ? `<div>Zone : ${order.deliveryZone} (${order.deliveryDelay || ''})</div>` : ''}
        ${order.customer.deliveryNotes ? `<div>Hinweise : ${order.customer.deliveryNotes}</div>` : ''}
      </div>
      <div class="box"><h2>Artikel</h2>
        <table><thead><tr><th>Produkt</th><th>Qté</th><th class="right">Gesamt</th></tr></thead><tbody>
        ${order.items.map((item) => `<tr><td>${item.name} (${item.length})</td><td>${item.quantity}</td><td class="right">${formatEur(item.unitPriceEur * item.quantity)}</td></tr>`).join('')}
        </tbody></table>
        <p class="right">Zwischensumme: <strong>${formatEur(order.subtotalEur)}</strong></p>
        <p class="right">Lieferung : <strong>${order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}</strong></p>
        <p class="right total">Gesamt à virer : ${formatEur(order.totalEur)}</p>
      </div>
      <div class="box"><h2>Kontaktdaten bancaires (virement SEPA)</h2>
        <div>Titulaire : <strong>${bank.accountHolder}</strong></div>
        <div>Bank : ${bank.bankName}</div>
        <div>IBAN : <strong class="mono">${bank.iban}</strong></div>
        <div>BIC : <strong class="mono">${bank.bic}</strong></div>
        <div>Zahlungsreferenz : <strong class="mono">${order.reference}</strong></div>
      </div>
      <p class="muted">Registre : ${BANK_COORDINATES.siret} · TVA ${BANK_COORDINATES.vatNumber}</p>
      <script>window.onload=()=>{window.print();}</script>
    </body></html>`;
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(html);
    w.document.close();
  };

  const handleDownloadReceipt = (order: OrderRecord) => {
    const slotLabel =
      order.customer.deliverySlot === 'matin'
        ? 'Vormittag (08:00–12:00)'
        : order.customer.deliverySlot === 'apres-midi'
        ? 'Nachmittag (12:00–18:00)'
        : 'Egal';
    const accessLabel =
      order.customer.deliveryAccess === 'a_preciser'
        ? 'Accès à préciser'
        : 'Hebebühne + Hubwagen (standard)';
    const lines = [
      `BON DE COMMANDE & RIB SEPA — BRENNHOLZ SCHNEBLE GMBH SAS`,
      `Registre : ${BANK_COORDINATES.siret} | TVA : ${BANK_COORDINATES.vatNumber}`,
      `Bestellreferenz: ${order.reference}`,
      `Datum : ${new Date(order.createdAtIso).toLocaleString('de-DE')}`,
      `Status: Warten auf Überweisung bancaire SEPA`,
      ``,
      `CLIENT & LIVRAISON`,
      `${order.customer.fullName}`,
      `${order.customer.address}`,
      `${order.customer.postalCode} ${order.customer.city}`,
      `Tél : ${order.customer.phone} | E-Mail : ${order.customer.email}`,
      `Zeitfenster : ${slotLabel} | Accès : ${accessLabel}`,
      order.deliveryZone ? `Zone : ${order.deliveryZone}` : '',
      order.deliveryDelay ? `Lieferzeit estimé : ${order.deliveryDelay}` : '',
      order.customer.deliveryNotes ? `Instructions : ${order.customer.deliveryNotes}` : '',
      ``,
      `ARTICLES`,
      ...order.items.map(
        (item) =>
          `- ${item.name} (${item.length}) x${item.quantity} : ${formatEur(
            item.unitPriceEur * item.quantity
          )}`
      ),
      `Zwischensumme: ${formatEur(order.subtotalEur)}`,
      `Palettenlieferung: ${order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}`,
      `GESAMT inkl. MwSt. ZU ZAHLEN: ${formatEur(order.totalEur)}`,
      ``,
      `BANKVERBINDUNG (SEPA-ÜBERWEISUNG)`,
      `Kontoinhaber: ${bank.accountHolder}`,
      `Bank: ${bank.bankName}`,
      `IBAN: ${bank.iban}`,
      `BIC: ${bank.bic}`,
      `Verwendungszweck (Pflicht): ${order.reference}`,
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bestellung-${order.reference}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Warenkorb und SEPA-Zahlung"
      onClick={handleClose}
    >
      <div
        className="flex h-[100dvh] w-full max-w-[440px] flex-col border-l border-[#E3E6E3] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E3E6E3] bg-white px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {(step === 'shipping' || step === 'history') && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Zurück zum Warenkorb"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E3E6E3] text-[#1A1D1A] hover:bg-[#F6F7F5]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="text-lg font-bold tracking-tight text-[#1A1D1A]">
              {step === 'cart' && 'Ihr Warenkorb'}
              {step === 'shipping' && 'Lieferadresse'}
              {step === 'payment' && 'Zahlung per SEPA-Überweisung'}
              {step === 'history' && 'Gespeicherte Bestellungen'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Warenkorb schließen"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3E6E3] text-[#1A1D1A] hover:bg-[#F6F7F5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {step !== 'history' && (
          <div className="border-b border-[#E3E6E3] bg-white px-4 py-3 sm:px-6">
            <ol className="grid grid-cols-3 gap-2">
              {STEPS.map((s, index) => {
                const status =
                  index < activeStepIndex ? 'done' : index === activeStepIndex ? 'current' : 'upcoming';
                return (
                  <li key={s.id} className="min-w-0">
                    <div className={`flex items-center gap-1.5 rounded-lg px-1.5 py-2 sm:gap-2 sm:px-2 ${status === 'current' ? 'bg-[#D96B27]/5' : ''}`}>
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold sm:h-6 sm:w-6 sm:text-[11px] ${
                          status === 'done'
                            ? 'bg-[#D96B27] text-white'
                            : status === 'current'
                            ? 'border border-[#215732] text-[#D96B27]'
                            : 'border border-[#E3E6E3] text-slate-400'
                        }`}
                      >
                        {status === 'done' ? '✓' : index + 1}
                      </span>
                      <span className={`min-w-0 truncate text-[10px] font-semibold sm:text-xs ${status === 'upcoming' ? 'text-slate-400' : 'text-slate-800'}`}>
                        {s.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-lg font-bold text-[#1A1D1A]">Ihr Warenkorb ist leer</p>
                  <p className="mt-2 text-sm text-[#5C6760]">
                    Wählen Sie Brennholz oder eine Palette, um Ihre Bestellung zu starten.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C25A1A]"
                  >
                    Zum Sortiment
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#E3E6E3] bg-white px-4 py-3 text-xs text-[#5C6760]">
                    {remainingForFreeShipping > 0 ? (
                      <span>
                        Noch{' '}
                        <strong className="font-mono font-semibold text-[#1A1D1A] tabular-nums">
                          {formatEur(remainingForFreeShipping)}
                        </strong>{' '}
                        hinzufügen für kostenlose Palettenlieferung.
                      </span>
                    ) : (
                      <span className="font-semibold text-[#D96B27]">
                        Palettenlieferung kostenlos für Ihre Bestellung.
                      </span>
                    )}
                  </div>

                  <ul className="divide-y divide-slate-200 rounded-xl border border-[#E3E6E3] bg-white">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-20 w-20 shrink-0 rounded-lg bg-slate-100 object-cover sm:h-20 sm:w-24"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold leading-snug text-[#1A1D1A]">{item.name}</h3>
                              <p className="mt-0.5 text-xs text-[#6B756D]">
                                Coupe {item.length} · {formatEur(item.unitPriceEur)} {item.unitLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Retirer ${item.name}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#6B756D] hover:bg-slate-100 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-md border border-slate-300 bg-[#F6F7F5]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Diminuer la quantité"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#1A1D1A] hover:bg-white"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="Augmenter la quantité"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#1A1D1A] hover:bg-white"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-[#1A1D1A] tabular-nums">
                              {formatEur(item.unitPriceEur * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {savedOrders.length > 0 && (
                <div className="mt-8 border-t border-[#E3E6E3] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep('history')}
                    className="text-xs font-semibold text-[#D96B27] underline-offset-4 hover:underline"
                  >
                    Frühere Bestellungen ansehen ({savedOrders.length})
                  </button>
                </div>
              )}
            </>
          )}

          {step === 'shipping' && (
            <form id="shipping-form" onSubmit={handleCustomerSubmit} className="space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-[#5C6760]">
                  Name et prénom *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Claire Moreau"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#5C6760]">
                    E-Mail-Adresse *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="claire@exemple.fr"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#5C6760]">
                    Telefon (SMS livreur) *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="06 12 34 56 78"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-xs font-semibold text-[#5C6760]">
                  Lieferadresse *
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="Musterstraße 14"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label htmlFor="postalCode" className="block text-xs font-semibold text-[#5C6760]">
                    Postleitzahl *
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    value={customer.postalCode}
                    onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value.replace(/\D/g, '').slice(0, 5) })}
                    placeholder="21000"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-[#1A1D1A] tabular-nums focus:border-[#D96B27] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="city" className="block text-xs font-semibold text-[#5C6760]">
                    Stadt *
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Dijon"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                  />
                </div>
              </div>

              <div className={`rounded-xl border p-4 text-sm ${shippingQuote.valid ? 'border-[#215732]/20 bg-[#D96B27]/[0.03]' : 'border-[#E3E6E3] bg-white'}`}>
                {shippingQuote.valid ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[#1A1D1A]">{shippingQuote.zone}</p>
                      <p className="font-mono text-xs font-semibold text-[#D96B27] tabular-nums">
                        {shippingQuote.isFreeShipping ? 'Kostenlose Lieferung' : formatEur(shippingQuote.shippingEur)}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#5C6760]">
                      Lieferzeit estimé : <span className="font-medium text-slate-800">{shippingQuote.delay}</span>
                    </p>
                    <p className="mt-1 text-xs text-[#5C6760]">{shippingQuote.note}</p>
                    {shippingQuote.isFreeShipping && (
                      <p className="mt-2 text-xs font-medium text-[#D96B27]">Kostenlose Lieferung ab {formatEur(FREE_SHIPPING_THRESHOLD_EUR)} Bestellwert.</p>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-[#5C6760]">
                    Geben Sie Ihre Postleitzahl ein, um Lieferkosten und Lieferzeit zu berechnen.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="deliverySlot" className="block text-xs font-semibold text-[#5C6760]">
                    Zeitfenster préféré
                  </label>
                  <select
                    id="deliverySlot"
                    value={customer.deliverySlot}
                    onChange={(e) => setCustomer({ ...customer, deliverySlot: e.target.value as DeliverySlot })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                  >
                    <option value="indifferent">Egal</option>
                    <option value="matin">Vormittag (08:00–12:00)</option>
                    <option value="apres-midi">Nachmittag (12:00–18:00)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="deliveryAccess" className="block text-xs font-semibold text-[#5C6760]">
                    Lieferzugang
                  </label>
                  <select
                    id="deliveryAccess"
                    value={customer.deliveryAccess}
                    onChange={(e) => setCustomer({ ...customer, deliveryAccess: e.target.value as DeliveryAccess })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                  >
                    <option value="hayon_transpalette">Hebebühne + Hubwagen (standard)</option>
                    <option value="a_preciser">Noch zu klären (accès difficile)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="deliveryNotes"
                  className="block text-xs font-semibold text-[#5C6760]"
                >
                  Remarques d’accès (portail, largeur, code)
                </label>
                <textarea
                  id="deliveryNotes"
                  rows={2}
                  value={customer.deliveryNotes}
                  onChange={(e) => setCustomer({ ...customer, deliveryNotes: e.target.value })}
                  placeholder="Cour gravillonnée, portail 3,5 m, code 1234..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1A1D1A] focus:border-[#D96B27] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#E3E6E3] bg-white p-4">
                <p className="text-xs font-semibold text-[#5C6760]">Zusammenfassung</p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#5C6760]">
                  {items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-3">
                      <span className="truncate">{item.name} ({item.length}) × {item.quantity}</span>
                      <span className="font-mono tabular-nums text-[#1A1D1A]">{formatEur(item.unitPriceEur * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs">
                  <div className="flex justify-between text-[#5C6760]"><span>Zwischensumme</span><span className="font-mono tabular-nums text-[#1A1D1A]">{formatEur(subtotal)}</span></div>
                  <div className="flex justify-between text-[#5C6760]"><span>Lieferung palette</span><span className="font-mono tabular-nums text-[#1A1D1A]">{shipping === 0 ? 'Kostenlos' : formatEur(shipping)}</span></div>
                  <div className="flex justify-between pt-1 text-sm font-bold text-[#1A1D1A]"><span>Gesamt inkl. MwSt.</span><span className="font-mono tabular-nums">{formatEur(total)}</span></div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E3E6E3] bg-white p-4 text-xs leading-relaxed text-[#5C6760]">
                Mode de règlement :{' '}
                <strong className="text-[#1A1D1A]">SEPA-Überweisung SEPA (IBAN / BIC)</strong>.
                Les coordonnées complètes et Ihre référence unique s’afficheront à l’étape suivante.
              </div>
            </form>
          )}

          {step === 'payment' && activeOrder && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-[#215732]/25 bg-white p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D96B27]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#1A1D1A]">
                    Bestellung #{activeOrder.reference} gespeichert
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C6760]">
                    En attente de Ihre virement SEPA de{' '}
                    <span className="font-mono font-bold text-[#1A1D1A] tabular-nums">
                      {formatEur(activeOrder.totalEur)}
                    </span>
                    . Ihr Holz ist 5 Werktage reserviert.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#5C6760]">
                  Angaben für Ihre Banküberweisung:
                </p>
                <CopyField
                  label="Referenz obligatoire du virement"
                  value={activeOrder.reference}
                  highlight
                />
                <CopyField
                  label="Betrag exact à virer"
                  value={formatEur(activeOrder.totalEur)}
                  highlight
                />
                <CopyField
                  label="Empfänger (Titulaire)"
                  value={bank.accountHolder}
                  mono={false}
                />
                <CopyField label="IBAN" value={bank.iban} />
                <CopyField label="BIC / SWIFT" value={bank.bic} />
                <CopyField label="Bank" value={bank.bankName} mono={false} />
              </div>

              <div className="rounded-xl border border-[#E3E6E3] bg-white p-4 text-xs text-[#5C6760]">
                <p className="font-semibold text-[#1A1D1A]">Voraussichtliche Lieferung:</p>
                <p className="mt-1">
                  {activeOrder.customer.fullName} — {activeOrder.customer.address},{' '}
                  {activeOrder.customer.postalCode} {activeOrder.customer.city}
                </p>
                <p className="mt-1 text-[#6B756D]">
                  Zeitfenster : {activeOrder.customer.deliverySlot === 'matin' ? 'Vormittag (08:00–12:00)' : activeOrder.customer.deliverySlot === 'apres-midi' ? 'Nachmittag (12:00–18:00)' : 'Egal'}
                  {' · '}
                  {activeOrder.customer.deliveryAccess === 'a_preciser' ? 'Accès à préciser' : 'Hebebühne + Hubwagen'}
                </p>
                {(activeOrder.deliveryZone || activeOrder.deliveryDelay) && (
                  <p className="mt-1 text-[#6B756D]">
                    {activeOrder.deliveryZone ? activeOrder.deliveryZone : ''}{activeOrder.deliveryZone && activeOrder.deliveryDelay ? ' · ' : ''}{activeOrder.deliveryDelay ? activeOrder.deliveryDelay : ''}
                  </p>
                )}
                <ul className="mt-3 space-y-1 border-t border-slate-100 pt-2.5">
                  {activeOrder.items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-2">
                      <span>
                        {item.name} ({item.length}) × {item.quantity}
                      </span>
                      <span className="font-mono font-medium tabular-nums text-[#1A1D1A]">
                        {formatEur(item.unitPriceEur * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handlePrintReceipt(activeOrder)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-xs font-semibold text-[#1A1D1A] hover:border-slate-900"
                >
                  <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Drucken / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadReceipt(activeOrder)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-xs font-semibold text-[#1A1D1A] hover:border-slate-900"
                >
                  <span>Télécharger (.txt)</span>
                </button>
              </div>
            </div>
          )}

          {step === 'history' && (
            <div className="space-y-4">
              {savedOrders.map((order) => (
                <div
                  key={order.reference}
                  className="rounded-xl border border-[#E3E6E3] bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-[#1A1D1A]">
                      #{order.reference}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#D96B27] tabular-nums">
                      {formatEur(order.totalEur)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B756D]">
                    {new Date(order.createdAtIso).toLocaleDateString('de-DE')} ·{' '}
                    {order.customer.postalCode} {order.customer.city}
                  </p>
                  <div className="mt-3 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOrder(order);
                        setStep('payment');
                      }}
                      className="text-xs font-semibold text-[#D96B27] underline-offset-4 hover:underline"
                    >
                      Afficher l’IBAN / BIC
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadReceipt(order)}
                      className="text-xs font-semibold text-[#5C6760] underline-offset-4 hover:underline"
                    >
                      Télécharger (.txt)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {step === 'cart' && items.length > 0 && (
          <div className="border-t border-[#E3E6E3] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C6760]">
                <dt>Zwischensumme bois</dt>
                <dd className="font-mono font-medium tabular-nums text-[#1A1D1A]">
                  {formatEur(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#5C6760]">
                <dt>{shippingQuote.valid ? 'Palettenlieferung' : 'Lieferung (geschätzt)'}</dt>
                <dd className="font-mono font-medium tabular-nums text-[#1A1D1A]">
                  {shipping === 0 ? 'Kostenlos' : formatEur(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2.5 text-base font-bold text-[#1A1D1A]">
                <dt>Gesamt inkl. MwSt.</dt>
                <dd className="font-mono tabular-nums">{formatEur(total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setStep('shipping')}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A]"
            >
              Bestellung starten
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#6B756D]">
              Zahlung pro virement SEPA · Referenz unique · Bois sec &lt; 18 % · Lieferung palette
            </p>
          </div>
        )}

        {step === 'shipping' && (
          <div className="border-t border-[#E3E6E3] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#1A1D1A]">
              <span>Gesamt à virer</span>
              <span className="font-mono tabular-nums">{formatEur(total)}</span>
            </div>
            <button
              type="submit"
              form="shipping-form"
              disabled={isSubmitting}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#D96B27] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A] disabled:cursor-not-allowed disabled:opacity-70 sm:px-5"
            >
              {isSubmitting ? 'Bestellung wird gespeichert…' : 'Bestellung abschicken · IBAN / BIC erhalten'}
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#6B756D]">
              IBAN/BIC werden nach Bestätigung angezeigt · Bestellung in der Datenbank gespeichert
            </p>
          </div>
        )}

        {step === 'payment' && (
          <div className="border-t border-[#E3E6E3] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6">
            <button
              type="button"
              onClick={handleClose}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A]"
            >
              Terminer et revenir à la boutique
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
