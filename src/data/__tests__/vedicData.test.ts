import { describe, it, expect } from 'vitest';
import {
  vedicData,
  conceptsById,
  normalizeForSearch,
  evidenceLevelScore,
  classifyVerdict,
  estimateReadingMinutes,
  getReadableAccentOnSky,
  getReadableAccentOnInk,
} from '../vedicData';
import { VedicDatasetSchema } from '../vedicSchema';
import { stripBasePath, withBasePath } from '../../context/ExplorerContext';

describe('vedicData & schema validation', () => {
  it('Blue Pill: validates all 10 foundational Vedic concepts cleanly', () => {
    expect(vedicData.concepts).toHaveLength(10);
    expect(Object.keys(conceptsById)).toEqual([
      'rta',
      'satya',
      'tapas',
      'vak',
      'prana',
      'atman',
      'brahman',
      'maya',
      'karman',
      'manas',
    ]);
    const parsed = VedicDatasetSchema.safeParse(vedicData);
    expect(parsed.success).toBe(true);
  });

  it('Red Pill: rejects malformed dataset with missing concepts or invalid schema', () => {
    const invalidPayload = { ...vedicData, concepts: vedicData.concepts.slice(0, 3) };
    const result = VedicDatasetSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);

    const emptyPayload = {};
    expect(VedicDatasetSchema.safeParse(emptyPayload).success).toBe(false);
  });
});

describe('normalizeForSearch', () => {
  it('Blue Pill: normalizes IAST diacritics so ASCII searches match Sanskrit terms', () => {
    expect(normalizeForSearch('prāṇa')).toBe('prana');
    expect(normalizeForSearch('ātman')).toBe('atman');
    expect(normalizeForSearch('ṛta')).toBe('rta');
    expect(normalizeForSearch('vāk')).toBe('vak');
    expect(normalizeForSearch('śruti')).toBe('sruti');
    expect(normalizeForSearch('  MĀYĀ  ')).toBe('maya');
  });

  it('Red Pill: safely handles empty strings, punctuation, and Devanagari input', () => {
    expect(normalizeForSearch('')).toBe('');
    expect(normalizeForSearch('   ')).toBe('');
    expect(normalizeForSearch('?!@#$%')).toBe('?!@#$%');
    expect(normalizeForSearch('ऋत')).toBe('ऋत');
  });
});

describe('evidenceLevelScore & classifyVerdict', () => {
  it('Blue Pill: maps all evidence strength levels to 0-3 scale with text labels', () => {
    expect(evidenceLevelScore('high')).toEqual({ value: 3, max: 3, label: 'High (3/3)' });
    expect(evidenceLevelScore('medium-high')).toEqual({ value: 2.5, max: 3, label: 'Medium-high (2.5/3)' });
    expect(evidenceLevelScore('medium')).toEqual({ value: 2, max: 3, label: 'Medium (2/3)' });
    expect(evidenceLevelScore('medium-low')).toEqual({ value: 1.5, max: 3, label: 'Medium-low (1.5/3)' });
    expect(evidenceLevelScore('low-medium')).toEqual({ value: 1, max: 3, label: 'Low-medium (1/3)' });
    expect(evidenceLevelScore('low')).toEqual({ value: 0.5, max: 3, label: 'Low (0.5/3)' });
  });

  it('Blue Pill & Red Pill: classifies verdict tones and defaults unknown claims conservatively', () => {
    expect(classifyVerdict('Supported by text')).toBe('green');
    expect(classifyVerdict('Overstated / Mixed Evidence')).toBe('amber');
    expect(classifyVerdict('Partial / Modern Gloss')).toBe('amber');
    expect(classifyVerdict('Mostly Later Interpretation')).toBe('amber');
    expect(classifyVerdict('False for the Early Period')).toBe('red');
    expect(classifyVerdict('Anachronistic')).toBe('red');
    expect(classifyVerdict('Unverified claim')).toBe('red');
  });
});

describe('estimateReadingMinutes & contrast helpers', () => {
  it('Blue Pill & Red Pill: estimates reading time with 1-minute lower bound', () => {
    expect(estimateReadingMinutes('')).toBe(1);
    expect(estimateReadingMinutes('word '.repeat(400))).toBe(2);
  });

  it('guarantees readable contrast overrides for extreme light/dark accents', () => {
    // Atman #F1E4B3 is too light on Sky #EDEBF3 -> switches to midnight ink
    expect(getReadableAccentOnSky('#F1E4B3')).toBe('#161A3D');
    // Rta #1F3A5F is dark -> keeps accent on Sky, switches to chalk lilac on Ink
    expect(getReadableAccentOnSky('#1F3A5F')).toBe('#1F3A5F');
    expect(getReadableAccentOnInk('#0F1B4D')).toBe('#EDEBF3');
  });
});

describe('GitHub Pages base path helpers', () => {
  it('Blue Pill: strips and prepends /vedic-guide/ cleanly', () => {
    expect(stripBasePath('/vedic-guide/concepts/rta', '/vedic-guide/')).toBe('/concepts/rta');
    expect(stripBasePath('/vedic-guide', '/vedic-guide/')).toBe('/');
    expect(withBasePath('/concepts/rta', '/vedic-guide/')).toBe('/vedic-guide/concepts/rta');
  });

  it('Red Pill: handles root base "/" and malformed/missing leading slashes', () => {
    expect(stripBasePath('', '/')).toBe('/');
    expect(stripBasePath('/timeline', '/')).toBe('/timeline');
    expect(withBasePath('timeline', '/vedic-guide/')).toBe('/vedic-guide/timeline');
  });
});

import { companionNodes, archivalPlateCaptions } from '../../data/companionTerms';
import { extendedGlossary } from '../vedicData';

describe('companionTerms, archivalPlateCaptions & extendedGlossary', () => {
  it('Blue Pill: defines all 15 companion relationship-map words in the glossary', () => {
    expect(companionNodes).toHaveLength(15);
    const glossaryTerms = new Set(extendedGlossary.map((g) => g.term));
    for (const node of companionNodes) {
      expect(glossaryTerms.has(node.glossary_term)).toBe(true);
      expect(node.connected_to.length).toBeGreaterThan(0);
    }
  });

  it('Blue Pill: provides refined museum plate captions for all 10 concepts', () => {
    for (const concept of vedicData.concepts) {
      const cap = archivalPlateCaptions[concept.id];
      expect(cap).toBeDefined();
      expect(cap.title.length).toBeGreaterThan(4);
      expect(cap.summary.length).toBeGreaterThan(15);
    }
  });
});
