import { GlossaryEntrySchema, type GlossaryEntry } from './vedicSchema';

export type CompanionTheme =
  | 'Ritual'
  | 'Cosmic origin'
  | 'Ethics'
  | 'Liberation and knowledge'
  | 'Practice and sound';

export interface CompanionNode {
  id: string;
  term_iast: string;
  term_devanagari: string;
  theme: CompanionTheme;
  glossary_term: string;
  connected_to: string[];
}

export const companionThemes: CompanionTheme[] = [
  'Ritual',
  'Cosmic origin',
  'Ethics',
  'Liberation and knowledge',
  'Practice and sound',
];

export const COMPANION_THEME_COLORS: Record<CompanionTheme, string> = {
  Ritual: '#D9531E',
  'Cosmic origin': '#C58B00',
  Ethics: '#2E7D78',
  'Liberation and knowledge': '#6A4C93',
  'Practice and sound': '#3E78B2',
};

export const companionNodes: CompanionNode[] = [
  // Ritual
  {
    id: 'yajna',
    term_iast: 'yajña',
    term_devanagari: 'यज्ञ',
    theme: 'Ritual',
    glossary_term: 'Yajña',
    connected_to: ['rta', 'karman', 'brahman'],
  },
  {
    id: 'agni',
    term_iast: 'agni',
    term_devanagari: 'अग्नि',
    theme: 'Ritual',
    glossary_term: 'Agni',
    connected_to: ['rta', 'tapas', 'brahman'],
  },
  {
    id: 'soma',
    term_iast: 'soma',
    term_devanagari: 'सोम',
    theme: 'Ritual',
    glossary_term: 'Soma',
    connected_to: ['rta', 'tapas', 'brahman'],
  },
  {
    id: 'mantra',
    term_iast: 'mantra',
    term_devanagari: 'मन्त्र',
    theme: 'Ritual',
    glossary_term: 'Mantra',
    connected_to: ['vak', 'brahman', 'manas'],
  },

  // Cosmic origin
  {
    id: 'purusa',
    term_iast: 'puruṣa',
    term_devanagari: 'पुरुष',
    theme: 'Cosmic origin',
    glossary_term: 'Puruṣa',
    connected_to: ['satya', 'brahman', 'atman'],
  },
  {
    id: 'prajapati',
    term_iast: 'prajāpati',
    term_devanagari: 'प्रजापति',
    theme: 'Cosmic origin',
    glossary_term: 'Prajāpati',
    connected_to: ['tapas', 'vak', 'brahman'],
  },
  {
    id: 'kama',
    term_iast: 'kāma',
    term_devanagari: 'काम',
    theme: 'Cosmic origin',
    glossary_term: 'Kāma',
    connected_to: ['manas', 'tapas', 'karman'],
  },

  // Ethics
  {
    id: 'dharma',
    term_iast: 'dharma',
    term_devanagari: 'धर्म',
    theme: 'Ethics',
    glossary_term: 'Dharma',
    connected_to: ['rta', 'satya', 'karman'],
  },
  {
    id: 'ahimsa',
    term_iast: 'ahiṃsā',
    term_devanagari: 'अहिंसा',
    theme: 'Ethics',
    glossary_term: 'Ahiṃsā',
    connected_to: ['karman', 'satya', 'rta'],
  },
  {
    id: 'sraddha',
    term_iast: 'śraddhā',
    term_devanagari: 'श्रद्धा',
    theme: 'Ethics',
    glossary_term: 'Śraddhā',
    connected_to: ['satya', 'rta', 'manas'],
  },

  // Liberation and knowledge
  {
    id: 'moksa',
    term_iast: 'mokṣa',
    term_devanagari: 'मोक्ष',
    theme: 'Liberation and knowledge',
    glossary_term: 'Mokṣa',
    connected_to: ['atman', 'brahman', 'karman'],
  },
  {
    id: 'samsara',
    term_iast: 'saṃsāra',
    term_devanagari: 'संसार',
    theme: 'Liberation and knowledge',
    glossary_term: 'Saṃsāra',
    connected_to: ['karman', 'atman', 'maya'],
  },
  {
    id: 'vidya',
    term_iast: 'vidyā',
    term_devanagari: 'विद्या',
    theme: 'Liberation and knowledge',
    glossary_term: 'Vidyā',
    connected_to: ['brahman', 'atman', 'satya'],
  },

  // Practice and sound
  {
    id: 'yoga',
    term_iast: 'yoga',
    term_devanagari: 'योग',
    theme: 'Practice and sound',
    glossary_term: 'Yoga',
    connected_to: ['manas', 'prana', 'tapas'],
  },
  {
    id: 'om',
    term_iast: 'oṃ',
    term_devanagari: 'ओम्',
    theme: 'Practice and sound',
    glossary_term: 'Oṃ',
    connected_to: ['vak', 'brahman', 'prana'],
  },
];

