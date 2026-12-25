import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import admin from 'firebase-admin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash-lite';
export const DEFAULT_AI_DAILY_LIMIT = 40;
export const BYOK_DAILY_CEILING = 250;
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_MEMORY_CACHE_ENTRIES = 250;

export function resolveGeminiModel(envModel = process.env.GEMINI_MODEL) {
  const candidate = String(envModel || DEFAULT_GEMINI_MODEL).trim();
  return /^[a-zA-Z0-9._-]+$/.test(candidate) ? candidate : DEFAULT_GEMINI_MODEL;
}

export function computeAiCacheKey(route, model, payload) {
  const hash = crypto.createHash('sha256');
  hash.update(JSON.stringify({ route, model, payload }));
  return hash.digest('hex').slice(0, 48);
}

function getUtcDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

// Initialize Firebase Admin safely if credentials/config exist
let projectId = process.env.GOOGLE_CLOUD_PROJECT || '';
const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
if (fs.existsSync(cfgPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    if (parsed.projectId) projectId = parsed.projectId;
  } catch {
    // ignore malformed config during startup
  }
}

let adminReady = false;
try {
  if (!admin.apps.length) {
    admin.initializeApp(projectId ? { projectId } : undefined);
  }
  adminReady = true;
} catch {
  adminReady = false;
}

function createMemoryCacheStore() {
  const map = new Map();
  return {
    async get(key) {
      const entry = map.get(key);
      if (!entry) return null;
      if (entry.expiresAt && Date.now() > entry.expiresAt) {
        map.delete(key);
        return null;
      }
      return entry.value;
    },
    async set(key, value, ttlMs = CACHE_TTL_MS) {
      if (map.size >= MAX_MEMORY_CACHE_ENTRIES) {
        const oldestKey = map.keys().next().value;
        if (oldestKey) map.delete(oldestKey);
      }
      map.set(key, { value, expiresAt: Date.now() + ttlMs });
    },
  };
}

function createDefaultCacheStore(memoryCache) {
  return {
    async get(key) {
      const memHit = await memoryCache.get(key);
      if (memHit) return memHit;
      if (!adminReady) return null;
      try {
        const snap = await admin
          .firestore()
          .collection('aiExplanationCache')
          .doc(key)
          .get();
        if (!snap.exists) return null;
        const data = snap.data();
        if (data?.expiresAt && Date.now() > Number(data.expiresAt)) {
          return null;
        }
        const parsed = data?.responseJson ? JSON.parse(data.responseJson) : null;
        if (parsed) await memoryCache.set(key, parsed);
        return parsed;
      } catch {
        return null;
      }
    },
    async set(key, value, meta = {}) {
      await memoryCache.set(key, value);
      if (!adminReady) return;
      try {
        const responseJson = JSON.stringify(value);
        if (responseJson.length > 200_000) return;
        await admin
          .firestore()
          .collection('aiExplanationCache')
          .doc(key)
          .set({
            route: String(meta.route || 'ai'),
            model: String(meta.model || resolveGeminiModel()),
            responseJson,
            createdAt: Date.now(),
            expiresAt: Date.now() + CACHE_TTL_MS,
          });
      } catch {
        // Non-fatal: in-memory cache still holds entry
      }
    },
  };
}

function createMemoryRateLimiter() {
  const counts = new Map();
  return {
    async consume(uid, limit) {
      const dateKey = getUtcDateKey();
      const docId = `${uid}_${dateKey}`;
      const current = counts.get(docId) || 0;
      if (current >= limit) {
        return { allowed: false, remaining: 0, limit };
      }
      const next = current + 1;
      counts.set(docId, next);
      return { allowed: true, remaining: Math.max(0, limit - next), limit };
    },
  };
}

