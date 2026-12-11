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
  phone: '[Telefon à renseigner]',
  email: 'kontakt@brennholz-schneblegmbh.com',
  bankName: '[Bank à renseigner]',
  iban: '[IBAN à renseigner]',
  bic: '[BIC à renseigner]',
  country: 'Allemagne (Zone SEPA)',
  processingDelay:
    'Validation après réception du virement SEPA (classique ou instantané selon votre banque).',
};

export const PRODUCTS: Product[] = [];

export const EUROPEAN_SPECIES: EuropeanSpeciesRow[] = [
  { id:'robinier', species:'Robinier (Acacia)', botanicalName:'Robinia pseudoacacia', regions:'Europe centrale, Hongrie, Deutschland', group:'G1', density:'770 kg/m³', calorific:'4 450 kWh/Ster', ember:'Exceptionnelle (nuit complète)', bestUse:'Poêles de masse, chaudières bûches', pricePerStereEur:108, linkedProductId:'robinier-acacia' },
  { id:'charme', species:'Charme', botanicalName:'Carpinus betulus', regions:'Deutschland, Allemagne, Pologne', group:'G1', density:'760 kg/m³', calorific:'4 500 kWh/Ster', ember:'Très dense et durable', bestUse:'Inserts vitrés & poêles haut rendement', pricePerStereEur:104, linkedProductId:'charme-hetre-premium' },
  { id:'hetre', species:'Hêtre', botanicalName:'Fagus sylvatica', regions:'Allemagne, Autriche, Deutschland, Belgique', group:'G1', density:'720 kg/m³', calorific:'4 400 kWh/Ster', ember:'Très bonne tenue, flamme claire', bestUse:'Cheminées ouvertes & poêles scandinaves', pricePerStereEur:102, linkedProductId:'hetre-pur' },
  { id:'chene', species:'Chêne', botanicalName:'Quercus robur / petraea', regions:'Europe occidentale & méridionale', group:'G1', density:'710 kg/m³', calorific:'4 300 kWh/Ster', ember:'Excellente, combustion lente', bestUse:'Chauffage principal continu', pricePerStereEur:98, linkedProductId:'chene-blanc-sec' },
  { id:'frene', species:'Frêne', botanicalName:'Fraxinus excelsior', regions:'Benelux, Deutschland, Europe centrale', group:'G1', density:'690 kg/m³', calorific:'4 250 kWh/Ster', ember:'Bonne tenue, zéro projection', bestUse:'Poêles double combustion', pricePerStereEur:101, linkedProductId:'frene-sec' },
  { id:'erable', species:'Érable', botanicalName:'Acer campestre / pseudoplatanus', regions:'Europe centrale & occidentale', group:'G1', density:'680 kg/m³', calorific:'4 100 kWh/Ster', ember:'Bonne, combustion stable', bestUse:'Poêles, inserts', pricePerStereEur:99, linkedProductId:'erable-sec' },
  { id:'chataignier', species:'Châtaignier', botanicalName:'Castanea sativa', regions:'Espagne, Italie, Sud de la Deutschland', group:'G1', density:'600 kg/m³', calorific:'3 950 kWh/Ster', ember:'Correcte (éclate en foyer ouvert)', bestUse:'Foyers fermés & cuisinières', pricePerStereEur:88, linkedProductId:'chataignier-sec' },
  { id:'orme', species:'Orme', botanicalName:'Ulmus minor', regions:'Europe', group:'G1', density:'640 kg/m³', calorific:'4 100 kWh/Ster', ember:'Bonne', bestUse:'Chauffage, foyers fermés', pricePerStereEur:96 },
  { id:'merisier', species:'Merisier (Cerisier sauvage)', botanicalName:'Prunus avium', regions:'Europe', group:'G1', density:'610 kg/m³', calorific:'3 900 kWh/Ster', ember:'Bonne, parfum agréable', bestUse:'Fours, flambées, chauffage', pricePerStereEur:100 },
  { id:'poirier', species:'Poirier', botanicalName:'Pyrus communis', regions:'Europe', group:'G1', density:'720 kg/m³', calorific:'4 200 kWh/Ster', ember:'Très bonne, parfum agréable', bestUse:'Fours à pizza, fumage, chauffage', pricePerStereEur:110, linkedProductId:'fruitiers-pommier-poirier' },
  { id:'pommier', species:'Pommier', botanicalName:'Malus domestica', regions:'Europe', group:'G1', density:'700 kg/m³', calorific:'4 100 kWh/Ster', ember:'Très bonne, parfum agréable', bestUse:'Fumage, fours, flambées', pricePerStereEur:110, linkedProductId:'fruitiers-pommier-poirier' },
  { id:'bouleau', species:'Bouleau', botanicalName:'Betula pendula', regions:'Scandinavie, Land baltes, Pologne', group:'G2', density:'620 kg/m³', calorific:'3 900 kWh/Ster', ember:'Modérée, montée rapide', bestUse:'Flambées d’agrément, saunas, fours', pricePerStereEur:92, linkedProductId:'bouleau-ecorce-claire' },
  { id:'aulne', species:'Aulne', botanicalName:'Alnus glutinosa', regions:'Baltique, Allemagne du Nord, Pologne', group:'G2', density:'530 kg/m³', calorific:'3 500 kWh/Ster', ember:'Courte, chaleur douce', bestUse:'Fumoirs culinaires & mi-saison', pricePerStereEur:82, linkedProductId:'aulne-sec' },
  { id:'tilleul', species:'Tilleul', botanicalName:'Tilia cordata', regions:'Europe', group:'G2', density:'530 kg/m³', calorific:'3 300 kWh/Ster', ember:'Courte', bestUse:'Appoint, allumage facile', pricePerStereEur:78 },
  { id:'saule', species:'Saule', botanicalName:'Salix alba', regions:'Europe', group:'G2', density:'520 kg/m³', calorific:'3 100 kWh/Ster', ember:'Courte', bestUse:'Appoint / mi-saison', pricePerStereEur:75 },
  { id:'tremble', species:'Tremble (Peuplier tremble)', botanicalName:'Populus tremula', regions:'Europe', group:'G2', density:'450 kg/m³', calorific:'3 000 kWh/Ster', ember:'Courte', bestUse:'Appoint, allumage', pricePerStereEur:72 },
  { id:'peuplier', species:'Peuplier', botanicalName:'Populus spp.', regions:'Europe', group:'G3', density:'420 kg/m³', calorific:'2 900 kWh/Ster', ember:'Très courte', bestUse:'Appoint économique', pricePerStereEur:70, linkedProductId:'peuplier-sec' },
  { id:'epicea', species:'Épicéa', botanicalName:'Picea abies', regions:'Alpes, Europe du Nord', group:'G3', density:'450 kg/m³', calorific:'3 400 kWh/Ster', ember:'Rapide, flamme vive', bestUse:'Allumage, montée en température', pricePerStereEur:75, linkedProductId:'resineux-secs' },
  { id:'pin-sylvestre', species:'Pin sylvestre', botanicalName:'Pinus sylvestris', regions:'Europe', group:'G3', density:'550 kg/m³', calorific:'3 600 kWh/Ster', ember:'Rapide', bestUse:'Allumage / appoint (bois sec)', pricePerStereEur:75, linkedProductId:'resineux-secs' },
  { id:'sapin', species:'Sapin', botanicalName:'Abies alba', regions:'Europe', group:'G3', density:'450 kg/m³', calorific:'3 300 kWh/Ster', ember:'Rapide', bestUse:'Allumage, appoint', pricePerStereEur:72, linkedProductId:'resineux-secs' },
  { id:'meleze', species:'Mélèze', botanicalName:'Larix decidua', regions:'Alpes, Europe centrale', group:'G3', density:'590 kg/m³', calorific:'3 800 kWh/Ster', ember:'Moyenne', bestUse:'Allumage & chauffage en mix', pricePerStereEur:80, linkedProductId:'resineux-secs' },
  { id:'douglas', species:'Douglas', botanicalName:'Pseudotsuga menziesii', regions:'Europe occidentale', group:'G3', density:'530 kg/m³', calorific:'3 600 kWh/Ster', ember:'Moyenne', bestUse:'Allumage / appoint', pricePerStereEur:78 },
];

