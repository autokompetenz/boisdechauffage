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
                <p className="text-xs font-semibold tracking-wide text-[#215732]">
                  Règlement sécurisé · Zone SEPA
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Zahlung per Überweisung bancaire
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Par sécurité et afin d’associer chaque règlement à un numéro de dossier unique,
                  unsere Bankverbindung (IBAN und BIC) erhalten Sie direkt nach
                  dem Abschluss Ihrer Bestellung.
                </p>
              </div>

              <ol className="mt-6 space-y-4 text-sm">
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#215732]">01</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Sélectionnez vos Sters ou palettes
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Choisissez Ihre essence et Ihre longueur de coupe (25, 33 ou 50 cm), puis
                      geben Sie Ihre Lieferadresse ein.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#215732]">02</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Obtenez immédiatement l’IBAN, le BIC et Ihre référence
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Sobald Sie die Bestellung auslösen, zeigt die Bestätigungsseite unsere IBAN
                      und BIC mit Kopierfunktion und herunterladbarer Zusammenfassung an.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#215732]">03</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Reservierung 5 Tage garantiert & Versand innerhalb von 72 Std.
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      {BANK_COORDINATES.processingDelay} Ihr Holz wird nach
                      Erstellung Ihrer Bestellung.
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
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#215732] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1A4728] whitespace-nowrap"
                >
                  Warenkorb öffnen
                </button>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
