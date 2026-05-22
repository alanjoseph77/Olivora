import React from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartItemCount: number;
  setCartOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

const NAVBAR_HEIGHT = 80; // px — matches h-20 (5rem)

// Easing: easeInOutCubic — starts slow, speeds up, slows down at end
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(targetY: number, duration = 900) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function step(now: number) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function scrollToSection(href: string) {
  if (href === '#') { smoothScrollTo(0); return; }
  const target = document.querySelector(href);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
  smoothScrollTo(top);
}

const navLinks = [
  { href: '#tradition',  label: 'Our Story'              },
  { href: '#comparison', label: 'The Olivora Difference' },
  { href: '#product',    label: 'Shop'                   },
  { href: '#reviews',    label: 'Reviews'                },
  { href: '#faq',        label: 'FAQ'                    },
];

const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  setCartOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  const handleMobileClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    // slight delay so the menu closes before scroll starts
    setTimeout(() => scrollToSection(href), 120);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-olive-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleClick(e, '#')}
          className="flex items-center space-x-2 group"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg
              className="w-7 h-7 text-olive-800 transform group-hover:rotate-12 transition-transform duration-300"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L12 12V3z" fill="currentColor" opacity={0.15} />
              <path d="M12 3a9 9 0 0 0 0 18c2.3 0 4.4-.87 6-2.3L12 12V3z" fill="currentColor" opacity={0.3} />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-olive-800">Ólivora</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-semibold tracking-wide text-olive-800/85">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="relative hover:text-olive-500 transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-olive-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-olive-800 hover:text-olive-500 transition-colors focus:outline-none"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-olive-500 text-cream-50 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>

          <a
            href="#product"
            onClick={(e) => handleClick(e, '#product')}
            className="hidden sm:inline-block bg-olive-800 hover:bg-olive-700 text-cream-50 font-semibold px-5 py-2.5 rounded-full text-xs tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            Order Now
          </a>

          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2 text-olive-800 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu — smooth slide down */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-cream-50 border-b border-olive-100 px-6 py-6 flex flex-col space-y-4">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleMobileClick(e, href)}
              className="text-lg font-serif font-semibold text-olive-800 py-1 hover:text-olive-500 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <hr className="border-olive-100" />
          <div className="pt-2">
            <a
              href="#product"
              onClick={(e) => handleMobileClick(e, '#product')}
              className="w-full text-center block bg-olive-800 text-cream-50 font-semibold py-3 rounded-full text-sm uppercase tracking-wider hover:bg-olive-700 transition-colors duration-200"
            >
              Order Premium Blend
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
