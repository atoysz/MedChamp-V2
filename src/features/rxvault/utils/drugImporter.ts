import { DRUG_SYSTEMS } from '../data/drugs';
import type { DrugDDI, DrugEntry, DrugPK, DrugSystem } from '../types';

export interface DrugPackValidationError {
  index: number;
  drugLabel: string;
  issues: string[];
}

export interface DrugPackPreview {
  parseError: string | null;
  totalEntries: number;
  newDrugs: DrugEntry[];
  duplicateNames: string[];
  errors: DrugPackValidationError[];
}

const VALID_SYSTEM_SET = new Set<string>(DRUG_SYSTEMS);

const BLOCK_ALIASES: Record<string, DrugSystem> = {
  antimicrobials: 'Antimicrobials',
  antimicrobial: 'Antimicrobials',
  'infectious disease': 'Antimicrobials',
  id: 'Antimicrobials',
  icd: 'Antimicrobials',
  cns: 'CNS',
  neurology: 'CNS',
  psychiatry: 'CNS',
  cvs: 'CVS',
  cardiovascular: 'CVS',
  cardiology: 'CVS',
  respi: 'Respi',
  respiratory: 'Respi',
  pulmonology: 'Respi',
  git: 'GIT',
  gastrointestinal: 'GIT',
  gastroenterology: 'GIT',
  urs: 'URS',
  urinary: 'URS',
  renal: 'URS',
  'urinary / renal': 'URS',
  'urinary/renal': 'URS',
  msk: 'MSK',
  musculoskeletal: 'MSK',
  rheumatology: 'MSK',
  hnl: 'HNL',
  'h&l': 'HNL',
  haematology: 'HNL',
  hematology: 'HNL',
  immunology: 'HNL',
  oncology: 'HNL',
  'haematology & lymphoreticular': 'HNL',
  endocrine: 'Endocrine',
  endocrinology: 'Endocrine',
  emergency: 'Emergency',
  'emergency medicine': 'Emergency',
  toxicology: 'Emergency',
  resuscitation: 'Emergency',
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function normalizeStringArray(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const cleaned = value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  return cleaned.length > 0 ? cleaned : null;
}

function resolveSystemBlock(value: string): DrugSystem | null {
  const trimmed = value.trim();
  if (VALID_SYSTEM_SET.has(trimmed)) {
    return trimmed as DrugSystem;
  }
  const alias = BLOCK_ALIASES[trimmed.toLowerCase()];
  return alias ?? null;
}

function normalizeSystems(
  rawBlock: unknown,
  rawSystems: unknown,
): { systems: DrugSystem[]; blockLabel: string } | null {
  const candidates: string[] = [];

  if (isNonEmptyString(rawBlock)) {
    candidates.push(rawBlock.trim());
  } else if (Array.isArray(rawBlock)) {
    for (const item of rawBlock) {
      if (isNonEmptyString(item)) candidates.push(item.trim());
    }
  }

  if (Array.isArray(rawSystems)) {
    for (const item of rawSystems) {
      if (isNonEmptyString(item)) candidates.push(item.trim());
    }
  } else if (isNonEmptyString(rawSystems)) {
    candidates.push(rawSystems.trim());
  }

  if (candidates.length === 0) return null;

  const resolved: DrugSystem[] = [];
  for (const candidate of candidates) {
    const mapped = resolveSystemBlock(candidate);
    if (!mapped) {
      return null;
    }
    if (!resolved.includes(mapped)) {
      resolved.push(mapped);
    }
  }

  return resolved.length > 0
    ? { systems: resolved, blockLabel: resolved[0] }
    : null;
}

function normalizePK(raw: unknown): { pk: DrugPK | null; issues: string[] } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      pk: null,
      issues: [
        '"pk" must be an object with absorption, distribution, metabolism, elimination, and cypNotes.',
      ],
    };
  }

  const obj = raw as Record<string, unknown>;
  const issues: string[] = [];
  const absorption = isNonEmptyString(obj.absorption)
    ? obj.absorption.trim()
    : '';
  const distribution = isNonEmptyString(obj.distribution)
    ? obj.distribution.trim()
    : '';
  const metabolism = isNonEmptyString(obj.metabolism)
    ? obj.metabolism.trim()
    : '';
  const eliminationRaw = obj.elimination ?? obj.excretion;
  const elimination = isNonEmptyString(eliminationRaw)
    ? eliminationRaw.trim()
    : '';
  const cypNotes = isNonEmptyString(obj.cypNotes) ? obj.cypNotes.trim() : '';

  if (!absorption) issues.push('"pk.absorption" is required.');
  if (!distribution) issues.push('"pk.distribution" is required.');
  if (!metabolism) issues.push('"pk.metabolism" is required.');
  if (!elimination) issues.push('"pk.elimination" is required.');
  if (!cypNotes) issues.push('"pk.cypNotes" is required.');

  if (issues.length > 0) {
    return { pk: null, issues };
  }

  const pk: DrugPK = {
    absorption,
    distribution,
    metabolism,
    elimination,
    cypNotes,
    ...(isNonEmptyString(obj.halfLife) ? { halfLife: obj.halfLife.trim() } : {}),
  };

  return { pk, issues: [] };
}

