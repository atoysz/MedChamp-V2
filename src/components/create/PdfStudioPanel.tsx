import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  FileUp,
  KeyRound,
  LogIn,
  MapPin,
  ScanText,
  Sparkles,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../../data/seedData';
import type {
  DisciplineId,
  ModuleId,
  OspeCard,
  StudyCard,
  StudyFormat,
} from '../../types/medchamp';
import {
  getSessionGeminiKey,
  runGeminiVisionOcr,
  runStrictAiGenerate,
  setSessionGeminiKey,
} from '../../utils/aiClient';
import { ThinkingLoader } from '../ThinkingLoader';
import { generateFromLectureNotes } from '../../utils/lectureGenerator';
import {
  buildFullLectureText,
  extractLectureFile,
  renderPdfPagesForOcr,
  runOfflineOcrOnPages,
  type ExtractedLecture,
} from '../../utils/pdfExtractor';
import SlideToOspeBuilder from './SlideToOspeBuilder';
import { useProAccess } from '../../contexts/ProAccessContext';
import { isProStudyFormat } from '../../services/subscriptionService';
import { ProBadge } from '../ProFeatureGate';

interface PdfStudioPanelProps {
  activeModule: ModuleId;
  isSignedIn?: boolean;
  onSignIn?: () => void;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
  onClose: () => void;
}

const GENERATABLE_FORMATS: StudyFormat[] = [
  'MTF',
  'SBAQ',
  'SEQ',
  'CLASH',
  'FLASHCARD',
];

