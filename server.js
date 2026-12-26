import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getApps, initializeApp as initializeAdminApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import {
  UITM_EXAM_STYLE_RULES,
  UITM_FEW_SHOT_EXAMPLES,
  UITM_FEW_SHOT_JSON_EXAMPLES,
  buildUitmGenerationPrompt,
  buildUitmGradingPrompt,
  buildUitmGradingRepairPrompt,
  buildUitmRepairPrompt,
  normalizeAiItemBeforeValidation,
  normalizeGradingInput,
  normalizeMarkBrackets,
  parseJsonSafely,
  validateUitmGeneratedBatch,
  validateUitmGeneratedItem,
  validateUitmGradeResponse,
} from './server/prompts/uitmExamFormat.js';

export {
  UITM_EXAM_STYLE_RULES,
  UITM_FEW_SHOT_EXAMPLES,
  UITM_FEW_SHOT_JSON_EXAMPLES,
  normalizeAiItemBeforeValidation,
  normalizeMarkBrackets,
  validateUitmGeneratedBatch,
  validateUitmGeneratedItem,
  validateUitmGradeResponse,
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
export const DEFAULT_FIREBASE_PROJECT_ID = 'planar-river-jv85f';
export const DEFAULT_AI_DAILY_LIMIT = 40;
export const BYOK_DAILY_CEILING = 250;
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_MEMORY_CACHE_ENTRIES = 250;
const GOOGLE_SECURETOKEN_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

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
let fileFirebaseConfig = null;
const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
if (fs.existsSync(cfgPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    if (parsed && typeof parsed === 'object') {
      fileFirebaseConfig = parsed;
    }
  } catch {
    // ignore malformed config during startup
  }
}

const DEFAULT_FIRESTORE_DATABASE_ID = 'medsprint-db';

const DEFAULT_PUBLIC_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBexg9LCi40VbFqif6oW08ydxl2k0vxRak',
  authDomain: 'planar-river-jv85f.firebaseapp.com',
  projectId: DEFAULT_FIREBASE_PROJECT_ID,
  storageBucket: 'planar-river-jv85f.firebasestorage.app',
  messagingSenderId: '897367739006',
  appId: '1:897367739006:web:8ada330cf2e47e3a77a62f',
  measurementId: 'G-ENE07HQSE8',
  firestoreDatabaseId: DEFAULT_FIRESTORE_DATABASE_ID,
};

function resolvePublicFirebaseConfig() {
  if (fileFirebaseConfig?.apiKey && fileFirebaseConfig?.projectId) {
    const cfg = {
      apiKey: String(fileFirebaseConfig.apiKey).trim(),
      authDomain: String(fileFirebaseConfig.authDomain || '').trim(),
      projectId: String(fileFirebaseConfig.projectId).trim(),
      storageBucket: String(fileFirebaseConfig.storageBucket || '').trim(),
      messagingSenderId: String(fileFirebaseConfig.messagingSenderId || '').trim(),
      appId: String(fileFirebaseConfig.appId || '').trim(),
    };
    if (fileFirebaseConfig.firestoreDatabaseId) {
      cfg.firestoreDatabaseId = String(fileFirebaseConfig.firestoreDatabaseId).trim();
    }
    return cfg;
  }

  const pick = (...names) => {
    for (const name of names) {
      const val = String(process.env[name] || '').trim();
      if (val) return val;
    }
    return '';
  };

  const apiKey = pick('FIREBASE_API_KEY', 'VITE_FIREBASE_API_KEY');
  const projectIdVal = pick(
    'FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_PROJECT_ID',
    'GOOGLE_CLOUD_PROJECT',
    'GCLOUD_PROJECT'
  );
  if (!apiKey || !projectIdVal) {
    return DEFAULT_PUBLIC_FIREBASE_CONFIG;
  }

  const cfg = {
    apiKey,
    authDomain: pick('FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_AUTH_DOMAIN') || `${projectIdVal}.firebaseapp.com`,
    projectId: projectIdVal,
    storageBucket: pick('FIREBASE_STORAGE_BUCKET', 'VITE_FIREBASE_STORAGE_BUCKET') || `${projectIdVal}.firebasestorage.app`,
    messagingSenderId: pick('FIREBASE_MESSAGING_SENDER_ID', 'VITE_FIREBASE_MESSAGING_SENDER_ID'),
    appId: pick('FIREBASE_APP_ID', 'VITE_FIREBASE_APP_ID'),
  };
  const dbId =
    pick('FIREBASE_DATABASE_ID', 'VITE_FIREBASE_DATABASE_ID') ||
    DEFAULT_FIRESTORE_DATABASE_ID;
  cfg.firestoreDatabaseId = dbId;
  return cfg;
}

