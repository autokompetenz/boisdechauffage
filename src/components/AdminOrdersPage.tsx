import { useEffect, useState } from 'react';
import { formatEur } from '../data/products';
import { OrderRecord, PaymentSettings, PromoSettings } from '../types/shop';

const STATUSES = ['EN_ATTENTE_VIREMENT', 'VIREMENT_RECU', 'PREPAREE', 'EXPEDIEE', 'LIVREE', 'ANNULEE'] as const;

const EMPTY_PAYMENT: PaymentSettings = {
  beneficiary: 'Brennholz Schneble GmbH',
  iban: '',
  bic: '',
  bankName: '',
};

const EMPTY_PROMO: PromoSettings = {
  enabled: true,
  title: 'Entdecken Sie unser Holz im Video',
  text: 'Entdecken Sie unsere Produktion, Lagerung und Palettenqualität.',
  videoUrl: '/video-promo.mp4',
  posterUrl: '',
  ctaLabel: 'Zum Katalog',
  ctaHref: '/catalogue',
};

export function AdminOrdersPage() {
  const [secret, setSecret] = useState(() => localStorage.getItem('bs_admin_secret') || localStorage.getItem('ff_admin_secret') || '');
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [payment, setPayment] = useState<PaymentSettings>(EMPTY_PAYMENT);
  const [paymentMsg, setPaymentMsg] = useState<string | null>(null);
  const [savingPayment, setSavingPayment] = useState(false);

  const [promo, setPromo] = useState<PromoSettings>(EMPTY_PROMO);
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [savingPromo, setSavingPromo] = useState(false);

  const [customProducts, setCustomProducts] = useState<any[]>([]);
  const [productMsg, setProductMsg] = useState<string | null>(null);
  const [savingProducts, setSavingProducts] = useState(false);
  const [newP, setNewP] = useState({ name: '', category: 'hardwood', basePriceEur: '', images: [] as string[], description: '', moisture: '< 18%', calorificPower: '—', stockNote: 'Auf Lager', speciesLabel: 'Kaminholz', unitLabel: 'pro Ster' });

  const load = async (s = secret) => {
    if (!s) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin-orders', { headers: { 'x-admin-secret': s } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Laden');
      setOrders(data.orders || []);
      localStorage.setItem('bs_admin_secret', s);
      setAuthed(true);
    } catch (e: any) {
      setError(e.message || 'Fehler');
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.payment) setPayment({ ...EMPTY_PAYMENT, ...data.payment });
      if (res.ok && data?.promo) setPromo({ ...EMPTY_PROMO, ...data.promo });
      if (res.ok && Array.isArray(data?.customProducts)) setCustomProducts(data.customProducts);
    } catch {
      // ignore
    }
  };

  useEffect(() => { void loadSettings(); if (secret) void load(secret); }, []); // eslint-disable-line

  const updateStatus = async (reference: string, status: string) => {
    try {
      const res = await fetch('/api/admin-orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
        body: JSON.stringify({ reference, status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Fehler');
      setOrders((prev) => prev.map((o) => (o.reference === reference ? data.order : o)));
    } catch (e: any) {
      alert(e.message || 'Fehler');
    }
  };

  const savePayment = async () => {
    if (!secret) { setPaymentMsg('Bitte zuerst das Admin-Passwort oben eingeben.'); return; }
    setSavingPayment(true);
    setPaymentMsg(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
        body: JSON.stringify({ payment }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Speichern');
      setPayment({ ...EMPTY_PAYMENT, ...(data.payment || payment) });
      setPaymentMsg('Zahlungsdaten gespeichert.');
    } catch (e: any) {
      setPaymentMsg(e.message || 'Fehler');
    } finally {
      setSavingPayment(false);
    }
  };

  const savePromo = async () => {
    if (!secret) { setPromoMsg('Bitte zuerst das Admin-Passwort oben eingeben.'); return; }
    setSavingPromo(true);
    setPromoMsg(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
        body: JSON.stringify({ promo }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Speichern');
      setPromo({ ...EMPTY_PROMO, ...(data.promo || promo) });
      setPromoMsg('Video-Einstellungen gespeichert.');
    } catch (e: any) {
      setPromoMsg(e.message || 'Fehler');
    } finally {
      setSavingPromo(false);
    }
  };

  const saveCustomProducts = async (next: any[]) => {
    if (!secret) { setProductMsg('Bitte zuerst das Admin-Passwort oben eingeben.'); return; }
    setSavingProducts(true);
    setProductMsg(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-secret': secret },
        body: JSON.stringify({ customProducts: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Fehler beim Speichern');
      const saved = Array.isArray(data?.customProducts) ? data.customProducts : next;
      setCustomProducts(saved);
      setProductMsg('Produkts enregistrés.');
      return saved;
    } catch (e: any) {
      setProductMsg(e.message || 'Fehler');
      return null;
    } finally {
      setSavingProducts(false);
    }
  };

  const addCustomProduct = async () => {
    const name = newP.name.trim();
    const price = Number(String(newP.basePriceEur).replace(',', '.'));
    if (!name) { setProductMsg('Produktname erforderlich.'); return; }
    if (!Number.isFinite(price) || price <= 0) { setProductMsg('Ungültiger Preis.'); return; }
    if (!newP.images || newP.images.length === 0) { setProductMsg('Bitte mindestens 1 Bild vom Gerät hinzufügen (max. 10).'); return; }
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)}-${Date.now().toString().slice(-5)}`;
    const images = newP.images.slice(0, 10);
    const product = {
      id,
      name,
      speciesLabel: newP.speciesLabel.trim() || 'Kaminholz',
      category: newP.category,
      unitLabel: (newP.unitLabel || '').trim() || (newP.category === 'pallet' ? 'Palette' : (newP.category === 'pellets' ? 'Palette/Sack' : (newP.category === 'briketts' ? 'Palette' : (newP.category === 'accessories' ? 'Stück' : (newP.category === 'kindling' ? 'Bund' : 'pro Ster'))))),
      basePriceEur: price,
      moisture: newP.moisture.trim() || '< 18%',
      calorificPower: newP.calorificPower.trim() || '—',
      dryingMethod: 'Natürlich getrocknet',
      origin: 'Deutschland / EU',
      description: newP.description.trim() || `${name} - hochwertiges Kaminholz, sofort einsatzbereit.`,
      recommendedFor: 'Öfen, Kamine, Einsätze',
      availableLengths: (['kindling','pellets','briketts','accessories'].includes(newP.category)) ? ['Standard'] : ['25 cm','33 cm','50 cm'],
      defaultLength: (['kindling','pellets','briketts','accessories'].includes(newP.category)) ? 'Standard' : '33 cm',
      lengthSurchargeEur: (['kindling','pellets','briketts','accessories'].includes(newP.category)) ? {} : { '25 cm': 5, '33 cm': 0, '50 cm': -3 },
      image: images[0],
      images,
      imageAlt: name,
      stockNote: newP.stockNote.trim() || 'Auf Lager',
    };
    const saved = await saveCustomProducts([...customProducts, product]);
    if (saved) {
      setNewP({ name: '', category: 'hardwood', basePriceEur: '', images: [], description: '', moisture: '< 18%', calorificPower: '—', stockNote: 'Auf Lager', speciesLabel: 'Kaminholz', unitLabel: 'pro Ster' });
    }
  };

  const removeCustomProduct = async (id: string) => {
    if (!confirm('Dieses Produkt löschen?')) return;
    await saveCustomProducts(customProducts.filter((p) => p.id !== id));
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <div className="mx-auto flex min-h-screen max-w-md items-center px-4 py-10">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-[#215732]">Brennholz Schneble GmbH</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Espace admin</h1>
            <p className="mt-2 text-sm text-slate-600">Admin-Passwort eingeben, um den Verwaltungsbereich zu öffnen.</p>

            <label className="mt-6 block">
              <span className="block text-xs font-semibold text-slate-700">Admin-Passwort (ADMIN_SECRET)</span>
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); void load(); } }}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                placeholder="Passwort eingeben"
                autoFocus
              />
            </label>

            {error && <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

            <button
              onClick={() => void load()}
              disabled={loading || !secret}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#215732] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A4728] disabled:opacity-60"
            >
              {loading ? 'Prüfung…' : 'Zum Adminbereich'}
            </button>

            <a href="/" className="mt-4 inline-flex text-sm font-semibold text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline">← Zurück zur Website</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#215732]">Brennholz Schneble GmbH</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">Admin – Bestellungen</h1>
            <p className="mt-1 text-sm text-slate-600">Bestellübersicht (Neon) und Zahlungseinstellungen.</p>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => { localStorage.removeItem('bs_admin_secret'); setAuthed(false); setSecret(''); setOrders([]); }} className="text-sm font-semibold text-slate-600 hover:text-slate-900">Abmelden</button>
            <a href="/" className="text-sm font-semibold text-[#215732] underline-offset-4 hover:underline">← Zurück zur Website</a>
          </div>
        </div>

        {error && <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Zahlungsdaten (Überweisung)</h2>
              <p className="mt-1 text-sm text-slate-600">Diese Informationen werden dem Kunden bei der Bestellbestätigung angezeigt und in der E-Mail verwendet.</p>
            </div>
            <button onClick={() => void savePayment()} disabled={savingPayment} className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#215732] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1A4728] disabled:opacity-60">
              {savingPayment ? 'Speichern…' : 'Speichern'}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Empfänger</span>
              <input value={payment.beneficiary} onChange={(e) => setPayment((p: PaymentSettings) => ({ ...p, beneficiary: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Bank</span>
              <input value={payment.bankName} onChange={(e) => setPayment((p: PaymentSettings) => ({ ...p, bankName: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="Name de la banque" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">IBAN</span>
              <input value={payment.iban} onChange={(e) => setPayment((p: PaymentSettings) => ({ ...p, iban: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm" placeholder="DE__ ____ ____ ____ ____ __" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">BIC / SWIFT</span>
              <input value={payment.bic} onChange={(e) => setPayment((p: PaymentSettings) => ({ ...p, bic: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm" placeholder="___________" />
            </label>
          </div>
          {paymentMsg && <p className="mt-3 text-sm text-slate-700">{paymentMsg}</p>}
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Video (Modal)</h2>
              <p className="mt-1 text-sm text-slate-600">Zeigt ein Video als Modal auf der Startseite. Unterstützt MP4-Link oder YouTube/Vimeo.</p>
            </div>
            <button onClick={() => void savePromo()} disabled={savingPromo} className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#215732] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1A4728] disabled:opacity-60">
              {savingPromo ? 'Speichern…' : 'Speichern'}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-800 sm:col-span-2">
              <input type="checkbox" checked={promo.enabled} onChange={(e) => setPromo((p) => ({ ...p, enabled: e.target.checked }))} className="h-4 w-4" />
              <span className="font-semibold">Video auf der Startseite anzeigen</span>
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Titel</span>
              <input value={promo.title} onChange={(e) => setPromo((p) => ({ ...p, title: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Video-URL (MP4 / YouTube / Vimeo)</span>
              <input value={promo.videoUrl} onChange={(e) => setPromo((p) => ({ ...p, videoUrl: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="https://..." />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs font-semibold text-slate-700">Text</span>
              <input value={promo.text} onChange={(e) => setPromo((p) => ({ ...p, text: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Poster-Bild-URL (optional)</span>
              <input value={promo.posterUrl || ''} onChange={(e) => setPromo((p) => ({ ...p, posterUrl: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="https://..." />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold text-slate-700">Text bouton (optionnel)</span>
                <input value={promo.ctaLabel || ''} onChange={(e) => setPromo((p) => ({ ...p, ctaLabel: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-slate-700">Button-Link</span>
                <input value={promo.ctaHref || ''} onChange={(e) => setPromo((p) => ({ ...p, ctaHref: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="/catalogue" />
              </label>
            </div>
          </div>
          {promoMsg && <p className="mt-3 text-sm text-slate-700">{promoMsg}</p>}
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Produkte / Holzarten</h2>
              <p className="mt-1 text-sm text-slate-600">Fügen Sie Holzarten hinzu, die im Shop sichtbar sind (Name, Preis, Bilder vom Gerät).</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Produktname *</span>
              <input value={newP.name} onChange={(e) => setNewP((p) => ({ ...p, name: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="z. B. Eiche trocken 33 cm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Kategorie</span>
              <select value={newP.category} onChange={(e) => setNewP((p) => ({ ...p, category: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm">
                <option value="hardwood">Kaminholz (Ster)</option>
                <option value="pallet">Palette</option>
                <option value="kindling">Anzündholz</option>
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Grundpreis (€) *</span>
              <input value={newP.basePriceEur} onChange={(e) => setNewP((p) => ({ ...p, basePriceEur: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="z. B. 95" />
            </label>
            <div className="block sm:col-span-2">
              <span className="block text-xs font-semibold text-slate-700">Produktbilder (vom Gerät) *</span>
              <p className="mt-1 text-xs text-slate-500">Bis zu 10 Bilder vom Gerät (max. 350 KB pro Bild). Das erste Bild wird als Hauptbild verwendet.</p>
              <input
                type="file"
                accept="image/*"
                multiple
                className="mt-2 block w-full text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-[#215732] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#1A4728]"
                onChange={async (e) => {
                  const files = Array.from(e.target.files || []);
                  if (!files.length) return;
                  const remaining = Math.max(0, 10 - newP.images.length);
                  const pick = files.slice(0, remaining);
                  if (files.length > remaining) setProductMsg(`Maximal 10 Bilder pro Produkt. ${remaining} weitere möglich.`);
                  const readAsDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
                    if (file.size > 350_000) { reject(new Error(`"${file.name}" ist zu groß (max. 350 KB pro Bild). Bitte Bild komprimieren.`)); return; }
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result || ''));
                    reader.onerror = () => reject(new Error(`Bild konnte nicht gelesen werden: ${file.name}`));
                    reader.readAsDataURL(file);
                  });
                  try {
                    const loaded = await Promise.all(pick.map(readAsDataUrl));
                    setNewP((p) => ({ ...p, images: [...p.images, ...loaded].slice(0, 10) }));
                    if (files.length <= remaining) setProductMsg(null);
                  } catch (err: any) {
                    setProductMsg(err?.message || 'Bild konnte nicht geladen werden.');
                  } finally {
                    e.target.value = '';
                  }
                }}
              />
              {newP.images.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {newP.images.map((img, idx) => (
                    <div key={`${idx}-${img.slice(0, 24)}`} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                      <img src={img} alt={`Produktbild ${idx + 1}`} className="h-24 w-full object-cover" />
                      <div className="flex items-center justify-between gap-1 px-2 py-1.5">
                        <span className="text-[10px] font-semibold text-slate-600">{idx === 0 ? 'Hauptbild' : `Bild ${idx + 1}`}</span>
                        <button type="button" onClick={() => setNewP((p) => ({ ...p, images: p.images.filter((_, i) => i !== idx) }))} className="text-[10px] font-semibold text-red-700 hover:underline">Entfernen</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Holzart / Bezeichnung</span>
              <input value={newP.speciesLabel} onChange={(e) => setNewP((p) => ({ ...p, speciesLabel: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="z. B. Buche · G1 · < 18%" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Feuchte</span>
              <input value={newP.moisture} onChange={(e) => setNewP((p) => ({ ...p, moisture: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="< 18%" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Heizwert</span>
              <input value={newP.calorificPower} onChange={(e) => setNewP((p) => ({ ...p, calorificPower: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="4 200 kWh / Ster" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700">Lager / Hinweis</span>
              <input value={newP.stockNote} onChange={(e) => setNewP((p) => ({ ...p, stockNote: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="Auf Lager" />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs font-semibold text-slate-700">Beschreibung</span>
              <input value={newP.description} onChange={(e) => setNewP((p) => ({ ...p, description: e.target.value }))} className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="Kurze Produktbeschreibung" />
            </label>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => void addCustomProduct()} disabled={savingProducts} className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#215732] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1A4728] disabled:opacity-60">
              {savingProducts ? 'Speichern…' : 'Produkt hinzufügen'}
            </button>
            {productMsg && <p className="text-sm text-slate-700">{productMsg}</p>}
          </div>

          {customProducts.length > 0 && (
            <div className="mt-5 border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold text-slate-700">Produkts ajoutés ({customProducts.length})</p>
              <div className="mt-3 space-y-3">
                {customProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                    {(p.image || p.images?.[0]) ? <img src={p.image || p.images?.[0]} alt={p.name} className="h-14 w-14 rounded-md object-cover bg-slate-100" /> : <div className="h-14 w-14 rounded-md bg-slate-100" />}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.category} · {Number(p.basePriceEur).toFixed(2)} € · {p.stockNote || ''}{Array.isArray(p.images) && p.images.length > 1 ? ` · ${p.images.length} Bilder` : ''}</p>
                    </div>
                    <button onClick={() => void removeCustomProduct(p.id)} className="rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Löschen</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <div className="mt-8 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Bestellungen</h2>
          {orders.map((order) => (
            <article key={order.reference} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-slate-900">#{order.reference}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">{order.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700">{order.customer.fullName} · {order.customer.email} · {order.customer.phone}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{order.customer.address}, {order.customer.postalCode} {order.customer.city}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{new Date(order.createdAtIso).toLocaleString('de-DE')} · {order.deliveryZone || 'Zone k. A.'} · {order.deliveryDelay || ''}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">{formatEur(order.totalEur)}</p>
                  <p className="text-xs text-slate-500">Zwischensumme {formatEur(order.subtotalEur)} · Lieferung {order.shippingEur === 0 ? 'Kostenlos' : formatEur(order.shippingEur)}</p>
                </div>
              </div>

              <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
                {order.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-3">
                    <span>{item.name} ({item.length}) × {item.quantity}</span>
                    <span className="font-mono tabular-nums text-slate-900">{formatEur(item.unitPriceEur * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="text-xs font-semibold text-slate-700">Status</label>
                <select
                  value={order.status}
                  onChange={(e) => void updateStatus(order.reference, e.target.value)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </article>
          ))}
          {!loading && orders.length === 0 && !error && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Keine Bestellungen geladen.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
