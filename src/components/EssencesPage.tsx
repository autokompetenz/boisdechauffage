import { ArrowLeft } from 'lucide-react';
import { EuropeanSpeciesRow, Product, WoodLength } from '../types/shop';
import { EssencesSection } from './EssencesSection';

interface EssencesPageProps {
  onAddToCart: (product: Product, length: WoodLength, quantity: number) => void;
  onAddEuropeanSpecies: (row: EuropeanSpeciesRow) => void;
}

export function EssencesPage({ onAddToCart, onAddEuropeanSpecies }: EssencesPageProps) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Zurück zur Startseite
        </a>
      </div>
      <EssencesSection onAddToCart={onAddToCart} onAddEuropeanSpecies={onAddEuropeanSpecies} />
    </div>
  );
}
