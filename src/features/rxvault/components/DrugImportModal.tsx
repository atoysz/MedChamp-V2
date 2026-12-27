import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileJson,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { DrugEntry } from '../types';
import {
  createSampleDrugPackJson,
  validateDrugPackJson,
} from '../utils/drugImporter';

export interface DrugImportModalProps {
  isOpen: boolean;
  existingDrugs: readonly DrugEntry[];
  seedDrugCount: number;
  customDrugCount: number;
  onImport: (newDrugs: DrugEntry[]) => void;
  onResetToSeed: () => void;
  onClose: () => void;
}

export function DrugImportModal({
  isOpen,
  existingDrugs,
  seedDrugCount,
  customDrugCount,
  onImport,
  onResetToSeed,
  onClose,
}: DrugImportModalProps) {
  const [rawJson, setRawJson] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [confirmingSeedReset, setConfirmingSeedReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  const preview = useMemo(() => {
    if (!rawJson.trim()) return null;
    return validateDrugPackJson(rawJson, existingDrugs);
  }, [rawJson, existingDrugs]);

  if (!isOpen) {
    return null;
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawJson(reader.result);
      }
    };
    reader.readAsText(file);
    // Reset input value so re-selecting the same file triggers onChange again
    event.target.value = '';
  };

  const handleDownloadSample = () => {
    const jsonText = createSampleDrugPackJson();
    const blob = new Blob([jsonText], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rxvault-uitm-drug-pack-sample.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleMerge = () => {
    if (!preview || preview.parseError || preview.newDrugs.length === 0) return;
    onImport(preview.newDrugs);
    setRawJson('');
    setFileName(null);
    setConfirmingSeedReset(false);
    onClose();
  };

  const handleConfirmResetToSeed = () => {
    onResetToSeed();
    setConfirmingSeedReset(false);
  };

  const canMerge =
    Boolean(preview) &&
    !preview?.parseError &&
    (preview?.newDrugs.length ?? 0) > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drug-import-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 md:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#091323]/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal (desktop) / Full-height bottom sheet (mobile) */}
      <div className="relative z-10 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#C7DDF6] bg-[#F9FAFD] shadow-2xl sm:h-auto sm:max-h-[88vh] sm:max-w-2xl sm:rounded-3xl dark:border-[#32548A] dark:bg-[#0E1B30]">
        {/* Mobile drag handle */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-[#C7DDF6] dark:bg-[#32548A]" />
        </div>

        {/* Sticky header */}
        <div className="border-b border-[#D2E4F8] bg-white/95 px-4 py-3.5 sm:px-6 sm:py-4 dark:border-[#26416B] dark:bg-[#122138]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                UiTM MBBS Curriculum Pack
              </div>
              <h2
                id="drug-import-title"
                className="mt-1 text-lg font-bold tracking-tight text-[#13294B] sm:text-xl dark:text-[#EDF4FF]"
              >
                Import Drug Pack (JSON)
              </h2>
              <p className="mt-0.5 text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                Upload or paste validated JSON to merge new drugs into your
                local Archive without duplicates.
              </p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close import modal"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] text-[#3C587A] transition-colors hover:bg-[#EAF3FE] hover:text-[#13294B] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:bg-[#1E3557] dark:hover:text-[#EDF4FF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          {/* Action bar: Upload JSON + Download Sample JSON Schema */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload JSON drug pack file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl mc-btn-primary px-3.5 py-2 text-xs font-semibold shadow-xs transition-colors"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Choose .json File
            </button>

            <button
              type="button"
              onClick={handleDownloadSample}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C7DDF6] bg-white px-3.5 py-2 text-xs font-semibold text-[#3C587A] transition-colors hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Sample JSON Schema
            </button>

            {fileName && (
              <span className="inline-flex items-center gap-1 rounded-full mc-pill-sage px-2.5 py-1 text-[11px] font-medium">
                Loaded: {fileName}
              </span>
            )}
          </div>

          {/* Paste JSON textarea */}
          <div className="rounded-xl border border-[#D7E3F4] bg-white/95 p-3.5 dark:border-[#26416B] dark:bg-[#122138]">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="rx-import-json-input"
                className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]"
              >
                Or paste JSON directly
              </label>
              {rawJson && (
                <button
                  type="button"
                  onClick={() => {
                    setRawJson('');
                    setFileName(null);
                  }}
                  className="inline-flex min-h-8 cursor-pointer items-center rounded-lg px-2 text-xs font-medium text-[#4C688C] hover:text-rose-600 dark:text-[#96B2D6] dark:hover:text-rose-300"
                >
                  Clear
                </button>
              )}
            </div>
            <textarea
              id="rx-import-json-input"
              rows={7}
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              spellCheck={false}
              placeholder='Paste JSON array [...] or { "drugs": [...] } using keys: genericName, drugClass, block, isPrototype, moa, pk, indications, adrs, contraindications, ddis, antidotes, examPearl'
              className="mt-2 w-full rounded-xl border border-[#C7DDF6] bg-[#F6FAFF] p-3 font-mono text-xs leading-relaxed text-[#13294B] placeholder:text-[#5C799B] focus:border-[#4F86E8] focus:ring-2 focus:ring-[#4F86E8]/25 focus:outline-none dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:placeholder:text-[#96B2D6]/80"
            />
          </div>

          {/* Validation & Preview Section */}
          {preview && (
            <div aria-live="polite" className="space-y-3">
              {preview.parseError ? (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-50/90 p-3.5 text-xs text-rose-900 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-100">
                  <AlertOctagon
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Unable to parse JSON pack</p>
                    <p className="mt-0.5">{preview.parseError}</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Clear preview count banner */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 ${
                      preview.newDrugs.length > 0
                        ? 'border-emerald-500/35 bg-emerald-50/85 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-500/12 dark:text-emerald-100'
                        : 'border-amber-500/35 bg-amber-50/85 text-amber-950 dark:border-amber-400/30 dark:bg-amber-500/12 dark:text-amber-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {preview.newDrugs.length > 0 ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-xs font-semibold tabular-nums sm:text-sm">
                        {preview.newDrugs.length} new drug
                        {preview.newDrugs.length === 1 ? '' : 's'},{' '}
                        {preview.duplicateNames.length} duplicate
                        {preview.duplicateNames.length === 1 ? '' : 's'} skipped
                      </span>
                    </div>
                    {preview.errors.length > 0 && (
                      <span className="inline-flex items-center rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                        {preview.errors.length} invalid
                      </span>
                    )}
                  </div>

                  {/* Preview of new drugs ready to merge */}
                  {preview.newDrugs.length > 0 && (
                    <div className="rounded-xl border border-[#D7E3F4] bg-white/95 p-3.5 dark:border-[#26416B] dark:bg-[#122138]">
                      <h3 className="text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                        Ready to Import ({preview.newDrugs.length})
                      </h3>
                      <ul className="mt-2 max-h-40 space-y-1.5 overflow-y-auto pr-1">
                        {preview.newDrugs.map((drug) => (
                          <li
                            key={drug.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D2E4F8] bg-[#F5FAFF] px-3 py-2 text-xs dark:border-[#26416B] dark:bg-[#0E1B30]"
                          >
                            <div className="min-w-0">
                              <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                                {drug.genericName}
                              </span>
                              <span className="ml-2 text-[#4C688C] dark:text-[#96B2D6]">
                                {drug.class}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {drug.isPrototype && (
                                <span className="inline-flex items-center gap-1 rounded-full mc-pill-sage px-2 py-0.5 text-[10px] font-semibold">
                                  <Sparkles
                                    className="h-2.5 w-2.5"
                                    aria-hidden="true"
                                  />
                                  Prototype
                                </span>
                              )}
                              <span className="inline-flex items-center rounded-full mc-pill-sky px-2 py-0.5 text-[10px] font-semibold">
                                {drug.systems[0]}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Skipped duplicates summary */}
                  {preview.duplicateNames.length > 0 && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-50/75 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-100">
                      <span className="font-semibold">
                        Skipped duplicates ({preview.duplicateNames.length}):{' '}
                      </span>
                      <span>{preview.duplicateNames.join(', ')}</span>
                    </div>
                  )}

                  {/* Schema validation errors */}
                  {preview.errors.length > 0 && (
                    <div className="rounded-xl border border-rose-500/35 bg-rose-50/85 p-3.5 dark:border-rose-400/30 dark:bg-rose-500/12">
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                        <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />
                        Schema Validation Issues ({preview.errors.length})
                      </h3>
                      <ul className="mt-2 max-h-40 space-y-2 overflow-y-auto text-xs text-rose-900 dark:text-rose-100">
                        {preview.errors.map((err) => (
                          <li
                            key={`${err.index}-${err.drugLabel}`}
                            className="rounded-lg border border-rose-500/20 bg-white/80 p-2 dark:bg-[#10203A]/80"
                          >
                            <span className="font-semibold">
                              Item #{err.index} ({err.drugLabel}):
                            </span>{' '}
                            {err.issues.join(' ')}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Reset to Built-in Seed section */}
          <div className="flex flex-col gap-2.5 rounded-xl border border-[#D7E3F4] bg-white/95 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#26416B] dark:bg-[#122138]">
            <div>
              <p className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                Formulary Seed Status
              </p>
              <p className="mt-0.5 text-[11px] text-[#4C688C] tabular-nums dark:text-[#96B2D6]">
                {seedDrugCount} built-in seed drugs · {customDrugCount} custom
                imported
              </p>
            </div>

            {!confirmingSeedReset ? (
              <button
                type="button"
                disabled={customDrugCount === 0}
                onClick={() => setConfirmingSeedReset(true)}
                className="inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-3 py-1.5 text-xs font-semibold text-[#3C587A] transition-colors hover:border-rose-500/40 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset to Built-in Seed
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-50 px-2.5 py-1.5 dark:border-rose-400/35 dark:bg-rose-500/15">
                <span className="text-xs font-semibold text-rose-700 dark:text-rose-200">
                  Remove {customDrugCount} imported?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmResetToSeed}
                  className="min-h-8 cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingSeedReset(false)}
                  className="min-h-8 cursor-pointer rounded-lg border border-[#C7DDF6] bg-white px-2.5 py-1 text-xs font-medium text-[#3C587A] hover:bg-[#EAF3FE] dark:border-[#32548A] dark:bg-[#122138] dark:text-[#C2D6F2]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sticky footer */}
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#D2E4F8] bg-white/95 px-4 py-3.5 sm:px-6 dark:border-[#26416B] dark:bg-[#122138]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-4 py-2 text-xs font-semibold text-[#3C587A] transition-colors hover:bg-[#EAF3FE] hover:text-[#13294B] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:bg-[#1E3557] dark:hover:text-[#EDF4FF]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canMerge}
            onClick={handleMerge}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl mc-btn-primary px-4 py-2 text-xs font-semibold shadow-xs transition-colors disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {canMerge
              ? `Merge ${preview!.newDrugs.length} New Drug${preview!.newDrugs.length === 1 ? '' : 's'}`
              : 'Merge into Archive'}
          </button>
        </div>
      </div>
    </div>
  );
}
