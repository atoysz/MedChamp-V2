import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { loadModuleSeeds } from '../data/seeds';
import {
  DEFAULT_FIREBASE_CONFIG,
  resolveFirebaseRuntimeConfig,
} from '../lib/firebase';
import {
  DECK_ADMIN_EMAIL,
  docToCardAnnotation,
  docToCohortPack,
  docToDailyActivity,
  docToReviewState,
  isDeckAdminUser,
  reviewStateToFirestoreDoc,
  studyCardToV1DocData,
  v1DocToStudyCard,
} from '../lib/firestoreStore';
import type { OspeCard, StudyCard } from '../types/medchamp';
import { scheduleNextFsrsReview } from './fsrs';
import {
  MAX_STUDY_ITEM_PAYLOAD_CHARS,
  isOspeMediaRef,
  offloadInlineOspeImageIfNeeded,
  resolveOspeImageUrl,
  storeOspeImage,
} from './ospeImageStorage';
import { validateCardFormat } from './studyLogic';

// Ensure importing server.js never binds a port
process.env.MEDCHAMP_NO_LISTEN = '1';

test('Firebase runtime config falls back to planar-river-jv85f default and allows /api/config override; Deck Admin unlocks for adamummi12@gmail.com', () => {
  assert.equal(DEFAULT_FIREBASE_CONFIG.projectId, 'planar-river-jv85f');
  assert.equal(DEFAULT_FIREBASE_CONFIG.authDomain, 'planar-river-jv85f.firebaseapp.com');
  assert.equal(DEFAULT_FIREBASE_CONFIG.storageBucket, 'planar-river-jv85f.firebasestorage.app');
  assert.equal(DEFAULT_FIREBASE_CONFIG.messagingSenderId, '897367739006');
  assert.equal(
    DEFAULT_FIREBASE_CONFIG.appId,
    '1:897367739006:web:8ada330cf2e47e3a77a62f'
  );
  assert.equal(DEFAULT_FIREBASE_CONFIG.measurementId, 'G-ENE07HQSE8');
  assert.ok(DEFAULT_FIREBASE_CONFIG.apiKey);

  // Fallback when /api/config returns null or incomplete config
  assert.deepEqual(resolveFirebaseRuntimeConfig(null), DEFAULT_FIREBASE_CONFIG);
  assert.deepEqual(resolveFirebaseRuntimeConfig({}), DEFAULT_FIREBASE_CONFIG);

  // Runtime override from /api/config takes precedence
  const override = resolveFirebaseRuntimeConfig({
    apiKey: 'AIzaRuntimeOverrideKey',
    projectId: 'custom-override-proj',
    appId: '1:999:web:abc',
  });
  assert.equal(override.apiKey, 'AIzaRuntimeOverrideKey');
  assert.equal(override.projectId, 'custom-override-proj');
  assert.equal(override.authDomain, 'custom-override-proj.firebaseapp.com');
  assert.equal(override.storageBucket, 'custom-override-proj.firebasestorage.app');
  assert.equal(override.appId, '1:999:web:abc');

  // Deck Admin checks
  assert.equal(DECK_ADMIN_EMAIL, 'adamummi12@gmail.com');
  assert.equal(
    isDeckAdminUser({ email: 'adamummi12@gmail.com', emailVerified: true }),
    true
  );
  assert.equal(
    isDeckAdminUser({ email: 'ADAMUMMI12@GMAIL.COM', emailVerified: true }),
    true
  );
  assert.equal(
    isDeckAdminUser({ email: 'adamummi12@gmail.com', emailVerified: false }),
    false
  );
  assert.equal(
    isDeckAdminUser({ email: 'student@uitm.edu.my', emailVerified: true }),
    false
  );
  assert.equal(isDeckAdminUser(null), false);
});

