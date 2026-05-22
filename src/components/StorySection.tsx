import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Leaf } from 'lucide-react';

const StorySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(1);

  // Intersection observer — reveal animations
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll — slight scale-down as comparison card slides over
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.5)));
      setScale(1 - progress * 0.04);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{ transform: `scale(${scale})`, transformOrigin: 'center top', willChange: 'transform' }}
    >
      <section id="tradition" className="py-20 lg:py-28 bg-cream-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Image mosaic — slides in from left */}
            <div className={`lg:col-span-6 relative ${inView ? 'anim-fade-right' : 'opacity-0'}`}>
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-4 transform translate-y-10">
                  <img
                    src="/olives.png"
                    alt="Fresh Italian Olives"
                    className="w-full h-32 sm:h-44 object-cover rounded-2xl shadow-lg border-2 border-cream-50 hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="col-span-8 relative">
                  <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full border border-olive-200/60 flex items-center justify-center animate-spin-slow">
                    <span className="text-[9px] font-bold tracking-widest text-olive-600/70 uppercase">PREMIUM • FRESH</span>
                  </div>
                  <img
                    src="/pouring.png"
                    alt="Pouring Premium Olive Oil"
                    className="w-full h-64 sm:h-96 object-cover rounded-3xl shadow-xl border-4 border-cream-50 hover:scale-[1.02] transition-transform duration-300 relative z-10"
                  />
                </div>
              </div>
              <div className="absolute -right-4 bottom-4 w-1/3 z-20">
                <img
                  src="/bread.png"
                  alt="Artisanal Bread dipping"
                  className="w-full h-24 sm:h-36 object-cover rounded-2xl shadow-xl border-2 border-cream-50 hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Text — slides in from right */}
            <div className={`lg:col-span-6 space-y-6 lg:pl-6 ${inView ? 'anim-fade-left anim-d-200' : 'opacity-0'}`}>
              <div className="inline-flex items-center space-x-2">
                <span className="h-px w-8 bg-olive-500"></span>
                <span className="text-xs font-semibold uppercase tracking-widest text-olive-600">The Heritage</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-olive-800 tracking-tight leading-tight">
                A Tradition of <span className="font-serif italic font-light">Excellence</span>
              </h2>
              <p className="text-olive-900/80 leading-relaxed font-light text-base sm:text-lg">
                Our olive groves span beautiful, sun-drenched hillsides in rural Puglia. Every harvest is handled exclusively by our family partners, ensuring that our legacy of rich flavor and supreme acidity controls are preserved from root to bottle.
              </p>
              <p className="text-olive-900/80 leading-relaxed font-light text-base">
                By avoiding chemical refining and using solely mechanical cold-pressing processes under strict low temperatures, we lock in crucial polyphenols and antioxidants. The result is a vibrant, golden-green olive oil with an exquisite herbaceous punch and peppery finish.
              </p>

              <div className={`grid grid-cols-2 gap-6 pt-6 border-t border-olive-200 ${inView ? 'anim-fade-up anim-d-400' : 'opacity-0'}`}>
                {[
                  { Icon: ShieldCheck, title: 'Certified Purity', body: 'Strictly pure virgin oil, no fillers.' },
                  { Icon: Leaf,        title: 'Carbon Conscious', body: 'Sustainably cultivated groves.'        },
                ].map(({ Icon, title, body }) => (
                  <div key={title} className="flex items-start space-x-3">
                    <div className="p-2 bg-olive-100 rounded-lg text-olive-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-olive-800">{title}</h4>
                      <p className="text-xs text-olive-800/70 font-light mt-0.5 font-sans">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default StorySection;
