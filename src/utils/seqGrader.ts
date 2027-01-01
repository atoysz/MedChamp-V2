const MEDICAL_SYNONYM_GROUPS: string[][] = [
  ['vagal', 'vagus', 'cn x', 'cn 10', 'tenth cranial nerve', 'parasympathetic'],
  [
    'tpr',
    'svr',
    'total peripheral resistance',
    'systemic vascular resistance',
    'peripheral resistance',
    'vasoconstriction',
    'arteriolar constriction',
    'arteriolar vasoconstriction',
    'afterload',
  ],
  ['heart rate', 'hr', 'tachycardia', 'pulse', 'chronotropy', 'chronotropic'],
  ['cardiac output', 'co'],
  ['stroke volume', 'sv'],
  ['blood pressure', 'bp', 'map', 'mean arterial pressure'],
  ['venous return', 'vr', 'preload', 'venoconstriction'],
  ['edv', 'end diastolic volume', 'preload'],
  ['contractility', 'inotropy', 'inotropic', 'force of contraction'],
  ['calcium', 'ca2', 'ca'],
  ['acetylcholine', 'ach'],
  ['blood brain barrier', 'blood brain', 'bbb'],
  ['fatty acid', 'free fatty acid', 'ffa', 'ffas'],
  ['ketone', 'ketone body', 'ketone bodies', 'hydroxybutyrate', 'acetoacetate'],
  ['co2', 'carbon dioxide', 'pco2', 'paco2', 'hypercapnia'],
  ['ph', 'acidosis', 'acidemia', 'hydrogen', 'proton'],
  ['bpg', '2 3 bpg', 'dpg', '2 3 dpg'],
  ['temp', 'temperature', 'fever', 'pyrexia', 'hyperthermia', 'heat'],
  ['exhale', 'expiration', 'expiratory', 'breathe out'],
  ['helium', 'he'],
  ['kidney', 'renal', 'nephrosclerosis', 'ckd', 'nephropathy'],
  ['heart', 'cardiac', 'lvh', 'heart failure', 'ihd', 'hypertrophy'],
  ['hypertrophy', 'lvh', 'left ventricular hypertrophy'],
  ['stroke', 'cva', 'cerebrovascular accident'],
  ['liver', 'hepatic'],
  ['bile', 'biliary'],
  ['beta', 'beta 1', 'beta1', 'b1'],
  ['alpha', 'alpha 1', 'alpha1', 'a1'],
  ['ferritin', 'iron stores'],
  ['rdw', 'red cell distribution width', 'anisocytosis'],
  ['tibc', 'total iron binding capacity'],
  ['hypovolemic', 'hypovolem', 'hemorrhagic', 'hemorrhag', 'blood loss', 'volume loss'],
  ['sarcoplasmic', 'sarcoplasmic reticulum', 'sr'],
  ['ryanodine', 'ryr', 'ryr1'],
  ['dhp', 'dihydropyridine'],
  ['erythrocyte', 'rbc', 'red blood cell', 'red blood cells'],
  ['dka', 'diabetic ketoacidosis', 'ketoacidosis'],
  ['tmp', 'trimethoprim'],
  ['e coli', 'escherichia coli', 'escherichia'],
  ['fimbriae', 'pili', 'adhesin'],
  ['end arter', 'end artery', 'end arteries'],
  // MBBS OSPE anatomical & clinical abbreviations
  ['pelvi ureteric', 'pelviureteric', 'puj'],
  ['vesicoureteric', 'vuj'],
  ['inferior vena cava', 'vena cava', 'ivc'],
  ['left anterior descending', 'lad'],
  ['right coronary artery', 'rca'],
  ['anterior communicating', 'acoma', 'acom'],
  ['middle cerebral', 'mca'],
  ['subarachnoid', 'sah'],
  // UiTM MBBS microbiology, pathology & neurology synonyms
  ['neutrophil', 'polymorph', 'polymorphonuclear', 'pmn'],
  ['hypoglycorrhachia', 'low glucose', 'reduced glucose', 'low csf glucose'],
  ['high protein', 'elevated protein', 'raised protein'],
  ['streptococcus pneumoniae', 's pneumoniae', 'pneumococcus'],
  ['neisseria meningitidis', 'n meningitidis', 'meningococcus'],
  ['facial nerve', 'cn vii', 'cn 7'],
];

