import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface FAQSectionProps {
  activeFaq: number | null;
  toggleFaq: (idx: number) => void;
}

const faqs = [
  {
    id: 1,
    question: 'What makes Olivora different from general supermarket oils?',
    answer: 'Supermarket oils are typically blended products that cross borders, mix olive varieties, and utilize high-heat processes that strip nutritional qualities. Ólivora is harvested and single-estate cold-pressed in Puglia, Italy, featuring certified low acidity < 0.18% and high antioxidants.',
  },
  {
    id: 2,
    question: 'Does acidity level determine quality?',
    answer: 'Absolutely. Low free acidity represents the health and care of the olives at harvest. Industry standard extra virgin permits up to 0.8% acidity. Our meticulous processes yield a premium acidity level of less than 0.18%, guaranteeing an extremely high antioxidant density.',
  },
  {
    id: 3,
    question: 'How should I store my premium olive oil?',
    answer: 'Keep it in a cool, dark location away from direct sunlight, stove heat, or hot machinery. Ensure the custom premium cork is tightly seated after every use to prevent excessive oxygen absorption, keeping flavor elements fresh.',
  },
  {
    id: 4,
    question: 'Is this olive oil high heat cooking safe?',
    answer: 'While extra virgin olive oil can tolerate cooking up to 400°F (200°C), premium oils are best utilized raw, cold, or added at the very end of cooking. This preserves the delicate taste, herbaceous fragrances, and maximum vitamin content.',
  },
];

const FAQSection: React.FC<FAQSectionProps> = ({ activeFaq, toggleFaq }) => {
  const { ref, inView } = useInView({ threshold: 0.06 });

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream-50 border-t border-olive-100 scroll-mt-20" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center max-w-2xl mx-auto mb-16 space-y-3 ${inView ? 'anim-fade-up' : 'opacity-0'}`}>
          <span className="text-xs font-bold uppercase tracking-widest text-olive-600 font-sans">Inquiries Answered</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-olive-800 tracking-tight">
            Frequently Ask Questions
          </h2>
          <p className="text-olive-900/70 text-sm sm:text-base font-light font-sans">
            Learn more about our milling processes, acidity certifications, and proper olive oil care.
          </p>
        </div>

        <div className="space-y-4 font-sans">
          {faqs.map(({ id, question, answer }, i) => (
            <div
              key={id}
              className={`bg-cream-100 rounded-2xl p-6 border border-olive-100 transition-all duration-300 ${inView ? 'anim-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: inView ? `${150 + i * 100}ms` : undefined }}
            >
              <button onClick={() => toggleFaq(id)} className="w-full flex justify-between items-center text-left focus:outline-none group">
                <span className="font-serif font-bold text-base sm:text-lg text-olive-800 group-hover:text-olive-600 transition-colors">{question}</span>
                <div className="p-1 bg-white/60 rounded-full text-olive-800 shrink-0 ml-4">
                  <ChevronDown className={`w-5 h-5 transform transition-transform duration-300 ${activeFaq === id ? 'rotate-180' : ''}`} />
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-400 ease-in-out ${activeFaq === id ? 'max-h-48 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-sm sm:text-base text-olive-800/80 leading-relaxed font-light">
                  {answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
