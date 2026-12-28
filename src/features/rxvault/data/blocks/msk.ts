import type { DrugEntry } from '../../types';

export const MSK_CURRICULUM_DRUGS: DrugEntry[] = [
  {
    id: 'edrophonium',
    genericName: 'Edrophonium',
    brandExamples: ['Tensilon'],
    class: 'Reversible Anticholinesterase (Non-Covalent, Short-Acting)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Ultra-short non-covalent AChE inhibitor (does NOT cross BBB) for Tensilon MG test; differentiates myasthenic vs cholinergic crisis.',
    moaPD:
      'Reversibly binds the anionic site of acetylcholinesterase (AChE) non-covalently, transiently raising synaptic ACh at the neuromuscular junction (rapid onset ~30–60 s, duration 5–15 min).',
    pk: {
      absorption: 'IV administration only (quaternary ammonium — poor oral uptake).',
      distribution: 'Quaternary amine — does NOT cross the blood-brain barrier.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Rapid renal excretion (~70% unchanged).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Clinical duration 5–15 minutes',
    },
    indications: [
      'Diagnostic Tensilon test for Myasthenia Gravis (transiently improves ptosis/muscle strength)',
      'Differentiates myasthenic crisis (improves) vs cholinergic crisis (worsens)',
    ],
    adrs: {
      common: [
        'Transient salivation, lacrimation, sweating, and abdominal cramps',
        'Muscle fasciculations',
      ],
      redFlag: [
        'Severe worsening of respiratory muscle weakness in cholinergic crisis',
        'Severe bradycardia, AV block, bronchospasm, and hypotension',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Atropine',
        severity: 'moderate',
        mechanism: 'Muscarinic antagonist directly reverses muscarinic bradycardia/bronchorrhea (kept ready at bedside).',
        management: 'ALWAYS keep IV Atropine and airway/resuscitation equipment ready during Tensilon testing.',
      },
      {
        interactingDrug: 'Beta-Blockers / Digoxin',
        severity: 'moderate',
        mechanism: 'Additive vagotonic bradycardia and AV nodal block.',
        management: 'Continuous ECG monitoring during test.',
      },
    ],
    contraindications: [
      'Mechanical intestinal or urinary tract obstruction',
      'Severe bradycardia or active asthma without bedside Atropine/resuscitation',
    ],
    antidoteOrMonitoring:
      'Antidote for cholinergic crisis / severe muscarinic toxicity: IV Atropine. Always have Atropine syringe drawn up and resuscitation equipment at bedside before injecting Edrophonium.',
    examPearl:
      'Tensilon test rule: Myasthenic crisis (too little ACh) IMPROVES with Edrophonium; Cholinergic crisis (too much AChE inhibitor) WORSENS — immediately rescue with IV Atropine!',
    highYieldTags: ['Tensilon test (MG)', 'Non-covalent AChEi', 'Atropine rescue'],
  },
  {
    id: 'pyridostigmine',
    genericName: 'Pyridostigmine',
    brandExamples: ['Mestinon'],
    class: 'Reversible Anticholinesterase (Covalent, Intermediate-Acting)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'First-line long-term oral AChE inhibitor for Myasthenia Gravis; longer duration than Neostigmine and does NOT enter CNS.',
    moaPD:
      'Reversibly carbamylates (covalent) AChE plus exerts a direct nicotinic receptor agonist effect at the neuromuscular junction, restoring muscle strength with longer duration (3–6 h) than Neostigmine.',
    pk: {
      absorption: 'Poor and variable oral GIT absorption (10–20% bioavailability).',
      distribution: 'Quaternary amine — does NOT enter the CNS.',
      metabolism: 'Destroyed by plasma esterases and hepatic hydrolysis.',
      elimination: 'Predominantly renal excretion (~75% unchanged).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '3–4 hours (duration of action 3–6 hours)',
    },
    indications: [
      'First-line long-term oral symptomatic treatment of Myasthenia Gravis',
      'Management of myasthenic crisis (with ICU/immunotherapy support)',
    ],
    adrs: {
      common: [
        'Muscarinic GI effects: abdominal cramps, diarrhoea, nausea, hypersalivation',
        'Sweating, miosis, and mild muscle fasciculations',
      ],
      redFlag: [
        'Cholinergic crisis (overdose: paradoxical flaccid weakness, respiratory failure, severe bronchorrhea, bradycardia)',
        'Bronchospasm in asthma/COPD',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Aminoglycosides / Non-Depolarizing NMBs',
        severity: 'major',
        mechanism: 'Aminoglycosides worsen MG neuromuscular transmission; pyridostigmine antagonizes non-depolarizing NMBs.',
        management: 'Avoid aminoglycosides, fluoroquinolones, and β-blockers in MG patients.',
      },
      {
        interactingDrug: 'Atropine',
        severity: 'moderate',
        mechanism: 'Antagonizes muscarinic side effects while preserving nicotinic NMJ rescue.',
        management: 'Used as antidote for severe muscarinic/cholinergic toxicity.',
      },
    ],
    contraindications: [
      'Mechanical GI or urinary tract obstruction',
      'Caution in bronchial asthma, bradycardia, and peptic ulcer disease',
    ],
    antidoteOrMonitoring:
      'Monitor muscle strength (ptosis, swallowing, FVC) vs muscarinic symptoms; treat cholinergic toxicity with IV Atropine.',
    examPearl:
      'Pyridostigmine is preferred over Neostigmine for chronic Myasthenia Gravis because of its longer duration (3–6 h) and fewer muscarinic GI side effects; neither crosses the BBB.',
    highYieldTags: ['Chronic MG 1st-line', 'Quaternary (no CNS)', 'Covalent AChEi'],
  },
  {
    id: 'neostigmine',
    genericName: 'Neostigmine',
    brandExamples: ['Prostigmin'],
    class: 'Reversible Anticholinesterase (Covalent, Shorter-Acting)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Covalent peripheral AChE inhibitor (no CNS entry) for reversing d-Tubocurarine NMBs, paralytic ileus, bladder atony, and MG.',
    moaPD:
      'Reversibly carbamylates AChE and directly stimulates skeletal muscle nicotinic (NM) receptors, increasing synaptic ACh at both neuromuscular junctions and autonomic muscarinic sites.',
    pk: {
      absorption: 'Poor oral absorption; commonly given IV/IM/SC in hospital settings.',
      distribution: 'Quaternary ammonium — does NOT enter the CNS.',
      metabolism: 'Hydrolyzed by plasma esterases and hepatic microsomal enzymes.',
      elimination: 'Renal excretion (~50% unchanged).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '1–1.5 hours (shorter acting than Pyridostigmine)',
    },
    indications: [
      'Reversal of competitive non-depolarizing neuromuscular blockers (e.g., d-Tubocurarine — always pair with Atropine/Glycopyrrolate!)',
      'Postoperative paralytic ileus and urinary bladder atony (non-obstructive)',
      'Long-term treatment of Myasthenia Gravis',
    ],
    adrs: {
      common: [
        'Salivation, nausea, abdominal cramps, diarrhoea, and sweating',
        'Miosis and bradycardia',
      ],
      redFlag: [
        'Severe bradycardia, AV block, or asystole (if given IV without Atropine/Glycopyrrolate!)',
        'Bronchospasm and profuse bronchial secretions',
        'Cholinergic crisis with overdose',
      ],
    },
    ddis: [
      {
        interactingDrug: 'd-Tubocurarine / Non-Depolarizing NMBs',
        severity: 'major',
        mechanism: 'Elevated synaptic ACh competitively displaces non-depolarizing blockers from NM receptors.',
        management: 'Therapeutic antidote — always co-administer with Atropine or Glycopyrrolate to block muscarinic bradycardia.',
      },
      {
        interactingDrug: 'Succinylcholine (Depolarizing NMB)',
        severity: 'major',
        mechanism: 'Inhibits plasma cholinesterase and worsens Phase I depolarizing block!',
        management: 'NEVER use Neostigmine to reverse Succinylcholine.',
      },
    ],
    contraindications: [
      'Mechanical intestinal or urinary obstruction (risk of perforation!)',
      'Peritonitis or severe bradycardia without antimuscarinic cover',
    ],
    antidoteOrMonitoring:
      'Always co-administer with Atropine or Glycopyrrolate when reversing surgical NMBs; monitor ECG, HR, and train-of-four neuromuscular recovery.',
    examPearl:
      'Neostigmine = "Neo-CNS" (NO CNS entry!). Classic surgical pairing: Neostigmine reverses d-Tubocurarine at nicotinic NM receptors while co-given Atropine/Glycopyrrolate blocks unwanted muscarinic bradycardia and salivation.',
    highYieldTags: ['Reverses d-Tubocurarine', 'Ileus & bladder atony', 'No CNS entry'],
  },
  {
    id: 'physostigmine',
    genericName: 'Physostigmine',
    brandExamples: ['Antilirium'],
    class: 'Reversible Anticholinesterase (Natural Tertiary Amine)',
    systems: ['MSK', 'Emergency'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Tertiary-amine AChE inhibitor that CROSSES the BBB — specific antidote for central/peripheral anticholinergic (Atropine/TCA/Scopolamine) poisoning.',
    moaPD:
      'Natural tertiary amine that reversibly inhibits AChE both peripherally AND centrally across the blood-brain barrier, restoring cholinergic neurotransmission in CNS delirium and peripheral sites.',
    pk: {
      absorption: 'Well absorbed orally, parenterally (IV/IM), and topically (ophthalmic).',
      distribution: 'Uncharged tertiary amine — readily CROSSES the blood-brain barrier.',
      metabolism: 'Rapidly hydrolyzed by plasma esterases.',
      elimination: 'Renal excretion of breakdown products.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '15–40 minutes (short duration; may require cautious repeat dosing)',
    },
    indications: [
      'Antidote for anticholinergic toxidrome / overdose (Atropine, Scopolamine/Hyoscine, Lomotil, selected antihistamine/TCA delirium)',
      'Glaucoma (miotic reducing intraocular pressure)',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, salivation, diaphoresis, and abdominal cramping',
        'Miosis',
      ],
      redFlag: [
        'High-dose CNS convulsions / seizures',
        'Severe bradycardia, heart block, or asystole (especially in TCA overdose with QRS widening!)',
        'Skeletal muscle paralysis and bronchospasm',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tricyclic Antidepressants (Amitriptyline)',
        severity: 'major',
        mechanism: 'Reverses central anticholinergic delirium, but can trigger seizures or asystole if QRS > 100 ms.',
        management: 'Check ECG first (sodium bicarbonate is 1st-line for TCA cardiotoxicity/QRS widening); give physostigmine slowly only with ECG monitoring.',
      },
    ],
    contraindications: [
      'Asthma, gangrene, mechanical GI/GU obstruction, or cardiac conduction defects (wide QRS / AV block)',
      'Avoid rapid IV bolus (precipitates seizures and bradycardia)',
    ],
    antidoteOrMonitoring:
      'Administer slowly IV with continuous ECG monitoring and bedside Atropine ready to reverse excessive cholinergic toxicity.',
    examPearl:
      'Why Physostigmine (and NOT Neostigmine) for Atropine/Scopolamine poisoning? Because Physostigmine is a TERTIARY amine ("Physo-fixes the brain") that crosses the BBB to reverse central delirium ("Mad as a hatter")!',
    highYieldTags: ['Crosses BBB (tertiary)', 'Atropine antidote', 'Seizures/bradycardia'],
  },
  {
    id: 'donepezil',
    genericName: 'Donepezil',
    brandExamples: ['Aricept'],
    class: 'Reversible Anticholinesterase — Selective CNS AChEi',
    systems: ['MSK', 'CNS'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Centrally selective reversible AChE inhibitor for mild-to-severe Alzheimer’s disease; watch GI upset and bradycardia.',
    moaPD:
      'Reversibly and selectively inhibits central acetylcholinesterase (AChE) in the cerebral cortex and hippocampus, enhancing cholinergic neurotransmission to modestly improve cognition in Alzheimer’s disease.',
    pk: {
      absorption: 'Complete oral bioavailability (~100%); once-daily bedtime dosing.',
      distribution: 'Crosses BBB readily; ~96% plasma protein bound.',
      metabolism: 'Hepatic CYP2D6 and CYP3A4 plus glucuronidation.',
      elimination: 'Renal (~57%) and fecal.',
      cypNotes: 'CYP2D6/CYP3A4 substrate.',
      halfLife: '~70 hours (once daily)',
    },
    indications: [
      'Alzheimer’s disease (mild, moderate, and severe dementia)',
      'Dementia with Lewy bodies (off-label)',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, diarrhoea, and anorexia',
        'Insomnia, vivid dreams, and muscle cramps',
      ],
      redFlag: [
        'Vagotonic bradycardia, AV block, and syncope',
        'GI bleeding / peptic ulcer reactivation and seizures',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Anticholinergics (Atropine, Benztropine, Diphenhydramine)',
        severity: 'moderate',
        mechanism: 'Direct pharmacodynamic antagonism worsens cognition.',
        management: 'Avoid concurrent anticholinergic medications in dementia patients.',
      },
      {
        interactingDrug: 'Beta-Blockers / Digoxin / Verapamil',
        severity: 'moderate',
        mechanism: 'Additive bradycardia and AV conduction delay.',
        management: 'Monitor pulse and ECG.',
      },
    ],
    contraindications: [
      'Hypersensitivity to piperidine derivatives',
      'Caution in sick sinus syndrome, active peptic ulcer disease, and severe asthma/COPD',
    ],
    antidoteOrMonitoring:
      'Monitor resting heart rate, weight/GI tolerance, and cognitive function; give at night or with food to reduce nausea.',
    examPearl:
      'Donepezil, Rivastigmine, and Galantamine are selective CNS AChE inhibitors for Alzheimer’s disease — they provide symptomatic cognitive stabilization without halting underlying neurodegeneration.',
    highYieldTags: ['Alzheimer’s disease', 'Selective CNS AChEi', 'Bradycardia & GI upset'],
  },
  {
    id: 'rivastigmine',
    genericName: 'Rivastigmine',
    brandExamples: ['Exelon'],
    class: 'Reversible Anticholinesterase — Selective CNS AChEi',
    systems: ['MSK', 'CNS'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Centrally acting dual AChE/BuChE inhibitor for Alzheimer’s and Parkinson’s dementia; transdermal patch reduces GI ADRs.',
    moaPD:
      'Pseudo-irreversible carbamate inhibitor of central acetylcholinesterase and butyrylcholinesterase, augmenting cortical ACh levels.',
    pk: {
      absorption: 'Oral or transdermal patch (patch avoids GI peak-related nausea/vomiting).',
      distribution: 'Crosses BBB readily; ~40% protein bound.',
      metabolism: 'Hydrolyzed directly by target esterases (minimal hepatic CYP450 involvement).',
      elimination: 'Renal excretion of sulfate metabolite.',
      cypNotes: 'Minimal CYP450 drug interactions (advantage in polypharmacy elderly patients).',
      halfLife: 'Plasma t½ ~1.5 h (central AChE inhibition lasts ~10 h)',
    },
    indications: [
      'Mild-to-moderate Alzheimer’s disease',
      'Parkinson’s disease dementia',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, diarrhoea, and weight loss (lower with transdermal patch)',
        'Dizziness and headache',
      ],
      redFlag: [
        'Bradycardia, syncope, and AV block',
        'Severe dehydration from vomiting or peptic ulcer bleeding',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Anticholinergic Agents',
        severity: 'moderate',
        mechanism: 'Pharmacodynamic antagonism reduces therapeutic efficacy.',
        management: 'Avoid concurrent antimuscarinics.',
      },
    ],
    contraindications: [
      'Hypersensitivity to carbamate derivatives or severe skin reactions to patch',
      'Caution in severe bradyarrhythmias, active PUD, and asthma',
    ],
    antidoteOrMonitoring:
      'Rotate daily transdermal patch site and always remove old patch before applying new one; monitor weight, GI symptoms, and HR.',
    examPearl:
      'Rivastigmine bypasses CYP450 metabolism and is available as a transdermal patch — making it useful for Alzheimer’s and Parkinson’s disease dementia when oral GI side effects limit therapy.',
    highYieldTags: ['Alzheimer’s & PD dementia', 'No CYP450', 'Transdermal patch'],
  },
  {
    id: 'tacrine',
    genericName: 'Tacrine',
    brandExamples: ['Cognex'],
    class: 'Reversible Anticholinesterase — Selective CNS AChEi',
    systems: ['MSK', 'CNS'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'First centrally acting AChE inhibitor approved for Alzheimer’s disease; largely obsolete/withdrawn due to hepatotoxicity.',
    moaPD:
      'Reversible non-competitive inhibitor of central acetylcholinesterase and butyrylcholinesterase, increasing cortical ACh.',
    pk: {
      absorption: 'Low oral bioavailability (~17%; reduced by food), requiring QID dosing.',
      distribution: 'Crosses BBB readily.',
      metabolism: 'Extensive hepatic CYP1A2 oxidation.',
      elimination: 'Renal excretion of metabolites.',
      cypNotes: 'CYP1A2 substrate and inhibitor (elevates theophylline levels).',
      halfLife: '2–4 hours',
    },
    indications: [
      'Alzheimer’s disease (historical prototype — replaced by Donepezil/Rivastigmine)',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, diarrhoea, and abdominal cramps',
        'Myalgia and ataxia',
      ],
      redFlag: [
        'Marked reversible hepatotoxicity / transaminitis (up to 40–50% of patients — reason for clinical replacement!)',
        'Bradycardia and seizures',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Theophylline / Cimetidine',
        severity: 'major',
        mechanism: 'CYP1A2 inhibition doubles theophylline levels; cimetidine raises tacrine levels.',
        management: 'Avoid combination or halve theophylline dose.',
      },
    ],
    contraindications: [
      'History of tacrine-induced jaundice or active liver disease',
    ],
    antidoteOrMonitoring:
      'Historically required frequent ALT monitoring; superseded in modern practice by non-hepatotoxic Donepezil and Rivastigmine.',
    examPearl:
      'Exam buzzword for Tacrine: the first-generation Alzheimer’s AChEi that fell out of favour because of HEPATOTOXICITY and QID dosing.',
    highYieldTags: ['First Alzheimer’s AChEi', 'Hepatotoxicity', 'Replaced by Donepezil'],
  },
  {
    id: 'ipratropium-bromide',
    genericName: 'Ipratropium bromide',
    brandExamples: ['Atrovent', 'Combivent (with Salbutamol)'],
    class: 'Anticholinergic — Synthetic Muscarinic Blocker (M1, M3)',
    systems: ['MSK', 'Respi'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Quaternary inhaled M1/M3 antimuscarinic (SAMA) for COPD and severe asthma adjunct; minimal systemic absorption.',
    moaPD:
      'Competitively blocks bronchial M1 and M3 muscarinic receptors on airway smooth muscle and submucosal glands → ↓ cGMP → bronchodilation and reduced mucus secretion.',
    pk: {
      absorption: 'Inhaled/nebulized; permanently charged quaternary amine with negligible systemic absorption (<2%).',
      distribution: 'Acts locally on bronchial airways; does NOT cross the blood-brain barrier.',
      metabolism: 'Minimal systemic portion undergoes ester hydrolysis.',
      elimination: 'Unabsorbed swallowed fraction excreted in feces; absorbed trace renally.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Duration of bronchodilation 4–6 hours (SAMA)',
    },
    indications: [
      'COPD (chronic obstructive airway disease — symptom relief and exacerbations)',
      'Adjunct with nebulized Salbutamol in acute severe or life-threatening asthma',
      'Rhinorrhoea (intranasal spray)',
    ],
    adrs: {
      common: [
        'Dry mouth, bitter taste, and throat irritation',
        'Mild cough',
      ],
      redFlag: [
        'Acute angle-closure glaucoma / unilateral mydriasis if nebulizer mist leaks into eyes!',
        'Paradoxical bronchospasm (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Systemic Anticholinergics (Tiotropium, Atropine)',
        severity: 'minor',
        mechanism: 'Duplicative antimuscarinic effect without added bronchodilation.',
        management: 'Avoid routine SAMA + LAMA duplication.',
      },
    ],
    contraindications: [
      'Hypersensitivity to atropine/ipratropium',
      'Caution in narrow-angle glaucoma (use mouthpiece rather than loose face mask when nebulizing) and BPH',
    ],
    antidoteOrMonitoring:
      'Ensure tight-fitting mask or mouthpiece during nebulization to prevent ocular mist exposure (acute glaucoma).',
    examPearl:
      'Ipratropium is a permanently charged quaternary synthetic atropine derivative — so it stays in the lungs (minimal systemic ADRs) and blocks bronchial M1/M3 receptors in COPD and acute severe asthma.',
    highYieldTags: ['SAMA (M1/M3)', 'COPD bronchodilator', 'Protect eyes from mist'],
  },
  {
    id: 'tiotropium',
    genericName: 'Tiotropium',
    brandExamples: ['Spiriva'],
    class: 'Anticholinergic — Synthetic Muscarinic Blocker (M1, M3)',
    systems: ['MSK', 'Respi'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Once-daily long-acting muscarinic antagonist (LAMA) with slow M3 dissociation; maintenance cornerstone in COPD.',
    moaPD:
      'Blocks bronchial M1 and M3 muscarinic receptors with kinetic selectivity (very slow dissociation from M3 receptors), providing sustained 24-hour bronchodilation in COPD.',
    pk: {
      absorption: 'Inhaled dry powder / soft mist; quaternary amine with minimal systemic absorption.',
      distribution: 'Predominantly local pulmonary action; does not cross BBB.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Absorbed fraction excreted unchanged renally.',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: 'Duration >24 hours (once daily; terminal t½ 5–6 days)',
    },
    indications: [
      'First-line maintenance bronchodilator in COPD (reduces exacerbations and dyspnoea)',
      'Add-on controller therapy in severe uncontrolled asthma',
    ],
    adrs: {
      common: [
        'Dry mouth (most common ADR)',
        'Mild constipation or throat irritation',
      ],
      redFlag: [
        'Acute narrow-angle glaucoma if powder/mist contacts eyes',
        'Urinary retention in severe BPH',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ipratropium / Other LAMAs',
        severity: 'moderate',
        mechanism: 'Additive antimuscarinic adverse effects without clinical benefit.',
        management: 'Do not co-prescribe regular SAMA alongside LAMA.',
      },
    ],
    contraindications: [
      'NOT for immediate acute bronchospasm rescue',
      'Hypersensitivity to atropine derivatives; caution in narrow-angle glaucoma, severe BPH, and severe CKD',
    ],
    antidoteOrMonitoring:
      'Counsel patient NEVER to swallow HandiHaler capsules (inhale via device only!) and avoid getting powder into eyes.',
    examPearl:
      'Tiotropium = once-daily LAMA with kinetic M3 selectivity — first-line maintenance therapy in COPD (reduces exacerbations), NOT a rapid rescue inhaler.',
    highYieldTags: ['LAMA (24 h)', 'COPD maintenance', 'Slow M3 dissociation'],
  },
  {
    id: 'benztropine',
    genericName: 'Benztropine',
    brandExamples: ['Cogentin'],
    class: 'Anticholinergic — Synthetic Muscarinic Blocker (M1)',
    systems: ['MSK', 'CNS'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Centrally acting synthetic M1 blocker restoring striatal ACh/dopamine balance in Parkinson’s tremor and drug-induced EPS.',
    moaPD:
      'Crosses the blood-brain barrier to competitively block central striatal M1 muscarinic receptors, correcting the relative cholinergic excess caused by nigrostriatal dopamine deficiency (or D2 blockade).',
    pk: {
      absorption: 'Well absorbed orally; also available IV/IM for acute dystonia.',
      distribution: 'Lipophilic tertiary amine — readily enters CNS.',
      metabolism: 'Hepatic metabolism.',
      elimination: 'Renal excretion.',
      cypNotes: 'Minimal direct CYP interactions; additive CNS antimuscarinic effects.',
      halfLife: 'Duration 12–24 hours',
    },
    indications: [
      'Parkinson’s disease (especially resting tremor and sialorrhoea in younger patients)',
      'Drug-induced extrapyramidal symptoms (acute dystonia, oculogyric crisis, parkinsonism from antipsychotics/metoclopramide)',
    ],
    adrs: {
      common: [
        'Dry mouth, blurred vision, constipation, and tachycardia',
        'Drowsiness and anhidrosis',
      ],
      redFlag: [
        'Central anticholinergic delirium, confusion, and memory impairment (avoid in elderly!)',
        'Acute urinary retention (BPH) and acute angle-closure glaucoma',
        'Can worsen tardive dyskinesia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'TCAs / 1st-Gen Antihistamines / Phenothiazines',
        severity: 'major',
        mechanism: 'Additive anticholinergic toxidrome (delirium, hyperthermia, paralytic ileus).',
        management: 'Avoid stacking antimuscarinics, especially in older patients.',
      },
    ],
    contraindications: [
      'Narrow-angle glaucoma, severe BPH/urinary obstruction, or paralytic ileus',
      'Tardive dyskinesia and children < 3 years',
    ],
    antidoteOrMonitoring:
      'Monitor cognition, bowel/bladder function, and IOP. Overdose antidote: Physostigmine.',
    examPearl:
      'Remember "Parkinson’s = low dopamine, high ACh" — Benztropine blocks central M1 receptors to calm resting tremor and rapidly reverse acute antipsychotic/metoclopramide dystonia!',
    highYieldTags: ['Central M1 blocker', 'Parkinson’s tremor', 'Acute dystonia rescue'],
  },
  {
    id: 'tropicamide',
    genericName: 'Tropicamide',
    brandExamples: ['Mydriacyl'],
    class: 'Anticholinergic — Synthetic Muscarinic Blocker',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Short-acting topical ocular antimuscarinic producing mydriasis and cycloplegia for fundoscopy; CI in narrow-angle glaucoma.',
    moaPD:
      'Competitively blocks ocular M3 muscarinic receptors on the iris sphincter pupillae (causing mydriasis) and ciliary muscle (causing cycloplegia) with a brief duration (4–6 hours vs >72 h for Atropine).',
    pk: {
      absorption: 'Topical ophthalmic drops; onset 15–30 min, duration 4–6 hours.',
      distribution: 'Local ocular action (nasolacrimal occlusion minimizes systemic absorption).',
      metabolism: 'Minimal systemic trace hydrolyzed.',
      elimination: 'Renal elimination of trace absorbed fraction.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Ocular effect 4–6 hours (much shorter than Atropine >72 h)',
    },
    indications: [
      'Ophthalmoscopic retinal / fundoscopic examination (preferred over Atropine due to brief duration)',
      'Cycloplegic refraction',
    ],
    adrs: {
      common: [
        'Transient stinging, photophobia, and blurred near vision (cycloplegia)',
      ],
      redFlag: [
        'Precipitation of acute angle-closure glaucoma (marked ↑ IOP, eye pain, halos, vomiting)',
        'Rare systemic anticholinergic effects in infants/children',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ophthalmic Cholinergics (Pilocarpine)',
        severity: 'moderate',
        mechanism: 'Direct pharmacodynamic antagonism at iris/ciliary muscarinic receptors.',
        management: 'Avoid concurrent miotics unless intentionally reversing dilation.',
      },
    ],
    contraindications: [
      'Known or suspected narrow-angle (angle-closure) glaucoma',
      'Shallow anterior chamber',
    ],
    antidoteOrMonitoring:
      'Assess anterior chamber depth before instillation; advise patient not to drive until blurred vision and glare resolve.',
    examPearl:
      'Why use Tropicamide instead of Atropine drops for routine fundoscopy? Tropicamide wears off in 4–6 hours, whereas ocular Atropine causes blurred vision and mydriasis for >72 hours (up to 7–10 days)!',
    highYieldTags: ['Fundoscopy mydriatic', 'Short duration (4–6 h)', 'Angle-closure glaucoma CI'],
  },
  {
    id: 'd-tubocurarine',
    genericName: 'd-Tubocurarine (Tubocurarine)',
    brandExamples: ['Tubocurarine'],
    class: 'Neuromuscular Blocker — Non-Depolarizing (Nicotinic NM Antagonist)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Prototype non-depolarizing NM blocker causing flaccid paralysis (IV only, reversed by Neostigmine); causes hypotension and histamine release.',
    moaPD:
      'Competitively antagonizes nicotinic acetylcholine (NM) receptors at the skeletal muscle motor end-plate, preventing Na+ influx and depolarization → flaccid skeletal muscle paralysis (small facial/eye muscles first, diaphragm last).',
    pk: {
      absorption: 'IV administration only (quaternary alkaloid — zero oral absorption).',
      distribution: 'Confined to extracellular fluid; does NOT cross BBB or placenta.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Renal (~50–70% unchanged) and biliary excretion.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '1–2 hours (duration of block 30–60 min)',
    },
    indications: [
      'Skeletal muscle relaxation during surgery (prototype competitive NMB)',
      'Facilitating endotracheal intubation and assisted mechanical ventilation',
    ],
    adrs: {
      common: [
        'Flushing and transient tachycardia',
      ],
      redFlag: [
        'Hypotension (from autonomic ganglion NN blockade AND mast-cell histamine release)',
        'Histamine release: bronchospasm, urticaria, cutaneous flushing, and hypotension',
        'Prolonged respiratory apnea without mechanical ventilation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'General Anaesthetics (Volatile Agents) & Aminoglycosides',
        severity: 'major',
        mechanism: 'Potentiate and prolong neuromuscular blockade (aminoglycosides inhibit presynaptic ACh release).',
        management: 'Reduce NMB dose and monitor train-of-four neuromuscular recovery.',
      },
      {
        interactingDrug: 'Neostigmine (Antidote)',
        severity: 'major',
        mechanism: 'AChE inhibition raises synaptic ACh to competitively overcome NM receptor blockade.',
        management: 'Therapeutic reversal agent (always pair Neostigmine with Atropine/Glycopyrrolate).',
      },
    ],
    contraindications: [
      'Myasthenia gravis (extreme sensitivity — prolonged paralysis!)',
      'Asthma (histamine-mediated bronchospasm) and lack of mechanical ventilation',
    ],
    antidoteOrMonitoring:
      'Antidote: IV Neostigmine (+ Atropine/Glycopyrrolate to prevent muscarinic bradycardia). Mandatory mechanical ventilation and train-of-four monitoring.',
    examPearl:
      'Prototype non-depolarizing NMB: competitive NM block (NO fasciculations, unlike Succinylcholine), reversed by Neostigmine, causes autonomic NN hypotension + histamine bronchospasm, and is potentiated by volatile anaesthetics & aminoglycosides!',
    highYieldTags: ['Non-depolarizing NMB', 'Histamine & hypotension', 'Neostigmine antidote'],
  },
  {
    id: 'indomethacin',
    genericName: 'Indomethacin',
    brandExamples: ['Indocin'],
    class: 'Acute Gout — NSAID',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Potent NSAID for acute gout flares (COX block + inhibits macrophage urate phagocytosis); does NOT lower uric acid.',
    moaPD:
      'Potently inhibits COX-1 and COX-2 (↓ prostaglandin synthesis) AND inhibits macrophage phagocytosis of monosodium urate crystals and leukocyte migration into inflamed joints.',
    pk: {
      absorption: 'Rapid and complete oral absorption; also available PR and IV (for PDA closure).',
      distribution: 'Highly plasma protein bound (~99%); enters synovial fluid and crosses BBB.',
      metabolism: 'Hepatic O-demethylation and glucuronidation with enterohepatic recirculation.',
      elimination: 'Renal (~60%) and fecal (~33%).',
      cypNotes: 'Minor CYP2C9 metabolism; displaces protein-bound drugs.',
      halfLife: '4–6 hours',
    },
    indications: [
      'Acute gout flares (symptomatic anti-inflammatory only — does NOT lower serum uric acid)',
      'Ankylosing spondylitis and patent ductus arteriosus (PDA) closure in neonates (IV)',
    ],
    adrs: {
      common: [
        'Dyspepsia, nausea, and frontal headache / dizziness (higher CNS ADRs than other NSAIDs)',
        'Fluid retention and elevated BP',
      ],
      redFlag: [
        'Peptic ulceration, GI bleeding, and perforation',
        'Acute kidney injury (afferent arteriolar constriction — "Triple Whammy" with ACEi + diuretic)',
        'Haematological toxicity (bone marrow depression, agranulocytosis, aplastic anaemia)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'ACEi / ARBs + Diuretics ("Triple Whammy")',
        severity: 'major',
        mechanism: 'Blocks renal vasodilatory prostaglandins → afferent constriction and AKI.',
        management: 'Avoid in CKD/heart failure; consider short-course Prednisolone or Colchicine instead.',
      },
      {
        interactingDrug: 'Warfarin / Corticosteroids / Methotrexate / Lithium',
        severity: 'major',
        mechanism: 'Raises GI bleed risk and decreases renal clearance of methotrexate and lithium.',
        management: 'Avoid combinations or add PPI and monitor closely.',
      },
    ],
    contraindications: [
      'Active peptic ulcer disease or history of GI bleeding',
      'Moderate-to-severe CKD, decompensated heart failure, or aspirin-induced asthma',
      '3rd trimester pregnancy (premature ductus arteriosus closure)',
    ],
    antidoteOrMonitoring:
      'Monitor renal profile, BP, FBC, and GI symptoms; co-prescribe a PPI in patients with GI risk factors.',
    examPearl:
      'Indomethacin is the classic prototype NSAID for acute gout (blocks COX + macrophage urate phagocytosis), while NEVER lowering uric acid. Avoid in CKD/PUD — use oral Prednisolone instead!',
    highYieldTags: ['Acute gout NSAID', 'GI/renal/marrow toxicity', 'Does not lower urate'],
  },
  {
    id: 'colchicine',
    genericName: 'Colchicine',
    brandExamples: ['Colcrys'],
    class: 'Acute Gout — Antimitotic / Microtubule Inhibitor',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Tubulin polymerization inhibitor blocking leukocyte joint migration in acute gout; narrow therapeutic index with severe GI/hepatorenal toxicity.',
    moaPD:
      'Binds β-tubulin and inhibits microtubule polymerization, halting neutrophil chemotaxis, migration, and degranulation into urate-laden joints (purely anti-inflammatory — NOT analgesic and does NOT alter uric acid).',
    pk: {
      absorption: 'Rapid oral absorption; undergoes extensive enterohepatic recirculation.',
      distribution: 'Concentrates heavily inside leukocytes.',
      metabolism: 'Hepatic CYP3A4 metabolism and P-glycoprotein (P-gp) efflux.',
      elimination: 'Predominantly biliary/fecal (enterohepatic) and renal (~20% unchanged).',
      cypNotes: 'Critical CYP3A4 & P-gp substrate — macrolides, azoles, and cyclosporine cause FATAL colchicine toxicity!',
      halfLife: '26–31 hours (prolonged in renal/hepatic impairment)',
    },
    indications: [
      'Acute gout flares (best started within 12–24 h of onset; low-dose regimen)',
      'Flare prophylaxis when initiating Allopurinol or Febuxostat',
      'Acute pericarditis and Familial Mediterranean Fever (FMF)',
    ],
    adrs: {
      common: [
        'Dose-limiting GI toxicity: severe abdominal cramps, nausea, vomiting, and profuse watery diarrhoea (earliest toxicity warning — STOP immediately!)',
      ],
      redFlag: [
        'Severe hepatorenal toxicity, multi-organ failure, and cardiovascular collapse in overdose (very narrow therapeutic index)',
        'Bone marrow suppression (pancytopenia), myopathy/rhabdomyolysis, and peripheral neuropathy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 / P-gp Inhibitors (Clarithromycin, Ketoconazole, Cyclosporine, Verapamil)',
        severity: 'major',
        mechanism: 'Blocks colchicine elimination → potentially fatal marrow aplasia and multi-organ toxicity.',
        management: 'CONTRAINDICATED in renal/hepatic impairment; avoid combination or strictly reduce dose.',
      },
      {
        interactingDrug: 'Statins / Fibrates',
        severity: 'moderate',
        mechanism: 'Additive skeletal muscle myopathy / rhabdomyolysis.',
        management: 'Monitor for muscle pain/weakness and CK elevation.',
      },
    ],
    contraindications: [
      'Severe renal or hepatic impairment (especially with CYP3A4/P-gp inhibitors)',
      'Pre-existing blood dyscrasias or severe GI disease',
    ],
    antidoteOrMonitoring:
      'Narrow therapeutic index — strictly cap total acute dose and instruct patient to STOP immediately if diarrhoea/vomiting starts. Monitor renal function and FBC.',
    examPearl:
      'Colchicine is an anti-inflammatory (blocks tubulin → stops neutrophils), NOT an analgesic and does NOT lower uric acid. Remember its narrow therapeutic index, enterohepatic circulation, and GI diarrhoea as the early toxicity red flag!',
    highYieldTags: ['Microtubule inhibitor', 'Narrow TI (GI/hepatorenal)', 'CYP3A4/P-gp DDI'],
  },
  {
    id: 'allopurinol',
    genericName: 'Allopurinol',
    brandExamples: ['Zyloprim'],
    class: 'Chronic Gout — Xanthine Oxidase Inhibitor',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      '1st-line urate-lowering XO inhibitor (metabolite: oxypurinol); NEVER start during acute flare, watch HLA-B*5801 SJS & Azathioprine/6-MP DDI!',
    moaPD:
      'Competitively inhibits xanthine oxidase (converted by XO into long-acting active metabolite oxypurinol, which non-competitively inhibits XO), blocking conversion of hypoxanthine → xanthine → uric acid.',
    pk: {
      absorption: 'Well absorbed orally (~80–90%).',
      distribution: 'Distributes throughout total body water; negligible protein binding.',
      metabolism: 'Oxidized by xanthine oxidase to active oxypurinol.',
      elimination: 'Oxypurinol is excreted predominantly unchanged by the kidneys (adjust dose in CKD!).',
      cypNotes: 'Inhibits xanthine oxidase — blocks inactivation of Azathioprine and 6-Mercaptopurine!',
      halfLife: 'Allopurinol 1–2 h; active oxypurinol 18–30 hours (once daily)',
    },
    indications: [
      'Chronic gout / recurrent gouty arthritis and tophaceous gout (1st-line urate-lowering therapy)',
      'Chemotherapy-induced hyperuricaemia and tumour lysis syndrome (TLS) prophylaxis',
      'Recurrent uric acid nephrolithiasis',
    ],
    adrs: {
      common: [
        'Precipitation of acute gout flares during early initiation (co-prescribe low-dose Colchicine/NSAID cover)',
        'Mild GI upset and maculopapular rash',
      ],
      redFlag: [
        'Allopurinol Hypersensitivity Syndrome (AHS) & SJS/TEN/DRESS — strongly associated with HLA-B*5801 in Asian/Malaysian populations!',
        'Hepatitis / hepatotoxicity and bone marrow suppression',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Azathioprine / 6-Mercaptopurine (6-MP)',
        severity: 'major',
        mechanism: 'Xanthine oxidase inhibition blocks 6-MP breakdown → catastrophic, potentially fatal myelosuppression!',
        management: 'AVOID combination if possible; if unavoidable, reduce Azathioprine/6-MP dose by 65–75% and monitor FBC weekly.',
      },
      {
        interactingDrug: 'Amoxicillin / Ampicillin',
        severity: 'minor',
        mechanism: 'Increased incidence of benign cutaneous skin rash.',
        management: 'Monitor for rash.',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Inhibits hepatic metabolism of warfarin, raising INR.',
        management: 'Monitor INR closely when starting or adjusting allopurinol.',
      },
    ],
    contraindications: [
      'NEVER initiate during an acute gout flare (sudden urate shifts worsen/prolong the flare — wait until resolved, though continue if already established)',
      'HLA-B*5801 positivity (high SJS/TEN risk in East/Southeast Asians) or prior severe allopurinol hypersensitivity',
    ],
    antidoteOrMonitoring:
      'Start low (100 mg/day, lower in CKD) and titrate to target serum urate < 0.36 mmol/L; consider HLA-B*5801 screening; STOP immediately at the first sign of rash!',
    examPearl:
      'Three guaranteed MBBS exam rules for Allopurinol: (1) NEVER start during an acute gout attack, (2) Fatal DDI with Azathioprine / 6-MP via xanthine oxidase block (severe myelosuppression!), and (3) HLA-B*5801 predicts SJS/TEN in Asian patients.',
    highYieldTags: ['Never start in acute flare', 'Azathioprine/6-MP DDI', 'HLA-B*5801 SJS/TEN'],
  },
  {
    id: 'febuxostat',
    genericName: 'Febuxostat',
    brandExamples: ['Uloric', 'Adenuric'],
    class: 'Chronic Gout — Xanthine Oxidase Inhibitor',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Non-purine selective xanthine oxidase inhibitor for chronic gout when Allopurinol is not tolerated or in mild-moderate CKD.',
    moaPD:
      'Structurally distinct non-purine selective inhibitor of both oxidized and reduced forms of xanthine oxidase, decreasing uric acid production.',
    pk: {
      absorption: 'Rapid and well absorbed orally (~85%).',
      distribution: '>99% bound to plasma albumin.',
      metabolism: 'Extensive hepatic UGT glucuronidation and CYP oxidation.',
      elimination: 'Balanced renal (~49%) and fecal (~45%) — no adjustment needed in mild-moderate CKD.',
      cypNotes: 'Inhibits xanthine oxidase — same fatal interaction with Azathioprine/6-MP as Allopurinol!',
      halfLife: '5–8 hours (once daily)',
    },
    indications: [
      'Chronic gout / hyperuricaemia in patients intolerant to Allopurinol (e.g., HLA-B*5801 positive or allopurinol rash)',
    ],
    adrs: {
      common: [
        'Early gout flares during initiation (give prophylaxis)',
        'Mild LFT elevation, nausea, and arthralgia',
      ],
      redFlag: [
        'Cardiovascular events / cardiovascular mortality signal in patients with established CVD',
        'Hepatotoxicity and rare severe hypersensitivity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Azathioprine / 6-Mercaptopurine (6-MP)',
        severity: 'major',
        mechanism: 'Xanthine oxidase blockade prevents 6-MP inactivation → severe myelosuppression.',
        management: 'CONTRAINDICATED together.',
      },
    ],
    contraindications: [
      'Concurrent Azathioprine or 6-Mercaptopurine therapy',
      'Caution in established ischaemic heart disease or congestive heart failure',
    ],
    antidoteOrMonitoring:
      'Monitor serum uric acid, baseline/periodic LFTs, and cardiovascular symptoms.',
    examPearl:
      'Febuxostat is the non-purine xanthine oxidase inhibitor alternative to Allopurinol (safer in mild-moderate CKD and HLA-B*5801+ patients), but STILL strictly contraindicated with Azathioprine/6-MP!',
    highYieldTags: ['Non-purine XO inhibitor', 'Allopurinol alternative', 'Azathioprine CI'],
  },
  {
    id: 'probenecid',
    genericName: 'Probenecid',
    brandExamples: ['Benemid'],
    class: 'Chronic Gout — Uricosuric',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: true,
    summary:
      'Proximal tubule URAT-1 inhibitor increasing urinary uric acid excretion in chronic gout; watch uric acid renal stones and maintain hydration.',
    moaPD:
      'Competitively inhibits the URAT-1 anion exchanger in the proximal convoluted tubule (PCT), blocking tubular reabsorption of filtered uric acid → ↑ urinary urate excretion (also inhibits OAT-mediated secretion of penicillins/methotrexate).',
    pk: {
      absorption: 'Complete oral absorption; start low and titrate slowly.',
      distribution: '~85–95% albumin-bound.',
      metabolism: 'Hepatic oxidation and glucuronidation.',
      elimination: 'Renal excretion (ineffective when CrCl < 50 mL/min!).',
      cypNotes: 'Blocks renal OAT tubular transporters (raises penicillin, cephalosporin, and methotrexate levels).',
      halfLife: '4–12 hours (dose-dependent)',
    },
    indications: [
      'Chronic gout in urate under-excretors with normal renal function and no history of kidney stones',
      'Adjunct to prolong β-lactam (penicillin) plasma levels in selected infections',
    ],
    adrs: {
      common: [
        'GI upset, nausea, and headache',
        'Early gout flare if started rapidly without cover',
      ],
      redFlag: [
        'Uric acid nephrolithiasis / renal stones (maintain high fluid intake + alkalinize urine)',
        'Hypersensitivity reactions (rash, anaphylaxis, rare SJS) and haemolytic anaemia in G6PD deficiency',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Low-Dose Aspirin / Salicylates',
        severity: 'major',
        mechanism: 'Salicylates antagonize the uricosuric action of probenecid.',
        management: 'Avoid concurrent salicylates when using probenecid for gout.',
      },
      {
        interactingDrug: 'Methotrexate / Penicillins / NSAIDs',
        severity: 'major',
        mechanism: 'Inhibits renal OAT tubular secretion, risking severe methotrexate toxicity.',
        management: 'Avoid with methotrexate; monitor levels closely.',
      },
    ],
    contraindications: [
      'History of uric acid kidney stones or urate over-production',
      'Moderate-to-severe renal impairment (CrCl < 50 mL/min — ineffective)',
      'Acute gout attack or children < 2 years',
    ],
    antidoteOrMonitoring:
      'Start low and titrate slowly; counsel generous oral hydration (≥2 L/day) ± urinary alkalinization to prevent uric acid stones.',
    examPearl:
      'Probenecid blocks URAT-1 in the PCT to dump uric acid into the urine — so NEVER give to urate over-producers, kidney stone formers, or CKD patients (CrCl < 50), and remember low-dose Aspirin cancels its effect!',
    highYieldTags: ['URAT-1 inhibitor (PCT)', 'Renal stones risk', 'Aspirin antagonizes'],
  },
  {
    id: 'sulfinpyrazone',
    genericName: 'Sulfinpyrazone',
    brandExamples: ['Anturane'],
    class: 'Chronic Gout — Uricosuric',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'PCT URAT-1 uricosuric with COX/prostaglandin inhibition; strictly CI in peptic ulcer disease and watch GI/haematological toxicity.',
    moaPD:
      'Competitively inhibits URAT-1 in the proximal convoluted tubule to increase urinary uric acid excretion, plus inhibits prostaglandin synthesis and platelet aggregation.',
    pk: {
      absorption: 'Well absorbed orally.',
      distribution: '>98% bound to plasma proteins.',
      metabolism: 'Hepatic metabolism to active sulfide metabolite.',
      elimination: 'Predominantly renal excretion (~45% unchanged).',
      cypNotes: 'Displaces protein-bound drugs and inhibits CYP2C9 (raises warfarin INR).',
      halfLife: '3–6 hours',
    },
    indications: [
      'Chronic gout (alternative uricosuric in under-excretors with normal renal function)',
    ],
    adrs: {
      common: [
        'GI irritation, dyspepsia, and nausea',
        'Rash',
      ],
      redFlag: [
        'Peptic ulceration and upper GI hemorrhage',
        'Anaemia / bone marrow dyscrasias, jaundice, and CNS toxicity (coma in overdose)',
        'Uric acid nephrolithiasis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Sulfonylureas',
        severity: 'major',
        mechanism: 'CYP2C9 inhibition and protein-binding displacement markedly potentiate bleeding and hypoglycaemia.',
        management: 'Avoid or closely monitor INR and blood glucose.',
      },
      {
        interactingDrug: 'Aspirin / Salicylates',
        severity: 'major',
        mechanism: 'Antagonizes uricosuric action and compounds GI bleeding risk.',
        management: 'Avoid concurrent salicylates.',
      },
    ],
    contraindications: [
      'Active or history of peptic ulcer disease (ABSOLUTE CI)',
      'Uric acid nephrolithiasis, blood dyscrasias, or moderate-severe renal impairment',
    ],
    antidoteOrMonitoring:
      'Give with food, maintain ample hydration, and monitor FBC, LFTs, and renal function.',
    examPearl:
      'Unlike Probenecid, Sulfinpyrazone ALSO inhibits prostaglandin synthesis — making peptic ulcer disease a key contraindication!',
    highYieldTags: ['URAT-1 uricosuric', 'PG inhibition', 'Peptic ulcer CI'],
  },
  {
    id: 'rasburicase',
    genericName: 'Rasburicase',
    brandExamples: ['Elitek', 'Fasturtec'],
    class: 'Chronic Gout / Hyperuricaemia — Urate Oxidase',
    systems: ['MSK', 'HNL'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Recombinant urate oxidase converting uric acid directly into soluble allantoin for tumour lysis syndrome; CI in G6PD deficiency!',
    moaPD:
      'Recombinant urate oxidase enzyme that catalyzes enzymatic oxidation of poorly soluble uric acid directly into highly water-soluble allantoin (generating H2O2 as a byproduct), rapidly slashing plasma urate within hours.',
    pk: {
      absorption: 'IV infusion only (biologic protein).',
      distribution: 'Distributes within plasma/intravascular volume.',
      metabolism: 'Degraded by endogenous peptide hydrolysis.',
      elimination: 'Proteolytic clearance (no renal adjustment needed).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '16–21 hours',
    },
    indications: [
      'Severe hyperuricaemia and acute tumour lysis syndrome (TLS) in high-risk leukaemia/lymphoma',
      'Refractory severe tophaceous hyperuricaemia (specialist use)',
    ],
    adrs: {
      common: [
        'Fever, nausea, headache, and rash',
      ],
      redFlag: [
        'Severe haemolytic anaemia and methaemoglobinaemia in G6PD deficiency (H2O2 oxidative burst!)',
        'Anaphylaxis / severe hypersensitivity reactions',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Oxidant Drugs in G6PD Deficiency',
        severity: 'major',
        mechanism: 'Hydrogen peroxide generated during urate oxidation overwhelms G6PD-deficient RBCs.',
        management: 'Mandatory G6PD screening prior to administration.',
      },
    ],
    contraindications: [
      'G6PD deficiency (ABSOLUTE contraindication — fatal haemolysis & methaemoglobinaemia!)',
      'History of anaphylaxis or haemolytic reactions to rasburicase',
    ],
    antidoteOrMonitoring:
      'Screen G6PD before starting; place blood samples for uric acid testing on ICE immediately (rasburicase continues breaking down urate ex vivo at room temperature, giving falsely low readings!).',
    examPearl:
      'Allopurinol prevents NEW uric acid formation, whereas Rasburicase destroys EXISTING uric acid by converting it to soluble allantoin — always screen G6PD first (H2O2 causes haemolysis/methaemoglobinaemia)!',
    highYieldTags: ['Uric acid → allantoin', 'Tumour lysis syndrome', 'G6PD absolute CI'],
  },
  {
    id: 'methotrexate',
    genericName: 'Methotrexate (MTX)',
    brandExamples: ['Trexall', 'Otrexup'],
    class: 'Rheumatoid Arthritis csDMARD & Anticancer Antimetabolite — Folate Antagonist (CCS, S-Phase)',
    systems: ['MSK', 'HNL', 'GIT'],
    block: 'MSK',
    isPrototype: true,
    summary:
      '1st-line WEEKLY csDMARD in RA & S-phase DHFR inhibitor in cancer; supplement folate, rescue high-dose with Leucovorin, absolute CI in pregnancy.',
    moaPD:
      'Competitively inhibits dihydrofolate reductase (DHFR) → depletes tetrahydrofolate (THF) → blocks de novo purine and thymidylate (DNA) synthesis in S-phase (CCS). At low weekly doses in RA, increases extracellular adenosine to suppress synovial inflammation.',
    pk: {
      absorption: 'Oral (weekly for RA/Crohn’s) or SC/IV/intrathecal (higher/reliable bioavailability SC).',
      distribution: 'Accumulates in effusions ("third-space" pleural/ascitic fluid delays clearance and causes toxicity).',
      metabolism: 'Intracellular polyglutamation (prolongs intracellular retention).',
      elimination: 'Excreted >80% unchanged by the kidneys via GFR and tubular secretion.',
      cypNotes: 'No major CYP450 interactions, but major renal clearance DDIs (NSAIDs, penicillins, PPIs, cotrimoxazole).',
      halfLife: '3–10 hours (low dose); 8–15 hours (high dose)',
    },
    indications: [
      '1st-line csDMARD in Rheumatoid Arthritis (weekly PO/SC — delays joint destruction)',
      'Alternative immunosuppressant in Crohn’s disease and severe psoriasis',
      'Oncology: choriocarcinoma, ALL/leukaemias, lymphomas, osteosarcoma, breast cancer',
    ],
    adrs: {
      common: [
        'Nausea, fatigue, and oral stomatitis / mucositis',
        'Alopecia and diarrhoea',
      ],
      redFlag: [
        'Bone marrow suppression / pancytopenia (especially with accidental DAILY dosing instead of WEEKLY!)',
        'Hepatotoxicity (transaminitis, hepatic fibrosis/cirrhosis)',
        'Interstitial pneumonitis / pulmonary fibrosis (dry cough, dyspnoea)',
        'Severe teratogenicity / abortifacient (craniofacial/neural defects)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Trimethoprim / Co-trimoxazole',
        severity: 'major',
        mechanism: 'Dual folate pathway blockade → catastrophic bone marrow aplasia / pancytopenia!',
        management: 'AVOID strictly; choose an alternative antibiotic.',
      },
      {
        interactingDrug: 'NSAIDs / Penicillins / Probenecid / High-Dose PPIs',
        severity: 'major',
        mechanism: 'Impairs renal tubular excretion of methotrexate, precipitating severe toxicity.',
        management: 'Avoid high-dose NSAIDs/PPIs during high-dose MTX; monitor FBC & renal profile closely.',
      },
    ],
    contraindications: [
      'Pregnancy and breastfeeding (ABSOLUTE CI — stop ≥3 months before conception)',
      'Severe renal failure (eGFR < 30), active liver disease / heavy alcohol use, or pre-existing marrow suppression',
    ],
    antidoteOrMonitoring:
      'Antidote / Rescue: Leucovorin (folinic acid) rescues normal cells in high-dose chemo/overdose (bypasses DHFR); give weekly Folic Acid (on a DIFFERENT day) for low-dose RA. Monitor FBC, LFTs, and renal profile regularly.',
    examPearl:
      'Two life-saving exam pearls: (1) In RA, Methotrexate is dosed ONCE WEEKLY — accidental daily dosing causes fatal pancytopenia; (2) NEVER combine with Trimethoprim/Co-trimoxazole, and rescue high-dose toxicity with Leucovorin (folinic acid)!',
    highYieldTags: ['DHFR inhibitor (weekly RA)', 'Leucovorin rescue', 'Pregnancy & TMP CI'],
  },
  {
    id: 'hydroxychloroquine',
    genericName: 'Hydroxychloroquine',
    brandExamples: ['Plaquenil'],
    class: 'Rheumatoid Arthritis csDMARD / Immunosuppressant — Antimalarial',
    systems: ['MSK', 'HNL'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Lysosomotropic antimalarial DMARD for SLE, RA, and Sjögren’s (pregnancy-safe, no marrow suppression); requires annual retinal exams.',
    moaPD:
      'Weak base that accumulates in acidic lysosomes, raising lysosomal pH to impair antigen processing/presentation, TLR7/9 signalling, and T-cell activation.',
    pk: {
      absorption: 'Well absorbed orally (~70–80%).',
      distribution: 'Very large volume of distribution; binds strongly to melanin-rich tissues (retina, skin).',
      metabolism: 'Partial hepatic CYP2C8/CYP3A4 dealkylation.',
      elimination: 'Very slow renal and fecal excretion.',
      cypNotes: 'Minimal clinical CYP burden; additive QT prolongation with other QT drugs.',
      halfLife: '40–50 days (slow onset 2–6 months)',
    },
    indications: [
      'Systemic Lupus Erythematosus (SLE — cornerstone for all patients, reduces flares & mortality)',
      'Rheumatoid Arthritis (mild csDMARD or combination therapy)',
      'Sjögren’s syndrome and chloroquine-sensitive malaria',
    ],
    adrs: {
      common: [
        'Mild GI upset (nausea, diarrhoea)',
        'Blue-grey skin/nail hyperpigmentation and headache',
      ],
      redFlag: [
        'Irreversible bull’s-eye maculopathy / retinal toxicity (dose- and duration-dependent — mandatory baseline & annual ophthalmologic screening!)',
        'QT prolongation / cardiomyopathy (rare)',
        'Haemolysis risk in G6PD deficiency (low at standard doses)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Amiodarone / Azithromycin / Haloperidol',
        severity: 'moderate',
        mechanism: 'Additive QTc prolongation risk.',
        management: 'Check baseline ECG if combining with QT-prolonging drugs.',
      },
      {
        interactingDrug: 'Digoxin',
        severity: 'moderate',
        mechanism: 'Increases serum digoxin levels.',
        management: 'Monitor digoxin levels and toxicity.',
      },
    ],
    contraindications: [
      'Pre-existing maculopathy / retinal disease',
      'Hypersensitivity to 4-aminoquinolines',
    ],
    antidoteOrMonitoring:
      'Mandatory baseline ophthalmologic exam and annual retinal screening (OCT + visual fields) after 5 years (or earlier if high risk). Safe to continue during pregnancy!',
    examPearl:
      'Hydroxychloroquine has a huge Vd (melanin binding) and 40–50 day half-life — it spares the bone marrow and is SAFE in pregnancy, but always remember annual eye exams for bull’s-eye retinopathy!',
    highYieldTags: ['Bull’s-eye retinopathy', 'Annual eye exam', 'Safe in SLE pregnancy'],
  },
  {
    id: 'leflunomide',
    genericName: 'Leflunomide',
    brandExamples: ['Arava'],
    class: 'Rheumatoid Arthritis csDMARD / Immunosuppressant — Pyrimidine Synthesis Inhibitor (Prodrug)',
    systems: ['MSK', 'HNL'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'DHODH inhibitor blocking pyrimidine synthesis (t½ 14–19 d, enterohepatic); highly teratogenic — requires Cholestyramine washout!',
    moaPD:
      'Prodrug rapidly converted to active metabolite teriflunomide (A77 1726), which inhibits dihydroorotate dehydrogenase (DHODH) → blocks de novo pyrimidine synthesis → halts activated T/B lymphocyte proliferation.',
    pk: {
      absorption: 'Well absorbed orally (~80%).',
      distribution: '>99% bound to plasma albumin; undergoes extensive enterohepatic recirculation.',
      metabolism: 'Non-enzymatic conversion to active A77 1726 (teriflunomide).',
      elimination: 'Biliary (enterohepatic) and renal (~43% urine, ~48% feces).',
      cypNotes: 'Inhibits CYP2C9 (may elevate warfarin INR).',
      halfLife: '14–19 days (persists up to 2 years without washout!)',
    },
    indications: [
      'Rheumatoid Arthritis (csDMARD alternative or adjunct to Methotrexate)',
      'Psoriatic arthritis',
    ],
    adrs: {
      common: [
        'Diarrhoea and nausea',
        'Hypertension and mild alopecia',
      ],
      redFlag: [
        'Severe hepatotoxicity (transaminitis / acute liver failure — especially combined with MTX)',
        'Severe teratogenicity (embryolethal/malformations — persists up to 2 years unless washed out!)',
        'Pancytopenia, interstitial lung disease, and peripheral neuropathy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cholestyramine (Antidote / Washout)',
        severity: 'major',
        mechanism: 'Binds teriflunomide in gut lumen, interrupting enterohepatic recirculation to slash t½ from weeks to ~1 day.',
        management: 'Mandatory 11-day Cholestyramine washout protocol for severe toxicity or prior to planned pregnancy!',
      },
      {
        interactingDrug: 'Warfarin / Methotrexate',
        severity: 'moderate',
        mechanism: 'CYP2C9 inhibition raises INR; additive hepatotoxicity with MTX.',
        management: 'Monitor INR and LFTs closely.',
      },
    ],
    contraindications: [
      'Pregnancy and breastfeeding (ABSOLUTE CI — requires confirmed washout)',
      'Severe hepatic impairment or severe immunodeficiency',
    ],
    antidoteOrMonitoring:
      'Antidote / Accelerated Washout: oral Cholestyramine (8 g TDS × 11 days) or activated charcoal for severe toxicity or pregnancy planning. Monitor LFTs, FBC, and BP regularly.',
    examPearl:
      'Classic pharmacology connection: Leflunomide blocks DHODH (pyrimidines), undergoes enterohepatic recirculation (t½ 14–19 d), and uses CHOLESTYRAMINE as its accelerated washout antidote in toxicity or pregnancy!',
    highYieldTags: ['DHODH (pyrimidines)', 'Cholestyramine washout', 'Teratogenic & hepatotoxic'],
  },
  {
    id: 'etanercept',
    genericName: 'Etanercept',
    brandExamples: ['Enbrel'],
    class: 'Rheumatoid Arthritis — bDMARD (Anti-TNF-α)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Subcutaneous soluble TNF-α decoy receptor fusion protein for refractory RA; mandatory TB screening before starting.',
    moaPD:
      'Recombinant dimeric soluble TNF-α receptor–Fc fusion protein that binds and neutralizes circulating TNF-α, suppressing synovial inflammation and halting erosive joint destruction.',
    pk: {
      absorption: 'Administered via subcutaneous (SC) injection (once or twice weekly).',
      distribution: 'Confined mainly to extracellular fluid and synovial tissue.',
      metabolism: 'Catabolized by reticuloendothelial proteolysis.',
      elimination: 'Peptide degradation (no renal/hepatic dosing adjustment).',
      cypNotes: 'No direct CYP450 interactions.',
      halfLife: '~4 days',
    },
    indications: [
      'Moderate-to-severe Rheumatoid Arthritis refractory to csDMARDs (alone or with MTX)',
      'Ankylosing spondylitis, psoriatic arthritis, juvenile idiopathic arthritis, and plaque psoriasis (Note: NOT effective for Crohn’s disease!)',
    ],
    adrs: {
      common: [
        'Local injection-site reactions (erythema, itching)',
        'Upper respiratory tract infections and headache',
      ],
      redFlag: [
        'Reactivation of latent Tuberculosis (mandatory Mantoux/IGRA + CXR screening before starting!)',
        'Serious opportunistic/bacterial infections and Hepatitis B reactivation',
        'CNS demyelination (MS exacerbation), worsening NYHA III/IV HF, and drug-induced lupus',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines (BCG, MMR, Yellow Fever)',
        severity: 'major',
        mechanism: 'Risk of disseminated vaccine-strain infection under TNF blockade.',
        management: 'Avoid live vaccines during biologic therapy.',
      },
    ],
    contraindications: [
      'Active untreated Tuberculosis or serious active sepsis',
      'NYHA Class III/IV decompensated heart failure or multiple sclerosis',
    ],
    antidoteOrMonitoring:
      'Mandatory baseline TB screening (CXR + IGRA/Mantoux), Hepatitis B/C serology, and baseline FBC/LFTs before initiation.',
    examPearl:
      'Unlike Infliximab/Adalimumab (monoclonal antibodies), Etanercept is a soluble TNF receptor decoy (SC) — effective in RA/psoriasis/AS, NOT effective in IBD, and still demands mandatory latent TB screening!',
    highYieldTags: ['TNF-α decoy receptor', 'Latent TB screening', 'SC refractory RA'],
  },
  {
    id: 'tocilizumab',
    genericName: 'Tocilizumab',
    brandExamples: ['Actemra'],
    class: 'Rheumatoid Arthritis — bDMARD (IL-6 Receptor Blocker)',
    systems: ['MSK'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Monoclonal anti-IL-6 receptor antibody for refractory RA and cytokine release syndrome; blunts CRP/fever and risks GI perforation.',
    moaPD:
      'Humanized monoclonal antibody that binds soluble and membrane-bound IL-6 receptors, blocking IL-6-mediated synovial inflammation, acute-phase CRP synthesis, and B/T-cell activation.',
    pk: {
      absorption: 'Administered IV (every 4 weeks) or SC (weekly/biweekly).',
      distribution: 'Intravascular and extracellular space.',
      metabolism: 'Reticuloendothelial proteolytic degradation.',
      elimination: 'Target-mediated and linear proteolytic clearance.',
      cypNotes: 'Reverses IL-6 suppression of CYP450 enzymes → restores CYP3A4/CYP2C9 activity (may LOWER warfarin/statin/cyclosporine levels!).',
      halfLife: '11–13 days',
    },
    indications: [
      'Moderate-to-severe Rheumatoid Arthritis refractory to csDMARDs or anti-TNF agents',
      'Giant cell arteritis, systemic JIA, severe COVID-19 hyperinflammation, and CAR-T cytokine release syndrome',
    ],
    adrs: {
      common: [
        'Upper respiratory infections and injection/infusion reactions',
        'Hyperlipidaemia (↑ LDL/TG) and mild transaminitis',
      ],
      redFlag: [
        'Serious infections with MASKED CRP and fever (IL-6 drives CRP!)',
        'Lower GI tract perforation (especially with diverticulitis or steroids)',
        'Neutropenia and thrombocytopenia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Vaccines / Warfarin / Cyclosporine',
        severity: 'major',
        mechanism: 'Live vaccines risk disseminated infection; normalizing CYP450 activity can reduce warfarin/cyclosporine levels.',
        management: 'Avoid live vaccines; monitor INR/TDM levels when starting tocilizumab.',
      },
    ],
    contraindications: [
      'Active serious infection or untreated latent TB',
      'History of diverticulitis (high GI perforation risk) or severe neutropenia',
    ],
    antidoteOrMonitoring:
      'Screen for TB/HBV before starting; monitor FBC (neutrophils/platelets), LFTs, and fasting lipids. Remember: normal CRP does NOT exclude severe sepsis on Tocilizumab!',
    examPearl:
      'Tocilizumab blocks IL-6 receptors — remember two classic clinical traps: it masks CRP/fever during serious infections and carries a GI perforation warning in patients with diverticulitis.',
    highYieldTags: ['IL-6R blocker', 'Masks CRP/fever', 'GI perforation & lipids'],
  },
  {
    id: 'rituximab',
    genericName: 'Rituximab',
    brandExamples: ['MabThera', 'Rituxan'],
    class: 'Rheumatoid Arthritis — bDMARD (Anti-CD20 / Anti-B Cell)',
    systems: ['MSK', 'HNL'],
    block: 'MSK',
    isPrototype: false,
    summary:
      'Chimeric anti-CD20 monoclonal antibody depleting B lymphocytes for refractory RA and B-cell lymphomas; screen Hepatitis B!',
    moaPD:
      'Chimeric monoclonal antibody targeting CD20 on pre-B and mature B lymphocytes (sparing stem cells and plasma cells), inducing B-cell depletion via complement-dependent cytotoxicity, ADCC, and apoptosis.',
    pk: {
      absorption: 'IV infusion only (premedicate with paracetamol, antihistamine ± steroid).',
      distribution: 'Intravascular and lymphoid tissues.',
      metabolism: 'Proteolytic degradation by reticuloendothelial system.',
      elimination: 'Non-renal proteolytic clearance.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~22 days (B-cell depletion persists 6–12 months)',
    },
    indications: [
      'Moderate-to-severe Rheumatoid Arthritis refractory to anti-TNF bDMARDs',
      'B-cell non-Hodgkin lymphoma (DLBCL, follicular lymphoma) and CLL',
      'ANCA-associated vasculitis and refractory ITP / AIHA',
    ],
    adrs: {
      common: [
        'Infusion-related reactions (fever, chills, rigors, rash — most common on 1st infusion)',
        'Upper respiratory/sinus infections',
      ],
      redFlag: [
        'Fulminant Hepatitis B virus (HBV) reactivation (MANDATORY HBsAg + anti-HBc screening!)',
        'Progressive Multifocal Leukoencephalopathy (PML — JC virus reactivation)',
        'Severe cytokine release syndrome, tumour lysis syndrome (in lymphoma), and hypogammaglobulinaemia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Live Attenuated Vaccines',
        severity: 'major',
        mechanism: 'Severe B-cell depletion impairs vaccine safety and response.',
        management: 'Avoid live vaccines; administer inactivated vaccines ≥4 weeks before rituximab.',
      },
    ],
    contraindications: [
      'Active serious infection or unprophylaxed Hepatitis B carrier',
      'Severe heart failure (NYHA IV)',
    ],
    antidoteOrMonitoring:
      'Mandatory HBV screening (HBsAg & anti-HBc) prior to treatment; premedicate before infusions and monitor FBC/immunoglobulins.',
    examPearl:
      'Anti-TNF drugs (Infliximab/Adalimumab/Etanercept) = screen for LATENT TB; Anti-CD20 (Rituximab) = screen for HEPATITIS B reactivation and watch for PML (JC virus)!',
    highYieldTags: ['Anti-CD20 (B-cell)', 'HBV reactivation screen', 'Infusion reactions & PML'],
  },
];
