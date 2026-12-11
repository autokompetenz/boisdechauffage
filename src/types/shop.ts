export type WoodLength = '25 cm' | '33 cm' | '50 cm' | '20 cm (Unique)' | 'Standard';

export type ProductCategory = 'all' | 'hardwood' | 'pallet' | 'kindling' | 'pellets' | 'briketts' | 'accessories';

export type WoodGroup = 'G1' | 'G2' | 'G3';

export interface Product {
  id: string;
  slug: string;
  name: string;
  speciesLabel: string;
  category: Exclude<ProductCategory, 'all'>;
  unitLabel: string;
  basePriceEur: number;
  moisture: string;
  calorificPower: string;
  dryingMethod: string;
  origin: string;
  description: string;
  recommendedFor: string;
  availableLengths: WoodLength[];
  defaultLength: WoodLength;
  lengthSurchargeEur: Partial<Record<WoodLength, number>>;
  image: string;
  images?: string[];
  imageAlt: string;
  stockNote: string;
  isFeaturedGrid?: boolean;
}

export interface EuropeanSpeciesRow {
  id: string;
  species: string;
  botanicalName: string;
  regions: string;
  group: WoodGroup;
  density: string;
  calorific: string;
  ember: string;
  bestUse: string;
  pricePerStereEur: number | null;
  linkedProductId?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  speciesLabel: string;
  unitLabel: string;
  length: WoodLength;
  unitPriceEur: number;
  quantity: number;
  image: string;
}

export type DeliverySlot = 'indifferent' | 'matin' | 'apres-midi';
export type DeliveryAccess = 'hayon_transpalette' | 'a_preciser';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  city: string;
  deliverySlot: DeliverySlot;
  deliveryAccess: DeliveryAccess;
  deliveryNotes: string;
}

export type OrderStatus =
  | 'EN_ATTENTE_VIREMENT'
  | 'VIREMENT_RECU'
  | 'PREPAREE'
  | 'EXPEDIEE'
  | 'LIVREE'
  | 'ANNULEE';

export interface OrderRecord {
  reference: string;
  createdAtIso: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotalEur: number;
  shippingEur: number;
  totalEur: number;
  deliveryZone?: string;
  deliveryDelay?: string;
  paymentMethod: 'SEPA_IBAN';
  status: OrderStatus;
}

export interface BankCoordinates {
  accountHolder: string;
  siret: string;
  vatNumber: string;
  headquarters: string;
  phone: string;
  email: string;
  bankName: string;
  iban: string;
  bic: string;
  country: string;
  processingDelay: string;
}

export interface PaymentSettings {
  beneficiary: string;
  iban: string;
  bic: string;
  bankName: string;
}

export interface PromoSettings {
  enabled: boolean;
  title: string;
  text: string;
  videoUrl: string; // mp4 URL or YouTube/Vimeo URL
  posterUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface CustomProductInput {
  id: string;
  name: string;
  speciesLabel: string;
  category: Exclude<ProductCategory, 'all'>;
  unitLabel: string;
  basePriceEur: number;
  moisture: string;
  calorificPower: string;
  dryingMethod: string;
  origin: string;
  description: string;
  recommendedFor: string;
  availableLengths: WoodLength[];
  defaultLength: WoodLength;
  lengthSurchargeEur: Partial<Record<WoodLength, number>>;
  image: string;
  images?: string[];
  imageAlt: string;
  stockNote: string;
}