function normalizeADRs(
  raw: unknown,
): { adrs: DrugEntry['adrs'] | null; issues: string[] } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      adrs: null,
      issues: ['"adrs" must be an object with "common" and "redFlag" string arrays.'],
    };
  }

  const obj = raw as Record<string, unknown>;
  const common = normalizeStringArray(obj.common);
  const redFlag = normalizeStringArray(obj.redFlag);
  const issues: string[] = [];

  if (!common) issues.push('"adrs.common" must be a non-empty array of strings.');
  if (!redFlag) issues.push('"adrs.redFlag" must be a non-empty array of strings.');

  if (!common || !redFlag) {
    return { adrs: null, issues };
  }

  return { adrs: { common, redFlag }, issues: [] };
}

function isValidSeverity(value: unknown): value is DrugDDI['severity'] {
  return value === 'major' || value === 'moderate' || value === 'minor';
}

function normalizeDDIs(
  raw: unknown,
): { ddis: DrugDDI[] | null; issues: string[] } {
  if (!Array.isArray(raw) || raw.length === 0) {
    return {
      ddis: null,
      issues: ['"ddis" must be a non-empty array of interaction objects.'],
    };
  }

  const ddis: DrugDDI[] = [];
  const issues: string[] = [];

  raw.forEach((entry, i) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      issues.push(`"ddis[${i}]" must be an object.`);
      return;
    }
    const obj = entry as Record<string, unknown>;
    const interactingDrug = isNonEmptyString(obj.interactingDrug)
      ? obj.interactingDrug.trim()
      : '';
    const severity = obj.severity;
    const mechanism = isNonEmptyString(obj.mechanism) ? obj.mechanism.trim() : '';
    const management = isNonEmptyString(obj.management)
      ? obj.management.trim()
      : '';

    if (!interactingDrug) {
      issues.push(`"ddis[${i}].interactingDrug" is required.`);
    }
    if (!isValidSeverity(severity)) {
      issues.push(
        `"ddis[${i}].severity" must be "major", "moderate", or "minor".`,
      );
    }
    if (!mechanism) {
      issues.push(`"ddis[${i}].mechanism" is required.`);
    }
    if (!management) {
      issues.push(`"ddis[${i}].management" is required.`);
    }

    if (
      interactingDrug &&
      isValidSeverity(severity) &&
      mechanism &&
      management
    ) {
      ddis.push({
        interactingDrug,
        severity,
        mechanism,
        management,
      });
    }
  });

  if (issues.length > 0) {
    return { ddis: null, issues };
  }

  return { ddis, issues: [] };
}

function slugifyDrugId(genericName: string): string {
  const slug = genericName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || `drug-${Date.now()}`;
}

function normalizeAntidote(rawAntidotes: unknown, rawLegacy: unknown): string | null {
  const candidate = rawAntidotes ?? rawLegacy;
  if (isNonEmptyString(candidate)) {
    return candidate.trim();
  }
  const arr = normalizeStringArray(candidate);
  if (arr) {
    return arr.join('; ');
  }
  return null;
}

function deriveSummary(
  rawSummary: unknown,
  drugClass: string,
  indications: string[],
  examPearl: string,
): string {
  if (isNonEmptyString(rawSummary)) {
    return rawSummary.trim();
  }
  const firstSentence = examPearl.split(/(?<=[.!?])\s+/)[0]?.trim();
  if (firstSentence && firstSentence.length <= 150) {
    return firstSentence;
  }
  return `${drugClass} — ${indications[0]}.`;
}

/**
 * Validates and previews an incoming JSON drug pack against RxVault's drug schema
 * (supporting both UiTM curriculum pack keys: genericName, drugClass, block, isPrototype,
 * moa, pk, indications, adrs, contraindications, ddis, antidotes, examPearl
 * and native DrugEntry keys).
 */
