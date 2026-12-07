import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  BANK_COORDINATES,
  EUROPEAN_SPECIES,
  FREE_SHIPPING_THRESHOLD_EUR,
  PRODUCTS,
  STANDARD_SHIPPING_EUR,
  estimateDeliveryByPostalCode,
  formatEur,
} from '../data/products';
import { EuropeanSpeciesRow, Product, WoodGroup, WoodLength } from '../types/shop';
interface DeliveryPaymentSectionProps {
  onOpenCart: () => void;
}

export function DeliveryPaymentSection({ onOpenCart }: DeliveryPaymentSectionProps) {
  const [postalInput, setPostalInput] = useState('66919');
  const [estimate, setEstimate] = useState(() => estimateDeliveryByPostalCode('66919'));

  const handleEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstimate(estimateDeliveryByPostalCode(postalInput));
  };

  return (
    <div>
      {/* Section 03 — Logistique & Coordonnées bancaires officielles IBAN / BIC */}
      <section
        id="livraison"
        className="border-t border-slate-200 bg-slate-50/70 py-14 text-slate-900 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">
              03. Logistique palettisée
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Livraison sur palette avec hayon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Livraison sur palette, frais calculés selon votre code postal, offerte dès{' '}
              <span className="font-mono font-semibold text-[#164E38] tabular-nums">
                {formatEur(FREE_SHIPPING_THRESHOLD_EUR)}
              </span>{' '}
              d’achat. Dépose au transpalette devant votre garage ou abri (selon accès).
            </p>

            <form onSubmit={handleEstimateSubmit} className="mt-6">
              <label
                htmlFor="postal-estimator"
                className="block text-xs font-semibold text-slate-700"
              >
                Vérifier le délai selon votre code postal
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  id="postal-estimator"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={postalInput}
                  onChange={(e) => setPostalInput(e.target.value)}
                  placeholder="Ex. 21000"
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-[#164E38] focus:outline-none sm:max-w-[180px]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#164E38] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] whitespace-nowrap"
                >
                  Estimer
                </button>
              </div>
            </form>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
              {estimate.valid ? (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-600">{estimate.zone}</span>
                    <span className="font-mono text-xs font-semibold text-[#164E38] tabular-nums">
                      {estimate.delay}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{estimate.note}</p>
                </>
              ) : (
                <p className="text-sm text-red-700">{estimate.note}</p>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 text-xs sm:grid-cols-3">
              <div>
                <p className="font-mono font-bold text-[#164E38]">01</p>
                <p className="mt-1 font-semibold text-slate-900">Validation</p>
                <p className="mt-0.5 text-slate-600">Référence unique générée</p>
              </div>
              <div>
                <p className="font-mono font-bold text-[#164E38]">02</p>
                <p className="mt-1 font-semibold text-slate-900">Virement SEPA</p>
                <p className="mt-0.5 text-slate-600">Classique ou instantané</p>
              </div>
              <div>
                <p className="font-mono font-bold text-[#164E38]">03</p>
                <p className="mt-1 font-semibold text-slate-900">Expédition</p>
                <p className="mt-0.5 text-slate-600">Prise de RDV par SMS</p>
              </div>
            </div>
          </div>

          <div id="paiement" className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="border-b border-slate-200 pb-5">
                <p className="text-xs font-semibold tracking-wide text-[#164E38]">
                  Règlement sécurisé · Zone SEPA
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Paiement par virement bancaire
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Par sécurité et afin d’associer chaque règlement à un numéro de dossier unique,
                  nos coordonnées bancaires (IBAN et BIC) vous sont communiquées directement après
                  le lancement de votre commande.
                </p>
              </div>

              <ol className="mt-6 space-y-4 text-sm">
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">01</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Sélectionnez vos stères ou palettes
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Choisissez votre essence et votre longueur de coupe (25, 33 ou 50 cm), puis
                      renseignez votre adresse de livraison.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">02</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Obtenez immédiatement l’IBAN, le BIC et votre référence
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Dès que vous lancez la commande, l’écran de confirmation affiche notre IBAN
                      et notre BIC officiels avec boutons de copie et récapitulatif téléchargeable.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">03</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Réservation garantie 5 jours &amp; expédition 72h
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      {BANK_COORDINATES.processingDelay} Votre bois est bloqué en stock dès la
                      création de votre commande.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <p className="text-xs text-slate-500">
                  {BANK_COORDINATES.siret} · {BANK_COORDINATES.accountHolder}
                </p>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#164E38] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#113D2B] whitespace-nowrap"
                >
                  Ouvrir mon panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
