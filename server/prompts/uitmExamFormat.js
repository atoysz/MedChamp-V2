/**
 * UiTM MBBS Pre-Clinical & Clinical Exam Style Guide, Sanitized Few-Shot Examples,
 * Prompt Builders, and Strict Server-Side Format Validators.
 *
 * Educational MBBS revision only — never clinical diagnosis or patient medical advice.
 */

export const UITM_EXAM_STYLE_RULES = `=== UiTM MBBS EXAM STYLE RULES (STRICT FORMAT LOCK) ===
• MTF (Multiple True/False — Strictly 5 statements A–E):
  - Stems must be concise ("Regarding [topic]:", "[Drug/Structure]:", or "The following [X] and their [Y] are correctly matched:").
  - Strictly 5 statements labeled A, B, C, D, and E (NEVER 4 or 6).
  - Statements A–E must be short, single-sentence factual claims with realistic medical traps (swapping direction, receptor subtype, acute vs chronic, left vs right, UMN vs LMN, general vs special sensation).
  - Every statement must have a boolean "answer" (true/false) and a concise 1-line "rationale". Every FALSE statement MUST specify the exact "trapWord" substring from the statement text so the UI highlights the trap.
• SBAQ / BAQ (Single Best Answer — Strictly 4 options A–D):
  - Stems must be 2–4 sentence clinical vignettes ending with a capitalized superlative lead-in ("The MOST likely...", "The BEST...", "The MAIN...") and strictly 4 homogeneous options labeled A, B, C, and D (NEVER 5 options).
  - Exactly ONE option has "isCorrect": true; all 4 options A–D must include a per-option rationale ("why"), accompanied by a crisp 1-line "clinicalPearl".
• SEQ / SAQ / PBQ (Structured Essay / Short Answer / Problem-Based Question):
  - Must contain lettered sub-parts (a), b), c)...) with explicit mark brackets e.g. "(1 M — 0.5 M each)", "(2 M)", "(3 M — 1 M each)", "(4 M)" and UiTM command verbs ("State TWO (2)...", "List...", "Briefly describe...", "Explain the pathogenesis/MOA...").
  - PBQs may use Malaysian patient names (Mr. Ali, Puan Aminah, Mr. Tan, Mr. Subra, Mr. Ahmad) and lab values with reference ranges.
  - Must include a granular mark-by-mark "rubricPoints" array where EVERY point carries strictly 0.5 or 1 mark ("marks": 0.5 or 1) and 1–2 primary acceptable medical "keywords" / synonyms, summing exactly to "totalMarks".
• OSPE (Objective Structured Practical Examination — Strictly 10-Mark Station):
  - Strictly 3-step UiTM 10-mark station pattern across Q1, Q2, and Q3 totaling 10 marks:
    1. Q1 ("step": "identification"): Identify labelled structures, organ, histology slide, culture plate, or radiographic/lab finding.
    2. Q2 ("step": "applied_anatomy" or "microscopic_features"): State/describe anatomical constrictions/relations, histological layers/cells, or physiological mechanism.
    3. Q3 ("step": "clinical_correlation"): State clinical condition, sign, procedure, or functional significance.
  - Q1 + Q2 + Q3 marks MUST sum strictly to 10 ("totalMarks": 10), and each sub-question must include a granular mark-by-mark "rubricPoints" array (0.5, 1, or 2 marks per atomic point with acceptable medical "keywords") summing to that sub-question's marks.
• Compliance:
  - Strictly educational MBBS exam revision only; never output clinical diagnosis for real patients, patient management advice, or personal medical advice.`;

export const UITM_FEW_SHOT_EXAMPLES = `=== SANITIZED UiTM MBBS FEW-SHOT EXAMPLES ===

EXAMPLE 1 — MTF (Strictly 5 statements A–E):
Stem: "Regarding the facial nerve (CN VII):"
A. It exits the skull through the stylomastoid foramen. [TRUE — Motor fibres exit via stylomastoid foramen to supply muscles of facial expression.]
B. It supplies general sensation to the anterior two-thirds of the tongue. [FALSE — Trap: 'general sensation' vs 'special sensation (taste)'. Lingual nerve (CN V3) supplies general sensation; chorda tympani (CN VII) supplies taste.]
C. Upper motor neuron lesion spares the muscles of the forehead. [TRUE — Upper face receives bilateral cortical innervation.]
D. It innervates the masseter muscle. [FALSE — Trap: 'masseter' is supplied by mandibular nerve (CN V3), not CN VII.]
E. Hyperacusis occurs due to paralysis of the stapedius muscle. [TRUE — Nerve to stapedius is a branch of CN VII; paralysis removes sound dampening.]

EXAMPLE 2 — SBAQ / BAQ (Strictly 4 choices A–D):
Stem: "A 62-year-old man with poorly controlled hypertension suddenly developed right-sided hemiparesis affecting his face and upper limb more than his lower limb, accompanied by expressive aphasia. CT brain showed an acute ischaemic infarct. The MOST likely artery occluded in this patient is:"
A. Left anterior cerebral artery [Wrong — affects contralateral lower limb predominantly.]
B. Left middle cerebral artery [CORRECT — supplies lateral cerebral cortex including face/upper limb motor cortex and Broca's area in dominant left hemisphere.]
C. Left posterior cerebral artery [Wrong — causes contralateral homonymous hemianopia with macular sparing.]
D. Basilar artery [Wrong — causes brainstem signs, cranial nerve palsies, or locked-in syndrome.]
Clinical Pearl: Dominant-hemisphere MCA occlusion classically produces contralateral face/arm weakness plus aphasia.

EXAMPLE 3 — SEQ / PBQ (Mark-by-mark rubric):
Stem: "Mr. Ahmad, a 58-year-old man, was brought to the Emergency Department with sudden severe headache, fever, and neck stiffness. Lumbar puncture showed turbid CSF with neutrophil predominance, low glucose (1.2 mmol/L; ref: 2.5–4.4), and raised protein (1.8 g/L; ref: 0.15–0.45)."
a) State TWO (2) common bacterial causative organisms in an adult of this age. (1 M — 0.5 M each)
• Point 1 (0.5 M): Streptococcus pneumoniae [keywords: streptococcus pneumoniae, pneumococcus]
• Point 2 (0.5 M): Neisseria meningitidis [keywords: neisseria meningitidis, meningococcus] (also accept Listeria monocytogenes in >50 y/o)
b) Briefly describe THREE (3) CSF findings that support acute bacterial meningitis over viral meningitis. (3 M — 1 M each)
• Point 1 (1 M): Neutrophil predominance / polymorphonuclear pleocytosis [keywords: neutrophil, polymorph, PMN]
• Point 2 (1 M): Markedly reduced CSF glucose / hypoglycorrhachia due to bacterial consumption [keywords: low glucose, reduced glucose, hypoglycorrhachia]
• Point 3 (1 M): Markedly elevated CSF protein due to increased blood-brain barrier permeability [keywords: high protein, elevated protein, BBB]

EXAMPLE 4 — OSPE (10-mark station):
Prompt: "Examine the figure provided (histology micrograph of cerebellar cortex) and answer the following questions."
Q1: Identify the organ shown in Figure 1. (2 M) — Rubric: Cerebellum / cerebellar cortex (2 M)
Q2: List THREE (3) histological layers of the cortex from superficial to deep and state ONE (1) characteristic cell in the middle layer. (6 M) — Rubric: Molecular layer (1 M), Purkinje cell layer (1 M), Granular layer (1 M), correct superficial-to-deep order (1 M), Purkinje cell as large flask/pear-shaped neuron with extensive dendritic tree (2 M).
Q3: State ONE (1) clinical sign expected following a unilateral lesion of this organ. (2 M) — Rubric: Ipsilateral intention tremor / dysmetria / past-pointing / dysdiadochokinesia / ataxia / nystagmus (any one = 2 M).`;

export const UITM_MTF_EXEMPLAR = {
  itemType: 'mtf',
  title: 'Facial Nerve (CN VII) Pathways & Lesions',
  module: 'CNS',
  discipline: 'ANA',
  lecture: 'Cranial Nerves',
  sourceTag: 'UiTM Exemplar',
  payload: {
    stem: 'Regarding the facial nerve (CN VII):',
    statements: [
      {
        label: 'A',
        text: 'It exits the skull through the stylomastoid foramen.',
        answer: true,
        rationale:
          'Motor fibres exit via stylomastoid foramen to supply muscles of facial expression.',
      },
      {
        label: 'B',
        text: 'It supplies general sensation to the anterior two-thirds of the tongue.',
        answer: false,
        trapWord: 'general sensation',
        rationale:
          'Lingual nerve (CN V3) supplies general sensation; chorda tympani (CN VII) supplies special sensation (taste).',
      },
      {
        label: 'C',
        text: 'Upper motor neuron lesion spares the muscles of the forehead.',
        answer: true,
        rationale: 'Upper face receives bilateral cortical innervation.',
      },
      {
        label: 'D',
        text: 'It innervates the masseter muscle.',
        answer: false,
        trapWord: 'masseter',
        rationale:
          'Masseter is a muscle of mastication supplied by mandibular nerve (CN V3), not CN VII.',
      },
      {
        label: 'E',
        text: 'Hyperacusis occurs due to paralysis of the stapedius muscle.',
        answer: true,
        rationale:
          'Nerve to stapedius is a branch of CN VII; paralysis removes sound dampening.',
      },
    ],
  },
};

export const UITM_SBAQ_EXEMPLAR = {
  itemType: 'sbaq',
  title: 'Middle Cerebral Artery Territory Infarct',
  module: 'CNS',
  discipline: 'ANA',
  lecture: 'Cerebral Vascular Supply',
  sourceTag: 'UiTM Exemplar',
  payload: {
    vignette:
      'A 62-year-old man with poorly controlled hypertension suddenly developed right-sided hemiparesis affecting his face and upper limb more than his lower limb, accompanied by expressive aphasia. CT brain showed an acute ischaemic infarct.',
    question: 'The MOST likely artery occluded in this patient is:',
    options: [
      {
        label: 'A',
        text: 'Left anterior cerebral artery',
        isCorrect: false,
        why: 'Affects contralateral lower limb predominantly rather than face and upper limb.',
      },
      {
        label: 'B',
        text: 'Left middle cerebral artery',
        isCorrect: true,
        why: "Supplies lateral cerebral cortex including face/upper limb motor cortex and Broca's area in dominant left hemisphere.",
      },
      {
        label: 'C',
        text: 'Left posterior cerebral artery',
        isCorrect: false,
        why: 'Causes contralateral homonymous hemianopia with macular sparing.',
      },
      {
        label: 'D',
        text: 'Basilar artery',
        isCorrect: false,
        why: 'Causes brainstem signs, crossed cranial nerve palsies, or locked-in syndrome.',
      },
    ],
    clinicalPearl:
      'Dominant-hemisphere MCA occlusion classically produces contralateral face/arm weakness plus aphasia.',
  },
};

