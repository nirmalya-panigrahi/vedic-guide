import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { vedicData, conceptsById, getReadableAccentOnSky } from '../data/vedicData';
import { archivalPlateCaptions } from '../data/companionTerms';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';
import { ConceptMotif } from '../components/graphics/ConceptMotif';
import { ArchivalPlate } from '../components/graphics/ArchivalPlate';

export const HomePage: React.FC = () => {
  const { navigate, skepticMode } = useExplorer();
  const [heroIndex, setHeroIndex] = useState(7); // Start on māyā (माया) as highlighted in spec, step freely through all 10
  const concepts = vedicData.concepts;
  const active = concepts[heroIndex];

  const stepPrev = () => setHeroIndex((i) => (i - 1 + concepts.length) % concepts.length);
  const stepNext = () => setHeroIndex((i) => (i + 1) % concepts.length);

  // Keyboard arrow support on home hero (no auto-rotation)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        setHeroIndex((i) => (i - 1 + concepts.length) % concepts.length);
      } else if (e.key === 'ArrowRight') {
        setHeroIndex((i) => (i + 1) % concepts.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [concepts.length]);

  const titleAccent = getReadableAccentOnSky(active.ui.accent_hex);

  return (
    <div>
      {/* 1. HERO: Open Sky (#EDEBF3) with Dawn Horizon Band (#F0A9A0) at bottom */}
      <section className="relative bg-[#EDEBF3] text-[#161A3D] pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden">
        {/* Background geometric motif at ~12% opacity */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-6 w-[380px] h-[280px] md:w-[520px] md:h-[380px] pointer-events-none"
        >
          <ConceptMotif
            conceptId={active.id}
            accentHex={active.ui.accent_hex}
            variant="hero"
            className="w-full h-full"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
          {/* Interactive 10-word selector bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#161A3D]/12 pb-4">
            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Choose a Vedic word">
              {concepts.map((c, idx) => {
                const selected = idx === heroIndex;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setHeroIndex(idx)}
                    className={`px-2.5 py-1.5 min-h-[40px] text-sm font-serif-latin transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      selected
                        ? 'border-[#161A3D] font-semibold text-[#161A3D]'
                        : 'border-transparent text-[#161A3D]/60 hover:text-[#161A3D]'
                    }`}
                  >
                    <span lang="sa-Latn">{c.term_iast}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={stepPrev}
                aria-label={uiCopy.home.stepPrev}
                className="w-11 h-11 rounded-full border border-[#161A3D]/25 flex items-center justify-center hover:bg-[#161A3D] hover:text-[#EDEBF3] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label={uiCopy.home.stepNext}
                className="w-11 h-11 rounded-full border border-[#161A3D]/25 flex items-center justify-center hover:bg-[#161A3D] hover:text-[#EDEBF3] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Left-aligned Hero Glyph + Meaning */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-baseline gap-6">
                <h1
                  key={active.id}
                  lang="sa"
                  className="font-devanagari text-[68px] sm:text-[80px] md:text-[88px] leading-[1.4] animate-glyph-sunrise"
                  style={{ color: titleAccent }}
                >
                  {active.term_devanagari}
                </h1>
                <div className="space-y-1">
                  <div
                    lang="sa-Latn"
                    className="font-serif-latin text-3xl md:text-5xl font-medium text-[#161A3D]"
                  >
                    {active.term_iast}
                  </div>
                  <div className="text-xs font-sans-ui text-[#161A3D]/70 tabular-nums-ui">
                    {active.pronunciation_and_tldr.phonetic_simple} · {active.earliest_vedic_context.citation}
                    {skepticMode && ` · ${active.earliest_vedic_context.date_range}`}
                  </div>
                </div>
              </div>

              <div
                className="h-1 w-28"
                style={{
                  backgroundColor:
                    active.ui.accent_hex === '#F1E4B3' ? '#D99A00' : active.ui.accent_hex,
                }}
              />

              <p className="text-xl md:text-2xl font-serif-latin text-[#161A3D] reading-measure leading-relaxed">
                {active.pronunciation_and_tldr.tldr}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate(`/concepts/${active.id}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#161A3D] text-[#EDEBF3] text-sm font-sans-ui font-bold hover:bg-[#3A3F7A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{uiCopy.home.openConcept}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/concepts')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-[#161A3D]/30 text-sm font-sans-ui font-bold text-[#161A3D] hover:bg-[#161A3D]/8 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore relationship graph
                </button>
              </div>
            </div>

            {/* Graphic Archival Plate Placeholder beside Hero */}
            <div className="lg:col-span-4">
              <ArchivalPlate
                imageSrc={`${import.meta.env.BASE_URL}images/concepts/${active.id}.png`}
                alt={`Illustrated archival plate for ${active.term_iast}`}
                figureNumber={`Fig. ${String(heroIndex + 1).padStart(2, '0')}`}
                captionTitle={archivalPlateCaptions[active.id]?.title ?? active.term_iast}
                caption={
                  archivalPlateCaptions[active.id]?.summary ??
                  active.pronunciation_and_tldr.tldr
                }
                citation={active.earliest_vedic_context.citation}
                conceptId={active.id}
                accentHex={active.ui.accent_hex}
                surface="sky"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Dawn Horizon Band (#F0A9A0) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-3 bg-[#F0A9A0]"
        />
      </section>

      {/* 2. Plain Promise Framing Line */}
      <section className="bg-[#EDEBF3] text-[#161A3D] border-b border-[#161A3D]/12 py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <p className="text-2xl md:text-3xl font-serif-latin text-[#161A3D] max-w-3xl leading-snug">
            {uiCopy.site.tagline}
          </p>
        </div>
      </section>

      {/* 3. Start Here — Three Reading Paths */}
      <section className="bg-[#EDEBF3] text-[#161A3D] py-14 md:py-24 border-b border-[#161A3D]/12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.home.startHereTitle}
            </h2>
            <p className="text-base font-sans-ui text-[#161A3D]/75">
              {uiCopy.home.startHereSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#161A3D]/15 border-t border-b border-[#161A3D]/15">
            {vedicData.reading_paths.map((path) => {
              const firstConcept = conceptsById[path.order[0]];
              return (
                <div key={path.id} className="py-7 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h3 className="text-xl font-serif-latin font-semibold text-[#161A3D]">
                      {path.label}
                    </h3>
                    <p className="text-base font-serif-latin text-[#161A3D]/85 leading-relaxed">
                      {path.why}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#161A3D]/10">
                    {firstConcept && (
                      <div className="flex items-baseline justify-between text-sm font-sans-ui text-[#161A3D]/75">
                        <span>{uiCopy.home.firstWordLabel}</span>
                        <span className="font-serif-latin text-base text-[#161A3D]">
                          <span lang="sa" className="font-devanagari mr-2">
                            {firstConcept.term_devanagari}
                          </span>
                          <span lang="sa-Latn" className="italic">
                            {firstConcept.term_iast}
                          </span>
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate(`/paths/${path.id}`)}
                      className="text-sm font-sans-ui font-bold text-[#161A3D] underline decoration-[#D99A00] decoration-2 underline-offset-4 hover:text-[#3A3F7A] cursor-pointer"
                    >
                      Open reading path ({path.order.length} words)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Teaser of The Inward Turn (Light -> Dusk -> Ink Stepped Preview) */}
      <section className="py-14 md:py-24 bg-[#E6E3EF] text-[#161A3D]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.home.inwardTurnTitle}
            </h2>
            <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85 leading-relaxed">
              {uiCopy.home.inwardTurnSubtitle}
            </p>
          </div>

          {/* Graphic 3-step visual strip demonstrating color as historical encoding */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#161A3D]/20">
            <div className="bg-[#EDEBF3] text-[#161A3D] p-7 md:p-8 space-y-3 border-b md:border-b-0 md:border-r border-[#161A3D]/15">
              <div className="text-xs font-sans-ui font-bold text-[#A8323E]">
                Step 1 · Sky · c. 1500–1000 BCE
              </div>
              <div className="font-serif-latin text-xl font-semibold">
                Rigveda &amp; Samhitas
              </div>
              <p className="text-sm font-serif-latin text-[#161A3D]/85 leading-relaxed">
                Outer world: sky, rivers, fire altars, hymns, and craftsmanship. <span lang="sa-Latn" className="italic">Brahman</span> begins as a powerful poetic formulation.
              </p>
            </div>

            <div className="bg-[#3A3F7A] text-[#EDEBF3] p-7 md:p-8 space-y-3 border-b md:border-b-0 md:border-r border-[#EDEBF3]/15">
              <div className="text-xs font-sans-ui font-bold text-[#F0A9A0]">
                Step 2 · Dusk · c. 900–600 BCE
              </div>
              <div className="font-serif-latin text-xl font-semibold">
                Brahmanas &amp; Aranyakas
              </div>
              <p className="text-sm font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
                The bridge: priests map altar parts to body and cosmos; forest texts move ritual inside breath and mind.
              </p>
            </div>

            <div className="bg-[#161A3D] text-[#EDEBF3] p-7 md:p-8 space-y-3">
              <div className="text-xs font-sans-ui font-bold text-[#D99A00]">
                Step 3 · Ink · c. 700 BCE onward
              </div>
              <div className="font-serif-latin text-xl font-semibold">
                Upanishads
              </div>
              <p className="text-sm font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
                Inner witness: dialogues test what persists beneath thoughts and breath. <span lang="sa-Latn" className="italic">Ātman</span> and <span lang="sa-Latn" className="italic">brahman</span> converge.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/concepts/rta')}
              className="px-5 py-2.5 min-h-[44px] rounded-full bg-[#161A3D] text-[#EDEBF3] text-sm font-sans-ui font-bold hover:bg-[#3A3F7A] transition-colors cursor-pointer"
            >
              Experience the scroll with ṛta
            </button>
            <button
              type="button"
              onClick={() => navigate('/timeline')}
              className="px-5 py-2.5 min-h-[44px] rounded-full border border-[#161A3D]/30 text-sm font-sans-ui font-bold text-[#161A3D] hover:bg-[#161A3D]/8 transition-colors cursor-pointer"
            >
              Inspect the 6-layer timeline
            </button>
          </div>
        </div>
      </section>

      {/* 5. Graphic Catalogue Index of All 10 Concepts (non-card rows) */}
      <section className="bg-[#EDEBF3] text-[#161A3D] py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.home.catalogueTitle}
            </h2>
            <p className="text-base font-sans-ui text-[#161A3D]/75">
              {uiCopy.home.catalogueSubtitle}
            </p>
          </div>

          <div className="divide-y divide-[#161A3D]/12 border-t border-b border-[#161A3D]/12">
            {concepts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(`/concepts/${c.id}`)}
                className="w-full text-left py-5 px-2 hover:bg-[#161A3D]/5 transition-colors grid grid-cols-12 items-center gap-4 cursor-pointer group"
              >
                <div className="col-span-3 sm:col-span-2 flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        c.ui.accent_hex === '#F1E4B3' ? '#D99A00' : c.ui.accent_hex,
                    }}
                    aria-hidden="true"
                  />
                  <span lang="sa" className="font-devanagari text-2xl md:text-3xl text-[#161A3D]">
                    {c.term_devanagari}
                  </span>
                </div>

                <div className="col-span-9 sm:col-span-3">
                  <div lang="sa-Latn" className="font-serif-latin font-semibold text-lg text-[#161A3D] group-hover:text-[#3A3F7A]">
                    {c.term_iast}
                  </div>
                  <div className="text-xs font-sans-ui text-[#161A3D]/65">
                    {c.category.join(' · ')}
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-7 text-sm md:text-base font-serif-latin text-[#161A3D]/85">
                  {c.pronunciation_and_tldr.tldr}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
