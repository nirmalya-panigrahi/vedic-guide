import React from 'react';
import { vedicData, normalizeForSearch } from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';

export const PronunciationPage: React.FC = () => {
  const { navigate } = useExplorer();
  const { pronunciation_guide } = vedicData;

  const findExampleConceptId = (example: string): string | null => {
    const tokens = example.split(',').map((t) => normalizeForSearch(t));
    for (const token of tokens) {
      const match = vedicData.concepts.find(
        (c) => normalizeForSearch(c.term_iast) === token,
      );
      if (match) return match.id;
    }
    return null;
  };

  return (
    <div className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
        <div className="space-y-4 max-w-3xl border-b border-[#161A3D]/15 pb-6">
          <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
            {uiCopy.pronunciation.title}
          </h1>
          <p className="text-base md:text-lg font-serif-latin text-[#161A3D]/85">
            {pronunciation_guide.intro}
          </p>
          <div className="border-t-2 border-[#D99A00] pt-3">
            <p className="text-base font-serif-latin font-medium text-[#161A3D]">
              Tip: {pronunciation_guide.tip}
            </p>
          </div>
        </div>

        {/* Print-friendly clean table */}
        <div className="overflow-x-auto border border-[#161A3D]/20 bg-[#F4F2F8]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#161A3D]/20 text-xs font-sans-ui text-[#161A3D]/70">
                <th className="py-3.5 px-5 font-bold">{uiCopy.pronunciation.symbol}</th>
                <th className="py-3.5 px-5 font-bold">{uiCopy.pronunciation.sayLike}</th>
                <th className="py-3.5 px-5 font-bold">{uiCopy.pronunciation.example}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#161A3D]/12">
              {pronunciation_guide.rules.map((rule) => {
                const targetId = findExampleConceptId(rule.example);
                return (
                  <tr key={rule.symbol} className="align-top">
                    <td lang="sa-Latn" className="py-4 px-5 font-serif-latin text-xl font-semibold whitespace-nowrap">
                      {rule.symbol}
                    </td>
                    <td className="py-4 px-5 font-serif-latin text-base text-[#161A3D]/90">
                      {rule.say_like}
                    </td>
                    <td lang="sa-Latn" className="py-4 px-5 font-serif-latin italic text-base">
                      {targetId ? (
                        <button
                          type="button"
                          onClick={() => navigate(`/concepts/${targetId}`)}
                          className="underline decoration-[#D99A00] underline-offset-4 hover:text-[#3A3F7A] cursor-pointer"
                        >
                          {rule.example}
                        </button>
                      ) : (
                        rule.example
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mandatory IAST + Devanagari Font Check Specimen (Section 4.2) */}
        <section className="border border-[#161A3D]/20 bg-[#EDEBF3] p-6 md:p-8 space-y-4">
          <h2 className="text-xl font-serif-latin font-semibold">
            {uiCopy.pronunciation.specimenTitle}
          </h2>
          <p className="text-sm font-sans-ui text-[#161A3D]/75 reading-measure">
            {uiCopy.pronunciation.specimenNote}
          </p>
          <p
            lang="sa-Latn"
            className="text-xl md:text-2xl font-serif-latin text-[#161A3D] leading-relaxed"
          >
            ṛ ṝ ḷ ṃ ḥ ṅ ñ ṭ ḍ ṇ ś ṣ ā ī ū &nbsp; ṛta satya tapas vāk prāṇa ātman brahman māyā karman manas
          </p>
          <p
            lang="sa"
            className="text-2xl md:text-3xl font-devanagari text-[#161A3D]"
          >
            ऋत सत्य तपस् वाक् प्राण आत्मन् ब्रह्मन् माया कर्मन् मनस्
          </p>
        </section>
      </div>
    </div>
  );
};
