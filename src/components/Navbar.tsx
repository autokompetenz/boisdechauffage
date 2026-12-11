import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '/catalogue', label: 'Brennholz' },
  { href: '/catalogue?category=kindling', label: 'Anzündholz' },
  { href: '/catalogue?category=pallet', label: 'Paletten' },
  { href: '/essences', label: 'Holzarten' },
  { href: '/livraison', label: 'Lieferung' },
  { href: '/contact', label: 'Kontakt' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md">
      <div className="bg-[#1E3A2F] text-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-[11px] font-medium tracking-wide sm:px-6 lg:px-8">
          <span>Lieferung auf Palette mit Hebebühne</span>
          <span className="hidden text-white/35 sm:inline">•</span>
          <span className="hidden sm:inline">Kammergetrocknetes Holz, sofort einsatzbereit</span>
          <span className="hidden text-white/35 md:inline">•</span>
          <span className="hidden md:inline">Sichere Zahlung per SEPA-Überweisung</span>
        </div>
      </div>

      <div className="border-b border-[#E4E4E7]">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#18181B] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a href="/" className="min-w-0 shrink-0 lg:mr-4">
            <span className="block text-lg font-extrabold tracking-tight text-[#18181B] sm:text-xl">Brennholz Schneble</span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#52525B] sm:block">Kaminholz • Pellets • Briketts</span>
          </a>

          <form action="/catalogue" method="get" className="hidden flex-1 md:block lg:max-w-xl lg:mx-auto">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
              <input
                name="q"
                placeholder="Produkt suchen (z. B. Buche, 33 cm)..."
                className="h-11 w-full rounded-lg border border-[#E4E4E7] bg-[#F8F7F4] pl-10 pr-4 text-sm text-[#18181B] placeholder:text-[#71717A] outline-none transition-colors focus:border-[#1E3A2F] focus:bg-white"
              />
            </div>
          </form>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <a href="/suivi" className="hidden h-11 w-11 items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F8F7F4] hover:text-[#18181B] sm:inline-flex" aria-label="Bestellung verfolgen">
              <User className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E3A2F] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#162D24] sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Warenkorb</span>
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <div className="border-t border-[#E4E4E7] px-4 py-2 md:hidden sm:px-6">
          <form action="/catalogue" method="get">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
              <input
                name="q"
                placeholder="Produkt suchen..."
                className="h-11 w-full rounded-lg border border-[#E4E4E7] bg-[#F8F7F4] pl-10 pr-4 text-sm outline-none focus:border-[#1E3A2F] focus:bg-white"
              />
            </div>
          </form>
        </div>

        <nav aria-label="Hauptnavigation" className="hidden border-t border-[#E4E4E7] lg:block">
          <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-4 sm:px-6 lg:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                className="inline-flex min-h-[44px] items-center border-b-2 border-transparent text-sm font-medium text-[#52525B] transition-colors hover:border-[#1E3A2F] hover:text-[#18181B]"
              >
                {link.label}
              </a>
            ))}
            <a href="/suivi" className="ml-auto inline-flex min-h-[44px] items-center text-sm font-medium text-[#52525B] hover:text-[#18181B]">
              Bestellung verfolgen
            </a>
          </div>
        </nav>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Mobile Navigation" className="border-b border-[#E4E4E7] bg-white px-4 py-3 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href + link.label}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#F4F4F5] text-sm font-medium text-[#18181B]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/suivi" onClick={() => setMobileMenuOpen(false)} className="flex min-h-[44px] items-center border-b border-[#F4F4F5] text-sm font-medium text-[#18181B]">Bestellung verfolgen</a>
            </li>
            <li>
              <a href="/faq" onClick={() => setMobileMenuOpen(false)} className="flex min-h-[44px] items-center text-sm font-medium text-[#18181B]">FAQ</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
