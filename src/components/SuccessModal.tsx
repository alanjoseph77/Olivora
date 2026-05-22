import React from 'react';
import { Check } from 'lucide-react';

interface SuccessModalProps {
  successModalOpen: boolean;
  setSuccessModalOpen: (open: boolean) => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ successModalOpen, setSuccessModalOpen }) => {
  if (!successModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-olive-950/60 backdrop-blur-md" />
      <div className="bg-cream-50 border-2 border-olive-200 rounded-3xl max-w-md w-full p-8 relative z-10 shadow-2xl text-center space-y-6">
        <div className="w-16 h-16 bg-olive-100 text-olive-800 rounded-full flex items-center justify-center mx-auto">
          <Check className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-bold text-olive-800">Order Placed Successfully!</h3>
          <p className="text-sm text-olive-800/80 font-light leading-relaxed font-sans">
            Thank you for supporting authentic Italian heritage. Your order details and tracking link have been dispatched to your email address.
          </p>
        </div>

        <div className="bg-cream-100 p-4 rounded-2xl border border-olive-100/60 text-xs font-semibold text-olive-800 font-sans">
          Mock Shipment Reference: #OLV-2026-8942
        </div>

        <button
          onClick={() => setSuccessModalOpen(false)}
          className="w-full bg-olive-800 hover:bg-olive-700 text-cream-50 font-bold rounded-xl py-3 uppercase tracking-wider text-xs transition-all duration-300 font-sans"
        >
          Return To Store
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;
