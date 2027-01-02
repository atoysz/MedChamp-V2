import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { deleteLeaderboardProfile } from '../services/leaderboardService';
import {
  MODULE_MAP,
  VALID_DISCIPLINES,
  VALID_MODULES,
  makeLectureId,
} from '../data/taxonomy';
import type {
  CardAnnotationRecord,
  CohortPack,
  ConfidenceLevel,
  DailyActivityRecord,
  DisciplineId,
  ErrorTag,
  FsrsState,
  ModuleId,
  OspeDiagramId,
  OspeLabRow,
  OspePin,
  OspeSubQuestion,
  ReviewStateRecord,
  StudyCard,
  StudyFormat,
  V1ErrorTag,
  V1ItemType,
  VerificationStatus,
} from '../types/medchamp';
import {
  computeRetrievability,
  scheduleNextFsrsReview,
  studyFormatToV1ItemType,
} from '../utils/fsrs';
import {
  deleteCachedSharedPack,
  getCachedSharedPacksByModule,
  getModulePackSyncMeta,
  putCachedSharedPack,
  setModulePackSyncMeta,
  type SharedPackRecord,
} from '../utils/localDb';
import type { PreparedSharedPack } from '../utils/packUploader';
import {
  MAX_STUDY_ITEM_PAYLOAD_CHARS,
  offloadInlineOspeImageIfNeeded,
} from '../utils/ospeImageStorage';
import {
  auth,
  db,
  handleFirestoreError,
  logFirestoreError,
  OperationType,
} from './firebase';

export const DECK_ADMIN_EMAIL = 'adamummi12@gmail.com';

export function isDeckAdminUser(
  user: Pick<User, 'email' | 'emailVerified'> | null | undefined
): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.trim().toLowerCase() === DECK_ADMIN_EMAIL.toLowerCase()
  );
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function v1ConfidenceToV2(raw: unknown): ConfidenceLevel {
  const s = String(raw || '').toLowerCase();
  if (s === 'blanked') return 'Blanked';
  if (s === 'solid') return 'Solid';
  return 'Shaky';
}

function v2ConfidenceToV1(c: ConfidenceLevel): 'blanked' | 'shaky' | 'solid' {
  if (c === 'Blanked') return 'blanked';
  if (c === 'Solid') return 'solid';
  return 'shaky';
}

function v1ErrorTagToV2(raw: unknown): ErrorTag[] {
  const s = String(raw || '').toLowerCase();
  if (s === 'memory_gap') return ['Memory Gap'];
  if (s === 'confused_two') return ['Confused Two'];
  if (s === 'misread_stem') return ['Misread Stem'];
  if (s === 'trap_wording') return ['Trap Wording'];
  return [];
}

function v2ErrorTagToV1(tags: ErrorTag[]): V1ErrorTag {
  const first = tags[0];
  if (first === 'Memory Gap') return 'memory_gap';
  if (first === 'Confused Two') return 'confused_two';
  if (first === 'Misread Stem') return 'misread_stem';
  if (first === 'Trap Wording') return 'trap_wording';
  return 'none';
}

function v1VerificationToV2(raw: unknown): VerificationStatus {
  return String(raw || '').toLowerCase() === 'verified'
    ? 'Verified'
    : 'AI Draft';
}

function v2VerificationToV1(v: VerificationStatus): 'verified' | 'ai_draft' {
  return v === 'Verified' ? 'verified' : 'ai_draft';
}

function v1ItemTypeToFormat(raw: unknown): StudyFormat {
  const s = String(raw || '').toLowerCase();
  switch (s) {
    case 'mtf':
      return 'MTF';
    case 'sbaq':
      return 'SBAQ';
    case 'seq':
      return 'SEQ';
    case 'ospe':
      return 'OSPE';
    case 'clash':
      return 'CLASH';
    case 'flashcard':
    default:
      return 'FLASHCARD';
  }
}

export function studyCardToPayload(card: StudyCard): Record<string, unknown> {
  if (card.format === 'MTF') {
    return {
      stem: card.stem,
      statements: card.statements.map((s, idx) => ({
        id: s.id,
        label: s.label ?? String.fromCharCode(65 + idx),
        text: s.text,
        answer: s.isTrue,
        isTrue: s.isTrue,
        trapWord: s.trapWord,
        rationale: s.rationale,
      })),
    };
  }
  if (card.format === 'SBAQ') {
    return {
      vignette: card.vignette,
      question: card.question,
      correctLetter: card.correctLetter,
      options: card.options.map((o) => ({
        label: o.letter,
        text: o.text,
        isCorrect: o.letter === card.correctLetter,
        why: o.rationale,
      })),
      clinicalPearl: card.clinicalPearl,
    };
  }
  if (card.format === 'SEQ') {
    return {
      kind: card.kind ?? 'SEQ',
      stem: card.prompt,
      prompt: card.prompt,
      totalMarks:
        card.totalMarks ?? card.rubric.reduce((sum, r) => sum + r.marks, 0),
      modelAnswer: card.modelAnswer,
      rubricPoints: card.rubric.map((r) => ({
        id: r.id,
        label: r.label,
        marks: r.marks,
        keywords: r.keywords,
      })),
    };
  }
  if (card.format === 'OSPE') {
    return {
      svgId: card.diagramType,
      diagramType: card.diagramType,
      mediaKind: card.mediaKind ?? 'gross_diagram',
      stationCaption: card.stationCaption,
      imageUrl: card.imageUrl,
      totalMarks:
        card.totalMarks ??
        card.subQuestions.reduce((sum, q) => sum + q.marks, 0),
      scenario: card.stationPrompt,
      stationPrompt: card.stationPrompt,
      durationSec: card.timeLimitSec,
      pins: card.pins.map((p) => ({
        label: p.id,
        x: p.x,
        y: p.y,
        answer: p.structure,
        clinicalNote: p.clinicalNote,
      })),
      labPanelTitle: card.labPanelTitle,
      labRows: card.labRows,
      subQuestions: card.subQuestions.map((q) => ({
        id: q.id,
        label: q.label,
        prompt: q.prompt,
        modelAnswer: q.expectedAnswer,
        keywords: q.keywords,
        marks: q.marks,
      })),
      stationAnswer: card.stationAnswer,
    };
  }
  if (card.format === 'CLASH') {
    return {
      deckTitle: card.deckTitle,
      columns: card.columns,
      rows: card.rows,
      clues: card.clues,
      summaryTip: card.summaryTip,
    };
  }
  return {
    cardStyle: card.cardStyle,
    front: card.frontPrompt,
    clozeTemplate: card.clozeTemplate,
    back: card.backExplanation,
    hint: card.hint,
    pearl: card.pearl,
  };
}

