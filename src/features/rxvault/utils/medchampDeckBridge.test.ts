import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseClozeSegments,
  validateCardFormat,
} from '../../../utils/studyLogic';
import { studyCardToV1DocData } from '../../../lib/firestoreStore';
import { DRUGS } from '../data/drugs';
import { RXVAULT_STORAGE_KEY } from './storage';
import {
  CUSTOM_CARDS_FALLBACK_KEY,
  PREFS_STORAGE_KEY,
} from '../../../utils/localDb';
import {
  RXVAULT_WEAK_DRUGS_LECTURE,
  RXVAULT_WEAK_DRUGS_SOURCE,
  convertDrugToMedChampFlashcards,
  mapDrugSystemsToModule,
  prepareWeakDrugsForMedChampDeck,
} from './medchampDeckBridge';

describe('RxVault -> MedChamp V2 Flashcard Bridge', () => {
  it('maps every built-in RxVault drug system cleanly to a valid MedChamp V2 module', () => {
    assert.equal(mapDrugSystemsToModule(['Antimicrobials']), 'ICD');
    assert.equal(mapDrugSystemsToModule(['CVS']), 'CVS');
    assert.equal(mapDrugSystemsToModule(['Respi']), 'RESPI');
    assert.equal(mapDrugSystemsToModule(['CNS']), 'CNS');
    assert.equal(mapDrugSystemsToModule(['GIT']), 'GIT');
    assert.equal(mapDrugSystemsToModule(['Endocrine']), 'ENDOCRINE');
    assert.equal(mapDrugSystemsToModule(['Emergency', 'CVS', 'Respi']), 'CVS');
    assert.equal(mapDrugSystemsToModule(['Emergency'], 'CNS'), 'CNS');
  });

  it('converts flagged drugs into strictly valid MedChamp V2 cloze Flashcards with native {{...}} syntax', async () => {
    const warfarin = DRUGS.find((d) => d.id === 'warfarin')!;
    const cards = convertDrugToMedChampFlashcards(warfarin, {
      ownerUid: 'uid1234567890',
    });

    assert.equal(cards.length, 4);
    for (const card of cards) {
      assert.equal(card.format, 'FLASHCARD');
      assert.equal(card.cardStyle, 'cloze');
      assert.equal(card.module, 'CVS');
      assert.equal(card.discipline, 'PHM');
      assert.equal(card.lectureTitle, RXVAULT_WEAK_DRUGS_LECTURE);
      assert.equal(card.sourceTag, RXVAULT_WEAK_DRUGS_SOURCE);
      assert.equal(card.verification, 'Verified');
      assert.equal(card.weak, true);
      assert.equal(card.due, true);
      assert.ok(card.id.startsWith('custom_rxvault_'));
      assert.deepEqual(validateCardFormat(card), []);

      // Verify native MedChamp {{...}} cloze segments (never Anki c1:: prefix)
      assert.ok(card.clozeTemplate);
      assert.equal(card.clozeTemplate.includes('{{c1::'), false);
      const segments = parseClozeSegments(card.clozeTemplate);
      assert.ok(segments.some((s) => s.type === 'cloze'));

      // Verify Firestore V1/V2 serialization & size compliance (<24 KB)
      const docData = await studyCardToV1DocData(card, 'uid1234567890');
      assert.equal(docData.itemType, 'flashcard');
      assert.equal(docData.module, 'CVS');
      assert.equal(docData.discipline, 'PHM');
      assert.ok(String(docData.payloadJson).length < 24000);
    }
  });

  it('deduplicates strictly by card ID and drug/title so clicking twice or signing in later never creates duplicates', () => {
    const amox = DRUGS.find((d) => d.id === 'amoxicillin')!;
    const adrenaline = DRUGS.find((d) => d.id === 'adrenaline')!;

    // First send while signed out (guest local mode)
    const firstPass = prepareWeakDrugsForMedChampDeck({
      weakDrugs: [amox],
      existingCards: [],
      ownerUid: null,
    });
    assert.equal(firstPass.addedDrugCount, 1);
    assert.equal(firstPass.addedCardCount, 4);
    assert.equal(firstPass.skippedDuplicateCardCount, 0);

    // Second click with same weak drug while signed out -> 0 duplicates
    const secondPass = prepareWeakDrugsForMedChampDeck({
      weakDrugs: [amox],
      existingCards: firstPass.cardsToAdd,
      ownerUid: null,
    });
    assert.equal(secondPass.addedDrugCount, 0);
    assert.equal(secondPass.addedCardCount, 0);
    assert.equal(secondPass.skippedDuplicateDrugCount, 1);
    assert.equal(secondPass.skippedDuplicateCardCount, 4);
    assert.equal(secondPass.allDeckCards.length, 4);

    // Third click after signing in (different ownerUid namespace) + adding Adrenaline ->
    // skips Amoxicillin cleanly and adds ONLY Adrenaline!
    const thirdPass = prepareWeakDrugsForMedChampDeck({
      weakDrugs: [amox, adrenaline],
      existingCards: firstPass.cardsToAdd,
      ownerUid: 'signedInUser999',
    });
    assert.equal(thirdPass.addedDrugCount, 1);
    assert.equal(thirdPass.skippedDuplicateDrugCount, 1);
    assert.equal(thirdPass.addedCardCount, 4);
    assert.ok(
      thirdPass.cardsToAdd.every((c) => c.title.startsWith('Adrenaline')),
    );
    assert.equal(thirdPass.allDeckCards.length, 8);
  });

  it('guarantees RxVault and MedChamp V2 localStorage keys use distinct prefixes with zero collision', () => {
    assert.ok(RXVAULT_STORAGE_KEY.startsWith('rxvault_'));
    assert.ok(PREFS_STORAGE_KEY.startsWith('medchamp_'));
    assert.ok(CUSTOM_CARDS_FALLBACK_KEY.startsWith('medchamp_'));
    assert.notEqual(RXVAULT_STORAGE_KEY, PREFS_STORAGE_KEY);
    assert.notEqual(RXVAULT_STORAGE_KEY, CUSTOM_CARDS_FALLBACK_KEY);
  });
});
