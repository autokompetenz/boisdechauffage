import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  BANK_COORDINATES,
  EUROPEAN_SPECIES,
  FREE_SHIPPING_THRESHOLD_EUR,
  PRODUCTS,
  STANDARD_SHIPPING_EUR,
  estimateDeliveryByPostalCode,
  formatEur,
} from '../data/products';
import { EuropeanSpeciesRow, Product, WoodGroup, WoodLength } from '../types/shop';

interface WoodGuideAndPaymentProps {
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onAddEuropeanSpecies: (row: EuropeanSpeciesRow) => void;
  onOpenCart: () => void;
}

type SurfaceTier = '60' | '100' | '150';
type HeatingRole = 'appoint' | 'principal';
type GroupFilter = 'ALL' | WoodGroup;

const CONSUMPTION_MATRIX: Record<SurfaceTier, Record<HeatingRole, number>> = {
  '60': { appoint: 2, principal: 4 },
  '100': { appoint: 3, principal: 5 },
  '150': { appoint: 4, principal: 7 },
};

const GROUP_FILTERS: { id: GroupFilter; label: string }[] = [
  { id: 'ALL', label: 'Toutes les essences (9)' },
  { id: 'G1', label: 'Feuillus durs · G1' },
  { id: 'G2', label: 'Feuillus tendres · G2' },
  { id: 'G3', label: 'Résineux alpins · G3' },
];