export function payloadToStudyCard(
  id: string,
  meta: {
    ownerId?: string;
    itemType: unknown;
    module: unknown;
    discipline: unknown;
    lecture: unknown;
    sourceTag?: unknown;
    highYieldCount?: unknown;
    verificationStatus?: unknown;
    title: unknown;
    isSeed?: boolean;
    isShared?: boolean;
  },
  payload: Record<string, unknown>
): StudyCard {
  const modRaw = String(meta.module || 'CVS').toUpperCase() as ModuleId;
  const mod: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : 'CVS';
  const discRaw = String(meta.discipline || 'ANA').toUpperCase() as DisciplineId;
  const disc: DisciplineId = VALID_DISCIPLINES.has(discRaw) ? discRaw : 'ANA';
  const semester = MODULE_MAP[mod].semester;
  const lectureTitle = String(meta.lecture || 'General').slice(0, 140);
  const lectureId = makeLectureId(mod, lectureTitle);
  const format = v1ItemTypeToFormat(meta.itemType);
  const highYieldCount = Math.max(
    1,
    Math.min(20, Number(meta.highYieldCount) || 1)
  );

  const base = {
    id,
    ownerId: meta.ownerId,
    format,
    module: mod,
    discipline: disc,
    semester,
    lectureId,
    lectureTitle,
    sourceTag: String(meta.sourceTag || 'Past Year').slice(0, 80),
    highYieldCount,
    isSeed: Boolean(meta.isSeed),
    isShared: Boolean(meta.isShared),
    title: String(meta.title || 'Untitled Question').slice(0, 220),
    verification: v1VerificationToV2(meta.verificationStatus),
    highYield: highYieldCount >= 2,
    due: true,
    weak: false,
  };

  if (format === 'MTF') {
    const rawStmts = Array.isArray(payload.statements) ? payload.statements : [];
    const labels: Array<'A' | 'B' | 'C' | 'D' | 'E'> = [
      'A',
      'B',
      'C',
      'D',
      'E',
    ];
    const statements = labels.map((lbl, idx) => {
      const s = (rawStmts[idx] || {}) as Record<string, unknown>;
      return {
        id: String(s.id || `${id}-s-${idx}`),
        label: lbl,
        text: String(s.text || `Statement ${lbl}`),
        isTrue:
          typeof s.isTrue === 'boolean' ? s.isTrue : Boolean(s.answer),
        trapWord: s.trapWord ? String(s.trapWord) : undefined,
        rationale: String(s.rationale || ''),
      };
    });
    return {
      ...base,
      format: 'MTF',
      stem: String(payload.stem || base.title),
      statements,
    };
  }

  if (format === 'SBAQ') {
    const rawOpts = Array.isArray(payload.options) ? payload.options : [];
    const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    let correctLetter: 'A' | 'B' | 'C' | 'D' = 'A';
    if (
      typeof payload.correctLetter === 'string' &&
      ['A', 'B', 'C', 'D'].includes(payload.correctLetter.toUpperCase())
    ) {
      correctLetter = payload.correctLetter.toUpperCase() as
        | 'A'
        | 'B'
        | 'C'
        | 'D';
    }
    const options = letters.map((letter, idx) => {
      const o = (rawOpts[idx] || {}) as Record<string, unknown>;
      if (o.isCorrect === true) correctLetter = letter;
      return {
        letter,
        text: String(o.text || `Option ${letter}`),
        rationale: String(o.rationale || o.why || ''),
      };
    });
    return {
      ...base,
      format: 'SBAQ',
      vignette: String(payload.vignette || ''),
      question: String(payload.question || 'What is the single best answer?'),
      options,
      correctLetter,
      clinicalPearl: String(payload.clinicalPearl || ''),
    };
  }

  if (format === 'SEQ') {
    const rawRubric = Array.isArray(payload.rubric)
      ? payload.rubric
      : Array.isArray(payload.rubricPoints)
        ? payload.rubricPoints
        : [];
    const rubric = rawRubric.map((r, idx) => {
      const pt = (r || {}) as Record<string, unknown>;
      return {
        id: String(pt.id || `${id}-r-${idx}`),
        label: String(pt.label || `Point ${idx + 1}`),
        marks: Number(pt.marks) > 0 ? Number(pt.marks) : 1,
        keywords: Array.isArray(pt.keywords)
          ? pt.keywords.map(String).filter(Boolean)
          : [],
      };
    });
    return {
      ...base,
      format: 'SEQ',
      kind:
        payload.kind === 'SAQ' || payload.kind === 'PBQ'
          ? payload.kind
          : 'SEQ',
      totalMarks:
        Number(payload.totalMarks) ||
        rubric.reduce((sum, r) => sum + r.marks, 0),
      prompt: String(payload.prompt || payload.stem || base.title),
      modelAnswer: String(payload.modelAnswer || ''),
      rubric,
    };
  }

  if (format === 'OSPE') {
    const rawPins = Array.isArray(payload.pins) ? payload.pins : [];
    const pins: OspePin[] = rawPins.map((p, idx) => {
      const pin = (p || {}) as Record<string, unknown>;
      return {
        id: String(pin.id || pin.label || String.fromCharCode(65 + idx)),
        x: Number(pin.x) || 50,
        y: Number(pin.y) || 50,
        structure: String(pin.structure || pin.answer || ''),
        clinicalNote: pin.clinicalNote ? String(pin.clinicalNote) : undefined,
      };
    });
    const rawLabs = Array.isArray(payload.labRows) ? payload.labRows : [];
    const labRows: OspeLabRow[] = rawLabs.map((r) => {
      const row = (r || {}) as Record<string, unknown>;
      const flagRaw = String(row.flag || 'Normal');
      const flag: OspeLabRow['flag'] =
        flagRaw === 'High' || flagRaw === 'high'
          ? 'High'
          : flagRaw === 'Low' || flagRaw === 'low'
            ? 'Low'
            : flagRaw === 'Pos' || flagRaw === 'pos'
              ? 'Pos'
              : 'Normal';
      return {
        parameter: String(row.parameter || ''),
        value: String(row.value || ''),
        reference: row.reference ? String(row.reference) : undefined,
        flag,
      };
    });
    const rawQs = Array.isArray(payload.subQuestions)
      ? payload.subQuestions
      : [];
    const subQuestions: OspeSubQuestion[] = rawQs.map((q, idx) => {
      const sq = (q || {}) as Record<string, unknown>;
      return {
        id: String(sq.id || `${id}-q-${idx}`),
        label: String(sq.label || `Q${idx + 1}`),
        prompt: String(sq.prompt || ''),
        expectedAnswer: String(sq.expectedAnswer || sq.modelAnswer || ''),
        keywords: Array.isArray(sq.keywords)
          ? sq.keywords.map(String).filter(Boolean)
          : [],
        marks: Number(sq.marks) > 0 ? Number(sq.marks) : 1,
      };
    });

    return {
      ...base,
      format: 'OSPE',
      diagramType:
        (String(payload.diagramType || payload.svgId || 'custom-image') as OspeDiagramId) ||
        'custom-image',
      mediaKind: payload.mediaKind as StudyCard extends { mediaKind?: infer M } ? M : undefined,
      stationCaption: payload.stationCaption
        ? String(payload.stationCaption)
        : undefined,
      imageUrl: payload.imageUrl ? String(payload.imageUrl) : undefined,
      totalMarks:
        Number(payload.totalMarks) ||
        subQuestions.reduce((sum, q) => sum + q.marks, 0),
      stationPrompt: String(
        payload.stationPrompt || payload.scenario || base.title
      ),
      timeLimitSec: Number(payload.timeLimitSec || payload.durationSec) || 180,
      pins,
      labPanelTitle: payload.labPanelTitle
        ? String(payload.labPanelTitle)
        : undefined,
      labRows,
      subQuestions,
      stationAnswer: String(payload.stationAnswer || ''),
    };
  }

  if (format === 'CLASH') {
    const columns = Array.isArray(payload.columns)
      ? payload.columns.map(String)
      : [];
    const rawRows = Array.isArray(payload.rows) ? payload.rows : [];
    const rows = rawRows.map((r) => {
      const row = (r || {}) as Record<string, unknown>;
      return {
        entity: String(row.entity || ''),
        columns:
          row.columns && typeof row.columns === 'object'
            ? (row.columns as Record<string, string>)
            : {},
        confusableNote: row.confusableNote
          ? String(row.confusableNote)
          : undefined,
      };
    });
    const rawClues = Array.isArray(payload.clues) ? payload.clues : [];
    const clues = rawClues.map((c, idx) => {
      const clue = (c || {}) as Record<string, unknown>;
      return {
        id: String(clue.id || `${id}-c-${idx}`),
        prompt: String(clue.prompt || ''),
        correctEntity: String(clue.correctEntity || ''),
        explanation: String(clue.explanation || ''),
      };
    });
    return {
      ...base,
      format: 'CLASH',
      deckTitle: String(payload.deckTitle || base.title),
      columns,
      rows,
      clues,
      summaryTip: payload.summaryTip ? String(payload.summaryTip) : undefined,
    };
  }

  const cardStyle = payload.cardStyle === 'cloze' ? 'cloze' : 'flip';
  return {
    ...base,
    format: 'FLASHCARD',
    cardStyle,
    frontPrompt: String(payload.frontPrompt || payload.front || base.title),
    clozeTemplate: payload.clozeTemplate
      ? String(payload.clozeTemplate)
      : undefined,
    backExplanation: String(payload.backExplanation || payload.back || ''),
    hint: payload.hint ? String(payload.hint) : undefined,
    pearl: payload.pearl ? String(payload.pearl) : undefined,
  };
}