export const UITM_SEQ_EXEMPLAR = {
  itemType: 'seq',
  title: 'PBQ — Acute Bacterial Meningitis & CSF Interpretation',
  module: 'CNS',
  discipline: 'MMP',
  lecture: 'CNS Infections',
  sourceTag: 'UiTM Exemplar',
  payload: {
    kind: 'PBQ',
    stem: 'Mr. Ahmad, a 58-year-old man, was brought to the Emergency Department with sudden severe headache, fever, and neck stiffness. Lumbar puncture showed turbid CSF with neutrophil predominance, low glucose (1.2 mmol/L; ref: 2.5–4.4), and raised protein (1.8 g/L; ref: 0.15–0.45).\na) State TWO (2) common bacterial causative organisms in an adult of this age. (1 M — 0.5 M each)\nb) Briefly describe THREE (3) CSF findings that support acute bacterial meningitis over viral meningitis. (3 M — 1 M each)',
    totalMarks: 4,
    modelAnswer:
      'a) Streptococcus pneumoniae (0.5 M) and Neisseria meningitidis (0.5 M; Listeria monocytogenes also accepted in adults >50 years).\nb) (1) Neutrophil predominance / polymorphonuclear pleocytosis (1 M); (2) Markedly reduced CSF glucose / hypoglycorrhachia due to bacterial consumption (1 M); (3) Markedly elevated CSF protein due to increased blood-brain barrier permeability (1 M).',
    rubricPoints: [
      {
        label: '[a] Streptococcus pneumoniae (0.5 M)',
        marks: 0.5,
        keywords: ['streptococcus pneumoniae', 'pneumococcus'],
      },
      {
        label: '[a] Neisseria meningitidis (or Listeria monocytogenes in >50 y/o) (0.5 M)',
        marks: 0.5,
        keywords: [
          'neisseria meningitidis',
          'meningococcus',
          'listeria monocytogenes',
        ],
      },
      {
        label: '[b] Neutrophil predominance / polymorphonuclear pleocytosis (1 M)',
        marks: 1,
        keywords: ['neutrophil', 'polymorph', 'PMN'],
      },
      {
        label:
          '[b] Markedly reduced CSF glucose / hypoglycorrhachia due to bacterial consumption (1 M)',
        marks: 1,
        keywords: ['low glucose', 'reduced glucose', 'hypoglycorrhachia'],
      },
      {
        label:
          '[b] Markedly elevated CSF protein due to increased blood-brain barrier permeability (1 M)',
        marks: 1,
        keywords: ['high protein', 'elevated protein', 'BBB'],
      },
    ],
  },
};

export const UITM_OSPE_EXEMPLAR = {
  itemType: 'ospe',
  title: 'OSPE Station — Cerebellar Cortex Histology & Lesion Signs',
  module: 'CNS',
  discipline: 'ANA',
  lecture: 'Cerebellum Histology',
  sourceTag: 'UiTM Exemplar',
  payload: {
    stationPrompt:
      'Examine the figure provided (histology micrograph of cerebellar cortex) and answer the following questions.',
    totalMarks: 10,
    timeLimitSec: 180,
    subQuestions: [
      {
        label: 'Q1',
        step: 'identification',
        prompt: 'Identify the organ shown in Figure 1. (2 M)',
        marks: 2,
        expectedAnswer: 'Cerebellum / cerebellar cortex',
        keywords: ['cerebellum', 'cerebellar cortex'],
        rubricPoints: [
          {
            label: 'Cerebellum / cerebellar cortex',
            marks: 2,
            keywords: ['cerebellum', 'cerebellar cortex'],
          },
        ],
      },
      {
        label: 'Q2',
        step: 'microscopic_features',
        prompt:
          'List THREE (3) histological layers of the cortex from superficial to deep and state ONE (1) characteristic cell in the middle layer. (6 M)',
        marks: 6,
        expectedAnswer:
          'Superficial to deep: Molecular layer, Purkinje cell layer, Granular layer. Characteristic middle-layer cell: Purkinje cell (large flask/pear-shaped neuron with extensive dendritic tree).',
        keywords: [
          'molecular layer',
          'purkinje cell layer',
          'granular layer',
          'superficial to deep',
          'purkinje cell',
          'flask',
        ],
        rubricPoints: [
          {
            label: 'Molecular layer',
            marks: 1,
            keywords: ['molecular layer', 'molecular'],
          },
          {
            label: 'Purkinje cell layer',
            marks: 1,
            keywords: ['purkinje cell layer', 'purkinje layer'],
          },
          {
            label: 'Granular layer',
            marks: 1,
            keywords: ['granular layer', 'granule layer'],
          },
          {
            label: 'Correct superficial-to-deep order',
            marks: 1,
            keywords: ['superficial to deep', 'molecular purkinje granular'],
          },
          {
            label:
              'Purkinje cell described as large flask/pear-shaped neuron with extensive dendritic tree',
            marks: 2,
            keywords: ['purkinje cell', 'flask', 'pear-shaped', 'dendritic'],
          },
        ],
      },
      {
        label: 'Q3',
        step: 'clinical_correlation',
        prompt:
          'State ONE (1) clinical sign expected following a unilateral lesion of this organ. (2 M)',
        marks: 2,
        expectedAnswer:
          'Ipsilateral intention tremor / dysmetria / past-pointing / dysdiadochokinesia / ataxia / nystagmus (any one).',
        keywords: [
          'intention tremor',
          'dysmetria',
          'past-pointing',
          'dysdiadochokinesia',
          'ataxia',
          'nystagmus',
        ],
        rubricPoints: [
          {
            label:
              'Ipsilateral intention tremor / dysmetria / past-pointing / dysdiadochokinesia / ataxia / nystagmus',
            marks: 2,
            keywords: [
              'intention tremor',
              'dysmetria',
              'past-pointing',
              'dysdiadochokinesia',
              'ataxia',
              'nystagmus',
            ],
          },
        ],
      },
    ],
  },
};

export const UITM_FEW_SHOT_JSON_EXAMPLES = [
  UITM_MTF_EXEMPLAR,
  UITM_SBAQ_EXEMPLAR,
  UITM_SEQ_EXEMPLAR,
  UITM_OSPE_EXEMPLAR,
];

const MTF_LABELS = ['A', 'B', 'C', 'D', 'E'];
const SBAQ_LABELS = ['A', 'B', 'C', 'D'];
const OSPE_LABELS = ['Q1', 'Q2', 'Q3'];
const OSPE_STEP_DEFAULTS = [
  'identification',
  'applied_anatomy',
  'clinical_correlation',
];
const ALLOWED_OSPE_STEPS = [
  new Set(['identification', 'identify']),
  new Set([
    'applied_anatomy',
    'microscopic_features',
    'features',
    'histology',
    'mechanism',
    'physiology',
  ]),
  new Set(['clinical_correlation', 'clinical', 'functional_significance']),
];

function roundHalf(n) {
  return Math.round(n * 100) / 100;
}

function isHalfMarkIncrement(n) {
  return typeof n === 'number' && Number.isFinite(n) && n > 0 && Math.abs(n * 2 - Math.round(n * 2)) < 1e-6;
}

function normalizeCanonicalFormat(rawType) {
  const s = String(rawType || '')
    .trim()
    .toLowerCase();
  if (s === 'mtf' || s === 'mcq') return { itemType: 'mtf', subKind: null };
  if (s === 'sbaq' || s === 'baq' || s === 'sba') {
    return { itemType: 'sbaq', subKind: null };
  }
  if (s === 'seq' || s === 'saq' || s === 'pbq') {
    return { itemType: 'seq', subKind: s.toUpperCase() };
  }
  if (s === 'ospe') return { itemType: 'ospe', subKind: null };
  if (s === 'clash') return { itemType: 'clash', subKind: null };
  if (s === 'flashcard') return { itemType: 'flashcard', subKind: null };
  return null;
}

/**
 * Safely parses JSON from raw Gemini output (stripping markdown fences if present).
 */
