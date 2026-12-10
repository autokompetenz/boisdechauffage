import { CreditCard, MapPin, Phone, Truck } from 'lucide-react';

const cards = [
  { icon: Truck, title: 'Livraison sur palette', text: 'Livraison organisée selon votre zone et l’accès (hayon/transpalette).' , link: '/livraison', linkLabel: 'Voir la livraison' },
  { icon: CreditCard, title: 'Paiement virement SEPA', text: 'Commande confirmée immédiatement, règlement par virement IBAN/BIC.', link: '/paiement', linkLabel: 'Voir le paiement' },
  { icon: MapPin, title: 'Zones desservies', text: 'Herschberg et zones alentours. Indiquez votre code postal pour estimer la livraison.', link: '/livraison', linkLabel: 'Estimer ma livraison' },
  { icon: Phone, title: 'Besoin d’aide / devis', text: 'Une question sur un produit, un volume ou un accès ? Contactez-nous.', link: '/contact', linkLabel: 'Nous contacter' },
];

export function DeliveryPaymentCardsSection() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-semibold tracking-wide text-[#164E38]">Livraison & paiement</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Commander en toute simplicité</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#164E38]/10 text-[#164E38]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                <a href={c.link} className="mt-3 inline-flex text-sm font-semibold text-[#164E38] hover:underline">{c.linkLabel} →</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
