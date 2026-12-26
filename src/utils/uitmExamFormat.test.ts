import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {
  UITM_EXAM_STYLE_RULES,
  UITM_FEW_SHOT_EXAMPLES,
  UITM_FEW_SHOT_JSON_EXAMPLES,
  UITM_MTF_EXEMPLAR,
  UITM_OSPE_EXEMPLAR,
  UITM_SBAQ_EXEMPLAR,
  UITM_SEQ_EXEMPLAR,
  buildUitmGenerationPrompt,
  buildUitmGradingPrompt,
  validateUitmGeneratedBatch,
  validateUitmGeneratedItem,
  validateUitmGradeResponse,
} from '../../server/prompts/uitmExamFormat.js';
import {
  studyCardToV1DocData,
  v1DocToStudyCard,
} from '../lib/firestoreStore';
import { convertAiItemsToStudyCards } from './lectureGenerator';
import { evaluateSeqRubric, validateCardFormat } from './studyLogic';

process.env.MEDCHAMP_NO_LISTEN = '1';

test('uitmExamFormat.js exports complete UiTM MBBS Style Rules and all 4 sanitized few-shot examples', () => {
  assert.ok(UITM_EXAM_STYLE_RULES.includes('Strictly 5 statements A–E'));
  assert.ok(UITM_EXAM_STYLE_RULES.includes('Strictly 4 options A–D'));
  assert.ok(UITM_EXAM_STYLE_RULES.includes('0.5 or 1 mark'));
  assert.ok(UITM_EXAM_STYLE_RULES.includes('Strictly 10-Mark Station'));
  assert.ok(
    UITM_EXAM_STYLE_RULES.toLowerCase().includes('educational mbbs exam revision only')
  );

  assert.ok(UITM_FEW_SHOT_EXAMPLES.includes('Regarding the facial nerve (CN VII):'));
  assert.ok(UITM_FEW_SHOT_EXAMPLES.includes('Left middle cerebral artery'));
  assert.ok(UITM_FEW_SHOT_EXAMPLES.includes('Mr. Ahmad, a 58-year-old man'));
  assert.ok(UITM_FEW_SHOT_EXAMPLES.includes('histology micrograph of cerebellar cortex'));

  const genPrompt = buildUitmGenerationPrompt({
    mode: 'from_pdf',
    rawText: 'Slide 1: Facial nerve exits via stylomastoid foramen.',
    module: 'CNS',
    discipline: 'ANA',
    lecture: 'Cranial Nerves',
    formats: ['mtf', 'sbaq', 'seq', 'ospe'],
    count: 4,
    strictLectureOnly: true,
  });
  assert.ok(genPrompt.includes(UITM_EXAM_STYLE_RULES));
  assert.ok(genPrompt.includes(UITM_FEW_SHOT_EXAMPLES));

  const gradePrompt = buildUitmGradingPrompt({
    mode: 'ospe',
    stem: 'Examine cerebellar cortex micrograph.',
    answerText: 'Q1: Cerebellum\nQ2: Molecular, Purkinje, Granular\nQ3: Ataxia',
    rubricPoints: [{ label: 'Q1 (2 M)', marks: 2, keywords: ['cerebellum'] }],
  });
  assert.ok(gradePrompt.includes('UiTM MBBS 10-Mark OSPE Station'));
  assert.ok(gradePrompt.includes('educational for MBBS exam revision only'));
});

test('Validator accepts all 4 valid UiTM-formatted items (MTF, SBAQ, SEQ/PBQ with 0.5 M points, 10-mark OSPE) and converts cleanly to V2 StudyCards', async () => {
  const batchVerdict = validateUitmGeneratedBatch(
    { items: UITM_FEW_SHOT_JSON_EXAMPLES },
    { allowedFormats: ['mtf', 'sbaq', 'seq', 'ospe'] }
  );
  assert.equal(
    batchVerdict.valid,
    true,
    `Expected valid batch, got errors: ${batchVerdict.errors.join('; ')}`
  );
  assert.equal(batchVerdict.items.length, 4);

  const studyCards = convertAiItemsToStudyCards(batchVerdict.items, {
    module: 'CNS',
    discipline: 'ANA',
    lectureTitle: 'UiTM CNS Revision',
    sourceTag: 'UiTM Exemplar',
  });
  assert.equal(studyCards.length, 4);

  for (const card of studyCards) {
    assert.deepEqual(validateCardFormat(card), []);
    const v1Doc = await studyCardToV1DocData(card, 'u_uitm');
    const restored = v1DocToStudyCard(card.id, v1Doc);
    assert.deepEqual(validateCardFormat(restored), []);

    if (restored.format === 'SEQ') {
      assert.equal(restored.totalMarks, 4);
      assert.deepEqual(
        restored.rubric.map((r) => r.marks),
        [0.5, 0.5, 1, 1, 1]
      );
      const seqEval = evaluateSeqRubric(
        'Streptococcus pneumoniae, neutrophil predominance, low glucose, and high protein.',
        restored.rubric
      );
      assert.equal(seqEval.earnedMarks, 3.5);
      assert.equal(seqEval.totalMarks, 4);
    }

    if (restored.format === 'OSPE') {
      assert.equal(restored.totalMarks, 10);
      assert.equal(restored.subQuestions.length, 3);
      assert.deepEqual(
        restored.subQuestions.map((q) => q.label),
        ['Q1', 'Q2', 'Q3']
      );
    }
  }
});

