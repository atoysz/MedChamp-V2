import type { DisciplineId, ModuleId, StudyCard, StudyFormat } from '../types/medchamp';
import { convertAiItemsToStudyCards } from './lectureGenerator';
import type { ExtractedSlide } from './pdfExtractor';

function buildHeaders(sessionApiKey?: string): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (sessionApiKey && sessionApiKey.trim()) {
    headers['x-gemini-api-key'] = sessionApiKey.trim();
  }
  return headers;
}

export async function runGeminiVisionOcr(
  pages: Array<{ pageNumber: number; imageDataUrl: string }>,
  sessionApiKey?: string
): Promise<ExtractedSlide[]> {
  if (!pages.length) return [];

  const resp = await fetch('/api/ai/ocr', {
    method: 'POST',
    headers: buildHeaders(sessionApiKey),
    body: JSON.stringify({ pages: pages.slice(0, 6) }),
  });

  if (resp.status === 404 && sessionApiKey?.trim()) {
    return runDirectGeminiVisionOcr(pages.slice(0, 6), sessionApiKey.trim());
  }

  const data = (await resp.json().catch(() => ({}))) as {
    pages?: ExtractedSlide[];
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(
      data.error || `Gemini Vision OCR failed (${resp.status}). Use Offline Browser OCR instead.`
    );
  }
  return Array.isArray(data.pages) ? data.pages : [];
}

async function runDirectGeminiVisionOcr(
  pages: Array<{ pageNumber: number; imageDataUrl: string }>,
  apiKey: string
): Promise<ExtractedSlide[]> {
  const parts: Array<Record<string, unknown>> = [
    {
      text: `Transcribe ALL visible medical lecture text from the following slide image(s) faithfully.
Keep headings, bullet points, table values, diagram labels, drug names, doses, and numbers accurate.
Do NOT invent facts not visible on the slide.
Return ONLY valid JSON: { "pages": [{ "pageNumber": 1, "text": "..." }] }`,
    },
  ];

  for (const entry of pages) {
    const match = entry.imageDataUrl.match(
      /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/
    );
    if (!match) continue;
    const mimeType = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
    parts.push({ text: `Slide pageNumber: ${entry.pageNumber}` });
    parts.push({ inlineData: { mimeType, data: match[2] } });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!resp.ok) {
    throw new Error(`Gemini Vision OCR request failed (${resp.status}).`);
  }
  const data = (await resp.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const parsed = JSON.parse(raw) as { pages?: ExtractedSlide[] };
  return Array.isArray(parsed.pages) ? parsed.pages : [];
}

export async function runStrictAiGenerate(params: {
  mode: 'from_pdf' | 'solve_bank';
  rawText: string;
  slidesText?: string;
  fileName?: string;
  formats: StudyFormat[];
  count: number;
  strictLectureOnly: boolean;
  module: ModuleId;
  discipline: DisciplineId;
  lectureTitle: string;
  sessionApiKey?: string;
}): Promise<StudyCard[]> {
  const v1Formats = params.formats
    .filter((f) => f !== 'OSPE')
    .map((f) => f.toLowerCase());

  const resp = await fetch('/api/ai/generate', {
    method: 'POST',
    headers: buildHeaders(params.sessionApiKey),
    body: JSON.stringify({
      mode: params.mode,
      rawText: params.rawText,
      slidesText: params.slidesText,
      fileName: params.fileName,
      formats: v1Formats.length ? v1Formats : ['mtf', 'sbaq'],
      count: params.count,
      strictLectureOnly: params.strictLectureOnly,
      module: params.module,
      discipline: params.discipline,
      lecture: params.lectureTitle,
    }),
  });

  let rawItems: unknown[] = [];
  if (resp.status === 404 && params.sessionApiKey?.trim()) {
    rawItems = await runDirectGeminiGenerate(params, params.sessionApiKey.trim());
  } else {
    const data = (await resp.json().catch(() => ({}))) as {
      items?: unknown[];
      error?: string;
    };
    if (!resp.ok) {
      throw new Error(
        data.error ||
          `AI generation unavailable (${resp.status}). Use Instant Offline generation or enter your session Gemini API key.`
      );
    }
    rawItems = Array.isArray(data.items) ? data.items : [];
  }

  const sourceTag = params.fileName
    ? `PDF: ${params.fileName.replace(/\.[^.]+$/, '')}`.slice(0, 60)
    : params.mode === 'from_pdf'
      ? 'Lecture Notes PDF'
      : 'AI Past-Year Solver';

  return convertAiItemsToStudyCards(rawItems, {
    module: params.module,
    discipline: params.discipline,
    lectureTitle: params.lectureTitle,
    sourceTag,
  });
}

async function runDirectGeminiGenerate(
  params: {
    mode: 'from_pdf' | 'solve_bank';
    rawText: string;
    slidesText?: string;
    formats: StudyFormat[];
    count: number;
    strictLectureOnly: boolean;
    module: ModuleId;
    discipline: DisciplineId;
    lectureTitle: string;
  },
  apiKey: string
): Promise<unknown[]> {
  const safeFormats = params.formats
    .filter((f) => f !== 'OSPE')
    .map((f) => f.toLowerCase());
  const prompt = `You are a senior medical educator. Module: ${params.module}, Discipline: ${params.discipline}, Lecture: ${params.lectureTitle}.
${
  params.mode === 'solve_bank'
    ? `Draft verified-style answer keys & 1-line rationales for these past-year questions.${
        params.slidesText ? `\nReference slides:\n${params.slidesText.slice(0, 10000)}` : ''
      }`
    : `${
        params.strictLectureOnly
          ? 'STRICT LECTURE-ONLY: Every question, answer, distractor, and rationale MUST come EXCLUSIVELY from the uploaded lecture notes below, citing Slide N.'
          : 'Generate active-recall questions primarily from the lecture notes below, citing Slide N.'
      }`
}
Formats: ${safeFormats.join(', ')}. Generate up to ${params.count} items.
Return ONLY valid JSON: { "items": [ { "itemType": "mtf"|"sbaq"|"seq"|"clash"|"flashcard", "title": "...", "payload": { ... } } ] }.
Input:\n"""\n${params.rawText.slice(0, 20000)}\n"""`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.25,
        responseMimeType: 'application/json',
      },
    }),
  });
  if (!resp.ok) {
    throw new Error(`Gemini API request failed (${resp.status}).`);
  }
  const data = (await resp.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const parsed = JSON.parse(raw) as { items?: unknown[] };
  return Array.isArray(parsed.items) ? parsed.items : [];
}
