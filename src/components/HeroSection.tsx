import React from 'react';
import BottleSVG from './BottleSVG';
import { useOnMount } from '../hooks/useInView';

const HeroSection: React.FC = () => {
  const ready = useOnMount(80);

  const a = (anim: string, delay = '') =>
    ready ? `${anim} ${delay}`.trim() : 'opacity-0';

  return (
    <section className="relative bg-olive-900 text-cream-50 py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-olive-400 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-olive-300 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className={a('anim-slide-down')}>
              <div className="inline-flex items-center space-x-2 bg-olive-800/80 px-4 py-1.5 rounded-full border border-olive-700/50">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">100% Single Estate Harvest</span>
              </div>
            </div>

            <h1 className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight ${a('anim-fade-up anim-d-100')}`}>
              Make Every <br className="hidden sm:inline" />Meal{' '}
              <span className="italic font-serif font-light text-olive-200">Memorable</span>
            </h1>

            <p className={`text-cream-100/90 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-light leading-relaxed ${a('anim-fade-up anim-d-200')}`}>
              Premium extra virgin olive oil cold-pressed within hours of harvest. Crafted for culinary experts and food lovers seeking pure, untamed flavor.
            </p>

            <div className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 ${a('anim-fade-up anim-d-300')}`}>
              <a href="#product" className="w-full sm:w-auto bg-cream-100 hover:bg-cream-50 text-olive-900 font-bold px-8 py-4 rounded-full tracking-wide transition-all duration-300 shadow-xl hover:-translate-y-0.5 text-center">
                Explore Blend
              </a>
              <a href="#tradition" className="w-full sm:w-auto border border-cream-200/40 hover:bg-white/5 text-cream-100 font-medium px-8 py-4 rounded-full tracking-wide transition-all duration-300 text-center">
                Our Process
              </a>
            </div>

            <div className={`pt-8 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 border-t border-olive-800/60 text-center lg:text-left ${a('anim-fade-up anim-d-400')}`}>
              {[
                { value: '0.18%', label: 'Max Acidity' },
                { value: '100%',  label: 'Cold Pressed' },
                { value: 'Italy', label: 'Origin Certified' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <span className="block font-serif text-2xl font-semibold text-gold">{value}</span>
                  <span className="text-[10px] uppercase tracking-wider text-cream-300">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — bottle */}
          <div className="lg:col-span-5 flex justify-center">
            <div className={`relative w-72 sm:w-96 aspect-[3/4] group ${a('anim-scale-in anim-d-200')}`}>
              <div className="absolute inset-0 bg-olive-800 rounded-full filter blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 scale-95"></div>
              {/* Floating wrapper */}
              <div className="anim-float w-full h-full">
                <BottleSVG className="w-full h-full" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