function createDefaultRateLimiter(memoryLimiter) {
  return {
    async consume(uid, limit) {
      if (!adminReady) {
        return memoryLimiter.consume(uid, limit);
      }
      const dateKey = getUtcDateKey();
      const docId = `${uid}_${dateKey}`;
      const ref = admin.firestore().collection('aiUsageLimits').doc(docId);
      try {
        return await admin.firestore().runTransaction(async (tx) => {
          const snap = await tx.get(ref);
          const current = snap.exists ? Number(snap.data()?.count || 0) : 0;
          if (current >= limit) {
            return { allowed: false, remaining: 0, limit };
          }
          const next = current + 1;
          tx.set(
            ref,
            {
              ownerId: uid,
              dateKey,
              count: next,
              limit,
              updatedAt: Date.now(),
            },
            { merge: true }
          );
          return { allowed: true, remaining: Math.max(0, limit - next), limit };
        });
      } catch {
        return memoryLimiter.consume(uid, limit);
      }
    },
  };
}

async function callGeminiPartsJson({
  apiKey,
  model,
  parts,
  temperature = 0.25,
  fetchFn = fetch,
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const resp = await fetchFn(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature,
        responseMimeType: 'application/json',
      },
    }),
  });
  if (!resp.ok) {
    const text = await resp.text();
    const err = new Error(`Model request failed (${resp.status}): ${text.slice(0, 240)}`);
    err.status = resp.status >= 400 && resp.status < 500 ? 400 : 502;
    throw err;
  }
  const data = await resp.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  return JSON.parse(raw);
}

