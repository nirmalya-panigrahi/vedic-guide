import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { uiCopy } from '../../i18n/uiCopy';

interface ThenNowSliderProps {
  rigvedaRef: string;
  rigvedaText: string;
  upanishadRef: string;
  upanishadText: string;
  accentHex: string;
}

/**
 * Section 6 Then/Now comparison:
 * Desktop: interactive draggable / keyboard-accessible split reveal.
 * Mobile: clean two-tab selector.
 */
export const ThenNowSlider: React.FC<ThenNowSliderProps> = ({
  rigvedaRef,
  rigvedaText,
  upanishadRef,
  upanishadText,
  accentHex,
}) => {
  const [splitPercent, setSplitPercent] = useState(50);
  const [mobileTab, setMobileTab] = useState<'then' | 'now'>('then');

  const activeSideLabel =
    splitPercent > 60
      ? 'Showing more of Rigveda era'
      : splitPercent < 40
        ? 'Showing more of Upanishadic era'
        : 'Balanced comparison between Rigveda and Upanishads';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((p) => Math.max(10, p - 10));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((p) => Math.min(90, p + 10));
    }
  };

  return (
    <div className="space-y-4">
      {/* Mobile Tab Switcher */}
      <div className="md:hidden space-y-4">
        <div className="grid grid-cols-2 border border-[#EDEBF3]/25">
          <button
            type="button"
            onClick={() => setMobileTab('then')}
            aria-pressed={mobileTab === 'then'}
            className={`min-h-[44px] px-4 py-2 text-xs font-sans-ui font-bold transition-colors cursor-pointer ${
              mobileTab === 'then'
                ? 'bg-[#EDEBF3] text-[#161A3D]'
                : 'text-[#EDEBF3]/80 hover:text-[#EDEBF3]'
            }`}
          >
            {uiCopy.concept.inRigveda}
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('now')}
            aria-pressed={mobileTab === 'now'}
            className={`min-h-[44px] px-4 py-2 text-xs font-sans-ui font-bold transition-colors cursor-pointer ${
              mobileTab === 'now'
                ? 'bg-[#EDEBF3] text-[#161A3D]'
                : 'text-[#EDEBF3]/80 hover:text-[#EDEBF3]'
            }`}
          >
            {uiCopy.concept.inUpanishads}
          </button>
        </div>

        <div className="border border-[#EDEBF3]/20 bg-[#1E2350] p-6">
          {mobileTab === 'then' ? (
            <div className="space-y-2">
              <div className="text-xs font-sans-ui text-[#F0A9A0]">{rigvedaRef}</div>
              <p className="text-base font-serif-latin text-[#EDEBF3] leading-relaxed">
                {rigvedaText}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-xs font-sans-ui text-[#D99A00]">{upanishadRef}</div>
              <p className="text-base font-serif-latin text-[#EDEBF3] leading-relaxed">
                {upanishadText}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Draggable / Keyboard Split Reveal */}
      <div className="hidden md:block space-y-3">
        <div className="relative border border-[#EDEBF3]/25 overflow-hidden select-none min-h-[220px]">
          {/* Base layer (Right / Upanishads) */}
          <div className="bg-[#1B204A] p-8 md:p-10 min-h-[220px] grid grid-cols-12 items-center">
            <div className="col-start-6 col-span-7 pl-6 space-y-2">
              <div className="text-xs font-sans-ui font-bold text-[#D99A00]">
                {uiCopy.concept.inUpanishads} · {upanishadRef}
              </div>
              <p className="text-lg font-serif-latin text-[#EDEBF3] leading-relaxed">
                {upanishadText}
              </p>
            </div>
          </div>

          {/* Clipped Overlay layer (Left / Rigveda) */}
          <div
            className="absolute inset-0 bg-[#EDEBF3] text-[#161A3D] p-8 md:p-10 grid grid-cols-12 items-center"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <div className="col-span-7 pr-6 space-y-2">
              <div className="text-xs font-sans-ui font-bold text-[#A8323E]">
                {uiCopy.concept.inRigveda} · {rigvedaRef}
              </div>
              <p className="text-lg font-serif-latin text-[#161A3D] leading-relaxed">
                {rigvedaText}
              </p>
            </div>
          </div>

          {/* Vertical Divider Line + Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#D99A00]"
            style={{ left: `${splitPercent}%` }}
          >
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#D99A00] text-[#161A3D] flex items-center justify-center border-2 border-[#161A3D]"
              style={{ boxShadow: `0 0 0 2px ${accentHex}44` }}
            >
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* Accessible transparent range slider spanning the panel */}
          <input
            type="range"
            min={10}
            max={90}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            onKeyDown={handleKeyDown}
            aria-label="Compare Rigveda (left) and Upanishadic (right) meanings"
            aria-valuetext={activeSideLabel}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />
        </div>

        <div className="flex items-center justify-between text-xs font-sans-ui text-[#EDEBF3]/70">
          <span>{uiCopy.concept.sliderInstruction}</span>
          <span aria-live="polite" className="tabular-nums-ui">
            {splitPercent}% Rigveda / {100 - splitPercent}% Upanishads
          </span>
        </div>
      </div>
    </div>
  );
};
