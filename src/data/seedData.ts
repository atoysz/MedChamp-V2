import type {
  CardAttempt,
  CheatSheetClashTable,
  CohortPack,
  DayStreakEntry,
  Lecture,
  LectureCheatSheet,
  StudyCard,
} from '../types/medchamp';
import {
  DISCIPLINES,
  DISCIPLINE_MAP,
  MODULES,
  MODULE_MAP,
  SEMESTERS,
  makeLectureId,
} from './taxonomy';

export { DISCIPLINES, DISCIPLINE_MAP, MODULES, MODULE_MAP, SEMESTERS };

export const SEED_LECTURES: Lecture[] = [
  {
    id: makeLectureId('CVS', 'LEC 1: Gross Anatomy of the Heart'),
    module: 'CVS',
    discipline: 'ANA',
    semester: 2,
    code: 'CVS-L1',
    title: 'LEC 1: Gross Anatomy of the Heart',
    cheatSheet: {
      clinicalPearls: [
        'Fibrous pericardium is the outermost tough layer bound to the central tendon; serous pericardium lies deep to it (visceral layer = epicardium).',
        'Triangle of Koch (septal tricuspid leaflet, tendon of Todaro, coronary sinus ostium) locates the AV node — NOT the SA node.',
        'APTM auscultation: 2nd R ICS = Aortic, 2nd L ICS = Pulmonary, 4th/5th L = Tricuspid, 5th L MCL = Mitral.',
      ],
      trapWords: [
        {
          term: 'Parietal vs. Visceral serous pericardium',
          warning: 'Visceral serous pericardium forms the epicardium; parietal lines the fibrous pericardium.',
        },
        {
          term: '3 papillary muscles in LV',
          warning: 'Left ventricle has 2 papillary muscles (anterior & posterior); right ventricle has 3.',
        },
      ],
      clashTables: [
        {
          title: 'Transverse vs. Oblique Pericardial Sinus',
          leftHeader: 'Transverse Sinus',
          rightHeader: 'Oblique Sinus',
          rows: [
            { feature: 'Location', left: 'Posterior to aorta/pulmonary trunk, anterior to SVC', right: 'Blind cul-de-sac behind left atrium' },
            { feature: 'Clinical Use', left: 'Surgical clamping of great vessels during CABG', right: 'Bounded by pulmonary veins & IVC' },
          ],
        },
      ],
    },
  },
  {
    id: makeLectureId('CNS', 'LEC 1: Bacterial CNS Infections'),
    module: 'CNS',
    discipline: 'MMP',
    semester: 3,
    code: 'CNS-L1',
    title: 'LEC 1: Bacterial CNS Infections',
    cheatSheet: {
      clinicalPearls: [
        'Haematogenous spread across the BBB is the most common route for bacterial meningitis (S. pneumoniae, N. meningitidis, H. influenzae).',
        'Neonatal bacterial meningitis (<1 month): Group B Streptococcus, E. coli, Listeria monocytogenes (add Ampicillin).',
      ],
      trapWords: [
        {
          term: 'Anterograde arterial transport for HSV/VZV',
          warning: 'HSV, VZV, and Rabies reach the CNS via RETROGRADE axonal transport along peripheral nerves.',
        },
      ],
      clashTables: [],
    },
  },
  {
    id: makeLectureId('URS', 'LEC 1: Diuretic Agents'),
    module: 'URS',
    discipline: 'PHM',
    semester: 2,
    code: 'URS-L1',
    title: 'LEC 1: Diuretic Agents',
    cheatSheet: {
      clinicalPearls: [
        'Loop diuretics (furosemide) block NKCC2 in thick ascending limb and cause hypocalcaemia ("Loops Lose Ca2+").',
        'Thiazides block NCC in early DCT and retain Ca2+ ("Thiazides retain Ca2+"), useful for recurrent calcium oxalate stones.',
      ],
      trapWords: [
        {
          term: 'Thiazides cause hypoglycaemia',
          warning: 'False — Thiazides cause HyperGLUC (Glycaemia, Lipidaemia, Uricaemia, Calcaemia).',
        },
      ],
      clashTables: [
        {
          title: 'Loop Diuretics vs. Thiazide Diuretics',
          leftHeader: 'Loop Diuretics (Furosemide)',
          rightHeader: 'Thiazides (Hydrochlorothiazide)',
          rows: [
            { feature: 'Site of Action', left: 'Thick ascending limb (NKCC2)', right: 'Early DCT (NCC)' },
            { feature: 'Serum Calcium', left: 'Decreased (hypercalciuria)', right: 'Increased (hypocalciuria)' },
            { feature: 'Ototoxicity', left: 'Yes (synergy with aminoglycosides)', right: 'No' },
          ],
        },
      ],
    },
  },
  {
    id: makeLectureId('RESPI', 'LEC 1: COPD & Obstructive Airway Disease'),
    module: 'RESPI',
    discipline: 'PAT',
    semester: 2,
    code: 'RESPI-L1',
    title: 'LEC 1: COPD & Obstructive Airway Disease',
    cheatSheet: {
      clinicalPearls: [
        'Chronic bronchitis = mucous gland hypertrophy (Reid index >0.4), productive cough >=3 mo for >=2 consecutive years, "blue bloater".',
        'Emphysema = permanent distal airspace enlargement with alveolar wall destruction and reduced DLCO ("pink puffer").',
      ],
      trapWords: [
        {
          term: 'Permanent bronchial wall dilation in chronic bronchitis',
          warning: 'Permanent bronchial dilation defines BRONCHIECTASIS, not chronic bronchitis.',
        },
      ],
      clashTables: [],
    },
  },
];

