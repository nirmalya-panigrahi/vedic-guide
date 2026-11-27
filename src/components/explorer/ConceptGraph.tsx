import React, { useMemo, useState } from 'react';
import type { VedicConcept } from '../../data/vedicSchema';
import {
  COMPANION_THEME_COLORS,
  companionNodes,
  companionThemes,
  type CompanionNode,
  type CompanionTheme,
} from '../../data/companionTerms';
import { extendedGlossary } from '../../data/vedicData';
import { useExplorer } from '../../context/ExplorerContext';

interface ConceptGraphProps {
  concepts: VedicConcept[];
  selectedCategory: string;
}

// Primary 10 concept positions on a spacious 1000x620 constellation canvas
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  rta: { x: 230, y: 155 },
  satya: { x: 465, y: 145 },
  tapas: { x: 155, y: 340 },
  vak: { x: 735, y: 145 },
  prana: { x: 365, y: 445 },
  atman: { x: 520, y: 380 },
  brahman: { x: 640, y: 275 },
  maya: { x: 330, y: 255 },
  karman: { x: 225, y: 485 },
  manas: { x: 815, y: 405 },
};

// Companion 15 small-word satellite positions (spaced >= 95px from neighbors)
const COMPANION_POSITIONS: Record<string, { x: number; y: number; labelDy?: number }> = {
  // Ritual
  agni: { x: 95, y: 105 },
  soma: { x: 205, y: 58 },
  yajna: { x: 118, y: 210 },
  mantra: { x: 868, y: 118 },
  // Cosmic origin
  purusa: { x: 365, y: 62 },
  prajapati: { x: 475, y: 255 },
  kama: { x: 600, y: 62 },
  // Ethics
  dharma: { x: 88, y: 435 },
  ahimsa: { x: 115, y: 555 },
  sraddha: { x: 335, y: 565 },
  // Liberation and knowledge
  vidya: { x: 595, y: 175 },
  samsara: { x: 455, y: 560 },
  moksa: { x: 585, y: 520 },
  // Practice and sound
  om: { x: 860, y: 245 },
  yoga: { x: 775, y: 535 },
};

