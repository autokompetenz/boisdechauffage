import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '/catalogue', label: 'Sortiment' },
  { href: '/#bedarfsrechner', label: 'Rechner & Angebot' },
  { href: '/livraison', label: 'Lieferung' },
  { href: '/contact', label: 'Kontakt' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <header className="sticky top-0 z-30 bg-white/96 backdrop-blur supports-[backdrop-filter]:bg-white/92">
      {showAnnouncement && (
        <div className="border-b border-[#E3E6E3] bg-[#F6F7F5] text-[#1A1D1A]">
          <div className="mx-auto flex min-h-9 max-w-[1280px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
            <p className="min-w-0 text-[11px] tracking-[0.01em] text-[#4E5A52] sm:text-xs">
              <span className="font-semibold text-[#215732]">Trockenes Brennholz</span>
              <span className="mx-2 text-[#A7B0A9]">•</span>
              <span>Lieferung frei Haus oder Abholung in Herschberg</span>
            </p>
            <button
              type="button"
              aria-label="Hinweis schließen"
              onClick={() => setShowAnnouncement(false)}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#6B756D] hover:bg-[#ECEFEC] hover:text-[#1A1D1A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="border-b border-[#E3E6E3] bg-white">
        <div className="mx-auto grid h-14 max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 md:h-[72px] lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E3E6E3] text-[#1A1D1A] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <a href="/" className="flex items-baseline gap-1.5">
              <span className="font-display text-[1.25rem] font-semibold tracking-tight text-[#215732] sm:text-[1.7rem]">Brennholz</span>
              <span className="font-display text-[1.25rem] font-semibold tracking-tight text-[#1A1D1A] sm:text-[1.7rem]">Schneble</span>
            </a>
          </div>

          <nav aria-label="Hauptnavigation" className="hidden items-center justify-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-[#3E4A43] transition-colors duration-150 hover:text-[#215732]">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#215732] px-3.5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1A4728] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Warenkorb</span>
              <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#D96B27] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-[#E3E6E3] bg-white md:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-[#F0F2F0] text-sm font-semibold text-[#1A1D1A] last:border-b-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/suivi" onClick={() => setMobileMenuOpen(false)} className="flex min-h-[44px] items-center text-sm font-medium text-[#4E5A52]">
                  Bestellung verfolgen
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