test('Validator strictly rejects 4-statement MTF, 6-statement MTF, missing boolean answer, missing rationale, and missing trapWord on false statements', () => {
  const validMtf = structuredClone(UITM_MTF_EXEMPLAR);
  assert.equal(validateUitmGeneratedItem(validMtf).valid, true);

  // 4-statement MTF -> rejected
  const fourStmtMtf = structuredClone(validMtf);
  fourStmtMtf.payload.statements = fourStmtMtf.payload.statements.slice(0, 4);
  const res4 = validateUitmGeneratedItem(fourStmtMtf);
  assert.equal(res4.valid, false);
  assert.ok(res4.errors.some((e) => e.includes('strictly 5 statements')));

  // 6-statement MTF -> rejected
  const sixStmtMtf = structuredClone(validMtf);
  sixStmtMtf.payload.statements.push({
    label: 'F',
    text: 'Extra sixth statement.',
    answer: true,
    rationale: 'Extra.',
  });
  const res6 = validateUitmGeneratedItem(sixStmtMtf);
  assert.equal(res6.valid, false);
  assert.ok(res6.errors.some((e) => e.includes('strictly 5 statements')));

  // Non-boolean answer -> rejected
  const nonBoolMtf = structuredClone(validMtf);
  (nonBoolMtf.payload.statements[0] as Record<string, unknown>).answer = 'TRUE';
  const resNonBool = validateUitmGeneratedItem(nonBoolMtf);
  assert.equal(resNonBool.valid, false);
  assert.ok(resNonBool.errors.some((e) => e.includes('boolean')));

  // Missing trapWord on FALSE statement -> rejected
  const noTrapMtf = structuredClone(validMtf);
  delete (noTrapMtf.payload.statements[1] as Record<string, unknown>).trapWord;
  const resNoTrap = validateUitmGeneratedItem(noTrapMtf);
  assert.equal(resNoTrap.valid, false);
  assert.ok(resNoTrap.errors.some((e) => e.includes('trapWord')));

  // Missing rationale -> rejected
  const noRationaleMtf = structuredClone(validMtf);
  noRationaleMtf.payload.statements[2].rationale = '';
  const resNoRat = validateUitmGeneratedItem(noRationaleMtf);
  assert.equal(resNoRat.valid, false);
  assert.ok(resNoRat.errors.some((e) => e.includes('rationale')));
});