const rawCompanionGlossary: GlossaryEntry[] = [
  {
    term: 'Agni',
    plain_definition:
      'Ritual fire and the fire-god addressed in the very first verse of the Rigveda (1.1.1); acts as priest and messenger carrying offerings to the gods.',
    watch_out:
      'In the Samhitas, Agni is an active deity at the fire altar, not merely a symbol for digestive heat (a later medical sense).',
  },
  {
    term: 'Soma',
    plain_definition:
      'A pressed ritual plant and its invigorating drink, also praised as a deity throughout Book 9 of the Rigveda.',
    watch_out:
      'Its exact botanical species remains unknown despite many modern identifications.',
  },
  {
    term: 'Puruṣa',
    plain_definition:
      "Literally 'person' or 'cosmic human'; in Rigveda 10.90, a primordial being whose ritual division gives rise to the cosmos and society.",
    watch_out:
      'Later Samkhya philosophy narrows puruṣa to mean pure witnessing awareness distinct from material nature (prakṛti).',
  },
  {
    term: 'Prajāpati',
    plain_definition:
      "'Lord of creatures': a creator figure prominent in late Rigvedic hymns and the Brahmanas who generates beings through tapas (heat) and speech.",
    watch_out:
      'In later Puranic mythology, Prajāpati is largely absorbed into the creator god Brahmā.',
  },
  {
    term: 'Kāma',
    plain_definition:
      "Desire, longing, or purposeful intention; described in Rigveda 10.129.4 as 'the first seed of mind (manas)'.",
    watch_out:
      'In Vedic creation poetry, kāma means cosmogonic longing or intent, not simply romantic desire.',
  },
  {
    term: 'Ahiṃsā',
    plain_definition:
      'Non-harming or avoiding injury to living beings; appears in late Vedic ritual discussions before becoming a central ethical principle.',
    watch_out:
      'Early Rigvedic society practised animal sacrifice; systematic non-violence rises later alongside Upanishadic, Jain, and Buddhist movements.',
  },
  {
    term: 'Śraddhā',
    plain_definition:
      'Trust, confidence, or practical conviction—placing one’s heart in the effectiveness of ritual, speech, or teaching.',
    watch_out:
      "Often translated 'faith', which can carry a later theological sense of belief without evidence.",
  },
  {
    term: 'Mokṣa',
    plain_definition:
      'Release or liberation from the cycle of rebirth and repeated death; emerges in the Upanishads and later classical philosophy.',
    watch_out:
      'Not a goal in the early Rigveda, where hymns pray for long life, prosperity, and a good afterlife.',
  },
  {
    term: 'Saṃsāra',
    plain_definition:
      "Literally 'wandering through': the ongoing cycle of birth, death, and rebirth linked to action (karman).",
    watch_out:
      'Absent from the Rigveda Samhita; develops in the early Upanishads alongside rebirth doctrines.',
  },
  {
    term: 'Vidyā',
    plain_definition:
      'Knowledge, skill, or direct insight—frequently paired and contrasted in the Upanishads with avidyā (ignorance).',
    watch_out:
      'Texts such as Isha Upanishad 9–11 critique clinging exclusively to either ritual action or abstract knowledge.',
  },
  {
    term: 'Yoga',
    plain_definition:
      "From √yuj ('to yoke, harness'): originally yoking horses to a chariot in the Rigveda, later used in verse Upanishads such as Katha for steadying senses and mind.",
    watch_out:
      'Posture sequences (āsana) and chakra systems come centuries after the Vedic layer.',
  },
  {
    term: 'Oṃ',
    plain_definition:
      'A sacred ritual syllable first prominent in Samavedic chanting and Upanishadic meditation (especially Chandogya, Taittiriya, and Mandukya).',
    watch_out:
      'Does not appear in the Rigveda Samhita; its use as an emblem of total reality is Upanishadic and later.',
  },
];

export const companionGlossary: GlossaryEntry[] = rawCompanionGlossary.map((entry) =>
  GlossaryEntrySchema.parse(entry),
);

export const archivalPlateCaptions: Record<string, { title: string; summary: string }> = {
  rta: {
    title: 'Cosmic order and rhythm',
    summary:
      'Orbits, turning seasons, and flowing waters held in balance with human agreements.',
  },
  satya: {
    title: 'Truthfulness and clear witness',
    summary:
      'Speech aligned with reality, mirrored like calm water beneath an open sky.',
  },
  tapas: {
    title: 'Warmth and focused effort',
    summary:
      'Inner radiance rising from the ritual hearth into steady contemplative discipline.',
  },
  vak: {
    title: 'Articulate speech as creative power',
    summary:
      'Breath, tone, and measured sound rippling outward as the medium of formulation.',
  },
  prana: {
    title: 'Vital breath and animation',
    summary:
      'Unbroken currents of respiration linking the body’s senses to the living world.',
  },
  atman: {
    title: 'From vital breath to inner witness',
    summary:
      'Nested spheres connecting the early ritual hearth and forest dialogues to shared consciousness.',
  },
  brahman: {
    title: 'Poetic formulation expanding outward',
    summary:
      'Golden threads extending from sacred hymn and fire altar to the ground of existence.',
  },
  maya: {
    title: 'Craftsmanship and form-making skill',
    summary:
      'Measured cosmic artistry weaving worlds, chariots, and living shapes on taut threads.',
  },
  karman: {
    title: 'Deed rooted in work and craft',
    summary:
      'Branches growing from early Vedic labor and ritual into deliberate intention and consequence.',
  },
  manas: {
    title: 'Mind, intent, and gathered attention',
    summary:
      'Weaving scattered perceptions, speech, and judgment back toward a single steady center.',
  },
};
