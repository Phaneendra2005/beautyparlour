import { ExternalLink } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function StudioLocationMap() {
  return (
    <a
      href={BUSINESS.mapsQueryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Latha Beauty Makeover in Google Maps (Get Directions)"
      className="group block w-full rounded-[1.35rem] border border-[#D99AA5]/40 bg-white p-2.5 transition-colors duration-300 hover:border-[#C6A16B] sm:p-3.5"
    >
      <div className="relative overflow-hidden rounded-[0.95rem] border border-[#C6A16B]/45 bg-[#FFF9F6]">
        <svg
          viewBox="0 0 800 470"
          role="img"
          aria-label="Illustrative neighbourhood map highlighting Latha Beauty Makeover along Main Road opposite the Municipal High School in NGO's Colony, Lalitanagar, Nandyala"
          className="block h-auto w-full select-none"
        >
          <defs>
            <linearGradient id="roadGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E1E4" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#FFF9F6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F5E1E4" stopOpacity="0.65" />
            </linearGradient>
            <filter id="pinShadow" x="-30%" y="-20%" width="160%" height="160%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#493B3D" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* Warm Ivory Canvas */}
          <rect width="800" height="470" fill="#FFF9F6" />

          {/* Architectural Neighbourhood Blocks (Illustrative) */}
          <g fill="#F9F1EC" stroke="#C6A16B" strokeOpacity="0.34" strokeWidth="1.1">
            {/* Upper-left residential parcels */}
            <rect x="26" y="24" width="96" height="62" rx="4" />
            <rect x="136" y="24" width="84" height="72" rx="4" />
            <rect x="236" y="24" width="110" height="86" rx="4" />
            <rect x="364" y="24" width="88" height="92" rx="4" />
            <rect x="468" y="24" width="118" height="66" rx="4" />
            <rect x="468" y="102" width="66" height="58" rx="4" />
            <rect x="546" y="102" width="76" height="70" rx="4" />
            <rect x="640" y="140" width="134" height="72" rx="4" />

            {/* Mid-left blocks below avenue */}
            <rect x="26" y="168" width="78" height="68" rx="4" />
            <rect x="26" y="252" width="102" height="82" rx="4" />
            <rect x="26" y="348" width="88" height="88" rx="4" />
            <rect x="122" y="186" width="92" height="58" rx="4" />
            <rect x="144" y="260" width="84" height="74" rx="4" />
            <rect x="130" y="348" width="98" height="88" rx="4" />

            {/* Central blocks surrounding landmark & studio */}
            <rect x="236" y="232" width="104" height="96" rx="4" fill="#F5E1E4" fillOpacity="0.45" />
            <rect x="244" y="344" width="106" height="92" rx="4" />
            <rect x="366" y="314" width="92" height="122" rx="4" />
            <rect x="476" y="302" width="112" height="68" rx="4" />
            <rect x="476" y="384" width="92" height="52" rx="4" />

            {/* Right blocks */}
            <rect x="606" y="346" width="78" height="90" rx="4" />
            <rect x="698" y="362" width="76" height="74" rx="4" />
            <rect x="614" y="228" width="160" height="54" rx="4" />
          </g>

          {/* Subtle Blush Accent Building Footprints */}
          <g fill="#F5E1E4" fillOpacity="0.58" stroke="#D99AA5" strokeOpacity="0.45" strokeWidth="1">
            <rect x="48" y="40" width="52" height="32" rx="3" />
            <rect x="254" y="42" width="72" height="46" rx="3" />
            <rect x="382" y="40" width="54" height="56" rx="3" />
            <rect x="488" y="40" width="74" height="34" rx="3" />
            <rect x="148" y="274" width="60" height="44" rx="3" />
            <rect x="494" y="316" width="72" height="40" rx="3" />
            <rect x="634" y="240" width="112" height="30" rx="3" />
          </g>

          {/* Secondary Connecting Neighbourhood Streets */}
          <g fill="none" stroke="#C6A16B" strokeOpacity="0.45" strokeWidth="5.5" strokeLinecap="round">
            <path d="M 128 0 L 128 470" />
            <path d="M 228 0 L 228 470" />
            <path d="M 356 0 L 356 470" />
            <path d="M 460 0 L 460 470" />
            <path d="M 596 0 L 596 470" />
            <path d="M 0 156 L 228 156" />
            <path d="M 0 340 L 596 340" />
            <path d="M 356 176 L 800 176" />
          </g>
          <g fill="none" stroke="#FFF9F6" strokeWidth="3.5" strokeLinecap="round">
            <path d="M 128 0 L 128 470" />
            <path d="M 228 0 L 228 470" />
            <path d="M 356 0 L 356 470" />
            <path d="M 460 0 L 460 470" />
            <path d="M 596 0 L 596 470" />
            <path d="M 0 156 L 228 156" />
            <path d="M 0 340 L 596 340" />
            <path d="M 356 176 L 800 176" />
          </g>

          {/* Highlighted Main Thoroughfare ("Main Road") */}
          <path
            d="M -20 112 C 180 152, 420 232, 820 330"
            fill="none"
            stroke="#F5E1E4"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M -20 112 C 180 152, 420 232, 820 330"
            fill="none"
            stroke="#C6A16B"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M -20 112 C 180 152, 420 232, 820 330"
            fill="none"
            stroke="#FFF9F6"
            strokeWidth="11.5"
            strokeLinecap="round"
          />
          <path
            d="M -20 112 C 180 152, 420 232, 820 330"
            fill="none"
            stroke="#8B6B47"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeDasharray="6 4"
          />

          {/* Main Road Label Badge along Route */}
          <g transform="translate(178, 153) rotate(13)">
            <rect
              x="-44"
              y="-10"
              width="88"
              height="20"
              rx="10"
              fill="#FFF9F6"
              stroke="#C6A16B"
              strokeWidth="1"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#493B3D"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
              letterSpacing="0.06em"
            >
              Main Road
            </text>
          </g>

          {/* Subtle Area Labels (from verified address) */}
          <text
            x="92"
            y="418"
            fill="#8B6B47"
            fillOpacity="0.72"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="0.22em"
          >
            NGO&apos;S COLONY
          </text>
          <text
            x="530"
            y="62"
            fill="#8B6B47"
            fillOpacity="0.72"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="0.22em"
          >
            LALITANAGAR
          </text>

          {/* Landmark Opposite Studio: Municipal High School */}
          <g transform="translate(288, 282)">
            <circle cx="0" cy="0" r="8" fill="#F5E1E4" stroke="#C6A16B" strokeWidth="1" />
            <circle cx="0" cy="0" r="3.5" fill="#493B3D" />
            <text
              x="0"
              y="22"
              textAnchor="middle"
              fill="#493B3D"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Cormorant Garamond, Georgia, serif"
            >
              Municipal High School
            </text>
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fill="#8B6B47"
              fontSize="8.5"
              fontFamily="DM Sans, sans-serif"
            >
              Opposite Landmark
            </text>
          </g>

          {/* Compass Rose (Top Right) */}
          <g transform="translate(724, 72)" aria-hidden="true">
            <circle cx="0" cy="0" r="30" fill="#FFF9F6" fillOpacity="0.88" stroke="#C6A16B" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="0" cy="0" r="24" fill="none" stroke="#C6A16B" strokeOpacity="0.25" strokeWidth="0.8" />
            <text
              x="0"
              y="-34"
              textAnchor="middle"
              fill="#8B6B47"
              fontSize="10"
              fontWeight="700"
              fontFamily="Cormorant Garamond, Georgia, serif"
            >
              N
            </text>
            {/* Minor points */}
            <polygon points="0,-16 3,-3 16,0 3,3 0,16 -3,3 -16,0 -3,-3" fill="#D99AA5" fillOpacity="0.55" transform="rotate(45)" />
            {/* Major North/South/East/West star */}
            <polygon points="0,-21 4,-4 21,0 4,4 0,21 -4,4 -21,0 -4,-4" fill="#C6A16B" />
            <polygon points="0,-21 0,0 4,-4" fill="#8B6B47" />
            <circle cx="0" cy="0" r="2.5" fill="#FFF9F6" stroke="#493B3D" strokeWidth="0.8" />
          </g>

          {/* Prominent Parlour Location Pin + Label */}
          <g transform="translate(418, 206)">
            {/* Subtle halo rings */}
            <circle cx="0" cy="0" r="28" fill="#D99AA5" fillOpacity="0.2" />
            <circle cx="0" cy="0" r="18" fill="#F5E1E4" fillOpacity="0.7" stroke="#C6A16B" strokeWidth="1" strokeDasharray="3 2" />

            {/* Drop Pin */}
            <g transform="translate(0, -10)" filter="url(#pinShadow)">
              <path
                d="M 0 -22 C -11 -22, -19 -13, -19 -3 C -19 9, 0 24, 0 24 C 0 24, 19 9, 19 -3 C 19 -13, 11 -22, 0 -22 Z"
                fill="#D99AA5"
                stroke="#493B3D"
                strokeWidth="1.6"
              />
              <circle cx="0" cy="-4" r="6.5" fill="#FFF9F6" stroke="#C6A16B" strokeWidth="1.2" />
              <circle cx="0" cy="-4" r="2.4" fill="#493B3D" />
            </g>

            {/* Studio Label Card */}
            <g transform="translate(28, -22)">
              <rect
                x="0"
                y="-15"
                width="220"
                height="46"
                rx="10"
                fill="#FFFFFF"
                fillOpacity="0.96"
                stroke="#C6A16B"
                strokeOpacity="0.65"
                strokeWidth="1.1"
              />
              <text
                x="14"
                y="4"
                fill="#493B3D"
                fontSize="16"
                fontWeight="700"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                Latha Beauty Makeover
              </text>
              <text
                x="14"
                y="20"
                fill="#8B6B47"
                fontSize="9.5"
                fontWeight="500"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="0.06em"
              >
                Nandyala, Andhra Pradesh
              </text>
            </g>
          </g>
        </svg>

        {/* Bottom Interactive Cue Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C6A16B]/30 bg-white/90 px-4 py-2.5 text-[11px] text-[#493B3D]/75">
          <span>
            Illustrative neighbourhood guide · 15.4686612° N, 78.4865832° E
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#8B6B47] transition-colors group-hover:text-[#493B3D]">
            <span>Open Exact Location in Google Maps</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}