export function normalizeMedicalText(text: string): string {
  return text
    .toLowerCase()
    .replace(/β/g, ' beta ')
    .replace(/α/g, ' alpha ')
    .replace(/γ/g, ' gamma ')
    .replace(/δ/g, ' delta ')
    .replace(/ca\s*(?:2\+|²⁺|\+\+)/g, ' ca2 ')
    .replace(/(?:^|[\s(↑↓/,:;])h(?:\+|⁺)(?=[\s),.;/]|$)/g, ' hydrogen ')
    .replace(/haem/g, 'hem')
    .replace(/oedema/g, 'edema')
    .replace(/anaem/g, 'anem')
    .replace(/volaem/g, 'volem')
    .replace(/oesophag/g, 'esophag')
    .replace(/diarrhoea/g, 'diarrhea')
    .replace(/thalassaem/g, 'thalassem')
    .replace(/ischaem/g, 'ischem')
    .replace(/leukaem/g, 'leukem')
    .replace(/dyspnoea/g, 'dyspnea')
    .replace(/apnoea/g, 'apnea')
    .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const MEDICAL_STEM_RULES: [RegExp, string][] = [
  [/^vag(?:us|al|i|otomic|otomy)$/, 'vag'],
  [/^arteriol(?:ar|es|e)?$/, 'arteriol'],
  [/^vasoconstrict(?:ion|ive|or|ors|ed|ing|s)?$/, 'vasoconstrict'],
  [/^vasodilat(?:ion|ation|or|ors|ed|ing|e|es)?$/, 'vasodilat'],
  [/^venoconstrict(?:ion|ive|ed|ing|s)?$/, 'venoconstrict'],
  [/^contract(?:ility|ile|ion|ions|ed|ing|s)?$/, 'contract'],
  [/^sympathet(?:ic|ics|ically)?$/, 'sympathet'],
  [/^parasympathet(?:ic|ics|ically)?$/, 'parasympathet'],
  [/^barorecept(?:or|ors|ion)?$/, 'barorecept'],
  [/^hypertroph(?:y|ic|ied|ies|ying)?$/, 'hypertroph'],
  [/^proliferat(?:e|es|ed|ing|ion|ive)?$/, 'proliferat'],
  [/^exhal(?:e|es|ed|ing|ation)?$/, 'exhal'],
  [/^expir(?:e|es|ed|ing|ation|atory)?$/, 'expir'],
  [/^esterif(?:y|ies|ied|ying|ication)?$/, 'ester'],
  [/^ester(?:s|ification)?$/, 'ester'],
  [/^tachycard(?:ia|ic)?$/, 'tachycard'],
  [/^bradycard(?:ia|ic)?$/, 'bradycard'],
  [/^hypovolem(?:ia|ic)?$/, 'hypovolem'],
  [/^hemorrhag(?:e|es|ed|ing|ic)?$/, 'hemorrhag'],
  [/^nephrosclero(?:sis|tic)?$/, 'nephrosclero'],
  [/^retinopath(?:y|ic|ies)?$/, 'retinopath'],
  [/^atherosclero(?:sis|tic)?$/, 'atherosclero'],
  [/^ketoacido(?:sis|tic)?$/, 'ketoacido'],
  [/^acid(?:osis|otic|emia|emic)?$/, 'acid'],
  [/^hypercapn(?:ia|ic)?$/, 'hypercapn'],
  [/^hypox(?:ia|ic|emia|emic)?$/, 'hypox'],
  [/^calcul(?:us|i|ous)?$/, 'calcul'],
  [/^unload(?:s|ed|ing)?$/, 'unload'],
  [/^thicken(?:s|ed|ing)?$/, 'thicken'],
  [/^secret(?:e|es|ed|ing|ion|ory)?$/, 'secret'],
  [/^excret(?:e|es|ed|ing|ion|ory)?$/, 'excret'],
  [/^filtrat(?:e|es|ed|ing|ion)?$/, 'filtrat'],
  [/^reabsorb(?:s|ed|ing|ption)?$/, 'reabsorb'],
  [/^inhibit(?:s|ed|ing|ion|or|ors|ory)?$/, 'inhibit'],
  [/^stimulat(?:e|es|ed|ing|ion|ory)?$/, 'stimulat'],
  [/^activat(?:e|es|ed|ing|ion)?$/, 'activat'],
  [/^hypercoagulab(?:le|ility)?$/, 'hypercoag'],
];

const GENERIC_SUFFIXES = [
  'izations',
  'isations',
  'ization',
  'isation',
  'ational',
  'ilities',
  'ibility',
  'ically',
  'ations',
  'ation',
  'ility',
  'ingly',
  'ments',
  'ities',
  'ings',
  'ment',
  'ness',
  'able',
  'ible',
  'ical',
  'ally',
  'eous',
  'ious',
  'tion',
  'sion',
  'ing',
  'ies',
  'ied',
  'ive',
  'ous',
  'ful',
  'al',
  'ic',
  'ed',
  'er',
  'es',
  'ly',
  's',
];

export function stemMedicalWord(word: string): string {
  if (word.length <= 3) return word;
  for (const [pattern, replacement] of MEDICAL_STEM_RULES) {
    if (pattern.test(word)) return replacement;
  }
  if (word.length < 5) return word;
  for (const suffix of GENERIC_SUFFIXES) {
    if (!word.endsWith(suffix)) continue;
    if (suffix === 's' && /(?:ss|us|is|os)$/.test(word)) continue;
    const stem = word.slice(0, -suffix.length);
    if (stem.length >= 3) return stem;
  }
  return word;
}

const NORMALIZED_SYNONYM_GROUPS = MEDICAL_SYNONYM_GROUPS.map((group) =>
  group.map((term) => normalizeMedicalText(term)).filter(Boolean)
);

function expandKeywordCandidates(normKw: string): string[] {
  const candidates = new Set<string>([normKw]);
  const kwStem = normKw.includes(' ') ? null : stemMedicalWord(normKw);
  for (const group of NORMALIZED_SYNONYM_GROUPS) {
    const inGroup = group.some((entry) => {
      if (entry === normKw) return true;
      if (kwStem && !entry.includes(' ') && stemMedicalWord(entry) === kwStem) return true;
      return false;
    });
    if (inGroup) {
      for (const entry of group) candidates.add(entry);
    }
  }
  return Array.from(candidates);
}

function matchesSingleCandidate(
  normAns: string,
  ansTokens: string[],
  ansTokenSet: Set<string>,
  ansStemSet: Set<string>,
  cand: string
): boolean {
  if (!cand) return false;
  if (!cand.includes(' ')) {
    // Guard short tokens (<= 3 chars, e.g. hr, co, ph, tpr, ca2, 13) with strict word boundaries
    if (cand.length <= 3) {
      return ansTokenSet.has(cand);
    }
    if (normAns.includes(cand)) return true;
    const candStem = stemMedicalWord(cand);
    if (ansStemSet.has(candStem)) return true;
    return ansTokens.some((tok) => tok.length >= 4 && tok.startsWith(cand));
  }

  // Multi-word candidate: exact bounded phrase OR every component token matches flexibly
  if (` ${normAns} `.includes(` ${cand} `)) return true;
  const parts = cand.split(' ').filter(Boolean);
  return parts.every((part) => {
    if (part.length <= 3) return ansTokenSet.has(part);
    const partStem = stemMedicalWord(part);
    return (
      ansTokenSet.has(part) ||
      ansStemSet.has(partStem) ||
      ansTokens.some((tok) => tok.length >= 4 && tok.startsWith(part))
    );
  });
}

export function matchesKeywordFlexibly(answerText: string, keyword: string): boolean {
  const normAns = normalizeMedicalText(answerText);
  const normKw = normalizeMedicalText(keyword);
  if (!normAns || !normKw) return false;

  const ansTokens = normAns.split(' ').filter(Boolean);
  const ansTokenSet = new Set(ansTokens);
  const ansStemSet = new Set(ansTokens.map((t) => stemMedicalWord(t)));

  const candidates = expandKeywordCandidates(normKw);
  return candidates.some((cand) =>
    matchesSingleCandidate(normAns, ansTokens, ansTokenSet, ansStemSet, cand)
  );
}

/**
 * Reads the paper total stated in a SEQ prompt, e.g.
 * "(a) ... (2 M)\n(b) ... (4 M)" => 6. Only top-level parts "(a)", "(b)", ...
 * are counted (the last "(N M)" on each line). Returns undefined when any
 * part has no stated mark, so callers fall back to the rubric sum.
 */
export function parseSeqStatedMarks(prompt: string | undefined | null): number | undefined {
  if (!prompt) return undefined;
  const lines = prompt.split(/\r?\n/).filter((l) => /^\s*\(?[a-z]\)/i.test(l));
  if (lines.length === 0) return undefined;
  let total = 0;
  for (const line of lines) {
    const ms = [...line.matchAll(/\((\d+(?:\.\d+)?)\s*M\)/gi)];
    if (ms.length === 0) return undefined;
    total += Number(ms[ms.length - 1][1]);
  }
  return total > 0 ? Math.round(total * 100) / 100 : undefined;
}

export interface LocalSeqPointGrade {
  index: number;
  hit: boolean;
  feedback: string;
  matchedKeywords: string[];
  missingKeywords: string[];
}

function canonicalConceptKey(keyword: string): string {
  const normKw = normalizeMedicalText(keyword);
  if (!normKw) return '';
  const candidates = expandKeywordCandidates(normKw);
  return candidates.slice().sort().join('|');
}

export function gradeSeqLocally(
  answerText: string,
  rubricPoints: { label: string; marks: number; keywords: string[] }[]
): { results: LocalSeqPointGrade[]; score: number; total: number } {
  const hasAnswer = answerText.trim().length > 0;
  let score = 0;
  let total = 0;
  const results = rubricPoints.map((pt, index) => {
    total = Math.round((total + pt.marks) * 100) / 100;
    const kws = pt.keywords.map((k) => k.trim()).filter(Boolean);
    const matched = hasAnswer ? kws.filter((k) => matchesKeywordFlexibly(answerText, k)) : [];
    const matchedSet = new Set(matched);

    // Prevent duplicate synonyms inside the same rubric point (e.g. "bbb" + "blood-brain")
    // from double-counting as multiple distinct concepts toward the 50% hit threshold.
    const totalConceptGroups = new Set(kws.map(canonicalConceptKey).filter(Boolean)).size;
    const matchedConceptGroups = new Set(
      matched.map(canonicalConceptKey).filter(Boolean)
    ).size;
    const rawThreshold = kws.length <= 1 ? 1 : Math.ceil(kws.length * 0.5);
    const conceptThreshold =
      totalConceptGroups <= 1 ? 1 : Math.ceil(totalConceptGroups * 0.5);

    const hit =
      hasAnswer &&
      matched.length >= rawThreshold &&
      matchedConceptGroups >= conceptThreshold;
    if (hit) score = Math.round((score + pt.marks) * 100) / 100;
    const missing = kws.filter((k) => !matchedSet.has(k));
    return {
      index,
      hit,
      matchedKeywords: matched,
      missingKeywords: missing,
      feedback: hit
        ? `Matched: ${matched.slice(0, 3).join(', ')}`
        : `Missing ${missing.slice(0, 3).length === 1 ? 'keyword' : 'keywords'}: ${missing.slice(0, 3).join(', ')}`,
    };
  });
  return { results, score, total };
}