export function WoodGuideAndPayment({
  onAddToCart,
  onAddEuropeanSpecies,
  onOpenCart,
}: WoodGuideAndPaymentProps) {
  const [postalInput, setPostalInput] = useState('21000');
  const [estimate, setEstimate] = useState(() => estimateDeliveryByPostalCode('21000'));
  const [surface, setSurface] = useState<SurfaceTier>('100');
  const [role, setRole] = useState<HeatingRole>('principal');
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('ALL');
  const [addedEstimate, setAddedEstimate] = useState(false);
  const [addedRowId, setAddedRowId] = useState<string | null>(null);

  const recommendedSteres = CONSUMPTION_MATRIX[surface][role];
  const recommendedProduct = PRODUCTS[0];

  const visibleSpecies =
    groupFilter === 'ALL'
      ? EUROPEAN_SPECIES
      : EUROPEAN_SPECIES.filter((row) => row.group === groupFilter);

  const handleEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstimate(estimateDeliveryByPostalCode(postalInput));
  };

  const handleAddRecommended = () => {
    onAddToCart(recommendedProduct, '33 cm', recommendedSteres);
    setAddedEstimate(true);
    window.setTimeout(() => setAddedEstimate(false), 1600);
  };

  const handleOrderSpeciesRow = (row: EuropeanSpeciesRow) => {
    onAddEuropeanSpecies(row);
    setAddedRowId(row.id);
    window.setTimeout(() => setAddedRowId(null), 1400);
  };

  return (
    <div>
      {/* Section 02 — Guide & Commande des essences d'Europe */}
      <section id="essences" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#164E38]">
                02. Essences de bois de chauffage en Europe
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                Comparatif &amp; commande des essences européennes
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                De la Scandinavie au bassin méditerranéen, chaque essence est classée selon les
                groupes normatifs européens (G1 feuillus durs, G2 feuillus tendres, G3 résineux) en
                fonction de sa densité et de son pouvoir calorifique.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
              <p className="text-xs font-semibold text-slate-700">
                Estimer votre besoin pour l’hiver
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-1">
                  {(['60', '100', '150'] as SurfaceTier[]).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSurface(tier)}
                      className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                        surface === tier
                          ? 'bg-[#164E38] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tier === '150' ? '150 m²+' : `${tier} m²`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setRole('appoint')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      role === 'appoint'
                        ? 'bg-[#164E38] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Appoint
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('principal')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      role === 'principal'
                        ? 'bg-[#164E38] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Principal
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {recommendedSteres} stères
                  </span>
                  <span className="ml-1.5 text-xs text-slate-600">
                    recommandés (Chêne 33 cm)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddRecommended}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#164E38] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#113D2B] whitespace-nowrap sm:min-h-[36px] sm:w-auto sm:py-1.5"
                >
                  {addedEstimate ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ajouté</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ajouter {recommendedSteres} stères</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Filtrer les essences européennes par groupe"
              className="flex w-full min-w-0 max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex sm:w-auto sm:flex-wrap sm:overflow-visible"
            >
              {GROUP_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={groupFilter === filter.id}
                  onClick={() => setGroupFilter(filter.id)}
                  className={`min-h-[38px] shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap sm:min-h-[34px] sm:py-1.5 ${
                    groupFilter === filter.id
                      ? 'bg-[#164E38] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vue mobile en fiches empilées (sans défilement horizontal) */}
          <div className="mt-5 space-y-3 md:hidden">
            {visibleSpecies.map((row) => (
              <article
                key={row.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{row.species}</h3>
                    <p className="text-xs italic text-slate-500">{row.botanicalName}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#164E38]">
                    Groupe {row.group}
                  </span>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-xs">
                  <div>
                    <dt className="text-slate-500">Densité</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                      {row.density}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Pouvoir calorifique</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                      {row.calorific}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-500">Régions en Europe</dt>
                    <dd className="mt-0.5 text-slate-700">{row.regions}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-500">Usage recommandé</dt>
                    <dd className="mt-0.5 text-slate-800">{row.bestUse}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {row.pricePerStereEur !== null ? formatEur(row.pricePerStereEur) : 'Sur devis'}
                  </span>
                  {row.pricePerStereEur !== null && (
                    <button
                      type="button"
                      onClick={() => handleOrderSpeciesRow(row)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#164E38] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#113D2B] whitespace-nowrap"
                    >
                      {addedRowId === row.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ajouté</span>
                        </>
                      ) : (
                        <span>Ajouter (33 cm)</span>
                      )}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Vue bureau en tableau complet */}
          <div className="mt-5 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Essence</th>
                  <th className="px-5 py-3.5">Régions d’usage en Europe</th>
                  <th className="px-5 py-3.5">Groupe</th>
                  <th className="px-5 py-3.5">Densité</th>
                  <th className="px-5 py-3.5">Pouvoir calorifique</th>
                  <th className="px-5 py-3.5">Usage recommandé</th>
                  <th className="px-5 py-3.5 text-right">Tarif TTC</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {visibleSpecies.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <span className="block font-semibold text-slate-900">{row.species}</span>
                      <span className="block text-xs italic text-slate-500">
                        {row.botanicalName}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.regions}</td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#164E38]">
                      {row.group}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-900 tabular-nums">
                      {row.density}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-900 tabular-nums">
                      {row.calorific}
                    </td>
                    <td className="px-5 py-4 text-slate-700">{row.bestUse}</td>
                    <td className="px-5 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      {row.pricePerStereEur !== null ? formatEur(row.pricePerStereEur) : '—'}
                    </td>
                    <td className="px-5 py-4 text-right">
                      {row.pricePerStereEur !== null ? (
                        <button
                          type="button"
                          onClick={() => handleOrderSpeciesRow(row)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:border-[#164E38] hover:bg-[#164E38] hover:text-white whitespace-nowrap"
                        >
                          {addedRowId === row.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Ajouté</span>
                            </>
                          ) : (
                            <span>Ajouter (33 cm)</span>
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Sur devis</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 03 — Logistique & Coordonnées bancaires officielles IBAN / BIC */}
      <section
        id="livraison"
        className="border-t border-slate-200 bg-slate-50/70 py-14 text-slate-900 lg:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">
              03. Logistique palettisée
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Livraison sur palette avec hayon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Livraison sur palette, frais calculés selon votre code postal, offerte dès{' '}
              <span className="font-mono font-semibold text-[#164E38] tabular-nums">
                {formatEur(FREE_SHIPPING_THRESHOLD_EUR)}
              </span>{' '}
              d’achat. Dépose au transpalette devant votre garage ou abri (selon accès).
            </p>

            <form onSubmit={handleEstimateSubmit} className="mt-6">
              <label
                htmlFor="postal-estimator"
                className="block text-xs font-semibold text-slate-700"
              >
                Vérifier le délai selon votre code postal
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  id="postal-estimator"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={postalInput}
                  onChange={(e) => setPostalInput(e.target.value)}
                  placeholder="Ex. 21000"
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-[#164E38] focus:outline-none sm:max-w-[180px]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-lg bg-[#164E38] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#113D2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164E38] whitespace-nowrap"
                >
                  Estimer
                </button>
              </div>
            </form>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
              {estimate.valid ? (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-600">{estimate.zone}</span>
                    <span className="font-mono text-xs font-semibold text-[#164E38] tabular-nums">
                      {estimate.delay}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{estimate.note}</p>
                </>
              ) : (
                <p className="text-sm text-red-700">{estimate.note}</p>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 text-xs sm:grid-cols-3">
              <div>
                <p className="font-mono font-bold text-[#164E38]">01</p>
                <p className="mt-1 font-semibold text-slate-900">Validation</p>
                <p className="mt-0.5 text-slate-600">Référence unique générée</p>
              </div>
              <div>
                <p className="font-mono font-bold text-[#164E38]">02</p>
                <p className="mt-1 font-semibold text-slate-900">Virement SEPA</p>
                <p className="mt-0.5 text-slate-600">Classique ou instantané</p>
              </div>
              <div>
                <p className="font-mono font-bold text-[#164E38]">03</p>
                <p className="mt-1 font-semibold text-slate-900">Expédition</p>
                <p className="mt-0.5 text-slate-600">Prise de RDV par SMS</p>
              </div>
            </div>
          </div>

          <div id="paiement" className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="border-b border-slate-200 pb-5">
                <p className="text-xs font-semibold tracking-wide text-[#164E38]">
                  Règlement sécurisé · Zone SEPA
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Paiement par virement bancaire
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Par sécurité et afin d’associer chaque règlement à un numéro de dossier unique,
                  nos coordonnées bancaires (IBAN et BIC) vous sont communiquées directement après
                  le lancement de votre commande.
                </p>
              </div>

              <ol className="mt-6 space-y-4 text-sm">
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">01</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Sélectionnez vos stères ou palettes
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Choisissez votre essence et votre longueur de coupe (25, 33 ou 50 cm), puis
                      renseignez votre adresse de livraison.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">02</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Obtenez immédiatement l’IBAN, le BIC et votre référence
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Dès que vous lancez la commande, l’écran de confirmation affiche notre IBAN
                      et notre BIC officiels avec boutons de copie et récapitulatif téléchargeable.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-sm font-bold text-[#164E38]">03</span>
                  <div>
                    <p className="font-semibold text-slate-900">
                      Réservation garantie 5 jours &amp; expédition 72h
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      {BANK_COORDINATES.processingDelay} Votre bois est bloqué en stock dès la
                      création de votre commande.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                <p className="text-xs text-slate-500">
                  {BANK_COORDINATES.siret} · {BANK_COORDINATES.accountHolder}
                </p>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#164E38] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#113D2B] whitespace-nowrap"
                >
                  Ouvrir mon panier
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
