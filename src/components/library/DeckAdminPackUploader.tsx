import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  CloudUpload,
  FileJson,
  RefreshCw,
  Shuffle,
  Trash2,
} from 'lucide-react';
import type { ModuleId } from '../../types/medchamp';
import type { SharedPackRecord } from '../../utils/localDb';
import {
  parseAndPrepareJsonPacks,
  type BulkJsonPackParseResult,
  type PreparedSharedPack,
} from '../../utils/packUploader';

interface DeckAdminPackUploaderProps {
  publishedPacks: SharedPackRecord[];
  onPublishPacks: (packs: PreparedSharedPack[]) => Promise<void>;
  onDeletePack: (packId: string, moduleId: ModuleId) => Promise<void>;
  onRefreshPacks?: () => Promise<void>;
}

export default function DeckAdminPackUploader({
  publishedPacks,
  onPublishPacks,
  onDeletePack,
  onRefreshPacks,
}: DeckAdminPackUploaderProps) {
  const [open, setOpen] = useState(false);
  const [autoShuffleSbaq, setAutoShuffleSbaq] = useState(true);
  const [rawFiles, setRawFiles] = useState<Array<{ name: string; content: string }>>([]);
  const [preview, setPreview] = useState<BulkJsonPackParseResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const reparseFiles = (
    files: Array<{ name: string; content: string }>,
    shuffle: boolean
  ) => {
    if (files.length === 0) {
      setPreview(null);
      return;
    }
    const parsed = parseAndPrepareJsonPacks(files, {
      autoShuffleSbaq: shuffle,
    });
    setPreview(parsed);
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    setStatusMsg(null);
    const loaded: Array<{ name: string; content: string }> = [];
    for (const file of Array.from(fileList)) {
      try {
        const content = await file.text();
        loaded.push({ name: file.name, content });
      } catch {
        setErrorMsg(`Could not read "${file.name}".`);
      }
    }
    setRawFiles(loaded);
    reparseFiles(loaded, autoShuffleSbaq);
  };

  const handleToggleShuffle = (checked: boolean) => {
    setAutoShuffleSbaq(checked);
    if (rawFiles.length > 0) {
      reparseFiles(rawFiles, checked);
    }
  };

  const handlePublish = async () => {
    if (!preview || preview.packs.length === 0) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      await onPublishPacks(preview.packs);
      setStatusMsg(
        `Published ${preview.packs.length} pack${preview.packs.length === 1 ? '' : 's'} (${preview.totalValidCards} cards) to Firestore sharedPacks.`
      );
      setRawFiles([]);
      setPreview(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to publish JSON packs.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      aria-label="Deck Admin JSON Pack Uploader"
      className="rounded-2xl mc-card border-[#F3D4A7] dark:border-[#7C5924] overflow-hidden"
    >
      <div className="px-4 py-3 bg-[#FFF7EB]/80 dark:bg-[#332512]/50 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <span className="w-7 h-7 rounded-lg mc-pill-peach inline-flex items-center justify-center shrink-0">
            <CloudUpload className="w-4 h-4" />
          </span>
          <div>
            <span className="text-xs sm:text-sm font-bold text-[#13294B] dark:text-[#EDF4FF] block">
              Deck Admin · Upload JSON Pack(s)
            </span>
            <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
              1 compact Firestore doc per pack (≤50 cards) · {publishedPacks.length}{' '}
              published {publishedPacks.length === 1 ? 'pack' : 'packs'} cached
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#4C688C] dark:text-[#96B2D6] ml-1 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {onRefreshPacks && (
          <button
            type="button"
            disabled={busy}
            onClick={() => void onRefreshPacks()}
            className="min-h-[32px] px-2.5 rounded-lg bg-white/80 dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[11px] font-semibold text-[#3C587A] dark:text-[#C2D6F2] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            Sync Packs
          </button>
        )}
      </div>

      {open && (
        <div className="p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="min-h-[40px] px-4 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap">
              <FileJson className="w-4 h-4" />
              Select .json Pack File(s)
              <input
                type="file"
                multiple
                accept=".json,application/json"
                onChange={(e) => {
                  void handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
                className="sr-only"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoShuffleSbaq}
                onChange={(e) => handleToggleShuffle(e.target.checked)}
                className="w-4 h-4 rounded border-[#C7DDF6] accent-[#4F86E8]"
              />
              <Shuffle className="w-3.5 h-3.5 text-[#4F86E8] dark:text-[#82B8FF]" />
              Auto-shuffle SBAQ A–D options
            </label>
          </div>

          {statusMsg && (
            <div
              role="status"
              className="rounded-xl mc-pill-sage px-3.5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 w-full"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 w-full"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {preview && (
            <div className="rounded-2xl bg-[#F6FAFF] dark:bg-[#0E1B30]/70 border border-[#C7DDF6] dark:border-[#26416B] p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  Preview: {preview.packs.length}{' '}
                  {preview.packs.length === 1 ? 'Pack' : 'Packs'} ·{' '}
                  {preview.totalValidCards} valid cards
                  {preview.skippedCount > 0
                    ? ` · ${preview.skippedCount} skipped`
                    : ''}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(preview.byModule).map(([mod, count]) => (
                    <span
                      key={mod}
                      className="px-2 py-0.5 rounded-full mc-pill-sky text-[11px] font-mono font-semibold"
                    >
                      {mod}: {count}
                    </span>
                  ))}
                </div>
              </div>

              <div className="max-h-[180px] overflow-y-auto divide-y divide-[#E4EFFB] dark:divide-[#26416B]/60">
                {preview.packs.map((p) => (
                  <div
                    key={p.packId}
                    className="py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF] block truncate">
                        {p.title}
                      </span>
                      <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                        {p.module} · {p.discipline} · doc ID: {p.packId}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-bold text-[#1D4ED8] dark:text-[#82B8FF] shrink-0 tabular-nums">
                      {p.cardCount} cards
                    </span>
                  </div>
                ))}
              </div>

              {preview.warnings.length > 0 && (
                <div className="text-[11px] text-[#9C365C] dark:text-[#F9ADC7] space-y-0.5">
                  {preview.warnings.slice(0, 4).map((w, i) => (
                    <p key={i}>• {w}</p>
                  ))}
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRawFiles([]);
                    setPreview(null);
                  }}
                  className="min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  disabled={busy || preview.packs.length === 0}
                  onClick={() => void handlePublish()}
                  className="min-h-[36px] px-4 rounded-xl mc-btn-primary disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  {busy
                    ? 'Publishing...'
                    : `Publish ${preview.packs.length} ${
                        preview.packs.length === 1 ? 'Pack' : 'Packs'
                      } to Firestore`}
                </button>
              </div>
            </div>
          )}

          {publishedPacks.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-[#4C688C] dark:text-[#96B2D6]">
                Published Firestore Packs ({publishedPacks.length})
              </p>
              <div className="max-h-[160px] overflow-y-auto divide-y divide-[#E4EFFB] dark:divide-[#26416B]/60 rounded-xl border border-[#D2E4F8] dark:border-[#26416B] px-3">
                {publishedPacks.map((pack) => (
                  <div
                    key={pack.packId}
                    className="py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF] block truncate">
                        {pack.title}
                      </span>
                      <span className="text-[11px] text-[#5C799B] dark:text-[#96B2D6]">
                        {pack.module} · {pack.discipline} · {pack.cardCount} cards
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await onDeletePack(pack.packId, pack.module);
                          setStatusMsg(`Deleted pack "${pack.title}".`);
                        } catch (err) {
                          setErrorMsg(
                            err instanceof Error
                              ? err.message
                              : 'Failed to delete pack.'
                          );
                        } finally {
                          setBusy(false);
                        }
                      }}
                      aria-label={`Delete pack ${pack.title}`}
                      className="min-h-[30px] min-w-[30px] rounded-lg mc-pill-blush flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