export function parseJsonSafely(rawInput) {
  if (rawInput && typeof rawInput === 'object') {
    return { ok: true, data: rawInput };
  }
  if (typeof rawInput !== 'string') {
    return { ok: false, error: 'Model output was not a JSON string or object.' };
  }
  let trimmed = rawInput.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    trimmed = fenceMatch[1].trim();
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Parsed JSON root must be an object.' };
    }
    return { ok: true, data: parsed };
  } catch (err) {
    return {
      ok: false,
      error: `Malformed JSON syntax: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

function splitSbaqStemIfNeeded(payload) {
  let vignette = typeof payload.vignette === 'string' ? payload.vignette.trim() : '';
  let question = typeof payload.question === 'string' ? payload.question.trim() : '';
  const stem = typeof payload.stem === 'string' ? payload.stem.trim() : '';

  if ((!vignette || !question) && stem) {
    const leadInMatch = stem.match(
      /^([\s\S]+?[.?!])\s+((?:The\s+(?:MOST|BEST|MAIN|NEXT|INITIAL|PRIMARY|SINGLE)|Which\s+|What\s+)[\s\S]+)$/i
    );
    if (leadInMatch) {
      if (!vignette) vignette = leadInMatch[1].trim();
      if (!question) question = leadInMatch[2].trim();
    } else {
      const lastPeriod = stem.lastIndexOf('. ');
      if (lastPeriod > 15 && lastPeriod < stem.length - 8) {
        if (!vignette) vignette = stem.slice(0, lastPeriod + 1).trim();
        if (!question) question = stem.slice(lastPeriod + 2).trim();
      }
    }
  } else if (vignette && !question) {
    const leadInMatch = vignette.match(
      /^([\s\S]+?[.?!])\s+((?:The\s+(?:MOST|BEST|MAIN|NEXT|INITIAL|PRIMARY|SINGLE)|Which\s+|What\s+)[\s\S]+)$/i
    );
    if (leadInMatch) {
      vignette = leadInMatch[1].trim();
      question = leadInMatch[2].trim();
    }
  }

  return { vignette, question };
}

/**
 * Strictly validates and normalizes a single AI-generated item against UiTM MBBS specs.
 */
export function validateUitmGeneratedItem(rawItem, index = 0) {
  const prefix = `Item ${index}`;
  const errors = [];

  if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) {
    return {
      valid: false,
      errors: [`${prefix}: Item must be a JSON object.`],
      item: null,
    };
  }

  const fmtInfo = normalizeCanonicalFormat(rawItem.itemType ?? rawItem.format);
  if (!fmtInfo) {
    return {
      valid: false,
      errors: [
        `${prefix}: Unsupported itemType "${String(rawItem.itemType ?? rawItem.format ?? '')}". Must be mtf, sbaq/baq, seq/saq/pbq, ospe, clash, or flashcard.`,
      ],
      item: null,
    };
  }

  const title = typeof rawItem.title === 'string' ? rawItem.title.trim() : '';
  if (title.length < 3) {
    errors.push(`${prefix} (${fmtInfo.itemType}): Non-empty title is required.`);
  }

  const payload =
    rawItem.payload &&
    typeof rawItem.payload === 'object' &&
    !Array.isArray(rawItem.payload)
      ? rawItem.payload
      : null;

  if (!payload) {
    return {
      valid: false,
      errors: [
        ...errors,
        `${prefix} (${fmtInfo.itemType}): Missing "payload" object.`,
      ],
      item: null,
    };
  }

  const baseEnvelope = {
    itemType: fmtInfo.itemType,
    title,
    ...(typeof rawItem.module === 'string' ? { module: rawItem.module.trim() } : {}),
    ...(typeof rawItem.discipline === 'string'
      ? { discipline: rawItem.discipline.trim() }
      : {}),
    ...(typeof rawItem.lecture === 'string'
      ? { lecture: rawItem.lecture.trim() }
      : {}),
    ...(typeof rawItem.sourceTag === 'string'
      ? { sourceTag: rawItem.sourceTag.trim() }
      : {}),
  };

  // 1. MTF — Strictly 5 statements (A–E), boolean answer, rationale, trap-word highlight
  if (fmtInfo.itemType === 'mtf') {
    const stem = typeof payload.stem === 'string' ? payload.stem.trim() : '';
    if (stem.length < 5) {
      errors.push(`${prefix} (mtf): Concise MTF stem is required.`);
    }

    if (!Array.isArray(payload.statements)) {
      errors.push(`${prefix} (mtf): "statements" must be an array of 5 statements (A–E).`);
      return { valid: false, errors, item: null };
    }

    if (payload.statements.length !== 5) {
      errors.push(
        `${prefix} (mtf): MTF must have strictly 5 statements (A–E), got ${payload.statements.length}.`
      );
    }

    const normalizedStatements = [];
    let trapWordCount = 0;

    payload.statements.forEach((stmt, sIdx) => {
      const expectedLabel = MTF_LABELS[sIdx] || `?${sIdx}`;
      if (!stmt || typeof stmt !== 'object') {
        errors.push(`${prefix} (mtf): Statement ${expectedLabel} must be an object.`);
        return;
      }

      if (stmt.label !== undefined && stmt.label !== null) {
        const cleanLabel = String(stmt.label)
          .trim()
          .replace(/[.)$]+$/, '')
          .toUpperCase();
        if (sIdx < 5 && cleanLabel !== expectedLabel) {
          errors.push(
            `${prefix} (mtf): Statement at index ${sIdx} must have label "${expectedLabel}", got "${String(stmt.label)}".`
          );
        }
      }

      const text = typeof stmt.text === 'string' ? stmt.text.trim() : '';
      if (!text) {
        errors.push(`${prefix} (mtf): Statement ${expectedLabel} text must be non-empty.`);
      }

      const hasBoolAnswer = typeof stmt.answer === 'boolean';
      const hasBoolIsTrue = typeof stmt.isTrue === 'boolean';
      if (!hasBoolAnswer && !hasBoolIsTrue) {
        errors.push(
          `${prefix} (mtf): Statement ${expectedLabel} must have a strict boolean "answer" (true/false).`
        );
      } else if (hasBoolAnswer && hasBoolIsTrue && stmt.answer !== stmt.isTrue) {
        errors.push(
          `${prefix} (mtf): Statement ${expectedLabel} has conflicting "answer" and "isTrue" booleans.`
        );
      }
      const answer = hasBoolAnswer ? stmt.answer : Boolean(stmt.isTrue);

      const rationale =
        typeof stmt.rationale === 'string' ? stmt.rationale.trim() : '';
      if (!rationale) {
        errors.push(
          `${prefix} (mtf): Statement ${expectedLabel} must include a non-empty rationale.`
        );
      }

      const trapWord =
        typeof stmt.trapWord === 'string' ? stmt.trapWord.trim() : '';
      if (trapWord) {
        trapWordCount += 1;
      }
      if (answer === false && !trapWord) {
        errors.push(
          `${prefix} (mtf): False statement ${expectedLabel} must include a non-empty "trapWord" highlight.`
        );
      }

      if (sIdx < 5) {
        normalizedStatements.push({
          label: expectedLabel,
          text,
          answer,
          isTrue: answer,
          rationale,
          ...(trapWord ? { trapWord } : {}),
        });
      }
    });

    if (payload.statements.length === 5 && trapWordCount === 0) {
      errors.push(
        `${prefix} (mtf): MTF item must include at least one trap-word highlight ("trapWord").`
      );
    }

    if (errors.length > 0) {
      return { valid: false, errors, item: null };
    }

    return {
      valid: true,
      errors: [],
      item: {
        ...baseEnvelope,
        payload: {
          stem,
          statements: normalizedStatements,
        },
      },
    };
  }

  // 2. SBAQ / BAQ — Strictly 4 options (A–D), single best answer, per-option rationales, 1-line Clinical Pearl
  if (fmtInfo.itemType === 'sbaq') {
    const { vignette, question } = splitSbaqStemIfNeeded(payload);
    if (!vignette || vignette.length < 10) {
      errors.push(
        `${prefix} (sbaq): Clinical "vignette" (2–4 sentences) is required.`
      );
    }
    if (!question || question.length < 5) {
      errors.push(
        `${prefix} (sbaq): Lead-in "question" (e.g., "The MOST likely...") is required.`
      );
    }

    if (!Array.isArray(payload.options)) {
      errors.push(`${prefix} (sbaq): "options" must be an array of 4 choices (A–D).`);
      return { valid: false, errors, item: null };
    }

    if (payload.options.length !== 4) {
      errors.push(
        `${prefix} (sbaq): SBAQ/BAQ must have strictly 4 options (A–D), got ${payload.options.length}.`
      );
    }

    const rawCorrectLetter =
      typeof payload.correctLetter === 'string'
        ? payload.correctLetter.trim().toUpperCase()
        : '';
    if (rawCorrectLetter && !SBAQ_LABELS.includes(rawCorrectLetter)) {
      errors.push(
        `${prefix} (sbaq): Invalid "correctLetter" "${rawCorrectLetter}". Must be A, B, C, or D.`
      );
    }

    const normalizedOptions = [];
    const flaggedCorrectLetters = [];
    let hasExplicitIsCorrect = false;

    payload.options.forEach((opt, oIdx) => {
      const expectedLetter = SBAQ_LABELS[oIdx] || `?${oIdx}`;
      if (!opt || typeof opt !== 'object') {
        errors.push(`${prefix} (sbaq): Option ${expectedLetter} must be an object.`);
        return;
      }

      const providedLabel = opt.label ?? opt.letter;
      if (providedLabel !== undefined && providedLabel !== null) {
        const cleanLabel = String(providedLabel)
          .trim()
          .replace(/[.)$]+$/, '')
          .toUpperCase();
        if (oIdx < 4 && cleanLabel !== expectedLetter) {
          errors.push(
            `${prefix} (sbaq): Option at index ${oIdx} must have label "${expectedLetter}", got "${String(providedLabel)}".`
          );
        }
      }

      const text = typeof opt.text === 'string' ? opt.text.trim() : '';
      if (!text) {
        errors.push(`${prefix} (sbaq): Option ${expectedLetter} text must be non-empty.`);
      }

      const why =
        typeof opt.why === 'string' && opt.why.trim()
          ? opt.why.trim()
          : typeof opt.rationale === 'string'
            ? opt.rationale.trim()
            : '';
      if (!why) {
        errors.push(
          `${prefix} (sbaq): Option ${expectedLetter} must include a non-empty per-option rationale ("why").`
        );
      }

      if (opt.isCorrect !== undefined) {
        hasExplicitIsCorrect = true;
        if (typeof opt.isCorrect !== 'boolean') {
          errors.push(
            `${prefix} (sbaq): Option ${expectedLetter} "isCorrect" must be boolean.`
          );
        } else if (opt.isCorrect === true && oIdx < 4) {
          flaggedCorrectLetters.push(expectedLetter);
        }
      }

      if (oIdx < 4) {
        normalizedOptions.push({
          label: expectedLetter,
          letter: expectedLetter,
          text,
          isCorrect: false, // finalized below
          why,
          rationale: why,
        });
      }
    });

    let resolvedCorrectLetter = '';
    if (hasExplicitIsCorrect) {
      if (flaggedCorrectLetters.length !== 1) {
        errors.push(
          `${prefix} (sbaq): SBAQ/BAQ must have strictly 1 correct option ("isCorrect": true), found ${flaggedCorrectLetters.length}.`
        );
      } else {
        resolvedCorrectLetter = flaggedCorrectLetters[0];
        if (rawCorrectLetter && rawCorrectLetter !== resolvedCorrectLetter) {
          errors.push(
            `${prefix} (sbaq): "correctLetter" (${rawCorrectLetter}) conflicts with "isCorrect" (${resolvedCorrectLetter}).`
          );
        }
      }
    } else if (SBAQ_LABELS.includes(rawCorrectLetter)) {
      resolvedCorrectLetter = rawCorrectLetter;
    } else {
      errors.push(
        `${prefix} (sbaq): SBAQ/BAQ must designate a single best answer via "isCorrect" or "correctLetter" (A–D).`
      );
    }

    const clinicalPearl =
      typeof payload.clinicalPearl === 'string'
        ? payload.clinicalPearl.trim()
        : '';
    if (!clinicalPearl) {
      errors.push(
        `${prefix} (sbaq): SBAQ/BAQ must include a non-empty 1-line "clinicalPearl".`
      );
    } else if (/[\r\n]/.test(clinicalPearl)) {
      errors.push(
        `${prefix} (sbaq): "clinicalPearl" must be a single concise 1-line statement.`
      );
    }

    if (errors.length > 0) {
      return { valid: false, errors, item: null };
    }

    for (const opt of normalizedOptions) {
      opt.isCorrect = opt.label === resolvedCorrectLetter;
    }

    return {
      valid: true,
      errors: [],
      item: {
        ...baseEnvelope,
        payload: {
          vignette,
          question,
          correctLetter: resolvedCorrectLetter,
          options: normalizedOptions,
          clinicalPearl,
        },
      },
    };
  }

  // 3. SEQ / SAQ / PBQ — Lettered sub-parts, explicit mark allocations, granular 0.5 or 1 M rubric points + keywords
  if (fmtInfo.itemType === 'seq') {
    const rawKind = String(payload.kind || fmtInfo.subKind || 'SEQ')
      .trim()
      .toUpperCase();
    const kind =
      rawKind === 'SAQ' || rawKind === 'PBQ' || rawKind === 'SEQ'
        ? rawKind
        : 'SEQ';

    let stem =
      typeof payload.stem === 'string' && payload.stem.trim()
        ? payload.stem.trim()
        : typeof payload.prompt === 'string'
          ? payload.prompt.trim()
          : '';

    const rawSubParts = Array.isArray(payload.subParts) ? payload.subParts : null;
    let subPartsSum = 0;
    const normalizedSubParts = [];

    if (rawSubParts && rawSubParts.length > 0) {
      rawSubParts.forEach((sp, spIdx) => {
        const expectedLetter = String.fromCharCode(97 + spIdx);
        if (!sp || typeof sp !== 'object') {
          errors.push(`${prefix} (seq): subParts[${spIdx}] must be an object.`);
          return;
        }
        const partLabel = String(sp.part || sp.label || expectedLetter)
          .trim()
          .replace(/^[(\s]+|[).:\s]+$/g, '')
          .toLowerCase();
        if (partLabel !== expectedLetter) {
          errors.push(
            `${prefix} (seq): subParts[${spIdx}] must be lettered "${expectedLetter}", got "${String(sp.part ?? sp.label ?? '')}".`
          );
        }
        const spPrompt = typeof sp.prompt === 'string' ? sp.prompt.trim() : '';
        const spMarks = Number(sp.marks);
        if (!spPrompt) {
          errors.push(`${prefix} (seq): subParts[${spIdx}] prompt must be non-empty.`);
        }
        if (!isHalfMarkIncrement(spMarks)) {
          errors.push(
            `${prefix} (seq): subParts[${spIdx}] must have a positive mark allocation in 0.5-mark increments.`
          );
        } else {
          subPartsSum = roundHalf(subPartsSum + spMarks);
        }
        normalizedSubParts.push({
          part: expectedLetter,
          prompt: spPrompt,
          marks: spMarks,
        });
      });

      const hasLetteredInStem = /(?:^|\n)\s*(?:\([a-z]\)|[a-z][.)])\s+\S/i.test(stem);
      if (!hasLetteredInStem && normalizedSubParts.length > 0) {
        const lines = normalizedSubParts.map((sp) => {
          const hasMarkBracket =
            /[\(\[]\s*\d+(?:\.\d+)?\s*(?:m|marks?)\b[^\)\]]*[\)\]]/i.test(sp.prompt);
          return hasMarkBracket
            ? `${sp.part}) ${sp.prompt}`
            : `${sp.part}) ${sp.prompt} (${sp.marks} M)`;
        });
        stem = stem ? `${stem}\n${lines.join('\n')}` : lines.join('\n');
      }
    }

    if (!stem || stem.length < 12) {
      errors.push(`${prefix} (seq): Non-empty SEQ/SAQ/PBQ stem is required.`);
    } else {
      const hasLetteredSubParts =
        /(?:^|\n)\s*(?:\([a-z]\)|[a-z][.)])\s+\S/i.test(stem);
      if (!hasLetteredSubParts) {
        errors.push(
          `${prefix} (seq): SEQ/SAQ/PBQ must contain lettered sub-parts (e.g., "a) ... (1 M)", "b) ... (3 M)").`
        );
      }
      const hasExplicitMarkBrackets =
        /[\(\[]\s*\d+(?:\.\d+)?\s*(?:m|marks?)\b[^\)\]]*[\)\]]/i.test(stem);
      if (!hasExplicitMarkBrackets) {
        errors.push(
          `${prefix} (seq): SEQ/SAQ/PBQ must include explicit mark allocations in brackets (e.g., "(2 M)", "(3 marks)").`
        );
      }
    }

    const rawRubric = Array.isArray(payload.rubricPoints)
      ? payload.rubricPoints
      : Array.isArray(payload.rubric)
        ? payload.rubric
        : null;

    if (!rawRubric || rawRubric.length === 0) {
      errors.push(
        `${prefix} (seq): SEQ/SAQ/PBQ must include a non-empty granular "rubricPoints" array.`
      );
      return { valid: false, errors, item: null };
    }

    const normalizedRubric = [];
    let rubricSum = 0;

    rawRubric.forEach((pt, rIdx) => {
      if (!pt || typeof pt !== 'object') {
        errors.push(`${prefix} (seq): rubricPoints[${rIdx}] must be an object.`);
        return;
      }
      const label = typeof pt.label === 'string' ? pt.label.trim() : '';
      if (!label) {
        errors.push(`${prefix} (seq): rubricPoints[${rIdx}] must have a non-empty "label".`);
      }
      const marks = Number(pt.marks);
      if (marks !== 0.5 && marks !== 1) {
        errors.push(
          `${prefix} (seq): rubricPoints[${rIdx}] must allocate strictly 0.5 or 1 mark per granular point, got ${String(pt.marks)}.`
        );
      } else {
        rubricSum = roundHalf(rubricSum + marks);
      }

      const keywords = Array.isArray(pt.keywords)
        ? pt.keywords
            .map((k) => (typeof k === 'string' ? k.trim() : ''))
            .filter(Boolean)
        : [];
      if (keywords.length === 0) {
        errors.push(
          `${prefix} (seq): rubricPoints[${rIdx}] must include at least 1 acceptable medical keyword/synonym.`
        );
      }

      normalizedRubric.push({
        label,
        marks,
        keywords,
        ...(typeof pt.part === 'string' && pt.part.trim()
          ? { part: pt.part.trim() }
          : {}),
      });
    });

    if (
      payload.totalMarks !== undefined &&
      payload.totalMarks !== null &&
      Math.abs(Number(payload.totalMarks) - rubricSum) > 1e-6
    ) {
      errors.push(
        `${prefix} (seq): "totalMarks" (${String(payload.totalMarks)}) does not match sum of rubricPoints (${rubricSum}).`
      );
    }

    if (normalizedSubParts.length > 0 && Math.abs(subPartsSum - rubricSum) > 1e-6) {
      errors.push(
        `${prefix} (seq): Sum of subParts marks (${subPartsSum}) does not match sum of rubricPoints (${rubricSum}).`
      );
    }

    const modelAnswer =
      typeof payload.modelAnswer === 'string' ? payload.modelAnswer.trim() : '';
    if (!modelAnswer) {
      errors.push(
        `${prefix} (seq): SEQ/SAQ/PBQ must include a non-empty "modelAnswer".`
      );
    }

    if (errors.length > 0) {
      return { valid: false, errors, item: null };
    }

    return {
      valid: true,
      errors: [],
      item: {
        ...baseEnvelope,
        payload: {
          kind,
          stem,
          prompt: stem,
          totalMarks: rubricSum,
          modelAnswer,
          ...(normalizedSubParts.length > 0 ? { subParts: normalizedSubParts } : {}),
          rubricPoints: normalizedRubric,
        },
      },
    };
  }

  // 4. OSPE — Strictly 10-mark station (Q1 identification -> Q2 applied anatomy/microscopic features -> Q3 clinical correlation) + mark-by-mark rubrics
  if (fmtInfo.itemType === 'ospe') {
    const stationPrompt =
      typeof payload.stationPrompt === 'string' && payload.stationPrompt.trim()
        ? payload.stationPrompt.trim()
        : typeof payload.prompt === 'string' && payload.prompt.trim()
          ? payload.prompt.trim()
          : typeof payload.scenario === 'string'
            ? payload.scenario.trim()
            : '';

    if (!stationPrompt || stationPrompt.length < 8) {
      errors.push(`${prefix} (ospe): Non-empty "stationPrompt" is required.`);
    }

    if (
      payload.totalMarks !== undefined &&
      payload.totalMarks !== null &&
      Number(payload.totalMarks) !== 10
    ) {
      errors.push(
        `${prefix} (ospe): UiTM OSPE station "totalMarks" must be strictly 10, got ${String(payload.totalMarks)}.`
      );
    }

    if (!Array.isArray(payload.subQuestions)) {
      errors.push(
        `${prefix} (ospe): "subQuestions" must be an array of 3 sub-questions (Q1, Q2, Q3) totaling 10 marks.`
      );
      return { valid: false, errors, item: null };
    }

    if (payload.subQuestions.length !== 3) {
      errors.push(
        `${prefix} (ospe): UiTM OSPE must have strictly 3 sub-questions (Q1 identification -> Q2 applied anatomy/microscopic features -> Q3 clinical correlation), got ${payload.subQuestions.length}.`
      );
    }

    const normalizedSubQuestions = [];
    const flattenedStationRubric = [];
    let subQuestionMarkSum = 0;

    payload.subQuestions.forEach((sq, qIdx) => {
      const expectedQLabel = OSPE_LABELS[qIdx] || `Q${qIdx + 1}`;
      if (!sq || typeof sq !== 'object') {
        errors.push(`${prefix} (ospe): subQuestions[${qIdx}] must be an object.`);
        return;
      }

      if (sq.label !== undefined && sq.label !== null) {
        const cleanLabel = String(sq.label)
          .trim()
          .replace(/[:.)]+$/, '')
          .toUpperCase();
        if (qIdx < 3 && cleanLabel !== expectedQLabel) {
          errors.push(
            `${prefix} (ospe): subQuestions[${qIdx}] must have label "${expectedQLabel}", got "${String(sq.label)}".`
          );
        }
      }

      let step = OSPE_STEP_DEFAULTS[qIdx] || 'clinical_correlation';
      if (sq.step !== undefined && sq.step !== null && qIdx < 3) {
        const rawStep = String(sq.step)
          .trim()
          .toLowerCase()
          .replace(/[\s-]+/g, '_');
        if (!ALLOWED_OSPE_STEPS[qIdx].has(rawStep)) {
          errors.push(
            `${prefix} (ospe): ${expectedQLabel} "step" "${String(sq.step)}" violates UiTM 3-step OSPE order (Q1 identification -> Q2 applied_anatomy/microscopic_features -> Q3 clinical_correlation).`
          );
        } else {
          step = rawStep;
        }
      }

      const qPrompt = typeof sq.prompt === 'string' ? sq.prompt.trim() : '';
      if (!qPrompt) {
        errors.push(`${prefix} (ospe): ${expectedQLabel} prompt must be non-empty.`);
      }

      const qMarks = Number(sq.marks);
      if (!isHalfMarkIncrement(qMarks)) {
        errors.push(
          `${prefix} (ospe): ${expectedQLabel} must have positive marks in 0.5-mark increments, got ${String(sq.marks)}.`
        );
      } else {
        subQuestionMarkSum = roundHalf(subQuestionMarkSum + qMarks);
      }

      const expectedAnswer =
        typeof sq.expectedAnswer === 'string' && sq.expectedAnswer.trim()
          ? sq.expectedAnswer.trim()
          : typeof sq.modelAnswer === 'string'
            ? sq.modelAnswer.trim()
            : '';
      if (!expectedAnswer) {
        errors.push(
          `${prefix} (ospe): ${expectedQLabel} must include a non-empty "expectedAnswer".`
        );
      }

      const rawSubRubric = Array.isArray(sq.rubricPoints)
        ? sq.rubricPoints
        : Array.isArray(sq.rubric)
          ? sq.rubric
          : null;

      if (!rawSubRubric || rawSubRubric.length === 0) {
        errors.push(
          `${prefix} (ospe): ${expectedQLabel} must include a mark-by-mark "rubricPoints" array.`
        );
      } else {
        let subRubricSum = 0;
        const normalizedSubRubric = [];
        const collectedKeywords = new Set(
          Array.isArray(sq.keywords)
            ? sq.keywords
                .map((k) => (typeof k === 'string' ? k.trim() : ''))
                .filter(Boolean)
            : []
        );

        rawSubRubric.forEach((rp, rpIdx) => {
          if (!rp || typeof rp !== 'object') {
            errors.push(
              `${prefix} (ospe): ${expectedQLabel} rubricPoints[${rpIdx}] must be an object.`
            );
            return;
          }
          const rpLabel = typeof rp.label === 'string' ? rp.label.trim() : '';
          if (!rpLabel) {
            errors.push(
              `${prefix} (ospe): ${expectedQLabel} rubricPoints[${rpIdx}] must have a non-empty label.`
            );
          }
          const rpMarks = Number(rp.marks);
          if (!isHalfMarkIncrement(rpMarks) || rpMarks > 2) {
            errors.push(
              `${prefix} (ospe): ${expectedQLabel} rubricPoints[${rpIdx}] must allocate 0.5, 1, 1.5, or 2 marks per atomic point, got ${String(rp.marks)}.`
            );
          } else {
            subRubricSum = roundHalf(subRubricSum + rpMarks);
          }
          const rpKeywords = Array.isArray(rp.keywords)
            ? rp.keywords
                .map((k) => (typeof k === 'string' ? k.trim() : ''))
                .filter(Boolean)
            : [];
          if (rpKeywords.length === 0) {
            errors.push(
              `${prefix} (ospe): ${expectedQLabel} rubricPoints[${rpIdx}] must include acceptable medical keywords.`
            );
          }
          for (const kw of rpKeywords) collectedKeywords.add(kw);

          const cleanPoint = {
            label: rpLabel,
            marks: rpMarks,
            keywords: rpKeywords,
          };
          normalizedSubRubric.push(cleanPoint);
          flattenedStationRubric.push({
            label: `[${expectedQLabel}] ${rpLabel}`,
            marks: rpMarks,
            keywords: rpKeywords,
          });
        });

        if (isHalfMarkIncrement(qMarks) && Math.abs(subRubricSum - qMarks) > 1e-6) {
          errors.push(
            `${prefix} (ospe): ${expectedQLabel} rubricPoints sum (${subRubricSum}) must equal ${expectedQLabel} marks (${qMarks}).`
          );
        }

        if (qIdx < 3) {
          normalizedSubQuestions.push({
            id: typeof sq.id === 'string' && sq.id.trim() ? sq.id.trim() : `q${qIdx + 1}`,
            label: expectedQLabel,
            step,
            prompt: qPrompt,
            marks: qMarks,
            expectedAnswer,
            modelAnswer: expectedAnswer,
            keywords: Array.from(collectedKeywords),
            rubricPoints: normalizedSubRubric,
          });
        }
      }
    });

    if (payload.subQuestions.length === 3 && Math.abs(subQuestionMarkSum - 10) > 1e-6) {
      errors.push(
        `${prefix} (ospe): UiTM OSPE sub-questions (Q1 + Q2 + Q3) must total strictly 10 marks, got ${subQuestionMarkSum}.`
      );
    }

    if (errors.length > 0) {
      return { valid: false, errors, item: null };
    }

    const stationAnswer =
      typeof payload.stationAnswer === 'string' && payload.stationAnswer.trim()
        ? payload.stationAnswer.trim()
        : normalizedSubQuestions
            .map((q) => `${q.label}: ${q.expectedAnswer}`)
            .join(' | ');

    return {
      valid: true,
      errors: [],
      item: {
        ...baseEnvelope,
        payload: {
          diagramType:
            typeof payload.diagramType === 'string' && payload.diagramType.trim()
              ? payload.diagramType.trim()
              : 'custom-image',
          ...(typeof payload.mediaKind === 'string'
            ? { mediaKind: payload.mediaKind }
            : {}),
          ...(typeof payload.stationCaption === 'string'
            ? { stationCaption: payload.stationCaption.trim() }
            : {}),
          stationPrompt,
          totalMarks: 10,
          timeLimitSec: Number(payload.timeLimitSec) > 0 ? Number(payload.timeLimitSec) : 180,
          pins: Array.isArray(payload.pins) ? payload.pins : [],
          labRows: Array.isArray(payload.labRows) ? payload.labRows : [],
          subQuestions: normalizedSubQuestions,
          rubricPoints: flattenedStationRubric,
          stationAnswer,
        },
      },
    };
  }

  // 5. CLASH — Confusable entities matrix + active-recall clues
  if (fmtInfo.itemType === 'clash') {
    const deckTitle =
      typeof payload.deckTitle === 'string' && payload.deckTitle.trim()
        ? payload.deckTitle.trim()
        : title;
    const columns = Array.isArray(payload.columns)
      ? payload.columns
          .map((c) => (typeof c === 'string' ? c.trim() : ''))
          .filter(Boolean)
      : [];
    if (columns.length === 0) {
      errors.push(`${prefix} (clash): Clash Deck requires at least 1 comparison column.`);
    }

    const rawRows = Array.isArray(payload.rows) ? payload.rows : [];
    if (rawRows.length < 2) {
      errors.push(
        `${prefix} (clash): Clash Deck requires at least 2 confusable entities in "rows".`
      );
    }
    const normalizedRows = rawRows
      .map((r, rIdx) => {
        if (!r || typeof r !== 'object') {
          errors.push(`${prefix} (clash): rows[${rIdx}] must be an object.`);
          return null;
        }
        const entity = typeof r.entity === 'string' ? r.entity.trim() : '';
        if (!entity) {
          errors.push(`${prefix} (clash): rows[${rIdx}] must have non-empty "entity".`);
        }
        const rowCols =
          r.columns && typeof r.columns === 'object' && !Array.isArray(r.columns)
            ? r.columns
            : null;
        if (!rowCols) {
          errors.push(`${prefix} (clash): rows[${rIdx}] must have a "columns" map.`);
        }
        return {
          entity,
          columns: rowCols || {},
          ...(typeof r.confusableNote === 'string' && r.confusableNote.trim()
            ? { confusableNote: r.confusableNote.trim() }
            : {}),
        };
      })
      .filter(Boolean);

    const rawClues = Array.isArray(payload.clues) ? payload.clues : [];
    if (rawClues.length === 0) {
      errors.push(`${prefix} (clash): Clash Deck requires at least 1 clue in "clues".`);
    }
    const entityNames = new Set(normalizedRows.map((r) => r.entity));
    const normalizedClues = rawClues
      .map((c, cIdx) => {
        if (!c || typeof c !== 'object') {
          errors.push(`${prefix} (clash): clues[${cIdx}] must be an object.`);
          return null;
        }
        const prompt = typeof c.prompt === 'string' ? c.prompt.trim() : '';
        const correctEntity =
          typeof c.correctEntity === 'string' ? c.correctEntity.trim() : '';
        const explanation =
          typeof c.explanation === 'string' ? c.explanation.trim() : '';
        if (!prompt || !correctEntity || !explanation) {
          errors.push(
            `${prefix} (clash): clues[${cIdx}] must have non-empty prompt, correctEntity, and explanation.`
          );
        } else if (entityNames.size > 0 && !entityNames.has(correctEntity)) {
          errors.push(
            `${prefix} (clash): clues[${cIdx}] correctEntity "${correctEntity}" must match one of rows[].entity.`
          );
        }
        return { prompt, correctEntity, explanation };
      })
      .filter(Boolean);

    if (errors.length > 0) {
      return { valid: false, errors, item: null };
    }

    return {
      valid: true,
      errors: [],
      item: {
        ...baseEnvelope,
        payload: {
          deckTitle,
          columns,
          rows: normalizedRows,
          clues: normalizedClues,
          ...(typeof payload.summaryTip === 'string' && payload.summaryTip.trim()
            ? { summaryTip: payload.summaryTip.trim() }
            : {}),
        },
      },
    };
  }

  // 6. FLASHCARD — Flip or {{cloze}} deletion
  const cardStyle = payload.cardStyle === 'cloze' ? 'cloze' : 'flip';
  const front =
    typeof payload.front === 'string' && payload.front.trim()
      ? payload.front.trim()
      : typeof payload.frontPrompt === 'string'
        ? payload.frontPrompt.trim()
        : '';
  const clozeTemplate =
    typeof payload.clozeTemplate === 'string' && payload.clozeTemplate.trim()
      ? payload.clozeTemplate.trim()
      : cardStyle === 'cloze'
        ? front
        : '';
  const back =
    typeof payload.back === 'string' && payload.back.trim()
      ? payload.back.trim()
      : typeof payload.backExplanation === 'string'
        ? payload.backExplanation.trim()
        : '';

  if (!front && !clozeTemplate) {
    errors.push(`${prefix} (flashcard): Non-empty "front" prompt is required.`);
  }
  if (cardStyle === 'cloze' && !/\{\{[^}]+\}\}/.test(clozeTemplate)) {
    errors.push(
      `${prefix} (flashcard): Cloze flashcard must contain at least one "{{hidden term}}" deletion.`
    );
  }
  if (!back) {
    errors.push(`${prefix} (flashcard): Non-empty "back" explanation is required.`);
  }

  if (errors.length > 0) {
    return { valid: false, errors, item: null };
  }

  return {
    valid: true,
    errors: [],
    item: {
      ...baseEnvelope,
      payload: {
        cardStyle,
        front: front || clozeTemplate,
        ...(clozeTemplate ? { clozeTemplate } : {}),
        back,
        ...(typeof payload.hint === 'string' && payload.hint.trim()
          ? { hint: payload.hint.trim() }
          : {}),
        ...(typeof payload.pearl === 'string' && payload.pearl.trim()
          ? { pearl: payload.pearl.trim() }
          : {}),
      },
    },
  };
}

export function normalizeMarkBrackets(text) {
  if (typeof text !== 'string' || !text) return text;
  return text.replace(
    /[\(\[]\s*(\d+(?:\.\d+)?)\s*(?:marks?|m)\s*[\)\]]/gi,
    '($1 M)'
  );
}

function coerceStringBoolean(val) {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (lower === 'true') return true;
    if (lower === 'false') return false;
  }
  return val;
}

/**
 * Normalizes common minor AI formatting quirks BEFORE strict UiTM validation:
 * - Mark brackets: "(2 marks)" / "[2M]" -> "(2 M)"
 * - String booleans: "true" / "false" -> true / false
 * - Safe string defaults for optional/omitted fields (clinicalPearl, hint, pearl, summaryTip)
 */
export function normalizeAiItemBeforeValidation(rawItem) {
  if (!rawItem || typeof rawItem !== 'object' || Array.isArray(rawItem)) {
    return rawItem;
  }
  if (!rawItem.payload || typeof rawItem.payload !== 'object' || Array.isArray(rawItem.payload)) {
    return rawItem;
  }

  const fmtInfo = normalizeCanonicalFormat(rawItem.itemType ?? rawItem.format);
  const payload = { ...rawItem.payload };

  if (typeof payload.stem === 'string') {
    payload.stem = normalizeMarkBrackets(payload.stem);
  }
  if (typeof payload.prompt === 'string') {
    payload.prompt = normalizeMarkBrackets(payload.prompt);
  }

  if (fmtInfo?.itemType === 'mtf' && Array.isArray(payload.statements)) {
    payload.statements = payload.statements.map((stmt) => {
      if (!stmt || typeof stmt !== 'object') return stmt;
      const next = { ...stmt };
      if (next.answer !== undefined) {
        next.answer = coerceStringBoolean(next.answer);
      }
      if (next.isTrue !== undefined) {
        next.isTrue = coerceStringBoolean(next.isTrue);
      }
      return next;
    });
  }

  if (fmtInfo?.itemType === 'sbaq') {
    if (Array.isArray(payload.options)) {
      payload.options = payload.options.map((opt) => {
        if (!opt || typeof opt !== 'object') return opt;
        const next = { ...opt };
        if (next.isCorrect !== undefined) {
          next.isCorrect = coerceStringBoolean(next.isCorrect);
        }
        return next;
      });
    }
    const rawPearl =
      typeof payload.clinicalPearl === 'string'
        ? payload.clinicalPearl.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
        : '';
    if (rawPearl) {
      payload.clinicalPearl = rawPearl;
    } else {
      // Safe 1-line fallback pearl from the correct option rationale when omitted
      const correctOpt = Array.isArray(payload.options)
        ? payload.options.find(
            (o) =>
              o &&
              typeof o === 'object' &&
              (o.isCorrect === true ||
                (typeof payload.correctLetter === 'string' &&
                  String(o.label ?? o.letter ?? '')
                    .trim()
                    .toUpperCase() === payload.correctLetter.trim().toUpperCase()))
          )
        : null;
      const fallbackWhy =
        (typeof correctOpt?.why === 'string' && correctOpt.why.trim()) ||
        (typeof correctOpt?.rationale === 'string' && correctOpt.rationale.trim()) ||
        'Review the key differentiating clinical feature in the stem.';
      payload.clinicalPearl = fallbackWhy.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    }
  }

  if (fmtInfo?.itemType === 'seq' && Array.isArray(payload.subParts)) {
    payload.subParts = payload.subParts.map((sp) => {
      if (!sp || typeof sp !== 'object') return sp;
      return {
        ...sp,
        ...(typeof sp.prompt === 'string'
          ? { prompt: normalizeMarkBrackets(sp.prompt) }
          : {}),
      };
    });
  }

  if (fmtInfo?.itemType === 'ospe' && Array.isArray(payload.subQuestions)) {
    payload.subQuestions = payload.subQuestions.map((sq) => {
      if (!sq || typeof sq !== 'object') return sq;
      return {
        ...sq,
        ...(typeof sq.prompt === 'string'
          ? { prompt: normalizeMarkBrackets(sq.prompt) }
          : {}),
      };
    });
  }

  if (fmtInfo?.itemType === 'flashcard') {
    payload.hint = typeof payload.hint === 'string' ? payload.hint.trim() : '';
    payload.pearl = typeof payload.pearl === 'string' ? payload.pearl.trim() : '';
  }

  if (fmtInfo?.itemType === 'clash') {
    payload.summaryTip =
      typeof payload.summaryTip === 'string' ? payload.summaryTip.trim() : '';
  }

  return {
    ...rawItem,
    payload,
  };
}

/**
 * Validates an entire `{ items: [...] }` AI response batch per-card, keeping all valid cards.
 */
export function validateUitmGeneratedBatch(rawResponse, options = {}) {
  const parsed = parseJsonSafely(rawResponse);
  if (!parsed.ok) {
    return {
      valid: false,
      items: [],
      errors: [parsed.error],
      validCount: 0,
      invalidCount: 0,
    };
  }

  const root = parsed.data;
  if (!Array.isArray(root.items)) {
    return {
      valid: false,
      items: [],
      errors: ['Root JSON object must contain an "items" array.'],
      validCount: 0,
      invalidCount: 0,
    };
  }

  if (root.items.length === 0) {
    return {
      valid: false,
      items: [],
      errors: ['"items" array must contain at least 1 generated question.'],
      validCount: 0,
      invalidCount: 0,
    };
  }

  const maxItems = Math.max(1, Math.min(20, Number(options.maxItems) || 12));
  const allowedSet =
    Array.isArray(options.allowedFormats) && options.allowedFormats.length > 0
      ? new Set(
          options.allowedFormats
            .map((f) => normalizeCanonicalFormat(f)?.itemType)
            .filter(Boolean)
        )
      : null;

  const sliced = root.items.slice(0, maxItems);
  const items = [];
  const errors = [];
  let invalidCount = 0;

  sliced.forEach((rawItem, idx) => {
    const normalizedItem = normalizeAiItemBeforeValidation(rawItem);
    const verdict = validateUitmGeneratedItem(normalizedItem, idx);
    if (!verdict.valid || !verdict.item) {
      invalidCount += 1;
      errors.push(...verdict.errors);
      return;
    }
    if (allowedSet && !allowedSet.has(verdict.item.itemType)) {
      invalidCount += 1;
      errors.push(
        `Item ${idx}: Returned itemType "${verdict.item.itemType}" was not in requested formats (${Array.from(allowedSet).join(', ')}).`
      );
      return;
    }
    items.push(verdict.item);
  });

  return {
    valid: errors.length === 0 && items.length > 0,
    items,
    errors,
    validCount: items.length,
    invalidCount,
  };
}

/**
 * Validates and normalizes AI SEQ/SAQ/PBQ or 10-mark OSPE mark-by-mark grading responses.
 */
export function validateUitmGradeResponse(rawResponse, rubricPoints) {
  const parsed = parseJsonSafely(rawResponse);
  if (!parsed.ok) {
    return { valid: false, grade: null, errors: [parsed.error] };
  }

  const root = parsed.data;
  if (!Array.isArray(root.results)) {
    return {
      valid: false,
      grade: null,
      errors: ['Grading response must contain a "results" array.'],
    };
  }

  const expectedLen = Array.isArray(rubricPoints) ? rubricPoints.length : 0;
  if (root.results.length !== expectedLen) {
    return {
      valid: false,
      grade: null,
      errors: [
        `Grading "results" length (${root.results.length}) must match rubricPoints count (${expectedLen}).`,
      ],
    };
  }

  if (root.missingStep !== undefined && typeof root.missingStep !== 'string') {
    return {
      valid: false,
      grade: null,
      errors: ['Grading "missingStep" must be a string.'],
    };
  }

  const errors = [];
  const byIndex = new Map();

  root.results.forEach((entry, pos) => {
    if (!entry || typeof entry !== 'object') {
      errors.push(`results[${pos}] must be an object.`);
      return;
    }
    const idx = Number(entry.index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= expectedLen) {
      errors.push(
        `results[${pos}].index (${String(entry.index)}) must be an integer between 0 and ${expectedLen - 1}.`
      );
      return;
    }
    if (byIndex.has(idx)) {
      errors.push(`Duplicate rubric index ${idx} in grading results.`);
      return;
    }
    if (typeof entry.hit !== 'boolean') {
      errors.push(`results[${pos}].hit must be a boolean.`);
      return;
    }
    if (typeof entry.feedback !== 'string') {
      errors.push(`results[${pos}].feedback must be a string.`);
      return;
    }

    const ptMarks = Number(rubricPoints[idx]?.marks) > 0 ? Number(rubricPoints[idx].marks) : 1;
    let earnedMarks = entry.hit ? ptMarks : 0;
    if (entry.earnedMarks !== undefined) {
      const rawEarned = Number(entry.earnedMarks);
      if (
        !Number.isFinite(rawEarned) ||
        rawEarned < 0 ||
        rawEarned > ptMarks + 1e-6
      ) {
        errors.push(
          `results[${pos}].earnedMarks (${String(entry.earnedMarks)}) must be between 0 and ${ptMarks}.`
        );
        return;
      }
      earnedMarks = entry.hit ? (rawEarned > 0 ? roundHalf(rawEarned) : ptMarks) : 0;
    }

    byIndex.set(idx, {
      index: idx,
      hit: entry.hit,
      earnedMarks,
      maxMarks: ptMarks,
      feedback: entry.feedback.trim(),
    });
  });

  if (errors.length > 0 || byIndex.size !== expectedLen) {
    return {
      valid: false,
      grade: null,
      errors:
        errors.length > 0
          ? errors
          : ['Grading results did not cover every rubric point index.'],
    };
  }

  const orderedResults = [];
  let earnedTotal = 0;
  let maxTotal = 0;
  for (let i = 0; i < expectedLen; i += 1) {
    const item = byIndex.get(i);
    orderedResults.push(item);
    earnedTotal = roundHalf(earnedTotal + item.earnedMarks);
    maxTotal = roundHalf(maxTotal + item.maxMarks);
  }

  return {
    valid: true,
    errors: [],
    grade: {
      results: orderedResults,
      earnedMarks: earnedTotal,
      totalMarks: maxTotal,
      missingStep: typeof root.missingStep === 'string' ? root.missingStep.trim() : '',
    },
  };
}

/**
 * Builds the strict JSON schema hint for Gemini generation calls.
 */
export function buildUitmSchemaHint({
  module = 'CVS',
  discipline = 'ANA',
  lecture = 'Lecture Notes',
  sourceLabel = 'AI Draft',
} = {}) {
  return `{
  "items": [
    {
      "itemType": "mtf" | "sbaq" | "seq" | "ospe" | "clash" | "flashcard",
      "title": "concise 4-9 word medical topic title",
      "module": "${module}",
      "discipline": "${discipline}",
      "lecture": "${lecture}",
      "sourceTag": "${sourceLabel}",
      "payload": {
        // IF "mtf" (STRICTLY 5 statements A-E, NEVER 4 or 6):
        // {
        //   "stem": "Regarding [topic]:",
        //   "statements": [
        //     { "label": "A", "text": "short single-sentence claim.", "answer": true, "rationale": "1-line reason" },
        //     { "label": "B", "text": "short single-sentence trap claim.", "answer": false, "trapWord": "exact swapped word", "rationale": "1-line correction" },
        //     { "label": "C", ... }, { "label": "D", ... }, { "label": "E", ... }
        //   ]
        // }
        //
        // IF "sbaq" (STRICTLY 4 options A-D, NEVER 5):
        // {
        //   "vignette": "2-4 sentence clinical vignette...",
        //   "question": "The MOST likely ... is:",
        //   "options": [
        //     { "label": "A", "text": "...", "isCorrect": false, "why": "1-line reason why wrong" },
        //     { "label": "B", "text": "...", "isCorrect": true, "why": "1-line reason why correct" },
        //     { "label": "C", "text": "...", "isCorrect": false, "why": "..." },
        //     { "label": "D", "text": "...", "isCorrect": false, "why": "..." }
        //   ],
        //   "clinicalPearl": "single 1-line high-yield takeaway."
        // }
        //
        // IF "seq" (SEQ / SAQ / PBQ — lettered sub-parts a), b) with (X M) brackets & 0.5 or 1 M rubricPoints):
        // {
        //   "kind": "SEQ" | "SAQ" | "PBQ",
        //   "stem": "Optional clinical stem...\\na) State TWO (2) ... (1 M — 0.5 M each)\\nb) Briefly describe THREE (3) ... (3 M — 1 M each)",
        //   "totalMarks": 4,
        //   "modelAnswer": "a) ...\\nb) ...",
        //   "rubricPoints": [
        //     { "label": "[a] Point 1 (0.5 M)", "marks": 0.5, "keywords": ["term1", "synonym1"] },
        //     { "label": "[a] Point 2 (0.5 M)", "marks": 0.5, "keywords": ["term2", "synonym2"] },
        //     { "label": "[b] Point 1 (1 M)", "marks": 1, "keywords": ["term3", "synonym3"] }
        //   ]
        // }
        //
        // IF "ospe" (STRICTLY 10-mark 3-step UiTM station: Q1 identification -> Q2 applied_anatomy/microscopic_features -> Q3 clinical_correlation):
        // {
        //   "stationPrompt": "Examine the figure/specimen/panel provided and answer the following questions.",
        //   "totalMarks": 10,
        //   "subQuestions": [
        //     { "label": "Q1", "step": "identification", "prompt": "Identify ... (2 M)", "marks": 2, "expectedAnswer": "...", "keywords": ["..."], "rubricPoints": [{ "label": "...", "marks": 2, "keywords": ["..."] }] },
        //     { "label": "Q2", "step": "applied_anatomy", "prompt": "List/State ... (6 M)", "marks": 6, "expectedAnswer": "...", "keywords": ["..."], "rubricPoints": [{ "label": "...", "marks": 1, "keywords": ["..."] }] },
        //     { "label": "Q3", "step": "clinical_correlation", "prompt": "State ONE (1) clinical ... (2 M)", "marks": 2, "expectedAnswer": "...", "keywords": ["..."], "rubricPoints": [{ "label": "...", "marks": 2, "keywords": ["..."] }] }
        //   ]
        // }
        //
        // IF "clash":
        // { "deckTitle": "...", "columns": ["Col1", "Col2"], "rows": [{ "entity": "...", "columns": { "Col1": "...", "Col2": "..." }, "confusableNote": "..." }], "clues": [{ "prompt": "...", "correctEntity": "...", "explanation": "..." }] }
        //
        // IF "flashcard":
        // { "cardStyle": "flip" | "cloze", "front": "prompt or sentence with {{hidden term}} for cloze", "back": "concise answer", "hint": "optional", "pearl": "optional" }
      }
    }
  ]
}`;
}

/**
 * Builds the UiTM MBBS generation prompt imported by server.js (/api/ai/generate).
 */
export function buildUitmGenerationPrompt({
  mode,
  rawText,
  slidesText = '',
  module = 'CVS',
  discipline = 'ANA',
  lecture = 'Lecture Notes',
  sourceLabel = 'AI Draft',
  formats = ['mtf', 'sbaq', 'seq'],
  count = 6,
  strictLectureOnly = true,
}) {
  const canonicalFormats = Array.from(
    new Set(
      formats
        .map((f) => normalizeCanonicalFormat(f)?.itemType)
        .filter(Boolean)
    )
  );
  const effectiveFormats = canonicalFormats.length
    ? canonicalFormats
    : ['mtf', 'sbaq', 'seq'];

  const schemaHint = buildUitmSchemaHint({
    module,
    discipline,
    lecture,
    sourceLabel,
  });

  const sharedHeader = `You are a senior UiTM MBBS medical educator creating strictly formatted educational exam-revision items.
