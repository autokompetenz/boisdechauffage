import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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
  const [activeImage, setActiveImage] = useState(0);

  const images = useMemo(() => {
    const list = (product?.images && product.images.length ? product.images : (product?.image ? [product.image] : [])).filter(Boolean);
    return list.length ? list : [];
  }, [product]);

  useEffect(() => {
    if (product) {
      setSelectedLength(initialLength || product.defaultLength);
      setQuantity(1);
      setActiveImage(0);
    }
  }, [product, initialLength]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) setActiveImage((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft' && images.length > 1) setActiveImage((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose, images.length]);

  if (!product) return null;

  const unitPrice = getUnitPrice(product, selectedLength);
  const lineTotal = unitPrice * quantity;
  const currentImage = images[activeImage] || product.image;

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
        className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E3E6E3] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Produktdetails schließen"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E3E6E3] bg-white/95 text-[#1A1D1A] shadow-sm transition-colors hover:bg-[#F6F7F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] sm:top-4 sm:right-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="bg-[#F6F7F5] md:col-span-6">
            <div className="relative">
              <img
                src={currentImage}
                alt={product.imageAlt || product.name}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-4 py-3">
                <p className="text-right text-xs font-semibold tracking-wide text-white/95 sm:text-sm" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.45)' }}>
                  Brennholz Schneble GmbH
                </p>
              </div>
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)} aria-label="Vorheriges Bild" className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1D1A] shadow hover:bg-white">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => setActiveImage((i) => (i + 1) % images.length)} aria-label="Nächstes Bild" className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1A1D1A] shadow hover:bg-white">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
                    {activeImage + 1}/{images.length}
                  </div>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2 border-t border-[#E3E6E3] p-3">
                {images.map((img, idx) => (
                  <button key={`${idx}-${img.slice(0, 16)}`} type="button" onClick={() => setActiveImage(idx)} className={`overflow-hidden rounded border ${idx === activeImage ? 'border-[#D96B27] ring-1 ring-[#D96B27]' : 'border-[#E3E6E3] opacity-80 hover:opacity-100'}`}>
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="aspect-square w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#6B756D]">
                {product.speciesLabel} · {product.stockNote}
              </p>
              <h2
                id="pdp-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#1A1D1A]"
              >
                {product.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-mono text-base text-[#9AA39D] line-through tabular-nums">{formatEur(getOriginalUnitPrice(product, selectedLength))}</span>
                <span className="font-mono text-2xl font-bold text-[#D96B27] tabular-nums">{formatEur(unitPrice)}</span>
                <span className="rounded bg-[#FFF4EE] px-2 py-0.5 text-xs font-bold text-[#D96B27]">-{DISCOUNT_PERCENT}%</span>
                <span className="text-sm text-[#6B756D]">inkl. MwSt. {product.unitLabel}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5C6760]">{product.description}</p>

              <dl className="mt-6 space-y-2.5 border-y border-[#E3E6E3] py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B756D]">Feuchte</dt>
                  <dd className="font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {product.moisture}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B756D]">Brennwert</dt>
                  <dd className="font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {product.calorificPower}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B756D]">Herkunft</dt>
                  <dd className="text-right font-medium text-[#1A1D1A]">{product.origin}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B756D]">Trocknung</dt>
                  <dd className="text-right font-medium text-[#1A1D1A]">{product.dryingMethod}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <span className="block text-xs font-medium text-[#6B756D]">Schnittlänge</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {!(product.availableLengths.length <= 1 && (product.availableLengths[0] === 'Standard' || product.availableLengths[0] === '20 cm (Unique)')) && product.availableLengths.map((length) => {
                    const priceForLength = getUnitPrice(product, length);
                    return (
                      <button
                        key={length}
                        type="button"
                        onClick={() => setSelectedLength(length)}
                        className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                          selectedLength === length
                            ? 'border-[#215732] bg-[#215732] text-white'
                            : 'border-[#D7DDD8] bg-white text-[#1A1D1A] hover:border-[#215732]'
                        }`}
                      >
                        {length} · {formatEur(priceForLength)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border border-[#E3E6E3] bg-[#F6F7F5] p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#6B756D]">Staffelpreise</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                {[1,2,3].map((q) => {
                  const ppu = getStaffelpreis(unitPrice, q);
                  const active = (q === 3 && quantity >= 3) || (q === 2 && quantity === 2) || (q === 1 && quantity === 1);
                  return (
                    <button key={q} type="button" onClick={() => setQuantity(q)} className={`rounded-md border px-3 py-2 text-left ${active ? 'border-[#D96B27] bg-white' : 'border-[#E3E6E3] bg-white/70 hover:bg-white'}`}>
                      <span className="block text-xs text-[#6B756D]">{q === 3 ? '3+ Einheiten' : `${q} Einheit${q>1?'en':''}`}</span>
                      <span className="mt-1 block font-mono font-semibold text-[#1A1D1A] tabular-nums">{formatEur(ppu)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 pt-0 sm:flex-row sm:items-center">
              <div className="flex items-center self-start rounded-md border border-[#D7DDD8] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Menge verringern"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#1A1D1A] hover:bg-[#F6F7F5]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Menge erhöhen"
                  className="inline-flex h-11 w-11 items-center justify-center text-[#1A1D1A] hover:bg-[#F6F7F5]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 rounded-md bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#C25A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
              >
                <span>In den Warenkorb</span>
                <span className="font-mono tabular-nums opacity-95">· {formatEur(lineTotal)}</span>
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 rounded-md bg-[#F6F7F5] p-3 text-xs text-[#5C6760] sm:grid-cols-2">
              <p>✓ Trockenes Kaminholz, einsatzbereit</p>
              <p>✓ Lieferung auf Palette</p>
              <p>✓ Zahlung per SEPA-Überweisung</p>
              <p>✓ Sofortige Bestellbestätigung</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
