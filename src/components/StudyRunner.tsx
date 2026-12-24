import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Flag,
  Lightbulb,
  RotateCcw,
  StickyNote,
  X,
} from 'lucide-react';
import type {
  ActiveSession,
  ConfidenceLevel,
  ErrorTag,
  StudyCard,
} from '../types/medchamp';
import {
  calculateMtfScore,
  evaluateOspeSubQuestions,
  evaluateSeqRubric,
  parseClozeSegments,
  type MtfChoice,
} from '../utils/studyLogic';
import OspeDiagram from './OspeDiagram';

interface StudyRunnerProps {
  session: ActiveSession;
  savedMnemonics: Record<string, string>;
  flaggedCardIds: string[];
  onRecordAttempt: (payload: {
    card: StudyCard;
    confidence: ConfidenceLevel;
    errorTags: ErrorTag[];
    scoreRatio: number;
  }) => void;
  onToggleFlag: (cardId: string) => void;
  onSaveMnemonic: (cardId: string, note: string) => void;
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

export default function StudyRunner({
  session,
  savedMnemonics,
  flaggedCardIds,
  onRecordAttempt,
  onToggleFlag,
  onSaveMnemonic,
  onClose,
}: StudyRunnerProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [sessionScores, setSessionScores] = useState<number[]>([]);

  // Per-format interactive states
  const [mtfAnswers, setMtfAnswers] = useState<Record<string, MtfChoice>>({});
  const [sbaqPick, setSbaqPick] = useState<string | null>(null);
  const [seqText, setSeqText] = useState('');
  const [seqOverrides, setSeqOverrides] = useState<Record<string, boolean>>({});
  const [selectedPinId, setSelectedPinId] = useState<'A' | 'B' | 'C' | null>('A');
  const [ospeAnswers, setOspeAnswers] = useState<Record<string, string>>({});
  const [ospeOverrides, setOspeOverrides] = useState<Record<string, boolean>>({});
  const [clashAnswers, setClashAnswers] = useState<Record<string, 'left' | 'right'>>({});
  const [clozeRevealed, setClozeRevealed] = useState(false);

  // Bottom bar states
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [selectedTags, setSelectedTags] = useState<ErrorTag[]>([]);
  const [mnemonicOpen, setMnemonicOpen] = useState(false);
  const [mnemonicDraft, setMnemonicDraft] = useState('');
  const [mnemonicSavedToast, setMnemonicSavedToast] = useState(false);

  // Timers
  const currentCard = session.cards[index];
  const initialCardTimer =
    currentCard?.format === 'OSPE'
      ? (session.minutesPerStation ? session.minutesPerStation * 60 : currentCard.timeLimitSec)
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
    setSbaqPick(null);
    setSeqText('');
    setSeqOverrides({});
    setSelectedPinId('A');
    setOspeAnswers({});
    setOspeOverrides({});
    setClashAnswers({});
    setClozeRevealed(false);
    setConfidence(null);
    setSelectedTags([]);
    setMnemonicDraft(savedMnemonics[currentCard.id] ?? '');
    setMnemonicSavedToast(false);
    setBellBanner(false);

    if (currentCard.format === 'OSPE') {
      setSecondsLeft(
        session.minutesPerStation ? session.minutesPerStation * 60 : currentCard.timeLimitSec
      );
    }
  }, [currentCard?.id, index]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown tick for OSPE or Mock Paper
  const timerActive =
    !completed &&
    (currentCard?.format === 'OSPE' || session.mode === 'mock-paper' || session.mode === 'ospe-sim');

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setBellBanner(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, index]);

  const isFlagged = currentCard ? flaggedCardIds.includes(currentCard.id) : false;

  const mtfScore = useMemo(() => {
    if (!currentCard || currentCard.format !== 'MTF') return null;
    return calculateMtfScore(
      currentCard.statements,
      mtfAnswers,
      session.mtfNegativeMarking
    );
  }, [currentCard, mtfAnswers, session.mtfNegativeMarking]);

  const seqEval = useMemo(() => {
    if (!currentCard || currentCard.format !== 'SEQ') return null;
    return evaluateSeqRubric(seqText, currentCard.rubric, seqOverrides);
  }, [currentCard, seqText, seqOverrides]);

  const ospeEval = useMemo(() => {
    if (!currentCard || currentCard.format !== 'OSPE') return null;
    return evaluateOspeSubQuestions(
      currentCard.subQuestions ?? [],
      ospeAnswers,
      ospeOverrides
    );
  }, [currentCard, ospeAnswers, ospeOverrides]);

  const computeCurrentRatio = (): number => {
    if (!currentCard) return 0.7;
    if (currentCard.format === 'MTF' && mtfScore) return mtfScore.ratio;
    if (currentCard.format === 'SBAQ') {
      return sbaqPick === currentCard.correctLetter ? 1 : 0;
    }
    if (currentCard.format === 'SEQ' && seqEval) return seqEval.ratio;
    if (currentCard.format === 'OSPE' && ospeEval && ospeEval.totalMarks > 0) {
      return ospeEval.ratio;
    }
    if (currentCard.format === 'CLASH') {
      const total = currentCard.clues.length;
      const correct = currentCard.clues.filter(
        (c) => clashAnswers[c.id] === c.answer
      ).length;
      return total > 0 ? correct / total : 0.75;
    }
    if (confidence === 'Solid') return 0.95;
    if (confidence === 'Shaky') return 0.6;
    if (confidence === 'Blanked') return 0.25;
    return 0.75;
  };

  const handleToggleTag = (tag: ErrorTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleCommitAndNext = (chosenConfidence?: ConfidenceLevel) => {
    if (!currentCard) return;
    const finalConfidence = chosenConfidence ?? confidence ?? 'Solid';
    const ratio = computeCurrentRatio();

    onRecordAttempt({
      card: currentCard,
      confidence: finalConfidence,
      errorTags: selectedTags,
      scoreRatio: ratio,
    });

    setSessionScores((prev) => [...prev, ratio]);

    if (index + 1 >= session.cards.length) {
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleSaveMnemonicClick = () => {
    if (!currentCard) return;
    onSaveMnemonic(currentCard.id, mnemonicDraft.trim());
    setMnemonicSavedToast(true);
    window.setTimeout(() => setMnemonicSavedToast(false), 1800);
  };

  const avgSessionPercent =
    sessionScores.length > 0
      ? Math.round(
          (sessionScores.reduce((a, b) => a + b, 0) / sessionScores.length) * 100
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
      <header className="shrink-0 mc-nav-surface backdrop-blur-xs border-b px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Study Runner"
            className="min-h-[40px] min-w-[40px] -ml-1 rounded-xl flex items-center justify-center text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF] truncate">
              {session.title}
            </p>
            {!completed && currentCard && (
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] truncate tabular-nums">
                Item {index + 1} of {session.cards.length} · {currentCard.module} · {currentCard.discipline} · {currentCard.format}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {timerActive && (
            <div
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold tabular-nums inline-flex items-center gap-1.5 border ${
                secondsLeft <= 30
                  ? 'mc-pill-blush'
                  : 'bg-[#F5FAFF] text-[#13294B] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:border-[#32548A]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{formatClock(secondsLeft)}</span>
              {session.audioBell && <Bell className="w-3.5 h-3.5 opacity-80" />}
            </div>
          )}

          {!completed && currentCard && (
            <button
              type="button"
              onClick={() => onToggleFlag(currentCard.id)}
              aria-label={isFlagged ? 'Remove flag' : 'Flag card for review'}
              aria-pressed={isFlagged}
              className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                isFlagged
                  ? 'mc-pill-blush'
                  : 'bg-[#F5FAFF] text-[#4C688C] border-[#C7DDF6] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:text-[#96B2D6] dark:border-[#32548A] dark:hover:text-[#EDF4FF]'
              }`}
            >
              <Flag className={`w-4 h-4 ${isFlagged ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </header>

      {/* Progress Hairline */}
      <div className="h-1 w-full bg-[#DCEBFF] dark:bg-[#172A46] shrink-0">
        <div
          className="h-full bg-[#4F86E8] transition-all duration-300"
          style={{
            width: `${
              completed
                ? 100
                : Math.round(((index + (revealed ? 0.5 : 0)) / Math.max(1, session.cards.length)) * 100)
            }%`,
          }}
        />
      </div>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className={`mx-auto ${currentCard?.format === 'OSPE' ? 'max-w-4xl' : 'max-w-3xl'}`}>
          {completed ? (
            /* Session Summary */
            <div className="mc-card rounded-3xl p-8 text-center space-y-6 my-8">
              <div className="w-14 h-14 rounded-2xl mc-pill-sage border mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  Session Complete
                </h2>
                <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
                  You completed {session.cards.length}{' '}
                  {session.cards.length === 1 ? 'item' : 'items'} in {session.title}. Your mastery heatmap and streak have been updated.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-md mx-auto pt-2">
                <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-4">
                  <div className="text-2xl font-bold font-mono text-[#13294B] dark:text-[#EDF4FF] tabular-nums">
                    {avgSessionPercent}%
                  </div>
                  <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5">
                    Avg Accuracy
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-4">
                  <div className="text-2xl font-bold font-mono text-[#13294B] dark:text-[#EDF4FF] tabular-nums">
                    {session.cards.length}
                  </div>
                  <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5">
                    Cards Logged
                  </div>
                </div>
                {session.passMarkPercent !== undefined && (
                  <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-4 col-span-2 sm:col-span-1">
                    <div
                      className={`text-lg font-bold ${
                        passedSim
                          ? 'text-[#266042] dark:text-[#8BE2B6]'
                          : 'text-[#9C365C] dark:text-[#F9ADC7]'
                      }`}
                    >
                      {passedSim ? 'Pass' : 'Review'}
                    </div>
                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] mt-0.5 tabular-nums">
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
                  onClick={() => {
                    setIndex(0);
                    setCompleted(false);
                    setSessionScores([]);
                  }}
                  className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:hover:bg-[#1E3558] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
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
              <article className="mc-card rounded-3xl p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D2E4F8] dark:border-[#26416B]">
                  <div className="text-xs font-medium text-[#4C688C] dark:text-[#96B2D6] flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md border mc-pill-sky font-semibold">
                      {currentCard.format}
                    </span>
                    <span>
                      · {currentCard.module} · {currentCard.discipline}
                      {currentCard.highYield ? ' · High-Yield' : ''}
                    </span>
                  </div>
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

                <h2 className="text-lg sm:text-xl font-bold text-[#13294B] dark:text-[#EDF4FF] leading-snug">
                  {currentCard.title}
                </h2>

                {/* FORMAT 1: MTF */}
                {currentCard.format === 'MTF' && (
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-[#3C587A] dark:text-[#C2D6F2]">
                      {currentCard.stem}
                    </p>

                    <div className="space-y-3">
                      {currentCard.statements.map((stmt, sIdx) => {
                        const choice = mtfAnswers[stmt.id] ?? 'abstain';
                        const isCorrect =
                          choice !== 'abstain' && (choice === 'true') === stmt.isTrue;
                        const isWrong =
                          choice !== 'abstain' && (choice === 'true') !== stmt.isTrue;

                        return (
                          <div
                            key={stmt.id}
                            className={`rounded-2xl p-4 border transition-colors ${
                              revealed
                                ? isCorrect
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : isWrong
                                    ? 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                    : 'bg-[#F6FAFF] border-[#D2E4F8] dark:bg-[#172A46] dark:border-[#26416B]'
                                : 'bg-[#F6FAFF] border-[#D2E4F8] dark:bg-[#172A46] dark:border-[#26416B]'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <p className="text-sm text-[#13294B] dark:text-[#EDF4FF] leading-relaxed">
                                <span className="font-mono text-xs text-[#5C799B] dark:text-[#96B2D6] mr-2">
                                  {String.fromCharCode(65 + sIdx)}.
                                </span>
                                {revealed && stmt.trapWord
                                  ? stmt.text.split(new RegExp(`(${stmt.trapWord})`, 'gi')).map((part, pIdx) =>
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
                                className="inline-flex shrink-0 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-0.5 self-start"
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
                                        ? 'bg-[#4F86E8] text-white'
                                        : 'text-[#3C587A] dark:text-[#C2D6F2] hover:text-[#13294B] dark:hover:text-[#EDF4FF]'
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {revealed && (
                              <div className="mt-3 pt-2.5 border-t border-[#D2E4F8]/80 dark:border-[#26416B] flex flex-wrap items-center justify-between gap-2 text-xs">
                                <p className="text-[#3C587A] dark:text-[#C2D6F2]">
                                  {stmt.rationale}
                                </p>
                                {stmt.trapWord && (
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#9C365C] dark:text-[#F9ADC7] shrink-0">
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Trap word: “{stmt.trapWord}”
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {revealed && mtfScore && (
                      <div className="rounded-2xl mc-pill-sky border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                        <span>
                          Net Score: <strong className="font-mono text-sm">{mtfScore.netScore} / {mtfScore.maxScore}</strong>
                          {session.mtfNegativeMarking ? ' (+1 / -0.5 negative marking)' : ' (standard marking)'}
                        </span>
                        <span>
                          {mtfScore.correct} correct · {mtfScore.wrong} wrong · {mtfScore.abstained} abstained
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 2: SBAQ */}
                {currentCard.format === 'SBAQ' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-4 text-sm text-[#13294B] dark:text-[#EDF4FF] leading-relaxed">
                      {currentCard.vignette}
                    </div>
                    <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                      {currentCard.question}
                    </p>

                    <div className="space-y-2.5">
                      {currentCard.options.map((opt) => {
                        const selected = sbaqPick === opt.letter;
                        const isRight = opt.letter === currentCard.correctLetter;
                        let style =
                          'bg-white/95 dark:bg-[#122138] border-[#D7E3F4] dark:border-[#26416B] hover:border-[#4F86E8] dark:hover:border-[#82B8FF]';
                        if (!revealed && selected) {
                          style =
                            'bg-[#EEF6FF] dark:bg-[#132847] border-[#4F86E8] dark:border-[#82B8FF]';
                        } else if (revealed && isRight) {
                          style =
                            'bg-[#EEF8F1] dark:bg-[#112C24] border-[#266042] dark:border-[#8BE2B6]';
                        } else if (revealed && selected && !isRight) {
                          style =
                            'bg-[#FFF2F6] dark:bg-[#2D1826] border-[#9C365C] dark:border-[#F9ADC7]';
                        }

                        return (
                          <button
                            key={opt.letter}
                            type="button"
                            disabled={revealed}
                            onClick={() => setSbaqPick(opt.letter)}
                            className={`w-full text-left rounded-2xl p-4 border transition-colors cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="font-mono text-xs font-bold w-6 h-6 rounded-lg bg-[#EAF3FE] dark:bg-[#172A46] text-[#13294B] dark:text-[#EDF4FF] border border-[#C7DDF6] dark:border-[#32548A] inline-flex items-center justify-center shrink-0 mt-0.5">
                                {opt.letter}
                              </span>
                              <div className="space-y-1.5 flex-1">
                                <span className="block text-sm font-medium text-[#13294B] dark:text-[#EDF4FF]">
                                  {opt.text}
                                </span>
                                {revealed && (
                                  <span className="block text-xs text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
                                    {opt.rationale}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {revealed && (
                      <div className="rounded-2xl mc-pill-sage border p-4 space-y-1">
                        <div className="text-xs font-bold inline-flex items-center gap-1.5">
                          <Lightbulb className="w-4 h-4" />
                          Clinical Pearl
                        </div>
                        <p className="text-sm text-[#13294B] dark:text-[#EDF4FF] leading-relaxed">
                          {currentCard.clinicalPearl}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 3: SEQ / SAQ — Strict Mark-by-Mark Rubric Grading */}
                {currentCard.format === 'SEQ' && seqEval && (
                  <div className="space-y-4">
                    <p className="text-sm text-[#13294B] dark:text-[#EDF4FF] leading-relaxed">
                      {currentCard.prompt}
                    </p>

                    <div>
                      <label
                        htmlFor="seq-answer-box"
                        className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1.5"
                      >
                        Your structured written response (1 mark per rubric point)
                      </label>
                      <textarea
                        id="seq-answer-box"
                        rows={4}
                        value={seqText}
                        onChange={(e) => setSeqText(e.target.value)}
                        placeholder="Write bullet points targeting each mark allocation..."
                        className="w-full p-4 rounded-2xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#5C799B] dark:placeholder:text-[#96B2D6] focus:outline-none focus:ring-2 focus:ring-[#4F86E8]/40"
                      />
                    </div>

                    {/* Mark-by-Mark Examiner Rubric */}
                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D2E4F8] dark:border-[#26416B]">
                        <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
                          {revealed ? 'Mark-by-Mark Examiner Breakdown' : 'Live Rubric Point Tracker'}
                        </span>
                        <div className="flex items-center gap-2 text-xs font-mono font-semibold tabular-nums">
                          <span className="text-[#266042] dark:text-[#8BE2B6]">
                            {seqEval.earnedMarks}/{seqEval.totalMarks} marks earned
                          </span>
                          {revealed && seqEval.missedIds.length > 0 && (
                            <span className="text-[#9C365C] dark:text-[#F9ADC7]">
                              · {seqEval.missedIds.length} missed
                            </span>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-2.5">
                        {seqEval.points.map((pt, ptIdx) => (
                          <li
                            key={pt.id}
                            className={`rounded-xl p-3 border transition-colors ${
                              revealed
                                ? pt.matched
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                : 'bg-white/95 dark:bg-[#122138] border-[#D7E3F4] dark:border-[#26416B]'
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
                                        : 'border border-[#BED9F7] dark:border-[#32548A] text-[#5C799B] dark:text-[#96B2D6]'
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
                                        ? 'text-[#13294B] dark:text-[#EDF4FF]'
                                        : 'text-[#5C799B] dark:text-[#96B2D6]'
                                    }`}
                                  >
                                    {revealed || pt.matched
                                      ? pt.label
                                      : `Mark point ${ptIdx + 1} — hidden until keyword hit or reveal`}
                                  </span>
                                  {revealed && (
                                    <span className="block text-[11px] text-[#3C587A] dark:text-[#C2D6F2]">
                                      {pt.matched
                                        ? pt.matchedKeyword
                                          ? `Matched keyword: “${pt.matchedKeyword}”`
                                          : 'Marked earned via self-check'
                                        : `Missed point · Expected terms: ${pt.expectedKeywords.slice(0, 3).join(', ')}`}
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
                                        : 'text-[#5C799B] dark:text-[#96B2D6]'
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
                                    onClick={() =>
                                      setSeqOverrides((prev) => ({
                                        ...prev,
                                        [pt.id]: !pt.matched,
                                      }))
                                    }
                                    className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#82B8FF] hover:underline cursor-pointer whitespace-nowrap"
                                  >
                                    {pt.matched ? 'Undo mark' : 'Award mark'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* FORMAT 4: OSPE — Current V2 Layout + Mark-by-Mark Sub-Questions */}
                {currentCard.format === 'OSPE' && ospeEval && (
                  <div className="space-y-5">
                    <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
                      {currentCard.stationPrompt}
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                      <OspeDiagram
                        diagramType={currentCard.diagramType}
                        pins={currentCard.pins}
                        selectedPinId={selectedPinId}
                        revealed={revealed}
                        onSelectPin={(id) => setSelectedPinId(id)}
                      />

                      {/* Lab Panel Table with High/Low Flags */}
                      <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-[#D2E4F8] dark:border-[#26416B] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                          {currentCard.labPanelTitle}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-[#D2E4F8] dark:border-[#26416B] text-[#4C688C] dark:text-[#96B2D6]">
                                <th className="px-3.5 py-2 font-medium">Test</th>
                                <th className="px-3 py-2 font-medium text-right">Result</th>
                                <th className="px-3 py-2 font-medium">Ref</th>
                                <th className="px-3.5 py-2 font-medium text-right">Flag</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#DCEBFF] dark:divide-[#26416B]">
                              {currentCard.labRows.map((row) => (
                                <tr key={row.parameter}>
                                  <td className="px-3.5 py-2.5 font-medium text-[#13294B] dark:text-[#EDF4FF]">
                                    {row.parameter}
                                  </td>
                                  <td className="px-3 py-2.5 font-mono text-right font-semibold text-[#13294B] dark:text-[#EDF4FF] tabular-nums whitespace-nowrap">
                                    {row.value}
                                  </td>
                                  <td className="px-3 py-2.5 font-mono text-[#5C799B] dark:text-[#96B2D6] tabular-nums whitespace-nowrap">
                                    {row.reference}
                                  </td>
                                  <td className="px-3.5 py-2.5 text-right font-semibold whitespace-nowrap">
                                    {row.flag === 'High' && (
                                      <span className="text-[#9C365C] dark:text-[#F9ADC7]">
                                        ▲ High
                                      </span>
                                    )}
                                    {row.flag === 'Low' && (
                                      <span className="text-[#1D4ED8] dark:text-[#8CC2FF]">
                                        ▼ Low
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
                    </div>

                    {/* OSPE Sub-Questions Scored Mark-by-Mark */}
                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D2E4F8] dark:border-[#26416B]">
                        <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
                          OSPE Station Questions (Mark-by-Mark)
                        </span>
                        <div className="flex items-center gap-2 text-xs font-mono font-semibold tabular-nums">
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

                      <div className="space-y-3">
                        {ospeEval.items.map((item) => (
                          <div
                            key={item.id}
                            className={`rounded-xl p-3.5 border space-y-2 transition-colors ${
                              revealed
                                ? item.matched
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                                : 'bg-white/95 dark:bg-[#122138] border-[#D7E3F4] dark:border-[#26416B]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <label
                                htmlFor={`ospe-q-${item.id}`}
                                className="text-xs sm:text-sm font-medium text-[#13294B] dark:text-[#EDF4FF] leading-snug"
                              >
                                <span className="font-mono font-bold text-[#1D4ED8] dark:text-[#82B8FF] mr-1.5">
                                  {item.label}
                                </span>{' '}
                                {item.prompt}
                              </label>
                              <span
                                className={`font-mono text-xs font-bold tabular-nums shrink-0 whitespace-nowrap ${
                                  revealed
                                    ? item.matched
                                      ? 'text-[#266042] dark:text-[#8BE2B6]'
                                      : 'text-[#9C365C] dark:text-[#F9ADC7]'
                                    : 'text-[#5C799B] dark:text-[#96B2D6]'
                                }`}
                              >
                                {revealed
                                  ? item.matched
                                    ? `+${item.earned}/${item.marks} Earned`
                                    : `0/${item.marks} Missed`
                                  : `[${item.marks} mark]`}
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
                              className="w-full h-10 px-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#5C799B] dark:placeholder:text-[#96B2D6] disabled:opacity-80"
                            />

                            {revealed && (
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                                <span className="text-[#3C587A] dark:text-[#C2D6F2]">
                                  <strong className="text-[#13294B] dark:text-[#EDF4FF]">
                                    Marking Key:
                                  </strong>{' '}
                                  {item.expectedAnswer}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOspeOverrides((prev) => ({
                                      ...prev,
                                      [item.id]: !item.matched,
                                    }))
                                  }
                                  className="text-[11px] font-semibold text-[#1D4ED8] dark:text-[#82B8FF] hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  {item.matched ? 'Undo mark' : 'Award mark'}
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {revealed && (
                      <div className="rounded-2xl mc-pill-sage border p-4 space-y-2">
                        <div className="text-xs font-bold">
                          Pinned Landmark Reference
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {currentCard.pins.map((p) => (
                            <div
                              key={p.id}
                              className="rounded-xl bg-white/85 dark:bg-[#122138]/90 border border-[#BDDDC8]/70 dark:border-[#276650]/70 px-3 py-2 text-xs"
                            >
                              <span className="font-mono font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                                Pin {p.id}:
                              </span>{' '}
                              <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                                {p.structure}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 5: CLASH DECK */}
                {currentCard.format === 'CLASH' && (
                  <div className="space-y-5">
                    {/* Side-by-Side Comparison Table */}
                    <div className="rounded-2xl border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#EAF3FE] dark:bg-[#172A46] border-b border-[#C7DDF6] dark:border-[#32548A]">
                            <th className="px-4 py-2.5 font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                              Feature
                            </th>
                            <th className="px-4 py-2.5 font-bold text-[#1D4ED8] dark:text-[#8CC2FF]">
                              {currentCard.leftTitle}
                            </th>
                            <th className="px-4 py-2.5 font-bold text-[#266042] dark:text-[#8BE2B6]">
                              {currentCard.rightTitle}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#DCEBFF] dark:divide-[#26416B]">
                          {currentCard.comparisonRows.map((row) => (
                            <tr key={row.feature} className="bg-white/95 dark:bg-[#122138]">
                              <td className="px-4 py-2.5 font-medium text-[#3C587A] dark:text-[#C2D6F2]">
                                {row.feature}
                              </td>
                              <td className="px-4 py-2.5 text-[#13294B] dark:text-[#EDF4FF]">
                                {row.left}
                              </td>
                              <td className="px-4 py-2.5 text-[#13294B] dark:text-[#EDF4FF]">
                                {row.right}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Rapid-Fire Clue Matcher */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                        Rapid-Fire Clue Matcher — assign each clue to the right side:
                      </p>
                      {currentCard.clues.map((clue) => {
                        const pick = clashAnswers[clue.id];
                        const isCorrect = pick === clue.answer;
                        return (
                          <div
                            key={clue.id}
                            className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-3.5 space-y-2.5"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                              <span className="text-sm text-[#13294B] dark:text-[#EDF4FF]">
                                “{clue.clue}”
                              </span>
                              <div className="inline-flex gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={revealed}
                                  onClick={() =>
                                    setClashAnswers((p) => ({ ...p, [clue.id]: 'left' }))
                                  }
                                  className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                                    pick === 'left'
                                      ? 'bg-[#4F86E8] text-white border-[#4F86E8]'
                                      : 'bg-white dark:bg-[#122138] text-[#13294B] dark:text-[#C2D6F2] border-[#C7DDF6] dark:border-[#32548A]'
                                  }`}
                                >
                                  {currentCard.leftTitle}
                                </button>
                                <button
                                  type="button"
                                  disabled={revealed}
                                  onClick={() =>
                                    setClashAnswers((p) => ({ ...p, [clue.id]: 'right' }))
                                  }
                                  className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                                    pick === 'right'
                                      ? 'bg-[#266042] text-white border-[#266042] dark:bg-[#276650] dark:text-[#EDF4FF] dark:border-[#8BE2B6]'
                                      : 'bg-white dark:bg-[#122138] text-[#13294B] dark:text-[#C2D6F2] border-[#C7DDF6] dark:border-[#32548A]'
                                  }`}
                                >
                                  {currentCard.rightTitle}
                                </button>
                              </div>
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
                                {clue.answer === 'left'
                                  ? currentCard.leftTitle
                                  : currentCard.rightTitle}
                                . {clue.explanation}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {revealed && (
                      <div className="rounded-2xl mc-pill-lavender border px-4 py-3 text-xs">
                        <strong>Memory Hook:</strong>{' '}
                        <span className="text-[#13294B] dark:text-[#EDF4FF]">
                          {currentCard.summaryTip}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* FORMAT 6: FLASHCARD (Flip & Cloze) */}
                {currentCard.format === 'FLASHCARD' && (
                  <div className="space-y-4">
                    <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
                      {currentCard.frontPrompt}
                    </p>

                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-6 text-base sm:text-lg leading-relaxed text-[#13294B] dark:text-[#EDF4FF]">
                      {parseClozeSegments(currentCard.clozeTemplate).map((seg, sIdx) =>
                        seg.type === 'cloze' ? (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => {
                              setClozeRevealed(true);
                              setRevealed(true);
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

                    {revealed && (
                      <div className="rounded-2xl mc-pill-lavender border p-4 text-sm">
                        <span className="block text-xs font-bold mb-1">
                          Recall Note
                        </span>
                        <span className="text-[#13294B] dark:text-[#EDF4FF]">
                          {currentCard.backExplanation}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Primary Reveal Trigger */}
                {!revealed && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setRevealed(true);
                        if (currentCard.format === 'FLASHCARD') {
                          setClozeRevealed(true);
                        }
                      }}
                      className="mc-btn-primary w-full min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
              </article>

              {/* Post-Reveal Bottom Action Bar */}
              {revealed && (
                <section
                  aria-label="Recall rating and reflection"
                  className="mc-card rounded-3xl p-5 space-y-4"
                >
                  {/* Confidence Rating */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                      Confidence Rating
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(
                        [
                          {
                            level: 'Blanked' as const,
                            hint: 'Re-queue soon',
                            active: 'mc-pill-blush ring-1 ring-[#9C365C]/25 dark:ring-[#F9ADC7]/30',
                          },
                          {
                            level: 'Shaky' as const,
                            hint: 'Review tomorrow',
                            active: 'mc-pill-peach ring-1 ring-[#8C521B]/25 dark:ring-[#F8C982]/30',
                          },
                          {
                            level: 'Solid' as const,
                            hint: 'Extend interval',
                            active: 'mc-pill-sage ring-1 ring-[#266042]/25 dark:ring-[#8BE2B6]/30',
                          },
                        ]
                      ).map((btn) => {
                        const isChosen = confidence === btn.level;
                        return (
                          <button
                            key={btn.level}
                            type="button"
                            aria-pressed={isChosen}
                            onClick={() => setConfidence(btn.level)}
                            className={`min-h-[54px] px-3 py-2 rounded-2xl border text-center transition-colors cursor-pointer ${
                              isChosen
                                ? btn.active
                                : 'bg-[#F6FAFF] dark:bg-[#172A46] border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] hover:border-[#4F86E8]'
                            }`}
                          >
                            <span className="block text-sm font-bold">{btn.level}</span>
                            <span className="block text-[11px] opacity-80">{btn.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Error Tag Pills */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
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
                                ? 'bg-[#4F86E8] text-white border-[#4F86E8]'
                                : 'bg-[#F6FAFF] text-[#3C587A] border-[#C7DDF6] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A] dark:hover:text-[#EDF4FF]'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Collapsible Personal Mnemonic Box */}
                  <div className="border-t border-[#D2E4F8] dark:border-[#26416B] pt-3">
                    <button
                      type="button"
                      aria-expanded={mnemonicOpen}
                      onClick={() => setMnemonicOpen((o) => !o)}
                      className="min-h-[38px] text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <StickyNote className="w-4 h-4 text-[#4F86E8] dark:text-[#82B8FF]" />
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
                          className="flex-1 h-10 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#5C799B] dark:placeholder:text-[#96B2D6]"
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
                  <div className="flex items-center justify-end pt-1">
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
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