export const DISCOUNT_PERCENT = 20;

export type PriceMode = 'delivery' | 'pickup';

export function getStaffelpreis(unitPrice: number, qty: number): number {
  if (qty >= 3) return Math.round(unitPrice * 0.92 * 100) / 100;
  if (qty >= 2) return Math.round(unitPrice * 0.96 * 100) / 100;
  return unitPrice;
}

export function getStaffelStartPrice(unitPrice: number): number {
  return getStaffelpreis(unitPrice, 3);
}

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
      delay: '24 bis 48 Werktage',
      note: 'Lieferung directe pro nos camions équipés de transpalette tout-terrain.',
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
      zone: 'Deutschland / Allemagne (axe Est, selon accessibilité)',
      delay: '48 bis 72 Werktage',
      note: 'Prise de rendez-vous pro SMS la veille avec créneau de 2 heures.',
      shippingEur: 39,
      isFreeShipping: false,
    };
  }
  if (dept === '20') {
    return {
      valid: true,
      zone: 'Sonderzone (Zustellung nach Absprache)',
      delay: '5 bis 7 Werktage',
      note: 'Lieferung portuaire ou domicile sur rendez-vous.',
      shippingEur: 89,
      isFreeShipping: false,
    };
  }
  return {
    valid: true,
    zone: `Zone ${dept} (livraison à confirmer)`,
    delay: '72 bis 96 Werktage',
    note: 'Lieferung auf Palette pro transporteur spécialisé avec hayon élévateur.',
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
