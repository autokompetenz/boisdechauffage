import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DISCOUNT_PERCENT, formatEur, getOriginalUnitPrice, getStaffelpreis, getUnitPrice } from '../data/products';
import { Product, WoodLength } from '../types/shop';

interface ProductModalProps {
  product: Product | null;
  initialLength: WoodLength;
  onClose: () => void;
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
}

export function ProductModal({
  product,
  initialLength,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedLength, setSelectedLength] = useState<WoodLength>(initialLength);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedLength(initialLength || product.defaultLength);
      setQuantity(1);
    }
  }, [product, initialLength]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice = getUnitPrice(product, selectedLength);
  const lineTotal = unitPrice * quantity;

  const handleConfirm = () => {
    onAddToCart(product, selectedLength, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E5E4E0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Schließen la fiche Produkt"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E4E0] bg-white/95 text-[#141413] shadow-sm transition-colors hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A14] sm:top-4 sm:right-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative bg-[#F7F7F5] md:col-span-6">
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-4 py-3">
              <p className="text-right text-xs font-semibold tracking-wide text-white/95 sm:text-sm" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}>
                Brennholz Schneble GmbH
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#71717A]">
                {product.speciesLabel} · {product.stockNote}
              </p>
              <h2
                id="pdp-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#141413]"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-mono text-base text-[#A8A8A0] line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-2xl font-bold text-[#B84A14] tabular-nums">{formatEur(unitPrice)}</span>
                <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-bold text-[#B84A14]">-{DISCOUNT_PERCENT}%</span>
                <span className="text-sm text-[#71717A]">inkl. MwSt. {product.unitLabel}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">{product.description}</p>

              <dl className="mt-6 space-y-2.5 border-y border-[#E5E4E0] py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#71717A]">Feuchte</dt>
                  <dd className="font-mono font-semibold text-[#141413] tabular-nums">
                    {product.moisture}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#71717A]">Brennwert</dt>
                  <dd className="font-mono font-semibold text-[#141413] tabular-nums">
                    {product.calorificPower}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#71717A]">Herkunft</dt>
                  <dd className="text-right font-medium text-[#141413]">{product.origin}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#71717A]">Trocknung</dt>
                  <dd className="text-right font-medium text-[#141413]">{product.dryingMethod}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <span className="block text-xs font-medium text-[#71717A]">Länge de coupe</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.availableLengths.map((length) => {
                    const priceForLength = getUnitPrice(product, length);
                    return (
                      <button
                        key={length}
                        type="button"
                        onClick={() => setSelectedLength(length)}
                        className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                          selectedLength === length
                            ? 'border-[#141413] bg-[#141413] text-white'
                            : 'border-[#D6D0C6] bg-white text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        {length} · {formatEur(priceForLength)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border border-[#E5E4E0] bg-[#F7F7F5] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#71717A]">Staffelpreise</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                {[1,2,3].map((q) => {
                  const ppu = getStaffelpreis(unitPrice, q);
                  const active = (q === 3 && quantity >= 3) || (q === 2 && quantity === 2) || (q === 1 && quantity === 1);
                  return (
                    <button key={q} type="button" onClick={() => setQuantity(q)} className={`rounded-md border px-3 py-2 text-left ${active ? 'border-[#B84A14] bg-white' : 'border-[#E5E4E0] bg-white/70 hover:bg-white'}`}>
                      <span className="block text-xs text-[#71717A]">{q === 3 ? '3+ Einheiten' : `${q} Einheit${q>1?'en':''}`}</span>
                      <span className="mt-1 block font-mono font-semibold text-[#141413] tabular-nums">{formatEur(ppu)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 pt-0 sm:flex-row sm:items-center">
              <div className="flex items-center self-start rounded-md border border-[#D6D0C6] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuer la quantité"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#141413] hover:bg-[#F7F7F5]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Augmenter la quantité"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#141413] hover:bg-[#F7F7F5]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 rounded-md bg-[#B84A14] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9E3D0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A14]"
              >
                <span>In den Warenkorb</span>
                <span className="font-mono tabular-nums opacity-95">· {formatEur(lineTotal)}</span>
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 rounded-md bg-[#F7F7F5] p-3 text-xs text-[#52525B] sm:grid-cols-2">
              <p>✓ Bois sec prêt à l’emploi</p>
              <p>✓ Lieferung auf Palette</p>
              <p>✓ Zahlung per SEPA-Überweisung</p>
              <p>✓ Bestätigung de commande immédiate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
