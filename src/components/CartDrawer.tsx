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
  { id: 'cart', label: 'Panier' },
  { id: 'shipping', label: 'Lieferung' },
  { id: 'payment', label: 'Confirmation' },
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
      setFormError('Veuillez renseigner votre nom, adresse e-mail et numéro de téléphone.');
      return;
    }
    if (!customer.address.trim() || !/^\d{5}$/.test(customer.postalCode.trim()) || !customer.city.trim()) {
      setFormError('Veuillez saisir une adresse complète avec un code postal français à 5 chiffres.');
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
      setFormError(err?.message || 'Impossible d’enregistrer la commande. Vérifiez votre connexion et réessayez.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintReceipt = (order: OrderRecord) => {
    const slotLabel = order.customer.deliverySlot === 'matin' ? 'Matin (8h–12h)' : order.customer.deliverySlot === 'apres-midi' ? 'Après-midi (12h–18h)' : 'Indifférent';
    const accessLabel = order.customer.deliveryAccess === 'a_preciser' ? 'Accès à préciser' : 'Hayon + transpalette (standard)';
    const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Commande ${order.reference}</title>
    <style>body{font-family:Arial,sans-serif;margin:32px;color:#111;line-height:1.4}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:20px 0 8px}.muted{color:#555}.box{border:1px solid #ddd;border-radius:8px;padding:12px;margin:10px 0}table{width:100%;border-collapse:collapse;margin-top:8px}td,th{padding:8px 6px;border-bottom:1px solid #eee;text-align:left;font-size:13px}.right{text-align:right}.total{font-size:16px;font-weight:700}.mono{font-family:ui-monospace,SFMono-Regular,monospace}</style></head>
    <body>
      <h1>Brennholz Schneble GmbH — Bon de commande / virement SEPA</h1>
      <p class="muted">Référence <strong class="mono">${order.reference}</strong> · ${new Date(order.createdAtIso).toLocaleString('fr-FR')} · Statut : En attente de virement</p>
      <div class="box"><h2>Client / Lieferung</h2>
        <div>${order.customer.fullName}</div><div>${order.customer.address}</div><div>${order.customer.postalCode} ${order.customer.city}</div>
        <div>${order.customer.email} · ${order.customer.phone}</div>
        <div>Zeitfenster : ${slotLabel} · Accès : ${accessLabel}</div>
        ${order.deliveryZone ? `<div>Zone : ${order.deliveryZone} (${order.deliveryDelay || ''})</div>` : ''}
        ${order.customer.deliveryNotes ? `<div>Notes : ${order.customer.deliveryNotes}</div>` : ''}
      </div>
      <div class="box"><h2>Articles</h2>
        <table><thead><tr><th>Produit</th><th>Qté</th><th class="right">Gesamt</th></tr></thead><tbody>
        ${order.items.map((item) => `<tr><td>${item.name} (${item.length})</td><td>${item.quantity}</td><td class="right">${formatEur(item.unitPriceEur * item.quantity)}</td></tr>`).join('')}
        </tbody></table>
        <p class="right">Zwischensumme : <strong>${formatEur(order.subtotalEur)}</strong></p>
        <p class="right">Lieferung : <strong>${order.shippingEur === 0 ? 'Offerte' : formatEur(order.shippingEur)}</strong></p>
        <p class="right total">Gesamt à virer : ${formatEur(order.totalEur)}</p>
      </div>
      <div class="box"><h2>Kontaktdaten bancaires (virement SEPA)</h2>
        <div>Titulaire : <strong>${bank.accountHolder}</strong></div>
        <div>Banque : ${bank.bankName}</div>
        <div>IBAN : <strong class="mono">${bank.iban}</strong></div>
        <div>BIC : <strong class="mono">${bank.bic}</strong></div>
        <div>Référence à indiquer : <strong class="mono">${order.reference}</strong></div>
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
        ? 'Matin (8h–12h)'
        : order.customer.deliverySlot === 'apres-midi'
        ? 'Après-midi (12h–18h)'
        : 'Indifférent';
    const accessLabel =
      order.customer.deliveryAccess === 'a_preciser'
        ? 'Accès à préciser'
        : 'Hayon + transpalette (standard)';
    const lines = [
      `BON DE COMMANDE & RIB SEPA — BRENNHOLZ SCHNEBLE GMBH SAS`,
      `Registre : ${BANK_COORDINATES.siret} | TVA : ${BANK_COORDINATES.vatNumber}`,
      `Référence commande : ${order.reference}`,
      `Date : ${new Date(order.createdAtIso).toLocaleString('fr-FR')}`,
      `Statut : En attente de virement bancaire SEPA`,
      ``,
      `CLIENT & LIVRAISON`,
      `${order.customer.fullName}`,
      `${order.customer.address}`,
      `${order.customer.postalCode} ${order.customer.city}`,
      `Tél : ${order.customer.phone} | E-Mail : ${order.customer.email}`,
      `Zeitfenster : ${slotLabel} | Accès : ${accessLabel}`,
      order.deliveryZone ? `Zone : ${order.deliveryZone}` : '',
      order.deliveryDelay ? `Délai estimé : ${order.deliveryDelay}` : '',
      order.customer.deliveryNotes ? `Instructions : ${order.customer.deliveryNotes}` : '',
      ``,
      `ARTICLES`,
      ...order.items.map(
        (item) =>
          `- ${item.name} (${item.length}) x${item.quantity} : ${formatEur(
            item.unitPriceEur * item.quantity
          )}`
      ),
      `Zwischensumme : ${formatEur(order.subtotalEur)}`,
      `Lieferung palette : ${order.shippingEur === 0 ? 'Offerte' : formatEur(order.shippingEur)}`,
      `TOTAL TTC A REGLER : ${formatEur(order.totalEur)}`,
      ``,
      `COORDONNEES BANCAIRES (VIREMENT SEPA)`,
      `Titulaire : ${bank.accountHolder}`,
      `Banque : ${bank.bankName}`,
      `IBAN : ${bank.iban}`,
      `BIC : ${bank.bic}`,
      `Libellé obligatoire du virement : ${order.reference}`,
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commande-${order.reference}.txt`;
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
      aria-label="Panier et règlement par virement IBAN"
      onClick={handleClose}
    >
      <div
        className="flex h-[100dvh] w-full max-w-[440px] flex-col border-l border-[#E5E4E0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E5E4E0] bg-white px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {(step === 'shipping' || step === 'history') && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Zurück au panier"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E4E0] text-[#141413] hover:bg-[#F7F7F5]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="text-lg font-bold tracking-tight text-[#141413]">
              {step === 'cart' && 'Ihr Warenkorb'}
              {step === 'shipping' && 'Adresse de livraison'}
              {step === 'payment' && 'Règlement par virement IBAN'}
              {step === 'history' && 'Commandes enregistrées'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Schließen le panier"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E4E0] text-[#141413] hover:bg-[#F7F7F5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {step !== 'history' && (
          <div className="border-b border-[#E5E4E0] bg-white px-4 py-3 sm:px-6">
            <ol className="grid grid-cols-3 gap-2">
              {STEPS.map((s, index) => {
                const status =
                  index < activeStepIndex ? 'done' : index === activeStepIndex ? 'current' : 'upcoming';
                return (
                  <li key={s.id} className="min-w-0">
                    <div className={`flex items-center gap-2 rounded-lg px-2 py-2 ${status === 'current' ? 'bg-[#B84A14]/5' : ''}`}>
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          status === 'done'
                            ? 'bg-[#B84A14] text-white'
                            : status === 'current'
                            ? 'border border-[#164E38] text-[#B84A14]'
                            : 'border border-[#E5E4E0] text-slate-400'
                        }`}
                      >
                        {status === 'done' ? '✓' : index + 1}
                      </span>
                      <span className={`truncate text-[11px] font-semibold sm:text-xs ${status === 'upcoming' ? 'text-slate-400' : 'text-slate-800'}`}>
                        {s.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-lg font-bold text-[#141413]">Ihr Warenkorb est vide</p>
                  <p className="mt-2 text-sm text-[#52525B]">
                    Sélectionnez une essence de bois sec ou une palette pour commencer votre
                    commande.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#B84A14] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E3D0E]"
                  >
                    Parcourir le catalogue
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#E5E4E0] bg-white px-4 py-3 text-xs text-[#52525B]">
                    {remainingForFreeShipping > 0 ? (
                      <span>
                        Ajoutez encore{' '}
                        <strong className="font-mono font-semibold text-[#141413] tabular-nums">
                          {formatEur(remainingForFreeShipping)}
                        </strong>{' '}
                        pour bénéficier de la livraison sur palette offerte.
                      </span>
                    ) : (
                      <span className="font-semibold text-[#B84A14]">
                        Lieferung sur palette offerte appliquée à votre commande.
                      </span>
                    )}
                  </div>

                  <ul className="divide-y divide-slate-200 rounded-xl border border-[#E5E4E0] bg-white">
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
                              <h3 className="text-sm font-semibold leading-snug text-[#141413]">{item.name}</h3>
                              <p className="mt-0.5 text-xs text-[#71717A]">
                                Coupe {item.length} · {formatEur(item.unitPriceEur)} {item.unitLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Retirer ${item.name}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-[#71717A] hover:bg-slate-100 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-md border border-slate-300 bg-[#F7F7F5]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Diminuer la quantité"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-white"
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
                                className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-white"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-[#141413] tabular-nums">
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
                <div className="mt-8 border-t border-[#E5E4E0] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep('history')}
                    className="text-xs font-semibold text-[#B84A14] underline-offset-4 hover:underline"
                  >
                    Consulter mes commandes précédentes ({savedOrders.length})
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
                <label htmlFor="fullName" className="block text-xs font-semibold text-[#52525B]">
                  Nom et prénom *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Claire Moreau"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#52525B]">
                    Adresse e-mail *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="claire@exemple.fr"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#52525B]">
                    Telefon (SMS livreur) *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="06 12 34 56 78"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-xs font-semibold text-[#52525B]">
                  Adresse de livraison *
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="14 rue des Tilleuls"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label htmlFor="postalCode" className="block text-xs font-semibold text-[#52525B]">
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
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-[#141413] tabular-nums focus:border-[#B84A14] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="city" className="block text-xs font-semibold text-[#52525B]">
                    Stadt *
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Dijon"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                  />
                </div>
              </div>

              <div className={`rounded-xl border p-4 text-sm ${shippingQuote.valid ? 'border-[#164E38]/20 bg-[#B84A14]/[0.03]' : 'border-[#E5E4E0] bg-white'}`}>
                {shippingQuote.valid ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[#141413]">{shippingQuote.zone}</p>
                      <p className="font-mono text-xs font-semibold text-[#B84A14] tabular-nums">
                        {shippingQuote.isFreeShipping ? 'Lieferung offerte' : formatEur(shippingQuote.shippingEur)}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-[#52525B]">
                      Délai estimé : <span className="font-medium text-slate-800">{shippingQuote.delay}</span>
                    </p>
                    <p className="mt-1 text-xs text-[#52525B]">{shippingQuote.note}</p>
                    {shippingQuote.isFreeShipping && (
                      <p className="mt-2 text-xs font-medium text-[#B84A14]">Franco appliqué (commande ≥ {formatEur(FREE_SHIPPING_THRESHOLD_EUR)}).</p>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-[#52525B]">
                    Saisissez votre code postal pour calculer automatiquement les frais et le délai de livraison.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="deliverySlot" className="block text-xs font-semibold text-[#52525B]">
                    Zeitfenster préféré
                  </label>
                  <select
                    id="deliverySlot"
                    value={customer.deliverySlot}
                    onChange={(e) => setCustomer({ ...customer, deliverySlot: e.target.value as DeliverySlot })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                  >
                    <option value="indifferent">Indifférent</option>
                    <option value="matin">Matin (8h–12h)</option>
                    <option value="apres-midi">Après-midi (12h–18h)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="deliveryAccess" className="block text-xs font-semibold text-[#52525B]">
                    Lieferzugang
                  </label>
                  <select
                    id="deliveryAccess"
                    value={customer.deliveryAccess}
                    onChange={(e) => setCustomer({ ...customer, deliveryAccess: e.target.value as DeliveryAccess })}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                  >
                    <option value="hayon_transpalette">Hayon + transpalette (standard)</option>
                    <option value="a_preciser">À préciser (accès difficile)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="deliveryNotes"
                  className="block text-xs font-semibold text-[#52525B]"
                >
                  Remarques d’accès (portail, largeur, code)
                </label>
                <textarea
                  id="deliveryNotes"
                  rows={2}
                  value={customer.deliveryNotes}
                  onChange={(e) => setCustomer({ ...customer, deliveryNotes: e.target.value })}
                  placeholder="Cour gravillonnée, portail 3,5 m, code 1234..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#141413] focus:border-[#B84A14] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-[#E5E4E0] bg-white p-4">
                <p className="text-xs font-semibold text-[#52525B]">Zusammenfassung</p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#52525B]">
                  {items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-3">
                      <span className="truncate">{item.name} ({item.length}) × {item.quantity}</span>
                      <span className="font-mono tabular-nums text-[#141413]">{formatEur(item.unitPriceEur * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs">
                  <div className="flex justify-between text-[#52525B]"><span>Zwischensumme</span><span className="font-mono tabular-nums text-[#141413]">{formatEur(subtotal)}</span></div>
                  <div className="flex justify-between text-[#52525B]"><span>Lieferung palette</span><span className="font-mono tabular-nums text-[#141413]">{shipping === 0 ? 'Offerte' : formatEur(shipping)}</span></div>
                  <div className="flex justify-between pt-1 text-sm font-bold text-[#141413]"><span>Gesamt TTC</span><span className="font-mono tabular-nums">{formatEur(total)}</span></div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E4E0] bg-white p-4 text-xs leading-relaxed text-[#52525B]">
                Mode de règlement :{' '}
                <strong className="text-[#141413]">SEPA-Überweisung SEPA (IBAN / BIC)</strong>.
                Les coordonnées complètes et votre référence unique s’afficheront à l’étape suivante.
              </div>
            </form>
          )}

          {step === 'payment' && activeOrder && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-[#164E38]/25 bg-white p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B84A14]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#141413]">
                    Commande #{activeOrder.reference} enregistrée
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    En attente de votre virement SEPA de{' '}
                    <span className="font-mono font-bold text-[#141413] tabular-nums">
                      {formatEur(activeOrder.totalEur)}
                    </span>
                    . Votre bois est réservé pendant 5 jours ouvrés.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#52525B]">
                  Informations à reporter sur votre virement bancaire :
                </p>
                <CopyField
                  label="Référence obligatoire du virement"
                  value={activeOrder.reference}
                  highlight
                />
                <CopyField
                  label="Montant exact à virer"
                  value={formatEur(activeOrder.totalEur)}
                  highlight
                />
                <CopyField
                  label="Bénéficiaire (Titulaire)"
                  value={bank.accountHolder}
                  mono={false}
                />
                <CopyField label="IBAN" value={bank.iban} />
                <CopyField label="BIC / SWIFT" value={bank.bic} />
                <CopyField label="Banque" value={bank.bankName} mono={false} />
              </div>

              <div className="rounded-xl border border-[#E5E4E0] bg-white p-4 text-xs text-[#52525B]">
                <p className="font-semibold text-[#141413]">Lieferung prévue pour :</p>
                <p className="mt-1">
                  {activeOrder.customer.fullName} — {activeOrder.customer.address},{' '}
                  {activeOrder.customer.postalCode} {activeOrder.customer.city}
                </p>
                <p className="mt-1 text-[#71717A]">
                  Zeitfenster : {activeOrder.customer.deliverySlot === 'matin' ? 'Matin (8h–12h)' : activeOrder.customer.deliverySlot === 'apres-midi' ? 'Après-midi (12h–18h)' : 'Indifférent'}
                  {' · '}
                  {activeOrder.customer.deliveryAccess === 'a_preciser' ? 'Accès à préciser' : 'Hayon + transpalette'}
                </p>
                {(activeOrder.deliveryZone || activeOrder.deliveryDelay) && (
                  <p className="mt-1 text-[#71717A]">
                    {activeOrder.deliveryZone ? activeOrder.deliveryZone : ''}{activeOrder.deliveryZone && activeOrder.deliveryDelay ? ' · ' : ''}{activeOrder.deliveryDelay ? activeOrder.deliveryDelay : ''}
                  </p>
                )}
                <ul className="mt-3 space-y-1 border-t border-slate-100 pt-2.5">
                  {activeOrder.items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-2">
                      <span>
                        {item.name} ({item.length}) × {item.quantity}
                      </span>
                      <span className="font-mono font-medium tabular-nums text-[#141413]">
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
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-xs font-semibold text-[#141413] hover:border-slate-900"
                >
                  <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Imprimer / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadReceipt(activeOrder)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-center text-xs font-semibold text-[#141413] hover:border-slate-900"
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
                  className="rounded-xl border border-[#E5E4E0] bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-[#141413]">
                      #{order.reference}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#B84A14] tabular-nums">
                      {formatEur(order.totalEur)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#71717A]">
                    {new Date(order.createdAtIso).toLocaleDateString('fr-FR')} ·{' '}
                    {order.customer.postalCode} {order.customer.city}
                  </p>
                  <div className="mt-3 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOrder(order);
                        setStep('payment');
                      }}
                      className="text-xs font-semibold text-[#B84A14] underline-offset-4 hover:underline"
                    >
                      Afficher l’IBAN / BIC
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadReceipt(order)}
                      className="text-xs font-semibold text-[#52525B] underline-offset-4 hover:underline"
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
          <div className="border-t border-[#E5E4E0] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-[#52525B]">
                <dt>Zwischensumme bois</dt>
                <dd className="font-mono font-medium tabular-nums text-[#141413]">
                  {formatEur(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <dt>{shippingQuote.valid ? 'Lieferung sur palette' : 'Lieferung (estimée)'}</dt>
                <dd className="font-mono font-medium tabular-nums text-[#141413]">
                  {shipping === 0 ? 'Offerte' : formatEur(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2.5 text-base font-bold text-[#141413]">
                <dt>Gesamt TTC</dt>
                <dd className="font-mono tabular-nums">{formatEur(total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setStep('shipping')}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#B84A14] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9E3D0E]"
            >
              Lancer la commande
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#71717A]">
              Zahlung par virement SEPA · Référence unique · Bois sec &lt; 18 % · Lieferung palette
            </p>
          </div>
        )}

        {step === 'shipping' && (
          <div className="border-t border-[#E5E4E0] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#141413]">
              <span>Gesamt à virer</span>
              <span className="font-mono tabular-nums">{formatEur(total)}</span>
            </div>
            <button
              type="submit"
              form="shipping-form"
              disabled={isSubmitting}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#B84A14] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9E3D0E] disabled:cursor-not-allowed disabled:opacity-70 sm:px-5"
            >
              {isSubmitting ? 'Enregistrement de la commande…' : 'Bestellung abschicken · Obtenir l’IBAN / BIC'}
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[#71717A]">
              Kontaktdaten IBAN/BIC affichées après validation · Commande enregistrée en base
            </p>
          </div>
        )}

        {step === 'payment' && (
          <div className="border-t border-[#E5E4E0] bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6">
            <button
              type="button"
              onClick={handleClose}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#B84A14] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9E3D0E]"
            >
              Terminer et revenir à la boutique
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
