import {
  BankCoordinates,
  EuropeanSpeciesRow,
  Product,
  WoodLength,
} from '../types/shop';

export const FREE_SHIPPING_THRESHOLD_EUR = 350;
export const STANDARD_SHIPPING_EUR = 39;

export const BANK_COORDINATES: BankCoordinates = {
  accountHolder: 'Brennholz Schneble GmbH',
  siret: 'HRB 33408 (Amtsgericht Zweibrücken) · EUID DET3403V.HRB33408',
  vatNumber: '[USt-IdNr à renseigner]',
  headquarters: 'In der Lach 6, 66919 Herschberg, Deutschland',
  phone: '[Téléphone à renseigner]',
  email: 'kontakt@brennholz-schneblegmbh.com',
  bankName: '[Banque à renseigner]',
  iban: '[IBAN à renseigner]',
  bic: '[BIC à renseigner]',
  country: 'Allemagne (Zone SEPA)',
  processingDelay:
    'Validation après réception du virement SEPA (classique ou instantané selon votre banque).',
};

export const PRODUCTS: Product[] = [
  {
    id: 'chene-blanc-sec',
    slug: 'chene-blanc-sechoir',
    name: 'Chêne Blanc Séchoir',
    speciesLabel: 'Chêne · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 98,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 300 kWh / stère',
    dryingMethod: 'Séchoir basse température + 18 mois plein air',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bois de cœur dense à combustion lente et braise durable. Référence d’Europe occidentale pour maintenir une chaleur constante toute la nuit dans les inserts et poêles en fonte.',
    recommendedFor: 'Chauffage principal longue durée, foyers fermés, poêles en fonte',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: '/src/assets/images/product_chene_sec_1796017907885.jpg',
    imageAlt: 'Bûches fendues de chêne blanc français empilées sur pierre claire',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: true,
  },
  {
    id: 'charme-hetre-premium',
    slug: 'charme-hetre-haute-chaleur',
    name: 'Charme & Hêtre Premium',
    speciesLabel: 'Charme & Hêtre · Groupe G1 · Humidité < 16%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 104,
    moisture: '< 16% (H1G1)',
    calorificPower: '4 500 kWh / stère',
    dryingMethod: 'Séchage étuve certifié sans écorce friable',
    origin: 'Vosges, Alsace & Forêt-Noire (PEFC)',
    description:
      'Mélange d’excellence d’Europe centrale offrant une montée en température rapide, une belle flamme claire sans projection d’étincelles et un encrassement minimal des conduits.',
    recommendedFor: 'Cheminées ouvertes, inserts vitrés, poêles scandinaves',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: '/src/assets/images/product_charme_hetre_1796017907773.jpg',
    imageAlt: 'Pile géométrique de bûches fendues de charme et hêtre à écorce argentée',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: true,
  },
  {
    id: 'bouleau-ecorce-claire',
    slug: 'bouleau-ecorce-claire',
    name: 'Bouleau Écorce Claire',
    speciesLabel: 'Bouleau · Groupe G2 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 92,
    moisture: '< 18% (H1G1)',
    calorificPower: '3 900 kWh / stère',
    dryingMethod: 'Séchage ventilé sous abri pendant 14 mois',
    origin: 'Sologne & Pays baltes (PEFC)',
    description:
      'Essence emblématique de Scandinavie et des pays baltes, recherchée pour son allumage spontané et sa flamme vive et lumineuse. Idéal pour les flambées d’agrément et fours à bois.',
    recommendedFor: 'Allumage rapide, foyers ouverts, fours à pain et pizza',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 5, '33 cm': 0, '50 cm': -3 },
    image: '/src/assets/images/product_bouleau_flamme_1796017909417.jpg',
    imageAlt: 'Bûches fendues de bouleau blanc empilées sur pierre calcaire',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: true,
  },
  {
    id: 'palette-mixte-2-steres',
    slug: 'palette-mixte-2-steres',
    name: 'Palette Rangée 2 Stères — Chêne & Charme',
    speciesLabel: 'Palette filmée · 120 × 100 × 115 cm',
    category: 'pallet',
    unitLabel: 'la palette (2 stères)',
    basePriceEur: 215,
    moisture: '< 17% (Certifié sec)',
    calorificPower: '8 800 kWh par palette',
    dryingMethod: 'Séchage industriel contrôlé, zéro moisissure',
    origin: 'Bourgogne-Franche-Comté (PEFC)',
    description:
      'Palette complète de bûches fendues et soigneusement rangées à la main (équivalent 2 stères en 33 cm), cerclée pour un déchargement propre par transpalette électrique jusqu’à votre abri.',
    recommendedFor: 'Approvisionnement saisonnier complet, livraison hayon + transpalette',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 12, '33 cm': 0, '50 cm': -8 },
    image: '/src/assets/images/product_palette_stere_1796017908803.jpg',
    imageAlt: 'Palette complète de bois de chauffage sec cerclée de feuillards kraft',
    stockNote: 'En stock · Transpalette inclus',
    isFeaturedGrid: false,
  },
  {
    id: 'kit-allumage-naturel',
    slug: 'kit-allumage-laine-de-bois',
    name: 'Kit Allumage Résineux Alpin & Laine de Bois',
    speciesLabel: 'Épicéa / Pin · Groupe G3 · < 12%',
    category: 'kindling',
    unitLabel: 'le lot complet',
    basePriceEur: 28,
    moisture: '< 12% (Extra sec)',
    calorificPower: 'Allumage en moins de 4 minutes',
    dryingMethod: 'Étuve haute température sans traitement chimique',
    origin: 'Jura, Savoie & Arc Alpin',
    description:
      'Fagot de bûchettes de pin sylvestre et d’épicéa alpin finement refendues avec 32 rouleaux de laine de bois à la cire végétale. Conformes à l’allumage propre par le haut.',
    recommendedFor: 'Démarrage rapide sans fumée, poêles étanches et inserts',
    availableLengths: ['20 cm (Unique)'],
    defaultLength: '20 cm (Unique)',
    lengthSurchargeEur: {},
    image: '/src/assets/images/product_allumage_buchettes_1796017909867.jpg',
    imageAlt: 'Fagot de petit bois d’allumage lié de jute et rouleaux de laine de bois naturelle',
    stockNote: 'En stock · Envoi groupé',
    isFeaturedGrid: false,
  },
];