export const ConceptGraph: React.FC<ConceptGraphProps> = ({ concepts, selectedCategory }) => {
  const { navigate } = useExplorer();
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [focusedCompanion, setFocusedCompanion] = useState<CompanionNode | null>(null);

  const conceptMap = useMemo(
    () => Object.fromEntries(concepts.map((c) => [c.id, c])),
    [concepts],
  );

  const glossaryMap = useMemo(
    () => Object.fromEntries(extendedGlossary.map((g) => [g.term, g])),
    [],
  );

  const isCompanionThemeFilter = companionThemes.includes(selectedCategory as CompanionTheme);

  const primaryMatches = (c: VedicConcept): boolean => {
    if (selectedCategory === 'All') return true;
    if (c.category.includes(selectedCategory)) return true;
    if (isCompanionThemeFilter) {
      return companionNodes.some(
        (n) => n.theme === selectedCategory && n.connected_to.includes(c.id),
      );
    }
    return false;
  };

  const companionMatches = (comp: CompanionNode): boolean => {
    if (selectedCategory === 'All') return true;
    if (comp.theme === selectedCategory) return true;
    if (isCompanionThemeFilter) return false;
    return comp.connected_to.some((id) => conceptMap[id]?.category.includes(selectedCategory));
  };

  // Deduplicate primary-to-primary edges
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ from: string; to: string }> = [];
    for (const c of concepts) {
      for (const rel of c.related_concepts) {
        if (!conceptMap[rel]) continue;
        const pair = [c.id, rel].sort().join('--');
        if (!seen.has(pair)) {
          seen.add(pair);
          list.push({ from: c.id, to: rel });
        }
      }
    }
    return list;
  }, [concepts, conceptMap]);

  const activeConcept = focusedId ? conceptMap[focusedId] : null;
  const activeGlossary = focusedCompanion
    ? glossaryMap[focusedCompanion.glossary_term]
    : null;

  return (
    <div className="space-y-4">
      <div className="border border-[#161A3D]/20 bg-[#F4F2F8] relative">
        <svg
          viewBox="0 0 1000 620"
          className="w-full h-auto block"
          role="group"
          aria-label="Interactive concept relationship graph with ten primary concepts and fifteen companion terms."
        >
          {/* Subtle coordinate hairlines */}
          <line x1="0" y1="310" x2="1000" y2="310" stroke="#161A3D" strokeOpacity="0.06" />
          <line x1="500" y1="0" x2="500" y2="620" stroke="#161A3D" strokeOpacity="0.06" />
          <circle cx="500" cy="310" r="215" fill="none" stroke="#161A3D" strokeOpacity="0.06" strokeDasharray="4 6" />

          {/* Companion-to-Primary dashed tether edges */}
          {companionNodes.map((comp) => {
            const pComp = COMPANION_POSITIONS[comp.id];
            if (!pComp) return null;
            const compMatches = companionMatches(comp);

            return comp.connected_to.map((targetId) => {
              const pTarget = NODE_POSITIONS[targetId];
              const cTarget = conceptMap[targetId];
              if (!pTarget || !cTarget) return null;

              const isHighlighted =
                focusedCompanion?.id === comp.id || focusedId === targetId;
              const edgeMatches =
                selectedCategory === 'All' || (compMatches && primaryMatches(cTarget));

              const opacity = focusedCompanion
                ? focusedCompanion.id === comp.id
                  ? 0.85
                  : 0.08
                : focusedId
                  ? focusedId === targetId
                    ? 0.75
                    : 0.08
                  : edgeMatches
                    ? isCompanionThemeFilter
                      ? 0.55
                      : 0.28
                    : 0.07;

              return (
                <line
                  key={`${comp.id}--${targetId}`}
                  x1={pComp.x}
                  y1={pComp.y}
                  x2={pTarget.x}
                  y2={pTarget.y}
                  stroke={
                    isHighlighted || (isCompanionThemeFilter && edgeMatches)
                      ? COMPANION_THEME_COLORS[comp.theme]
                      : '#161A3D'
                  }
                  strokeWidth={isHighlighted ? 1.8 : 1}
                  strokeDasharray="3 3"
                  strokeOpacity={opacity}
                />
              );
            });
          })}

          {/* Primary-to-Primary Edges */}
          {edges.map(({ from, to }) => {
            const p1 = NODE_POSITIONS[from];
            const p2 = NODE_POSITIONS[to];
            if (!p1 || !p2) return null;

            const cFrom = conceptMap[from];
            const cTo = conceptMap[to];
            const categoryMatches =
              selectedCategory === 'All' ||
              primaryMatches(cFrom) ||
              primaryMatches(cTo);

            const isHighlighted =
              focusedId !== null && (from === focusedId || to === focusedId);

            const opacity = focusedCompanion
              ? 0.1
              : focusedId
                ? isHighlighted
                  ? 0.9
                  : 0.1
                : categoryMatches
                  ? 0.32
                  : 0.08;

            const strokeColor = isHighlighted
              ? conceptMap[focusedId]?.ui.accent_hex === '#F1E4B3'
                ? '#D99A00'
                : conceptMap[focusedId]?.ui.accent_hex || '#161A3D'
              : '#161A3D';

            return (
              <line
                key={`${from}-${to}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={strokeColor}
                strokeWidth={isHighlighted ? 2.4 : 1.25}
                strokeOpacity={opacity}
              />
            );
          })}

          {/* 15 Companion Small-Word Satellite Nodes */}
          {companionNodes.map((comp) => {
            const pos = COMPANION_POSITIONS[comp.id];
            if (!pos) return null;

            const matchesFilter = companionMatches(comp);
            const isCompFocused = focusedCompanion?.id === comp.id;
            const connectedToFocusedPrimary =
              focusedId !== null && comp.connected_to.includes(focusedId);

            const nodeOpacity = focusedCompanion
              ? isCompFocused
                ? 1
                : 0.2
              : focusedId
                ? connectedToFocusedPrimary
                  ? 1
                  : 0.2
                : matchesFilter
                  ? 0.95
                  : 0.18;

            const color = COMPANION_THEME_COLORS[comp.theme];

            return (
              <g
                key={comp.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                opacity={nodeOpacity}
                className="cursor-pointer transition-opacity duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${comp.term_iast} (${comp.theme}): open glossary definition`}
                onMouseEnter={() => {
                  setFocusedId(null);
                  setFocusedCompanion(comp);
                }}
                onMouseLeave={() => setFocusedCompanion(null)}
                onFocus={() => {
                  setFocusedId(null);
                  setFocusedCompanion(comp);
                }}
                onBlur={() => setFocusedCompanion(null)}
                onClick={() => navigate(`/glossary?term=${encodeURIComponent(comp.glossary_term)}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/glossary?term=${encodeURIComponent(comp.glossary_term)}`);
                  }
                }}
              >
                <circle
                  r={isCompFocused ? 11 : 8}
                  fill={isCompFocused ? color : '#EDEBF3'}
                  stroke={color}
                  strokeWidth={2}
                />
                <text
                  y={22}
                  textAnchor="middle"
                  fill="#161A3D"
                  fontSize="12.5"
                  fontWeight={isCompFocused ? '700' : '500'}
                  fontStyle="italic"
                  className="font-serif-latin"
                >
                  {comp.term_iast}
                </text>
              </g>
            );
          })}

          {/* 10 Primary Concept Nodes */}
          {concepts.map((c) => {
            const pos = NODE_POSITIONS[c.id];
            if (!pos) return null;

            const matchesCategory = primaryMatches(c);
            const isFocused = focusedId === c.id;
            const isConnected =
              (focusedId !== null &&
                (c.id === focusedId || conceptMap[focusedId]?.related_concepts.includes(c.id))) ||
              (focusedCompanion !== null && focusedCompanion.connected_to.includes(c.id));

            const nodeOpacity =
              focusedId !== null || focusedCompanion !== null
                ? isConnected
                  ? 1
                  : 0.22
                : matchesCategory
                  ? 1
                  : 0.22;

            const ringColor = c.ui.accent_hex === '#F1E4B3' ? '#D99A00' : c.ui.accent_hex;

            return (
              <g
                key={c.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                opacity={nodeOpacity}
                className="cursor-pointer transition-opacity duration-200"
                role="button"
                tabIndex={0}
                aria-label={`${c.term_iast} (${c.term_devanagari}): ${c.pronunciation_and_tldr.tldr}`}
                onMouseEnter={() => {
                  setFocusedCompanion(null);
                  setFocusedId(c.id);
                }}
                onMouseLeave={() => setFocusedId(null)}
                onFocus={() => {
                  setFocusedCompanion(null);
                  setFocusedId(c.id);
                }}
                onBlur={() => setFocusedId(null)}
                onClick={() => navigate(`/concepts/${c.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/concepts/${c.id}`);
                  }
                }}
              >
                {isFocused && (
                  <circle
                    r={42}
                    fill="none"
                    stroke="#D99A00"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                )}
                <circle
                  r={34}
                  fill={isFocused ? '#161A3D' : '#EDEBF3'}
                  stroke={ringColor}
                  strokeWidth={isFocused ? 3 : 2.2}
                />
                <text
                  y={-2}
                  textAnchor="middle"
                  fill={isFocused ? '#EDEBF3' : '#161A3D'}
                  fontSize="19"
                  className="font-devanagari"
                >
                  {c.term_devanagari}
                </text>
                <text
                  y={17}
                  textAnchor="middle"
                  fill={isFocused ? '#F0A9A0' : '#161A3D'}
                  fontSize="12"
                  fontStyle="italic"
                  className="font-serif-latin"
                >
                  {c.term_iast}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live focus preview strip below graph */}
      <div className="min-h-[76px] border border-[#161A3D]/15 bg-[#EDEBF3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {activeConcept ? (
          <>
            <div className="space-y-0.5">
              <div className="flex items-baseline gap-2.5">
                <span lang="sa" className="font-devanagari text-xl text-[#161A3D]">
                  {activeConcept.term_devanagari}
                </span>
                <span lang="sa-Latn" className="font-serif-latin font-semibold text-base text-[#161A3D]">
                  {activeConcept.term_iast}
                </span>
                <span className="text-xs font-sans-ui text-[#161A3D]/65">
                  · {activeConcept.category.join(' / ')}
                </span>
              </div>
              <p className="text-sm font-serif-latin text-[#161A3D]/85">
                {activeConcept.pronunciation_and_tldr.tldr}
              </p>
            </div>
            <span className="text-xs font-sans-ui font-bold text-[#3A3F7A] whitespace-nowrap">
              Open concept dossier →
            </span>
          </>
        ) : focusedCompanion && activeGlossary ? (
          <>
            <div className="space-y-0.5">
              <div className="flex items-baseline gap-2.5">
                <span lang="sa" className="font-devanagari text-lg text-[#161A3D]">
                  {focusedCompanion.term_devanagari}
                </span>
                <span lang="sa-Latn" className="font-serif-latin font-semibold text-base text-[#161A3D]">
                  {focusedCompanion.term_iast}
                </span>
                <span
                  className="text-xs font-sans-ui font-bold"
                  style={{ color: COMPANION_THEME_COLORS[focusedCompanion.theme] }}
                >
                  · {focusedCompanion.theme}
                </span>
              </div>
              <p className="text-sm font-serif-latin text-[#161A3D]/85">
                {activeGlossary.plain_definition}
              </p>
            </div>
            <span className="text-xs font-sans-ui font-bold text-[#3A3F7A] whitespace-nowrap">
              View in glossary →
            </span>
          </>
        ) : (
          <p className="text-xs font-sans-ui text-[#161A3D]/70">
            Hover or focus any primary concept (large circle) or companion term (small dot) to inspect its connections and definitions.
          </p>
        )}
      </div>
    </div>
  );
};
