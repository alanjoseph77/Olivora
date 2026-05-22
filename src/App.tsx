import React, { useState } from 'react';
import type { CartItem, Review, GalleryImage } from './types';

import PromoBanner from './components/PromoBanner';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedLogos from './components/FeaturedLogos';
import StorySection from './components/StorySection';
import ComparisonSection from './components/ComparisonSection';
import ProductSection from './components/ProductSection';
import FeaturesSection from './components/FeaturesSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ReviewModal from './components/ReviewModal';
import CheckoutModal from './components/CheckoutModal';
import SuccessModal from './components/SuccessModal';

const galleryImages: GalleryImage[] = [
  { type: 'url', value: '/pouring.png' },
  { type: 'url', value: '/bread.png' },
  { type: 'url', value: '/olives.png' },
  { type: 'svg', value: 'bottle-render' },
];

const initialReviews: Review[] = [
  {
    id: 1,
    name: 'Marco Heindl',
    role: 'Michelin-star Chef',
    comment: "The peppery kick at the finish is proof of genuine high polyphenol counts! I've stopped buying all major grocery brand olive oils. Ólivora is on another tier.",
    stars: 5,
    date: 'Oct 12, 2025',
  },
  {
    id: 2,
    name: 'Elena Sanguinelli',
    role: 'Tasting Enthusiast',
    comment: 'Simply dipping a rustic warm crust of Italian bread into this liquid gold is an experience itself. Pure, clean, fresh, and profoundly delicious!',
    stars: 5,
    date: 'Nov 04, 2025',
  },
  {
    id: 3,
    name: 'Jonathan Larsson',
    role: 'Food Stylist',
    comment: 'Remarkable bottle aesthetics and incredibly well packaged. The custom pourer on top makes managing small drizzles very easy. Essential kitchen addition.',
    stars: 5,
    date: 'Dec 18, 2025',
  },
];

export default function App() {
  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(1);

  // Product
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [selectedPrice, setSelectedPrice] = useState(24.9);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // UI toggles
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeAccordions, setActiveAccordions] = useState<{ [key: string]: boolean }>({
    desc: false,
    ingr: false,
    use: false,
  });

  // Reviews
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [formStars, setFormStars] = useState(5);
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formComment, setFormComment] = useState('');

  // Checkout
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Derived
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Handlers
  const handleSizeSelection = (size: string, price: number) => {
    setSelectedSize(size);
    setSelectedPrice(price);
  };

  const handleLocalQtyAdjust = (amount: number) => {
    setLocalQuantity(prev => Math.max(1, prev + amount));
  };

  const addProductToCart = () => {
    const isSvg = galleryImages[currentImageIndex].type === 'svg';
    const itemImg = isSvg
      ? '/pouring.png'
      : galleryImages[currentImageIndex].value;

    setCart(prevCart => {
      const matchIndex = prevCart.findIndex(item => item.size === selectedSize);
      if (matchIndex > -1) {
        const nextCart = [...prevCart];
        nextCart[matchIndex].qty += localQuantity;
        return nextCart;
      }
      return [
        ...prevCart,
        { name: 'Ólivora Extra Virgin Oil', size: selectedSize, price: selectedPrice, qty: localQuantity, img: itemImg, isCustomSvg: isSvg },
      ];
    });

    setLocalQuantity(1);
    setCartOpen(true);
  };

  const updateCartQty = (index: number, amount: number) => {
    setCart(prevCart =>
      prevCart
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + amount } : item))
        .filter(item => item.qty > 0)
    );
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordions(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleFaq = (idx: number) => {
    setActiveFaq(prev => (prev === idx ? null : idx));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) return;

    const newReview: Review = {
      id: Date.now(),
      name: formName,
      role: formRole.trim() || 'Verified Purchaser',
      comment: formComment,
      stars: formStars,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    };

    setReviews(prev => [newReview, ...prev]);
    setFormName('');
    setFormRole('');
    setFormComment('');
    setFormStars(5);
    setReviewModalOpen(false);
  };

  const executeCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutModalOpen(false);
    setSuccessModalOpen(true);
    setCart([]);
  };

  return (
    <div className="bg-cream-50 text-olive-900 font-sans antialiased selection:bg-olive-200 selection:text-olive-900 min-h-screen">
      <PromoBanner />

      <Navbar
        cartItemCount={cartItemCount}
        setCartOpen={setCartOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <HeroSection />
      <FeaturedLogos />

      {/* Sticky story + comparison card slides over it */}
      <div className="relative">
        <div className="sticky top-20 z-0">
          <StorySection />
        </div>
        <div className="relative z-10">
          <ComparisonSection />
        </div>
      </div>

      <ProductSection
        selectedSize={selectedSize}
        selectedPrice={selectedPrice}
        handleSizeSelection={handleSizeSelection}
        currentImageIndex={currentImageIndex}
        setCurrentImageIndex={setCurrentImageIndex}
        localQuantity={localQuantity}
        handleLocalQtyAdjust={handleLocalQtyAdjust}
        addProductToCart={addProductToCart}
        activeAccordions={activeAccordions}
        toggleAccordion={toggleAccordion}
        galleryImages={galleryImages}
      />

      <FeaturesSection />

      <ReviewsSection reviews={reviews} setReviewModalOpen={setReviewModalOpen} />

      <FAQSection activeFaq={activeFaq} toggleFaq={toggleFaq} />

      <Footer />

      <CartDrawer
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        cart={cart}
        updateCartQty={updateCartQty}
        subtotal={subtotal}
        setCheckoutModalOpen={setCheckoutModalOpen}
      />

      <ReviewModal
        reviewModalOpen={reviewModalOpen}
        setReviewModalOpen={setReviewModalOpen}
        formStars={formStars}
        setFormStars={setFormStars}
        formName={formName}
        setFormName={setFormName}
        formRole={formRole}
        setFormRole={setFormRole}
        formComment={formComment}
        setFormComment={setFormComment}
        handleReviewSubmit={handleReviewSubmit}
      />

      <CheckoutModal
        checkoutModalOpen={checkoutModalOpen}
        setCheckoutModalOpen={setCheckoutModalOpen}
        subtotal={subtotal}
        executeCheckout={executeCheckout}
      />

      <SuccessModal
        successModalOpen={successModalOpen}
        setSuccessModalOpen={setSuccessModalOpen}
      />
    </div>
  );
}
