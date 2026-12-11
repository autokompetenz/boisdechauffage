import { Truck, Package, Warehouse } from 'lucide-react';

const MODES = [
  { icon: Truck, title: 'Paletten-LKW', text: 'Sauber palettiert, geliefert bis zur geeigneten Abladestelle. Ideal für Kaminholz auf Palette.' },
  { icon: Package, title: 'Kipper / Lose Ware', text: 'Für größere Mengen und passenden Zugang. Menge und Anlieferung werden klar abgestimmt.' },
  { icon: Warehouse, title: 'Lagerabholung', text: 'Abholung in Herschberg nach Absprache. Praktisch, wenn Sie flexibel sind.' },
];

export function LogisticsSection() {
  return (
    <section className="bg-[#F6F7F5] border-y border-[#E3E6E3]" id="logistik">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#215732]">Logistik</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1A1D1A] sm:text-4xl">Lieferung, die zum Zugang passt.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C6760]">Wählen Sie die passende Anlieferung – transparent und praxisnah.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {MODES.map((m) => (
            <div key={m.title} className="rounded-xl border border-[#E3E6E3] bg-white p-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#EDF5EF] text-[#215732]">
                <m.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#1A1D1A]">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6760]">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
