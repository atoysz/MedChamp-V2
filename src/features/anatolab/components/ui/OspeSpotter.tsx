import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Crosshair,
  Download,
  Eye,
  HelpCircle,
  MapPin,
  Play,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { ANATOMY_CATALOG, ANATOMY_MAP } from '../../data/anatomyCatalog';
import { BODY_SYSTEM_MAP, BODY_SYSTEMS } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function OspeSpotter() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);

  const setMode = useAnatoLabStore((s) => s.setMode);
  const setOspeConfig = useAnatoLabStore((s) => s.setOspeConfig);
  const startOspeStation = useAnatoLabStore((s) => s.startOspeStation);
  const submitOspeSbaqOption = useAnatoLabStore((s) => s.submitOspeSbaqOption);
  const nextOspeQuestion = useAnatoLabStore((s) => s.nextOspeQuestion);
  const finishOspeStation = useAnatoLabStore((s) => s.finishOspeStation);
  const resetOspeToSetup = useAnatoLabStore((s) => s.resetOspeToSetup);
  const inspectMissedStructure = useAnatoLabStore((s) => s.inspectMissedStructure);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);

  const [showHint, setShowHint] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [exported, setExported] = useState(false);

  // Reset hint visibility when advancing question
  useEffect(() => {
    setShowHint(false);
  }, [ospe.currentIndex, ospe.phase]);

  // 1-second live timer ticker during active OSPE station
  useEffect(() => {
    if (mode !== 'ospe' || ospe.phase !== 'active' || !ospe.startedAtMs) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (ospe.timerEnabled) {
        const elapsed = Math.floor((current - ospe.startedAtMs!) / 1000);
        if (elapsed >= ospe.timerDurationSec) {
          finishOspeStation();
        }
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [
    mode,
    ospe.phase,
    ospe.startedAtMs,
    ospe.timerEnabled,
    ospe.timerDurationSec,
    finishOspeStation,
  ]);

  if (mode !== 'ospe') return null;

  const elapsedSec = ospe.startedAtMs
    ? Math.max(0, Math.floor(((ospe.endedAtMs ?? nowMs) - ospe.startedAtMs) / 1000))
    : 0;
  const remainingSec = Math.max(0, ospe.timerDurationSec - elapsedSec);

  // ==================== PHASE A: SETUP ====================
  if (ospe.phase === 'setup') {
    const availableCount =
      ospe.systemFilter === 'all'
        ? ANATOMY_CATALOG.length
        : ANATOMY_CATALOG.filter((s) => s.system === ospe.systemFilter).length;
    const stationCount = Math.max(1, Math.min(6, availableCount));

    return (
      <aside
        aria-label="3D OSPE Spotter Setup"
        className="pointer-events-none absolute inset-x-3 bottom-20 z-25 flex max-h-[48%] flex-col lg:inset-x-auto lg:top-[76px] lg:right-4 lg:bottom-20 lg:max-h-none lg:w-[388px] xl:w-[412px]"
      >
        <div className="anatolab-glass pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-blue-300/12">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#4F86E8] text-white shadow-xs">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  3D OSPE Spotter
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Interactive MBBS practical exam drill
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMode('explore')}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-slate-200"
            >
              <Compass className="h-3.5 w-3.5" />
              Explore
            </button>
          </div>

          <div className="anatolab-scroll flex-1 space-y-4 overflow-y-auto p-4">
            {/* Drill Mode Selection */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                1. Choose Drill Mode
              </div>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setOspeConfig({ drillMode: 'find-3d' })}
                  className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                    ospe.drillMode === 'find-3d'
                      ? 'border-[#4F86E8] bg-[#4F86E8]/10 ring-1 ring-[#4F86E8]/30 dark:bg-[#4F86E8]/18'
                      : 'border-slate-200/90 bg-white/75 hover:border-[#4F86E8]/40 dark:border-blue-300/15 dark:bg-[#0D1D37]/75'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      ospe.drillMode === 'find-3d'
                        ? 'bg-[#4F86E8] text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300'
                    }`}
                  >
                    <Crosshair className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Find It in 3D
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Read a blood supply, function, or lesion clue, then orbit/X-Ray the 3D model
                      and click the exact structure.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setOspeConfig({ drillMode: 'pinned-sbaq' })}
                  className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                    ospe.drillMode === 'pinned-sbaq'
                      ? 'border-[#4F86E8] bg-[#4F86E8]/10 ring-1 ring-[#4F86E8]/30 dark:bg-[#4F86E8]/18'
                      : 'border-slate-200/90 bg-white/75 hover:border-[#4F86E8]/40 dark:border-blue-300/15 dark:bg-[#0D1D37]/75'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      ospe.drillMode === 'pinned-sbaq'
                        ? 'bg-[#4F86E8] text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-300'
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      Pinned Spotter (SBAQ)
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      Camera flies to a numbered 3D pin (auto X-Ray for deep structures) with a
                      4-option MBBS clinical question.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* System Filter */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                2. System Scope
              </div>
              <button
                type="button"
                onClick={() => setOspeConfig({ systemFilter: 'all' })}
                className={`w-full rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  ospe.systemFilter === 'all'
                    ? 'bg-[#4F86E8] text-white shadow-xs'
                    : 'border border-slate-200/80 bg-white/75 text-slate-700 hover:border-[#4F86E8]/40 dark:border-blue-300/15 dark:bg-[#0D1D37]/75 dark:text-slate-200'
                }`}
              >
                All Body Systems
              </button>
              <div className="flex flex-wrap gap-1.5">
                {BODY_SYSTEMS.map((sys) => {
                  const active = ospe.systemFilter === sys.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setOspeConfig({ systemFilter: sys.id })}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                        active
                          ? 'border-[#4F86E8] bg-[#4F86E8] text-white shadow-xs'
                          : 'border-slate-200/85 bg-white/80 text-slate-700 hover:border-[#4F86E8]/45 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0D1D37]/80 dark:text-slate-200 dark:hover:border-[#4F86E8]/60'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: active ? '#FFFFFF' : sys.color }}
                      />
                      <span>{sys.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional 3-Min OSPE Timer */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2.5 dark:border-blue-300/15 dark:bg-[#0D1D37]/75">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#4F86E8]" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    3-Min OSPE Timer
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    03:00 exam countdown across {stationCount} {stationCount === 1 ? 'station' : 'stations'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={ospe.timerEnabled}
                onClick={() => setOspeConfig({ timerEnabled: !ospe.timerEnabled })}
                className={`relative h-6 w-11 rounded-full transition ${
                  ospe.timerEnabled ? 'bg-[#4F86E8]' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              >
                <span
                  className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow-xs transition ${
                    ospe.timerEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-xl bg-slate-100/80 px-3 py-2 text-[11px] text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">
              Hover tooltips &amp; 3D pin labels are automatically hidden during active OSPE rounds.
            </div>
          </div>

          {/* Sticky Primary CTA Footer — always reachable without scrolling */}
          <div className="shrink-0 border-t border-slate-200/70 bg-white/70 p-3 dark:border-blue-300/12 dark:bg-[#0A1629]/80">
            <button
              type="button"
              onClick={() => startOspeStation(stationCount)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B73D9] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#3B73D9]/30 transition hover:bg-[#3366C7]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start {stationCount}-Question OSPE Station</span>
            </button>
          </div>
        </div>
      </aside>
    );
  }

  // ==================== PHASE B: ACTIVE EXAM ====================
  if (ospe.phase === 'active') {
    const currentQ = ospe.questions[ospe.currentIndex];
    if (!currentQ) return null;

    const total = ospe.questions.length;
    const progressPct = ((ospe.currentIndex + (ospe.currentFeedback ? 1 : 0)) / total) * 100;
    const targetStructure = ANATOMY_MAP[currentQ.structureId];
    const chosenStructure = ospe.currentFeedback
      ? ANATOMY_MAP[ospe.currentFeedback.chosenId]
      : null;
    const feedback = ospe.currentFeedback;
    const isLast = ospe.currentIndex >= total - 1;
    const correctSoFar = ospe.answers.filter((a) => a.correct).length;

    const timerUrgent = ospe.timerEnabled && remainingSec <= 20;
    const timerWarn = ospe.timerEnabled && remainingSec <= 45 && remainingSec > 20;

    return (
      <aside
        aria-label="Active OSPE Spotter Question"
        className="pointer-events-none absolute inset-x-3 bottom-20 z-25 flex max-h-[48%] flex-col lg:inset-x-auto lg:top-[76px] lg:right-4 lg:bottom-20 lg:max-h-none lg:w-[392px] xl:w-[416px]"
      >
        <div className="anatolab-glass pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl">
          {/* Progress Bar */}
          <div className="h-1 w-full bg-slate-200/70 dark:bg-blue-950">
            <div
              className="h-full bg-[#4F86E8] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Exam Status Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 px-4 py-2.5 dark:border-blue-300/12">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-[#4F86E8]/14 px-2 py-0.5 font-mono text-xs font-bold text-[#3B73D9] dark:text-blue-200">
                Q {ospe.currentIndex + 1}/{total}
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                {currentQ.category}
              </span>
              <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                {correctSoFar}✓
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-xs font-bold ${
                  timerUrgent
                    ? 'animate-pulse bg-red-500/15 text-red-600 dark:text-red-300'
                    : timerWarn
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
                }`}
              >
                <Clock className="h-3 w-3" />
                <span>{ospe.timerEnabled ? formatClock(remainingSec) : formatClock(elapsedSec)}</span>
              </div>

              <button
                type="button"
                onClick={finishOspeStation}
                className="rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-red-600 dark:text-slate-400 dark:hover:bg-white/8"
              >
                End
              </button>
            </div>
          </div>

          {/* Question Body */}
          <div className="anatolab-scroll flex-1 space-y-3.5 overflow-y-auto p-4">
            {/* Prompt Card */}
            <div className="rounded-xl border border-slate-200/90 bg-white/80 p-3.5 dark:border-blue-300/15 dark:bg-[#0D1D37]/85">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#4F86E8] uppercase">
                  {ospe.drillMode === 'find-3d' ? (
                    <>
                      <Target className="h-3 w-3" />
                      Find It in 3D
                    </>
                  ) : (
                    <>
                      <MapPin className="h-3 w-3" />
                      Pinned Spotter · PIN #{ospe.currentIndex + 1}
                    </>
                  )}
                </span>

                {ospe.drillMode === 'pinned-sbaq' && targetStructure && (
                  <button
                    type="button"
                    onClick={() =>
                      flyCameraTo(targetStructure.cameraPosition, targetStructure.cameraTarget)
                    }
                    className="text-[11px] font-semibold text-[#4F86E8] hover:underline dark:text-blue-300"
                  >
                    Re-focus Pin
                  </button>
                )}
              </div>

              <p className="text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-100">
                {currentQ.prompt}
              </p>

              {/* Optional Hint */}
              {!feedback && (
                <div className="mt-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-[#4F86E8] dark:text-slate-400"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>{showHint ? 'Hide Hint' : 'Show Region Hint'}</span>
                  </button>
                </div>
              )}

              {showHint && !feedback && (
                <div className="mt-2 rounded-lg bg-[#4F86E8]/10 px-2.5 py-1.5 text-[11px] font-medium text-[#2E62C4] dark:bg-[#4F86E8]/18 dark:text-blue-200">
                  {currentQ.hint}
                </div>
              )}
            </div>

            {/* Mode-Specific Interaction */}
            {ospe.drillMode === 'find-3d' && !feedback && (
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-[#4F86E8]/45 bg-[#4F86E8]/[0.06] px-3.5 py-3 text-xs font-semibold text-[#2E62C4] dark:bg-[#4F86E8]/[0.12] dark:text-blue-200">
                  <span className="h-2.5 w-2.5 shrink-0 animate-ping rounded-full bg-[#4F86E8]" />
                  <span>
                    Rotate or press <kbd className="rounded bg-white/80 px-1 py-0.5 font-mono text-[10px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">X</kbd> for X-Ray, then click the matching 3D structure directly.
                  </span>
                </div>
                {ospe.unmappedClickHint && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] font-medium text-amber-800 dark:text-amber-200">
                    {ospe.unmappedClickHint}
                  </div>
                )}
              </div>
            )}

            {ospe.drillMode === 'pinned-sbaq' && currentQ.options && (
              <div className="space-y-2">
                {currentQ.options.map((opt, idx) => {
                  const letter = ['A', 'B', 'C', 'D'][idx] ?? `${idx + 1}`;
                  const isChosen = feedback?.chosenId === opt.id;
                  const showCorrect = Boolean(feedback && opt.isCorrect);
                  const showWrong = Boolean(feedback && isChosen && !opt.isCorrect);

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => submitOspeSbaqOption(opt.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                        showCorrect
                          ? 'border-emerald-500 bg-emerald-500/12 text-slate-900 dark:bg-emerald-500/20 dark:text-white'
                          : showWrong
                            ? 'border-red-500 bg-red-500/12 text-slate-900 dark:bg-red-500/20 dark:text-white'
                            : feedback
                              ? 'border-slate-200/70 bg-white/50 text-slate-700 opacity-70 dark:border-blue-300/10 dark:bg-[#0B172B]/50 dark:text-slate-200'
                              : 'border-slate-200/90 bg-white/85 text-slate-800 hover:border-[#4F86E8] hover:bg-[#4F86E8]/[0.06] dark:border-blue-300/15 dark:bg-[#0D1D37]/85 dark:text-slate-100 dark:hover:border-[#4F86E8]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                          showCorrect
                            ? 'bg-emerald-600 text-white'
                            : showWrong
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-relaxed font-medium text-inherit">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Instant Green / Red Feedback & Rationale */}
            {feedback && targetStructure && (
              <div
                className={`space-y-2.5 rounded-xl border p-3.5 ${
                  feedback.correct
                    ? 'border-emerald-500/40 bg-emerald-500/[0.08] dark:bg-emerald-500/[0.14]'
                    : 'border-red-500/40 bg-red-500/[0.08] dark:bg-red-500/[0.14]'
                }`}
              >
                <div className="flex items-center gap-2">
                  {feedback.correct ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {feedback.correct
                      ? `Correct! ${targetStructure.name}`
                      : ospe.drillMode === 'find-3d' && chosenStructure
                        ? `You clicked ${chosenStructure.name} — Correct: ${targetStructure.name}`
                        : `Incorrect — Pinned structure is ${targetStructure.name}`}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentQ.rationale}
                </p>

                <button
                  type="button"
                  onClick={nextOspeQuestion}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#3B73D9]"
                >
                  <span>{isLast ? 'View Station Summary' : 'Next Question'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    );
  }

  // ==================== PHASE C: END-OF-STATION SUMMARY ====================
  const totalQuestions = ospe.questions.length;
  const answeredCorrect = ospe.answers.filter((a) => a.correct).length;
  const accuracy = totalQuestions > 0 ? Math.round((answeredCorrect / totalQuestions) * 100) : 0;

  // Include both incorrectly answered AND unanswered (if timer expired) as missed
  const answeredMap = new Map(ospe.answers.map((a) => [a.questionId, a]));
  const missedItems = ospe.questions
    .filter((q) => {
      const rec = answeredMap.get(q.id);
      return !rec || !rec.correct;
    })
    .map((q) => ({
      question: q,
      structure: ANATOMY_MAP[q.structureId],
    }))
    .filter((item): item is { question: typeof item.question; structure: NonNullable<typeof item.structure> } =>
      Boolean(item.structure)
    );

  const handleExportMedChampJson = () => {
    const itemsToExport =
      missedItems.length > 0
        ? missedItems
        : ospe.questions
            .map((q) => ({ question: q, structure: ANATOMY_MAP[q.structureId] }))
            .filter(
              (item): item is { question: typeof item.question; structure: NonNullable<typeof item.structure> } =>
                Boolean(item.structure)
            );

    const baseUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://anatolab.medchamp-study.com/';

    const payload = {
      schema: 'medchamp-v2-anatolab-ospe-v1',
      exportedAt: new Date().toISOString(),
      station: {
        drillMode: ospe.drillMode,
        systemFilter: ospe.systemFilter,
        score: answeredCorrect,
        total: totalQuestions,
        accuracyPercent: accuracy,
        timeTakenSeconds: elapsedSec,
      },
      cards: itemsToExport.map(({ question, structure }) => ({
        id: `anatolab-${structure.id}`,
        structureId: structure.id,
        title: structure.name,
        latinName: structure.latinName,
        system: BODY_SYSTEM_MAP[structure.system].name,
        region: structure.region,
        front: question.prompt,
        back: `${structure.name} (${structure.latinName})\n\nBlood Supply: ${structure.bloodSupply}\n\nInnervation: ${structure.innervation}\n\nExam Pearl: ${structure.examPearl}`,
        examPearl: structure.examPearl,
        deepLink: `${baseUrl}?structure=${encodeURIComponent(structure.id)}`,
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.download = `anatolab-ospe-${missedItems.length > 0 ? 'missed' : 'review'}-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExported(true);
    window.setTimeout(() => setExported(false), 2400);
  };

  return (
    <aside
      aria-label="OSPE Station Summary"
      className="pointer-events-none absolute inset-x-3 bottom-20 z-25 flex max-h-[48%] flex-col lg:inset-x-auto lg:top-[76px] lg:right-4 lg:bottom-20 lg:max-h-none lg:w-[396px] xl:w-[420px]"
    >
      <div className="anatolab-glass pointer-events-auto flex max-h-full flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-blue-300/12">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                OSPE Station Summary
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {ospe.drillMode === 'find-3d' ? 'Find It in 3D' : 'Pinned Spotter (SBAQ)'} ·{' '}
                {ospe.systemFilter === 'all'
                  ? 'All Body Systems'
                  : BODY_SYSTEM_MAP[ospe.systemFilter].name}
              </p>
            </div>
          </div>
        </div>

        <div className="anatolab-scroll flex-1 space-y-4 overflow-y-auto p-4">
          {/* Score, Accuracy & Time Tiles */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 text-center dark:border-blue-300/15 dark:bg-[#0D1D37]/80">
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                {answeredCorrect}/{totalQuestions}
              </div>
              <div className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Score
              </div>
            </div>

            <div className="rounded-xl border border-[#4F86E8]/25 bg-[#4F86E8]/10 p-3 text-center dark:bg-[#4F86E8]/18">
              <div className="font-mono text-lg font-bold text-[#3B73D9] dark:text-blue-200">
                {accuracy}%
              </div>
              <div className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-300">
                Accuracy
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3 text-center dark:border-blue-300/15 dark:bg-[#0D1D37]/80">
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                {formatClock(elapsedSec)}
              </div>
              <div className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Time
              </div>
            </div>
          </div>

          {/* Missed Structures with one-click "Inspect in 3D" */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300">
                Missed Structures ({missedItems.length})
              </span>
            </div>

            {missedItems.length === 0 ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.08] p-3.5 text-center dark:bg-emerald-500/[0.14]">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Flawless Station — 100% Distinction!
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  Zero missed structures. You can still export all station cards for MedChamp V2
                  spaced repetition.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {missedItems.map(({ question, structure }) => {
                  const sys = BODY_SYSTEM_MAP[structure.system];
                  return (
                    <div
                      key={question.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/85 bg-white/80 px-3 py-2.5 dark:border-blue-300/15 dark:bg-[#0D1D37]/80"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: sys.color }}
                          />
                          <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                            {structure.name}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
                          {question.category} · {structure.region}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => inspectMissedStructure(structure.id)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#4F86E8]/14 px-2.5 py-1.5 text-[11px] font-semibold text-[#3B73D9] transition hover:bg-[#4F86E8] hover:text-white dark:bg-[#4F86E8]/22 dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Inspect in 3D</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Export Missed as MedChamp JSON */}
          <button
            type="button"
            onClick={handleExportMedChampJson}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
              exported
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'border-[#4F86E8]/35 bg-[#4F86E8]/10 text-[#2E62C4] hover:bg-[#4F86E8] hover:text-white dark:bg-[#4F86E8]/18 dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white'
            }`}
          >
            {exported ? (
              <>
                <Check className="h-4 w-4" />
                <span>Exported MedChamp JSON!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>
                  {missedItems.length > 0
                    ? 'Export Missed as MedChamp JSON'
                    : 'Export Station as MedChamp JSON'}
                </span>
              </>
            )}
          </button>

          {/* Footer Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={resetOspeToSetup}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#3B73D9]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New Station</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('explore')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0D1D37]/80 dark:text-slate-200"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explore Atlas</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
