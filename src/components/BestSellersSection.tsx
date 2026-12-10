import { Product, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

export function BestSellersSection({ products, onAddToCart, onSelectProduct }: Props) {
  const picks = products.slice(0, 4);
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">Sélection boutique</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Meilleures ventes</h2>
            <p className="mt-2 text-sm text-slate-600">Les essences les plus demandées, prêtes à commander.</p>
          </div>
          <a href="/catalogue" className="hidden text-sm font-semibold text-[#164E38] hover:underline sm:inline-flex">Voir tout →</a>
        </div>
        {picks.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            Aucun produit pour le moment. Les produits seront ajoutés prochainement.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} layout="vertical" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
