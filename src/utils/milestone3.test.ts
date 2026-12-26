import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_COHORT_PACKS } from '../data/seedData';
import { loadModuleSeeds } from '../data/seeds';
import {
  convertAiItemsToStudyCards,
  generateFromLectureNotes,
} from './lectureGenerator';
import {
  SAMPLE_PAST_YEAR_SNIPPET,
  parsePastYearBankFull,
} from './pastYearParser';
import {
  exportLibraryBackupJson,
  parseLibraryBackupJson,
} from './libraryBackup';
import {
  buildCohortPackShareUrl,
  encodeCustomPackParam,
  resolvePackFromSearch,
} from './cohortPacks';
import { getMedChampShareUrl } from './pwaShare';
import { validateCardFormat } from './studyLogic';

test('generateFromLectureNotes produces strictly valid V2 StudyCards for all 5 formats', () => {
  const samplePages = [
    {
      pageNumber: 1,
      text: [
        'Heart Pericardium & Sinuses',
        'Fibrous pericardium: outermost tough connective tissue layer bound to central tendon.',
        'Visceral serous pericardium forms the epicardium of the heart wall.',
        'Transverse pericardial sinus lies posterior to the aorta and pulmonary trunk.',
        'Oblique pericardial sinus is a blind cul-de-sac behind the left atrium.',
      ].join('\n'),
    },
    {
      pageNumber: 2,
      text: [
        'Cardiac Auscultation & Valves',
        'Aortic valve best auscultated at the 2nd right intercostal space.',
        'Pulmonary valve best auscultated at the 2nd left intercostal space.',
        'Mitral stenosis produces a mid-diastolic rumbling murmur at the apex.',
        'Tricuspid regurgitation increases in intensity during inspiration (Carvallo sign).',
      ].join('\n'),
    },
  ];

  const cards = generateFromLectureNotes({
    pages: samplePages,
    fileName: 'CVS_Heart_Anatomy.pdf',
    lectureTitle: 'Gross Anatomy of the Heart',
    module: 'CVS',
    discipline: 'ANA',
    formats: ['MTF', 'SBAQ', 'SEQ', 'CLASH', 'FLASHCARD'],
    count: 8,
  });

  assert.equal(cards.length, 8);
  for (const card of cards) {
    const errors = validateCardFormat(card);
    assert.deepEqual(
      errors,
      [],
      `Validation failed for ${card.format} (${card.id}): ${errors.join('; ')}`
    );
    assert.equal(card.verification, 'AI Draft');
    assert.equal(card.module, 'CVS');
    assert.equal(card.discipline, 'ANA');
    if (card.format === 'MTF') {
      assert.equal(card.statements.length, 5);
    }
    if (card.format === 'SBAQ') {
      assert.equal(card.options.length, 4);
    }
  }
});

test('convertAiItemsToStudyCards normalizes V1 AI JSON into strictly valid V2 StudyCards', () => {
  const rawItems = [
    {
      itemType: 'mtf',
      title: 'Pericardium MTF',
      payload: {
        stem: 'Regarding pericardium:',
        statements: [
          { label: 'A', text: 'Statement 1', answer: true, rationale: 'Slide 1' },
          { label: 'B', text: 'Statement 2', answer: false, rationale: 'Slide 1', trapWord: 'outermost' },
          { label: 'C', text: 'Statement 3', answer: true, rationale: 'Slide 1' },
        ],
      },
    },
    {
      itemType: 'sbaq',
      title: 'Aortic Stenosis BAQ',
      payload: {
        vignette: '60M with syncope and ejection systolic murmur.',
        question: 'Best auscultation site?',
        options: [
          { label: 'A', text: 'Apex', isCorrect: false, why: 'Mitral' },
          { label: 'B', text: '2nd R ICS', isCorrect: true, why: 'Aortic' },
        ],
        clinicalPearl: 'Radiates to carotids.',
      },
    },
  ];

  const cards = convertAiItemsToStudyCards(rawItems, {
    module: 'CVS',
    discipline: 'ANA',
    lectureTitle: 'Heart Anatomy',
    sourceTag: 'PDF: Heart',
  });

  assert.equal(cards.length, 2);
  assert.equal(cards[0].format, 'MTF');
  if (cards[0].format === 'MTF') {
    assert.equal(cards[0].statements.length, 5);
  }
  assert.equal(cards[1].format, 'SBAQ');
  if (cards[1].format === 'SBAQ') {
    assert.equal(cards[1].options.length, 4);
    assert.equal(cards[1].correctLetter, 'B');
  }
  for (const c of cards) {
    assert.deepEqual(validateCardFormat(c), []);
  }
});

