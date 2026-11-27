import React, { useEffect, useState } from 'react';
import { Volume2, Share2, ChevronDown, ChevronUp, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  conceptsById,
  vedicData,
  sourcesById,
  evidenceLevelScore,
  estimateReadingMinutes,
  getReadableAccentOnSky,
} from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';
import { ConceptMotif } from '../components/graphics/ConceptMotif';
import { ArchivalPlate } from '../components/graphics/ArchivalPlate';
import { EtymologyTree } from '../components/graphics/EtymologyTree';
import { VerseStrip } from '../components/concept/VerseStrip';
import { ThenNowSlider } from '../components/concept/ThenNowSlider';
import { MythFactSection } from '../components/concept/MythFactSection';
import { ShareCardModal } from '../components/concept/ShareCardModal';

interface ConceptDetailPageProps {
  conceptId: string;
}

export const ConceptDetailPage: React.FC<ConceptDetailPageProps> = ({ conceptId }) => {
  const { navigate, skepticMode } = useExplorer();
  const concept = conceptsById[conceptId] ?? vedicData.concepts[0];
  const currentIdx = vedicData.concepts.findIndex((c) => c.id === concept.id);
  const prevConcept =
    vedicData.concepts[(currentIdx - 1 + vedicData.concepts.length) % vedicData.concepts.length];
  const nextConcept = vedicData.concepts[(currentIdx + 1) % vedicData.concepts.length];

  const [audioAvailable, setAudioAvailable] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [skepticOpen, setSkepticOpen] = useState<boolean>(skepticMode);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Sync Skeptic's corner default expansion with Skeptic mode toggle
  useEffect(() => {
    setSkepticOpen(skepticMode);
  }, [skepticMode]);

  // Check if static MP3 exists (never use browser TTS)
  useEffect(() => {
    let active = true;
    const path = `/${concept.pronunciation_and_tldr.audio_file}`;
    fetch(path, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active) {
          setAudioAvailable(res.ok && contentType.includes('audio'));
        }
      })
      .catch(() => {
        if (active) setAudioAvailable(false);
      });
    return () => {
      active = false;
    };
  }, [concept.pronunciation_and_tldr.audio_file]);

  // Mobile top reading-progress thread
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePlayAudio = () => {
    if (!audioAvailable) return;
    const audio = new Audio(`/${concept.pronunciation_and_tldr.audio_file}`);
    setAudioPlaying(true);
    audio.onended = () => setAudioPlaying(false);
    audio.onerror = () => {
      setAudioPlaying(false);
      setAudioAvailable(false);
    };
    audio.play().catch(() => {
      setAudioPlaying(false);
      setAudioAvailable(false);
    });
  };

  const titleAccentOnSky = getReadableAccentOnSky(concept.ui.accent_hex);
  const isAtman = concept.id === 'atman';
  const readingMins = estimateReadingMinutes(concept.story_or_dialogue.narrative);
  const textStrength = evidenceLevelScore(concept.evidence_strength.text_reading);
  const histStrength = evidenceLevelScore(concept.evidence_strength.historical_development);

  // JSON-LD DefinedTerm structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: `${concept.term_iast} (${concept.term_devanagari})`,
    description: concept.pronunciation_and_tldr.tldr,
    inDefinedTermSet: uiCopy.site.fullTitle,
  };

  return (
    <article className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Mobile top thread progress bar */}
      <div
        aria-hidden="true"
        className="md:hidden fixed top-14 left-0 right-0 h-0.5 z-30 bg-[#161A3D]/10"
      >
        <div
          className="h-full bg-[#D99A00]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* =========================================================
          SKY BAND (Sections 1–4): #EDEBF3 background, #161A3D ink
         ========================================================= */}
      <div className="relative surface-sky">
        {/* Saffron vertical thread along left margin (Sky -> Dusk) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 bottom-0 left-6 lg:left-10 w-0.5"
          style={{
            background: 'linear-gradient(180deg, #D99A00 0%, #F0A9A0 85%, #D99A00 100%)',
          }}
        />

        {/* 1. HERO */}
        <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[#161A3D]/12">
          <div
            aria-hidden="true"
            className="absolute right-4 top-8 w-[340px] h-[250px] md:w-[460px] md:h-[340px]"
          >
            <ConceptMotif
              conceptId={concept.id}
              accentHex={concept.ui.accent_hex}
              variant="hero"
              interactive={concept.id === 'maya'}
              className="w-full h-full"
            />
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-14 space-y-8">
            {/* Unboxed breadcrumb metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans-ui text-[#161A3D]/70">
              <button
                type="button"
                onClick={() => navigate('/concepts')}
                className="hover:text-[#161A3D] underline underline-offset-4 cursor-pointer"
              >
                Concepts
              </button>
              <span aria-hidden="true">/</span>
              <span>{concept.category.join(' · ')}</span>
              {skepticMode && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#161A3D]">
                    {concept.earliest_vedic_context.date_range}
                  </span>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-2">
                  <div
                    lang="sa"
                    className="font-devanagari text-[72px] md:text-[88px] leading-[1.45]"
                    style={{ color: titleAccentOnSky }}
                  >
                    {concept.term_devanagari}
                  </div>
                  <h1
                    lang="sa-Latn"
                    className="font-serif-latin text-[40px] md:text-[48px] font-medium text-[#161A3D] leading-tight"
                  >
                    {concept.term_iast}
                  </h1>
                  {/* 4px horizontal accent rule under the title */}
                  <div
                    className="h-1 w-32 mt-2"
                    style={{
                      backgroundColor:
                        concept.ui.accent_hex === '#F1E4B3' ? '#D99A00' : concept.ui.accent_hex,
                    }}
                  />
                </div>

                {/* Phonetic + Audio */}
                <div className="space-y-2 pt-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-sans-ui font-bold text-[#161A3D] bg-[#161A3D]/8 px-3 py-1">
                      Pronounced: {concept.pronunciation_and_tldr.phonetic_simple}
                    </span>

                    {audioAvailable && (
                      <button
                        type="button"
                        onClick={handlePlayAudio}
                        disabled={audioPlaying}
                        className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full bg-[#161A3D] text-[#EDEBF3] text-xs font-sans-ui font-bold hover:bg-[#3A3F7A] transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>{audioPlaying ? 'Playing...' : uiCopy.concept.playAudio}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setShareOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border border-[#161A3D]/25 text-xs font-sans-ui font-bold text-[#161A3D] hover:bg-[#161A3D]/8 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{uiCopy.concept.shareCard}</span>
                    </button>
                  </div>

                  {!audioAvailable && (
                    <p className="text-xs font-sans-ui text-[#161A3D]/65">
                      {uiCopy.concept.audioUnavailable}
                    </p>
                  )}

                  <p className="text-sm font-sans-ui text-[#161A3D]/80 reading-measure">
                    <strong>{uiCopy.concept.commonMispronunciation}: </strong>
                    {concept.pronunciation_and_tldr.common_mispronunciation}
                  </p>
                </div>

                {/* TL;DR */}
                <p className="text-xl md:text-2xl font-serif-latin text-[#161A3D] reading-measure leading-relaxed pt-2">
                  {concept.pronunciation_and_tldr.tldr}
                </p>

                {/* Quote card pull-quote at end of hero */}
                <blockquote className="pt-4 border-t border-[#161A3D]/15 reading-measure">
                  <p className="text-xl md:text-2xl font-serif-latin italic text-[#161A3D]/90 leading-snug">
                    “{concept.quote_card}”
                  </p>
                </blockquote>
              </div>

              {/* Graphic Visual / Archival Image Placeholder Plate */}
              <div className="lg:col-span-4 space-y-3">
                <ArchivalPlate
                  imageSrc={`/images/concepts/${concept.id}.jpg`}
                  alt={`Visual diagram for ${concept.term_iast}`}
                  figureNumber={`Plate ${String(currentIdx + 1).padStart(2, '0')}`}
                  caption={concept.ui.motif}
                  conceptId={concept.id}
                  accentHex={concept.ui.accent_hex}
                  surface="sky"
                  aspectClass="aspect-[4/3]"
                />
                {concept.id === 'maya' && (
                  <p className="text-xs font-sans-ui text-[#B03A7A] font-bold">
                    Tap the Maya geometric diagram above to align the overlapping forms.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-2 bg-[#F0A9A0]"
          />
        </section>

        {/* 2. SAY IT PLAINLY */}
        <section className="py-14 md:py-24 border-b border-[#161A3D]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.concept.sections.plain}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
              <div className="border-t-2 border-[#A8323E] pt-4 space-y-2">
                <div className="text-xs font-sans-ui font-bold text-[#A8323E]">
                  {uiCopy.concept.avoidSaying}
                </div>
                <p className="text-lg md:text-xl font-serif-latin text-[#161A3D] leading-relaxed">
                  {concept.plain_language.avoid_saying}
                </p>
              </div>

              <div className="border-t-2 border-[#2E7D78] pt-4 space-y-2">
                <div className="text-xs font-sans-ui font-bold text-[#2E7D78]">
                  {uiCopy.concept.sayInstead}
                </div>
                <p className="text-lg md:text-xl font-serif-latin text-[#161A3D] leading-relaxed">
                  {concept.plain_language.say_instead}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ETYMOLOGY */}
        <section className="py-14 md:py-24 border-b border-[#161A3D]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.concept.sections.etymology}
            </h2>
            <EtymologyTree
              rootVerb={concept.etymology.root_verb}
              literalSense={concept.etymology.literal_sense}
              cognates={concept.etymology.linguistic_cognates}
              noteOnCertainty={concept.etymology.note_on_certainty}
              accentHex={concept.ui.accent_hex}
              skepticMode={skepticMode}
            />
          </div>
        </section>

        {/* 4. EARLIEST CONTEXT */}
        <section className="py-14 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium">
              {uiCopy.concept.sections.earliest}
            </h2>
            <VerseStrip
              citation={concept.earliest_vedic_context.citation}
              textLayer={concept.earliest_vedic_context.text_layer}
              dateRange={concept.earliest_vedic_context.date_range}
              devanagari={concept.earliest_vedic_context.devanagari}
              iast={concept.earliest_vedic_context.iast}
              plainEnglish={concept.earliest_vedic_context.plain_english}
              explanation={concept.earliest_vedic_context.explanation}
              translationNote={concept.earliest_vedic_context.translation_note}
              oralNote={concept.oral_transmission_note}
            />
          </div>
        </section>
      </div>

      {/* =========================================================
          DUSK BAND (Section 5: Bridge): #3A3F7A background, #EDEBF3 ink
         ========================================================= */}
      <section className="relative surface-dusk py-14 md:py-24 border-t border-b border-[#EDEBF3]/15">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 bottom-0 left-6 lg:left-10 w-0.5"
          style={{
            background: 'linear-gradient(180deg, #F0A9A0 0%, #D99A00 50%, #161A3D 100%)',
          }}
        />

        <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-8">
          <div className="space-y-2 reading-measure">
            <div className="text-xs font-sans-ui font-bold text-[#F0A9A0]">
              The bridge across the gap · 4 stages
            </div>
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
              {uiCopy.concept.sections.bridge}
            </h2>
            <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/85">
              {concept.bridge_to_upanishads.intro}
            </p>
          </div>

          {/* 4-step vertical stepper along the saffron thread */}
          <ol className="relative space-y-8 border-l-2 border-[#D99A00] pl-6 md:pl-8 ml-2 reading-measure">
            {concept.bridge_to_upanishads.steps.map((step, idx) => (
              <li key={`${step.stage}-${idx}`} className="relative space-y-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] md:-left-[43px] top-0.5 w-5 h-5 rounded-full bg-[#D99A00] text-[#161A3D] text-[11px] font-sans-ui font-bold tabular-nums-ui flex items-center justify-center"
                >
                  {idx + 1}
                </span>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif-latin text-xl font-semibold text-[#EDEBF3]">
                    {step.stage}
                  </span>
                  <span className="text-xs font-sans-ui text-[#F0A9A0] tabular-nums-ui">
                    {step.text_layer}
                  </span>
                  <span className="text-xs font-sans-ui text-[#EDEBF3]/75 tabular-nums-ui">
                    · {step.approx_date}
                  </span>
                </div>

                <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/92 leading-relaxed">
                  {step.what_changed}
                </p>

                {step.anchor_text !== null && (
                  <p
                    lang="sa-Latn"
                    className="pt-1 font-serif-latin italic text-sm md:text-base text-[#F1E4B3]"
                  >
                    “{step.anchor_text}”
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =========================================================
          INK BAND (Sections 6–11): #161A3D background, #EDEBF3 ink
         ========================================================= */}
      <div className="relative surface-ink">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-0 bottom-0 left-6 lg:left-10 w-0.5 bg-[#D99A00]/65"
        />

        {/* 6. UPANISHADIC EVOLUTION */}
        <section className="py-14 md:py-24 border-b border-[#EDEBF3]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-8">
            <div className="space-y-2 reading-measure">
              <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
                {uiCopy.concept.sections.upanishad}
              </h2>
              <p className="text-xs font-sans-ui text-[#EDEBF3]/70 tabular-nums-ui">
                {concept.upanishadic_evolution.primary_reference} · {concept.upanishadic_evolution.approx_date}
              </p>
            </div>

            <ThenNowSlider
              rigvedaRef={`${concept.earliest_vedic_context.citation} (${concept.earliest_vedic_context.date_range})`}
              rigvedaText={concept.earliest_vedic_context.explanation}
              upanishadRef={concept.upanishadic_evolution.primary_reference}
              upanishadText={concept.upanishadic_evolution.shift_summary}
              accentHex={concept.ui.accent_hex}
            />

            <div className="space-y-3 pt-2 reading-measure">
              <div className="text-xs font-sans-ui font-bold text-[#D99A00]">
                {uiCopy.concept.keyPassages}
              </div>
              <dl className="divide-y divide-[#EDEBF3]/12 border-t border-b border-[#EDEBF3]/12">
                {concept.upanishadic_evolution.key_passages.map((kp) => (
                  <div key={kp.ref} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <dt className="sm:col-span-4 text-sm font-sans-ui font-bold text-[#F0A9A0] tabular-nums-ui">
                      {kp.ref}
                    </dt>
                    <dd className="sm:col-span-8 text-base font-serif-latin text-[#EDEBF3]/90">
                      {kp.gloss}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 7. STORY OR DIALOGUE (Centred layout exclusively for Ātman per Section 6.1/7) */}
        <section className="relative py-14 md:py-24 border-b border-[#EDEBF3]/12 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14">
            <div className={`relative ${isAtman ? 'mx-auto text-center max-w-[68ch]' : 'reading-measure'}`}>
              {/* Quiet background motif behind story title */}
              <div
                aria-hidden="true"
                className={`absolute -top-8 ${isAtman ? 'left-1/2 -translate-x-1/2' : 'left-0'} w-64 h-44 pointer-events-none`}
              >
                <ConceptMotif
                  conceptId={concept.id}
                  accentHex={concept.ui.accent_hex}
                  variant="story"
                  className="w-full h-full"
                />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="text-xs font-sans-ui text-[#D99A00] tabular-nums-ui">
                  {concept.story_or_dialogue.source} · {readingMins} {uiCopy.concept.minRead}
                </div>
                <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
                  {concept.story_or_dialogue.title}
                </h2>
                <p className="text-lg font-serif-latin text-[#EDEBF3]/92 leading-[1.75]">
                  {concept.story_or_dialogue.narrative}
                </p>

                {concept.story_or_dialogue.story_note && (
                  <p className="pt-3 border-t border-[#EDEBF3]/12 text-sm font-sans-ui text-[#EDEBF3]/80">
                    <strong>Note: </strong>
                    {concept.story_or_dialogue.story_note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 8. MYTH VS FACT */}
        <section className="py-14 md:py-24 border-b border-[#EDEBF3]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-6">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
              {uiCopy.concept.sections.myths}
            </h2>
            <MythFactSection items={concept.myths_and_fact_checks} />
          </div>
        </section>

        {/* 9. SKEPTIC'S CORNER (Lifted Ink surface #1E2350 + margin note) */}
        <section className="py-14 md:py-24 border-b border-[#EDEBF3]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14">
            <div className="bg-[#1E2350] border border-[#EDEBF3]/20 p-6 md:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EDEBF3]/15 pb-4">
                <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
                  {uiCopy.concept.sections.skeptic}
                </h2>
                <button
                  type="button"
                  onClick={() => setSkepticOpen((o) => !o)}
                  aria-expanded={skepticOpen}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full border border-[#EDEBF3]/30 text-xs font-sans-ui font-bold text-[#EDEBF3] hover:bg-[#EDEBF3]/10 transition-colors cursor-pointer"
                >
                  <span>{skepticOpen ? 'Collapse details' : 'Expand details'}</span>
                  {skepticOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Main Q&A */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs font-sans-ui text-[#F0A9A0]">
                      Reader question
                    </div>
                    <p className="text-xl md:text-2xl font-serif-latin italic text-[#EDEBF3] leading-snug">
                      “{concept.skeptics_corner.question}”
                    </p>
                    <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/92 leading-relaxed pt-1">
                      {concept.skeptics_corner.answer}
                    </p>
                  </div>

                  {skepticOpen && (
                    <div className="space-y-6 pt-6 border-t border-[#EDEBF3]/15">
                      {/* Modern usage check */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1.5 border-t border-[#F08A95]/50 pt-3">
                          <div className="text-xs font-sans-ui font-bold text-[#F08A95]">
                            {uiCopy.concept.commonClaim}
                          </div>
                          <p className="text-sm md:text-base font-serif-latin text-[#EDEBF3]/90">
                            {concept.modern_usage_check.common_claim}
                          </p>
                        </div>
                        <div className="space-y-1.5 border-t border-[#62C3BC]/50 pt-3">
                          <div className="text-xs font-sans-ui font-bold text-[#62C3BC]">
                            {uiCopy.concept.whatTextSupports}
                          </div>
                          <p className="text-sm md:text-base font-serif-latin text-[#EDEBF3]/90">
                            {concept.modern_usage_check.reality_check}
                          </p>
                        </div>
                      </div>

                      {/* Scholarly debates */}
                      <div className="space-y-2">
                        <div className="text-xs font-sans-ui font-bold text-[#D99A00]">
                          {uiCopy.concept.scholarlyDebates}
                        </div>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-base font-serif-latin text-[#EDEBF3]/90">
                          {concept.scholarly_debates.map((debate) => (
                            <li key={debate}>{debate}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Margin note + Evidence Strength Meters */}
                <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#EDEBF3]/15 pt-6 lg:pt-0 lg:pl-6 space-y-6">
                  <div className="space-y-1 text-xs font-sans-ui text-[#EDEBF3]/80">
                    <div>
                      <span className="text-[#EDEBF3]/60">{uiCopy.skeptic.vaguenessBefore}: </span>
                      <span className="font-bold text-[#EDEBF3]">{concept.skeptics_corner.vagueness_before}</span>
                    </div>
                    <div>
                      <span className="text-[#EDEBF3]/60">{uiCopy.skeptic.statusAfter}: </span>
                      <span className="font-bold text-[#62C3BC]">{concept.skeptics_corner.status_after}</span>
                    </div>
                  </div>

                  {/* Two Evidence Strength Meters (readable without color) */}
                  <div className="space-y-4 pt-4 border-t border-[#EDEBF3]/15">
                    <div className="text-xs font-sans-ui font-bold text-[#D99A00]">
                      {uiCopy.skeptic.evidenceTitle}
                    </div>

                    {[
                      { name: uiCopy.skeptic.textReading, data: textStrength },
                      { name: uiCopy.skeptic.historicalDev, data: histStrength },
                    ].map((meter) => (
                      <div key={meter.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-sans-ui tabular-nums-ui">
                          <span className="text-[#EDEBF3]/85">{meter.name}</span>
                          <span className="font-bold text-[#EDEBF3]">{meter.data.label}</span>
                        </div>
                        <div
                          className="h-2 bg-[#161A3D] border border-[#EDEBF3]/20 overflow-hidden"
                          role="progressbar"
                          aria-label={meter.name}
                          aria-valuenow={meter.data.value}
                          aria-valuemin={0}
                          aria-valuemax={meter.data.max}
                        >
                          <div
                            className="h-full bg-[#62C3BC]"
                            style={{ width: `${(meter.data.value / meter.data.max) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}

                    <p className="text-xs font-sans-ui text-[#EDEBF3]/75 leading-relaxed">
                      {concept.evidence_strength.note}
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* 10. GLOBAL PARALLELS (Caution ALWAYS visible above parallel concepts) */}
        <section className="py-14 md:py-24 border-b border-[#EDEBF3]/12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-5 reading-measure">
            <h2 className="text-2xl md:text-3xl font-serif-latin font-medium text-[#EDEBF3]">
              {uiCopy.concept.sections.parallels}
            </h2>
            <p className="text-sm font-sans-ui font-bold text-[#F0A9A0]">
              {concept.global_comparative_notes.caution}
            </p>
            <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
              {concept.global_comparative_notes.parallel_concepts}
            </p>
            {concept.global_comparative_notes.closest_historical_relative && (
              <p className="text-sm md:text-base font-serif-latin text-[#62C3BC] pt-2 border-t border-[#EDEBF3]/12">
                <strong>{uiCopy.concept.closestRelative}: </strong>
                {concept.global_comparative_notes.closest_historical_relative}
              </p>
            )}
          </div>
        </section>

        {/* 11. KEEP READING */}
        <section className="py-14 md:py-24">
          <div className="max-w-[1200px] mx-auto px-4 md:px-14 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-6 space-y-4">
                <h2 className="text-xl font-serif-latin font-medium text-[#EDEBF3]">
                  {uiCopy.concept.relatedConcepts}
                </h2>
                <div className="divide-y divide-[#EDEBF3]/15 border-t border-b border-[#EDEBF3]/15">
                  {concept.related_concepts.map((relId) => {
                    const rel = conceptsById[relId];
                    if (!rel) return null;
                    return (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => navigate(`/concepts/${rel.id}`)}
                        className="w-full text-left py-4 flex items-center justify-between gap-4 hover:bg-[#EDEBF3]/5 px-2 transition-colors cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span lang="sa" className="font-devanagari text-2xl text-[#F0A9A0]">
                            {rel.term_devanagari}
                          </span>
                          <span lang="sa-Latn" className="font-serif-latin text-lg text-[#EDEBF3]">
                            {rel.term_iast}
                          </span>
                        </div>
                        <span className="text-xs font-sans-ui text-[#D99A00]">
                          Open →
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-6 space-y-4">
                <h2 className="text-xl font-serif-latin font-medium text-[#EDEBF3]">
                  {uiCopy.concept.sources}
                </h2>
                <ul className="space-y-3 text-sm font-serif-latin text-[#EDEBF3]/85 leading-relaxed">
                  {concept.further_reading.map((srcId) => (
                    <li key={srcId} className="pb-3 border-b border-[#EDEBF3]/10">
                      {sourcesById[srcId] ?? srcId}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Previous / Next Concept Links */}
            <div className="pt-8 border-t border-[#EDEBF3]/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => navigate(`/concepts/${prevConcept.id}`)}
                className="inline-flex items-center gap-3 px-4 py-2.5 min-h-[44px] border border-[#EDEBF3]/25 hover:bg-[#EDEBF3]/10 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D99A00]" />
                <div className="text-left">
                  <div className="text-[11px] font-sans-ui text-[#EDEBF3]/65">
                    {uiCopy.concept.prevConcept}
                  </div>
                  <div lang="sa-Latn" className="text-sm font-serif-latin text-[#EDEBF3]">
                    {prevConcept.term_devanagari} {prevConcept.term_iast}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate(`/concepts/${nextConcept.id}`)}
                className="inline-flex items-center gap-3 px-4 py-2.5 min-h-[44px] border border-[#EDEBF3]/25 hover:bg-[#EDEBF3]/10 transition-colors cursor-pointer"
              >
                <div className="text-right">
                  <div className="text-[11px] font-sans-ui text-[#EDEBF3]/65">
                    {uiCopy.concept.nextConcept}
                  </div>
                  <div lang="sa-Latn" className="text-sm font-serif-latin text-[#EDEBF3]">
                    {nextConcept.term_devanagari} {nextConcept.term_iast}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D99A00]" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {shareOpen && (
        <ShareCardModal concept={concept} onClose={() => setShareOpen(false)} />
      )}
    </article>
  );
};
