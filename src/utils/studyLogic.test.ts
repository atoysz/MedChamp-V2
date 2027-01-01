import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMtfScore,
  computeDaysUntilExam,
  computeErrorTagBreakdown,
  computeExamPacePerDay,
  computeLectureMasteryList,
  computeMasteryGrid,
  computeNightBeforeHotspots,
  computeRecurringMissedItems,
  computeWeakLectures,
  evaluateClashClues,
  evaluateOspeSubQuestions,
  evaluateSeqRubric,
  filterStudyCards,
  findPossibleDuplicateCardIds,
  gradeSeqLocally,
  matchesKeywordFlexibly,
  mergeUserAndBankCards,
  parseClozeSegments,
  parsePastYearBank,
  resolveFirstPopulatedModule,
  validateCardFormat,
} from './studyLogic';
import {
  DISCIPLINES,
  MODULES,
  SEED_COHORT_PACKS,
  SEED_LECTURES,
  SEMESTERS,
  buildLecturesForCards,
} from '../data/seedData';
import {
  SEED_MODULE_COUNTS,
  TOTAL_SEED_COUNT,
  loadAllSeeds,
  loadModuleSeeds,
} from '../data/seeds';
import {
  FIXTURE_ATTEMPTS,
  FIXTURE_CARDS,
  FIXTURE_CLASH,
  FIXTURE_FLASHCARD,
  FIXTURE_MTF,
  FIXTURE_OSPE,
  FIXTURE_SBAQ,
  FIXTURE_SEQ,
} from './testFixtures';

test('V1 Taxonomy parity: 4 semesters, 10 modules, 7 disciplines', () => {
  assert.equal(SEMESTERS.length, 4);
  assert.equal(MODULES.length, 10);
  assert.equal(DISCIPLINES.length, 7);

  assert.deepEqual(SEMESTERS[0].modules, ['MSK']);
  assert.deepEqual(SEMESTERS[1].modules, ['CVS', 'RESPI', 'URS']);
  assert.deepEqual(SEMESTERS[2].modules, ['CNS', 'GIT', 'HNL']);
  assert.deepEqual(SEMESTERS[3].modules, ['REPRO', 'ENDOCRINE', 'ICD']);
});

test('Built-in MSK + URS + GIT seed bank loads 1,350 curated UiTM MBBS cards with 0 validation or duplicate errors', async () => {
  assert.equal(TOTAL_SEED_COUNT, 1350);
  assert.equal(SEED_MODULE_COUNTS.MSK, 375);
  assert.equal(SEED_MODULE_COUNTS.URS, 300);
  assert.equal(SEED_MODULE_COUNTS.GIT, 675);
  const mskCards = await loadModuleSeeds('MSK');
  const ursCards = await loadModuleSeeds('URS');
  const gitCards = await loadModuleSeeds('GIT');
  const allSeeds = await loadAllSeeds();
  assert.equal(mskCards.length, 375);
  assert.equal(ursCards.length, 300);
  assert.equal(gitCards.length, 675);
  assert.equal(allSeeds.length, 1350);
  assert.equal(SEED_LECTURES.length, 0);
  assert.equal(SEED_COHORT_PACKS.length, 0);

  const uniqueIds = new Set(allSeeds.map((c) => c.id));
  assert.equal(uniqueIds.size, 1350);
  assert.equal(findPossibleDuplicateCardIds(allSeeds).size, 0);

  assert.equal(mskCards.filter((c) => c.format === 'MTF').length, 80);
  assert.equal(mskCards.filter((c) => c.format === 'SBAQ').length, 220);
  assert.equal(mskCards.filter((c) => c.format === 'SEQ').length, 75);

  assert.equal(ursCards.filter((c) => c.format === 'MTF').length, 60);
  assert.equal(ursCards.filter((c) => c.format === 'SBAQ').length, 180);
  assert.equal(ursCards.filter((c) => c.format === 'SEQ').length, 60);

  assert.equal(gitCards.filter((c) => c.format === 'MTF').length, 135);
  assert.equal(gitCards.filter((c) => c.format === 'SBAQ').length, 405);
  assert.equal(gitCards.filter((c) => c.format === 'SEQ').length, 135);

  for (const card of allSeeds) {
    assert.deepEqual(validateCardFormat(card), [], `Invalid card: ${card.id}`);
  }
});

