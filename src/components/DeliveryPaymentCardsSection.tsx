import { CreditCard, MapPin, Phone, Truck } from 'lucide-react';

const cards = [
  { icon: Truck, title: 'Lieferung auf Palette', text: 'Lieferung je nach Zone und Zugang (Hebebühne/Hubwagen).' , link: '/livraison', linkLabel: 'Lieferung ansehen' },
  { icon: CreditCard, title: 'Zahlung per SEPA-Überweisung', text: 'Bestellung sofort bestätigt, Zahlung per IBAN/BIC-Überweisung.', link: '/paiement', linkLabel: 'Zahlung ansehen' },
  { icon: MapPin, title: 'Zones desservies', text: 'Herschberg und Umgebung. Geben Sie Ihre PLZ ein, um die Lieferung zu prüfen.', link: '/livraison', linkLabel: 'Liefergebiet prüfen' },
  { icon: Phone, title: 'Hilfe / Angebot', text: 'Frage zu Produkt, Menge oder Zufahrt? Kontaktieren Sie uns.', link: '/contact', linkLabel: 'Kontakt' },
];

export function DeliveryPaymentCardsSection() {
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <p className="text-xs font-semibold tracking-wide text-[#215732]">Lieferung & Zahlung</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Einfach bestellen</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#215732]/10 text-[#215732]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                <a href={c.link} className="mt-3 inline-flex text-sm font-semibold text-[#215732] hover:underline">{c.linkLabel} →</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
