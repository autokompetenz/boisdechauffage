import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DISCOUNT_PERCENT, formatEur, getOriginalUnitPrice, getUnitPrice } from '../data/products';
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
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-900 shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] sm:top-4 sm:right-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative bg-slate-100 md:col-span-6">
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
              <p className="text-xs font-medium text-slate-500">
                {product.speciesLabel} · {product.stockNote}
              </p>
              <h2
                id="pdp-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-mono text-base text-slate-400 line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-2xl font-bold text-[#B91C1C] tabular-nums">{formatEur(unitPrice)}</span>
                <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-bold text-[#B91C1C]">-{DISCOUNT_PERCENT}%</span>
                <span className="text-sm text-slate-500">TTC {product.unitLabel}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{product.description}</p>

              <dl className="mt-6 space-y-2.5 border-y border-slate-200 py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Humidité</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {product.moisture}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Pouvoir calorifique</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    {product.calorificPower}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Origine</dt>
                  <dd className="text-right font-medium text-slate-900">{product.origin}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Séchage</dt>
                  <dd className="text-right font-medium text-slate-900">{product.dryingMethod}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <span className="block text-xs font-medium text-slate-500">Longueur de coupe</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.availableLengths.map((length) => {
                    const priceForLength = getUnitPrice(product, length);
                    return (
                      <button
                        key={length}
                        type="button"
                        onClick={() => setSelectedLength(length)}
                        className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                          selectedLength === length
                            ? 'border-[#164E38] bg-[#164E38] text-white'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-slate-900'
                        }`}
                      >
                        {length} · {formatEur(priceForLength)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 pt-4 sm:flex-row sm:items-center">
              <div className="flex items-center self-start rounded-lg border border-slate-300 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuer la quantité"
                  className="inline-flex h-11 w-11 items-center justify-center text-slate-900 hover:bg-slate-50"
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
                  className="inline-flex h-11 w-11 items-center justify-center text-slate-900 hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 rounded-lg bg-[#164E38] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38]"
              >
                <span>Ajouter au panier</span>
                <span className="font-mono tabular-nums opacity-95">· {formatEur(lineTotal)}</span>
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600 sm:grid-cols-2">
              <p>✓ Bois sec prêt à l’emploi</p>
              <p>✓ Livraison sur palette</p>
              <p>✓ Paiement par virement SEPA</p>
              <p>✓ Confirmation de commande immédiate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
