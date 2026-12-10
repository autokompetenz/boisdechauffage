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
      'Bois de cœur dense à combustion lente et braise durable. Référence pour maintenir une chaleur constante dans les inserts et poêles en fonte.',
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
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Mélange d’excellence offrant une montée en température rapide, une belle flamme claire et un encrassement minimal des conduits.',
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
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Essence recherchée pour son allumage spontané et sa flamme vive et lumineuse. Idéal pour les flambées d’agrément et fours à bois.',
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
    id: 'hetre-pur',
    slug: 'hetre-pur-sec',
    name: 'Hêtre 100% Sec',
    speciesLabel: 'Hêtre · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 102,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 400 kWh / stère',
    dryingMethod: 'Séchage naturel puis finition contrôlée',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Le hêtre est une valeur sûre : belle flamme, bonne braise et chaleur régulière. Très apprécié pour les poêles et inserts modernes.',
    recommendedFor: 'Poêles, inserts, chauffage quotidien',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches de hêtre fendues et empilées',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: false,
  },
  {
    id: 'frene-sec',
    slug: 'frene-sec',
    name: 'Frêne Sec',
    speciesLabel: 'Frêne · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 101,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 250 kWh / stère',
    dryingMethod: 'Séchage naturel sous abri ventilé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bois dur performant, facile à allumer pour un G1, avec bonne puissance calorifique. Un excellent compromis pour un usage régulier.',
    recommendedFor: 'Poêles double combustion, chauffage principal',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches de frêne prêtes à l’usage',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: false,
  },
  {
    id: 'robinier-acacia',
    slug: 'robinier-acacia-premium',
    name: 'Robinier (Acacia) Premium',
    speciesLabel: 'Robinier / Acacia · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 108,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 450 kWh / stère',
    dryingMethod: 'Séchage long sous abri (24 mois)',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Parmi les meilleurs bois de chauffage : très dense, braises très longues durée et rendement élevé. Idéal pour les nuits froides.',
    recommendedFor: 'Poêles de masse, chaudières bûches, longue durée',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 7, '33 cm': 0, '50 cm': -4 },
    image: 'https://images.unsplash.com/photo-1520975958225-5f3b6f42b9f4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bois de chauffage dense de robinier empilé',
    stockNote: 'Stock limité · Premium',
    isFeaturedGrid: false,
  },
  {
    id: 'erable-sec',
    slug: 'erable-sec',
    name: 'Érable Sec',
    speciesLabel: 'Érable · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 99,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 100 kWh / stère',
    dryingMethod: 'Séchage naturel contrôlé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bon bois dur avec belle combustion et chaleur stable. Alternative intéressante au hêtre/chêne selon disponibilité.',
    recommendedFor: 'Inserts, poêles, chauffage régulier',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches d’érable prêtes pour le chauffage',
    stockNote: 'En stock · Expédition 72h',
    isFeaturedGrid: false,
  },
  {
    id: 'chataignier-sec',
    slug: 'chataignier-sec',
    name: 'Châtaignier Sec',
    speciesLabel: 'Châtaignier · Groupe G1 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 88,
    moisture: '< 18% (H1G1)',
    calorificPower: '3 950 kWh / stère',
    dryingMethod: 'Séchage naturel sous abri',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bois accessible avec bonne puissance. Recommandé surtout en foyer fermé (peut éclater en foyer ouvert).',
    recommendedFor: 'Foyers fermés, cuisinières, chauffage d’appoint',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 5, '33 cm': 0, '50 cm': -3 },
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches de châtaignier fendues',
    stockNote: 'En stock',
    isFeaturedGrid: false,
  },
  {
    id: 'mix-feuillus-durs',
    slug: 'mix-feuillus-durs',
    name: 'Mix Feuillus Durs',
    speciesLabel: 'Chêne/Hêtre/Charme/Frêne · G1 · < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 95,
    moisture: '< 18% (H1G1)',
    calorificPower: '4 200 kWh / stère (moy.)',
    dryingMethod: 'Séchage naturel contrôlé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Mélange de feuillus durs pour un bon équilibre prix/performance. Pratique pour le chauffage quotidien.',
    recommendedFor: 'Usage quotidien, poêles et inserts',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 5, '33 cm': 0, '50 cm': -3 },
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Mélange de bûches de feuillus durs',
    stockNote: 'En stock · Bon rapport qualité/prix',
    isFeaturedGrid: false,
  },
  {
    id: 'aulne-sec',
    slug: 'aulne-sec',
    name: 'Aulne Sec',
    speciesLabel: 'Aulne · Groupe G2 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 82,
    moisture: '< 18% (H1G1)',
    calorificPower: '3 500 kWh / stère',
    dryingMethod: 'Séchage naturel sous abri',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bois tendre de feuillu, allumage facile et chaleur douce. Convient bien pour mi-saison ou fumage.',
    recommendedFor: 'Mi-saison, appoint, fumoirs',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 4, '33 cm': 0, '50 cm': -2 },
    image: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches d’aulne séchées',
    stockNote: 'Selon disponibilité',
    isFeaturedGrid: false,
  },
  {
    id: 'peuplier-sec',
    slug: 'peuplier-sec',
    name: 'Peuplier Sec',
    speciesLabel: 'Peuplier · Groupe G3 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 70,
    moisture: '< 18% (H1G1)',
    calorificPower: '2 900 kWh / stère',
    dryingMethod: 'Séchage naturel',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Bois léger et économique, brûle vite. Utile en appoint, mi-saison ou pour démarrer un feu (en complément).',
    recommendedFor: 'Appoint, mi-saison, allumage complémentaire',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 3, '33 cm': 0, '50 cm': -2 },
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bois de peuplier empilé',
    stockNote: 'Option économique',
    isFeaturedGrid: false,
  },
  {
    id: 'fruitiers-pommier-poirier',
    slug: 'bois-fruitiers-pommier-poirier',
    name: 'Bois Fruitiers (Pommier/Poirier)',
    speciesLabel: 'Fruitiers · Groupe G1/G2 · Humidité < 18%',
    category: 'hardwood',
    unitLabel: 'par stère',
    basePriceEur: 110,
    moisture: '< 18%',
    calorificPower: '4 000 kWh / stère (moy.)',
    dryingMethod: 'Séchage naturel contrôlé',
    origin: 'Vergers européens (origine contrôlée)',
    description:
      'Bois fruitier apprécié pour sa combustion agréable et son parfum subtil. Parfait pour fours à pizza, fumage et flambées.',
    recommendedFor: 'Fours à pizza, fumage, flambées conviviales',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 6, '33 cm': 0, '50 cm': -4 },
    image: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bois fruitier coupé pour chauffage et cuisson',
    stockNote: 'Quantités limitées',
    isFeaturedGrid: false,
  },
  {
    id: 'resineux-secs',
    slug: 'resineux-secs-epicea-pin',
    name: 'Résineux Secs (Épicéa/Pin)',
    speciesLabel: 'Résineux · Groupe G3 · Humidité < 18%',
    category: 'kindling',
    unitLabel: 'par stère',
    basePriceEur: 75,
    moisture: '< 18%',
    calorificPower: '3 400 kWh / stère (moy.)',
    dryingMethod: 'Séchage ventilé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Résineux sec pour allumage rapide et montée en température. À utiliser de préférence dans un appareil adapté et conduit entretenu.',
    recommendedFor: 'Allumage, montée rapide en température, appoint',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 4, '33 cm': 0, '50 cm': -2 },
    image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bûches de résineux sec',
    stockNote: 'Idéal allumage / appoint',
    isFeaturedGrid: false,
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
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Palette complète de bûches fendues et soigneusement rangées à la main (équivalent 2 stères en 33 cm), cerclée pour un déchargement propre.',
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
    id: 'palette-hetres-2-steres',
    slug: 'palette-hetre-2-steres',
    name: 'Palette Rangée 2 Stères — Hêtre',
    speciesLabel: 'Palette filmée · 2 stères · Hêtre G1',
    category: 'pallet',
    unitLabel: 'la palette (2 stères)',
    basePriceEur: 225,
    moisture: '< 17% (Certifié sec)',
    calorificPower: '8 800 kWh par palette',
    dryingMethod: 'Séchage contrôlé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Palette de hêtre sec, bûches rangées, prête à livrer. Format pratique pour stockage propre.',
    recommendedFor: 'Chauffage régulier, stockage propre',
    availableLengths: ['25 cm', '33 cm', '50 cm'],
    defaultLength: '33 cm',
    lengthSurchargeEur: { '25 cm': 12, '33 cm': 0, '50 cm': -8 },
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Palette de bûches de hêtre rangées',
    stockNote: 'En stock',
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
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Fagot de bûchettes de résineux finement refendues avec rouleaux de laine de bois à la cire végétale. Pour un allumage propre et rapide.',
    recommendedFor: 'Démarrage rapide sans fumée, poêles étanches et inserts',
    availableLengths: ['20 cm (Unique)'],
    defaultLength: '20 cm (Unique)',
    lengthSurchargeEur: {},
    image: '/src/assets/images/product_allumage_buchettes_1796017909867.jpg',
    imageAlt: 'Fagot de petit bois d’allumage lié de jute et rouleaux de laine de bois naturelle',
    stockNote: 'En stock · Envoi groupé',
    isFeaturedGrid: false,
  },
  {
    id: 'filet-allume-feu',
    slug: 'filet-allume-feu',
    name: 'Filet d’Allume-feu (Petit bois sec)',
    speciesLabel: 'Résineux sec · Filet prêt à l’emploi',
    category: 'kindling',
    unitLabel: 'le filet',
    basePriceEur: 9,
    moisture: '< 15%',
    calorificPower: 'Allumage rapide',
    dryingMethod: 'Séchage ventilé',
    origin: 'Sélection européenne (origine contrôlée)',
    description:
      'Petit bois sec en filet, pratique pour démarrer vos feux facilement. À utiliser avec du bois dur sec pour un meilleur rendement.',
    recommendedFor: 'Allumage quotidien, cheminée, poêle',
    availableLengths: ['20 cm (Unique)'],
    defaultLength: '20 cm (Unique)',
    lengthSurchargeEur: {},
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Filet de petit bois d’allumage sec',
    stockNote: 'En stock',
    isFeaturedGrid: false,
  },
];