const firestoreDatabaseId =
  String(
    process.env.FIREBASE_DATABASE_ID ||
      process.env.VITE_FIREBASE_DATABASE_ID ||
      fileFirebaseConfig?.firestoreDatabaseId ||
      DEFAULT_FIRESTORE_DATABASE_ID
  ).trim() || DEFAULT_FIRESTORE_DATABASE_ID;

function getMedChampAdminDb() {
  return getAdminFirestore(firestoreDatabaseId);
}

const projectId =
  String(
    process.env.FIREBASE_PROJECT_ID ||
      process.env.VITE_FIREBASE_PROJECT_ID ||
      fileFirebaseConfig?.projectId ||
      process.env.GOOGLE_CLOUD_PROJECT ||
      process.env.GCLOUD_PROJECT ||
      DEFAULT_FIREBASE_PROJECT_ID
  ).trim() || DEFAULT_FIREBASE_PROJECT_ID;

let adminReady = false;
let adminInitError = null;
try {
  if (getApps().length === 0) {
    initializeAdminApp({ projectId });
  }
  adminReady = true;
} catch (err) {
  adminReady = false;
  adminInitError = err instanceof Error ? err.message : String(err);
}

let cachedPublicCerts = null;
let cachedPublicCertsExpiresAt = 0;

function decodeBase64UrlJson(segment) {
  const json = Buffer.from(segment, 'base64url').toString('utf8');
  return JSON.parse(json);
}

async function fetchGoogleSecureTokenCerts(fetchFn = fetch, forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedPublicCerts && now < cachedPublicCertsExpiresAt) {
    return cachedPublicCerts;
  }
  const resp = await fetchFn(GOOGLE_SECURETOKEN_CERTS_URL);
  if (!resp.ok) {
    throw new Error(`Failed to fetch Google public certs (${resp.status})`);
  }
  const certs = await resp.json();
  const cacheControl = resp.headers?.get?.('cache-control') || '';
  const maxAgeMatch = /max-age=(\d+)/i.exec(cacheControl);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedPublicCerts = certs;
  cachedPublicCertsExpiresAt = now + Math.max(60, maxAgeSec) * 1000;
  return certs;
}

