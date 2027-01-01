import { Suspense, lazy, startTransition, useState } from 'react';
import {
  CheckCircle2,
  ClipboardPaste,
  FileUp,
  PenSquare,
  Sparkles,
} from 'lucide-react';
import type { Lecture, ModuleId, StudyCard } from '../types/medchamp';
import { useProAccess } from '../contexts/ProAccessContext';
import { ProBadge } from './ProFeatureGate';
import ManualCardBuilder from './create/ManualCardBuilder';
import PastYearPanel from './create/PastYearPanel';
import TopicGeneratorPanel from './create/TopicGeneratorPanel';

const loadPdfStudioPanel = () => import('./create/PdfStudioPanel');
const PdfStudioPanel = lazy(loadPdfStudioPanel);

interface CreateTabProps {
  activeModule: ModuleId;
  lectures: Lecture[];
  initialStudio?: 'pdf' | 'pyq' | 'manual' | 'topic' | null;
  isSignedIn?: boolean;
  onSignIn?: () => void;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
}

export default function CreateTab({
  activeModule,
  lectures,
  initialStudio = null,
  isSignedIn = false,
  onSignIn,
  onAddCards,
}: CreateTabProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [studio, setStudio] = useState<'pdf' | 'pyq' | 'manual' | 'topic' | null>(
    initialStudio
  );
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const handleAddWithBanner = (cards: StudyCard[], label: string) => {
    onAddCards(cards, label);
    setStatusBanner(label);
  };

  return (
    <div className="space-y-6">
      <section className="mc-page-hero p-5 sm:p-6">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-[28px] font-bold text-mc-ink dark:text-mc-ink tracking-tight">
            Create Studio
          </h1>
          <p className="text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
            Turn lecture PDFs, scanned slides, past-year banks, or manual notes into active-recall items.
          </p>
        </div>
      </section>

      {statusBanner && (
        <div
          role="status"
          className="rounded-2xl mc-pill-sage px-4 py-3 text-sm font-medium flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* 4-Card Content Studio Selector with Theme Artwork Portrait Strips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          aria-label="Upload Lecture PDF"
          onMouseEnter={() => void loadPdfStudioPanel()}
          onFocus={() => void loadPdfStudioPanel()}
          onClick={() => {
            void loadPdfStudioPanel();
            startTransition(() => {
              setStudio('pdf');
              setStatusBanner(null);
            });
          }}
          aria-pressed={studio === 'pdf'}
          className={`text-left rounded-[19px] overflow-hidden transition-all cursor-pointer flex flex-col min-h-[196px] mc-card-hover ${
            studio === 'pdf'
              ? 'bg-mc-panel border-2 border-mc-accent dark:bg-mc-panel dark:border-mc-link shadow-xs'
              : 'mc-card'
          }`}
        >
          <div className="w-full mc-card-portrait mc-portrait-1">
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shadow-2xs">
              <FileUp className="w-5 h-5" />
            </span>
            <span className="mc-portrait-meta text-[11px] font-semibold text-mc-ink dark:text-mc-ink">
              PDF &amp; OCR
            </span>
          </div>
          <div className="p-5 pt-4 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
                Upload Lecture PDF
              </h2>
              <p className="text-xs sm:text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
                PDF extraction, offline &amp; Vision OCR, strict lecture-only generation, and Slide-to-OSPE pins.
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          aria-label="Paste Past-Year Bank"
          onClick={() => {
            setStudio('pyq');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'pyq'}
          className={`text-left rounded-[19px] overflow-hidden transition-all cursor-pointer flex flex-col min-h-[196px] mc-card-hover ${
            studio === 'pyq'
              ? 'bg-[#EEF8F1] border-2 border-[#266042] dark:bg-[#112C24] dark:border-[#8BE2B6] shadow-xs'
              : 'mc-card'
          }`}
        >
          <div className="w-full mc-card-portrait mc-portrait-2">
            <span className="w-10 h-10 rounded-xl mc-pill-sage inline-flex items-center justify-center shadow-2xs">
              <ClipboardPaste className="w-5 h-5" />
            </span>
            <span className="mc-portrait-meta text-[11px] font-semibold text-mc-ink dark:text-mc-ink">
              PYQ Parser
            </span>
          </div>
          <div className="p-5 pt-4 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
                Paste Past-Year Bank
              </h2>
              <p className="text-xs sm:text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
                Parse MCQ/MTF, SBAQ, SEQ/SAQ/PBQ with (4M) rubrics and optional AI answer-key solver.
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          aria-label="Manual Card Builder"
          onClick={() => {
            setStudio('manual');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'manual'}
          className={`text-left rounded-[19px] overflow-hidden transition-all cursor-pointer flex flex-col min-h-[196px] mc-card-hover ${
            studio === 'manual'
              ? 'bg-[#F4F0FF] border-2 border-[#5B3E9E] dark:bg-[#231C3F] dark:border-[#CBB9FF] shadow-xs'
              : 'mc-card'
          }`}
        >
          <div className="w-full mc-card-portrait mc-portrait-3">
            <span className="w-10 h-10 rounded-xl mc-pill-lavender inline-flex items-center justify-center shadow-2xs">
              <PenSquare className="w-5 h-5" />
            </span>
            <span className="mc-portrait-meta text-[11px] font-semibold text-mc-ink dark:text-mc-ink">
              Authoring
            </span>
          </div>
          <div className="p-5 pt-4 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
                Manual Card Builder
              </h2>
              <p className="text-xs sm:text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
                Author custom MTF (A–E), SBAQ (A–D), SEQ, OSPE, Clash, or bulk flashcards.
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          aria-label="Generate from Topic"
          onClick={() => {
            if (!isPro) {
              openUpgradeModal('AI Question Generator');
              return;
            }
            setStudio('topic');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'topic'}
          className={`text-left rounded-[19px] overflow-hidden transition-all cursor-pointer flex flex-col min-h-[196px] mc-card-hover ${
            studio === 'topic'
              ? 'bg-[#FFF7EB] border-2 border-[#8C521B] dark:bg-[#332512] dark:border-[#F8C982] shadow-xs'
              : 'mc-card'
          }`}
        >
          <div className="w-full mc-card-portrait mc-portrait-2">
            <span className="w-10 h-10 rounded-xl mc-pill-peach inline-flex items-center justify-center shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </span>
            <div className="flex items-center gap-1.5">
              {!isPro && <ProBadge size="xs" />}
              <span className="mc-portrait-meta text-[11px] font-semibold text-mc-ink dark:text-mc-ink">
                Gemini AI
              </span>
            </div>
          </div>
          <div className="p-5 pt-4 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-base font-bold text-mc-ink dark:text-mc-ink">
                Generate from Topic
              </h2>
              <p className="text-xs sm:text-sm text-mc-sub dark:text-mc-sub mt-1 leading-relaxed">
                Enter any MBBS topic or learning objective to draft UiTM MTF, SBAQ, SEQ, or Flashcards via Gemini.
              </p>
            </div>
          </div>
        </button>
      </div>

      {studio === 'pdf' && (
        <Suspense fallback={null}>
          <PdfStudioPanel
            activeModule={activeModule}
            isSignedIn={isSignedIn}
            onSignIn={onSignIn}
            onAddCards={handleAddWithBanner}
            onClose={() => setStudio(null)}
          />
        </Suspense>
      )}

      {studio === 'pyq' && (
        <PastYearPanel
          activeModule={activeModule}
          isSignedIn={isSignedIn}
          onSignIn={onSignIn}
          onAddCards={handleAddWithBanner}
          onClose={() => setStudio(null)}
        />
      )}

      {studio === 'manual' && (
        <ManualCardBuilder
          activeModule={activeModule}
          lectures={lectures}
          onAddCards={handleAddWithBanner}
          onClose={() => setStudio(null)}
        />
      )}

      {studio === 'topic' && (
        <TopicGeneratorPanel
          activeModule={activeModule}
          isSignedIn={isSignedIn}
          onSignIn={onSignIn}
          onAddCards={handleAddWithBanner}
          onClose={() => setStudio(null)}
        />
      )}
    </div>
  );
}
