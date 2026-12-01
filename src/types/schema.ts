export type VisualMode = 'ai_cartoon' | 'formula_card' | 'math_visual';

export type VisualSourceType =
  | 'generated'
  | 'svg_fallback'
  | 'searched'
  | 'searched_external'
  | 'uploaded';

export interface LessonItemVisual {
  mode: VisualMode;
  prompt: string;
  fallback_emoji_or_badge: string;
  image_url?: string;
  svg_scene_id?: string;
  custom_svg?: string;
  source_type?: VisualSourceType;
  source_label?: string;
  attribution_text?: string;
  kid_safe_verified?: boolean;
  audit_flagged?: boolean;
  audit_note?: string;
}

export interface LessonItem {
  id: string;
  primary_label: string;
  secondary_label: string;
  detail_hint: string;
  jar_bucket: string;
  pop_distractors: string[];
  visual: LessonItemVisual;
}

export interface TrainLocomotive {
  slot: string;
  value: string;
}

export interface TrainCarriage {
  order: number;
  slot: string;
  correct: string;
  options: string[];
  wrong_feedback: string;
}

export interface TrainTrack {
  track_id: string;
  goal_hint: string;
  locomotive: TrainLocomotive;
  carriages: TrainCarriage[];
}

export interface GrammarPoint {
  id: string;
  title: string;
  structure: string;
  example_en: string;
  example_vi: string;
  note: string;
}

export interface PictureSentencePrompt {
  id: string;
  badge: string;
  scene_prompt_vi: string;
  grammar_tag: string;
  question_prompt?: string;
  target_sentence: string;
  distractor_words: string[];
  explanation_vi: string;
}

export interface ClockTimeChallenge {
  id: string;
  hour: number;
  minute: number;
  time_words_en: string;
  activity_en: string;
  meaning_vi: string;
  badge: string;
}

export interface LessonMeta {
  subject: string; // 'english' | 'chemistry' | 'math' | extensible custom subject
  grade_or_age: string;
  textbook: string;
  unit_or_topic: string;
  theme_style: string; // 'tactile-cartoon-2d'
  topic_summary_vi?: string;
  is_time_lesson?: boolean;
}

export interface LessonPack {
  lesson_id: string;
  meta: LessonMeta;
  items: LessonItem[];
  train_tracks: TrainTrack[];
  grammar_points?: GrammarPoint[];
  sentence_builders?: PictureSentencePrompt[];
  clock_challenges?: ClockTimeChallenge[];
}

export interface SubjectDefinition {
  id: string;
  label: string;
  shortLabel: string;
  emoji: string;
  accentBg: string;
  accentBorder: string;
  badgeText: string;
  defaultVisualMode: VisualMode;
  sampleTextbooks: string[];
  sampleBuckets: string[];
  isCustom?: boolean;
}

export interface TopicCatalogPack {
  topic_id: string;
  subject: string;
  topic_title: string;
  grade_or_age: string;
  textbook: string;
  unit_or_topic: string;
  description: string;
  items: LessonItem[];
  train_tracks: TrainTrack[];
  grammar_points?: GrammarPoint[];
  sentence_builders?: PictureSentencePrompt[];
  clock_challenges?: ClockTimeChallenge[];
  is_time_lesson?: boolean;
}

export type MinigameId =
  | 'picture_sentence'
  | 'clock_time'
  | 'word_typer'
  | 'flip_match'
  | 'concept_pop'
  | 'sorting_jars'
  | 'chain_train'
  | 'whack_mole'
  | 'balance_scale';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  pack?: LessonPack;
}

export interface ImageGenConfig {
  provider: 'offline_svg' | 'pollinations' | 'custom_endpoint';
  apiKey?: string;
  endpointUrl?: string;
  enabled: boolean;
}