export async function verifyFirebaseIdTokenWithPublicCerts(
  token,
  expectedProjectId = projectId,
  fetchFn = fetch
) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed Firebase ID token.');
  }
  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson(headerB64);
  const payload = decodeBase64UrlJson(payloadB64);

  if (header?.alg !== 'RS256' || !header?.kid) {
    throw new Error('Unsupported Firebase ID token algorithm or missing kid.');
  }

  let certs = await fetchGoogleSecureTokenCerts(fetchFn, false);
  let certPem = certs?.[header.kid];
  if (!certPem) {
    certs = await fetchGoogleSecureTokenCerts(fetchFn, true);
    certPem = certs?.[header.kid];
  }
  if (!certPem) {
    throw new Error('Unknown Firebase ID token signing key.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const validSig = verifier.verify(certPem, Buffer.from(signatureB64, 'base64url'));
  if (!validSig) {
    throw new Error('Invalid Firebase ID token signature.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIss = `https://securetoken.google.com/${expectedProjectId}`;
  if (payload?.aud !== expectedProjectId) {
    throw new Error(`Token audience mismatch (expected ${expectedProjectId}).`);
  }
  if (payload?.iss !== expectedIss) {
    throw new Error(`Token issuer mismatch (expected ${expectedIss}).`);
  }
  if (typeof payload?.sub !== 'string' || !payload.sub || payload.sub.length > 128) {
    throw new Error('Token subject (uid) is missing.');
  }
  if (typeof payload?.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('Firebase ID token has expired.');
  }
  if (typeof payload?.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Firebase ID token issued-at time is invalid.');
  }

  return {
    ...payload,
    uid: payload.sub,
  };
}

let firestoreAdminEnabled =
  adminReady &&
  process.env.MEDCHAMP_NO_LISTEN !== '1' &&
  Boolean(
    process.env.K_SERVICE ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS ||
      process.env.FIRESTORE_EMULATOR_HOST
  );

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
      if (!firestoreAdminEnabled) return null;
      try {
        const snap = await getMedChampAdminDb()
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
        firestoreAdminEnabled = false;
        return null;
      }
    },
    async set(key, value, meta = {}) {
      await memoryCache.set(key, value);
      if (!firestoreAdminEnabled) return;
      try {
        const responseJson = JSON.stringify(value);
        if (responseJson.length > 200_000) return;
        await getMedChampAdminDb()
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
        firestoreAdminEnabled = false;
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
      if (!firestoreAdminEnabled) {
        return memoryLimiter.consume(uid, limit);
      }
      const dateKey = getUtcDateKey();
      const docId = `${uid}_${dateKey}`;
      const dbAdmin = getMedChampAdminDb();
      const ref = dbAdmin.collection('aiUsageLimits').doc(docId);
      try {
        return await dbAdmin.runTransaction(async (tx) => {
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
        firestoreAdminEnabled = false;
        return memoryLimiter.consume(uid, limit);
      }
    },
  };
}

async function callGeminiPartsRaw({
  apiKey,
  model,
  parts,
  temperature = 0.25,
  maxOutputTokens = 8192,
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
        maxOutputTokens,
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
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
}

async function callGeminiPartsJson(opts) {
  const raw = await callGeminiPartsRaw(opts);
  const parsed = parseJsonSafely(raw);
  if (!parsed.ok) {
    throw new Error(parsed.error);
  }
  return parsed.data;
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
    if (adminReady) {
      try {
        return await getAdminAuth().verifyIdToken(token);
      } catch (adminErr) {
        // Fallback to direct public-cert RS256 verification if firebase-admin
        // hits a credential/environment error without a service account JSON.
        try {
          return await verifyFirebaseIdTokenWithPublicCerts(token, projectId, fetchFn);
        } catch {
          console.warn(
            '[auth] ID token verification failed:',
            adminErr instanceof Error ? adminErr.message : String(adminErr)
          );
          res
            .status(401)
            .json({ error: 'Invalid or expired sign-in session. Please sign in again.' });
          return null;
        }
      }
    }
    try {
      return await verifyFirebaseIdTokenWithPublicCerts(token, projectId, fetchFn);
    } catch (certErr) {
      console.warn(
        '[auth] Public-cert ID token verification failed:',
        certErr instanceof Error ? certErr.message : String(certErr)
      );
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
    const fbCfg = resolvePublicFirebaseConfig();
    res.json({
      status: 'ok',
      model: getModel(),
      projectId: projectId || fbCfg?.projectId || DEFAULT_FIREBASE_PROJECT_ID,
      authReady: true,
      authMethod: adminReady ? 'firebase-admin+public-certs' : 'public-certs',
      adminReady,
      firebaseConfigured: Boolean(fbCfg),
      aiConfigured: Boolean(getServerApiKey()),
      time: new Date().toISOString(),
    });
  });

  app.get('/api/config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const firebase = resolvePublicFirebaseConfig();
    res.json({
      firebase,
      aiConfigured: Boolean(getServerApiKey()),
      model: getModel(),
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

    const minTextLen = mode === 'from_topic' ? 3 : 20;
    if (!rawText || typeof rawText !== 'string' || rawText.trim().length < minTextLen) {
      res.status(400).json({
        error:
          mode === 'from_topic'
            ? 'Please enter a medical topic or learning objective (at least 3 characters).'
            : 'Please paste at least a short question block or upload lecture notes.',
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
    const allowedFormatSet = new Set([
      'mtf',
      'sbaq',
      'baq',
      'seq',
      'saq',
      'pbq',
      'ospe',
      'clash',
      'flashcard',
    ]);
    const requestedFormats = Array.isArray(formats)
      ? formats
          .map((f) => String(f || '').trim().toLowerCase())
          .filter((f) => allowedFormatSet.has(f))
      : [];
    const safeFormats = requestedFormats.length
      ? requestedFormats
      : ['mtf', 'sbaq', 'seq'];
    const sourceLabel = safeFile
      ? `PDF: ${safeFile.replace(/\.[^.]+$/, '')}`.slice(0, 60)
      : mode === 'from_pdf'
        ? 'Lecture Notes PDF'
        : mode === 'from_topic'
          ? `Topic: ${safeRaw.trim().slice(0, 48)}`
          : 'AI Draft';

    const model = getModel();
    const cacheKey = computeAiCacheKey('/api/ai/generate', model, {
      formatSpec: 'uitm-v2',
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

    const prompt = buildUitmGenerationPrompt({
      mode,
      rawText: safeRaw,
      slidesText: safeSlides,
      module: safeMod,
      discipline: safeDisc,
      lecture: safeLec,
      sourceLabel,
      formats: safeFormats,
      count: safeCount,
      strictLectureOnly: Boolean(strictLectureOnly),
    });

    try {
      const rawAttempt1 = await callGeminiPartsRaw({
        apiKey,
        model,
        parts: [{ text: prompt }],
        temperature: 0.25,
        maxOutputTokens: 8192,
        fetchFn,
      });

      const verdict1 = validateUitmGeneratedBatch(rawAttempt1, {
        maxItems: safeCount,
        allowedFormats: safeFormats,
      });
      let validItems = [...verdict1.items];
      let validationErrors = [...verdict1.errors];
      let repaired = false;

      // Per-card resilient validation: keep all valid cards!
      // Only run automatic repair retry if fewer than half the requested cards are valid (or 0 are valid).
      const needsRepair =
        validItems.length === 0 || validItems.length < safeCount / 2;

      if (needsRepair) {
        repaired = true;
        const repairPrompt = buildUitmRepairPrompt({
          allowedFormats: safeFormats,
          count: Math.max(1, safeCount - validItems.length),
          module: safeMod,
          discipline: safeDisc,
          lecture: safeLec,
          sourceLabel,
          validationErrors,
          previousOutput: rawAttempt1,
        });
        const rawAttempt2 = await callGeminiPartsRaw({
          apiKey,
          model,
          parts: [{ text: repairPrompt }],
          temperature: 0.15,
          maxOutputTokens: 8192,
          fetchFn,
        });
        const verdict2 = validateUitmGeneratedBatch(rawAttempt2, {
          maxItems: safeCount,
          allowedFormats: safeFormats,
        });

        // Merge repaired valid cards with already-valid cards (deduplicated by type + title)
        const seenKeys = new Set(
          validItems.map(
            (it) =>
              `${String(it.itemType || '').toLowerCase()}::${String(it.title || '')
                .trim()
                .toLowerCase()}`
          )
        );
        for (const repairedItem of verdict2.items) {
          if (validItems.length >= safeCount) break;
          const key = `${String(repairedItem.itemType || '').toLowerCase()}::${String(
            repairedItem.title || ''
          )
            .trim()
            .toLowerCase()}`;
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            validItems.push(repairedItem);
          }
        }
        validationErrors = [...validationErrors, ...verdict2.errors];
      }

      if (validItems.length === 0) {
        console.warn(
          '[ai/generate] 0 valid cards survived after repair retry:',
          validationErrors
        );
        res.status(422).json({
          error:
            'AI output failed strict UiTM MBBS exam format validation after automatic repair retry.',
          validationErrors,
        });
        return;
      }

      if (validationErrors.length > 0) {
        console.warn(
          `[ai/generate] Kept ${validItems.length}/${safeCount} valid card(s); dropped ${validationErrors.length} validation issue(s):`,
          validationErrors.slice(0, 5)
        );
      }

      const items = validItems.map((item) => ({
        ...item,
        module: item.module || safeMod,
        discipline: item.discipline || safeDisc,
        lecture: item.lecture || safeLec,
        sourceTag: item.sourceTag || sourceLabel,
      }));

      await cacheStore.set(
        cacheKey,
        { items },
        { route: '/api/ai/generate', model }
      );
      res.json({ items, cached: false, repaired, model });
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

    const normalized = normalizeGradingInput(req.body || {});
    if (!normalized.ok) {
      res.status(400).json({ error: 'Missing answer text or rubric points.' });
      return;
    }

    const model = getModel();

    const cacheKey = computeAiCacheKey('/api/ai/grade', model, {
      mode: normalized.mode,
      safeStem: normalized.stem,
      safeAnswer: normalized.answerText,
      safeRubric: normalized.rubricPoints,
    });

    const cached = await cacheStore.get(cacheKey);
    if (cached && Array.isArray(cached.results)) {
      res.json({ ...cached, cached: true, model });
      return;
    }

    const ok = await enforceRateLimit(user.uid, isByok, res);
    if (!ok) return;

    const prompt = buildUitmGradingPrompt(normalized);

    try {
      const rawAttempt1 = await callGeminiPartsRaw({
        apiKey,
        model,
        parts: [{ text: prompt }],
        temperature: 0.15,
        fetchFn,
      });

      let verdict = validateUitmGradeResponse(
        rawAttempt1,
        normalized.rubricPoints
      );
      let repaired = false;

      if (!verdict.valid) {
        repaired = true;
        const repairPrompt = buildUitmGradingRepairPrompt({
          rubricPoints: normalized.rubricPoints,
          validationErrors: verdict.errors,
          previousOutput: rawAttempt1,
        });
        const rawAttempt2 = await callGeminiPartsRaw({
          apiKey,
          model,
          parts: [{ text: repairPrompt }],
          temperature: 0.1,
          fetchFn,
        });
        verdict = validateUitmGradeResponse(
          rawAttempt2,
          normalized.rubricPoints
        );
      }

      if (!verdict.valid || !verdict.grade) {
        res.status(422).json({
          error:
            'AI grading output failed UiTM mark-by-mark rubric validation after automatic repair retry.',
          validationErrors: verdict.errors,
        });
        return;
      }

      await cacheStore.set(cacheKey, verdict.grade, {
        route: '/api/ai/grade',
        model,
      });
      res.json({ ...verdict.grade, cached: false, repaired, model });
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
        } else if (filePath.endsWith('manifest.webmanifest')) {
          res.setHeader('Content-Type', 'application/manifest+json');
          res.setHeader('Cache-Control', 'public, max-age=3600');
        } else if (filePath.endsWith('og-image.png')) {
          res.setHeader('Cache-Control', 'public, max-age=86400');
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
  const host =
    process.env.HOST ||
    (process.env.K_SERVICE || process.env.NODE_ENV === 'production'
      ? '0.0.0.0'
      : '127.0.0.1');
  app.listen(port, host, () => {
    console.log(
      `MedChamp running at http://localhost:${port} (projectId: ${projectId}, authReady: true, adminReady: ${adminReady}${
        adminInitError ? `, adminNote: ${adminInitError}` : ''
      }, aiConfigured: ${Boolean(String(process.env.GEMINI_API_KEY || '').trim())}, model: ${resolveGeminiModel()})`
    );
  });
}
