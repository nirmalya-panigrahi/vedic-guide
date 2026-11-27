import React, { useState } from 'react';
import { ConceptMotif } from './ConceptMotif';
import { uiCopy } from '../../i18n/uiCopy';

interface ArchivalPlateProps {
  imageSrc?: string;
  alt: string;
  figureNumber: string;
  caption: string;
  conceptId?: string;
  accentHex?: string;
  surface?: 'sky' | 'dusk' | 'ink';
  aspectClass?: string;
}

/**
 * Editorial graphic plate component.
 * Supports dropping a real image into public/images/... while rendering a crisp
 * procedural geometric SVG plate if no image file is present yet (Zero-Broken-Image Policy).
 */
export const ArchivalPlate: React.FC<ArchivalPlateProps> = ({
  imageSrc,
  alt,
  figureNumber,
  caption,
  conceptId = 'rta',
  accentHex = '#1F3A5F',
  surface = 'sky',
  aspectClass = 'aspect-[16/10]',
}) => {
  const [imgFailed, setImgFailed] = useState(!imageSrc);

  const frameBorder =
    surface === 'sky'
      ? 'border-[#161A3D]/20 bg-[#E5E2EE]'
      : surface === 'dusk'
        ? 'border-[#EDEBF3]/25 bg-[#31366A]'
        : 'border-[#EDEBF3]/20 bg-[#1B204A]';

  const captionColor =
    surface === 'sky' ? 'text-[#161A3D]/75' : 'text-[#EDEBF3]/75';

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} border ${frameBorder} overflow-hidden flex items-center justify-center`}
      >
        {imageSrc && !imgFailed ? (
          <img
            src={imageSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative w-full h-full flex flex-col justify-between p-5">
            {/* Graphic architectural grid backdrop */}
            <svg
              className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`grid-${figureNumber.replace(/\s+/g, '-')}`}
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke={surface === 'sky' ? '#161A3D' : '#EDEBF3'}
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill={`url(#grid-${figureNumber.replace(/\s+/g, '-')})`}
              />
            </svg>

            <div className="relative z-10 flex items-center justify-between text-xs font-sans-ui tabular-nums-ui tracking-wide">
              <span className={captionColor}>{figureNumber}</span>
              <span className={captionColor}>{uiCopy.concept.archivalPlateLabel}</span>
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center py-2">
              <ConceptMotif
                conceptId={conceptId}
                accentHex={accentHex}
                variant="plate"
                interactive={conceptId === 'maya'}
                className="w-full max-w-[280px] h-full max-h-[190px]"
              />
            </div>

            <div className={`relative z-10 text-[11px] font-sans-ui ${captionColor}`}>
              {imageSrc
                ? `Drop photo at public${imageSrc} to replace geometric plate.`
                : uiCopy.concept.archivalPlateHint}
            </div>
          </div>
        )}
      </div>
      <figcaption className={`mt-2.5 text-[13px] font-serif-latin italic leading-snug ${captionColor}`}>
        {figureNumber} — {caption}
      </figcaption>
    </figure>
  );
};