export const EUROPEAN_SPECIES: EuropeanSpeciesRow[] = [
  { id:'robinier', species:'Robinier (Acacia)', botanicalName:'Robinia pseudoacacia', regions:'Europe centrale, Hongrie, France', group:'G1', density:'770 kg/m³', calorific:'4 450 kWh/stère', ember:'Exceptionnelle (nuit complète)', bestUse:'Poêles de masse, chaudières bûches', pricePerStereEur:108, linkedProductId:'robinier-acacia' },
  { id:'charme', species:'Charme', botanicalName:'Carpinus betulus', regions:'France, Allemagne, Pologne', group:'G1', density:'760 kg/m³', calorific:'4 500 kWh/stère', ember:'Très dense et durable', bestUse:'Inserts vitrés & poêles haut rendement', pricePerStereEur:104, linkedProductId:'charme-hetre-premium' },
  { id:'hetre', species:'Hêtre', botanicalName:'Fagus sylvatica', regions:'Allemagne, Autriche, France, Belgique', group:'G1', density:'720 kg/m³', calorific:'4 400 kWh/stère', ember:'Très bonne tenue, flamme claire', bestUse:'Cheminées ouvertes & poêles scandinaves', pricePerStereEur:102, linkedProductId:'hetre-pur' },
  { id:'chene', species:'Chêne', botanicalName:'Quercus robur / petraea', regions:'Europe occidentale & méridionale', group:'G1', density:'710 kg/m³', calorific:'4 300 kWh/stère', ember:'Excellente, combustion lente', bestUse:'Chauffage principal continu', pricePerStereEur:98, linkedProductId:'chene-blanc-sec' },
  { id:'frene', species:'Frêne', botanicalName:'Fraxinus excelsior', regions:'Benelux, France, Europe centrale', group:'G1', density:'690 kg/m³', calorific:'4 250 kWh/stère', ember:'Bonne tenue, zéro projection', bestUse:'Poêles double combustion', pricePerStereEur:101, linkedProductId:'frene-sec' },
  { id:'erable', species:'Érable', botanicalName:'Acer campestre / pseudoplatanus', regions:'Europe centrale & occidentale', group:'G1', density:'680 kg/m³', calorific:'4 100 kWh/stère', ember:'Bonne, combustion stable', bestUse:'Poêles, inserts', pricePerStereEur:99, linkedProductId:'erable-sec' },
  { id:'chataignier', species:'Châtaignier', botanicalName:'Castanea sativa', regions:'Espagne, Italie, Sud de la France', group:'G1', density:'600 kg/m³', calorific:'3 950 kWh/stère', ember:'Correcte (éclate en foyer ouvert)', bestUse:'Foyers fermés & cuisinières', pricePerStereEur:88, linkedProductId:'chataignier-sec' },
  { id:'orme', species:'Orme', botanicalName:'Ulmus minor', regions:'Europe', group:'G1', density:'640 kg/m³', calorific:'4 100 kWh/stère', ember:'Bonne', bestUse:'Chauffage, foyers fermés', pricePerStereEur:96 },
  { id:'merisier', species:'Merisier (Cerisier sauvage)', botanicalName:'Prunus avium', regions:'Europe', group:'G1', density:'610 kg/m³', calorific:'3 900 kWh/stère', ember:'Bonne, parfum agréable', bestUse:'Fours, flambées, chauffage', pricePerStereEur:100 },
  { id:'poirier', species:'Poirier', botanicalName:'Pyrus communis', regions:'Europe', group:'G1', density:'720 kg/m³', calorific:'4 200 kWh/stère', ember:'Très bonne, parfum agréable', bestUse:'Fours à pizza, fumage, chauffage', pricePerStereEur:110, linkedProductId:'fruitiers-pommier-poirier' },
  { id:'pommier', species:'Pommier', botanicalName:'Malus domestica', regions:'Europe', group:'G1', density:'700 kg/m³', calorific:'4 100 kWh/stère', ember:'Très bonne, parfum agréable', bestUse:'Fumage, fours, flambées', pricePerStereEur:110, linkedProductId:'fruitiers-pommier-poirier' },
  { id:'bouleau', species:'Bouleau', botanicalName:'Betula pendula', regions:'Scandinavie, Pays baltes, Pologne', group:'G2', density:'620 kg/m³', calorific:'3 900 kWh/stère', ember:'Modérée, montée rapide', bestUse:'Flambées d’agrément, saunas, fours', pricePerStereEur:92, linkedProductId:'bouleau-ecorce-claire' },
  { id:'aulne', species:'Aulne', botanicalName:'Alnus glutinosa', regions:'Baltique, Allemagne du Nord, Pologne', group:'G2', density:'530 kg/m³', calorific:'3 500 kWh/stère', ember:'Courte, chaleur douce', bestUse:'Fumoirs culinaires & mi-saison', pricePerStereEur:82, linkedProductId:'aulne-sec' },
  { id:'tilleul', species:'Tilleul', botanicalName:'Tilia cordata', regions:'Europe', group:'G2', density:'530 kg/m³', calorific:'3 300 kWh/stère', ember:'Courte', bestUse:'Appoint, allumage facile', pricePerStereEur:78 },
  { id:'saule', species:'Saule', botanicalName:'Salix alba', regions:'Europe', group:'G2', density:'520 kg/m³', calorific:'3 100 kWh/stère', ember:'Courte', bestUse:'Appoint / mi-saison', pricePerStereEur:75 },
  { id:'tremble', species:'Tremble (Peuplier tremble)', botanicalName:'Populus tremula', regions:'Europe', group:'G2', density:'450 kg/m³', calorific:'3 000 kWh/stère', ember:'Courte', bestUse:'Appoint, allumage', pricePerStereEur:72 },
  { id:'peuplier', species:'Peuplier', botanicalName:'Populus spp.', regions:'Europe', group:'G3', density:'420 kg/m³', calorific:'2 900 kWh/stère', ember:'Très courte', bestUse:'Appoint économique', pricePerStereEur:70, linkedProductId:'peuplier-sec' },
  { id:'epicea', species:'Épicéa', botanicalName:'Picea abies', regions:'Alpes, Europe du Nord', group:'G3', density:'450 kg/m³', calorific:'3 400 kWh/stère', ember:'Rapide, flamme vive', bestUse:'Allumage, montée en température', pricePerStereEur:75, linkedProductId:'resineux-secs' },
  { id:'pin-sylvestre', species:'Pin sylvestre', botanicalName:'Pinus sylvestris', regions:'Europe', group:'G3', density:'550 kg/m³', calorific:'3 600 kWh/stère', ember:'Rapide', bestUse:'Allumage / appoint (bois sec)', pricePerStereEur:75, linkedProductId:'resineux-secs' },
  { id:'sapin', species:'Sapin', botanicalName:'Abies alba', regions:'Europe', group:'G3', density:'450 kg/m³', calorific:'3 300 kWh/stère', ember:'Rapide', bestUse:'Allumage, appoint', pricePerStereEur:72, linkedProductId:'resineux-secs' },
  { id:'meleze', species:'Mélèze', botanicalName:'Larix decidua', regions:'Alpes, Europe centrale', group:'G3', density:'590 kg/m³', calorific:'3 800 kWh/stère', ember:'Moyenne', bestUse:'Allumage & chauffage en mix', pricePerStereEur:80, linkedProductId:'resineux-secs' },
  { id:'douglas', species:'Douglas', botanicalName:'Pseudotsuga menziesii', regions:'Europe occidentale', group:'G3', density:'530 kg/m³', calorific:'3 600 kWh/stère', ember:'Moyenne', bestUse:'Allumage / appoint', pricePerStereEur:78 },
];

export const DISCOUNT_PERCENT = 20;

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function applyDiscount(price: number): number {
  return Math.round(price * (100 - DISCOUNT_PERCENT) * 100 / 100) / 100;
}

export function getOriginalUnitPrice(product: Product, length: WoodLength): number {
  const surcharge = product.lengthSurchargeEur[length] ?? 0;
  return product.basePriceEur + surcharge;
}

export function getUnitPrice(product: Product, length: WoodLength): number {
  return applyDiscount(getOriginalUnitPrice(product, length));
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
