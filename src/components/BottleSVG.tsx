import React from 'react';

interface BottleSVGProps {
  className?: string;
}

const BottleSVG: React.FC<BottleSVGProps> = ({ className = 'w-full h-full' }) => {
  return (
    <svg
      className={`${className} drop-shadow-[0_25px_25px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.03]`}
      viewBox="0 0 400 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="200" cy="80" rx="20" ry="10" fill="#0f1f15" />
      <path
        d="M175 80C175 80 170 120 150 150C130 180 130 220 130 260V420C130 450 150 470 200 470C250 470 270 450 270 420V260C270 220 270 180 250 150C230 120 225 80 225 80H175Z"
        fill="url(#bottleGlassGradientReact)"
        stroke="#223a2b"
        strokeWidth="2"
      />
      <path
        d="M135 260V415C135 440 155 460 200 460C245 460 265 440 265 415V260C265 220 265 185 246 155C227 125 221 85 221 85H179C179 85 173 125 154 155C135 185 135 220 135 260Z"
        fill="url(#innerOliveLiquidReact)"
        opacity="0.85"
      />
      <path d="M142 260V400C142 420 150 440 170 445" stroke="#ffffff" strokeDasharray="1 1" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
      <path d="M138 270V390" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.15" />
      <path d="M262 270V390" stroke="#000000" strokeWidth="3" strokeLinecap="round" opacity="0.4" />

      <rect x="150" y="220" width="100" height="150" rx="8" fill="url(#labelGoldGradientReact)" stroke="#8c731e" strokeWidth="1" />
      <rect x="154" y="224" width="92" height="142" rx="6" fill="#fdfcf7" stroke="#bfa34a" strokeWidth="1" />
      <text x="200" y="252" fill="#1b3222" fontFamily="'Playfair Display', serif" fontWeight="bold" fontSize="12" textAnchor="middle" letterSpacing="1">PREMIUM</text>
      <text x="200" y="285" fill="#1b3222" fontFamily="'Playfair Display', serif" fontWeight="bold" fontSize="24" textAnchor="middle" letterSpacing="0.5">Ólivora</text>
      <line x1="165" y1="298" x2="235" y2="298" stroke="#bfa34a" strokeWidth="1" />
      <circle cx="200" cy="318" r="8" fill="#507953" />
      <path d="M196 312C192 306 195 298 202 302" stroke="#507953" strokeWidth="1" strokeLinecap="round" />
      <text x="200" y="348" fill="#507953" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight={600} fontSize="8" textAnchor="middle" letterSpacing="1">EXTRA VIRGIN</text>
      <text x="200" y="358" fill="#1b3222" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight={400} fontSize="7" textAnchor="middle" letterSpacing="0.5">COLD PRESSED • 100ml</text>

      <path d="M173 40C173 40 173 55 178 78H222C227 55 227 40 227 40H173Z" fill="url(#corkWoodGradientReact)" />
      <rect x="171" y="66" width="58" height="15" rx="2" fill="url(#labelGoldGradientReact)" stroke="#8c731e" strokeWidth="1" />
      <line x1="171" y1="74" x2="229" y2="74" stroke="#8c731e" strokeWidth="0.5" />

      <defs>
        <linearGradient id="bottleGlassGradientReact" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#14261a" />
          <stop offset="20%" stopColor="#2a4d36" />
          <stop offset="50%" stopColor="#1d3525" />
          <stop offset="80%" stopColor="#2a4d36" />
          <stop offset="100%" stopColor="#14261a" />
        </linearGradient>
        <linearGradient id="innerOliveLiquidReact" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3c5722" />
          <stop offset="35%" stopColor="#739e3d" />
          <stop offset="50%" stopColor="#91be4f" />
          <stop offset="65%" stopColor="#739e3d" />
          <stop offset="100%" stopColor="#2e4419" />
        </linearGradient>
        <linearGradient id="labelGoldGradientReact" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8d48a" />
          <stop offset="50%" stopColor="#b89535" />
          <stop offset="100%" stopColor="#8e6b18" />
        </linearGradient>
        <linearGradient id="corkWoodGradientReact" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#543d2b" />
          <stop offset="50%" stopColor="#8a694e" />
          <stop offset="100%" stopColor="#3d2a1d" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default BottleSVG;
