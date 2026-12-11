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
interface EssencesSectionProps {
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onAddEuropeanSpecies: (row: EuropeanSpeciesRow) => void;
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

export function EssencesSection({
  onAddToCart,
  onAddEuropeanSpecies,
}: EssencesSectionProps) {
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
      {/* Section 02 — Guide & Bestellung des essences d'Europe */}
      <section id="essences" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#215732]">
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
                Estimer Ihre besoin pour l’hiver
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
                          ? 'bg-[#215732] text-white'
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
                        ? 'bg-[#215732] text-white'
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
                        ? 'bg-[#215732] text-white'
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
                    {recommendedSteres} Sters
                  </span>
                  <span className="ml-1.5 text-xs text-slate-600">
                    recommandés (Chêne 33 cm)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddRecommended}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#215732] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A4728] whitespace-nowrap sm:min-h-[36px] sm:w-auto sm:py-1.5"
                >
                  {addedEstimate ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ajouté</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{recommendedSteres} Ster hinzufügen</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Filtrer les essences européennes pro groupe"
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
                      ? 'bg-[#215732] text-white'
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
                  <span className="font-mono text-xs font-semibold text-[#215732]">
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
                    {row.pricePerStereEur !== null ? formatEur(row.pricePerStereEur) : 'Auf Anfrage'}
                  </span>
                  {row.pricePerStereEur !== null && (
                    <button
                      type="button"
                      onClick={() => handleOrderSpeciesRow(row)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#215732] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A4728] whitespace-nowrap"
                    >
                      {addedRowId === row.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ajouté</span>
                        </>
                      ) : (
                        <span>Hinzufügen (33 cm)</span>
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
                  <th className="px-5 py-3.5 text-right">Tarif inkl. MwSt.</th>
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
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-[#215732]">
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
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:border-[#215732] hover:bg-[#215732] hover:text-white whitespace-nowrap"
                        >
                          {addedRowId === row.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Ajouté</span>
                            </>
                          ) : (
                            <span>Hinzufügen (33 cm)</span>
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Auf Anfrage</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
}
