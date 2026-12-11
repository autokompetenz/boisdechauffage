import { formatEur, getStaffelStartPrice, getUnitPrice } from '../data/products';
import { Product } from '../types/shop';

interface Props {
  products: Product[];
}

function pickImage(products: Product[], match: (p: Product) => boolean, fallback: string) {
  const p = products.find((x) => match(x) && (x.image || x.images?.[0]));
  return p?.image || p?.images?.[0] || fallback;
}

function minPrice(products: Product[], match: (p: Product) => boolean) {
  const prices = products.filter(match).map((p) => getStaffelStartPrice(getUnitPrice(p, p.defaultLength)));
  if (!prices.length) return null;
  return Math.min(...prices);
}

export function CategoryShopSection({ products }: Props) {
  const hardwoodPrice = minPrice(products, (p) => p.category === 'hardwood');
  const palletPrice = minPrice(products, (p) => p.category === 'pallet');
  const pelletsPrice = minPrice(products, (p) => p.category === 'pellets');
  const brikettsPrice = minPrice(products, (p) => p.category === 'briketts');

  const cats = [
    {
      href: '/catalogue?category=hardwood',
      title: 'Kaminholz auf Palette',
      subtitle: 'Sauber gestapelt · sofort heizbereit',
      price: hardwoodPrice ? `ab ${formatEur(hardwoodPrice)}` : 'ab 98,00 €',
      image: pickImage(products, (p) => p.category === 'hardwood', 'https://images.unsplash.com/photo-1523413555809-0fb1d4da238d?auto=format&fit=crop&w=1200&q=80'),
    },
    {
      href: '/catalogue?category=pallet',
      title: 'Brennholz lose / Kipper',
      subtitle: 'Für größeren Bedarf · effizient geliefert',
      price: palletPrice ? `ab ${formatEur(palletPrice)}` : 'ab 98,00 €',
      image: pickImage(products, (p) => p.category === 'pallet', 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80'),
    },
    {
      href: '/catalogue?category=pellets',
      title: 'Holzpellets ENplus A1',
      subtitle: 'Zertifizierte Qualität · auf Anfrage',
      price: pelletsPrice ? `ab ${formatEur(pelletsPrice)}` : 'auf Anfrage',
      image: pickImage(products, (p) => p.category === 'pellets', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'),
    },
    {
      href: '/catalogue?category=briketts',
      title: 'Holzbriketts RUF',
      subtitle: 'Kompakt & lange Brenndauer',
      price: brikettsPrice ? `ab ${formatEur(brikettsPrice)}` : 'auf Anfrage',
      image: pickImage(products, (p) => p.category === 'briketts', 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80'),
    },
  ];

  return (
    <section className="bg-white border-b border-[#E3E6E3]" id="sortiment-kategorien">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#215732]">Nach Konditionierung</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1A1D1A] sm:text-4xl">Wählen Sie Ihre Lieferform.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C6760]">Palette, lose Ware oder kompakte Brennstoffe – passend zu Ofen, Lager und Bedarf.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cats.map((c) => (
            <a key={c.title} href={c.href} className="group block overflow-hidden rounded-xl border border-[#E3E6E3] bg-white transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_8px_24px_rgba(26,29,26,0.06)]">
              <div className="aspect-[16/10] overflow-hidden bg-[#F6F7F5]">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]" />
              </div>
              <div className="p-4">
                <p className="text-xs text-[#6B756D]">{c.subtitle}</p>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#1A1D1A]">{c.title}</h3>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="font-mono text-sm font-medium text-[#215732] tabular-nums">{c.price}</p>
                  <span className="text-sm font-semibold text-[#D96B27]">Ansehen →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
