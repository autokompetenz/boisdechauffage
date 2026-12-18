import { Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Thomas K.',
    place: 'Kaiserslautern',
    text: 'Sehr gutes, trockenes Buchenholz. Die Lieferung war pünktlich und die Palette wurde sauber abgestellt. Gerne wieder.',
    rating: 5,
  },
  {
    name: 'Sabine M.',
    place: 'Pirmasens',
    text: 'Endlich Holz, das wirklich sofort brennt. Kommunikation freundlich und der Ablauf mit Überweisung war unkompliziert.',
    rating: 5,
  },
  {
    name: 'Daniel R.',
    place: 'Zweibrücken',
    text: 'Gute Qualität, saubere Scheite und zuverlässige Abwicklung. Besonders praktisch fand ich die Lieferung mit Hebebühne.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#F6F7F5]" id="bewertungen">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#D96B27]">Kundenbewertungen</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1A1D1A] sm:text-3xl">Vertrauen durch echte Erfahrungen</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#5C6760]">
            <div className="flex text-[#D96B27]">{[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <span className="font-semibold text-[#1A1D1A]">4,9/5</span>
            <span>aus Kundenzufriedenheit</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <article key={r.name} className="rounded-md border border-[#E3E6E3] bg-white p-6">
              <div className="flex items-center gap-1 text-[#D96B27]">
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C6760]">“{r.text}”</p>
              <div className="mt-5 border-t border-[#E3E6E3] pt-4">
                <p className="text-sm font-semibold text-[#1A1D1A]">{r.name}</p>
                <p className="text-xs text-[#6B756D]">{r.place} • Verifizierter Kauf</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