export const EUROPEAN_SPECIES: EuropeanSpeciesRow[] = [
  {
    id: 'robinier',
    species: 'Robinier (Acacia)',
    botanicalName: 'Robinia pseudoacacia',
    regions: 'Europe centrale, Hongrie, France',
    group: 'G1',
    density: '770 kg/m³',
    calorific: '4 450 kWh/stère',
    ember: 'Exceptionnelle (nuit complète)',
    bestUse: 'Poêles de masse, chaudières bûches',
    pricePerStereEur: 108,
  },
  {
    id: 'charme',
    species: 'Charme',
    botanicalName: 'Carpinus betulus',
    regions: 'France, Allemagne, Pologne',
    group: 'G1',
    density: '760 kg/m³',
    calorific: '4 500 kWh/stère',
    ember: 'Très dense et durable',
    bestUse: 'Inserts vitrés & poêles haut rendement',
    pricePerStereEur: 104,
    linkedProductId: 'charme-hetre-premium',
  },
  {
    id: 'hetre',
    species: 'Hêtre',
    botanicalName: 'Fagus sylvatica',
    regions: 'Allemagne, Autriche, France, Belgique',
    group: 'G1',
    density: '720 kg/m³',
    calorific: '4 400 kWh/stère',
    ember: 'Très bonne tenue, flamme claire',
    bestUse: 'Cheminées ouvertes & poêles scandinaves',
    pricePerStereEur: 104,
    linkedProductId: 'charme-hetre-premium',
  },
  {
    id: 'chene',
    species: 'Chêne',
    botanicalName: 'Quercus robur / petraea',
    regions: 'Europe occidentale & méridionale',
    group: 'G1',
    density: '710 kg/m³',
    calorific: '4 300 kWh/stère',
    ember: 'Excellente, combustion lente',
    bestUse: 'Chauffage principal continu',
    pricePerStereEur: 98,
    linkedProductId: 'chene-blanc-sec',
  },
  {
    id: 'frene',
    species: 'Frêne',
    botanicalName: 'Fraxinus excelsior',
    regions: 'Royaume-Uni, Benelux, Nord Europe',
    group: 'G1',
    density: '690 kg/m³',
    calorific: '4 250 kWh/stère',
    ember: 'Bonne tenue, zéro projection',
    bestUse: 'Poêles double combustion',
    pricePerStereEur: 101,
  },
  {
    id: 'chataignier',
    species: 'Châtaignier',
    botanicalName: 'Castanea sativa',
    regions: 'Espagne, Italie, Sud de la France',
    group: 'G1',
    density: '600 kg/m³',
    calorific: '3 950 kWh/stère',
    ember: 'Correcte (éclate en foyer ouvert)',
    bestUse: 'Foyers fermés & cuisinières exclusivement',
    pricePerStereEur: 88,
  },
  {
    id: 'bouleau',
    species: 'Bouleau',
    botanicalName: 'Betula pendula',
    regions: 'Scandinavie, Pays baltes, Pologne',
    group: 'G2',
    density: '620 kg/m³',
    calorific: '3 900 kWh/stère',
    ember: 'Modérée, montée rapide',
    bestUse: 'Flambées d’agrément, saunas, fours',
    pricePerStereEur: 92,
    linkedProductId: 'bouleau-ecorce-claire',
  },
  {
    id: 'aulne',
    species: 'Aulne',
    botanicalName: 'Alnus glutinosa',
    regions: 'Baltique, Allemagne du Nord, Pologne',
    group: 'G2',
    density: '530 kg/m³',
    calorific: '3 500 kWh/stère',
    ember: 'Courte, chaleur douce',
    bestUse: 'Fumoirs culinaires & mi-saison',
    pricePerStereEur: null,
  },
  {
    id: 'meleze-epicea',
    species: 'Mélèze & Épicéa',
    botanicalName: 'Larix decidua / Picea abies',
    regions: 'Suisse, Autriche, Alpes, Nordiques',
    group: 'G3',
    density: '550 kg/m³',
    calorific: '3 650 kWh/stère',
    ember: 'Rapide, forte flamme initiale',
    bestUse: 'Allumage, poêles de masse (bois sec)',
    pricePerStereEur: 28,
    linkedProductId: 'kit-allumage-naturel',
  },
];

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getUnitPrice(product: Product, length: WoodLength): number {
  const surcharge = product.lengthSurchargeEur[length] ?? 0;
  return product.basePriceEur + surcharge;
}

