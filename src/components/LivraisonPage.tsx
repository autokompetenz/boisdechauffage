import { ArrowLeft } from 'lucide-react';
import { DeliveryPaymentSection } from './DeliveryPaymentSection';

interface LieferungPageProps {
  onOpenCart: () => void;
}

export function LieferungPage({ onOpenCart }: LieferungPageProps) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Zurück zur Startseite
        </a>
      </div>
      <DeliveryPaymentSection onOpenCart={onOpenCart} />
    </div>
  );
}
