import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  KeyRound,
  LogIn,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../../data/seedData';
import type {
  DisciplineId,
  ModuleId,
  StudyCard,
  StudyFormat,
} from '../../types/medchamp';
import {
  getSessionGeminiKey,
  runStrictAiGenerate,
  setSessionGeminiKey,
} from '../../utils/aiClient';
import { ThinkingLoader } from '../ThinkingLoader';

interface TopicGeneratorPanelProps {
  activeModule: ModuleId;
  isSignedIn?: boolean;
  onSignIn?: () => void;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
  onClose: () => void;
}

const TOPIC_FORMATS: { id: StudyFormat; label: string; hint: string }[] = [
  { id: 'MTF', label: 'MTF', hint: '5 statements (A–E)' },
  { id: 'SBAQ', label: 'SBAQ', hint: '4 choices (A–D)' },
  { id: 'SEQ', label: 'SEQ', hint: 'Mark brackets + rubric' },
  { id: 'FLASHCARD', label: 'Flashcard', hint: 'Flip / cloze recall' },
];

export default function TopicGeneratorPanel({
  activeModule,
  isSignedIn = false,
  onSignIn,
  onAddCards,
  onClose,
}: TopicGeneratorPanelProps) {
  const [topic, setTopic] = useState('');
  const [moduleId, setModuleId] = useState<ModuleId>(activeModule);
  const [discipline, setDiscipline] = useState<DisciplineId>('ANA');
  const [lectureTitle, setLectureTitle] = useState('');
  const [selectedFormats, setSelectedFormats] = useState<StudyFormat[]>([
    'MTF',
    'SBAQ',
  ]);
  const [cardCount, setCardCount] = useState(5);
  const [sessionApiKey, setSessionApiKeyState] = useState(() =>
    getSessionGeminiKey()
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftCards, setDraftCards] = useState<StudyCard[]>([]);

  const updateSessionKey = (val: string) => {
    setSessionApiKeyState(val);
    setSessionGeminiKey(val);
  };

  const toggleFormat = (fmt: StudyFormat) => {
    setSelectedFormats((prev) =>
      prev.includes(fmt)
        ? prev.length > 1
          ? prev.filter((f) => f !== fmt)
          : prev
        : [...prev, fmt]
    );
  };

  const handleGenerate = async () => {
    const trimmed = topic.trim();
    if (trimmed.length < 3) {
      setError('Enter a medical topic or learning objective (e.g., "Cranial Nerve III palsy").');
      return;
    }
    setBusy(true);
    setError(null);
    setDraftCards([]);
    try {
      const generated = await runStrictAiGenerate({
        mode: 'from_topic',
        rawText: trimmed,
        formats: selectedFormats.length ? selectedFormats : ['MTF', 'SBAQ'],
        count: cardCount,
        strictLectureOnly: false,
        module: moduleId,
        discipline,
        lectureTitle: lectureTitle.trim() || trimmed.slice(0, 80),
        sessionApiKey,
      });
      if (generated.length === 0) {
        throw new Error('AI returned 0 cards for that topic. Try a more specific learning objective.');
      }
      setDraftCards(generated);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Topic generation failed.'
      );
    } finally {
      setBusy(false);
    }
  };

  const showSignInCta =
    Boolean(error) &&
    !isSignedIn &&
    Boolean(onSignIn) &&
    /sign in|api key|authenticate/i.test(error!);

  return (
    <section className="rounded-3xl mc-card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Generate from Topic
          </h3>
          <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
            Enter any MBBS topic or learning objective to draft strict UiTM-formatted MTF (A–E), SBAQ (A–D), SEQ, or Flashcards via Gemini.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Close panel
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="topic-input"
            className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
          >
            Topic or Learning Objective
          </label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Cranial Nerve III palsy, Loop diuretics mechanism & adverse effects, Acute bacterial meningitis CSF"
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
          <div className="lg:col-span-6 min-w-0">
            <label
              htmlFor="topic-module"
              className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
            >
              Block / Module
            </label>
            <select
              id="topic-module"
              value={moduleId}
              onChange={(e) => setModuleId(e.target.value as ModuleId)}
              className="w-full h-11 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
            >
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id} — {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <label
              htmlFor="topic-discipline"
              className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
            >
              Discipline
            </label>
            <select
              id="topic-discipline"
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value as DisciplineId)}
              className="w-full h-11 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
            >
              {DISCIPLINES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id} — {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-8 min-w-0">
            <label
              htmlFor="topic-lecture"
              className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
            >
              Lecture Name (optional)
            </label>
            <input
              id="topic-lecture"
              type="text"
              value={lectureTitle}
              onChange={(e) => setLectureTitle(e.target.value)}
              placeholder="Defaults to your topic"
              className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6]"
            />
          </div>

          <div className="lg:col-span-4 min-w-0">
            <label
              htmlFor="topic-count"
              className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1"
            >
              Card Count
            </label>
            <select
              id="topic-count"
              value={cardCount}
              onChange={(e) => setCardCount(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] tabular-nums"
            >
              {[3, 5, 8, 10].map((n) => (
                <option key={n} value={n}>
                  {n} cards
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Format Picker */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2]">
            Question Formats
          </span>
          <div className="flex flex-wrap gap-2">
            {TOPIC_FORMATS.map((fmt) => {
              const active = selectedFormats.includes(fmt.id);
              return (
                <button
                  key={fmt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleFormat(fmt.id)}
                  className={`min-h-[42px] sm:min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'mc-btn-primary border-transparent shadow-xs'
                      : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] hover:border-[#4F86E8] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A] dark:hover:border-[#82B8FF]'
                  }`}
                >
                  <span>{fmt.label}</span>
                  <span className={active ? 'text-white/95 font-normal' : 'text-[#4C688C] dark:text-[#96B2D6] font-normal'}>
                    · {fmt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional BYOK Session Key */}
        <div className="flex items-center gap-2 rounded-xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] px-3 py-1.5">
          <KeyRound className="w-3.5 h-3.5 text-[#4F86E8] shrink-0" />
          <input
            type="password"
            aria-label="Optional session Gemini API key"
            value={sessionApiKey}
            onChange={(e) => updateSessionKey(e.target.value)}
            placeholder="Optional session Gemini API key (tab memory only — or sign in to use server AI)"
            className="flex-1 h-8 text-xs bg-transparent text-[#13294B] dark:text-[#EDF4FF] placeholder:text-[#4C688C] dark:placeholder:text-[#96B2D6] focus:outline-none"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-2xl mc-pill-blush p-3.5 text-xs font-semibold flex flex-wrap items-center justify-between gap-2.5"
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </span>
            {showSignInCta && (
              <button
                type="button"
                onClick={onSignIn}
                className="min-h-[32px] px-3 py-1 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in with Google
              </button>
            )}
          </div>
        )}

        {busy && (
          <div className="flex items-center justify-center sm:justify-start py-1">
            <ThinkingLoader
              phases={[
                'Analyzing topic scope',
                'Drafting MBBS questions',
                'Adding rationales & pearls',
                'Checking format lock',
              ]}
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
            Educational exam-revision drafts only — review before marking Verified.
          </span>
          <button
            type="button"
            disabled={busy || topic.trim().length < 3}
            onClick={() => void handleGenerate()}
            className="min-h-[44px] px-5 py-2.5 rounded-xl mc-btn-primary disabled:opacity-45 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
          >
            <Sparkles className="w-4 h-4" />
            {busy ? 'Generating with Gemini…' : `Generate ${cardCount} Cards`}
          </button>
        </div>
      </div>

      {/* Draft Preview */}
      {draftCards.length > 0 && (
        <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Generated Draft Preview ({draftCards.length}{' '}
              {draftCards.length === 1 ? 'card' : 'cards'})
            </span>
            <button
              type="button"
              onClick={() => {
                onAddCards(
                  draftCards,
                  `Added ${draftCards.length} AI Draft ${
                    draftCards.length === 1 ? 'card' : 'cards'
                  } for "${topic.trim()}"`
                );
                setDraftCards([]);
                setTopic('');
              }}
              className="min-h-[36px] px-4 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
            >
              Add {draftCards.length === 1 ? '1 Card' : `All ${draftCards.length} Cards`} to Library
            </button>
          </div>

          <div className="space-y-2 max-h-[280px] overflow-y-auto">
            {draftCards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl bg-white dark:bg-[#122138] border border-[#D7E3F4] dark:border-[#26416B] p-3 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                    {card.format} · {card.module} · {card.discipline} · AI Draft
                  </div>
                  <p className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                    {card.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDraftCards((prev) => prev.filter((c) => c.id !== card.id))
                  }
                  aria-label={`Remove ${card.title}`}
                  className="p-1.5 rounded-lg text-[#9C365C] hover:bg-[#FFF2F6] dark:text-[#F9ADC7] dark:hover:bg-[#2D1826] shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
