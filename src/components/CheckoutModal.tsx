import React from 'react';
import { X, CreditCard } from 'lucide-react';

interface CheckoutModalProps {
  checkoutModalOpen: boolean;
  setCheckoutModalOpen: (open: boolean) => void;
  subtotal: number;
  executeCheckout: (e: React.FormEvent) => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({
  checkoutModalOpen,
  setCheckoutModalOpen,
  subtotal,
  executeCheckout,
}) => {
  if (!checkoutModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-olive-950/45 backdrop-blur-sm" onClick={() => setCheckoutModalOpen(false)} />
      <div className="bg-cream-50 border border-olive-100 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative z-10 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b border-olive-100 pb-4">
          <div>
            <h3 className="font-serif text-2xl font-bold text-olive-800">Secure Order Verification</h3>
            <p className="text-xs text-olive-500 mt-1 font-sans">Complete your shipment details for Puglia harvest shipment</p>
          </div>
          <button onClick={() => setCheckoutModalOpen(false)} className="p-1 text-olive-800 hover:text-olive-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={executeCheckout} className="space-y-4 font-sans">
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-olive-800">1. Delivery Address</span>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" required placeholder="First Name" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
              <input type="text" required placeholder="Last Name" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
            </div>
            <input type="text" required placeholder="Street Address" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
            <div className="grid grid-cols-3 gap-4">
              <input type="text" required placeholder="City" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
              <input type="text" required placeholder="State" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
              <input type="text" required placeholder="ZIP Code" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-olive-800">2. Payment Details</span>
            <input type="text" required placeholder="Cardholder Name" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
            <div className="relative">
              <input type="text" required placeholder="Card Number (4111 2222 3333 4444)" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full pr-12 focus:outline-none focus:border-olive-500" />
              <div className="absolute right-4 top-3.5 text-olive-400">
                <CreditCard className="w-5 h-5" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" required placeholder="MM / YY" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
              <input type="text" required placeholder="CVV" className="bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:border-olive-500" />
            </div>
          </div>

          <div className="pt-4 border-t border-olive-100">
            <div className="flex justify-between text-base font-serif font-bold text-olive-800 mb-4">
              <span>Grand Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button type="submit" className="w-full bg-olive-800 hover:bg-olive-700 text-cream-50 font-bold rounded-xl py-4 uppercase tracking-wider text-xs transition-all duration-300 shadow-xl">
              Authorize Order Execution
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;