export async function studyCardToV1DocData(
  card: StudyCard,
  ownerId: string,
  options?: { isPublic?: boolean; now?: number }
): Promise<Record<string, unknown>> {
  const safeCard = await offloadInlineOspeImageIfNeeded(
    card,
    Boolean(options?.isPublic)
  );
  const payloadJson = JSON.stringify(studyCardToPayload(safeCard));
  if (payloadJson.length > MAX_STUDY_ITEM_PAYLOAD_CHARS) {
    throw new Error(
      `Card payload (${payloadJson.length} chars) exceeds Firestore's 24 KB limit.`
    );
  }
  const now = options?.now ?? Date.now();
  return {
    ownerId,
    itemType: studyFormatToV1ItemType(safeCard.format),
    module: safeCard.module,
    discipline: safeCard.discipline,
    lecture: (safeCard.lectureTitle || safeCard.title || 'General').slice(0, 140),
    sourceTag: (safeCard.sourceTag || 'MedChamp V2').slice(0, 80),
    highYieldCount: Math.max(
      1,
      Math.min(20, Math.round(safeCard.highYieldCount || (safeCard.highYield ? 3 : 1)))
    ),
    verificationStatus: v2VerificationToV1(safeCard.verification),
    title: safeCard.title.slice(0, 220),
    payloadJson,
    createdAt: now,
    updatedAt: now,
  };
}

export function v1DocToStudyCard(
  id: string,
  data: Record<string, unknown>,
  isShared = false
): StudyCard {
  const payload = safeJsonParse<Record<string, unknown>>(
    String(data.payloadJson || '{}'),
    {}
  );
  return payloadToStudyCard(
    id,
    {
      ownerId: String(data.ownerId || ''),
      itemType: data.itemType,
      module: data.module,
      discipline: data.discipline,
      lecture: data.lecture,
      sourceTag: data.sourceTag,
      highYieldCount: data.highYieldCount,
      verificationStatus: data.verificationStatus,
      title: data.title,
      isSeed: false,
      isShared,
    },
    payload
  );
}

