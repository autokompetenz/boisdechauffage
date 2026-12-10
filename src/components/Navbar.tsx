import { Menu, Phone, Search, ShoppingBag, Truck, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '/catalogue', label: 'Boutique' },
  { href: '/essences', label: 'Essences' },
  { href: '/livraison', label: 'Livraison' },
  { href: '/paiement', label: 'Paiement' },
  { href: '/faq', label: 'FAQ' },
  { href: '/suivi', label: 'Suivi commande' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="bg-[#164E38] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs font-medium sm:px-6 lg:px-8">
          <span><span className="font-semibold">-20%</span> sur tout le bois de chauffage</span>
          <span className="hidden text-white/40 sm:inline">|</span>
          <a href="/catalogue" className="font-semibold underline underline-offset-2 hover:no-underline">Commander</a>
        </div>
      </div>
      <div className="hidden border-b border-slate-100 bg-slate-50 text-slate-600 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-[#164E38]" aria-hidden="true" />Livraison sur palette</span>
            <span className="hidden md:inline">Bois sec &lt; 18% · Paiement SEPA</span>
          </div>
          <a href="/contact" className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900">
            <Phone className="h-3.5 w-3.5 text-[#164E38]" aria-hidden="true" />
            Contact / Devis
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 md:gap-8 lg:px-8">
        <a
          href="/"
          className="min-w-0 text-base font-bold leading-tight tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164E38] sm:text-lg"
        >
          <span className="block sm:inline">Brennholz Schneble</span>{' '}
          <span className="block text-slate-700 sm:inline sm:text-slate-900">GmbH</span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-5 text-sm font-medium text-slate-600 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline whitespace-nowrap shrink-0 ${link.href === '/catalogue' ? 'font-semibold text-[#164E38]' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <form action="/catalogue" method="get" className="hidden md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input name="q" placeholder="Rechercher un produit..." className="h-[42px] w-[180px] rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-[#164E38] focus:bg-white lg:w-[240px]" />
            </div>
          </form>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#164E38] px-3 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:px-4 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Panier</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 xl:hidden"
        >
          <form action="/catalogue" method="get" className="mb-3 md:hidden">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input name="q" placeholder="Rechercher un produit..." className="h-[42px] w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-[#164E38] focus:bg-white" />
            </div>
          </form>
          <ul className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/contact" onClick={() => setMobileMenuOpen(false)} className="flex min-h-[44px] items-center text-sm font-medium text-slate-700 hover:text-slate-900">Contact / Devis</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
