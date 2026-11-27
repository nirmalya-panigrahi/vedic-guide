import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { extendedGlossary, normalizeForSearch } from '../data/vedicData';
import { companionThemes, companionNodes } from '../data/companionTerms';
import { uiCopy } from '../i18n/uiCopy';
import type { GlossaryEntry } from '../data/vedicSchema';
import { useExplorer } from '../context/ExplorerContext';

export const GlossaryPage: React.FC = () => {
  const { pathname } = useExplorer();
  const [query, setQuery] = useState('');

  // Support deep links like /glossary?term=Agni from the relationship map
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const termParam = params.get('term');
      if (termParam) {
        setQuery(termParam);
      }
    }
  }, [pathname]);

  const companionThemeByGlossaryTerm = useMemo(
    () => Object.fromEntries(companionNodes.map((n) => [n.glossary_term, n.theme])),
    [],
  );

  const { loadedEnglish, sanskritTerms } = useMemo(() => {
    const q = normalizeForSearch(query);
    const filtered = extendedGlossary.filter((entry) => {
      if (!q) return true;
      return normalizeForSearch(
        `${entry.term} ${entry.plain_definition} ${entry.watch_out ?? ''} ${
          companionThemeByGlossaryTerm[entry.term] ?? ''
        }`,
      ).includes(q);
    });

    const loaded = filtered
      .filter((e) => e.term.startsWith("'"))
      .sort((a, b) => a.term.localeCompare(b.term));

    const sanskrit = filtered
      .filter((e) => !e.term.startsWith("'"))
      .sort((a, b) => a.term.localeCompare(b.term));

    return { loadedEnglish: loaded, sanskritTerms: sanskrit };
  }, [query, companionThemeByGlossaryTerm]);

  const renderList = (entries: GlossaryEntry[]) => (
    <dl className="divide-y divide-[#161A3D]/15 border-t border-b border-[#161A3D]/15">
      {entries.map((entry) => {
        const theme = companionThemeByGlossaryTerm[entry.term];
        return (
          <div
            key={entry.term}
            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
          >
            <dt className="md:col-span-4 space-y-1">
              <div className="font-serif-latin text-xl font-semibold text-[#161A3D]">
                {entry.term}
              </div>
              {theme && (
                <div className="text-xs font-sans-ui text-[#3A3F7A]">
                  {theme}
                </div>
              )}
            </dt>
            <dd className="md:col-span-8 space-y-3">
              <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/90 leading-relaxed">
                {entry.plain_definition}
              </p>
              {entry.watch_out !== null && (
                <p className="text-sm font-sans-ui text-[#A8323E] border-t border-[#A8323E]/25 pt-2">
                  <strong>{uiCopy.glossary.watchOut}: </strong>
                  {entry.watch_out}
                </p>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );

  return (
    <div className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#161A3D]/15 pb-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
              {uiCopy.glossary.title}
            </h1>
            <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85">
              Core Sanskrit text terms, companion terms from the relationship map, and common English translation words that deserve closer inspection.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#161A3D]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={uiCopy.glossary.searchPlaceholder}
              aria-label={uiCopy.glossary.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 bg-[#F4F2F8] border border-[#161A3D]/25 text-sm font-sans-ui text-[#161A3D] placeholder:text-[#161A3D]/55"
            />
          </div>
        </div>

        {/* Quick theme filter links */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-sans-ui">
          <button
            type="button"
            onClick={() => setQuery('')}
            className={`px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${
              query === ''
                ? 'bg-[#161A3D] text-[#EDEBF3] border-[#161A3D]'
                : 'border-[#161A3D]/25 text-[#161A3D]/80 hover:border-[#161A3D]'
            }`}
          >
            All ({extendedGlossary.length})
          </button>
          {companionThemes.map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => setQuery(theme)}
              className={`px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${
                normalizeForSearch(query) === normalizeForSearch(theme)
                  ? 'bg-[#161A3D] text-[#EDEBF3] border-[#161A3D]'
                  : 'border-[#161A3D]/25 text-[#161A3D]/80 hover:border-[#161A3D]'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>

        {loadedEnglish.length === 0 && sanskritTerms.length === 0 ? (
          <p className="text-base font-sans-ui text-[#161A3D]/70 py-8">
            No glossary entries match “{query}”.
          </p>
        ) : (
          <div className="space-y-14">
            {loadedEnglish.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-serif-latin font-semibold text-[#A8323E]">
                  {uiCopy.glossary.loadedHeading}
                </h2>
                {renderList(loadedEnglish)}
              </section>
            )}

            {sanskritTerms.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-serif-latin font-semibold text-[#161A3D]">
                  {uiCopy.glossary.sanskritHeading}
                </h2>
                {renderList(sanskritTerms)}
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
