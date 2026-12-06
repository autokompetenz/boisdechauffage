import { ArrowLeft, CheckCircle2, Minus, Plus, Printer, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BANK_COORDINATES,
  FREE_SHIPPING_THRESHOLD_EUR,
  STANDARD_SHIPPING_EUR,
  formatEur,
} from '../data/products';
import { CartItem, CustomerDetails, OrderRecord } from '../types/shop';
import { CopyField } from './CopyField';

type DrawerStep = 'cart' | 'shipping' | 'payment' | 'history';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  savedOrders: OrderRecord[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCreateOrder: (customer: CustomerDetails) => OrderRecord;
}

const INITIAL_CUSTOMER: CustomerDetails = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  postalCode: '',
  city: '',
  deliveryNotes: '',
};

export function CartDrawer({
  isOpen,
  items,
  savedOrders,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCreateOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customer, setCustomer] = useState<CustomerDetails>(INITIAL_CUSTOMER);
  const [formError, setFormError] = useState<string | null>(null);
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);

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
  const shipping =
    items.length === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD_EUR
      ? 0
      : STANDARD_SHIPPING_EUR;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_EUR - subtotal);

  const handleClose = () => {
    if (step === 'payment') {
      setStep('cart');
    }
    onClose();
  };

  const handleCustomerSubmit = (e: React.FormEvent) => {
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
    const createdOrder = onCreateOrder({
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
  };

  const handleDownloadReceipt = (order: OrderRecord) => {
    const lines = [
      `BON DE COMMANDE & RIB SEPA — FORET & FOYER SAS`,
      `SIRET : ${BANK_COORDINATES.siret} | TVA : ${BANK_COORDINATES.vatNumber}`,
      `Référence commande : ${order.reference}`,
      `Date : ${new Date(order.createdAtIso).toLocaleString('fr-FR')}`,
      `Statut : En attente de virement bancaire SEPA`,
      ``,
      `CLIENT & LIVRAISON`,
      `${order.customer.fullName}`,
      `${order.customer.address}`,
      `${order.customer.postalCode} ${order.customer.city}`,
      `Tél : ${order.customer.phone} | Email : ${order.customer.email}`,
      order.customer.deliveryNotes ? `Instructions : ${order.customer.deliveryNotes}` : '',
      ``,
      `ARTICLES`,
      ...order.items.map(
        (item) =>
          `- ${item.name} (${item.length}) x${item.quantity} : ${formatEur(
            item.unitPriceEur * item.quantity
          )}`
      ),
      `Sous-total : ${formatEur(order.subtotalEur)}`,
      `Livraison palette : ${order.shippingEur === 0 ? 'Offerte' : formatEur(order.shippingEur)}`,
      `TOTAL TTC A REGLER : ${formatEur(order.totalEur)}`,
      ``,
      `COORDONNEES BANCAIRES (VIREMENT SEPA)`,
      `Titulaire : ${BANK_COORDINATES.accountHolder}`,
      `Banque : ${BANK_COORDINATES.bankName}`,
      `IBAN : ${BANK_COORDINATES.iban}`,
      `BIC : ${BANK_COORDINATES.bic}`,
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
        className="flex h-[100dvh] w-full max-w-lg flex-col border-l border-slate-200 bg-slate-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            {(step === 'shipping' || step === 'history') && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Retour au panier"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-900 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              {step === 'cart' && 'Votre panier'}
              {step === 'shipping' && 'Adresse de livraison'}
              {step === 'payment' && 'Règlement par virement IBAN'}
              {step === 'history' && 'Commandes enregistrées'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer le panier"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-900 hover:bg-slate-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-lg font-bold text-slate-900">Votre panier est vide</p>
                  <p className="mt-2 text-sm text-slate-600">
                    Sélectionnez une essence de bois sec ou une palette pour commencer votre
                    commande.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#164E38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113D2B]"
                  >
                    Parcourir le catalogue
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                    {remainingForFreeShipping > 0 ? (
                      <span>
                        Ajoutez encore{' '}
                        <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                          {formatEur(remainingForFreeShipping)}
                        </strong>{' '}
                        pour bénéficier de la livraison sur palette offerte.
                      </span>
                    ) : (
                      <span className="font-semibold text-[#164E38]">
                        Livraison sur palette offerte appliquée à votre commande.
                      </span>
                    )}
                  </div>

                  <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-4 p-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-20 w-24 shrink-0 rounded-lg bg-slate-100 object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-slate-900">{item.name}</h3>
                              <p className="mt-0.5 text-xs text-slate-500">
                                Coupe {item.length} · {formatEur(item.unitPriceEur)} {item.unitLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Retirer ${item.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Diminuer la quantité"
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-900 hover:bg-white"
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
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-900 hover:bg-white"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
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
                <div className="mt-8 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={() => setStep('history')}
                    className="text-xs font-semibold text-[#164E38] underline-offset-4 hover:underline"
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
                <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700">
                  Nom et prénom *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Claire Moreau"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700">
                    Adresse e-mail *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="claire@exemple.fr"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-700">
                    Téléphone (pour SMS livreur) *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="06 12 34 56 78"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="block text-xs font-semibold text-slate-700">
                  Adresse de livraison *
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="14 rue des Tilleuls"
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label htmlFor="postalCode" className="block text-xs font-semibold text-slate-700">
                    Code postal *
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    required
                    value={customer.postalCode}
                    onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                    placeholder="21000"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-[#164E38] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="city" className="block text-xs font-semibold text-slate-700">
                    Ville *
                  </label>
                  <input
                    id="city"
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Dijon"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="deliveryNotes"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Accès camion / remarques (largeur portail, code)
                </label>
                <textarea
                  id="deliveryNotes"
                  rows={2}
                  value={customer.deliveryNotes}
                  onChange={(e) => setCustomer({ ...customer, deliveryNotes: e.target.value })}
                  placeholder="Cour gravillonnée, accès portail 3,5 m..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#164E38] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
                Mode de règlement sélectionné :{' '}
                <strong className="text-slate-900">Virement bancaire SEPA (IBAN / BIC)</strong>.
                Les coordonnées complètes et votre référence unique s’afficheront à l’étape suivante.
              </div>
            </form>
          )}

          {step === 'payment' && activeOrder && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl border border-[#164E38]/25 bg-white p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#164E38]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Commande #{activeOrder.reference} enregistrée
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    En attente de votre virement SEPA de{' '}
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatEur(activeOrder.totalEur)}
                    </span>
                    . Votre bois est réservé pendant 5 jours ouvrés.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-600">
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
                  value={BANK_COORDINATES.accountHolder}
                  mono={false}
                />
                <CopyField label="IBAN" value={BANK_COORDINATES.iban} />
                <CopyField label="BIC / SWIFT" value={BANK_COORDINATES.bic} />
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
                <p className="font-semibold text-slate-900">Livraison prévue pour :</p>
                <p className="mt-1">
                  {activeOrder.customer.fullName} — {activeOrder.customer.address},{' '}
                  {activeOrder.customer.postalCode} {activeOrder.customer.city}
                </p>
                <ul className="mt-3 space-y-1 border-t border-slate-100 pt-2.5">
                  {activeOrder.items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-2">
                      <span>
                        {item.name} ({item.length}) × {item.quantity}
                      </span>
                      <span className="font-mono font-medium tabular-nums text-slate-900">
                        {formatEur(item.unitPriceEur * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadReceipt(activeOrder)}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-slate-900 whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Télécharger le RIB &amp; bon de commande (.txt)</span>
                </button>
              </div>
            </div>
          )}

          {step === 'history' && (
            <div className="space-y-4">
              {savedOrders.map((order) => (
                <div
                  key={order.reference}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900">
                      #{order.reference}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#164E38] tabular-nums">
                      {formatEur(order.totalEur)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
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
                      className="text-xs font-semibold text-[#164E38] underline-offset-4 hover:underline"
                    >
                      Afficher l’IBAN / BIC
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadReceipt(order)}
                      className="text-xs font-semibold text-slate-600 underline-offset-4 hover:underline"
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
          <div className="border-t border-slate-200 bg-white px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <dt>Sous-total bois</dt>
                <dd className="font-mono font-medium tabular-nums text-slate-900">
                  {formatEur(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-slate-600">
                <dt>Livraison sur palette</dt>
                <dd className="font-mono font-medium tabular-nums text-slate-900">
                  {shipping === 0 ? 'Offerte' : formatEur(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2.5 text-base font-bold text-slate-900">
                <dt>Total TTC</dt>
                <dd className="font-mono tabular-nums">{formatEur(total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setStep('shipping')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#164E38] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B]"
            >
              Lancer la commande
            </button>
          </div>
        )}

        {step === 'shipping' && (
          <div className="border-t border-slate-200 bg-white px-6 py-5">
            <div className="mb-3 flex items-center justify-between text-sm font-bold text-slate-900">
              <span>Total à virer</span>
              <span className="font-mono tabular-nums">{formatEur(total)}</span>
            </div>
            <button
              type="submit"
              form="shipping-form"
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#164E38] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B]"
            >
              Valider la commande · Obtenir l’IBAN / BIC
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="border-t border-slate-200 bg-white px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#164E38] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B]"
            >
              Terminer et revenir à la boutique
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
