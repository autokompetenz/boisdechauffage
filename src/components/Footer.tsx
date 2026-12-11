import { BANK_COORDINATES } from '../data/products';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  const phoneHref = BANK_COORDINATES.phone.startsWith('[') ? undefined : `tel:${BANK_COORDINATES.phone.replace(/\s+/g, '')}`;

  return (
    <footer className="border-t border-[#E5E4E0] bg-[#F7F7F5] text-[#141413]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-[#141413]">Brennholz Schneble</p>
            <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
              Brennholz, Holzverkauf und Garten- & Landschaftsbau aus Herschberg.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#52525B]">
              <li>{BANK_COORDINATES.headquarters}</li>
              {phoneHref ? <li><a href={phoneHref} className="hover:text-[#141413]">{BANK_COORDINATES.phone}</a></li> : null}
              <li><a href={`mailto:${BANK_COORDINATES.email}`} className="break-all hover:text-[#141413]">{BANK_COORDINATES.email}</a></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#141413]">Sortiment</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li><a href="/catalogue?category=hardwood" className="hover:text-[#141413]">Kaminholz auf Palette</a></li>
              <li><a href="/catalogue?category=pallet" className="hover:text-[#141413]">Brennholz / Paletten</a></li>
              <li><a href="/catalogue?category=kindling" className="hover:text-[#141413]">Anzündholz</a></li>
              <li><a href="/contact" className="hover:text-[#141413]">Pellets & Briketts</a></li>
              <li><button type="button" onClick={onOpenCart} className="hover:text-[#141413]">Warenkorb</button></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#141413]">Service</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li><a href="/#bedarfsrechner" className="hover:text-[#141413]">Bedarfsrechner</a></li>
              <li><a href="/livraison" className="hover:text-[#141413]">Lieferung</a></li>
              <li><a href="/paiement" className="hover:text-[#141413]">Zahlung</a></li>
              <li><a href="/faq" className="hover:text-[#141413]">FAQ</a></li>
              <li><a href="/suivi" className="hover:text-[#141413]">Bestellung verfolgen</a></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#141413]">Rechtliches</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B]">
              <li><a href="/mentions-legales" className="hover:text-[#141413]">Impressum</a></li>
              <li><a href="/cgv" className="hover:text-[#141413]">AGB</a></li>
              <li><a href="/confidentialite" className="hover:text-[#141413]">Datumnschutz</a></li>
              <li><a href="/retractation" className="hover:text-[#141413]">Widerruf</a></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {['SEPA', 'Vorkasse', 'Rechnung (auf Anfrage)'].map((b) => (
                <span key={b} className="rounded border border-[#D6D0C6] bg-white px-2.5 py-1.5 font-mono text-[10px] text-[#52525B] tabular-nums">{b}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E5E4E0] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Brennholz Schneble GmbH</p>
          <p className="font-mono tabular-nums">Herschberg · Rheinland-Pfalz · Deutschland</p>
        </div>
      </div>
    </footer>
  );
}
