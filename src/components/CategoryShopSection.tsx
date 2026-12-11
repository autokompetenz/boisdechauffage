import { ArrowRight } from 'lucide-react';

const CATS = [
  {
    href: '/catalogue?category=hardwood',
    title: 'Kaminholz / Brennholz',
    desc: 'Buche, Eiche, Hainbuche – ofenfertig gespalten.',
    badge: 'Beliebt',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=900&q=80',
  },
  {
    href: '/catalogue?category=pallet',
    title: 'Holz auf Palette',
    desc: 'Sauber gestapelt, einfach zu lagern und zu liefern.',
    badge: 'Praktisch',
    image: 'https://images.unsplash.com/photo-1523413555809-0fb1d4da238d?auto=format&fit=crop&w=900&q=80',
  },
  {
    href: '/catalogue?category=kindling',
    title: 'Anzündholz & Zubehör',
    desc: 'Für schnelles, sicheres Anfeuern.',
    badge: 'Zubehör',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    href: '/contact',
    title: 'Pellets & Briketts',
    desc: 'ENplus A1 Pellets und Briketts auf Anfrage.',
    badge: 'Auf Anfrage',
    image: 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=900&q=80',
  },
];

export function CategoryShopSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#1F4D3A]">Kategorien</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1C1A] sm:text-3xl">Für Wärme gemacht</h2>
            <p className="mt-2 text-sm text-[#5C5C57]">Finden Sie schnell das passende Produkt für Ihren Bedarf.</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CATS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className="group overflow-hidden rounded-2xl border border-[#E7E2D9] bg-[#FAF8F4] transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E7E5E4]">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-[#1C1C1A]">{c.title}</h3>
                  <span className="rounded-full border border-[#E7E2D9] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#5C5C57]">{c.badge}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5C57]">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D3A]">
                  Ansehen <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
