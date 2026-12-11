import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products?: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Alle Produkte' },
  { id: 'hardwood', label: 'Kaminholz (Ster)' },
  { id: 'pallet', label: 'Paletten rangées' },
  { id: 'kindling', label: 'Allumage' },
];

export function CatalogSection({ products = PRODUCTS, onAddToCart, onSelectProduct }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory);

  const featuredProducts = filteredProducts.filter((p) => p.isFeaturedGrid);
  const secondaryProducts = filteredProducts.filter((p) => !p.isFeaturedGrid);

  return (
    <section id="selection" className="bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#215732]">
              Boutique en ligne · Stock disponible
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Unsere Brennholz-Produkte
            </h2>
            <p className="mt-2 text-sm text-slate-600">Choisissez Ihre essence, la longueur, puis ajoutez au Warenkorb.</p>
            <a href="/catalogue" className="mt-3 inline-flex text-sm font-semibold text-[#215732] underline-offset-4 hover:underline">
              Zur ganzen Auswahl →
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer pro catégorie de bois"
            className="flex w-full min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex sm:w-auto sm:flex-wrap sm:overflow-visible"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[38px] shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:min-h-[36px] sm:py-1.5 ${
                  activeCategory === category.id
                    ? 'bg-[#215732] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">Derzeit keine Produkte verfügbar.</div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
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
      </div>
    </section>
  );
}
