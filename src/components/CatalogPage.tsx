import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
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
  { id: 'all', label: 'Tous les produits' },
  { id: 'hardwood', label: 'Bûches au stère' },
  { id: 'pallet', label: 'Palettes rangées' },
  { id: 'kindling', label: 'Allumage' },
];

export function CatalogPage({ products = PRODUCTS, onAddToCart, onAddEuropeanSpecies, onSelectProduct }: CatalogPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filtered = useMemo(() => {
    const base = activeCategory === 'all' ? [...products] : products.filter((p) => p.category === activeCategory);
    if (sort === 'price-asc') base.sort((a, b) => a.basePriceEur - b.basePriceEur);
    if (sort === 'price-desc') base.sort((a, b) => b.basePriceEur - a.basePriceEur);
    return base;
  }, [activeCategory, sort, products]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour à l’accueil
          </a>
          <div className="mt-5 max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">Catalogue complet</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Tous nos bois de chauffage</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Retrouvez l’ensemble de nos essences et conditionnements : bûches au stère, palettes rangées et kits d’allumage.
              Bois sec, calibré, prêt pour la livraison sur palette.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
              <SlidersHorizontal className="h-4 w-4 text-[#164E38]" aria-hidden="true" />
              Filtrer
            </p>
            <div className="flex w-full min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex sm:w-auto sm:flex-wrap sm:overflow-visible">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[38px] shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:min-h-[36px] sm:py-1.5 ${
                    activeCategory === category.id ? 'bg-[#164E38] text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:w-56">
            <label htmlFor="sort" className="block text-xs font-semibold text-slate-700">Trier par</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="featured">Recommandés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-500">{filtered.length} produit{filtered.length > 1 ? 's' : ''}</p>

        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 md:gap-8">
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

        <section className="mt-14 border-t border-slate-200 pt-10">
          <p className="text-xs font-semibold tracking-wide text-[#164E38]">Guide des essences</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Toutes les essences disponibles</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            Comparatif des essences par densité, pouvoir calorifique et usage. Les essences avec tarif peuvent être ajoutées directement au panier.
          </p>

          <div className="mt-6 space-y-3 md:hidden">
            {EUROPEAN_SPECIES.map((row) => (
              <SpeciesCard key={row.id} row={row} onAdd={onAddEuropeanSpecies} />
            ))}
          </div>

          <div className="mt-6 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full border-collapse bg-white text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Essence</th>
                  <th className="px-5 py-3.5">Groupe</th>
                  <th className="px-5 py-3.5">Densité</th>
                  <th className="px-5 py-3.5">Pouvoir calorifique</th>
                  <th className="px-5 py-3.5">Usage recommandé</th>
                  <th className="px-5 py-3.5 text-right">Tarif</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {EUROPEAN_SPECIES.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4"><span className="block font-semibold text-slate-900">{row.species}</span><span className="block text-xs italic text-slate-500">{row.botanicalName}</span></td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#164E38]">{row.group}</td>
                    <td className="px-5 py-4 font-mono tabular-nums">{row.density}</td>
                    <td className="px-5 py-4 font-mono tabular-nums">{row.calorific}</td>
                    <td className="px-5 py-4 text-slate-700">{row.bestUse}</td>
                    <td className="px-5 py-4 text-right">
                      {row.pricePerStereEur !== null ? (
                        <div className="leading-tight">
                          <span className="block font-mono text-xs text-slate-400 line-through tabular-nums">{formatEur(row.pricePerStereEur)}</span>
                          <span className="block font-mono font-semibold text-[#B91C1C] tabular-nums">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
                          <span className="text-[10px] font-bold text-[#B91C1C]">-{DISCOUNT_PERCENT}%</span>
                        </div>
                      ) : '—'}
                    </td>
                    <td className="px-5 py-4 text-right">
                      {row.pricePerStereEur !== null ? (
                        <button type="button" onClick={() => onAddEuropeanSpecies(row)} className="inline-flex min-h-[36px] items-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:border-[#164E38] hover:bg-[#164E38] hover:text-white">
                          Ajouter
                        </button>
                      ) : <span className="text-xs text-slate-400">Sur devis</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function SpeciesCard({ row, onAdd }: { row: EuropeanSpeciesRow; onAdd: (row: EuropeanSpeciesRow) => void }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">{row.species}</h3>
          <p className="text-xs italic text-slate-500">{row.botanicalName}</p>
        </div>
        <span className="font-mono text-xs font-semibold text-[#164E38]">Groupe {row.group}</span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-xs">
        <div><dt className="text-slate-500">Densité</dt><dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">{row.density}</dd></div>
        <div><dt className="text-slate-500">Pouvoir calorifique</dt><dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">{row.calorific}</dd></div>
        <div className="col-span-2"><dt className="text-slate-500">Usage</dt><dd className="mt-0.5 text-slate-700">{row.bestUse}</dd></div>
      </dl>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          {row.pricePerStereEur !== null ? (
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-sm text-slate-400 line-through tabular-nums">{formatEur(row.pricePerStereEur)}</span>
              <span className="font-mono text-base font-bold text-[#B91C1C] tabular-nums">{formatEur(applyDiscount(row.pricePerStereEur))}</span>
              <span className="text-[10px] font-bold text-[#B91C1C]">-{DISCOUNT_PERCENT}%</span>
            </div>
          ) : <span className="font-mono text-base font-bold text-slate-900 tabular-nums">Sur devis</span>}
        </div>
        {row.pricePerStereEur !== null && (
          <button type="button" onClick={() => onAdd(row)} className="inline-flex min-h-[42px] items-center rounded-lg bg-[#164E38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#113D2B]">Ajouter (33 cm)</button>
        )}
      </div>
    </article>
  );
}
