import { BANK_COORDINATES } from '../data/products';

interface PaymentSectionProps {
  onOpenCart: () => void;
}

export function PaymentSection({ onOpenCart }: PaymentSectionProps) {
  return (
    <section id="paiement" className="border-t border-slate-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">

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
  );
}
