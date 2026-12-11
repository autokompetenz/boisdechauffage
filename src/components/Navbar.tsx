import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '/catalogue', label: 'Sortiment' },
  { href: '/#bedarfsrechner', label: 'Bedarfsrechner' },
  { href: '/livraison', label: 'Lieferung' },
  { href: '/#bewertungen', label: 'Bewertungen' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <header className="sticky top-0 z-30 bg-white">
      {showAnnouncement && (
        <div className="bg-[#141413] text-white">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <p className="min-w-0 truncate text-[11px] tracking-wide text-white/85 sm:text-xs">
              <span className="font-medium text-white">Unter 18 % Restfeuchte</span>
              <span className="mx-2 text-white/35">·</span>
              <span>Kostenlose Lieferung ab 3 SRM in der Region</span>
            </p>
            <button
              type="button"
              aria-label="Hinweis schließen"
              onClick={() => setShowAnnouncement(false)}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="border-b border-[#E5E4E0] bg-white">
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 md:h-16 lg:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E4E0] text-[#141413] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <a href="/" className="font-display text-[1.35rem] font-semibold tracking-tight text-[#141413] sm:text-2xl">
              Brennholz Schneble
            </a>
          </div>

          <nav aria-label="Hauptnavigation" className="hidden items-center justify-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-[#52525B] transition-colors hover:text-[#141413]">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#141413] bg-white px-3.5 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-[#F7F7F5] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Warenkorb</span>
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#B84A14] px-1.5 py-0.5 font-mono text-[11px] font-medium text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-[#E5E4E0] bg-white md:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center border-b border-[#F0EFEB] text-sm font-medium text-[#141413] last:border-b-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/suivi" onClick={() => setMobileMenuOpen(false)} className="flex min-h-[44px] items-center text-sm font-medium text-[#52525B]">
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
