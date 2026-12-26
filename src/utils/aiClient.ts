import { getFirebaseIdToken, isServerAiConfigured } from '../lib/firebase';
import type {
  DisciplineId,
  ModuleId,
  OspeSubQuestion,
  SeqRubricItem,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
import { convertAiItemsToStudyCards } from './lectureGenerator';
import type { ExtractedSlide } from './pdfExtractor';

const CLIENT_GEMINI_MODEL =
  (import.meta.env?.VITE_GEMINI_MODEL as string | undefined)?.trim() ||
  'gemini-3.5-flash-lite';

const SESSION_KEY_STORAGE = 'medchamp_session_gemini_key';
let memorySessionKey = '';

export function getSessionGeminiKey(): string {
  if (memorySessionKey) return memorySessionKey;
  if (typeof window === 'undefined') return '';
  try {
    return window.sessionStorage.getItem(SESSION_KEY_STORAGE)?.trim() || '';
  } catch {
    return '';
  }
}

export function setSessionGeminiKey(rawKey: string): void {
  const trimmed = rawKey.trim();
  memorySessionKey = trimmed;
  if (typeof window === 'undefined') return;
  try {
    if (trimmed) {
      window.sessionStorage.setItem(SESSION_KEY_STORAGE, trimmed);
    } else {
      window.sessionStorage.removeItem(SESSION_KEY_STORAGE);
    }
  } catch {
    // Ignore restricted sessionStorage errors
  }
}

function resolveEffectiveSessionKey(explicitKey?: string): string {
  const trimmed = explicitKey?.trim() || '';
  if (trimmed) {
    setSessionGeminiKey(trimmed);
    return trimmed;
  }
  return getSessionGeminiKey();
}

function shouldFallbackToDirectByok(status: number, effectiveKey: string): boolean {
  if (!effectiveKey) return false;
  return (
    status === 400 ||
    status === 401 ||
    status === 403 ||
    status === 404 ||
    status === 502 ||
    status === 503
  );
}

async function buildHeaders(
  effectiveKey: string
): Promise<{ headers: Record<string, string>; hasAuthToken: boolean }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const idToken = await getFirebaseIdToken();
  if (idToken) {
    headers['Authorization'] = `Bearer ${idToken}`;
  }
  if (effectiveKey) {
    headers['x-gemini-api-key'] = effectiveKey;
  }
  return { headers, hasAuthToken: Boolean(idToken) };
}

function missingAiAccessMessage(featureLabel: string): string {
  if (isServerAiConfigured) {
    return `Please sign in first to use ${featureLabel}, or paste an optional session Gemini API key.`;
  }
  return `Please sign in with Google or paste an optional session Gemini API key (saved for this tab only) to use ${featureLabel}.`;
}

