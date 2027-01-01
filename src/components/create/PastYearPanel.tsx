import { useMemo, useState } from 'react';
import { ArrowLeft, KeyRound, LogIn, Sparkles } from 'lucide-react';
import { DISCIPLINES, MODULES } from '../../data/seedData';
import type { DisciplineId, ModuleId, StudyCard } from '../../types/medchamp';
import {
  getSessionGeminiKey,
  runStrictAiGenerate,
  setSessionGeminiKey,
} from '../../utils/aiClient';
import {
  SAMPLE_PAST_YEAR_SNIPPET,
  parsePastYearBankFull,
} from '../../utils/pastYearParser';
import { ThinkingLoader } from '../ThinkingLoader';
import { useProAccess } from '../../contexts/ProAccessContext';
import { ProBadge } from '../ProFeatureGate';

interface PastYearPanelProps {
  activeModule: ModuleId;
  isSignedIn?: boolean;
  onSignIn?: () => void;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
  onClose: () => void;
}

export default function PastYearPanel({
  activeModule,
  isSignedIn = false,
  onSignIn,
  onAddCards,
  onClose,
}: PastYearPanelProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [pyqModule, setPyqModule] = useState<ModuleId>(activeModule);
  const [pyqDiscipline, setPyqDiscipline] = useState<DisciplineId>('ANA');
  const [defaultLecture, setDefaultLecture] = useState('Imported Past Year');
  const [pyqText, setPyqText] = useState('');
  const [referenceSlides, setReferenceSlides] = useState('');
  const [showRefSlides, setShowRefSlides] = useState(false);
  const [sessionApiKey, setSessionApiKeyState] = useState(() =>
    getSessionGeminiKey()
  );
  const updateSessionKey = (val: string) => {
    setSessionApiKeyState(val);
    setSessionGeminiKey(val);
  };
  const [aiBusy, setAiBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parsedPyq = useMemo(() => {
    if (!pyqText.trim()) return [];
    return parsePastYearBankFull(
      pyqText,
      pyqModule,
      pyqDiscipline,
      defaultLecture
    );
  }, [pyqText, pyqModule, pyqDiscipline, defaultLecture]);

  const handleImportOffline = () => {
    if (parsedPyq.length === 0) return;
    const cardsToAdd = parsedPyq.map((p) => p.card);
    onAddCards(cardsToAdd, `Imported ${cardsToAdd.length} past-year items`);
    setPyqText('');
    setError(null);
  };

  const handleAiSolve = async () => {
    if (!pyqText.trim()) return;
    setError(null);
    setAiBusy(true);
    try {
      const solved = await runStrictAiGenerate({
        mode: 'solve_bank',
        rawText: pyqText,
        slidesText: referenceSlides || undefined,
        formats: ['MTF', 'SBAQ', 'SEQ'],
        count: 8,
        strictLectureOnly: false,
        module: pyqModule,
        discipline: pyqDiscipline,
        lectureTitle: defaultLecture,
        sessionApiKey,
      });
      if (solved.length === 0) {
        throw new Error('AI Solver returned 0 items. Use Instant Import instead.');
      }
      onAddCards(solved, `AI Solved & imported ${solved.length} past-year items`);
      setPyqText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI Solver failed.');
    } finally {
      setAiBusy(false);
    }
  };

  return (
    <section className="rounded-3xl mc-card p-6 space-y-5">
      <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Paste Past-Year Bank
          </h3>
          <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
            Supports V1 headers (LEC N, MCQ/MTF, SBAQ, SEQ/SAQ/PBQ), (4M) mark splits, source tags, and Q:/A: blocks.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 shrink-0 ml-auto">
          <button
            type="button"
            onClick={() => setPyqText(SAMPLE_PAST_YEAR_SNIPPET)}
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] hover:underline whitespace-nowrap cursor-pointer"
          >
            Load sample PYQ text
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Close panel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-3">
              <label
                htmlFor="pyq-module"
                className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
              >
                Module
              </label>
              <select
                id="pyq-module"
                value={pyqModule}
                onChange={(e) => setPyqModule(e.target.value as ModuleId)}
                className="w-full h-10 px-2.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-3">
              <label
                htmlFor="pyq-disc"
                className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
              >
                Discipline
              </label>
              <select
                id="pyq-disc"
                value={pyqDiscipline}
                onChange={(e) =>
                  setPyqDiscipline(e.target.value as DisciplineId)
                }
                className="w-full h-10 px-2.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {DISCIPLINES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.id}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-6">
              <label
                htmlFor="pyq-lecture"
                className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
              >
                Default Lecture
              </label>
              <input
                id="pyq-lecture"
                type="text"
                value={defaultLecture}
                onChange={(e) => setDefaultLecture(e.target.value)}
                className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="pyq-textarea"
              className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
            >
              Paste raw past-year stems
            </label>
            <textarea
              id="pyq-textarea"
              rows={9}
              value={pyqText}
              onChange={(e) => setPyqText(e.target.value)}
              placeholder="Paste MCQ/MTF, SBAQ, SEQ/SAQ/PBQ, or Q:/A: blocks..."
              className="w-full p-3.5 rounded-2xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] font-mono"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 rounded-xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] px-3 py-1.5">
              <KeyRound className="w-3.5 h-3.5 text-[#4F86E8] shrink-0" />
              <input
                type="password"
                aria-label="Optional session Gemini API key"
                title="Optional session Gemini API key for AI Draft Keys (tab memory only)"
                value={sessionApiKey}
                onChange={(e) => updateSessionKey(e.target.value)}
                placeholder="Optional Gemini API key (session only)"
                className="flex-1 min-w-0 h-7 text-xs bg-transparent text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#5C799B] dark:placeholder:text-[#96B2D6] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowRefSlides((v) => !v)}
              className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] hover:underline cursor-pointer"
            >
              {showRefSlides
                ? 'Hide Reference Lecture Notes'
                : '+ Optional: Ground AI Solver in Lecture Notes'}
            </button>
            {showRefSlides && (
              <div className="mt-1">
                <textarea
                  rows={3}
                  value={referenceSlides}
                  onChange={(e) => setReferenceSlides(e.target.value)}
                  placeholder="Paste key lecture text to ground AI Solver rationales..."
                  className="w-full p-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
                />
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#13294B] dark:text-[#EDF4FF]">
                Auto-Parse Preview
              </span>
              <span className="font-mono text-[#266042] dark:text-[#8BE2B6] tabular-nums">
                {parsedPyq.length} detected
              </span>
            </div>

            {parsedPyq.length > 0 ? (
              <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
                {parsedPyq.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-[#122138] border border-[#D7E3F4] dark:border-[#26416B] p-3 space-y-1"
                  >
                    <div className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                      {item.card.format} · {pyqModule} · {item.card.sourceTag}
                    </div>
                    <p className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                      {item.card.title}
                    </p>
                    <p className="text-[11px] text-[#5C799B] dark:text-[#96B2D6]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#5C799B] dark:text-[#96B2D6] py-8 text-center">
                Paste past-year questions on the left (or click “Load sample PYQ text”) to preview structured cards.
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl mc-pill-blush p-3 text-xs font-semibold flex flex-wrap items-center justify-between gap-2"
            >
              <span>{error}</span>
              {!isSignedIn &&
                onSignIn &&
                /sign in|api key|authenticate/i.test(error) && (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="min-h-[30px] px-3 py-1 rounded-lg mc-btn-primary text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogIn className="w-3 h-3" />
                  Sign in with Google
                </button>
              )}
            </div>
          )}

          {aiBusy && (
            <div className="flex items-center justify-center sm:justify-start py-1">
              <ThinkingLoader
                size="sm"
                phases={[
                  'Parsing past-year stems',
                  'Drafting answer keys',
                  'Writing rationales',
                ]}
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              disabled={parsedPyq.length === 0}
              onClick={handleImportOffline}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl mc-btn-primary disabled:opacity-45 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              {parsedPyq.length === 1
                ? 'Import 1 Parsed Card'
                : parsedPyq.length > 1
                  ? `Import ${parsedPyq.length} Parsed Cards`
                  : 'Import Parsed Cards'}
            </button>
            <button
              type="button"
              disabled={!pyqText.trim() || aiBusy}
              onClick={() => {
                if (!isPro) {
                  openUpgradeModal('AI Question & Answer-Key Generator');
                  return;
                }
                void handleAiSolve();
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#EAF3FE] dark:bg-[#122138] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{aiBusy ? 'Solving...' : 'AI Draft Keys'}</span>
              {!isPro && <ProBadge size="xs" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
