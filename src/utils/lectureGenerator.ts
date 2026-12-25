import {
  MODULE_MAP,
  VALID_DISCIPLINES,
  VALID_MODULES,
  makeLectureId,
} from '../data/taxonomy';
import type {
  ClashCard,
  DisciplineId,
  FlashcardCard,
  ModuleId,
  MtfCard,
  MtfStatement,
  OspeDiagramId,
  OspeLabRow,
  OspePin,
  OspeSubQuestion,
  SbaqCard,
  SbaqOption,
  SeqCard,
  SeqRubricItem,
  StudyCard,
  StudyFormat,
} from '../types/medchamp';
import type { ExtractedSlide } from './pdfExtractor';

interface SlideFact {
  pageNumber: number;
  heading: string;
  subject: string;
  sentence: string;
  keywords: string[];
}

const POLARITY_SWAPS: [RegExp, string, string][] = [
  [/\bincreases\b/i, 'decreases', 'decreases'],
  [/\bincreased\b/i, 'decreased', 'decreased'],
  [/\bincrease\b/i, 'decrease', 'decrease'],
  [/\bdecreases\b/i, 'increases', 'increases'],
  [/\bdecreased\b/i, 'increased', 'increased'],
  [/\bdecrease\b/i, 'increase', 'increase'],
  [/\banterior\b/i, 'posterior', 'posterior'],
  [/\bposterior\b/i, 'anterior', 'anterior'],
  [/\bsuperior\b/i, 'inferior', 'inferior'],
  [/\binferior\b/i, 'superior', 'superior'],
  [/\bproximal\b/i, 'distal', 'distal'],
  [/\bdistal\b/i, 'proximal', 'proximal'],
  [/\bleft\b/i, 'right', 'right'],
  [/\bright\b/i, 'left', 'left'],
  [/\binhibits\b/i, 'activates', 'activates'],
  [/\binhibited\b/i, 'activated', 'activated'],
  [/\binhibit\b/i, 'stimulate', 'stimulate'],
  [/\bactivates\b/i, 'inhibits', 'inhibits'],
  [/\bstimulates\b/i, 'inhibits', 'inhibits'],
  [/\bblocks\b/i, 'stimulates', 'stimulates'],
  [/\bhigh\b/i, 'low', 'low'],
  [/\blow\b/i, 'high', 'high'],
  [/\belevated\b/i, 'reduced', 'reduced'],
  [/\breduced\b/i, 'elevated', 'elevated'],
  [/\barterial\b/i, 'venous', 'venous'],
  [/\bvenous\b/i, 'arterial', 'arterial'],
  [/\bsympathetic\b/i, 'parasympathetic', 'parasympathetic'],
  [/\bparasympathetic\b/i, 'sympathetic', 'sympathetic'],
  [/\bgram-positive\b/i, 'gram-negative', 'gram-negative'],
  [/\bgram-negative\b/i, 'gram-positive', 'gram-positive'],
  [/\bhyper([a-z]{4,})\b/i, 'hypo$1', 'hypo-'],
  [/\bhypo([a-z]{4,})\b/i, 'hyper$1', 'hyper-'],
  [/\bprimary\b/i, 'secondary', 'secondary'],
  [/\bsecondary\b/i, 'primary', 'primary'],
  [/\breversible\b/i, 'irreversible', 'irreversible'],
  [/\birreversible\b/i, 'reversible', 'reversible'],
  [/\bextracellular\b/i, 'intracellular', 'intracellular'],
  [/\bintracellular\b/i, 'extracellular', 'extracellular'],
  [/\bexogenous\b/i, 'endogenous', 'endogenous'],
  [/\bendogenous\b/i, 'exogenous', 'exogenous'],
];

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'being', 'below', 'between', 'could', 'during',
  'every', 'first', 'found', 'given', 'having', 'including', 'into', 'itself', 'known',
  'large', 'later', 'leads', 'likely', 'mainly', 'major', 'makes', 'more', 'most',
  'often', 'other', 'over', 'parts', 'phase', 'plays', 'present', 'presents', 'range',
  'related', 'shows', 'since', 'small', 'some', 'state', 'still', 'study', 'such',
  'table', 'their', 'there', 'these', 'things', 'think', 'those', 'through', 'total',
  'under', 'until', 'using', 'usually', 'where', 'which', 'while', 'within', 'without',
  'would', 'years', 'slide', 'lecture', 'notes', 'page',
]);

const FACT_VERB_RE =
  /\b(is|are|was|were|causes?|inhibits?|activates?|stimulates?|blocks?|increases?|decreases?|reduces?|raises?|produces?|located|found|consists?|contains?|characterized|defined|mediated|associated|leads?|results?|converts?|binds?|prevents?|treats?|requires?|secretes?|forms?|supplies?|drains?)\b/i;

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOP_WORDS.has(w) && !/^\d+$/.test(w));
  return Array.from(new Set(words)).slice(0, 6);
}

