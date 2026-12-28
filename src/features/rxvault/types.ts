export type RxTheme = 'dark' | 'light';

export type RxTabId = 'archive' | 'counter' | 'weak';

export type DrugSystem =
  | 'CVS'
  | 'Respi'
  | 'CNS'
  | 'GIT'
  | 'URS'
  | 'MSK'
  | 'HNL'
  | 'Endocrine'
  | 'Antimicrobials'
  | 'Emergency';

export interface DrugPK {
  absorption: string;
  distribution: string;
  metabolism: string;
  elimination: string;
  cypNotes: string;
  halfLife?: string;
}

export interface DrugADRs {
  common: string[];
  redFlag: string[];
}

export interface DrugDDI {
  interactingDrug: string;
  severity: 'major' | 'moderate' | 'minor';
  mechanism: string;
  management: string;
}

export interface DrugEntry {
  id: string;
  genericName: string;
  brandExamples?: string[];
  class: string;
  systems: DrugSystem[];
  block?: string;
  isPrototype?: boolean;
  isCustomImported?: boolean;
  summary: string;
  moaPD: string;
  pk: DrugPK;
  indications: string[];
  adrs: DrugADRs;
  ddis: DrugDDI[];
  contraindications: string[];
  antidoteOrMonitoring: string;
  examPearl: string;
  highYieldTags?: string[];
}

export type RxRoute = 'PO' | 'IV' | 'IM' | 'PR' | 'Neb' | 'SL' | 'SC';

export interface PatientVitals {
  bp: string;
  hr: string;
  rr: string;
  temp: string;
  spo2: string;
}

export interface PatientProfile {
  age: number;
  sex: 'M' | 'F';
  weightKg?: number;
  isPregnant?: boolean;
  pregnancyNote?: string;
  isBreastfeeding?: boolean;
  vitals: PatientVitals;
  allergies: string[];
  comorbidities: string[];
  currentMeds: string[];
  labs?: Record<string, string>;
}

export type SafetyAlertKind =
  | 'ALLERGY'
  | 'DDI'
  | 'CONTRAINDICATION'
  | 'WRONG_ROUTE'
  | 'PREGNANCY'
  | 'PEDIATRIC';

export interface CaseSlotOption {
  drugId: string;
  validRoutes: RxRoute[];
  preferredRoute: RxRoute;
}

export interface CaseRequiredSlot {
  label: string;
  options: CaseSlotOption[];
  weight: number;
  matchedFeedback: string;
  missingFeedback: string;
}

export interface CaseOptionalDrug {
  drugId: string;
  validRoutes?: RxRoute[];
  praise: string;
}

export interface CaseTrapRule {
  drugId: string;
  routes?: RxRoute[];
  kind: SafetyAlertKind;
  title: string;
  message: string;
  penalty?: number;
}

export interface CounterCase {
  id: string;
  caseNumber: number;
  title: string;
  system: DrugSystem;
  difficulty: 'Year 2' | 'Year 3' | 'Year 4' | 'Year 5';
  chiefComplaint: string;
  vignette: string;
  patient: PatientProfile;
  requiredSlots: CaseRequiredSlot[];
  optionalHelpfulDrugs?: CaseOptionalDrug[];
  dangerTraps: CaseTrapRule[];
  cautionTraps?: CaseTrapRule[];
  recommendedRegimenLabel: string;
  rubricExplanation: string;
  keyDrugIds: string[];
  examPearl: string;
}

export interface SelectedRxItem {
  drugId: string;
  route: RxRoute;
}

export interface SelectedRx {
  caseId: string;
  items: SelectedRxItem[];
  submittedAt?: string;
}

export type GradeVerdict = 'SAFE_OPTIMAL' | 'SUBOPTIMAL' | 'DANGEROUS_ERROR';

export interface SafetyAlert {
  kind: SafetyAlertKind;
  severity: 'danger' | 'warning';
  drugId: string;
  route?: RxRoute;
  title: string;
  message: string;
}

export interface FeedbackPoint {
  type: 'correct' | 'missed' | 'rationale' | 'warning';
  text: string;
}

export interface GradeResult {
  caseId: string;
  verdict: GradeVerdict;
  score: number;
  safetyAlerts: SafetyAlert[];
  feedbackPoints: FeedbackPoint[];
  matchedDrugIds: string[];
  missedRequiredLabels: string[];
  reviewedDrugIds: string[];
  gradedAt: string;
}

export interface CaseAttemptRecord {
  caseId: string;
  bestScore: number;
  lastVerdict: GradeVerdict;
  attemptsCount: number;
  lastAttemptAt: string;
}

export interface RxProgress {
  version: 1;
  theme: RxTheme;
  weakDrugIds: string[];
  customDrugs: DrugEntry[];
  caseAttempts: Record<string, CaseAttemptRecord>;
  totalDangerousErrors: number;
  lastActiveAt?: string;
}
