import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Product, ProductCategory, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

const TYPE_FILTERS: { id: 'all' | ProductCategory; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'hardwood', label: 'Brennholz' },
  { id: 'pallet', label: 'Paletten' },
  { id: 'kindling', label: 'Anzündholz' },
];

const LENGTH_FILTERS: { id: 'all' | WoodLength; label: string }[] = [
  { id: 'all', label: 'Alle Längen' },
  { id: '25 cm', label: '25 cm' },
  { id: '33 cm', label: '33 cm' },
  { id: '50 cm', label: '50 cm' },
];

export function BestSellersSection({ products, onAddToCart, onSelectProduct }: Props) {
  const [type, setType] = useState<'all' | ProductCategory>('all');
  const [length, setLength] = useState<'all' | WoodLength>('all');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (type !== 'all' && p.category !== type) return false;
      if (length !== 'all' && !p.availableLengths.includes(length)) return false;
      return true;
    });
  }, [products, type, length]);

  const picks = filtered.slice(0, 4);

  return (
    <section className="bg-[#F8F7F4]" id="produkte">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#1E3A2F]">Bestseller</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">Beliebtes Brennholz online kaufen</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#52525B]">Wählen Sie Holzart und Länge – direkt in den Warenkorb, transparent und sicher.</p>
          </div>
          {products.length > 0 && (
            <a href="/catalogue" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2F] hover:underline">
              Alle Produkte ansehen <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-b border-[#E4E4E7] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setType(f.id)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  type === f.id ? 'border-[#1E3A2F] bg-[#1E3A2F] text-white' : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {LENGTH_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLength(f.id)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  length === f.id ? 'border-[#C85A17] bg-[#C85A17]/10 text-[#C85A17]' : 'border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#A1A1AA]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {picks.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E4E4E7] bg-white px-6 py-12 text-center">
            <p className="text-lg font-semibold text-[#18181B]">{products.length === 0 ? 'Der Shop wird gerade befüllt' : 'Keine passenden Produkte'}</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">
              {products.length === 0
                ? 'Neue Produkte sind in Kürze verfügbar. Für eine individuelle Anfrage kontaktieren Sie uns gerne direkt.'
                : 'Bitte passen Sie den Filter an oder sehen Sie sich alle Produkte im Shop an.'}
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1E3A2F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162D24]">Angebot anfragen</a>
              <a href="/catalogue" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#18181B] hover:bg-[#F8F7F4]">Zum Shop</a>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {picks.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} layout="vertical" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