Module: ${module} | Discipline: ${discipline} | Lecture: ${lecture}

${UITM_EXAM_STYLE_RULES}

${UITM_FEW_SHOT_EXAMPLES}`;

  if (mode === 'solve_bank') {
    return `${sharedHeader}

TASK (PAST-YEAR BANK SOLVER):
${slidesText ? `Ground your answer keys FIRST in these lecturer slides/notes:\n"""\n${slidesText}\n"""\n` : ''}Parse the raw past-year questions below and output verified-style UiTM MBBS items with crisp 1-line rationales.
Allowed itemType values: ${effectiveFormats.join(', ')}. Include up to ${count} high-yield items.
Every item MUST obey the strict UiTM counts (5 statements A–E for MTF with trapWord on every false statement; 4 options A–D for SBAQ with per-option rationales & 1-line clinicalPearl; lettered sub-parts with (X M) brackets and 0.5/1 M granular rubricPoints for SEQ/SAQ/PBQ; 3-step Q1–Q3 10-mark station for OSPE).
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}

Raw questions:
"""
${rawText}
"""`;
  }

  if (mode === 'from_topic') {
    return `${sharedHeader}

TASK (TOPIC-BASED ACTIVE-RECALL GENERATOR):
Requested itemType formats ONLY: ${effectiveFormats.join(', ')}.
Generate EXACTLY ${count} high-yield UiTM MBBS exam-revision items on the medical topic / learning objective below, distributed evenly across the requested formats.
Every item MUST strictly obey UiTM MBBS format rules:
- MTF: strictly 5 statements (A–E), boolean answer, concise 1-line rationale, and explicit trapWord on every false statement.
- SBAQ: realistic clinical vignette, single lead-in question, strictly 4 options (A–D) with 1 correct option, per-option rationales, and 1-line clinicalPearl.
- SEQ/SAQ/PBQ: lettered sub-parts with explicit mark brackets (e.g., (2 M)) and granular 0.5/1 M rubricPoints whose marks sum to totalMarks.
- Flashcard: high-yield flip or {{cloze}} active-recall card with concise backExplanation and clinical pearl.
Keep content strictly educational for MBBS exam revision only (never clinical advice or patient management directives).
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}

