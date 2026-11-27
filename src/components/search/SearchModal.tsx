import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { vedicData, extendedGlossary, normalizeForSearch } from '../../data/vedicData';
import { useExplorer } from '../../context/ExplorerContext';
import { uiCopy } from '../../i18n/uiCopy';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate } = useExplorer();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = normalizeForSearch(query);
    if (!q) {
      return {
        concepts: vedicData.concepts.slice(0, 5),
        glossary: [],
      };
    }

    const matchedConcepts = vedicData.concepts.filter((c) => {
      const hay = normalizeForSearch(
        `${c.term_iast} ${c.term_devanagari} ${c.pronunciation_and_tldr.tldr} ${c.plain_language.say_instead} ${c.plain_language.avoid_saying} ${c.category.join(' ')}`,
      );
      return hay.includes(q) || c.term_devanagari.includes(query.trim());
    });

    const matchedGlossary = extendedGlossary.filter((g) => {
      const hay = normalizeForSearch(`${g.term} ${g.plain_definition} ${g.watch_out ?? ''}`);
      return hay.includes(q);
    });

    return {
      concepts: matchedConcepts,
      glossary: matchedGlossary,
    };
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#161A3D]/75 flex items-start justify-center pt-16 md:pt-24 p-4"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search concepts and glossary"
    >
      <div
        className="bg-[#EDEBF3] text-[#161A3D] w-full max-w-2xl border border-[#161A3D]/30 shadow-none max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[#161A3D]/15">
          <Search className="w-5 h-5 text-[#161A3D]/60 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={uiCopy.search.placeholder}
            className="w-full bg-transparent text-base font-sans-ui text-[#161A3D] placeholder:text-[#161A3D]/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={uiCopy.search.close}
            className="w-10 h-10 flex items-center justify-center hover:bg-[#161A3D]/8 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-6">
          {results.concepts.length === 0 && results.glossary.length === 0 ? (
            <p className="text-sm font-sans-ui text-[#161A3D]/70 py-4">{uiCopy.search.noResults}</p>
          ) : (
            <>
              {results.concepts.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-sans-ui font-bold text-[#161A3D]/65">
                    {query ? 'Concepts' : 'Suggested concepts'}
                  </div>
                  <div className="divide-y divide-[#161A3D]/12 border-t border-b border-[#161A3D]/12">
                    {results.concepts.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/concepts/${c.id}`);
                        }}
                        className="w-full text-left py-3 px-2 hover:bg-[#161A3D]/6 flex items-baseline gap-4 transition-colors cursor-pointer"
                      >
                        <span lang="sa" className="font-devanagari text-2xl text-[#161A3D] shrink-0">
                          {c.term_devanagari}
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif-latin font-semibold text-base text-[#161A3D]">
                            <span lang="sa-Latn">{c.term_iast}</span>
                            <span className="ml-2 text-xs font-sans-ui text-[#161A3D]/65">
                              {c.pronunciation_and_tldr.phonetic_simple}
                            </span>
                          </div>
                          <p className="text-sm font-serif-latin text-[#161A3D]/80 line-clamp-1">
                            {c.pronunciation_and_tldr.tldr}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.glossary.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-sans-ui font-bold text-[#161A3D]/65">Glossary</div>
                  <div className="divide-y divide-[#161A3D]/12 border-t border-b border-[#161A3D]/12">
                    {results.glossary.map((g) => (
                      <button
                        key={g.term}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate('/glossary');
                        }}
                        className="w-full text-left py-3 px-2 hover:bg-[#161A3D]/6 transition-colors cursor-pointer"
                      >
                        <div className="font-serif-latin font-semibold text-base text-[#161A3D]">
                          {g.term}
                        </div>
                        <p className="text-sm font-serif-latin text-[#161A3D]/80">
                          {g.plain_definition}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
