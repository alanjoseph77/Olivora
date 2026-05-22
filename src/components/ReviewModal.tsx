import React from 'react';
import { X, Star } from 'lucide-react';

interface ReviewModalProps {
  reviewModalOpen: boolean;
  setReviewModalOpen: (open: boolean) => void;
  formStars: number;
  setFormStars: (stars: number) => void;
  formName: string;
  setFormName: (name: string) => void;
  formRole: string;
  setFormRole: (role: string) => void;
  formComment: string;
  setFormComment: (comment: string) => void;
  handleReviewSubmit: (e: React.FormEvent) => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({
  reviewModalOpen,
  setReviewModalOpen,
  formStars,
  setFormStars,
  formName,
  setFormName,
  formRole,
  setFormRole,
  formComment,
  setFormComment,
  handleReviewSubmit,
}) => {
  if (!reviewModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-olive-950/45 backdrop-blur-sm" onClick={() => setReviewModalOpen(false)} />
      <div className="bg-cream-50 border border-olive-100 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative z-10 shadow-2xl space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-2xl font-bold text-olive-800">Leave Your Review</h3>
          <button onClick={() => setReviewModalOpen(false)} className="p-1 text-olive-800 hover:text-olive-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleReviewSubmit} className="space-y-4 font-sans">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-olive-800 mb-2">Select Your Rating:</label>
            <div className="flex space-x-2">
              {Array.from({ length: 5 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormStars(idx + 1)}
                  className="hover:scale-110 transition-transform"
                >
                  <Star className={`w-8 h-8 ${idx < formStars ? 'fill-current text-gold' : 'text-olive-200'}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-olive-800 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="E.g. Elena R."
                className="w-full bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-olive-500 text-olive-800 font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-olive-800 mb-1">Your Role / Bio</label>
              <input
                type="text"
                value={formRole}
                onChange={(e) => setFormRole(e.target.value)}
                placeholder="E.g. Food Lover / Pastry Chef"
                className="w-full bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-olive-500 text-olive-800 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-olive-800 mb-1">Review Comments</label>
            <textarea
              required
              rows={4}
              value={formComment}
              onChange={(e) => setFormComment(e.target.value)}
              placeholder="Share your experience tasting our limited harvest blend..."
              className="w-full bg-cream-100 border border-olive-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-olive-500 text-olive-800 font-medium"
            />
          </div>

          <button type="submit" className="w-full bg-olive-800 hover:bg-olive-700 text-cream-50 font-bold rounded-xl py-3.5 uppercase tracking-wider text-xs transition-all duration-300 shadow-xl">
            Submit Taste Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
