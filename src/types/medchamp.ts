export type ModuleId =
  | 'MSK'
  | 'CVS'
  | 'RESPI'
  | 'URS'
  | 'CNS'
  | 'GIT'
  | 'HNL'
  | 'REPRO'
  | 'ENDOCRINE'
  | 'ICD';

export type DisciplineId = 'ANA' | 'PHY' | 'PAT' | 'PHM' | 'BMM' | 'MMP' | 'PH';

export type SemesterId = 1 | 2 | 3 | 4;

export type ModuleScope = 'ALL' | `SEM:${SemesterId}` | ModuleId;

export type StudyFormat = 'MTF' | 'SBAQ' | 'SEQ' | 'OSPE' | 'CLASH' | 'FLASHCARD';

export type TabId =
  | 'home'
  | 'practice'
  | 'library'
  | 'create'
  | 'analytics'
  | 'leaderboard'
  | 'rxvault'
  | 'anatolab'
  | 'settings'
  | 'pricing'
  | 'admin';

export type VerificationStatus = 'Verified' | 'AI Draft';

export type ConfidenceLevel = 'Blanked' | 'Shaky' | 'Solid';

export type ErrorTag =
  | 'Memory Gap'
  | 'Confused Two'
  | 'Misread Stem'
  | 'Trap Wording';

export interface ModuleInfo {
  id: ModuleId;
  code: ModuleId;
  name: string;
  shortName: string;
  semester: SemesterId;
  accentTone: 'blue' | 'mint' | 'rose';
  color: string;
}

export interface DisciplineInfo {
  id: DisciplineId;
  code: DisciplineId;
  name: string;
  shortName: string;
  accent: string;
}

export interface CheatSheetClashTable {
  title: string;
  leftHeader: string;
  rightHeader: string;
  rows: { feature: string; left: string; right: string }[];
}

export interface LectureCheatSheet {
  clinicalPearls: string[];
  trapWords: { term: string; warning: string }[];
  clashTables: CheatSheetClashTable[];
}

export interface Lecture {
  id: string;
  module: ModuleId;
  discipline: DisciplineId;
  semester: SemesterId;
  title: string;
  code: string;
  cheatSheet: LectureCheatSheet;
}

interface BaseCard {
  id: string;
  format: StudyFormat;
  module: ModuleId;
  discipline: DisciplineId;
  semester: SemesterId;
  lectureId: string;
  lectureTitle?: string;
  sourceTag?: string;
  highYieldCount?: number;
  isSeed?: boolean;
  title: string;
  verification: VerificationStatus;
  highYield: boolean;
  due: boolean;
  weak: boolean;
  flagged?: boolean;
  mnemonic?: string;
  isShared?: boolean;
  ownerId?: string;
}

export interface MtfStatement {
  id: string;
  label?: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
  isTrue: boolean;
  trapWord?: string;
  rationale: string;
}

export interface MtfCard extends BaseCard {
  format: 'MTF';
  stem: string;
  statements: MtfStatement[];
}

export interface SbaqOption {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
  rationale: string;
}

export interface SbaqCard extends BaseCard {
  format: 'SBAQ';
  vignette: string;
  question: string;
  options: SbaqOption[];
  correctLetter: 'A' | 'B' | 'C' | 'D';
  clinicalPearl: string;
}

export interface SeqRubricItem {
  id: string;
  label: string;
  keywords: string[];
  marks: number;
}

export interface SeqCard extends BaseCard {
  format: 'SEQ';
  kind?: 'SEQ' | 'SAQ' | 'PBQ';
  totalMarks?: number;
  prompt: string;
  modelAnswer: string;
  rubric: SeqRubricItem[];
}

export type OspeDiagramId =
  | 'kidney_ureter'
  | 'bladder_trigone'
  | 'elastic_artery'
  | 'mmp_uti_plate'
  | 'bmm_dka_panel'
  | 'ctpa_pe'
  | 'cns-willis'
  | 'cvs-coronary'
  | 'custom-image';

export interface OspePin {
  id: string;
  x: number;
  y: number;
  structure: string;
  clinicalNote?: string;
}

export interface OspeLabRow {
  parameter: string;
  value: string;
  reference?: string;
  flag: 'High' | 'Low' | 'Pos' | 'Normal';
}

export interface OspeSubQuestion {
  id: string;
  label: string;
  prompt: string;
  expectedAnswer: string;
  keywords: string[];
  marks: number;
}

export interface OspeCard extends BaseCard {
  format: 'OSPE';
  diagramType: OspeDiagramId;
  mediaKind?:
    | 'gross_diagram'
    | 'microscopy'
    | 'mmp_culture'
    | 'bmm_panel'
    | 'radiology'
    | 'uploaded_image';
  stationCaption?: string;
  imageUrl?: string;
  totalMarks?: number;
  stationPrompt: string;
  timeLimitSec: number;
  pins: OspePin[];
  labPanelTitle?: string;
  labRows: OspeLabRow[];
  subQuestions: OspeSubQuestion[];
  stationAnswer: string;
}

