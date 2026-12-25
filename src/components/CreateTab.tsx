import { useState } from 'react';
import { CheckCircle2, ClipboardPaste, FileUp, PenSquare } from 'lucide-react';
import type { Lecture, ModuleId, StudyCard } from '../types/medchamp';
import ManualCardBuilder from './create/ManualCardBuilder';
import PastYearPanel from './create/PastYearPanel';
import PdfStudioPanel from './create/PdfStudioPanel';

interface CreateTabProps {
  activeModule: ModuleId;
  lectures: Lecture[];
  initialStudio?: 'pdf' | 'pyq' | 'manual' | null;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
}

export default function CreateTab({
  activeModule,
  lectures,
  initialStudio = null,
  onAddCards,
}: CreateTabProps) {
  const [studio, setStudio] = useState<'pdf' | 'pyq' | 'manual' | null>(
    initialStudio
  );
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const handleAddWithBanner = (cards: StudyCard[], label: string) => {
    onAddCards(cards, label);
    setStatusBanner(label);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight">
          Create Studio
        </h1>
        <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-0.5">
          Turn lecture PDFs, scanned slides, past-year banks, or manual notes into active-recall items.
        </p>
      </div>

      {statusBanner && (
        <div
          role="status"
          className="rounded-2xl mc-pill-sage px-4 py-3 text-sm font-medium flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* 3-Card Content Studio Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => {
            setStudio('pdf');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'pdf'}
          className={`text-left rounded-3xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[176px] ${
            studio === 'pdf'
              ? 'bg-[#EEF6FF] border border-[#4F86E8] dark:bg-[#132847] dark:border-[#82B8FF] shadow-xs'
              : 'mc-card hover:border-[#4F86E8] dark:hover:border-[#82B8FF]'
          }`}
        >
          <span className="w-11 h-11 rounded-2xl mc-pill-sky inline-flex items-center justify-center">
            <FileUp className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Upload Lecture PDF
            </h2>
            <p className="text-xs sm:text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-1 leading-relaxed">
              PDF extraction, offline &amp; Vision OCR, strict lecture-only generation, and Slide-to-OSPE pins.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStudio('pyq');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'pyq'}
          className={`text-left rounded-3xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[176px] ${
            studio === 'pyq'
              ? 'bg-[#EEF8F1] border border-[#266042] dark:bg-[#112C24] dark:border-[#8BE2B6] shadow-xs'
              : 'mc-card hover:border-[#4F86E8] dark:hover:border-[#82B8FF]'
          }`}
        >
          <span className="w-11 h-11 rounded-2xl mc-pill-sage inline-flex items-center justify-center">
            <ClipboardPaste className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Paste Past-Year Bank
            </h2>
            <p className="text-xs sm:text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-1 leading-relaxed">
              Parse MCQ/MTF, SBAQ, SEQ/SAQ/PBQ with (4M) rubrics and optional AI answer-key solver.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setStudio('manual');
            setStatusBanner(null);
          }}
          aria-pressed={studio === 'manual'}
          className={`text-left rounded-3xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[176px] ${
            studio === 'manual'
              ? 'bg-[#F4F0FF] border border-[#5B3E9E] dark:bg-[#231C3F] dark:border-[#CBB9FF] shadow-xs'
              : 'mc-card hover:border-[#4F86E8] dark:hover:border-[#82B8FF]'
          }`}
        >
          <span className="w-11 h-11 rounded-2xl mc-pill-lavender inline-flex items-center justify-center">
            <PenSquare className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Manual Card Builder
            </h2>
            <p className="text-xs sm:text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-1 leading-relaxed">
              Author custom MTF (A–E), SBAQ (A–D), SEQ, OSPE, Clash, or bulk flashcards.
            </p>
          </div>
        </button>
      </div>

      {studio === 'pdf' && (
        <PdfStudioPanel
          activeModule={activeModule}
          onAddCards={handleAddWithBanner}
          onClose={() => setStudio(null)}
        />
      )}

      {studio === 'pyq' && (
        <PastYearPanel
          activeModule={activeModule}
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
    </div>
  );
}
