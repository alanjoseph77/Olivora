import React from 'react';
import { useInView } from '../hooks/useInView';

const Footer: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
  <footer className="bg-olive-900 text-cream-50 font-sans overflow-hidden">

    {/* ── Main grid ── */}
    <div ref={ref} className="max-w-7xl mx-auto px-8 pt-16 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">

        {/* Left — tagline + email */}
        <div className={`space-y-6 max-w-md ${inView ? 'anim-fade-right' : 'opacity-0'}`}>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-cream-50">
            Experience the purity of nature with our premium olive oil
          </h2>
          <a
            href="mailto:support@olvera.com"
            className="inline-block text-cream-50 font-semibold text-sm underline underline-offset-4 decoration-cream-200/50 hover:decoration-cream-50 transition-colors"
          >
            support@olvera.com
          </a>
        </div>

        {/* Right — 3 link columns */}
        <div className={`grid grid-cols-3 gap-6 ${inView ? 'anim-fade-left anim-d-200' : 'opacity-0'}`}>
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-cream-50">Our Products</h4>
            <ul className="space-y-3 text-sm text-cream-100/65 font-light">
              <li><a href="#product" className="hover:text-cream-50 transition-colors">Organic Olive Oil</a></li>
              <li><a href="#product" className="hover:text-cream-50 transition-colors">Infused Olive Oils</a></li>
              <li><a href="#product" className="hover:text-cream-50 transition-colors">Gift Sets</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-cream-50">Navigation</h4>
            <ul className="space-y-3 text-sm text-cream-100/65 font-light">
              <li><a href="#tradition" className="hover:text-cream-50 transition-colors">Our Story</a></li>
              <li><a href="#product" className="hover:text-cream-50 transition-colors">Shop</a></li>
              <li><a href="#reviews" className="hover:text-cream-50 transition-colors">Recipes</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-cream-50">Social Handle</h4>
            <ul className="space-y-3 text-sm text-cream-100/65 font-light">
              <li><a href="#" className="hover:text-cream-50 transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-cream-50 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-cream-50 transition-colors">Threads</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    {/* ── Bottom bar ── */}
    <div className="border-t border-cream-50/10">
      <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-100/50 font-light">
        <p>Copyright © 2026 Olivora. All Rights Reserved.</p>
        <div className="flex items-center space-x-8">
          <a href="#" className="hover:text-cream-50 transition-colors">Terms & Condition</a>
          <a href="#" className="hover:text-cream-50 transition-colors">Privacy Policy</a>
        </div>
      </div>
    </div>

    {/* ── Watermark ── */}
    {/* Outer clips the bottom 15% */}
    <div
      className="select-none pointer-events-none overflow-hidden w-full"
      style={{ height: 'calc(clamp(100px, 18vw, 280px) * 0.85)' }}
    >
      {/* Inner is full height, centered, bottom-aligned */}
      <div
        className="flex items-end justify-center leading-none w-full"
        style={{ height: 'clamp(100px, 18vw, 280px)' }}
      >
        {/* Olive "Ó" icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 220 310"
          fill="#f4f0e6"
          opacity="0.18"
          style={{ height: '1em', fontSize: 'clamp(100px, 18vw, 280px)', width: 'auto', flexShrink: 0 }}
        >
          {/* Stem curving up-left */}
          <path
            d="M110 82 Q100 55 82 36 Q70 22 55 14"
            stroke="#f4f0e6"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Leaf pointing upper-left */}
          <path d="M55 14 Q22 -2 8 18 Q28 40 55 14Z" fill="#f4f0e6" />
          {/* Olive body */}
          <circle cx="110" cy="185" r="95" />
          {/* Bottom nub */}
          <circle cx="110" cy="284" r="14" />
        </svg>

        {/* "livora" text */}
        <span
          className="font-serif font-bold tracking-tight whitespace-nowrap"
          style={{
            fontSize: 'clamp(100px, 18vw, 280px)',
            color: '#f4f0e6',
            opacity: 0.18,
            lineHeight: 1,
          }}
        >
          livora
        </span>
      </div>
    </div>

  </footer>
  );
};

export default Footer;