export function docToReviewState(
  id: string,
  data: Record<string, unknown>
): ReviewStateRecord {
  const modRaw = String(data.module || 'CVS').toUpperCase() as ModuleId;
  const discRaw = String(data.discipline || 'ANA').toUpperCase() as DisciplineId;
  const intervalDays = Math.max(0.25, Number(data.intervalDays) || 0.25);
  const lastReviewedAt = Number(data.lastReviewedAt) || Date.now();
  const stability = Math.max(0.25, Number(data.stability) || intervalDays);
  const difficulty = Math.max(1, Math.min(10, Number(data.difficulty) || 5.2));
  const fsrsRaw = String(data.fsrsState || 'review');
  const fsrsState: FsrsState =
    fsrsRaw === 'new' ||
    fsrsRaw === 'learning' ||
    fsrsRaw === 'review' ||
    fsrsRaw === 'relearning'
      ? fsrsRaw
      : 'review';

  const parsedTags = safeJsonParse<ErrorTag[]>(
    String(data.errorTagsJson || '[]'),
    []
  );
  const errorTags =
    parsedTags.length > 0 ? parsedTags : v1ErrorTagToV2(data.errorTag);

  return {
    id,
    ownerId: String(data.ownerId || ''),
    itemId: String(data.itemId || ''),
    module: VALID_MODULES.has(modRaw) ? modRaw : 'CVS',
    discipline: VALID_DISCIPLINES.has(discRaw) ? discRaw : 'ANA',
    lecture: String(data.lecture || 'General').slice(0, 140),
    itemType: (String(data.itemType || 'mtf') as V1ItemType) || 'mtf',
    confidence: v1ConfidenceToV2(data.confidence),
    errorTags,
    overconfidentMiss: Boolean(data.overconfidentMiss),
    lastScore: Math.max(0, Math.min(100, Number(data.lastScore) || 0)),
    mtfNetScore: Math.max(-10, Math.min(10, Number(data.mtfNetScore) || 0)),
    attempts: Math.max(1, Number(data.attempts) || 1),
    correctCount: Math.max(0, Number(data.correctCount) || 0),
    intervalDays,
    nextReviewAt: Number(data.nextReviewAt) || Date.now(),
    lastReviewedAt,
    missedSubItems: safeJsonParse<string[]>(
      String(data.missedSubItemsJson || '[]'),
      []
    ),
    answered: true,
    stability,
    difficulty,
    reps: Math.max(0, Number(data.reps) || 1),
    lapses: Math.max(0, Number(data.lapses) || 0),
    fsrsState,
    retrievability: computeRetrievability(
      Math.max(0, (Date.now() - lastReviewedAt) / 86_400_000),
      stability
    ),
  };
}

export function reviewStateToFirestoreDoc(
  state: ReviewStateRecord,
  uid: string
): Record<string, unknown> {
  const safeItemId = state.itemId.slice(0, 140);
  const safeMissed = Array.isArray(state.missedSubItems)
    ? state.missedSubItems.slice(0, 12)
    : [];
  const safeTags = Array.isArray(state.errorTags)
    ? state.errorTags.slice(0, 4)
    : [];

  const attempts = Math.max(
    1,
    Math.min(10000, Math.round(Number(state.attempts) || 1))
  );
  const correctCount = Math.max(
    0,
    Math.min(attempts, Math.round(Number(state.correctCount) || 0))
  );
  const lastReviewedAt = Math.round(Number(state.lastReviewedAt) || Date.now());
  const rawNextReviewAt = Math.round(Number(state.nextReviewAt) || lastReviewedAt);
  const nextReviewAt = Math.max(
    lastReviewedAt,
    Math.min(lastReviewedAt + 31_536_000_000, rawNextReviewAt)
  );

  return {
    ownerId: uid,
    itemId: safeItemId,
    module: state.module,
    discipline: state.discipline,
    lecture: String(state.lecture || '').slice(0, 140),
    itemType: state.itemType,
    confidence: v2ConfidenceToV1(state.confidence),
    errorTag: v2ErrorTagToV1(safeTags),
    overconfidentMiss: Boolean(state.overconfidentMiss),
    lastScore: Math.max(0, Math.min(100, Math.round(Number(state.lastScore) || 0))),
    mtfNetScore: Math.max(
      -10,
      Math.min(10, Number((Number(state.mtfNetScore) || 0).toFixed(2)))
    ),
    attempts,
    correctCount,
    intervalDays: Math.max(
      0.25,
      Math.min(365, Number((Number(state.intervalDays) || 0.25).toFixed(2)))
    ),
    nextReviewAt,
    lastReviewedAt,
    missedSubItemsJson: JSON.stringify(safeMissed).slice(0, 3900),
    // Note: `answered` is intentionally local-only; firestore.rules enforces hasOnlyAllowedFields
    // on reviewStates without `answered`, so it is derived from attempts >= 1 / lastReviewedAt > 0 on read.
    // V2 FSRS fields
    stability: Math.max(0, Math.min(3650, Number(state.stability) || 0.25)),
    difficulty: Math.max(1, Math.min(10, Number(state.difficulty) || 5.2)),
    reps: Math.max(0, Math.min(10000, Math.round(Number(state.reps) || 0))),
    lapses: Math.max(0, Math.min(10000, Math.round(Number(state.lapses) || 0))),
    fsrsState: state.fsrsState || 'review',
    retrievability: Math.max(0, Math.min(1, Number(state.retrievability) || 1)),
    errorTagsJson: JSON.stringify(safeTags).slice(0, 580),
  };
}

export function docToCohortPack(
  id: string,
  data: Record<string, unknown>
): CohortPack {
  const modRaw = String(data.module || 'CNS').toUpperCase() as ModuleId;
  const mod: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : 'CNS';
  const rawItems = safeJsonParse<Record<string, unknown>[]>(
    String(data.itemsJson || '[]'),
    []
  );
  const sampleCards: StudyCard[] = rawItems.map((it, idx) =>
    payloadToStudyCard(
      `${id}_c_${idx}`,
      {
        ownerId: String(data.ownerId || ''),
        itemType: it.itemType || 'flashcard',
        module: it.module || mod,
        discipline: it.discipline || 'ANA',
        lecture: it.lecture || data.title || 'Shared Pack',
        sourceTag: it.sourceTag || data.shareCode || 'Cohort Pack',
        highYieldCount: it.highYieldCount ?? 2,
        verificationStatus: it.verificationStatus ?? 'verified',
        title: it.title || `Pack Card ${idx + 1}`,
      },
      (it.payload as Record<string, unknown>) || {}
    )
  );

  return {
    id,
    title: String(data.title || 'Shared Pack').slice(0, 160),
    authorBatch: String(data.authorName || 'Medical Student').slice(0, 80),
    module: mod,
    cardCount: Math.max(sampleCards.length, Number(data.itemCount) || 1),
    verifiedBy: String(data.shareCode || 'Peer-Shared Deck').slice(0, 32),
    shareUrl: `?pack=${encodeURIComponent(id)}`,
    description: String(data.description || '').slice(0, 500),
    sampleCards,
  };
}

export function subscribeStudyItems(
  uid: string,
  onData: (items: StudyCard[]) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'studyItems'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({
          card: v1DocToStudyCard(d.id, d.data() as Record<string, unknown>),
          updatedAt: Number((d.data() as Record<string, unknown>).updatedAt) || 0,
        }))
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((x) => x.card);
      onData(items);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'studyItems');
    }
  );
}

export function subscribeReviewStates(
  uid: string,
  onData: (states: Record<string, ReviewStateRecord>) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'reviewStates'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, ReviewStateRecord> = {};
      for (const d of snap.docs) {
        const st = docToReviewState(d.id, d.data() as Record<string, unknown>);
        map[st.itemId] = st;
      }
      onData(map);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'reviewStates');
    }
  );
}