export interface ClashRow {
  entity: string;
  columns: Record<string, string>;
  confusableNote?: string;
}

export interface ClashClue {
  id: string;
  prompt: string;
  correctEntity: string;
  explanation: string;
}

export interface ClashCard extends BaseCard {
  format: 'CLASH';
  deckTitle: string;
  columns: string[];
  rows: ClashRow[];
  clues: ClashClue[];
  summaryTip?: string;
}

export interface FlashcardCard extends BaseCard {
  format: 'FLASHCARD';
  cardStyle: 'flip' | 'cloze';
  frontPrompt: string;
  clozeTemplate?: string;
  backExplanation: string;
  hint?: string;
  pearl?: string;
}

export type StudyCard =
  | MtfCard
  | SbaqCard
  | SeqCard
  | OspeCard
  | ClashCard
  | FlashcardCard;

export interface CardAttempt {
  id: string;
  cardId: string;
  module: ModuleId;
  discipline: DisciplineId;
  lectureId: string;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  scoreRatio: number; // 0 to 1
  mtfNetScore?: number;
  missedSubItems?: string[];
  timestamp: string;
}

export type FsrsState = 'new' | 'learning' | 'review' | 'relearning';

export type FsrsGrade = 1 | 2 | 3 | 4;

export type V1ErrorTag =
  | 'none'
  | 'memory_gap'
  | 'confused_two'
  | 'misread_stem'
  | 'trap_wording';

export type V1ItemType = 'mtf' | 'sbaq' | 'seq' | 'ospe' | 'clash' | 'flashcard';

export interface ReviewStateRecord {
  id: string;
  ownerId: string;
  itemId: string;
  module: ModuleId;
  discipline: DisciplineId;
  lecture: string;
  itemType: V1ItemType;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  overconfidentMiss: boolean;
  lastScore: number; // 0..100
  mtfNetScore: number; // -10..10
  attempts: number;
  correctCount: number;
  intervalDays: number;
  nextReviewAt: number;
  lastReviewedAt: number;
  missedSubItems: string[];
  // Local-only answered flag (derived from attempts >= 1 / lastReviewedAt > 0 on Firestore read)
  answered?: boolean;
  // FSRS-4.5 DSR adaptive fields
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  fsrsState: FsrsState;
  retrievability: number;
}

export interface CardAnnotationRecord {
  id: string;
  ownerId: string;
  itemId: string;
  isFlagged: boolean;
  mnemonic: string;
  updatedAt: number;
}

export interface DailyActivityRecord {
  id: string;
  ownerId: string;
  dateKey: string; // YYYY-MM-DD
  cardsReviewed: number;
  scoreSum: number;
  mtfAttempts: number;
  mtfNetSum: number;
  updatedAt: number;
}

export type StudyQueueFilter = 'unanswered' | 'due' | 'all';

export interface FilterConfig {
  semester: SemesterId | 'ALL';
  module: ModuleId | 'ALL';
  discipline: DisciplineId | 'ALL';
  lectureId: string | 'ALL';
  highYieldOnly: boolean;
  dueOnly: boolean;
  weakOnly: boolean;
  mtfNegativeMarking: boolean;
  queueFilter?: StudyQueueFilter;
}

export interface OspeSimConfig {
  stationCount: number;
  minutesPerStation: number;
  semester?: SemesterId | 'ALL';
  module: ModuleId | 'ALL';
  passMarkPercent: number;
  audioBell: boolean;
}

export interface MockPaperConfig {
  questionCount: number;
  format: StudyFormat | 'MIXED';
  semester?: SemesterId | 'ALL';
  module: ModuleId | 'ALL';
  totalMinutes: number;
  passMarkPercent: number;
  negativeMarking: boolean;
  audioBell?: boolean;
}

export interface CohortPack {
  id: string;
  title: string;
  authorBatch: string;
  module: ModuleId;
  cardCount: number;
  verifiedBy: string;
  shareUrl: string;
  description: string;
  sampleCards: StudyCard[];
}

export interface RecordAttemptPayload {
  card: StudyCard;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  scoreRatio: number;
  mtfNetScore?: number;
  missedSubItems?: string[];
  attemptId?: string;
  isUpdate?: boolean;
}

export interface ActiveSessionCursor {
  scopeKey: string;
  queueIds: string[];
  currentIndex: number;
  answeredIds: string[];
  updatedAt: number;
}

export interface ActiveSession {
  title: string;
  mode: 'drill' | 'warmup' | 'ospe-sim' | 'mock-paper';
  cards: StudyCard[];
  mtfNegativeMarking: boolean;
  scopeKey?: string;
  sessionId?: string;
  initialIndex?: number;
  initialAnsweredIds?: string[];
  totalMinutes?: number;
  minutesPerStation?: number;
  passMarkPercent?: number;
  audioBell?: boolean;
}

export interface DayStreakEntry {
  dayLabel: string;
  dateIso: string;
  cardsReviewed: number;
  active: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  hasCompletedOnboarding: boolean;
  activeModule: ModuleId;
  scopeAllModules: boolean;
  examName: string;
  examDate: string; // YYYY-MM-DD
}