test('Validator strictly rejects 5-option SBAQ, 3-option SBAQ, multiple/zero correct answers, missing option rationales, and missing Clinical Pearl', () => {
  const validSbaq = structuredClone(UITM_SBAQ_EXEMPLAR);
  assert.equal(validateUitmGeneratedItem(validSbaq).valid, true);

  // BAQ alias with 4 options -> accepted and normalized to sbaq
  const validBaq = structuredClone(validSbaq);
  validBaq.itemType = 'baq';
  const baqVerdict = validateUitmGeneratedItem(validBaq);
  assert.equal(baqVerdict.valid, true);
  assert.equal(baqVerdict.item?.itemType, 'sbaq');

  // 5-option SBAQ -> rejected
  const fiveOptSbaq = structuredClone(validSbaq);
  fiveOptSbaq.payload.options.push({
    label: 'E',
    text: 'Anterior communicating artery',
    isCorrect: false,
    why: 'Causes SAH, not lateral cortical infarct.',
  });
  const res5 = validateUitmGeneratedItem(fiveOptSbaq);
  assert.equal(res5.valid, false);
  assert.ok(res5.errors.some((e) => e.includes('strictly 4 options')));

  // 3-option SBAQ -> rejected
  const threeOptSbaq = structuredClone(validSbaq);
  threeOptSbaq.payload.options = threeOptSbaq.payload.options.slice(0, 3);
  const res3 = validateUitmGeneratedItem(threeOptSbaq);
  assert.equal(res3.valid, false);
  assert.ok(res3.errors.some((e) => e.includes('strictly 4 options')));

  // 2 correct options -> rejected
  const twoCorrectSbaq = structuredClone(validSbaq);
  twoCorrectSbaq.payload.options[0].isCorrect = true;
  const resTwoCorrect = validateUitmGeneratedItem(twoCorrectSbaq);
  assert.equal(resTwoCorrect.valid, false);
  assert.ok(resTwoCorrect.errors.some((e) => e.includes('strictly 1 correct option')));

  // Missing per-option rationale -> rejected
  const missingWhySbaq = structuredClone(validSbaq);
  missingWhySbaq.payload.options[3].why = '';
  const resNoWhy = validateUitmGeneratedItem(missingWhySbaq);
  assert.equal(resNoWhy.valid, false);
  assert.ok(resNoWhy.errors.some((e) => e.includes('rationale')));

  // Missing or multi-line Clinical Pearl -> rejected
  const noPearlSbaq = structuredClone(validSbaq);
  noPearlSbaq.payload.clinicalPearl = '';
  assert.equal(validateUitmGeneratedItem(noPearlSbaq).valid, false);

  const multiLinePearlSbaq = structuredClone(validSbaq);
  multiLinePearlSbaq.payload.clinicalPearl = 'Line one.\nLine two.';
  assert.equal(validateUitmGeneratedItem(multiLinePearlSbaq).valid, false);
});

test('Validator enforces SEQ/SAQ/PBQ lettered sub-parts, explicit mark brackets, and granular 0.5/1 M rubric points', () => {
  const validSeq = structuredClone(UITM_SEQ_EXEMPLAR);
  assert.equal(validateUitmGeneratedItem(validSeq).valid, true);

  // Missing lettered sub-parts -> rejected
  const unletteredSeq = structuredClone(validSeq);
  unletteredSeq.payload.stem =
    'Explain the CSF findings in acute bacterial meningitis. (4 M)';
  const resUnlettered = validateUitmGeneratedItem(unletteredSeq);
  assert.equal(resUnlettered.valid, false);
  assert.ok(resUnlettered.errors.some((e) => e.includes('lettered sub-parts')));

  // Missing explicit mark brackets -> rejected
  const unmarkedSeq = structuredClone(validSeq);
  unmarkedSeq.payload.stem =
    'a) State two bacterial pathogens.\nb) Describe three CSF findings.';
  const resUnmarked = validateUitmGeneratedItem(unmarkedSeq);
  assert.equal(resUnmarked.valid, false);
  assert.ok(resUnmarked.errors.some((e) => e.includes('explicit mark allocations')));

  // Lumped 3-mark rubric point instead of 0.5 or 1 M granular points -> rejected
  const lumpedSeq = structuredClone(validSeq);
  lumpedSeq.payload.rubricPoints = [
    { label: 'Organisms', marks: 1, keywords: ['pneumococcus'] },
    { label: 'All 3 CSF findings lumped together', marks: 3, keywords: ['neutrophil'] },
  ];
  const resLumped = validateUitmGeneratedItem(lumpedSeq);
  assert.equal(resLumped.valid, false);
  assert.ok(resLumped.errors.some((e) => e.includes('0.5 or 1 mark')));

  // Empty keywords -> rejected
  const noKwSeq = structuredClone(validSeq);
  noKwSeq.payload.rubricPoints[0].keywords = [];
  assert.equal(validateUitmGeneratedItem(noKwSeq).valid, false);
});

