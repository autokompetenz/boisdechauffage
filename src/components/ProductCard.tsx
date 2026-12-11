import { Check, ShoppingBag, Star } from 'lucide-react';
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

  const handleQuickAdd = () => {
    onAddToCart(product, selectedLength, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const primaryImage = product.image || product.images?.[0] || '';
  const image = !imgError && primaryImage ? (
    <img src={primaryImage} alt={product.imageAlt || product.name} referrerPolicy="no-referrer" onError={() => setImgError(true)} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-[#F7F7F5] p-6 text-center text-sm text-[#71717A]">{product.name}</div>
  );

  if (layout === 'horizontal') {
    return (
      <article className="group flex flex-col overflow-hidden border border-[#E5E4E0] bg-white sm:flex-row">
        <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F7F7F5] text-left sm:w-72">
          {image}
        </button>
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="text-xs text-[#71717A]">Palettenware · {product.speciesLabel}</p>
          <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left font-display text-2xl font-semibold tracking-tight text-[#141413] hover:text-[#B84A14]">{product.name}</button>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#52525B]">
            <div className="flex text-[#B84A14]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</div>
            <span>4,9 (12)</span>
          </div>
          <p className="mt-2 text-sm text-[#52525B]">{product.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {product.availableLengths.map((length) => (
                <button key={length} type="button" onClick={() => setSelectedLength(length)} className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium ${selectedLength === length ? 'border-[#141413] bg-[#141413] text-white' : 'border-[#E5E4E0] bg-white text-[#52525B]'}`}>{length}</button>
              ))}
            </div>
            <div className="ml-auto text-right">
              <div className="flex items-baseline justify-end gap-2">
                <span className="font-mono text-sm text-[#A8A8A0] line-through tabular-nums">{formatEur(original)}</span>
                <span className="font-mono text-xl font-semibold text-[#141413] tabular-nums">{formatEur(unitPrice)}</span>
              </div>
              <p className="text-xs text-[#71717A]">{priceMode === 'pickup' ? 'Abholpreis' : 'Lieferpreis'} · {product.unitLabel}</p>
              <p className="mt-1 font-mono text-[11px] text-[#B84A14] tabular-nums">Staffelpreis ab {formatEur(staffelAb)}</p>
            </div>
          </div>
          <div className="mt-5">
            <button type="button" onClick={handleQuickAdd} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#B84A14] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E3D0E]">
              {justAdded ? <><Check className="h-4 w-4" />Hinzugefügt</> : <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>}
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border border-[#E5E4E0] bg-white">
      <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F5] text-left" aria-label={`Details zu ${product.name}`}>
        {image}
      </button>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-[11px] text-[#71717A]">Palettenware · {product.speciesLabel}</p>
          <span className="hidden shrink-0 text-[11px] text-[#71717A] sm:inline">Sofort lieferbar</span>
        </div>
        <button type="button" onClick={() => onSelectProduct(product, selectedLength)} className="mt-1 text-left font-display text-lg font-semibold leading-tight tracking-tight text-[#141413] hover:text-[#B84A14] sm:text-[1.35rem]">
          {product.name}
        </button>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#52525B] sm:text-xs">
          <div className="flex text-[#B84A14]">{[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />)}</div>
          <span>4,9</span>
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52525B] sm:text-sm">{product.moisture} · {product.calorificPower}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.availableLengths.map((length) => (
            <button key={length} type="button" onClick={() => setSelectedLength(length)} className={`min-h-[32px] rounded border px-2 py-1 text-[11px] font-medium sm:min-h-[36px] sm:px-2.5 sm:text-xs ${selectedLength === length ? 'border-[#141413] bg-[#141413] text-white' : 'border-[#E5E4E0] bg-white text-[#52525B] hover:border-[#A8A8A0]'}`}>
              {length}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xs text-[#A8A8A0] line-through tabular-nums sm:text-sm">{formatEur(original)}</span>
            <span className="font-mono text-lg font-semibold text-[#141413] tabular-nums sm:text-xl">{formatEur(unitPrice)}</span>
          </div>
          <p className="text-[11px] text-[#71717A] sm:text-xs">{priceMode === 'pickup' ? 'Abholpreis' : 'Lieferpreis'} · inkl. MwSt. {product.unitLabel}</p>
          <p className="mt-1 font-mono text-[11px] text-[#B84A14] tabular-nums">Staffelpreis ab {formatEur(staffelAb)}</p>

          <button type="button" onClick={handleQuickAdd} className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#B84A14] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3D0E]">
            {justAdded ? <><Check className="h-4 w-4" />Hinzugefügt</> : <><ShoppingBag className="h-4 w-4" />In den Warenkorb</>}
          </button>
        </div>
      </div>
    </article>
  );
}
