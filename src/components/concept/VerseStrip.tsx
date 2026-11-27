import React, { useState } from 'react';
import { Check, Copy, ChevronDown, ChevronUp } from 'lucide-react';
import { uiCopy } from '../../i18n/uiCopy';
import { useExplorer } from '../../context/ExplorerContext';

interface VerseStripProps {
  citation: string;
  textLayer: string;
  dateRange: string;
  devanagari: string;
  iast: string;
  plainEnglish: string;
  explanation: string;
  translationNote: string;
  oralNote?: string;
}

type LayerMode = 'stacked' | 'devanagari' | 'iast' | 'english';

export const VerseStrip: React.FC<VerseStripProps> = ({
  citation,
  textLayer,
  dateRange,
  devanagari,
  iast,
  plainEnglish,
  explanation,
  translationNote,
  oralNote,
}) => {
  const { skepticMode } = useExplorer();
  const [layer, setLayer] = useState<LayerMode>('stacked');
  const [copied, setCopied] = useState(false);
  const [showTranslationNote, setShowTranslationNote] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-5">
      {/* Layer controls + Copy citation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 bg-[#161A3D]/6 p-1"
          role="group"
          aria-label="Verse script layer"
        >
          {(
            [
              { id: 'stacked', label: uiCopy.concept.layerStacked },
              { id: 'devanagari', label: uiCopy.concept.layerDevanagari },
              { id: 'iast', label: uiCopy.concept.layerIast },
              { id: 'english', label: uiCopy.concept.layerEnglish },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setLayer(btn.id)}
              aria-pressed={layer === btn.id}
              className={`px-3 py-2 min-h-[44px] text-xs font-sans-ui whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                layer === btn.id
                  ? 'bg-[#161A3D] text-[#EDEBF3]'
                  : 'text-[#161A3D]/80 hover:text-[#161A3D]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border border-[#161A3D]/25 text-xs font-sans-ui font-bold text-[#161A3D] hover:bg-[#161A3D]/8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#2E7D78]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? uiCopy.concept.copiedCitation : uiCopy.concept.copyCitation}</span>
        </button>
      </div>

      {/* Palm-leaf-style strip (4px radius, string-hole marks left & right, horizontal scroll fade on small screens) */}
      <div className="relative rounded-[4px] border border-[#161A3D]/25 bg-[#F6F3EB] text-[#161A3D] px-10 py-7 md:px-14 md:py-9 shadow-none overflow-x-auto">
        {/* Left & Right string-hole marks (bindu binding holes) */}
        <span
          aria-hidden="true"
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#161A3D]/35 bg-[#EDEBF3]"
        />
        <span
          aria-hidden="true"
          className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#161A3D]/35 bg-[#EDEBF3]"
        />

        {/* Subtle ruled horizontal guidelines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-3 border-t border-[#161A3D]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-3 border-b border-[#161A3D]/10"
        />

        <div className="min-w-[290px] space-y-4">
          {(layer === 'devanagari' || layer === 'stacked') && (
            <p
              lang="sa"
              className="font-devanagari text-[22px] md:text-[26px] text-[#161A3D]"
            >
              {devanagari}
            </p>
          )}

          {(layer === 'iast' || layer === 'stacked') && (
            <p
              lang="sa-Latn"
              className="font-serif-latin italic text-lg md:text-xl text-[#161A3D]/90 leading-relaxed"
            >
              {iast}
            </p>
          )}

          {(layer === 'english' || layer === 'stacked') && (
            <p className="font-serif-latin text-base md:text-lg text-[#161A3D] leading-relaxed pt-2 border-t border-[#161A3D]/10">
              “{plainEnglish}”
            </p>
          )}
        </div>
      </div>

      {/* Metadata row beneath strip (unboxed text, tabular numerals) */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans-ui tabular-nums-ui text-[#161A3D]/75">
        <span className="font-bold text-[#161A3D]">{citation}</span>
        <span aria-hidden="true">·</span>
        <span>{textLayer}</span>
        <span aria-hidden="true">·</span>
        <span className={skepticMode ? 'font-bold text-[#161A3D] underline decoration-[#D99A00] underline-offset-4' : ''}>
          {dateRange}
        </span>
        {skepticMode && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#161A3D]">Oral composition before manuscript era</span>
          </>
        )}
      </div>

      {/* Mandatory palm-leaf metaphor note */}
      <p className="text-xs font-sans-ui text-[#161A3D]/65 reading-measure">
        {uiCopy.concept.palmLeafCaption}
      </p>

      {/* Explanation */}
      <p className="text-base md:text-lg font-serif-latin text-[#161A3D] reading-measure leading-relaxed pt-2">
        {explanation}
      </p>

      {oralNote && (
        <div className="border-t border-[#161A3D]/12 pt-3 reading-measure">
          <p className="text-sm font-sans-ui text-[#161A3D]/85">
            <strong className="text-[#161A3D]">{uiCopy.concept.oralTransmission}: </strong>
            {oralNote}
          </p>
        </div>
      )}

      {/* Why translators disagree disclosure */}
      <div className="border-t border-[#161A3D]/12 pt-3 reading-measure">
        <button
          type="button"
          onClick={() => setShowTranslationNote((prev) => !prev)}
          aria-expanded={showTranslationNote}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-sans-ui font-bold text-[#161A3D] hover:text-[#D99A00] transition-colors cursor-pointer"
        >
          <span>{uiCopy.concept.whyTranslatorsDisagree}</span>
          {showTranslationNote ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {showTranslationNote && (
          <p className="mt-2 pb-2 text-sm md:text-base font-serif-latin text-[#161A3D]/85 leading-relaxed">
            {translationNote}
          </p>
        )}
      </div>
    </div>
  );
};
