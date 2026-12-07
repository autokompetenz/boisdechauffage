import { BANK_COORDINATES } from '../data/products';

const BLOCKS = [
  {
    title: 'Livraison',
    text: "Livraison sur palette selon zone convenue. Le transporteur prend rendez-vous (SMS/téléphone). La dépose s’effectue au plus près de l’accès possible au transpalette/hayon. Vérifiez l’accessibilité (largeur, portail, sol stable).",
  },
  {
    title: 'Paiement',
    text: "Paiement par virement bancaire SEPA (IBAN/BIC). La commande est confirmée à réception du virement avec la référence indiquée. Aucun frais de carte n’est appliqué.",
  },
  {
    title: 'Retours & litiges',
    text: "En cas d’anomalie à la livraison (produit non conforme, avarie), signalez-le sous 48 h avec photos à notre service client. Nous étudions chaque demande au cas par cas conformément aux CGV.",
  },
  {
    title: 'Mentions légales',
    text: `${BANK_COORDINATES.accountHolder} — ${BANK_COORDINATES.siret} — TVA ${BANK_COORDINATES.vatNumber}. Siège : ${BANK_COORDINATES.headquarters}. Contact : ${BANK_COORDINATES.email} / ${BANK_COORDINATES.phone}.`,
  },
];

export function LegalSection() {
  return (
    <section id="infos-legales" className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wide text-[#164E38]">Informations pratiques</p>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">Livraison, paiement & conditions</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <div key={b.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-semibold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