function synthesizeCheatSheet(cards: StudyCard[]): LectureCheatSheet {
  const clinicalPearls: string[] = [];
  const trapWords: { term: string; warning: string }[] = [];
  const clashTables: CheatSheetClashTable[] = [];

  for (const c of cards) {
    if (c.format === 'SBAQ' && c.clinicalPearl && clinicalPearls.length < 5) {
      clinicalPearls.push(c.clinicalPearl);
    } else if (c.format === 'FLASHCARD' && c.pearl && clinicalPearls.length < 5) {
      clinicalPearls.push(c.pearl);
    }

    if (c.format === 'MTF') {
      for (const s of c.statements) {
        if (s.trapWord && trapWords.length < 6) {
          trapWords.push({ term: s.trapWord, warning: s.rationale });
        }
      }
    }

    if (c.format === 'CLASH' && c.rows.length >= 2 && clashTables.length < 2) {
      const leftRow = c.rows[0];
      const rightRow = c.rows[1];
      clashTables.push({
        title: c.deckTitle,
        leftHeader: leftRow.entity,
        rightHeader: rightRow.entity,
        rows: c.columns.map((col) => ({
          feature: col,
          left: leftRow.columns[col] ?? '—',
          right: rightRow.columns[col] ?? '—',
        })),
      });
    }
  }

  if (clinicalPearls.length === 0) {
    for (const c of cards.slice(0, 3)) {
      if (c.format === 'SEQ') {
        clinicalPearls.push(c.modelAnswer);
      } else if (c.format === 'OSPE') {
        clinicalPearls.push(c.stationAnswer);
      } else if (c.format === 'FLASHCARD') {
        clinicalPearls.push(c.backExplanation);
      }
    }
  }

  return { clinicalPearls, trapWords, clashTables };
}

export function buildLecturesForCards(
  cards: StudyCard[],
  baseLectures: Lecture[] = SEED_LECTURES
): Lecture[] {
  const baseById = new Map<string, Lecture>(baseLectures.map((l) => [l.id, l]));
  const grouped = new Map<string, StudyCard[]>();

  for (const card of cards) {
    const existing = grouped.get(card.lectureId);
    if (existing) {
      existing.push(card);
    } else {
      grouped.set(card.lectureId, [card]);
    }
  }

  const result: Lecture[] = [];
  const seen = new Set<string>();

  for (const [lectureId, lecCards] of grouped.entries()) {
    seen.add(lectureId);
    const first = lecCards[0];
    const base = baseById.get(lectureId);
    const synthesized = synthesizeCheatSheet(lecCards);

    if (base) {
      result.push({
        ...base,
        cheatSheet: {
          clinicalPearls:
            base.cheatSheet.clinicalPearls.length > 0
              ? base.cheatSheet.clinicalPearls
              : synthesized.clinicalPearls,
          trapWords:
            base.cheatSheet.trapWords.length > 0
              ? base.cheatSheet.trapWords
              : synthesized.trapWords,
          clashTables:
            base.cheatSheet.clashTables.length > 0
              ? base.cheatSheet.clashTables
              : synthesized.clashTables,
        },
      });
    } else {
      const title = first.lectureTitle || first.title;
      result.push({
        id: lectureId,
        module: first.module,
        discipline: first.discipline,
        semester: first.semester,
        code: `${first.module}-${first.discipline}`,
        title,
        cheatSheet: synthesized,
      });
    }
  }

  for (const base of baseLectures) {
    if (!seen.has(base.id)) {
      result.push(base);
    }
  }

  return result;
}