function normalizeBullet(line: string): string {
  return line
    .replace(/^[•●▪▸‣\-–—*]+\s*/, '')
    .replace(/^\d+[.)]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickHeading(pageLines: string[], pageNumber: number): string {
  const candidate = pageLines.find(
    (l) => l.length >= 4 && l.length <= 78 && !/^(page|slide|\d+)\b/i.test(l)
  );
  if (!candidate) return `Slide ${pageNumber}`;
  return candidate
    .replace(/^[•●▪\-–—*:\s]+/, '')
    .replace(/[:\s]+$/, '')
    .slice(0, 72);
}

function extractSubject(sentence: string, fallback: string): string {
  const colonIdx = sentence.indexOf(':');
  if (colonIdx > 2 && colonIdx < 42) {
    return sentence.slice(0, colonIdx).trim();
  }
  const verbMatch = sentence.match(FACT_VERB_RE);
  if (verbMatch && verbMatch.index && verbMatch.index > 3 && verbMatch.index < 46) {
    return sentence
      .slice(0, verbMatch.index)
      .replace(/^(the|a|an)\s+/i, '')
      .trim();
  }
  return fallback;
}

function mutateStatementFalse(
  fact: SlideFact,
  otherFacts: SlideFact[]
): { text: string; trapWord: string; rationale: string } {
  for (const [re, replacement, label] of POLARITY_SWAPS) {
    const match = fact.sentence.match(re);
    if (match) {
      const mutated = fact.sentence.replace(re, (m) => {
        const replaced = m.replace(re, replacement);
        return m[0] === m[0].toUpperCase() && replaced[0]
          ? replaced[0].toUpperCase() + replaced.slice(1)
          : replaced;
      });
      if (mutated !== fact.sentence) {
        return {
          text: mutated,
          trapWord: label,
          rationale: `False (Slide ${fact.pageNumber}): "${fact.sentence.slice(0, 120)}"`,
        };
      }
    }
  }

  const alt = otherFacts.find(
    (f) =>
      f.subject.length >= 3 &&
      f.subject.toLowerCase() !== fact.subject.toLowerCase() &&
      fact.sentence.toLowerCase().startsWith(fact.subject.toLowerCase())
  );
  if (alt && fact.subject.length >= 3) {
    const swapped = alt.subject + fact.sentence.slice(fact.subject.length);
    return {
      text: swapped,
      trapWord: alt.subject,
      rationale: `False (Slide ${fact.pageNumber}): Applies to ${fact.subject}, not ${alt.subject}.`,
    };
  }

  const negated = fact.sentence.match(/\bis\b/i)
    ? fact.sentence.replace(/\bis\b/i, 'is NOT')
    : fact.sentence.match(/\bare\b/i)
      ? fact.sentence.replace(/\bare\b/i, 'are NOT')
      : `NOT true according to lecture: ${fact.sentence}`;
  return {
    text: negated,
    trapWord: 'NOT',
    rationale: `False (Slide ${fact.pageNumber}): Lecture states "${fact.sentence.slice(0, 120)}"`,
  };
}

function collectFacts(pages: ExtractedSlide[]): SlideFact[] {
  const facts: SlideFact[] = [];
  const seen = new Set<string>();

  for (const page of pages) {
    const rawLines = page.text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length >= 10);
    const heading = pickHeading(rawLines, page.pageNumber);

    const candidates: string[] = [];
    for (const ln of rawLines) {
      const clean = normalizeBullet(ln);
      if (clean.length < 22 || clean.length > 260) continue;
      if (
        /^(objectives?|references?|thank you|outline|contents?|copyright|http)/i.test(
          clean
        )
      ) {
        continue;
      }
      const parts = clean
        .split(/(?<=[.;])\s+(?=[A-Z])/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 22 && s.length <= 210);
      candidates.push(...(parts.length ? parts : [clean]));
    }

    for (const sent of candidates) {
      const key = sent.toLowerCase().slice(0, 60);
      if (seen.has(key)) continue;
      const isUseful =
        FACT_VERB_RE.test(sent) || sent.includes(':') || /\d/.test(sent);
      if (!isUseful) continue;
      seen.add(key);
      const formatted = /[.!?]$/.test(sent) ? sent : `${sent}.`;
      facts.push({
        pageNumber: page.pageNumber,
        heading,
        subject: extractSubject(sent, heading),
        sentence: formatted,
        keywords: extractKeywords(sent),
      });
    }
  }

  return facts;
}

interface DraftMeta {
  module: ModuleId;
  discipline: DisciplineId;
  lectureId: string;
  lectureTitle: string;
  sourceTag: string;
}

