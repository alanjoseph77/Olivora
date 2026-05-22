import React from 'react';
import { Star, ChevronDown, Minus, Plus, ShoppingCart, Package } from 'lucide-react';
import BottleSVG from './BottleSVG';
import type { GalleryImage } from '../types';
import { useInView } from '../hooks/useInView';

interface ProductSectionProps {
  selectedSize: string;
  selectedPrice: number;
  handleSizeSelection: (size: string, price: number) => void;
  currentImageIndex: number;
  setCurrentImageIndex: (idx: number) => void;
  localQuantity: number;
  handleLocalQtyAdjust: (amount: number) => void;
  addProductToCart: () => void;
  activeAccordions: { [key: string]: boolean };
  toggleAccordion: (section: string) => void;
  galleryImages: GalleryImage[];
}

const sizes = [
  { label: '100ml Bottle • $24.90',          size: '100ml', price: 24.9  },
  { label: '250ml Premium Bottle • $48.00',  size: '250ml', price: 48.0  },
  { label: '500ml Kitchen Decanter • $79.90', size: '500ml', price: 79.9  },
];

const accordions = [
  { key: 'desc', title: 'Flavor Profiles & Sensory Notes',    body: 'Expect complex notes of freshly cut grass, green tomato, artichoke, and wild aromatic herbs. It yields a smooth, buttery feeling that perfectly develops into a lively, medium-intense peppery kick in the back of the throat.' },
  { key: 'ingr', title: '100% Transparent Ingredients',       body: 'Contains only 100% Extra Virgin Cold-Pressed Olive Oil extracted purely from estate-harvested Coratina olives. Unfiltered to retain wholesome fiber particulates, rich natural polyphenols, and absolute vitamin authenticity.' },
  { key: 'use',  title: 'Best Culinary Uses',                  body: 'Best utilized raw as a high-end finishing flourish. Drizzle over freshly baked sourdough bread, rustic fire-grilled seasonal vegetables, elegant heirloom caprese plates, citrus-infused carpaccios, or velvety burrata cheeses.' },
];

const ProductSection: React.FC<ProductSectionProps> = ({
  selectedSize, selectedPrice, handleSizeSelection,
  currentImageIndex, setCurrentImageIndex,
  localQuantity, handleLocalQtyAdjust, addProductToCart,
  activeAccordions, toggleAccordion, galleryImages,
}) => {
  const { ref, inView } = useInView({ threshold: 0.06 });

  return (
    <section id="product" className="py-20 lg:py-28 bg-cream-50 scroll-mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Gallery — slides from left */}
          <div className={`lg:col-span-6 space-y-6 ${inView ? 'anim-fade-right' : 'opacity-0'}`}>
            <div className="bg-cream-100 rounded-3xl p-8 flex items-center justify-center border border-olive-100 shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-olive-100/10 to-transparent"></div>
              {galleryImages[currentImageIndex].type === 'svg' ? (
                <div className="max-h-[480px] w-72 flex items-center justify-center">
                  <BottleSVG className="w-full h-full" />
                </div>
              ) : (
                <img
                  src={galleryImages[currentImageIndex].value}
                  alt="Premium Olive Oil"
                  className="max-h-[480px] w-auto object-contain rounded-2xl transform transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>

            <div className="grid grid-cols-4 gap-4">
              {galleryImages.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`p-2 bg-cream-100 rounded-2xl border transition-all duration-200 flex items-center justify-center hover:scale-105 ${currentImageIndex === idx ? 'ring-2 ring-olive-800 border-transparent' : 'border-transparent'}`}
                >
                  {image.type === 'svg' ? (
                    <div className="w-12 h-12 flex items-center justify-center bg-olive-900/10 rounded-lg">
                      <Package className="w-6 h-6 text-olive-800" />
                    </div>
                  ) : (
                    <img src={image.value} className="w-12 h-12 object-cover rounded-lg" alt="" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Purchase panel — slides from right */}
          <div className={`lg:col-span-6 space-y-6 ${inView ? 'anim-fade-left anim-d-200' : 'opacity-0'}`}>
            <div>
              <div className="flex items-center space-x-2 text-gold mb-2 font-sans">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs font-bold text-olive-800 uppercase tracking-widest">(48 Client Ratings)</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-olive-800 tracking-tight leading-tight">
                Premium Extra Virgin <br />Olive Oil — Limited Blend
              </h1>
            </div>

            <div className="flex items-baseline space-x-4 border-b border-olive-100 pb-6 font-sans">
              <span className="font-serif text-3xl font-bold text-olive-800">${selectedPrice.toFixed(2)}</span>
              <span className="text-xs text-olive-500 uppercase font-semibold tracking-wider">In Stock / Fresh Batch</span>
            </div>

            <p className="text-olive-900/85 font-light leading-relaxed font-sans text-base">
              Exquisite, single-variety cold-pressed oil with low acidity, robust polyphenol counts, and a buttery structure perfect for finish drizzles, warm bakery pairings, and fresh dressing emulsifies.
            </p>

            {/* Size buttons */}
            <div className="space-y-3 font-sans">
              <span className="block text-xs font-bold uppercase tracking-wider text-olive-800">Select Bottle Volume:</span>
              <div className="flex flex-wrap gap-3">
                {sizes.map(({ label, size, price }) => (
                  <button
                    key={size}
                    onClick={() => handleSizeSelection(size, price)}
                    className={`px-5 py-3 rounded-xl border-2 text-xs font-bold transition-all duration-200 ${selectedSize === size ? 'border-olive-800 bg-olive-800 text-cream-50' : 'border-olive-200 text-olive-800 hover:border-olive-400 bg-transparent'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + Add to cart */}
            <div className="flex space-x-4 pt-4 font-sans">
              <div className="flex items-center border-2 border-olive-200 rounded-xl bg-white overflow-hidden">
                <button onClick={() => handleLocalQtyAdjust(-1)} className="px-4 py-3 text-olive-800 hover:bg-olive-100 transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="px-4 font-bold text-sm text-olive-800">{localQuantity}</span>
                <button onClick={() => handleLocalQtyAdjust(1)} className="px-4 py-3 text-olive-800 hover:bg-olive-100 transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <button
                onClick={addProductToCart}
                className="flex-1 bg-olive-800 hover:bg-olive-700 active:scale-95 text-cream-50 font-bold rounded-xl py-4 uppercase tracking-wider text-xs transition-all duration-300 shadow-xl flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-olive-200 pt-6 space-y-4 font-sans">
              {accordions.map(({ key, title, body }) => (
                <div key={key} className="border-b border-olive-100 pb-4">
                  <button onClick={() => toggleAccordion(key)} className="w-full flex justify-between items-center text-left py-2 focus:outline-none group">
                    <span className="font-serif font-semibold text-olive-800 text-base group-hover:text-olive-600 transition-colors">{title}</span>
                    <ChevronDown className={`w-5 h-5 text-olive-500 transform transition-transform duration-300 ${activeAccordions[key] ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-400 ease-in-out ${activeAccordions[key] ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                    <p className="text-sm text-olive-800/80 leading-relaxed pl-1">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductSection;