export const SEED_COHORT_PACKS: CohortPack[] = [
  {
    id: 'pack-cns-2027',
    title: 'Batch 2027 CNS High-Yield OSPE & Traps',
    authorBatch: 'MBBS Year 2 · Batch 2027',
    module: 'CNS',
    cardCount: 2,
    verifiedBy: 'Dr. H. Rahman (Neuroanatomy)',
    shareUrl: 'https://medchamp.edu/pack/cns-2027-hy',
    description:
      'Curated cranial nerve reflexes, brainstem rule-of-4s, and trap-word MTF stems vetted after Sem 3 mock OSPE.',
    sampleCards: [
      {
        id: 'pack-cns-card-1',
        format: 'FLASHCARD',
        module: 'CNS',
        discipline: 'ANA',
        semester: 3,
        lectureId: makeLectureId('CNS', 'LEC 1: Bacterial CNS Infections'),
        lectureTitle: 'Cranial Nerve Reflexes & Brainstem',
        title: 'Corneal Reflex Afferent & Efferent Limbs',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: 'Corneal Reflex Afferent & Efferent Limbs',
        clozeTemplate:
          'Afferent limb: {{CN V1 (Nasociliary nerve)}}; Efferent limb: {{CN VII (Orbicularis oculi)}}.',
        backExplanation:
          'Loss of BOTH direct and consensual blink when touching the left cornea points to a left CN V1 lesion; intact consensual blink on the right points to a left CN VII lesion.',
      },
      {
        id: 'pack-cns-card-2',
        format: 'MTF',
        module: 'CNS',
        discipline: 'PHY',
        semester: 3,
        lectureId: makeLectureId('CNS', 'LEC 6–7: Spinal Cord Transection'),
        lectureTitle: 'Cerebellar & Motor Tracts',
        title: 'Cerebellar Lesion Laterality & Signs',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        stem: 'Regarding cerebellar hemisphere lesions:',
        statements: [
          {
            id: 'pc1',
            label: 'A',
            text: 'Lesions of the right cerebellar hemisphere produce ataxia on the left side of the body.',
            isTrue: false,
            trapWord: 'left side',
            rationale:
              'False — Double decussation makes cerebellar hemisphere signs IPSILATERAL.',
          },
          {
            id: 'pc2',
            label: 'B',
            text: 'Intention tremor worsens as the finger approaches the target.',
            isTrue: true,
            rationale:
              'True — Distinguishes cerebellar intention tremor from Parkinsonian resting pill-rolling tremor.',
          },
          {
            id: 'pc3',
            label: 'C',
            text: 'Dysdiadochokinesia reflects impaired rapid alternating movements.',
            isTrue: true,
            rationale:
              'True — Classic sign of ipsilateral cerebellar hemisphere dysfunction (VANISHD).',
          },
          {
            id: 'pc4',
            label: 'D',
            text: 'Midline cerebellar vermis lesions predominantly cause truncal ataxia and wide-based gait.',
            isTrue: true,
            rationale:
              'True — Vermis controls axial/truncal stability whereas hemispheres control ipsilateral limb coordination.',
          },
          {
            id: 'pc5',
            label: 'E',
            text: 'Pure cerebellar lesions characteristically produce clasp-knife spasticity and a positive Babinski sign.',
            isTrue: false,
            trapWord: 'spasticity',
            rationale:
              'False — Cerebellar lesions cause HYPOTONIA and pendular reflexes; spasticity and Babinski are UMN corticospinal signs.',
          },
        ],
      },
    ],
  },
  {
    id: 'pack-cvs-ecg',
    title: 'CVS ECG Territories & Antiarrhythmics Pack',
    authorBatch: 'MBBS Year 2 · Clinical Rep Team',
    module: 'CVS',
    cardCount: 2,
    verifiedBy: 'Prof. S. Tan (Cardiology)',
    shareUrl: 'https://medchamp.edu/pack/cvs-ecg-2027',
    description:
      'Fast-recall coronary ECG leads, murmurs manoeuvre clash deck, and Vaughan Williams antiarrhythmic traps.',
    sampleCards: [
      {
        id: 'pack-cvs-card-1',
        format: 'FLASHCARD',
        module: 'CVS',
        discipline: 'PHY',
        semester: 2,
        lectureId: makeLectureId('CVS', 'LEC 3: Principles of ECG'),
        lectureTitle: 'LEC 3: Principles of ECG',
        title: 'ECG Lead Localisation of Myocardial Infarction',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: 'ECG Lead Localisation of Myocardial Infarction',
        clozeTemplate:
          'Leads II, III, aVF reflect {{Inferior wall (RCA)}}; leads V1–V4 reflect {{Anterior wall (LAD)}}; leads I, aVL, V5–V6 reflect {{Lateral wall (LCx)}}.',
        backExplanation:
          'Always check right-sided lead V4R in inferior STEMI before giving nitrates to rule out right ventricular infarction.',
      },
      {
        id: 'pack-cvs-card-2',
        format: 'SBAQ',
        module: 'CVS',
        discipline: 'PHM',
        semester: 2,
        lectureId: makeLectureId('CVS', 'LEC 2: Adrenoceptor Blockers in HPT'),
        lectureTitle: 'CVS Pharmacology & Antiarrhythmics',
        title: 'Class III Antiarrhythmic Toxicity Profile',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        vignette:
          'A 68-year-old man on long-term rhythm-control therapy for paroxysmal atrial fibrillation develops progressive exertional dyspnoea, bibasal fine crackles, and elevated TSH with low free T4.',
        question: 'Which medication is most responsible for these adverse effects?',
        options: [
          {
            letter: 'A',
            text: 'Flecainide',
            rationale:
              'Class IC agent; risk of pro-arrhythmia in structural heart disease, not thyroid/pulmonary fibrosis.',
          },
          {
            letter: 'B',
            text: 'Amiodarone',
            rationale:
              'Correct — Amiodarone causes pulmonary fibrosis, hypo/hyperthyroidism, corneal microdeposits, and blue-grey skin.',
          },
          {
            letter: 'C',
            text: 'Verapamil',
            rationale: 'Non-DHP calcium channel blocker; causes constipation and AV block.',
          },
          {
            letter: 'D',
            text: 'Adenosine',
            rationale:
              'Ultra-short IV agent for SVT; causes transient flushing and chest tightness.',
          },
        ],
        correctLetter: 'B',
        clinicalPearl:
          'Before initiating amiodarone, always obtain baseline PFTs, TFTs, and LFTs.',
      },
    ],
  },
  {
    id: 'pack-msk-respi',
    title: 'Sem 1–2 MSK Nerve Injuries & RESPI Curves',
    authorBatch: 'Peer Tutor Collective',
    module: 'MSK',
    cardCount: 1,
    verifiedBy: 'Dr. A. Menon (Anatomy)',
    shareUrl: 'https://medchamp.edu/pack/msk-nerves-pyq',
    description:
      'High-yield upper limb palsy patterns and oxygen-haemoglobin dissociation shift drills.',
    sampleCards: [
      {
        id: 'pack-msk-card-1',
        format: 'FLASHCARD',
        module: 'MSK',
        discipline: 'ANA',
        semester: 1,
        lectureId: makeLectureId('MSK', 'Lower Limb Nerves & Joints'),
        lectureTitle: 'Upper & Lower Limb Nerve Lesions',
        title: 'Ulnar vs. Median Nerve Hand Deformities',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: 'Ulnar vs. Median Nerve Hand Deformities',
        clozeTemplate:
          'Distal ulnar nerve injury at Guyon canal causes {{Ulnar claw (4th & 5th digits)}}; median nerve injury causes {{Ape hand / Hand of Benediction on attempted fist}}.',
        backExplanation:
          'The ulnar paradox: a DISTAL ulnar lesion produces a MORE severe claw than a proximal elbow lesion because FDP to digits 4–5 remains intact.',
      },
    ],
  },
  {
    id: 'pack-urs-renal',
    title: 'URS Acid-Base & Glomerulonephritis Essentials',
    authorBatch: 'MBBS Year 2 · Nephro Study Group',
    module: 'URS',
    cardCount: 1,
    verifiedBy: 'Dr. L. Lim (Pathology)',
    shareUrl: 'https://medchamp.edu/pack/urs-glom-hy',
    description:
      'Rapid recall of nephritic/nephrotic EM patterns, anion gap acidosis, and renal tubular acidosis types.',
    sampleCards: [
      {
        id: 'pack-urs-card-1',
        format: 'FLASHCARD',
        module: 'URS',
        discipline: 'PAT',
        semester: 2,
        lectureId: makeLectureId('URS', 'LEC 1 & 6: AKI & Glomerular Diseases'),
        lectureTitle: 'LEC 1 & 6: AKI & Glomerular Diseases',
        title: 'Membranous Nephropathy Key Associations',
        verification: 'Verified',
        highYield: true,
        due: true,
        weak: false,
        cardStyle: 'cloze',
        frontPrompt: 'Membranous Nephropathy Key Associations',
        clozeTemplate:
          'Silver stain shows a {{"spike and dome" appearance}} caused by subepithelial deposits, linked to {{anti-PLA2R}} antibodies.',
        backExplanation:
          'Membranous nephropathy is the most common cause of primary nephrotic syndrome in Caucasian adults and carries high renal vein thrombosis risk.',
      },
    ],
  },
];

