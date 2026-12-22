export type ToolTab = 'humanizer' | 'detector' | 'paraphraser';

export type UiLang = 'en' | 'hi';

export type SentenceLabel = 'ai' | 'mixed' | 'human';

export type Verdict = 'ai' | 'mixed' | 'human';

export interface DetectionPattern {
  name: string;
  explanation: string;
}

export interface DetectedSentence {
  text: string;
  label: SentenceLabel;
  aiProbability: number;
  reason: string;
  paragraphBreakAfter?: boolean;
}

export type StyleSource = 'chatgpt' | 'claude' | 'gemini' | 'human';

export interface StyleSignal {
  source: StyleSource;
  percent: number;
  note: string;
}

export interface DetectionResult {
  overallScore: number;
  documentScore?: number;
  sentenceScore?: number;
  uncertain?: boolean;
  verdict: Verdict;
  summary: string;
  patterns: DetectionPattern[];
  styleBreakdown: StyleSignal[];
  sentences: DetectedSentence[];
  sentenceCount: number;
  wordCount: number;
}

export type HumanizeTone = 'standard' | 'casual' | 'formal' | 'academic' | 'simple';
export type HumanizeLength = 'same' | 'shorter' | 'longer';

export type ParaphraseMode = 'fluent' | 'creative' | 'concise' | 'professional' | 'hindi';

export interface TextRunResult {
  output: string;
  originalWords: number;
  resultWords: number;
}
