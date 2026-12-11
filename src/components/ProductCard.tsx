import { Check, ShoppingBag, Star } from 'lucide-react';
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
        </>
      );
    }
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#F8F7F4] p-6 text-center text-sm text-[#71717A]">
        {product.name}
      </div>
    );
  };

  if (layout === 'horizontal') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-white transition-shadow hover:shadow-md sm:flex-row">
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedLength)}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F8F7F4] text-left sm:w-64"
          aria-label={`Details zu ${product.name} anzeigen`}
        >
          <div className="absolute left-3 top-3 z-[1] flex gap-1.5">
            <span className="rounded-md bg-[#C85A17] px-2 py-1 text-[10px] font-bold text-white">-{DISCOUNT_PERCENT}%</span>
            <span className="rounded-md bg-white/95 px-2 py-1 text-[10px] font-semibold text-[#1E3A2F]">Kammergetrocknet</span>
          </div>
          {renderPhoto()}
        </button>
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-[#71717A]">{product.speciesLabel}</p>
          <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left text-xl font-bold tracking-tight text-[#18181B] hover:text-[#1E3A2F]">
            {product.name}
          </button>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#52525B]">
            <div className="flex items-center text-[#C85A17]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
            <span className="font-medium text-[#18181B]">4,9</span><span>(12)</span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-[#52525B]">{product.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#F8F7F4] p-1">
              {product.availableLengths.map((length) => (
                <button key={length} type="button" onClick={() => setSelectedLength(length)} className={`rounded-md px-3 py-1.5 text-xs font-semibold ${selectedLength === length ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#52525B] hover:text-[#18181B]'}`}>
                  {length}
                </button>
              ))}
            </div>
            <div className="ml-auto text-right">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-sm text-[#A1A1AA] line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-xl font-bold text-[#18181B] tabular-nums">{formatEur(unitPrice)}</span>
              </div>
              <p className="text-xs text-[#71717A]">inkl. MwSt. {product.unitLabel}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="text-sm font-semibold text-[#52525B] underline-offset-4 hover:text-[#1E3A2F] hover:underline">Details ansehen</button>
            <button type="button" onClick={handleQuickAdd} className="ml-auto inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A94B12]">
              {justAdded ? <><Check className="h-4 w-4" />Hinzugefügt</> : <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-white transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedLength)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4] text-left"
        aria-label={`Details zu ${product.name} anzeigen`}
      >
        <div className="absolute left-3 top-3 z-[1] flex flex-wrap gap-1.5">
          <span className="rounded-md bg-[#C85A17] px-2 py-1 text-[10px] font-bold text-white">-{DISCOUNT_PERCENT}%</span>
          <span className="rounded-md bg-white/95 px-2 py-1 text-[10px] font-semibold text-[#1E3A2F]">&lt; 20% Feuchte</span>
        </div>
        {renderPhoto()}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#71717A]">{product.speciesLabel}</p>
        <button
          type="button"
          onClick={() => onSelectProduct(product, selectedLength)}
          className="mt-1 text-left text-base font-bold leading-snug text-[#18181B] hover:text-[#1E3A2F]"
        >
          {product.name}
        </button>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-[#52525B]">
          <div className="flex items-center text-[#C85A17]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
          <span className="font-medium text-[#18181B]">4,9</span>
          <span className="text-[#A1A1AA]">(12 Bewertungen)</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-mono text-sm text-[#A1A1AA] line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
          <span className="font-mono text-xl font-bold text-[#18181B] tabular-nums">{formatEur(unitPrice)}</span>
        </div>
        <p className="text-xs text-[#71717A]">inkl. MwSt. {product.unitLabel}</p>

        <div className="mt-4">
          <p className="mb-1.5 text-[11px] font-medium text-[#71717A]">Länge wählen</p>
          <div className="flex flex-wrap gap-1.5">
            {product.availableLengths.map((length) => (
              <button
                key={length}
                type="button"
                onClick={() => setSelectedLength(length)}
                className={`min-h-[36px] rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedLength === length
                    ? 'border-[#1E3A2F] bg-[#1E3A2F] text-white'
                    : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                }`}
              >
                {length}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-[#F8F7F4] p-3 text-xs">
          <div>
            <p className="text-[#71717A]">Feuchte</p>
            <p className="mt-0.5 font-semibold text-[#18181B]">{product.moisture}</p>
          </div>
          <div>
            <p className="text-[#71717A]">Brennwert</p>
            <p className="mt-0.5 font-semibold text-[#18181B]">{product.calorificPower}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#C85A17] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A94B12]"
        >
          {justAdded ? (
            <><Check className="h-4 w-4" />Hinzugefügt</>
          ) : (
            <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>
          )}
        </button>
      </div>
    </article>
  );
}