test('Bidirectional V1 <-> V2 firestoreStore serialization preserves all 6 MBBS formats', async () => {
  const cvs = await loadModuleSeeds('CVS');
  const urs = await loadModuleSeeds('URS');
  const cns = await loadModuleSeeds('CNS');
  const all = [...cvs, ...urs, ...cns];

  const formats = ['MTF', 'SBAQ', 'SEQ', 'OSPE', 'CLASH', 'FLASHCARD'] as const;
  for (const fmt of formats) {
    const sample = all.find((c) => c.format === fmt);
    assert.ok(sample, `Missing sample for ${fmt}`);

    const v1Doc = await studyCardToV1DocData(sample, 'user_123');
    assert.equal(v1Doc.ownerId, 'user_123');
    assert.ok(typeof v1Doc.payloadJson === 'string');
    assert.ok((v1Doc.payloadJson as string).length <= MAX_STUDY_ITEM_PAYLOAD_CHARS);

    const restored = v1DocToStudyCard(sample.id, v1Doc, false);
    assert.equal(restored.format, sample.format);
    assert.equal(restored.module, sample.module);
    assert.equal(restored.discipline, sample.discipline);
    assert.equal(restored.title, sample.title);
    assert.deepEqual(validateCardFormat(restored), []);
  }
});

test('ReviewState, CardAnnotation, DailyActivity, and CohortPack converters round-trip cleanly', async () => {
  const cns = await loadModuleSeeds('CNS');
  const card = cns[0];
  const nextFsrs = scheduleNextFsrsReview({
    card,
    confidence: 'Solid',
    errorTags: ['Trap Wording'],
    scoreRatio: 0.65,
    mtfNetScore: 2.5,
    missedSubItems: ['A', 'C'],
    ownerId: 'u_abc',
  });

  const firestoreDoc = reviewStateToFirestoreDoc(nextFsrs, 'u_abc');
  assert.equal(firestoreDoc.ownerId, 'u_abc');
  assert.equal(firestoreDoc.overconfidentMiss, true);
  assert.equal(firestoreDoc.errorTag, 'trap_wording');
  assert.ok(Number(firestoreDoc.stability) > 0);

  const restored = docToReviewState(nextFsrs.id, firestoreDoc);
  assert.equal(restored.itemId, card.id);
  assert.equal(restored.overconfidentMiss, true);
  assert.deepEqual(restored.errorTags, ['Trap Wording']);
  assert.deepEqual(restored.missedSubItems, ['A', 'C']);

  const annot = docToCardAnnotation('u_abc_c1', {
    ownerId: 'u_abc',
    itemId: 'c1',
    isFlagged: true,
    mnemonic: 'PICA = dysphagia + hoarseness',
    updatedAt: 1700000000000,
  });
  assert.equal(annot.isFlagged, true);
  assert.ok(annot.mnemonic.includes('PICA'));

  const daily = docToDailyActivity('u_abc_2026-12-26', {
    ownerId: 'u_abc',
    dateKey: '2026-12-26',
    cardsReviewed: 14,
    scoreSum: 1120,
    mtfAttempts: 4,
    mtfNetSum: 15,
    updatedAt: 1700000000000,
  });
  assert.equal(daily.cardsReviewed, 14);

  const pack = docToCohortPack('pack_123', {
    ownerId: 'u_abc',
    authorName: 'Batch 2027',
    title: 'CNS Pack',
    description: 'High-yield brainstem',
    module: 'CNS',
    discipline: 'ANA',
    isPublic: true,
    shareCode: 'MS-CNS-A1B2',
    itemCount: 1,
    itemsJson: JSON.stringify([
      {
        itemType: 'flashcard',
        module: 'CNS',
        discipline: 'ANA',
        lecture: 'Brainstem',
        title: 'Rule of 4s',
        payload: {
          cardStyle: 'cloze',
          front: 'Rule of 4s',
          clozeTemplate: '4 midline structures start with {{M}}.',
          back: 'Motor pathway, MLF, Medial lemniscus, Motor nuclei.',
        },
      },
    ]),
  });
  assert.equal(pack.id, 'pack_123');
  assert.equal(pack.sampleCards.length, 1);
  assert.deepEqual(validateCardFormat(pack.sampleCards[0]), []);
});