test('Validator enforces OSPE 10-mark 3-step station structure (Q1 -> Q2 -> Q3) and mark-by-mark rubrics', () => {
  const validOspe = structuredClone(UITM_OSPE_EXEMPLAR);
  assert.equal(validateUitmGeneratedItem(validOspe).valid, true);

  // Wrong sub-question count (2 instead of 3) -> rejected
  const twoQOspe = structuredClone(validOspe);
  twoQOspe.payload.subQuestions = twoQOspe.payload.subQuestions.slice(0, 2);
  const resTwoQ = validateUitmGeneratedItem(twoQOspe);
  assert.equal(resTwoQ.valid, false);
  assert.ok(resTwoQ.errors.some((e) => e.includes('strictly 3 sub-questions')));

  // Total marks != 10 (e.g., 2 + 4 + 2 = 8 marks) -> rejected
  const eightMarkOspe = structuredClone(validOspe);
  eightMarkOspe.payload.totalMarks = 8;
  eightMarkOspe.payload.subQuestions[1].marks = 4;
  eightMarkOspe.payload.subQuestions[1].rubricPoints =
    eightMarkOspe.payload.subQuestions[1].rubricPoints.slice(0, 4);
  const resEight = validateUitmGeneratedItem(eightMarkOspe);
  assert.equal(resEight.valid, false);
  assert.ok(resEight.errors.some((e) => e.includes('10')));

  // Wrong 3-step order (Q1 labeled as clinical_correlation) -> rejected
  const wrongStepOspe = structuredClone(validOspe);
  wrongStepOspe.payload.subQuestions[0].step = 'clinical_correlation';
  const resStep = validateUitmGeneratedItem(wrongStepOspe);
  assert.equal(resStep.valid, false);
  assert.ok(resStep.errors.some((e) => e.includes('3-step OSPE order')));

  // Lumped 6-mark single rubric point in Q2 -> rejected
  const lumpedOspe = structuredClone(validOspe);
  lumpedOspe.payload.subQuestions[1].rubricPoints = [
    { label: 'All layers and Purkinje cell', marks: 6, keywords: ['purkinje'] },
  ];
  assert.equal(validateUitmGeneratedItem(lumpedOspe).valid, false);
});

