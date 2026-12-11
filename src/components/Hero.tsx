import { ArrowRight, CheckCircle2, MapPin, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getShippingQuote } from '../data/products';

const HERO_IMG = 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1600&q=80';

export function Hero() {
  const [plz, setPlz] = useState('');
  const [checkedPlz, setCheckedPlz] = useState('');

  const quote = useMemo(() => {
    const clean = checkedPlz.trim();
    if (!/^\d{4,5}$/.test(clean)) return null;
    return getShippingQuote(clean, 120);
  }, [checkedPlz]);

  return (
    <section className="bg-[#F6F7F5] border-b border-[#E3E6E3]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-0 px-4 py-6 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-10">
        <div className="flex flex-col justify-center py-4 lg:pr-12 lg:py-8">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D7DDD8] bg-white px-3 py-1 text-xs font-semibold text-[#215732]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D96B27]" />
            Aus Herschberg · Für die Region
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-[#1A1D1A] sm:text-5xl lg:text-[3.5rem] [text-wrap:balance]">
            Brennholz, das einfach passt.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E5A52] sm:text-lg">
            Kaminholz, Pellets und Briketts in ehrlicher Qualität. Transparent kalkuliert, sauber geliefert oder zur Abholung bereit.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/catalogue" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#D96B27] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A]">
              Sortiment ansehen
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/#bedarfsrechner" className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#C9D3CB] bg-white px-7 py-3 text-sm font-semibold text-[#215732] transition-colors duration-150 hover:bg-[#F6F7F5]">
              Bedarf berechnen
            </a>
          </div>

          <div className="mt-8 max-w-xl rounded-xl border border-[#E3E6E3] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#215732]" />
              <p className="text-sm font-semibold text-[#1A1D1A]">PLZ-Check: Lieferung prüfen</p>
            </div>
            <p className="mt-1 text-xs text-[#5C6760]">Postleitzahl eingeben und Lieferhinweis sofort sehen.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <label className="relative block flex-1">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A857D]" />
                <input
                  value={plz}
                  onChange={(e) => setPlz(e.target.value)}
                  inputMode="numeric"
                  placeholder="z. B. 66919"
                  className="h-11 w-full rounded-md border border-[#D7DDD8] bg-white pl-9 pr-3 font-mono text-sm tabular-nums text-[#1A1D1A] outline-none transition-colors focus:border-[#215732]"
                />
              </label>
              <button
                type="button"
                onClick={() => setCheckedPlz(plz)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#215732] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1A4728]"
              >
                PLZ prüfen
              </button>
            </div>
            {checkedPlz && (
              <div className="mt-3 rounded-md bg-[#F6F7F5] px-3 py-2.5 text-sm">
                {quote ? (
                  <p className="text-[#1A1D1A]">
                    <span className="font-medium">{quote.zone}</span>
                    <span className="mx-2 text-[#A7B0A9]">·</span>
                    <span className="font-mono font-medium tabular-nums text-[#215732]">{quote.shippingEur === 0 ? 'Kostenlos' : `${quote.shippingEur.toFixed(2)} €`}</span>
                    <span className="mx-2 text-[#A7B0A9]">·</span>
                    <span className="text-[#4E5A52]">{quote.delay}</span>
                  </p>
                ) : (
                  <p className="text-[#5C6760]">Bitte eine gültige PLZ eingeben.</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="relative mt-4 min-h-[320px] overflow-hidden rounded-2xl border border-[#E3E6E3] bg-[#E9ECE8] lg:mt-0 lg:min-h-[560px]">
          <img src={HERO_IMG} alt="Brennholz sauber gestapelt" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D1A]/35 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/60 bg-white/92 p-4 backdrop-blur-sm sm:max-w-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#5C6760]">Qualität im Fokus</p>
            <p className="mt-1 font-display text-xl font-semibold text-[#1A1D1A]">Trocken. Sauber. Bereit.</p>
            <p className="mt-1 text-sm text-[#4E5A52]">Für Kamin, Ofen und Lager.</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E3E6E3] bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-0 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { title: 'Sauber sortiert', text: 'Gespaltenes Holz, ordentlich konditioniert.' },
            { title: 'Transparente Preise', text: 'Staffelpreise und Konditionen klar sichtbar.' },
            { title: 'Lieferung oder Abholung', text: 'Paletten-LKW, Kipper oder Lagerabholung.' },
            { title: 'Persönlicher Service', text: 'Direkter Kontakt aus Herschberg.' },
          ].map((item, i) => (
            <div key={item.title} className={`px-0 py-4 sm:px-4 lg:px-6 ${i !== 0 ? 'border-t border-[#E3E6E3] sm:border-t-0 sm:border-l' : ''}`}>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#215732]" />
                <div>
                  <p className="text-sm font-semibold text-[#1A1D1A]">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C6760]">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
