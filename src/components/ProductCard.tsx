import { Check, Eye, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { formatEur, getOriginalUnitPrice, getStaffelStartPrice, getUnitPrice } from '../data/products';
import { Product, WoodLength } from '../types/shop';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
  layout?: 'vertical' | 'horizontal';
  priceMode?: 'delivery' | 'pickup';
}

export function ProductCard({ product, onAddToCart, onSelectProduct, layout = 'vertical', priceMode = 'delivery' }: ProductCardProps) {
  const [selectedLength, setSelectedLength] = useState<WoodLength>(product.defaultLength);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const unitPrice = getUnitPrice(product, selectedLength);
  const original = getOriginalUnitPrice(product, selectedLength);
  const staffelAb = getStaffelStartPrice(unitPrice);
  const primaryImage = product.image || product.images?.[0] || '';

  const handleQuickAdd = () => {
    onAddToCart(product, selectedLength, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const image = !imgError && primaryImage ? (
    <img src={primaryImage} alt={product.imageAlt || product.name} referrerPolicy="no-referrer" onError={() => setImgError(true)} className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]" />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-[#F6F7F5] p-6 text-center text-sm text-[#6B756D]">{product.name}</div>
  );

  const showLengthPicker = !(product.availableLengths.length <= 1 && (product.availableLengths[0] === 'Standard' || product.availableLengths[0] === '20 cm (Unique)'));
  const lengthPicker = showLengthPicker ? (
    <div className="flex flex-wrap gap-1.5">
      {product.availableLengths.map((length) => (
        <button
          key={length}
          type="button"
          onClick={() => setSelectedLength(length)}
          className={`min-h-[34px] rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors duration-150 sm:min-h-[36px] sm:text-xs ${selectedLength === length ? 'border-[#215732] bg-[#215732] text-white' : 'border-[#D7DDD8] bg-white text-[#3E4A43] hover:border-[#215732]'}`}
        >
          {length}
        </button>
      ))}
    </div>
  ) : null;

  if (layout === 'horizontal') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E3E6E3] bg-white transition-shadow duration-200 hover:shadow-sm sm:flex-row">
        <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F6F7F5] text-left sm:w-72">
          {image}
        </button>
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="text-xs font-medium text-[#6B756D]">{product.speciesLabel}</p>
          <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left font-display text-2xl font-semibold tracking-tight text-[#1A1D1A] transition-colors hover:text-[#215732]">{product.name}</button>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#5C6760]">
            <div className="flex text-[#D96B27]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
            <span>4,9</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#5C6760]">{product.description}</p>
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div>{lengthPicker}</div>
            <div className="ml-auto text-right">
              <p className="text-[11px] font-medium uppercase tracking-wide text-[#6B756D]">ab</p>
              <div className="flex items-baseline justify-end gap-2">
                <span className="font-mono text-sm text-[#9AA39D] line-through tabular-nums">{formatEur(original)}</span>
                <span className="font-mono text-xl font-semibold text-[#1A1D1A] tabular-nums">{formatEur(unitPrice)}</span>
              </div>
              <p className="text-xs text-[#6B756D]">{priceMode === 'pickup' ? 'Abholung' : 'Frei Haus'} · {product.unitLabel}</p>
              <p className="mt-1 font-mono text-[11px] text-[#215732] tabular-nums">Staffelpreis ab {formatEur(staffelAb)}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={handleQuickAdd} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A]">
              {justAdded ? <><Check className="h-4 w-4" />Hinzugefügt</> : <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>}
            </button>
            <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="inline-flex min-h-[44px] items-center gap-2 px-1 text-sm font-semibold text-[#215732] hover:underline">
              <Eye className="h-4 w-4" />Details & Staffelpreise
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E3E6E3] bg-white transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(26,29,26,0.06)]">
      <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F7F5] text-left" aria-label={`Details zu ${product.name}`}>
        {image}
        <div className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-[#215732] shadow-sm">
          {product.stockNote || 'Verfügbar'}
        </div>
      </button>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="min-w-0 truncate text-[11px] font-medium text-[#6B756D]">{product.speciesLabel}</p>
        <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left font-display text-[1.05rem] font-semibold leading-tight tracking-tight text-[#1A1D1A] transition-colors hover:text-[#215732] sm:text-[1.3rem]">
          {product.name}
        </button>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#5C6760] sm:text-xs">
          <div className="flex text-[#D96B27]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />)}</div>
          <span>4,9</span>
          <span className="text-[#A7B0A9]">·</span>
          <span className="truncate">{product.moisture}</span>
        </div>

        <div className="mt-3">{lengthPicker}</div>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#6B756D]">ab</p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[#9AA39D] line-through tabular-nums sm:text-sm">{formatEur(original)}</span>
                <span className="font-mono text-lg font-semibold text-[#1A1D1A] tabular-nums sm:text-xl">{formatEur(unitPrice)}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-[#6B756D]">{priceMode === 'pickup' ? 'Abholung' : 'Frei Haus'}</p>
              <p className="font-mono text-[10px] text-[#215732] tabular-nums">ab {formatEur(staffelAb)}</p>
            </div>
          </div>
          <p className="mt-1 text-[11px] text-[#6B756D]">inkl. MwSt. · {product.unitLabel}</p>

          <div className="mt-3 grid grid-cols-1 gap-2">
            <button type="button" onClick={handleQuickAdd} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#D96B27] px-3 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#C25A1A] active:scale-[0.99]">
              {justAdded ? <><Check className="h-4 w-4" />Hinzugefügt</> : <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>}
            </button>
            <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-[#D7DDD8] px-3 py-2 text-xs font-semibold text-[#215732] transition-colors duration-150 hover:bg-[#F6F7F5]">
              Details & Staffelpreise
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