function buildMtfDraft(
  group: SlideFact[],
  allFacts: SlideFact[],
  meta: DraftMeta,
  idx: number,
  ts: number
): MtfCard {
  const labels: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];
  // Enforce strictly 5 statements (A-E) per MBBS MTF spec
  const paddedGroup: SlideFact[] = [];
  for (let i = 0; i < 5; i += 1) {
    paddedGroup.push(group[i % group.length]);
  }

  const statements: MtfStatement[] = paddedGroup.map((fact, sIdx) => {
    const makeFalse = (sIdx + idx) % 2 === 1 || sIdx >= group.length;
    if (makeFalse) {
      const mutated = mutateStatementFalse(fact, allFacts);
      return {
        id: `pdf-mtf-s-${ts}-${idx}-${sIdx}`,
        label: labels[sIdx],
        text: mutated.text,
        isTrue: false,
        trapWord: mutated.trapWord,
        rationale: mutated.rationale,
      };
    }
    return {
      id: `pdf-mtf-s-${ts}-${idx}-${sIdx}`,
      label: labels[sIdx],
      text: fact.sentence,
      isTrue: true,
      rationale: `True (Slide ${fact.pageNumber}): Directly stated in uploaded lecture notes.`,
    };
  });

  const topicHeading = group[0]?.heading || meta.lectureTitle;
  const pageNums = Array.from(new Set(group.map((g) => g.pageNumber))).sort(
    (a, b) => a - b
  );

  return {
    id: `pdf-mtf-${ts}-${idx}`,
    format: 'MTF',
    module: meta.module,
    discipline: meta.discipline,
    semester: MODULE_MAP[meta.module].semester,
    lectureId: meta.lectureId,
    lectureTitle: meta.lectureTitle,
    sourceTag: meta.sourceTag,
    title: `${topicHeading.slice(0, 62)} (MTF ${idx + 1})`,
    verification: 'AI Draft',
    highYield: true,
    due: true,
    weak: false,
    stem: `Regarding ${topicHeading} (Slides ${pageNums.join(', ')}):`,
    statements,
  };
}

function buildSbaqDraft(
  target: SlideFact,
  distractors: SlideFact[],
  meta: DraftMeta,
  idx: number,
  ts: number
): SbaqCard {
  const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  const colonIdx = target.sentence.indexOf(':');
  const verbMatch = target.sentence.match(FACT_VERB_RE);

  let clueText = target.sentence;
  let answerText = target.subject;

  if (colonIdx > 2 && colonIdx < 45) {
    answerText = target.sentence.slice(0, colonIdx).trim();
    clueText = target.sentence.slice(colonIdx + 1).trim();
  } else if (
    verbMatch &&
    verbMatch.index &&
    verbMatch.index > 3 &&
    verbMatch.index < 45
  ) {
    answerText = target.sentence.slice(0, verbMatch.index).trim();
    clueText = `Which concept from Slide ${target.pageNumber} ${target.sentence
      .slice(verbMatch.index)
      .replace(/\.$/, '')}?`;
  }

  const useReverse = answerText.length < 3 || answerText.length > 70;
  const finalOptionsRaw: { text: string; isCorrect: boolean; why: string }[] = [];

  if (useReverse) {
    finalOptionsRaw.push({
      text: target.sentence,
      isCorrect: true,
      why: `Correct (Slide ${target.pageNumber}): Explicitly stated in this lecture.`,
    });
    for (const d of distractors.slice(0, 3)) {
      const m = mutateStatementFalse(d, [target, ...distractors]);
      finalOptionsRaw.push({
        text: m.text,
        isCorrect: false,
        why: m.rationale,
      });
    }
    while (finalOptionsRaw.length < 4) {
      const m = mutateStatementFalse(target, distractors);
      finalOptionsRaw.push({
        text: `${m.text} (${finalOptionsRaw.length})`,
        isCorrect: false,
        why: m.rationale,
      });
    }
  } else {
    finalOptionsRaw.push({
      text: answerText,
      isCorrect: true,
      why: `Correct (Slide ${target.pageNumber}): Matches "${target.sentence.slice(0, 95)}"`,
    });
    const usedLabels = new Set([answerText.toLowerCase()]);
    for (const d of distractors) {
      if (finalOptionsRaw.length >= 4) break;
      const cand = d.subject.trim();
      if (
        cand.length < 3 ||
        cand.length > 70 ||
        usedLabels.has(cand.toLowerCase())
      ) {
        continue;
      }
      usedLabels.add(cand.toLowerCase());
      finalOptionsRaw.push({
        text: cand,
        isCorrect: false,
        why: `Slide ${d.pageNumber} links ${cand} with: "${d.sentence.slice(0, 75)}"`,
      });
    }
    while (finalOptionsRaw.length < 4) {
      finalOptionsRaw.push({
        text: `Alternative from ${target.heading} (${finalOptionsRaw.length})`,
        isCorrect: false,
        why: `Not supported by Slide ${target.pageNumber}.`,
      });
    }
  }

  const rotateBy = idx % 4;
  const rotated = [
    ...finalOptionsRaw.slice(rotateBy),
    ...finalOptionsRaw.slice(0, rotateBy),
  ].slice(0, 4);

  const options: SbaqOption[] = rotated.map((o, i) => ({
    letter: letters[i],
    text: o.text,
    rationale: o.why,
  }));
  const correctIdx = rotated.findIndex((o) => o.isCorrect);
  const correctLetter = letters[correctIdx >= 0 ? correctIdx : 0];

  return {
    id: `pdf-sbaq-${ts}-${idx}`,
    format: 'SBAQ',
    module: meta.module,
    discipline: meta.discipline,
    semester: MODULE_MAP[meta.module].semester,
    lectureId: meta.lectureId,
    lectureTitle: meta.lectureTitle,
    sourceTag: meta.sourceTag,
    title: `${target.heading.slice(0, 62)} (BAQ ${idx + 1})`,
    verification: 'AI Draft',
    highYield: true,
    due: true,
    weak: false,
    vignette: useReverse
      ? `Based strictly on ${meta.lectureTitle} (Slide ${target.pageNumber} — ${target.heading}):`
      : `From ${meta.lectureTitle} (Slide ${target.pageNumber}): ${clueText}`,
    question: useReverse
      ? 'Which statement is CORRECT according to this lecture note?'
      : 'Which SINGLE BEST answer matches this lecture note?',
    options,
    correctLetter,
    clinicalPearl: `Localised to Slide ${target.pageNumber} of ${meta.lectureTitle}. Verify before marking Verified.`,
  };
}