test('server.js automatically repairs malformed AI items on single retry, rejects persistent violations with 422, and grades UiTM SEQ + 10-mark OSPE', async () => {
  const { createMedChampApp } = await import('../../server.js');

  const capturedPrompts: string[] = [];
  let modeBehavior: 'repair_success' | 'persistent_invalid' | 'grade_ospe' =
    'repair_success';
  let callCounter = 0;

  const mockFetch = async (_url: string, init?: RequestInit) => {
    callCounter += 1;
    const parsedBody = JSON.parse(String(init?.body || '{}')) as {
      contents?: Array<{ parts?: Array<{ text?: string }> }>;
    };
    const promptText = parsedBody.contents?.[0]?.parts?.[0]?.text || '';
    capturedPrompts.push(promptText);

    let replyObj: unknown;
    if (modeBehavior === 'repair_success') {
      if (callCounter === 1) {
        // Attempt 1: Malformed 5-option SBAQ + 4-statement MTF
        const badSbaq = structuredClone(UITM_SBAQ_EXEMPLAR);
        badSbaq.payload.options.push({
          label: 'E',
          text: 'Fifth invalid option',
          isCorrect: false,
          why: 'Not allowed in UiTM SBAQ.',
        });
        const badMtf = structuredClone(UITM_MTF_EXEMPLAR);
        badMtf.payload.statements = badMtf.payload.statements.slice(0, 4);
        replyObj = { items: [badMtf, badSbaq] };
      } else {
        // Attempt 2 (Repair): Valid 5-statement MTF + 4-option SBAQ
        replyObj = {
          items: [
            UITM_MTF_EXEMPLAR,
            UITM_SBAQ_EXEMPLAR,
          ],
        };
      }
    } else if (modeBehavior === 'persistent_invalid') {
      const badSbaq = structuredClone(UITM_SBAQ_EXEMPLAR);
      badSbaq.payload.options.push({
        label: 'E',
        text: 'Still 5 options',
        isCorrect: false,
        why: 'Invalid.',
      });
      replyObj = { items: [badSbaq] };
    } else {
      // OSPE grading: first call returns truncated results array (length 1 instead of 3), second call repairs to all 3 sub-questions
      if (callCounter === 1) {
        replyObj = {
          results: [{ index: 0, hit: true, feedback: 'Only graded Q1' }],
          missingStep: '',
        };
      } else {
        replyObj = {
          results: [
            { index: 0, hit: true, earnedMarks: 2, feedback: 'Correctly identified cerebellum.' },
            { index: 1, hit: true, earnedMarks: 6, feedback: 'All 3 cortical layers & Purkinje cell stated.' },
            { index: 2, hit: false, earnedMarks: 0, feedback: 'Missed ipsilateral cerebellar sign.' },
          ],
          missingStep: 'State an ipsilateral cerebellar sign such as intention tremor or dysdiadochokinesia.',
        };
      }
    }

    return {
      ok: true,
      status: 200,
      async json() {
        return {
          candidates: [
            {
              content: {
                parts: [{ text: JSON.stringify(replyObj) }],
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
    dailyLimit: 10,
    verifyTokenFn: async () => ({ uid: 'uitm_student_1' }),
    fetchFn: mockFetch,
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    // 1. Malformed Attempt 1 -> automatic single repair retry -> 200 OK
    const genReq = {
      mode: 'from_pdf',
      rawText:
        'Slide 1: Facial nerve (CN VII) exits via stylomastoid foramen. Slide 2: Left MCA occlusion causes right face/arm hemiparesis and expressive aphasia.',
      formats: ['mtf', 'sbaq'],
      count: 2,
      strictLectureOnly: true,
      module: 'CNS',
      discipline: 'ANA',
      lecture: 'Cranial Nerves & Stroke',
    };

    const r1 = await fetch(`${baseUrl}/api/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ok',
      },
      body: JSON.stringify(genReq),
    });
    assert.equal(r1.status, 200);
    const d1 = (await r1.json()) as {
      items: Array<{ itemType: string; payload: Record<string, unknown> }>;
      repaired?: boolean;
      cached?: boolean;
    };
    assert.equal(d1.repaired, true);
    assert.equal(d1.cached, false);
    assert.equal(callCounter, 2, 'Must perform strictly 1 initial call + 1 repair call');
    assert.equal(d1.items.length, 2);
    assert.equal((d1.items[0].payload.statements as unknown[]).length, 5);
    assert.equal((d1.items[1].payload.options as unknown[]).length, 4);
    assert.ok(capturedPrompts[0].includes('UiTM MBBS EXAM STYLE RULES'));
    assert.ok(capturedPrompts[1].includes('VALIDATION ERRORS TO FIX'));

    // Repeat identical request -> served from cache without hitting Gemini again
    const rCached = await fetch(`${baseUrl}/api/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ok',
      },
      body: JSON.stringify(genReq),
    });
    assert.equal(rCached.status, 200);
    const dCached = (await rCached.json()) as { cached?: boolean };
    assert.equal(dCached.cached, true);
    assert.equal(callCounter, 2);

    // 2. Persistent invalid output after single repair retry -> 422 & never cached
    modeBehavior = 'persistent_invalid';
    callCounter = 0;
    const rFail = await fetch(`${baseUrl}/api/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ok',
      },
      body: JSON.stringify({
        ...genReq,
        rawText: 'Different slide content that triggers uncached generation attempt.',
        formats: ['sbaq'],
        count: 1,
      }),
    });
    assert.equal(rFail.status, 422);
    assert.equal(callCounter, 2, 'Must stop after strictly 1 repair retry');
    const dFail = (await rFail.json()) as { validationErrors?: string[] };
    assert.ok(
      Array.isArray(dFail.validationErrors) &&
        dFail.validationErrors.some((e) => e.includes('strictly 4 options'))
    );

    // 3. 10-Mark OSPE station grading via /api/ai/grade (with automatic repair when first response had 1 result instead of 3)
    modeBehavior = 'grade_ospe';
    callCounter = 0;
    const ospeSample = UITM_OSPE_EXEMPLAR;
    const rGrade = await fetch(`${baseUrl}/api/ai/grade`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ok',
      },
      body: JSON.stringify({
        format: 'ospe',
        stationPrompt: ospeSample.payload.stationPrompt,
        subQuestions: ospeSample.payload.subQuestions,
        answers: {
          Q1: 'Cerebellum',
          Q2: 'Molecular layer, Purkinje cell layer (flask-shaped Purkinje cell), Granular layer',
          Q3: '',
        },
      }),
    });
    assert.equal(rGrade.status, 200);
    assert.equal(callCounter, 2);
    const dGrade = (await rGrade.json()) as {
      results: Array<{ hit: boolean; earnedMarks: number }>;
      earnedMarks: number;
      totalMarks: number;
      repaired?: boolean;
    };
    assert.equal(dGrade.repaired, true);
    assert.equal(dGrade.earnedMarks, 8);
    assert.equal(dGrade.totalMarks, 10);
    assert.equal(dGrade.results.length, 3);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('validateUitmGradeResponse validates mark-by-mark indices and 0.5-mark precision', () => {
  const rubric = [
    { label: 'S. pneumoniae', marks: 0.5, keywords: ['pneumococcus'] },
    { label: 'N. meningitidis', marks: 0.5, keywords: ['meningococcus'] },
    { label: 'Neutrophils', marks: 1, keywords: ['neutrophil'] },
  ];

  const valid = validateUitmGradeResponse(
    {
      results: [
        { index: 0, hit: true, feedback: 'Hit S. pneumoniae' },
        { index: 1, hit: false, feedback: 'Missed N. meningitidis' },
        { index: 2, hit: true, feedback: 'Hit neutrophil pleocytosis' },
      ],
      missingStep: 'Neisseria meningitidis',
    },
    rubric
  );
  assert.equal(valid.valid, true);
  assert.equal(valid.grade?.earnedMarks, 1.5);
  assert.equal(valid.grade?.totalMarks, 2);

  const wrongLen = validateUitmGradeResponse(
    { results: [{ index: 0, hit: true, feedback: 'Only one' }], missingStep: '' },
    rubric
  );
  assert.equal(wrongLen.valid, false);
});

test('Resilient pre-validation normalization & per-card retention keeps valid cards and sends maxOutputTokens: 8192', async () => {
  const {
    createMedChampApp,
    normalizeAiItemBeforeValidation,
    normalizeMarkBrackets,
    validateUitmGeneratedBatch,
  } = await import('../../server.js');

  // 1. Mark brackets normalization
  assert.equal(
    normalizeMarkBrackets('a) State two causes (2 marks)\nb) Explain mechanism [3M]'),
    'a) State two causes (2 M)\nb) Explain mechanism (3 M)'
  );

  // 2. String boolean coercion & safe optional field defaults
  const quirkyMtf = structuredClone(UITM_MTF_EXEMPLAR);
  (quirkyMtf.payload.statements[0] as Record<string, unknown>).answer = 'true';
  (quirkyMtf.payload.statements[1] as Record<string, unknown>).answer = 'false';

  const quirkySbaq = structuredClone(UITM_SBAQ_EXEMPLAR);
  delete (quirkySbaq.payload as Record<string, unknown>).clinicalPearl;

  const badSbaq = structuredClone(UITM_SBAQ_EXEMPLAR);
  badSbaq.payload.options.push({
    label: 'E',
    text: 'Invalid 5th choice',
    isCorrect: false,
    why: 'Should be rejected per-card without discarding valid cards.',
  });

  const normalizedMtf = normalizeAiItemBeforeValidation(quirkyMtf);
  assert.equal(normalizedMtf.payload.statements[0].answer, true);
  assert.equal(normalizedMtf.payload.statements[1].answer, false);

  const batchVerdict = validateUitmGeneratedBatch(
    JSON.stringify({ items: [quirkyMtf, quirkySbaq, badSbaq] }),
    { maxItems: 6, allowedFormats: ['mtf', 'sbaq'] }
  );
  assert.equal(batchVerdict.items.length, 2);
  assert.equal(batchVerdict.invalidCount, 1);

  // 3. Server keeps valid cards without retry when >= 50% of requested cards pass,
  //    and sends responseMimeType: application/json + maxOutputTokens: 8192
  let fetchCalls = 0;
  let capturedConfig: Record<string, unknown> | undefined;
  const mockFetch = async (_url: string, init?: RequestInit) => {
    fetchCalls += 1;
    const body = JSON.parse(String(init?.body || '{}')) as {
      generationConfig?: Record<string, unknown>;
    };
    capturedConfig = body.generationConfig;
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
                    text: JSON.stringify({ items: [quirkyMtf, quirkySbaq, badSbaq] }),
                  },
                ],
              },
            },
          ],
        };
      },
    } as unknown as Response;
  };

  const app = createMedChampApp({
    verifyTokenFn: async () => ({ uid: 'uid_resilient' }),
    fetchFn: mockFetch as unknown as typeof fetch,
    serverApiKey: 'test-key',
    dailyLimit: 10,
  });
  const server = app.listen(0);
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    const resp = await fetch(`${baseUrl}/api/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ok',
      },
      body: JSON.stringify({
        mode: 'from_topic',
        rawText: 'Cranial Nerve III palsy',
        formats: ['mtf', 'sbaq'],
        count: 3,
      }),
    });
    assert.equal(resp.status, 200);
    const data = (await resp.json()) as { items: unknown[]; repaired?: boolean };
    assert.equal(data.items.length, 2);
    assert.equal(data.repaired, false, 'Should not retry when 2/3 (>= 50%) cards are valid');
    assert.equal(fetchCalls, 1);
    assert.equal(capturedConfig?.responseMimeType, 'application/json');
    assert.equal(capturedConfig?.maxOutputTokens, 8192);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
