import { DRUGS } from '../data/drugs';
import type {
  CounterCase,
  DrugEntry,
  FeedbackPoint,
  GradeResult,
  GradeVerdict,
  RxRoute,
  SafetyAlert,
  SelectedRx,
} from '../types';

const DEFAULT_DRUG_MAP = new Map(DRUGS.map((d) => [d.id, d]));

const EMERGENCY_PARENTERAL_ROUTES: ReadonlySet<RxRoute> = new Set([
  'IV',
  'IM',
  'Neb',
]);

/**
 * Deterministic pharmacology rubric grader for RxVault Pharmacy Counter cases.
 * Evaluates drug selection, administration routes, allergies, DDIs, pregnancy/pediatric
 * safety, and contraindications with zero randomness or external API calls.
 */
export function gradeRx(
  caseData: CounterCase,
  selectedRx: SelectedRx,
  formularyDrugs?: readonly DrugEntry[],
): GradeResult {
  const drugMap = formularyDrugs
    ? new Map(formularyDrugs.map((d) => [d.id, d]))
    : DEFAULT_DRUG_MAP;
  const getDrugName = (drugId: string): string =>
    drugMap.get(drugId)?.genericName ?? drugId;
  const items = selectedRx.items;
  const safetyAlerts: SafetyAlert[] = [];
  const feedbackPoints: FeedbackPoint[] = [];
  const matchedDrugIds: string[] = [];
  const missedRequiredLabels: string[] = [];

  // Deduplicate exact (drugId, route) pairs so repeated clicks don't double-penalize
  const uniqueItems = items.filter(
    (item, idx, arr) =>
      arr.findIndex(
        (other) => other.drugId === item.drugId && other.route === item.route,
      ) === idx,
  );

  // Track which selected items were accounted for by rules
  const accountedItemKeys = new Set<string>();
  const itemKey = (drugId: string, route: RxRoute) => `${drugId}::${route}`;

  let hasDangerousError = false;
  let hasCautionOrWarning = false;
  let penaltyPoints = 0;

  // 1. Check explicit DANGER traps (Allergy, DDI, Contraindication, Pregnancy, Pediatric, Wrong Route)
  for (const item of uniqueItems) {
    for (const trap of caseData.dangerTraps) {
      const routeMatches = !trap.routes || trap.routes.includes(item.route);
      if (trap.drugId === item.drugId && routeMatches) {
        hasDangerousError = true;
        accountedItemKeys.add(itemKey(item.drugId, item.route));
        safetyAlerts.push({
          kind: trap.kind,
          severity: 'danger',
          drugId: item.drugId,
          route: item.route,
          title: trap.title,
          message: trap.message,
        });
      }
    }
  }

  // 2. Check explicit CAUTION traps (Suboptimal DDI / spectrum / non-first-line traps)
  for (const item of uniqueItems) {
    for (const trap of caseData.cautionTraps ?? []) {
      const routeMatches = !trap.routes || trap.routes.includes(item.route);
      if (
        trap.drugId === item.drugId &&
        routeMatches &&
        !accountedItemKeys.has(itemKey(item.drugId, item.route))
      ) {
        hasCautionOrWarning = true;
        penaltyPoints += trap.penalty ?? 20;
        accountedItemKeys.add(itemKey(item.drugId, item.route));
        safetyAlerts.push({
          kind: trap.kind,
          severity: 'warning',
          drugId: item.drugId,
          route: item.route,
          title: trap.title,
          message: trap.message,
        });
      }
    }
  }

  // 3. Evaluate REQUIRED clinical slots
  const totalWeight = caseData.requiredSlots.reduce(
    (sum, slot) => sum + slot.weight,
    0,
  );
  let earnedWeight = 0;

  for (const slot of caseData.requiredSlots) {
    // Look for an exact valid drug + valid route match first
    const validMatch = uniqueItems.find((item) =>
      slot.options.some(
        (opt) =>
          opt.drugId === item.drugId && opt.validRoutes.includes(item.route),
      ),
    );

    if (validMatch) {
      const matchedOpt = slot.options.find(
        (opt) => opt.drugId === validMatch.drugId,
      )!;
      earnedWeight += slot.weight;
      matchedDrugIds.push(validMatch.drugId);
      accountedItemKeys.add(itemKey(validMatch.drugId, validMatch.route));

      if (validMatch.route === matchedOpt.preferredRoute) {
        feedbackPoints.push({
          type: 'correct',
          text: slot.matchedFeedback,
        });
      } else {
        // Acceptable alternative route (e.g. PR Diazepam in seizure or IM Naloxone)
        feedbackPoints.push({
          type: 'correct',
          text: `${slot.matchedFeedback} (${validMatch.route} is an acceptable alternative; ${matchedOpt.preferredRoute} is preferred when IV access is ready.)`,
        });
      }
      continue;
    }

    // Check if student selected the right drug on an INVALID route (not already caught by a trap)
    const wrongRouteMatch = uniqueItems.find((item) =>
      slot.options.some((opt) => opt.drugId === item.drugId),
    );

    if (wrongRouteMatch) {
      const matchedOpt = slot.options.find(
        (opt) => opt.drugId === wrongRouteMatch.drugId,
      )!;
      const key = itemKey(wrongRouteMatch.drugId, wrongRouteMatch.route);

      if (!accountedItemKeys.has(key)) {
        const isCriticalRouteMistake =
          EMERGENCY_PARENTERAL_ROUTES.has(matchedOpt.preferredRoute) &&
          (wrongRouteMatch.route === 'PO' || wrongRouteMatch.route === 'SL');

        if (isCriticalRouteMistake) {
          hasDangerousError = true;
        } else {
          hasCautionOrWarning = true;
          penaltyPoints += 25;
        }

        accountedItemKeys.add(key);
        safetyAlerts.push({
          kind: 'WRONG_ROUTE',
          severity: isCriticalRouteMistake ? 'danger' : 'warning',
          drugId: wrongRouteMatch.drugId,
          route: wrongRouteMatch.route,
          title: `Wrong Route for ${getDrugName(wrongRouteMatch.drugId)} (${wrongRouteMatch.route})`,
          message: `You chose the right drug (${getDrugName(wrongRouteMatch.drugId)}), but ${wrongRouteMatch.route} is inappropriate here. Use ${matchedOpt.validRoutes.join(' or ')} instead.`,
        });
      }

      // Partial credit only if not a dangerous error
      earnedWeight += slot.weight * 0.4;
      missedRequiredLabels.push(slot.label);
      feedbackPoints.push({
        type: 'missed',
        text: `Correct drug (${getDrugName(wrongRouteMatch.drugId)}), wrong route (${wrongRouteMatch.route}) — expected ${matchedOpt.validRoutes.join(' / ')}.`,
      });
    } else {
      missedRequiredLabels.push(slot.label);
      feedbackPoints.push({
        type: 'missed',
        text: slot.missingFeedback,
      });
    }
  }

  // 4. Evaluate OPTIONAL HELPFUL adjuncts
  for (const item of uniqueItems) {
    const key = itemKey(item.drugId, item.route);
    if (accountedItemKeys.has(key)) continue;

    const optionalMatch = (caseData.optionalHelpfulDrugs ?? []).find(
      (opt) =>
        opt.drugId === item.drugId &&
        (!opt.validRoutes || opt.validRoutes.includes(item.route)),
    );

    if (optionalMatch) {
      accountedItemKeys.add(key);
      matchedDrugIds.push(item.drugId);
      feedbackPoints.push({
        type: 'correct',
        text: optionalMatch.praise,
      });
    }
  }

  // 5. Flag any remaining extraneous / unnecessary drugs (polypharmacy)
  for (const item of uniqueItems) {
    const key = itemKey(item.drugId, item.route);
    if (accountedItemKeys.has(key)) continue;

    hasCautionOrWarning = true;
    penaltyPoints += 15;
    feedbackPoints.push({
      type: 'warning',
      text: `Unnecessary pick: ${getDrugName(item.drugId)} (${item.route}) is not indicated for this clinical scenario.`,
    });
  }

  // 6. Always append the core clinical rationale explaining why the first-line regimen wins
  feedbackPoints.push({
    type: 'rationale',
    text: caseData.rubricExplanation,
  });

  // 7. Compute deterministic score (0–100) and verdict
  const baseScore =
    totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

  let verdict: GradeVerdict;
  let finalScore: number;

  if (hasDangerousError) {
    verdict = 'DANGEROUS_ERROR';
    // Cap score at 25 max whenever a dangerous patient-safety trap is triggered
    finalScore = Math.max(0, Math.min(25, Math.round(baseScore * 0.25)));
  } else if (
    missedRequiredLabels.length === 0 &&
    !hasCautionOrWarning &&
    uniqueItems.length > 0
  ) {
    verdict = 'SAFE_OPTIMAL';
    finalScore = Math.max(90, Math.min(100, baseScore));
  } else {
    verdict = 'SUBOPTIMAL';
    finalScore = Math.max(0, Math.min(85, baseScore - penaltyPoints));
  }

  // 8. Build clickable drug IDs for review (selected drugs + curated key case drugs)
  const reviewedDrugSet = new Set<string>();
  for (const id of caseData.keyDrugIds) {
    if (drugMap.has(id)) reviewedDrugSet.add(id);
  }
  for (const item of uniqueItems) {
    if (drugMap.has(item.drugId)) reviewedDrugSet.add(item.drugId);
  }

  return {
    caseId: caseData.id,
    verdict,
    score: finalScore,
    safetyAlerts,
    feedbackPoints,
    matchedDrugIds: Array.from(new Set(matchedDrugIds)),
    missedRequiredLabels,
    reviewedDrugIds: Array.from(reviewedDrugSet),
    gradedAt: new Date().toISOString(),
  };
}