export function subscribeCohortPacks(
  uid: string,
  onData: (packs: CohortPack[]) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'cohortPacks'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const packs = snap.docs
        .map((d) => ({
          pack: docToCohortPack(d.id, d.data() as Record<string, unknown>),
          createdAt: Number((d.data() as Record<string, unknown>).createdAt) || 0,
        }))
        .sort((a, b) => b.createdAt - a.createdAt)
        .map((x) => x.pack);
      onData(packs);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'cohortPacks');
    }
  );
}

export function subscribePublicCohortPacks(
  onData: (packs: CohortPack[]) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'cohortPacks'), where('isPublic', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const packs = snap.docs
        .map((d) => ({
          pack: docToCohortPack(d.id, d.data() as Record<string, unknown>),
          createdAt: Number((d.data() as Record<string, unknown>).createdAt) || 0,
        }))
        .sort((a, b) => b.createdAt - a.createdAt)
        .map((x) => x.pack);
      onData(packs);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'cohortPacks');
    }
  );
}

export async function saveStudyItem(card: StudyCard): Promise<string> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const itemId =
    card.id && card.id.startsWith('custom_')
      ? card.id
      : `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const ref = doc(db, 'studyItems', itemId);
  const docData = await studyCardToV1DocData(card, user.uid);
  try {
    await setDoc(ref, docData);
    return itemId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `studyItems/${itemId}`);
  }
}

export async function updateItemVerification(
  itemId: string,
  verificationStatus: VerificationStatus
): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'studyItems', itemId);
  try {
    await updateDoc(ref, {
      verificationStatus: v2VerificationToV1(verificationStatus),
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `studyItems/${itemId}`);
  }
}

export async function updateStudyItem(card: StudyCard): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const safeCard = await offloadInlineOspeImageIfNeeded(card, false);
  const payloadJson = JSON.stringify(studyCardToPayload(safeCard));
  if (payloadJson.length > MAX_STUDY_ITEM_PAYLOAD_CHARS) {
    throw new Error(
      `Card payload (${payloadJson.length} chars) exceeds Firestore's 24 KB limit.`
    );
  }
  const ref = doc(db, 'studyItems', safeCard.id);
  try {
    await updateDoc(ref, {
      title: safeCard.title.slice(0, 220),
      lecture: (safeCard.lectureTitle || safeCard.title || 'General').slice(0, 140),
      verificationStatus: v2VerificationToV1(safeCard.verification),
      payloadJson,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `studyItems/${safeCard.id}`);
  }
}

export async function updateStudyItemMeta(
  itemId: string,
  updates: {
    module?: ModuleId;
    discipline?: DisciplineId;
    lecture?: string;
    verificationStatus?: VerificationStatus;
  }
): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'studyItems', itemId);
  const patch: Record<string, unknown> = { updatedAt: Date.now() };
  if (updates.module) patch.module = updates.module;
  if (updates.discipline) patch.discipline = updates.discipline;
  if (typeof updates.lecture === 'string' && updates.lecture.trim()) {
    patch.lecture = updates.lecture.trim().slice(0, 140);
  }
  if (updates.verificationStatus) {
    patch.verificationStatus = v2VerificationToV1(updates.verificationStatus);
  }
  try {
    await updateDoc(ref, patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `studyItems/${itemId}`);
  }
}

export async function deleteStudyItem(itemId: string): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'studyItems', itemId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `studyItems/${itemId}`);
  }
}

export function buildNextReviewState(params: {
  card: StudyCard;
  existing?: ReviewStateRecord;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  scoreRatio: number;
  mtfNetScore?: number;
  missedSubItems?: string[];
  ownerId?: string;
}): ReviewStateRecord {
  const ownerId = params.ownerId || auth?.currentUser?.uid || 'local';
  return scheduleNextFsrsReview({ ...params, ownerId });
}

export async function syncReviewStateDoc(
  state: ReviewStateRecord
): Promise<ReviewStateRecord | null> {
  const user = auth?.currentUser;
  if (!db || !user) return null;

  const safeItemId = state.itemId.slice(0, 140);
  if (!safeItemId || safeItemId.startsWith('pdf_tmp_')) return null;

  const stateId = `${user.uid}_${safeItemId}`;
  const docData = reviewStateToFirestoreDoc(state, user.uid);
  try {
    await setDoc(doc(db, 'reviewStates', stateId), docData);
    return {
      ...state,
      id: stateId,
      ownerId: user.uid,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `reviewStates/${stateId}`);
  }
}

export async function saveReviewState(params: {
  card: StudyCard;
  existing?: ReviewStateRecord;
  confidence: ConfidenceLevel;
  errorTags: ErrorTag[];
  scoreRatio: number;
  mtfNetScore?: number;
  missedSubItems?: string[];
}): Promise<ReviewStateRecord> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const next = buildNextReviewState({ ...params, ownerId: user.uid });
  const synced = await syncReviewStateDoc(next);
  return synced || next;
}

export async function publishCohortPack(params: {
  title: string;
  description: string;
  module: ModuleId | 'MIXED';
  discipline: DisciplineId | 'MIXED';
  isPublic: boolean;
  items: StudyCard[];
}): Promise<CohortPack> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  if (!params.items.length) throw new Error('Cannot publish an empty pack.');

  const now = Date.now();
  const packId = `pack_${now}_${Math.random().toString(36).slice(2, 6)}`;
  const shareCode = `MS-${params.module === 'MIXED' ? 'MIX' : params.module}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`.replace(/[^A-Z0-9-]/g, '');

  const offloadedItems = await Promise.all(
    params.items
      .slice(0, 200)
      .map((it) => offloadInlineOspeImageIfNeeded(it, params.isPublic))
  );

  const compactItems = offloadedItems.map((it) => ({
    itemType: studyFormatToV1ItemType(it.format),
    module: it.module,
    discipline: it.discipline,
    lecture: it.lectureTitle || it.title,
    sourceTag: it.sourceTag || 'Cohort Pack',
    highYieldCount: it.highYieldCount ?? 2,
    verificationStatus: v2VerificationToV1(it.verification),
    title: it.title,
    payload: studyCardToPayload(it),
  }));

  const itemsJson = JSON.stringify(compactItems);
  if (itemsJson.length > 120000) {
    throw new Error(
      'This pack exceeds the size limit (120 KB). Filter to a single module or fewer items.'
    );
  }
  const docData = {
    ownerId: user.uid,
    authorName: (user.displayName || 'Med Student').slice(0, 80),
    title: params.title.slice(0, 160),
    description: params.description.slice(0, 500),
    module: params.module,
    discipline: params.discipline,
    isPublic: params.isPublic,
    shareCode: shareCode.slice(0, 32),
    itemCount: compactItems.length,
    itemsJson,
    createdAt: now,
    updatedAt: now,
  };

  try {
    await setDoc(doc(db, 'cohortPacks', packId), docData);
    return docToCohortPack(packId, docData);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `cohortPacks/${packId}`);
  }
}