test('OSPE WebP storage offloads oversized inline image so Firestore payload stays < 24 KB', async () => {
  const largeFakeBase64 = 'A'.repeat(65000);
  const largeDataUrl = `data:image/webp;base64,${largeFakeBase64}`;

  const stored = await storeOspeImage(largeDataUrl);
  assert.ok(isOspeMediaRef(stored.imageUrl));
  const resolved = await resolveOspeImageUrl(stored.imageUrl);
  assert.equal(resolved, largeDataUrl);

  const ospeCard: OspeCard = {
    id: 'ospe_large_test',
    format: 'OSPE',
    module: 'CNS',
    discipline: 'ANA',
    semester: 3,
    lectureId: 'lec-cns-1',
    title: 'High-Res Brainstem Slide OSPE',
    verification: 'Verified',
    highYield: true,
    due: true,
    weak: false,
    diagramType: 'custom-image',
    mediaKind: 'uploaded_image',
    imageUrl: largeDataUrl,
    stationPrompt: 'Identify pinned nuclei.',
    timeLimitSec: 180,
    pins: [{ id: 'A', x: 50, y: 50, structure: 'Nucleus ambiguus' }],
    labRows: [],
    subQuestions: [
      {
        id: 'q1',
        label: '(a)',
        prompt: 'Name Pin A.',
        expectedAnswer: 'Nucleus ambiguus',
        keywords: ['ambiguus'],
        marks: 2,
      },
    ],
    stationAnswer: 'Nucleus ambiguus',
  };

  const offloaded = await offloadInlineOspeImageIfNeeded(ospeCard as StudyCard);
  assert.ok(offloaded.format === 'OSPE' && isOspeMediaRef(offloaded.imageUrl));

  const docData = await studyCardToV1DocData(ospeCard, 'user_123');
  assert.ok(
    (docData.payloadJson as string).length < 2000,
    `Expected compact payload < 2000 chars, got ${(docData.payloadJson as string).length}`
  );
});

