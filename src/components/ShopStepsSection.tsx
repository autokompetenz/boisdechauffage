import { CalendarCheck, PackageCheck, Truck } from 'lucide-react';

const STEPS = [
  {
    icon: PackageCheck,
    step: '01',
    title: 'Online bestellen',
    text: 'Holzart, Länge und Menge wählen und bequem in den Warenkorb legen.',
  },
  {
    icon: CalendarCheck,
    step: '02',
    title: 'Bestätigung & Termin',
    text: 'Sie erhalten Ihre Bestellbestätigung. Die Lieferung wird mit Ihnen abgestimmt.',
  },
  {
    icon: Truck,
    step: '03',
    title: 'Lieferung mit Hebebühne',
    text: 'Wir liefern per Palette und entladen mit Hebebühne bis zur befahrbaren Einfahrt.',
  },
];

export function ShopStepsSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#D96B27]">So funktioniert’s</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1A1D1A] sm:text-3xl">In 3 Schritten zu Ihrem Brennholz</h2>
          <p className="mt-2 text-sm text-[#5C6760]">Einfach bestellen, zuverlässig geliefert – ohne unnötige Umwege.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="relative rounded-none border border-[#E3E6E3] bg-[#F6F7F5] p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#1A1D1A] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#9AA39D]">{s.step}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#1A1D1A]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6760]">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
