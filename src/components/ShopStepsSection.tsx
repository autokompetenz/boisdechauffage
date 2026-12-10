import { CreditCard, PackageCheck, ShoppingCart, Truck } from 'lucide-react';

const steps = [
  { icon: ShoppingCart, title: '1. Choisissez votre bois', text: 'Sélectionnez l’essence, la longueur et la quantité.' },
  { icon: CreditCard, title: '2. Commandez en ligne', text: 'Validez votre commande et recevez la référence de virement.' },
  { icon: PackageCheck, title: '3. Paiement SEPA', text: 'Réglez par virement bancaire (IBAN/BIC).' },
  { icon: Truck, title: '4. Livraison', text: 'Livraison sur palette selon votre zone et accès.' },
];

export function ShopStepsSection() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-semibold tracking-wide text-[#164E38]">Comment commander</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Achat simple en 4 étapes</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#164E38]/10 text-[#164E38]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900">{s.title}</p>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
