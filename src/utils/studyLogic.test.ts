import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMtfScore,
  computeDaysUntilExam,
  computeErrorTagBreakdown,
  computeMasteryGrid,
  computeWeakLectures,
  evaluateOspeSubQuestions,
  evaluateSeqRubric,
  filterStudyCards,
  parseClozeSegments,
  parsePastYearBank,
} from './studyLogic';
import {
  MODULES,
  SEED_ATTEMPTS,
  SEED_CARDS,
  SEED_COHORT_PACKS,
  SEED_LECTURES,
} from '../data/seedData';
import type { MtfCard, OspeCard, SbaqCard, SeqCard } from '../types/medchamp';

test('Every seed & cohort MTF question has strictly 5 statements (A-E)', () => {
  const allCards = [
    ...SEED_CARDS,
    ...SEED_COHORT_PACKS.flatMap((p) => p.sampleCards),
  ];
  const mtfCards = allCards.filter((c): c is MtfCard => c.format === 'MTF');
  assert.ok(mtfCards.length >= 4);
  for (const card of mtfCards) {
    assert.equal(
      card.statements.length,
      5,
      `Expected 5 statements in MTF card ${card.id}, got ${card.statements.length}`
    );
  }
});

test('Every seed & cohort SBAQ question has strictly 4 choices (A-D)', () => {
  const allCards = [
    ...SEED_CARDS,
    ...SEED_COHORT_PACKS.flatMap((p) => p.sampleCards),
  ];
  const sbaqCards = allCards.filter((c): c is SbaqCard => c.format === 'SBAQ');
  assert.ok(sbaqCards.length >= 4);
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
  }
});

test('MTF scoring computes standard and negative marking (+1 / -0.5) across 5 statements', () => {
  const mtfCard = SEED_CARDS.find((c): c is MtfCard => c.format === 'MTF')!;
  const answers = {
    [mtfCard.statements[0].id]: 'true' as const, // wrong (isTrue=false)
    [mtfCard.statements[1].id]: 'true' as const, // correct (isTrue=true)
    [mtfCard.statements[2].id]: 'abstain' as const, // abstained
    [mtfCard.statements[3].id]: 'true' as const, // correct (isTrue=true)
    [mtfCard.statements[4].id]: 'false' as const, // correct (isTrue=false)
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
});

test('SEQ rubric evaluation grades strictly mark-by-mark and identifies missed points', () => {
  const seqCard = SEED_CARDS.find((c): c is SeqCard => c.format === 'SEQ')!;
  const partial = evaluateSeqRubric(
    'Degeneration of Substantia Nigra neurons with Lewy bodies. Carbidopa inhibits peripheral decarboxylase.',
    seqCard.rubric
  );
  assert.equal(partial.earnedMarks, 3);
  assert.equal(partial.totalMarks, 4);
  assert.equal(partial.matchedIds.length, 3);
  assert.deepEqual(partial.missedIds, ['r4']);
  assert.equal(partial.points[3].matched, false);
  assert.equal(partial.points[3].earned, 0);

  // Manual override can award a missed mark
  const overridden = evaluateSeqRubric(
    'Degeneration of Substantia Nigra neurons with Lewy bodies. Carbidopa inhibits peripheral decarboxylase.',
    seqCard.rubric,
    { r4: true }
  );
  assert.equal(overridden.earnedMarks, 4);
  assert.equal(overridden.missedIds.length, 0);
});

test('OSPE sub-questions score strictly mark-by-mark', () => {
  const ospeCard = SEED_CARDS.find((c): c is OspeCard => c.format === 'OSPE')!;
  assert.equal(ospeCard.subQuestions.length, 4);

  const result = evaluateOspeSubQuestions(ospeCard.subQuestions, {
    [ospeCard.subQuestions[0].id]: 'AComA',
    [ospeCard.subQuestions[1].id]: 'Middle cerebral artery',
    [ospeCard.subQuestions[2].id]: 'Subarachnoid haemorrhage',
    [ospeCard.subQuestions[3].id]: 'Amlodipine', // wrong (expected Nimodipine)
  });

  assert.equal(result.earnedMarks, 3);
  assert.equal(result.totalMarks, 4);
  assert.deepEqual(result.missedIds, [ospeCard.subQuestions[3].id]);
  assert.equal(result.ratio, 0.75);
});

test('filterStudyCards filters by module, discipline, format, and toggles', () => {
  const cnsAnaWeak = filterStudyCards(
    SEED_CARDS,
    {
      semester: 3,
      module: 'CNS',
      discipline: 'ANA',
      lectureId: 'ALL',
      highYieldOnly: true,
      dueOnly: true,
      weakOnly: true,
      mtfNegativeMarking: false,
    },
    'ALL'
  );
  assert.ok(cnsAnaWeak.length >= 2);
  assert.ok(cnsAnaWeak.every((c) => c.module === 'CNS' && c.discipline === 'ANA' && c.weak));
});

test('computeDaysUntilExam returns accurate positive day countdown', () => {
  const ref = new Date('2026-12-24T12:00:00Z');
  assert.equal(computeDaysUntilExam('2027-01-11', ref), 18);
  assert.equal(computeDaysUntilExam('', ref), null);
});

test('computeWeakLectures ranks lowest mastery lectures first for active module', () => {
  const weak = computeWeakLectures(SEED_LECTURES, SEED_CARDS, SEED_ATTEMPTS, 'CNS', 2);
  assert.equal(weak.length, 2);
  assert.ok(weak[0].masteryPercent <= weak[1].masteryPercent);
  assert.equal(weak[0].lecture.module, 'CNS');
});

test('computeMasteryGrid hides empty rows/cols when hideEmpty is true', () => {
  const grid = computeMasteryGrid(
    MODULES,
    ['ANA', 'PHY', 'PAT', 'PHM', 'BMM', 'MMP', 'PH'],
    SEED_CARDS,
    SEED_ATTEMPTS,
    'ALL',
    true
  );
  assert.ok(grid.visibleModules.length < MODULES.length);
  assert.ok(grid.visibleDisciplines.includes('ANA'));
  assert.ok(!grid.visibleDisciplines.includes('PH'));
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
