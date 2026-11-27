import React from 'react';
import { uiCopy } from '../../i18n/uiCopy';

interface EtymologyTreeProps {
  rootVerb: string;
  literalSense: string;
  cognates: string;
  noteOnCertainty: string;
  accentHex: string;
  skepticMode: boolean;
}

/**
 * Graphic SVG + typographic root-tree diagram:
 * root_verb (root) -> literal_sense (trunk) -> linguistic_cognates (branches).
 */
export const EtymologyTree: React.FC<EtymologyTreeProps> = ({
  rootVerb,
  literalSense,
  cognates,
  noteOnCertainty,
  accentHex,
  skepticMode,
}) => {
  return (
    <div className="border border-[#161A3D]/15 bg-[#E7E4EF]/60 p-6 md:p-8">
      {/* Graphic Root-Tree SVG Spine */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-4 flex flex-col gap-3">
          <div className="text-xs font-sans-ui text-[#161A3D]/70">
            {uiCopy.concept.rootVerb}
          </div>
          <div
            lang="sa-Latn"
            className="text-xl md:text-2xl font-serif-latin font-semibold text-[#161A3D] pb-3 border-b-2"
            style={{ borderColor: accentHex === '#F1E4B3' ? '#161A3D' : accentHex }}
          >
            {rootVerb}
          </div>
          <svg
            viewBox="0 0 240 64"
            className="w-full max-w-[220px] h-12 hidden md:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 24 8 L 24 34 L 220 34"
              stroke="#161A3D"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <circle cx="24" cy="8" r="4" fill="#D99A00" />
            <circle cx="120" cy="34" r="3.5" fill="#161A3D" />
            <path
              d="M 220 34 L 212 29 M 220 34 L 212 39"
              stroke="#161A3D"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2 md:pt-2">
          <div className="text-xs font-sans-ui text-[#161A3D]/70">
            {uiCopy.concept.literalSense}
          </div>
          <p className="text-base md:text-lg font-serif-latin text-[#161A3D] leading-relaxed">
            {literalSense}
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2 md:pt-2">
          <div className="text-xs font-sans-ui text-[#161A3D]/70">
            {uiCopy.concept.cognates}
          </div>
          <p className="text-sm md:text-base font-serif-latin text-[#161A3D]/90 leading-relaxed">
            {cognates}
          </p>
        </div>
      </div>

      {/* Certainty caption — promoted to prominent confidence box in Skeptic mode */}
      <div
        className={`mt-6 pt-4 border-t border-[#161A3D]/12 flex flex-col sm:flex-row sm:items-baseline gap-2 ${
          skepticMode ? 'bg-[#161A3D]/5 p-4 border border-[#161A3D]/25' : ''
        }`}
      >
        <span className="text-xs font-sans-ui font-bold text-[#161A3D] shrink-0">
          {uiCopy.concept.etymologyCertainty}:
        </span>
        <span className="text-sm font-sans-ui text-[#161A3D]/85">
          {noteOnCertainty}
        </span>
      </div>
    </div>
  );
};