test('Fixture MTF & SBAQ cards satisfy strict MBBS format rules (5 statements A-E, 4 choices A-D)', () => {
  for (const card of FIXTURE_CARDS) {
    assert.deepEqual(validateCardFormat(card), []);
  }
  assert.equal(FIXTURE_MTF.statements.length, 5);
  assert.equal(FIXTURE_SBAQ.options.length, 4);
  assert.deepEqual(
    FIXTURE_SBAQ.options.map((o) => o.letter),
    ['A', 'B', 'C', 'D']
  );
  assert.ok(FIXTURE_SBAQ.clinicalPearl.length > 0);
});

test('MTF scoring computes standard, +1 / -0.5 negative marking, abstain, and negative net scores', () => {
  // FIXTURE_MTF: A=true, B=false, C=true, D=true, E=false
  const answers = {
    [FIXTURE_MTF.statements[0].id]: 'false' as const, // wrong
    [FIXTURE_MTF.statements[1].id]: 'false' as const, // correct
    [FIXTURE_MTF.statements[2].id]: 'abstain' as const, // abstained
    [FIXTURE_MTF.statements[3].id]: 'true' as const, // correct
    [FIXTURE_MTF.statements[4].id]: 'false' as const, // correct
  };

  const withoutNeg = calculateMtfScore(FIXTURE_MTF.statements, answers, false);
  assert.equal(withoutNeg.correct, 3);
  assert.equal(withoutNeg.wrong, 1);
  assert.equal(withoutNeg.abstained, 1);
  assert.equal(withoutNeg.maxScore, 5);
  assert.equal(withoutNeg.netScore, 3);

  const withNeg = calculateMtfScore(FIXTURE_MTF.statements, answers, true);
  assert.equal(withNeg.netScore, 2.5);
  assert.equal(withNeg.maxScore, 5);

  const mostlyWrong = {
    [FIXTURE_MTF.statements[0].id]: 'false' as const,
    [FIXTURE_MTF.statements[1].id]: 'true' as const,
    [FIXTURE_MTF.statements[2].id]: 'false' as const,
    [FIXTURE_MTF.statements[3].id]: 'false' as const,
    [FIXTURE_MTF.statements[4].id]: 'false' as const, // 1 right, 4 wrong => 1 - 2 = -1
  };
  const negResult = calculateMtfScore(FIXTURE_MTF.statements, mostlyWrong, true);
  assert.equal(negResult.netScore, -1);
  assert.equal(negResult.ratio, 0);
});

test('V1 gradeSeqLocally supports UK/US spelling, medical synonyms, and stemming', () => {
  assert.equal(
    matchesKeywordFlexibly('Increased vagus nerve activity lowers heart rate', 'parasympathetic'),
    true
  );
  assert.equal(
    matchesKeywordFlexibly('Arteriolar vasoconstriction raises systemic vascular resistance', 'tpr'),
    true
  );
  assert.equal(
    matchesKeywordFlexibly('Massive hemorrhagic shock after trauma', 'haemorrhag'),
    true
  );
  assert.equal(
    matchesKeywordFlexibly('Elevated 2,3-DPG shifts curve right', 'bpg'),
    true
  );

  const res = gradeSeqLocally(
    'Venous pooling lowers venous return and cardiac output. Baroreceptor reflex increases sympathetic outflow and heart rate.',
    [
      { label: 'Pooling & VR', marks: 2, keywords: ['pooling', 'venous return', 'cardiac output', 'edv'] },
      { label: 'Baroreceptor', marks: 1, keywords: ['baroreceptor', 'carotid', 'aortic'] },
      { label: 'Autonomic', marks: 1, keywords: ['sympathetic', 'parasympathetic', 'vagal'] },
    ]
  );
  assert.equal(res.score, 2);
  assert.equal(res.total, 4);
  assert.equal(res.results[0].hit, true);
  assert.equal(res.results[1].hit, false);

  const bbbOnly = gradeSeqLocally('Glucose crosses the BBB easily.', [
    {
      label: 'FFA bound to albumin cannot cross BBB',
      marks: 1,
      keywords: ['bbb', 'blood-brain', 'albumin', 'fatty acid'],
    },
  ]);
  assert.equal(bbbOnly.results[0].hit, false);
});