Topic / Learning Objective:
"""
${rawText}
"""`;
  }

  if (mode === 'from_pdf') {
    return `${sharedHeader}

TASK (LECTURE NOTES QUESTION GENERATOR):
Requested itemType formats ONLY: ${effectiveFormats.join(', ')}.
Generate EXACTLY ${count} items distributed evenly across the requested formats.
${
  strictLectureOnly
    ? 'CRITICAL LOCALIZATION RULE: Every single question, correct answer, distractor, trapWord, rubric point, and rationale MUST come EXCLUSIVELY from facts explicitly present in the uploaded lecture notes below. Do NOT introduce outside textbook facts. Cite the exact slide/page (e.g., "Slide 3") in every rationale and modelAnswer.'
    : 'Focus primarily on the uploaded lecture notes and cite slide numbers (e.g., "Slide 3") in every rationale and modelAnswer.'
}
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}

Uploaded Lecture Notes:
"""
${rawText}
"""`;
  }

  return `${sharedHeader}

TASK (ACTIVE-RECALL SPRINT GENERATOR):
Requested itemType formats ONLY: ${effectiveFormats.join(', ')}.
Generate ${count} high-yield UiTM MBBS exam revision items from the notes below.
Return ONLY a valid JSON object matching this exact schema:
${schemaHint}

