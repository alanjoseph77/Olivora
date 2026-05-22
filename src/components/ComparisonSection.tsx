import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const rows = [
  { metric: 'Olive Source',      ours: 'Single Family Grove, Puglia',         market: 'Unknown mixed imports (Multi-country)',  bulk: 'Blended generic low-grade olives',     highlight: false },
  { metric: 'Acidity Rating',    ours: '< 0.18% (Exquisite Quality)',          market: 'Up to 0.8% (Allowed industry max)',     bulk: '> 1.5% (Requires heavy refining)',      highlight: true  },
  { metric: 'Extraction Method', ours: 'First cold-pressed within 4 hrs',      market: 'Delayed press, chemical solvents used', bulk: 'High-heat chemical extraction',         highlight: false },
  { metric: 'Polyphenol Count',  ours: '> 520 mg/kg (High Antioxidant)',       market: '< 150 mg/kg (Stripped during heat)',    bulk: 'Negligible trace amounts',              highlight: false },
  { metric: 'Taste Profile',     ours: 'Herbaceous, bold pepper, floral finish',market: 'Mild, greasy, or metallic feel',       bulk: 'Bland, occasionally rancid finish',     highlight: 'italic' },
];

const ComparisonSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { ref: headerRef, inView } = useInView({ threshold: 0.1 });

  // Parallax: content moves slightly faster than scroll → "accelerating" feel
  const [parallaxY, setParallaxY] = useState(60);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // progress: 0 when bottom of section is at bottom of screen → 1 when top of section at top
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.85)));
      // translateY starts at 60px and eases to 0
      setParallaxY(60 * (1 - progress));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="comparison"
      className="relative scroll-mt-20 overflow-hidden"
      style={{
        /* Card slides over story: rounded top + dramatic shadow */
        borderRadius: '2.5rem 2.5rem 0 0',
        boxShadow: '0 -24px 80px rgba(0,0,0,0.45)',
        background: '#1b2819',           /* olive-900 */
        color: '#faf8f3',
        transform: `translateY(${parallaxY}px)`,
        willChange: 'transform',
      }}
    >
      {/* Decorative olive shape top-right */}
      <div className="absolute right-0 top-0 w-80 h-80 opacity-5 pointer-events-none transform translate-x-12 -translate-y-12">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-cream-100">
          <path d="M50,10 C30,30 30,70 50,90 C70,70 70,30 50,10 Z" />
        </svg>
      </div>

      {/* Pill drag handle — visual cue it's a sliding card */}
      <div className="flex justify-center pt-4 pb-0">
        <div className="w-10 h-1 rounded-full bg-cream-50/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">

        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 space-y-4 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-gold font-sans">The Standard Comparison</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
            Ólivora vs. Ordinary Olive Oils
          </h2>
          <p className="text-cream-100/75 text-sm sm:text-base font-light font-sans">
            Why discerning chefs prefer our single-estate harvest over mass-market brands.
          </p>
        </div>

        {/* Desktop table */}
        <div
          ref={contentRef}
          className={`hidden md:block overflow-hidden rounded-3xl border border-olive-800 bg-olive-950/40 backdrop-blur-sm shadow-2xl transition-all duration-700 delay-150 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-olive-800/80">
                <th className="p-6 text-sm font-bold tracking-wider text-cream-300 uppercase font-sans">Comparison Metric</th>
                <th className="p-6 text-center bg-olive-800/40 relative">
                  <div className="absolute inset-x-0 -top-1 h-2 bg-gold rounded-t-3xl"></div>
                  <span className="font-serif text-lg font-bold tracking-wide text-gold">Ólivora Premium</span>
                </th>
                <th className="p-6 text-sm font-bold tracking-wider text-cream-300/60 uppercase font-sans">Supermarket Brands</th>
                <th className="p-6 text-sm font-bold tracking-wider text-cream-300/60 uppercase font-sans">Bulk Olive Oil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-olive-800/40 text-sm font-sans">
              {rows.map(({ metric, ours, market, bulk, highlight }, i) => (
                <tr
                  key={metric}
                  className={`hover:bg-white/5 transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: inView ? `${280 + i * 80}ms` : '0ms' }}
                >
                  <td className="p-6 font-semibold">{metric}</td>
                  <td className={`p-6 text-center bg-olive-800/25 ${
                    highlight === true   ? 'font-bold text-gold' :
                    highlight === 'italic' ? 'font-serif italic text-gold' :
                    'font-medium text-cream-100'
                  }`}>{ours}</td>
                  <td className="p-6 text-cream-200/60">{market}</td>
                  <td className="p-6 text-cream-200/60">{bulk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className={`md:hidden space-y-6 transition-all duration-700 delay-150 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-olive-800/70 border-2 border-gold rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gold text-olive-950 font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-bl-xl font-sans">Our Blend</div>
            <h3 className="font-serif text-2xl font-bold text-gold mb-4">Ólivora Premium</h3>
            <ul className="space-y-4 text-sm font-sans">
              {[['Source','Puglia (Single Estate)'],['Acidity','< 0.18%'],['Extraction','Cold-pressed < 4 hrs'],['Polyphenols','> 520 mg/kg'],['Taste','Herbaceous & Bold Pepper']].map(([k,v]) => (
                <li key={k} className="flex justify-between border-b border-olive-700/60 pb-2 last:border-0 last:pb-0">
                  <span className="opacity-60">{k}:</span>
                  <span className={`font-semibold text-right ${(k==='Acidity'||k==='Taste') ? 'font-bold text-gold' : ''}`}>{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-olive-950/40 border border-olive-800 rounded-2xl p-6">
            <h3 className="font-serif text-xl font-bold text-cream-200 mb-4 opacity-75">Ordinary Market Brands</h3>
            <ul className="space-y-4 text-xs opacity-75 font-sans">
              {[['Source','Multi-country Blend'],['Acidity','Up to 0.8%'],['Extraction','Chemical Refined'],['Taste','Metallic & Greasy']].map(([k,v]) => (
                <li key={k} className="flex justify-between border-b border-olive-900 pb-2 last:border-0 last:pb-0">
                  <span>{k}:</span><span className="text-right">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <a href="#product" className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-500 text-olive-950 font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl font-sans text-xs tracking-wider uppercase">
            <span>Experience The Difference</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default ComparisonSection;