test('parsePastYearBankFull parses V1 SAMPLE_PAST_YEAR_SNIPPET with MCQ, SBAQ, and SEQ', () => {
  const parsed = parsePastYearBankFull(
    SAMPLE_PAST_YEAR_SNIPPET,
    'CVS',
    'ANA',
    'CVS Default'
  );
  assert.equal(parsed.length, 3);
  assert.equal(parsed[0].card.format, 'MTF');
  assert.equal(parsed[0].card.sourceTag, 'pt leos');
  if (parsed[0].card.format === 'MTF') {
    assert.equal(parsed[0].card.statements.length, 5);
    assert.equal(parsed[0].card.statements[0].isTrue, false);
    assert.equal(parsed[0].card.statements[1].isTrue, true);
  }

  assert.equal(parsed[1].card.format, 'SBAQ');
  assert.equal(parsed[1].card.sourceTag, 'pt tro');
  if (parsed[1].card.format === 'SBAQ') {
    assert.equal(parsed[1].card.options.length, 4);
  }

  assert.equal(parsed[2].card.format, 'SEQ');
  assert.equal(parsed[2].card.sourceTag, 'final sem xanthron');
  if (parsed[2].card.format === 'SEQ') {
    assert.equal(parsed[2].card.totalMarks, 5);
    assert.equal(parsed[2].card.rubric.length, 2);
  }

  for (const item of parsed) {
    assert.deepEqual(validateCardFormat(item.card), []);
  }
});

test('libraryBackup exports and re-imports valid StudyCards while skipping malformed entries', async () => {
  const cnsSeeds = await loadModuleSeeds('CNS');
  const json = exportLibraryBackupJson(cnsSeeds.slice(0, 4));
  const restored = parseLibraryBackupJson(json);
  assert.equal(restored.cards.length, 4);
  assert.equal(restored.skippedCount, 0);

  const mixed = parseLibraryBackupJson(
    JSON.stringify({
      cards: [cnsSeeds[0], { format: 'MTF', title: 'Broken', statements: [] }],
    })
  );
  assert.equal(mixed.cards.length, 1);
  assert.equal(mixed.skippedCount, 1);
});

test('cohortPacks resolves built-in and custom ?pack= URL parameters', () => {
  const builtIn = resolvePackFromSearch(
    '?pack=pack-cns-2027',
    SEED_COHORT_PACKS
  );
  assert.ok(builtIn);
  assert.equal(builtIn.id, 'pack-cns-2027');

  const param = encodeCustomPackParam(SEED_COHORT_PACKS[0]);
  const decoded = resolvePackFromSearch(
    `?pack=${encodeURIComponent(param)}`,
    SEED_COHORT_PACKS
  );
  assert.ok(decoded);
  assert.equal(decoded.title, SEED_COHORT_PACKS[0].title);
  assert.equal(decoded.sampleCards.length, SEED_COHORT_PACKS[0].sampleCards.length);

  // Verify ?pack= share URLs and MedChamp share URL use origin cleanly
  const cloudRunOrigin = 'https://medchamp-897367739006.asia-southeast1.run.app/';
  assert.equal(
    getMedChampShareUrl(cloudRunOrigin),
    'https://medchamp-897367739006.asia-southeast1.run.app'
  );
  const builtInUrl = buildCohortPackShareUrl(SEED_COHORT_PACKS[0], cloudRunOrigin);
  assert.equal(
    builtInUrl,
    'https://medchamp-897367739006.asia-southeast1.run.app/?pack=pack-cns-2027'
  );
  const customPack = { ...SEED_COHORT_PACKS[0], id: 'custom-cns-share' };
  const customUrl = buildCohortPackShareUrl(customPack, cloudRunOrigin);
  assert.ok(
    customUrl.startsWith(
      'https://medchamp-897367739006.asia-southeast1.run.app/?pack=custom%3A'
    )
  );
});