function buildSeqDraft(
  page: ExtractedSlide,
  pageFacts: SlideFact[],
  meta: DraftMeta,
  idx: number,
  ts: number
): SeqCard {
  const heading =
    pageFacts[0]?.heading ||
    pickHeading(page.text.split('\n'), page.pageNumber);
  const rubric: SeqRubricItem[] = pageFacts.slice(0, 4).map((f, rIdx) => ({
    id: `pdf-seq-r-${ts}-${idx}-${rIdx}`,
    label: f.sentence.slice(0, 140),
    marks: 1,
    keywords: f.keywords.length ? f.keywords.slice(0, 4) : ['slide'],
  }));

  return {
    id: `pdf-seq-${ts}-${idx}`,
    format: 'SEQ',
    kind: idx % 2 === 0 ? 'SEQ' : 'SAQ',
    module: meta.module,
    discipline: meta.discipline,
    semester: MODULE_MAP[meta.module].semester,
    lectureId: meta.lectureId,
    lectureTitle: meta.lectureTitle,
    sourceTag: meta.sourceTag,
    title: `${heading.slice(0, 62)} (Slide ${page.pageNumber} SEQ)`,
    verification: 'AI Draft',
    highYield: true,
    due: true,
    weak: false,
    totalMarks: rubric.length,
    prompt: `Based on Slide ${page.pageNumber} (${heading}) of ${meta.lectureTitle}:\nState ${rubric.length} key facts or mechanisms covered in this section. (${rubric.length} marks)`,
    modelAnswer: rubric.map((p, i) => `${i + 1}. ${p.label}`).join('\n'),
    rubric,
  };
}

