import { ArrowLeft } from 'lucide-react';
import { BANK_COORDINATES } from '../data/products';

function PageShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#52525B] hover:text-[#141413]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Zurück zur Startseite
        </a>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#141413]">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-[#52525B]">{subtitle}</p>}
        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#52525B]">{children}</div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-[#141413]">{title}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export function MentionsLegalesPage() {
  return (
    <PageShell title="Impressum" subtitle="Rechtliche Angaben zum Anbieter dieser Website.">
      <Section title="Anbieter">
        <p><strong className="text-[#141413]">Brennholz Schneble GmbH</strong></p>
        <p>In der Lach 6, 66919 Herschberg, Deutschland</p>
        <p>E-Mail: <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a></p>
        {BANK_COORDINATES.phone.startsWith('[') ? null : <p>Telefon: {BANK_COORDINATES.phone}</p>}
      </Section>
      <Section title="Vertretungsberechtigte Geschäftsführer">
        <p>Daniel Tobias Schneble, Alexander Schneble</p>
      </Section>
      <Section title="Registereintrag">
        <p>Registergericht: Amtsgericht Zweibrücken, HRB 33408</p>
        <p>EUID: DET3403V.HRB33408</p>
        <p>Gründungsdatum: 11.09.2025</p>
        <p>Stammkapital: 25.000,00 EUR</p>
      </Section>
      <Section title="Umsatzsteuer">
        {BANK_COORDINATES.vatNumber.startsWith('[') ? <p>USt-IdNr.: wird nachgereicht.</p> : <p>USt-IdNr.: {BANK_COORDINATES.vatNumber}</p>}
      </Section>
      <Section title="Unternehmensgegenstand">
        <p>Verkauf, Herstellung und Einschlag von Brennholz sowie Garten- und Landschaftsbau.</p>
      </Section>
      <Section title="Haftungshinweis">
        <p>Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Aktualität, Vollständigkeit und Richtigkeit der bereitgestellten Informationen. Für Inhalte externer Links sind ausschließlich deren Betreiber verantwortlich.</p>
      </Section>
    </PageShell>
  );
}

export function CgvPage() {
  return (
    <PageShell title="Allgemeine Geschäftsbedingungen (AGB)" subtitle="Bedingungen für Bestellungen über diese Website.">
      <Section title="1. Geltungsbereich">
        <p>Diese AGB gelten für den Verkauf von Brennholz und zugehörigen Produkten durch die Brennholz Schneble GmbH an Verbraucher und Unternehmen.</p>
      </Section>
      <Section title="2. Produkte und Preise">
        <p>Produkte, Holzarten, Maße und Preise ergeben sich aus den Angaben im Shop. Alle Preise verstehen sich in Euro. Lieferkosten werden vor Abschluss der Bestellung angezeigt.</p>
      </Section>
      <Section title="3. Bestellung">
        <p>Die Bestellung wird nach Absenden des Bestellformulars und Anzeige der Bestellbestätigung mit Bestellreferenz wirksam. Eine Bestellbestätigung wird per E-Mail gesendet.</p>
      </Section>
      <Section title="4. Zahlung">
        <p>Die Zahlung erfolgt per SEPA-Banküberweisung. Die Bestellung wird nach Zahlungseingang bearbeitet. Bitte geben Sie die Bestellreferenz im Verwendungszweck an.</p>
      </Section>
      <Section title="5. Lieferung">
        <p>Die Lieferung erfolgt palettiert je nach Zone und Zugänglichkeit (LKW/Hebebühne/Hubwagen). Der Kunde stellt sicher, dass die Anlieferstelle befahrbar ist. Lieferzeiten sind unverbindliche Schätzungen und werden bei der Bearbeitung bestätigt.</p>
      </Section>
      <Section title="6. Eigentumsvorbehalt">
        <p>Die Ware bleibt bis zur vollständigen Bezahlung Eigentum der Brennholz Schneble GmbH.</p>
      </Section>
      <Section title="7. Reklamationen">
        <p>Transportschäden, Mengenabweichungen oder Mängel bitte innerhalb von 48 Stunden nach Lieferung mit Fotos und Bestellreferenz melden an <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>.</p>
      </Section>
      <Section title="8. Anwendbares Recht">
        <p>Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts, soweit dem keine zwingenden Verbraucherschutzvorschriften entgegenstehen.</p>
      </Section>
    </PageShell>
  );
}

