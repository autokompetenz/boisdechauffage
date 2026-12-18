import { ArrowLeft, PackageCheck, Search } from 'lucide-react';
import { useState } from 'react';
import { formatEur } from '../data/products';
import { OrderRecord } from '../types/shop';

const STATUS_LABELS: Record<string, string> = {
  EN_ATTENTE_VIREMENT: 'En attente de virement',
  VIREMENT_RECU: 'Virement reçu',
  PREPAREE: 'Bestellung préparée',
  EXPEDIEE: 'Versandt / in Zustellung',
  LIVREE: 'Livrée',
  ANNULEE: 'Annulée',
};

const STATUS_STEPS = ['EN_ATTENTE_VIREMENT', 'VIREMENT_RECU', 'PREPAREE', 'EXPEDIEE', 'LIVREE'] as const;

export function OrderTrackingPage() {
  const [reference, setReference] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOrder(null);
    const ref = reference.trim().toUpperCase();
    const mail = email.trim().toLowerCase();
    if (!ref || !mail) { setError('Veuillez saisir la référence et l’email.'); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?reference=${encodeURIComponent(ref)}&email=${encodeURIComponent(mail)}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.order) throw new Error(data?.error || 'Bestellung nicht gefunden.');
      setOrder(data.order as OrderRecord);
    } catch (err: any) {
      setError(err.message || 'Bestellung konnte nicht gefunden werden.');
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = order ? STATUS_STEPS.indexOf(order.status as any) : -1;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Zurück zur Startseite
          </a>
          <p className="mt-5 text-xs font-semibold tracking-wide text-[#215732]">Bestellung verfolgen</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Meine Bestellung verfolgen</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Geben Sie Ihre Bestellreferenz (z. B. <span className="font-mono">BS-2026-1234</span>) und die beim Kauf verwendete E-Mail-Adresse ein.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <form onSubmit={onSubmit} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Bestellreferenz</span>
              <input value={reference} onChange={(e) => setReference(e.target.value)} className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm" placeholder="BS-2026-1234" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="ihre@email.de" />
            </label>
          </div>
          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#215732] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A4728] disabled:opacity-60">
            <Search className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Recherche…' : 'Meine Bestellung verfolgen'}
          </button>
        </form>

        {order && (
          <div className="mt-6 space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Bestellung</p>
                  <p className="mt-1 font-mono text-lg font-bold text-slate-900">#{order.reference}</p>
                  <p className="mt-1 text-sm text-slate-600">Bestellt am {new Date(order.createdAtIso).toLocaleString('de-DE')}</p>
                </div>
                <div className="rounded-lg bg-slate-50 px-4 py-3">
                  <p className="text-xs font-semibold text-slate-500">Status</p>
                  <p className="mt-1 text-sm font-bold text-[#215732]">{STATUS_LABELS[order.status] || order.status}</p>
                </div>
              </div>

              {order.status !== 'ANNULEE' ? (
                <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5">
                  {STATUS_STEPS.map((step, idx) => {
                    const done = currentIndex >= idx;
                    const current = currentIndex === idx;
                    return (
                      <li key={step} className={`rounded-lg border px-3 py-3 text-xs ${done ? 'border-[#215732]/30 bg-[#215732]/5' : 'border-slate-200 bg-white'}`}>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${done ? 'bg-[#215732] text-white' : 'bg-slate-100 text-slate-500'}`}>{idx + 1}</span>
                          <span className={`font-semibold ${current ? 'text-[#215732]' : done ? 'text-slate-800' : 'text-slate-500'}`}>{STATUS_LABELS[step]}</span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">Diese Bestellung wurde storniert.</div>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-base font-bold text-slate-900">Details</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs font-semibold text-slate-500">Lieferung</p>
                  <p className="mt-1 text-slate-700">{order.customer.fullName}<br />{order.customer.address}<br />{order.customer.postalCode} {order.customer.city}</p>
                  {order.deliveryZone && <p className="mt-2 text-xs text-slate-500">Zone : {order.deliveryZone}{order.deliveryDelay ? ` · ${order.deliveryDelay}` : ''}</p>}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Zahlung</p>
                  <p className="mt-1 text-slate-700">Banküberweisung SEPA</p>
                  <p className="mt-2 font-mono text-lg font-bold text-slate-900 tabular-nums">{formatEur(order.totalEur)}</p>
                  <p className="text-xs text-slate-500">Zwischensumme {formatEur(order.subtotalEur)} · Lieferung {order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}</p>
                </div>
              </div>

              <ul className="mt-4 space-y-1 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {order.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-3">
                    <span>{item.name} ({item.length}) × {item.quantity}</span>
                    <span className="font-mono tabular-nums">{formatEur(item.unitPriceEur * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-start gap-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
                <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#215732]" aria-hidden="true" />
                <p>Bei Fragen kontaktieren Sie uns unter <a className="font-semibold text-[#215732] underline-offset-4 hover:underline" href="mailto:kontakt@brennholz-schneblegmbh.com">kontakt@brennholz-schneblegmbh.com</a> und geben Sie Ihre Bestellreferenz an.</p>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
