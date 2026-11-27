import rawJson from './vedic_terms_v2.json';
import { VedicDatasetSchema, type VedicConcept, type VedicDataset, type GlossaryEntry } from './vedicSchema';
import { companionGlossary } from './companionTerms';

// Validate once at module load / build time; throws immediately if schema drifts.
export const vedicData: VedicDataset = VedicDatasetSchema.parse(rawJson);

export const extendedGlossary: GlossaryEntry[] = [
  ...vedicData.glossary,
  ...companionGlossary,
];

export const conceptsById: Record<string, VedicConcept> = Object.fromEntries(
  vedicData.concepts.map((c) => [c.id, c]),
);

export const sourcesById: Record<string, string> = Object.fromEntries(
  vedicData.meta.sources.map((s) => [s.id, s.citation]),
);

export const allCategories: string[] = Array.from(
  new Set(vedicData.concepts.flatMap((c) => c.category)),
);

/**
 * Strip IAST combining diacritics so ASCII searches ("prana", "atman", "rta")
 * match accented Sanskrit forms ("prāṇa", "ātman", "ṛta").
 */
export function normalizeForSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ṛ/g, 'r')
    .replace(/ṝ/g, 'r')
    .replace(/ḷ/g, 'l')
    .replace(/ṃ/g, 'm')
    .replace(/ḥ/g, 'h')
    .replace(/ṅ/g, 'n')
    .replace(/ñ/g, 'n')
    .replace(/ṭ/g, 't')
    .replace(/ḍ/g, 'd')
    .replace(/ṇ/g, 'n')
    .replace(/ś/g, 's')
    .replace(/ṣ/g, 's')
    .toLowerCase()
    .trim();
}

export function evidenceLevelScore(level: VedicConcept['evidence_strength']['text_reading']): {
  value: number;
  max: number;
  label: string;
} {
  switch (level) {
    case 'high':
      return { value: 3, max: 3, label: 'High (3/3)' };
    case 'medium-high':
      return { value: 2.5, max: 3, label: 'Medium-high (2.5/3)' };
    case 'medium':
      return { value: 2, max: 3, label: 'Medium (2/3)' };
    case 'medium-low':
      return { value: 1.5, max: 3, label: 'Medium-low (1.5/3)' };
    case 'low-medium':
      return { value: 1, max: 3, label: 'Low-medium (1/3)' };
    case 'low':
      return { value: 0.5, max: 3, label: 'Low (0.5/3)' };
  }
}

export type VerdictTone = 'red' | 'amber' | 'green';

export function classifyVerdict(verdict: string): VerdictTone {
  const v = verdict.toLowerCase();
  if (v.includes('supported')) {
    return 'green';
  }
  if (
    v.includes('overstated') ||
    v.includes('mixed') ||
    v.includes('partial') ||
    v.includes('partly') ||
    v.includes('mostly later')
  ) {
    return 'amber';
  }
  return 'red';
}

export function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}

/**
 * Determine whether a hex accent has adequate luminance contrast on light Sky (#EDEBF3)
 * or dark Ink (#161A3D). Keeps graphic elements vibrant while guaranteeing AA text contrast.
 */
export function getRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getReadableAccentOnSky(hex: string): string {
  // Sky #EDEBF3 luminance is ~0.83. Needs dark ink if accent luminance > 0.28.
  return getRelativeLuminance(hex) > 0.28 ? '#161A3D' : hex;
}

export function getReadableAccentOnInk(hex: string): string {
  // Ink #161A3D luminance is ~0.015. Needs light tint if accent luminance < 0.22.
  return getRelativeLuminance(hex) < 0.22 ? '#EDEBF3' : hex;
}
