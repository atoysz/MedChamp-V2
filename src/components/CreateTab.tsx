import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardPaste,
  FileUp,
  PenSquare,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { DISCIPLINES, MODULES } from '../data/seedData';
import type {
  DisciplineId,
  Lecture,
  ModuleId,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
import { parsePastYearBank } from '../utils/studyLogic';

interface CreateTabProps {
  activeModule: ModuleId;
  lectures: Lecture[];
  initialStudio?: 'pdf' | 'pyq' | 'manual' | null;
  onAddCards: (cards: StudyCard[], feedbackLabel: string) => void;
}

const SAMPLE_PYQ_TEXT = `Regarding cranial nerve nuclei and reflexes:
a) The afferent limb of the corneal reflex is mediated by CN V1 (T)
b) The efferent limb of the gag reflex is mediated by CN XII (F)
c) Bell palsy causes both upper and lower ipsilateral facial weakness (T)
d) CN IV (trochlear nerve) exits the dorsal aspect of the brainstem (T)
e) CN VI innervates the superior oblique muscle (F)

Q: Which artery rupture beneath the pterion produces a biconvex epidural haematoma?
A: Middle meningeal artery (branch of maxillary artery)`;

export default function CreateTab({
  activeModule,
  lectures,
  initialStudio = null,
  onAddCards,
}: CreateTabProps) {
  const [studio, setStudio] = useState<'pdf' | 'pyq' | 'manual' | null>(initialStudio);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // 1. PDF Upload State
  const [pdfModule, setPdfModule] = useState<ModuleId>(activeModule);
  const [strictLectureOnly, setStrictLectureOnly] = useState(true);
  const [slideToOspe, setSlideToOspe] = useState(true);
  const [processingMode, setProcessingMode] = useState<'ai' | 'offline'>('ai');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // 2. Paste Past-Year Bank State
  const [pyqModule, setPyqModule] = useState<ModuleId>(activeModule);
  const [pyqText, setPyqText] = useState('');

  // 3. Manual Card Builder State
  const [manualFormat, setManualFormat] = useState<StudyFormat>('FLASHCARD');
  const [manualModule, setManualModule] = useState<ModuleId>(activeModule);
  const [manualDiscipline, setManualDiscipline] = useState<DisciplineId>('ANA');
  const [bulkFlashcardMode, setBulkFlashcardMode] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualBody, setManualBody] = useState('');
  const [manualAnswer, setManualAnswer] = useState('');
  const [manualError, setManualError] = useState<string | null>(null);

  const defaultLectureFor = (mod: ModuleId): Lecture => {
    return lectures.find((l) => l.module === mod) ?? lectures[0];
  };

  const parsedPyq = useMemo(() => {
    if (!pyqText.trim()) return [];
    const lec = defaultLectureFor(pyqModule);
    return parsePastYearBank(pyqText, pyqModule, lec.id, lec.semester);
  }, [pyqText, pyqModule, lectures]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSimulatePdfDrop = (fileName = `${pdfModule}_Week4_Neuro_Lecture.pdf`) => {
    setUploadedFileName(fileName);
    setStatusBanner(null);
  };

  const handleGenerateFromPdf = () => {
    if (!uploadedFileName) return;
    const lec = defaultLectureFor(pdfModule);
    const ts = Date.now();
    const generated: StudyCard[] = [
      {
        id: `pdf-fc-${ts}`,
        format: 'FLASHCARD',
        module: pdfModule,
        discipline: lec.discipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: `${uploadedFileName.replace(/\.pdf$/i, '')} — Key Recall`,
        verification: 'AI Draft',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: strictLectureOnly
          ? `Extracted strictly from ${uploadedFileName} (no external assumptions):`
          : `Extracted from ${uploadedFileName} with clinical correlation:`,
        clozeTemplate:
          'Primary exam takeaway from uploaded deck: {{Verify highlighted mechanism & first-line management against lecture slide summary}}.',
        backExplanation: `Generated via ${processingMode === 'ai' ? 'AI Synthesis' : 'Offline Rule Parser'} (${strictLectureOnly ? 'Strict Lecture-Only' : 'Expanded'}).`,
      },
    ];

    if (slideToOspe) {
      generated.push({
        id: `pdf-ospe-${ts + 1}`,
        format: 'OSPE',
        module: pdfModule,
        discipline: lec.discipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: `Slide-to-OSPE Pin Station (${pdfModule})`,
        verification: 'AI Draft',
        highYield: true,
        due: true,
        weak: false,
        diagramType: pdfModule === 'CVS' ? 'cvs-coronary' : 'cns-willis',
        stationPrompt: `Auto-pinned OSPE station converted from diagram slide in ${uploadedFileName}.`,
        timeLimitSec: 180,
        pins: [
          {
            id: 'A',
            x: 50,
            y: 22,
            structure: 'Slide Pin A — Primary Landmark',
            clinicalNote: 'Converted via Slide-to-OSPE pin extractor; verify label before marking Verified.',
          },
          {
            id: 'B',
            x: 74,
            y: 44,
            structure: 'Slide Pin B — Vascular Supply',
            clinicalNote: 'Linked to clinical deficit note on slide 14.',
          },
          {
            id: 'C',
            x: 50,
            y: 79,
            structure: 'Slide Pin C — Posterior Landmark',
            clinicalNote: 'High-yield exam spotter from uploaded PDF.',
          },
        ],
        labPanelTitle: 'Slide Case Lab Values',
        labRows: [
          { parameter: 'Key Marker', value: 'Elevated', reference: 'Normal', flag: 'High' },
          { parameter: 'Electrolyte', value: '131 mmol/L', reference: '135–145 mmol/L', flag: 'Low' },
        ],
        subQuestions: [
          {
            id: `pdf-oq-${ts}-1`,
            label: '(a)',
            prompt: 'Identify the primary landmark at Pin A.',
            expectedAnswer: 'Slide Pin A — Primary Landmark',
            keywords: ['landmark', 'pin a', 'anterior'],
            marks: 1,
          },
          {
            id: `pdf-oq-${ts}-2`,
            label: '(b)',
            prompt: 'Name the vascular supply marked at Pin B.',
            expectedAnswer: 'Slide Pin B — Vascular Supply',
            keywords: ['vascular', 'artery', 'pin b'],
            marks: 1,
          },
          {
            id: `pdf-oq-${ts}-3`,
            label: '(c)',
            prompt: 'Identify the electrolyte abnormality shown in the panel.',
            expectedAnswer: 'Hyponatraemia (131 mmol/L)',
            keywords: ['hyponatraemia', 'hyponatremia', 'low'],
            marks: 1,
          },
        ],
        stationAnswer: 'AI Draft OSPE station generated from slide diagram—review and mark Verified in Library.',
      });
    }

    onAddCards(generated, `Added ${generated.length} AI Draft cards from ${uploadedFileName}`);
    setStatusBanner(
      `Added ${generated.length} AI Draft ${generated.length === 1 ? 'card' : 'cards'} to ${pdfModule} in your Library.`
    );
    setUploadedFileName(null);
  };

  const handleImportPyq = () => {
    if (parsedPyq.length === 0) return;
    const cardsToAdd = parsedPyq.map((p) => p.card);
    onAddCards(cardsToAdd, `Imported ${cardsToAdd.length} past-year items`);
    setStatusBanner(
      `Imported ${cardsToAdd.length} parsed past-year ${cardsToAdd.length === 1 ? 'item' : 'items'} into ${pyqModule} Library.`
    );
    setPyqText('');
  };

  const handleSaveManual = (e: React.FormEvent) => {
    e.preventDefault();
    setManualError(null);

    const lec = defaultLectureFor(manualModule);
    const ts = Date.now();

    if (bulkFlashcardMode && manualFormat === 'FLASHCARD') {
      const lines = manualBody
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) {
        setManualError('Enter at least one line in "Front :: Back" format for bulk flashcards.');
        return;
      }
      const bulkCards: StudyCard[] = lines.map((line, i) => {
        const [front, back] = line.split('::').map((s) => s.trim());
        return {
          id: `manual-bulk-${ts}-${i}`,
          format: 'FLASHCARD',
          module: manualModule,
          discipline: manualDiscipline,
          semester: lec.semester,
          lectureId: lec.id,
          title: (front || `Bulk Card ${i + 1}`).slice(0, 68),
          verification: 'Verified',
          highYield: true,
          due: true,
          weak: false,
          cardStyle: 'cloze',
          frontPrompt: front || line,
          clozeTemplate: `Answer: {{${back || 'Review note'}}}`,
          backExplanation: 'Created in Manual Bulk Flashcard Studio.',
        };
      });
      onAddCards(bulkCards, `Created ${bulkCards.length} flashcards`);
      setStatusBanner(`Created ${bulkCards.length} flashcards in ${manualModule} Library.`);
      setManualBody('');
      return;
    }

    if (!manualTitle.trim() || !manualBody.trim()) {
      setManualError('Please fill in both a card title and prompt/stem before saving.');
      return;
    }

    let newCard: StudyCard;
    if (manualFormat === 'MTF') {
      newCard = {
        id: `manual-mtf-${ts}`,
        format: 'MTF',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        stem: manualBody.trim(),
        statements: [
          {
            id: `ms-${ts}-1`,
            text: manualAnswer.trim() || 'Primary true statement from lecture.',
            isTrue: true,
            rationale: 'True — Authored directly in Manual Card Builder.',
          },
          {
            id: `ms-${ts}-2`,
            text: 'This finding always occurs exclusively on the contralateral side.',
            isTrue: false,
            trapWord: 'always',
            rationale: 'False — Watch out for absolute qualifiers like "always".',
          },
          {
            id: `ms-${ts}-3`,
            text: 'Early clinical recognition relies on matching anatomical pathways to exam signs.',
            isTrue: true,
            rationale: 'True — Core clinical localisation principle.',
          },
          {
            id: `ms-${ts}-4`,
            text: 'Laboratory confirmation should never be correlated with bedside findings.',
            isTrue: false,
            trapWord: 'never',
            rationale: 'False — Always integrate bedside findings with investigations.',
          },
          {
            id: `ms-${ts}-5`,
            text: 'High-yield lecture mechanisms directly inform first-line management.',
            isTrue: true,
            rationale: 'True — Connects basic science mechanism to clinical therapy.',
          },
        ],
      };
    } else if (manualFormat === 'SBAQ') {
      newCard = {
        id: `manual-sbaq-${ts}`,
        format: 'SBAQ',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        vignette: manualBody.trim(),
        question: 'What is the single best answer?',
        options: [
          { letter: 'A', text: manualAnswer.trim() || 'Primary best answer', rationale: 'Correct — Matches clinical vignette.' },
          { letter: 'B', text: 'Alternative distractor 1', rationale: 'Less consistent with the stem findings.' },
          { letter: 'C', text: 'Alternative distractor 2', rationale: 'Excluded by key localising features.' },
          { letter: 'D', text: 'Alternative distractor 3', rationale: 'Different pathophysiology.' },
        ],
        correctLetter: 'A',
        clinicalPearl: manualAnswer.trim() || 'Verify key differentiating clue in the vignette.',
      };
    } else if (manualFormat === 'SEQ') {
      const keywords = (manualAnswer.trim() || manualTitle.trim())
        .split(/[\s,]+/)
        .filter((w) => w.length > 3)
        .slice(0, 4);
      newCard = {
        id: `manual-seq-${ts}`,
        format: 'SEQ',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        prompt: manualBody.trim(),
        modelAnswer: manualAnswer.trim() || 'Model structured answer.',
        rubric: [
          {
            id: `mr-${ts}-1`,
            label: manualAnswer.trim() || 'Core physiological/pathological mechanism',
            keywords: keywords.length > 0 ? keywords : ['mechanism'],
            marks: 1,
          },
          {
            id: `mr-${ts}-2`,
            label: 'Clinical correlation / hallmark exam sign',
            keywords: ['clinical', 'sign', 'symptom', 'management', ...(keywords.slice(0, 1))],
            marks: 1,
          },
        ],
      };
    } else if (manualFormat === 'CLASH') {
      newCard = {
        id: `manual-clash-${ts}`,
        format: 'CLASH',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        deckTitle: manualTitle.trim(),
        columns: ['Key Differentiator'],
        summaryTip: manualAnswer.trim() || 'Contrast the hallmark differentiating feature.',
        rows: [
          {
            entity: 'Condition / Drug A',
            columns: { 'Key Differentiator': manualBody.trim() },
          },
          {
            entity: 'Condition / Drug B',
            columns: { 'Key Differentiator': manualAnswer.trim() || 'Contrasting profile' },
          },
        ],
        clues: [
          {
            id: `mc-${ts}-1`,
            prompt: manualBody.trim(),
            correctEntity: 'Condition / Drug A',
            explanation: 'Matches Condition / Drug A.',
          },
        ],
      };
    } else if (manualFormat === 'OSPE') {
      newCard = {
        id: `manual-ospe-${ts}`,
        format: 'OSPE',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        diagramType: manualModule === 'CVS' ? 'cvs-coronary' : 'cns-willis',
        stationPrompt: manualBody.trim(),
        timeLimitSec: 180,
        pins: [
          { id: 'A', x: 50, y: 22, structure: manualAnswer.trim() || 'Pinned Landmark A', clinicalNote: 'Custom OSPE pin.' },
          { id: 'B', x: 74, y: 44, structure: 'Pinned Landmark B', clinicalNote: 'Custom OSPE pin.' },
          { id: 'C', x: 50, y: 79, structure: 'Pinned Landmark C', clinicalNote: 'Custom OSPE pin.' },
        ],
        labPanelTitle: 'Custom Station Panel',
        labRows: [{ parameter: 'Target Value', value: 'Abnormal', reference: 'Ref range', flag: 'High' }],
        subQuestions: [
          {
            id: `moq-${ts}-1`,
            label: '(a)',
            prompt: 'Identify the structure marked by Pin A.',
            expectedAnswer: manualAnswer.trim() || 'Pinned Landmark A',
            keywords: (manualAnswer.trim() || 'landmark').toLowerCase().split(/\s+/).filter((w) => w.length > 2),
            marks: 1,
          },
          {
            id: `moq-${ts}-2`,
            label: '(b)',
            prompt: 'State the key clinical interpretation of the abnormal lab panel.',
            expectedAnswer: manualBody.trim().slice(0, 90),
            keywords: ['abnormal', 'high', 'diagnosis'],
            marks: 1,
          },
        ],
        stationAnswer: manualAnswer.trim() || 'Review pinned structures and clinical correlation.',
      };
    } else {
      newCard = {
        id: `manual-fc-${ts}`,
        format: 'FLASHCARD',
        module: manualModule,
        discipline: manualDiscipline,
        semester: lec.semester,
        lectureId: lec.id,
        title: manualTitle.trim(),
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: manualBody.trim(),
        clozeTemplate: manualAnswer.includes('{{')
          ? manualAnswer.trim()
          : `Key recall: {{${manualAnswer.trim() || 'Add cloze answer'}}}`,
        backExplanation: 'Created in Manual Card Builder.',
      };
    }

    onAddCards([newCard], `Added ${manualFormat} card to ${manualModule}`);
    setStatusBanner(`Saved new ${manualFormat} card "${newCard.title}" to ${manualModule} Library.`);
    setManualTitle('');
    setManualBody('');
    setManualAnswer('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#13294B] dark:text-[#EDF4FF] tracking-tight">
          Create Studio
        </h1>
        <p className="text-sm text-[#3C587A] dark:text-[#C2D6F2] mt-0.5">
          Turn lecture slides, past-year banks, or quick study notes into active-recall items.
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
              Strict lecture-only recall extraction, Slide-to-OSPE pins, and AI or Offline mode.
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
              Drop raw senior PYQ stems for instant MTF &amp; flashcard auto-parse preview.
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
              Author custom MTF, SBAQ, SEQ, OSPE, Clash, or bulk cloze flashcards.
            </p>
          </div>
        </button>
      </div>

      {/* Focused Workspace for Selected Studio Card */}
      {studio === 'pdf' && (
        <section className="rounded-3xl mc-card p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Upload Lecture PDF
            </h3>
            <button
              type="button"
              onClick={() => setStudio(null)}
              className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF] inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Close panel
            </button>
          </div>

          {/* Mock Drag-and-Drop Zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files?.[0];
              handleSimulatePdfDrop(file?.name || `${pdfModule}_Lecture_Slides.pdf`);
            }}
            className="rounded-2xl border-2 border-dashed border-[#BED9F7] dark:border-[#32548A] bg-[#F5FAFF] dark:bg-[#172A46]/70 p-8 text-center space-y-3"
          >
            <FileUp className="w-8 h-8 mx-auto text-[#4F86E8] dark:text-[#82B8FF]" />
            {uploadedFileName ? (
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#266042] dark:text-[#8BE2B6]">
                  Ready to extract: {uploadedFileName}
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  32 slides detected · 3 anatomical figures identified
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                  Drag &amp; drop a lecture PDF here, or test with a sample deck
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Prototype simulator — generates reviewable AI Draft cards locally
                </p>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleSimulatePdfDrop(`${pdfModule}_Brainstem_Tracts_Slides.pdf`)}
                className="min-h-[40px] px-4 rounded-xl bg-white hover:bg-[#EAF3FE] dark:bg-[#122138] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF] cursor-pointer"
              >
                Select Sample Lecture PDF
              </button>
            </div>
          </div>

          {/* Options Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
            <div>
              <label htmlFor="pdf-target-module" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                Target Module
              </label>
              <select
                id="pdf-target-module"
                value={pdfModule}
                onChange={(e) => setPdfModule(e.target.value as ModuleId)}
                className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>{m.id} — {m.name}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={strictLectureOnly}
              onClick={() => setStrictLectureOnly((v) => !v)}
              className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer mt-4 sm:mt-5 ${
                strictLectureOnly
                  ? 'mc-btn-primary border-transparent'
                  : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
              }`}
            >
              Strict Lecture-Only: {strictLectureOnly ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={slideToOspe}
              onClick={() => setSlideToOspe((v) => !v)}
              className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer mt-0 sm:mt-5 ${
                slideToOspe
                  ? 'mc-pill-sage'
                  : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
              }`}
            >
              Slide-to-OSPE Pins: {slideToOspe ? 'ON' : 'OFF'}
            </button>

            <div className="inline-flex p-1 rounded-xl bg-[#EAF3FE] dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#26416B] mt-0 sm:mt-5">
              <button
                type="button"
                aria-pressed={processingMode === 'ai'}
                onClick={() => setProcessingMode('ai')}
                className={`flex-1 min-h-[34px] px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer ${
                  processingMode === 'ai'
                    ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                    : 'text-[#4C688C] dark:text-[#96B2D6]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI
              </button>
              <button
                type="button"
                aria-pressed={processingMode === 'offline'}
                onClick={() => setProcessingMode('offline')}
                className={`flex-1 min-h-[34px] px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer ${
                  processingMode === 'offline'
                    ? 'bg-white dark:bg-[#172A46] text-[#1D4ED8] dark:text-[#82B8FF] shadow-xs'
                    : 'text-[#4C688C] dark:text-[#96B2D6]'
                }`}
              >
                <WifiOff className="w-3.5 h-3.5" />
                Offline
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={!uploadedFileName}
              onClick={handleGenerateFromPdf}
              className="min-h-[46px] px-6 py-2.5 rounded-2xl mc-btn-primary disabled:opacity-45 text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Generate &amp; Add to Library
            </button>
          </div>
        </section>
      )}

      {studio === 'pyq' && (
        <section className="rounded-3xl mc-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Paste Past-Year Bank
            </h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPyqText(SAMPLE_PYQ_TEXT)}
                className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] hover:underline cursor-pointer"
              >
                Load sample PYQ text
              </button>
              <button
                type="button"
                onClick={() => setStudio(null)}
                className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Close panel
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-3">
              <div>
                <label htmlFor="pyq-module" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Destination Module
                </label>
                <select
                  id="pyq-module"
                  value={pyqModule}
                  onChange={(e) => setPyqModule(e.target.value as ModuleId)}
                  className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                >
                  {MODULES.map((m) => (
                    <option key={m.id} value={m.id}>{m.id} — {m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="pyq-textarea" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Paste raw past-year stems (use (T)/(F) for MTF or Q:/A: blocks)
                </label>
                <textarea
                  id="pyq-textarea"
                  rows={7}
                  value={pyqText}
                  onChange={(e) => setPyqText(e.target.value)}
                  placeholder="Paste past-year questions here separated by blank lines..."
                  className="w-full p-3.5 rounded-2xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] font-mono"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#13294B] dark:text-[#EDF4FF]">Auto-Parse Preview</span>
                  <span className="font-mono text-[#266042] dark:text-[#8BE2B6] tabular-nums">
                    {parsedPyq.length} detected
                  </span>
                </div>

                {parsedPyq.length > 0 ? (
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
                    {parsedPyq.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white dark:bg-[#122138] border border-[#D7E3F4] dark:border-[#26416B] p-3 space-y-1"
                      >
                        <div className="text-[11px] font-mono font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                          {item.format} · {pyqModule}
                        </div>
                        <p className="text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                          {item.title}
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

              <button
                type="button"
                disabled={parsedPyq.length === 0}
                onClick={handleImportPyq}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl mc-btn-primary disabled:opacity-45 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                Import {parsedPyq.length || ''} Parsed Cards to Library
              </button>
            </div>
          </div>
        </section>
      )}

      {studio === 'manual' && (
        <section className="rounded-3xl mc-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
              Manual Card Builder
            </h3>
            <button
              type="button"
              onClick={() => setStudio(null)}
              className="text-xs font-semibold text-[#3C587A] hover:text-[#13294B] dark:text-[#C2D6F2] inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Close panel
            </button>
          </div>

          <form onSubmit={handleSaveManual} className="space-y-4">
            {/* Format Selector for all 6 types */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Select card format">
                {(['MTF', 'SBAQ', 'SEQ', 'OSPE', 'CLASH', 'FLASHCARD'] as StudyFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    role="radio"
                    aria-checked={manualFormat === fmt}
                    onClick={() => {
                      setManualFormat(fmt);
                      if (fmt !== 'FLASHCARD') setBulkFlashcardMode(false);
                    }}
                    className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      manualFormat === fmt
                        ? 'mc-btn-primary border-transparent'
                        : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              {manualFormat === 'FLASHCARD' && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={bulkFlashcardMode}
                  onClick={() => setBulkFlashcardMode((v) => !v)}
                  className={`min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    bulkFlashcardMode
                      ? 'mc-pill-sage'
                      : 'bg-[#F5FAFF] text-[#3C587A] border-[#C7DDF6] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:border-[#32548A]'
                  }`}
                >
                  Bulk Flashcard Mode: {bulkFlashcardMode ? 'ON' : 'OFF'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="manual-module" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Module
                </label>
                <select
                  id="manual-module"
                  value={manualModule}
                  onChange={(e) => setManualModule(e.target.value as ModuleId)}
                  className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                >
                  {MODULES.map((m) => (
                    <option key={m.id} value={m.id}>{m.id} — {m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="manual-discipline" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Discipline
                </label>
                <select
                  id="manual-discipline"
                  value={manualDiscipline}
                  onChange={(e) => setManualDiscipline(e.target.value as DisciplineId)}
                  className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                >
                  {DISCIPLINES.map((d) => (
                    <option key={d.id} value={d.id}>{d.id} — {d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {!bulkFlashcardMode && (
              <div>
                <label htmlFor="manual-title" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Card Title
                </label>
                <input
                  id="manual-title"
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  placeholder={`e.g. ${manualModule} High-Yield ${manualFormat} Concept`}
                  className="w-full h-10 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
            )}

            <div>
              <label htmlFor="manual-body" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                {bulkFlashcardMode
                  ? 'Bulk flashcards (one per line: Front Question :: Back Answer)'
                  : 'Stem / Vignette / Prompt'}
              </label>
              <textarea
                id="manual-body"
                rows={4}
                value={manualBody}
                onChange={(e) => setManualBody(e.target.value)}
                placeholder={
                  bulkFlashcardMode
                    ? 'Foramen rotundum transmits? :: CN V2 (Maxillary nerve)\nForamen spinosum transmits? :: Middle meningeal artery'
                    : 'Enter clinical vignette, stem, or question prompt...'
                }
                className="w-full p-3.5 rounded-2xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
            </div>

            {!bulkFlashcardMode && (
              <div>
                <label htmlFor="manual-answer" className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
                  Key Answer / Cloze / Clinical Pearl
                </label>
                <input
                  id="manual-answer"
                  type="text"
                  value={manualAnswer}
                  onChange={(e) => setManualAnswer(e.target.value)}
                  placeholder="Enter key answer or {{cloze}} text..."
                  className="w-full h-10 px-3.5 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
                />
              </div>
            )}

            {manualError && (
              <p role="alert" className="text-xs font-semibold text-[#9C365C] dark:text-[#F9ADC7]">
                {manualError}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] px-6 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold cursor-pointer"
              >
                {bulkFlashcardMode ? 'Create Bulk Flashcards' : `Save ${manualFormat} Card`}
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