export function validateDrugPackJson(
  rawJson: string,
  existingDrugs: readonly DrugEntry[],
): DrugPackPreview {
  const trimmed = rawJson.trim();
  if (!trimmed) {
    return {
      parseError: 'Paste JSON or choose a .json drug pack file to preview.',
      totalEntries: 0,
      newDrugs: [],
      duplicateNames: [],
      errors: [],
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Invalid JSON syntax';
    return {
      parseError: `Invalid JSON: ${reason}`,
      totalEntries: 0,
      newDrugs: [],
      duplicateNames: [],
      errors: [],
    };
  }

  let entries: unknown[];
  if (Array.isArray(parsed)) {
    entries = parsed;
  } else if (
    parsed &&
    typeof parsed === 'object' &&
    Array.isArray((parsed as Record<string, unknown>).drugs)
  ) {
    entries = (parsed as { drugs: unknown[] }).drugs;
  } else {
    return {
      parseError:
        'Expected a JSON array of drugs `[...]` or an object containing a `"drugs": [...]` array.',
      totalEntries: 0,
      newDrugs: [],
      duplicateNames: [],
      errors: [],
    };
  }

  if (entries.length === 0) {
    return {
      parseError: 'The drug pack contains 0 entries.',
      totalEntries: 0,
      newDrugs: [],
      duplicateNames: [],
      errors: [],
    };
  }

  const seenIds = new Set(existingDrugs.map((d) => d.id.toLowerCase()));
  const seenNames = new Set(
    existingDrugs.map((d) => d.genericName.trim().toLowerCase()),
  );

  const newDrugs: DrugEntry[] = [];
  const duplicateNames: string[] = [];
  const errors: DrugPackValidationError[] = [];

  entries.forEach((rawItem, idx) => {
    if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) {
      errors.push({
        index: idx + 1,
        drugLabel: `Item #${idx + 1}`,
        issues: ['Entry must be a JSON object.'],
      });
      return;
    }

    const obj = rawItem as Record<string, unknown>;
    const issues: string[] = [];

    const genericName = isNonEmptyString(obj.genericName)
      ? obj.genericName.trim()
      : '';
    const drugLabel = genericName || `Item #${idx + 1}`;
    if (!genericName) {
      issues.push('"genericName" is required.');
    }

    const rawClass = obj.drugClass ?? obj.class;
    const drugClass = isNonEmptyString(rawClass) ? rawClass.trim() : '';
    if (!drugClass) {
      issues.push('"drugClass" (or "class") is required.');
    }

    const systemResult = normalizeSystems(obj.block, obj.systems);
    if (!systemResult) {
      issues.push(
        `"block" (or "systems") must match one of: ${DRUG_SYSTEMS.join(', ')}.`,
      );
    }

    let isPrototype: boolean | undefined;
    if (obj.isPrototype !== undefined) {
      if (typeof obj.isPrototype !== 'boolean') {
        issues.push('"isPrototype" must be a boolean (true or false).');
      } else {
        isPrototype = obj.isPrototype;
      }
    }

    const rawMoa = obj.moa ?? obj.moaPD;
    const moaPD = isNonEmptyString(rawMoa) ? rawMoa.trim() : '';
    if (!moaPD) {
      issues.push('"moa" (or "moaPD") is required.');
    }

    const pkCheck = normalizePK(obj.pk);
    issues.push(...pkCheck.issues);

    const indications = normalizeStringArray(obj.indications);
    if (!indications) {
      issues.push('"indications" must be a non-empty array of strings.');
    }

    const adrCheck = normalizeADRs(obj.adrs);
    issues.push(...adrCheck.issues);

    const contraindications = normalizeStringArray(obj.contraindications);
    if (!contraindications) {
      issues.push('"contraindications" must be a non-empty array of strings.');
    }

    const ddiCheck = normalizeDDIs(obj.ddis);
    issues.push(...ddiCheck.issues);

    const antidoteOrMonitoring = normalizeAntidote(
      obj.antidotes,
      obj.antidoteOrMonitoring,
    );
    if (!antidoteOrMonitoring) {
      issues.push('"antidotes" (or "antidoteOrMonitoring") is required.');
    }

    const examPearl = isNonEmptyString(obj.examPearl)
      ? obj.examPearl.trim()
      : '';
    if (!examPearl) {
      issues.push('"examPearl" is required.');
    }

    if (issues.length > 0) {
      errors.push({ index: idx + 1, drugLabel, issues });
      return;
    }

    const id = isNonEmptyString(obj.id)
      ? slugifyDrugId(obj.id)
      : slugifyDrugId(genericName);
    const normalizedName = genericName.toLowerCase();

    if (seenIds.has(id) || seenNames.has(normalizedName)) {
      duplicateNames.push(genericName);
      return;
    }

    seenIds.add(id);
    seenNames.add(normalizedName);

    const brandExamples = normalizeStringArray(obj.brandExamples) ?? undefined;
    const highYieldTags = normalizeStringArray(obj.highYieldTags) ?? undefined;

    newDrugs.push({
      id,
      genericName,
      ...(brandExamples ? { brandExamples } : {}),
      class: drugClass,
      systems: systemResult!.systems,
      block: systemResult!.blockLabel,
      ...(isPrototype !== undefined ? { isPrototype } : {}),
      isCustomImported: true,
      summary: deriveSummary(obj.summary, drugClass, indications!, examPearl),
      moaPD,
      pk: pkCheck.pk!,
      indications: indications!,
      adrs: adrCheck.adrs!,
      ddis: ddiCheck.ddis!,
      contraindications: contraindications!,
      antidoteOrMonitoring: antidoteOrMonitoring!,
      examPearl,
      ...(highYieldTags ? { highYieldTags } : {}),
    });
  });

  return {
    parseError: null,
    totalEntries: entries.length,
    newDrugs,
    duplicateNames,
    errors,
  };
}

