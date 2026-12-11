import { Calculator, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatEur, getUnitPrice } from '../data/products';
import { Product, WoodLength } from '../types/shop';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
}

export function BedarfRechnerSection({ products, onAddToCart }: Props) {
  const [area, setArea] = useState(80);
  const [freq, setFreq] = useState<'gelegentlich' | 'regelmaessig' | 'haeufig'>('regelmaessig');
  const [essence, setEssence] = useState<'buche' | 'eiche' | 'misch'>('buche');

  const factor = freq === 'gelegentlich' ? 0.03 : freq === 'regelmaessig' ? 0.05 : 0.07;
  const ster = useMemo(() => Math.max(1, Math.round(area * factor)), [area, factor]);
  const pallets = Math.max(1, Math.ceil(ster / 2)); // grobe Annahme: ~2 SRM pro Palette

  const target = useMemo(() => {
    const name = essence === 'buche' ? 'buche' : essence === 'eiche' ? 'eiche' : '';
    return products.find((p) => p.name.toLowerCase().includes(name)) || products.find((p) => p.category === 'hardwood') || products[0];
  }, [products, essence]);

  const handleAdd = () => {
    if (!target) return;
    onAddToCart(target, target.defaultLength, ster);
  };

  return (
    <section className="bg-[#F6F7F5] border-y border-[#E3E6E3]" id="bedarfsrechner">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#5C6760]">Bedarfsrechner</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1A1D1A] sm:text-4xl">Wie viel Brennholz brauchen Sie?</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6760]">Schätzen Sie Ihren Saisonbedarf in wenigen Sekunden. Die Berechnung ist eine Orientierung für ein gut isoliertes Wohnhaus.</p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#E3E6E3] bg-white p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#1A1D1A]">Wohnfläche</span>
                    <span className="font-mono text-sm text-[#D96B27] tabular-nums">{area} m²</span>
                  </div>
                  <input type="range" min={30} max={250} step={5} value={area} onChange={(e) => setArea(Number(e.target.value))} className="mt-3 w-full accent-[#D96B27]" />
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-[#9AA39D] tabular-nums"><span>30 m²</span><span>250 m²</span></div>
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-[#1A1D1A]">Nutzung</span>
                  <select value={freq} onChange={(e) => setFreq(e.target.value as typeof freq)} className="mt-2 h-11 w-full rounded-md border border-[#E3E6E3] bg-white px-3 text-sm text-[#1A1D1A] outline-none focus:border-[#D96B27]">
                    <option value="gelegentlich">Gelegentlich (Abende/Wochenende)</option>
                    <option value="regelmaessig">Regelmäßig (mehrmals pro Woche)</option>
                    <option value="haeufig">Häufig (Hauptwärmequelle)</option>
                  </select>
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-sm font-medium text-[#1A1D1A]">Gewünschte Holzart</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      { id: 'buche', label: 'Buche' },
                      { id: 'eiche', label: 'Eiche' },
                      { id: 'misch', label: 'Mischung' },
                    ].map((o) => (
                      <button key={o.id} type="button" onClick={() => setEssence(o.id as typeof essence)} className={`min-h-[44px] rounded-md border px-4 py-2 text-sm font-medium ${essence === o.id ? 'border-[#1A1D1A] bg-[#1A1D1A] text-white' : 'border-[#E3E6E3] bg-white text-[#5C6760]'}`}>{o.label}</button>
                    ))}
                  </div>
                </label>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E3E6E3] pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#6B756D]">Empfohlene Menge</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#1A1D1A] tabular-nums">{ster} SRM</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#6B756D]">Entspricht ca.</p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#1A1D1A] tabular-nums">{pallets} Palette{pallets > 1 ? 'n' : ''}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#6B756D]">Passendes Produkt</p>
                  <p className="mt-1 text-sm font-medium text-[#1A1D1A]">{target ? target.name : 'Produkt im Shop wählen'}</p>
                  {target && <p className="font-mono text-xs text-[#6B756D] tabular-nums">{formatEur(getUnitPrice(target, target.defaultLength))} / {target.unitLabel}</p>}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={handleAdd} disabled={!target} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C25A1A] disabled:cursor-not-allowed disabled:opacity-50">
                  <ShoppingBag className="h-4 w-4" />
                  {target ? `${ster} SRM in den Warenkorb` : 'Kein Produkt verfügbar'}
                </button>
                <p className="self-center text-xs text-[#6B756D]">Unverbindliche Schätzung. Tatsächlicher Bedarf abhängig von Ofen & Dämmung.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