test('SEQ rubric evaluation grades strictly mark-by-mark and supports manual overrides', () => {
  const partial = evaluateSeqRubric(
    'Furosemide acts on the thick ascending limb of loop of Henle and inhibits NKCC2 cotransporter, causing hypokalemia.',
    FIXTURE_SEQ.rubric
  );
  assert.equal(partial.earnedMarks, 3);
  assert.equal(partial.totalMarks, 4);
  assert.equal(partial.matchedIds.length, 3);
  assert.equal(partial.missedIds.length, 1);

  const overridden = evaluateSeqRubric(
    'Furosemide acts on the thick ascending limb of loop of Henle and inhibits NKCC2 cotransporter, causing hypokalemia.',
    FIXTURE_SEQ.rubric,
    { [partial.missedIds[0]]: true }
  );
  assert.equal(overridden.earnedMarks, 4);
  assert.equal(overridden.missedIds.length, 0);
});

test('OSPE stations evaluate mark-by-mark sub-questions cleanly', () => {
  const res = evaluateOspeSubQuestions(FIXTURE_OSPE.subQuestions, {
    [FIXTURE_OSPE.subQuestions[0].id]: 'Left anterior descending artery (LAD)',
    [FIXTURE_OSPE.subQuestions[1].id]: 'Anterior interventricular septum and anterior wall of left ventricle',
  });
  assert.equal(res.earnedMarks, 4);
  assert.equal(res.totalMarks, 4);
  assert.equal(res.ratio, 1);
});

test('Clash Decks & Flashcards evaluate cleanly', () => {
  const clashResult = evaluateClashClues(FIXTURE_CLASH.clues, {
    [FIXTURE_CLASH.clues[0].id]: 'Thiazide',
    [FIXTURE_CLASH.clues[1].id]: 'Thiazide', // wrong
  });
  assert.equal(clashResult.correct, 1);
  assert.equal(clashResult.total, 2);
  assert.equal(FIXTURE_FLASHCARD.cardStyle, 'cloze');
});

test('validateCardFormat rejects invalid MTF statement count and SBAQ option count', () => {
  const mtf = structuredClone(FIXTURE_MTF);
  mtf.statements.pop();
  assert.ok(validateCardFormat(mtf).length > 0);

  const sbaq = structuredClone(FIXTURE_SBAQ);
  sbaq.options.pop();
  assert.ok(validateCardFormat(sbaq).length > 0);
});

test('filterStudyCards filters by module, discipline, format, and toggles', () => {
  const cnsWeak = filterStudyCards(
    FIXTURE_CARDS,
    {
      semester: 3,
      module: 'CNS',
      discipline: 'ALL',
      lectureId: 'ALL',
      highYieldOnly: true,
      dueOnly: true,
      weakOnly: true,
      mtfNegativeMarking: false,
    },
    'ALL'
  );
  assert.equal(cnsWeak.length, 2);
  assert.ok(cnsWeak.every((c) => c.module === 'CNS' && c.weak));
});

test('computeDaysUntilExam returns accurate positive day countdown', () => {
  const ref = new Date('2026-12-24T12:00:00Z');
  assert.equal(computeDaysUntilExam('2027-01-11', ref), 18);
  assert.equal(computeDaysUntilExam('', ref), null);
});

test('computeWeakLectures ranks lowest mastery lectures first for active module', () => {
  const lectures = buildLecturesForCards(FIXTURE_CARDS, []);
  const weak = computeWeakLectures(lectures, FIXTURE_CARDS, FIXTURE_ATTEMPTS, 'CNS', 2);
  assert.equal(weak.length, 2);
  assert.ok(weak[0].masteryPercent <= weak[1].masteryPercent);
  assert.equal(weak[0].lecture.module, 'CNS');
});

test('computeMasteryGrid hides empty rows/cols when hideEmpty is true', () => {
  const grid = computeMasteryGrid(
    MODULES,
    ['ANA', 'PHY', 'PAT', 'PHM', 'BMM', 'MMP', 'PH'],
    FIXTURE_CARDS,
    FIXTURE_ATTEMPTS,
    'ALL',
    true
  );
  assert.equal(grid.visibleModules.length, 3);
  assert.equal(grid.visibleDisciplines.length, 3);
});

test('computeErrorTagBreakdown counts and sorts error tags', () => {
  const breakdown = computeErrorTagBreakdown(FIXTURE_ATTEMPTS);
  assert.equal(breakdown[0].tag, 'Trap Wording');
  assert.equal(breakdown[0].count, 3);
});

test('parseClozeSegments splits text and {{cloze}} tokens', () => {
  const segs = parseClozeSegments('CN V2 exits via {{Foramen Rotundum}} and V3 via {{Foramen Ovale}}.');
  assert.equal(segs.length, 5);
  assert.deepEqual(segs[1], { type: 'cloze', content: 'Foramen Rotundum' });
  assert.deepEqual(segs[3], { type: 'cloze', content: 'Foramen Ovale' });
});

