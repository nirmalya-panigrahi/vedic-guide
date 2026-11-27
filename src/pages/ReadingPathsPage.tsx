import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { conceptsById, vedicData } from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';

interface ReadingPathsPageProps {
  selectedPathId?: string;
}

export const ReadingPathsPage: React.FC<ReadingPathsPageProps> = ({ selectedPathId }) => {
  const { navigate, visitedConcepts, toggleConceptVisited } = useExplorer();

  const paths = selectedPathId
    ? vedicData.reading_paths.filter((p) => p.id === selectedPathId)
    : vedicData.reading_paths;

  const displayPaths = paths.length > 0 ? paths : vedicData.reading_paths;

  return (
    <div className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#161A3D]/15 pb-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
              {uiCopy.paths.title}
            </h1>
            <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85">
              {uiCopy.paths.subtitle}
            </p>
          </div>

          {selectedPathId && (
            <button
              type="button"
              onClick={() => navigate('/paths')}
              className="px-4 py-2 min-h-[44px] rounded-full border border-[#161A3D]/30 text-xs font-sans-ui font-bold hover:bg-[#161A3D]/8 cursor-pointer"
            >
              View all three paths
            </button>
          )}
        </div>

        <div className="space-y-14">
          {displayPaths.map((path) => {
            const completedCount = path.order.filter((id) => visitedConcepts.has(id)).length;

            return (
              <section
                key={path.id}
                className="border border-[#161A3D]/20 bg-[#F4F2F8] p-6 md:p-10 space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#161A3D]/12 pb-5">
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="text-2xl md:text-3xl font-serif-latin font-semibold">
                      {path.label}
                    </h2>
                    <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85">
                      {path.why}
                    </p>
                  </div>

                  <div className="text-sm font-sans-ui font-bold tabular-nums-ui text-[#2E7D78] shrink-0">
                    {uiCopy.paths.progress}: {completedCount} / {path.order.length}
                  </div>
                </div>

                {/* Ordered sequence (true sequence -> numbered 01, 02...) */}
                <ol className="divide-y divide-[#161A3D]/12 border-t border-b border-[#161A3D]/12">
                  {path.order.map((conceptId, stepIdx) => {
                    const c = conceptsById[conceptId];
                    if (!c) return null;
                    const visited = visitedConcepts.has(conceptId);

                    return (
                      <li
                        key={conceptId}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-sans-ui font-bold tabular-nums-ui text-[#161A3D]/60 w-6">
                            {String(stepIdx + 1).padStart(2, '0')}
                          </span>

                          <button
                            type="button"
                            onClick={() => navigate(`/concepts/${c.id}`)}
                            className="flex items-baseline gap-3 text-left group cursor-pointer"
                          >
                            <span lang="sa" className="font-devanagari text-2xl text-[#161A3D]">
                              {c.term_devanagari}
                            </span>
                            <span
                              lang="sa-Latn"
                              className="font-serif-latin text-lg font-semibold text-[#161A3D] group-hover:underline decoration-[#D99A00] underline-offset-4"
                            >
                              {c.term_iast}
                            </span>
                            <span className="text-sm font-serif-latin text-[#161A3D]/75 hidden md:inline">
                              — {c.pronunciation_and_tldr.tldr}
                            </span>
                          </button>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => toggleConceptVisited(c.id)}
                            aria-pressed={visited}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-full text-xs font-sans-ui font-bold border transition-colors cursor-pointer ${
                              visited
                                ? 'border-[#2E7D78] text-[#2E7D78] bg-[#2E7D78]/10'
                                : 'border-[#161A3D]/25 text-[#161A3D]/70 hover:border-[#161A3D]'
                            }`}
                          >
                            {visited ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                            <span>{visited ? uiCopy.paths.visited : uiCopy.paths.notVisited}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate(`/concepts/${c.id}`)}
                            className="px-4 py-1.5 min-h-[40px] rounded-full bg-[#161A3D] text-[#EDEBF3] text-xs font-sans-ui font-bold hover:bg-[#3A3F7A] transition-colors cursor-pointer"
                          >
                            Read
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {/* Watch out for callout */}
                <div className="border-t-2 border-[#A8323E] pt-4">
                  <div className="text-xs font-sans-ui font-bold text-[#A8323E] mb-1">
                    {uiCopy.paths.watchOutFor}
                  </div>
                  <p className="text-base font-serif-latin text-[#161A3D]/90">
                    {path.watch_out_for}
                  </p>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
