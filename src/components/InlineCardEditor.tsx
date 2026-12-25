import { useState } from 'react';
import { ImagePlus, Plus, Trash2, X } from 'lucide-react';
import type {
  OspeDiagramId,
  OspeLabRow,
  StudyCard,
  VerificationStatus,
} from '../types/medchamp';
import { validateCardFormat } from '../utils/studyLogic';
import { OSPE_DIAGRAM_TITLES } from './ospeSvgs';

interface InlineCardEditorProps {
  card: StudyCard;
  onSave: (updated: StudyCard) => void;
  onClose: () => void;
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const webp = canvas.toDataURL('image/webp', 0.82);
        resolve(webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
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
      const dataUrl = await compressImageToDataUrl(file);
      setDraft({
        ...draft,
        diagramType: 'custom-image',
        mediaKind: 'uploaded_image',
        imageUrl: dataUrl,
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
        <div className="px-5 py-4 border-b border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30] flex items-center justify-between gap-3 shrink-0">
          <div>
            <h3 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Edit {draft.format} Card
            </h3>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
              Changes save immediately to your library and current session.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-[#4C688C] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#96B2D6] dark:hover:text-[#EDF4FF] dark:hover:bg-[#172A46] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm">
          {/* Common Metadata */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                Title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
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
                  className="h-9 px-3 rounded-xl text-xs font-semibold bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                    : 'bg-[#F6FAFF] dark:bg-[#122138] border-[#C7DDF6] dark:border-[#32548A] text-[#4C688C] dark:text-[#96B2D6]'
                }`}
              >
                High-Yield: {draft.highYield ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* MTF Editor (Strictly 5 Statements A-E) */}
          {draft.format === 'MTF' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  MTF Stem
                </label>
                <textarea
                  rows={2}
                  value={draft.stem}
                  onChange={(e) => setDraft({ ...draft, stem: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                  Statements (Strictly 5: A–E)
                </span>
                {draft.statements.map((stmt, idx) => (
                  <div
                    key={stmt.id}
                    className="rounded-xl p-3 bg-[#F6FAFF] dark:bg-[#122138] border border-[#D2E4F8] dark:border-[#26416B] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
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
                      className="w-full h-9 px-3 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                        className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SBAQ Editor (Strictly 4 Choices A-D) */}
          {draft.format === 'SBAQ' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Clinical Vignette
                </label>
                <textarea
                  rows={3}
                  value={draft.vignette}
                  onChange={(e) => setDraft({ ...draft, vignette: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Question
                </label>
                <input
                  type="text"
                  value={draft.question}
                  onChange={(e) => setDraft({ ...draft, question: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                  Options (Strictly 4: A–D)
                </span>
                {draft.options.map((opt, idx) => (
                  <div
                    key={opt.letter}
                    className="rounded-xl p-2.5 bg-[#F6FAFF] dark:bg-[#122138] border border-[#D2E4F8] dark:border-[#26416B] space-y-1.5"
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
                            : 'bg-white dark:bg-[#172A46] border-[#C7DDF6] dark:border-[#32548A] text-[#4C688C] dark:text-[#96B2D6]'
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
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Clinical Pearl
                </label>
                <input
                  type="text"
                  value={draft.clinicalPearl}
                  onChange={(e) =>
                    setDraft({ ...draft, clinicalPearl: e.target.value })
                  }
                  className="w-full h-9 px-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
            </div>
          )}

          {/* SEQ / SAQ / PBQ Editor */}
          {draft.format === 'SEQ' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Question Prompt
                </label>
                <textarea
                  rows={3}
                  value={draft.prompt}
                  onChange={(e) => setDraft({ ...draft, prompt: e.target.value })}
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Model Answer
                </label>
                <textarea
                  rows={3}
                  value={draft.modelAnswer}
                  onChange={(e) =>
                    setDraft({ ...draft, modelAnswer: e.target.value })
                  }
                  className="w-full p-3 rounded-xl text-xs sm:text-sm bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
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
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                </div>
                {draft.rubric.map((pt, idx) => (
                  <div
                    key={pt.id}
                    className="rounded-xl p-2.5 bg-[#F6FAFF] dark:bg-[#122138] border border-[#D2E4F8] dark:border-[#26416B] space-y-1.5"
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
                        className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                        className="w-14 h-8 px-2 rounded-lg text-xs font-mono text-center bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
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
                      className="w-full h-8 px-2.5 rounded-lg text-xs font-mono bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OSPE Editor */}
          {draft.format === 'OSPE' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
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
                    className="w-full h-9 px-2.5 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                  >
                    {(Object.keys(OSPE_DIAGRAM_TITLES) as OspeDiagramId[]).map((id) => (
                      <option key={id} value={id}>
                        {OSPE_DIAGRAM_TITLES[id]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                    Upload Station Image
                  </label>
                  <label className="h-9 px-3 rounded-xl bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-2 cursor-pointer w-full justify-center">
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
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Station Prompt / Scenario
                </label>
                <textarea
                  rows={2}
                  value={draft.stationPrompt}
                  onChange={(e) =>
                    setDraft({ ...draft, stationPrompt: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>

              {draft.labRows.length > 0 && (
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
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
                        className="h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = { ...row, value: e.target.value };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                      />
                      <input
                        type="text"
                        value={row.reference ?? ''}
                        onChange={(e) => {
                          const next = [...draft.labRows];
                          next[idx] = { ...row, reference: e.target.value };
                          setDraft({ ...draft, labRows: next });
                        }}
                        className="h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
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
                        className="h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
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
                <span className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                  Sub-Questions
                </span>
                {draft.subQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl p-2.5 bg-[#F6FAFF] dark:bg-[#122138] border border-[#D2E4F8] dark:border-[#26416B] space-y-1.5"
                  >
                    <input
                      type="text"
                      value={q.prompt}
                      onChange={(e) => {
                        const next = [...draft.subQuestions];
                        next[idx] = { ...q, prompt: e.target.value };
                        setDraft({ ...draft, subQuestions: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
                    />
                    <input
                      type="text"
                      value={q.expectedAnswer}
                      onChange={(e) => {
                        const next = [...draft.subQuestions];
                        next[idx] = { ...q, expectedAnswer: e.target.value };
                        setDraft({ ...draft, subQuestions: next });
                      }}
                      className="w-full h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CLASH Editor */}
          {draft.format === 'CLASH' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Deck Title
                </label>
                <input
                  type="text"
                  value={draft.deckTitle}
                  onChange={(e) => setDraft({ ...draft, deckTitle: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Memory Hook
                </label>
                <input
                  type="text"
                  value={draft.summaryTip ?? ''}
                  onChange={(e) => setDraft({ ...draft, summaryTip: e.target.value })}
                  className="w-full h-9 px-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                />
              </div>
            </div>
          )}

          {/* FLASHCARD Editor */}
          {draft.format === 'FLASHCARD' && (
            <div className="space-y-3 pt-2 border-t border-[#D2E4F8] dark:border-[#26416B]">
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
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
                  className="h-9 px-3 rounded-xl text-xs font-semibold bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                >
                  <option value="cloze">Cloze Deletion</option>
                  <option value="flip">Flip Card</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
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
                  className="w-full p-2.5 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Back Explanation
                </label>
                <textarea
                  rows={2}
                  value={draft.backExplanation}
                  onChange={(e) =>
                    setDraft({ ...draft, backExplanation: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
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
                  className="h-9 px-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
                />
                <input
                  type="text"
                  placeholder="Clinical Pearl (optional)"
                  value={draft.pearl ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, pearl: e.target.value || undefined })
                  }
                  className="h-9 px-3 rounded-xl text-xs bg-[#F6FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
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

        <div className="px-5 py-3.5 border-t border-[#D2E4F8] dark:border-[#26416B] bg-[#F6FAFF] dark:bg-[#0E1B30] flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 rounded-xl text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] hover:bg-[#EAF3FE] dark:hover:bg-[#172A46] cursor-pointer"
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