test('parsePastYearBank parses 5-statement MTF and Q&A blocks into StudyCards', () => {
  const sample = `Regarding cranial nerves:
a) CN III mediates pupillary constriction (T)
b) CN IV innervates lateral rectus (F)
c) CN V1 supplies corneal sensation (T)
d) CN VII supplies muscles of facial expression (T)
e) CN XII supplies the lateral rectus (F)

Q: What is the antidote for heparin overdose?
A: Protamine sulfate`;

  const parsed = parsePastYearBank(sample, 'CNS', 'lec-cns-skull', 3);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].format, 'MTF');
  if (parsed[0].card.format === 'MTF') {
    assert.equal(parsed[0].card.statements.length, 5);
  }
  assert.equal(parsed[1].format, 'FLASHCARD');
});

test('P1 helpers compute exam pace, recurring missed statements/traps, per-lecture mastery, duplicates, and night-before hotspots', () => {
  assert.equal(computeExamPacePerDay(18, 6), 3);
  assert.equal(computeExamPacePerDay(11, 17), 1);
  assert.equal(computeExamPacePerDay(0, 10), null);
  assert.equal(computeExamPacePerDay(10, null), null);

  const lectures = buildLecturesForCards(FIXTURE_CARDS, []);

  // Night-Before Hotspots
  const hotspots = computeNightBeforeHotspots(FIXTURE_CARDS, {}, 10);
  assert.ok(hotspots.length > 0);
  assert.ok(hotspots.every((c) => c.highYield || (c.highYieldCount ?? 1) >= 2));

  // Possible duplicate detection
  assert.equal(findPossibleDuplicateCardIds(FIXTURE_CARDS).size, 0);
  const sample = FIXTURE_CARDS[0];
  const dupCopy = { ...sample, id: 'custom_dup_copy' };
  const dupes = findPossibleDuplicateCardIds([sample, dupCopy, FIXTURE_CARDS[1]]);
  assert.equal(dupes.has(sample.id), true);
  assert.equal(dupes.has('custom_dup_copy'), true);
  assert.equal(dupes.has(FIXTURE_CARDS[1].id), false);

  // Recurring Missed Statements & Traps
  const missed = computeRecurringMissedItems(
    FIXTURE_CARDS,
    {},
    [
      {
        id: 'att-miss-1',
        cardId: FIXTURE_MTF.id,
        module: FIXTURE_MTF.module,
        discipline: FIXTURE_MTF.discipline,
        lectureId: FIXTURE_MTF.lectureId,
        confidence: 'Solid',
        errorTags: ['Trap Wording'],
        scoreRatio: 0.4,
        missedSubItems: ['A', 'C'],
        timestamp: new Date().toISOString(),
      },
      {
        id: 'att-miss-2',
        cardId: FIXTURE_MTF.id,
        module: FIXTURE_MTF.module,
        discipline: FIXTURE_MTF.discipline,
        lectureId: FIXTURE_MTF.lectureId,
        confidence: 'Shaky',
        errorTags: ['Memory Gap'],
        scoreRatio: 0.6,
        missedSubItems: ['A'],
        timestamp: new Date().toISOString(),
      },
    ],
    10
  );
  assert.equal(missed.length, 2);
  assert.equal(missed[0].missCount, 2);
  assert.equal(missed[0].overconfident, true);
  assert.equal(missed[0].text, FIXTURE_MTF.statements[0].text);

  // Per-Lecture Mastery (studied weakest first, semester filter applied)
  const sem3Mastery = computeLectureMasteryList(
    lectures,
    FIXTURE_CARDS,
    FIXTURE_ATTEMPTS,
    {},
    3
  );
  assert.ok(sem3Mastery.length > 0);
  assert.ok(sem3Mastery.every((entry) => entry.lecture.semester === 3));
  const studied = sem3Mastery.filter((e) => e.masteryPercent !== null);
  assert.equal(studied.length, 2);
  assert.ok((studied[0].masteryPercent ?? 100) <= (studied[1].masteryPercent ?? 100));
});