test('server.js enforces Firebase auth, gemini-2.5-flash-lite default, aiExplanationCache, and daily rate limits', async () => {
  const { createMedChampApp, resolveGeminiModel } = await import('../../server.js');

  assert.equal(resolveGeminiModel(undefined), 'gemini-2.5-flash-lite');
  assert.equal(resolveGeminiModel('gemini-2.5-flash'), 'gemini-2.5-flash');

  let geminiCallCount = 0;
  const mockFetch = async (url: string) => {
    geminiCallCount += 1;
    assert.ok(
      url.includes('models/gemini-2.5-flash-lite:generateContent'),
      `Unexpected model URL: ${url}`
    );
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      results: [{ index: 0, hit: true, feedback: 'Good point' }],
                      missingStep: '',
                    }),
                  },
                ],
              },
            },
          ],
        };
      },
      async text() {
        return '';
      },
    };
  };

  const app = createMedChampApp({
    serverApiKey: 'test-server-key',
    dailyLimit: 2,
    verifyTokenFn: async (token: string) => {
      if (token === 'valid-token') return { uid: 'student_1' };
      throw new Error('bad token');
    },
    fetchFn: mockFetch,
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    // 0. Health check confirms modular firebase-admin v14 initialized cleanly
    const healthResp = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthResp.status, 200);
    const healthJson = (await healthResp.json()) as {
      status?: string;
      adminReady?: boolean;
      projectId?: string;
      model?: string;
    };
    assert.equal(healthJson.status, 'ok');
    assert.equal(healthJson.adminReady, true);
    assert.equal(healthJson.projectId, 'planar-river-jv85f');

    // 1. Missing token -> 401 on all 3 AI routes
    for (const route of ['/api/ai/generate', '/api/ai/grade', '/api/ai/ocr']) {
      const unauth = await fetch(`${baseUrl}${route}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      assert.equal(unauth.status, 401, `${route} must return 401 without Bearer token`);
    }

    // 2. First /api/ai/grade call -> hits Gemini once and caches
    const gradeBody = {
      stem: 'Explain loop diuretic action',
      answerText: 'Blocks NKCC2 in thick ascending limb',
      rubricPoints: [{ label: 'NKCC2', marks: 1, keywords: ['nkcc2'] }],
    };
    const r1 = await fetch(`${baseUrl}/api/ai/grade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer valid-token',
      },
      body: JSON.stringify(gradeBody),
    });
    assert.equal(r1.status, 200);
    const d1 = (await r1.json()) as { cached?: boolean; model?: string };
    assert.equal(d1.cached, false);
    assert.equal(d1.model, 'gemini-2.5-flash-lite');
    assert.equal(geminiCallCount, 1);

    // 3. Identical second /api/ai/grade call -> served from aiExplanationCache without calling Gemini!
    const r2 = await fetch(`${baseUrl}/api/ai/grade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer valid-token',
      },
      body: JSON.stringify(gradeBody),
    });
    assert.equal(r2.status, 200);
    const d2 = (await r2.json()) as { cached?: boolean };
    assert.equal(d2.cached, true);
    assert.equal(geminiCallCount, 1);

    // 4. Consume remaining quota (limit=2, used 1 on r1, r2 was cached so didn't consume)
    const r3 = await fetch(`${baseUrl}/api/ai/grade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer valid-token',
      },
      body: JSON.stringify({ ...gradeBody, answerText: 'Different answer #2' }),
    });
    assert.equal(r3.status, 200);
    assert.equal(geminiCallCount, 2);

    // 5. Third uncached call exceeds dailyLimit=2 -> 429 calm rate-limit response
    const r4 = await fetch(`${baseUrl}/api/ai/grade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer valid-token',
      },
      body: JSON.stringify({ ...gradeBody, answerText: 'Different answer #3' }),
    });
    assert.equal(r4.status, 429);
    const d4 = (await r4.json()) as { rateLimited?: boolean; error?: string };
    assert.equal(d4.rateLimited, true);
    assert.ok(d4.error && d4.error.includes('Instant Offline'));

    // 6. /api/health reports authReady, projectId, and aiConfigured cleanly
    const healthCheckResp = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthCheckResp.status, 200);
    const healthCheck = (await healthCheckResp.json()) as {
      status?: string;
      authReady?: boolean;
      projectId?: string;
      aiConfigured?: boolean;
    };
    assert.equal(healthCheck.status, 'ok');
    assert.equal(healthCheck.authReady, true);
    assert.equal(healthCheck.projectId, 'planar-river-jv85f');
    assert.equal(healthCheck.aiConfigured, true);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('verifyFirebaseIdTokenWithPublicCerts verifies RS256 token for planar-river-jv85f without service account JSON', async () => {
  const crypto = await import('node:crypto');
  const { verifyFirebaseIdTokenWithPublicCerts, DEFAULT_FIREBASE_PROJECT_ID } =
    await import('../../server.js');

  assert.equal(DEFAULT_FIREBASE_PROJECT_ID, 'planar-river-jv85f');

  const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });

  const signJwt = (payload: Record<string, unknown>, kid = 'test-kid-1') => {
    const headerB64 = Buffer.from(
      JSON.stringify({ alg: 'RS256', typ: 'JWT', kid })
    ).toString('base64url');
    const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signer = crypto.createSign('RSA-SHA256');
    signer.update(`${headerB64}.${payloadB64}`);
    signer.end();
    const sigB64 = signer.sign(privateKey).toString('base64url');
    return `${headerB64}.${payloadB64}.${sigB64}`;
  };

  const mockCertFetch = async () =>
    ({
      ok: true,
      status: 200,
      headers: new Headers({ 'cache-control': 'public, max-age=3600' }),
      json: async () => ({ 'test-kid-1': publicKey }),
    }) as unknown as Response;

  const nowSec = Math.floor(Date.now() / 1000);
  const validToken = signJwt({
    aud: 'planar-river-jv85f',
    iss: 'https://securetoken.google.com/planar-river-jv85f',
    sub: 'uid_student_42',
    email: 'student@uitm.edu.my',
    iat: nowSec - 10,
    exp: nowSec + 3600,
  });

  const decoded = await verifyFirebaseIdTokenWithPublicCerts(
    validToken,
    'planar-river-jv85f',
    mockCertFetch as unknown as typeof fetch
  );
  assert.equal(decoded.uid, 'uid_student_42');
  assert.equal(decoded.email, 'student@uitm.edu.my');

  // Wrong projectId audience must be rejected
  const wrongAudToken = signJwt({
    aud: 'some-other-project',
    iss: 'https://securetoken.google.com/some-other-project',
    sub: 'uid_student_42',
    iat: nowSec - 10,
    exp: nowSec + 3600,
  });
  await assert.rejects(
    () =>
      verifyFirebaseIdTokenWithPublicCerts(
        wrongAudToken,
        'planar-river-jv85f',
        mockCertFetch as unknown as typeof fetch
      ),
    /audience mismatch/i
  );
});
