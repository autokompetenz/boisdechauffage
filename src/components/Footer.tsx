import { ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BANK_COORDINATES } from '../data/products';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  const phoneHref = BANK_COORDINATES.phone.startsWith('[') ? undefined : `tel:${BANK_COORDINATES.phone.replace(/\s+/g, '')}`;
  const [toast, setToast] = useState<{ name: string; qty: number } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ name: string; qty: number }>).detail;
      if (!detail?.name) return;
      setToast(detail);
      window.setTimeout(() => setToast((cur) => (cur?.name === detail.name && cur?.qty === detail.qty ? null : cur)), 2800);
    };
    window.addEventListener('bs:add-to-cart', handler as EventListener);
    return () => window.removeEventListener('bs:add-to-cart', handler as EventListener);
  }, []);

  return (
    <footer className="bg-[#215732] text-white">
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-[#D7DDD8] bg-white p-4 text-[#1A1D1A] shadow-xl">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF5EF] text-[#215732]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#1A1D1A]">Zum Warenkorb hinzugefügt</p>
              <p className="mt-0.5 truncate text-xs text-[#5C6760]">{toast.qty}× {toast.name}</p>
              <button type="button" onClick={() => { onOpenCart(); setToast(null); }} className="mt-2 inline-flex min-h-[36px] items-center rounded-md bg-[#D96B27] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C25A1A]">
                Warenkorb öffnen
              </button>
            </div>
            <button type="button" onClick={() => setToast(null)} aria-label="Schließen" className="inline-flex h-8 w-8 items-center justify-center rounded text-[#6B756D] hover:bg-[#F6F7F5]">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-white">Brennholz Schneble</p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Brennholz, Holzverkauf und Garten- & Landschaftsbau aus Herschberg. Ehrliche Qualität, klar organisiert.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              <li>{BANK_COORDINATES.headquarters}</li>
              {phoneHref ? <li><a href={phoneHref} className="hover:text-white">{BANK_COORDINATES.phone}</a></li> : null}
              <li><a href={`mailto:${BANK_COORDINATES.email}`} className="break-all hover:text-white">{BANK_COORDINATES.email}</a></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Sortiment</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><a href="/catalogue?category=hardwood" className="transition-colors hover:text-white">Kaminholz auf Palette</a></li>
              <li><a href="/catalogue?category=pallet" className="transition-colors hover:text-white">Brennholz lose / Kipper</a></li>
              <li><a href="/catalogue?category=kindling" className="transition-colors hover:text-white">Anzündholz</a></li>
              <li><a href="/contact" className="transition-colors hover:text-white">Pellets & Briketts (Anfrage)</a></li>
              <li><button type="button" onClick={onOpenCart} className="transition-colors hover:text-white">Warenkorb öffnen</button></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Service</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><a href="/#bedarfsrechner" className="transition-colors hover:text-white">Bedarfsrechner</a></li>
              <li><a href="/livraison" className="transition-colors hover:text-white">Lieferung & Abholung</a></li>
              <li><a href="/paiement" className="transition-colors hover:text-white">Zahlung (SEPA)</a></li>
              <li><a href="/faq" className="transition-colors hover:text-white">FAQ</a></li>
              <li><a href="/suivi" className="transition-colors hover:text-white">Bestellung verfolgen</a></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Rechtliches</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li><a href="/mentions-legales" className="transition-colors hover:text-white">Impressum</a></li>
              <li><a href="/cgv" className="transition-colors hover:text-white">AGB</a></li>
              <li><a href="/confidentialite" className="transition-colors hover:text-white">Datenschutz</a></li>
              <li><a href="/retractation" className="transition-colors hover:text-white">Widerruf</a></li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {['SEPA-Überweisung', 'Vorkasse', 'Rechnung (auf Anfrage)'].map((b) => (
                <span key={b} className="rounded border border-white/20 bg-white/5 px-2.5 py-1.5 font-mono text-[10px] text-white/80 tabular-nums">{b}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Brennholz Schneble GmbH</p>
          <p className="font-mono tabular-nums">Herschberg · Rheinland-Pfalz · Deutschland</p>
        </div>
      </div>
    </footer>
  );
}