test('resolveFirstPopulatedModule avoids empty default modules like CNS when other modules have cards', () => {
  const ordered = MODULES.map((m) => m.id);
  // Empty preferred module (CNS) falls back to first populated seed module (MSK)
  assert.equal(
    resolveFirstPopulatedModule('CNS', SEED_MODULE_COUNTS, ordered),
    'MSK'
  );
  // Populated preferred module (GIT) is preserved
  assert.equal(
    resolveFirstPopulatedModule('GIT', SEED_MODULE_COUNTS, ordered),
    'GIT'
  );
  // If only GIT has cards, empty CNS resolves to GIT
  assert.equal(
    resolveFirstPopulatedModule('CNS', { GIT: 12, CNS: 0 }, ordered),
    'GIT'
  );
  // If every module is empty, keep preferred module
  assert.equal(
    resolveFirstPopulatedModule('CNS', { CNS: 0, MSK: 0 }, ordered),
    'CNS'
  );
});

test('mergeUserAndBankCards includes cloud-synced remoteStudyItems, deduplicates, and derives live FSRS due/weak state', () => {
  const now = Date.now();
  const localCustom = {
    ...FIXTURE_FLASHCARD,
    id: 'custom_local_1',
    module: 'CVS' as const,
    due: false,
    weak: false,
  };
  const remoteSynced = {
    ...FIXTURE_FLASHCARD,
    id: 'custom_remote_rxvault_1',
    module: 'ICD' as const,
    title: 'Amoxicillin — Mechanism of Action',
    due: true,
    weak: true,
  };
  const remoteOverride = {
    ...localCustom,
    title: 'Updated Cloud Copy',
  };

  const mergedAll = mergeUserAndBankCards({
    customCards: [localCustom],
    remoteStudyItems: [remoteOverride, remoteSynced],
    bankCards: [FIXTURE_MTF],
    moduleFilter: 'ALL',
    deletedCardIds: [],
    editedCards: {},
    cardStatusOverrides: {},
    reviewStates: {
      [localCustom.id]: {
        id: `u_${localCustom.id}`,
        ownerId: 'u',
        itemId: localCustom.id,
        module: 'CVS',
        discipline: 'PHM',
        lecture: 'RxVault Weak Drugs',
        itemType: 'flashcard',
        confidence: 'Blanked',
        errorTags: ['Memory Gap'],
        overconfidentMiss: false,
        lastScore: 20,
        mtfNetScore: 0,
        attempts: 1,
        correctCount: 0,
        intervalDays: 0.25,
        nextReviewAt: now - 60_000, // overdue -> due: true
        lastReviewedAt: now - 3_600_000,
        missedSubItems: [],
        stability: 0.25,
        difficulty: 7,
        reps: 1,
        lapses: 1,
        fsrsState: 'relearning',
        retrievability: 0.5,
      },
    },
  });

  // Deduplicated by ID (remote wins) + includes remote-only card + bank card
  assert.equal(mergedAll.length, 3);
  const localResolved = mergedAll.find((c) => c.id === localCustom.id)!;
  assert.equal(localResolved.title, 'Updated Cloud Copy');
  assert.equal(localResolved.due, true);
  assert.equal(localResolved.weak, true);
  assert.ok(mergedAll.some((c) => c.id === remoteSynced.id));

  // Single-module filter isolates ICD cleanly
  const icdOnly = mergeUserAndBankCards({
    customCards: [localCustom],
    remoteStudyItems: [remoteOverride, remoteSynced],
    bankCards: [FIXTURE_MTF],
    moduleFilter: 'ICD',
    deletedCardIds: [],
    editedCards: {},
    cardStatusOverrides: {},
  });
  assert.deepEqual(
    icdOnly.map((c) => c.id),
    [remoteSynced.id]
  );
});

test('SEQ stated paper total reconciles rubric sum (scale up / cap)', async () => {
  const { parseSeqStatedMarks } = await import('./seqGrader');
  assert.equal(parseSeqStatedMarks('(a) List four. (2 M)\n(b) Name four. (4 M)'), 6);
  assert.equal(parseSeqStatedMarks('No marks here'), undefined);
  const rubric = [
    { id: 'a', label: 'a', marks: 0.5, keywords: ['alpha'] },
    { id: 'b', label: 'b', marks: 0.5, keywords: ['beta'] },
  ];
  const under = evaluateSeqRubric('alpha beta', rubric, {}, 2);
  assert.equal(under.totalMarks, 2);
  assert.equal(under.earnedMarks, 2);
  const over = evaluateSeqRubric('alpha beta', rubric, {}, 0.5);
  assert.equal(over.totalMarks, 0.5);
  assert.equal(over.earnedMarks, 0.5);
});
