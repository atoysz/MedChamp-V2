import type { DrugEntry } from '../../types';

export const GIT_MOTILITY_ACID_DRUGS: DrugEntry[] = [
  {
    id: 'promethazine',
    genericName: 'Promethazine',
    brandExamples: ['Phenergan'],
    class: 'Antiemetic — H1 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Sedating phenothiazine H1/M1 antagonist for motion sickness and gastric-irritant vomiting (ineffective for direct CTZ stimuli); avoid in children <2 y.',
    moaPD:
      'Competitively blocks H1 histamine and M1 muscarinic receptors in vestibular nuclei and vomiting centre pathways (also mild D2 blockade); ineffective against direct CTZ cytotoxic emesis.',
    pk: {
      absorption: 'Well absorbed orally (extensive first-pass); also deep IM or PR.',
      distribution: 'Lipophilic — readily crosses blood-brain barrier.',
      metabolism: 'Hepatic CYP2D6 sulfoxidation and N-demethylation.',
      elimination: 'Renal and fecal excretion as inactive metabolites.',
      cypNotes: 'CYP2D6 substrate; additive CNS depression with opioids/alcohol.',
      halfLife: '10–14 hours',
    },
    indications: [
      'Motion sickness and vestibular vertigo',
      'Nausea/vomiting from gastric irritants or pregnancy (ineffective for direct CTZ chemo stimuli)',
    ],
    adrs: {
      common: [
        'Pronounced sedation and drowsiness',
        'Dry mouth, blurred vision, and urinary retention',
      ],
      redFlag: [
        'Fatal respiratory depression in children < 2 years (ABSOLUTE CI!)',
        'Severe tissue necrosis/gangrene if IV extravasates or injected intra-arterially',
        'Extrapyramidal symptoms (EPS) and neuroleptic malignant syndrome (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Opioids / Benzodiazepines',
        severity: 'major',
        mechanism: 'Synergistic CNS and respiratory depression.',
        management: 'Avoid concurrent sedatives and warn against driving.',
      },
    ],
    contraindications: [
      'Children < 2 years of age (fatal respiratory depression)',
      'Comatose states or intra-arterial/SC injection',
    ],
    antidoteOrMonitoring:
      'Counsel on marked drowsiness; administer deep IM if parenteral route required.',
    examPearl:
      'H1/M1 antihistamine antiemetics (Promethazine, Cinnarizine, Cyclizine, Meclizine) act on the VESTIBULAR apparatus for motion sickness — they are ineffective for direct CTZ chemotherapy vomiting (use Ondansetron/Aprepitant)!',
    highYieldTags: ['H1/M1 antiemetic', 'Motion sickness', 'Marked sedation'],
  },
  {
    id: 'cinnarizine',
    genericName: 'Cinnarizine',
    brandExamples: ['Stugeron'],
    class: 'Antiemetic — H1 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Vestibular-active H1/M1 antagonist (with Ca2+ channel blocking action) for motion sickness and vertigo; causes sedation and drug-induced parkinsonism in elderly.',
    moaPD:
      'Blocks vestibular H1 (and M1) receptors and inhibits vestibular hair-cell Ca2+ influx, suppressing motion-induced labyrinthine signalling to the vomiting centre.',
    pk: {
      absorption: 'Well absorbed orally; peak 1–3 hours.',
      distribution: 'Lipophilic; enters CNS and inner ear.',
      metabolism: 'Extensive hepatic CYP2D6 metabolism.',
      elimination: 'Fecal (~66%) and renal (~33%) as metabolites.',
      cypNotes: 'CYP2D6 substrate.',
      halfLife: '3–6 hours',
    },
    indications: [
      'Motion sickness prophylaxis (take 2 hours before travel)',
      'Vestibular vertigo, labyrinthitis, and nausea from gastric irritants',
    ],
    adrs: {
      common: [
        'Sedation, drowsiness, dry mouth, and mild weight gain',
      ],
      redFlag: [
        'Drug-induced parkinsonism / extrapyramidal symptoms (avoid prolonged use in elderly or Parkinson’s disease!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Sedatives',
        severity: 'moderate',
        mechanism: 'Additive CNS drowsiness.',
        management: 'Avoid alcohol and driving while sedated.',
      },
    ],
    contraindications: [
      'Parkinson’s disease and neonates/young children',
    ],
    antidoteOrMonitoring:
      'Use short-term only; monitor elderly patients for tremor or stiffness.',
    examPearl:
      'Cinnarizine is a classic motion-sickness/vertigo H1 blocker — avoid long-term dosing in elderly patients because it can precipitate parkinsonism!',
    highYieldTags: ['Motion sickness & vertigo', 'Sedation', 'Avoid in Parkinson’s'],
  },
  {
    id: 'cyclizine',
    genericName: 'Cyclizine',
    brandExamples: ['Valoid', 'Marezine'],
    class: 'Antiemetic — H1 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Fast-acting H1/M1 antiemetic for motion sickness, gastric irritants, and PONV/opioid-related emesis; causes drowsiness and anticholinergic effects.',
    moaPD:
      'Competitively blocks H1 histamine and M1 muscarinic receptors in vestibular pathways and the vomiting centre.',
    pk: {
      absorption: 'Well absorbed orally, IM, or slow IV (onset ~30 min PO).',
      distribution: 'Lipophilic; crosses BBB.',
      metabolism: 'Hepatic N-demethylation to inactive norcyclizine.',
      elimination: 'Renal excretion of metabolites.',
      cypNotes: 'Minimal direct CYP interactions.',
      halfLife: '~20 hours',
    },
    indications: [
      'Motion sickness and vertigo',
      'Nausea/vomiting from gastric irritants, opioids, or postoperative nausea and vomiting (PONV)',
    ],
    adrs: {
      common: [
        'Drowsiness, sedation, dry mouth, blurred vision, and constipation',
      ],
      redFlag: [
        'Urinary retention (BPH), tachycardia, and worsening severe heart failure (IV haemodynamic load)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Opioids / Anticholinergics',
        severity: 'moderate',
        mechanism: 'Additive sedation and antimuscarinic effects.',
        management: 'Monitor sedation and urinary/bowel function.',
      },
    ],
    contraindications: [
      'Severe heart failure (IV caution), narrow-angle glaucoma, and severe BPH',
    ],
    antidoteOrMonitoring:
      'Warn against driving if drowsy; infuse IV slowly over 3–5 minutes.',
    examPearl:
      'Cyclizine blocks vestibular H1/M1 receptors for motion sickness and postoperative/opioid emesis — watch sedation and anticholinergic urinary retention.',
    highYieldTags: ['H1/M1 antiemetic', 'Motion sickness & PONV', 'Sedation'],
  },
  {
    id: 'meclizine',
    genericName: 'Meclizine',
    brandExamples: ['Bonine', 'Antivert'],
    class: 'Antiemetic — H1 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Longer-acting, slightly less sedating H1 + M1 antagonist for motion sickness and vestibular vertigo.',
    moaPD:
      'Competitively blocks central H1 histamine and M1 muscarinic receptors in the vestibular system and vomiting centre.',
    pk: {
      absorption: 'Well absorbed orally; onset ~1 hour, duration 12–24 hours.',
      distribution: 'Crosses BBB.',
      metabolism: 'Hepatic CYP2D6 metabolism.',
      elimination: 'Renal and fecal excretion.',
      cypNotes: 'CYP2D6 substrate.',
      halfLife: '5–6 hours (clinical effect up to 24 h)',
    },
    indications: [
      'Motion sickness prophylaxis (take 1 hour prior to travel)',
      'Vestibular vertigo and gastric-irritant nausea',
    ],
    adrs: {
      common: [
        'Drowsiness, sedation, dry mouth, and fatigue',
      ],
      redFlag: [
        'Urinary retention in BPH, narrow-angle glaucoma exacerbation, and delirium in elderly',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / CNS Depressants',
        severity: 'moderate',
        mechanism: 'Additive drowsiness and impaired psychomotor coordination.',
        management: 'Avoid concurrent alcohol/sedatives.',
      },
    ],
    contraindications: [
      'Hypersensitivity; caution in BPH, narrow-angle glaucoma, and elderly',
    ],
    antidoteOrMonitoring:
      'Advise caution with driving/machinery.',
    examPearl:
      'Meclizine blocks both H1 and M1 receptors with once-daily convenience for motion sickness and vertigo, though sedation still occurs.',
    highYieldTags: ['H1 + M1 blocker', 'Motion sickness & vertigo', 'Longer duration'],
  },
  {
    id: 'betahistine',
    genericName: 'Betahistine',
    brandExamples: ['Serc'],
    class: 'Antivertigo — H3 Antagonist / Weak H1 Agonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Selective inner-ear microcirculation modulator (H3 antagonist + weak H1 agonist) used specifically for vertigo in Ménière’s disease.',
    moaPD:
      'Antagonizes presynaptic H3 autoreceptors (↑ central histamine turnover) and weakly agonizes H1 receptors on inner-ear stria vascularis → improves cochlear/vestibular microcirculation and reduces endolymphatic hydrops pressure.',
    pk: {
      absorption: 'Rapid and complete oral absorption (take with food to reduce dyspepsia).',
      distribution: 'Low plasma protein binding (<5%).',
      metabolism: 'Rapidly metabolized by MAO to inactive 2-pyridylacetic acid.',
      elimination: 'Renal excretion (>85% as metabolite).',
      cypNotes: 'MAO substrate; H1 antihistamines antagonize its weak H1 agonist effect.',
      halfLife: '3–4 hours',
    },
    indications: [
      'Ménière’s disease (recurrent vertigo, tinnitus, and sensorineural hearing loss)',
    ],
    adrs: {
      common: [
        'Mild dyspepsia, nausea, and headache',
      ],
      redFlag: [
        'Phaeochromocytoma crisis (histamine analogue can stimulate catecholamine release!)',
        'Bronchospasm in asthma and peptic ulcer exacerbation (weak H1/histamine activity)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'H1 Antihistamines / MAOIs',
        severity: 'moderate',
        mechanism: 'H1 blockers reduce betahistine efficacy; MAOIs inhibit its breakdown.',
        management: 'Avoid concurrent H1 blockers and MAOIs.',
      },
    ],
    contraindications: [
      'Phaeochromocytoma (ABSOLUTE CI!)',
      'Caution in active peptic ulcer disease and bronchial asthma',
    ],
    antidoteOrMonitoring:
      'Give with meals; monitor vertigo frequency and GI tolerance.',
    examPearl:
      'Betahistine = H3 antagonist + weak H1 AGONIST (the exact opposite of antihistamines!) used specifically for MÉNIÈRE’S DISEASE — contraindicated in phaeochromocytoma!',
    highYieldTags: ['Ménière’s disease', 'H3 antagonist / H1 agonist', 'Phaeochromocytoma CI'],
  },
  {
    id: 'hyoscine',
    genericName: 'Hyoscine (Scopolamine)',
    brandExamples: ['Transderm Scop', 'Kwells'],
    class: 'Antiemetic & Anticholinergic — Natural Muscarinic Blocker',
    systems: ['GIT', 'MSK'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Most effective muscarinic antagonist (oral or behind-the-ear patch) for motion sickness; causes dry mouth/blurred vision/drowsiness (Overdose antidote: Physostigmine!).',
    moaPD:
      'Natural tertiary-amine muscarinic (M1–M5) antagonist that crosses the blood-brain barrier to block vestibular cholinergic signalling to the vomiting centre.',
    pk: {
      absorption: 'Oral tablet or transdermal patch placed behind the ear (apply 4 h before travel; lasts 72 h!).',
      distribution: 'Tertiary amine — readily crosses BBB (causes CNS sedation/amnesia).',
      metabolism: 'Extensive hepatic esterase hydrolysis and conjugation.',
      elimination: 'Renal excretion (<5% unchanged).',
      cypNotes: 'No major CYP450 burden.',
      halfLife: 'Oral ~4.5 h; transdermal patch lasts 72 hours',
    },
    indications: [
      'Motion sickness prophylaxis (most effective agent — oral or 72-h transdermal patch)',
      'Palliative terminal airway secretions ("death rattle") and GI smooth muscle spasm (as hyoscine butylbromide/Buscopan, which does NOT cross BBB)',
    ],
    adrs: {
      common: [
        'Dry mouth, blurred vision (mydriasis/cycloplegia — wash hands after touching patch!), and drowsiness',
        'Constipation and urinary hesitancy',
      ],
      redFlag: [
        'Central & peripheral anticholinergic toxidrome in overdose ("Hot, Blind, Dry, Red, Mad" — delirium, hallucinations, hyperthermia, tachycardia)',
        'Acute angle-closure glaucoma and urinary retention in BPH',
      ],
    },
    ddis: [
      {
        interactingDrug: 'TCAs / 1st-Gen Antihistamines / Phenothiazines',
        severity: 'major',
        mechanism: 'Additive anticholinergic delirium, ileus, and hyperthermia.',
        management: 'Avoid stacking anticholinergics, especially in elderly.',
      },
    ],
    contraindications: [
      'Narrow-angle glaucoma, severe BPH/urinary obstruction, paralytic ileus, and myasthenia gravis',
    ],
    antidoteOrMonitoring:
      'Overdose antidote: IV Physostigmine (tertiary AChEi that crosses BBB to reverse central delirium!). Remind patients to wash hands after applying patch so they do not rub their eye (unilateral dilated pupil!).',
    examPearl:
      'Hyoscine (Scopolamine) hydrobromide crosses the BBB (motion sickness patch; Physostigmine antidote in overdose). Contrast with Hyoscine butylbromide (Buscopan), a quaternary amine that stays in the gut for abdominal colic!',
    highYieldTags: ['Motion sickness patch', 'Crosses BBB (M1–M5)', 'Physostigmine antidote'],
  },
  {
    id: 'granisetron',
    genericName: 'Granisetron',
    brandExamples: ['Kytril'],
    class: 'Antiemetic — 5-HT3 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Selective 5-HT3 antagonist (oral/IV/patch) for chemotherapy, radiotherapy, and postoperative N&V; no EPS, watch constipation, headache & QTc.',
    moaPD:
      'Selectively blocks peripheral vagal and central CTZ serotonin (5-HT3) receptors to prevent emetogenic serotonin signalling.',
    pk: {
      absorption: 'Oral, IV, or transdermal patch.',
      distribution: '~65% protein bound.',
      metabolism: 'Hepatic CYP3A4 metabolism.',
      elimination: 'Renal and fecal excretion.',
      cypNotes: 'CYP3A4 substrate (does not inhibit CYP450).',
      halfLife: '6–9 hours (longer than Ondansetron)',
    },
    indications: [
      'Chemotherapy-induced nausea and vomiting (CINV)',
      'Radiotherapy-induced and postoperative N&V (PONV)',
    ],
    adrs: {
      common: [
        'Headache and constipation',
      ],
      redFlag: [
        'QT interval prolongation and Serotonin Syndrome (with SSRIs/SNRIs)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'QT-Prolonging Drugs / SSRIs / Tramadol',
        severity: 'moderate',
        mechanism: 'Additive QTc prolongation or serotonergic toxicity.',
        management: 'Check ECG/electrolytes in cardiac patients.',
      },
    ],
    contraindications: [
      'Hypersensitivity to 5-HT3 antagonists or congenital long QT syndrome',
    ],
    antidoteOrMonitoring:
      'Monitor QTc in high-risk patients and bowel habits during multi-day chemo.',
    examPearl:
      'All "-setron" drugs block 5-HT3 receptors in the CTZ & vagal afferents — zero extrapyramidal symptoms (EPS) and routinely paired with Dexamethasone ± Aprepitant in highly emetogenic chemo!',
    highYieldTags: ['5-HT3 antagonist', 'CINV / RINV / PONV', 'No EPS / watch QTc'],
  },
  {
    id: 'palonosetron',
    genericName: 'Palonosetron',
    brandExamples: ['Aloxi'],
    class: 'Antiemetic — 5-HT3 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      '2nd-generation ultra-long-acting 5-HT3 antagonist (t½ ~40 h) superior for BOTH acute and delayed chemotherapy-induced N&V with lower QT risk.',
    moaPD:
      'High-affinity allosteric 5-HT3 receptor antagonist causing receptor internalization and prolonged inhibition of both CTZ and vagal emetic signalling (also inhibits NK1 cross-talk).',
    pk: {
      absorption: 'IV bolus or oral capsule (single dose per chemo cycle!).',
      distribution: '~62% protein bound.',
      metabolism: 'Hepatic CYP2D6 (~50%) and renal unchanged excretion (~40%).',
      elimination: 'Renal (~80% total).',
      cypNotes: 'Minimal CYP interactions.',
      halfLife: '~40 hours (longest-acting 5-HT3 antagonist!)',
    },
    indications: [
      'Acute AND delayed chemotherapy-induced nausea and vomiting (CINV)',
      'Postoperative and radiotherapy-induced N&V',
    ],
    adrs: {
      common: [
        'Headache and constipation',
      ],
      redFlag: [
        'Serotonin Syndrome (when stacked with SSRIs/SNRIs) and rare hypersensitivity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'SSRIs / SNRIs / Linezolid',
        severity: 'moderate',
        mechanism: 'Additive serotonergic stimulation.',
        management: 'Monitor for clonus, agitation, and fever.',
      },
    ],
    contraindications: [
      'Hypersensitivity to palonosetron',
    ],
    antidoteOrMonitoring:
      'Single pre-chemotherapy dose; monitor bowel function.',
    examPearl:
      'Palonosetron is the 2nd-generation 5-HT3 antagonist with a ~40-hour half-life, covering BOTH acute and delayed chemo vomiting with minimal QT prolongation!',
    highYieldTags: ['2nd-gen 5-HT3 (40 h)', 'Acute + delayed CINV', 'Low QT risk'],
  },
  {
    id: 'chlorpromazine',
    genericName: 'Chlorpromazine',
    brandExamples: ['Largactil', 'Thorazine'],
    class: 'Antiemetic — D2 Antagonist (Phenothiazine)',
    systems: ['GIT', 'CNS'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Low-potency phenothiazine D2 blocker for severe N&V (cancer/chemo/opioids) & refractory hiccups; watch sedation, orthostatic hypotension, EPS, QT & NMS!',
    moaPD:
      'Blocks dopamine D2 receptors in the chemoreceptor trigger zone (CTZ) and mesolimbic pathway, plus strongly blocks α1, H1, and M1 receptors.',
    pk: {
      absorption: 'Oral (variable first-pass), IM, IV, or PR.',
      distribution: 'Highly lipophilic; enters CNS readily.',
      metabolism: 'Extensive hepatic CYP2D6 metabolism.',
      elimination: 'Renal and biliary as metabolites.',
      cypNotes: 'CYP2D6 substrate and inhibitor.',
      halfLife: '~30 hours',
    },
    indications: [
      'Severe nausea & vomiting (cancer, chemotherapy, radiation, opioids, anaesthetics)',
      'Intractable hiccups and schizophrenia / acute psychosis',
    ],
    adrs: {
      common: [
        'Marked sedation (H1), orthostatic hypotension (α1), dry mouth/constipation (M1), and photosensitivity',
      ],
      redFlag: [
        'Extrapyramidal symptoms (EPS: acute dystonia, akathisia, parkinsonism, irreversible tardive dyskinesia)',
        'Neuroleptic Malignant Syndrome (NMS: fever, lead-pipe rigidity, autonomic instability, ↑↑ CK)',
        'QT prolongation, cholestatic jaundice, corneal/lens deposits, and agranulocytosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'QT-Prolonging Drugs / Alcohol / Opioids / Anticholinergics',
        severity: 'major',
        mechanism: 'Additive Torsades de Pointes, profound hypotension/sedation, and anticholinergic toxicity.',
        management: 'Check baseline ECG and avoid stacking sedatives/QT drugs.',
      },
    ],
    contraindications: [
      'Coma, severe CNS depression, bone marrow suppression, Parkinson’s disease, and phaeochromocytoma',
    ],
    antidoteOrMonitoring:
      'Monitor BP, ECG (QTc), EPS signs (treat acute dystonia with IV/IM Benztropine or Diphenhydramine), and FBC/LFTs. NMS rescue: STOP drug + cooling + IV Dantrolene / Bromocriptine.',
    examPearl:
      'Chlorpromazine is the prototype phenothiazine D2 antagonist (blocks CTZ for severe emesis + intractable hiccups) — remember low-potency = heavy H1/α1/M1 ADRs (sedation, hypotension) + EPS + cholestatic jaundice + corneal deposits!',
    highYieldTags: ['Phenothiazine D2 blocker', 'Severe N&V & hiccups', 'Sedation / hypotension / EPS'],
  },
  {
    id: 'perphenazine',
    genericName: 'Perphenazine',
    brandExamples: ['Trilafon'],
    class: 'Antiemetic — D2 Antagonist (Phenothiazine)',
    systems: ['GIT', 'CNS'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Medium-potency phenothiazine CTZ D2 antagonist for severe N&V (cancer/chemo/opioids); watch EPS, sedation, and hypotension.',
    moaPD:
      'Competitively blocks dopamine D2 receptors in the CTZ (with moderate α1/H1/M1 blockade) to suppress severe emesis.',
    pk: {
      absorption: 'Oral (heavy first-pass) or IM.',
      distribution: 'Lipophilic; crosses BBB.',
      metabolism: 'Hepatic CYP2D6 metabolism.',
      elimination: 'Renal and fecal.',
      cypNotes: 'CYP2D6 substrate.',
      halfLife: '9–12 hours',
    },
    indications: [
      'Severe nausea & vomiting (cancer, chemo, radiation, opioids, anaesthetics)',
      'Schizophrenia',
    ],
    adrs: {
      common: [
        'Sedation, orthostatic hypotension, and dry mouth',
      ],
      redFlag: [
        'Extrapyramidal symptoms (acute dystonia, akathisia, tardive dyskinesia)',
        'Neuroleptic Malignant Syndrome (NMS) and QTc prolongation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP2D6 Inhibitors (Fluoxetine, Paroxetine) / CNS Depressants',
        severity: 'major',
        mechanism: 'Raises perphenazine levels → markedly higher EPS and sedation.',
        management: 'Reduce dose or avoid strong CYP2D6 inhibitors.',
      },
    ],
    contraindications: [
      'Parkinson’s disease, coma, severe CNS depression, or bone marrow suppression',
    ],
    antidoteOrMonitoring:
      'Monitor for EPS (treat acute dystonia with Benztropine), BP, and QTc.',
    examPearl:
      'Perphenazine is a piperazine phenothiazine D2 blocker — more potent antiemetic than Chlorpromazine with slightly less hypotension, but higher EPS risk!',
    highYieldTags: ['Phenothiazine D2', 'Severe N&V', 'EPS & sedation'],
  },
  {
    id: 'prochlorperazine',
    genericName: 'Prochlorperazine',
    brandExamples: ['Stemetil', 'Compazine'],
    class: 'Antiemetic — D2 Antagonist (Phenothiazine)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Widely used hospital phenothiazine CTZ D2 antagonist (PO/IM/buccal) for severe N&V and vertigo; classic cause of acute dystonia/oculogyric crisis in young adults!',
    moaPD:
      'Potently blocks dopamine D2 receptors in the chemoreceptor trigger zone (CTZ) and vestibular pathways.',
    pk: {
      absorption: 'Oral, buccal (fast absorption bypassing stomach!), IM, or PR.',
      distribution: 'Crosses blood-brain barrier readily.',
      metabolism: 'Hepatic CYP metabolism.',
      elimination: 'Primarily biliary/fecal.',
      cypNotes: 'Additive CNS depression and QT risk.',
      halfLife: '6–9 hours',
    },
    indications: [
      'Severe nausea & vomiting (migraine, cancer, chemo, radiation, opioids, anaesthetics)',
      'Acute vestibular vertigo and labyrinthitis',
    ],
    adrs: {
      common: [
        'Sedation, orthostatic hypotension, and mild anticholinergic effects',
      ],
      redFlag: [
        'Acute EPS — especially acute dystonia / oculogyric crisis (common in young women & children!) and tardive dyskinesia',
        'Neuroleptic Malignant Syndrome (NMS) and QTc prolongation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Metoclopramide / Antipsychotics / Levodopa',
        severity: 'major',
        mechanism: 'Additive severe EPS with other D2 blockers; antagonizes Levodopa in Parkinson’s.',
        management: 'NEVER combine Prochlorperazine with Metoclopramide or give in Parkinson’s disease!',
      },
    ],
    contraindications: [
      'Parkinson’s disease, children < 2 years, and coma',
    ],
    antidoteOrMonitoring:
      'Treat acute dystonia/oculogyric crisis promptly with IV/IM Benztropine or Procyclidine/Diphenhydramine.',
    examPearl:
      'Stemetil (Prochlorperazine) is a staple Malaysian ED/ward antiemetic — classic OSCE trap: young patient develops sudden upward eye deviation (oculogyric crisis) + torticollis after Stemetil → give IV Benztropine/Procyclidine!',
    highYieldTags: ['Stemetil (CTZ D2)', 'Acute dystonia / oculogyric crisis', 'Avoid in Parkinson’s'],
  },
  {
    id: 'trifluoperazine',
    genericName: 'Trifluoperazine',
    brandExamples: ['Stelazine'],
    class: 'Antiemetic — D2 Antagonist (Phenothiazine)',
    systems: ['GIT', 'CNS'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'High-potency phenothiazine D2 blocker for severe N&V and psychosis; high EPS liability with less sedation than Chlorpromazine.',
    moaPD:
      'Potently antagonizes central dopamine D2 receptors in the CTZ and mesolimbic system.',
    pk: {
      absorption: 'Oral (first-pass metabolism).',
      distribution: 'Lipophilic; crosses BBB.',
      metabolism: 'Extensive hepatic oxidation and conjugation.',
      elimination: 'Biliary/fecal and renal.',
      cypNotes: 'Hepatic metabolism; additive EPS/QT interactions.',
      halfLife: '10–20 hours',
    },
    indications: [
      'Severe nausea & vomiting (cancer, chemo, radiation, opioids, anaesthetics)',
      'Schizophrenia / psychotic disorders',
    ],
    adrs: {
      common: [
        'Mild sedation, hypotension, and hyperprolactinaemia',
      ],
      redFlag: [
        'High risk of EPS (acute dystonia, akathisia, parkinsonism, tardive dyskinesia)',
        'Neuroleptic Malignant Syndrome (NMS) and QTc prolongation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Other D2 Blockers / QT-Prolonging Drugs / Levodopa',
        severity: 'major',
        mechanism: 'Additive EPS/QTc toxicity; antagonizes antiparkinsonian therapy.',
        management: 'Avoid in Parkinson’s disease and avoid stacking D2 blockers.',
      },
    ],
    contraindications: [
      'Parkinson’s disease, coma, bone marrow suppression, and severe liver disease',
    ],
    antidoteOrMonitoring:
      'Monitor for EPS, QTc, and hyperprolactinaemia.',
    examPearl:
      'Trifluoperazine is a high-potency phenothiazine (more EPS, less sedation/hypotension than Chlorpromazine) used for severe emesis and psychosis.',
    highYieldTags: ['High-potency phenothiazine', 'CTZ D2 blocker', 'High EPS risk'],
  },
  {
    id: 'levomepromazine',
    genericName: 'Levomepromazine',
    brandExamples: ['Nozinan'],
    class: 'Antiemetic — D2 Antagonist (Phenothiazine)',
    systems: ['GIT', 'CNS'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Broad-spectrum palliative phenothiazine (D2, 5-HT2, H1, M1, α1 block) for refractory cancer N&V; marked sedation and postural hypotension.',
    moaPD:
      'Potently blocks D2 receptors in the CTZ alongside 5-HT2, H1, M1, and α1 receptors, offering broad-spectrum antiemetic and sedative rescue in palliative care.',
    pk: {
      absorption: 'Oral or continuous SC syringe driver / IM.',
      distribution: 'Highly lipophilic; extensive CNS penetration.',
      metabolism: 'Hepatic CYP2D6/CYP3A4 metabolism.',
      elimination: 'Renal and fecal as metabolites.',
      cypNotes: 'CYP2D6 inhibitor.',
      halfLife: '15–30 hours (once daily at night in palliative care)',
    },
    indications: [
      'Refractory severe N&V (palliative cancer care, chemo, radiation, opioids, anaesthetics)',
      'Terminal palliative agitation',
    ],
    adrs: {
      common: [
        'Heavy sedation/drowsiness and postural hypotension (α1 block)',
        'Dry mouth and constipation',
      ],
      redFlag: [
        'EPS (dystonia, parkinsonism, tardive dyskinesia), NMS, lowered seizure threshold, and QTc prolongation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antihypertensives / Opioids / QT-Prolonging Agents',
        severity: 'major',
        mechanism: 'Additive severe orthostatic hypotension, CNS depression, and QTc prolongation.',
        management: 'Use low antiemetic doses (6.25 mg ON) in palliative care and monitor BP/QTc.',
      },
    ],
    contraindications: [
      'Parkinson’s disease, severe hypotension, coma, and history of NMS',
    ],
    antidoteOrMonitoring:
      'Give at bedtime to leverage sedation; monitor standing BP and EPS.',
    examPearl:
      'Levomepromazine is the classic palliative-care "rescue" broad-spectrum antiemetic when first-line agents fail — watch for heavy sedation and postural hypotension!',
    highYieldTags: ['Palliative rescue antiemetic', 'Phenothiazine D2', 'Sedation & hypotension'],
  },
  {
    id: 'haloperidol',
    genericName: 'Haloperidol',
    brandExamples: ['Haldol', 'Serenace'],
    class: 'Antiemetic — D2 Antagonist (Butyrophenone)',
    systems: ['GIT', 'CNS'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'High-potency butyrophenone D2 blocker for severe N&V (opioid/palliative/PONV) & acute delirium/psychosis; high EPS, QTc/Torsades, and NMS risk!',
    moaPD:
      'Selectively and potently blocks central dopamine D2 receptors in the CTZ (antiemetic) and mesolimbic pathway (antipsychotic) with minimal M1/H1/α1 blockade.',
    pk: {
      absorption: 'Oral (~60% bioavailability), IM, IV (requires ECG monitoring!), or SC.',
      distribution: 'Highly lipophilic; ~92% protein bound.',
      metabolism: 'Hepatic glucuronidation and CYP3A4/CYP2D6 oxidation.',
      elimination: 'Renal (~40%) and biliary (~15%).',
      cypNotes: 'CYP3A4/CYP2D6 substrate and CYP2D6 inhibitor.',
      halfLife: '14–26 hours',
    },
    indications: [
      'Severe N&V (cancer, chemo, radiation, opioids, postoperative/anaesthetics)',
      'Acute hyperactive delirium, schizophrenia, and acute psychosis',
    ],
    adrs: {
      common: [
        'Mild sedation, hypotension (less than Chlorpromazine), and hyperprolactinaemia',
      ],
      redFlag: [
        'HIGH risk of Extrapyramidal Symptoms (acute dystonia, akathisia, parkinsonism, tardive dyskinesia)',
        'QT interval prolongation and Torsades de Pointes (especially IV!)',
        'Neuroleptic Malignant Syndrome (NMS: fever, lead-pipe rigidity, ↑↑ CK)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Amiodarone / Azithromycin / Ondansetron / Erythromycin',
        severity: 'major',
        mechanism: 'Additive hERG K+ channel blockade → Torsades de Pointes!',
        management: 'Check baseline ECG (QTc) and serum K+/Mg2+ before giving IV Haloperidol.',
      },
      {
        interactingDrug: 'Levodopa / Dopamine Agonists',
        severity: 'major',
        mechanism: 'Direct D2 antagonism severely worsens Parkinson’s disease.',
        management: 'CONTRAINDICATED in Parkinson’s disease and Lewy body dementia!',
      },
    ],
    contraindications: [
      'Parkinson’s disease and Dementia with Lewy Bodies (severe sensitivity!)',
      'Congenital/acquired long QT syndrome or uncorrected hypokalaemia',
    ],
    antidoteOrMonitoring:
      'Baseline ECG (QTc) and K+/Mg2+ before IV dosing; treat acute dystonia with Benztropine; treat NMS by stopping drug + cooling + IV Dantrolene/Bromocriptine.',
    examPearl:
      'Haloperidol is a high-potency butyrophenone CTZ D2 blocker — low sedation/hypotension, HIGH EPS, QTc prolongation (Torsades IV), and strictly CI in Parkinson’s & Lewy Body Dementia!',
    highYieldTags: ['Butyrophenone D2 prototype', 'High EPS & NMS', 'QTc / Torsades (IV)'],
  },
  {
    id: 'droperidol',
    genericName: 'Droperidol',
    brandExamples: ['Droleptan', 'Inapsine'],
    class: 'Antiemetic — D2 Antagonist (Butyrophenone)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Short-acting IV/IM butyrophenone D2 antagonist for PONV and severe N&V; black-box QTc prolongation warning plus EPS & hypotension.',
    moaPD:
      'Potently antagonizes dopamine D2 receptors in the CTZ (plus mild α1 blockade) with rapid IV onset for perioperative antiemesis.',
    pk: {
      absorption: 'Administered IV or IM (onset 3–10 min, duration 2–4 h).',
      distribution: 'Crosses BBB readily.',
      metabolism: 'Extensive hepatic metabolism.',
      elimination: 'Renal (~75% as metabolites) and fecal.',
      cypNotes: 'Minimal direct CYP inhibition; additive QT interactions.',
      halfLife: '~2 hours',
    },
    indications: [
      'Postoperative nausea & vomiting (PONV) and severe N&V (cancer, chemo, radiation, opioids, anaesthetics)',
      'Acute severe agitation (emergency IM/IV)',
    ],
    adrs: {
      common: [
        'Sedation, dysphoria, and mild hypotension (α1 block)',
      ],
      redFlag: [
        'Dose-dependent QTc prolongation and Torsades de Pointes (black-box ECG monitoring warning!)',
        'EPS (acute dystonia, akathisia) and NMS',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ondansetron / Amiodarone / Macrolides',
        severity: 'major',
        mechanism: 'Additive QTc prolongation → Torsades de Pointes.',
        management: 'Check baseline 12-lead ECG and K+/Mg2+ prior to IV dosing.',
      },
    ],
    contraindications: [
      'Known or suspected QT prolongation (QTc > 440 ms M / 450 ms F) and Parkinson’s disease',
    ],
    antidoteOrMonitoring:
      'Perform baseline ECG and continue cardiac monitoring for 2–3 hours after IV administration.',
    examPearl:
      'Droperidol is a rapid-acting IV butyrophenone (Haloperidol’s shorter-acting cousin) used in anaesthesia for PONV — remember its black-box QTc/Torsades ECG requirement!',
    highYieldTags: ['IV butyrophenone (PONV)', 'Black-box QTc warning', 'EPS & hypotension'],
  },
  {
    id: 'aprepitant',
    genericName: 'Aprepitant',
    brandExamples: ['Emend'],
    class: 'Antiemetic — NK1 Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Central substance P / NK1 receptor blocker (oral) specifically targeting DELAYED chemotherapy-induced N&V (e.g., cisplatin); moderate CYP3A4 inhibitor!',
    moaPD:
      'Selectively and competitively blocks neurokinin-1 (NK1) receptors for Substance P in the CTZ (area postrema) and nucleus tractus solitarius (vomiting centre), preventing both acute and especially DELAYED chemotherapy emesis.',
    pk: {
      absorption: 'Oral bioavailability ~60–65% (IV prodrug is Fosaprepitant); 3-day chemo regimen.',
      distribution: 'Lipophilic — readily crosses BBB to reach central NK1 receptors.',
      metabolism: 'Extensive hepatic CYP3A4 oxidation.',
      elimination: 'Biliary/fecal (~86%) and renal (~5%).',
      cypNotes:
        'Moderate CYP3A4 INHIBITOR (raises Dexamethasone levels by ~2× — HALVE Dexamethasone dose!) and CYP2C9 INDUCER (lowers Warfarin INR & OCP efficacy!).',
      halfLife: '9–13 hours',
    },
    indications: [
      'Prevention of acute AND DELAYED chemotherapy-induced N&V (CINV — especially highly emetogenic cisplatin, combined with 5-HT3 antagonist + Dexamethasone)',
      'Postoperative N&V prophylaxis in high-risk patients',
    ],
    adrs: {
      common: [
        'Fatigue, hiccups, anorexia, and mild constipation/diarrhoea',
      ],
      redFlag: [
        'Major CYP3A4/CYP2C9 drug interactions (reduces Warfarin INR and hormonal contraceptive efficacy!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Dexamethasone / CYP3A4 Substrates',
        severity: 'moderate',
        mechanism: 'CYP3A4 inhibition doubles oral Dexamethasone exposure.',
        management: 'Reduce co-administered oral Dexamethasone dose by 50%!',
      },
      {
        interactingDrug: 'Warfarin / Combined OCPs',
        severity: 'major',
        mechanism: 'CYP2C9 induction lowers Warfarin INR (clotting risk) and causes OCP failure for 28 days!',
        management: 'Monitor INR for 2 weeks post-chemo and advise backup barrier contraception for 28 days.',
      },
    ],
    contraindications: [
      'Concurrent Pimozide (risk of fatal CYP3A4 QT arrhythmias)',
    ],
    antidoteOrMonitoring:
      'Halve oral Dexamethasone dose when combining; counsel on backup contraception and INR monitoring.',
    examPearl:
      'Cisplatin causes fierce acute + DELAYED vomiting (days 2–5): the gold-standard triple antiemetic regimen is 5-HT3 antagonist (Ondansetron) + NK1 antagonist (Aprepitant — blocks Substance P!) + Dexamethasone (halve its dose due to CYP3A4 DDI)!',
    highYieldTags: ['Substance P / NK1 blocker', 'Delayed CINV (cisplatin)', 'CYP3A4 inhibitor'],
  },
  {
    id: 'metoclopramide',
    genericName: 'Metoclopramide',
    brandExamples: ['Maxolon', 'Reglan'],
    class: 'Prokinetic & Antiemetic — Central/Peripheral D2 Antagonist + 5-HT4 Agonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Crosses BBB: D2 blocker + 5-HT4 agonist (↑ ACh, ↑ gastric emptying & LES tone) for gastroparesis, GERD & N&V; watch EPS (oculogyric crisis in children!), tardive dyskinesia & hyperprolactinaemia!',
    moaPD:
      'Blocks central (CTZ) and peripheral enteric D2 receptors (crosses BBB) AND weakly agonizes enteric 5-HT4 receptors → ↑ myenteric ACh release → accelerates gastric emptying, increases LES tone, and suppresses CTZ emesis (no effect on colonic transit).',
    pk: {
      absorption: 'Rapid oral absorption (~80%); also IV/IM.',
      distribution: 'Crosses blood-brain barrier AND placenta (causing central EPS & prolactin surge!).',
      metabolism: 'Hepatic sulfate/glucuronide conjugation and CYP2D6.',
      elimination: 'Predominantly renal excretion (~85% — reduce dose in CKD!).',
      cypNotes: 'CYP2D6 substrate/inhibitor; limit duration ≤5 days to prevent irreversible tardive dyskinesia!',
      halfLife: '4–6 hours',
    },
    indications: [
      'Diabetic gastroparesis and post-operative ileus / gastric stasis',
      'GERD (short-term adjunct) and chemotherapy / postoperative / migraine N&V',
    ],
    adrs: {
      common: [
        'Drowsiness, restlessness, diarrhoea, and fatigue',
        'Hyperprolactinaemia: galactorrhoea, gynaecomastia, and amenorrhoea/menstrual disorders',
      ],
      redFlag: [
        'Extrapyramidal symptoms (EPS): acute dystonia & OCULOGYRIC CRISIS (especially in children & young adults!), parkinsonism, and irreversible TARDIVE DYSKINESIA (black-box warning if >12 weeks — limit to ≤5 days!)',
        'Neuroleptic Malignant Syndrome (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antipsychotics / Prochlorperazine / Levodopa',
        severity: 'major',
        mechanism: 'Additive severe EPS with D2 blockers; directly antagonizes Levodopa in Parkinson’s disease.',
        management: 'CONTRAINDICATED in Parkinson’s disease; never stack with Prochlorperazine.',
      },
      {
        interactingDrug: 'Anticholinergics (Atropine, Hyoscine)',
        severity: 'moderate',
        mechanism: 'Antimuscarinics block myenteric ACh and cancel metoclopramide’s prokinetic motility effect.',
        management: 'Avoid concurrent antimuscarinics.',
      },
    ],
    contraindications: [
      'Mechanical GI obstruction, GI perforation, or GI haemorrhage',
      'Parkinson’s disease, phaeochromocytoma (hypertensive crisis), epilepsy, and children < 1 year',
    ],
    antidoteOrMonitoring:
      'Limit therapy to ≤5 days (max 30 mg/day); treat acute dystonia/oculogyric crisis immediately with IV/IM Benztropine or Diphenhydramine!',
    examPearl:
      'Compare Metoclopramide vs Domperidone: Metoclopramide CROSSES the BBB → causes EPS (oculogyric crisis in kids/young women, tardive dyskinesia, CI in Parkinson’s!) + hyperprolactinaemia. Domperidone stays PERIPHERAL → far less EPS (Parkinson-safe), but STILL causes hyperprolactinaemia (pituitary is outside BBB!) and QT prolongation!',
    highYieldTags: ['D2 block + 5-HT4 agonist', 'Crosses BBB → EPS/TD', 'Hyperprolactinaemia'],
  },
  {
    id: 'domperidone',
    genericName: 'Domperidone',
    brandExamples: ['Motilium'],
    class: 'Prokinetic & Antiemetic — Peripheral D2 Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Peripheral D2 blocker (minimal BBB entry → Parkinson-safe, minimal EPS) for gastroparesis, GERD & N&V; STILL causes hyperprolactinaemia AND watch QTc/arrhythmias in elderly!',
    moaPD:
      'Selectively blocks peripheral enteric D2 receptors and the CTZ (area postrema, which lies outside the BBB) with minimal CNS entry, enhancing upper GI motility and suppressing vomiting.',
    pk: {
      absorption: 'Oral bioavailability ~15% (heavy gut/hepatic first-pass); take 15–30 min before meals.',
      distribution: 'Minimal blood-brain barrier penetration (P-gp efflux) — still reaches anterior pituitary & CTZ (outside BBB)!',
      metabolism: 'Extensive hepatic CYP3A4 metabolism.',
      elimination: 'Primarily fecal (~66%) and renal (~31%).',
      cypNotes: 'CYP3A4 substrate — ketoconazole, erythromycin, and clarithromycin spike domperidone levels and cause fatal QT arrhythmias!',
      halfLife: '7–9 hours',
    },
    indications: [
      'Gastroparesis and GERD / dyspepsia (short-term)',
      'Cytotoxic / Levodopa-induced nausea & vomiting (safe in Parkinson’s disease!)',
    ],
    adrs: {
      common: [
        'Dry mouth, mild abdominal cramps',
        'Hyperprolactinaemia (galactorrhoea, gynaecomastia, amenorrhoea — pituitary lies outside the BBB!)',
      ],
      redFlag: [
        'QT interval prolongation, Torsades de Pointes, and sudden cardiac death (especially doses > 30 mg/day, elderly > 60 years, or with CYP3A4 inhibitors!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Ketoconazole, Erythromycin, Clarithromycin) & QT-Prolonging Drugs',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance and additively prolongs QTc → fatal ventricular arrhythmias!',
        management: 'CONTRAINDICATED together.',
      },
    ],
    contraindications: [
      'Prolonged QTc / underlying cardiac conduction disease / severe electrolyte disturbance',
      'Concurrent strong CYP3A4 inhibitors, prolactinoma, GI obstruction/perforation, or moderate-severe liver failure',
    ],
    antidoteOrMonitoring:
      'Use lowest effective dose (max 10 mg TDS, ≤30 mg/day) for shortest duration (≤7 days); check ECG/electrolytes in older patients.',
    examPearl:
      'Why does Domperidone cause hyperprolactinaemia AND antiemesis without causing Parkinson’s EPS? Because BOTH the CTZ (area postrema) and the anterior pituitary lie OUTSIDE the blood-brain barrier, while the striatum lies INSIDE! Always watch QTc in elderly > 60 y!',
    highYieldTags: ['Peripheral D2 (no EPS)', 'Parkinson-safe', 'QTc arrhythmia & ↑prolactin'],
  },
  {
    id: 'erythromycin',
    genericName: 'Erythromycin',
    brandExamples: ['Erythrocin', 'EES'],
    class: 'Prokinetic — Motilin Receptor Agonist (& Macrolide Antibiotic)',
    systems: ['GIT', 'Antimicrobials'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Motilin receptor agonist triggering migrating motor complex (MMC) for acute gastroparesis; watch abdominal cramps, tachyphylaxis, QTc & potent CYP3A4 inhibition!',
    moaPD:
      'Directly activates enteric smooth muscle and neuronal motilin receptors → stimulates strong antral contractions and the Migrating Motor Complex (MMC) for rapid gastric emptying (also 50S ribosomal macrolide antibiotic).',
    pk: {
      absorption: 'Oral or IV (low-dose IV used for acute ICU gastric stasis / upper GI bleed clearing).',
      distribution: 'Wide tissue distribution; poor CSF penetration.',
      metabolism: 'Hepatic CYP3A4 metabolism.',
      elimination: 'Primarily biliary/fecal excretion.',
      cypNotes: 'POTENT CYP3A4 INHIBITOR — dangerously elevates Simvastatin, Warfarin, Cisapride, Domperidone, Carbamazepine, and 2nd-gen antihistamines!',
      halfLife: '1.5–2 hours',
    },
    indications: [
      'Short-term gastroparesis and acute gastric stasis (e.g., ICU enteral feeding intolerance or clearing blood pre-endoscopy)',
      'Macrolide antibiotic indications (penicillin-allergic respiratory/skin infections, pertussis)',
    ],
    adrs: {
      common: [
        'Abdominal cramps, nausea, vomiting, and diarrhoea (direct motilin effect!)',
        'Rapid TACHYPHYLAXIS (motilin receptor downregulation limits prokinetic use to days/weeks)',
      ],
      redFlag: [
        'QT prolongation and Torsades de Pointes (especially IV)',
        'Cholestatic hepatitis (estolate salt) and infantile hypertrophic pyloric stenosis (neonates < 2 weeks)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Simvastatin / Cisapride / Domperidone / Carbamazepine / 2nd-Gen Antihistamines',
        severity: 'major',
        mechanism: 'Potent CYP3A4 inhibition causes rhabdomyolysis (statins), fatal Torsades (Cisapride/Domperidone), or excess sedation/toxicity.',
        management: 'CONTRAINDICATED with Cisapride, Domperidone, and Simvastatin; choose Azithromycin if antibiotic needed.',
      },
    ],
    contraindications: [
      'Long QT syndrome, concurrent Cisapride/Domperidone/Simvastatin, and history of erythromycin cholestatic jaundice',
    ],
    antidoteOrMonitoring:
      'Use low prokinetic doses short-term only (tachyphylaxis); review CYP3A4 co-medications and QTc.',
    examPearl:
      'Erythromycin’s famous GI side effect (motilin-induced cramps/diarrhoea) is repurposed therapeutically as an IV prokinetic for acute gastric stasis — remember its rapid TACHYPHYLAXIS and potent CYP3A4 inhibition!',
    highYieldTags: ['Motilin agonist (MMC)', 'Tachyphylaxis & cramps', 'Potent CYP3A4 inhibitor'],
  },
  {
    id: 'cisapride',
    genericName: 'Cisapride',
    brandExamples: ['Propulsid'],
    class: 'Prokinetic — 5-HT4 Agonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Pure enteric 5-HT4 agonist (↑ ACh without D2 block/EPS) withdrawn/restricted due to fatal QTc prolongation & Torsades de Pointes with macrolides/azoles!',
    moaPD:
      'Selectively agonizes myenteric 5-HT4 receptors throughout the GI tract (upper AND lower GI) → ↑ ACh release → stimulates oesophageal, gastric, and colonic motility with ZERO D2 blockade (no EPS or hyperprolactinaemia).',
    pk: {
      absorption: 'Rapid oral absorption (~40% bioavailability).',
      distribution: '~98% plasma protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 metabolism.',
      elimination: 'Renal and fecal excretion as metabolites.',
      cypNotes: 'CRITICAL CYP3A4 substrate — macrolides (Erythromycin/Clarithromycin) & azoles (Ketoconazole/Itraconazole) trigger FATAL Torsades de Pointes!',
      halfLife: '7–10 hours',
    },
    indications: [
      'GERD, gastroparesis, and chronic constipation (largely withdrawn/strictly restricted due to cardiac arrhythmia deaths)',
    ],
    adrs: {
      common: [
        'Abdominal cramps, borborygmi, and diarrhoea',
      ],
      redFlag: [
        'FATAL QTc prolongation and TORSADES DE POINTES (blocks cardiac hERG K+ channels — primary reason for global market withdrawal!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Macrolides (Erythromycin, Clarithromycin), Azoles (Ketoconazole, Fluconazole), HIV PIs & Grapefruit Juice',
        severity: 'major',
        mechanism: 'Inhibits CYP3A4 clearance of cisapride → massive plasma surge → lethal Torsades de Pointes!',
        management: 'ABSOLUTE contraindication!',
      },
    ],
    contraindications: [
      'Concurrent macrolides, azole antifungals, or any QT-prolonging drug',
      'Congenital/acquired long QT, hypokalaemia, hypomagnesaemia, or structural heart disease',
    ],
    antidoteOrMonitoring:
      'Withdrawn/restricted globally; if ever encountered on exam, check 12-lead ECG, K+/Mg2+, and screen strictly for CYP3A4 inhibitors.',
    examPearl:
      'Classic pharmacology withdrawal story: Cisapride (5-HT4 agonist) avoided Metoclopramide’s EPS, yet was pulled off the market because combining it with CYP3A4-inhibiting macrolides or azoles caused fatal TORSADES DE POINTES!',
    highYieldTags: ['5-HT4 agonist (withdrawn)', 'Torsades de Pointes', 'Macrolide/azole CYP3A4 DDI'],
  },
  {
    id: 'kaolin',
    genericName: 'Kaolin',
    brandExamples: ['Kaopectate (legacy)'],
    class: 'Antidiarrhoeal — Non-Opioid (Bulk-Forming / Hygroscopic)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Non-absorbed natural hydrated aluminium silicate adsorbent binding luminal water and toxins in acute diarrhoea & IBS; can bind co-administered oral drugs.',
    moaPD:
      'Inert hygroscopic clay adsorbent that absorbs excess luminal water, gases, and bacterial toxins inside the GI tract to firm stool consistency without systemic absorption.',
    pk: {
      absorption: 'Not absorbed systemically.',
      distribution: 'Confined strictly to GI lumen.',
      metabolism: 'None.',
      elimination: '100% fecal excretion.',
      cypNotes: 'No CYP450 interactions, but physically adsorbs oral drugs (digoxin, antibiotics) in the gut.',
      halfLife: 'GI transit time',
    },
    indications: [
      'Symptomatic relief of mild acute diarrhoea and IBS (often combined with Pectin; never replaces oral rehydration!)',
    ],
    adrs: {
      common: [
        'Mild constipation',
      ],
      redFlag: [
        'Impaired absorption of essential oral drugs (digoxin, lincomycin, chloroquine) and masks dehydration if ORS is neglected',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Digoxin / Oral Antibiotics',
        severity: 'moderate',
        mechanism: 'Physical adsorption in gut lumen lowers bioavailability.',
        management: 'Separate administration by at least 2–3 hours.',
      },
    ],
    contraindications: [
      'Intestinal obstruction or bloody invasive dysentery with high fever',
    ],
    antidoteOrMonitoring:
      'Always prioritize Oral Rehydration Salts (ORS) as the cornerstone of acute diarrhoea management.',
    examPearl:
      'Kaolin + Pectin are inert luminal adsorbents (hygroscopic bulk agents) — safe locally, NEVER replace ORS fluid replacement, and always space from other oral drugs by 2–3 hours.',
    highYieldTags: ['Luminal adsorbent', 'Non-opioid antidiarrhoeal', 'Prioritize ORS'],
  },
  {
    id: 'pectin',
    genericName: 'Pectin',
    brandExamples: ['Kaolin-Pectin suspension'],
    class: 'Antidiarrhoeal — Non-Opioid (Bulk-Forming / Hygroscopic)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Plant-derived soluble polysaccharide adsorbent paired with Kaolin to absorb luminal water and thicken loose stools in acute diarrhoea and IBS.',
    moaPD:
      'Hygroscopic polysaccharide gel that absorbs luminal intestinal water and soothes mucosa to increase stool viscosity.',
    pk: {
      absorption: 'Not absorbed systemically.',
      distribution: 'GI lumen only.',
      metabolism: 'Partially fermented by colonic flora.',
      elimination: 'Fecal excretion.',
      cypNotes: 'No CYP450 interactions; may slow gut absorption of co-administered drugs.',
      halfLife: 'GI transit time',
    },
    indications: [
      'Mild acute diarrhoea and IBS (typically paired with Kaolin)',
    ],
    adrs: {
      common: [
        'Mild bloating, flatulence, or constipation',
      ],
      redFlag: [
        'Delayed absorption of co-administered oral medications',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Digoxin / Lovastatin / Tetracyclines',
        severity: 'minor',
        mechanism: 'Binds/slows intestinal absorption.',
        management: 'Space from other medications by 2 hours.',
      },
    ],
    contraindications: [
      'Bowel obstruction',
    ],
    antidoteOrMonitoring:
      'Ensure adequate oral rehydration (ORS).',
    examPearl:
      'Pectin is a hygroscopic non-opioid bulk-forming antidiarrhoeal paired with Kaolin — purely symptomatic and subordinate to ORS rehydration.',
    highYieldTags: ['Hygroscopic bulk agent', 'Non-opioid antidiarrhoeal', 'Acute diarrhoea / IBS'],
  },
  {
    id: 'bismuth-subsalicylate',
    genericName: 'Bismuth subsalicylate',
    brandExamples: ['Pepto-Bismol'],
    class: 'Antidiarrhoeal — Colloidal Bismuth',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Antisecretory, anti-inflammatory, and antimicrobial agent for traveller’s diarrhoea, AGE, and H. pylori; causes harmless BLACK STOOLS & BLACK TONGUE — avoid in children <16 y (Reye)!',
    moaPD:
      'Splits in gut into bismuth (cytoprotective coating, binds enterotoxins, direct antimicrobial against E. coli & H. pylori) and salicylate (inhibits intestinal prostaglandin secretion → antisecretory & anti-inflammatory).',
    pk: {
      absorption: 'Bismuth is minimally absorbed (<1%); salicylate moiety is >90% absorbed systemically!',
      distribution: 'Bismuth acts locally in GI lumen; salicylate distributes systemically.',
      metabolism: 'Salicylate metabolized hepatically like aspirin.',
      elimination: 'Bismuth excreted in feces (forms black bismuth sulfide!); salicylate excreted renally.',
      cypNotes: 'No CYP450 interactions; salicylate moiety adds bleeding risk with Warfarin/NSAIDs.',
      halfLife: 'Salicylate 2–5 hours',
    },
    indications: [
      'Traveller’s diarrhoea (treatment and prophylaxis) and acute gastroenteritis (AGE)',
      'Helicobacter pylori quadruple eradication therapy and dyspepsia',
    ],
    adrs: {
      common: [
        'Harmless BLACK STOOLS (do NOT confuse with melaena!) and BLACK TONGUE (bismuth sulfide)',
        'Mild constipation',
      ],
      redFlag: [
        'Salicylate toxicity (tinnitus, metabolic acidosis) if combined with Aspirin/NSAIDs or overdosed',
        'Reye syndrome risk in children/teenagers < 16 years recovering from viral illness (salicylate moiety!)',
        'Rare bismuth neurotoxicity (encephalopathy) with prolonged excessive use in CKD',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Aspirin / NSAIDs / Tetracyclines',
        severity: 'moderate',
        mechanism: 'Salicylate raises bleeding risk; bismuth chelates tetracyclines and fluoroquinolones.',
        management: 'Avoid high-dose aspirin stacking and separate antibiotics by ≥2 hours.',
      },
    ],
    contraindications: [
      'Children/adolescents < 16 years with viral illness (Reye syndrome)',
      'Aspirin/salicylate allergy, active GI bleeding, or severe renal impairment',
    ],
    antidoteOrMonitoring:
      'Always warn patients upfront about harmless black stools and black tongue (reassure vs GI bleeding!).',
    examPearl:
      'Bismuth subsalicylate is the classic traveller’s diarrhoea drug — remember two guaranteed MCQs: (1) Harmless black stools & black tongue (bismuth sulfide, NOT melaena!), and (2) Contains SALICYLATE (avoid in children < 16 y due to Reye syndrome & aspirin allergy)!',
    highYieldTags: ['Traveller’s diarrhoea', 'Black stools & tongue', 'Salicylate / Reye caution'],
  },
  {
    id: 'loperamide',
    genericName: 'Loperamide',
    brandExamples: ['Imodium'],
    class: 'Antidiarrhoeal — Opioid Anti-Motility/Anti-Secretory',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Peripheral μ-opioid agonist (poor BBB entry, t½ 11 h) slowing GI motility & ↑ anal tone for traveller’s/acute diarrhoea; AVOID in children <2 y and invasive bloody dysentery!',
    moaPD:
      'Selectively activates enteric μ-opioid receptors in the myenteric plexus → ↓ ACh release & peristalsis, ↑ transit time/water absorption, ↑ anal sphincter tone, and exerts antisecretory action with minimal CNS penetration (pumped out of BBB by P-gp).',
    pk: {
      absorption: 'Oral (~40% absorbed, heavy first-pass metabolism → <1% reaches systemic circulation).',
      distribution: 'Excluded from CNS by P-glycoprotein (P-gp) efflux at therapeutic doses (no euphoria/abuse!).',
      metabolism: 'Extensive hepatic CYP3A4 and CYP2C8 oxidation.',
      elimination: 'Predominantly fecal excretion.',
      cypNotes: 'P-gp/CYP3A4 substrate — massive abuse doses overcome P-gp and cause CNS depression & lethal QT arrhythmias!',
      halfLife: '~11 hours',
    },
    indications: [
      'Traveller’s diarrhoea (non-bloody, afebrile) and acute watery diarrhoea in adults',
      'Chronic diarrhoea (e.g., IBS-D, high-output ileostomy)',
    ],
    adrs: {
      common: [
        'Constipation, abdominal cramps, nausea, and dry mouth',
      ],
      redFlag: [
        'Paralytic ileus, toxic megacolon (especially in invasive bloody diarrhoea / C. difficile / severe UC!)',
        'CNS & respiratory depression in young children (< 2 years — immature BBB!) or massive overdose (Antidote: Naloxone)',
        'QT prolongation / Torsades de Pointes in massive abuse overdose',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong P-gp / CYP3A4 Inhibitors (Quinidine, Ritonavir, Itraconazole)',
        severity: 'moderate',
        mechanism: 'Blocks BBB P-gp efflux → increased CNS opioid depression.',
        management: 'Avoid high doses with potent P-gp inhibitors.',
      },
    ],
    contraindications: [
      'Children < 2 years of age (ABSOLUTE CI — paralytic ileus & CNS depression!)',
      'Invasive bloody diarrhoea (dysentery) with high fever, C. difficile colitis, or acute severe Ulcerative Colitis (toxic megacolon risk!)',
    ],
    antidoteOrMonitoring:
      'Always combine with ORS hydration; stop if no improvement within 48 h or if fever/bloody stools develop. Overdose CNS/respiratory antidote: IV Naloxone.',
    examPearl:
      'Why doesn’t Loperamide cause euphoria at normal doses? P-glycoprotein pumps it right back out of the BBB! NEVER give in children < 2 years or bloody febrile dysentery / C. diff (toxic megacolon)!',
    highYieldTags: ['Peripheral μ-opioid (11 h)', 'Avoid <2 years', 'Toxic megacolon in dysentery'],
  },
  {
    id: 'diphenoxylate',
    genericName: 'Diphenoxylate',
    brandExamples: ['Lomotil (with Atropine)'],
    class: 'Antidiarrhoeal — Opioid Anti-Motility/Anti-Secretory',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Opioid antidiarrhoeal combined with subtherapeutic Atropine (Lomotil) to deter abuse; Lomotil overdose in children causes BOTH anticholinergic & opioid poisoning!',
    moaPD:
      'Pethidine-like μ-opioid agonist that inhibits enteric peristalsis and slows GI transit; co-formulated with subtherapeutic Atropine (Lomotil) to discourage high-dose opioid abuse.',
    pk: {
      absorption: 'Well absorbed orally; rapidly ester-hydrolyzed to ACTIVE metabolite difenoxin (5× more potent!).',
      distribution: 'Crosses BBB at high doses (greater CNS/abuse potential than Loperamide).',
      metabolism: 'Hepatic hydrolysis to difenoxin and conjugation.',
      elimination: 'Primarily biliary/fecal.',
      cypNotes: 'Minimal CYP burden; additive CNS depression with opioids/sedatives.',
      halfLife: 'Parent 2.5 h; active difenoxin 12–14 hours (causes DELAYED toxicity in kids!)',
    },
    indications: [
      'Acute and chronic non-invasive diarrhoea in adults (Loperamide is generally preferred for superior safety)',
    ],
    adrs: {
      common: [
        'Constipation, abdominal cramps, mild drowsiness, and dry mouth',
      ],
      redFlag: [
        'Pediatric Lomotil poisoning: EARLY anticholinergic toxidrome (Atropine: flushed, hyperthermic, delirious — Physostigmine) followed by DELAYED severe opioid coma & respiratory arrest (difenoxin — IV Naloxone + 24 h observation!)',
        'Toxic megacolon in invasive dysentery / C. difficile / severe UC',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs / Opioids / Alcohol / Anticholinergics',
        severity: 'major',
        mechanism: 'Hypertensive crisis risk with MAOIs (pethidine analogue); additive CNS/respiratory depression.',
        management: 'Avoid concurrent MAOIs and sedatives.',
      },
    ],
    contraindications: [
      'Children < 2 years (avoid in young children!), invasive bloody diarrhoea, C. difficile colitis, and obstructive jaundice',
    ],
    antidoteOrMonitoring:
      'Pediatric Lomotil ingestion requires 24-hour inpatient observation: IV Naloxone for delayed opioid respiratory arrest (and Physostigmine noted for severe anticholinergic delirium).',
    examPearl:
      'Why is Atropine added to Diphenoxylate in Lomotil? To cause unpleasant dry mouth/flushing if someone tries to abuse it! In pediatric accidental ingestion, remember the two-phase trap: early Atropine anticholinergic symptoms + delayed opioid apnea!',
    highYieldTags: ['Lomotil (+ Atropine)', 'Pediatric toxicity trap', 'Naloxone / Physostigmine'],
  },
  {
    id: 'octreotide',
    genericName: 'Octreotide',
    brandExamples: ['Sandostatin'],
    class: 'Antidiarrhoeal — Somatostatin Analogue',
    systems: ['GIT', 'Endocrine'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Long-acting somatostatin analogue inhibiting 5-HT, VIP, gastrin, GH & splanchnic blood flow; used for carcinoid, gastrinoma, dumping syndrome, acromegaly & variceal bleeding — watch GALLSTONES!',
    moaPD:
      'Synthetic octapeptide analogue of endogenous somatostatin (SST2/SST5 agonist) that inhibits secretion of serotonin (5-HT), gastrin, VIP, glucagon, insulin, and growth hormone, slows GI motility/secretion, and causes splanchnic arteriolar vasoconstriction (↓ portal pressure).',
    pk: {
      absorption: 'Administered SC or IV (also monthly IM depot LAR); destroyed orally.',
      distribution: '~65% bound to plasma lipoproteins.',
      metabolism: 'Hepatic peptide degradation (~65%).',
      elimination: 'Renal (~32% unchanged).',
      cypNotes: 'Can reduce intestinal Cyclosporine absorption and alter insulin requirements.',
      halfLife: '~1.7–2 hours (vs endogenous somatostatin ~3 minutes!)',
    },
    indications: [
      'Secretory diarrhoea & flushing in carcinoid syndrome, VIPomas, and gastrinomas',
      'Refractory post-gastrectomy dumping syndrome',
      'Acute oesophageal variceal bleeding (IV infusion — ↓ portal venous pressure!) and acromegaly',
    ],
    adrs: {
      common: [
        'Nausea, abdominal bloating, cramps, steatorrhoea, and injection-site pain',
        'Hyperglycaemia or hypoglycaemia (suppresses both insulin & glucagon)',
      ],
      redFlag: [
        'GALLSTONES / cholelithiasis (up to 20–30% on chronic use — inhibits CCK & gallbladder contractility!)',
        'Sinus bradycardia and conduction blocks',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cyclosporine / Insulin / Beta-Blockers',
        severity: 'moderate',
        mechanism: 'Reduces oral cyclosporine absorption; alters blood glucose; additive bradycardia with β-blockers.',
        management: 'Monitor cyclosporine TDM, CBG, and heart rate.',
      },
    ],
    contraindications: [
      'Hypersensitivity to octreotide',
    ],
    antidoteOrMonitoring:
      'Monitor CBG, HR, thyroid function, and periodic abdominal ultrasound for gallstones on chronic therapy.',
    examPearl:
      'Octreotide stops "too much hormone/secretion": Carcinoid (5-HT), Gastrinoma, VIPoma, Dumping syndrome, Acromegaly (GH), AND acute Variceal bleeding! Signature chronic ADR = GALLSTONES (inhibits CCK)!',
    highYieldTags: ['Somatostatin analogue', 'Carcinoid / varices / dumping', 'Gallstones ADR'],
  },
  {
    id: 'aluminium-hydroxide',
    genericName: 'Aluminium hydroxide',
    brandExamples: ['Aludrox', 'Maalox (with Mg(OH)2)'],
    class: 'PUD — Non-Systemic Antacid',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Non-systemic antacid neutralizing gastric acid for rapid symptomatic relief ONLY (does NOT heal ulcers); causes CONSTIPATION, hypophosphataemia & blocks tetracycline/FQ/iron uptake!',
    moaPD:
      'Weakly basic non-absorbed aluminium salt that chemically neutralizes gastric HCl (raising pH for rapid pain relief ONLY — does NOT heal peptic ulcers) and binds dietary phosphate in the gut lumen.',
    pk: {
      absorption: 'Minimal systemic absorption (trace Al3+ accumulates dangerously in CKD/dialysis!).',
      distribution: 'Acts locally in stomach/gut lumen.',
      metabolism: 'None.',
      elimination: 'Fecal excretion; trace absorbed Al3+ cleared renally.',
      cypNotes: 'No CYP450 interactions, BUT chelates and raises pH to block oral drug absorption!',
      halfLife: 'Gastric residence time (30–60 min fasting; 2–3 h post-meal)',
    },
    indications: [
      'Rapid symptomatic pain relief in PUD / dyspepsia / GERD (often combined with Mg(OH)2 so constipation and diarrhoea balance out!)',
      'Short-term oral phosphate binder in CKD hyperphosphataemia (rarely used now due to aluminium toxicity)',
    ],
    adrs: {
      common: [
        'CONSTIPATION ("Alu-minimum stool!")',
      ],
      redFlag: [
        'Hypophosphataemia → proximal muscle weakness and osteomalacia (binds gut phosphate)',
        'Aluminium neurotoxicity (dialysis encephalopathy) and microcytic anaemia in severe renal failure!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tetracyclines / Fluoroquinolones (Ciprofloxacin) / Oral Iron / Levothyroxine / MMF',
        severity: 'major',
        mechanism: 'Polyvalent Al3+ chelation and raised gastric pH dramatically slash oral antibiotic & iron absorption!',
        management: 'Separate administration by at least 2–4 hours!',
      },
    ],
    contraindications: [
      'Severe renal failure / dialysis (aluminium accumulation) and hypophosphataemia',
    ],
    antidoteOrMonitoring:
      'Space all antibiotics, iron, and thyroid hormones by ≥2–4 hours; pair with Mg(OH)2 to balance bowel effects.',
    examPearl:
      'Antacid bowel mnemonic: "Alu-MINIMUM" = Constipation; "Mag-MAXIMUM" (Mg(OH)2) = Diarrhoea — that’s why Maalox/Mylanta combine BOTH! Remember: antacids give rapid pain relief ONLY (do NOT heal ulcers) and chelate tetracyclines, fluoroquinolones & iron!',
    highYieldTags: ['Constipation (Alu-minimum)', 'Pain relief only', 'Chelates FQ/tetracycline/iron'],
  },
  {
    id: 'magnesium-hydroxide',
    genericName: 'Magnesium hydroxide',
    brandExamples: ['Milk of Magnesia', 'Mylanta (with Al(OH)3)'],
    class: 'PUD — Non-Systemic Antacid',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Non-systemic antacid for rapid symptomatic PUD relief ONLY; causes osmotic DIARRHOEA, hypermagnesaemia in CKD, and impairs tetracycline/FQ/iron absorption!',
    moaPD:
      'Non-absorbed alkaline magnesium salt that neutralizes gastric HCl for rapid symptomatic relief (does NOT heal ulcers) and exerts an osmotic laxative draw inside the bowel.',
    pk: {
      absorption: 'Poorly absorbed (~15–30% Mg2+ absorbed — accumulates dangerously in CKD!).',
      distribution: 'Acts locally in GI tract.',
      metabolism: 'None.',
      elimination: 'Fecal (unabsorbed) and renal (absorbed Mg2+).',
      cypNotes: 'No CYP450 interactions; chelates and impairs gut absorption of multiple oral drugs.',
      halfLife: 'Gastric residence time',
    },
    indications: [
      'Rapid symptomatic relief in PUD / dyspepsia / GERD (often combined with Al(OH)3)',
      'Short-term osmotic laxative for acute constipation',
    ],
    adrs: {
      common: [
        'Osmotic DIARRHOEA ("Milk of Magnesia = Must go!")',
      ],
      redFlag: [
        'Hypermagnesaemia in CKD (loss of deep tendon reflexes, hypotension, bradycardia, respiratory arrest!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tetracyclines / Fluoroquinolones (Ciprofloxacin) / Oral Iron / MMF',
        severity: 'major',
        mechanism: 'Divalent Mg2+ chelation and ↑ gastric pH markedly block absorption.',
        management: 'Separate by at least 2–4 hours.',
      },
    ],
    contraindications: [
      'Moderate-to-severe renal failure (eGFR < 30 mL/min — hypermagnesaemia risk) and bowel obstruction',
    ],
    antidoteOrMonitoring:
      'Avoid chronic use in CKD; treat severe hypermagnesaemia with IV Calcium gluconate.',
    examPearl:
      'Magnesium hydroxide = rapid acid neutralization + osmotic DIARRHOEA (opposite of Al(OH)3 constipation) — avoid in CKD (hypermagnesaemia) and space 2–4 h away from fluoroquinolones, tetracyclines, and iron!',
    highYieldTags: ['Diarrhoea (Mg(OH)2)', 'Hypermagnesaemia in CKD', 'Chelates FQ/tetracycline/iron'],
  },
  {
    id: 'calcium-carbonate',
    genericName: 'Calcium carbonate',
    brandExamples: ['Tums', 'Gaviscon Chewable'],
    class: 'PUD — Systemic Antacid',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Potent systemic antacid neutralizing gastric acid (rapid relief ONLY); watch rebound acid secretion, constipation, hypercalcaemia & Milk-Alkali Syndrome!',
    moaPD:
      'Reacts rapidly with gastric HCl → CaCl2 + H2O + CO2 (neutralizing acid rapidly for symptomatic relief, while Ca2+ stimulates gastrin release causing rebound acid hypersecretion).',
    pk: {
      absorption: 'Significant systemic Ca2+ absorption (~10–30%, vitamin D-dependent).',
      distribution: 'Systemic extracellular calcium pool.',
      metabolism: 'None.',
      elimination: 'Fecal (unabsorbed) and renal (absorbed Ca2+).',
      cypNotes: 'No CYP450 interactions; impairs oral absorption of tetracyclines, fluoroquinolones, iron, and levothyroxine.',
      halfLife: 'Gastric residence time',
    },
    indications: [
      'Symptomatic relief of PUD, heartburn, and dyspepsia',
      'Oral calcium supplementation and CKD phosphate binder',
    ],
    adrs: {
      common: [
        'Belching/flatulence (CO2 release), constipation, and acid rebound',
      ],
      redFlag: [
        'Milk-Alkali Syndrome (hypercalcaemia + metabolic alkalosis + AKI — especially with thiazides or in elderly/renal/cardiac patients!)',
        'Calcium nephrolithiasis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tetracyclines / Fluoroquinolones / Oral Iron / Levothyroxine',
        severity: 'major',
        mechanism: 'Ca2+ chelation and ↑ pH drastically lower oral drug absorption.',
        management: 'Separate dosing by ≥2–4 hours.',
      },
      {
        interactingDrug: 'Thiazide Diuretics',
        severity: 'moderate',
        mechanism: 'Thiazides retain Ca2+ → additive hypercalcaemia and Milk-Alkali Syndrome.',
        management: 'Monitor serum calcium closely.',
      },
    ],
    contraindications: [
      'Hypercalcaemia, calcium kidney stones; caution in elderly, renal, and cardiac patients',
    ],
    antidoteOrMonitoring:
      'Avoid excessive daily intake; monitor serum Ca2+, HCO3−, and renal profile in high-risk patients.',
    examPearl:
      'Calcium carbonate is a SYSTEMIC antacid — remember its classic exam syndrome: MILK-ALKALI SYNDROME (hypercalcaemia + metabolic alkalosis + renal failure) plus rebound gastrin secretion!',
    highYieldTags: ['Systemic antacid', 'Milk-Alkali Syndrome', 'Acid rebound & chelation'],
  },
  {
    id: 'sodium-bicarbonate',
    genericName: 'Sodium bicarbonate',
    brandExamples: ['Baking soda', 'Sodibic'],
    class: 'PUD — Systemic Antacid (& Urinary Alkalinizer / TCA Antidote)',
    systems: ['GIT', 'Emergency'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Systemic antacid (rapid relief ONLY) causing metabolic alkalosis, belching & Na+ overload (caution in elderly/HF/CKD!); IV is key antidote for TCA & salicylate overdose!',
    moaPD:
      'Directly neutralizes gastric HCl (NaHCO3 + HCl → NaCl + H2O + CO2) with rapid systemic absorption of excess Na+ and HCO3−.',
    pk: {
      absorption: 'Rapid and complete oral absorption (systemic!); IV in emergencies.',
      distribution: 'Extracellular bicarbonate buffer space.',
      metabolism: 'Equilibrates via carbonic anhydrase to CO2 + H2O.',
      elimination: 'Renal excretion of Na+ and HCO3− (alkalinizes urine!).',
      cypNotes: 'No CYP450 interactions; impairs oral absorption of tetracyclines/fluoroquinolones/iron and alters weak acid/base renal excretion.',
      halfLife: 'Immediate buffer action',
    },
    indications: [
      'Rapid symptomatic dyspepsia relief (short-term ONLY — avoided chronically due to systemic effects!)',
      'IV emergency antidote: TCA cardiotoxicity (QRS widening), salicylate/phenobarbital urinary alkalinization, and severe hyperkalaemia/metabolic acidosis',
    ],
    adrs: {
      common: [
        'Belching, gastric distension, and flatulence (CO2 gas release)',
      ],
      redFlag: [
        'Systemic METABOLIC ALKALOSIS and hypokalaemia',
        'SODIUM / FLUID OVERLOAD → hypertension, pulmonary oedema, and decompensated heart failure!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tetracyclines / Fluoroquinolones / Oral Iron',
        severity: 'major',
        mechanism: 'Elevated gastric pH impairs oral absorption.',
        management: 'Separate dosing by at least 2 hours.',
      },
    ],
    contraindications: [
      'Heart failure, uncontrolled hypertension, renal failure, cirrhosis/ascites, and metabolic alkalosis (avoid oral antacid use in elderly/renal/cardiac patients!)',
    ],
    antidoteOrMonitoring:
      'Monitor serum Na+, K+, HCO3−/ABG, and volume status during systemic/IV use.',
    examPearl:
      'As an antacid, Sodium bicarbonate is avoided in elderly, renal, and heart failure patients due to Na+ overload and systemic metabolic alkalosis — yet IV NaHCO3 is a life-saving ER antidote for TCA wide-QRS toxicity and Aspirin overdose urinary alkalinization!',
    highYieldTags: ['Systemic antacid', 'Metabolic alkalosis & Na+ load', 'IV TCA/Aspirin antidote'],
  },
  {
    id: 'cimetidine',
    genericName: 'Cimetidine',
    brandExamples: ['Tagamet'],
    class: 'PUD — H2-Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Prototype H2 blocker (heals ulcers, ↓ nocturnal acid); INFAMOUS for GYNAECOMASTIA (anti-androgen), potent CYP450 inhibition (↑ warfarin/phenytoin/theophylline), and reducing Omeprazole activation!',
    moaPD:
      'Competitively and reversibly blocks basolateral parietal cell H2 receptors → ↓ intracellular cAMP → inhibits basal (especially nocturnal) and stimulated gastric acid secretion (heals PUD ulcers).',
    pk: {
      absorption: 'Rapid oral absorption (~60–70% bioavailability); also IV.',
      distribution: 'Crosses BBB (can cause confusion in elderly!) and placenta.',
      metabolism: 'Partial hepatic oxidation (~30%).',
      elimination: 'Predominantly renal excretion (~50–70% unchanged — adjust in CKD; also blocks renal OCT2 creatinine secretion!).',
      cypNotes:
        'POTENT broad-spectrum CYP450 INHIBITOR (CYP1A2, CYP2C9, CYP2D6, CYP3A4) — dangerously spikes Warfarin, Phenytoin, and Theophylline levels!',
      halfLife: '~2 hours',
    },
    indications: [
      'Gastric and duodenal peptic ulcers (promotes ulcer healing)',
      'GERD and dyspepsia (largely superseded by Famotidine or PPIs due to DDIs/ADRs)',
    ],
    adrs: {
      common: [
        'Headache, dizziness, and mild bowel changes',
        'Benign mild serum creatinine rise without true GFR drop (blocks tubular Cr secretion)',
      ],
      redFlag: [
        'GYNAECOMASTIA, galactorrhoea, and impotence (potent anti-androgen receptor blockade & ↑ prolactin!)',
        'CNS confusion, delirium, and hallucinations in elderly or CKD patients (crosses BBB)',
        'Major CYP450 drug toxicities (Warfarin haemorrhage, Phenytoin/Theophylline toxicity)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Phenytoin / Theophylline / Diazepam',
        severity: 'major',
        mechanism: 'Potent CYP450 inhibition markedly elevates plasma levels → bleeding or CNS/cardiac toxicity!',
        management: 'AVOID Cimetidine — switch to Famotidine or Pantoprazole.',
      },
      {
        interactingDrug: 'Omeprazole (PPIs)',
        severity: 'moderate',
        mechanism: 'Raising gastric pH with Cimetidine reduces acid-dependent activation of Omeprazole in parietal cells!',
        management: 'Do not take H2 blockers simultaneously with morning PPIs.',
      },
    ],
    contraindications: [
      'Exclude gastric malignancy before chronic empirical ulcer treatment; adjust dose in CKD',
    ],
    antidoteOrMonitoring:
      'Monitor INR/drug levels if co-prescribed with CYP substrates; prefer Famotidine or a PPI in polypharmacy patients.',
    examPearl:
      'Exam favorite! Cimetidine = "Cime-TIT-idine" (anti-androgenic GYNAECOMASTIA + impotence) AND a potent CYP450 INHIBITOR (spikes Warfarin, Phenytoin, Theophylline) + impairs Omeprazole acid-activation!',
    highYieldTags: ['H2 blocker prototype', 'Gynaecomastia (anti-androgen)', 'Potent CYP450 inhibitor'],
  },
  {
    id: 'ranitidine',
    genericName: 'Ranitidine',
    brandExamples: ['Zantac (legacy)'],
    class: 'PUD — H2-Receptor Antagonist',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'H2-receptor antagonist lowering basal & nocturnal gastric acid for PUD/GERD without Cimetidine’s gynaecomastia or heavy CYP450 inhibition (recalled globally due to NDMA impurity; replaced by Famotidine).',
    moaPD:
      'Competitively blocks parietal cell H2 receptors → ↓ cAMP → suppresses basal (nocturnal) and meal-stimulated gastric acid secretion.',
    pk: {
      absorption: 'Oral bioavailability ~50%; also IV/IM.',
      distribution: 'Low protein binding (~15%).',
      metabolism: 'Partial hepatic metabolism (~30%).',
      elimination: 'Predominantly renal excretion (~70% unchanged after IV; adjust in CKD).',
      cypNotes: 'Minimal CYP450 inhibition (much cleaner DDI profile than Cimetidine).',
      halfLife: '2–3 hours',
    },
    indications: [
      'Peptic ulcer disease (gastric/duodenal) and GERD (historical mainstay; recalled due to NDMA contaminant — Famotidine is now preferred H2 blocker)',
    ],
    adrs: {
      common: [
        'Headache, mild constipation or diarrhoea (no anti-androgenic gynaecomastia!)',
      ],
      redFlag: [
        'Confusion in elderly/CKD, rare bradycardia (rapid IV), and thrombocytopenia',
        'Global regulatory withdrawal/recall due to NDMA nitrosamine impurity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ketoconazole / Atazanavir (Acid-Dependent Oral Drugs)',
        severity: 'moderate',
        mechanism: 'Elevated gastric pH decreases dissolution and absorption.',
        management: 'Separate administration or choose alternative.',
      },
    ],
    contraindications: [
      'Acute porphyria (rare precipitation) and hypersensitivity',
    ],
    antidoteOrMonitoring:
      'Adjust dose in renal impairment; note modern clinical transition to Famotidine.',
    examPearl:
      'Ranitidine and Famotidine are H2 blockers that avoid Cimetidine’s gynaecomastia and CYP450 inhibition — note Ranitidine was recalled over NDMA impurity, making Famotidine the current clinical H2 blocker of choice.',
    highYieldTags: ['H2 antagonist (no CYP/gynaeco)', 'PUD & GERD', 'Replaced by Famotidine'],
  },
  {
    id: 'misoprostol',
    genericName: 'Misoprostol',
    brandExamples: ['Cytotec'],
    class: 'PUD — Mucoprotective (Prostaglandin E1 Analogue)',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: true,
    summary:
      'Synthetic PGE1 analogue preventing NSAID-induced gastric ulcers (↑ mucus/HCO3−, ↓ acid); causes diarrhoea & ABSOLUTE CI in PREGNANCY (abortifacient)!',
    moaPD:
      'Binds EP3 receptors on gastric parietal cells (↓ cAMP → ↓ acid secretion) and gastric epithelial cells (↑ protective mucus, ↑ HCO3− secretion, and ↑ mucosal blood flow — directly replacing prostaglandins depleted by NSAIDs!).',
    pk: {
      absorption: 'Rapid oral absorption; ester-hydrolyzed to active misoprostol acid.',
      distribution: 'Wide tissue distribution including myometrium (potent uterotonic!).',
      metabolism: 'Hepatic fatty-acid β-oxidation.',
      elimination: 'Renal (~80%) and fecal.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '20–40 minutes (requires QID dosing)',
    },
    indications: [
      'Prevention of NSAID-induced gastric ulcers (especially high-risk patients)',
      'Obstetrics: cervical ripening, labour induction, medical abortion, and postpartum haemorrhage (off-label/guideline)',
    ],
    adrs: {
      common: [
        'Dose-limiting watery DIARRHOEA and abdominal cramping (very common!)',
      ],
      redFlag: [
        'Uterine contractions, miscarriage, premature labour, uterine rupture, and Moebius syndrome (teratogenic — ABSOLUTE CI in pregnancy for PUD!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Magnesium-Containing Antacids',
        severity: 'moderate',
        mechanism: 'Worsens misoprostol-induced osmotic diarrhoea.',
        management: 'Avoid concurrent magnesium antacids.',
      },
    ],
    contraindications: [
      'PREGNANCY (ABSOLUTE contraindication when prescribed for PUD — abortifacient!)',
      'Women of childbearing potential without reliable contraception',
    ],
    antidoteOrMonitoring:
      'Confirm negative pregnancy test and contraception before prescribing for NSAID ulcer prophylaxis; take with meals to lessen diarrhoea.',
    examPearl:
      'Misoprostol = PGE1 analogue ("Miso-PROST-ol") that replaces NSAID-depleted gastric prostaglandins — remember its two guaranteed exam points: DIARRHOEA and ABSOLUTE CI IN PREGNANCY (causes uterine contractions / abortion)!',
    highYieldTags: ['PGE1 analogue', 'NSAID ulcer prevention', 'Pregnancy ABSOLUTE CI'],
  },
  {
    id: 'sucralfate',
    genericName: 'Sucralfate',
    brandExamples: ['Carafate', 'Ulcogant'],
    class: 'PUD — Mucoprotective Agent',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Acid-activated viscous polymer coating ulcer craters physically (needs acidic stomach pH < 4 — do NOT co-give with antacids/PPIs!); causes constipation & blocks drug absorption.',
    moaPD:
      'Aluminium sucrose octasulfate that polymerizes ONLY in an acidic stomach (pH < 4) into a sticky negatively charged gel that binds positively charged proteins in the ulcer crater base, forming a physical protective barrier for ~6 hours.',
    pk: {
      absorption: 'Minimal systemic absorption (<5%; trace Al3+ accumulates in severe CKD!).',
      distribution: 'Acts locally on ulcerated gastroduodenal mucosa.',
      metabolism: 'None.',
      elimination: 'Excreted >90% unchanged in feces.',
      cypNotes: 'No CYP450 interactions, BUT physically binds oral drugs in the stomach!',
      halfLife: 'Local mucosal adhesion ~6 hours (QID on empty stomach)',
    },
    indications: [
      'Duodenal and gastric peptic ulcer disease (alternative mucoprotective)',
      'Stress ulcer prophylaxis in ICU (avoids raising gastric pH → lower VAP risk than PPIs)',
    ],
    adrs: {
      common: [
        'Constipation (aluminium content)',
      ],
      redFlag: [
        'Aluminium toxicity / encephalopathy in severe CKD / dialysis patients',
        'Bezoar formation in delayed gastric emptying',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antacids / PPIs / H2 Blockers',
        severity: 'moderate',
        mechanism: 'Sucralfate REQUIRES gastric acid (pH < 4) to polymerize — raising stomach pH inactivates it!',
        management: 'Take Sucralfate on an empty stomach at least 30–60 min before antacids/meals.',
      },
      {
        interactingDrug: 'Fluoroquinolones / Tetracyclines / Phenytoin / Warfarin / Digoxin / Levothyroxine',
        severity: 'major',
        mechanism: 'Sticky polymer binds oral medications in GI tract, blocking absorption.',
        management: 'Give all other oral medications at least 2 hours BEFORE Sucralfate!',
      },
    ],
    contraindications: [
      'Severe renal failure / dialysis (aluminium accumulation)',
    ],
    antidoteOrMonitoring:
      'Take 1 hour before meals on an empty stomach and separate all other oral drugs by ≥2 hours.',
    examPearl:
      'Sucralfate ("Sugar-coat the ulcer") MUST have stomach acid (pH < 4) to form its protective paste — so NEVER take it simultaneously with antacids or PPIs, and space other oral drugs 2 hours apart!',
    highYieldTags: ['Physical ulcer barrier', 'Needs acid (pH < 4)', 'Constipation & drug binding'],
  },
  {
    id: 'bismuth-compounds',
    genericName: 'Bismuth compounds / salts',
    brandExamples: ['De-Nol (Tripotassium dicitratobismuthate)', 'Pylera'],
    class: 'PUD — Mucoprotective Agent',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Colloidal bismuth salts coating peptic ulcers, boosting mucus/HCO3−, and directly killing H. pylori (bismuth quadruple therapy); harmless black stools & tongue!',
    moaPD:
      'Coats ulcerated gastroduodenal mucosa, stimulates local mucosal prostaglandin/mucus/bicarbonate secretion, chelates pepsin, and directly disrupts Helicobacter pylori cell walls.',
    pk: {
      absorption: 'Minimal systemic absorption (<1% — trace bismuth accumulates in severe CKD!).',
      distribution: 'Local mucosal action inside stomach/duodenum.',
      metabolism: 'None.',
      elimination: 'Excreted >99% in feces as black bismuth sulfide.',
      cypNotes: 'No CYP450 interactions; chelates tetracyclines/fluoroquinolones if unspaced.',
      halfLife: 'Local GI transit',
    },
    indications: [
      'Peptic ulcer disease (mucoprotective healing)',
      'Helicobacter pylori bismuth quadruple eradication therapy (PPI + Bismuth + Tetracycline + Metronidazole)',
    ],
    adrs: {
      common: [
        'Harmless dark/black discoloration of stools and tongue (bismuth sulfide)',
        'Mild nausea or constipation',
      ],
      redFlag: [
        'Rare bismuth encephalopathy (ataxia, confusion, myoclonus) with prolonged high-dose use or severe renal failure',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antacids / Milk / Fluoroquinolones / Oral Iron',
        severity: 'moderate',
        mechanism: 'Antacids/milk impair mucosal coating; bismuth chelates fluoroquinolones and iron.',
        management: 'Take on empty stomach; space antibiotics/iron by ≥2 hours.',
      },
    ],
    contraindications: [
      'Severe renal impairment and pregnancy',
    ],
    antidoteOrMonitoring:
      'Limit treatment courses to 4–8 weeks; warn patient about harmless black stools/tongue.',
    examPearl:
      'Bismuth salts do double duty in PUD: physical ulcer barrier + direct H. pylori eradication (key component of bismuth quadruple therapy when clarithromycin resistance is high)!',
    highYieldTags: ['Mucoprotective + H. pylori', 'Bismuth quadruple therapy', 'Black stools/tongue'],
  },
  {
    id: 'carbenoxolone-sodium',
    genericName: 'Carbenoxolone sodium',
    brandExamples: ['Biogastrone'],
    class: 'PUD — Mucoprotective Agent',
    systems: ['GIT'],
    block: 'GIT',
    isPrototype: false,
    summary:
      'Liquorice-derived mucoprotectant (↑ gastric mucus & epithelial lifespan) for PUD; notorious for mineralocorticoid PSEUDO-ALDOSTERONISM (Na+ retention, oedema, HTN, hypokalaemia)!',
    moaPD:
      'Synthetic glycyrrhetinic acid (liquorice) derivative that enhances gastric mucosal mucus production, prolongs epithelial cell lifespan, and inhibits 11β-HSD2 (causing cortisol to activate renal mineralocorticoid receptors!).',
    pk: {
      absorption: 'Well absorbed orally; undergoes enterohepatic recirculation.',
      distribution: '>99% bound to plasma albumin.',
      metabolism: 'Hepatic glucuronidation.',
      elimination: 'Primarily biliary/fecal.',
      cypNotes: 'No CYP450 interactions; high protein binding.',
      halfLife: '13–19 hours',
    },
    indications: [
      'Peptic ulcer disease (historical mucoprotective agent — largely replaced by PPIs due to mineralocorticoid ADRs)',
      'Topical gel for oral aphthous ulcers',
    ],
    adrs: {
      common: [
        'Mild headache and weight gain',
      ],
      redFlag: [
        'Aldosterone-like (mineralocorticoid) toxicity via 11β-HSD2 inhibition: Na+ & water retention, oedema, HYPERTENSION, HYPOKALAEMIA, and heart failure decompensation!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Thiazide / Loop Diuretics & Digoxin',
        severity: 'major',
        mechanism: 'Severe additive hypokalaemia precipitating fatal digoxin arrhythmias (Spironolactone blocks BOTH its ADRs AND ulcer healing!).',
        management: 'Monitor serum K+ and BP closely; avoid with digoxin.',
      },
    ],
    contraindications: [
      'Hypertension, congestive heart failure, renal/hepatic failure, and elderly patients',
    ],
    antidoteOrMonitoring:
      'Monitor BP, body weight/oedema, and serum potassium closely.',
    examPearl:
      'Carbenoxolone is a liquorice derivative that heals ulcers by boosting gastric mucus — its classic MCQ ADR is pseudo-hyperaldosteronism (HTN, oedema, hypokalaemia via 11β-HSD2 blockade)!',
    highYieldTags: ['Liquorice mucoprotectant', '11β-HSD2 inhibition', 'HTN / oedema / ↓K+'],
  },
];
