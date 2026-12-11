import { ArrowLeft } from 'lucide-react';
import { PaymentSection } from './PaymentSection';

interface PaiementPageProps {
  onOpenCart: () => void;
}

export function PaiementPage({ onOpenCart }: PaiementPageProps) {
  return (
    <div className="bg-slate-50/70 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Zurück à l’accueil
        </a>
      </div>
      <div className="pt-4">
        <PaymentSection onOpenCart={onOpenCart} />
      </div>
    </div>
  );
}