export function ConfidentialitePage() {
  return (
    <PageShell title="Datenschutzerklärung" subtitle="Informationen zur Verarbeitung personenbezogener Daten.">
      <Section title="Verantwortlicher">
        <p>Brennholz Schneble GmbH, In der Lach 6, 66919 Herschberg, Deutschland — <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>.</p>
      </Section>
      <Section title="Erhobene Daten">
        <p>Bei Bestellung oder Anfrage: Name, E-Mail-Adresse, Telefon, Adresse, Postleitzahl, Stadt, Lieferhinweise und Bestellinhalte.</p>
      </Section>
      <Section title="Zwecke">
        <p>Bestellabwicklung, Kommunikation, Lieferung, Rechnungsstellung, gesetzliche Pflichten und Bearbeitung von Anfragen.</p>
      </Section>
      <Section title="Rechtsgrundlagen">
        <p>Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO), gesetzliche Verpflichtungen (lit. c), berechtigtes Interesse (lit. f) und ggf. Einwilligung (lit. a).</p>
      </Section>
      <Section title="Empfänger / Dienstleister">
        <p>Daten können durch technische Dienstleister (Hosting, Datenbank, E-Mail-Versand) ausschließlich zur Bereitstellung des Dienstes verarbeitet werden.</p>
      </Section>
      <Section title="Speicherdauer">
        <p>Bestelldaten werden nur so lange gespeichert, wie es für die Abwicklung und gesetzliche Aufbewahrungspflichten erforderlich ist.</p>
      </Section>
      <Section title="Ihre Rechte">
        <p>Sie haben Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Datenübertragbarkeit gemäß DSGVO. Kontakt: <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a>.</p>
      </Section>
      <Section title="Lokaler Speicher">
        <p>Diese Website nutzt den lokalen Browserspeicher (localStorage) für Warenkorb und Einstellungen. Analyse- oder Marketing-Cookies werden nur eingesetzt, wenn sie ausdrücklich integriert werden.</p>
      </Section>
    </PageShell>
  );
}

export function RetractionPage() {
  return (
    <PageShell title="Widerrufsbelehrung" subtitle="Informationen für Verbraucher.">
      <Section title="Widerrufsrecht">
        <p>Verbraucher haben grundsätzlich das Recht, einen Vertrag innerhalb von 14 Tagen ohne Angabe von Gründen zu widerrufen, sofern keine gesetzlichen Ausnahmen vorliegen.</p>
      </Section>
      <Section title="Ausübung des Widerrufs">
        <p>Um Ihr Widerrufsrecht auszuüben, kontaktieren Sie uns unter <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a> mit Ihrem Namen, Ihrer Adresse, der Bestellreferenz und einer eindeutigen Erklärung.</p>
      </Section>
      <Section title="Folgen des Widerrufs">
        <p>Im Falle eines wirksamen Widerrufs erstatten wir alle erhaltenen Zahlungen gemäß den gesetzlichen Vorschriften. Rücksendekosten können je nach Fall vom Verbraucher zu tragen sein.</p>
      </Section>
      <Section title="Hinweis">
        <p>Für bestimmte Waren oder Lieferungen können besondere gesetzliche Bedingungen gelten. Bitte prüfen Sie im Einzelfall die konkrete Vertragslage.</p>
      </Section>
      <Section title="Kontakt">
        <p>Brennholz Schneble GmbH, In der Lach 6, 66919 Herschberg, Deutschland — <a className="text-[#B84A14] underline" href={`mailto:${BANK_COORDINATES.email}`}>{BANK_COORDINATES.email}</a></p>
      </Section>
    </PageShell>
  );
}