export async function runGeminiVisionOcr(
  pages: Array<{ pageNumber: number; imageDataUrl: string }>,
  sessionApiKey?: string
): Promise<ExtractedSlide[]> {
  if (!pages.length) return [];
  const effectiveKey = resolveEffectiveSessionKey(sessionApiKey);
  const { headers, hasAuthToken } = await buildHeaders(effectiveKey);

  if (!hasAuthToken && effectiveKey) {
    return runDirectGeminiVisionOcr(pages.slice(0, 6), effectiveKey);
  }
  if (!hasAuthToken && !effectiveKey) {
    throw new Error(missingAiAccessMessage('Gemini Vision OCR'));
  }

  const resp = await fetch('/api/ai/ocr', {
    method: 'POST',
    headers,
    body: JSON.stringify({ pages: pages.slice(0, 6) }),
  });

  if (shouldFallbackToDirectByok(resp.status, effectiveKey)) {
    return runDirectGeminiVisionOcr(pages.slice(0, 6), effectiveKey);
  }

  const data = (await resp.json().catch(() => ({}))) as {
    pages?: ExtractedSlide[];
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(
      data.error ||
        `Gemini Vision OCR failed (${resp.status}). Use Offline Browser OCR instead.`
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

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    CLIENT_GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;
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
    throw new Error(`Gemini Vision OCR request failed (${resp.status}). Check your Gemini API key.`);
  }
  const data = (await resp.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const parsed = JSON.parse(raw) as { pages?: ExtractedSlide[] };
  return Array.isArray(parsed.pages) ? parsed.pages : [];
}

export async function runStrictAiGenerate(params: {
  mode: 'from_pdf' | 'solve_bank' | 'from_topic';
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
  const v1Formats = params.formats.map((f) => f.toLowerCase());
  const effectiveKey = resolveEffectiveSessionKey(params.sessionApiKey);
  const { headers, hasAuthToken } = await buildHeaders(effectiveKey);

  let rawItems: unknown[] = [];
  if (!hasAuthToken && effectiveKey) {
    rawItems = await runDirectGeminiGenerate(params, effectiveKey);
  } else if (!hasAuthToken && !effectiveKey) {
    throw new Error(
      missingAiAccessMessage(
        params.mode === 'solve_bank'
          ? 'AI Past-Year Solver'
          : params.mode === 'from_topic'
            ? 'Topic Generator'
            : 'AI Question Generation'
      )
    );
  } else {
    const resp = await fetch('/api/ai/generate', {
      method: 'POST',
      headers,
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

    if (shouldFallbackToDirectByok(resp.status, effectiveKey)) {
      rawItems = await runDirectGeminiGenerate(params, effectiveKey);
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
  }

  const sourceTag = params.fileName
    ? `PDF: ${params.fileName.replace(/\.[^.]+$/, '')}`.slice(0, 60)
    : params.mode === 'from_pdf'
      ? 'Lecture Notes PDF'
      : params.mode === 'from_topic'
        ? `Topic: ${params.rawText.trim().slice(0, 48)}`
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
    mode: 'from_pdf' | 'solve_bank' | 'from_topic';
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
  const safeFormats = params.formats.map((f) => f.toLowerCase());
  const prompt = `You are a senior medical educator. Module: ${params.module}, Discipline: ${params.discipline}, Lecture: ${params.lectureTitle}.
${
  params.mode === 'solve_bank'
    ? `Draft verified-style answer keys & 1-line rationales for these past-year questions. Strictly enforce 5 statements (A-E) for MTF (with trapWord on false statements) and 4 options (A-D) for SBAQ with clinicalPearl.${
        params.slidesText
          ? `\nReference slides:\n${params.slidesText.slice(0, 10000)}`
          : ''
      }`
    : params.mode === 'from_topic'
      ? 'Generate high-yield MBBS exam-revision items on the medical topic / learning objective below. Strictly enforce 5 statements (A-E) for MTF with trapWord on false statements, 4 options (A-D) for SBAQ with clinicalPearl, and mark-by-mark rubricPoints for SEQ.'
      : `${
          params.strictLectureOnly
            ? 'STRICT LECTURE-ONLY: Every question, answer, distractor, and rationale MUST come EXCLUSIVELY from the uploaded lecture notes below, citing Slide N.'
            : 'Generate active-recall questions primarily from the lecture notes below, citing Slide N.'
        } Strictly enforce 5 statements (A-E) for MTF and 4 options (A-D) for SBAQ.`
}
Formats: ${safeFormats.join(', ')}. Generate up to ${params.count} items.
Return ONLY valid JSON: { "items": [ { "itemType": "mtf"|"sbaq"|"seq"|"clash"|"flashcard", "title": "...", "payload": { ... } } ] }.
Input:\n"""\n${params.rawText.slice(0, 20000)}\n"""`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    CLIENT_GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.25,
        responseMimeType: 'application/json',
        maxOutputTokens: 8192,
      },
    }),
  });
  if (!resp.ok) {
    throw new Error(`Gemini API request failed (${resp.status}). Check your Gemini API key.`);
  }
  const data = (await resp.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const parsed = JSON.parse(raw) as { items?: unknown[] };
  return Array.isArray(parsed.items) ? parsed.items : [];
}

export interface AiSeqGradeResult {
  results: Array<{ index: number; hit: boolean; feedback: string }>;
  missingStep: string;
  cached?: boolean;
}

async function runDirectGeminiRubricGrade(
  prompt: string,
  apiKey: string
): Promise<AiSeqGradeResult> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    CLIENT_GEMINI_MODEL
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const directResp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.15,
        responseMimeType: 'application/json',
      },
    }),
  });
  if (!directResp.ok) {
    throw new Error(`AI grading failed (${directResp.status}). Check your Gemini API key.`);
  }
  const data = (await directResp.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const parsed = JSON.parse(
    data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
  ) as AiSeqGradeResult;
  return {
    results: Array.isArray(parsed.results) ? parsed.results : [],
    missingStep: String(parsed.missingStep || ''),
  };
}