export const SEED_ATTEMPTS: CardAttempt[] = [
  {
    id: 'att-1',
    cardId: 'seed_mtf_cns_invasion',
    module: 'CNS',
    discipline: 'MMP',
    lectureId: makeLectureId('CNS', 'LEC 1: Bacterial CNS Infections'),
    confidence: 'Shaky',
    errorTags: ['Trap Wording'],
    scoreRatio: 0.5,
    timestamp: '2026-12-22T10:15:00Z',
  },
  {
    id: 'att-2',
    cardId: 'seed_sbaq_cns_tumour',
    module: 'CNS',
    discipline: 'PAT',
    lectureId: makeLectureId('CNS', 'LEC 5: Tumours of CNS & PNS'),
    confidence: 'Blanked',
    errorTags: ['Confused Two'],
    scoreRatio: 0.25,
    timestamp: '2026-12-22T10:25:00Z',
  },
  {
    id: 'att-3',
    cardId: 'seed_seq_cns_brain_metab',
    module: 'CNS',
    discipline: 'BMM',
    lectureId: makeLectureId('CNS', 'LEC 1: Brain Metabolism & CSF/BBB'),
    confidence: 'Shaky',
    errorTags: ['Memory Gap'],
    scoreRatio: 0.55,
    timestamp: '2026-12-23T09:10:00Z',
  },
  {
    id: 'att-4',
    cardId: 'seed_mtf_pericardium',
    module: 'CVS',
    discipline: 'ANA',
    lectureId: makeLectureId('CVS', 'LEC 1: Gross Anatomy of the Heart'),
    confidence: 'Shaky',
    errorTags: ['Trap Wording'],
    scoreRatio: 0.6,
    timestamp: '2026-12-21T14:20:00Z',
  },
  {
    id: 'att-5',
    cardId: 'seed_sbaq_pe',
    module: 'CVS',
    discipline: 'PAT',
    lectureId: makeLectureId('CVS', 'LEC 2: Thrombosis & Embolism'),
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.9,
    timestamp: '2026-12-22T18:45:00Z',
  },
  {
    id: 'att-6',
    cardId: 'seed_clash_diuretics',
    module: 'URS',
    discipline: 'PHM',
    lectureId: makeLectureId('URS', 'LEC 1: Diuretic Agents'),
    confidence: 'Shaky',
    errorTags: ['Confused Two', 'Trap Wording'],
    scoreRatio: 0.5,
    timestamp: '2026-12-22T19:05:00Z',
  },
  {
    id: 'att-7',
    cardId: 'seed_mtf_msk_achei',
    module: 'MSK',
    discipline: 'PHM',
    lectureId: makeLectureId('MSK', 'LEC 3: Anticholinesterase Drugs'),
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.88,
    timestamp: '2026-12-20T16:00:00Z',
  },
  {
    id: 'att-8',
    cardId: 'seed_mtf_copd',
    module: 'RESPI',
    discipline: 'PAT',
    lectureId: makeLectureId('RESPI', 'LEC 1: COPD & Obstructive Airway Disease'),
    confidence: 'Blanked',
    errorTags: ['Trap Wording', 'Memory Gap'],
    scoreRatio: 0.4,
    timestamp: '2026-12-21T19:00:00Z',
  },
  {
    id: 'att-9',
    cardId: 'seed_ospe_kidney_ureter',
    module: 'URS',
    discipline: 'ANA',
    lectureId: makeLectureId('URS', 'OSPE: Kidney & Ureter Gross Model'),
    confidence: 'Solid',
    errorTags: [],
    scoreRatio: 0.9,
    timestamp: '2026-12-23T20:15:00Z',
  },
];

export const SEED_STREAK: DayStreakEntry[] = [
  { dayLabel: 'Fri', dateIso: '2026-12-18', cardsReviewed: 14, active: true },
  { dayLabel: 'Sat', dateIso: '2026-12-19', cardsReviewed: 22, active: true },
  { dayLabel: 'Sun', dateIso: '2026-12-20', cardsReviewed: 18, active: true },
  { dayLabel: 'Mon', dateIso: '2026-12-21', cardsReviewed: 26, active: true },
  { dayLabel: 'Tue', dateIso: '2026-12-22', cardsReviewed: 19, active: true },
  { dayLabel: 'Wed', dateIso: '2026-12-23', cardsReviewed: 24, active: true },
  { dayLabel: 'Thu', dateIso: '2026-12-24', cardsReviewed: 6, active: true },
];
