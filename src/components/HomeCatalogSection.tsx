import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatEur, getStaffelStartPrice, getUnitPrice } from '../data/products';
import { Product, WoodLength } from '../types/shop';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onSelectProduct: (product: Product, activeLength: WoodLength) => void;
}

const LENGTHS: { id: 'all' | WoodLength; label: string }[] = [
  { id: 'all', label: 'Alle Längen' },
  { id: '25 cm', label: '25 cm' },
  { id: '33 cm', label: '33 cm' },
  { id: '50 cm', label: '50 cm' },
];

export function HomeCatalogSection({ products, onAddToCart, onSelectProduct }: Props) {
  const [q, setQ] = useState('');
  const [length, setLength] = useState<'all' | WoodLength>('all');
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return products.filter((p) => {
      if (length !== 'all' && !p.availableLengths.includes(length)) return false;
      if (query && !`${p.name} ${p.speciesLabel} ${p.description} ${p.category}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [products, q, length]);

  const paletteProducts = filtered.filter((p) => p.category === 'hardwood' || p.category === 'pallet');
  const pelletsProducts = filtered.filter((p) => p.category === 'pellets' || p.category === 'briketts');
  const otherProducts = filtered.filter((p) => p.category === 'kindling' || p.category === 'accessories');
  const hasAny = filtered.length > 0;

  const Section = ({ title, subtitle, items, limit = 3, categoryLink }: { title: string; subtitle: string; items: Product[]; limit?: number; categoryLink: string }) => {
    const shown = items.slice(0, limit);
    return (
    <div className="mt-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1A1D1A]">{title}</h3>
          <p className="mt-1 text-sm text-[#5C6760]">{subtitle}</p>
        </div>
        <a href={categoryLink} className="text-sm font-semibold text-[#215732] hover:text-[#1A4728]">Alle ansehen →</a>
      </div>
      {items.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-[#D7DDD8] bg-[#F6F7F5] px-5 py-8 text-sm text-[#5C6760]">
          Aktuell keine Produkte in dieser Kategorie. Neue Produkte erscheinen hier automatisch.
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} layout="vertical" priceMode={mode} />
            ))}
          </div>
          {items.length > shown.length && (
            <div className="mt-5">
              <a href={categoryLink} className="inline-flex min-h-[44px] items-center rounded-md border border-[#D7DDD8] bg-white px-5 py-2.5 text-sm font-semibold text-[#215732] transition-colors hover:bg-[#F6F7F5]">
                Weitere Produkte anzeigen ({items.length - shown.length})
              </a>
            </div>
          )}
        </>
      )}
    </div>
  ); };

  const lowest = useMemo(() => {
    if (!products.length) return null;
    return Math.min(...products.map((p) => getStaffelStartPrice(getUnitPrice(p, p.defaultLength))));
  }, [products]);

  return (
    <section className="bg-white border-b border-[#E3E6E3]" id="sortiment">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#215732]">Sortiment</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1A1D1A] sm:text-4xl">Brennholz finden, das zu Ihnen passt.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C6760] sm:text-base">
            Wählen Sie Länge, Lieferart und Produkt direkt aus. {lowest ? <span>Preise <span className="font-mono font-medium text-[#215732] tabular-nums">ab {formatEur(lowest)}</span>.</span> : null}
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-[#E3E6E3] bg-[#F6F7F5] p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="inline-flex w-full rounded-md border border-[#D7DDD8] bg-white p-1 sm:w-auto">
              <button type="button" onClick={() => setMode('delivery')} className={`min-h-[42px] flex-1 rounded px-3 py-2 text-sm font-semibold transition-colors duration-150 sm:flex-none ${mode === 'delivery' ? 'bg-[#215732] text-white' : 'text-[#4E5A52] hover:bg-[#F6F7F5]'}`}>Lieferpreis frei Haus</button>
              <button type="button" onClick={() => setMode('pickup')} className={`min-h-[42px] flex-1 rounded px-3 py-2 text-sm font-semibold transition-colors duration-150 sm:flex-none ${mode === 'pickup' ? 'bg-[#215732] text-white' : 'text-[#4E5A52] hover:bg-[#F6F7F5]'}`}>Abholung Herschberg</button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-0 sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A857D]" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Produkt suchen..." className="h-11 w-full rounded-md border border-[#D7DDD8] bg-white pl-9 pr-3 text-sm text-[#1A1D1A] outline-none transition-colors focus:border-[#215732]" />
              </div>
              <div className="hidden items-center gap-2 text-xs font-medium text-[#6B756D] lg:flex">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filter</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {LENGTHS.map((l) => (
              <button key={l.id} type="button" onClick={() => setLength(l.id)} className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${length === l.id ? 'border-[#D96B27] bg-[#D96B27] text-white' : 'border-[#D7DDD8] bg-white text-[#4E5A52] hover:border-[#C9D3CB]'}`}>
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {!hasAny ? (
          <div className="mt-8 rounded-xl border border-dashed border-[#D7DDD8] bg-[#F6F7F5] px-6 py-14 text-center">
            <p className="font-display text-2xl font-semibold text-[#1A1D1A]">Derzeit keine Produkte verfügbar</p>
            <p className="mt-2 text-sm text-[#5C6760]">Sobald Produkte im Admin angelegt sind, erscheinen sie hier automatisch.</p>
          </div>
        ) : (
          <>
            <Section
              title="Kaminholz & Brennholz"
              subtitle="Paletten und lose Ware – bereit für Lieferung oder Abholung."
              items={paletteProducts}
              limit={3}
              categoryLink="/catalogue?category=hardwood"
            />
            <Section
              title="Pellets & Briketts"
              subtitle="Kompakte Brennstoffe für Ofen und Heizung."
              items={pelletsProducts}
              limit={3}
              categoryLink="/catalogue?category=pellets"
            />
            <Section
              title="Anzündholz, Zubehör & weitere Sortimente"
              subtitle="Praktische Ergänzungen rund ums Heizen."
              items={otherProducts}
              limit={3}
              categoryLink="/catalogue?category=accessories"
            />
          </>
        )}
      </div>
    </section>
  );
}
