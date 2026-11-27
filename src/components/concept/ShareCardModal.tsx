import React, { useRef, useState } from 'react';
import { Download, X } from 'lucide-react';
import type { VedicConcept } from '../../data/vedicSchema';

interface ShareCardModalProps {
  concept: VedicConcept;
  onClose: () => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({ concept, onClose }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background (Midnight Ink)
    ctx.fillStyle = '#161A3D';
    ctx.fillRect(0, 0, 1200, 630);

    // Horizon accent rule at bottom
    ctx.fillStyle = concept.ui.accent_hex === '#0F1B4D' ? '#D99A00' : concept.ui.accent_hex;
    ctx.fillRect(72, 535, 1056, 4);

    // Subtle concentric circles graphic on right
    ctx.strokeStyle = concept.ui.accent_hex === '#0F1B4D' ? '#EDEBF3' : concept.ui.accent_hex;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2;
    [90, 150, 210].forEach((r) => {
      ctx.beginPath();
      ctx.arc(980, 270, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Devanagari glyph
    ctx.fillStyle = '#F0A9A0';
    ctx.font = 'bold 92px "Tiro Devanagari Sanskrit", "Noto Serif Devanagari", serif';
    ctx.fillText(concept.term_devanagari, 72, 150);

    // IAST title
    ctx.fillStyle = '#EDEBF3';
    ctx.font = 'italic 38px Literata, Georgia, serif';
    ctx.fillText(`${concept.term_iast}  (${concept.pronunciation_and_tldr.phonetic_simple})`, 72, 218);

    // Quote card text with word wrapping
    ctx.fillStyle = '#EDEBF3';
    ctx.font = '34px Literata, Georgia, serif';
    const words = `“${concept.quote_card}”`.split(' ');
    let line = '';
    let y = 305;
    for (const word of words) {
      const test = line + word + ' ';
      if (ctx.measureText(test).width > 940) {
        ctx.fillText(line.trim(), 72, y);
        line = word + ' ';
        y += 48;
      } else {
        line = test;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), 72, y);
    }

    // Footer citation + dates caveat
    ctx.fillStyle = '#D99A00';
    ctx.font = 'bold 20px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(
      `Earliest attested: ${concept.earliest_vedic_context.citation} (${concept.earliest_vedic_context.date_range})  ·  Dates are approximate`,
      72,
      580,
    );

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${concept.id}-vedic-quote-card.png`;
    a.click();
    setDownloaded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#161A3D]/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-card-title"
    >
      <div className="bg-[#EDEBF3] text-[#161A3D] max-w-2xl w-full border border-[#161A3D]/30 p-6 md:p-8 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 id="share-card-title" className="text-xl font-serif-latin font-semibold">
            Quote card for {concept.term_iast}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote card preview"
            className="w-11 h-11 flex items-center justify-center border border-[#161A3D]/25 hover:bg-[#161A3D]/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live SVG Card Preview */}
        <svg
          ref={svgRef}
          viewBox="0 0 1200 630"
          className="w-full h-auto border border-[#161A3D]/20"
          role="img"
          aria-label={`Shareable card quoting ${concept.term_iast}: ${concept.quote_card}`}
        >
          <rect width="1200" height="630" fill="#161A3D" />
          <g
            stroke={concept.ui.accent_hex === '#0F1B4D' ? '#EDEBF3' : concept.ui.accent_hex}
            strokeOpacity="0.24"
            strokeWidth="2"
            fill="none"
          >
            <circle cx="980" cy="270" r="90" />
            <circle cx="980" cy="270" r="150" />
            <circle cx="980" cy="270" r="210" />
          </g>
          <text
            x="72"
            y="150"
            fill="#F0A9A0"
            fontSize="88"
            className="font-devanagari"
          >
            {concept.term_devanagari}
          </text>
          <text
            x="72"
            y="220"
            fill="#EDEBF3"
            fontSize="36"
            fontStyle="italic"
            className="font-serif-latin"
          >
            {concept.term_iast} ({concept.pronunciation_and_tldr.phonetic_simple})
          </text>
          {(() => {
            const words = `“${concept.quote_card}”`.split(' ');
            const lines: string[] = [];
            let current = '';
            for (const w of words) {
              if ((current + ' ' + w).trim().length > 48) {
                lines.push(current.trim());
                current = w;
              } else {
                current = `${current} ${w}`;
              }
            }
            if (current.trim()) lines.push(current.trim());
            return lines.slice(0, 4).map((line, i) => (
              <text
                key={line + i}
                x="72"
                y={298 + i * 48}
                fill="#EDEBF3"
                fontSize="32"
                className="font-serif-latin"
              >
                {line}
              </text>
            ));
          })()}
          <rect
            x="72"
            y="532"
            width="1056"
            height="4"
            fill={concept.ui.accent_hex === '#0F1B4D' ? '#D99A00' : concept.ui.accent_hex}
          />
          <text
            x="72"
            y="580"
            fill="#D99A00"
            fontSize="20"
            fontWeight="bold"
            className="font-sans-ui"
          >
            {concept.earliest_vedic_context.citation} ({concept.earliest_vedic_context.date_range}) · Dates are approximate
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-sans-ui text-[#161A3D]/75">
            Includes primary citation and approximate-date notice.
          </p>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#161A3D] text-[#EDEBF3] text-sm font-sans-ui font-bold hover:bg-[#3A3F7A] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{downloaded ? 'PNG downloaded' : 'Download PNG card'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
