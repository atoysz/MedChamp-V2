import { MODULE_MAP, makeLectureId } from '../data/taxonomy';
import type {
  DisciplineId,
  ModuleId,
  MtfStatement,
  SbaqOption,
  SeqRubricItem,
  StudyCard,
} from '../types/medchamp';

export interface ParsedPastYearResult {
  card: StudyCard;
  summary: string;
}

export const SAMPLE_PAST_YEAR_SNIPPET = `LEC 1 (GROSS ANATOMY OF THE HEART)
MCQ
1. Regarding the pericardium and its sinuses (pt leos)
a. Serous pericardium is the outermost layer of pericardium (F)
b. Base of pericardium is bound to central tendon of diaphragm (T)
c. Parietal layer of serous pericardium forms epicardium (F)
d. Transverse pericardial sinus lies posterior to superior vena cava (F)
e. Oblique pericardial sinus reflects around pulmonary veins (T)

SBAQ
1. A 60-year-old man presented with shortness of breath on exertion. Echocardiogram showed aortic stenosis. Which is the best area for auscultation? (pt tro)
A. Apex of the heart
B. 2nd left intercostal space
C. 2nd right intercostal space
D. Left lower sternal border

SEQ
1. Regarding the kidney: (final sem xanthron)
a) Describe its arterial blood supply (4M)
b) State the anatomical plane and spinal level of hilum of left kidney (1M)`;

function extractSourceTag(text: string): string {
  const m = text.match(/\(([^)]{2,36})\)\s*$/);
  if (
    m &&
    /(pt|quiz|final|tuto|sgs|batch|exam|xanth|alpha|tro|leo|fairuz|pyq)/i.test(
      m[1]
    )
  ) {
    return m[1].trim();
  }
  return 'Past Year Import';
}

