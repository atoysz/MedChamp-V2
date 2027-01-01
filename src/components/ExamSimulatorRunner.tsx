import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Flag,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import type {
  ActiveSession,
  ConfidenceLevel,
  ErrorTag,
  StudyCard,
} from '../types/medchamp';
import { playStationBell, playWarningChime } from '../utils/examAudio';
import {
  calculateMtfScore,
  evaluateClashClues,
  evaluateOspeSubQuestions,
  evaluateSeqRubric,
  parseClozeSegments,
  type MtfChoice,
} from '../utils/studyLogic';
import { parseSeqStatedMarks } from '../utils/seqGrader';
import OspeDiagram from './OspeDiagram';
import { OSPE_DIAGRAM_TITLES } from './ospeSvgs';

interface ExamSimulatorRunnerProps {
  session: ActiveSession;
  flaggedCardIds: string[];
  onRecordAttempt: (payload: {
    card: StudyCard;
    confidence: ConfidenceLevel;
    errorTags: ErrorTag[];
    scoreRatio: number;
  }) => void;
  onToggleFlag: (cardId: string) => void;
  onClose: () => void;
}

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function ExamSimulatorRunner({
  session,
  flaggedCardIds,
  onRecordAttempt,
  onToggleFlag,
  onClose,
}: ExamSimulatorRunnerProps) {
  const isOspeCircuit = session.mode === 'ospe-sim';
  const cards = session.cards;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Prevent background page scrolling while simulator overlay is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);
  const [audioEnabled, setAudioEnabled] = useState(
    session.audioBell !== undefined ? session.audioBell : true
  );
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<
    'all' | 'missed' | 'flagged'
  >('all');

  // Per-card answer stores (keyed by cardId so students can jump freely)
  const [mtfAnswersByCard, setMtfAnswersByCard] = useState<
    Record<string, Record<string, MtfChoice>>
  >({});
  const [sbaqPickByCard, setSbaqPickByCard] = useState<Record<string, string>>(
    {}
  );
  const [seqTextByCard, setSeqTextByCard] = useState<Record<string, string>>(
    {}
  );
  const [seqOverridesByCard, setSeqOverridesByCard] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [ospeAnswersByCard, setOspeAnswersByCard] = useState<
    Record<string, Record<string, string>>
  >({});
  const [ospeOverridesByCard, setOspeOverridesByCard] = useState<
    Record<string, Record<string, boolean>>
  >({});
  const [selectedPinByCard, setSelectedPinByCard] = useState<
    Record<string, string | null>
  >({});
  const [clashAnswersByCard, setClashAnswersByCard] = useState<
    Record<string, Record<string, string>>
  >({});
  const [flashAckByCard, setFlashAckByCard] = useState<Record<string, boolean>>(
    {}
  );

  // Per-item timing in seconds
  const [itemSeconds, setItemSeconds] = useState<Record<string, number>>({});

  // Countdown state
  const stationDurationSec = Math.max(
    60,
    (session.minutesPerStation ?? 3) * 60
  );
  const totalPaperDurationSec = Math.max(
    60,
    (session.totalMinutes ?? 20) * 60
  );
  const [secondsLeft, setSecondsLeft] = useState(
    isOspeCircuit ? stationDurationSec : totalPaperDurationSec
  );
  const [stationLocked, setStationLocked] = useState(false);
  const [bellBanner, setBellBanner] = useState(false);
  const [warningBanner, setWarningBanner] = useState(false);

  const recordedRef = useRef(false);
  const currentCard = cards[index];

  // Reset per-station clock when advancing in OSPE Bell Circuit
  useEffect(() => {
    if (!isOspeCircuit || submitted) return;
    setSecondsLeft(stationDurationSec);
    setStationLocked(false);
    setBellBanner(false);
    setWarningBanner(false);
  }, [index, isOspeCircuit, stationDurationSec, submitted]);

  // Countdown + Per-Item Timing
  useEffect(() => {
    if (submitted || paused || !currentCard) return;
    const id = window.setInterval(() => {
      if (!stationLocked) {
        setItemSeconds((prev) => ({
          ...prev,
          [currentCard.id]: (prev[currentCard.id] ?? 0) + 1,
        }));
      }

      setSecondsLeft((prev) => {
        if (prev <= 0) return 0;
        const next = prev - 1;
        const warnAt = isOspeCircuit ? 30 : 60;
        if (next === warnAt) {
          setWarningBanner(true);
          if (audioEnabled) playWarningChime();
        }
        if (next === 0) {
          setBellBanner(true);
          if (audioEnabled) playStationBell();
          if (isOspeCircuit) {
            setStationLocked(true);
          } else {
            // Mock Paper time expired -> auto-submit
            setSubmitted(true);
          }
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [
    submitted,
    paused,
    currentCard,
    isOspeCircuit,
    audioEnabled,
    stationLocked,
  ]);

  const evaluateCard = (
    card: StudyCard
  ): { ratio: number; earned: number; total: number; answered: boolean } => {
    if (card.format === 'MTF') {
      const ans = mtfAnswersByCard[card.id] ?? {};
      const res = calculateMtfScore(
        card.statements,
        ans,
        session.mtfNegativeMarking
      );
      return {
        ratio: res.ratio,
        earned: res.netScore,
        total: res.maxScore,
        answered: res.abstained < card.statements.length,
      };
    }
    if (card.format === 'SBAQ') {
      const pick = sbaqPickByCard[card.id] ?? null;
      const hit = pick === card.correctLetter ? 1 : 0;
      return { ratio: hit, earned: hit, total: 1, answered: Boolean(pick) };
    }
    if (card.format === 'SEQ') {
      const txt = seqTextByCard[card.id] ?? '';
      const ov = seqOverridesByCard[card.id] ?? {};
      const res = evaluateSeqRubric(
        txt,
        card.rubric,
        ov,
        parseSeqStatedMarks(card.prompt)
      );
      return {
        ratio: res.ratio,
        earned: res.earnedMarks,
        total: res.totalMarks,
        answered: txt.trim().length > 0,
      };
    }
    if (card.format === 'OSPE') {
      const ans = ospeAnswersByCard[card.id] ?? {};
      const ov = ospeOverridesByCard[card.id] ?? {};
      const res = evaluateOspeSubQuestions(card.subQuestions ?? [], ans, ov);
      const anyTyped = Object.values(ans).some((v) => v.trim().length > 0);
      return {
        ratio: res.ratio,
        earned: res.earnedMarks,
        total: res.totalMarks,
        answered: anyTyped,
      };
    }
    if (card.format === 'CLASH') {
      const ans = clashAnswersByCard[card.id] ?? {};
      const res = evaluateClashClues(card.clues, ans);
      return {
        ratio: res.ratio,
        earned: res.correct,
        total: res.total,
        answered: Object.keys(ans).length > 0,
      };
    }
    const ack = Boolean(flashAckByCard[card.id]);
    return { ratio: ack ? 1 : 0, earned: ack ? 1 : 0, total: 1, answered: ack };
  };

  // Record attempts once when submitted
  useEffect(() => {
    if (!submitted || recordedRef.current) return;
    recordedRef.current = true;
    for (const card of cards) {
      const ev = evaluateCard(card);
      const conf: ConfidenceLevel =
        ev.ratio >= 0.75 ? 'Solid' : ev.ratio >= 0.4 ? 'Shaky' : 'Blanked';
      onRecordAttempt({
        card,
        confidence: conf,
        errorTags: [],
        scoreRatio: ev.ratio,
      });
    }
  }, [submitted]); // eslint-disable-line react-hooks/exhaustive-deps

  const cardEvaluations = useMemo(
    () => cards.map((c) => ({ card: c, ...evaluateCard(c) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      cards,
      mtfAnswersByCard,
      sbaqPickByCard,
      seqTextByCard,
      seqOverridesByCard,
      ospeAnswersByCard,
      ospeOverridesByCard,
      clashAnswersByCard,
      flashAckByCard,
      session.mtfNegativeMarking,
    ]
  );

  const answeredCount = cardEvaluations.filter((e) => e.answered).length;
  const unansweredCount = cards.length - answeredCount;
  const flaggedInPaperCount = cards.filter((c) =>
    flaggedCardIds.includes(c.id)
  ).length;

  const avgPercent =
    cardEvaluations.length > 0
      ? Math.round(
          (cardEvaluations.reduce((s, e) => s + e.ratio, 0) /
            cardEvaluations.length) *
            100
        )
      : 0;
  const passMark = session.passMarkPercent ?? 60;
  const passed = avgPercent >= passMark;

  const totalElapsedSec = Object.values(itemSeconds).reduce((a, b) => a + b, 0);
  const avgSecPerItem =
    cards.length > 0 ? Math.round(totalElapsedSec / cards.length) : 0;
  const slowestEntry = cardEvaluations.reduce<{
    title: string;
    sec: number;
  } | null>((best, e) => {
    const sec = itemSeconds[e.card.id] ?? 0;
    if (!best || sec > best.sec) return { title: e.card.title, sec };
    return best;
  }, null);

  const filteredReview = cardEvaluations.filter((e) => {
    if (reviewFilter === 'missed') return e.ratio < 0.99;
    if (reviewFilter === 'flagged') return flaggedCardIds.includes(e.card.id);
    return true;
  });

  if (!currentCard && !submitted) return null;

  return (
    <div
      className="fixed inset-0 z-50 mc-page-bg flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Exam Simulator"
    >
      {/* Top Simulator Header */}
      <header className="shrink-0 mc-nav-surface border-b px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (submitted) onClose();
              else setConfirmExitOpen(true);
            }}
            aria-label="Exit Exam Simulator"
            className="min-h-[40px] min-w-[40px] -ml-1 rounded-xl flex items-center justify-center text-[#3C587A] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF] truncate">
              {session.title}
            </p>
            {!submitted && currentCard && (
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] truncate tabular-nums">
                {isOspeCircuit ? 'Station' : 'Question'} {index + 1} of{' '}
                {cards.length} · {currentCard.module} · {currentCard.format} ·{' '}
                {formatClock(itemSeconds[currentCard.id] ?? 0)} on item
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!submitted && (
            <>
              <div
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold tabular-nums inline-flex items-center gap-1.5 border ${
                  secondsLeft <= (isOspeCircuit ? 30 : 60)
                    ? 'mc-pill-blush'
                    : 'bg-[#F5FAFF] text-[#13294B] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:border-[#32548A]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatClock(secondsLeft)}</span>
              </div>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume timer' : 'Pause timer'}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                  paused
                    ? 'mc-pill-peach'
                    : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                }`}
              >
                {paused ? (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAudioEnabled((a) => !a)}
                aria-label={audioEnabled ? 'Mute exam bell' : 'Unmute exam bell'}
                className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center border bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A] cursor-pointer"
              >
                {audioEnabled ? (
                  <Bell className="w-4 h-4" />
                ) : (
                  <BellOff className="w-4 h-4 opacity-60" />
                )}
              </button>

              {currentCard && (
                <button
                  type="button"
                  onClick={() => onToggleFlag(currentCard.id)}
                  aria-label="Flag question"
                  className={`min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center border cursor-pointer ${
                    flaggedCardIds.includes(currentCard.id)
                      ? 'mc-pill-blush'
                      : 'bg-[#F5FAFF] text-[#4C688C] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#96B2D6] dark:border-[#32548A]'
                  }`}
                >
                  <Flag
                    className={`w-4 h-4 ${
                      flaggedCardIds.includes(currentCard.id)
                        ? 'fill-current'
                        : ''
                    }`}
                  />
                </button>
              )}

              {!isOspeCircuit && (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="min-h-[36px] px-3.5 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit</span>
                </button>
              )}
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-6">
        <div
          className={`mx-auto ${
            isOspeCircuit || currentCard?.format === 'OSPE'
              ? 'max-w-4xl'
              : 'max-w-3xl'
          }`}
        >
          {submitted ? (
            /* Full Exam Review & Results */
            <div className="space-y-6 pb-12">
              <section className="mc-card rounded-3xl p-6 sm:p-8 text-center space-y-5">
                <div
                  className={`w-14 h-14 rounded-2xl border mx-auto flex items-center justify-center ${
                    passed ? 'mc-pill-sage' : 'mc-pill-blush'
                  }`}
                >
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF]">
                    {isOspeCircuit
                      ? 'OSPE Bell Circuit Complete'
                      : 'Mock Paper Submitted'}
                  </h2>
                  <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
                    Pass Mark: {passMark}% · Outcome:{' '}
                    <strong
                      className={
                        passed
                          ? 'text-[#266042] dark:text-[#8BE2B6]'
                          : 'text-[#9C365C] dark:text-[#F9ADC7]'
                      }
                    >
                      {passed ? 'PASS' : 'NEEDS REVIEW'}
                    </strong>
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                  <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-3.5">
                    <div className="text-2xl font-bold font-mono tabular-nums">
                      {avgPercent}%
                    </div>
                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                      Score ({passed ? 'Pass' : 'Below Pass'})
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-3.5">
                    <div className="text-2xl font-bold font-mono tabular-nums">
                      {formatClock(totalElapsedSec)}
                    </div>
                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                      Total Time
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-3.5">
                    <div className="text-2xl font-bold font-mono tabular-nums">
                      {avgSecPerItem}s
                    </div>
                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                      Avg / Item
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#32548A] p-3.5">
                    <div className="text-sm font-bold truncate">
                      {slowestEntry ? `${slowestEntry.sec}s` : '—'}
                    </div>
                    <div className="text-xs text-[#4C688C] dark:text-[#96B2D6] truncate">
                      Slowest: {slowestEntry?.title ?? '—'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="mc-btn-primary min-h-[44px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
                  >
                    Return to Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      recordedRef.current = false;
                      setSubmitted(false);
                      setIndex(0);
                      setItemSeconds({});
                      setSecondsLeft(
                        isOspeCircuit
                          ? stationDurationSec
                          : totalPaperDurationSec
                      );
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retake
                  </button>
                </div>
              </section>

              {/* Review Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  Full Marking Key &amp; Per-Item Review
                </h3>
                <div className="inline-flex p-1 rounded-xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B]">
                  {(
                    [
                      { id: 'all', label: `All (${cardEvaluations.length})` },
                      { id: 'missed', label: 'Incorrect / Partial' },
                      { id: 'flagged', label: `Flagged (${flaggedInPaperCount})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setReviewFilter(f.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        reviewFilter === f.id
                          ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF]'
                          : 'text-[#4C688C] dark:text-[#96B2D6]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Item-by-Item Full Review */}
              <div className="space-y-4">
                {filteredReview.map(({ card, ratio, earned, total }, idx) => (
                  <article
                    key={card.id}
                    className="mc-card rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D2E4F8] dark:border-[#26416B]">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                          #{idx + 1} · {card.format}
                        </span>
                        <span className="text-[#4C688C] dark:text-[#96B2D6] tabular-nums">
                          {formatClock(itemSeconds[card.id] ?? 0)} spent
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                          ratio >= 0.75
                            ? 'mc-pill-sage'
                            : ratio >= 0.4
                              ? 'mc-pill-peach'
                              : 'mc-pill-blush'
                        }`}
                      >
                        {earned}/{total} ({Math.round(ratio * 100)}%)
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-[#13294B] dark:text-[#EDF4FF]">
                      {card.title}
                    </h4>

                    {card.format === 'MTF' && (
                      <div className="space-y-1.5 text-xs">
                        {card.statements.map((s, sIdx) => {
                          const pick =
                            (mtfAnswersByCard[card.id] ?? {})[s.id] ?? 'abstain';
                          const ok =
                            pick !== 'abstain' &&
                            (pick === 'true') === s.isTrue;
                          return (
                            <div
                              key={s.id}
                              className={`p-2.5 rounded-xl border ${
                                ok
                                  ? 'bg-[#EEF8F1] border-[#BDDDC8] dark:bg-[#112C24] dark:border-[#276650]'
                                  : 'bg-[#FFF2F6] border-[#F4C6D7] dark:bg-[#2D1826] dark:border-[#6F3551]'
                              }`}
                            >
                              <p className="font-medium">
                                {s.label ?? String.fromCharCode(65 + sIdx)}.{' '}
                                {s.text}
                              </p>
                              <p className="text-[11px] opacity-85 mt-1">
                                Your pick: <strong className="uppercase">{pick}</strong> · Key:{' '}
                                <strong>{s.isTrue ? 'TRUE' : 'FALSE'}</strong> — {s.rationale}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {card.format === 'SBAQ' && (
                      <div className="space-y-1.5 text-xs">
                        <p className="text-[#3C587A] dark:text-[#C2D6F2]">
                          Your pick:{' '}
                          <strong>{sbaqPickByCard[card.id] ?? 'None'}</strong> ·
                          Correct: <strong>{card.correctLetter}</strong>
                        </p>
                        {card.options.map((o) => (
                          <div
                            key={o.letter}
                            className={`p-2 rounded-lg border ${
                              o.letter === card.correctLetter
                                ? 'mc-pill-sage'
                                : o.letter === sbaqPickByCard[card.id]
                                  ? 'mc-pill-blush'
                                  : 'bg-[#F6FAFF] dark:bg-[#172A46] border-[#D2E4F8] dark:border-[#26416B]'
                            }`}
                          >
                            <strong>{o.letter}.</strong> {o.text} — {o.rationale}
                          </div>
                        ))}
                        <div className="p-2.5 rounded-xl mc-pill-sky inline-flex items-start gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{card.clinicalPearl}</span>
                        </div>
                      </div>
                    )}

                    {card.format === 'SEQ' && (
                      <div className="space-y-2 text-xs">
                        <p className="text-[#3C587A] dark:text-[#C2D6F2]">
                          Your answer: {seqTextByCard[card.id] || 'No answer entered'}
                        </p>
                        <div className="p-2.5 rounded-xl mc-pill-sky">
                          <strong>Model Answer:</strong> {card.modelAnswer}
                        </div>
                        {evaluateSeqRubric(
                          seqTextByCard[card.id] ?? '',
                          card.rubric,
                          seqOverridesByCard[card.id] ?? {},
                          parseSeqStatedMarks(card.prompt)
                        ).points.map((pt) => (
                          <div
                            key={pt.id}
                            className={`p-2 rounded-lg border flex items-center justify-between gap-2 ${
                              pt.matched ? 'mc-pill-sage' : 'mc-pill-blush'
                            }`}
                          >
                            <span>
                              {pt.label} ({pt.earned}/{pt.marks})
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSeqOverridesByCard((prev) => ({
                                  ...prev,
                                  [card.id]: {
                                    ...(prev[card.id] ?? {}),
                                    [pt.id]: !pt.matched,
                                  },
                                }))
                              }
                              className="underline font-semibold cursor-pointer shrink-0"
                            >
                              {pt.matched ? 'Undo' : 'Award'}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {card.format === 'OSPE' && (
                      <div className="space-y-2 text-xs">
                        {evaluateOspeSubQuestions(
                          card.subQuestions ?? [],
                          ospeAnswersByCard[card.id] ?? {},
                          ospeOverridesByCard[card.id] ?? {}
                        ).items.map((item) => (
                          <div
                            key={item.id}
                            className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                              item.matched ? 'mc-pill-sage' : 'mc-pill-blush'
                            }`}
                          >
                            <div>
                              <strong>{item.label}</strong> {item.prompt} ·{' '}
                              <span>Key: {item.expectedAnswer}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setOspeOverridesByCard((prev) => ({
                                  ...prev,
                                  [card.id]: {
                                    ...(prev[card.id] ?? {}),
                                    [item.id]: !item.matched,
                                  },
                                }))
                              }
                              className="underline font-semibold cursor-pointer shrink-0"
                            >
                              {item.matched ? 'Undo' : 'Award'}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ) : paused ? (
            /* Paused Shield */
            <div className="mc-card rounded-3xl p-10 text-center space-y-4 my-10">
              <Pause className="w-10 h-10 mx-auto text-[#4F86E8]" />
              <h2 className="text-xl font-bold text-[#13294B] dark:text-[#EDF4FF]">
                Exam Timer Paused
              </h2>
              <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
                Questions are shielded while paused. Resume when ready to continue.
              </p>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="mc-btn-primary min-h-[44px] px-6 py-2.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Resume Exam
              </button>
            </div>
          ) : (
            /* Active Exam View */
            <div className="space-y-4 pb-12">
              {warningBanner && !bellBanner && (
                <div className="rounded-2xl mc-pill-peach px-4 py-2.5 text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    {isOspeCircuit
                      ? '30 seconds remaining at this station — finalize your marks.'
                      : '1 minute remaining on mock paper.'}
                  </span>
                </div>
              )}

              {bellBanner && (
                <div className="rounded-2xl mc-pill-blush px-4 py-3 text-xs font-semibold flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Station bell rung — inputs locked. Rotate to the next station!
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (index + 1 < cards.length) setIndex((i) => i + 1);
                      else setSubmitted(true);
                    }}
                    className="px-3.5 py-1.5 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
                  >
                    {index + 1 < cards.length
                      ? 'Rotate to Next Station'
                      : 'Finish Circuit & View Score'}
                  </button>
                </div>
              )}

              {/* Mock Paper Question Navigator Strip */}
              {!isOspeCircuit && cards.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {cardEvaluations.map((ev, qIdx) => {
                    const isCurr = qIdx === index;
                    const isFlag = flaggedCardIds.includes(ev.card.id);
                    return (
                      <button
                        key={ev.card.id}
                        type="button"
                        onClick={() => setIndex(qIdx)}
                        className={`w-8 h-8 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                          isCurr
                            ? 'mc-btn-primary border-transparent'
                            : isFlag
                              ? 'mc-pill-blush'
                              : ev.answered
                                ? 'mc-pill-sage'
                                : 'bg-white dark:bg-[#122138] border-[#C7DDF6] dark:border-[#32548A] text-[#3C587A] dark:text-[#C2D6F2]'
                        }`}
                      >
                        {qIdx + 1}
                      </button>
                    );
                  })}
                </div>
              )}

              <article className="mc-card rounded-3xl p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D2E4F8] dark:border-[#26416B]">
                  <span className="px-2.5 py-0.5 rounded-md border mc-pill-sky text-xs font-semibold">
                    {currentCard.format} · {currentCard.module} ·{' '}
                    {currentCard.discipline}
                  </span>
                  {currentCard.format === 'MTF' && session.mtfNegativeMarking && (
                    <span className="px-2.5 py-0.5 rounded-md border mc-pill-blush text-xs font-semibold">
                      +1 / −0.5 Negative Marking
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  {currentCard.title}
                </h2>

                {/* MTF */}
                {currentCard.format === 'MTF' && (
                  <div className="space-y-3">
                    <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
                      {currentCard.stem}
                    </p>
                    {currentCard.statements.map((stmt, sIdx) => {
                      const choice =
                        (mtfAnswersByCard[currentCard.id] ?? {})[stmt.id] ??
                        'abstain';
                      return (
                        <div
                          key={stmt.id}
                          className="rounded-2xl p-3.5 bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <p className="text-sm text-[#13294B] dark:text-[#EDF4FF]">
                            <span className="font-mono text-xs text-[#5C799B] mr-2">
                              {stmt.label ?? String.fromCharCode(65 + sIdx)}.
                            </span>
                            {stmt.text}
                          </p>
                          <div className="inline-flex shrink-0 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-0.5">
                            {(['true', 'false', 'abstain'] as const).map(
                              (opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setMtfAnswersByCard((prev) => ({
                                      ...prev,
                                      [currentCard.id]: {
                                        ...(prev[currentCard.id] ?? {}),
                                        [stmt.id]: opt,
                                      },
                                    }))
                                  }
                                  className={`min-h-[32px] px-3 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                                    choice === opt
                                      ? 'bg-[#4F86E8] text-white'
                                      : 'text-[#3C587A] dark:text-[#C2D6F2]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* SBAQ */}
                {currentCard.format === 'SBAQ' && (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-4 text-sm">
                      {currentCard.vignette}
                    </div>
                    <p className="text-sm font-semibold">{currentCard.question}</p>
                    <div className="space-y-2">
                      {currentCard.options.map((opt) => {
                        const selected =
                          sbaqPickByCard[currentCard.id] === opt.letter;
                        return (
                          <button
                            key={opt.letter}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setSbaqPickByCard((prev) => ({
                                ...prev,
                                [currentCard.id]: opt.letter,
                              }))
                            }
                            className={`w-full text-left rounded-2xl p-3.5 border flex items-start gap-3 transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#E4F1FF] dark:bg-[#1B3763] border-[#376ED4] dark:border-[#82B8FF] ring-2 ring-[#4F86E8]/30 dark:ring-[#82B8FF]/45 shadow-xs'
                                : 'bg-white dark:bg-[#122138] border-[#D7E3F4] dark:border-[#26416B] hover:border-[#4F86E8] dark:hover:border-[#82B8FF]'
                            }`}
                          >
                            <span
                              className={`font-mono text-xs font-bold w-6 h-6 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? 'bg-[#376ED4] text-white border-[#376ED4] dark:bg-[#82B8FF] dark:text-[#091323] dark:border-[#82B8FF]'
                                  : 'bg-[#EAF3FE] dark:bg-[#172A46] text-[#13294B] dark:text-[#EDF4FF] border-[#C7DDF6] dark:border-[#32548A]'
                              }`}
                            >
                              {opt.letter}
                            </span>
                            <span className="text-sm">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* SEQ */}
                {currentCard.format === 'SEQ' && (
                  <div className="space-y-3">
                    <p className="text-sm whitespace-pre-line">
                      {currentCard.prompt}
                    </p>
                    <textarea
                      rows={5}
                      value={seqTextByCard[currentCard.id] ?? ''}
                      onChange={(e) =>
                        setSeqTextByCard((prev) => ({
                          ...prev,
                          [currentCard.id]: e.target.value,
                        }))
                      }
                      placeholder="Write your structured exam response..."
                      className="w-full p-4 rounded-2xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
                    />
                  </div>
                )}

                {/* OSPE */}
                {currentCard.format === 'OSPE' && (
                  <div className="space-y-4">
                    {Boolean(currentCard.stationPrompt?.trim()) &&
                      currentCard.stationPrompt.trim().toLowerCase() !==
                        (
                          currentCard.stationCaption ||
                          OSPE_DIAGRAM_TITLES[currentCard.diagramType] ||
                          ''
                        )
                          .trim()
                          .toLowerCase() && (
                        <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2]">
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
                        selectedPinId={
                          selectedPinByCard[currentCard.id] ??
                          currentCard.pins[0]?.id ??
                          null
                        }
                        revealed={false}
                        onSelectPin={(pid) =>
                          setSelectedPinByCard((prev) => ({
                            ...prev,
                            [currentCard.id]: pid,
                          }))
                        }
                      />

                      {currentCard.labRows.length > 0 && (
                        <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden">
                          <div className="px-4 py-2.5 border-b border-[#D2E4F8] dark:border-[#26416B] text-xs font-semibold">
                            {currentCard.labPanelTitle ||
                              'Station Investigation Panel'}
                          </div>
                          <table className="w-full text-left text-xs">
                            <tbody className="divide-y divide-[#DCEBFF] dark:divide-[#26416B]">
                              {currentCard.labRows.map((row) => (
                                <tr key={row.parameter}>
                                  <td className="px-3 py-2 font-medium">
                                    {row.parameter}
                                  </td>
                                  <td className="px-3 py-2 font-mono text-right">
                                    {row.value}
                                  </td>
                                  <td className="px-3 py-2 text-right font-semibold">
                                    {row.flag}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {(currentCard.subQuestions ?? []).map((q) => (
                        <div
                          key={q.id}
                          className="rounded-xl p-3 bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] space-y-1.5"
                        >
                          <div className="flex justify-between text-xs font-medium">
                            <span>
                              <strong className="font-mono text-[#1D4ED8] dark:text-[#82B8FF]">
                                {q.label}
                              </strong>{' '}
                              {q.prompt}
                            </span>
                            <span className="font-mono text-[#5C799B]">
                              [{q.marks}M]
                            </span>
                          </div>
                          <input
                            type="text"
                            disabled={stationLocked}
                            value={
                              (ospeAnswersByCard[currentCard.id] ?? {})[q.id] ??
                              ''
                            }
                            onChange={(e) =>
                              setOspeAnswersByCard((prev) => ({
                                ...prev,
                                [currentCard.id]: {
                                  ...(prev[currentCard.id] ?? {}),
                                  [q.id]: e.target.value,
                                },
                              }))
                            }
                            placeholder={
                              stationLocked
                                ? 'Station locked after bell'
                                : 'Type concise answer...'
                            }
                            className="w-full h-9 px-3 rounded-lg text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CLASH */}
                {currentCard.format === 'CLASH' && (
                  <div className="space-y-2.5">
                    {currentCard.clues.map((clue, cIdx) => {
                      const pick = (clashAnswersByCard[currentCard.id] ?? {})[
                        clue.id
                      ];
                      return (
                        <div
                          key={clue.id}
                          className="rounded-xl p-3 bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] space-y-2"
                        >
                          <p className="text-xs font-medium">
                            {cIdx + 1}. {clue.prompt}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {currentCard.rows.map((r) => (
                              <button
                                key={r.entity}
                                type="button"
                                onClick={() =>
                                  setClashAnswersByCard((prev) => ({
                                    ...prev,
                                    [currentCard.id]: {
                                      ...(prev[currentCard.id] ?? {}),
                                      [clue.id]: r.entity,
                                    },
                                  }))
                                }
                                className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                                  pick === r.entity
                                    ? 'bg-[#4F86E8] text-white border-[#4F86E8]'
                                    : 'bg-white dark:bg-[#122138] border-[#C7DDF6] dark:border-[#32548A]'
                                }`}
                              >
                                {r.entity}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* FLASHCARD */}
                {currentCard.format === 'FLASHCARD' && (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] p-5 text-sm">
                      {currentCard.cardStyle === 'cloze' &&
                      currentCard.clozeTemplate
                        ? parseClozeSegments(currentCard.clozeTemplate).map(
                            (seg, i) =>
                              seg.type === 'cloze' ? (
                                <span
                                  key={i}
                                  className="mx-1 px-2 py-0.5 rounded mc-pill-sky font-mono text-xs"
                                >
                                  [ · · · ]
                                </span>
                              ) : (
                                <span key={i}>{seg.content}</span>
                              )
                          )
                        : currentCard.frontPrompt}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFlashAckByCard((prev) => ({
                          ...prev,
                          [currentCard.id]: !prev[currentCard.id],
                        }))
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        flashAckByCard[currentCard.id]
                          ? 'mc-pill-sage'
                          : 'bg-[#F5FAFF] dark:bg-[#172A46] border-[#C7DDF6] dark:border-[#32548A]'
                      }`}
                    >
                      {flashAckByCard[currentCard.id]
                        ? 'Marked Answered'
                        : 'Mark as Recalled'}
                    </button>
                  </div>
                )}

                {/* Navigation Footer */}
                <div className="pt-3 border-t border-[#D2E4F8] dark:border-[#26416B] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={index === 0 || isOspeCircuit}
                    onClick={() => setIndex((i) => Math.max(0, i - 1))}
                    className="min-h-[42px] px-4 rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </button>

                  {index + 1 < cards.length ? (
                    <button
                      type="button"
                      onClick={() => setIndex((i) => i + 1)}
                      className="min-h-[42px] px-5 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isOspeCircuit ? 'Next Station' : 'Next Question'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        isOspeCircuit
                          ? setSubmitted(true)
                          : setConfirmSubmitOpen(true)
                      }
                      className="min-h-[42px] px-5 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {isOspeCircuit ? 'Finish Circuit' : 'Submit Paper'}
                    </button>
                  )}
                </div>
              </article>
            </div>
          )}
        </div>
      </div>

      {/* Early Submit Confirm Modal */}
      {confirmSubmitOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#091323]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Paper Submission"
        >
          <div className="w-full max-w-md rounded-3xl mc-card-elevated p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Submit Mock Paper?
            </h3>
            <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
              You still have <strong>{formatClock(secondsLeft)}</strong>{' '}
              remaining. Review your completion summary before submitting:
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl mc-pill-sage p-2.5">
                <div className="text-lg font-bold font-mono">{answeredCount}</div>
                <div className="text-[11px]">Answered</div>
              </div>
              <div className="rounded-xl mc-pill-peach p-2.5">
                <div className="text-lg font-bold font-mono">{unansweredCount}</div>
                <div className="text-[11px]">Unanswered</div>
              </div>
              <div className="rounded-xl mc-pill-blush p-2.5">
                <div className="text-lg font-bold font-mono">
                  {flaggedInPaperCount}
                </div>
                <div className="text-[11px]">Flagged</div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="min-h-[40px] px-4 rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold cursor-pointer"
              >
                Return to Paper
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  setSubmitted(true);
                }}
                className="min-h-[40px] px-5 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
              >
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirm Modal */}
      {confirmExitOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#091323]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Exit"
        >
          <div className="w-full max-w-sm rounded-3xl mc-card-elevated p-6 space-y-4">
            <h3 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Leave Exam Simulator?
            </h3>
            <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
              Your current timed attempt has not been submitted yet.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="min-h-[38px] px-4 rounded-xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold cursor-pointer"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] px-4 rounded-xl mc-pill-blush text-xs font-semibold cursor-pointer"
              >
                Exit Simulator
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