function buildClashDraft(
  facts: SlideFact[],
  meta: DraftMeta,
  ts: number
): ClashCard | null {
  const uniqueBySubject = new Map<string, SlideFact>();
  for (const f of facts) {
    const key = f.subject.toLowerCase();
    if (
      f.subject.length >= 3 &&
      f.subject.length <= 42 &&
      !uniqueBySubject.has(key)
    ) {
      uniqueBySubject.set(key, f);
    }
    if (uniqueBySubject.size >= 5) break;
  }
  const picked = Array.from(uniqueBySubject.values());
  if (picked.length < 3) return null;

  return {
    id: `pdf-clash-${ts}`,
    format: 'CLASH',
    module: meta.module,
    discipline: meta.discipline,
    semester: MODULE_MAP[meta.module].semester,
    lectureId: meta.lectureId,
    lectureTitle: meta.lectureTitle,
    sourceTag: meta.sourceTag,
    title: `${meta.lectureTitle.slice(0, 58)} — Compare & Clash`,
    verification: 'AI Draft',
    highYield: true,
    due: true,
    weak: false,
    deckTitle: `${meta.lectureTitle} — Key Concept Comparison`,
    columns: ['Slide Fact', 'Source Slide'],
    rows: picked.map((f) => ({
      entity: f.subject,
      columns: {
        'Slide Fact': f.sentence.slice(0, 140),
        'Source Slide': `Slide ${f.pageNumber} (${f.heading.slice(0, 32)})`,
      },
      confusableNote: `Review Slide ${f.pageNumber} to avoid mixing up ${f.subject}.`,
    })),
    clues: picked.slice(0, 4).map((f, cIdx) => ({
      id: `pdf-clash-c-${ts}-${cIdx}`,
      prompt: f.sentence.replace(
        new RegExp(f.subject.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'),
        '_____'
      ),
      correctEntity: f.subject,
      explanation: `Slide ${f.pageNumber}: ${f.sentence.slice(0, 120)}`,
    })),
    summaryTip: `Compare side-by-side definitions from ${meta.lectureTitle}.`,
  };
}

function buildFlashcardDraft(
  fact: SlideFact,
  meta: DraftMeta,
  idx: number,
  ts: number
): FlashcardCard {
  const preferCloze = idx % 2 === 1;
  let cardStyle: 'flip' | 'cloze' = 'flip';
  let frontPrompt = `What is the key fact about ${fact.subject}? (${fact.heading})`;
  let clozeTemplate: string | undefined;
  const backExplanation = `${fact.sentence} (Slide ${fact.pageNumber})`;
  const hint = `Topic: ${fact.heading} (Slide ${fact.pageNumber})`;
  const pearl = `Localised to Slide ${fact.pageNumber} of ${meta.lectureTitle}.`;

  if (preferCloze) {
    const targetTerm =
      fact.keywords.find(
        (kw) => kw.length >= 5 && fact.sentence.toLowerCase().includes(kw)
      ) ||
      (fact.subject.length >= 4 &&
      fact.subject.length <= 36 &&
      fact.sentence.toLowerCase().includes(fact.subject.toLowerCase())
        ? fact.subject
        : '');

    if (targetTerm) {
      const escaped = targetTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const clozeFront = fact.sentence.replace(
        new RegExp(`\\b${escaped}\\b`, 'i'),
        (m) => `{{${m}}}`
      );
      if (clozeFront.includes('{{')) {
        cardStyle = 'cloze';
        frontPrompt = `${fact.heading} (Slide ${fact.pageNumber})`;
        clozeTemplate = clozeFront;
      }
    }
  }

  return {
    id: `pdf-fc-${ts}-${idx}`,
    format: 'FLASHCARD',
    module: meta.module,
    discipline: meta.discipline,
    semester: MODULE_MAP[meta.module].semester,
    lectureId: meta.lectureId,
    lectureTitle: meta.lectureTitle,
    sourceTag: meta.sourceTag,
    title: `${fact.subject.slice(0, 56)} (${
      cardStyle === 'cloze' ? 'Cloze' : 'Card'
    } ${idx + 1})`,
    verification: 'AI Draft',
    highYield: true,
    due: true,
    weak: false,
    cardStyle,
    frontPrompt,
    clozeTemplate,
    backExplanation,
    hint,
    pearl,
  };
}

export function generateFromLectureNotes(params: {
  pages: ExtractedSlide[];
  fileName: string;
  lectureTitle: string;
  module: ModuleId;
  discipline: DisciplineId;
  formats: StudyFormat[];
  count: number;
}): StudyCard[] {
  const { pages, fileName, lectureTitle, module, discipline, formats, count } =
    params;
  const safeLecture =
    lectureTitle.trim().slice(0, 140) || 'Uploaded Lecture Notes';
  const sourceTag = `PDF: ${fileName.replace(/\.[^.]+$/, '')}`.slice(0, 80);
  const meta: DraftMeta = {
    module,
    discipline,
    lectureId: makeLectureId(module, safeLecture),
    lectureTitle: safeLecture,
    sourceTag,
  };

  const activeFormats: StudyFormat[] = formats.length
    ? formats
    : ['MTF', 'SBAQ'];
  const facts = collectFacts(pages);
  if (facts.length === 0) {
    throw new Error(
      'Could not find enough structured sentences on these slides. Try a wider slide range, run OCR on scanned slides, or use AI generation.'
    );
  }

  const ts = Date.now();
  const results: StudyCard[] = [];
  const wantsMtf = activeFormats.includes('MTF');
  const wantsSbaq = activeFormats.includes('SBAQ');
  const wantsSeq = activeFormats.includes('SEQ');
  const wantsClash = activeFormats.includes('CLASH');
  const wantsFlashcard = activeFormats.includes('FLASHCARD');

  const slideGroups = pages
    .map((p) => ({
      page: p,
      facts: facts.filter((f) => f.pageNumber === p.pageNumber),
    }))
    .filter((g) => g.facts.length >= 2);

  if (wantsClash && results.length < count) {
    const clash = buildClashDraft(facts, meta, ts);
    if (clash) results.push(clash);
  }

  let mtfIdx = 0;
  let sbaqIdx = 0;
  let seqIdx = 0;
  let flashIdx = 0;
  let factCursor = 0;
  let slideCursor = 0;
  let guard = 0;

  while (results.length < count && guard < 40) {
    guard += 1;
    let added = false;

    if (wantsMtf && results.length < count && facts.length >= 3) {
      const slice: SlideFact[] = [];
      for (let i = 0; i < Math.min(5, facts.length); i += 1) {
        slice.push(facts[(factCursor + i) % facts.length]);
      }
      factCursor = (factCursor + 3) % facts.length;
      results.push(buildMtfDraft(slice, facts, meta, mtfIdx, ts));
      mtfIdx += 1;
      added = true;
    }

    if (wantsSbaq && results.length < count) {
      const target = facts[(sbaqIdx * 2) % facts.length];
      const distractors = facts.filter((f) => f !== target);
      results.push(buildSbaqDraft(target, distractors, meta, sbaqIdx, ts));
      sbaqIdx += 1;
      added = true;
    }

    if (wantsSeq && results.length < count && slideGroups.length > 0) {
      const g = slideGroups[slideCursor % slideGroups.length];
      slideCursor += 1;
      results.push(buildSeqDraft(g.page, g.facts, meta, seqIdx, ts));
      seqIdx += 1;
      added = true;
    }

    if (wantsFlashcard && results.length < count) {
      const target = facts[flashIdx % facts.length];
      results.push(buildFlashcardDraft(target, meta, flashIdx, ts));
      flashIdx += 1;
      added = true;
    }

    if (!added) break;
  }

  return results.slice(0, count);
}

/**
 * Safely normalizes raw AI-generated JSON items (both V1 server schema and V2 StudyCard schema)
 * into strictly validated V2 StudyCard objects.
 */
export function convertAiItemsToStudyCards(
  rawItems: unknown[],
  defaults: {
    module: ModuleId;
    discipline: DisciplineId;
    lectureTitle: string;
    sourceTag: string;
  }
): StudyCard[] {
  const ts = Date.now();
  const cards: StudyCard[] = [];

  rawItems.forEach((raw, idx) => {
    if (!raw || typeof raw !== 'object') return;
    const item = raw as Record<string, unknown>;
    const modRaw = String(item.module || defaults.module).toUpperCase() as ModuleId;
    const mod: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : defaults.module;
    const discRaw = String(
      item.discipline || defaults.discipline
    ).toUpperCase() as DisciplineId;
    const disc: DisciplineId = VALID_DISCIPLINES.has(discRaw)
      ? discRaw
      : defaults.discipline;
    const lectureTitle =
      String(item.lectureTitle || item.lecture || defaults.lectureTitle).trim() ||
      defaults.lectureTitle;
    const lectureId = makeLectureId(mod, lectureTitle);
    const sourceTag =
      String(item.sourceTag || defaults.sourceTag).trim() || defaults.sourceTag;
    const title = String(item.title || `${mod} AI Draft ${idx + 1}`).trim();
    const semester = MODULE_MAP[mod].semester;

    const rawType = String(item.format || item.itemType || 'flashcard').toUpperCase();
    const payload = (
      item.payload && typeof item.payload === 'object' ? item.payload : item
    ) as Record<string, unknown>;

    const base = {
      module: mod,
      discipline: disc,
      semester,
      lectureId,
      lectureTitle,
      sourceTag,
      title,
      verification: 'AI Draft' as const,
      highYield: true,
      due: true,
      weak: false,
    };

    if (rawType === 'MTF' || rawType === 'MCQ') {
      const labels: Array<'A' | 'B' | 'C' | 'D' | 'E'> = [
        'A',
        'B',
        'C',
        'D',
        'E',
      ];
      const rawStmts = Array.isArray(payload.statements) ? payload.statements : [];
      const statements: MtfStatement[] = labels.map((label, sIdx) => {
        const s = (rawStmts[sIdx] || {}) as Record<string, unknown>;
        return {
          id: `ai-mtf-s-${ts}-${idx}-${sIdx}`,
          label,
          text:
            String(s.text || '').trim() ||
            `Statement ${label} (review against lecture notes)`,
          isTrue:
            typeof s.isTrue === 'boolean'
              ? s.isTrue
              : Boolean(s.answer),
          trapWord: s.trapWord ? String(s.trapWord) : undefined,
          rationale:
            String(s.rationale || '').trim() || 'Verify against lecture slides.',
        };
      });
      cards.push({
        ...base,
        id: `ai-mtf-${ts}-${idx}`,
        format: 'MTF',
        stem: String(payload.stem || title),
        statements,
      });
      return;
    }

    if (rawType === 'SBAQ' || rawType === 'SBA' || rawType === 'BAQ') {
      const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
      const rawOpts = Array.isArray(payload.options) ? payload.options : [];
      let correctLetter: 'A' | 'B' | 'C' | 'D' = 'A';
      if (
        typeof payload.correctLetter === 'string' &&
        ['A', 'B', 'C', 'D'].includes(payload.correctLetter.toUpperCase())
      ) {
        correctLetter = payload.correctLetter.toUpperCase() as
          | 'A'
          | 'B'
          | 'C'
          | 'D';
      }
      const options: SbaqOption[] = letters.map((letter, oIdx) => {
        const o = (rawOpts[oIdx] || {}) as Record<string, unknown>;
        if (o.isCorrect === true) correctLetter = letter;
        return {
          letter,
          text: String(o.text || `Option ${letter}`).trim(),
          rationale:
            String(o.rationale || o.why || '').trim() ||
            'Verify rationale against lecture notes.',
        };
      });
      cards.push({
        ...base,
        id: `ai-sbaq-${ts}-${idx}`,
        format: 'SBAQ',
        vignette: String(payload.vignette || title),
        question: String(
          payload.question || 'What is the single best answer?'
        ),
        options,
        correctLetter,
        clinicalPearl:
          String(payload.clinicalPearl || '').trim() ||
          'Verify key differentiating clue against lecture slides.',
      });
      return;
    }

    if (rawType === 'SEQ' || rawType === 'SAQ' || rawType === 'PBQ') {
      const rawRubric = Array.isArray(payload.rubric)
        ? payload.rubric
        : Array.isArray(payload.rubricPoints)
          ? payload.rubricPoints
          : [];
      const rubric: SeqRubricItem[] = (
        rawRubric.length > 0
          ? rawRubric
          : [{ label: 'Core mechanism or structure', marks: 2, keywords: ['mechanism'] }]
      ).map((pt, rIdx) => {
        const p = (pt || {}) as Record<string, unknown>;
        const kws = Array.isArray(p.keywords)
          ? p.keywords.map((k) => String(k).trim()).filter(Boolean)
          : ['concept'];
        const parsedMarks = Number(p.marks);
        return {
          id: `ai-seq-r-${ts}-${idx}-${rIdx}`,
          label: String(p.label || `Point ${rIdx + 1}`).trim(),
          marks:
            Number.isFinite(parsedMarks) && parsedMarks > 0
              ? Math.round(parsedMarks * 100) / 100
              : 1,
          keywords: kws.length ? kws : ['concept'],
        };
      });
      const totalMarks =
        Math.round(rubric.reduce((sum, r) => sum + r.marks, 0) * 100) / 100;
      cards.push({
        ...base,
        id: `ai-seq-${ts}-${idx}`,
        format: 'SEQ',
        kind:
          payload.kind === 'SAQ' || payload.kind === 'PBQ'
            ? payload.kind
            : 'SEQ',
        prompt: String(payload.prompt || payload.stem || title),
        modelAnswer: String(
          payload.modelAnswer || 'Review lecture slides for full model answer.'
        ),
        totalMarks,
        rubric,
      });
      return;
    }

    if (rawType === 'CLASH') {
      const columns = Array.isArray(payload.columns)
        ? payload.columns.map(String).filter(Boolean)
        : ['Key Feature'];
      const rawRows = Array.isArray(payload.rows) ? payload.rows : [];
      const rows =
        rawRows.length >= 2
          ? rawRows.map((r) => {
              const row = (r || {}) as Record<string, unknown>;
              return {
                entity: String(row.entity || 'Entity'),
                columns:
                  row.columns && typeof row.columns === 'object'
                    ? (row.columns as Record<string, string>)
                    : { [columns[0] || 'Key Feature']: '—' },
                confusableNote: row.confusableNote
                  ? String(row.confusableNote)
                  : undefined,
              };
            })
          : [
              { entity: 'Entity A', columns: { [columns[0]]: 'Feature A' } },
              { entity: 'Entity B', columns: { [columns[0]]: 'Feature B' } },
            ];
      const rawClues = Array.isArray(payload.clues) ? payload.clues : [];
      const clues = (
        rawClues.length > 0
          ? rawClues
          : [
              {
                prompt: `Distinguishing feature of ${rows[0].entity}`,
                correctEntity: rows[0].entity,
                explanation: 'Review comparison table.',
              },
            ]
      ).map((c, cIdx) => {
        const cl = (c || {}) as Record<string, unknown>;
        return {
          id: `ai-clash-c-${ts}-${idx}-${cIdx}`,
          prompt: String(cl.prompt || 'Match clue to entity'),
          correctEntity: String(cl.correctEntity || rows[0].entity),
          explanation: String(cl.explanation || 'Verify in lecture notes.'),
        };
      });
      cards.push({
        ...base,
        id: `ai-clash-${ts}-${idx}`,
        format: 'CLASH',
        deckTitle: String(payload.deckTitle || title),
        columns: columns.length ? columns : ['Key Feature'],
        rows,
        clues,
      });
      return;
    }

    if (rawType === 'OSPE') {
      const rawPins = Array.isArray(payload.pins) ? payload.pins : [];
      const pins: OspePin[] = rawPins.map((p, pIdx) => {
        const pin = (p || {}) as Record<string, unknown>;
        return {
          id: String(pin.id || pin.label || String.fromCharCode(65 + pIdx)),
          x: Number(pin.x) || 50,
          y: Number(pin.y) || 50,
          structure: String(pin.structure || pin.answer || `Structure ${pIdx + 1}`),
          clinicalNote: pin.clinicalNote ? String(pin.clinicalNote) : undefined,
        };
      });
      const rawLabs = Array.isArray(payload.labRows) ? payload.labRows : [];
      const labRows: OspeLabRow[] = rawLabs.map((r) => {
        const row = (r || {}) as Record<string, unknown>;
        const flagRaw = String(row.flag || 'Normal');
        const flag: OspeLabRow['flag'] =
          flagRaw === 'High' || flagRaw === 'high'
            ? 'High'
            : flagRaw === 'Low' || flagRaw === 'low'
              ? 'Low'
              : flagRaw === 'Pos' || flagRaw === 'pos'
                ? 'Pos'
                : 'Normal';
        return {
          parameter: String(row.parameter || ''),
          value: String(row.value || ''),
          reference: row.reference ? String(row.reference) : undefined,
          flag,
        };
      });
      const rawSubQs = Array.isArray(payload.subQuestions)
        ? payload.subQuestions
        : [];
      const subQuestions: OspeSubQuestion[] = (
        rawSubQs.length > 0
          ? rawSubQs
          : [
              {
                label: 'Q1',
                prompt: 'Identify the structure shown.',
                expectedAnswer: title,
                keywords: ['structure'],
                marks: 10,
              },
            ]
      ).map((q, qIdx) => {
        const sq = (q || {}) as Record<string, unknown>;
        const parsedMarks = Number(sq.marks);
        const kws = Array.isArray(sq.keywords)
          ? sq.keywords.map((k) => String(k).trim()).filter(Boolean)
          : [];
        return {
          id: `ai-ospe-q-${ts}-${idx}-${qIdx}`,
          label: String(sq.label || `Q${qIdx + 1}`),
          prompt: String(sq.prompt || `Question ${qIdx + 1}`),
          expectedAnswer: String(
            sq.expectedAnswer || sq.modelAnswer || 'Verify against lecture slides.'
          ),
          keywords: kws.length ? kws : ['concept'],
          marks:
            Number.isFinite(parsedMarks) && parsedMarks > 0
              ? Math.round(parsedMarks * 100) / 100
              : 2,
        };
      });
      const totalMarks =
        Number(payload.totalMarks) > 0
          ? Number(payload.totalMarks)
          : Math.round(subQuestions.reduce((sum, q) => sum + q.marks, 0) * 100) /
            100;
      cards.push({
        ...base,
        id: `ai-ospe-${ts}-${idx}`,
        format: 'OSPE',
        diagramType:
          (String(payload.diagramType || payload.svgId || 'custom-image') as OspeDiagramId) ||
          'custom-image',
        stationCaption: payload.stationCaption
          ? String(payload.stationCaption)
          : undefined,
        totalMarks,
        stationPrompt: String(
          payload.stationPrompt || payload.prompt || payload.scenario || title
        ),
        timeLimitSec: Number(payload.timeLimitSec) > 0 ? Number(payload.timeLimitSec) : 180,
        pins,
        labRows,
        subQuestions,
        stationAnswer:
          String(payload.stationAnswer || '').trim() ||
          subQuestions
            .map((q) => `${q.label}: ${q.expectedAnswer}`)
            .join(' | '),
      });
      return;
    }

    // Default: FLASHCARD
    const rawFront = String(
      payload.frontPrompt || payload.front || payload.clozeTemplate || title
    ).trim();
    const isCloze =
      payload.cardStyle === 'cloze' ||
      (rawFront.includes('{{') && rawFront.includes('}}'));
    cards.push({
      ...base,
      id: `ai-fc-${ts}-${idx}`,
      format: 'FLASHCARD',
      cardStyle: isCloze ? 'cloze' : 'flip',
      frontPrompt: rawFront,
      clozeTemplate: isCloze
        ? String(payload.clozeTemplate || rawFront)
        : undefined,
      backExplanation: String(
        payload.backExplanation || payload.back || 'Review lecture slide.'
      ),
      hint: payload.hint ? String(payload.hint) : undefined,
      pearl: payload.pearl ? String(payload.pearl) : undefined,
    });
  });

  return cards;
}
