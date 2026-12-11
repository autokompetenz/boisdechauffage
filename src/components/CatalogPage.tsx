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
  { id: 'pallet', label: 'Paletten' },
  { id: 'kindling', label: 'Anzündholz' },
];

function categoryFromParam(v: string | null): ProductCategory {
  if (v === 'hardwood' || v === 'pallet' || v === 'kindling') return v;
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
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Startseite
          </a>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#1F4D3A]">Online-Shop</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Brennholz & Kaminholz</h1>
              <p className="mt-2 text-sm text-slate-600">Online bestellen · Preise inkl. MwSt. · -20% Rabatt</p>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Holzart oder Produkt suchen..." className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#1F4D3A] focus:ring-2 focus:ring-[#1F4D3A]/10" />
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 lg:sticky lg:top-24">
              <button type="button" onClick={() => setShowFilters((v) => !v)} className="flex w-full items-center justify-between gap-2 text-sm font-bold text-slate-900 lg:cursor-default">
                <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-[#1F4D3A]" />Filter</span>
                <span className="text-xs font-medium text-slate-500 lg:hidden">{showFilters ? 'Ausblenden' : 'Anzeigen'}</span>
              </button>
              <div className={`${showFilters ? 'mt-5 block' : 'hidden'} lg:mt-5 lg:block`}>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Kategorie</p>
                <div className="mt-2 space-y-1.5">
                  {CATEGORIES.map((c) => (
                    <button key={c.id} type="button" onClick={() => setActiveCategory(c.id)} className={`flex min-h-[40px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${activeCategory === c.id ? 'bg-[#1F4D3A]/10 font-semibold text-[#1F4D3A]' : 'text-slate-700 hover:bg-slate-50'}`}>
                      <span>{c.label}</span>
                      <span className="text-xs text-slate-400">{c.id === 'all' ? products.length : products.filter((p) => p.category === c.id).length}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Sortieren</p>
                <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="mt-2 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                  <option value="featured">Empfohlen</option>
                  <option value="price-asc">Preis aufsteigend</option>
                  <option value="price-desc">Preis absteigend</option>
                </select>
              </div>

              <div className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                <p className="font-semibold text-slate-900">Avantages boutique</p>
                <ul className="mt-2 space-y-1.5">
                  <li>• Prix TTC affichés</li>
                  <li>• Remise -{DISCOUNT_PERCENT}% appliquée</li>
                  <li>• Paiement par virement SEPA</li>
                  <li>• Livraison sur palette</li>
                </ul>
              </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-9">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">{filtered.length}</span> produit{filtered.length > 1 ? 's' : ''}</p>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">Keine Produkte gefunden.</div>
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

            <div className="mt-12 rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
                <h2 className="text-lg font-bold text-slate-900">Holzarten im Überblick</h2>
                <p className="mt-1 text-sm text-slate-600">Vergleich der verfügbaren Holzarten. Preise mit -20% Rabatt.</p>
              </div>

              <div className="divide-y divide-slate-200 md:hidden">
                {EUROPEAN_SPECIES.map((row) => (
                  <div key={row.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{row.species}</p>
                        <p className="text-xs italic text-slate-500">{row.botanicalName}</p>
                      </div>
                      <span className="rounded bg-[#1F4D3A]/10 px-2 py-1 font-mono text-xs font-semibold text-[#1F4D3A]">{row.group}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{row.bestUse}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.calorific}</p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div>
                        {row.pricePerStereEur !== null ? (
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-xs text-slate-400 line-through">{formatEur(row.pricePerStereEur)}</span>
                            <span className="font-mono text-base font-bold text-[#D86A1C]">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
                          </div>
                        ) : <span className="text-sm text-slate-400">Auf Anfrage</span>}
                      </div>
                      {row.pricePerStereEur !== null ? (
                        <button type="button" onClick={() => onAddEuropeanSpecies(row)} className="inline-flex min-h-[40px] items-center rounded-lg bg-[#1F4D3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#183D2E]">In den Warenkorb</button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Holzart</th>
                      <th className="px-5 py-3.5">Gruppe</th>
                      <th className="px-5 py-3.5">kWh/stère</th>
                      <th className="px-5 py-3.5">Verwendung</th>
                      <th className="px-5 py-3.5 text-right">Preis / Ster</th>
                      <th className="px-5 py-3.5 text-right">Aktion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {EUROPEAN_SPECIES.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70">
                        <td className="px-5 py-3.5"><span className="block font-semibold text-slate-900">{row.species}</span><span className="block text-xs italic text-slate-500">{row.botanicalName}</span></td>
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#1F4D3A]">{row.group}</td>
                        <td className="px-5 py-3.5 font-mono tabular-nums">{row.calorific}</td>
                        <td className="px-5 py-3.5 text-slate-700">{row.bestUse}</td>
                        <td className="px-5 py-3.5 text-right">
                          {row.pricePerStereEur !== null ? (
                            <div className="leading-tight">
                              <span className="block font-mono text-xs text-slate-400 line-through tabular-nums">{formatEur(row.pricePerStereEur)}</span>
                              <span className="block font-mono font-semibold text-[#D86A1C] tabular-nums">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
                            </div>
                          ) : '—'}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {row.pricePerStereEur !== null ? (
                            <button type="button" onClick={() => onAddEuropeanSpecies(row)} className="inline-flex min-h-[36px] items-center rounded-md bg-[#1F4D3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#183D2E]">In den Warenkorb</button>
                          ) : <span className="text-xs text-slate-400">Auf Anfrage</span>}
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
