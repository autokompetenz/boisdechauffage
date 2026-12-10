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
  { id: 'all', label: 'Tout le catalogue' },
  { id: 'hardwood', label: 'Bûches au stère' },
  { id: 'pallet', label: 'Palettes rangées' },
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
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">
              Boutique en ligne · Stock disponible
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Nos produits bois de chauffage
            </h2>
            <p className="mt-2 text-sm text-slate-600">Choisissez votre essence, la longueur, puis ajoutez au panier.</p>
            <a href="/catalogue" className="mt-3 inline-flex text-sm font-semibold text-[#164E38] underline-offset-4 hover:underline">
              Voir toute la boutique →
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer par catégorie de bois"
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
                    ? 'bg-[#164E38] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {activeCategory === 'all' ? (
          <div className="mt-10 space-y-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onSelectProduct={onSelectProduct}
                  layout="vertical"
                />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              {secondaryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onSelectProduct={onSelectProduct}
                  layout="horizontal"
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 gap-6 md:gap-8 ${
              filteredProducts.length >= 3
                ? 'md:grid-cols-3'
                : filteredProducts.length === 2
                ? 'md:grid-cols-2'
                : 'max-w-2xl'
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
                layout={filteredProducts.length === 1 ? 'horizontal' : 'vertical'}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
