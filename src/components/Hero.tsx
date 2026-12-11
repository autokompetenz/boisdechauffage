import { ArrowRight, Check, MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getShippingQuote } from '../data/products';

const HERO_IMG = 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1800&q=80';

export function Hero() {
  const [plz, setPlz] = useState('');
  const [checkedPlz, setCheckedPlz] = useState('');

  const quote = useMemo(() => {
    const clean = checkedPlz.trim();
    if (!/^\d{4,5}$/.test(clean)) return null;
    return getShippingQuote(clean, 120);
  }, [checkedPlz]);

  return (
    <section className="bg-white">
      <div className="relative min-h-[72vh] overflow-hidden bg-[#141413]">
        <img src={HERO_IMG} alt="Gestapeltes Brennholz im Wald" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111110]/90 via-[#111110]/68 to-[#111110]/20" />
        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-end px-4 py-10 sm:px-6 sm:py-14 lg:items-center lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-white/70 uppercase">Brennholz Schneble · Herschberg</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
              Trockenes Brennholz. Fair geliefert. Sofort bereit.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-lg">
              Kaminholz, Pellets und Briketts – sauber konditioniert, transparent kalkuliert und zuverlässig auf Palette geliefert.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/catalogue" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#B84A14] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E3D0E]">
                Jetzt Brennholz bestellen
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/#bedarfsrechner" className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/35 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
                Bedarf berechnen
              </a>
            </div>

            <div className="mt-8 max-w-md rounded-xl border border-white/15 bg-white p-4 shadow-lg sm:p-5">
              <p className="text-sm font-semibold text-[#141413]">Lieferung prüfen</p>
              <p className="mt-1 text-xs text-[#52525B]">PLZ eingeben und Lieferzone sofort sehen.</p>
              <div className="mt-3 flex gap-2">
                <label className="relative block flex-1">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
                  <input
                    value={plz}
                    onChange={(e) => setPlz(e.target.value)}
                    inputMode="numeric"
                    placeholder="z. B. 66919"
                    className="h-11 w-full rounded-md border border-[#E5E4E0] bg-white pl-9 pr-3 font-mono text-sm tabular-nums text-[#141413] outline-none focus:border-[#B84A14]"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => setCheckedPlz(plz)}
                  className="inline-flex h-11 items-center justify-center rounded-md bg-[#141413] px-4 text-sm font-medium text-white hover:bg-[#2A2A28]"
                >
                  PLZ prüfen
                </button>
              </div>
              {checkedPlz && (
                <div className="mt-3 rounded-md bg-[#F7F7F5] px-3 py-2 text-sm">
                  {quote ? (
                    <p className="text-[#141413]">
                      <span className="font-medium">{quote.zone}</span>
                      <span className="mx-2 text-[#A1A1AA]">·</span>
                      <span className="font-mono tabular-nums">{quote.shippingEur === 0 ? 'Kostenlos' : `${quote.shippingEur.toFixed(2)} €`}</span>
                      <span className="mx-2 text-[#A1A1AA]">·</span>
                      <span className="text-[#52525B]">{quote.delay}</span>
                    </p>
                  ) : (
                    <p className="text-[#52525B]">Bitte eine gültige PLZ eingeben.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-[#E5E4E0] bg-[#F7F7F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-0 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { title: '< 18 % Restfeuchte', text: 'Kammergetrocknet, sofort heizbereit.' },
            { title: 'Palette oder Kipper', text: 'Lieferart passend zu Ihrem Bedarf.' },
            { title: 'Staffelpreise', text: 'Mengenrabatt transparent im Shop.' },
            { title: 'Abholung Herschberg', text: 'Nach Absprache direkt vor Ort.' },
          ].map((item, i) => (
            <div key={item.title} className={`px-0 py-4 sm:px-4 lg:px-6 ${i !== 0 ? 'border-t border-[#E5E4E0] sm:border-t-0 sm:border-l' : ''}`}>
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B84A14]" />
                <div>
                  <p className="text-sm font-semibold text-[#141413]">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#52525B]">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
