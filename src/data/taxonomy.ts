import type {
  ConfidenceLevel,
  DisciplineId,
  DisciplineInfo,
  ErrorTag,
  ModuleId,
  ModuleInfo,
  ModuleScope,
  SemesterId,
  StudyFormat,
} from '../types/medchamp';

export type SemesterNum = SemesterId;

export interface SemesterMeta {
  sem: SemesterId;
  scope: `SEM:${SemesterId}`;
  label: string;
  shortLabel: string;
  modules: ModuleId[];
}

export const SEMESTERS: SemesterMeta[] = [
  { sem: 1, scope: 'SEM:1', label: 'Semester 1', shortLabel: 'Sem 1', modules: ['MSK'] },
  { sem: 2, scope: 'SEM:2', label: 'Semester 2', shortLabel: 'Sem 2', modules: ['CVS', 'RESPI', 'URS'] },
  { sem: 3, scope: 'SEM:3', label: 'Semester 3', shortLabel: 'Sem 3', modules: ['CNS', 'GIT', 'HNL'] },
  { sem: 4, scope: 'SEM:4', label: 'Semester 4', shortLabel: 'Sem 4', modules: ['REPRO', 'ENDOCRINE', 'ICD'] },
];

export const MODULES: ModuleInfo[] = [
  {
    id: 'MSK',
    code: 'MSK',
    name: 'Musculoskeletal',
    shortName: 'MSK',
    semester: 1,
    accentTone: 'mint',
    color: 'text-amber-900 bg-amber-100/90 border-amber-300',
  },
  {
    id: 'CVS',
    code: 'CVS',
    name: 'Cardiovascular',
    shortName: 'CVS',
    semester: 2,
    accentTone: 'rose',
    color: 'text-rose-900 bg-rose-100/90 border-rose-300',
  },
  {
    id: 'RESPI',
    code: 'RESPI',
    name: 'Respiratory',
    shortName: 'RESPI',
    semester: 2,
    accentTone: 'blue',
    color: 'text-sky-900 bg-sky-100/90 border-sky-300',
  },
  {
    id: 'URS',
    code: 'URS',
    name: 'Urinary & Renal',
    shortName: 'URS',
    semester: 2,
    accentTone: 'mint',
    color: 'text-cyan-900 bg-cyan-100/90 border-cyan-300',
  },
  {
    id: 'CNS',
    code: 'CNS',
    name: 'Central Nervous System',
    shortName: 'CNS',
    semester: 3,
    accentTone: 'blue',
    color: 'text-indigo-900 bg-indigo-100/90 border-indigo-300',
  },
  {
    id: 'GIT',
    code: 'GIT',
    name: 'Gastrointestinal',
    shortName: 'GIT',
    semester: 3,
    accentTone: 'blue',
    color: 'text-orange-900 bg-orange-100/90 border-orange-300',
  },
  {
    id: 'HNL',
    code: 'HNL',
    name: 'Haematology & Lymphoreticular',
    shortName: 'H&L',
    semester: 3,
    accentTone: 'rose',
    color: 'text-red-900 bg-red-100/90 border-red-300',
  },
  {
    id: 'REPRO',
    code: 'REPRO',
    name: 'Reproductive',
    shortName: 'REPRO',
    semester: 4,
    accentTone: 'rose',
    color: 'text-pink-900 bg-pink-100/90 border-pink-300',
  },
  {
    id: 'ENDOCRINE',
    code: 'ENDOCRINE',
    name: 'Endocrine',
    shortName: 'ENDO',
    semester: 4,
    accentTone: 'mint',
    color: 'text-emerald-900 bg-emerald-100/90 border-emerald-300',
  },
  {
    id: 'ICD',
    code: 'ICD',
    name: 'Infectious & Communicable',
    shortName: 'ICD',
    semester: 4,
    accentTone: 'blue',
    color: 'text-teal-900 bg-teal-100/90 border-teal-300',
  },
];

export const DISCIPLINES: DisciplineInfo[] = [
  { id: 'ANA', code: 'ANA', name: 'Anatomy', shortName: 'ANA', accent: 'text-sky-800' },
  { id: 'PHY', code: 'PHY', name: 'Physiology', shortName: 'PHY', accent: 'text-emerald-800' },
  { id: 'PAT', code: 'PAT', name: 'Pathology', shortName: 'PAT', accent: 'text-rose-800' },
  { id: 'PHM', code: 'PHM', name: 'Pharmacology', shortName: 'PHM', accent: 'text-amber-800' },
  { id: 'BMM', code: 'BMM', name: 'Biochemistry & Molecular Med', shortName: 'BMM', accent: 'text-indigo-800' },
  { id: 'MMP', code: 'MMP', name: 'Microbiology & Parasitology', shortName: 'MMP', accent: 'text-teal-800' },
  { id: 'PH', code: 'PH', name: 'Public Health', shortName: 'PH', accent: 'text-blue-800' },
];

