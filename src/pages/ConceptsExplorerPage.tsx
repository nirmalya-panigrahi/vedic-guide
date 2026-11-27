import React, { useState } from 'react';
import { allCategories, vedicData } from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';
import { ConceptGraph } from '../components/explorer/ConceptGraph';

export const ConceptsExplorerPage: React.FC = () => {
  const { navigate, skepticMode } = useExplorer();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'graph' | 'list'>('graph');

  const concepts = vedicData.concepts;

  return (
    <div className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#161A3D]/15 pb-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
              {uiCopy.explorer.title}
            </h1>
            <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85">
              {uiCopy.explorer.subtitle}
            </p>
          </div>

          {/* Graph / List View Switcher */}
          <div className="hidden sm:inline-flex items-center gap-1 bg-[#161A3D]/8 p-1 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('graph')}
              aria-pressed={viewMode === 'graph'}
              className={`px-4 py-2 min-h-[44px] text-xs font-sans-ui font-bold whitespace-nowrap cursor-pointer transition-colors ${
                viewMode === 'graph'
                  ? 'bg-[#161A3D] text-[#EDEBF3]'
                  : 'text-[#161A3D]/75 hover:text-[#161A3D]'
              }`}
            >
              {uiCopy.explorer.graphView}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`px-4 py-2 min-h-[44px] text-xs font-sans-ui font-bold whitespace-nowrap cursor-pointer transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#161A3D] text-[#EDEBF3]'
                  : 'text-[#161A3D]/75 hover:text-[#161A3D]'
              }`}
            >
              {uiCopy.explorer.listView}
            </button>
          </div>
        </div>

        {/* Category Filters (dim non-matching nodes in graph) */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter concepts by category"
        >
          {['All', ...allCategories].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-sans-ui font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#161A3D] text-[#EDEBF3] border-[#161A3D]'
                    : 'bg-transparent text-[#161A3D]/80 border-[#161A3D]/25 hover:border-[#161A3D]'
                }`}
              >
                {cat === 'All' ? uiCopy.explorer.allCategories : cat}
              </button>
            );
          })}
        </div>

        {/* Desktop Graph View */}
        {viewMode === 'graph' && (
          <div className="hidden sm:block">
            <ConceptGraph concepts={concepts} selectedCategory={selectedCategory} />
          </div>
        )}

        {/* Word-Strip Variable-Width List (always shown on < 600px mobile, or when List view active) */}
        <div className={viewMode === 'list' ? 'block' : 'block sm:hidden'}>
          <div className="space-y-3">
            {concepts.map((c, idx) => {
              const matches =
                selectedCategory === 'All' || c.category.includes(selectedCategory);
              // Vary strip width subtly by number of connections / historical span (not identical cards)
              const widthPercents = [96, 88, 92, 84, 98, 100, 94, 90, 96, 86];
              const stripWidth = widthPercents[idx % widthPercents.length];

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => navigate(`/concepts/${c.id}`)}
                  style={{ maxWidth: `${stripWidth}%` }}
                  className={`w-full text-left border border-[#161A3D]/20 bg-[#F4F2F8] hover:bg-[#161A3D] hover:text-[#EDEBF3] transition-colors p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group ${
                    matches ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="w-2 h-8 shrink-0 self-center"
                      style={{
                        backgroundColor:
                          c.ui.accent_hex === '#F1E4B3' ? '#D99A00' : c.ui.accent_hex,
                      }}
                      aria-hidden="true"
                    />
                    <span lang="sa" className="font-devanagari text-3xl">
                      {c.term_devanagari}
                    </span>
                    <div>
                      <div lang="sa-Latn" className="font-serif-latin text-xl font-semibold">
                        {c.term_iast}
                      </div>
                      <div className="text-xs font-sans-ui opacity-70 tabular-nums-ui">
                        {c.category.join(' · ')}
                        {skepticMode && ` · Text certainty: ${c.evidence_strength.text_reading}`}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm md:text-base font-serif-latin opacity-85 sm:max-w-md">
                    {c.pronunciation_and_tldr.tldr}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
