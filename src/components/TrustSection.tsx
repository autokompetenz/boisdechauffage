import { BadgeCheck, Flame, ShieldCheck, Truck } from 'lucide-react';

const ITEMS = [
  {
    icon: Flame,
    title: 'Bois sec certifié',
    text: 'Humidité contrôlée < 18 % pour un rendement optimal.',
  },
  {
    icon: Truck,
    title: 'Livraison sur palette',
    text: 'Hayon + transpalette, créneau confirmé par SMS.',
  },
  {
    icon: ShieldCheck,
    title: 'Virement SEPA sécurisé',
    text: 'Référence unique par commande, IBAN/BIC fournis à la validation.',
  },
  {
    icon: BadgeCheck,
    title: 'Traçabilité & conformité',
    text: 'Registre/TVA affichés, informations société transparentes.',
  },
];

export function TrustSection() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 sm:py-8 lg:grid-cols-4 lg:px-8">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#164E38]/10 text-[#164E38]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
