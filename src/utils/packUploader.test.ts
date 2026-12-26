import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_CARDS_PER_SHARED_PACK,
  parseAndPrepareJsonPacks,
  shuffleSbaqOptions,
} from './packUploader';
import {
  EMPTY_HEAVY_WORKSPACE,
  getCachedSharedPacksByModule,
  loadAndMigrateWorkspaceFromIndexedDb,
  putCachedSharedPack,
  resetMemoryLocalDbForTests,
  saveWorkspaceToIndexedDb,
} from './localDb';
import { FIXTURE_MTF, FIXTURE_SBAQ, FIXTURE_SEQ } from './testFixtures';

test('shuffleSbaqOptions shuffles A–D choices while keeping correctLetter and per-option rationales aligned', () => {
  const originalCorrectText = FIXTURE_SBAQ.options.find(
    (o) => o.letter === FIXTURE_SBAQ.correctLetter
  )!.text;
  const originalCorrectRationale = FIXTURE_SBAQ.options.find(
    (o) => o.letter === FIXTURE_SBAQ.correctLetter
  )!.rationale;

  // Deterministic RNG that always swaps
  let seed = 0.13;
  const rng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const shuffled = shuffleSbaqOptions(FIXTURE_SBAQ, rng);
  assert.deepEqual(
    shuffled.options.map((o) => o.letter),
    ['A', 'B', 'C', 'D']
  );
  const newCorrect = shuffled.options.find(
    (o) => o.letter === shuffled.correctLetter
  )!;
  assert.equal(newCorrect.text, originalCorrectText);
  assert.equal(newCorrect.rationale, originalCorrectRationale);
});

test('parseAndPrepareJsonPacks validates multi-file JSON, splits into <=50-card packs, and skips malformed cards', () => {
  // Build 62 valid cards in one lecture to test 50-card pack chunking
  const manyCards = Array.from({ length: 62 }, (_, idx) => ({
    ...FIXTURE_SBAQ,
    id: `bulk_sbaq_${idx}`,
    title: `CN III Palsy Case ${idx + 1}`,
  }));

  const file1 = {
    name: 'cns_pack.json',
    content: JSON.stringify({
      cards: [
        ...manyCards,
        { format: 'MTF', title: 'Invalid 2-statement MTF', statements: [] },
      ],
    }),
  };
  const file2 = {
    name: 'urs_pack.json',
    content: JSON.stringify([FIXTURE_SEQ, FIXTURE_MTF]),
  };

  const res = parseAndPrepareJsonPacks([file1, file2], {
    autoShuffleSbaq: true,
  });

  assert.equal(res.totalValidCards, 64);
  assert.equal(res.skippedCount, 1);
  assert.equal(res.byModule.CNS, 63);
  assert.equal(res.byModule.URS, 1);

  // 62 SBAQs in same lecture must split into 2 packs (50 + 12)
  const cnPacks = res.packs.filter((p) => p.lecture === FIXTURE_SBAQ.lectureTitle);
  assert.equal(cnPacks.length, 2);
  assert.equal(cnPacks[0].cardCount, MAX_CARDS_PER_SHARED_PACK);
  assert.equal(cnPacks[1].cardCount, 12);
});

test('IndexedDB localDb persists workspace and caches sharedPacks by module with updatedAt', async () => {
  resetMemoryLocalDbForTests();

  await saveWorkspaceToIndexedDb({
    ...EMPTY_HEAVY_WORKSPACE,
    customCards: [FIXTURE_MTF, FIXTURE_SBAQ],
    flaggedCardIds: [FIXTURE_MTF.id],
  });

  const { data } = await loadAndMigrateWorkspaceFromIndexedDb();
  assert.equal(data.customCards.length, 2);
  assert.deepEqual(data.flaggedCardIds, [FIXTURE_MTF.id]);

  await putCachedSharedPack({
    packId: 'sp_cns_ana_test',
    title: 'CNS Anatomy Pack',
    module: 'CNS',
    discipline: 'ANA',
    lecture: 'LEC 2: Cranial Nerves',
    cardCount: 1,
    verified: true,
    createdAt: 1700000000000,
    updatedAt: 1700000005000,
    cards: [FIXTURE_SBAQ],
  });

  const cnsPacks = await getCachedSharedPacksByModule('CNS');
  assert.equal(cnsPacks.length, 1);
  assert.equal(cnsPacks[0].updatedAt, 1700000005000);
  assert.equal((await getCachedSharedPacksByModule('CVS')).length, 0);
});
