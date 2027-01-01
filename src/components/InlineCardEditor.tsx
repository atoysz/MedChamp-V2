import { useState } from 'react';
import { ImagePlus, Plus, Trash2, X } from 'lucide-react';
import type {
  OspeDiagramId,
  OspeLabRow,
  StudyCard,
  VerificationStatus,
} from '../types/medchamp';
import { storeOspeImage } from '../utils/ospeImageStorage';
import { validateCardFormat } from '../utils/studyLogic';
import { OSPE_DIAGRAM_TITLES } from './ospeSvgs';

interface InlineCardEditorProps {
  card: StudyCard;
  onSave: (updated: StudyCard) => void;
  onClose: () => void;
}

export default function InlineCardEditor({
  card,
  onSave,
  onClose,
}: InlineCardEditorProps) {
  const [draft, setDraft] = useState<StudyCard>(() => structuredClone(card));
  const [errors, setErrors] = useState<string[]>([]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCardFormat(draft);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave(draft);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || draft.format !== 'OSPE') return;
    try {
      const stored = await storeOspeImage(file);
      setDraft({
        ...draft,
        diagramType: 'custom-image',
        mediaKind: 'uploaded_image',
        imageUrl: stored.imageUrl,
      });
    } catch {
      setErrors(['Failed to process uploaded image.']);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#091323]/65 dark:bg-[#050B16]/80 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Inline Card Editor"
    >
      <form
        onSubmit={handleSave}
        className="w-full sm:max-w-2xl max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl mc-card-elevated overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-mc-line dark:border-mc-line bg-mc-panel dark:bg-mc-well flex items-center justify-between gap-3 shrink-0">
          <div>
            <h3 className="text-base font-bold text-mc-ink dark:text-mc-ink">
              Edit {draft.format} Card
            </h3>
            <p className="text-xs text-mc-muted dark:text-mc-muted">
              Changes save immediately to your library and current session.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-mc-muted hover:text-mc-ink hover:bg-mc-well dark:text-mc-muted dark:hover:text-mc-ink dark:hover:bg-mc-panel cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm">
          {/* Common Metadata */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                Title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Verification Status
                </label>
                <select
                  value={draft.verification}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      verification: e.target.value as VerificationStatus,
                    })
                  }
                  className="h-9 px-3 rounded-xl text-xs font-semibold bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                >
                  <option value="Verified">Verified</option>
                  <option value="AI Draft">AI Draft</option>
                </select>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={draft.highYield}
                onClick={() => setDraft({ ...draft, highYield: !draft.highYield })}
                className={`mt-5 h-9 px-3.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  draft.highYield
                    ? 'mc-pill-peach'
                    : 'bg-mc-panel dark:bg-mc-card border-mc-line-strong dark:border-mc-line-strong text-mc-muted dark:text-mc-muted'
                }`}
              >
                High-Yield: {draft.highYield ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* MTF Editor (Strictly 5 Statements A-E) */}
          {draft.format === 'MTF' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  MTF Stem
                </label>
                <textarea
                  rows={2}
                  value={draft.stem}
                  onChange={(e) => setDraft({ ...draft, stem: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                  Statements (Strictly 5: A–E)
                </span>
                {draft.statements.map((stmt, idx) => (
                  <div
                    key={stmt.id}
                    className="rounded-xl p-3 bg-mc-panel dark:bg-mc-card border border-mc-line dark:border-mc-line space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-mc-link dark:text-mc-link">
                        Statement {String.fromCharCode(65 + idx)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...draft.statements];
                          next[idx] = { ...stmt, isTrue: !stmt.isTrue };
                          setDraft({ ...draft, statements: next });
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
                        const next = [...draft.statements];
                        next[idx] = { ...stmt, text: e.target.value };
                        setDraft({ ...draft, statements: next });
                      }}
                      className="w-full h-9 px-3 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Trap word (optional)"
                        value={stmt.trapWord ?? ''}
                        onChange={(e) => {
                          const next = [...draft.statements];
                          next[idx] = {
                            ...stmt,
                            trapWord: e.target.value || undefined,
                          };
                          setDraft({ ...draft, statements: next });
                        }}
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                      <input
                        type="text"
                        placeholder="Rationale"
                        value={stmt.rationale}
                        onChange={(e) => {
                          const next = [...draft.statements];
                          next[idx] = { ...stmt, rationale: e.target.value };
                          setDraft({ ...draft, statements: next });
                        }}
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SBAQ Editor (Strictly 4 Choices A-D) */}
          {draft.format === 'SBAQ' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Clinical Vignette
                </label>
                <textarea
                  rows={3}
                  value={draft.vignette}
                  onChange={(e) => setDraft({ ...draft, vignette: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Question
                </label>
                <input
                  type="text"
                  value={draft.question}
                  onChange={(e) => setDraft({ ...draft, question: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                  Options (Strictly 4: A–D)
                </span>
                {draft.options.map((opt, idx) => (
                  <div
                    key={opt.letter}
                    className="rounded-xl p-2.5 bg-mc-panel dark:bg-mc-card border border-mc-line dark:border-mc-line space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, correctLetter: opt.letter })
                        }
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                          draft.correctLetter === opt.letter
                            ? 'mc-pill-sage'
                            : 'bg-white dark:bg-mc-panel border-mc-line-strong dark:border-mc-line-strong text-mc-muted dark:text-mc-muted'
                        }`}
                      >
                        {opt.letter} {draft.correctLetter === opt.letter ? '✓' : ''}
                      </button>
                      <input
                        type="text"
                        value={opt.text}
                        onChange={(e) => {
                          const next = [...draft.options];
                          next[idx] = { ...opt, text: e.target.value };
                          setDraft({ ...draft, options: next });
                        }}
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Option rationale"
                      value={opt.rationale}
                      onChange={(e) => {
                        const next = [...draft.options];
                        next[idx] = { ...opt, rationale: e.target.value };
                        setDraft({ ...draft, options: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Clinical Pearl
                </label>
                <input
                  type="text"
                  value={draft.clinicalPearl}
                  onChange={(e) =>
                    setDraft({ ...draft, clinicalPearl: e.target.value })
                  }
                  className="w-full h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>
            </div>
          )}

          {/* SEQ / SAQ / PBQ Editor */}
          {draft.format === 'SEQ' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Question Prompt
                </label>
                <textarea
                  rows={3}
                  value={draft.prompt}
                  onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Model Answer
                </label>
                <textarea
                  rows={3}
                  value={draft.modelAnswer}
                  onChange={(e) =>
                    setDraft({ ...draft, modelAnswer: e.target.value })
                  }
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-mc-sub dark:text-mc-sub">
                    Mark-by-Mark Rubric
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        rubric: [
                          ...draft.rubric,
                          {
                            id: `r-${Date.now()}`,
                            label: 'New rubric point',
                            keywords: ['keyword'],
                            marks: 1,
                          },
                        ],
                      })
                    }
                    className="text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                </div>
                {draft.rubric.map((pt, idx) => (
                  <div
                    key={pt.id}
                    className="rounded-xl p-2.5 bg-mc-panel dark:bg-mc-card border border-mc-line dark:border-mc-line space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={pt.label}
                        onChange={(e) => {
                          const next = [...draft.rubric];
                          next[idx] = { ...pt, label: e.target.value };
                          setDraft({ ...draft, rubric: next });
                        }}
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={pt.marks}
                        onChange={(e) => {
                          const next = [...draft.rubric];
                          next[idx] = {
                            ...pt,
                            marks: Math.max(1, Number(e.target.value) || 1),
                          };
                          setDraft({ ...draft, rubric: next });
                        }}
                        className="w-14 h-8 px-2 rounded-lg text-xs font-mono text-center bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                      />
                      {draft.rubric.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              rubric: draft.rubric.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-1.5 text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer"
                          aria-label="Remove rubric point"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Keywords (comma-separated)"
                      value={pt.keywords.join(', ')}
                      onChange={(e) => {
                        const next = [...draft.rubric];
                        next[idx] = {
                          ...pt,
                          keywords: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setDraft({ ...draft, rubric: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs font-mono bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OSPE Editor */}
          {draft.format === 'OSPE' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                    Station Diagram / SVG
                  </label>
                  <select
                    value={draft.diagramType}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        diagramType: e.target.value as OspeDiagramId,
                      })
                    }
                    className="w-full h-9 px-2.5 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                  >
                    {(Object.keys(OSPE_DIAGRAM_TITLES) as OspeDiagramId[]).map((id) => (
                      <option key={id} value={id}>
                        {OSPE_DIAGRAM_TITLES[id]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                    Upload Station Image
                  </label>
                  <label className="h-9 px-3 rounded-xl bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-xs font-semibold text-mc-link dark:text-mc-link inline-flex items-center gap-2 cursor-pointer w-full justify-center">
                    <ImagePlus className="w-4 h-4" />
                    <span>{draft.imageUrl ? 'Replace Image' : 'Choose Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Station Prompt / Scenario
                </label>
                <textarea
                  rows={2}
                  value={draft.stationPrompt}
                  onChange={(e) =>
                    setDraft({ ...draft, stationPrompt: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong text-mc-ink dark:text-mc-ink"
                />
              </div>

              {draft.labRows.length > 0 && (
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                    Lab / Culture Rows
                  </span>
                  {draft.labRows.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-4 gap-1.5">
                      <input
                        type="text"
                        value={row.parameter}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = { ...row, parameter: e.target.value };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = { ...row, value: e.target.value };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      <input
                        type="text"
                        value={row.reference ?? ''}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = { ...row, reference: e.target.value };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      />
                      <select
                        value={row.flag}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = {
                            ...row,
                            flag: e.target.value as OspeLabRow['flag'],
                          };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                      >
                        <option value="High">High</option>
                        <option value="Low">Low</option>
                        <option value="Pos">Pos</option>
                        <option value="Normal">Normal</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-mc-sub dark:text-mc-sub">
                  Sub-Questions
                </span>
                {draft.subQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl p-2.5 bg-mc-panel dark:bg-mc-card border border-mc-line dark:border-mc-line space-y-1.5"
                  >
                    <input
                      type="text"
                      value={q.prompt}
                      onChange={(e) => {
                        const next = [...draft.subQuestions];
                        next[idx] = { ...q, prompt: e.target.value };
                        setDraft({ ...draft, subQuestions: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                    />
                    <input
                      type="text"
                      value={q.expectedAnswer}
                      onChange={(e) => {
                        const next = [...draft.subQuestions];
                        next[idx] = { ...q, expectedAnswer: e.target.value };
                        setDraft({ ...draft, subQuestions: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-mc-panel border border-mc-line-strong dark:border-mc-line-strong"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CLASH Editor */}
          {draft.format === 'CLASH' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Deck Title
                </label>
                <input
                  type="text"
                  value={draft.deckTitle}
                  onChange={(e) => setDraft({ ...draft, deckTitle: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Memory Hook
                </label>
                <input
                  type="text"
                  value={draft.summaryTip ?? ''}
                  onChange={(e) => setDraft({ ...draft, summaryTip: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
            </div>
          )}

          {/* FLASHCARD Editor */}
          {draft.format === 'FLASHCARD' && (
            <div className="space-y-3 pt-2 border-t border-mc-line dark:border-mc-line">
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Card Style
                </label>
                <select
                  value={draft.cardStyle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      cardStyle: e.target.value as 'flip' | 'cloze',
                    })
                  }
                  className="h-9 px-3 rounded-xl text-xs font-semibold bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                >
                  <option value="cloze">Cloze Deletion</option>
                  <option value="flip">Flip Card</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  {draft.cardStyle === 'cloze'
                    ? 'Cloze Template (use {{answer}})'
                    : 'Front Prompt'}
                </label>
                <textarea
                  rows={2}
                  value={
                    draft.cardStyle === 'cloze'
                      ? draft.clozeTemplate ?? ''
                      : draft.frontPrompt
                  }
                  onChange={(e) =>
                    draft.cardStyle === 'cloze'
                      ? setDraft({ ...draft, clozeTemplate: e.target.value })
                      : setDraft({ ...draft, frontPrompt: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-mc-sub dark:text-mc-sub mb-1">
                  Back Explanation
                </label>
                <textarea
                  rows={2}
                  value={draft.backExplanation}
                  onChange={(e) =>
                    setDraft({ ...draft, backExplanation: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Hint (optional)"
                  value={draft.hint ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, hint: e.target.value || undefined })
                  }
                  className="h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
                <input
                  type="text"
                  placeholder="Clinical Pearl (optional)"
                  value={draft.pearl ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, pearl: e.target.value || undefined })
                  }
                  className="h-9 px-3 rounded-xl text-xs bg-mc-panel dark:bg-mc-card border border-mc-line-strong dark:border-mc-line-strong"
                />
              </div>
            </div>
          )}

          {errors.length > 0 && (
            <div className="rounded-xl mc-pill-blush border p-3 space-y-1 text-xs">
              {errors.map((err, i) => (
                <p key={i}>{err}</p>
              ))}
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-mc-line dark:border-mc-line bg-mc-panel dark:bg-mc-well flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 rounded-xl text-xs font-semibold text-mc-sub dark:text-mc-sub hover:bg-mc-well dark:hover:bg-mc-panel cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[40px] px-5 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
