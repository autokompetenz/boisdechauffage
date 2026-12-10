import { Flame, Package, Trees } from 'lucide-react';

const CATS = [
  { href: '/catalogue', title: 'Bûches au stère', desc: 'Chêne, hêtre, charme, frêne, robinier...', icon: Trees, badge: 'Best-seller' },
  { href: '/catalogue', title: 'Palettes de bois', desc: 'Palettes rangées, prêtes à livrer', icon: Package, badge: 'Pratique' },
  { href: '/catalogue', title: 'Allumage & petit bois', desc: 'Démarrage rapide, résineux sec', icon: Flame, badge: 'Essentiel' },
];

export function CategoryShopSection() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">Boutique</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Acheter par catégorie</h2>
          </div>
          <a href="/catalogue" className="hidden text-sm font-semibold text-[#164E38] hover:underline sm:inline-flex">Voir tous les produits →</a>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CATS.map((c) => {
            const Icon = c.icon;
            return (
              <a key={c.title} href={c.href} className="group rounded-xl border border-slate-200 bg-slate-50 p-5 transition-all hover:-translate-y-0.5 hover:border-[#164E38]/30 hover:shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#164E38]/10 text-[#164E38]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 border border-slate-200">{c.badge}</span>
                </div>
                <p className="mt-4 text-base font-bold text-slate-900 group-hover:text-[#164E38]">{c.title}</p>
                <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
                <p className="mt-4 text-sm font-semibold text-[#164E38]">Découvrir →</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
