import { ArrowRight, BadgePercent } from 'lucide-react';

export function PromoBannerSection() {
  return (
    <section className="bg-[#215732] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
            <BadgePercent className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-100">Offre limitée</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">-20% auf das gesamte Brennholz</h2>
            <p className="mt-1 text-sm text-emerald-50/90">Durchgestrichene Preise im Shop angezeigt. Online bestellen, Zahlung per SEPA-Überweisung.</p>
          </div>
        </div>
        <a href="/catalogue" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#215732] hover:bg-emerald-50">
          Profiter de l’offre <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
