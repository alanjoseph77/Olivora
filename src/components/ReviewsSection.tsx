import React from 'react';
import { Star, PenTool } from 'lucide-react';
import type { Review } from '../types';
import { useInView } from '../hooks/useInView';

interface ReviewsSectionProps {
  reviews: Review[];
  setReviewModalOpen: (open: boolean) => void;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, setReviewModalOpen }) => {
  const { ref, inView } = useInView({ threshold: 0.06 });

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-cream-100 scroll-mt-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-end justify-between mb-12 ${inView ? 'anim-fade-up' : 'opacity-0'}`}>
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-olive-600 font-sans">Pure Love from Pure Chefs</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-olive-800 tracking-tight">
              Client Satisfaction Ratings
            </h2>
          </div>
          <button
            onClick={() => setReviewModalOpen(true)}
            className="mt-6 md:mt-0 inline-flex items-center space-x-2 border-2 border-olive-800 text-olive-800 hover:bg-olive-800 hover:text-cream-50 font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all duration-300 font-sans"
          >
            <PenTool className="w-4 h-4" />
            <span>Leave a Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.id}
              className={`bg-cream-50 p-8 rounded-3xl border border-olive-100 shadow-sm space-y-4 font-sans hover:-translate-y-1 transition-transform duration-300 ${inView ? 'anim-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: inView ? `${150 + i * 120}ms` : undefined }}
            >
              <div className="flex justify-between items-center">
                <div className="flex text-gold">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < review.stars ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="text-xs text-olive-800/50">{review.date}</span>
              </div>
              <p className="text-olive-900/80 text-sm font-light leading-relaxed italic">
                "{review.comment}"
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-olive-200 flex items-center justify-center font-bold text-olive-800 text-sm">
                  {review.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-olive-800">{review.name}</h4>
                  <p className="text-[10px] text-olive-800/60 uppercase font-semibold">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
