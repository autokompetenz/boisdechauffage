import { Check, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { DISCOUNT_PERCENT, formatEur, getOriginalUnitPrice, getUnitPrice } from '../data/products';
import { Product, WoodLength } from '../types/shop';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
  layout?: 'vertical' | 'horizontal';
}

export function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
  layout = 'vertical',
}: ProductCardProps) {
  const [selectedLength, setSelectedLength] = useState<WoodLength>(product.defaultLength);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const unitPrice = getUnitPrice(product, selectedLength);

  const handleQuickAdd = () => {
    onAddToCart(product, selectedLength, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const renderPhoto = () => {
    if (!imgError && product.image) {
      return (
        <>
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 to-transparent px-3 py-2">
            <p className="text-right text-[10px] font-medium text-white/90">Brennholz Schneble GmbH</p>
          </div>
        </>
      );
    }
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-500">
        {product.name}
      </div>
    );
  };

  if (layout === 'horizontal') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md sm:flex-row">
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedLength)}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 text-left sm:w-64"
          aria-label={`Voir les détails de ${product.name}`}
        >
          <div className="absolute left-3 top-3 z-[1] flex gap-1.5">
            <span className="rounded bg-[#B91C1C] px-2 py-1 text-[10px] font-bold text-white">-{DISCOUNT_PERCENT}%</span>
          </div>
          {renderPhoto()}
        </button>
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{product.speciesLabel}</p>
          <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left text-xl font-bold tracking-tight text-slate-900 hover:text-[#164E38]">
            {product.name}
          </button>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600">{product.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {product.availableLengths.map((length) => (
                <button key={length} type="button" onClick={() => setSelectedLength(length)} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${selectedLength === length ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                  {length}
                </button>
              ))}
            </div>
            <div className="ml-auto text-right">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-sm text-slate-400 line-through">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-xl font-bold text-slate-900">{formatEur(unitPrice)}</span>
              </div>
              <p className="text-xs text-slate-500">TTC {product.unitLabel}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="text-sm font-semibold text-slate-700 underline-offset-4 hover:text-[#164E38] hover:underline">Voir le produit</button>
            <button type="button" onClick={handleQuickAdd} className="ml-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#164E38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113D2B]">
              {justAdded ? <><Check className="h-4 w-4" />Ajouté</> : <><ShoppingBag className="h-4 w-4" />Ajouter au panier</>}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedLength)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left"
        aria-label={`Voir les détails de ${product.name}`}
      >
        <div className="absolute left-3 top-3 z-[1]">
          <span className="rounded bg-[#B91C1C] px-2 py-1 text-[10px] font-bold text-white">-{DISCOUNT_PERCENT}%</span>
        </div>
        {renderPhoto()}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{product.speciesLabel}</p>
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedLength)}
          className="mt-1 text-left text-base font-bold leading-snug text-slate-900 hover:text-[#164E38]"
        >
          {product.name}
        </button>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-mono text-sm text-slate-400 line-through">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
          <span className="font-mono text-xl font-bold text-slate-900">{formatEur(unitPrice)}</span>
        </div>
        <p className="text-xs text-slate-500">TTC {product.unitLabel}</p>

        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-medium text-slate-500">Longueur</p>
          <div className="flex flex-wrap gap-1.5">
            {product.availableLengths.map((length) => (
              <button
                key={length}
                type="button"
                onClick={() => setSelectedLength(length)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedLength === length
                    ? 'border-[#164E38] bg-[#164E38]/5 text-[#164E38]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {length}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-3 text-xs">
          <div>
            <p className="text-slate-500">Humidité</p>
            <p className="mt-0.5 font-semibold text-slate-900">{product.moisture}</p>
          </div>
          <div>
            <p className="text-slate-500">Calorifique</p>
            <p className="mt-0.5 font-semibold text-slate-900">{product.calorificPower}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#164E38] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#113D2B]"
        >
          {justAdded ? (
            <><Check className="h-4 w-4" />Ajouté au panier</>
          ) : (
            <><ShoppingBag className="h-4 w-4" />Ajouter au panier</>
          )}
        </button>
      </div>
    </article>
  );
}