Lecture notes:
"""
${rawText}
"""`;
}

/**
 * Builds a single-retry repair prompt when Gemini's initial generation output fails strict UiTM JSON validation.
 * @param {{
 *   allowedFormats?: string[];
 *   count?: number;
 *   module?: string;
 *   discipline?: string;
 *   lecture?: string;
 *   sourceLabel?: string;
 *   validationErrors?: string[];
 *   previousOutput?: unknown;
 * }} params
 */
export function buildUitmRepairPrompt({
  allowedFormats = ['mtf', 'sbaq', 'seq'],
  count = 6,
  module = 'CVS',
  discipline = 'ANA',
  lecture = 'Lecture Notes',
  sourceLabel = 'AI Draft',
  validationErrors = [],
  previousOutput = '',
} = {}) {
  const schemaHint = buildUitmSchemaHint({
    module,
    discipline,
    lecture,
    sourceLabel,
  });
  const serializedPrev =
    typeof previousOutput === 'string'
      ? previousOutput.slice(0, 14000)
      : JSON.stringify(previousOutput).slice(0, 14000);

  return `Your previous JSON response FAILED strict UiTM MBBS exam format validation and must be repaired immediately.

${UITM_EXAM_STYLE_RULES}

VALIDATION ERRORS TO FIX:
${validationErrors.map((e, i) => `${i + 1}. ${e}`).join('\n')}

