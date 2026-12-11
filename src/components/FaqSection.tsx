import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: 'Wie trocken ist das Brennholz?',
    a: 'Unser Kaminholz wird kammergetrocknet und hat eine Restfeuchte unter 20 %. Dadurch brennt es sauber, effizient und mit hoher Wärmeleistung.',
  },
  {
    q: 'Wie läuft die Lieferung ab?',
    a: 'Die Lieferung erfolgt auf Palette. Mit Hebebühne und Hubwagen kann die Ware bis zu einer befahrbaren, festen Fläche (z. B. Einfahrt) abgeladen werden.',
  },
  {
    q: 'Welche Zahlungsmethoden gibt es?',
    a: 'Aktuell bieten wir die sichere Zahlung per SEPA-Überweisung an. Nach der Bestellung erhalten Sie die Bankdaten und Ihre Bestellreferenz.',
  },
  {
    q: 'Kann der LKW meine Adresse anfahren?',
    a: 'Bitte stellen Sie sicher, dass die Zufahrt für einen LKW befahrbar ist. Hinweise zu engen Zufahrten oder besonderen Gegebenheiten können Sie im Bestellprozess angeben.',
  },
  {
    q: 'Wie lange dauert die Lieferung?',
    a: 'Die Lieferzeit hängt von Region und Verfügbarkeit ab. Nach Eingang Ihrer Bestellung stimmen wir die Lieferung transparent mit Ihnen ab.',
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="bg-white" id="faq">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#1F4D3A]">FAQ</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1C1A] sm:text-3xl">Häufige Fragen</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5C57]">
              Die wichtigsten Antworten rund um Qualität, Lieferung und Bezahlung. Weitere Fragen? Wir helfen gerne.
            </p>
            <a href="/contact" className="mt-5 inline-flex text-sm font-semibold text-[#1F4D3A] underline underline-offset-4">Kontakt aufnehmen</a>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E7E2D9] rounded-2xl border border-[#E7E2D9] bg-[#FAF8F4]">
              {FAQS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-semibold text-[#1C1C1A]">{item.q}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-[#7A7A72] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 sm:px-6">
                        <p className="text-sm leading-relaxed text-[#5C5C57]">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
