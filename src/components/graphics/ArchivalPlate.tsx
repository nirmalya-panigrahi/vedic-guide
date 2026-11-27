import React, { useEffect, useState } from 'react';
import { ConceptMotif } from './ConceptMotif';
import { uiCopy } from '../../i18n/uiCopy';

interface ArchivalPlateProps {
  imageSrc?: string;
  alt: string;
  figureNumber: string;
  captionTitle?: string;
  caption: string;
  citation?: string;
  conceptId?: string;
  accentHex?: string;
  surface?: 'sky' | 'dusk' | 'ink';
  aspectClass?: string;
}

/**
 * Editorial graphic plate component.
 * Displays the user's PNG plate when available with explicit loading & error states,
 * falling back cleanly to the procedural geometric SVG motif if an image fails to load.
 */
export const ArchivalPlate: React.FC<ArchivalPlateProps> = ({
  imageSrc,
  alt,
  figureNumber,
  captionTitle,
  caption,
  citation,
  conceptId = 'rta',
  accentHex = '#1F3A5F',
  surface = 'sky',
  aspectClass = 'aspect-[16/10]',
}) => {
  const [imgFailed, setImgFailed] = useState(!imageSrc);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(!imageSrc);
    setImgLoaded(false);
  }, [imageSrc]);

  const frameBorder =
    surface === 'sky'
      ? 'border-[#161A3D]/20 bg-[#E5E2EE]'
      : surface === 'dusk'
        ? 'border-[#EDEBF3]/25 bg-[#31366A]'
        : 'border-[#EDEBF3]/20 bg-[#1B204A]';

  const captionColor =
    surface === 'sky' ? 'text-[#161A3D]/75' : 'text-[#EDEBF3]/75';
  const captionBodyColor =
    surface === 'sky' ? 'text-[#161A3D]/85' : 'text-[#EDEBF3]/85';
  const captionMetaColor =
    surface === 'sky' ? 'text-[#161A3D]' : 'text-[#EDEBF3]';
  const captionRule =
    surface === 'sky' ? 'border-[#161A3D]/15' : 'border-[#EDEBF3]/15';

  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} border ${frameBorder} overflow-hidden flex items-center justify-center`}
      >
        {imageSrc && !imgFailed ? (
          <>
            {!imgLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center p-6 opacity-40"
              >
                <ConceptMotif
                  conceptId={conceptId}
                  accentHex={accentHex}
                  variant="plate"
                  className="w-full max-w-[220px] h-full max-h-[150px]"
                />
              </div>
            )}
            <img
              src={imageSrc}
              alt={alt}
              referrerPolicy="no-referrer"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgFailed(true)}
              className={`relative z-10 w-full h-full object-cover transition-opacity duration-200 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-between p-5">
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
              {uiCopy.concept.archivalPlateHint}
            </div>
          </div>
        )}
      </div>
      <figcaption className={`mt-2.5 pt-2.5 border-t ${captionRule} space-y-1`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-[11px] font-sans-ui tabular-nums-ui">
          <span className={`font-bold tracking-wide uppercase ${captionMetaColor}`}>
            {figureNumber}
            {captionTitle ? ` · ${captionTitle}` : ''}
          </span>
          {citation && (
            <span className={captionColor}>{citation}</span>
          )}
        </div>
        <p className={`text-[13px] font-serif-latin leading-relaxed ${captionBodyColor}`}>
          {caption}
        </p>
      </figcaption>
    </figure>
  );
};
