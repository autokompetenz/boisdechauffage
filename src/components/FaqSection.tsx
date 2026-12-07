const FAQS = [
  {
    q: 'Quel volume de bois choisir pour mon hiver ?',
    a: "En appoint, comptez environ 2 à 4 stères selon la surface. En chauffage principal, plutôt 4 à 7 stères pour 60 à 150 m². Le bon volume dépend aussi de l’isolation, de l’appareil (poêle/insert/chaudière) et de l’essence.",
  },
  {
    q: 'Quelle différence entre 25 cm, 33 cm et 50 cm ?',
    a: "Le 25 cm convient aux petits foyers et poêles compacts. Le 33 cm est le format le plus courant (compatible avec la majorité des appareils). Le 50 cm est réservé aux grandes chambres de combustion. Vérifiez la taille recommandée par le fabricant de votre appareil.",
  },
  {
    q: 'Comment se passe la livraison sur palette ?',
    a: "Le bois est livré sur palette, avec hayon élévateur. Le chauffeur dépose la palette au plus près de l’accès possible (transpalette). Indiquez les contraintes d’accès (portail, largeur, pente) lors de la commande pour éviter les blocages.",
  },
  {
    q: 'Comment payer par virement ?',
    a: "Après validation de la commande, vous recevez une référence unique et nos coordonnées bancaires (IBAN/BIC). Effectuez un virement SEPA en indiquant impérativement la référence. La commande est préparée après réception du virement.",
  },
  {
    q: 'Le bois est-il vraiment sec ?',
    a: "Nos essences sont sélectionnées pour un taux d’humidité inférieur à 18 % (selon produit). Un bois sec s’allume plus facilement, chauffe mieux et encrasse moins le conduit.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#164E38]">04. Questions fréquentes</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">FAQ</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Les réponses essentielles avant de commander votre bois de chauffage.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5">
              <summary className="cursor-pointer list-none pr-6 text-sm font-semibold text-slate-900 marker:content-none">
                <span className="flex items-start justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="mt-0.5 text-[#164E38] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
