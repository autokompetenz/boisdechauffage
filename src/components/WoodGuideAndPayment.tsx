import { EuropeanSpeciesRow, Product, WoodLength } from '../types/shop';
import { DeliveryPaymentSection } from './DeliveryPaymentSection';
import { EssencesSection } from './EssencesSection';

interface WoodGuideAndPaymentProps {
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onAddEuropeanSpecies: (row: EuropeanSpeciesRow) => void;
  onOpenCart: () => void;
}

export function WoodGuideAndPayment({
  onAddToCart,
  onAddEuropeanSpecies,
  onOpenCart,
}: WoodGuideAndPaymentProps) {
  return (
    <div>
      <EssencesSection onAddToCart={onAddToCart} onAddEuropeanSpecies={onAddEuropeanSpecies} />
      <DeliveryPaymentSection onOpenCart={onOpenCart} />
    </div>
  );
}
