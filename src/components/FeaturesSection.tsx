import React from 'react';
import { Droplet, PackageCheck, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const cards = [
  {
    icon: <Droplet className="w-6 h-6" />,
    title: 'First Cold-Pressing',
    body: 'Olives are harvested by hand and milled within 4 hours using state-of-the-art oxygen-free cold extraction to secure high polyphenols.',
  },
  {
    icon: <PackageCheck className="w-6 h-6" />,
    title: 'Nitrogen-Sealed Freshness',
    body: 'Every dark-tinted glass bottle is sealed under a strict nitrogen gas blanket to eliminate oxidation, locking in vibrant tastes.',
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Exceptional Finish',
    body: 'The ultimate finish to raw vegetables, crusty warm breads, cold pasta configurations, and delicate fish preparations.',
  },
];

const FeaturesSection: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });

  return (
    <section className="relative py-28 bg-olive-950 text-cream-50 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 z-0">
        <img
          src="/grove_bg.png"
          alt="Italian Olive Grove background"
          className="w-full h-full object-cover opacity-20 filter saturate-50 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-olive-950 via-olive-900/90 to-olive-950"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className={`mb-16 ${inView ? 'anim-fade-up' : 'opacity-0'}`}>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight mb-4">
            How It Works For Your <span className="italic font-light font-serif text-gold">Unique Needs</span>
          </h2>
          <p className="text-cream-100/75 max-w-2xl mx-auto text-sm sm:text-base font-light font-sans">
            Our farm-to-table logistics ensure pure, uncompromised olive excellence is delivered directly to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-sans">
          {cards.map(({ icon, title, body }, i) => (
            <div
              key={title}
              className={`bg-olive-900/60 backdrop-blur-md p-8 rounded-3xl border border-olive-800/80 hover:-translate-y-2 transition-transform duration-300 ${inView ? 'anim-scale-in' : 'opacity-0'}`}
              style={{ animationDelay: inView ? `${200 + i * 150}ms` : undefined }}
            >
              <div className="w-12 h-12 bg-gold/10 text-gold rounded-2xl flex items-center justify-center mx-auto mb-6">
                {icon}
              </div>
              <h3 className="font-serif text-xl font-bold mb-3 text-cream-50">{title}</h3>
              <p className="text-cream-200/70 text-sm font-light leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