export async function runAiSeqGrade(params: {
  stem: string;
  answerText: string;
  rubric: SeqRubricItem[];
  sessionApiKey?: string;
}): Promise<AiSeqGradeResult> {
  const rubricPoints = params.rubric.map((r) => ({
    label: r.label,
    marks: r.marks,
    keywords: r.keywords,
  }));
  const effectiveKey = resolveEffectiveSessionKey(params.sessionApiKey);
  const { headers, hasAuthToken } = await buildHeaders(effectiveKey);

  const directPrompt = `Grade this medical student's short-answer bullet points against the mark scheme.
Question: ${params.stem.slice(0, 1500)}
Student Answer:
"""
${params.answerText.slice(0, 4000)}
"""
Mark Scheme Rubric:
${JSON.stringify(rubricPoints.slice(0, 20))}
Return ONLY valid JSON: { "results": [{ "index": 0, "hit": true, "feedback": "..." }], "missingStep": "..." }`;

  if (!hasAuthToken && effectiveKey) {
    return runDirectGeminiRubricGrade(directPrompt, effectiveKey);
  }
  if (!hasAuthToken && !effectiveKey) {
    throw new Error(missingAiAccessMessage('AI Rubric Check'));
  }

  const resp = await fetch('/api/ai/grade', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      stem: params.stem,
      answerText: params.answerText,
      rubricPoints,
    }),
  });

  if (shouldFallbackToDirectByok(resp.status, effectiveKey)) {
    return runDirectGeminiRubricGrade(directPrompt, effectiveKey);
  }

  const data = (await resp.json().catch(() => ({}))) as Partial<AiSeqGradeResult> & {
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(
      data.error || 'AI grading unavailable. Local keyword rubric grading remains active.'
    );
  }
  return {
    results: Array.isArray(data.results) ? data.results : [],
    missingStep: String(data.missingStep || ''),
    cached: Boolean(data.cached),
  };
}

export async function runAiOspeGrade(params: {
  stationPrompt: string;
  subQuestions: OspeSubQuestion[];
  answers: Record<string, string>;
  sessionApiKey?: string;
}): Promise<AiSeqGradeResult> {
  const effectiveKey = resolveEffectiveSessionKey(params.sessionApiKey);
  const { headers, hasAuthToken } = await buildHeaders(effectiveKey);

  const sqSummary = params.subQuestions.map((q, index) => ({
    index,
    label: q.label,
    prompt: q.prompt,
    expectedAnswer: q.expectedAnswer,
    marks: q.marks,
    studentAnswer: params.answers[q.id] || '',
  }));
  const directPrompt = `Grade this medical student's OSPE station sub-question responses mark-by-mark against the expected answers.
Station: ${params.stationPrompt.slice(0, 1000)}
Sub-questions & Student Answers:
${JSON.stringify(sqSummary.slice(0, 15))}
Return ONLY valid JSON: { "results": [{ "index": 0, "hit": true, "feedback": "..." }], "missingStep": "..." }`;

  if (!hasAuthToken && effectiveKey) {
    return runDirectGeminiRubricGrade(directPrompt, effectiveKey);
  }
  if (!hasAuthToken && !effectiveKey) {
    throw new Error(missingAiAccessMessage('AI Station Check'));
  }

  const resp = await fetch('/api/ai/grade', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      format: 'ospe',
      stationPrompt: params.stationPrompt,
      subQuestions: params.subQuestions.map((q) => ({
        id: q.id,
        label: q.label,
        prompt: q.prompt,
        expectedAnswer: q.expectedAnswer,
        keywords: q.keywords,
        marks: q.marks,
      })),
      answers: params.answers,
    }),
  });

  if (shouldFallbackToDirectByok(resp.status, effectiveKey)) {
    return runDirectGeminiRubricGrade(directPrompt, effectiveKey);
  }

  const data = (await resp.json().catch(() => ({}))) as Partial<AiSeqGradeResult> & {
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(
      data.error || 'AI OSPE grading unavailable. Local keyword grading remains active.'
    );
  }
  return {
    results: Array.isArray(data.results) ? data.results : [],
    missingStep: String(data.missingStep || ''),
    cached: Boolean(data.cached),
  };
}
