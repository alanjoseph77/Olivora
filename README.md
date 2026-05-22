# Ólivora — Premium Olive Oil Store

![Ólivora Landing Page](public/imglanding.png)

![Ólivora Story & Comparison Section](public/olivoraimg.png)

A fully interactive single-product e-commerce storefront for **Ólivora Extra Virgin Olive Oil**, built with React 19, TypeScript, Tailwind CSS v4, and Vite.

## Overview

Ólivora is a high-fidelity product landing page and shopping experience that covers the complete purchase flow — from browsing and product selection through cart management and checkout confirmation.

## Features

- **Product gallery** — switchable image/SVG viewer with animated bottle rendering
- **Size selector** — 100ml / 250ml / 500ml variants with dynamic pricing
- **Cart drawer** — slide-in panel with per-item quantity controls and subtotal
- **Review system** — user-submitted star ratings with a modal form
- **Checkout modal** — order form with a success confirmation screen
- **FAQ accordion** — collapsible questions and answers section
- **Comparison section** — sticky scroll card contrasting Ólivora vs competitors
- **Responsive navbar** — mobile menu + cart badge

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS v4 |
| Build | Vite 8 + Rolldown |
| Icons | Lucide React |
| Linting | ESLint 10 + typescript-eslint |

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── PromoBanner.tsx
│   ├── HeroSection.tsx
│   ├── FeaturedLogos.tsx
│   ├── StorySection.tsx
│   ├── ComparisonSection.tsx
│   ├── ProductSection.tsx
│   ├── FeaturesSection.tsx
│   ├── ReviewsSection.tsx
│   ├── FAQSection.tsx
│   ├── Footer.tsx
│   ├── CartDrawer.tsx
│   ├── ReviewModal.tsx
│   ├── CheckoutModal.tsx
│   ├── SuccessModal.tsx
│   └── BottleSVG.tsx
├── hooks/
├── types.ts
├── App.tsx
└── main.tsx
```

## Getting Started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # TypeScript check + production build
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Page Sections

1. Promo Banner
2. Navbar (sticky, with cart)
3. Hero
4. Featured Press Logos
5. Brand Story (sticky scroll)
6. Comparison Card
7. Product Section (gallery, size picker, cart)
8. Features / Benefits
9. Customer Reviews
10. FAQ
11. Footer