export async function fetchCohortPackById(
  packId: string
): Promise<CohortPack | null> {
  if (!db || !auth?.currentUser) return null;
  const ref = doc(db, 'cohortPacks', packId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return docToCohortPack(snap.id, snap.data() as Record<string, unknown>);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `cohortPacks/${packId}`);
  }
}

export async function deleteCohortPack(packId: string): Promise<void> {
  if (!db || !auth?.currentUser) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'cohortPacks', packId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `cohortPacks/${packId}`);
  }
}

export function docToCardAnnotation(
  id: string,
  data: Record<string, unknown>
): CardAnnotationRecord {
  return {
    id,
    ownerId: String(data.ownerId || ''),
    itemId: String(data.itemId || '').slice(0, 140),
    isFlagged: Boolean(data.isFlagged),
    mnemonic: String(data.mnemonic || '').slice(0, 600),
    updatedAt: Number(data.updatedAt) || Date.now(),
  };
}

export function subscribeCardAnnotations(
  uid: string,
  onData: (map: Record<string, CardAnnotationRecord>) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'cardAnnotations'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, CardAnnotationRecord> = {};
      for (const d of snap.docs) {
        const annot = docToCardAnnotation(d.id, d.data() as Record<string, unknown>);
        map[annot.itemId] = annot;
      }
      onData(map);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'cardAnnotations');
    }
  );
}

export async function saveCardAnnotation(
  itemId: string,
  data: { isFlagged: boolean; mnemonic: string }
): Promise<CardAnnotationRecord> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const safeItemId = itemId.slice(0, 140);
  const annotId = `${user.uid}_${safeItemId}`;
  const now = Date.now();
  const docData = {
    ownerId: user.uid,
    itemId: safeItemId,
    isFlagged: Boolean(data.isFlagged),
    mnemonic: String(data.mnemonic || '').slice(0, 600),
    updatedAt: now,
  };
  try {
    await setDoc(doc(db, 'cardAnnotations', annotId), docData);
    return { id: annotId, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `cardAnnotations/${annotId}`);
  }
}

export function docToDailyActivity(
  id: string,
  data: Record<string, unknown>
): DailyActivityRecord {
  return {
    id,
    ownerId: String(data.ownerId || ''),
    dateKey: String(data.dateKey || '').slice(0, 10),
    cardsReviewed: Math.max(
      0,
      Math.min(2000, Math.round(Number(data.cardsReviewed) || 0))
    ),
    scoreSum: Math.max(0, Math.min(200000, Number(data.scoreSum) || 0)),
    mtfAttempts: Math.max(
      0,
      Math.min(2000, Math.round(Number(data.mtfAttempts) || 0))
    ),
    mtfNetSum: Math.max(-20000, Math.min(20000, Number(data.mtfNetSum) || 0)),
    updatedAt: Number(data.updatedAt) || Date.now(),
  };
}

export function subscribeDailyActivity(
  uid: string,
  onData: (map: Record<string, DailyActivityRecord>) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, 'dailyActivity'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, DailyActivityRecord> = {};
      for (const d of snap.docs) {
        const entry = docToDailyActivity(d.id, d.data() as Record<string, unknown>);
        map[entry.dateKey] = entry;
      }
      onData(map);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'dailyActivity');
    }
  );
}

export async function recordDailyActivity(params: {
  dateKey: string;
  scorePercent: number;
  isMtf: boolean;
  mtfNetScore: number;
  existing?: DailyActivityRecord;
}): Promise<DailyActivityRecord> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const safeDate = params.dateKey.slice(0, 10);
  const activityId = `${user.uid}_${safeDate}`;
  const now = Date.now();
  const safeScore = Math.max(0, Math.min(100, Number(params.scorePercent) || 0));
  const safeNet = Math.max(-10, Math.min(10, Number(params.mtfNetScore) || 0));
  const cardsReviewed = Math.min(2000, (params.existing?.cardsReviewed ?? 0) + 1);
  const scoreSum = Math.min(
    200000,
    Number(((params.existing?.scoreSum ?? 0) + safeScore).toFixed(2))
  );
  const mtfAttempts = Math.min(
    2000,
    (params.existing?.mtfAttempts ?? 0) + (params.isMtf ? 1 : 0)
  );
  const mtfNetSum = Math.max(
    -20000,
    Math.min(
      20000,
      Number(((params.existing?.mtfNetSum ?? 0) + (params.isMtf ? safeNet : 0)).toFixed(2))
    )
  );

  const docData = {
    ownerId: user.uid,
    dateKey: safeDate,
    cardsReviewed,
    scoreSum,
    mtfAttempts,
    mtfNetSum,
    updatedAt: now,
  };
  try {
    await setDoc(doc(db, 'dailyActivity', activityId), docData);
    return { id: activityId, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `dailyActivity/${activityId}`);
  }
}

export async function syncDailyActivityDoc(
  activity: DailyActivityRecord
): Promise<DailyActivityRecord | null> {
  const user = auth?.currentUser;
  if (!db || !user) return null;
  const safeDate = String(activity.dateKey || '').slice(0, 10);
  if (!safeDate) return null;
  const activityId = `${user.uid}_${safeDate}`;
  const docData = {
    ownerId: user.uid,
    dateKey: safeDate,
    cardsReviewed: Math.max(
      0,
      Math.min(2000, Math.round(Number(activity.cardsReviewed) || 0))
    ),
    scoreSum: Math.max(
      0,
      Math.min(200000, Number((Number(activity.scoreSum) || 0).toFixed(2)))
    ),
    mtfAttempts: Math.max(
      0,
      Math.min(2000, Math.round(Number(activity.mtfAttempts) || 0))
    ),
    mtfNetSum: Math.max(
      -20000,
      Math.min(20000, Number((Number(activity.mtfNetSum) || 0).toFixed(2)))
    ),
    updatedAt: Math.round(Number(activity.updatedAt) || Date.now()),
  };
  try {
    await setDoc(doc(db, 'dailyActivity', activityId), docData);
    return { id: activityId, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `dailyActivity/${activityId}`);
  }
}

