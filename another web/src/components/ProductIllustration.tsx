import React from 'react';
import { UselessProduct } from '../data/products';

interface Props {
  type: UselessProduct['visualType'];
  className?: string;
}

export const ProductIllustration: React.FC<Props> = ({ type, className = 'w-full h-full' }) => {
  switch (type) {
    case 'bottle':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          <defs>
            <linearGradient id="glassGrad" x1="60" y1="30" x2="180" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
              <stop offset="50%" stopColor="#B4F000" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <circle cx="120" cy="128" r="76" stroke="#B4F000" strokeOpacity="0.16" strokeDasharray="3 5" />
          {/* Cork */}
          <rect x="104" y="28" width="32" height="22" rx="4" fill="#D4A373" fillOpacity="0.85" />
          <rect x="102" y="46" width="36" height="6" rx="2" fill="#B4F000" />
          {/* Bottle Neck & Body */}
          <path
            d="M104 52H136V82L166 112V194C166 203.941 157.941 212 148 212H92C82.0589 212 74 203.941 74 194V112L104 82V52Z"
            fill="url(#glassGrad)"
            stroke="#E4E4E7"
            strokeOpacity="0.5"
            strokeWidth="1.75"
          />
          {/* Flatline acoustic wave inside bottle */}
          <line x1="88" y1="152" x2="152" y2="152" stroke="#B4F000" strokeWidth="2" strokeLinecap="round" />
          <circle cx="120" cy="152" r="3" fill="#B4F000" />
          <text x="120" y="138" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            0.000 dB
          </text>
          <text x="120" y="176" textAnchor="middle" fill="#F5F5F0" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="2">
            SILENCE
          </text>
          {/* Specular highlight */}
          <path d="M84 118V190" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'umbrella':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          {/* Dotted conceptual canopy */}
          <path
            d="M42 114C42 68 77 36 120 36C163 36 198 68 198 114"
            stroke="#B4F000"
            strokeWidth="1.75"
            strokeDasharray="5 5"
          />
          <path
            d="M42 114C62 104 80 104 94 114C108 104 132 104 146 114C160 104 178 104 198 114"
            stroke="#B4F000"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeDasharray="3 4"
          />
          {/* Raindrops passing straight through */}
          <line x1="80" y1="54" x2="80" y2="148" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 8" />
          <line x1="158" y1="62" x2="158" y2="164" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 8" />
          <line x1="100" y1="92" x2="100" y2="178" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 7" />
          {/* Solid Titanium Shaft & Handle */}
          <line x1="120" y1="30" x2="120" y2="184" stroke="#E4E4E7" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M120 184C120 198 138 198 138 184"
            stroke="#B4F000"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <text x="120" y="218" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            CANOPY: 0.00 GRAMS
          </text>
        </svg>
      );

    case 'air':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          <defs>
            <linearGradient id="canGrad" x1="85" y1="60" x2="155" y2="205" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="50%" stopColor="#52525B" />
              <stop offset="100%" stopColor="#18181B" />
            </linearGradient>
          </defs>
          {/* Floating air molecules */}
          <circle cx="72" cy="70" r="3" fill="#B4F000" fillOpacity="0.6" />
          <circle cx="172" cy="84" r="4" fill="#B4F000" fillOpacity="0.4" />
          <circle cx="164" cy="52" r="2" fill="#F5F5F0" fillOpacity="0.5" />
          {/* Nozzle */}
          <rect x="112" y="40" width="16" height="16" rx="2" fill="#B4F000" />
          <path d="M100 56H140L148 74H92L100 56Z" fill="#A1A1AA" />
          {/* Cylinder */}
          <rect x="86" y="74" width="68" height="128" rx="10" fill="url(#canGrad)" stroke="#71717A" strokeWidth="1.5" />
          <rect x="86" y="108" width="68" height="44" fill="#09090B" fillOpacity="0.8" />
          <text x="120" y="127" textAnchor="middle" fill="#B4F000" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
            N₂ 78% · O₂ 21%
          </text>
          <text x="120" y="142" textAnchor="middle" fill="#D4D4D8" fontSize="7.5" fontFamily="JetBrains Mono">
            AMBIENT RESERVE
          </text>
        </svg>
      );

    case 'notebook':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          {/* Missing dashed back pages */}
          <rect x="74" y="44" width="108" height="152" rx="6" stroke="#52525B" strokeDasharray="4 4" />
          {/* Front partial cover */}
          <rect x="60" y="38" width="108" height="152" rx="6" fill="#18181B" stroke="#E4E4E7" strokeOpacity="0.5" strokeWidth="1.5" />
          {/* Spine */}
          <rect x="60" y="38" width="14" height="152" rx="3" fill="#B4F000" />
          {/* Half-written text */}
          <line x1="88" y1="68" x2="148" y2="68" stroke="#F5F5F0" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="88" y1="84" x2="132" y2="84" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" />
          <line x1="88" y1="100" x2="108" y2="100" stroke="#A1A1AA" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 4" />
          <text x="120" y="160" textAnchor="middle" fill="#71717A" fontSize="8" fontFamily="JetBrains Mono">
            PG 47 / 200*
          </text>
          <text x="120" y="172" textAnchor="middle" fill="#B4F000" fontSize="7" fontFamily="JetBrains Mono">
            (*REST CONCEPTUAL)
          </text>
        </svg>
      );

    case 'flashlight':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          {/* Solar rays hitting body */}
          <circle cx="176" cy="58" r="18" fill="#B4F000" fillOpacity="0.22" stroke="#B4F000" strokeWidth="1.5" />
          <path d="M150 76L134 92" stroke="#B4F000" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Flashlight chassis */}
          <g transform="rotate(-35 120 128)">
            <rect x="66" y="106" width="90" height="32" rx="6" fill="#27272A" stroke="#A1A1AA" strokeWidth="1.5" />
            <path d="M156 98L182 92V152L156 146V98Z" fill="#3F3F46" stroke="#E4E4E7" strokeWidth="1.5" />
            {/* Solar strip on handle */}
            <rect x="82" y="114" width="46" height="16" rx="2" fill="#09090B" stroke="#B4F000" strokeWidth="1" />
            <line x1="97" y1="114" x2="97" y2="130" stroke="#B4F000" strokeOpacity="0.4" />
            <line x1="112" y1="114" x2="112" y2="130" stroke="#B4F000" strokeOpacity="0.4" />
          </g>
          <text x="120" y="212" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            0 mAh · NOON ONLY
          </text>
        </svg>
      );

    case 'sponge':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          {/* Water droplets bouncing off */}
          <circle cx="88" cy="70" r="6" fill="#60A5FA" fillOpacity="0.7" />
          <circle cx="152" cy="64" r="5" fill="#60A5FA" fillOpacity="0.6" />
          <circle cx="120" cy="54" r="7" fill="#60A5FA" fillOpacity="0.8" />
          {/* Sponge block */}
          <rect x="62" y="96" width="116" height="68" rx="14" fill="#B4F000" fillOpacity="0.88" stroke="#F5F5F0" strokeWidth="1.5" />
          <circle cx="92" cy="122" r="5" fill="#09090B" fillOpacity="0.25" />
          <circle cx="124" cy="116" r="4" fill="#09090B" fillOpacity="0.25" />
          <circle cx="148" cy="134" r="6" fill="#09090B" fillOpacity="0.25" />
          <circle cx="106" cy="144" r="4" fill="#09090B" fillOpacity="0.25" />
          {/* Repelled puddle underneath */}
          <path d="M54 176H186" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6" />
          <text x="120" y="206" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            ABSORPTION: 0.00%
          </text>
        </svg>
      );

    case 'screen':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          <rect x="76" y="34" width="88" height="168" rx="16" fill="#18181B" stroke="#E4E4E7" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="98" y="44" width="44" height="5" rx="2.5" fill="#3F3F46" />
          {/* Artisan crack lines */}
          <path
            d="M158 54L126 94L142 122L96 154L80 186"
            stroke="#B4F000"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M126 94L92 86" stroke="#F5F5F0" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M126 94L154 106" stroke="#F5F5F0" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M142 122L160 144" stroke="#B4F000" strokeOpacity="0.7" strokeWidth="1.2" />
          <text x="120" y="220" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            SWISS PRE-CRACKED 9H
          </text>
        </svg>
      );

    case 'espresso':
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none">
          {/* Velvet Box */}
          <rect x="64" y="64" width="112" height="112" rx="14" fill="#18181B" stroke="#B4F000" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="78" y="78" width="84" height="84" rx="10" fill="#09090B" stroke="#3F3F46" />
          {/* Single tiny bean */}
          <ellipse cx="120" cy="120" rx="11" ry="15" transform="rotate(-18 120 120)" fill="#78350F" stroke="#D97706" strokeWidth="1.2" />
          <path d="M116 108C121 116 119 124 124 132" stroke="#271204" strokeWidth="1.8" strokeLinecap="round" />
          <text x="120" y="202" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
            1 BEAN · 0.00mg CAFFEINE
          </text>
        </svg>
      );
  }
};
