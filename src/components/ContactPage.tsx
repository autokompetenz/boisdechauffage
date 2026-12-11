import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { BANK_COORDINATES } from '../data/products';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setNachricht] = useState('');
  const phoneHref = BANK_COORDINATES.phone.startsWith('[') ? undefined : `tel:${BANK_COORDINATES.phone.replace(/\s+/g, '')}`;

  const mailto = () => {
    const subject = encodeURIComponent(`Kontakt-/Angebotsanfrage - ${name || 'Website'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${BANK_COORDINATES.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Zurück à l’accueil
        </a>
        <p className="mt-5 text-xs font-semibold tracking-wide text-[#164E38]">Kontakt</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Kontakt & Angebot</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">Une question sur une essence, un accès livraison ou une commande en volume ? Écrivez-nous.</p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <h2 className="text-base font-bold text-slate-900">Kontaktdaten</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#164E38]" />
                <div><dt className="font-semibold text-slate-900">Adresse</dt><dd className="text-slate-600">{BANK_COORDINATES.headquarters}</dd></div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#164E38]" />
                <div><dt className="font-semibold text-slate-900">Email</dt><dd><a className="text-[#164E38] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a></dd></div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#164E38]" />
                {phoneHref ? <div><dt className="font-semibold text-slate-900">Telefon</dt><dd><a className="text-[#164E38] underline" href={phoneHref}>{BANK_COORDINATES.phone}</a></dd></div> : null}
              </div>
            </dl>
            <p className="mt-6 text-xs text-slate-500">Pour une commande pro/B2B ou un volume important, précisez la commune, l’accès camion/hayon et le volume souhaité.</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-3">
            <h2 className="text-base font-bold text-slate-900">Senden un message</h2>
            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="block text-xs font-semibold text-slate-700">Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-slate-700">Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold text-slate-700">Nachricht</span>
                <textarea value={message} onChange={(e) => setNachricht(e.target.value)} rows={5} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" placeholder="Ihr Bedarf (Holzart, Menge, PLZ, Lieferzugang...)" />
              </label>
              <button type="button" onClick={mailto} className="inline-flex min-h-[44px] items-center rounded-lg bg-[#164E38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113D2B]">
                Senden pro email
              </button>
              <p className="text-xs text-slate-500">Die Schaltfläche öffnet Ihr E-Mail-Programm mit vorausgefüllter Nachricht.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
