import React from 'react';
import { ShoppingBag, X, ShoppingCart, Plus, Minus, ShieldCheck } from 'lucide-react';
import type { CartItem } from '../types';
import BottleSVG from './BottleSVG';

interface CartDrawerProps {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  cart: CartItem[];
  updateCartQty: (index: number, amount: number) => void;
  subtotal: number;
  setCheckoutModalOpen: (open: boolean) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({
  cartOpen,
  setCartOpen,
  cart,
  updateCartQty,
  subtotal,
  setCheckoutModalOpen,
}) => (
  <div className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300 ${cartOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
    <div
      onClick={() => setCartOpen(false)}
      className={`absolute inset-0 bg-olive-950/40 backdrop-blur-sm transition-opacity duration-300 ${
        cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    />

    <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-cream-50 shadow-2xl border-l border-olive-100 flex flex-col justify-between transform transition-transform duration-300 ease-out ${
      cartOpen ? 'translate-x-0' : 'translate-x-full'
    }`}>
      <div className="p-6 border-b border-olive-100 flex items-center justify-between bg-cream-100">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="w-5 h-5 text-olive-800" />
          <h3 className="font-serif text-xl font-bold text-olive-800">Your Basket</h3>
        </div>
        <button onClick={() => setCartOpen(false)} className="p-2 text-olive-800 hover:text-olive-500 hover:rotate-90 transition-all duration-200">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-75 font-sans">
            <div className="w-16 h-16 bg-olive-100 text-olive-800 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-olive-800">Your basket is currently empty</h4>
              <p className="text-xs text-olive-800/60 max-w-xs mt-1 leading-relaxed">
                Add some premium cold-pressed olive oil bottles to begin crafting unforgettable meals.
              </p>
            </div>
            <button onClick={() => setCartOpen(false)} className="bg-olive-800 text-cream-50 font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider">
              Continue Shopping
            </button>
          </div>
        ) : (
          cart.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-4 bg-white p-4 rounded-2xl border border-olive-100/60 shadow-sm font-sans">
              {item.isCustomSvg ? (
                <div className="w-16 h-16 flex items-center justify-center bg-olive-900/10 rounded-xl">
                  <BottleSVG className="w-10 h-10" />
                </div>
              ) : (
                <img src={item.img} className="w-16 h-16 object-cover rounded-xl bg-cream-100" alt="" />
              )}
              <div className="flex-1 space-y-1">
                <h4 className="font-serif font-bold text-sm text-olive-800">{item.name}</h4>
                <p className="text-xs text-olive-500 font-semibold uppercase">{item.size}</p>
                <span className="text-sm font-bold text-olive-800">${(item.price * item.qty).toFixed(2)}</span>
              </div>
              <div className="flex flex-col items-center border border-olive-100 rounded-lg bg-cream-100 overflow-hidden text-xs">
                <button onClick={() => updateCartQty(idx, 1)} className="p-1.5 text-olive-800 hover:bg-olive-200">
                  <Plus className="w-4 h-4" />
                </button>
                <span className="px-2 font-bold">{item.qty}</span>
                <button onClick={() => updateCartQty(idx, -1)} className="p-1.5 text-olive-800 hover:bg-olive-200">
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-6 bg-cream-100 border-t border-olive-100 space-y-4 font-sans">
          <div className="space-y-1.5 text-sm text-olive-800/80">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-olive-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Estimated Shipping</span>
              <span className="text-olive-600 font-semibold">FREE</span>
            </div>
            <hr className="border-olive-200/60 my-2" />
            <div className="flex justify-between text-base font-serif text-olive-800">
              <span className="font-bold">Total (USD)</span>
              <span className="font-bold text-xl text-olive-800">${subtotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={() => {
              setCartOpen(false);
              setCheckoutModalOpen(true);
            }}
            className="w-full bg-olive-800 hover:bg-olive-700 text-cream-50 font-bold rounded-xl py-4 uppercase tracking-wider text-xs transition-all duration-300 shadow-xl flex items-center justify-center space-x-2"
          >
            <span>Secure Checkout</span>
            <ShieldCheck className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  </div>
);

export default CartDrawer;