/**
 * Generates a downloadable UiTM MBBS curriculum-ready sample JSON pack
 * demonstrating every schema field cleanly with 2 prototype drugs not in the built-in seed.
 */
export function createSampleDrugPackJson(): string {
  const samplePack = {
    packName: 'UiTM MBBS Pharmacology Sample Pack',
    schemaVersion: 1,
    allowedBlocks: DRUG_SYSTEMS,
    drugs: [
      {
        genericName: 'Furosemide',
        brandExamples: ['Lasix'],
        drugClass: 'Loop Diuretic',
        block: 'CVS',
        isPrototype: true,
        summary:
          'High-ceiling NKCC2 inhibitor for acute pulmonary edema and fluid overload; watch hypokalemia and ototoxicity.',
        moa: 'Inhibits the Na+-K+-2Cl- (NKCC2) cotransporter in the thick ascending limb of the Loop of Henle, abolishing the corticomedullary osmotic gradient and driving potent natriuresis and diuresis (plus rapid prostaglandin-mediated venodilation IV).',
        pk: {
          absorption:
            'Variable oral bioavailability (~50%, erratic in gut-wall edema); rapid IV onset within 5 minutes.',
          distribution: '>95% bound to plasma albumin; requires tubular secretion via OAT transporters to reach site of action.',
          metabolism: 'Minimal hepatic glucuronidation.',
          elimination: 'Primarily renal excretion (active proximal tubular secretion).',
          cypNotes: 'No significant CYP450 interactions.',
          halfLife: '1–2 hours (prolonged in renal/heart failure)',
        },
        indications: [
          'Acute cardiogenic pulmonary edema (IV bolus)',
          'Chronic fluid overload in heart failure, cirrhosis, and nephrotic syndrome',
          'Acute severe hypercalcemia (with IV 0.9% saline hydration)',
        ],
        adrs: {
          common: [
            'Hypokalemia, hyponatremia, and hypomagnesemia',
            'Volume depletion, orthostatic hypotension, and prerenal azotemia',
            'Hyperuricemia (can precipitate acute gout) and mild hyperglycemia',
          ],
          redFlag: [
            'Ototoxicity (tinnitus, reversible or irreversible deafness — especially rapid high-dose IV infusion or with gentamicin)',
            'Severe hypokalemia precipitating ventricular arrhythmias or digoxin toxicity',
            'Severe acute kidney injury from over-diuresis',
          ],
        },
        contraindications: [
          'Anuria unresponsive to a trial dose or severe hypovolemia',
          'Severe uncorrected hypokalemia or hyponatremia',
          'Pre-comatose hepatic encephalopathy (precipitated by hypokalemic alkalosis)',
        ],
        ddis: [
          {
            interactingDrug: 'Gentamicin (Aminoglycosides)',
            severity: 'major',
            mechanism: 'Synergistic cochlear hair-cell damage and additive nephrotoxicity.',
            management: 'Avoid concurrent high-dose IV use; infuse furosemide slowly (≤4 mg/min) and monitor renal/hearing status.',
          },
          {
            interactingDrug: 'Digoxin',
            severity: 'major',
            mechanism: 'Loop-diuretic-induced hypokalemia sensitizes Na+/K+-ATPase to digoxin toxicity.',
            management: 'Monitor serum K+ closely and replace potassium proactively.',
          },
          {
            interactingDrug: 'NSAIDs + ACEi ("Triple Whammy")',
            severity: 'major',
            mechanism: 'NSAIDs blunt prostaglandin-mediated diuresis and synergistically trigger AKI with ACEi + diuretics.',
            management: 'Avoid NSAIDs and monitor Renal Profile.',
          },
        ],
        antidotes:
          'Monitor daily Renal Profile (Na+, K+, Cr/eGFR), strict I/O chart, daily body weight, and BP. Replace K+ and Mg2+ promptly.',
        examPearl:
          'Loop diuretics "Lose Calcium" (unlike thiazides which retain Ca2+!). Classic high-yield traps: ototoxicity with rapid IV push or Gentamicin, gout flare, and hypokalemia triggering Digoxin toxicity.',
      },
      {
        genericName: 'Morphine',
        brandExamples: ['MST Continus', 'Oramorph'],
        drugClass: 'Strong Opioid Analgesic (μ-Agonist)',
        block: 'CNS',
        isPrototype: true,
        summary:
          'Prototype μ-opioid agonist for severe acute pain, MI, and acute pulmonary edema; active M6G accumulates in renal failure.',
        moa: 'Full agonist at Gi-coupled μ-opioid receptors in the CNS and dorsal horn of the spinal cord: inhibits presynaptic Ca2+ influx (↓Substance P/glutamate) and opens postsynaptic K+ channels (hyperpolarization), blocking ascending pain transmission.',
        pk: {
          absorption:
            'High hepatic first-pass metabolism (~30% oral bioavailability); IV onset 5–10 min, peak 20 min.',
          distribution: 'Crosses blood-brain barrier and placenta; ~35% plasma protein bound.',
          metabolism:
            'Hepatic UGT2B7 glucuronidation to Morphine-3-glucuronide (neuroexcitatory) and ACTIVE Morphine-6-glucuronide (M6G — potent analgesic & respiratory depressant).',
          elimination:
            'Renal excretion of glucuronide metabolites — M6G accumulates dangerously in CKD/AKI!',
          cypNotes: 'Primarily Phase II glucuronidation (UGT2B7), minimal CYP450 dependence.',
          halfLife: '2–4 hours (M6G markedly prolonged in renal impairment)',
        },
        indications: [
          'Severe acute pain (trauma, postoperative, acute myocardial infarction)',
          'Severe cancer pain and palliative dyspnea',
          'Acute cardiogenic pulmonary edema (relieves anxiety and reduces preload — cautious use)',
        ],
        adrs: {
          common: [
            'Constipation (no tolerance develops — ALWAYS co-prescribe a laxative!)',
            'Nausea/vomiting (CTZ stimulation), sedation, and pinpoint pupils (miosis)',
            'Pruritus (direct mast-cell histamine release — not IgE allergy)',
          ],
          redFlag: [
            'Dose-dependent medullary respiratory depression and apnea (especially with benzodiazepines/alcohol or in CKD)',
            'Hypotension and bradycardia',
            'Physical dependence, tolerance, and opioid withdrawal syndrome',
          ],
        },
        contraindications: [
          'Acute respiratory depression or severe uncontrolled asthma/COPD exacerbation',
          'Severe renal impairment (eGFR < 30 mL/min — prefer Fentanyl/Oxycodone with caution due to M6G accumulation)',
          'Raised intracranial pressure / acute head injury (CO2 retention worsens cerebral vasodilation)',
        ],
        ddis: [
          {
            interactingDrug: 'Benzodiazepines (Diazepam, Lorazepam) / Alcohol',
            severity: 'major',
            mechanism: 'Synergistic CNS and respiratory center depression.',
            management: 'Avoid co-prescribing whenever possible; monitor RR, SpO2, and sedation score continuously.',
          },
          {
            interactingDrug: 'MAOIs (e.g., Moclobemide, Selegiline)',
            severity: 'major',
            mechanism: 'Risk of severe CNS depression or serotonergic/excitatory reaction.',
            management: 'Avoid within 14 days of irreversible MAOIs.',
          },
        ],
        antidotes:
          'Antidote: IV Naloxone (titrated small boluses to restore RR ≥ 12/min — observe ≥ 4–6 h for re-narcotization). Monitor RR, SpO2, GCS, pain score, and renal function.',
        examPearl:
          'Tolerance develops to analgesia, euphoria, and respiratory depression — NEVER to constipation or miosis! Always co-prescribe a stimulant laxative (e.g., Senna), and avoid morphine in severe CKD because active M6G accumulates and causes delayed respiratory arrest.',
      },
    ],
  };

  return JSON.stringify(samplePack, null, 2);
}