export function subscribeSharedItems(
  onData: (items: StudyCard[]) => void
): Unsubscribe {
  if (!db) return () => {};
  const ref = collection(db, 'sharedItems');
  return onSnapshot(
    ref,
    (snap) => {
      const items = snap.docs
        .map((d) => ({
          card: v1DocToStudyCard(d.id, d.data() as Record<string, unknown>, true),
          updatedAt: Number((d.data() as Record<string, unknown>).updatedAt) || 0,
        }))
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((x) => x.card);
      onData(items);
    },
    (err) => {
      logFirestoreError(err, OperationType.LIST, 'sharedItems');
    }
  );
}

export async function saveSharedItem(
  card: StudyCard,
  explicitId?: string
): Promise<string> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const now = Date.now();
  const itemId = (
    explicitId
      ? explicitId.trim()
      : `shared_${now}_${Math.random().toString(36).slice(2, 7)}`
  ).slice(0, 140);
  const ref = doc(db, 'sharedItems', itemId);
  const fullData = await studyCardToV1DocData(card, user.uid, {
    isPublic: true,
    now,
  });
  const { ownerId: _ownerId, createdAt: _createdAt, ...mutableFields } = fullData;

  try {
    if (explicitId) {
      const existing = await getDoc(ref);
      if (existing.exists()) {
        await updateDoc(ref, mutableFields);
        return itemId;
      }
    }
    await setDoc(ref, fullData);
    return itemId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `sharedItems/${itemId}`);
  }
}

export async function updateSharedItem(card: StudyCard): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const safeCard = await offloadInlineOspeImageIfNeeded(card, true);
  const payloadJson = JSON.stringify(studyCardToPayload(safeCard));
  if (payloadJson.length > MAX_STUDY_ITEM_PAYLOAD_CHARS) {
    throw new Error(
      `Card payload (${payloadJson.length} chars) exceeds Firestore's 24 KB limit.`
    );
  }
  const ref = doc(db, 'sharedItems', safeCard.id);
  try {
    await updateDoc(ref, {
      title: safeCard.title.slice(0, 220),
      lecture: (safeCard.lectureTitle || safeCard.title || 'General').slice(0, 140),
      verificationStatus: v2VerificationToV1(safeCard.verification),
      payloadJson,
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `sharedItems/${safeCard.id}`);
  }
}

export async function updateSharedItemMeta(
  itemId: string,
  updates: {
    module?: ModuleId;
    discipline?: DisciplineId;
    lecture?: string;
    verificationStatus?: VerificationStatus;
  }
): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'sharedItems', itemId);
  const patch: Record<string, unknown> = { updatedAt: Date.now() };
  if (updates.module) patch.module = updates.module;
  if (updates.discipline) patch.discipline = updates.discipline;
  if (typeof updates.lecture === 'string' && updates.lecture.trim()) {
    patch.lecture = updates.lecture.trim().slice(0, 140);
  }
  if (updates.verificationStatus) {
    patch.verificationStatus = v2VerificationToV1(updates.verificationStatus);
  }
  try {
    await updateDoc(ref, patch);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `sharedItems/${itemId}`);
  }
}

export async function updateSharedItemVerification(
  itemId: string,
  verificationStatus: VerificationStatus
): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'sharedItems', itemId);
  try {
    await updateDoc(ref, {
      verificationStatus: v2VerificationToV1(verificationStatus),
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `sharedItems/${itemId}`);
  }
}

export async function deleteSharedItem(itemId: string): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google to save changes to your synced library.');
  }
  const ref = doc(db, 'sharedItems', itemId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `sharedItems/${itemId}`);
  }
}

// ============================================================================
// Pack-Based Shared Bank (`sharedPacks`) — Low-Read Architecture (4,000+ cards)
// ============================================================================

export const SHARED_PACK_CACHE_TTL_MS = 15 * 60 * 1000;
const MAX_SHARED_PACK_JSON_CHARS = 780_000;

export function docToSharedPackRecord(
  packId: string,
  data: Record<string, unknown>
): SharedPackRecord {
  const modRaw = String(data.module || 'MSK').toUpperCase() as ModuleId;
  const module: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : 'MSK';
  const discRaw = String(data.discipline || 'ANA').toUpperCase() as DisciplineId;
  const discipline: DisciplineId = VALID_DISCIPLINES.has(discRaw) ? discRaw : 'ANA';
  const lecture = String(data.lecture || data.title || 'General').slice(0, 160);
  const rawCards = safeJsonParse<StudyCard[]>(String(data.cardsJson || '[]'), []);
  const cards: StudyCard[] = Array.isArray(rawCards)
    ? rawCards.map((c) => ({
        ...c,
        module: VALID_MODULES.has(c.module) ? c.module : module,
        discipline: VALID_DISCIPLINES.has(c.discipline) ? c.discipline : discipline,
        semester: MODULE_MAP[VALID_MODULES.has(c.module) ? c.module : module].semester,
        lectureTitle: c.lectureTitle || lecture,
        lectureId: c.lectureId || makeLectureId(module, c.lectureTitle || lecture),
        isShared: true,
        isSeed: false,
      }))
    : [];

  return {
    packId,
    ownerId: data.ownerId ? String(data.ownerId) : undefined,
    title: String(data.title || lecture).slice(0, 180),
    module,
    discipline,
    lecture,
    cardCount: Math.max(1, Number(data.cardCount) || cards.length || 1),
    verified: data.verified !== false,
    createdAt: Number(data.createdAt) || Date.now(),
    updatedAt: Number(data.updatedAt) || Date.now(),
    cards,
  };
}

/**
 * Lazily fetches curated `sharedPacks` for a single module with IndexedDB `updatedAt` caching.
 * Within `SHARED_PACK_CACHE_TTL_MS` (unless `force: true`), serves 100% from IndexedDB (0 Firestore reads).
 */
