import React, { useMemo, useState } from 'react';
import type { VedicConcept } from '../../data/vedicSchema';
import { useExplorer } from '../../context/ExplorerContext';

interface ConceptGraphProps {
  concepts: VedicConcept[];
  selectedCategory: string;
}

// Curated geometric positions across a 960x540 constellation canvas so zero labels collide
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  rta: { x: 210, y: 120 },
  satya: { x: 460, y: 92 },
  tapas: { x: 145, y: 310 },
  vak: { x: 705, y: 128 },
  prana: { x: 350, y: 410 },
  atman: { x: 525, y: 330 },
  brahman: { x: 645, y: 245 },
  maya: { x: 340, y: 210 },
  karman: { x: 185, y: 445 },
  manas: { x: 765, y: 385 },
};

export const ConceptGraph: React.FC<ConceptGraphProps> = ({ concepts, selectedCategory }) => {
  const { navigate } = useExplorer();
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const conceptMap = useMemo(
    () => Object.fromEntries(concepts.map((c) => [c.id, c])),
    [concepts],
  );

  // Deduplicate edges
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

  return (
    <div className="space-y-4">
      <div className="border border-[#161A3D]/20 bg-[#F4F2F8] relative">
        <svg
          viewBox="0 0 920 520"
          className="w-full h-auto block"
          role="group"
          aria-label="Interactive concept relationship graph. Use Tab to move between concepts and Enter to open."
        >
          {/* Subtle coordinate hairlines */}
          <line x1="0" y1="260" x2="920" y2="260" stroke="#161A3D" strokeOpacity="0.06" />
          <line x1="460" y1="0" x2="460" y2="520" stroke="#161A3D" strokeOpacity="0.06" />
          <circle cx="460" cy="260" r="175" fill="none" stroke="#161A3D" strokeOpacity="0.06" strokeDasharray="4 6" />

          {/* Edges */}
          {edges.map(({ from, to }) => {
            const p1 = NODE_POSITIONS[from];
            const p2 = NODE_POSITIONS[to];
            if (!p1 || !p2) return null;

            const cFrom = conceptMap[from];
            const cTo = conceptMap[to];
            const categoryMatches =
              selectedCategory === 'All' ||
              cFrom.category.includes(selectedCategory) ||
              cTo.category.includes(selectedCategory);

            const isHighlighted =
              focusedId !== null && (from === focusedId || to === focusedId);

            const opacity = focusedId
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

          {/* Nodes */}
          {concepts.map((c) => {
            const pos = NODE_POSITIONS[c.id];
            if (!pos) return null;

            const matchesCategory =
              selectedCategory === 'All' || c.category.includes(selectedCategory);
            const isFocused = focusedId === c.id;
            const isConnected =
              focusedId !== null &&
              (c.id === focusedId || conceptMap[focusedId]?.related_concepts.includes(c.id));

            // Dim non-matching nodes instead of removing them so graph never reshuffles
            const nodeOpacity = focusedId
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
                onMouseEnter={() => setFocusedId(c.id)}
                onMouseLeave={() => setFocusedId(null)}
                onFocus={() => setFocusedId(c.id)}
                onBlur={() => setFocusedId(null)}
                onClick={() => navigate(`/concepts/${c.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/concepts/${c.id}`);
                  }
                }}
              >
                {/* Outer accent orbit when focused */}
                {isFocused && (
                  <circle
                    r={44}
                    fill="none"
                    stroke="#D99A00"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                )}
                <circle
                  r={36}
                  fill={isFocused ? '#161A3D' : '#EDEBF3'}
                  stroke={ringColor}
                  strokeWidth={isFocused ? 3 : 2.2}
                />
                <text
                  y={-2}
                  textAnchor="middle"
                  fill={isFocused ? '#EDEBF3' : '#161A3D'}
                  fontSize="20"
                  className="font-devanagari"
                >
                  {c.term_devanagari}
                </text>
                <text
                  y={18}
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
      <div className="min-h-[68px] border border-[#161A3D]/15 bg-[#EDEBF3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
              Click or press Enter to open →
            </span>
          </>
        ) : (
          <p className="text-xs font-sans-ui text-[#161A3D]/70">
            Hover or focus any node to highlight its direct connections across the ten concepts.
          </p>
        )}
      </div>
    </div>
  );
};
