import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const HERO_IMAGE = '/src/assets/images/hero_hearth_firewood_1796017906908.jpg';

const METRICS = [
  { value: '< 18 %', label: 'Taux d’humidité certifié NF H1G1' },
  { value: '4 500 kWh', label: 'Pouvoir calorifique maximal par stère' },
  { value: '48 — 72 h', label: 'Livraison sur palette avec hayon' },
  { value: 'SEPA / IBAN', label: 'Paiement par virement bancaire direct' },
];

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center py-1 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">
              Vente &amp; production de bois de chauffage · Herschberg (Allemagne)
            </p>

            <h1 className="mt-3 max-w-xl text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.1] font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:mt-4">
              Bois de chauffage sec, calibré et livré sur palette.
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
              Commandez votre bois de chauffage (chêne, charme, hêtre, frêne, bouleau)
              séché sous 18&nbsp;% d’humidité. Livraison sur palette, paiement sécurisé par virement SEPA.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="font-semibold text-slate-900">À partir de <span className="font-mono text-slate-400 line-through">98 €</span> <span className="font-mono text-[#B91C1C]">78,40 €</span> / stère <span className="ml-1 rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-bold text-[#B91C1C]">-20%</span></span>
              <span className="hidden h-4 w-px bg-slate-300 sm:block" aria-hidden="true"></span>
              <span className="text-slate-600">Stock disponible · Référence de commande immédiate</span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="/catalogue"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#164E38] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:w-auto whitespace-nowrap"
              >
                <span>Acheter du bois</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-900 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:w-auto whitespace-nowrap"
              >
                Demander un devis
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full lg:min-h-[400px] lg:aspect-auto">
              {!imageError ? (
                <>
                  <img
                    src={HERO_IMAGE}
                    alt="Cheminée contemporaine en pierre avec réserve de bûches de chêne fendues"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-4 py-3 sm:px-5 sm:py-4">
                    <p className="text-right text-xs font-semibold tracking-wide text-white/95 sm:text-sm" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}>
                      Brennholz Schneble GmbH
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-8 text-center">
                  <span className="text-2xl font-bold text-slate-900">Brennholz Schneble GmbH</span>
                  <span className="mt-2 text-sm text-slate-600">
                    Bois de chauffage sec · Herschberg
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-slate-200 pt-7 sm:mt-12 sm:gap-6 sm:pt-8 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div key={metric.value}>
              <p className="font-mono text-base font-semibold tracking-tight text-slate-900 tabular-nums sm:text-xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
