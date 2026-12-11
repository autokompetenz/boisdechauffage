import { ArrowLeft, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DISCOUNT_PERCENT, EUROPEAN_SPECIES, PRODUCTS, applyDiscount, formatEur } from '../data/products';
import { EuropeanSpeciesRow, Product, ProductCategory, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface CatalogPageProps {
  products?: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onAddEuropeanSpecies: (row: EuropeanSpeciesRow) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Alle Produkte' },
  { id: 'hardwood', label: 'Kaminholz / Ster' },
  { id: 'pallet', label: 'Paletten / Lose' },
  { id: 'pellets', label: 'Pellets' },
  { id: 'briketts', label: 'Briketts' },
  { id: 'kindling', label: 'Anzündholz' },
  { id: 'accessories', label: 'Zubehör' },
];

function categoryFromParam(v: string | null): ProductCategory {
  if (v === 'hardwood' || v === 'pallet' || v === 'kindling' || v === 'pellets' || v === 'briketts' || v === 'accessories') return v;
  return 'all';
}

export function CatalogPage({ products = PRODUCTS, onAddToCart, onAddEuropeanSpecies, onSelectProduct }: CatalogPageProps) {
  const params = new URLSearchParams(window.location.search);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>(categoryFromParam(params.get('category')));
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [q, setQ] = useState(params.get('q') || '');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let base = activeCategory === 'all' ? [...products] : products.filter((p) => p.category === activeCategory);
    const query = q.trim().toLowerCase();
    if (query) {
      base = base.filter((p) => `${p.name} ${p.speciesLabel} ${p.description} ${p.category}`.toLowerCase().includes(query));
    }
    if (sort === 'price-asc') base.sort((a, b) => a.basePriceEur - b.basePriceEur);
    if (sort === 'price-desc') base.sort((a, b) => b.basePriceEur - a.basePriceEur);
    return base;
  }, [activeCategory, sort, products, q]);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1C1A]">
      <div className="border-b border-[#E7E2D9] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C6760] hover:text-[#1A1D1A]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Startseite
          </a>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D96B27]">Online-Shop</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#1A1D1A] sm:text-3xl">Brennholz & Kaminholz</h1>
              <p className="mt-2 text-sm text-[#5C6760]">Online bestellen · Preise inkl. MwSt. · -20% Rabatt</p>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9AA39D]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Holzart oder Produkt suchen..." className="min-h-[44px] w-full rounded-lg border border-[#D7DDD8] bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#D96B27] focus:ring-2 focus:ring-[#D96B27]/10" />
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="rounded-md border border-[#E3E6E3] bg-white p-4 sm:p-5 lg:sticky lg:top-24">
              <button type="button" onClick={() => setShowFilters((v) => !v)} className="flex w-full items-center justify-between gap-2 text-sm font-bold text-[#1A1D1A] lg:cursor-default">
                <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-[#D96B27]" />Filter</span>
                <span className="text-xs font-medium text-[#6B756D] lg:hidden">{showFilters ? 'Ausblenden' : 'Anzeigen'}</span>
              </button>
              <div className={`${showFilters ? 'mt-5 block' : 'hidden'} lg:mt-5 lg:block`}>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B756D]">Kategorie</p>
                <div className="mt-2 space-y-1.5">
                  {CATEGORIES.map((c) => (
                    <button key={c.id} type="button" onClick={() => setActiveCategory(c.id)} className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${activeCategory === c.id ? 'bg-[#D96B27]/10 font-semibold text-[#D96B27]' : 'text-[#5C6760] hover:bg-white'}`}>
                      <span>{c.label}</span>
                      <span className="text-xs text-[#9AA39D]">{c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#E3E6E3] pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B756D]">Sortieren</p>
                <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="mt-2 min-h-[42px] w-full rounded-lg border border-[#D7DDD8] bg-white px-3 py-2 text-sm">
                  <option value="featured">Empfohlen</option>
                  <option value="price-asc">Preis aufsteigend</option>
                  <option value="price-desc">Preis absteigend</option>
                </select>
              </div>

              <div className="mt-5 rounded-lg bg-white p-3 text-xs text-[#5C6760]">
                <p className="font-semibold text-[#1A1D1A]">Avantages boutique</p>
                <ul className="mt-2 space-y-1.5">
                  <li>• Preise inkl. MwSt. angezeigt</li>
                  <li>• Remise -{DISCOUNT_PERCENT}% appliquée</li>
                  <li>• Zahlung per SEPA-Überweisung</li>
                  <li>• Lieferung auf Palette</li>
                </ul>
              </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm text-[#5C6760]"><span className="font-semibold text-[#1A1D1A]">{filtered.length}</span> Produkt{filtered.length > 1 ? 's' : ''}</p>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-md border border-dashed border-[#D7DDD8] bg-white p-10 text-center text-sm text-[#6B756D]">Keine Produkte gefunden.</div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onSelectProduct={onSelectProduct}
                    layout="vertical"
                  />
                ))}
              </div>
            )}

            <div className="mt-12 rounded-md border border-[#E3E6E3] bg-white">
              <div className="border-b border-[#E3E6E3] px-5 py-4 sm:px-6">
                <h2 className="text-lg font-bold text-[#1A1D1A]">Holzarten im Überblick</h2>
                <p className="mt-1 text-sm text-[#5C6760]">Vergleich der verfügbaren Holzarten. Preise mit -20% Rabatt.</p>
              </div>

              <div className="divide-y divide-slate-200 md:hidden">
                {EUROPEAN_SPECIES.map((row) => (
                  <div key={row.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[#1A1D1A]">{row.species}</p>
                        <p className="text-xs italic text-[#6B756D]">{row.botanicalName}</p>
                      </div>
                      <span className="rounded bg-[#D96B27]/10 px-2 py-1 font-mono text-xs font-semibold text-[#D96B27]">{row.group}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#5C6760]">{row.bestUse}</p>
                    <p className="mt-1 text-xs text-[#6B756D]">{row.calorific}</p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div>
                        {row.pricePerStereEur !== null ? (
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs text-[#9AA39D] line-through">{formatEur(row.pricePerStereEur)}</span>
                            <span className="font-mono text-base font-bold text-[#D86A1C]">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
                          </div>
                        ) : <span className="text-sm text-[#9AA39D]">Auf Anfrage</span>}
                      </div>
                      {row.pricePerStereEur !== null ? (
                        <button type="button" onClick={() => onAddEuropeanSpecies(row)} className="inline-flex min-h-[40px] items-center rounded-lg bg-[#D96B27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C25A1A]">In den Warenkorb</button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-white text-xs font-semibold uppercase tracking-wide text-[#6B756D]">
                    <tr>
                      <th className="px-5 py-3.5">Holzart</th>
                      <th className="px-5 py-3.5">Gruppe</th>
                      <th className="px-5 py-3.5">kWh/Ster</th>
                      <th className="px-5 py-3.5">Verwendung</th>
                      <th className="px-5 py-3.5 text-right">Preis / Ster</th>
                      <th className="px-5 py-3.5 text-right">Aktion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {EUROPEAN_SPECIES.map((row) => (
                      <tr key={row.id} className="hover:bg-white/70">
                        <td className="px-5 py-3.5"><span className="block font-semibold text-[#1A1D1A]">{row.species}</span><span className="block text-xs italic text-[#6B756D]">{row.botanicalName}</span></td>
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#D96B27]">{row.group}</td>
                        <td className="px-5 py-3.5 font-mono tabular-nums">{row.calorific}</td>
                        <td className="px-5 py-3.5 text-[#5C6760]">{row.bestUse}</td>
                        <td className="px-5 py-3.5 text-right">
                          {row.pricePerStereEur !== null ? (
                            <div className="leading-tight">
                              <span className="block font-mono text-xs text-[#9AA39D] line-through tabular-nums">{formatEur(row.pricePerStereEur)}</span>
                              <span className="block font-mono font-semibold text-[#D86A1C] tabular-nums">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
                            </div>
                          ) : '—'}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {row.pricePerStereEur !== null ? (
                            <button type="button" onClick={() => onAddEuropeanSpecies(row)} className="inline-flex min-h-[36px] items-center rounded-md bg-[#D96B27] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C25A1A]">In den Warenkorb</button>
                          ) : <span className="text-xs text-[#9AA39D]">Auf Anfrage</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
