import { BANK_COORDINATES } from '../data/products';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12">
          <div className="sm:col-span-2 md:col-span-4">
            <p className="text-lg font-bold tracking-tight text-slate-900">Brennholz Schneble GmbH</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Vente, production et coupe de bois de chauffage, jardin &amp; aménagement paysager.
              Livraison palettisée sur demande.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {BANK_COORDINATES.headquarters}
              <br />
              {BANK_COORDINATES.siret}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-slate-900">Boutique</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="/catalogue" className="transition-colors hover:text-slate-900">
                  Catalogue
                </a>
              </li>
              <li>
                <a href="/essences" className="transition-colors hover:text-slate-900">
                  Essences d’Europe
                </a>
              </li>
              <li>
                <a href="/livraison" className="transition-colors hover:text-slate-900">
                  Livraison
                </a>
              </li>
              <li>
                <a href="/faq" className="transition-colors hover:text-slate-900">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/suivi" className="transition-colors hover:text-slate-900">
                  Suivi de commande
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="transition-colors hover:text-slate-900"
                >
                  Mon panier
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-slate-900">Service client</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="font-mono text-xs tabular-nums text-slate-900">
                {BANK_COORDINATES.phone}
              </li>
              <li className="break-all text-xs">{BANK_COORDINATES.email}</li>
              <li className="text-xs text-slate-500">Lun – Ven · 8h30 – 18h00</li>
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-4">
            <p className="text-xs font-semibold text-slate-900">Paiement &amp; Garanties</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Règlement par virement bancaire SEPA (classique ou instantané). Les coordonnées IBAN
              et BIC ainsi que votre référence de virement sont transmises immédiatement lors de la
              validation de votre commande.
            </p>
            <p className="mt-2 text-xs text-slate-500">TVA intracommunautaire : {BANK_COORDINATES.vatNumber}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Brennholz Schneble GmbH · Tous droits réservés</p>
          <p>Paiement par virement bancaire SEPA à la commande</p>
        </div>
      </div>
    </footer>
  );
}
