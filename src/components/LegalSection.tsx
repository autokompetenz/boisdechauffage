import { BANK_COORDINATES } from '../data/products';

const BLOCKS = [
  {
    title: 'Lieferung',
    text: "Lieferung auf Palette je nach Zone. Der Spediteur vereinbart einen Termin. Die Ablieferung erfolgt so nah wie möglich an der befahrbaren Stelle. Bitte prüfen Sie die Zufahrt.",
  },
  {
    title: 'Zahlung',
    text: "Zahlung per SEPA-Überweisung (IBAN/BIC). Die Bestellung wird nach Zahlungseingang mit der angegebenen Referenz bestätigt.",
  },
  {
    title: 'Rückgabe & Reklamation',
    text: "Bei Problemen bei der Lieferung (Schaden, falsche Ware) melden Sie sich innerhalb von 48 Stunden mit Fotos bei uns. Wir prüfen jede Anfrage gemäß unseren AGB.",
  },
  {
    title: 'Impressum',
    text: `${BANK_COORDINATES.accountHolder} — ${BANK_COORDINATES.siret} — TVA ${BANK_COORDINATES.vatNumber}. Siège : ${BANK_COORDINATES.headquarters}. Kontakt : ${BANK_COORDINATES.email} / ${BANK_COORDINATES.phone}.`,
  },
];

export function LegalSection() {
  return (
    <section id="infos-legales" className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wide text-[#215732]">Informations pratiques</p>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">Lieferung, Zahlung & Bedingungen</h2>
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
