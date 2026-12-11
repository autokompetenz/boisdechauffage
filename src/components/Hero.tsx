import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { applyDiscount, formatEur, getUnitPrice, PRODUCTS } from '../data/products';
import { Product } from '../types/shop';

const HERO_IMG = 'https://images.unsplash.com/photo-1523413555809-0fb1d4da238d?auto=format&fit=crop&w=1400&q=80'; // warm wood/fire texture

interface HeroProps {
  products?: Product[];
}

export function Hero({ products = PRODUCTS }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const priced = products.flatMap((p) => p.availableLengths.map((l) => getUnitPrice(p, l)));
  const minPrice = priced.length ? Math.min(...priced) : null;

  return (
    <section className="bg-[#FAF8F4]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#D6D0C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1F4D3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D86A1C]"></span>
            Aus Herschberg • Familie & Handwerk
          </p>

          <h1 className="mt-5 max-w-xl text-[2.1rem] font-extrabold leading-[1.06] tracking-tight text-[#1C1C1A] sm:text-5xl [text-wrap:balance]">
            Gutes Brennholz für echte Wärme.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5C5C57] sm:text-lg">
            Kammergetrocknet, sauber gespalten und zuverlässig zu Ihnen geliefert. Für Kamin, Ofen und gemütliche Abende.
          </p>

          <div className="mt-7 flex flex-wrap items-end gap-5">
            {minPrice !== null ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#7A7A72]">Preis ab</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-sm text-[#A8A8A0] line-through tabular-nums">{formatEur(minPrice)}</span>
                  <span className="font-mono text-3xl font-bold text-[#1C1C1A] tabular-nums">{formatEur(applyDiscount(minPrice))}</span>
                  <span className="text-sm text-[#5C5C57]">/ Ster</span>
                </div>
                <p className="mt-1 text-xs text-[#7A7A72]">inkl. MwSt. • zzgl. Lieferung</p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#E7E2D9] bg-white px-4 py-3 shadow-sm">
                <p className="text-sm font-semibold text-[#1C1C1A]">Neue Produkte folgen in Kürze</p>
                <p className="mt-0.5 text-xs text-[#5C5C57]">Schreiben Sie uns – wir erstellen Ihr Angebot.</p>
              </div>
            )}
            <span className="inline-flex items-center rounded-full bg-[#D86A1C]/10 px-3 py-1.5 text-xs font-bold text-[#D86A1C]">
              -20% Winter-Aktion
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/catalogue"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#D86A1C] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BE5A14]"
            >
              Jetzt Brennholz kaufen
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/contact"
              className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-[#D6D0C6] bg-white px-7 py-3 text-sm font-semibold text-[#1C1C1A] transition-colors hover:bg-[#FAF8F4]"
            >
              Persönliche Beratung
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#5C5C57]">
            {['Unter 20 % Restfeuchte', 'Lieferung mit Hebebühne', 'Sichere SEPA-Zahlung'].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1F4D3A]" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="aspect-[4/4.6] overflow-hidden rounded-[20px] border border-[#E7E2D9] bg-[#E7E2D9] shadow-[0_8px_30px_rgba(28,28,26,0.08)] sm:aspect-[4/3] lg:aspect-[4/4.8]">
            {!imageError ? (
              <img
                src={HERO_IMG}
                alt="Gestapeltes Kaminholz und warmes Feuer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#F3EFE8] p-8 text-center">
                <div>
                  <p className="text-2xl font-bold text-[#1C1C1A]">Brennholz Schneble GmbH</p>
                  <p className="mt-2 text-sm text-[#5C5C57]">Qualitäts-Brennholz aus Herschberg</p>
                </div>
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div className="rounded-xl bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-[11px] font-medium uppercase tracking-wide text-[#7A7A72]">Für Ihren Ofen</p>
              <p className="text-sm font-semibold text-[#1C1C1A]">Buche • Eiche • Hainbuche</p>
            </div>
            <div className="hidden rounded-xl bg-[#1F4D3A] px-4 py-3 text-white shadow-sm sm:block">
              <p className="text-[11px] font-medium uppercase tracking-wide text-white/70">Lieferung</p>
              <p className="text-sm font-semibold">Auf Palette bis zur Einfahrt</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