REPAIR INSTRUCTIONS:
- Fix every validation error listed above while preserving accurate medical facts from the previous draft.
- Allowed itemType values ONLY: ${allowedFormats.join(', ')} (up to ${count} items).
- MTF: MUST have strictly 5 statements (A, B, C, D, E) — never 4 or 6 — each with boolean "answer", non-empty "rationale", and non-empty "trapWord" on every false statement.
- SBAQ: MUST have strictly 4 options (A, B, C, D) — never 5 — strictly 1 option with "isCorrect": true, non-empty "why" on all 4 options, and a 1-line "clinicalPearl".
- SEQ: MUST have lettered sub-parts (a), b)...) with explicit mark brackets e.g. "(2 M)" in "stem", non-empty "modelAnswer", and granular "rubricPoints" where EVERY point has "marks" equal to 0.5 or 1 and non-empty "keywords", summing to "totalMarks".
- OSPE: MUST have strictly 3 sub-questions (Q1 identification -> Q2 applied_anatomy/microscopic_features -> Q3 clinical_correlation) summing strictly to 10 marks ("totalMarks": 10), each with granular "rubricPoints" (0.5..2 M) and "keywords".
- Return ONLY the corrected valid JSON object matching this exact schema:
${schemaHint}

Previous malformed output:
"""
${serializedPrev}
"""`;
}

/**
 * Normalizes incoming SEQ/SAQ/PBQ or OSPE grading payload into a unified mark-by-mark rubric array and formatted student response.
 */
export function normalizeGradingInput(body = {}) {
  const rawFormat = String(body.format || body.itemType || 'seq')
    .trim()
    .toLowerCase();
  const isOspe =
    rawFormat === 'ospe' ||
    (Array.isArray(body.subQuestions) && body.subQuestions.length > 0);

  if (isOspe && Array.isArray(body.subQuestions) && body.subQuestions.length > 0) {
    const stationPrompt = String(
      body.stationPrompt || body.stem || 'UiTM 10-Mark OSPE Station'
    ).slice(0, 1800);
    const answersMap =
      body.answers && typeof body.answers === 'object' ? body.answers : {};
    const rubricPoints = [];
    const answerLines = [];

    body.subQuestions.slice(0, 10).forEach((sq, idx) => {
      const qLabel = String(sq?.label || `Q${idx + 1}`).trim();
      const qId = String(sq?.id || qLabel).trim();
      const qPrompt = String(sq?.prompt || '').trim();
      const qExpected = String(sq?.expectedAnswer || sq?.modelAnswer || '').trim();
      const qMarks = Number(sq?.marks) > 0 ? Number(sq.marks) : 1;
      const qKeywords = Array.isArray(sq?.keywords)
        ? sq.keywords.map(String).filter(Boolean)
        : [];
      const studentAns =
        typeof answersMap[qId] === 'string'
          ? answersMap[qId].trim()
          : typeof answersMap[qLabel] === 'string'
            ? answersMap[qLabel].trim()
            : '';

      answerLines.push(`${qLabel}: ${studentAns || '(blank)'}`);

      if (
        body.expandSubRubrics === true &&
        Array.isArray(sq?.rubricPoints) &&
        sq.rubricPoints.length > 0
      ) {
        sq.rubricPoints.forEach((rp) => {
          rubricPoints.push({
            label: `[${qLabel}] ${String(rp?.label || qPrompt).trim()}`,
            marks: Number(rp?.marks) > 0 ? Number(rp.marks) : 1,
            keywords: Array.isArray(rp?.keywords)
              ? rp.keywords.map(String).filter(Boolean)
              : qKeywords,
          });
        });
      } else {
        rubricPoints.push({
          label: `${qLabel} (${qMarks} M): ${qPrompt}${qExpected ? ` — Key: ${qExpected}` : ''}`,
          marks: qMarks,
          keywords: qKeywords,
        });
      }
    });

    const combinedAnswer =
      typeof body.answerText === 'string' && body.answerText.trim()
        ? body.answerText.slice(0, 4000)
        : answerLines.join('\n').slice(0, 4000);

    const hasAnyStudentText =
      (typeof body.answerText === 'string' && body.answerText.trim().length > 0) ||
      Object.values(answersMap).some(
        (v) => typeof v === 'string' && v.trim().length > 0
      );

    return {
      ok: hasAnyStudentText && rubricPoints.length > 0,
      mode: 'ospe',
      stem: stationPrompt,
      answerText: combinedAnswer,
      rubricPoints: rubricPoints.slice(0, 20),
    };
  }

  const answerText =
    typeof body.answerText === 'string' ? body.answerText.slice(0, 4000) : '';
  const rubricPoints = Array.isArray(body.rubricPoints)
    ? body.rubricPoints.slice(0, 20).map((pt, idx) => ({
        label: String(pt?.label || `Point ${idx + 1}`).slice(0, 300),
        marks: Number(pt?.marks) > 0 ? Number(pt.marks) : 1,
        keywords: Array.isArray(pt?.keywords)
          ? pt.keywords.map(String).filter(Boolean).slice(0, 15)
          : [],
      }))
    : [];

  return {
    ok: Boolean(answerText.trim()) && rubricPoints.length > 0,
    mode: isOspe ? 'ospe' : 'seq',
    stem: String(body.stem || body.stationPrompt || '').slice(0, 1800),
    answerText,
    rubricPoints,
  };
}

/**
 * Builds the UiTM MBBS SEQ/SAQ/PBQ & 10-mark OSPE mark-by-mark grading prompt imported by server.js (/api/ai/grade).
 * @param {{
 *   mode?: string;
 *   stem?: string;
 *   answerText?: string;
 *   rubricPoints?: Array<{ label: string; marks: number; keywords?: string[] }>;
 * }} params
 */
export function buildUitmGradingPrompt({
  mode = 'seq',
  stem = '',
  answerText = '',
  rubricPoints = [],
} = {}) {
  const examTypeLabel =
    mode === 'ospe'
      ? 'UiTM MBBS 10-Mark OSPE Station (Q1 Identification -> Q2 Applied Anatomy/Features -> Q3 Clinical Correlation)'
      : 'UiTM MBBS SEQ / SAQ / PBQ Structured Written Question';

  return `You are a strict UiTM MBBS medical examiner grading a student's response mark-by-mark for educational exam revision.
