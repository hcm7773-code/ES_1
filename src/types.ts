export type CertificationLevel = 'basic' | 'intermediate' | 'upper_intermediate' | 'advanced' | 'expert';

export type EssayGenre = 'narrative' | 'lyric' | 'expository' | 'argumentative' | 'practical';

export interface LevelConfig {
  id: CertificationLevel;
  name: string;
  subTitle: string;
  targetAudience: string;
  minWords: number;
  maxWords: number;
  passingScore: number;
  badgeColor: string;
  gradient: string;
  criteria: string[];
  focusDescription: string;
}

export interface DimensionScores {
  theme: number;       // 審題立意 (0-100)
  structure: number;   // 結構組織 (0-100)
  diction: number;     // 文辭修辭 (0-100)
  punctuation: number; // 標點錯字 (0-100)
  depth: number;       // 情感思想 (0-100)
  levelFit: number;    // 篇幅與等級符應度 (0-100)
}

export interface CorrectionAnnotation {
  id: string;
  originalText: string;
  suggestedText: string;
  type: 'typo' | 'grammar' | 'rhetoric' | 'structure' | 'praise';
  explanation: string;
}

export interface ParagraphCorrection {
  paragraphIndex: number;
  originalParagraph: string;
  revisedParagraph: string;
  comments: string;
}

export interface EvaluationResult {
  id: string;
  essayTitle: string;
  authorName: string;
  level: CertificationLevel;
  genre: EssayGenre;
  wordCount: number;
  totalScore: number;
  gradeLevel: '特優' | '優等' | '合格' | '未通過';
  isPassed: boolean;
  dimensionScores: DimensionScores;
  generalSummary: string;
  strengths: string[];
  areasForImprovement: string[];
  paragraphCorrections: ParagraphCorrection[];
  annotations: CorrectionAnnotation[];
  suggestedTitle?: string;
  polishedVersion: string;
  modelEssayHighlight: string;
  issuedAt: string;
  certificateId: string;
}

export interface PromptPreset {
  id: string;
  title: string;
  level: CertificationLevel;
  genre: EssayGenre;
  description: string;
  writingTips: string[];
  minWords: number;
  maxWords: number;
  sampleOutlines: string[];
  exemplarExcerpt?: string;
}

export interface EssaySubmission {
  title: string;
  authorName: string;
  level: CertificationLevel;
  genre: EssayGenre;
  content: string;
  promptId?: string;
  timeSpentSeconds?: number;
}