export interface DeliveryEstimate {
  valid: boolean;
  zone: string;
  delay: string;
  note: string;
  shippingEur: number;
  isFreeShipping: boolean;
}

export function estimateDeliveryByPostalCode(postalCode: string): DeliveryEstimate {
  const cleaned = postalCode.replace(/\s+/g, '');
  if (!/^\d{5}$/.test(cleaned)) {
    return {
      valid: false,
      zone: '',
      delay: '',
      note: 'Veuillez saisir un code postal français à 5 chiffres (ex. 21000).',
      shippingEur: STANDARD_SHIPPING_EUR,
      isFreeShipping: false,
    };
  }

  const dept = cleaned.slice(0, 2);
  if (['21', '71', '58', '89', '25', '39', '70', '90'].includes(dept)) {
    return {
      valid: true,
      zone: 'Zone locale / Est (à confirmer selon adresse)',
      delay: '24 à 48h ouvrées',
      note: 'Livraison directe par nos camions équipés de transpalette tout-terrain.',
      shippingEur: 29,
      isFreeShipping: false,
    };
  }
  if (
    ['75', '77', '78', '91', '92', '93', '94', '95', '69', '01', '42', '38', '67', '68', '45', '10', '51'].includes(
      dept
    )
  ) {
    return {
      valid: true,
      zone: 'France / Allemagne (axe Est, selon accessibilité)',
      delay: '48 à 72h ouvrées',
      note: 'Prise de rendez-vous par SMS la veille avec créneau de 2 heures.',
      shippingEur: 39,
      isFreeShipping: false,
    };
  }
  if (dept === '20') {
    return {
      valid: true,
      zone: 'Corse (Acheminement maritime)',
      delay: '5 à 7 jours ouvrés',
      note: 'Livraison portuaire ou domicile sur rendez-vous.',
      shippingEur: 89,
      isFreeShipping: false,
    };
  }
  return {
    valid: true,
    zone: `Zone ${dept} (livraison à confirmer)`,
    delay: '72 à 96h ouvrées',
    note: 'Livraison sur palette par transporteur spécialisé avec hayon élévateur.',
    shippingEur: 59,
    isFreeShipping: false,
  };
}

export function getShippingQuote(postalCode: string, subtotalEur: number): DeliveryEstimate {
  const estimate = estimateDeliveryByPostalCode(postalCode);
  if (!estimate.valid) return estimate;
  const isFreeShipping = subtotalEur >= FREE_SHIPPING_THRESHOLD_EUR;
  return {
    ...estimate,
    shippingEur: isFreeShipping ? 0 : estimate.shippingEur,
    isFreeShipping,
  };
}