export async function fetchSharedPacksForModule(
  moduleId: ModuleId,
  options?: { force?: boolean }
): Promise<SharedPackRecord[]> {
  const cachedPacks = await getCachedSharedPacksByModule(moduleId);
  const meta = await getModulePackSyncMeta(moduleId);
  const now = Date.now();

  if (
    !options?.force &&
    meta &&
    now - meta.lastSyncedAt < SHARED_PACK_CACHE_TTL_MS
  ) {
    return cachedPacks;
  }

  if (!db || !auth?.currentUser) {
    return cachedPacks;
  }

  try {
    const q = query(
      collection(db, 'sharedPacks'),
      where('module', '==', moduleId)
    );
    const snap = await getDocs(q);
    const cachedById = new Map(cachedPacks.map((p) => [p.packId, p]));
    const remoteIds = new Set<string>();
    const result: SharedPackRecord[] = [];
    const packUpdatedAt: Record<string, number> = {};

    for (const d of snap.docs) {
      const data = d.data() as Record<string, unknown>;
      const remoteUpdatedAt = Number(data.updatedAt) || 0;
      remoteIds.add(d.id);
      packUpdatedAt[d.id] = remoteUpdatedAt;

      const localHit = cachedById.get(d.id);
      if (localHit && localHit.updatedAt === remoteUpdatedAt) {
        result.push(localHit);
        continue;
      }

      const parsed = docToSharedPackRecord(d.id, data);
      await putCachedSharedPack(parsed);
      result.push(parsed);
    }

    // Remove locally cached packs that were deleted remotely
    for (const localPack of cachedPacks) {
      if (!remoteIds.has(localPack.packId)) {
        await deleteCachedSharedPack(localPack.packId);
      }
    }

    await setModulePackSyncMeta({
      module: moduleId,
      lastSyncedAt: now,
      packUpdatedAt,
    });

    return result.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch (err) {
    logFirestoreError(err, OperationType.LIST, `sharedPacks?module=${moduleId}`);
    return cachedPacks;
  }
}

/**
 * Deck Admin: publishes ONE compact Firestore document containing up to 50 curated cards.
 */
export async function saveSharedPack(
  pack: PreparedSharedPack
): Promise<SharedPackRecord> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google as Deck Admin to publish packs.');
  }

  const safeCards: StudyCard[] = [];
  for (const card of pack.cards) {
    const offloaded = await offloadInlineOspeImageIfNeeded(card, true);
    safeCards.push({
      ...offloaded,
      isShared: true,
      isSeed: false,
      verification: pack.verified ? 'Verified' : offloaded.verification,
    });
  }

  const cardsJson = JSON.stringify(safeCards);
  if (cardsJson.length > MAX_SHARED_PACK_JSON_CHARS) {
    throw new Error(
      `Pack "${pack.title}" is too large (${Math.round(cardsJson.length / 1024)} KB). Split into smaller packs (<= 50 cards).`
    );
  }

  const now = Date.now();
  const packId = pack.packId.slice(0, 120);
  const ref = doc(db, 'sharedPacks', packId);

  let createdAt = now;
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      const prevCreated = Number((existing.data() as Record<string, unknown>).createdAt);
      if (prevCreated > 0) createdAt = prevCreated;
      await updateDoc(ref, {
        title: pack.title.slice(0, 180),
        module: pack.module,
        discipline: pack.discipline,
        lecture: pack.lecture.slice(0, 160),
        cardCount: safeCards.length,
        cardsJson,
        verified: pack.verified,
        updatedAt: now,
      });
    } else {
      await setDoc(ref, {
        packId,
        ownerId: user.uid,
        title: pack.title.slice(0, 180),
        module: pack.module,
        discipline: pack.discipline,
        lecture: pack.lecture.slice(0, 160),
        cardCount: safeCards.length,
        cardsJson,
        verified: pack.verified,
        createdAt: now,
        updatedAt: now,
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `sharedPacks/${packId}`);
  }

  const record: SharedPackRecord = {
    packId,
    ownerId: user.uid,
    title: pack.title.slice(0, 180),
    module: pack.module,
    discipline: pack.discipline,
    lecture: pack.lecture.slice(0, 160),
    cardCount: safeCards.length,
    verified: pack.verified,
    createdAt,
    updatedAt: now,
    cards: safeCards,
  };

  await putCachedSharedPack(record);
  const prevMeta = await getModulePackSyncMeta(pack.module);
  await setModulePackSyncMeta({
    module: pack.module,
    lastSyncedAt: now,
    packUpdatedAt: {
      ...(prevMeta?.packUpdatedAt ?? {}),
      [packId]: now,
    },
  });

  return record;
}

/**
 * Deck Admin: deletes a published pack from `sharedPacks` and local IndexedDB cache.
 */
export async function deleteSharedPack(
  packId: string,
  moduleId: ModuleId
): Promise<void> {
  const user = auth?.currentUser;
  if (!db || !user) {
    throw new Error('Sign in with Google as Deck Admin to manage packs.');
  }
  const ref = doc(db, 'sharedPacks', packId);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `sharedPacks/${packId}`);
  }
  await deleteCachedSharedPack(packId);
  const prevMeta = await getModulePackSyncMeta(moduleId);
  if (prevMeta) {
    const nextMap = { ...prevMeta.packUpdatedAt };
    delete nextMap[packId];
    await setModulePackSyncMeta({
      module: moduleId,
      lastSyncedAt: Date.now(),
      packUpdatedAt: nextMap,
    });
  }
}

async function deleteOwnedDocsInCollection(
  collectionName: string,
  uid: string
): Promise<number> {
  if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) return 0;
  const q = query(collection(db, collectionName), where('ownerId', '==', uid));
  const snap = await getDocs(q);
  if (snap.empty) return 0;

  const docs = snap.docs;
  const chunkSize = 400;
  for (let i = 0; i < docs.length; i += chunkSize) {
    const batch = writeBatch(db);
    for (const d of docs.slice(i, i + chunkSize)) {
      batch.delete(d.ref);
    }
    await batch.commit();
  }
  return docs.length;
}

/**
 * Deletes cloud study progress (FSRS review states, daily activity, card annotations)
 * for the signed-in user while keeping their account and custom cards intact.
 */
export async function resetUserCloudProgress(uid: string): Promise<void> {
  if (!db || !uid || !auth?.currentUser || auth.currentUser.uid !== uid) return;
  const collections = ['reviewStates', 'dailyActivity', 'cardAnnotations'];
  for (const col of collections) {
    await deleteOwnedDocsInCollection(col, uid);
  }
}

/**
 * Permanently deletes all user-owned Firestore documents and the leaderboard profile.
 */
export async function deleteAllUserCloudData(uid: string): Promise<void> {
  if (!db || !uid || !auth?.currentUser || auth.currentUser.uid !== uid) return;
  const collections = [
    'reviewStates',
    'dailyActivity',
    'cardAnnotations',
    'studyItems',
    'cohortPacks',
    'ospeMedia',
  ];
  for (const col of collections) {
    await deleteOwnedDocsInCollection(col, uid);
  }
  await deleteLeaderboardProfile(uid);
}
