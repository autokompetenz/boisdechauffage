import { BANK_COORDINATES } from '../data/products';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  const phoneHref = BANK_COORDINATES.phone.startsWith('[') ? undefined : `tel:${BANK_COORDINATES.phone.replace(/\s+/g, '')}`;

  return (
    <footer className="border-t border-[#E4E4E7] bg-[#18181B] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xl font-extrabold tracking-tight">Brennholz Schneble GmbH</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D4D4D8]">
              Ihr Fachbetrieb für Brennholz, Holzverkauf und Garten- & Landschaftsbau aus Herschberg.
              Qualität, die man beim Heizen spürt.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['SEPA-Überweisung', 'Sichere Bestellung', 'Lieferung auf Palette'].map((b) => (
                <span key={b} className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#E4E4E7]">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-white">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
              <li><a href="/catalogue" className="hover:text-white">Brennholz</a></li>
              <li><a href="/catalogue?category=pallet" className="hover:text-white">Paletten</a></li>
              <li><a href="/catalogue?category=kindling" className="hover:text-white">Anzündholz</a></li>
              <li><a href="/essences" className="hover:text-white">Holzarten</a></li>
              <li><button type="button" onClick={onOpenCart} className="hover:text-white">Warenkorb</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Service & Lieferung</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
              <li><a href="/livraison" className="hover:text-white">Lieferung & Ablauf</a></li>
              <li><a href="/paiement" className="hover:text-white">Zahlung (SEPA)</a></li>
              <li><a href="/faq" className="hover:text-white">FAQ</a></li>
              <li><a href="/suivi" className="hover:text-white">Bestellung verfolgen</a></li>
              <li><a href="/contact" className="hover:text-white">Kontakt & Angebot</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-white">Kontakt</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
              <li>{BANK_COORDINATES.headquarters}</li>
              {phoneHref ? <li><a href={phoneHref} className="hover:text-white">{BANK_COORDINATES.phone}</a></li> : null}
              <li><a href={`mailto:${BANK_COORDINATES.email}`} className="break-all hover:text-white">{BANK_COORDINATES.email}</a></li>
              <li className="pt-2 text-xs text-[#A1A1AA]">Reg.: {BANK_COORDINATES.siret}</li>
              {BANK_COORDINATES.vatNumber.startsWith('[') ? null : <li className="text-xs text-[#A1A1AA]">USt-IdNr.: {BANK_COORDINATES.vatNumber}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#A1A1AA]">
            <a href="/mentions-legales" className="hover:text-white">Impressum</a>
            <a href="/cgv" className="hover:text-white">AGB</a>
            <a href="/confidentialite" className="hover:text-white">Datenschutz</a>
            <a href="/retractation" className="hover:text-white">Widerruf</a>
          </div>
          <p className="text-xs text-[#A1A1AA]">© {new Date().getFullYear()} Brennholz Schneble GmbH</p>
        </div>
      </div>
    </footer>
  );
}
