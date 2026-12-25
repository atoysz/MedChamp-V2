import { useState } from 'react';
import { ImagePlus, MapPin, Plus, Trash2 } from 'lucide-react';
import { MODULE_MAP, makeLectureId } from '../../data/taxonomy';
import type {
  DisciplineId,
  ModuleId,
  OspeCard,
  OspeDiagramId,
  OspeLabRow,
  OspePin,
  OspeSubQuestion,
} from '../../types/medchamp';
import { renderPdfPageToDataUrl } from '../../utils/pdfExtractor';
import { validateCardFormat } from '../../utils/studyLogic';
import { OSPE_DIAGRAM_TITLES, OspeSvgGraphic } from '../ospeSvgs';

interface SlideToOspeBuilderProps {
  module: ModuleId;
  discipline: DisciplineId;
  lectureTitle: string;
  pdfFile?: File | null;
  pdfPageCount?: number;
  allowBuiltInDiagrams?: boolean;
  onSaveOspe: (card: OspeCard) => void;
}

function compressImageToWebp(file: File): Promise<string> {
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
        resolve(
          webp.startsWith('data:image/webp')
            ? webp
            : canvas.toDataURL('image/jpeg', 0.8)
        );
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function SlideToOspeBuilder({
  module,
  discipline,
  lectureTitle,
  pdfFile = null,
  pdfPageCount = 0,
  allowBuiltInDiagrams = false,
  onSaveOspe,
}: SlideToOspeBuilderProps) {
  const [title, setTitle] = useState(
    pdfFile ? `${lectureTitle} — Slide OSPE` : ''
  );
  const [slidePage, setSlidePage] = useState(1);
  const [renderingSlide, setRenderingSlide] = useState(false);
  const [diagramType, setDiagramType] = useState<OspeDiagramId>(
    allowBuiltInDiagrams ? 'kidney_ureter' : 'custom-image'
  );
  const [imageUrl, setImageUrl] = useState<string>('');
  const [stationPrompt, setStationPrompt] = useState(
    'Identify the pinned structures and answer the station questions below.'
  );
  const [timeLimitSec, setTimeLimitSec] = useState(180);
  const [pins, setPins] = useState<OspePin[]>([
    { id: 'A', x: 38, y: 34, structure: 'Structure A', clinicalNote: '' },
    { id: 'B', x: 64, y: 52, structure: 'Structure B', clinicalNote: '' },
  ]);
  const [labPanelTitle, setLabPanelTitle] = useState('Station Investigation Panel');
  const [labRows, setLabRows] = useState<OspeLabRow[]>([]);
  const [subQuestions, setSubQuestions] = useState<OspeSubQuestion[]>([
    {
      id: `ospe-q-${Date.now()}-1`,
      label: '(a)',
      prompt: 'Identify the anatomical structure marked by Pin A.',
      expectedAnswer: 'Structure A',
      keywords: ['structure'],
      marks: 2,
    },
    {
      id: `ospe-q-${Date.now()}-2`,
      label: '(b)',
      prompt: 'State one clinical correlation or landmark feature of Pin B.',
      expectedAnswer: 'Structure B clinical correlation',
      keywords: ['clinical'],
      marks: 2,
    },
  ]);
  const [stationAnswer, setStationAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleRenderPdfSlide = async () => {
    if (!pdfFile) return;
    setError(null);
    setRenderingSlide(true);
    try {
      const url = await renderPdfPageToDataUrl(pdfFile, slidePage);
      setImageUrl(url);
      setDiagramType('custom-image');
      if (!title.trim()) {
        setTitle(`${lectureTitle} — Slide ${slidePage} OSPE`);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to render PDF slide.'
      );
    } finally {
      setRenderingSlide(false);
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const url = await compressImageToWebp(file);
      setImageUrl(url);
      setDiagramType('custom-image');
    } catch {
      setError('Failed to process uploaded image.');
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    const nextLetter = String.fromCharCode(65 + (pins.length % 26));
    setPins((prev) => [
      ...prev,
      {
        id: nextLetter,
        x: Math.max(4, Math.min(96, x)),
        y: Math.max(4, Math.min(96, y)),
        structure: `Structure ${nextLetter}`,
        clinicalNote: '',
      },
    ]);
  };

  const handleSave = () => {
    setError(null);
    if (!imageUrl && diagramType === 'custom-image') {
      setError('Render a PDF slide or upload an image before saving.');
      return;
    }

    const totalMarks = subQuestions.reduce((s, q) => s + q.marks, 0);
    const card: OspeCard = {
      id: `ospe-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      format: 'OSPE',
      module,
      discipline,
      semester: MODULE_MAP[module].semester,
      lectureId: makeLectureId(module, lectureTitle || 'OSPE Stations'),
      lectureTitle: lectureTitle || 'OSPE Stations',
      sourceTag: pdfFile ? `PDF Slide ${slidePage}` : 'Manual OSPE',
      title: title.trim() || `${module} OSPE Station`,
      verification: pdfFile ? 'AI Draft' : 'Verified',
      highYield: true,
      due: true,
      weak: false,
      diagramType,
      mediaKind: diagramType === 'custom-image' ? 'uploaded_image' : 'gross_diagram',
      stationCaption: title.trim() || undefined,
      imageUrl: diagramType === 'custom-image' ? imageUrl : undefined,
      totalMarks,
      stationPrompt: stationPrompt.trim(),
      timeLimitSec: Math.max(30, Number(timeLimitSec) || 180),
      pins,
      labPanelTitle: labPanelTitle.trim() || undefined,
      labRows,
      subQuestions,
      stationAnswer:
        stationAnswer.trim() ||
        pins.map((p) => `${p.id}: ${p.structure}`).join(' · '),
    };

    const errs = validateCardFormat(card);
    if (errs.length > 0) {
      setError(errs[0]);
      return;
    }
    onSaveOspe(card);
  };

  return (
    <div className="space-y-5">
      {/* Slide or Image Source Controls */}
      <div className="rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46]/70 border border-[#C7DDF6] dark:border-[#32548A] p-4 space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          {pdfFile && pdfPageCount > 0 && (
            <>
              <div>
                <label
                  htmlFor="ospe-slide-num"
                  className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1"
                >
                  PDF Slide # (1–{pdfPageCount})
                </label>
                <input
                  id="ospe-slide-num"
                  type="number"
                  min={1}
                  max={pdfPageCount}
                  value={slidePage}
                  onChange={(e) =>
                    setSlidePage(
                      Math.max(1, Math.min(pdfPageCount, Number(e.target.value) || 1))
                    )
                  }
                  className="w-28 h-10 px-3 rounded-xl text-sm bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] tabular-nums"
                />
              </div>
              <button
                type="button"
                disabled={renderingSlide}
                onClick={() => void handleRenderPdfSlide()}
                className="min-h-[40px] px-4 rounded-xl mc-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                {renderingSlide ? 'Rendering Slide...' : 'Render Slide as OSPE Image'}
              </button>
            </>
          )}

          {allowBuiltInDiagrams && (
            <div className="min-w-[220px]">
              <label
                htmlFor="ospe-diagram-select"
                className="block text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2] mb-1"
              >
                Diagram / Specimen
              </label>
              <select
                id="ospe-diagram-select"
                value={diagramType}
                onChange={(e) =>
                  setDiagramType(e.target.value as OspeDiagramId)
                }
                className="w-full h-10 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              >
                {(Object.keys(OSPE_DIAGRAM_TITLES) as OspeDiagramId[]).map(
                  (id) => (
                    <option key={id} value={id}>
                      {OSPE_DIAGRAM_TITLES[id]}
                    </option>
                  )
                )}
              </select>
            </div>
          )}

          <label className="min-h-[40px] px-4 rounded-xl bg-white hover:bg-[#EAF3FE] dark:bg-[#122138] dark:hover:bg-[#1E3557] border border-[#C7DDF6] dark:border-[#32548A] text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-2 cursor-pointer">
            <ImagePlus className="w-4 h-4" />
            <span>{imageUrl ? 'Replace Image' : 'Upload Image (WebP)'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => void handleUploadImage(e)}
              className="sr-only"
            />
          </label>
        </div>

        {/* Interactive Click-to-Pin Canvas */}
        {(imageUrl || diagramType !== 'custom-image') && (
          <div className="space-y-2">
            <p className="text-xs text-[#4C688C] dark:text-[#96B2D6] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#4F86E8]" />
              Click anywhere on the image below to place a new pin.
            </p>
            <div
              onClick={handleCanvasClick}
              role="button"
              tabIndex={0}
              aria-label="Interactive OSPE pin placement canvas"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const nextLetter = String.fromCharCode(65 + (pins.length % 26));
                  setPins((prev) => [
                    ...prev,
                    { id: nextLetter, x: 50, y: 50, structure: `Structure ${nextLetter}`, clinicalNote: '' },
                  ]);
                }
              }}
              className="relative w-full max-w-xl aspect-[4/3] mx-auto rounded-2xl bg-white dark:bg-[#0E1B30] border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden cursor-crosshair select-none flex items-center justify-center p-2"
            >
              {diagramType === 'custom-image' && imageUrl ? (
                <img
                  src={imageUrl}
                  alt="OSPE slide preview"
                  className="w-full h-full object-contain pointer-events-none"
                />
              ) : (
                <div className="w-full h-full pointer-events-none">
                  <OspeSvgGraphic diagramType={diagramType} />
                </div>
              )}

              {pins.map((pin) => (
                <span
                  key={`${pin.id}-${pin.x}-${pin.y}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#4F86E8] text-white border-2 border-white font-mono text-xs font-bold flex items-center justify-center shadow-md pointer-events-none"
                >
                  {pin.id}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Station Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
            OSPE Station Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={`e.g. ${module} Pinned Specimen / Slide Station`}
            className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
            Timer (seconds)
          </label>
          <input
            type="number"
            min={30}
            max={600}
            step={30}
            value={timeLimitSec}
            onChange={(e) => setTimeLimitSec(Number(e.target.value) || 180)}
            className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] tabular-nums"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
          Station Prompt / Scenario
        </label>
        <textarea
          rows={2}
          value={stationPrompt}
          onChange={(e) => setStationPrompt(e.target.value)}
          className="w-full p-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
        />
      </div>

      {/* Pins List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Pinned Structures ({pins.length})
          </span>
        </div>
        <div className="space-y-2">
          {pins.map((pin, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-xl p-2.5 bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B]"
            >
              <span className="sm:col-span-1 font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                Pin {pin.id} ({pin.x}%,{pin.y}%)
              </span>
              <input
                type="text"
                value={pin.structure}
                onChange={(e) => {
                  const next = [...pins];
                  next[idx] = { ...pin, structure: e.target.value };
                  setPins(next);
                }}
                placeholder="Structure name"
                className="sm:col-span-5 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
              <input
                type="text"
                value={pin.clinicalNote ?? ''}
                onChange={(e) => {
                  const next = [...pins];
                  next[idx] = { ...pin, clinicalNote: e.target.value };
                  setPins(next);
                }}
                placeholder="Hint / clinical note (optional)"
                className="sm:col-span-5 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
              />
              <button
                type="button"
                aria-label={`Remove Pin ${pin.id}`}
                onClick={() => setPins(pins.filter((_, i) => i !== idx))}
                className="sm:col-span-1 justify-self-end p-1.5 text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Optional Lab Panel */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Lab / Investigation Panel ({labRows.length} rows)
          </span>
          <button
            type="button"
            onClick={() =>
              setLabRows((prev) => [
                ...prev,
                { parameter: 'Parameter', value: 'Value', reference: 'Ref', flag: 'High' },
              ])
            }
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Lab Row
          </button>
        </div>
        {labRows.length > 0 && (
          <input
            type="text"
            value={labPanelTitle}
            onChange={(e) => setLabPanelTitle(e.target.value)}
            placeholder="Lab Panel Title"
            className="w-full h-8 px-3 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF]"
          />
        )}
        {labRows.map((row, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
            <input
              type="text"
              value={row.parameter}
              onChange={(e) => {
                const next = [...labRows];
                next[idx] = { ...row, parameter: e.target.value };
                setLabRows(next);
              }}
              placeholder="Test"
              className="col-span-4 h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
            />
            <input
              type="text"
              value={row.value}
              onChange={(e) => {
                const next = [...labRows];
                next[idx] = { ...row, value: e.target.value };
                setLabRows(next);
              }}
              placeholder="Result"
              className="col-span-3 h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
            />
            <input
              type="text"
              value={row.reference ?? ''}
              onChange={(e) => {
                const next = [...labRows];
                next[idx] = { ...row, reference: e.target.value };
                setLabRows(next);
              }}
              placeholder="Ref"
              className="col-span-2 h-8 px-2 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
            />
            <select
              value={row.flag}
              onChange={(e) => {
                const next = [...labRows];
                next[idx] = {
                  ...row,
                  flag: e.target.value as OspeLabRow['flag'],
                };
                setLabRows(next);
              }}
              className="col-span-2 h-8 px-1.5 rounded-lg text-xs bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
            >
              <option value="High">High</option>
              <option value="Low">Low</option>
              <option value="Pos">Pos</option>
              <option value="Normal">Normal</option>
            </select>
            <button
              type="button"
              onClick={() => setLabRows(labRows.filter((_, i) => i !== idx))}
              className="col-span-1 justify-self-end text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer"
              aria-label="Remove lab row"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Mark-by-Mark Sub-Questions */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#13294B] dark:text-[#EDF4FF]">
            Mark-by-Mark Sub-Questions ({subQuestions.reduce((s, q) => s + q.marks, 0)} marks)
          </span>
          <button
            type="button"
            onClick={() =>
              setSubQuestions((prev) => [
                ...prev,
                {
                  id: `ospe-q-${Date.now()}-${prev.length + 1}`,
                  label: `(${String.fromCharCode(97 + prev.length)})`,
                  prompt: 'New sub-question',
                  expectedAnswer: 'Expected answer',
                  keywords: ['answer'],
                  marks: 1,
                },
              ])
            }
            className="text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF] inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Sub-Question
          </button>
        </div>

        {subQuestions.map((q, idx) => (
          <div
            key={q.id}
            className="rounded-xl p-3 bg-[#F6FAFF] dark:bg-[#172A46] border border-[#D2E4F8] dark:border-[#26416B] space-y-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#82B8FF]">
                {q.label}
              </span>
              <input
                type="text"
                value={q.prompt}
                onChange={(e) => {
                  const next = [...subQuestions];
                  next[idx] = { ...q, prompt: e.target.value };
                  setSubQuestions(next);
                }}
                placeholder="Sub-question prompt"
                className="flex-1 h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
              />
              <input
                type="number"
                min={1}
                max={10}
                value={q.marks}
                onChange={(e) => {
                  const next = [...subQuestions];
                  next[idx] = { ...q, marks: Math.max(1, Number(e.target.value) || 1) };
                  setSubQuestions(next);
                }}
                className="w-14 h-8 px-2 rounded-lg text-xs font-mono text-center bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
              />
              {subQuestions.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSubQuestions(subQuestions.filter((_, i) => i !== idx))
                  }
                  className="p-1 text-[#9C365C] dark:text-[#F9ADC7] cursor-pointer"
                  aria-label="Remove sub-question"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={q.expectedAnswer}
                onChange={(e) => {
                  const next = [...subQuestions];
                  next[idx] = { ...q, expectedAnswer: e.target.value };
                  setSubQuestions(next);
                }}
                placeholder="Marking key answer"
                className="h-8 px-2.5 rounded-lg text-xs bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
              />
              <input
                type="text"
                value={q.keywords.join(', ')}
                onChange={(e) => {
                  const next = [...subQuestions];
                  next[idx] = {
                    ...q,
                    keywords: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  };
                  setSubQuestions(next);
                }}
                placeholder="Keywords (comma-separated)"
                className="h-8 px-2.5 rounded-lg text-xs font-mono bg-white dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A]"
              />
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#3C587A] dark:text-[#C2D6F2] mb-1">
          Station Summary / Model Explanation
        </label>
        <input
          type="text"
          value={stationAnswer}
          onChange={(e) => setStationAnswer(e.target.value)}
          placeholder="Concise summary shown on reveal"
          className="w-full h-10 px-3 rounded-xl text-sm bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A]"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-semibold text-[#9C365C] dark:text-[#F9ADC7]">
          {error}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="min-h-[44px] px-6 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold cursor-pointer"
        >
          Save OSPE Station to Library
        </button>
      </div>
    </div>
  );
}