Assessment Type: ${examTypeLabel}

GRADING RULES (UiTM MBBS MARK-BY-MARK RUBRIC LOCK):
1. Evaluate EVERY indexed point in the Mark Scheme Rubric independently (0 .. ${Math.max(0, rubricPoints.length - 1)}). Never award vague impressionistic prose marks.
2. Accept standard medical synonyms, UK/US spelling variants (e.g., ischaemia/ischemia, haemorrhage/hemorrhage, oedema/edema), and standard medical abbreviations (e.g., CN VII, MCA, PMN, BBB, PUJ, VUJ, NKCC2).
3. Reject factually reversed claims or UiTM trap confusions (e.g., swapping ipsilateral vs contralateral, UMN vs LMN, general sensation vs special sensation/taste, arterial vs venous, hyper- vs hypo-).
4. Keep feedback educational for MBBS exam revision only — never provide real-patient clinical diagnosis or medical advice.

Question / Station Prompt:
"""
${stem}
"""

Student Answer:
"""
${answerText}
"""

Mark Scheme Rubric (JSON array, 0-indexed):
${JSON.stringify(rubricPoints)}

Return ONLY a valid JSON object matching this exact schema (with exactly ${rubricPoints.length} entries in "results", one for each index 0..${Math.max(0, rubricPoints.length - 1)}):
{
  "results": [
    {
      "index": 0,
      "hit": true,
      "earnedMarks": 1,
      "feedback": "short 1-line examiner note on which keyword/concept was hit or missed"
    }
  ],
  "missingStep": "single most important missing medical concept or keyword, or empty string if full marks"
}`;
}

/**
 * Builds a single-retry repair prompt if Gemini's grading output is malformed.
 * @param {{
 *   rubricPoints?: Array<{ label: string; marks: number; keywords?: string[] }>;
 *   validationErrors?: string[];
 *   previousOutput?: unknown;
 * }} params
 */
export function buildUitmGradingRepairPrompt({
  rubricPoints = [],
  validationErrors = [],
  previousOutput = '',
} = {}) {
  const serializedPrev =
    typeof previousOutput === 'string'
      ? previousOutput.slice(0, 8000)
      : JSON.stringify(previousOutput).slice(0, 8000);

  return `Your previous UiTM MBBS grading JSON response was malformed and failed validation.

VALIDATION ERRORS:
${validationErrors.map((e, i) => `${i + 1}. ${e}`).join('\n')}

Return ONLY a valid JSON object with:
- "results": array of EXACTLY ${rubricPoints.length} objects covering every index 0..${Math.max(0, rubricPoints.length - 1)}, each having integer "index", boolean "hit", number "earnedMarks" (0 up to that rubric point's marks), and string "feedback".
- "missingStep": string (concise missing concept, or "" if full marks).

Rubric reference:
${JSON.stringify(rubricPoints)}

Previous malformed output:
"""
${serializedPrev}
"""`;
}
