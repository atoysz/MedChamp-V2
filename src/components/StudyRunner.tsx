import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Flag,
  HelpCircle,
  KeyRound,
  Lightbulb,
  Pencil,
  RotateCcw,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import type {
  ActiveSession,
  ConfidenceLevel,
  ErrorTag,
  RecordAttemptPayload,
  StudyCard,
} from '../types/medchamp';
import {
  getSessionGeminiKey,
  runAiOspeGrade,
  runAiSeqGrade,
  setSessionGeminiKey,
} from '../utils/aiClient';
import {
  calculateMtfScore,
  evaluateClashClues,
  evaluateOspeSubQuestions,
  evaluateSeqRubric,
  parseClozeSegments,
  type MtfChoice,
} from '../utils/studyLogic';
import {
  clearActiveSessionCursor,
  findFirstUnansweredAtOrAfter,
  findNextUnansweredIndex,
  saveActiveSessionCursor,
} from '../utils/studyProgress';
import { parseSeqStatedMarks } from '../utils/seqGrader';
import { playStationBell, playWarningChime } from '../utils/examAudio';
import OspeDiagram from './OspeDiagram';
import { OSPE_DIAGRAM_TITLES } from './ospeSvgs';
import InlineCardEditor from './InlineCardEditor';
import StudyQuestionPicker from './StudyQuestionPicker';
import { useProAccess } from '../contexts/ProAccessContext';
import { ProBadge } from './ProFeatureGate';

interface StudyRunnerProps {
  session: ActiveSession;
  savedMnemonics: Record<string, string>;
  flaggedCardIds: string[];
  onRecordAttempt: (payload: RecordAttemptPayload) => void;
  onToggleFlag: (cardId: string) => void;
  onSaveMnemonic: (cardId: string, note: string) => void;
  onUpdateCard?: (updated: StudyCard) => void;
  onClose: () => void;
}

const ERROR_TAGS: ErrorTag[] = [
  'Memory Gap',
  'Confused Two',
  'Misread Stem',
  'Trap Wording',
];

