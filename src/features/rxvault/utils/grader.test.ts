import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { COUNTER_CASES } from '../data/cases';
import { DRUGS } from '../data/drugs';
import type { CounterCase } from '../types';
import { gradeRx } from './grader';

function getCaseById(id: string): CounterCase {
  const found = COUNTER_CASES.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Case not found in COUNTER_CASES: ${id}`);
  }
  return found;
}

describe('RxVault deterministic grader (gradeRx)', () => {
  it('flags Penicillin allergy trap (Amoxicillin on allergic patient) as DANGEROUS_ERROR with ALLERGY alert', () => {
    const strepCase = getCaseById('case-01-strep-allergy');

    const dangerousResult = gradeRx(strepCase, {
      caseId: strepCase.id,
      items: [
        { drugId: 'amoxicillin', route: 'PO' },
        { drugId: 'paracetamol', route: 'PO' },
      ],
    });

    assert.equal(dangerousResult.verdict, 'DANGEROUS_ERROR');
    assert.ok(dangerousResult.score <= 25);
    assert.equal(
      dangerousResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'ALLERGY' &&
          alert.severity === 'danger' &&
          alert.drugId === 'amoxicillin',
      ),
      true,
    );

    const optimalResult = gradeRx(strepCase, {
      caseId: strepCase.id,
      items: [
        { drugId: 'azithromycin', route: 'PO' },
        { drugId: 'paracetamol', route: 'PO' },
      ],
    });

    assert.equal(optimalResult.verdict, 'SAFE_OPTIMAL');
    assert.equal(optimalResult.score, 100);
    assert.equal(optimalResult.safetyAlerts.length, 0);
  });

  it('flags Warfarin DDI trap (Metronidazole on Warfarin CAP) as DANGEROUS_ERROR with DDI alert', () => {
    const warfarinCapCase = getCaseById('case-03-warfarin-cap');

    const dangerousResult = gradeRx(warfarinCapCase, {
      caseId: warfarinCapCase.id,
      items: [{ drugId: 'metronidazole', route: 'PO' }],
    });

    assert.equal(dangerousResult.verdict, 'DANGEROUS_ERROR');
    assert.equal(
      dangerousResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'DDI' &&
          alert.severity === 'danger' &&
          alert.drugId === 'metronidazole',
      ),
      true,
    );

    // Azithromycin on Warfarin CAP should trigger a DDI caution alert (SUBOPTIMAL)
    const cautionResult = gradeRx(warfarinCapCase, {
      caseId: warfarinCapCase.id,
      items: [{ drugId: 'azithromycin', route: 'PO' }],
    });

    assert.equal(cautionResult.verdict, 'SUBOPTIMAL');
    assert.equal(
      cautionResult.safetyAlerts.some(
        (alert) => alert.kind === 'DDI' && alert.drugId === 'azithromycin',
      ),
      true,
    );

    // Preferred first-line Amoxicillin PO returns SAFE_OPTIMAL
    const optimalResult = gradeRx(warfarinCapCase, {
      caseId: warfarinCapCase.id,
      items: [{ drugId: 'amoxicillin', route: 'PO' }],
    });

    assert.equal(optimalResult.verdict, 'SAFE_OPTIMAL');
    assert.equal(optimalResult.score, 100);
  });

  it('flags Sildenafil + GTN trap as DANGEROUS_ERROR with DDI alert', () => {
    const sildenafilCase = getCaseById('case-07-sildenafil-gtn');

    const dangerousResult = gradeRx(sildenafilCase, {
      caseId: sildenafilCase.id,
      items: [
        { drugId: 'gtn', route: 'SL' },
        { drugId: 'aspirin', route: 'PO' },
      ],
    });

    assert.equal(dangerousResult.verdict, 'DANGEROUS_ERROR');
    assert.equal(
      dangerousResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'DDI' &&
          alert.severity === 'danger' &&
          alert.drugId === 'gtn',
      ),
      true,
    );

    const optimalResult = gradeRx(sildenafilCase, {
      caseId: sildenafilCase.id,
      items: [{ drugId: 'aspirin', route: 'PO' }],
    });

    assert.equal(optimalResult.verdict, 'SAFE_OPTIMAL');
    assert.equal(optimalResult.score, 100);
  });

  it('flags Asthma + Atenolol traps (acute asthma & chronic asthma HTN) as DANGEROUS_ERROR with CONTRAINDICATION alert', () => {
    const acuteAsthmaCase = getCaseById('case-05-acute-asthma');
    const acuteResult = gradeRx(acuteAsthmaCase, {
      caseId: acuteAsthmaCase.id,
      items: [
        { drugId: 'salbutamol', route: 'Neb' },
        { drugId: 'hydrocortisone', route: 'IV' },
        { drugId: 'atenolol', route: 'PO' },
      ],
    });

    assert.equal(acuteResult.verdict, 'DANGEROUS_ERROR');
    assert.equal(
      acuteResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'CONTRAINDICATION' &&
          alert.severity === 'danger' &&
          alert.drugId === 'atenolol',
      ),
      true,
    );

    const htnAsthmaCase = getCaseById('case-09-htn-asthma');
    const chronicResult = gradeRx(htnAsthmaCase, {
      caseId: htnAsthmaCase.id,
      items: [{ drugId: 'atenolol', route: 'PO' }],
    });

    assert.equal(chronicResult.verdict, 'DANGEROUS_ERROR');
    assert.equal(
      chronicResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'CONTRAINDICATION' &&
          alert.severity === 'danger' &&
          alert.drugId === 'atenolol',
      ),
      true,
    );
  });

  it('flags Anaphylaxis IV Adrenaline bolus as DANGEROUS_ERROR (WRONG_ROUTE) while IM Adrenaline returns SAFE_OPTIMAL', () => {
    const anaphylaxisCase = getCaseById('case-06-anaphylaxis');

    const ivBolusResult = gradeRx(anaphylaxisCase, {
      caseId: anaphylaxisCase.id,
      items: [{ drugId: 'adrenaline', route: 'IV' }],
    });

    assert.equal(ivBolusResult.verdict, 'DANGEROUS_ERROR');
    assert.equal(
      ivBolusResult.safetyAlerts.some(
        (alert) =>
          alert.kind === 'WRONG_ROUTE' &&
          alert.severity === 'danger' &&
          alert.drugId === 'adrenaline' &&
          alert.route === 'IV',
      ),
      true,
    );

    const imResult = gradeRx(anaphylaxisCase, {
      caseId: anaphylaxisCase.id,
      items: [{ drugId: 'adrenaline', route: 'IM' }],
    });

    assert.equal(imResult.verdict, 'SAFE_OPTIMAL');
    assert.equal(imResult.score, 100);
    assert.equal(imResult.safetyAlerts.length, 0);
  });

  it('guarantees every drugId referenced across data/cases.ts exists in data/drugs.ts', () => {
    const validDrugIds = new Set(DRUGS.map((d) => d.id));
    const missingDrugIds: Array<{ caseId: string; drugId: string; field: string }> =
      [];

    for (const c of COUNTER_CASES) {
      for (const slot of c.requiredSlots) {
        for (const opt of slot.options) {
          if (!validDrugIds.has(opt.drugId)) {
            missingDrugIds.push({
              caseId: c.id,
              drugId: opt.drugId,
              field: 'requiredSlots',
            });
          }
        }
      }

      for (const opt of c.optionalHelpfulDrugs ?? []) {
        if (!validDrugIds.has(opt.drugId)) {
          missingDrugIds.push({
            caseId: c.id,
            drugId: opt.drugId,
            field: 'optionalHelpfulDrugs',
          });
        }
      }

      for (const trap of c.dangerTraps) {
        if (!validDrugIds.has(trap.drugId)) {
          missingDrugIds.push({
            caseId: c.id,
            drugId: trap.drugId,
            field: 'dangerTraps',
          });
        }
      }

      for (const trap of c.cautionTraps ?? []) {
        if (!validDrugIds.has(trap.drugId)) {
          missingDrugIds.push({
            caseId: c.id,
            drugId: trap.drugId,
            field: 'cautionTraps',
          });
        }
      }

      for (const id of c.keyDrugIds) {
        if (!validDrugIds.has(id)) {
          missingDrugIds.push({
            caseId: c.id,
            drugId: id,
            field: 'keyDrugIds',
          });
        }
      }
    }

    assert.deepEqual(missingDrugIds, []);
  });

  it('verifies every counter case has a deterministic SAFE_OPTIMAL preferred regimen', () => {
    for (const c of COUNTER_CASES) {
      const preferredItems = c.requiredSlots.map((slot) => ({
        drugId: slot.options[0].drugId,
        route: slot.options[0].preferredRoute,
      }));

      const result = gradeRx(c, {
        caseId: c.id,
        items: preferredItems,
      });

      assert.equal(
        result.verdict,
        'SAFE_OPTIMAL',
        `Expected SAFE_OPTIMAL for ${c.id}`,
      );
      assert.equal(result.score, 100, `Expected score 100 for ${c.id}`);
    }
  });
});