export function parsePastYearBankFull(
  rawText: string,
  defaultModule: ModuleId,
  defaultDiscipline: DisciplineId,
  defaultLecture: string
): ParsedPastYearResult[] {
  const trimmed = rawText.replace(/\r/g, '').trim();
  if (!trimmed) return [];

  const lines = trimmed
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  type ParserSection = 'MCQ' | 'SBAQ' | 'SEQ' | 'PBQ' | 'SAQ';
  let currentLecture = defaultLecture.trim() || 'Imported Past Year';
  let currentSection: ParserSection = 'MCQ';
  const blocks: { section: ParserSection; lecture: string; lines: string[] }[] =
    [];
  let activeBlock: {
    section: ParserSection;
    lecture: string;
    lines: string[];
  } | null = null;

  for (const line of lines) {
    if (/^LEC\s*\d+/i.test(line)) {
      if (activeBlock) {
        blocks.push(activeBlock);
        activeBlock = null;
      }
      currentLecture = line.slice(0, 130);
      continue;
    }
    if (/^(MCQ|MTF|SBAQ|SBA|SAQ|SEQ|PBQ)\b/i.test(line) && line.length < 18) {
      const token = line.split(/\s+/)[0].toUpperCase();
      if (token === 'MTF' || token === 'MCQ') currentSection = 'MCQ';
      else if (token === 'SBA' || token === 'SBAQ') currentSection = 'SBAQ';
      else if (token === 'PBQ') currentSection = 'PBQ';
      else if (token === 'SAQ') currentSection = 'SAQ';
      else currentSection = 'SEQ';
      if (activeBlock) {
        blocks.push(activeBlock);
        activeBlock = null;
      }
      continue;
    }

    if (/^\d+[.)]\s+/.test(line) || /^Q:\s+/i.test(line)) {
      if (activeBlock) blocks.push(activeBlock);
      activeBlock = {
        section: currentSection,
        lecture: currentLecture,
        lines: [line],
      };
    } else if (activeBlock) {
      activeBlock.lines.push(line);
    } else {
      activeBlock = {
        section: currentSection,
        lecture: currentLecture,
        lines: [line],
      };
    }
  }
  if (activeBlock) blocks.push(activeBlock);

  const ts = Date.now();
  const semester = MODULE_MAP[defaultModule].semester;
  const items: ParsedPastYearResult[] = [];

  blocks.forEach((blk, idx) => {
    const joined = blk.lines.join('\n');
    const qaMatch = joined.match(/Q:\s*([\s\S]+?)\s*A:\s*([\s\S]+)/i);
    if (qaMatch) {
      const front = qaMatch[1].trim();
      const answer = qaMatch[2].trim();
      const lectureId = makeLectureId(defaultModule, blk.lecture);
      items.push({
        card: {
          id: `pyq-fc-${ts}-${idx}`,
          format: 'FLASHCARD',
          module: defaultModule,
          discipline: defaultDiscipline,
          semester,
          lectureId,
          lectureTitle: blk.lecture,
          sourceTag: 'Past Year Import',
          title: front.slice(0, 72),
          verification: 'AI Draft',
          highYield: true,
          due: true,
          weak: false,
          cardStyle: 'cloze',
          frontPrompt: front,
          clozeTemplate: `Key answer: {{${answer}}}`,
          backExplanation: 'Parsed from Past-Year Question Bank import.',
        },
        summary: 'Cloze flashcard parsed from Q:/A: block',
      });
      return;
    }

    const stemLine = blk.lines[0].replace(/^\d+[.)]\s*/, '').trim();
    const sourceTag = extractSourceTag(stemLine);
    const cleanStem = stemLine.replace(/\([^)]{2,36}\)\s*$/, '').trim();
    const rest = blk.lines.slice(1);
    const lectureId = makeLectureId(defaultModule, blk.lecture);

    if (
      blk.section === 'SEQ' ||
      blk.section === 'SAQ' ||
      blk.section === 'PBQ'
    ) {
      const rubric: SeqRubricItem[] = [];
      let total = 0;
      rest.forEach((l, rIdx) => {
        const mm = l.match(/\((\d+)\s*[Mm](?:arks?)?\)/);
        const marks = mm ? Math.max(1, Math.min(10, Number(mm[1]))) : 1;
        total += marks;
        const clean = l.replace(/^[a-e][.)]\s*/i, '').trim();
        const kws = clean
          .toLowerCase()
          .split(/[^a-z0-9]+/)
          .filter((w) => w.length > 4)
          .slice(0, 4);
        rubric.push({
          id: `pyq-seq-r-${ts}-${idx}-${rIdx}`,
          label: clean,
          marks,
          keywords: kws.length ? kws : ['describe'],
        });
      });

      const finalRubric = rubric.length
        ? rubric
        : [
            {
              id: `pyq-seq-r-${ts}-${idx}-0`,
              label: 'Key mechanism / structure stated clearly',
              marks: 4,
              keywords: ['mechanism'],
            },
          ];

      const totalMarks = total || finalRubric.reduce((s, r) => s + r.marks, 0);

      items.push({
        card: {
          id: `pyq-seq-${ts}-${idx}`,
          format: 'SEQ',
          kind: blk.section,
          module: defaultModule,
          discipline: defaultDiscipline,
          semester,
          lectureId,
          lectureTitle: blk.lecture,
          sourceTag,
          title: cleanStem.slice(0, 90) || 'Imported Written Question',
          verification: 'AI Draft',
          highYield: true,
          due: true,
          weak: false,
          totalMarks,
          prompt: [cleanStem, ...rest].join('\n'),
          modelAnswer:
            'Add your lecturer slide model answer here, then mark this card Verified.',
          rubric: finalRubric,
        },
        summary: `${blk.section} (${totalMarks} marks, ${finalRubric.length} rubric points)`,
      });
      return;
    }

    const opts = rest
      .filter((l) => /^[a-fA-F][.)]\s+/.test(l))
      .map((l) => {
        const m = l.match(/^([a-fA-F])[.)]\s+(.*)$/);
        return {
          label: (m?.[1] || 'A').toUpperCase(),
          text: (m?.[2] || l).trim(),
        };
      });

    if (blk.section === 'SBAQ') {
      const letters: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
      let correctLetter: 'A' | 'B' | 'C' | 'D' = 'A';
      const options: SbaqOption[] = letters.map((letter, oIdx) => {
        const rawOpt = opts[oIdx];
        let text = rawOpt?.text ?? `Option ${letter}`;
        if (/\(\s*(?:correct|key|\*)\s*\)\s*$/i.test(text)) {
          correctLetter = letter;
          text = text.replace(/\s*\(\s*(?:correct|key|\*)\s*\)\s*$/i, '').trim();
        }
        return {
          letter,
          text,
          rationale:
            letter === correctLetter
              ? 'Provisional key — verify against lecture notes.'
              : 'Verify distractor rationale.',
        };
      });

      items.push({
        card: {
          id: `pyq-sbaq-${ts}-${idx}`,
          format: 'SBAQ',
          module: defaultModule,
          discipline: defaultDiscipline,
          semester,
          lectureId,
          lectureTitle: blk.lecture,
          sourceTag,
          title: cleanStem.slice(0, 88) || 'Imported Case Blitz',
          verification: 'AI Draft',
          highYield: true,
          due: true,
          weak: false,
          vignette: cleanStem,
          question:
            'Select the SINGLE best answer (review & verify key before marking Verified).',
          options,
          correctLetter,
          clinicalPearl:
            'Imported from past-year bank. Tap Edit or run AI Solver with your lecture slides.',
        },
        summary: 'SBAQ (4 choices A–D)',
      });
      return;
    }

    // MTF: strictly 5 statements (A-E)
    const labels: Array<'A' | 'B' | 'C' | 'D' | 'E'> = [
      'A',
      'B',
      'C',
      'D',
      'E',
    ];
    let keyedCount = 0;
    const statements: MtfStatement[] = labels.map((label, sIdx) => {
      const rawLine = opts[sIdx]?.text ?? (sIdx === 0 ? rest.join(' ') || cleanStem : '');
      const keyMatch = rawLine.match(/\s*\((T|F|True|False)\)\s*$/i);
      const hasKey = Boolean(keyMatch);
      if (hasKey) keyedCount += 1;
      const isTrue = keyMatch
        ? keyMatch[1].toLowerCase().startsWith('t')
        : false;
      const cleanText =
        rawLine.replace(/\s*\((T|F|True|False)\)\s*$/i, '').trim() ||
        `Statement ${label} — edit to complete 5-statement MBBS MTF stem.`;

      return {
        id: `pyq-mtf-s-${ts}-${idx}-${sIdx}`,
        label,
        text: cleanText,
        isTrue,
        rationale: hasKey
          ? isTrue
            ? 'True — Parsed from pasted answer key.'
            : 'False — Parsed from pasted answer key.'
          : 'Unverified key — check against lecture slides or run AI Solver.',
      };
    });

    items.push({
      card: {
        id: `pyq-mtf-${ts}-${idx}`,
        format: 'MTF',
        module: defaultModule,
        discipline: defaultDiscipline,
        semester,
        lectureId,
        lectureTitle: blk.lecture,
        sourceTag,
        title: cleanStem.slice(0, 88) || 'Imported MTF Question',
        verification: 'AI Draft',
        highYield: true,
        due: true,
        weak: false,
        stem: cleanStem,
        statements,
      },
      summary: `MTF (5 statements A–E${keyedCount > 0 ? `, ${keyedCount} keyed` : ', unkeyed'})`,
    });
  });

  return items;
}
