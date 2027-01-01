import { Suspense, lazy, useMemo, useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { DISCIPLINES, MODULES } from '../../data/seedData';
import { MODULE_MAP, makeLectureId } from '../../data/taxonomy';
import type {
  ClashRow,
  DisciplineId,
  Lecture,
  ModuleId,
  MtfStatement,
  SbaqOption,
  SeqRubricItem,
  StudyCard,
  StudyFormat,
  VerificationStatus,
} from '../../types/medchamp';
import { validateCardFormat } from '../../utils/studyLogic';
import { useProAccess } from '../../contexts/ProAccessContext';
import { isProStudyFormat } from '../../services/subscriptionService';
import { ProBadge } from '../ProFeatureGate';

const SlideToOspeBuilder = lazy(() => import('./SlideToOspeBuilder'));

interface ManualCardBuilderProps {
  activeModule: ModuleId;
  lectures: Lecture[];
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
  onClose: () => void;
}

export default function ManualCardBuilder({
  activeModule,
  lectures,
  onAddCards,
  onClose,
}: ManualCardBuilderProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [format, setFormat] = useState<StudyFormat>('MTF');
  const [module, setModule] = useState<ModuleId>(activeModule);
  const [discipline, setDiscipline] = useState<DisciplineId>('ANA');
  const [lectureTitle, setLectureTitle] = useState(() => {
    const first = lectures.find((l) => l.module === activeModule);
    return first?.title ?? `${activeModule} Custom Lecture`;
  });
  const [verification, setVerification] =
    useState<VerificationStatus>('Verified');
  const [highYield, setHighYield] = useState(true);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  // MTF (strictly 5 statements A-E)
  const [mtfStem, setMtfStem] = useState('');
  const [mtfStatements, setMtfStatements] = useState<MtfStatement[]>([
    { id: 'm-a', label: 'A', text: '', isTrue: true, rationale: '' },
    { id: 'm-b', label: 'B', text: '', isTrue: false, rationale: '' },
    { id: 'm-c', label: 'C', text: '', isTrue: true, rationale: '' },
    { id: 'm-d', label: 'D', text: '', isTrue: false, rationale: '' },
    { id: 'm-e', label: 'E', text: '', isTrue: true, rationale: '' },
  ]);

  // SBAQ (strictly 4 choices A-D)
  const [sbaqVignette, setSbaqVignette] = useState('');
  const [sbaqQuestion, setSbaqQuestion] = useState(
    'What is the single best answer?'
  );
  const [sbaqCorrect, setSbaqCorrect] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [sbaqOptions, setSbaqOptions] = useState<SbaqOption[]>([
    { letter: 'A', text: '', rationale: '' },
    { letter: 'B', text: '', rationale: '' },
    { letter: 'C', text: '', rationale: '' },
    { letter: 'D', text: '', rationale: '' },
  ]);
  const [sbaqPearl, setSbaqPearl] = useState('');

  // SEQ / SAQ / PBQ
  const [seqKind, setSeqKind] = useState<'SEQ' | 'SAQ' | 'PBQ'>('SEQ');
  const [seqPrompt, setSeqPrompt] = useState('');
  const [seqModelAnswer, setSeqModelAnswer] = useState('');
  const [seqRubric, setSeqRubric] = useState<SeqRubricItem[]>([
    { id: 'sr-1', label: 'Key mechanism / structure', marks: 2, keywords: ['mechanism'] },
    { id: 'sr-2', label: 'Clinical correlation', marks: 2, keywords: ['clinical'] },
  ]);

  // CLASH
  const [clashColsText, setClashColsText] = useState('Mechanism, Key Clue');
  const [clashEntities, setClashEntities] = useState<
    { entity: string; col1: string; col2: string; note: string }[]
  >([
    { entity: 'Condition A', col1: '', col2: '', note: '' },
    { entity: 'Condition B', col1: '', col2: '', note: '' },
  ]);
  const [clashClues, setClashClues] = useState<
    { prompt: string; correctIdx: number; explanation: string }[]
  >([{ prompt: '', correctIdx: 0, explanation: '' }]);
  const [clashTip, setClashTip] = useState('');

  // FLASHCARD (Single + Bulk)
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [fcStyle, setFcStyle] = useState<'flip' | 'cloze'>('cloze');
  const [fcFront, setFcFront] = useState('');
  const [fcBack, setFcBack] = useState('');
  const [fcHint, setFcHint] = useState('');
  const [fcPearl, setFcPearl] = useState('');

  const moduleLectures = useMemo(
    () => lectures.filter((l) => l.module === module),
    [lectures, module]
  );

  const parsedBulkCount = useMemo(() => {
    if (!bulkText.trim()) return 0;
    return bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean).length;
  }, [bulkText]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const ts = Date.now();
    const semester = MODULE_MAP[module].semester;
    const lecId = makeLectureId(module, lectureTitle || `${module} Custom`);

    if (format === 'FLASHCARD' && bulkMode) {
      const lines = bulkText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) {
        setError('Enter at least one line for bulk flashcards.');
        return;
      }
      const bulkCards: StudyCard[] = lines.map((line, i) => {
        if (line.includes('{{') && line.includes('}}')) {
          return {
            id: `manual-bulk-${ts}-${i}`,
            format: 'FLASHCARD',
            module,
            discipline,
            semester,
            lectureId: lecId,
            lectureTitle,
            title: line.replace(/\{\{|\}\}/g, '').slice(0, 68),
            verification,
            highYield,
            due: true,
            weak: false,
            cardStyle: 'cloze',
            frontPrompt: line.replace(/\{\{([^}]+)\}\}/g, '_____'),
            clozeTemplate: line,
            backExplanation: 'Created in Bulk Flashcard Studio.',
          };
        }
        const sep = line.includes('::')
          ? '::'
          : line.includes('|')
            ? '|'
            : line.includes('\t')
              ? '\t'
              : '::';
        const [front, ...rest] = line.split(sep);
        const back = rest.join(sep).trim() || 'Review lecture note';
        return {
          id: `manual-bulk-${ts}-${i}`,
          format: 'FLASHCARD',
          module,
          discipline,
          semester,
          lectureId: lecId,
          lectureTitle,
          title: (front?.trim() || `Bulk Card ${i + 1}`).slice(0, 68),
          verification,
          highYield,
          due: true,
          weak: false,
          cardStyle: 'flip',
          frontPrompt: front?.trim() || line,
          backExplanation: back,
        };
      });
      onAddCards(bulkCards, `Created ${bulkCards.length} flashcards`);
      setBulkText('');
      return;
    }

    let card: StudyCard;
    const base = {
      module,
      discipline,
      semester,
      lectureId: lecId,
      lectureTitle,
      sourceTag: 'Manual Author',
      title: title.trim(),
      verification,
      highYield,
      due: true,
      weak: false,
    };

    if (format === 'MTF') {
      card = {
        ...base,
        id: `manual-mtf-${ts}`,
        format: 'MTF',
        stem: mtfStem.trim() || title.trim(),
        statements: mtfStatements.map((s, i) => ({
          ...s,
          id: `ms-${ts}-${i}`,
          label: String.fromCharCode(65 + i) as 'A' | 'B' | 'C' | 'D' | 'E',
          rationale: s.rationale.trim() || (s.isTrue ? 'True.' : 'False.'),
        })),
      };
    } else if (format === 'SBAQ') {
      card = {
        ...base,
        id: `manual-sbaq-${ts}`,
        format: 'SBAQ',
        vignette: sbaqVignette.trim(),
        question: sbaqQuestion.trim() || 'What is the single best answer?',
        options: sbaqOptions.map((o) => ({
          ...o,
          rationale: o.rationale.trim() || 'Review rationale.',
        })),
        correctLetter: sbaqCorrect,
        clinicalPearl: sbaqPearl.trim() || 'Key differentiating clue.',
      };
    } else if (format === 'SEQ') {
      card = {
        ...base,
        id: `manual-seq-${ts}`,
        format: 'SEQ',
        kind: seqKind,
        totalMarks: seqRubric.reduce((sum, r) => sum + r.marks, 0),
        prompt: seqPrompt.trim(),
        modelAnswer: seqModelAnswer.trim() || 'Review model answer.',
        rubric: seqRubric,
      };
    } else if (format === 'CLASH') {
      const cols = clashColsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      const c1 = cols[0] || 'Mechanism';
      const c2 = cols[1] || 'Key Clue';
      const rows: ClashRow[] = clashEntities.map((e) => ({
        entity: e.entity.trim() || 'Entity',
        columns: {
          [c1]: e.col1.trim() || '—',
          ...(cols.length > 1 ? { [c2]: e.col2.trim() || '—' } : {}),
        },
        confusableNote: e.note.trim() || undefined,
      }));
      card = {
        ...base,
        id: `manual-clash-${ts}`,
        format: 'CLASH',
        deckTitle: title.trim() || 'Compare & Clash',
        columns: cols.length > 1 ? [c1, c2] : [c1],
        rows,
        clues: clashClues.map((c, idx) => ({
          id: `mc-${ts}-${idx}`,
          prompt: c.prompt.trim(),
          correctEntity: rows[c.correctIdx]?.entity ?? rows[0].entity,
          explanation: c.explanation.trim() || 'Matches key differentiating feature.',
        })),
        summaryTip: clashTip.trim() || undefined,
      };
    } else {
      card = {
        ...base,
        id: `manual-fc-${ts}`,
        format: 'FLASHCARD',
        cardStyle: fcStyle,
        frontPrompt: fcFront.trim(),
        clozeTemplate: fcStyle === 'cloze' ? fcFront.trim() : undefined,
        backExplanation: fcBack.trim() || 'Review explanation.',
        hint: fcHint.trim() || undefined,
        pearl: fcPearl.trim() || undefined,
      };
    }

    const errs = validateCardFormat(card);
    if (errs.length > 0) {
      setError(errs[0]);
      return;
    }
    onAddCards([card], `Saved ${format} card "${card.title}"`);
    setTitle('');
  };

  return (
    <section className="rounded-3xl mc-card p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-mc-ink dark:text-mc-ink">
            Manual Card Builder
          </h3>
          <p className="text-xs text-mc-muted dark:text-mc-muted">
            All 6 MBBS formats supported with strict A–E MTF, A–D SBAQ, and mark-by-mark rubrics.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-semibold text-mc-sub hover:text-mc-ink dark:text-mc-sub inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Close panel
        </button>
      </div>

      {/* Format Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-1.5"
          role="radiogroup"
          aria-label="Select card format"
        >
          {(
            ['MTF', 'SBAQ', 'SEQ', 'OSPE', 'CLASH', 'FLASHCARD'] as StudyFormat[]
          ).map((fmt) => {
            const lockedFmt = !isPro && isProStudyFormat(fmt);
            return (
              <button
                key={fmt}
                type="button"
                role="radio"
                aria-checked={format === fmt}
                onClick={() => {
                  if (lockedFmt) {
                    openUpgradeModal(`${fmt} Card Builder`);
                    return;
                  }
                  setFormat(fmt);
                  setError(null);
                }}
                className={`min-h-[40px] sm:min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  format === fmt
                    ? 'mc-btn-primary border-transparent shadow-xs'
                    : 'bg-mc-panel text-mc-sub border-mc-line-strong hover:border-mc-accent dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong dark:hover:border-mc-link'
                }`}
              >
                <span>{fmt}</span>
                {lockedFmt && <ProBadge size="xs" />}
              </button>
            );
          })}
        </div>

        {format === 'FLASHCARD' && (
          <button
            type="button"
            role="switch"
            aria-checked={bulkMode}
            onClick={() => setBulkMode((v) => !v)}
            className={`min-h-[40px] sm:min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border cursor-pointer ${
              bulkMode
                ? 'mc-pill-sage'
                : 'bg-mc-panel text-mc-sub border-mc-line-strong dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong'
            }`}
          >
            Bulk Flashcards: {bulkMode ? 'ON' : 'OFF'}
          </button>
        )}
      </div>

      {/* Shared Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
        <div className="min-w-0">
          <label
            htmlFor="manual-module"
            className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
          >
            Block / Module
          </label>
          <select
            id="manual-module"
            value={module}
            onChange={(e) => {
              const nextMod = e.target.value as ModuleId;
              const prevDefault =
                lectures.find((l) => l.module === module)?.title ??
                `${module} Custom Lecture`;
              setModule(nextMod);
              if (!lectureTitle.trim() || lectureTitle === prevDefault) {
                const nextFirst = lectures.find((l) => l.module === nextMod);
                setLectureTitle(nextFirst?.title ?? `${nextMod} Custom Lecture`);
              }
            }}
            className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="manual-discipline"
            className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
          >
            Discipline
          </label>
          <select
            id="manual-discipline"
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value as DisciplineId)}
            className="w-full h-11 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
          >
            {DISCIPLINES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.id} — {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="manual-lecture"
            className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
          >
            Lecture Folder
          </label>
          <input
            id="manual-lecture"
            list="manual-lecture-list"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            placeholder={`e.g. ${module} Lecture 1`}
            className="w-full h-11 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted"
          />
          <datalist id="manual-lecture-list">
            {moduleLectures.map((l) => (
              <option key={l.id} value={l.title} />
            ))}
          </datalist>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="manual-verification"
            className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
          >
            Status &amp; High-Yield
          </label>
          <div className="flex items-center gap-2">
            <select
              id="manual-verification"
              value={verification}
              onChange={(e) =>
                setVerification(e.target.value as VerificationStatus)
              }
              className="flex-1 min-w-0 h-11 px-3 rounded-xl text-sm font-semibold bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
            >
              <option value="Verified">Verified</option>
              <option value="AI Draft">AI Draft</option>
            </select>
            <button
              type="button"
              role="switch"
              aria-checked={highYield}
              onClick={() => setHighYield((v) => !v)}
              className={`h-11 px-3.5 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                highYield
                  ? 'mc-pill-peach'
                  : 'bg-mc-panel text-mc-sub border-mc-line-strong dark:bg-mc-panel dark:text-mc-sub dark:border-mc-line-strong'
              }`}
            >
              High-Yield: {highYield ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {format === 'OSPE' ? (
        <Suspense
          fallback={
            <div className="mc-card rounded-2xl p-6 text-center text-xs text-mc-muted dark:text-mc-muted">
              Loading OSPE Pin Builder…
            </div>
          }
        >
          <SlideToOspeBuilder
            module={module}
            discipline={discipline}
            lectureTitle={lectureTitle}
            allowBuiltInDiagrams
            onSaveOspe={(ospeCard) =>
              onAddCards([ospeCard], `Saved OSPE station "${ospeCard.title}"`)
            }
          />
        </Suspense>
      ) : (
        <form onSubmit={handleSave} className="space-y-4">
          {!(format === 'FLASHCARD' && bulkMode) && (
            <div>
              <label
                htmlFor="manual-card-title"
                className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
              >
                Card Title
              </label>
              <input
                id="manual-card-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={`e.g. ${module} High-Yield ${format} Concept`}
                className="w-full h-11 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted"
              />
            </div>
          )}

          {/* 1. MTF (Strictly 5 Statements A-E) */}
          {format === 'MTF' && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="manual-mtf-stem"
                  className="block text-xs font-medium text-mc-sub dark:text-mc-sub mb-1"
                >
                  MTF Stem
                </label>
                <input
                  id="manual-mtf-stem"
                  type="text"
                  value={mtfStem}
                  onChange={(e) => setMtfStem(e.target.value)}
                  placeholder="e.g. Regarding the Circle of Willis:"
                  className="w-full h-11 px-3.5 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink placeholder:text-mc-muted dark:placeholder:text-mc-muted"
                />
              </div>
              <div className="space-y-2">
                {mtfStatements.map((stmt, idx) => (
                  <div
                    key={stmt.id}
                    className="rounded-xl p-3 bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-mc-link dark:text-mc-link">
                        Statement {stmt.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...mtfStatements];
                          next[idx] = { ...stmt, isTrue: !stmt.isTrue };
                          setMtfStatements(next);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          stmt.isTrue ? 'mc-pill-sage' : 'mc-pill-blush'
                        }`}
                      >
                        {stmt.isTrue ? 'TRUE' : 'FALSE'}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={stmt.text}
                      onChange={(e) => {
                        const next = [...mtfStatements];
                        next[idx] = { ...stmt, text: e.target.value };
                        setMtfStatements(next);
                      }}
                      placeholder={`Statement ${stmt.label} text`}
                      className="w-full h-9 px-3 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={stmt.trapWord ?? ''}
                        onChange={(e) => {
                          const next = [...mtfStatements];
                          next[idx] = {
                            ...stmt,
                            trapWord: e.target.value || undefined,
                          };
                          setMtfStatements(next);
                        }}
                        placeholder="Trap word (optional)"
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      <input
                        type="text"
                        value={stmt.rationale}
                        onChange={(e) => {
                          const next = [...mtfStatements];
                          next[idx] = { ...stmt, rationale: e.target.value };
                          setMtfStatements(next);
                        }}
                        placeholder="1-line rationale"
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. SBAQ (Strictly 4 Choices A-D) */}
          {format === 'SBAQ' && (
            <div className="space-y-3">
              <textarea
                rows={3}
                value={sbaqVignette}
                onChange={(e) => setSbaqVignette(e.target.value)}
                placeholder="Clinical vignette..."
                className="w-full p-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
              <input
                type="text"
                value={sbaqQuestion}
                onChange={(e) => setSbaqQuestion(e.target.value)}
                placeholder="Lead-in question"
                className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
              <div className="space-y-2">
                {sbaqOptions.map((opt, idx) => (
                  <div
                    key={opt.letter}
                    className="rounded-xl p-2.5 bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSbaqCorrect(opt.letter)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                          sbaqCorrect === opt.letter
                            ? 'mc-pill-sage'
                            : 'bg-white text-mc-sub dark:bg-mc-card dark:text-mc-sub border-mc-line-strong dark:border-mc-line-strong'
                        }`}
                      >
                        {opt.letter} {sbaqCorrect === opt.letter ? '✓' : ''}
                      </button>
                      <input
                        type="text"
                        value={opt.text}
                        onChange={(e) => {
                          const next = [...sbaqOptions];
                          next[idx] = { ...opt, text: e.target.value };
                          setSbaqOptions(next);
                        }}
                        placeholder={`Option ${opt.letter} text`}
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                    </div>
                    <input
                      type="text"
                      value={opt.rationale}
                      onChange={(e) => {
                        const next = [...sbaqOptions];
                        next[idx] = { ...opt, rationale: e.target.value };
                        setSbaqOptions(next);
                      }}
                      placeholder={`Rationale for ${opt.letter}`}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                  </div>
                ))}
              </div>
              <input
                type="text"
                value={sbaqPearl}
                onChange={(e) => setSbaqPearl(e.target.value)}
                placeholder="Clinical Pearl"
                className="w-full h-10 px-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
            </div>
          )}

          {/* 3. SEQ / SAQ / PBQ */}
          {format === 'SEQ' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {(['SEQ', 'SAQ', 'PBQ'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSeqKind(k)}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      seqKind === k
                        ? 'mc-pill-lavender'
                        : 'bg-mc-panel text-mc-sub dark:bg-mc-panel dark:text-mc-sub border-mc-line-strong dark:border-mc-line-strong'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                value={seqPrompt}
                onChange={(e) => setSeqPrompt(e.target.value)}
                placeholder="Question prompt..."
                className="w-full p-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
              <textarea
                rows={2}
                value={seqModelAnswer}
                onChange={(e) => setSeqModelAnswer(e.target.value)}
                placeholder="Model answer..."
                className="w-full p-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">
                    Mark-by-Mark Rubric ({seqRubric.reduce((s, r) => s + r.marks, 0)} marks)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSeqRubric((prev) => [
                        ...prev,
                        {
                          id: `sr-${Date.now()}`,
                          label: 'New rubric point',
                          marks: 1,
                          keywords: ['keyword'],
                        },
                      ])
                    }
                    className="text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                </div>
                {seqRubric.map((pt, idx) => (
                  <div
                    key={pt.id}
                    className="rounded-xl p-2.5 bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pt.label}
                        onChange={(e) => {
                          const next = [...seqRubric];
                          next[idx] = { ...pt, label: e.target.value };
                          setSeqRubric(next);
                        }}
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={pt.marks}
                        onChange={(e) => {
                          const next = [...seqRubric];
                          next[idx] = {
                            ...pt,
                            marks: Math.max(1, Number(e.target.value) || 1),
                          };
                          setSeqRubric(next);
                        }}
                        className="w-14 h-8 px-2 rounded-lg text-xs font-mono text-center bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      {seqRubric.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setSeqRubric(seqRubric.filter((_, i) => i !== idx))
                          }
                          className="p-1 text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer"
                          aria-label="Remove rubric point"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={pt.keywords.join(', ')}
                      onChange={(e) => {
                        const next = [...seqRubric];
                        next[idx] = {
                          ...pt,
                          keywords: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setSeqRubric(next);
                      }}
                      placeholder="Keywords (comma-separated)"
                      className="w-full h-8 px-2.5 rounded-lg text-xs font-mono bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. CLASH */}
          {format === 'CLASH' && (
            <div className="space-y-3">
              <input
                type="text"
                value={clashColsText}
                onChange={(e) => setClashColsText(e.target.value)}
                placeholder="Comparison columns (comma-separated, e.g. Mechanism, Key Clue)"
                className="w-full h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">
                    Confusable Entities ({clashEntities.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setClashEntities((prev) => [
                        ...prev,
                        {
                          entity: `Condition ${String.fromCharCode(65 + prev.length)}`,
                          col1: '',
                          col2: '',
                          note: '',
                        },
                      ])
                    }
                    className="text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Entity
                  </button>
                </div>
                {clashEntities.map((ent, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-4 gap-2 rounded-xl p-2.5 bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line"
                  >
                    <input
                      type="text"
                      value={ent.entity}
                      onChange={(e) => {
                        const next = [...clashEntities];
                        next[idx] = { ...ent, entity: e.target.value };
                        setClashEntities(next);
                      }}
                      placeholder="Entity name"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <input
                      type="text"
                      value={ent.col1}
                      onChange={(e) => {
                        const next = [...clashEntities];
                        next[idx] = { ...ent, col1: e.target.value };
                        setClashEntities(next);
                      }}
                      placeholder="Column 1 value"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <input
                      type="text"
                      value={ent.col2}
                      onChange={(e) => {
                        const next = [...clashEntities];
                        next[idx] = { ...ent, col2: e.target.value };
                        setClashEntities(next);
                      }}
                      placeholder="Column 2 value"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <input
                      type="text"
                      value={ent.note}
                      onChange={(e) => {
                        const next = [...clashEntities];
                        next[idx] = { ...ent, note: e.target.value };
                        setClashEntities(next);
                      }}
                      placeholder="Confusable note"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Rapid-Fire Clues</span>
                  <button
                    type="button"
                    onClick={() =>
                      setClashClues((prev) => [
                        ...prev,
                        { prompt: '', correctIdx: 0, explanation: '' },
                      ])
                    }
                    className="text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Clue
                  </button>
                </div>
                {clashClues.map((cl, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl p-2.5 bg-mc-panel dark:bg-mc-panel border border-mc-line dark:border-mc-line"
                  >
                    <input
                      type="text"
                      value={cl.prompt}
                      onChange={(e) => {
                        const next = [...clashClues];
                        next[idx] = { ...cl, prompt: e.target.value };
                        setClashClues(next);
                      }}
                      placeholder="Clue prompt"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <select
                      value={cl.correctIdx}
                      onChange={(e) => {
                        const next = [...clashClues];
                        next[idx] = {
                          ...cl,
                          correctIdx: Number(e.target.value),
                        };
                        setClashClues(next);
                      }}
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    >
                      {clashEntities.map((ent, eIdx) => (
                        <option key={eIdx} value={eIdx}>
                          {ent.entity || `Entity ${eIdx + 1}`}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={cl.explanation}
                      onChange={(e) => {
                        const next = [...clashClues];
                        next[idx] = { ...cl, explanation: e.target.value };
                        setClashClues(next);
                      }}
                      placeholder="Explanation"
                      className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                    />
                  </div>
                ))}
              </div>
              <input
                type="text"
                value={clashTip}
                onChange={(e) => setClashTip(e.target.value)}
                placeholder="High-yield summary tip (optional)"
                className="w-full h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
              />
            </div>
          )}

          {/* 5. FLASHCARD (Single & Bulk) */}
          {format === 'FLASHCARD' &&
            (bulkMode ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-mc-sub dark:text-mc-sub">
                    One card per line: <code>Front :: Back</code>,{' '}
                    <code>Front | Back</code>, or <code>{'Sentence with {{cloze}}'}</code>
                  </span>
                  <span className="font-mono font-bold text-[#266042] dark:text-[#8BE2B6] tabular-nums">
                    {parsedBulkCount} cards ready
                  </span>
                </div>
                <textarea
                  rows={6}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={
                    'Foramen rotundum transmits? :: CN V2 (Maxillary nerve)\nLoop diuretics inhibit {{NKCC2}} in the thick ascending limb.'
                  }
                  className="w-full p-3.5 rounded-2xl text-sm font-mono bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex gap-2">
                  {(['cloze', 'flip'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setFcStyle(st)}
                      className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer capitalize ${
                        fcStyle === st
                          ? 'mc-pill-sky'
                          : 'bg-mc-panel text-mc-sub dark:bg-mc-panel dark:text-mc-sub border-mc-line-strong dark:border-mc-line-strong'
                      }`}
                    >
                      {st === 'cloze' ? 'Cloze ({{blank}})' : 'Flip Card'}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  value={fcFront}
                  onChange={(e) => setFcFront(e.target.value)}
                  placeholder={
                    fcStyle === 'cloze'
                      ? 'e.g. CN V2 exits via {{Foramen Rotundum}}.'
                      : 'Front question prompt...'
                  }
                  className="w-full p-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                />
                <textarea
                  rows={2}
                  value={fcBack}
                  onChange={(e) => setFcBack(e.target.value)}
                  placeholder="Back explanation..."
                  className="w-full p-3 rounded-xl text-sm bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={fcHint}
                    onChange={(e) => setFcHint(e.target.value)}
                    placeholder="Hint (optional)"
                    className="h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                  />
                  <input
                    type="text"
                    value={fcPearl}
                    onChange={(e) => setFcPearl(e.target.value)}
                    placeholder="Clinical Pearl (optional)"
                    className="h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                  />
                </div>
              </div>
            ))}

          {error && (
            <p
              role="alert"
              className="text-xs font-semibold text-[#9C365C] dark:text-[#F9ADC7]"
            >
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold cursor-pointer"
            >
              {format === 'FLASHCARD' && bulkMode
                ? `Create ${parsedBulkCount || ''} Bulk Flashcards`
                : `Save ${format} Card`}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
