import React, { useState } from 'react';

interface ConceptMotifProps {
  conceptId: string;
  accentHex: string;
  variant?: 'hero' | 'story' | 'plate';
  className?: string;
  interactive?: boolean;
}

/**
 * Procedural, geometric SVG motifs per concept (Section 7).
 * Strictly restrained, non-religious geometric lines at 8-15% opacity in backgrounds
 * or crisp architectural linework inside archival plates.
 */
export const ConceptMotif: React.FC<ConceptMotifProps> = ({
  conceptId,
  accentHex,
  variant = 'hero',
  className = '',
  interactive = false,
}) => {
  // Maya's motif intentionally resolves overlapping shapes into a single form on tap
  const [mayaResolved, setMayaResolved] = useState(false);

  const opacityClass =
    variant === 'plate'
      ? 'opacity-90'
      : variant === 'story'
        ? 'opacity-[0.14]'
        : 'opacity-[0.13]';

  // Ensure light accents (like Atman #F1E4B3) are visible on Sky hero surfaces
  const strokeColor =
    variant === 'hero' && conceptId === 'atman'
      ? '#161A3D'
      : variant === 'story' && conceptId === 'brahman'
        ? '#EDEBF3'
        : accentHex;

  const secondaryColor = variant === 'story' ? '#EDEBF3' : '#161A3D';

  const handleTap = () => {
    if (interactive && conceptId === 'maya') {
      setMayaResolved((prev) => !prev);
    }
  };

  return (
    <div
      className={`select-none ${interactive && conceptId === 'maya' ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'} ${opacityClass} ${className}`}
      onClick={handleTap}
      role={interactive && conceptId === 'maya' ? 'button' : undefined}
      tabIndex={interactive && conceptId === 'maya' ? 0 : undefined}
      aria-label={
        interactive && conceptId === 'maya'
          ? 'Tap to resolve overlapping Maya forms'
          : undefined
      }
      onKeyDown={(e) => {
        if (interactive && conceptId === 'maya' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleTap();
        }
      }}
    >
      <svg
        viewBox="0 0 360 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {conceptId === 'rta' && (
          <g stroke={strokeColor} strokeWidth="1.35">
            {/* Evenly spaced concentric orbits */}
            <circle cx="180" cy="110" r="36" />
            <circle cx="180" cy="110" r="64" />
            <circle cx="180" cy="110" r="92" />
            <circle cx="180" cy="110" r="120" strokeDasharray="4 6" />
            {/* Parallel river lines below */}
            <path d="M 20 194 Q 100 184 180 194 T 340 194" />
            <path d="M 20 210 Q 100 200 180 210 T 340 210" />
            <path d="M 20 226 Q 100 216 180 226 T 340 226" />
            <path d="M 20 242 Q 100 232 180 242 T 340 242" />
            <circle cx="180" cy="110" r="3" fill={strokeColor} />
          </g>
        )}

        {conceptId === 'satya' && (
          <g>
            {/* Bending surrounding lines */}
            <g stroke={secondaryColor} strokeWidth="1.1" opacity="0.55">
              <path d="M 60 15 Q 92 90 52 165 T 76 245" />
              <path d="M 105 15 Q 72 85 112 160 T 94 245" />
              <path d="M 145 15 Q 168 110 132 180 T 156 245" />
              <path d="M 215 15 Q 192 100 232 175 T 206 245" />
              <path d="M 260 15 Q 290 95 250 170 T 275 245" />
              <path d="M 305 15 Q 275 110 315 185 T 290 245" />
            </g>
            {/* Single dead-straight vertical plumb line */}
            <line x1="180" y1="12" x2="180" y2="236" stroke={strokeColor} strokeWidth="2.5" />
            <polygon points="180,250 173,234 187,234" fill={strokeColor} />
            <line x1="156" y1="28" x2="204" y2="28" stroke={strokeColor} strokeWidth="1.2" />
          </g>
        )}

        {conceptId === 'tapas' && (
          <g stroke={strokeColor}>
            {/* Rising heat-shimmer curves */}
            <path d="M 90 230 C 78 190, 102 150, 90 110 C 78 70, 102 45, 90 20" strokeWidth="1.2" />
            <path d="M 135 235 C 120 185, 150 140, 135 90 C 122 55, 146 35, 135 15" strokeWidth="1.5" />
            <path d="M 180 240 C 164 185, 196 135, 180 80 C 168 45, 192 25, 180 10" strokeWidth="2" />
            <path d="M 225 235 C 210 185, 240 140, 225 90 C 212 55, 236 35, 225 15" strokeWidth="1.5" />
            <path d="M 270 230 C 258 190, 282 150, 270 110 C 258 70, 282 45, 270 20" strokeWidth="1.2" />
            {/* Ember focal lattice at base */}
            <circle cx="180" cy="210" r="24" strokeWidth="1.2" fill={strokeColor} fillOpacity="0.16" />
            <circle cx="180" cy="210" r="44" strokeWidth="1" strokeDasharray="3 5" />
            <line x1="60" y1="242" x2="300" y2="242" strokeWidth="1.2" />
          </g>
        )}

        {conceptId === 'vak' && (
          <g stroke={strokeColor}>
            {/* Left: Concentric acoustic ripples */}
            <circle cx="88" cy="130" r="16" strokeWidth="1.4" />
            <circle cx="88" cy="130" r="34" strokeWidth="1.2" />
            <circle cx="88" cy="130" r="54" strokeWidth="1" strokeDasharray="6 4" />
            {/* Center: Precise measured syllable bars */}
            <g fill={strokeColor} stroke="none">
              <rect x="164" y="96" width="5" height="68" />
              <rect x="176" y="76" width="5" height="108" />
              <rect x="188" y="106" width="5" height="48" />
              <rect x="200" y="64" width="5" height="132" />
              <rect x="212" y="92" width="5" height="76" />
              <rect x="224" y="112" width="5" height="36" />
            </g>
            {/* Right: Fading to a single line (silence) */}
            <line x1="242" y1="130" x2="345" y2="130" strokeWidth="1.5" />
          </g>
        )}

        {conceptId === 'prana' && (
          <g stroke={strokeColor}>
            {/* One continuous unbroken breath line with modulated thickness */}
            <path
              d="M 12 130 C 55 130, 75 68, 120 68 C 165 68, 185 192, 230 192 C 275 192, 295 104, 348 104"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 12 136 C 55 136, 75 76, 120 76 C 165 76, 185 198, 230 198 C 275 198, 295 110, 348 110"
              strokeWidth="1"
              opacity="0.55"
            />
            <line x1="12" y1="130" x2="348" y2="130" strokeWidth="0.75" strokeDasharray="4 6" opacity="0.45" />
          </g>
        )}

        {conceptId === 'atman' && (
          <g>
            {/* Fading concentric rings around a single bright center point */}
            <circle cx="180" cy="130" r="112" stroke={strokeColor} strokeWidth="0.9" opacity="0.22" />
            <circle cx="180" cy="130" r="84" stroke={strokeColor} strokeWidth="1.1" opacity="0.38" />
            <circle cx="180" cy="130" r="56" stroke={strokeColor} strokeWidth="1.4" opacity="0.6" />
            <circle cx="180" cy="130" r="28" stroke={strokeColor} strokeWidth="1.8" opacity="0.85" />
            {/* Crosshair axes */}
            <line x1="180" y1="8" x2="180" y2="252" stroke={strokeColor} strokeWidth="0.75" opacity="0.25" />
            <line x1="48" y1="130" x2="312" y2="130" stroke={strokeColor} strokeWidth="0.75" opacity="0.25" />
            {/* Single bright witness point */}
            <circle cx="180" cy="130" r="6.5" fill={accentHex} stroke="#161A3D" strokeWidth="1.5" />
          </g>
        )}

        {conceptId === 'brahman' && (
          <g fill={variant === 'story' ? '#EDEBF3' : strokeColor}>
            {/* Expanding field of dots from center ("to expand / swell") */}
            {[0, 1, 2, 3, 4, 5].map((ring) => {
              const count = ring === 0 ? 1 : ring * 7;
              const radius = ring * 21;
              return Array.from({ length: count }).map((_, idx) => {
                const angle = (idx / count) * Math.PI * 2;
                const x = 180 + Math.cos(angle) * radius;
                const y = 130 + Math.sin(angle) * radius;
                const r = Math.max(1.2, 4.2 - ring * 0.45);
                return (
                  <circle
                    key={`${ring}-${idx}`}
                    cx={x.toFixed(1)}
                    cy={y.toFixed(1)}
                    r={r}
                    opacity={Math.max(0.28, 1 - ring * 0.12)}
                  />
                );
              });
            })}
          </g>
        )}

        {conceptId === 'maya' && (
          <g stroke={strokeColor} strokeWidth="1.4">
            {/* Overlapping translucent geometric forms that align when tapped */}
            <rect
              x={mayaResolved ? 120 : 88}
              y={mayaResolved ? 70 : 54}
              width="120"
              height="120"
              fill={strokeColor}
              fillOpacity="0.10"
              className="transition-all duration-300"
            />
            <polygon
              points={mayaResolved ? '180,52 246,168 114,168' : '215,40 285,165 145,165'}
              fill={strokeColor}
              fillOpacity="0.12"
              className="transition-all duration-300"
            />
            <circle
              cx={mayaResolved ? 180 : 155}
              cy={mayaResolved ? 130 : 152}
              r="58"
              fill={strokeColor}
              fillOpacity="0.08"
              className="transition-all duration-300"
            />
            <circle cx="180" cy="130" r="3" fill={strokeColor} />
          </g>
        )}

        {conceptId === 'karman' && (
          <g stroke={strokeColor}>
            {/* Warp threads */}
            {[80, 110, 140, 170, 200, 230, 260, 290].map((x, i) => (
              <line key={`w-${x}`} x1={x} y1="24" x2={x} y2="236" strokeWidth={i < 3 ? '1' : '1.4'} opacity={0.4 + i * 0.07} />
            ))}
            {/* Weft threads progressively tightening into woven cloth */}
            {[50, 74, 98, 122, 146, 170, 194, 214].map((y, i) => (
              <line
                key={`h-${y}`}
                x1={i < 3 ? 130 : 60}
                y1={y}
                x2="310"
                y2={y}
                strokeWidth="1.35"
                strokeDasharray={i < 2 ? '8 8' : undefined}
              />
            ))}
            <rect x="170" y="98" width="90" height="72" strokeWidth="1.8" fill={strokeColor} fillOpacity="0.08" />
          </g>
        )}

        {conceptId === 'manas' && (
          <g stroke={strokeColor}>
            {/* Scattered sensory lines at left gathering cleanly into reins at right */}
            <path d="M 28 32 C 110 38, 150 95, 225 118 L 336 118" strokeWidth="1.2" />
            <path d="M 22 76 C 100 84, 150 112, 225 124 L 336 124" strokeWidth="1.3" />
            <path d="M 18 130 L 336 130" strokeWidth="1.8" />
            <path d="M 22 184 C 100 176, 150 148, 225 136 L 336 136" strokeWidth="1.3" />
            <path d="M 28 228 C 110 222, 150 165, 225 142 L 336 142" strokeWidth="1.2" />
            {/* Focal driver ring */}
            <circle cx="225" cy="130" r="14" strokeWidth="1.8" fill={strokeColor} fillOpacity="0.14" />
            <circle cx="336" cy="130" r="4" fill={strokeColor} />
          </g>
        )}
      </svg>
    </div>
  );
};
