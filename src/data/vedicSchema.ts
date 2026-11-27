import { z } from 'zod';

export const VerdictSchema = z.string();

export const EvidenceLevelSchema = z.enum([
  'high',
  'medium-high',
  'medium',
  'medium-low',
  'low-medium',
  'low',
]);

export const BridgeStepSchema = z.object({
  stage: z.string(),
  text_layer: z.string(),
  approx_date: z.string(),
  what_changed: z.string(),
  anchor_text: z.string().nullable(),
});

export const MythCheckSchema = z.object({
  claim: z.string(),
  verdict: VerdictSchema,
  explanation: z.string(),
});

export const KeyPassageSchema = z.object({
  ref: z.string(),
  gloss: z.string(),
});

export const ConceptSchema = z.object({
  id: z.string(),
  term_iast: z.string(),
  term_devanagari: z.string(),
  category: z.array(z.string()),
  related_concepts: z.array(z.string()),
  ui: z.object({
    accent_hex: z.string(),
    motif: z.string(),
    surface: z.string(),
  }),
  pronunciation_and_tldr: z.object({
    phonetic_simple: z.string(),
    tldr: z.string(),
    common_mispronunciation: z.string(),
    audio_file: z.string(),
  }),
  etymology: z.object({
    root_verb: z.string(),
    literal_sense: z.string(),
    linguistic_cognates: z.string(),
    note_on_certainty: z.string(),
  }),
  earliest_vedic_context: z.object({
    citation: z.string(),
    text_layer: z.string(),
    date_range: z.string(),
    devanagari: z.string(),
    iast: z.string(),
    plain_english: z.string(),
    explanation: z.string(),
    translation_note: z.string(),
  }),
  bridge_to_upanishads: z.object({
    intro: z.string(),
    steps: z.array(BridgeStepSchema).length(4),
  }),
  upanishadic_evolution: z.object({
    primary_reference: z.string(),
    shift_summary: z.string(),
    approx_date: z.string(),
    key_passages: z.array(KeyPassageSchema),
  }),
  story_or_dialogue: z.object({
    title: z.string(),
    source: z.string(),
    narrative: z.string(),
    story_note: z.string().optional(),
  }),
  myths_and_fact_checks: z.array(MythCheckSchema),
  skeptics_corner: z.object({
    question: z.string(),
    answer: z.string(),
    vagueness_before: z.string(),
    status_after: z.string(),
  }),
  plain_language: z.object({
    avoid_saying: z.string(),
    say_instead: z.string(),
  }),
  modern_usage_check: z.object({
    common_claim: z.string(),
    reality_check: z.string(),
  }),
  global_comparative_notes: z.object({
    parallel_concepts: z.string(),
    caution: z.string(),
    closest_historical_relative: z.string().optional(),
  }),
  scholarly_debates: z.array(z.string()),
  evidence_strength: z.object({
    text_reading: EvidenceLevelSchema,
    historical_development: EvidenceLevelSchema,
    note: z.string(),
  }),
  oral_transmission_note: z.string().optional(),
  quote_card: z.string(),
  further_reading: z.array(z.string()),
});

export const TimelineLayerSchema = z.object({
  id: z.string(),
  name: z.string(),
  approx_dates: z.string(),
  genre: z.string(),
  plain_description: z.string(),
  concepts_here: z.array(z.string()),
  certainty: z.string(),
  what_changed: z.string(),
});

export const ReadingPathSchema = z.object({
  id: z.string(),
  label: z.string(),
  order: z.array(z.string()),
  why: z.string(),
  watch_out_for: z.string(),
});

export const GlossaryEntrySchema = z.object({
  term: z.string(),
  plain_definition: z.string(),
  watch_out: z.string().nullable(),
});

export const VedicDatasetSchema = z.object({
  meta: z.object({
    version: z.string(),
    title: z.string(),
    description: z.string(),
    audience: z.array(z.string()),
    editorial_principles: z.array(z.string()),
    dating_caveat: z.string(),
    verification_note: z.string(),
    schema_subtopics: z.array(z.string()),
    skeptic_audit: z.object({
      personas: z.array(
        z.object({
          id: z.string(),
          label: z.string(),
          stance: z.string(),
        }),
      ),
      question: z.string(),
      summary: z.string(),
      term_ratings: z.array(
        z.object({
          id: z.string(),
          vagueness: z.string(),
          why: z.string(),
          fix_applied: z.string(),
        }),
      ),
      jump_findings: z.array(
        z.object({
          finding: z.string(),
          fix_applied: z.string(),
        }),
      ),
    }),
    changelog: z.array(z.string()),
    sources: z.array(
      z.object({
        id: z.string(),
        citation: z.string(),
      }),
    ),
  }),
  timeline: z.array(TimelineLayerSchema),
  the_big_jump: z.object({
    question: z.string(),
    short_answer: z.string(),
    five_bridges: z.array(
      z.object({
        title: z.string(),
        detail: z.string(),
        refs: z.array(z.string()),
      }),
    ),
    what_we_dont_know: z.array(z.string()),
    reading_tip: z.string(),
  }),
  reading_paths: z.array(ReadingPathSchema),
  pronunciation_guide: z.object({
    intro: z.string(),
    rules: z.array(
      z.object({
        symbol: z.string(),
        say_like: z.string(),
        example: z.string(),
      }),
    ),
    tip: z.string(),
  }),
  glossary: z.array(GlossaryEntrySchema),
  concepts: z.array(ConceptSchema).length(10),
});

export type VedicDataset = z.infer<typeof VedicDatasetSchema>;
export type VedicConcept = z.infer<typeof ConceptSchema>;
export type TimelineLayer = z.infer<typeof TimelineLayerSchema>;
export type ReadingPath = z.infer<typeof ReadingPathSchema>;
export type GlossaryEntry = z.infer<typeof GlossaryEntrySchema>;
export type EvidenceLevel = z.infer<typeof EvidenceLevelSchema>;
