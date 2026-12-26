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
  parseClozeSegments,
  parsePastYearBank,
  validateCardFormat,
} from './studyLogic';
import {
  DISCIPLINES,
  MODULES,
  SEED_ATTEMPTS,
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
import type {
  ClashCard,
  FlashcardCard,
  MtfCard,
  OspeCard,
  SbaqCard,
  SeqCard,
} from '../types/medchamp';

test('V1 Taxonomy parity: 4 semesters, 10 modules, 7 disciplines', () => {
  assert.equal(SEMESTERS.length, 4);
  assert.equal(MODULES.length, 10);
  assert.equal(DISCIPLINES.length, 7);

  assert.deepEqual(SEMESTERS[0].modules, ['MSK']);
  assert.deepEqual(SEMESTERS[1].modules, ['CVS', 'RESPI', 'URS']);
  assert.deepEqual(SEMESTERS[2].modules, ['CNS', 'GIT', 'HNL']);
  assert.deepEqual(SEMESTERS[3].modules, ['REPRO', 'ENDOCRINE', 'ICD']);
});

test('All 75 curated seed items (74 V1 + CNS Willis OSPE) load across 10 per-module lazy loaders', async () => {
  assert.equal(TOTAL_SEED_COUNT, 75);
  assert.deepEqual(SEED_MODULE_COUNTS, {
    CVS: 22,
    URS: 14,
    CNS: 12,
    MSK: 11,
    RESPI: 10,
    ICD: 2,
    GIT: 1,
    HNL: 1,
    REPRO: 1,
    ENDOCRINE: 1,
  });

  const cnsOnly = await loadModuleSeeds('CNS');
  assert.equal(cnsOnly.length, 12);

  const allSeeds = await loadAllSeeds();
  assert.equal(allSeeds.length, 75);

  const uniqueIds = new Set(allSeeds.map((c) => c.id));
  assert.equal(uniqueIds.size, 75);

  for (const card of allSeeds) {
    const errors = validateCardFormat(card);
    assert.deepEqual(errors, [], `Validation failed for ${card.id}: ${errors.join('; ')}`);
  }
});

test('Every seed & cohort MTF question has strictly 5 statements (A-E)', async () => {
  const allSeeds = await loadAllSeeds();
  const allCards = [
    ...allSeeds,
    ...SEED_COHORT_PACKS.flatMap((p) => p.sampleCards),
  ];
  const mtfCards = allCards.filter((c): c is MtfCard => c.format === 'MTF');
  assert.ok(mtfCards.length >= 22);
  for (const card of mtfCards) {
    assert.equal(
      card.statements.length,
      5,
      `Expected 5 statements in MTF card ${card.id}, got ${card.statements.length}`
    );
  }
});

test('Every seed & cohort SBAQ question has strictly 4 choices (A-D)', async () => {
  const allSeeds = await loadAllSeeds();
  const allCards = [
    ...allSeeds,
    ...SEED_COHORT_PACKS.flatMap((p) => p.sampleCards),
  ];
  const sbaqCards = allCards.filter((c): c is SbaqCard => c.format === 'SBAQ');
  assert.ok(sbaqCards.length >= 17);
  for (const card of sbaqCards) {
    assert.equal(
      card.options.length,
      4,
      `Expected 4 choices in SBAQ card ${card.id}, got ${card.options.length}`
    );
    assert.deepEqual(
      card.options.map((o) => o.letter),
      ['A', 'B', 'C', 'D']
    );
    assert.ok(card.clinicalPearl.length > 0);
  }
});

test('MTF scoring computes standard, +1 / -0.5 negative marking, abstain, and negative net scores', async () => {
  const cvsSeeds = await loadModuleSeeds('CVS');
  const mtfCard = cvsSeeds.find((c): c is MtfCard => c.id === 'seed_mtf_pericardium')!;
  // Answers in seed_mtf_pericardium: A=false, B=true, C=false, D=false, E=true
  const answers = {
    [mtfCard.statements[0].id]: 'true' as const, // wrong
    [mtfCard.statements[1].id]: 'true' as const, // correct
    [mtfCard.statements[2].id]: 'abstain' as const, // abstained
    [mtfCard.statements[3].id]: 'false' as const, // correct
    [mtfCard.statements[4].id]: 'true' as const, // correct
  };

  const withoutNeg = calculateMtfScore(mtfCard.statements, answers, false);
  assert.equal(withoutNeg.correct, 3);
  assert.equal(withoutNeg.wrong, 1);
  assert.equal(withoutNeg.abstained, 1);
  assert.equal(withoutNeg.maxScore, 5);
  assert.equal(withoutNeg.netScore, 3);

  const withNeg = calculateMtfScore(mtfCard.statements, answers, true);
  assert.equal(withNeg.netScore, 2.5);
  assert.equal(withNeg.maxScore, 5);

  // Negative net score when mostly wrong with negative marking
  const allWrong = {
    [mtfCard.statements[0].id]: 'true' as const,
    [mtfCard.statements[1].id]: 'false' as const,
    [mtfCard.statements[2].id]: 'true' as const,
    [mtfCard.statements[3].id]: 'true' as const,
    [mtfCard.statements[4].id]: 'true' as const, // 1 right, 4 wrong => 1 - 2 = -1
  };
  const negResult = calculateMtfScore(mtfCard.statements, allWrong, true);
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
  // 1st point: 3/4 >= ceil(4*0.5)=2 -> hit (2 marks)
  // 2nd point: 1/3 < ceil(3*0.5)=2 -> miss (0 marks)
  // 3rd point: 1/3 < 2 -> miss (0 marks)
  assert.equal(res.score, 2);
  assert.equal(res.total, 4);
  assert.equal(res.results[0].hit, true);
  assert.equal(res.results[1].hit, false);

  // Duplicate synonym keywords inside one rubric point ("bbb" + "blood-brain") must NOT double-count
  const bbbOnly = gradeSeqLocally('Glucose crosses the BBB easily.', [
    {
      label: 'FFA bound to albumin cannot cross BBB',
      marks: 1,
      keywords: ['bbb', 'blood-brain', 'albumin', 'fatty acid'],
    },
  ]);
  assert.equal(bbbOnly.results[0].hit, false);
});

test('SEQ rubric evaluation grades strictly mark-by-mark and supports manual overrides', async () => {
  const cnsSeeds = await loadModuleSeeds('CNS');
  const seqCard = cnsSeeds.find((c): c is SeqCard => c.id === 'seed_seq_cns_brain_metab')!;
  const partial = evaluateSeqRubric(
    'The brain relies on glucose via GLUT-1 because it has high ATP demand and low glycogen. Free fatty acids bound to albumin cannot cross the BBB.',
    seqCard.rubric
  );
  assert.equal(partial.earnedMarks, 3);
  assert.equal(partial.totalMarks, 5);
  assert.equal(partial.matchedIds.length, 2);
  assert.equal(partial.missedIds.length, 1);

  const overridden = evaluateSeqRubric(
    'The brain relies on glucose via GLUT-1 because it has high ATP demand and low glycogen. Free fatty acids bound to albumin cannot cross the BBB.',
    seqCard.rubric,
    { [partial.missedIds[0]]: true }
  );
  assert.equal(overridden.earnedMarks, 5);
  assert.equal(overridden.missedIds.length, 0);
});

test('All 7 curated OSPE stations (6 V1 + CNS Circle of Willis) load with expected SVGs, lab flags, and mark-by-mark grading', async () => {
  const allSeeds = await loadAllSeeds();
  const ospeCards = allSeeds.filter((c): c is OspeCard => c.format === 'OSPE');
  assert.equal(ospeCards.length, 7);
  assert.deepEqual(
    ospeCards.map((c) => c.diagramType).sort(),
    [
      'bladder_trigone',
      'bmm_dka_panel',
      'cns-willis',
      'ctpa_pe',
      'elastic_artery',
      'kidney_ureter',
      'mmp_uti_plate',
    ]
  );

  const kidney = ospeCards.find((c) => c.id === 'seed_ospe_kidney_ureter')!;
  const res = evaluateOspeSubQuestions(kidney.subQuestions, {
    [kidney.subQuestions[0].id]: 'Renal cortex, pyramid, pelvis, ureter, renal artery, IVC',
    [kidney.subQuestions[1].id]: 'PUJ, pelvic brim, VUJ',
    [kidney.subQuestions[2].id]: 'Renal calculi',
  });
  assert.equal(res.earnedMarks, 10);
  assert.equal(res.totalMarks, 10);
  assert.equal(res.ratio, 1);
});

test('All 10 V1 Clash Decks & 10 Flashcards evaluate cleanly', async () => {
  const allSeeds = await loadAllSeeds();
  const clashCards = allSeeds.filter((c): c is ClashCard => c.format === 'CLASH');
  assert.equal(clashCards.length, 10);
  for (const card of clashCards) {
    assert.ok(card.rows.length >= 4);
    assert.ok(card.clues.length >= 3);
  }

  const diuretics = clashCards.find((c) => c.id === 'seed_clash_diuretics')!;
  const clashResult = evaluateClashClues(diuretics.clues, {
    [diuretics.clues[0].id]: 'Furosemide (Loop)',
    [diuretics.clues[1].id]: 'Hydrochlorothiazide',
    [diuretics.clues[2].id]: 'Furosemide (Loop)', // wrong
    [diuretics.clues[3].id]: 'Mannitol (Osmotic)',
  });
  assert.equal(clashResult.correct, 3);
  assert.equal(clashResult.total, 4);

  const flashcards = allSeeds.filter((c): c is FlashcardCard => c.format === 'FLASHCARD');
  assert.equal(flashcards.length, 10);
  assert.equal(flashcards.filter((f) => f.cardStyle === 'cloze').length, 5);
  assert.equal(flashcards.filter((f) => f.cardStyle === 'flip').length, 5);
});

test('validateCardFormat rejects invalid MTF statement count and SBAQ option count', async () => {
  const cns = await loadModuleSeeds('CNS');
  const mtf = structuredClone(cns.find((c): c is MtfCard => c.format === 'MTF')!);
  mtf.statements.pop();
  assert.ok(validateCardFormat(mtf).length > 0);

  const sbaq = structuredClone(cns.find((c): c is SbaqCard => c.format === 'SBAQ')!);
  sbaq.options.pop();
  assert.ok(validateCardFormat(sbaq).length > 0);
});

test('filterStudyCards filters by module, discipline, format, and toggles', async () => {
  const cnsSeeds = await loadModuleSeeds('CNS');
  const cnsWeak = filterStudyCards(
    cnsSeeds,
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
  assert.ok(cnsWeak.length >= 2);
  assert.ok(cnsWeak.every((c) => c.module === 'CNS' && c.weak));
});

test('computeDaysUntilExam returns accurate positive day countdown', () => {
  const ref = new Date('2026-12-24T12:00:00Z');
  assert.equal(computeDaysUntilExam('2027-01-11', ref), 18);
  assert.equal(computeDaysUntilExam('', ref), null);
});

test('computeWeakLectures ranks lowest mastery lectures first for active module', async () => {
  const cnsSeeds = await loadModuleSeeds('CNS');
  const lectures = buildLecturesForCards(cnsSeeds, SEED_LECTURES);
  const weak = computeWeakLectures(lectures, cnsSeeds, SEED_ATTEMPTS, 'CNS', 2);
  assert.equal(weak.length, 2);
  assert.ok(weak[0].masteryPercent <= weak[1].masteryPercent);
  assert.equal(weak[0].lecture.module, 'CNS');
});

test('computeMasteryGrid hides empty rows/cols when hideEmpty is true', async () => {
  const allSeeds = await loadAllSeeds();
  const grid = computeMasteryGrid(
    MODULES,
    ['ANA', 'PHY', 'PAT', 'PHM', 'BMM', 'MMP', 'PH'],
    allSeeds,
    SEED_ATTEMPTS,
    'ALL',
    true
  );
  assert.equal(grid.visibleModules.length, 10);
  assert.equal(grid.visibleDisciplines.length, 7);
});

test('computeErrorTagBreakdown counts and sorts error tags', () => {
  const breakdown = computeErrorTagBreakdown(SEED_ATTEMPTS);
  assert.equal(breakdown[0].tag, 'Trap Wording');
  assert.ok(breakdown[0].count >= 3);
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

test('P1 helpers compute exam pace, recurring missed statements/traps, per-lecture mastery, duplicates, and night-before hotspots', async () => {
  assert.equal(computeExamPacePerDay(18, 6), 3);
  assert.equal(computeExamPacePerDay(11, 17), 1);
  assert.equal(computeExamPacePerDay(0, 10), null);
  assert.equal(computeExamPacePerDay(10, null), null);

  const allSeeds = await loadAllSeeds();
  const lectures = buildLecturesForCards(allSeeds, SEED_LECTURES);

  // Night-Before Hotspots
  const hotspots = computeNightBeforeHotspots(allSeeds, {}, 10);
  assert.ok(hotspots.length > 0);
  assert.ok(hotspots.every((c) => c.highYield || (c.highYieldCount ?? 1) >= 2));

  // Built-in curated seed bank must start with 0 false duplicate warnings
  assert.equal(findPossibleDuplicateCardIds(allSeeds).size, 0);

  // Possible duplicate detection
  const sample = allSeeds[0];
  const dupCopy = { ...sample, id: 'custom_dup_copy' };
  const dupes = findPossibleDuplicateCardIds([sample, dupCopy, allSeeds[1]]);
  assert.equal(dupes.has(sample.id), true);
  assert.equal(dupes.has('custom_dup_copy'), true);
  assert.equal(dupes.has(allSeeds[1].id), false);

  // Recurring Missed Statements & Traps (MTF statement resolution + overconfident priority)
  const mtf = allSeeds.find((c): c is MtfCard => c.format === 'MTF')!;
  const missed = computeRecurringMissedItems(
    allSeeds,
    {},
    [
      {
        id: 'att-miss-1',
        cardId: mtf.id,
        module: mtf.module,
        discipline: mtf.discipline,
        lectureId: mtf.lectureId,
        confidence: 'Solid',
        errorTags: ['Trap Wording'],
        scoreRatio: 0.4,
        missedSubItems: ['A', 'C'],
        timestamp: new Date().toISOString(),
      },
      {
        id: 'att-miss-2',
        cardId: mtf.id,
        module: mtf.module,
        discipline: mtf.discipline,
        lectureId: mtf.lectureId,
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
  assert.equal(missed[0].text, mtf.statements[0].text);

  // Per-Lecture Mastery (studied weakest first, semester filter applied)
  const sem3Mastery = computeLectureMasteryList(
    lectures,
    allSeeds,
    SEED_ATTEMPTS,
    {},
    3
  );
  assert.ok(sem3Mastery.length > 0);
  assert.ok(sem3Mastery.every((entry) => entry.lecture.semester === 3));
  const studied = sem3Mastery.filter((e) => e.masteryPercent !== null);
  assert.ok(studied.length >= 2);
  assert.ok((studied[0].masteryPercent ?? 100) <= (studied[1].masteryPercent ?? 100));
});
