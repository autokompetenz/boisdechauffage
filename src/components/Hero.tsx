import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import heroImage from '../assets/images/hero_hearth_firewood_1796017906908.jpg';
import { applyDiscount, formatEur, getUnitPrice, PRODUCTS } from '../data/products';
import { Product } from '../types/shop';

interface HeroProps {
  products?: Product[];
}

export function Hero({ products = PRODUCTS }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const priced = products.flatMap((p) => p.availableLengths.map((l) => getUnitPrice(p, l)));
  const minPrice = priced.length ? Math.min(...priced) : null;

  return (
    <section className="bg-[#F8F7F4]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="inline-flex items-center rounded-full border border-[#1E3A2F]/15 bg-white px-3 py-1 text-xs font-semibold text-[#1E3A2F]">
            Brennholz aus Herschberg • Direkt vom Fachbetrieb
          </p>

          <h1 className="mt-4 max-w-xl text-[2rem] font-extrabold leading-[1.08] tracking-tight text-[#18181B] sm:text-4xl lg:text-[3.25rem] [text-wrap:balance]">
            Kammergetrocknetes Brennholz. Sicher geliefert.
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#52525B]">
            Sauber gespaltenes Kaminholz mit unter 20&nbsp;% Restfeuchte – bereit für Ofen, Kamin und Holzheizung. Lieferung auf Palette bis zu Ihrer Einfahrt.
          </p>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            {minPrice !== null ? (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#52525B]">Ab</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-sm text-[#71717A] line-through tabular-nums">{formatEur(minPrice)}</span>
                  <span className="font-mono text-3xl font-bold text-[#18181B] tabular-nums">{formatEur(applyDiscount(minPrice))}</span>
                  <span className="text-sm text-[#52525B]">/ Ster</span>
                </div>
                <p className="mt-1 text-xs text-[#52525B]">inkl. MwSt., zzgl. Lieferung</p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#E4E4E7] bg-white px-4 py-3">
                <p className="text-sm font-semibold text-[#18181B]">Produkte werden gerade vorbereitet</p>
                <p className="mt-0.5 text-xs text-[#52525B]">Kontaktieren Sie uns für ein individuelles Angebot.</p>
              </div>
            )}
            <span className="inline-flex items-center rounded-full bg-[#C85A17]/10 px-3 py-1.5 text-xs font-bold text-[#C85A17]">
              -20% Aktionspreis
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="/catalogue"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A94B12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
            >
              Jetzt Brennholz entdecken
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/catalogue?length=33"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#D4D4D8] bg-white px-6 py-3 text-sm font-semibold text-[#18181B] transition-colors hover:border-[#1E3A2F] hover:bg-[#F8F7F4]"
            >
              Beliebte Länge: 33 cm
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#52525B]">
            {['Kammergetrocknet < 20 %', 'Lieferung mit Hebebühne', 'Sichere SEPA-Zahlung'].map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#1E3A2F]" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="aspect-[4/4.5] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#E7E5E4] shadow-sm sm:aspect-[4/3] lg:aspect-[4/4.8]">
            {!imageError ? (
              <img
                src={heroImage}
                alt="Sauber gestapeltes Kaminholz bereit zur Lieferung"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#F8F7F4] p-8 text-center">
                <div>
                  <p className="text-2xl font-bold text-[#18181B]">Brennholz Schneble GmbH</p>
                  <p className="mt-2 text-sm text-[#52525B]">Qualitäts-Brennholz aus Herschberg</p>
                </div>
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div className="rounded-xl bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-[11px] font-medium uppercase tracking-wide text-[#71717A]">Qualität</p>
              <p className="text-sm font-semibold text-[#18181B]">Buche • Eiche • Hainbuche</p>
            </div>
            <div className="hidden rounded-xl bg-[#1E3A2F] px-4 py-3 text-white shadow-sm sm:block">
              <p className="text-[11px] font-medium uppercase tracking-wide text-white/70">Lieferung</p>
              <p className="text-sm font-semibold">Deutschlandweit auf Palette</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
