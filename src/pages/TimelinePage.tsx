import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { vedicData, conceptsById } from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';
import { TimelineChart } from '../components/timeline/TimelineChart';

export const TimelinePage: React.FC = () => {
  const { navigate, skepticMode } = useExplorer();
  const [activeLayerId, setActiveLayerId] = useState<string>(vedicData.timeline[0].id);
  const [unknownOpen, setUnknownOpen] = useState<boolean>(skepticMode);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const selectLayer = (id: string) => {
    setActiveLayerId(id);
    cardRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  // Encode Sky -> Dusk -> Ink across the 6 chronological layers
  const layerSurface = (id: string) => {
    if (id === 'rigveda' || id === 'atharva_yajur') {
      return 'bg-[#EDEBF3] text-[#161A3D] border-[#161A3D]/20';
    }
    if (id === 'brahmanas' || id === 'aranyakas') {
      return 'bg-[#3A3F7A] text-[#EDEBF3] border-[#EDEBF3]/20';
    }
    return 'bg-[#161A3D] text-[#EDEBF3] border-[#EDEBF3]/20';
  };

  const { the_big_jump } = vedicData;

  return (
    <div>
      {/* Header + Feathered Uncertainty Chart */}
      <section className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 border-b border-[#161A3D]/12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
              {uiCopy.timeline.title}
            </h1>
            <p className="text-lg font-serif-latin text-[#161A3D]/85 leading-relaxed">
              {uiCopy.timeline.subtitle}
            </p>
          </div>

          <TimelineChart
            layers={vedicData.timeline}
            activeLayerId={activeLayerId}
            onSelectLayer={selectLayer}
          />
        </div>
      </section>

      {/* Horizontal Scroll-Snap Strip of the 6 Text Layers */}
      <section className="bg-[#E5E2EE] text-[#161A3D] py-12 md:py-16 border-b border-[#161A3D]/12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl md:text-2xl font-serif-latin font-medium">
              Scroll across the six text layers
            </h2>
            <span className="text-xs font-sans-ui text-[#161A3D]/70">
              Light (Rigveda) → Dusk (Brahmanas &amp; Aranyakas) → Ink (Upanishads)
            </span>
          </div>

          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4">
            {vedicData.timeline.map((layer, index) => {
              const isDark = layer.id !== 'rigveda' && layer.id !== 'atharva_yajur';
              const isSelected = layer.id === activeLayerId;

              return (
                <div
                  key={layer.id}
                  ref={(el) => {
                    cardRefs.current[layer.id] = el;
                  }}
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`snap-start shrink-0 w-[85vw] sm:w-[390px] border p-6 md:p-7 flex flex-col justify-between gap-6 transition-colors ${layerSurface(
                    layer.id,
                  )} ${isSelected ? 'ring-2 ring-[#D99A00]' : ''}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-2 text-xs font-sans-ui tabular-nums-ui">
                      <span className={isDark ? 'text-[#F0A9A0] font-bold' : 'text-[#A8323E] font-bold'}>
                        Layer {String(index + 1).padStart(2, '0')} · {layer.approx_dates}
                      </span>
                      <span
                        className={`font-bold ${
                          skepticMode
                            ? isDark
                              ? 'text-[#62C3BC]'
                              : 'text-[#2E7D78]'
                            : isDark
                              ? 'text-[#EDEBF3]/75'
                              : 'text-[#161A3D]/70'
                        }`}
                      >
                        Certainty: {layer.certainty}
                      </span>
                    </div>

                    <h3 className="text-2xl font-serif-latin font-semibold leading-snug">
                      {layer.name}
                    </h3>

                    <p className={`text-xs font-sans-ui ${isDark ? 'text-[#EDEBF3]/75' : 'text-[#161A3D]/75'}`}>
                      {layer.genre}
                    </p>

                    <p className={`text-base font-serif-latin leading-relaxed ${isDark ? 'text-[#EDEBF3]/90' : 'text-[#161A3D]/90'}`}>
                      {layer.plain_description}
                    </p>

                    <div className={`pt-3 border-t text-sm font-serif-latin ${isDark ? 'border-[#EDEBF3]/15 text-[#F1E4B3]' : 'border-[#161A3D]/12 text-[#161A3D]'}`}>
                      <strong className="font-sans-ui text-xs block mb-1">What changed:</strong>
                      {layer.what_changed}
                    </div>
                  </div>

                  {/* Attested concepts */}
                  <div className={`pt-4 border-t space-y-2 ${isDark ? 'border-[#EDEBF3]/15' : 'border-[#161A3D]/12'}`}>
                    <div className={`text-[11px] font-sans-ui ${isDark ? 'text-[#EDEBF3]/65' : 'text-[#161A3D]/65'}`}>
                      {uiCopy.timeline.conceptsPresent}
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {layer.concepts_here.map((cid) => {
                        const c = conceptsById[cid];
                        if (!c) return null;
                        return (
                          <button
                            key={cid}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/concepts/${cid}`);
                            }}
                            className={`text-sm font-serif-latin underline underline-offset-4 cursor-pointer ${
                              isDark
                                ? 'text-[#EDEBF3] decoration-[#D99A00] hover:text-[#F0A9A0]'
                                : 'text-[#161A3D] decoration-[#D99A00] hover:text-[#3A3F7A]'
                            }`}
                          >
                            <span lang="sa-Latn">{c.term_iast}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Big Jump (Dusk -> Ink transition) */}
      <section className="bg-[#161A3D] text-[#EDEBF3] py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
          <div className="space-y-4 reading-measure">
            <div className="text-xs font-sans-ui font-bold text-[#F0A9A0]">
              {uiCopy.timeline.bigJumpTitle}
            </div>
            <h2 className="text-2xl md:text-4xl font-serif-latin font-medium leading-snug">
              {the_big_jump.question}
            </h2>
            <p className="text-lg md:text-xl font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
              {the_big_jump.short_answer}
            </p>
          </div>

          {/* Five Bridges — True numbered sequence */}
          <ol className="relative space-y-8 border-l-2 border-[#D99A00] pl-6 md:pl-8 ml-2 reading-measure">
            {the_big_jump.five_bridges.map((bridge, idx) => (
              <li key={bridge.title} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] md:-left-[43px] top-0.5 w-5 h-5 rounded-full bg-[#D99A00] text-[#161A3D] text-[11px] font-sans-ui font-bold tabular-nums-ui flex items-center justify-center"
                >
                  {idx + 1}
                </span>

                <h3 className="text-xl font-serif-latin font-semibold text-[#EDEBF3]">
                  {bridge.title}
                </h3>
                <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/88 leading-relaxed">
                  {bridge.detail}
                </p>
                <div className="text-xs font-sans-ui text-[#F0A9A0] tabular-nums-ui">
                  Refs: {bridge.refs.join(' · ')}
                </div>
              </li>
            ))}
          </ol>

          <p className="text-sm font-sans-ui text-[#62C3BC] reading-measure">
            <strong>{uiCopy.timeline.readingTip}: </strong>
            {the_big_jump.reading_tip}
          </p>

          {/* Collapsible "What we don't know" panel */}
          <div className="border border-[#EDEBF3]/20 bg-[#1E2350] p-6 reading-measure">
            <button
              type="button"
              onClick={() => setUnknownOpen((o) => !o)}
              aria-expanded={unknownOpen}
              className="w-full flex items-center justify-between gap-4 min-h-[44px] text-left cursor-pointer"
            >
              <span className="text-lg font-serif-latin font-semibold text-[#EDEBF3]">
                {uiCopy.timeline.whatWeDontKnow}
              </span>
              {unknownOpen ? <ChevronUp className="w-5 h-5 text-[#D99A00]" /> : <ChevronDown className="w-5 h-5 text-[#D99A00]" />}
            </button>

            {unknownOpen && (
              <ul className="mt-4 pt-4 border-t border-[#EDEBF3]/15 list-disc pl-5 space-y-2 text-base font-serif-latin text-[#EDEBF3]/88">
                {the_big_jump.what_we_dont_know.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
