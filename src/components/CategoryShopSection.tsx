const CATS = [
  {
    href: '/catalogue?category=hardwood',
    title: 'Kaminholz auf Palette',
    subtitle: 'Sauber gestapelt · sofort heizbereit',
    price: 'ab 78,40 €',
    image: 'https://images.unsplash.com/photo-1523413555809-0fb1d4da238d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    href: '/catalogue?category=pallet',
    title: 'Brennholz Lose (Kipper)',
    subtitle: 'Für großen Bedarf · effizient geliefert',
    price: 'ab 78,40 €',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
  },
  {
    href: '/contact',
    title: 'Holzpellets ENplus A1',
    subtitle: 'Zertifizierte Qualität · auf Anfrage',
    price: 'auf Anfrage',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    href: '/contact',
    title: 'Holzbriketts RUF',
    subtitle: 'Kompakt & lange Brenndauer',
    price: 'auf Anfrage',
    image: 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1200&q=80',
  },
];

export function CategoryShopSection() {
  return (
    <section className="bg-white" id="sortiment-kategorien">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#52525B]">Nach Konditionierung</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl">Wählen Sie Ihre Lieferform.</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CATS.map((c) => (
            <a key={c.title} href={c.href} className="group block border border-[#E5E4E0] bg-white transition-colors hover:bg-[#F7F7F5]">
              <div className="aspect-[16/10] overflow-hidden bg-[#F7F7F5]">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
              <div className="p-4">
                <p className="text-xs text-[#71717A]">{c.subtitle}</p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#141413]">{c.title}</h3>
                <p className="mt-3 font-mono text-sm text-[#B84A14] tabular-nums">{c.price}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