export const MODULE_MAP = Object.fromEntries(MODULES.map((m) => [m.code, m])) as Record<ModuleId, ModuleInfo>;
export const DISCIPLINE_MAP = Object.fromEntries(DISCIPLINES.map((d) => [d.code, d])) as Record<DisciplineId, DisciplineInfo>;

export function matchesScope(mod: ModuleId, scope: ModuleScope): boolean {
  if (scope === 'ALL') return true;
  if (scope.startsWith('SEM:')) {
    const sem = Number(scope.slice(4));
    return MODULE_MAP[mod]?.semester === sem;
  }
  return mod === scope;
}

export function formatScopeLabel(scope: ModuleScope): string {
  if (scope === 'ALL') return 'All Modules';
  if (scope.startsWith('SEM:')) return `Sem ${scope.slice(4)}`;
  return MODULE_MAP[scope as ModuleId]?.shortName || scope;
}

export const ITEM_TYPE_META: Record<
  StudyFormat,
  { label: string; shortLabel: string; badge: string; cardClass: string; desc: string }
> = {
  MTF: {
    label: 'MTF (+1 / −0.5)',
    shortLabel: 'MTF',
    badge: 'bg-sky-100 text-sky-900 border-sky-300',
    cardClass: 'pastel-sky hover:border-[#6EA8F0]',
    desc: 'Multiple True-False with abstain shield and negative marking.',
  },
  SBAQ: {
    label: 'SBAQ / BAQ Case',
    shortLabel: 'SBAQ/BAQ',
    badge: 'bg-pink-100 text-pink-900 border-pink-300',
    cardClass: 'pastel-blush hover:border-[#E58AAC]',
    desc: 'Single best answer vignettes with 1-line distractor elimination.',
  },
  OSPE: {
    label: '3-Min OSPE',
    shortLabel: 'OSPE',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    cardClass: 'pastel-peach hover:border-[#E6A95C]',
    desc: 'Timed image, microscopy, culture, and clinical data stations.',
  },
  CLASH: {
    label: 'Compare & Clash',
    shortLabel: 'Clash',
    badge: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    cardClass: 'pastel-lavender hover:border-[#9E84E8]',
    desc: 'Side-by-side confusable pairs across all 7 disciplines.',
  },
  SEQ: {
    label: 'SEQ / SAQ / PBQ',
    shortLabel: 'SEQ/PBQ',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    cardClass: 'pastel-sage hover:border-[#6BB588]',
    desc: 'Mark-scheme checklist and keyword coverage recall drills.',
  },
  FLASHCARD: {
    label: 'Flashcards',
    shortLabel: 'Flashcard',
    badge: 'bg-violet-100 text-violet-900 border-violet-300',
    cardClass: 'pastel-orchid hover:border-[#C77CC2]',
    desc: 'Rapid Front → Back flip and {{cloze}} blank recall cards.',
  },
};

export const CONFIDENCE_META: Record<
  ConfidenceLevel,
  { label: string; sub: string; nextDays: number; btnClass: string }
> = {
  Blanked: {
    label: 'Blanked',
    sub: 'Re-queue today',
    nextDays: 0.25,
    btnClass: 'border-rose-300 bg-rose-100 text-rose-900 hover:bg-rose-200/80',
  },
  Shaky: {
    label: 'Shaky',
    sub: 'Review in 1d',
    nextDays: 1,
    btnClass: 'border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200/80',
  },
  Solid: {
    label: 'Solid',
    sub: 'Expand interval',
    nextDays: 4,
    btnClass: 'border-emerald-300 bg-emerald-100 text-emerald-900 hover:bg-emerald-200/80',
  },
};

export const ERROR_TAG_META: Record<
  ErrorTag,
  { label: string; short: string; color: string; hint: string }
> = {
  'Memory Gap': {
    label: 'Memory Gap',
    short: 'Memory',
    color: 'text-rose-900 border-rose-300 bg-rose-100',
    hint: 'Forgot the core fact or cutoff',
  },
  'Confused Two': {
    label: 'Confused Two',
    short: 'Confused',
    color: 'text-indigo-900 border-indigo-300 bg-indigo-100',
    hint: 'Mixed up two similar conditions/drugs',
  },
  'Misread Stem': {
    label: 'Misread Stem',
    short: 'Misread',
    color: 'text-amber-900 border-amber-300 bg-amber-100',
    hint: 'Missed a clue, age, or negation',
  },
  'Trap Wording': {
    label: 'Trap / Flipped Wording',
    short: 'Trap',
    color: 'text-sky-900 border-sky-300 bg-sky-100',
    hint: 'Flipped term (anterior/posterior, inc/dec)',
  },
};

export const VALID_MODULES = new Set<ModuleId>(MODULES.map((m) => m.code));
export const VALID_DISCIPLINES = new Set<DisciplineId>(DISCIPLINES.map((d) => d.code));

export function makeLectureId(module: ModuleId, lectureTitle: string): string {
  const slug = lectureTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `lec-${module.toLowerCase()}-${slug || 'general'}`;
}