export function createMedChampApp(deps = {}) {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  const memoryCache = createMemoryCacheStore();
  const cacheStore = deps.cacheStore || createDefaultCacheStore(memoryCache);
  const memoryLimiter = createMemoryRateLimiter();
  const rateLimiter = deps.rateLimiter || createDefaultRateLimiter(memoryLimiter);
  const fetchFn = deps.fetchFn || fetch;
  const dailyLimit =
    Number(deps.dailyLimit ?? process.env.AI_DAILY_LIMIT) || DEFAULT_AI_DAILY_LIMIT;
  const getServerApiKey = () =>
    String(deps.serverApiKey ?? process.env.GEMINI_API_KEY ?? '').trim();
  const getModel = () => resolveGeminiModel(deps.model ?? process.env.GEMINI_MODEL);

  async function verifyCaller(req, res) {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Please sign in first to use AI assistance.' });
      return null;
    }
    const token = authHeader.slice(7).trim();
    if (!token) {
      res.status(401).json({ error: 'Missing authentication token.' });
      return null;
    }
    if (deps.verifyTokenFn) {
      try {
        return await deps.verifyTokenFn(token);
      } catch {
        res
          .status(401)
          .json({ error: 'Invalid or expired sign-in session. Please sign in again.' });
        return null;
      }
    }
    if (!adminReady) {
      res.status(503).json({ error: 'Auth verification is temporarily unavailable.' });
      return null;
    }
    try {
      return await admin.auth().verifyIdToken(token);
    } catch {
      res
        .status(401)
        .json({ error: 'Invalid or expired sign-in session. Please sign in again.' });
      return null;
    }
  }

  function resolveCallerApiKey(req) {
    const headerKey =
      typeof req.headers['x-gemini-api-key'] === 'string'
        ? req.headers['x-gemini-api-key'].trim()
        : '';
    if (headerKey) return { apiKey: headerKey, isByok: true };
    const serverKey = getServerApiKey();
    return { apiKey: serverKey, isByok: false };
  }

  async function enforceRateLimit(uid, isByok, res) {
    const effectiveLimit = isByok ? BYOK_DAILY_CEILING : dailyLimit;
    const verdict = await rateLimiter.consume(uid, effectiveLimit);
    if (!verdict.allowed) {
      res.status(429).json({
        error:
          'Daily AI assist limit reached for today to keep MedChamp free for everyone. Instant Offline generation, local keyword-rubric grading, and Offline Browser OCR remain unlimited — or enter your own session Gemini key.',
        rateLimited: true,
      });
      return false;
    }
    return true;
  }

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      model: getModel(),
      time: new Date().toISOString(),
    });
  });

  app.post('/api/ai/generate', async (req, res) => {
    const user = await verifyCaller(req, res);
    if (!user) return;

    const { apiKey, isByok } = resolveCallerApiKey(req);
    if (!apiKey) {
      res.status(400).json({
        error:
          'No Gemini API key provided. Enter your own key (session memory only) or click "Generate Questions (Instant Offline)".',
      });
      return;
    }

    const {
      mode,
      rawText,
      slidesText,
      fileName,
      formats,
      count,
      strictLectureOnly = true,
      module: mod,
      discipline: disc,
      lecture,
    } = req.body || {};

    if (!rawText || typeof rawText !== 'string' || rawText.trim().length < 20) {
      res.status(400).json({
        error: 'Please paste at least a short question block or upload lecture notes.',
      });
      return;
    }

    const safeRaw = rawText.slice(0, 22000);
    const safeSlides = typeof slidesText === 'string' ? slidesText.slice(0, 12000) : '';
    const safeMod = String(mod || 'CVS').slice(0, 20);
    const safeDisc = String(disc || 'ANA').slice(0, 10);
    const safeLec = String(lecture || 'Lecture Notes').slice(0, 120);
    const safeFile = String(fileName || '').slice(0, 80);
    const safeCount = Math.max(1, Math.min(12, Number(count) || 6));
    const safeFormats =
      Array.isArray(formats) && formats.length
        ? formats.filter((f) =>
            ['mtf', 'sbaq', 'seq', 'clash', 'flashcard'].includes(f)
          )
        : ['mtf', 'sbaq', 'seq'];
    const sourceLabel = safeFile
      ? `PDF: ${safeFile.replace(/\.[^.]+$/, '')}`.slice(0, 60)
      : mode === 'from_pdf'
        ? 'Lecture Notes PDF'
        : 'AI Draft';

    const model = getModel();
    const cacheKey = computeAiCacheKey('/api/ai/generate', model, {
      mode,
      safeRaw,
      safeSlides,
      safeMod,
      safeDisc,
      safeLec,
      safeCount,
      safeFormats,
      strictLectureOnly: Boolean(strictLectureOnly),
    });

    const cached = await cacheStore.get(cacheKey);
    if (cached && Array.isArray(cached.items)) {
      res.json({ items: cached.items, cached: true, model });
      return;
    }

    const ok = await enforceRateLimit(user.uid, isByok, res);
    if (!ok) return;

    const schemaHint = `{
  "items": [
    {
      "itemType": "mtf" | "sbaq" | "seq" | "clash" | "flashcard",
      "title": "short 4-9 word title",
      "module": "${safeMod}",
      "discipline": "${safeDisc}",
      "lecture": "${safeLec}",
      "sourceTag": "${sourceLabel}",
      "payload": {
        // for mtf: { "stem": "...", "statements": [{ "label": "A", "text": "...", "answer": true, "rationale": "1-line reason citing Slide N", "trapWord": "optional flipped word" }] }
        // for sbaq: { "vignette": "...", "question": "...", "options": [{ "label": "A", "text": "...", "isCorrect": false, "why": "1-line reason citing Slide N" }], "clinicalPearl": "..." }
        // for seq: { "stem": "...", "kind": "SEQ", "totalMarks": 4, "modelAnswer": "... (cite Slide N)", "rubricPoints": [{ "label": "...", "marks": 1, "keywords": ["word1", "word2"] }] }
        // for clash: { "deckTitle": "...", "columns": ["Col1", "Col2"], "rows": [{ "entity": "...", "columns": { "Col1": "...", "Col2": "..." }, "confusableNote": "..." }], "clues": [{ "prompt": "...", "correctEntity": "...", "explanation": "Slide N: ..." }] }
        // for flashcard: { "cardStyle": "flip" | "cloze", "front": "question prompt or sentence with {{hidden term}} for cloze", "back": "concise answer citing Slide N", "hint": "optional", "pearl": "optional" }
      }
    }
  ]
}`;

    const prompt =
      mode === 'solve_bank'
        ? `You are a senior medical educator helping a medical student draft answer keys for a past-year exam bank.
Module: ${safeMod}, Discipline: ${safeDisc}, Lecture: ${safeLec}.
${safeSlides ? `Ground your answers FIRST in these lecturer slides/notes:\n"""\n${safeSlides}\n"""\n` : ''}
Parse the following raw past-year questions and draft verified-style answers + crisp 1-line rationales.
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}
Keep rationales concise (max 24 words). Include up to ${safeCount} high-yield items.
Raw questions:
"""
${safeRaw}
"""`
        : mode === 'from_pdf'
          ? `You are a senior medical educator writing exam questions STRICTLY from the uploaded lecture notes below.
Module: ${safeMod}, Discipline: ${safeDisc}, Lecture: ${safeLec}.
Requested formats ONLY: ${safeFormats.join(', ')}. Generate EXACTLY ${safeCount} items (distributing evenly across requested formats).
${strictLectureOnly ? 'CRITICAL LOCALIZATION RULE: Every single question, correct answer, distractor, trap, rubric point, and rationale MUST come EXCLUSIVELY from facts explicitly present in the uploaded lecture notes below. Do NOT introduce outside textbook facts. Cite the exact slide/page (e.g., "Slide 3") in every rationale and model answer.' : 'Focus primarily on the uploaded lecture notes and cite slide numbers (e.g., "Slide 3") in every rationale.'}
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}
Uploaded Lecture Notes:
"""
${safeRaw}
"""`
          : `You are a medical educator turning lecture notes/learning outcomes into an active-recall sprint quiz.
Module: ${safeMod}, Discipline: ${safeDisc}, Lecture: ${safeLec}.
Generate ${safeCount} high-yield items using formats: ${safeFormats.join(', ')}.
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}
Lecture notes:
"""
${safeRaw}
"""`;

    try {
      const result = await callGeminiPartsJson({
        apiKey,
        model,
        parts: [{ text: prompt }],
        temperature: 0.25,
        fetchFn,
      });
      const items = Array.isArray(result?.items) ? result.items.slice(0, 12) : [];
      if (items.length > 0) {
        await cacheStore.set(
          cacheKey,
          { items },
          { route: '/api/ai/generate', model }
        );
      }
      res.json({ items, cached: false, model });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'AI generation failed.' });
    }
  });

  app.post('/api/ai/grade', async (req, res) => {
    const user = await verifyCaller(req, res);
    if (!user) return;

    const { apiKey, isByok } = resolveCallerApiKey(req);
    if (!apiKey) {
      res.status(400).json({
        error: 'No Gemini API key provided. Using local keyword rubric grading instead.',
      });
      return;
    }

    const { stem, answerText, rubricPoints } = req.body || {};
    if (!answerText || typeof answerText !== 'string' || !Array.isArray(rubricPoints)) {
      res.status(400).json({ error: 'Missing answer text or rubric points.' });
      return;
    }

    const safeStem = String(stem || '').slice(0, 1500);
    const safeAnswer = answerText.slice(0, 4000);
    const safeRubric = rubricPoints.slice(0, 20);
    const model = getModel();

    const cacheKey = computeAiCacheKey('/api/ai/grade', model, {
      safeStem,
      safeAnswer,
      safeRubric,
    });

    const cached = await cacheStore.get(cacheKey);
    if (cached && Array.isArray(cached.results)) {
      res.json({ ...cached, cached: true, model });
      return;
    }

    const ok = await enforceRateLimit(user.uid, isByok, res);
    if (!ok) return;

    const prompt = `Grade this medical student's short-answer bullet points against the mark scheme.
Question: ${safeStem}
Student Answer:
"""
${safeAnswer}
"""
Mark Scheme Rubric:
${JSON.stringify(safeRubric)}

Return ONLY valid JSON:
{
  "results": [
    { "index": 0, "hit": true, "feedback": "short 1-line note on what was hit or missed" }
  ],
  "missingStep": "single most important missing concept or keyword, or empty string if full marks"
}`;

    try {
      const result = await callGeminiPartsJson({
        apiKey,
        model,
        parts: [{ text: prompt }],
        temperature: 0.15,
        fetchFn,
      });
      if (Array.isArray(result?.results)) {
        await cacheStore.set(cacheKey, result, { route: '/api/ai/grade', model });
      }
      res.json({ ...result, cached: false, model });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'AI grading failed.' });
    }
  });

  app.post('/api/ai/ocr', async (req, res) => {
    const user = await verifyCaller(req, res);
    if (!user) return;

    const { apiKey, isByok } = resolveCallerApiKey(req);
    if (!apiKey) {
      res.status(400).json({
        error:
          'No Gemini API key provided. Enter your own key (session memory only) or use Offline Browser OCR instead.',
      });
      return;
    }

    const rawPages = Array.isArray(req.body?.pages) ? req.body.pages.slice(0, 6) : [];
    if (!rawPages.length) {
      res.status(400).json({ error: 'No slide images provided for Vision OCR.' });
      return;
    }

    const parts = [
      {
        text: `Transcribe ALL visible medical lecture text from the following slide image(s) faithfully.
Keep headings, bullet points, table values, diagram labels, drug names, doses, and numbers accurate.
Do NOT invent facts not visible on the slide.
Return ONLY a valid JSON object matching this exact schema:
{
  "pages": [
    { "pageNumber": 1, "text": "transcribed slide text..." }
  ]
}
The slide images follow in order, each preceded by its pageNumber.`,
      },
    ];

    const cacheInputs = [];
    let validCount = 0;
    for (const entry of rawPages) {
      const pageNumber = Number(entry?.pageNumber);
      const dataUrl = typeof entry?.imageDataUrl === 'string' ? entry.imageDataUrl : '';
      const match = dataUrl.match(
        /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/
      );
      if (!Number.isFinite(pageNumber) || !match) continue;
      const mimeType = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
      parts.push({ text: `Slide pageNumber: ${pageNumber}` });
      parts.push({
        inlineData: {
          mimeType,
          data: match[2],
        },
      });
      cacheInputs.push({
        pageNumber,
        digest: crypto.createHash('sha256').update(match[2]).digest('hex').slice(0, 24),
      });
      validCount += 1;
    }

    if (validCount === 0) {
      res.status(400).json({ error: 'No valid JPEG/PNG/WebP slide images found in request.' });
      return;
    }

    const model = getModel();
    const cacheKey = computeAiCacheKey('/api/ai/ocr', model, cacheInputs);
    const cached = await cacheStore.get(cacheKey);
    if (cached && Array.isArray(cached.pages)) {
      res.json({ pages: cached.pages, cached: true, model });
      return;
    }

    const ok = await enforceRateLimit(user.uid, isByok, res);
    if (!ok) return;

    try {
      const parsed = await callGeminiPartsJson({
        apiKey,
        model,
        parts,
        temperature: 0.1,
        fetchFn,
      });
      const pages = Array.isArray(parsed?.pages)
        ? parsed.pages
            .map((p) => ({
              pageNumber: Number(p?.pageNumber) || 0,
              text: typeof p?.text === 'string' ? p.text.trim() : '',
            }))
            .filter((p) => p.pageNumber > 0 && p.text.length > 0)
        : [];
      if (pages.length > 0) {
        await cacheStore.set(cacheKey, { pages }, { route: '/api/ai/ocr', model });
      }
      res.json({ pages, cached: false, model });
    } catch (err) {
      res.status(err.status || 500).json({ error: err?.message || 'Vision OCR failed.' });
    }
  });

  const distDir = path.join(__dirname, 'dist');
  app.use(
    express.static(distDir, {
      setHeaders(res, filePath) {
        if (filePath.endsWith('sw.js')) {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );

  app.get('*', (_req, res) => {
    const indexHtml = path.join(distDir, 'index.html');
    if (fs.existsSync(indexHtml)) {
      res.sendFile(indexHtml);
    } else {
      res.status(503).send('Application build not found.');
    }
  });

  return app;
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMain && process.env.MEDCHAMP_NO_LISTEN !== '1') {
  const app = createMedChampApp();
  const port = Number(process.env.PORT) || 8080;
  const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
  app.listen(port, host, () => {
    console.log(
      `MedChamp running at http://localhost:${port} (AI model: ${resolveGeminiModel()})`
    );
  });
}
