import React from 'react';
import { vedicData } from '../data/vedicData';
import { useExplorer } from '../context/ExplorerContext';
import { uiCopy } from '../i18n/uiCopy';

export const MethodPage: React.FC = () => {
  const { navigate } = useExplorer();
  const { meta } = vedicData;
  const { skeptic_audit } = meta;

  return (
    <div>
      {/* Sky: Editorial Principles & Caveats */}
      <section className="bg-[#EDEBF3] text-[#161A3D] py-12 md:py-20 border-b border-[#161A3D]/12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-serif-latin font-medium">
              {uiCopy.method.title}
            </h1>
            <p className="text-lg font-serif-latin text-[#161A3D]/85 leading-relaxed">
              {meta.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-serif-latin font-semibold">
                {uiCopy.method.principles}
              </h2>
              <ol className="divide-y divide-[#161A3D]/12 border-t border-b border-[#161A3D]/12">
                {meta.editorial_principles.map((principle, i) => (
                  <li key={principle} className="py-4 flex items-baseline gap-4">
                    <span className="text-xs font-sans-ui font-bold tabular-nums-ui text-[#A8323E] shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base md:text-lg font-serif-latin text-[#161A3D]/90">
                      {principle}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#161A3D]/20 bg-[#F4F2F8] p-6 space-y-2">
                <h2 className="text-lg font-serif-latin font-semibold">
                  {uiCopy.method.datingCaveat}
                </h2>
                <p className="text-sm md:text-base font-serif-latin text-[#161A3D]/85 leading-relaxed">
                  {meta.dating_caveat}
                </p>
              </div>

              <div className="border border-[#161A3D]/20 bg-[#F4F2F8] p-6 space-y-2">
                <h2 className="text-lg font-serif-latin font-semibold">
                  {uiCopy.method.verificationNote}
                </h2>
                <p className="text-sm md:text-base font-serif-latin text-[#161A3D]/85 leading-relaxed">
                  {meta.verification_note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dusk: Skeptic Audit */}
      <section className="surface-dusk py-14 md:py-20 border-b border-[#EDEBF3]/15">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 space-y-10">
          <div className="space-y-4 reading-measure">
            <h2 className="text-2xl md:text-4xl font-serif-latin font-medium">
              {uiCopy.method.auditTitle}
            </h2>
            <p className="text-lg font-serif-latin italic text-[#F0A9A0]">
              “{skeptic_audit.question}”
            </p>
            <p className="text-base md:text-lg font-serif-latin text-[#EDEBF3]/90 leading-relaxed">
              {skeptic_audit.summary}
            </p>
          </div>

          {/* 3 Personas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skeptic_audit.personas.map((persona) => (
              <div key={persona.id} className="border border-[#EDEBF3]/20 bg-[#31366A] p-6 space-y-2">
                <h3 className="text-lg font-serif-latin font-semibold text-[#EDEBF3]">
                  {persona.label}
                </h3>
                <p className="text-sm font-serif-latin text-[#EDEBF3]/85 leading-relaxed">
                  {persona.stance}
                </p>
              </div>
            ))}
          </div>

          {/* Per-term vagueness table */}
          <div className="space-y-4">
            <h3 className="text-xl font-serif-latin font-semibold">
              {uiCopy.method.termRatings}
            </h3>
            <div className="overflow-x-auto border border-[#EDEBF3]/20 bg-[#31366A]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EDEBF3]/20 text-xs font-sans-ui text-[#F0A9A0]">
                    <th className="py-3 px-4 font-bold">Term</th>
                    <th className="py-3 px-4 font-bold">Vagueness (v1)</th>
                    <th className="py-3 px-4 font-bold">Issue identified</th>
                    <th className="py-3 px-4 font-bold">Fix applied (v2)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDEBF3]/12 text-sm font-serif-latin">
                  {skeptic_audit.term_ratings.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="py-3.5 px-4 font-bold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => navigate(`/concepts/${row.id}`)}
                          className="underline decoration-[#D99A00] underline-offset-4 hover:text-[#F0A9A0] cursor-pointer"
                        >
                          {row.id}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 font-sans-ui text-xs text-[#F1E4B3] whitespace-nowrap">
                        {row.vagueness}
                      </td>
                      <td className="py-3.5 px-4 text-[#EDEBF3]/90">{row.why}</td>
                      <td className="py-3.5 px-4 text-[#EDEBF3]/90">{row.fix_applied}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Jump Findings */}
          <div className="space-y-4 reading-measure">
            <h3 className="text-xl font-serif-latin font-semibold">
              {uiCopy.method.jumpFindings}
            </h3>
            <dl className="divide-y divide-[#EDEBF3]/15 border-t border-b border-[#EDEBF3]/15">
              {skeptic_audit.jump_findings.map((jf) => (
                <div key={jf.finding} className="py-4 space-y-1">
                  <dt className="font-serif-latin font-semibold text-[#F0A9A0]">
                    {jf.finding}
                  </dt>
                  <dd className="text-sm md:text-base font-serif-latin text-[#EDEBF3]/90">
                    {jf.fix_applied}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Ink: Sources & Changelog */}
      <section className="surface-ink py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-serif-latin font-semibold">
              {uiCopy.method.sources}
            </h2>
            <ul className="divide-y divide-[#EDEBF3]/12 border-t border-b border-[#EDEBF3]/12">
              {meta.sources.map((src) => (
                <li key={src.id} className="py-3.5 text-sm md:text-base font-serif-latin text-[#EDEBF3]/90">
                  {src.citation}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl font-serif-latin font-semibold">
              {uiCopy.method.changelog}
            </h2>
            <ul className="space-y-3 text-sm font-sans-ui text-[#EDEBF3]/85 list-disc pl-5">
              {meta.changelog.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
