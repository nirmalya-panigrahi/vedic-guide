import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { classifyVerdict } from '../../data/vedicData';
import type { VedicConcept } from '../../data/vedicSchema';
import { uiCopy } from '../../i18n/uiCopy';
import { useExplorer } from '../../context/ExplorerContext';

interface MythFactSectionProps {
  items: VedicConcept['myths_and_fact_checks'];
}

export const MythFactSection: React.FC<MythFactSectionProps> = ({ items }) => {
  const { reducedMotion } = useExplorer();
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true });

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="divide-y divide-[#EDEBF3]/15 border-t border-b border-[#EDEBF3]/15">
      {items.map((item, idx) => {
        const tone = classifyVerdict(item.verdict);
        const isOpen = !!openIndices[idx];

        const stampStyle =
          tone === 'green'
            ? 'border-[#62C3BC] text-[#62C3BC] bg-[#2E7D78]/15'
            : tone === 'amber'
              ? 'border-[#E7B44A] text-[#E7B44A] bg-[#9E6A08]/20'
              : 'border-[#F08A95] text-[#F08A95] bg-[#A8323E]/25';

        return (
          <div key={item.claim} className="py-7 md:py-9">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-3">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="text-left group cursor-pointer w-full"
                >
                  <p className="text-xl md:text-2xl font-serif-latin text-[#EDEBF3] group-hover:text-[#F0A9A0] transition-colors leading-snug">
                    “{item.claim}”
                  </p>
                  <span className="mt-2 inline-block text-xs font-sans-ui font-bold text-[#D99A00] underline underline-offset-4">
                    {isOpen ? uiCopy.concept.hideExplanation : uiCopy.concept.tapToInspect}
                  </span>
                </button>
              </div>

              {/* Round verdict stamp (text always shown inside stamp, never color alone) */}
              <div className="md:col-span-4 flex md:justify-end">
                <div
                  className={`w-28 h-28 rounded-full border-2 border-dashed flex items-center justify-center p-3 text-center select-none -rotate-6 ${stampStyle}`}
                >
                  <span className="text-[11px] font-sans-ui font-bold leading-tight">
                    {item.verdict}
                  </span>
                </div>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: reducedMotion ? 0 : 0.18 }}
                  className="mt-5 pt-4 border-t border-[#EDEBF3]/10 reading-measure"
                >
                  <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
                    {item.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