function formatClock(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function StudyRunner({
  session,
  savedMnemonics,
  flaggedCardIds,
  onRecordAttempt,
  onToggleFlag,
  onSaveMnemonic,
  onUpdateCard,
  onClose,
}: StudyRunnerProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [index, setIndex] = useState(() =>
    Math.max(0, Math.min(session.initialIndex ?? 0, Math.max(0, session.cards.length - 1)))
  );
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(
    () => new Set(session.initialAnsweredIds ?? [])
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [sessionApiKey, setSessionApiKeyState] = useState(() =>
    getSessionGeminiKey()
  );
  const [showKeyInput, setShowKeyInput] = useState(false);

  const handleUpdateSessionKey = (val: string) => {
    setSessionApiKeyState(val);
    setSessionGeminiKey(val);
  };

  // Prevent background page scrolling (eliminates double scrollbar on mobile/desktop)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);
  const [sessionScoresByCard, setSessionScoresByCard] = useState<Record<string, number>>({});
  const committedAttemptIdsRef = useRef<Record<string, string>>({});
  const [editingOpen, setEditingOpen] = useState(false);
  const ratingSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!revealed) return;
    const timer = window.setTimeout(() => {
      ratingSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [revealed, index]);

  // Per-format interactive states
  const [mtfNegativeMarking, setMtfNegativeMarking] = useState(
    session.mtfNegativeMarking
  );
  const [mtfAnswers, setMtfAnswers] = useState<Record<string, MtfChoice>>({});
  const [activeMtfIndex, setActiveMtfIndex] = useState(0);

  const [sbaqPick, setSbaqPick] = useState<string | null>(null);
  const [seqText, setSeqText] = useState('');
  const [seqRubricExpanded, setSeqRubricExpanded] = useState(false);
  const [seqOverrides, setSeqOverrides] = useState<Record<string, boolean>>({});
  const [seqAiBusy, setSeqAiBusy] = useState(false);
  const [seqAiFeedback, setSeqAiFeedback] = useState<Record<number, string>>({});
  const [seqAiMissingStep, setSeqAiMissingStep] = useState<string | null>(null);
  const [seqAiError, setSeqAiError] = useState<string | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [ospeAnswers, setOspeAnswers] = useState<Record<string, string>>({});
  const [ospeOverrides, setOspeOverrides] = useState<Record<string, boolean>>({});
  const [ospeAiBusy, setOspeAiBusy] = useState(false);
  const [ospeAiFeedback, setOspeAiFeedback] = useState<Record<number, string>>({});
  const [ospeAiMissingStep, setOspeAiMissingStep] = useState<string | null>(null);
  const [ospeAiError, setOspeAiError] = useState<string | null>(null);

  const [clashMode, setClashMode] = useState<'drill' | 'matrix'>('drill');
  const [clashAnswers, setClashAnswers] = useState<Record<string, string>>({});
  const [activeClashIndex, setActiveClashIndex] = useState(0);

  const [clozeRevealed, setClozeRevealed] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  // Bottom bar states
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [selectedTags, setSelectedTags] = useState<ErrorTag[]>([]);
  const [mnemonicOpen, setMnemonicOpen] = useState(false);
  const [mnemonicDraft, setMnemonicDraft] = useState('');
  const [mnemonicSavedToast, setMnemonicSavedToast] = useState(false);

  // Audio & Timer
  const [audioEnabled, setAudioEnabled] = useState(
    session.audioBell !== undefined ? session.audioBell : true
  );
  const currentCard = session.cards[index];
  const initialCardTimer =
    currentCard?.format === 'OSPE'
      ? session.minutesPerStation
        ? session.minutesPerStation * 60
        : currentCard.timeLimitSec
      : session.mode === 'mock-paper' && session.totalMinutes
        ? session.totalMinutes * 60
        : 180;

  const [secondsLeft, setSecondsLeft] = useState(initialCardTimer);
  const [bellBanner, setBellBanner] = useState(false);

  // Reset per-card state when card changes
  useEffect(() => {
    if (!currentCard) return;
    setRevealed(false);
    setMtfAnswers({});
    setActiveMtfIndex(0);
    setSbaqPick(null);
    setSeqText('');
    setSeqRubricExpanded(false);
    setSeqOverrides({});
    setSeqAiBusy(false);
    setSeqAiFeedback({});
    setSeqAiMissingStep(null);
    setSeqAiError(null);
    setSelectedPinId(
      currentCard.format === 'OSPE' && currentCard.pins.length > 0
        ? currentCard.pins[0].id
        : null
    );
    setOspeAnswers({});
    setOspeOverrides({});
    setOspeAiBusy(false);
    setOspeAiFeedback({});
    setOspeAiMissingStep(null);
    setOspeAiError(null);
    setClashMode('drill');
    setClashAnswers({});
    setActiveClashIndex(0);
    setClozeRevealed(false);
    setHintOpen(false);
    setConfidence(null);
    setSelectedTags([]);
    setMnemonicDraft(savedMnemonics[currentCard.id] ?? '');
    setMnemonicSavedToast(false);
    setBellBanner(false);

    if (currentCard.format === 'OSPE') {
      setSecondsLeft(
        session.minutesPerStation
          ? session.minutesPerStation * 60
          : currentCard.timeLimitSec
      );
    }
  }, [currentCard?.id, index]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-expand the full SEQ rubric breakdown once answer is revealed
  useEffect(() => {
    if (revealed && currentCard?.format === 'SEQ') {
      setSeqRubricExpanded(true);
    }
  }, [revealed, currentCard?.format]);

  // Countdown tick for OSPE or Mock Paper
  const timerActive =
    !completed &&
    !editingOpen &&
    (currentCard?.format === 'OSPE' ||
      session.mode === 'mock-paper' ||
      session.mode === 'ospe-sim');

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === 31 && audioEnabled) {
          playWarningChime();
        }
        if (prev <= 1) {
          if (prev === 1) {
            setBellBanner(true);
            if (audioEnabled) playStationBell();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, index, audioEnabled]);

  const isFlagged = currentCard ? flaggedCardIds.includes(currentCard.id) : false;

  const mtfScore = useMemo(() => {
    if (!currentCard || currentCard.format !== 'MTF') return null;
    return calculateMtfScore(
      currentCard.statements,
      mtfAnswers,
      mtfNegativeMarking
    );
  }, [currentCard, mtfAnswers, mtfNegativeMarking]);

  const seqEval = useMemo(() => {
    if (!currentCard || currentCard.format !== 'SEQ') return null;
    return evaluateSeqRubric(
      seqText,
      currentCard.rubric,
      seqOverrides,
      parseSeqStatedMarks(currentCard.prompt)
    );
  }, [currentCard, seqText, seqOverrides]);

  const ospeEval = useMemo(() => {
    if (!currentCard || currentCard.format !== 'OSPE') return null;
    return evaluateOspeSubQuestions(
      currentCard.subQuestions ?? [],
      ospeAnswers,
      ospeOverrides
    );
  }, [currentCard, ospeAnswers, ospeOverrides]);

  const clashEval = useMemo(() => {
    if (!currentCard || currentCard.format !== 'CLASH') return null;
    return evaluateClashClues(currentCard.clues, clashAnswers);
  }, [currentCard, clashAnswers]);

  const persistCursor = (nextIndex: number, nextAnswered: ReadonlySet<string>) => {
    if (!session.scopeKey || session.cards.length === 0) return;
    saveActiveSessionCursor(session.scopeKey, {
      queueIds: session.cards.map((c) => c.id),
      currentIndex: Math.max(0, Math.min(nextIndex, session.cards.length - 1)),
      answeredIds: Array.from(nextAnswered),
      updatedAt: Date.now(),
    });
  };

  // Keep persisted session cursor initialized on mount
  useEffect(() => {
    if (!completed && session.scopeKey && session.cards.length > 0) {
      persistCursor(index, answeredIds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const computeCurrentRatio = (overrides?: {
    confidence?: ConfidenceLevel;
    seqEval?: ReturnType<typeof evaluateSeqRubric> | null;
    ospeEval?: ReturnType<typeof evaluateOspeSubQuestions> | null;
  }): number => {
    if (!currentCard) return 0.7;
    if (currentCard.format === 'MTF' && mtfScore) return mtfScore.ratio;
    if (currentCard.format === 'SBAQ') {
      return sbaqPick === currentCard.correctLetter ? 1 : 0;
    }
    const effSeqEval = overrides?.seqEval !== undefined ? overrides.seqEval : seqEval;
    if (currentCard.format === 'SEQ' && effSeqEval) return effSeqEval.ratio;
    const effOspeEval = overrides?.ospeEval !== undefined ? overrides.ospeEval : ospeEval;
    if (currentCard.format === 'OSPE' && effOspeEval && effOspeEval.totalMarks > 0) {
      return effOspeEval.ratio;
    }
    if (currentCard.format === 'CLASH' && clashEval) return clashEval.ratio;
    const effConfidence = overrides?.confidence ?? confidence;
    if (effConfidence === 'Solid') return 0.95;
    if (effConfidence === 'Shaky') return 0.6;
    if (effConfidence === 'Blanked') return 0.25;
    return 0.75;
  };

  const commitCurrentCard = (overrides?: {
    confidence?: ConfidenceLevel;
    errorTags?: ErrorTag[];
    seqOverrides?: Record<string, boolean>;
    ospeOverrides?: Record<string, boolean>;
  }): Set<string> => {
    if (!currentCard) return answeredIds;
    const finalConfidence = overrides?.confidence ?? confidence ?? 'Solid';
    const finalTags = overrides?.errorTags ?? selectedTags;

    const effSeqEval =
      currentCard.format === 'SEQ' && overrides?.seqOverrides
        ? evaluateSeqRubric(
            seqText,
            currentCard.rubric,
            overrides.seqOverrides,
            parseSeqStatedMarks(currentCard.prompt)
          )
        : seqEval;

    const effOspeEval =
      currentCard.format === 'OSPE' && overrides?.ospeOverrides
        ? evaluateOspeSubQuestions(
            currentCard.subQuestions ?? [],
            ospeAnswers,
            overrides.ospeOverrides
          )
        : ospeEval;

    const ratio = computeCurrentRatio({
      confidence: finalConfidence,
      seqEval: effSeqEval,
      ospeEval: effOspeEval,
    });

    let missedSubItems: string[] = [];
    if (currentCard.format === 'MTF') {
      missedSubItems = currentCard.statements
        .filter((s) => {
          const pick = mtfAnswers[s.id] ?? 'abstain';
          return pick !== 'abstain' && (pick === 'true') !== s.isTrue;
        })
        .map((s, idx) => s.label ?? String.fromCharCode(65 + idx));
    } else if (currentCard.format === 'SEQ' && effSeqEval) {
      missedSubItems = effSeqEval.missedIds;
    } else if (currentCard.format === 'OSPE' && effOspeEval) {
      missedSubItems = effOspeEval.missedIds;
    }

    const existingAttemptId = committedAttemptIdsRef.current[currentCard.id];
    const isUpdate = Boolean(existingAttemptId);
    const attemptId =
      existingAttemptId ||
      `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    committedAttemptIdsRef.current[currentCard.id] = attemptId;

    onRecordAttempt({
      card: currentCard,
      confidence: finalConfidence,
      errorTags: finalTags,
      scoreRatio: ratio,
      mtfNetScore: currentCard.format === 'MTF' ? (mtfScore?.netScore ?? 0) : 0,
      missedSubItems,
      attemptId,
      isUpdate,
    });

    setSessionScoresByCard((prev) => ({
      ...prev,
      [currentCard.id]: ratio,
    }));

    const nextAnswered = new Set(answeredIds);
    nextAnswered.add(currentCard.id);
    setAnsweredIds(nextAnswered);

    const nextCursorIdx = findFirstUnansweredAtOrAfter(
      session.cards,
      nextAnswered,
      index + 1 < session.cards.length ? index + 1 : 0
    );
    persistCursor(nextCursorIdx !== -1 ? nextCursorIdx : index, nextAnswered);
    return nextAnswered;
  };

  const handleToggleTag = (tag: ErrorTag) => {
    const nextTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(nextTags);
    if (revealed) {
      commitCurrentCard({ errorTags: nextTags });
    }
  };

  const handleSelectConfidence = (level: ConfidenceLevel) => {
    setConfidence(level);
    if (revealed) {
      commitCurrentCard({ confidence: level });
    }
  };

  const handleJumpToIndex = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(targetIdx, session.cards.length - 1));
    setIndex(clamped);
    setCompleted(false);
    setPickerOpen(false);
    persistCursor(clamped, answeredIds);
  };

  const handleJumpNextUnanswered = () => {
    const nextIdx = findNextUnansweredIndex(session.cards, answeredIds, index);
    if (nextIdx !== -1) {
      handleJumpToIndex(nextIdx);
    }
  };

  const handleResetSession = () => {
    committedAttemptIdsRef.current = {};
    const empty = new Set<string>();
    setAnsweredIds(empty);
    setSessionScoresByCard({});
    setIndex(0);
    setCompleted(false);
    setPickerOpen(false);
    if (session.scopeKey) {
      clearActiveSessionCursor(session.scopeKey);
      persistCursor(0, empty);
    }
  };

  const handleAiSeqCheck = async () => {
    if (!currentCard || currentCard.format !== 'SEQ' || !seqText.trim()) return;
    setSeqAiBusy(true);
    setSeqAiError(null);
    try {
      const res = await runAiSeqGrade({
        stem: currentCard.prompt,
        answerText: seqText,
        rubric: currentCard.rubric,
        sessionApiKey,
      });
      const nextOverrides: Record<string, boolean> = { ...seqOverrides };
      const nextFeedback: Record<number, string> = {};
      for (const item of res.results) {
        const pt = currentCard.rubric[item.index];
        if (pt) {
          nextOverrides[pt.id] = Boolean(item.hit);
          if (item.feedback) nextFeedback[item.index] = item.feedback;
        }
      }
      setSeqOverrides(nextOverrides);
      setSeqAiFeedback(nextFeedback);
      setSeqAiMissingStep(res.missingStep || null);
      setRevealed(true);
      commitCurrentCard({ seqOverrides: nextOverrides });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'AI Rubric Check unavailable — local keyword grading remains active.';
      setSeqAiError(msg);
      if (msg.toLowerCase().includes('gemini api key')) {
        setShowKeyInput(true);
      }
    } finally {
      setSeqAiBusy(false);
    }
  };

  const handleAiOspeCheck = async () => {
    if (!currentCard || currentCard.format !== 'OSPE') return;
    const hasAny = Object.values(ospeAnswers).some((v) => v.trim().length > 0);
    if (!hasAny) return;
    setOspeAiBusy(true);
    setOspeAiError(null);
    try {
      const res = await runAiOspeGrade({
        stationPrompt: currentCard.stationPrompt,
        subQuestions: currentCard.subQuestions,
        answers: ospeAnswers,
        sessionApiKey,
      });
      const nextOverrides: Record<string, boolean> = { ...ospeOverrides };
      const nextFeedback: Record<number, string> = {};
      for (const item of res.results) {
        const sq = currentCard.subQuestions[item.index];
        if (sq) {
          nextOverrides[sq.id] = Boolean(item.hit);
          if (item.feedback) nextFeedback[item.index] = item.feedback;
        }
      }
      setOspeOverrides(nextOverrides);
      setOspeAiFeedback(nextFeedback);
      setOspeAiMissingStep(res.missingStep || null);
      setRevealed(true);
      commitCurrentCard({ ospeOverrides: nextOverrides });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'AI OSPE Check unavailable — local keyword grading remains active.';
      setOspeAiError(msg);
      if (msg.toLowerCase().includes('gemini api key')) {
        setShowKeyInput(true);
      }
    } finally {
      setOspeAiBusy(false);
    }
  };

  const handleCommitAndNext = (chosenConfidence?: ConfidenceLevel) => {
    if (!currentCard) return;
    const nextAnswered = commitCurrentCard(
      chosenConfidence ? { confidence: chosenConfidence } : undefined
    );

    if (index + 1 < session.cards.length) {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      persistCursor(nextIdx, nextAnswered);
      return;
    }

    const remainingIdx = findFirstUnansweredAtOrAfter(
      session.cards,
      nextAnswered,
      0
    );
    if (remainingIdx !== -1) {
      setIndex(remainingIdx);
      persistCursor(remainingIdx, nextAnswered);
    } else {
      setCompleted(true);
      if (session.scopeKey) {
        clearActiveSessionCursor(session.scopeKey);
      }
    }
  };

  const handleReveal = () => {
    if (!currentCard) return;
    setRevealed(true);
    if (currentCard.format === 'FLASHCARD') {
      setClozeRevealed(true);
    }
    commitCurrentCard();
  };

  const handleSaveMnemonicClick = () => {
    if (!currentCard) return;
    onSaveMnemonic(currentCard.id, mnemonicDraft.trim());
    setMnemonicSavedToast(true);
    window.setTimeout(() => setMnemonicSavedToast(false), 1800);
  };

  // V1 Keyboard Shortcuts (Arrow keys, Space, Enter, 1, 2, 3, E, M, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (pickerOpen) {
          setPickerOpen(false);
        } else if (editingOpen) {
          setEditingOpen(false);
        } else {
          onClose();
        }
        return;
      }

      if (isInput || editingOpen || completed || !currentCard) return;

      const key = e.key;
      const lower = key.toLowerCase();

      if (lower === 'g') {
        e.preventDefault();
        setPickerOpen((o) => !o);
        return;
      }

      if (pickerOpen) return;

      if (key === ' ' || key === 'Enter') {
        e.preventDefault();
        if (!revealed) {
          handleReveal();
        } else if (key === 'Enter') {
          handleCommitAndNext();
        }
        return;
      }

      if (key === 'ArrowRight') {
        e.preventDefault();
        if (revealed) {
          handleCommitAndNext();
        } else if (index + 1 < session.cards.length) {
          handleJumpToIndex(index + 1);
        }
        return;
      }

      if (key === 'ArrowLeft') {
        e.preventDefault();
        if (index > 0) {
          handleJumpToIndex(index - 1);
        }
        return;
      }

      if (lower === 'e' && onUpdateCard) {
        e.preventDefault();
        setEditingOpen(true);
        return;
      }

      if (lower === 'm') {
        e.preventDefault();
        setMnemonicOpen((o) => !o);
        return;
      }

      // Vertical navigation inside MTF or CLASH
      if (key === 'ArrowDown' && !revealed) {
        if (currentCard.format === 'MTF') {
          e.preventDefault();
          setActiveMtfIndex((i) => Math.min(currentCard.statements.length - 1, i + 1));
        } else if (currentCard.format === 'CLASH' && clashMode === 'drill') {
          e.preventDefault();
          setActiveClashIndex((i) => Math.min(currentCard.clues.length - 1, i + 1));
        }
        return;
      }

      if (key === 'ArrowUp' && !revealed) {
        if (currentCard.format === 'MTF') {
          e.preventDefault();
          setActiveMtfIndex((i) => Math.max(0, i - 1));
        } else if (currentCard.format === 'CLASH' && clashMode === 'drill') {
          e.preventDefault();
          setActiveClashIndex((i) => Math.max(0, i - 1));
        }
        return;
      }

      // Post-reveal confidence rating: 1 = Blanked, 2 = Shaky, 3 = Solid
      if (revealed && (key === '1' || key === '2' || key === '3')) {
        e.preventDefault();
        const picked: ConfidenceLevel =
          key === '1' ? 'Blanked' : key === '2' ? 'Shaky' : 'Solid';
        if (confidence === picked) {
          handleCommitAndNext(picked);
        } else {
          handleSelectConfidence(picked);
        }
        return;
      }

      // Pre-reveal format-specific shortcuts
      if (!revealed) {
        if (currentCard.format === 'MTF') {
          const stmt = currentCard.statements[activeMtfIndex];
          if (!stmt) return;
          if (key === '1' || lower === 't') {
            e.preventDefault();
            setMtfAnswers((prev) => ({ ...prev, [stmt.id]: 'true' }));
          } else if (key === '2' || lower === 'f') {
            e.preventDefault();
            setMtfAnswers((prev) => ({ ...prev, [stmt.id]: 'false' }));
          } else if (key === '3' || key === '0' || lower === 'x') {
            e.preventDefault();
            setMtfAnswers((prev) => ({ ...prev, [stmt.id]: 'abstain' }));
          }
        } else if (currentCard.format === 'SBAQ') {
          const letterMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
            '1': 'A',
            '2': 'B',
            '3': 'C',
            '4': 'D',
            a: 'A',
            b: 'B',
            c: 'C',
            d: 'D',
          };
          const mapped = letterMap[lower];
          if (mapped) {
            e.preventDefault();
            setSbaqPick(mapped);
          }
        } else if (currentCard.format === 'CLASH' && clashMode === 'drill') {
          const num = Number(key);
          if (num >= 1 && num <= currentCard.rows.length) {
            const clue = currentCard.clues[activeClashIndex];
            const row = currentCard.rows[num - 1];
            if (clue && row) {
              e.preventDefault();
              setClashAnswers((prev) => ({ ...prev, [clue.id]: row.entity }));
            }
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const sessionScoreValues = Object.values(sessionScoresByCard);
  const avgSessionPercent =
    sessionScoreValues.length > 0
      ? Math.round(
          (sessionScoreValues.reduce((a, b) => a + b, 0) / sessionScoreValues.length) * 100
        )
      : 0;

  const passedSim =
    session.passMarkPercent !== undefined
      ? avgSessionPercent >= session.passMarkPercent
      : true;

  if (!currentCard && !completed) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 mc-page-bg flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Study Runner"
    >
      {/* Top Runner Header */}
      <header className="shrink-0 mc-nav-surface backdrop-blur-xs border-b px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Study Runner"
            className="min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] -ml-1 rounded-xl flex items-center justify-center text-mc-sub hover:text-mc-ink hover:bg-mc-well dark:text-mc-sub dark:hover:text-mc-ink dark:hover:bg-mc-panel transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-bold text-mc-ink dark:text-mc-ink truncate">
              {session.title}
            </p>
            {!completed && currentCard && (
              <p className="text-xs text-mc-muted dark:text-mc-muted truncate tabular-nums">
                <span className="sm:hidden">
                  {currentCard.module} · {currentCard.discipline} · {currentCard.format}
                </span>
                <span className="hidden sm:inline">
                  {currentCard.module} · {currentCard.discipline} · {currentCard.format}
                  {currentCard.sourceTag ? ` · ${currentCard.sourceTag}` : ''}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {!completed && currentCard && (
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              aria-expanded={pickerOpen}
              aria-haspopup="dialog"
              aria-label={`Open question navigator (${index + 1} of ${session.cards.length})`}
              className="min-h-[34px] sm:min-h-[38px] px-2.5 sm:px-3 rounded-xl font-mono text-[11px] sm:text-xs font-bold tabular-nums inline-flex items-center gap-1 border bg-mc-panel hover:bg-mc-well text-mc-ink border-mc-line-strong transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                Q {index + 1} / {session.cards.length}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-mc-muted transition-transform ${pickerOpen ? 'rotate-180' : ''}`} />
            </button>
          )}
          {timerActive && (
            <button
              type="button"
              onClick={() => setAudioEnabled((a) => !a)}
              aria-label={audioEnabled ? 'Mute station bell' : 'Enable station bell'}
              className={`px-2 sm:px-3 py-1.5 rounded-xl font-mono text-[11px] sm:text-xs font-semibold tabular-nums inline-flex items-center gap-1 sm:gap-1.5 border cursor-pointer ${
                secondsLeft <= 30
                  ? 'mc-pill-blush'
                  : 'bg-mc-panel text-mc-ink border-mc-line-strong dark:bg-mc-panel dark:text-mc-ink dark:border-mc-line-strong'
              }`}
            >
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{formatClock(secondsLeft)}</span>
              {audioEnabled ? (
                <Bell className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-85" />
              ) : (
                <BellOff className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-60" />
              )}
            </button>
          )}

          {!completed && currentCard && onUpdateCard && (
            <button
              type="button"
              onClick={() => setEditingOpen(true)}
              aria-label="Edit card inline (E)"
              title="Edit card (E)"
              className="min-h-[34px] min-w-[34px] sm:min-h-[38px] px-2 sm:px-2.5 rounded-xl flex items-center justify-center gap-1.5 border bg-mc-panel text-mc-sub border-mc-line-strong hover:text-mc-ink hover:bg-mc-well dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong dark:hover:text-mc-ink text-xs font-semibold transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Edit</span>
            </button>
          )}

          {!completed && currentCard && (
            <button
              type="button"
              onClick={() => onToggleFlag(currentCard.id)}
              aria-label={isFlagged ? 'Remove flag' : 'Flag card for review'}
              aria-pressed={isFlagged}
              className={`min-h-[34px] min-w-[34px] sm:min-h-[38px] sm:min-w-[38px] rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                isFlagged
                  ? 'mc-pill-blush'
                  : 'bg-mc-panel text-mc-muted border-mc-line-strong hover:text-mc-ink hover:bg-mc-well dark:bg-mc-panel dark:text-mc-muted dark:border-mc-line-strong dark:hover:text-mc-ink'
              }`}
            >
              <Flag className={`w-4 h-4 ${isFlagged ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </header>

      {/* Progress Hairline */}
      <div className="h-1 w-full bg-mc-well dark:bg-mc-panel shrink-0">
        <div
          className="h-full bg-mc-accent transition-all duration-300"
          style={{
            width: `${
              completed
                ? 100
                : Math.round(
                    ((index + (revealed ? 0.5 : 0)) / Math.max(1, session.cards.length)) *
                      100
                  )
            }%`,
          }}
        />
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-6">
        <div className={`mx-auto ${currentCard?.format === 'OSPE' ? 'max-w-4xl' : 'max-w-3xl'}`}>
          {completed ? (
            /* Session Summary */
            <div className="mc-card rounded-3xl p-8 text-center space-y-6 my-8">
              <div className="w-14 h-14 rounded-2xl mc-pill-sage border mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-mc-ink dark:text-mc-ink">
                  Session Complete
                </h2>
                <p className="text-sm text-mc-sub dark:text-mc-sub">
                  You completed {session.cards.length}{' '}
                  {session.cards.length === 1 ? 'item' : 'items'} in {session.title}. Your mastery heatmap and streak have been updated.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-md mx-auto pt-2">
                <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line-strong p-4">
                  <div className="text-2xl font-bold font-mono text-mc-ink dark:text-mc-ink tabular-nums">
                    {avgSessionPercent}%
                  </div>
                  <div className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
                    Avg Accuracy
                  </div>
                </div>
                <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line-strong p-4">
                  <div className="text-2xl font-bold font-mono text-mc-ink dark:text-mc-ink tabular-nums">
                    {session.cards.length}
                  </div>
                  <div className="text-xs text-mc-muted dark:text-mc-muted mt-0.5">
                    Cards Logged
                  </div>
                </div>
                {session.passMarkPercent !== undefined && (
                  <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line-strong p-4 col-span-2 sm:col-span-1">
                    <div
                      className={`text-lg font-bold ${
                        passedSim
                          ? 'text-[#266042] dark:text-[#8BE2B6]'
                          : 'text-[#9C365C] dark:text-[#F9ADC7]'
                      }`}
                    >
                      {passedSim ? 'Pass' : 'Review'}
                    </div>
                    <div className="text-xs text-mc-muted dark:text-mc-muted mt-0.5 tabular-nums">
                      Pass mark {session.passMarkPercent}%
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="mc-btn-primary min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
                >
                  Return to Dashboard
                </button>
                <button
                  type="button"
                  onClick={handleResetSession}
                  className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-[#1E3558] border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Session
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 pb-12">
              {bellBanner && (
                <div className="rounded-2xl mc-pill-blush border px-4 py-3 flex items-center justify-between gap-3 text-sm">
                  <span className="font-semibold inline-flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Station bell rung — time elapsed. Reveal answer to self-grade and rotate.
                  </span>
                </div>
              )}

              {/* Active Card Container */}
              <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={currentCard.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mc-card rounded-3xl p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-mc-line dark:border-mc-line">
                  <div className="text-xs font-medium text-mc-muted dark:text-mc-muted flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md border mc-pill-sky font-semibold">
                      {currentCard.format === 'SEQ' && currentCard.kind
                        ? currentCard.kind
                        : currentCard.format}
                    </span>
                    <span>
                      · {currentCard.module} · {currentCard.discipline}
                      {currentCard.highYield ? ' · High-Yield' : ''}
                    </span>
                    {savedMnemonics[currentCard.id] && (
                      <button
                        type="button"
                        onClick={() => setMnemonicOpen((o) => !o)}
                        className="px-2 py-0.5 rounded-md border mc-pill-peach font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <StickyNote className="w-3 h-3" />
                        Mnemonic
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {currentCard.format === 'MTF' && (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={mtfNegativeMarking}
                        disabled={revealed}
                        onClick={() => setMtfNegativeMarking((v) => !v)}
                        className={`px-2.5 py-0.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-default ${
                          mtfNegativeMarking
                            ? 'mc-pill-blush'
                            : 'bg-mc-panel text-mc-muted border-mc-line-strong dark:bg-mc-panel dark:text-mc-muted dark:border-mc-line-strong'
                        }`}
                      >
                        +1 / −0.5: {mtfNegativeMarking ? 'ON' : 'OFF'}
                      </button>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-md border text-xs font-semibold ${
                        currentCard.verification === 'Verified'
                          ? 'mc-pill-sage'
                          : 'mc-pill-lavender'
                      }`}
                    >
                      {currentCard.verification}
                    </span>
                  </div>
                </div>

                {/* Inline Personal Mnemonic Peek (when toggled before reveal) */}
                {!revealed && mnemonicOpen && (
                  <div className="rounded-2xl mc-pill-peach border p-3.5 space-y-2">
                    <span className="text-xs font-bold block">Personal Mnemonic Note</span>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        aria-label="Personal mnemonic note"
                        value={mnemonicDraft}
                        onChange={(e) => setMnemonicDraft(e.target.value)}
                        placeholder="Write a personal memory hook..."
                        className="flex-1 h-9 px-3 rounded-xl text-xs bg-white/90 dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                      <button
                        type="button"
                        onClick={handleSaveMnemonicClick}
                        className="h-9 px-3.5 rounded-xl mc-pill-sky border text-xs font-semibold cursor-pointer"
                      >
                        {mnemonicSavedToast ? 'Saved!' : 'Save'}
                      </button>
                    </div>
                  </div>
                )}

                <h2 className="text-lg sm:text-xl font-bold text-mc-ink dark:text-mc-ink leading-snug">
                  {currentCard.title}
                </h2>

                {/* FORMAT 1: MTF (Strictly 5 Statements A-E) */}
                {currentCard.format === 'MTF' && (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-mc-sub dark:text-mc-sub">
                      {currentCard.stem}
                    </p>

                    <div className="space-y-3">
                      {currentCard.statements.map((stmt, sIdx) => {
                        const choice = mtfAnswers[stmt.id] ?? 'abstain';
                        const isCorrect =
                          choice !== 'abstain' && (choice === 'true') === stmt.isTrue;
                        const isWrong =
                          choice !== 'abstain' && (choice === 'true') !== stmt.isTrue;
                        const isFocused = !revealed && activeMtfIndex === sIdx;

                        return (
                          <div
                            key={stmt.id}
                            onClick={() => setActiveMtfIndex(sIdx)}
                            className={`rounded-2xl p-4 border transition-colors ${
                              revealed
                                ? isCorrect
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : isWrong
                                    ? 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                    : 'bg-mc-panel border-mc-line dark:bg-mc-panel dark:border-mc-line'
                                : isFocused
                                  ? 'bg-mc-panel border-mc-accent dark:bg-mc-panel dark:border-mc-link'
                                  : 'bg-mc-panel border-mc-line dark:bg-mc-panel dark:border-mc-line'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <p className="text-sm text-mc-ink dark:text-mc-ink leading-relaxed">
                                <span className="font-mono text-xs text-mc-muted dark:text-mc-muted mr-2">
                                  {stmt.label ?? String.fromCharCode(65 + sIdx)}.
                                </span>
                                {revealed && stmt.trapWord
                                  ? stmt.text
                                      .split(new RegExp(`(${escapeRegExp(stmt.trapWord)})`, 'gi'))
                                      .map((part, pIdx) =>
                                        part.toLowerCase() === stmt.trapWord?.toLowerCase() ? (
                                          <mark
                                            key={pIdx}
                                            className="px-1.5 py-0.5 rounded mc-pill-blush border font-semibold"
                                          >
                                            {part}
                                          </mark>
                                        ) : (
                                          <span key={pIdx}>{part}</span>
                                        )
                                      )
                                  : stmt.text}
                              </p>

                              {/* T / F / Abstain Segmented Controls */}
                              <div
                                className="inline-flex shrink-0 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong p-0.5 self-start"
                                role="radiogroup"
                                aria-label={`Statement ${String.fromCharCode(65 + sIdx)} response`}
                              >
                                {(['true', 'false', 'abstain'] as const).map((opt) => (
                                  <button
                                    key={opt}
                                    type="button"
                                    disabled={revealed}
                                    onClick={() =>
                                      setMtfAnswers((prev) => ({ ...prev, [stmt.id]: opt }))
                                    }
                                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer disabled:cursor-default ${
                                      choice === opt
                                        ? 'bg-mc-accent text-white'
                                        : 'text-mc-sub dark:text-mc-sub hover:text-mc-ink dark:hover:text-mc-ink'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <AnimatePresence initial={false}>
                            {revealed && (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className="mt-3 pt-2.5 border-t border-mc-line/80 dark:border-mc-line flex flex-wrap items-center justify-between gap-2 text-xs"
                              >
                                <p className="text-mc-sub dark:text-mc-sub">
                                  <strong className="font-mono mr-1">
                                    [{stmt.isTrue ? 'TRUE' : 'FALSE'}]
                                  </strong>
                                  {stmt.rationale.replace(
                                    /^(?:true|false)\s*[—–:-]\s*/i,
                                    ''
                                  )}
                                </p>
                                {stmt.trapWord && (
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#9C365C] dark:text-[#F9ADC7] shrink-0">
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Trap word: “{stmt.trapWord}”
                                  </span>
                                )}
                              </motion.div>
                            )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                    {revealed && mtfScore && (
                      <div
                        className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums ${
                          mtfScore.netScore < 0 ? 'mc-pill-blush' : 'mc-pill-sky'
                        }`}
                      >
                        <span>
                          Net Score:{' '}
                          <strong className="font-mono text-sm">
                            {mtfScore.netScore > 0 && mtfNegativeMarking
                              ? `+${mtfScore.netScore}`
                              : mtfScore.netScore}{' '}
                            / {mtfScore.maxScore}
                          </strong>
                          {mtfNegativeMarking
                            ? ' (+1 / −0.5 negative marking)'
                            : ' (standard marking)'}
                        </span>
                        <span>
                          {mtfScore.correct} correct · {mtfScore.wrong} wrong ·{' '}
                          {mtfScore.abstained} abstained
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 2: SBAQ / BAQ (Strictly 4 Choices A-D) */}
                {currentCard.format === 'SBAQ' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-4 text-sm text-mc-ink dark:text-mc-ink leading-relaxed">
                      {currentCard.vignette}
                    </div>
                    <p className="text-sm font-semibold text-mc-ink dark:text-mc-ink">
                      {currentCard.question}
                    </p>

                    <div className="space-y-2.5">
                      {currentCard.options.map((opt) => {
                        const selected = sbaqPick === opt.letter;
                        const isRight = opt.letter === currentCard.correctLetter;
                        let style =
                          'bg-white/95 dark:bg-mc-card border-mc-line dark:border-mc-line hover:border-mc-accent dark:hover:border-mc-link';
                        let badgeStyle =
                          'bg-mc-well dark:bg-mc-panel text-mc-ink dark:text-mc-ink border-mc-line-strong dark:border-mc-line-strong';
                        if (!revealed && selected) {
                          style =
                            'bg-[#E4F1FF] dark:bg-[#1B3763] border-mc-accent dark:border-mc-link ring-2 ring-mc-accent/30 dark:ring-mc-link/45 shadow-xs';
                          badgeStyle =
                            'bg-mc-accent text-white border-mc-accent dark:bg-mc-link dark:text-[#091323] dark:border-mc-link';
                        } else if (revealed && isRight) {
                          style =
                            'bg-[#EEF8F1] dark:bg-[#112C24] border-[#266042] dark:border-[#8BE2B6]';
                          badgeStyle =
                            'bg-[#266042] text-white border-[#266042] dark:bg-[#8BE2B6] dark:text-[#091323] dark:border-[#8BE2B6]';
                        } else if (revealed && selected && !isRight) {
                          style =
                            'bg-[#FFF2F6] dark:bg-[#2D1826] border-[#9C365C] dark:border-[#F9ADC7]';
                          badgeStyle =
                            'bg-[#9C365C] text-white border-[#9C365C] dark:bg-[#F9ADC7] dark:text-[#091323] dark:border-[#F9ADC7]';
                        }

                        return (
                          <button
                            key={opt.letter}
                            type="button"
                            disabled={revealed}
                            aria-pressed={selected}
                            onClick={() => setSbaqPick(opt.letter)}
                            className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className={`font-mono text-xs font-bold w-6 h-6 rounded-lg border inline-flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}>
                                {opt.letter}
                              </span>
                              <div className="space-y-1.5 flex-1">
                                <span className="block text-sm font-medium text-mc-ink dark:text-mc-ink">
                                  {opt.text}
                                </span>
                                {revealed && (
                                  <motion.span
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                    className="block text-xs text-mc-sub dark:text-mc-sub leading-relaxed"
                                  >
                                    {opt.rationale}
                                  </motion.span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {revealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        className="rounded-2xl mc-pill-sage border p-4 space-y-1"
                      >
                        <div className="text-xs font-bold inline-flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4" />
                          Clinical Pearl
                        </div>
                        <p className="text-sm text-mc-ink dark:text-mc-ink leading-relaxed">
                          {currentCard.clinicalPearl}
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}

                {/* FORMAT 3: SEQ / SAQ / PBQ — V1 Keyword-Stemming Mark-by-Mark Rubric */}
                {currentCard.format === 'SEQ' && seqEval && (
                  <div className="space-y-4">
                    <p className="text-sm text-mc-ink dark:text-mc-ink leading-relaxed whitespace-pre-line">
                      {currentCard.prompt}
                    </p>

                    <div>
                      <label
                        htmlFor="seq-answer-box"
                        className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1.5"
                      >
                        Your structured written response ({seqEval.totalMarks} marks total — medical synonym &amp; stem matching active)
                      </label>
                      <textarea
                        id="seq-answer-box"
                        rows={4}
                        value={seqText}
                        onChange={(e) => setSeqText(e.target.value)}
                        placeholder="Write bullet points targeting each mark allocation..."
                        className="w-full p-4 rounded-2xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted focus:outline-none focus:ring-2 focus:ring-mc-accent/40"
                      />
                    </div>

                    {revealed && (
                      <div className="rounded-2xl mc-pill-sky border p-4 space-y-1.5">
                        <div className="text-xs font-bold">Examiner Model Answer</div>
                        <p className="text-xs sm:text-sm text-mc-ink dark:text-mc-ink leading-relaxed whitespace-pre-line">
                          {currentCard.modelAnswer}
                        </p>
                      </div>
                    )}

                    {/* Mark-by-Mark Examiner Rubric */}
                    <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-4 space-y-3">
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 ${
                          seqRubricExpanded
                            ? 'pb-2 border-b border-mc-line dark:border-mc-line'
                            : ''
                        }`}
                      >
                        <span className="text-xs font-bold text-mc-ink dark:text-mc-ink">
                          {revealed ? 'Mark-by-Mark Examiner Breakdown' : 'Live Rubric Point Tracker'}
                        </span>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold tabular-nums">
                          {seqText.trim().length > 0 && (
                            <>
                              <button
                                type="button"
                                onClick={() => setShowKeyInput((v) => !v)}
                                title="Set optional session Gemini API key"
                                aria-label="Set optional session Gemini API key"
                                className="min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-sans text-xs font-semibold text-mc-sub dark:text-mc-sub inline-flex items-center gap-1 cursor-pointer"
                              >
                                <KeyRound className="w-3 h-3 text-mc-accent" />
                                <span>{sessionApiKey ? 'Key Set' : 'Key'}</span>
                              </button>
                              <button
                                type="button"
                                disabled={seqAiBusy}
                                onClick={() => {
                                  if (!isPro) {
                                    openUpgradeModal('AI SEQ Rubric Grader');
                                    return;
                                  }
                                  void handleAiSeqCheck();
                                }}
                                className="min-h-[32px] px-2.5 py-1 rounded-lg mc-pill-lavender font-sans text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>{seqAiBusy ? 'Checking...' : 'AI Rubric Check'}</span>
                                {!isPro && <ProBadge size="xs" />}
                              </button>
                            </>
                          )}
                          <span className="text-[#266042] dark:text-[#8BE2B6]">
                            {seqEval.earnedMarks}/{seqEval.totalMarks} marks earned
                          </span>
                          {revealed && seqEval.missedIds.length > 0 && (
                            <span className="text-[#9C365C] dark:text-[#F9ADC7]">
                              · {seqEval.missedIds.length} missed
                            </span>
                          )}
                          <button
                            type="button"
                            aria-expanded={seqRubricExpanded}
                            aria-controls="seq-live-rubric-list"
                            onClick={() => setSeqRubricExpanded((v) => !v)}
                            className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white hover:bg-mc-well dark:bg-mc-card dark:hover:bg-mc-raised border border-mc-line-strong dark:border-mc-line-strong font-sans text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>
                              {seqRubricExpanded
                                ? 'Hide Rubric'
                                : `Show Rubric (${seqEval.points.length})`}
                            </span>
                            {seqRubricExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      {showKeyInput && (
                        <div className="flex items-center gap-2 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong px-3 py-1.5">
                          <KeyRound className="w-3.5 h-3.5 text-mc-accent shrink-0" />
                          <input
                            type="password"
                            aria-label="Session Gemini API key"
                            value={sessionApiKey}
                            onChange={(e) => handleUpdateSessionKey(e.target.value)}
                            placeholder="Optional session Gemini API key (tab memory only)"
                            className="flex-1 h-7 text-xs bg-transparent text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted focus:outline-none"
                          />
                        </div>
                      )}
                      {seqAiError && (
                        <p className="text-xs text-[#9C365C] dark:text-[#F9ADC7]">
                          {seqAiError}
                        </p>
                      )}
                      {seqAiMissingStep && (
                        <div className="rounded-xl mc-pill-peach p-2.5 text-xs">
                          <strong>AI Missing Concept:</strong> {seqAiMissingStep}
                        </div>
                      )}

                      <AnimatePresence initial={false}>
                        {seqRubricExpanded && (
                          <motion.ul
                            id="seq-live-rubric-list"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-2.5"
                          >
                            {seqEval.points.map((pt, ptIdx) => (
                              <li
                                key={pt.id}
                                className={`rounded-xl p-3 border transition-colors ${
                                  revealed
                                    ? pt.matched
                                      ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                      : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                    : 'bg-white/95 dark:bg-mc-card border-mc-line dark:border-mc-line'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-start gap-2.5 min-w-0">
                                    <span
                                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold ${
                                        pt.matched
                                          ? 'bg-[#266042] text-white dark:bg-[#8BE2B6] dark:text-[#091323]'
                                          : revealed
                                            ? 'bg-[#9C365C] text-white dark:bg-[#F9ADC7] dark:text-[#091323]'
                                            : 'border border-mc-line dark:border-mc-line-strong text-mc-muted dark:text-mc-muted'
                                      }`}
                                    >
                                      {pt.matched ? (
                                        <Check className="w-3.5 h-3.5" />
                                      ) : revealed ? (
                                        <X className="w-3.5 h-3.5" />
                                      ) : (
                                        ptIdx + 1
                                      )}
                                    </span>
                                    <div className="min-w-0 space-y-1">
                                      <span
                                        className={`block text-xs font-medium leading-snug ${
                                          pt.matched || revealed
                                            ? 'text-mc-ink dark:text-mc-ink'
                                            : 'text-mc-muted dark:text-mc-muted'
                                        }`}
                                      >
                                        {revealed || pt.matched
                                          ? pt.label
                                          : `Mark point ${ptIdx + 1} — hidden until keyword hit or reveal`}
                                      </span>
                                      {revealed && (
                                        <span className="block text-[11px] text-mc-sub dark:text-mc-sub">
                                          {seqAiFeedback[ptIdx] ? `AI: ${seqAiFeedback[ptIdx]} · ` : ''}
                                          {pt.feedback}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                                    <span
                                      className={`font-mono text-xs font-bold tabular-nums whitespace-nowrap ${
                                        pt.matched
                                          ? 'text-[#266042] dark:text-[#8BE2B6]'
                                          : revealed
                                            ? 'text-[#9C365C] dark:text-[#F9ADC7]'
                                            : 'text-mc-muted dark:text-mc-muted'
                                      }`}
                                    >
                                      {revealed
                                        ? pt.matched
                                          ? `+${pt.earned}/${pt.marks} Earned`
                                          : `0/${pt.marks} Missed`
                                        : `${pt.matched ? `+${pt.earned}` : '0'}/${pt.marks}`}
                                    </span>
                                    {revealed && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const nextOverrides = {
                                            ...seqOverrides,
                                            [pt.id]: !pt.matched,
                                          };
                                          setSeqOverrides(nextOverrides);
                                          commitCurrentCard({ seqOverrides: nextOverrides });
                                        }}
                                        className="text-[11px] font-semibold text-mc-link dark:text-mc-link hover:underline cursor-pointer whitespace-nowrap"
                                      >
                                        {pt.matched ? 'Undo mark' : 'Award mark'}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* FORMAT 4: OSPE — V2 Layout + V1 6 SVGs + Uploaded Images + Lab Flags */}
                {currentCard.format === 'OSPE' && ospeEval && (
                  <div className="space-y-5">
                    {Boolean(currentCard.stationPrompt?.trim()) &&
                      currentCard.stationPrompt.trim().toLowerCase() !==
                        (
                          currentCard.stationCaption ||
                          OSPE_DIAGRAM_TITLES[currentCard.diagramType] ||
                          ''
                        )
                          .trim()
                          .toLowerCase() && (
                        <p className="text-sm text-mc-sub dark:text-mc-sub leading-relaxed">
                          {currentCard.stationPrompt}
                        </p>
                      )}

                    <div
                      className={`grid grid-cols-1 ${
                        currentCard.labRows.length > 0 ? 'lg:grid-cols-2' : ''
                      } gap-4 items-start`}
                    >
                      <OspeDiagram
                        diagramType={currentCard.diagramType}
                        stationCaption={currentCard.stationCaption}
                        imageUrl={currentCard.imageUrl}
                        pins={currentCard.pins}
                        selectedPinId={selectedPinId}
                        revealed={revealed}
                        onSelectPin={(id) => setSelectedPinId(id)}
                      />

                      {currentCard.labRows.length > 0 && (
                        <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong overflow-hidden">
                          <div className="px-4 py-2.5 border-b border-mc-line dark:border-mc-line text-xs font-semibold text-mc-ink dark:text-mc-ink">
                            {currentCard.labPanelTitle || 'Station Investigation Panel'}
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="border-b border-mc-line dark:border-mc-line text-mc-muted dark:text-mc-muted">
                                  <th className="px-3.5 py-2 font-medium">Test</th>
                                  <th className="px-3 py-2 font-medium text-right">Result</th>
                                  <th className="px-3 py-2 font-medium">Ref</th>
                                  <th className="px-3.5 py-2 font-medium text-right">Flag</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-mc-well dark:divide-mc-line">
                                {currentCard.labRows.map((row) => (
                                  <tr key={row.parameter}>
                                    <td className="px-3.5 py-2.5 font-medium text-mc-ink dark:text-mc-ink">
                                      {row.parameter}
                                    </td>
                                    <td className="px-3 py-2.5 font-mono text-right font-semibold text-mc-ink dark:text-mc-ink tabular-nums whitespace-nowrap">
                                      {row.value}
                                    </td>
                                    <td className="px-3 py-2.5 font-mono text-mc-muted dark:text-mc-muted tabular-nums whitespace-nowrap">
                                      {row.reference ?? '—'}
                                    </td>
                                    <td className="px-3.5 py-2.5 text-right font-semibold whitespace-nowrap">
                                      {row.flag === 'High' && (
                                        <span className="text-[#9C365C] dark:text-[#F9ADC7]">
                                          ▲ High
                                        </span>
                                      )}
                                      {row.flag === 'Low' && (
                                        <span className="text-mc-link dark:text-mc-link">
                                          ▼ Low
                                        </span>
                                      )}
                                      {row.flag === 'Pos' && (
                                        <span className="text-[#5B3E9E] dark:text-[#CBB9FF]">
                                          + Pos
                                        </span>
                                      )}
                                      {row.flag === 'Normal' && (
                                        <span className="text-[#266042] dark:text-[#8BE2B6]">
                                          Normal
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* OSPE Sub-Questions Scored Mark-by-Mark */}
                    <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-mc-line dark:border-mc-line">
                        <span className="text-xs font-bold text-mc-ink dark:text-mc-ink">
                          OSPE Station Questions (Mark-by-Mark)
                        </span>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold tabular-nums">
                          {Object.values(ospeAnswers).some((v) => v.trim().length > 0) && (
                            <>
                              <button
                                type="button"
                                onClick={() => setShowKeyInput((v) => !v)}
                                title="Set optional session Gemini API key"
                                aria-label="Set optional session Gemini API key"
                                className="px-2 py-1 rounded-lg bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong font-sans text-[11px] font-semibold text-mc-sub dark:text-mc-sub inline-flex items-center gap-1 cursor-pointer"
                              >
                                <KeyRound className="w-3 h-3 text-mc-accent" />
                                <span>{sessionApiKey ? 'Key Set' : 'Key'}</span>
                              </button>
                              <button
                                type="button"
                                disabled={ospeAiBusy}
                                onClick={() => {
                                  if (!isPro) {
                                    openUpgradeModal('AI OSPE Grader');
                                    return;
                                  }
                                  void handleAiOspeCheck();
                                }}
                                className="px-2.5 py-1 rounded-lg mc-pill-lavender font-sans text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>{ospeAiBusy ? 'Checking...' : 'AI Station Check'}</span>
                                {!isPro && <ProBadge size="xs" />}
                              </button>
                            </>
                          )}
                          <span className="text-[#266042] dark:text-[#8BE2B6]">
                            {ospeEval.earnedMarks}/{ospeEval.totalMarks} marks earned
                          </span>
                          {revealed && ospeEval.missedIds.length > 0 && (
                            <span className="text-[#9C365C] dark:text-[#F9ADC7]">
                              · {ospeEval.missedIds.length} missed
                            </span>
                          )}
                        </div>
                      </div>

                      {showKeyInput && (
                        <div className="flex items-center gap-2 rounded-xl bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong px-3 py-1.5">
                          <KeyRound className="w-3.5 h-3.5 text-mc-accent shrink-0" />
                          <input
                            type="password"
                            aria-label="Session Gemini API key"
                            value={sessionApiKey}
                            onChange={(e) => handleUpdateSessionKey(e.target.value)}
                            placeholder="Optional session Gemini API key (tab memory only)"
                            className="flex-1 h-7 text-xs bg-transparent text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted focus:outline-none"
                          />
                        </div>
                      )}
                      {ospeAiError && (
                        <p className="text-xs text-[#9C365C] dark:text-[#F9ADC7]">
                          {ospeAiError}
                        </p>
                      )}
                      {ospeAiMissingStep && (
                        <div className="rounded-xl mc-pill-peach p-2.5 text-xs">
                          <strong>AI Missing Concept:</strong> {ospeAiMissingStep}
                        </div>
                      )}

                      <div className="space-y-3">
                        {ospeEval.items.map((item, qIdx) => (
                          <div
                            key={item.id}
                            className={`rounded-xl p-3.5 border space-y-2 transition-colors ${
                              revealed
                                ? item.status === 'earned'
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : item.status === 'partial'
                                    ? 'bg-[#FFF7EB] border-[#F3D4A7] dark:bg-[#332512] dark:border-[#7C5924]'
                                    : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                : 'bg-white/95 dark:bg-mc-card border-mc-line dark:border-mc-line'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <label
                                htmlFor={`ospe-q-${item.id}`}
                                className="text-xs sm:text-sm font-medium text-mc-ink dark:text-mc-ink leading-snug"
                              >
                                <span className="font-mono font-bold text-mc-link dark:text-mc-link mr-1.5">
                                  {item.label}
                                </span>{' '}
                                {item.prompt}
                              </label>
                              <span
                                className={`font-mono text-xs font-bold tabular-nums shrink-0 whitespace-nowrap ${
                                  revealed
                                    ? item.status === 'earned'
                                      ? 'text-[#266042] dark:text-[#8BE2B6]'
                                      : item.status === 'partial'
                                        ? 'text-[#8C521B] dark:text-[#F8C982]'
                                        : 'text-[#9C365C] dark:text-[#F9ADC7]'
                                    : 'text-mc-muted dark:text-mc-muted'
                                }`}
                              >
                                {revealed
                                  ? item.status === 'earned'
                                    ? `+${item.earned}/${item.marks} Earned`
                                    : item.status === 'partial'
                                      ? `+${item.earned}/${item.marks} Partial`
                                      : `0/${item.marks} Missed`
                                  : `[${item.marks} ${item.marks === 1 ? 'mark' : 'marks'}]`}
                              </span>
                            </div>

                            <input
                              id={`ospe-q-${item.id}`}
                              type="text"
                              disabled={revealed}
                              value={ospeAnswers[item.id] ?? ''}
                              onChange={(e) =>
                                setOspeAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="Type concise station answer..."
                              className="w-full h-10 px-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted disabled:opacity-80"
                            />

                            {revealed && (
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                                <div className="space-y-0.5">
                                  <span className="block text-mc-sub dark:text-mc-sub">
                                    <strong className="text-mc-ink dark:text-mc-ink">
                                      Marking Key:
                                    </strong>{' '}
                                    {item.expectedAnswer}
                                  </span>
                                  {ospeAiFeedback[qIdx] && (
                                    <span className="block text-[11px] text-mc-sub dark:text-mc-sub">
                                      AI: {ospeAiFeedback[qIdx]}
                                    </span>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextOverrides = {
                                      ...ospeOverrides,
                                      [item.id]: !item.matched,
                                    };
                                    setOspeOverrides(nextOverrides);
                                    commitCurrentCard({ ospeOverrides: nextOverrides });
                                  }}
                                  className="text-[11px] font-semibold text-mc-link dark:text-mc-link hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  {item.matched ? 'Undo mark' : 'Award mark'}
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {revealed && currentCard.pins.length > 0 && (
                      <div className="rounded-2xl mc-pill-sage border p-4 space-y-2">
                        <div className="text-xs font-bold">Pinned Landmark Reference</div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {currentCard.pins.map((p) => (
                            <div
                              key={p.id}
                              className="rounded-xl bg-white/85 dark:bg-mc-card/90 border border-[#BDDDC8]/70 dark:border-[#276650]/70 px-3 py-2 text-xs"
                            >
                              <span className="font-mono font-bold text-mc-link dark:text-mc-link">
                                Pin {p.id}:
                              </span>{' '}
                              <span className="font-semibold text-mc-ink dark:text-mc-ink">
                                {p.structure}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 5: CLASH DECK (V1 Exact Drill + Multi-Entity Matrix) */}
                {currentCard.format === 'CLASH' && clashEval && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-mc-sub dark:text-mc-sub">
                        {currentCard.deckTitle} ({currentCard.rows.length} confusables)
                      </span>
                      {!revealed && (
                        <div className="inline-flex p-0.5 rounded-xl bg-mc-well dark:bg-mc-well border border-mc-line-strong dark:border-mc-line">
                          <button
                            type="button"
                            onClick={() => setClashMode('drill')}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                              clashMode === 'drill'
                                ? 'bg-white dark:bg-mc-panel text-mc-link dark:text-mc-link'
                                : 'text-mc-muted dark:text-mc-muted'
                            }`}
                          >
                            Clue Drill
                          </button>
                          <button
                            type="button"
                            onClick={() => setClashMode('matrix')}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                              clashMode === 'matrix'
                                ? 'bg-white dark:bg-mc-panel text-mc-link dark:text-mc-link'
                                : 'text-mc-muted dark:text-mc-muted'
                            }`}
                          >
                            Comparison Matrix
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Clue Drill */}
                    {(clashMode === 'drill' || revealed) && (
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-mc-sub dark:text-mc-sub">
                            Rapid-Fire Clue Matcher — match each clue to the right entity:
                          </span>
                          {revealed && (
                            <span className="font-mono font-bold text-[#266042] dark:text-[#8BE2B6] tabular-nums">
                              {clashEval.correct}/{clashEval.total} matched
                            </span>
                          )}
                        </div>

                        {currentCard.clues.map((clue, cIdx) => {
                          const pick = clashAnswers[clue.id];
                          const isCorrect = pick === clue.correctEntity;
                          const isFocused = !revealed && activeClashIndex === cIdx;

                          return (
                            <div
                              key={clue.id}
                              onClick={() => setActiveClashIndex(cIdx)}
                              className={`rounded-2xl p-3.5 space-y-2.5 border transition-colors ${
                                revealed
                                  ? isCorrect
                                    ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                    : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                  : isFocused
                                    ? 'bg-mc-panel border-mc-accent dark:bg-mc-panel dark:border-mc-link'
                                    : 'bg-mc-panel border-mc-line dark:bg-mc-panel dark:border-mc-line'
                              }`}
                            >
                              <p className="text-sm text-mc-ink dark:text-mc-ink">
                                <span className="font-mono text-xs text-mc-muted dark:text-mc-muted mr-1.5">
                                  {cIdx + 1}.
                                </span>
                                “{clue.prompt}”
                              </p>

                              <div className="flex flex-wrap gap-1.5">
                                {currentCard.rows.map((row, rIdx) => {
                                  const selected = pick === row.entity;
                                  const isKey = row.entity === clue.correctEntity;
                                  let btnClass =
                                    'bg-white dark:bg-mc-card text-mc-ink dark:text-mc-sub border-mc-line-strong dark:border-mc-line-strong';
                                  if (!revealed && selected) {
                                    btnClass = 'bg-mc-accent text-white border-mc-accent';
                                  } else if (revealed && isKey) {
                                    btnClass = 'mc-pill-sage font-bold';
                                  } else if (revealed && selected && !isKey) {
                                    btnClass = 'mc-pill-blush';
                                  }
                                  return (
                                    <button
                                      key={row.entity}
                                      type="button"
                                      disabled={revealed}
                                      onClick={() =>
                                        setClashAnswers((p) => ({
                                          ...p,
                                          [clue.id]: row.entity,
                                        }))
                                      }
                                      className={`min-h-[34px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer disabled:cursor-default whitespace-nowrap ${btnClass}`}
                                    >
                                      {!revealed && (
                                        <span className="font-mono opacity-60 mr-1">
                                          {rIdx + 1}
                                        </span>
                                      )}
                                      {row.entity}
                                    </button>
                                  );
                                })}
                              </div>

                              {revealed && (
                                <p
                                  className={`text-xs font-medium ${
                                    isCorrect
                                      ? 'text-[#266042] dark:text-[#8BE2B6]'
                                      : 'text-[#9C365C] dark:text-[#F9ADC7]'
                                  }`}
                                >
                                  {isCorrect ? '✓ Matched — ' : '✕ Key: '}
                                  <strong>{clue.correctEntity}</strong>. {clue.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Multi-Entity Side-by-Side Comparison Matrix (shown on toggle or after reveal) */}
                    {(clashMode === 'matrix' || revealed) && (
                      <div className="rounded-2xl border border-mc-line-strong dark:border-mc-line-strong overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-mc-well dark:bg-mc-panel border-b border-mc-line-strong dark:border-mc-line-strong">
                              <th className="px-3.5 py-2.5 font-bold text-mc-link dark:text-mc-link">
                                Entity
                              </th>
                              {currentCard.columns.map((col) => (
                                <th
                                  key={col}
                                  className="px-3.5 py-2.5 font-semibold text-mc-muted dark:text-mc-muted"
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-mc-well dark:divide-mc-line">
                            {currentCard.rows.map((row) => (
                              <tr key={row.entity} className="bg-white/95 dark:bg-mc-card">
                                <td className="px-3.5 py-2.5 font-bold text-mc-ink dark:text-mc-ink align-top">
                                  <div>{row.entity}</div>
                                  {row.confusableNote && (
                                    <div className="text-[11px] font-normal text-mc-muted dark:text-mc-muted mt-0.5">
                                      {row.confusableNote}
                                    </div>
                                  )}
                                </td>
                                {currentCard.columns.map((col) => (
                                  <td
                                    key={col}
                                    className="px-3.5 py-2.5 text-mc-sub dark:text-mc-sub align-top"
                                  >
                                    {row.columns[col] ?? '—'}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {revealed && currentCard.summaryTip && (
                      <div className="rounded-2xl mc-pill-lavender border px-4 py-3 text-xs">
                        <strong>High-Yield Hook:</strong>{' '}
                        <span className="text-mc-ink dark:text-mc-ink">
                          {currentCard.summaryTip}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 6: FLASHCARD (Flip & Cloze) */}
                {currentCard.format === 'FLASHCARD' && (
                  <div className="space-y-4">
                    {currentCard.cardStyle === 'cloze' && currentCard.clozeTemplate ? (
                      <div className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-6 text-base sm:text-lg leading-relaxed text-mc-ink dark:text-mc-ink">
                        {parseClozeSegments(currentCard.clozeTemplate).map((seg, sIdx) =>
                          seg.type === 'cloze' ? (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => {
                                setClozeRevealed(true);
                                handleReveal();
                              }}
                              className={`mx-1 px-2.5 py-0.5 rounded-lg border font-semibold transition-colors cursor-pointer ${
                                clozeRevealed || revealed
                                  ? 'mc-pill-sage'
                                  : 'mc-pill-sky'
                              }`}
                            >
                              {clozeRevealed || revealed ? seg.content : '[ · · · ]'}
                            </button>
                          ) : (
                            <span key={sIdx}>{seg.content}</span>
                          )
                        )}
                      </div>
                    ) : (
                      <div style={{ perspective: 1000 }}>
                        <motion.div
                          key={revealed ? 'fc-back-tilt' : 'fc-front'}
                          initial={{ rotateY: revealed ? -90 : 0, opacity: revealed ? 0.6 : 1 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformStyle: 'preserve-3d' }}
                          className="rounded-2xl bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line p-6 text-base sm:text-lg font-medium leading-relaxed text-mc-ink dark:text-mc-ink"
                        >
                          {currentCard.frontPrompt}
                        </motion.div>
                      </div>
                    )}

                    {!revealed && currentCard.hint && (
                      <div>
                        <button
                          type="button"
                          onClick={() => setHintOpen((h) => !h)}
                          className="text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {hintOpen ? 'Hide Hint' : 'Show Hint'}
                        </button>
                        {hintOpen && (
                          <p className="mt-1.5 rounded-xl mc-pill-peach border px-3.5 py-2 text-xs">
                            <strong>Hint:</strong> {currentCard.hint}
                          </p>
                        )}
                      </div>
                    )}

                    {revealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                        className="space-y-3"
                      >
                        <div className="rounded-2xl mc-pill-lavender border p-4 text-sm">
                          <span className="block text-xs font-bold mb-1">
                            Explanation
                          </span>
                          <span className="text-mc-ink dark:text-mc-ink whitespace-pre-line">
                            {currentCard.backExplanation}
                          </span>
                        </div>
                        {currentCard.pearl && (
                          <div className="rounded-2xl mc-pill-sage border p-4 text-xs sm:text-sm">
                            <span className="font-bold inline-flex items-center gap-1.5 mb-1">
                              <Lightbulb className="w-4 h-4" />
                              Clinical Pearl
                            </span>
                            <p className="text-mc-ink dark:text-mc-ink">
                              {currentCard.pearl}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                )}

                {/* Primary Reveal Trigger */}
                {!revealed && (
                  <div className="pt-2 flex items-center gap-3">
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => handleJumpToIndex(index - 1)}
                        aria-label="Previous card"
                        className="min-h-[48px] px-4 rounded-2xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-[#1E3558] border border-mc-line-strong dark:border-mc-line-strong text-mc-sub dark:text-mc-sub inline-flex items-center justify-center cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleReveal}
                      className="mc-btn-primary flex-1 min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      {currentCard.format === 'FLASHCARD'
                        ? 'Flip & Reveal Cloze'
                        : currentCard.format === 'OSPE'
                          ? 'Reveal Station Answer'
                          : 'Check Answer & Rationales'}
                    </button>
                  </div>
                )}
              </motion.article>
              </AnimatePresence>

              {/* Post-Reveal Bottom Action Bar */}
              {revealed && (
                <section
                  ref={ratingSectionRef}
                  aria-label="Recall rating and reflection"
                  className="mc-card rounded-3xl p-5 space-y-4"
                >
                  {/* Confidence Rating */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                      Confidence Rating (keys 1 / 2 / 3)
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(
                        [
                          {
                            level: 'Blanked' as const,
                            hint: 'Re-queue soon',
                            shortcut: '1',
                            active:
                              'mc-pill-blush ring-1 ring-[#9C365C]/25 dark:ring-[#F9ADC7]/30',
                          },
                          {
                            level: 'Shaky' as const,
                            hint: 'Review tomorrow',
                            shortcut: '2',
                            active:
                              'mc-pill-peach ring-1 ring-[#8C521B]/25 dark:ring-[#F8C982]/30',
                          },
                          {
                            level: 'Solid' as const,
                            hint: 'Extend interval',
                            shortcut: '3',
                            active:
                              'mc-pill-sage ring-1 ring-[#266042]/25 dark:ring-[#8BE2B6]/30',
                          },
                        ]
                      ).map((btn) => {
                        const isChosen = confidence === btn.level;
                        return (
                          <button
                            key={btn.level}
                            type="button"
                            aria-pressed={isChosen}
                            onClick={() => handleSelectConfidence(btn.level)}
                            className={`min-h-[54px] px-3 py-2 rounded-2xl border text-center transition-colors cursor-pointer ${
                              isChosen
                                ? btn.active
                                : 'bg-mc-panel dark:bg-mc-panel border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink hover:border-mc-accent'
                            }`}
                          >
                            <span className="block text-sm font-bold">
                              <span className="font-mono text-[11px] opacity-60 mr-1">
                                [{btn.shortcut}]
                              </span>
                              {btn.level}
                            </span>
                            <span className="block text-[11px] opacity-80">{btn.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Error Tag Pills */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                      Error Tags (optional — feeds your Analytics breakdown)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ERROR_TAGS.map((tag) => {
                        const active = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleToggleTag(tag)}
                            className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-mc-accent text-white border-mc-accent'
                                : 'bg-mc-panel text-mc-sub border-mc-line-strong hover:text-mc-ink hover:bg-mc-well dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong dark:hover:text-mc-ink'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Collapsible Personal Mnemonic Box */}
                  <div className="border-t border-mc-line dark:border-mc-line pt-3">
                    <button
                      type="button"
                      aria-expanded={mnemonicOpen}
                      onClick={() => setMnemonicOpen((o) => !o)}
                      className="min-h-[38px] text-xs font-semibold text-mc-sub hover:text-mc-ink dark:text-mc-sub dark:hover:text-mc-ink inline-flex items-center gap-2 cursor-pointer"
                    >
                      <StickyNote className="w-4 h-4 text-mc-accent dark:text-mc-link" />
                      Personal Mnemonic Note
                      {savedMnemonics[currentCard.id] ? ' (Saved)' : ''}
                      {mnemonicOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {mnemonicOpen && (
                      <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          aria-label="Personal mnemonic note"
                          value={mnemonicDraft}
                          onChange={(e) => setMnemonicDraft(e.target.value)}
                          placeholder="e.g. PICA = Don't PICA horse (hoarseness + dysphagia)..."
                          className="flex-1 h-10 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted"
                        />
                        <button
                          type="button"
                          onClick={handleSaveMnemonicClick}
                          className="min-h-[40px] px-4 rounded-xl mc-pill-sky border hover:brightness-95 dark:hover:brightness-110 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all"
                        >
                          {mnemonicSavedToast ? 'Saved!' : 'Save Note'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Next Card CTA */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    {index > 0 ? (
                      <button
                        type="button"
                        onClick={() => handleJumpToIndex(index - 1)}
                        className="min-h-[44px] px-4 rounded-2xl bg-mc-panel hover:bg-mc-well dark:bg-mc-panel dark:hover:bg-[#1E3558] border border-mc-line-strong dark:border-mc-line-strong text-xs font-semibold text-mc-sub dark:text-mc-sub inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Prev
                      </button>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={() => handleCommitAndNext()}
                      className="mc-btn-primary min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>
                        {index + 1 >= session.cards.length
                          ? 'Finish Session'
                          : 'Next Card'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </section>
              )}

              {/* Subtle Desktop Keyboard Shortcut Strip */}
              <p className="hidden md:block text-center text-[11px] font-mono text-mc-muted dark:text-mc-muted">
                Shortcuts: Space/Enter reveal or next · ←/→ prev/next · ↑/↓ move row · 1/2/3 grade or pick · G picker · E edit · M mnemonic · Esc exit
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Question Navigator Drawer / Jump-to-Question Picker */}
      <StudyQuestionPicker
        open={pickerOpen}
        cards={session.cards}
        currentIndex={index}
        answeredIds={answeredIds}
        flaggedCardIds={flaggedCardIds}
        onSelectIndex={handleJumpToIndex}
        onJumpNextUnanswered={handleJumpNextUnanswered}
        onResetSession={handleResetSession}
        onClose={() => setPickerOpen(false)}
      />

      {/* Inline Card Editor Modal */}
      {editingOpen && currentCard && onUpdateCard && (
        <InlineCardEditor
          card={currentCard}
          onSave={(updated) => {
            onUpdateCard(updated);
            setEditingOpen(false);
          }}
          onClose={() => setEditingOpen(false)}
        />
      )}
    </div>
  );
}
