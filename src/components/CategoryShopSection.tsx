import { ArrowRight } from 'lucide-react';

const CATS = [
  {
    href: '/catalogue?category=hardwood',
    title: 'Kaminholz / Brennholz',
    desc: 'Buche, Eiche, Hainbuche – ofenfertig gespalten.',
    badge: 'Beliebt',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=75',
  },
  {
    href: '/catalogue?category=pallet',
    title: 'Holz auf Palette',
    desc: 'Sauber gestapelt, einfach zu lagern und zu liefern.',
    badge: 'Praktisch',
    image: 'https://images.unsplash.com/photo-1544829728-e5cb9eedc20e?auto=format&fit=crop&w=900&q=75',
  },
  {
    href: '/catalogue?category=kindling',
    title: 'Anzündholz & Zubehör',
    desc: 'Für schnelles, sicheres Anfeuern.',
    badge: 'Zubehör',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=75',
  },
  {
    href: '/contact',
    title: 'Pellets & Briketts',
    desc: 'ENplus A1 Pellets und Briketts auf Anfrage.',
    badge: 'Auf Anfrage',
    image: 'https://images.unsplash.com/photo-1517594422361-5eeb8ae275a9?auto=format&fit=crop&w=900&q=75',
  },
];

export function CategoryShopSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#1E3A2F]">Kategorien</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">Für Wärme gemacht</h2>
            <p className="mt-2 text-sm text-[#52525B]">Finden Sie schnell das passende Produkt für Ihren Bedarf.</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CATS.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className="group overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F8F7F4] transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E7E5E4]">
                <img src={c.image} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-[#18181B]">{c.title}</h3>
                  <span className="rounded-full border border-[#E4E4E7] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#52525B]">{c.badge}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2F]">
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
