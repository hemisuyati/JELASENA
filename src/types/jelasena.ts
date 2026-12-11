export type SectionId =
  | 'beranda'
  | 'petunjuk'
  | 'pendahuluan'
  | 'tujuan'
  | 'pengantar'
  | 'materi'
  | 'game'
  | 'latihan'
  | 'evaluasi'
  | 'reward';

export interface StudentProfile {
  name: string;
  kelas: string;
}

export interface NavMapItem {
  id: SectionId;
  orderLabel: string;
  emoji: string;
  title: string;
  shortDesc: string;
  functionDesc: string;
}

export interface AncientGuideIcon {
  id: string;
  emoji: string;
  relicName: string;
  subtitle: string;
  actionType: 'Klik' | 'Seret (Drag)' | 'Input Teks' | 'Audio & Skor';
  description: string;
  tip: string;
}

export type KingdomTradition = 'Hindu' | 'Buddha' | 'Islam';

export type VisualKey =
  | 'peta_kuno'
  | 'penjelajah'
  | 'prambanan'
  | 'borobudur'
  | 'demak'
  | 'prasasti_arca'
  | 'svg_kutai'
  | 'svg_tarumanegara'
  | 'svg_kalingga'
  | 'svg_kediri'
  | 'svg_singosari'
  | 'svg_majapahit'
  | 'svg_sriwijaya'
  | 'svg_samudra_pasai'
  | 'svg_aceh'
  | 'svg_banten'
  | 'svg_ternate_tidore'
  | 'svg_gowa_tallo'
  | 'svg_tradisi';

export interface KingdomDetail {
  id: string;
  name: string;
  tradition: KingdomTradition;
  region: string;
  era: string;
  keyFigures: { name: string; role: string }[];
  highlights: string;
  backgroundStory: string;
  goldenAgeStory: string;
  economyAndCulture: string;
  relics: string[];
  modernImpact: string;
  visualKey: VisualKey;
}

export interface HeritageCategory {
  id: string;
  title: string;
  emoji: string;
  traditionSpan: string;
  description: string;
  detailedHistory: string;
  culturalMeaning: string;
  examples: string[];
  modernImpact: string;
  visualKey: VisualKey;
}

export interface LearningVideoScene {
  id: string;
  title: string;
  narration: string;
  highlightNote: string;
  visualKey: VisualKey;
  durationSec: number;
}

export interface LearningVideoChapter {
  id: 'Hindu' | 'Buddha' | 'Islam' | 'Peninggalan';
  title: string;
  subtitle: string;
  durationLabel: string;
  scenes: LearningVideoScene[];
}

export interface IntroOpenQuestion {
  id: string;
  number: number;
  prompt: string;
  clue: string;
  sampleInsight: string;
}

export interface DragKingdomItem {
  id: string;
  name: string;
  region: string;
  correctTradition: KingdomTradition;
}

export interface TypingPracticeItem {
  id: string;
  prompt: string;
  clue: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  visualKey: VisualKey;
  explanation: string;
}

export interface TugOfWarQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  fact: string;
}

export type EvalQuestionType = 'choice' | 'text' | 'drag-group' | 'matching';

export interface EvalChoiceQuestion {
  id: number;
  type: 'choice';
  missionTitle: string;
  storyScenario: string;
  question: string;
  visualKey: VisualKey;
  options: string[];
  correctIndex: number;
  correctFeedback: string;
  wrongSuggestion: string;
}

export interface EvalTextQuestion {
  id: number;
  type: 'text';
  missionTitle: string;
  storyScenario: string;
  question: string;
  visualKey: VisualKey;
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  correctFeedback: string;
  wrongSuggestion: string;
}

export interface EvalDragGroupQuestion {
  id: number;
  type: 'drag-group';
  missionTitle: string;
  storyScenario: string;
  question: string;
  visualKey: VisualKey;
  groups: [string, string];
  items: { id: string; label: string; targetGroup: string }[];
  correctFeedback: string;
  wrongSuggestion: string;
}

export interface EvalMatchingQuestion {
  id: number;
  type: 'matching';
  missionTitle: string;
  storyScenario: string;
  question: string;
  visualKey: VisualKey;
  pairs: { id: string; left: string; right: string }[];
  correctFeedback: string;
  wrongSuggestion: string;
}

export type EvalQuestion =
  | EvalChoiceQuestion
  | EvalTextQuestion
  | EvalDragGroupQuestion
  | EvalMatchingQuestion;
