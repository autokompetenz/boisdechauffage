import { Check, Plus } from 'lucide-react';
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
    const badges = (
      <div className="pointer-events-none absolute left-3 top-3 z-[1] flex flex-wrap gap-1.5">
        <span className="rounded-md bg-[#B91C1C] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">-{DISCOUNT_PERCENT}%</span>
        <span className="rounded-md bg-white/95 px-2 py-1 text-[10px] font-semibold text-slate-800 shadow-sm">Stock</span>
      </div>
    );
    if (!imgError && product.image) {
      return (
        <>
          {badges}
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-3 py-2">
            <p className="text-right text-[10px] font-semibold tracking-wide text-white/95 sm:text-xs" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}>
              Brennholz Schneble GmbH
            </p>
          </div>
        </>
      );
    }
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-500">
        {badges}
        {product.name}
      </div>
    );
  };

  if (layout === 'horizontal') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md sm:flex-row">
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedLength)}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#164E38] sm:w-60 md:w-68"
          aria-label={`Voir les détails de ${product.name}`}
        >
          {renderPhoto()}
        </button>

        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">{product.speciesLabel}</p>
            <button
              type="button"
              onClick={() => onSelectProduct(product, selectedLength)}
              className="mt-1.5 block text-left text-lg font-bold tracking-tight text-slate-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38]"
            >
              {product.name}
            </button>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex w-fit items-center gap-1 rounded-md bg-slate-100 p-1">
                {product.availableLengths.map((length) => (
                  <button
                    key={length}
                    type="button"
                    onClick={() => setSelectedLength(length)}
                    className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                      selectedLength === length
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {length}
                  </button>
                ))}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-mono text-sm text-slate-400 line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                  <span className="font-mono text-lg font-bold text-[#B91C1C] tabular-nums">{formatEur(unitPrice)}</span>
                  <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-[#B91C1C]">-{DISCOUNT_PERCENT}%</span>
                </div>
                <span className="text-xs text-slate-500">TTC {product.unitLabel}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <button
                type="button"
                onClick={() => onSelectProduct(product, selectedLength)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 underline-offset-4 hover:border-slate-300 hover:text-slate-900 sm:min-h-0 sm:justify-start sm:border-0 sm:px-0 sm:hover:underline"
              >
                Fiche technique
              </button>

              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#164E38] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:min-h-[40px] sm:w-auto whitespace-nowrap"
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ajouté au panier</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ajouter au panier</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedLength)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#164E38]"
        aria-label={`Voir les détails de ${product.name}`}
      >
        {renderPhoto()}
      </button>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-500">{product.speciesLabel}</p>

          <button
            type="button"
            onClick={() => onSelectProduct(product, selectedLength)}
            className="mt-1.5 block text-left text-lg font-bold tracking-tight text-slate-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38]"
          >
            {product.name}
          </button>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-xs">
            <div>
              <dt className="text-slate-500">Humidité</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                {product.moisture}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Pouvoir calorifique</dt>
              <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                {product.calorificPower}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-auto space-y-3 pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Longueur</span>
            <div className="flex items-center gap-1 rounded-md bg-slate-100 p-1">
              {product.availableLengths.map((length) => (
                <button
                  key={length}
                  type="button"
                  onClick={() => setSelectedLength(length)}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                    selectedLength === length
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {length}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-mono text-sm text-slate-400 line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-lg font-bold text-[#B91C1C] tabular-nums">{formatEur(unitPrice)}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-[#B91C1C]">-{DISCOUNT_PERCENT}%</span>
                <span className="text-xs text-slate-500">TTC {product.unitLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#164E38] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:min-h-[40px] sm:w-auto whitespace-nowrap"
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ajouté</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ajouter</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
