import React from 'react';
import type { TimelineLayer } from '../../data/vedicSchema';
import { uiCopy } from '../../i18n/uiCopy';

interface TimelineChartProps {
  layers: TimelineLayer[];
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
}

// Numeric range coordinates in years (-1500 BCE to +300 CE)
const LAYER_SPANS: Record<string, { start: number; end: number; tone: string }> = {
  rigveda: { start: -1500, end: -1000, tone: '#F0A9A0' },
  atharva_yajur: { start: -1200, end: -900, tone: '#D99A00' },
  brahmanas: { start: -900, end: -700, tone: '#7479B8' },
  aranyakas: { start: -800, end: -600, tone: '#585D9C' },
  early_upanishads: { start: -700, end: -500, tone: '#3A3F7A' },
  later_upanishads: { start: -400, end: 250, tone: '#161A3D' },
};

const MIN_YEAR = -1600;
const MAX_YEAR = 350;

function xPercent(year: number): number {
  return ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
}

/**
 * Honest uncertainty visualization:
 * Every layer's date range is drawn with feathered alpha-gradient ends (never hard edges),
 * clearly showing overlapping periods and scholarly estimation.
 */
export const TimelineChart: React.FC<TimelineChartProps> = ({
  layers,
  activeLayerId,
  onSelectLayer,
}) => {
  const ticks = [-1500, -1200, -900, -600, -300, 0, 300];

  return (
    <div className="border border-[#161A3D]/20 bg-[#F4F2F8] p-5 md:p-7 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="text-sm font-sans-ui font-bold text-[#161A3D]">
          Approximate historical overlap (c. 1500 BCE – early centuries CE)
        </div>
        <div className="flex items-center gap-2 text-xs font-sans-ui text-[#161A3D]/75">
          <span
            aria-hidden="true"
            className="inline-block w-10 h-3"
            style={{
              background:
                'linear-gradient(90deg, rgba(22,26,61,0) 0%, rgba(22,26,61,0.75) 35%, rgba(22,26,61,0.75) 65%, rgba(22,26,61,0) 100%)',
            }}
          />
          <span>{uiCopy.timeline.uncertaintyLegend}</span>
        </div>
      </div>

      {/* SVG Feathered Range Graph */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          <svg
            viewBox="0 0 920 265"
            className="w-full h-auto"
            role="img"
            aria-label="Timeline chart showing six Vedic text layers with feathered uncertain date edges from 1500 BCE to 300 CE"
          >
            <defs>
              {layers.map((layer) => {
                const span = LAYER_SPANS[layer.id] ?? { start: -1000, end: -500, tone: '#3A3F7A' };
                return (
                  <linearGradient
                    key={`grad-${layer.id}`}
                    id={`feather-${layer.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor={span.tone} stopOpacity="0" />
                    <stop offset="18%" stopColor={span.tone} stopOpacity="0.92" />
                    <stop offset="82%" stopColor={span.tone} stopOpacity="0.92" />
                    <stop offset="100%" stopColor={span.tone} stopOpacity="0" />
                  </linearGradient>
                );
              })}
            </defs>

            {/* Vertical grid lines for century ticks */}
            {ticks.map((year) => {
              const x = 180 + (xPercent(year) / 100) * 710;
              const label =
                year < 0 ? `${Math.abs(year)} BCE` : year === 0 ? '1 CE' : `${year} CE`;
              return (
                <g key={year}>
                  <line
                    x1={x}
                    y1={12}
                    x2={x}
                    y2={232}
                    stroke="#161A3D"
                    strokeOpacity="0.12"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={x}
                    y={252}
                    textAnchor="middle"
                    fill="#161A3D"
                    fillOpacity="0.7"
                    fontSize="11"
                    className="tabular-nums-ui font-sans-ui"
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Six feathered layer bars */}
            {layers.map((layer, index) => {
              const span = LAYER_SPANS[layer.id] ?? { start: -1000, end: -500, tone: '#3A3F7A' };
              const y = 20 + index * 35;
              const xStart = 180 + (xPercent(span.start) / 100) * 710;
              const xEnd = 180 + (xPercent(span.end) / 100) * 710;
              const width = Math.max(48, xEnd - xStart);
              const isSelected = layer.id === activeLayerId;

              return (
                <g
                  key={layer.id}
                  onClick={() => onSelectLayer(layer.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${layer.name}: ${layer.approx_dates} (${layer.certainty} certainty)`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectLayer(layer.id);
                    }
                  }}
                >
                  <rect
                    x={0}
                    y={y - 3}
                    width={920}
                    height={30}
                    fill={isSelected ? '#161A3D' : 'transparent'}
                    fillOpacity={isSelected ? 0.06 : 0}
                  />
                  <text
                    x={8}
                    y={y + 16}
                    fill="#161A3D"
                    fontSize="12"
                    fontWeight={isSelected ? '700' : '400'}
                    className="font-sans-ui"
                  >
                    {layer.name.replace(' Samhita', '').replace(' Samhitas', '')}
                  </text>

                  {/* Feathered uncertainty bar */}
                  <rect
                    x={xStart - 16}
                    y={y + 2}
                    width={width + 32}
                    height={18}
                    rx={2}
                    fill={`url(#feather-${layer.id})`}
                  />

                  {isSelected && (
                    <rect
                      x={xStart}
                      y={y + 1}
                      width={width}
                      height={20}
                      fill="none"
                      stroke="#161A3D"
                      strokeWidth="1.2"
                      strokeDasharray="3 2"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
