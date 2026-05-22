import React from 'react';
import { useInView } from '../hooks/useInView';

const FeaturedLogos: React.FC = () => {
  const { ref, inView } = useInView();

  return (
    <section className="bg-cream-100 py-8 border-y border-olive-100">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <p className={`text-center text-[11px] font-bold tracking-widest text-olive-800/60 uppercase mb-6 ${inView ? 'anim-fade-in' : 'opacity-0'}`}>
          PROUDLY FEATURED BY CUISINE EXPERTS
        </p>
        <div className={`flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-65 grayscale hover:grayscale-0 transition-all duration-500 ${inView ? 'anim-fade-up anim-d-100' : 'opacity-0'}`}>
          {['MILAN GASTRONOMY', 'THE DAILY PALETTE', 'TUSCAN LIVING', 'CUISINE & CO'].map((name, i) => (
            <span
              key={name}
              className={`font-serif text-lg md:text-xl font-bold tracking-wide text-olive-800 ${inView ? `anim-fade-up` : 'opacity-0'}`}
              style={{ animationDelay: inView ? `${i * 100 + 150}ms` : undefined }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLogos;
