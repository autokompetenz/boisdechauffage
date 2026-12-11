const ROWS = [
  {
    name: 'Buche',
    heat: 'ca. 4,0 kWh/kg',
    burn: 'Sehr lange & ruhig',
    use: 'Ideal für Kamin & Ofen',
    note: 'Beliebter Klassiker',
  },
  {
    name: 'Eiche',
    heat: 'ca. 4,2 kWh/kg',
    burn: 'Sehr lange, starke Glut',
    use: 'Für lange Brennphasen',
    note: 'Premium-Hartholz',
  },
  {
    name: 'Hainbuche',
    heat: 'ca. 4,2 kWh/kg',
    burn: 'Sehr heiß, langanhaltend',
    use: 'Hoher Wärmebedarf',
    note: 'Sehr hohe Energiedichte',
  },
];

export function WoodComparisonSection() {
  return (
    <section className="bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1F4D3A]">Holzvergleich</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1C1A] sm:text-3xl">Welche Holzart passt zu Ihnen?</h2>
          <p className="mt-2 text-sm text-[#5C5C57]">Ein schneller Vergleich der beliebtesten Holzarten für Kamin und Ofen.</p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white">
          <div className="hidden md:block">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#FAF8F4] text-xs font-semibold uppercase tracking-wide text-[#7A7A72]">
                <tr>
                  <th className="px-6 py-4">Holzart</th>
                  <th className="px-6 py-4">Brennwert</th>
                  <th className="px-6 py-4">Brennverhalten</th>
                  <th className="px-6 py-4">Empfohlen für</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D9]">
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    <td className="px-6 py-4">
                      <span className="block font-semibold text-[#1C1C1A]">{r.name}</span>
                      <span className="text-xs text-[#7A7A72]">{r.note}</span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[#1C1C1A] tabular-nums">{r.heat}</td>
                    <td className="px-6 py-4 text-[#5C5C57]">{r.burn}</td>
                    <td className="px-6 py-4 text-[#5C5C57]">{r.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#E7E2D9] md:hidden">
            {ROWS.map((r) => (
              <div key={r.name} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-[#1C1C1A]">{r.name}</p>
                  <span className="rounded-full bg-[#1F4D3A]/8 px-2.5 py-1 text-[11px] font-medium text-[#1F4D3A]">{r.note}</span>
                </div>
                <dl className="mt-3 grid grid-cols-1 gap-2 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-[#7A7A72]">Brennwert</dt><dd className="font-mono text-[#1C1C1A]">{r.heat}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#7A7A72]">Brennverhalten</dt><dd className="text-right text-[#5C5C57]">{r.burn}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#7A7A72]">Empfohlen für</dt><dd className="text-right text-[#5C5C57]">{r.use}</dd></div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
