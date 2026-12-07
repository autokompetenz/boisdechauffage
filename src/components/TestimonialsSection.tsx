import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Marc D.',
    location: 'Côte-d’Or (21)',
    text: "Palette livrée proprement au transpalette, bois bien sec. Le chêne tient vraiment la nuit dans l’insert.",
    product: 'Chêne Blanc Séchoir',
  },
  {
    name: 'Sophie L.',
    location: 'Saône-et-Loire (71)',
    text: "Commande claire, référence de virement reçue tout de suite. Livraison annoncée par SMS, très pratique.",
    product: 'Charme & Hêtre Premium',
  },
  {
    name: 'Julien R.',
    location: 'Rhône (69)',
    text: "Bon mélange pour démarrer vite et chauffer fort. Les bûches sont calibrées, ça rentre nickel dans le poêle.",
    product: 'Bouleau Écorce Claire',
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">Avis clients</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Ils chauffent avec Brennholz Schneble GmbH</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Retours de clients sur la qualité du bois, la livraison et le suivi de commande.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm">
            <p className="font-semibold text-slate-900">4,8/5</p>
            <p className="text-xs text-slate-500">sur la base des retours clients</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article key={t.name + t.location} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex gap-1 text-[#164E38]" aria-label="Note 5 sur 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">“{t.text}”</p>
              <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <p className="font-semibold text-slate-800">{t.name} · {t.location}</p>
                <p className="mt-0.5">Commande : {t.product}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
