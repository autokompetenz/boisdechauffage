import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISCOUNT_PERCENT, applyDiscount, formatEur, getStaffelStartPrice, getUnitPrice } from '../data/products';
import { Product, ProductCategory, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

const CATS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Alle Produkte' },
  { id: 'hardwood', label: 'Kaminholz / Ster' },
  { id: 'pallet', label: 'Paletten / Kipper' },
  { id: 'kindling', label: 'Anzündholz' },
];
const LENGTHS: { id: 'all' | WoodLength; label: string }[] = [
  { id: 'all', label: 'Alle Längen' },
  { id: '25 cm', label: '25 cm' },
  { id: '33 cm', label: '33 cm' },
  { id: '50 cm', label: '50 cm' },
];

export function HomeCatalogSection({ products, onAddToCart, onSelectProduct }: Props) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<ProductCategory>('all');
  const [length, setLength] = useState<'all' | WoodLength>('all');
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (length !== 'all' && !p.availableLengths.includes(length)) return false;
      if (query && !`${p.name} ${p.speciesLabel} ${p.description}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [products, q, cat, length]);

  return (
    <section className="bg-white border-b border-[#E5E4E0]" id="sortiment">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#52525B]">Sortiment</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">Brennholz online auswählen.</h2>
            <p className="mt-2 text-sm text-[#52525B]">Transparent, trocken, bereit für Ihren Ofen. <span className="font-mono text-[#B84A14] tabular-nums">-{DISCOUNT_PERCENT}%</span> auf ausgewählte Preise.</p>
          </div>
          <div className="inline-flex rounded-md border border-[#E5E4E0] bg-[#F7F7F5] p-1 text-sm">
            <button type="button" onClick={() => setMode('delivery')} className={`min-h-[40px] rounded px-3 py-2 font-medium ${mode === 'delivery' ? 'bg-white text-[#141413] shadow-sm' : 'text-[#52525B]'}`}>Lieferpreis frei Haus</button>
            <button type="button" onClick={() => setMode('pickup')} className={`min-h-[40px] rounded px-3 py-2 font-medium ${mode === 'pickup' ? 'bg-white text-[#141413] shadow-sm' : 'text-[#52525B]'}`}>Abholung Herschberg</button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 border border-[#E5E4E0] bg-[#F7F7F5] p-5">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#71717A]">Suche</span>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A72]" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Produkt suchen..." className="h-11 w-full rounded-md border border-[#E5E4E0] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#B84A14]" />
                </div>
              </label>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#71717A]">Kategorie</p>
                <div className="mt-2 space-y-1">
                  {CATS.map((c) => {
                    const count = c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length;
                    return (
                      <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`flex min-h-[40px] w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${cat === c.id ? 'bg-white font-medium text-[#141413] shadow-sm' : 'text-[#52525B] hover:bg-white/70'}`}>
                        <span>{c.label}</span>
                        <span className="font-mono text-xs text-[#7A7A72] tabular-nums">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5E4E0] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#71717A]">Länge</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {LENGTHS.map((l) => (
                    <button key={l.id} type="button" onClick={() => setLength(l.id)} className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium ${length === l.id ? 'border-[#141413] bg-[#141413] text-white' : 'border-[#E5E4E0] bg-white text-[#52525B]'}`}>
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5E4E0] pt-5 text-xs leading-relaxed text-[#52525B]">
                <p><span className="font-medium text-[#141413]">Preismodus:</span> {mode === 'delivery' ? 'Lieferpreis frei Haus' : 'Abholung in Herschberg'}</p>
                <p className="mt-2">Staffelpreis wird bei Mengen im Warenkorb/Produktdetails berücksichtigt.</p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="space-y-3 lg:hidden">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A72]" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Produkt suchen..." className="h-11 w-full rounded-md border border-[#E5E4E0] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#B84A14]" />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {CATS.map((c) => (
                  <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm ${cat === c.id ? 'border-[#141413] bg-[#141413] text-white' : 'border-[#E5E4E0] bg-white text-[#52525B]'}`}>{c.label}</button>
                ))}
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {LENGTHS.map((l) => (
                  <button key={l.id} type="button" onClick={() => setLength(l.id)} className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm ${length === l.id ? 'border-[#B84A14] bg-[#B84A14] text-white' : 'border-[#E5E4E0] bg-white text-[#52525B]'}`}>{l.label}</button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-6 border border-dashed border-[#D6D0C6] bg-[#F7F7F5] px-6 py-12 text-center">
                <p className="font-display text-2xl font-semibold text-[#141413]">Noch keine Produkte verfügbar</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">Der Shop wird aktuell befüllt. Für ein Angebot kontaktieren Sie uns direkt.</p>
                <a href="/contact" className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#B84A14] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E3D0E]">Angebot anfragen</a>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} priceMode={mode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
