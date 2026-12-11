import { BadgeCheck, Flame, ShieldCheck, Truck } from 'lucide-react';

const ITEMS = [
  {
    icon: Flame,
    title: 'Kammergetrocknet < 20 %',
    text: 'Sauberes, effizientes Brennen mit hoher Wärmeleistung.',
  },
  {
    icon: Truck,
    title: 'Lieferung mit Hebebühne',
    text: 'Bequeme Zustellung per Palette bis zur Einfahrt.',
  },
  {
    icon: BadgeCheck,
    title: 'Geprüfte Qualität',
    text: 'Sorgfältig ausgewähltes Holz aus regionaler Forstwirtschaft.',
  },
  {
    icon: ShieldCheck,
    title: 'Sichere Zahlung',
    text: 'Bezahlung per SEPA-Überweisung mit klarer Bestellreferenz.',
  },
];

export function TrustSection() {
  return (
    <section className="border-y border-[#E7E2D9] bg-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F4D3A]/8 text-[#1F4D3A]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1C1C1A]">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#5C5C57]">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
