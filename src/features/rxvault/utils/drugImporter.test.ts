import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DRUGS } from '../data/drugs';
import {
  createSampleDrugPackJson,
  validateDrugPackJson,
} from './drugImporter';

describe('RxVault Bulk Drug Pack Importer (validateDrugPackJson)', () => {
  it('validates the downloadable UiTM sample JSON schema with 2 new prototype drugs and 0 duplicates', () => {
    const sampleJson = createSampleDrugPackJson();
    const preview = validateDrugPackJson(sampleJson, DRUGS);

    assert.equal(preview.parseError, null);
    assert.deepEqual(preview.errors, []);
    assert.deepEqual(preview.duplicateNames, []);
    assert.equal(preview.newDrugs.length, 2);
    assert.equal(preview.newDrugs[0].genericName, 'Furosemide');
    assert.equal(preview.newDrugs[0].isPrototype, true);
    assert.ok(preview.newDrugs[0].systems.includes('CVS'));
    assert.equal(preview.newDrugs[1].genericName, 'Morphine');
    assert.equal(preview.newDrugs[1].isPrototype, true);
    assert.ok(preview.newDrugs[1].systems.includes('CNS'));
  });

  it('detects built-in duplicates and intra-pack duplicates accurately', () => {
    const sampleParsed = JSON.parse(createSampleDrugPackJson()) as {
      drugs: Record<string, unknown>[];
    };
    const furosemide = sampleParsed.drugs[0];
    const duplicateAmoxicillin = {
      ...furosemide,
      genericName: 'Amoxicillin',
    };

    const pack = JSON.stringify([
      furosemide,
      { ...furosemide }, // intra-pack duplicate
      duplicateAmoxicillin, // built-in seed duplicate
    ]);

    const preview = validateDrugPackJson(pack, DRUGS);
    assert.equal(preview.parseError, null);
    assert.deepEqual(preview.errors, []);
    assert.equal(preview.newDrugs.length, 1);
    assert.deepEqual(preview.duplicateNames, ['Furosemide', 'Amoxicillin']);
  });

  it('rejects malformed entries with actionable per-item schema errors', () => {
    const badPack = JSON.stringify([
      {
        genericName: 'Losartan',
        drugClass: 'ARB',
        block: 'InvalidBlock',
        isPrototype: 'yes',
        // missing moa, pk, indications, adrs, contraindications, ddis, antidotes, examPearl
      },
    ]);

    const preview = validateDrugPackJson(badPack, DRUGS);
    assert.equal(preview.parseError, null);
    assert.equal(preview.newDrugs.length, 0);
    assert.equal(preview.errors.length, 1);
    assert.equal(preview.errors[0].drugLabel, 'Losartan');
    assert.equal(
      preview.errors[0].issues.some((m) => m.includes('"block"')),
      true,
    );
    assert.equal(
      preview.errors[0].issues.some((m) => m.includes('"isPrototype"')),
      true,
    );
    assert.equal(
      preview.errors[0].issues.some((m) => m.includes('"examPearl"')),
      true,
    );
  });

  it('handles syntax errors cleanly without throwing', () => {
    const preview = validateDrugPackJson('{ bad json', DRUGS);
    assert.ok(preview.parseError?.includes('Invalid JSON'));
    assert.equal(preview.newDrugs.length, 0);
  });
});