export default function PdfStudioPanel({
  activeModule,
  isSignedIn = false,
  onSignIn,
  onAddCards,
  onClose,
}: PdfStudioPanelProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [extracted, setExtracted] = useState<ExtractedLecture | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);

  const [lectureTitle, setLectureTitle] = useState('');
  const [pdfModule, setPdfModule] = useState<ModuleId>(activeModule);
  const [pdfDiscipline, setPdfDiscipline] = useState<DisciplineId>('ANA');
  const [fromPage, setFromPage] = useState(1);
  const [toPage, setToPage] = useState(1);

  const [subMode, setSubMode] = useState<'questions' | 'ospe'>('questions');
  const [selectedFormats, setSelectedFormats] = useState<StudyFormat[]>(() =>
    ['MTF', 'SBAQ']
  );
  const [questionCount, setQuestionCount] = useState(6);
  const [strictLectureOnly, setStrictLectureOnly] = useState(true);

  // OCR & AI state (sessionApiKey is held in React state only — never persisted)
  const [ocrOpen, setOcrOpen] = useState(false);
  const [ocrProgress, setOcrProgress] = useState<string | null>(null);
  const [ocrBusy, setOcrBusy] = useState(false);
  const [sessionApiKey, setSessionApiKeyState] = useState(() =>
    getSessionGeminiKey()
  );
  const updateSessionKey = (val: string) => {
    setSessionApiKeyState(val);
    setSessionGeminiKey(val);
  };
  const [showTextPreview, setShowTextPreview] = useState(false);

  const [generatingAi, setGeneratingAi] = useState(false);
  const [draftCards, setDraftCards] = useState<StudyCard[]>([]);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleFileSelected = async (file: File) => {
    setExtracting(true);
    setExtractError(null);
    setActionMessage(null);
    setDraftCards([]);
    try {
      const res = await extractLectureFile(file);
      setPdfFile(file);
      setExtracted(res);
      setLectureTitle(res.lectureTitle);
      setFromPage(1);
      setToPage(Math.max(1, res.pageCount));
      setOcrOpen(res.isScanned || res.scannedPageNumbers.length > 0);
    } catch (err) {
      setExtractError(
        err instanceof Error ? err.message : 'Failed to extract file.'
      );
    } finally {
      setExtracting(false);
    }
  };

  const getSelectedPages = () => {
    if (!extracted) return [];
    const lo = Math.max(1, Math.min(fromPage, toPage));
    const hi = Math.min(extracted.pageCount, Math.max(fromPage, toPage));
    return extracted.pages.filter(
      (p) => p.pageNumber >= lo && p.pageNumber <= hi
    );
  };

  const getOcrTargetPageNumbers = (): number[] => {
    if (!extracted) return [];
    if (extracted.scannedPageNumbers.length > 0) {
      return extracted.scannedPageNumbers.slice(0, 10);
    }
    const lo = Math.max(1, Math.min(fromPage, toPage));
    const hi = Math.min(extracted.pageCount, Math.max(fromPage, toPage));
    const nums: number[] = [];
    for (let p = lo; p <= hi && nums.length < 10; p += 1) nums.push(p);
    return nums;
  };

  const mergeOcrSlides = (ocrSlides: { pageNumber: number; text: string }[]) => {
    if (!extracted || ocrSlides.length === 0) return;
    const byPage = new Map(extracted.pages.map((p) => [p.pageNumber, p]));
    for (const s of ocrSlides) {
      const existing = byPage.get(s.pageNumber);
      byPage.set(s.pageNumber, {
        pageNumber: s.pageNumber,
        text: existing?.text ? `${existing.text}\n${s.text}` : s.text,
      });
    }
    const mergedPages = Array.from(byPage.values()).sort(
      (a, b) => a.pageNumber - b.pageNumber
    );
    const recognizedNums = new Set(ocrSlides.map((s) => s.pageNumber));
    const remainingScanned = extracted.scannedPageNumbers.filter(
      (n) => !recognizedNums.has(n)
    );
    setExtracted({
      ...extracted,
      pages: mergedPages,
      fullText: buildFullLectureText(mergedPages),
      scannedPageNumbers: remainingScanned,
      isScanned: remainingScanned.length > extracted.pageCount * 0.5,
    });
  };

  const handleOfflineOcr = async () => {
    if (!pdfFile || !extracted) return;
    const targets = getOcrTargetPageNumbers();
    if (targets.length === 0) return;
    setOcrBusy(true);
    setExtractError(null);
    setOcrProgress(`Initializing offline OCR (${targets.length} slides)...`);
    try {
      const ocrSlides = await runOfflineOcrOnPages(
        pdfFile,
        targets,
        (done, total, pageNum) => {
          setOcrProgress(`Offline OCR: Slide ${pageNum} (${done}/${total})`);
        }
      );
      mergeOcrSlides(ocrSlides);
      setOcrProgress(
        `Offline OCR complete: extracted text from ${ocrSlides.length} slide(s).`
      );
    } catch (err) {
      setExtractError(
        err instanceof Error ? err.message : 'Offline browser OCR failed.'
      );
      setOcrProgress(null);
    } finally {
      setOcrBusy(false);
    }
  };

  const handleVisionOcr = async () => {
    if (!pdfFile || !extracted) return;
    const targets = getOcrTargetPageNumbers().slice(0, 6);
    if (targets.length === 0) return;
    setOcrBusy(true);
    setExtractError(null);
    setOcrProgress(`Rendering ${targets.length} slide(s) for Gemini Vision OCR...`);
    try {
      const rendered = await renderPdfPagesForOcr(pdfFile, targets);
      const ocrSlides = await runGeminiVisionOcr(rendered, sessionApiKey);
      mergeOcrSlides(ocrSlides);
      setOcrProgress(
        `Gemini Vision OCR complete: transcribed ${ocrSlides.length} slide(s).`
      );
    } catch (err) {
      setExtractError(
        err instanceof Error ? err.message : 'Gemini Vision OCR failed.'
      );
      setOcrProgress(null);
    } finally {
      setOcrBusy(false);
    }
  };

  const handleGenerateOffline = () => {
    if (!extracted) return;
    setExtractError(null);
    setActionMessage(null);
    const effectiveFormats = isPro
      ? selectedFormats
      : selectedFormats.filter((f) => !isProStudyFormat(f));
    try {
      const pages = getSelectedPages();
      const generated = generateFromLectureNotes({
        pages: pages.length ? pages : extracted.pages,
        fileName: extracted.fileName,
        lectureTitle: lectureTitle || extracted.lectureTitle,
        module: pdfModule,
        discipline: pdfDiscipline,
        formats: effectiveFormats.length ? effectiveFormats : ['MTF', 'SBAQ'],
        count: questionCount,
      });
      setDraftCards(generated);
      setActionMessage(
        `Generated ${generated.length} AI Draft card(s) offline from ${extracted.fileName}. Review below and click Add to Library.`
      );
    } catch (err) {
      setExtractError(
        err instanceof Error ? err.message : 'Offline generation failed.'
      );
    }
  };

  const handleGenerateAi = async () => {
    if (!extracted) return;
    setExtractError(null);
    setActionMessage(null);
    setGeneratingAi(true);
    try {
      const pages = getSelectedPages();
      const rawText = buildFullLectureText(
        pages.length ? pages : extracted.pages
      );
      const generated = await runStrictAiGenerate({
        mode: 'from_pdf',
        rawText,
        fileName: extracted.fileName,
        formats: selectedFormats.length ? selectedFormats : ['MTF', 'SBAQ'],
        count: questionCount,
        strictLectureOnly,
        module: pdfModule,
        discipline: pdfDiscipline,
        lectureTitle: lectureTitle || extracted.lectureTitle,
        sessionApiKey,
      });
      if (generated.length === 0) {
        throw new Error('AI returned 0 items. Try Instant Offline generation.');
      }
      setDraftCards(generated);
      setActionMessage(
        `Generated ${generated.length} ${
          strictLectureOnly ? 'Strict Lecture-Only' : ''
        } AI Draft card(s). Review and add to Library.`
      );
    } catch (err) {
      setExtractError(
        err instanceof Error ? err.message : 'AI generation failed.'
      );
    } finally {
      setGeneratingAi(false);
    }
  };

  const toggleFormat = (fmt: StudyFormat) => {
    if (!isPro && isProStudyFormat(fmt)) {
      openUpgradeModal(`${fmt} Generation`);
      return;
    }
    setSelectedFormats((prev) =>
      prev.includes(fmt)
        ? prev.length > 1
          ? prev.filter((f) => f !== fmt)
          : prev
        : [...prev, fmt]
    );
  };

  return (
    <section className="rounded-3xl mc-card p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Upload Lecture PDF / Notes
          </h3>
          <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
            Client-side PDF text extraction, offline OCR, Gemini Vision OCR, and Slide-to-OSPE pin builder.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Close panel
        </button>
      </div>

      {/* Drag & Drop / File Picker */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if (file) void handleFileSelected(file);
        }}
        className="rounded-2xl border-2 border-dashed border-[#BED9F7] dark:border-[#32548A] bg-[#F5FAFF] dark:bg-[#172A46]/70 p-6 text-center space-y-3"
      >
        <FileUp className="w-8 h-8 mx-auto text-[#4F86E8] dark:text-[#82B8FF]" />
        {extracting ? (
          <p className="text-sm font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
            Extracting slides from file...
          </p>
        ) : extracted ? (
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#266042] dark:text-[#8BE2B6]">
              Loaded: {extracted.fileName}
            </p>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] tabular-nums">
              {extracted.pageCount} slide(s) · {extracted.fullText.length.toLocaleString()} characters extracted
              {extracted.scannedPageNumbers.length > 0
                ? ` · ${extracted.scannedPageNumbers.length} image/scanned slide(s) detected`
                : ''}
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
              Drag &amp; drop a lecture PDF, TXT, or Markdown file here
            </p>
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
              Runs 100% in your browser via pdfjs-dist &amp; Tesseract.js
            </p>
          </div>
        )}

        <label className="min-h-[40px] px-4 rounded-xl bg-white hover:bg-[#EAF3FE] dark:bg-[#122138] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-2 cursor-pointer">
          <FileUp className="w-3.5 h-3.5 text-[#4F86E8]" />
          <span>{extracted ? 'Choose Another File' : 'Select PDF / Notes File'}</span>
          <input
            type="file"
            accept=".pdf,.txt,.md,application/pdf,text/plain,text/markdown"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleFileSelected(file);
            }}
            className="sr-only"
          />
        </label>
      </div>

      {extractError && (
        <div
          role="alert"
          className="rounded-2xl mc-pill-blush p-3.5 text-xs font-semibold flex flex-wrap items-center justify-between gap-2.5"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{extractError}</span>
          </span>
          {!isSignedIn &&
            onSignIn &&
            /sign in|api key|authenticate/i.test(extractError) && (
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

      {extracted && (
        <div className="space-y-5">
          {/* Metadata & Slide Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 items-end">
            <div className="sm:col-span-2 lg:col-span-4 min-w-0">
              <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                Lecture Title
              </label>
              <input
                type="text"
                value={lectureTitle}
                onChange={(e) => setLectureTitle(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-2 grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  From
                </label>
                <input
                  type="number"
                  min={1}
                  max={extracted.pageCount}
                  value={fromPage}
                  onChange={(e) => setFromPage(Number(e.target.value) || 1)}
                  className="w-full h-11 px-2.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  To
                </label>
                <input
                  type="number"
                  min={1}
                  max={extracted.pageCount}
                  value={toPage}
                  onChange={(e) =>
                    setToPage(Number(e.target.value) || extracted.pageCount)
                  }
                  className="w-full h-11 px-2.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] tabular-nums"
                />
              </div>
            </div>

            <div className="lg:col-span-3 min-w-0">
              <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                Block / Module
              </label>
              <select
                value={pdfModule}
                onChange={(e) => setPdfModule(e.target.value as ModuleId)}
                className="w-full h-11 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id} — {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 min-w-0">
              <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                Discipline
              </label>
              <select
                value={pdfDiscipline}
                onChange={(e) =>
                  setPdfDiscipline(e.target.value as DisciplineId)
                }
                className="w-full h-11 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {DISCIPLINES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.id} — {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* OCR & Extracted Text Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {pdfFile && /\.pdf$/i.test(pdfFile.name) && (
              <button
                type="button"
                onClick={() => setOcrOpen((v) => !v)}
                className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                  extracted.scannedPageNumbers.length > 0
                    ? 'mc-pill-peach'
                    : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                }`}
              >
                <ScanText className="w-3.5 h-3.5" />
                {ocrOpen ? 'Hide OCR Tools' : 'OCR Tools (Scanned Slides)'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowTextPreview((v) => !v)}
              className="min-h-[36px] px-3.5 rounded-xl text-xs font-semibold bg-[#F5FAFF] text-[#3C587A] border border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              {showTextPreview ? 'Hide Extracted Text' : 'Preview Extracted Text'}
            </button>
          </div>

          {ocrOpen && pdfFile && (
            <div className="rounded-2xl mc-pill-peach/40 bg-[#FFF7EB]/70 dark:bg-[#332512]/50 border border-[#F3D4A7] dark:border-[#7C5924] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-[#8C521B] dark:text-[#F8C982]">
                    Scanned / Image-Only Slide OCR
                  </h4>
                  <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                    Target slides: {getOcrTargetPageNumbers().join(', ') || 'None'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={ocrBusy}
                    onClick={() => void handleOfflineOcr()}
                    className="min-h-[36px] px-3.5 rounded-xl bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <WifiOff className="w-3.5 h-3.5" />
                    Offline Browser OCR (Tesseract)
                  </button>
                  <button
                    type="button"
                    disabled={ocrBusy}
                    onClick={() => {
                      if (!isPro) {
                        openUpgradeModal('Live AI Vision OCR');
                        return;
                      }
                      void handleVisionOcr();
                    }}
                    className="min-h-[36px] px-3.5 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Gemini Vision OCR</span>
                    {!isPro && <ProBadge size="xs" />}
                  </button>
                </div>
              </div>
              {ocrBusy ? (
                <div className="pt-1">
                  <ThinkingLoader
                    size="sm"
                    phases={[
                      ocrProgress || 'Rendering slides for OCR',
                      'Reading slide text with Gemini Vision',
                      'Cleaning OCR layout',
                    ]}
                  />
                </div>
              ) : (
                ocrProgress && (
                  <p className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                    {ocrProgress}
                  </p>
                )
              )}
            </div>
          )}

          {showTextPreview && (
            <textarea
              readOnly
              rows={6}
              value={buildFullLectureText(getSelectedPages())}
              className="w-full p-3.5 rounded-2xl text-xs font-mono bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
            />
          )}

          {/* Mode Switch: Question Generation vs Slide-to-OSPE Pin Builder */}
          <div className="inline-flex p-1 rounded-xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B]">
            <button
              type="button"
              onClick={() => setSubMode('questions')}
              className={`min-h-[36px] px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                subMode === 'questions'
                  ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                  : 'text-[#4C688C] dark:text-[#96B2D6]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Generate Recall Questions
            </button>
            {pdfFile && /\.pdf$/i.test(pdfFile.name) && (
              <button
                type="button"
                onClick={() => {
                  if (!isPro) {
                    openUpgradeModal('Slide-to-OSPE Pin Builder');
                    return;
                  }
                  setSubMode('ospe');
                }}
                className={`min-h-[36px] px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                  subMode === 'ospe'
                    ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                    : 'text-[#4C688C] dark:text-[#96B2D6]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Slide-to-OSPE Pin Builder</span>
                {!isPro && <ProBadge size="xs" />}
              </button>
            )}
          </div>

          {subMode === 'ospe' ? (
            <SlideToOspeBuilder
              module={pdfModule}
              discipline={pdfDiscipline}
              lectureTitle={lectureTitle || extracted.lectureTitle}
              pdfFile={pdfFile}
              pdfPageCount={extracted.pageCount}
              onSaveOspe={(card: OspeCard) => {
                onAddCards([card], `Saved OSPE station "${card.title}"`);
                setActionMessage(
                  `Saved Slide-to-OSPE station "${card.title}" to ${pdfModule} Library.`
                );
              }}
            />
          ) : (
            <div className="space-y-4">
              {/* Formats, Count, Strict Lecture-Only, Session API Key */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {GENERATABLE_FORMATS.map((fmt) => {
                    const lockedFmt = !isPro && isProStudyFormat(fmt);
                    const active = !lockedFmt && selectedFormats.includes(fmt);
                    return (
                      <button
                        key={fmt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleFormat(fmt)}
                        className={`min-h-[34px] px-3 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                          active
                            ? 'mc-btn-primary border-transparent'
                            : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                        }`}
                      >
                        <span>{fmt}</span>
                        {lockedFmt && <ProBadge size="xs" />}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] inline-flex items-center gap-2">
                    Count
                    <select
                      value={questionCount}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="h-9 px-2.5 rounded-xl text-xs font-semibold bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] tabular-nums"
                    >
                      {[3, 6, 9, 12].map((n) => (
                        <option key={n} value={n}>
                          {n} cards
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={strictLectureOnly}
                    onClick={() => setStrictLectureOnly((v) => !v)}
                    className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                      strictLectureOnly
                        ? 'mc-pill-sage'
                        : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                    }`}
                  >
                    Strict Lecture-Only: {strictLectureOnly ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              {/* Optional Session-Only Gemini API Key */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-3">
                <span className="text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] inline-flex items-center gap-1.5 shrink-0">
                  <KeyRound className="w-3.5 h-3.5 text-[#4F86E8]" />
                  Optional Gemini Key (session memory only):
                </span>
                <input
                  type="password"
                  value={sessionApiKey}
                  onChange={(e) => updateSessionKey(e.target.value)}
                  placeholder="Paste key for AI generation / Vision OCR, or use Instant Offline below"
                  className="flex-1 h-8 px-3 rounded-xl text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>

              {extractError && (
                <div
                  role="alert"
                  className="rounded-2xl mc-pill-blush p-3.5 text-xs font-semibold flex flex-wrap items-center justify-between gap-2.5"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{extractError}</span>
                  </span>
                  {!isSignedIn &&
                    onSignIn &&
                    /sign in|api key|authenticate/i.test(extractError) && (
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

              {generatingAi && (
                <div className="flex items-center justify-end pt-1">
                  <ThinkingLoader
                    phases={[
                      'Scanning lecture slides',
                      'Drafting strict lecture-only items',
                      'Verifying A–E / A–D structure',
                      'Attaching source citations',
                    ]}
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleGenerateOffline}
                  className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#EEF8F1] hover:bg-[#DFF3E6] dark:bg-[#112C24] dark:hover:bg-[#183C31] border border-[#BDDDC8] dark:border-[#276650] text-[#266042] dark:text-[#8BE2B6] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <WifiOff className="w-4 h-4" />
                  Generate Questions (Instant Offline)
                </button>
                <button
                  type="button"
                  disabled={generatingAi}
                  onClick={() => {
                    if (!isPro) {
                      openUpgradeModal('AI Question Generator');
                      return;
                    }
                    void handleGenerateAi();
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-2xl mc-btn-primary disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {generatingAi
                      ? 'Generating with AI...'
                      : 'Generate with AI (Strict Lecture-Only)'}
                  </span>
                  {!isPro && <ProBadge size="xs" />}
                </button>
              </div>
            </div>
          )}

          {actionMessage && (
            <p className="text-xs font-semibold text-[#266042] dark:text-[#8BE2B6]">
              {actionMessage}
            </p>
          )}

          {/* Draft Preview & Commit */}
          {draftCards.length > 0 && (
            <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
                  Generated Drafts ({draftCards.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onAddCards(
                      draftCards,
                      `Added ${draftCards.length} cards from ${extracted.fileName}`
                    );
                    setDraftCards([]);
                  }}
                  className="min-h-[38px] px-4 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer"
                >
                  Add All {draftCards.length} Cards to Library
                </button>
              </div>
              <div className="space-y-2 max-h-[260px] overflow-y-auto">
                {draftCards.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl bg-white dark:bg-[#122138] border border-[#D7E3F4] dark:border-[#26416B] p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                        {c.format} · {c.module} · {c.discipline}
                      </span>
                      <p className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] truncate">
                        {c.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${c.title}`}
                      onClick={() =>
                        setDraftCards((prev) => prev.filter((x) => x.id !== c.id))
                      }
                      className="p-1.5 text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer shrink-0"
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
