import { useEffect } from 'react';

const SITE_URL = 'https://brennholz-schneblegmbh.com';
const SITE_NAME = 'Brennholz Schneble GmbH';
const DEFAULT_IMAGE = `${SITE_URL}/products/piskorski/hetre-30-cm.jpg`;

type Meta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};

const META: Record<string, Meta> = {
  '/': {
    title: 'Brennholz Schneble GmbH — Kaminholz, Pellets & Briketts online kaufen',
    description:
      'Brennholz Schneble GmbH in Herschberg: Kammergetrocknetes Brennholz, Holzpellets ENplus A1 und Holzbriketts. Lieferung auf Palette mit Hebebühne. Sicher per SEPA-Überweisung bestellen.',
    path: '/',
  },
  '/catalogue': {
    title: 'Katalog & Preise | Brennholz Schneble GmbH',
    description:
      'Brennholz, Pellets, Briketts und Anzündholz online kaufen. Transparente Preise, 20 % Rabatt, Lieferung auf Palette in Deutschland.',
    path: '/catalogue',
  },
  '/essences': {
    title: 'Holzarten-Vergleich | Brennholz Schneble GmbH',
    description:
      'Europäische Holzarten im Vergleich: Brennwert, Trocknung, Asche und Einsatz. Finden Sie das passende Brennholz für Ihren Bedarf.',
    path: '/essences',
  },
  '/livraison': {
    title: 'Lieferung & Versand | Brennholz Schneble GmbH',
    description:
      'Palettenlieferung mit Hebebühne und Hubwagen. Lieferzonen, Kosten und Ablauf transparent erklärt.',
    path: '/livraison',
  },
  '/paiement': {
    title: 'Zahlung per SEPA-Überweisung | Brennholz Schneble GmbH',
    description:
      'Sicher per SEPA-Banküberweisung bezahlen. IBAN/BIC erhalten Sie nach der Bestellung mit Ihrer Bestellreferenz.',
    path: '/paiement',
  },
  '/faq': {
    title: 'Häufige Fragen (FAQ) | Brennholz Schneble GmbH',
    description:
      'Antworten zu Brennholz-Qualität, Restfeuchte, Lieferung, Zahlung und Bestellung bei Brennholz Schneble GmbH.',
    path: '/faq',
  },
  '/contact': {
    title: 'Kontakt & Angebot | Brennholz Schneble GmbH',
    description:
      'Kontaktieren Sie Brennholz Schneble GmbH in Herschberg. Anfrage für Brennholz, Pellets, Briketts oder größere Mengen.',
    path: '/contact',
  },
  '/suivi': {
    title: 'Bestellung verfolgen | Brennholz Schneble GmbH',
    description: 'Verfolgen Sie den Status Ihrer Bestellung bei Brennholz Schneble GmbH.',
    path: '/suivi',
    noindex: true,
  },
  '/admin': {
    title: 'Admin | Brennholz Schneble GmbH',
    description: 'Administrationsbereich.',
    path: '/admin',
    noindex: true,
  },
  '/mentions-legales': {
    title: 'Impressum | Brennholz Schneble GmbH',
    description: 'Impressum und Anbieterkennzeichnung der Brennholz Schneble GmbH, Herschberg.',
    path: '/mentions-legales',
  },
  '/cgv': {
    title: 'AGB | Brennholz Schneble GmbH',
    description: 'Allgemeine Geschäftsbedingungen der Brennholz Schneble GmbH.',
    path: '/cgv',
  },
  '/confidentialite': {
    title: 'Datenschutzerklärung | Brennholz Schneble GmbH',
    description: 'Informationen zum Datenschutz bei Brennholz Schneble GmbH.',
    path: '/confidentialite',
  },
  '/retractation': {
    title: 'Widerrufsbelehrung | Brennholz Schneble GmbH',
    description: 'Widerrufsbelehrung und Muster-Widerrufsformular der Brennholz Schneble GmbH.',
    path: '/retractation',
  },
};

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

function upsertLink(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

export function Seo({ route }: { route: string }) {
  useEffect(() => {
    const meta = META[route] || META['/'];
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
    const robots = meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

    document.title = meta.title;
    document.documentElement.lang = 'de';

    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_IMAGE });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'de_DE' });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_IMAGE });

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: url });

    const gsc = (import.meta as any).env?.VITE_GSC_VERIFICATION as string | undefined;
    if (gsc) {
      upsertMeta('meta[name="google-site-verification"]', { name: 'google-site-verification', content: gsc });
    }
  }, [route]);

  return null;
}
