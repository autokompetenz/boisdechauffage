import { ArrowRight } from 'lucide-react';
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
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#164E38]">Nos produits</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Bois de chauffage prêt à commander</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">Sélectionnez votre essence, la longueur souhaitée et ajoutez au panier.</p>
          </div>
          {picks.length > 0 && (
            <a href="/catalogue" className="inline-flex items-center gap-2 text-sm font-semibold text-[#164E38] hover:underline">
              Voir toute la boutique <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        {picks.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F7F5F1] px-6 py-10 text-center">
            <p className="text-lg font-semibold text-slate-900">Le catalogue arrive bientôt</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              Nos produits seront disponibles ici très prochainement. En attendant, contactez-nous pour un devis.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#164E38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113D2B]">Demander un devis</a>
              <a href="/catalogue" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">Voir la boutique</a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} layout="vertical" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
