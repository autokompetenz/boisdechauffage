import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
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
    <section id="top" className="bg-[#F7F5F1]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-14">
        <div>
          <p className="inline-flex items-center rounded-full border border-[#164E38]/15 bg-white px-3 py-1 text-xs font-semibold text-[#164E38]">
            Bois de chauffage · Herschberg, Allemagne
          </p>

          <h1 className="mt-4 max-w-xl text-[2rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl [text-wrap:balance]">
            Votre bois de chauffage, livré chez vous.
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            Bois sec, prêt à brûler, préparé avec soin. Commandez en ligne et réglez simplement par virement SEPA.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {minPrice !== null ? (
              <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <p className="text-xs font-medium text-slate-500">À partir de</p>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span className="font-mono text-sm text-slate-400 line-through">{formatEur(minPrice)}</span>
                  <span className="font-mono text-2xl font-bold text-slate-900">{formatEur(applyDiscount(minPrice))}</span>
                  <span className="text-sm text-slate-500">/ stère</span>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">Nouveaux produits à venir</p>
                <p className="mt-0.5 text-xs text-slate-500">Le catalogue sera disponible prochainement.</p>
              </div>
            )}
            <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-[#B91C1C]">
              -20% sur la boutique
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="/catalogue"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#164E38] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38]"
            >
              Voir la boutique
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              Demander un devis
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#164E38]" />Bois sec &lt; 18%</span>
            <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-[#164E38]" />Livraison sur palette</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#164E38]" />Paiement SEPA</span>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            {!imageError ? (
              <img
                src={heroImage}
                alt="Bois de chauffage prêt à la livraison"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 p-8 text-center">
                <div>
                  <p className="text-2xl font-bold text-slate-900">Brennholz Schneble GmbH</p>
                  <p className="mt-2 text-sm text-slate-600">Bois de chauffage sec · Herschberg</p>
                </div>
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-4 rounded-lg bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
            <p className="text-xs font-medium text-slate-500">Entreprise</p>
            <p className="text-sm font-semibold text-slate-900">Brennholz Schneble GmbH</p>
          </div>
        </div>
      </div>
    </section>
  );
}
