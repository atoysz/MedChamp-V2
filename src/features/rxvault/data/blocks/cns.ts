import type { DrugEntry } from '../../types';

export const CNS_CURRICULUM_DRUGS: DrugEntry[] = [
  {
    id: 'fosphenytoin',
    genericName: 'Fosphenytoin',
    brandExamples: ['Cerebyx'],
    class: 'Antiepileptic — Voltage-Gated Na+ Channel Blocker (IV Prodrug)',
    systems: ['CNS', 'Emergency'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Water-soluble IV/IM prodrug of Phenytoin for status epilepticus; faster infusion with less extravasation tissue injury.',
    moaPD:
      'Rapidly cleaved by blood/tissue phosphatases to active Phenytoin, which prolongs the inactivated state of voltage-gated Na+ channels and prevents repetitive high-frequency neuronal firing.',
    pk: {
      absorption: 'Administered IV or IM (dosed in Phenytoin Equivalents [PE]); compatible with dextrose and saline.',
      distribution: 'Highly albumin-bound (~95%); converts to phenytoin within 15 min.',
      metabolism: 'Phosphatase conversion to phenytoin → hepatic zero-order CYP2C9/2C19 hydroxylation.',
      elimination: 'Renal excretion of inactive phenytoin metabolites.',
      cypNotes: 'Same potent CYP450 induction profile as Phenytoin.',
      halfLife: 'Conversion t½ ~15 min (then follows phenytoin kinetics)',
    },
    indications: [
      'Status epilepticus (2nd-line IV loading after benzodiazepines)',
      'Short-term parenteral replacement when oral phenytoin is unavailable',
    ],
    adrs: {
      common: [
        'Transient groin/perineal pruritus and paresthesia during IV infusion (phosphate ester)',
        'Dizziness, nystagmus, and ataxia',
      ],
      redFlag: [
        'Hypotension and cardiac arrhythmias / AV block during rapid IV infusion',
        'Stevens-Johnson Syndrome (SJS/TEN — HLA-B*1502)',
        'Hepatotoxicity and teratogenicity (Fetal Hydantoin Syndrome)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / OCPs / Valproate / CYP2C9 Inhibitors',
        severity: 'major',
        mechanism: 'Same CYP450 induction and protein-binding displacement interactions as Phenytoin.',
        management: 'Monitor free phenytoin levels, INR, and cardiac status.',
      },
    ],
    contraindications: [
      'Sinus bradycardia, SA block, 2nd/3rd-degree AV block, or Adams-Stokes syndrome',
      'History of phenytoin-induced SJS/TEN or HLA-B*1502 positivity',
    ],
    antidoteOrMonitoring:
      'Continuous ECG and BP monitoring during IV loading (max 150 mg PE/min). Check phenytoin level 2 hours after IV infusion completion.',
    examPearl:
      'Unlike Phenytoin (which requires saline only and risks Purple Glove Syndrome), Fosphenytoin is water-soluble (no propylene glycol), compatible with dextrose, can be infused faster, and causes less local tissue necrosis — though cardiac monitoring is still mandatory.',
    highYieldTags: ['IV Phenytoin prodrug', 'Status epilepticus', 'No Purple Glove'],
  },
  {
    id: 'carbamazepine',
    genericName: 'Carbamazepine',
    brandExamples: ['Tegretol'],
    class: 'Antiepileptic — Voltage-Gated Na+ Channel Blocker',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'First-line for focal seizures and trigeminal neuralgia; screen HLA-B*1502 (SJS/TEN), watch SIADH, aplastic anaemia, and CYP induction.',
    moaPD:
      'Binds and prolongs the inactivated state of voltage-gated Na+ channels, suppressing rapid repetitive neuronal firing and reducing presynaptic glutamate release.',
    pk: {
      absorption: 'Slow, variable oral absorption; peak 4–8 hours.',
      distribution: 'Wide tissue distribution; ~75% plasma protein bound.',
      metabolism:
        'Hepatic CYP3A4 oxidation to active 10,11-epoxide; exhibits marked AUTO-INDUCTION over the first 2–4 weeks.',
      elimination: 'Renal (~72%) and fecal (~28%) excretion of metabolites.',
      cypNotes: 'Strong CYP450 inducer (CYP3A4, CYP2C9, CYP1A2, UGT) — slashes warfarin, OCPs, and DOACs.',
      halfLife: '25–65 h initially → drops to 12–17 h after auto-induction',
    },
    indications: [
      'Focal-onset (partial) seizures (first-line)',
      'Generalized tonic-clonic (GTC) seizures (AVOID in absence and myoclonic seizures — worsens them!)',
      'Trigeminal neuralgia (1st-line drug of choice)',
      'Bipolar affective disorder mood stabilization',
    ],
    adrs: {
      common: [
        'Diplopia, dizziness, ataxia, and drowsiness',
        'Nausea and mild leukopenia',
      ],
      redFlag: [
        'Stevens-Johnson Syndrome (SJS) / TEN — strongly linked to HLA-B*1502 in Asian/Malaysian populations',
        'Agranulocytosis and aplastic anaemia',
        'Hyponatraemia via SIADH',
        'Hepatotoxicity and neural tube defects (spina bifida) in pregnancy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Combined OCPs / Warfarin / DOACs / Lamotrigine',
        severity: 'major',
        mechanism: 'Potent CYP450/UGT induction markedly reduces plasma concentrations and efficacy.',
        management: 'Use non-hormonal contraception (copper IUD) and monitor INR/drug levels.',
      },
      {
        interactingDrug: 'Macrolides (Erythromycin/Clarithromycin) / Azoles / Valproate',
        severity: 'major',
        mechanism: 'Inhibits CYP3A4 or epoxide hydrolase → acute carbamazepine neurotoxicity (ataxia, diplopia).',
        management: 'Avoid strong CYP3A4 inhibitors (use Azithromycin instead of Erythromycin).',
      },
    ],
    contraindications: [
      'HLA-B*1502 positive status (mandatory genetic screening in Han Chinese/Malay/Asian patients before starting!)',
      'History of bone marrow suppression or AV conduction block',
      'Pregnancy (teratogenic — neural tube defects)',
    ],
    antidoteOrMonitoring:
      'Screen HLA-B*1502 prior to initiation. Monitor baseline and periodic FBC (agranulocytosis), serum Na+ (SIADH), and LFTs.',
    examPearl:
      'Malaysian MBBS gold standard: screen HLA-B*1502 before prescribing Carbamazepine! Remember its classic foursome: 1st-line trigeminal neuralgia, auto-induction, SIADH hyponatraemia, and aplastic anaemia/SJS.',
    highYieldTags: ['HLA-B*1502 SJS/TEN', 'Trigeminal neuralgia', 'SIADH & CYP inducer'],
  },
  {
    id: 'ethosuximide',
    genericName: 'Ethosuximide',
    brandExamples: ['Zarontin'],
    class: 'Antiepileptic — T-Type Ca2+ Channel Blocker',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'Narrow-spectrum thalamic T-type Ca2+ channel blocker; 1st-line monotherapy for pure absence seizures ONLY.',
    moaPD:
      'Selectively blocks low-threshold T-type Ca2+ channels in thalamic relay neurons, abolishing the 3-Hz thalamocortical spike-and-wave discharges responsible for absence seizures.',
    pk: {
      absorption: 'Rapid and nearly complete oral bioavailability (>90%).',
      distribution: 'Distributes evenly across body water; negligible plasma protein binding.',
      metabolism: 'Hepatic hydroxylation via CYP3A4.',
      elimination: 'Renal excretion (~20% unchanged, remainder as inactive metabolites).',
      cypNotes: 'CYP3A4 substrate (does NOT induce or inhibit CYP450 enzymes).',
      halfLife: '30–60 hours (children ~30 h; adults ~50–60 h)',
    },
    indications: [
      '1st-line monotherapy for typical absence seizures (NOT effective for concurrent GTC or focal seizures)',
    ],
    adrs: {
      common: [
        'GI upset (nausea, vomiting, anorexia, abdominal pain)',
        'Fatigue, drowsiness, headache, and hiccups',
      ],
      redFlag: [
        'Rare blood dyscrasias (leukopenia, agranulocytosis, aplastic anaemia)',
        'Stevens-Johnson Syndrome (SJS) and drug-induced lupus',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Sodium Valproate / Isoniazid',
        severity: 'moderate',
        mechanism: 'Inhibits hepatic metabolism of ethosuximide, increasing toxicity risk.',
        management: 'Monitor for sedation/GI toxicity and check ethosuximide levels.',
      },
      {
        interactingDrug: 'Carbamazepine / Phenytoin / Rifampicin',
        severity: 'moderate',
        mechanism: 'CYP3A4 induction lowers ethosuximide concentrations.',
        management: 'Monitor seizure control and adjust dose if needed.',
      },
    ],
    contraindications: [
      'Hypersensitivity to succinimides',
      'Do NOT use as monotherapy if the patient also has generalized tonic-clonic (GTC) seizures (choose Sodium Valproate instead)',
    ],
    antidoteOrMonitoring:
      'Monitor seizure frequency, GI tolerance (give with meals), and FBC if fever, sore throat, or bruising occurs.',
    examPearl:
      'Ethosuximide = "Sux-imide for absence (petit mal) seizures" via thalamic T-type Ca2+ blockade. If a child has BOTH absence and GTC seizures, switch to broad-spectrum Sodium Valproate.',
    highYieldTags: ['Absence seizures 1st-line', 'T-type Ca2+ blocker', 'No GTC coverage'],
  },
  {
    id: 'sodium-valproate',
    genericName: 'Sodium Valproate',
    brandExamples: ['Epilim', 'Depakote'],
    class: 'Antiepileptic — Pleiotropic Agent',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'Broad-spectrum AED (↑GABA + blocks Na+ & T-type Ca2+); watch hepatotoxicity, pancreatitis, neural tube defects, and UGT/CYP inhibition.',
    moaPD:
      'Pleiotropic mechanism: increases brain GABA (inhibits GABA transaminase & succinic semialdehyde dehydrogenase), blocks voltage-gated Na+ channels, and blocks thalamic T-type Ca2+ channels.',
    pk: {
      absorption: 'Rapid and complete oral absorption (>90%); also available IV.',
      distribution: 'Highly protein bound (~90%, saturable at high concentrations).',
      metabolism: 'Extensive hepatic glucuronidation (UGT) and mitochondrial β-oxidation.',
      elimination: 'Renal excretion as glucuronide conjugates (<3% unchanged).',
      cypNotes:
        'Potent CYP2C9 and UGT INHIBITOR — doubles Lamotrigine levels (↑ SJS risk!) and raises Phenobarbital/free Phenytoin.',
      halfLife: '9–16 hours',
    },
    indications: [
      'Broad-spectrum 1st-line for generalized seizures (GTC, absence, myoclonic, atonic)',
      'Focal-onset seizures',
      'Bipolar disorder mood stabilization and migraine prophylaxis',
    ],
    adrs: {
      common: [
        'Weight gain, increased appetite, and fine postural tremor',
        'Transient alopecia (hair thinning/curly regrowth) and GI upset',
        'Dose-dependent thrombocytopenia and PCOS',
      ],
      redFlag: [
        'Fatal idiosyncratic hepatotoxicity (highest risk in children < 2 years or mitochondrial disorders)',
        'Acute hemorrhagic pancreatitis',
        'High teratogenicity: neural tube defects (spina bifida), craniofacial defects, and neurodevelopmental delay',
        'Hyperammonemic encephalopathy (even with normal LFTs)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Lamotrigine',
        severity: 'major',
        mechanism: 'Inhibits UGT glucuronidation, doubling lamotrigine half-life and sharply raising SJS/TEN risk.',
        management: 'Halve lamotrigine starting/target doses and titrate very slowly.',
      },
      {
        interactingDrug: 'Phenobarbital / Phenytoin',
        severity: 'major',
        mechanism: 'Inhibits hepatic clearance and displaces phenytoin from albumin.',
        management: 'Monitor sedation and free phenytoin levels.',
      },
      {
        interactingDrug: 'Carbapenems (Meropenem, Ertapenem)',
        severity: 'major',
        mechanism: 'Rapidly plunges valproate levels by >70%, precipitating breakthrough status epilepticus.',
        management: 'Avoid concurrent carbapenems whenever possible.',
      },
    ],
    contraindications: [
      'Pregnancy and women of childbearing potential without strict pregnancy prevention programme',
      'Active liver disease or urea cycle / mitochondrial disorders',
      'History of pancreatitis',
    ],
    antidoteOrMonitoring:
      'Monitor baseline and serial LFTs, FBC (platelets), and ammonia if unexplained lethargy occurs. Give IV L-carnitine in severe hyperammonemic valproate toxicity.',
    examPearl:
      'Remember "VALPROATE": Vomiting/pancreatitis, Alopecia, Liver failure, Pregnancy (spina bifida — avoid in women of childbearing age!), Rash/weight gain, Oedema/tremor, And inhibits UGT → doubles Lamotrigine SJS risk!',
    highYieldTags: ['Broad-spectrum AED', 'Neural tube defects', 'Inhibits UGT (Lamotrigine)'],
  },
  {
    id: 'lamotrigine',
    genericName: 'Lamotrigine',
    brandExamples: ['Lamictal'],
    class: 'Antiepileptic — Pleiotropic Agent',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Broad-spectrum AED preferred in women of childbearing age; slow dose titration is mandatory to prevent SJS/TEN/DRESS.',
    moaPD:
      'Prolongs inactivated state of voltage-gated Na+ channels with mild Ca2+ channel inhibition, reducing excessive presynaptic glutamate release.',
    pk: {
      absorption: 'Rapid and complete oral absorption (~98%).',
      distribution: 'Moderately protein bound (~55%); good CNS penetration.',
      metabolism: 'Hepatic Phase II UGT1A4 glucuronidation to inactive N-glucuronide.',
      elimination: 'Renal excretion of glucuronide conjugates.',
      cypNotes:
        'UGT1A4 substrate: Sodium Valproate INHIBITS clearance (↑ levels & SJS risk); Carbamazepine/Phenytoin/OCPs INDUCE clearance (↓ levels).',
      halfLife: '24–35 hours (up to 60–70 h with Valproate; ~14 h with Carbamazepine)',
    },
    indications: [
      'Focal-onset seizures',
      'Generalized tonic-clonic and absence seizures (safer AED option in pregnancy)',
      'Bipolar depression maintenance',
    ],
    adrs: {
      common: [
        'Dizziness, diplopia, headache, and ataxia',
        'Benign maculopapular rash (still evaluate urgently!)',
      ],
      redFlag: [
        'Stevens-Johnson Syndrome (SJS), TEN, and DRESS syndrome (strongly tied to rapid titration or Valproate co-therapy)',
        'Aseptic meningitis and hemophagocytic lymphohistiocytosis (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Sodium Valproate',
        severity: 'major',
        mechanism: 'Inhibits UGT1A4 glucuronidation, markedly increasing lamotrigine levels and SJS/TEN risk.',
        management: 'Start at half the usual dose and titrate slowly.',
      },
      {
        interactingDrug: 'Combined OCPs / Carbamazepine / Phenytoin',
        severity: 'moderate',
        mechanism: 'Induces UGT1A4, dropping lamotrigine levels by up to 50% and risking breakthrough seizures.',
        management: 'Monitor seizure control and adjust lamotrigine dose accordingly.',
      },
    ],
    contraindications: [
      'History of lamotrigine-induced SJS, TEN, or DRESS (SCAR)',
      'Hypersensitivity to lamotrigine',
    ],
    antidoteOrMonitoring:
      'Strictly follow slow upward titration schedule; counsel patients to STOP immediately and seek urgent medical review for any new rash, fever, or mucosal ulcers.',
    examPearl:
      'Lamotrigine is a preferred AED for women of childbearing age (much lower teratogenicity than Valproate), BUT rapid titration or adding Valproate triggers life-threatening SJS/TEN!',
    highYieldTags: ['Slow titration (SJS)', 'Valproate UGT DDI', 'Broad-spectrum AED'],
  },
  {
    id: 'midazolam',
    genericName: 'Midazolam',
    brandExamples: ['Dormicum', 'Versed'],
    class: 'Antiepileptic — GABA Enhancer (Short-Acting Benzodiazepine, <6 h)',
    systems: ['CNS', 'Emergency'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Ultra-short-acting water-soluble benzodiazepine (<6 h) for buccal/IM/IV status epilepticus and procedural sedation.',
    moaPD:
      'Positive allosteric modulator at GABA-A receptors that increases the frequency of Cl− channel opening, causing rapid neuronal hyperpolarization, anticonvulsant action, anxiolysis, and anterograde amnesia.',
    pk: {
      absorption: 'Rapid absorption via IV, IM, buccal, and intranasal routes (preferred when no IV access).',
      distribution: 'Water-soluble in ampoule; becomes highly lipophilic at physiological pH for rapid CNS entry.',
      metabolism: 'Extensive hepatic CYP3A4 oxidation to active α-hydroxymidazolam (renally cleared).',
      elimination: 'Renal excretion of conjugated metabolites (active metabolite accumulates in CKD).',
      cypNotes: 'Sensitive CYP3A4 substrate — macrolides, azoles, and ritonavir markedly prolong sedation.',
      halfLife: '1.5–4 hours (<6 h short-acting)',
    },
    indications: [
      'Status epilepticus and prolonged seizures (IM, buccal, or IV when IV access delayed)',
      'Procedural sedation and anaesthesia premedication / induction',
      'Palliative terminal agitation and ICU sedation',
    ],
    adrs: {
      common: [
        'Sedation, drowsiness, and anterograde amnesia',
        'Ataxia and mild hypotension',
      ],
      redFlag: [
        'Respiratory depression and apnea (especially IV push or with opioids)',
        'Severe hypotension in hypovolemic/elderly patients',
        'Paradoxical agitation and dependence/withdrawal',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Alcohol / Propofol',
        severity: 'major',
        mechanism: 'Synergistic CNS and respiratory center depression.',
        management: 'Titrate cautiously with continuous SpO2, capnography, and airway readiness.',
      },
      {
        interactingDrug: 'CYP3A4 Inhibitors (Clarithromycin, Ketoconazole, Ritonavir)',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance → profound prolonged sedation.',
        management: 'Avoid or drastically reduce midazolam dose.',
      },
    ],
    contraindications: [
      'Severe respiratory insufficiency without airway support',
      'Myasthenia gravis',
      'Hypersensitivity to benzodiazepines',
    ],
    antidoteOrMonitoring:
      'Antidote: IV Flumazenil (avoid in chronic benzodiazepine users or epilepsy/TCA overdose). Monitor RR, SpO2, BP, and GCS continuously.',
    examPearl:
      'Remember benzodiazepine duration tiers: Midazolam = Short (<6 h; great IM/buccal seizure rescue), Lorazepam = Intermediate (6–24 h; Phase II only), Diazepam/Clonazepam = Long (>24 h).',
    highYieldTags: ['Short-acting BZD (<6 h)', 'IM/buccal seizures', 'CYP3A4 substrate'],
  },
  {
    id: 'clonazepam',
    genericName: 'Clonazepam',
    brandExamples: ['Rivotril', 'Klonopin'],
    class: 'Antiepileptic — GABA Enhancer (Long-Acting Benzodiazepine, >24 h)',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Long-acting benzodiazepine (>24 h) specifically targeting myoclonic and atonic seizures; watch tolerance and sedation.',
    moaPD:
      'Potent positive allosteric modulator at GABA-A receptors increasing Cl− channel opening frequency and enhancing central inhibitory tone.',
    pk: {
      absorption: 'Rapid and well absorbed orally (>90%).',
      distribution: 'Highly lipophilic with rapid CNS penetration; ~85% protein bound.',
      metabolism: 'Hepatic nitro-reduction via CYP3A4 and acetylation.',
      elimination: 'Renal excretion as inactive metabolites.',
      cypNotes: 'CYP3A4 substrate; CYP inducers lower levels while inhibitors prolong sedation.',
      halfLife: '30–40 hours (>24 h long-acting)',
    },
    indications: [
      'Myoclonic seizures',
      'Atonic seizures and Lennox-Gastaut syndrome',
      'Refractory absence seizures and panic disorder (short-term)',
    ],
    adrs: {
      common: [
        'Sedation, drowsiness, and fatigue',
        'Ataxia, cognitive slowing, and hypersalivation in children',
      ],
      redFlag: [
        'Respiratory depression and hypotension',
        'Tolerance to anticonvulsant effect, physical dependence, and rebound withdrawal seizures on abrupt cessation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Alcohol / Other Sedatives',
        severity: 'major',
        mechanism: 'Additive CNS and medullary respiratory depression.',
        management: 'Avoid concurrent opioids/alcohol; taper slowly when discontinuing.',
      },
    ],
    contraindications: [
      'Severe respiratory insufficiency or sleep apnea',
      'Myasthenia gravis',
      'Severe hepatic impairment',
    ],
    antidoteOrMonitoring:
      'Never stop abruptly (taper gradually to avoid status epilepticus). Antidote in acute naive overdose: IV Flumazenil (contraindicated in chronic epileptic users).',
    examPearl:
      'Clonazepam is the go-to benzodiazepine for myoclonic and atonic seizures, but long-term utility is limited by sedation and tolerance.',
    highYieldTags: ['Long-acting BZD (>24 h)', 'Myoclonic & atonic', 'Withdrawal seizures'],
  },
  {
    id: 'phenobarbital',
    genericName: 'Phenobarbital',
    brandExamples: ['Luminal'],
    class: 'Antiepileptic — GABA Enhancer (Barbiturate)',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'Long-acting barbiturate (↑ Cl− channel DURATION) for neonatal/febrile/GTC seizures; CI in porphyria and potent CYP inducer.',
    moaPD:
      'Binds GABA-A receptors to increase the DURATION of Cl− channel opening (and directly opens channels at high doses), plus inhibits excitatory AMPA/kainate glutamate receptors.',
    pk: {
      absorption: 'Slow, complete oral absorption; also IV/IM.',
      distribution: 'Moderately lipophilic; ~50% protein bound.',
      metabolism: 'Hepatic oxidation (CYP2C9/2C19) and glucuronidation.',
      elimination: 'Renal (~25% unchanged; alkaline urine increases clearance via ion trapping).',
      cypNotes: 'STRONG broad-spectrum CYP450 & UGT inducer (slashes warfarin, OCPs, steroids, doxycycline).',
      halfLife: '80–120 hours',
    },
    indications: [
      'Neonatal seizures (classic first-line)',
      'Generalized tonic-clonic (GTC) and focal seizures',
      'Refractory status epilepticus and selected febrile seizures',
    ],
    adrs: {
      common: [
        'Marked sedation, cognitive slowing, and dependence',
        'Paradoxical hyperactivity and irritability in children',
        'Osteomalacia / Vitamin D depletion (CYP induction)',
      ],
      redFlag: [
        'Severe respiratory depression and coma in overdose (NO specific antidote!)',
        'Acute intermittent porphyria crisis (induces hepatic ALA synthase)',
        'Rare Stevens-Johnson Syndrome (SJS/TEN)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Combined OCPs / Steroids / Cyclosporine',
        severity: 'major',
        mechanism: 'Potent CYP450 induction accelerates hepatic clearance, causing treatment failure.',
        management: 'Avoid or closely monitor INR/levels and use non-hormonal contraception.',
      },
      {
        interactingDrug: 'Sodium Valproate / Alcohol / Opioids',
        severity: 'major',
        mechanism: 'Valproate inhibits phenobarbital clearance; alcohol/opioids cause fatal respiratory arrest.',
        management: 'Reduce phenobarbital dose with valproate and avoid CNS depressants.',
      },
    ],
    contraindications: [
      'Acute intermittent porphyria (induces ALA synthase)',
      'Severe respiratory insufficiency or severe liver failure',
    ],
    antidoteOrMonitoring:
      'No specific receptor antidote (unlike Flumazenil for BZDs). Overdose care: airway/ventilation, multi-dose activated charcoal, and urinary alkalinization (IV sodium bicarbonate) to trap weak-acid phenobarbital in urine.',
    examPearl:
      'Barbiturates increase GABA-A Cl− channel DURATION (benzodiazepines increase FREQUENCY). Classic exam traps: first-line in neonatal seizures, paradoxical hyperactivity in children, strictly CI in porphyria, and potent CYP450 inducer.',
    highYieldTags: ['↑ Cl− channel duration', 'Neonatal seizures', 'Porphyria CI'],
  },
  {
    id: 'vigabatrin',
    genericName: 'Vigabatrin',
    brandExamples: ['Sabril'],
    class: 'Antiepileptic — GABA System Enhancer',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Irreversible GABA-transaminase inhibitor used for infantile spasms and refractory focal epilepsy; risks irreversible visual field constriction.',
    moaPD:
      'Irreversibly inhibits GABA transaminase (GABA-T), preventing synaptic GABA breakdown and markedly raising CNS GABA concentrations.',
    pk: {
      absorption: 'Rapid and well absorbed orally.',
      distribution: 'Wide distribution with negligible plasma protein binding.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Excreted predominantly unchanged in urine (~80%).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '5–8 hours (pharmacodynamic effect lasts days due to irreversible enzyme inhibition)',
    },
    indications: [
      'Infantile spasms (West syndrome, especially in tuberous sclerosis)',
      'Adjunctive therapy for refractory focal seizures',
    ],
    adrs: {
      common: [
        'Somnolence, fatigue, dizziness, and weight gain',
        'Headache and behavioral changes',
      ],
      redFlag: [
        'Irreversible bilateral concentric visual field constriction (retinal toxicity — mandatory periodic perimetry)',
        'MRI signal abnormalities in infants',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Phenytoin',
        severity: 'minor',
        mechanism: 'May modestly reduce plasma phenytoin levels.',
        management: 'Monitor seizure control and phenytoin levels.',
      },
    ],
    contraindications: [
      'Pre-existing significant visual field defects (unless benefit clearly outweighs risk)',
      'Hypersensitivity to vigabatrin',
    ],
    antidoteOrMonitoring:
      'Mandatory baseline and regular ophthalmologic visual field testing (perimetry); discontinue if no clinical benefit within 3 months.',
    examPearl:
      'Vigabatrin irreversibly inhibits GABA transaminase and is a signature treatment for infantile spasms in tuberous sclerosis, but always remember its permanent tunnel-vision ADR.',
    highYieldTags: ['Irreversible GABA-T inhibitor', 'Infantile spasms', 'Visual field loss'],
  },
  {
    id: 'propofol',
    genericName: 'Propofol',
    brandExamples: ['Diprivan'],
    class: 'IV Anaesthetic — Alkylphenol',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'Fastest IV induction/TIVA agent (30 s onset, redistribution recovery); antiemetic, ↓ICP, watch hypotension and PRIS.',
    moaPD:
      'Potentiates GABA-A receptor-mediated Cl− conductance, producing rapid hypnosis, anticonvulsant activity, reduced cerebral metabolic rate/ICP, and intrinsic antiemetic action (no analgesia).',
    pk: {
      absorption: 'Administered IV only (lipophilic milky emulsion containing soybean oil/egg lecithin).',
      distribution: 'Ultra-rapid brain uptake (onset ~30 s); rapid recovery occurs by REDISTRIBUTION from brain to muscle/fat.',
      metabolism: 'Rapid hepatic glucuronidation/sulfation plus extrahepatic (pulmonary/renal) clearance.',
      elimination: 'Renal excretion of inactive conjugates.',
      cypNotes: 'Minor CYP2B6 metabolism; minimal clinically significant CYP interactions.',
      halfLife: 'Distribution t½ 2–8 min; wake-up 5–10 min after single bolus',
    },
    indications: [
      'Induction of general anaesthesia (most common agent)',
      'Total intravenous anaesthesia (TIVA) maintenance',
      'ICU mechanical ventilation and procedural sedation',
    ],
    adrs: {
      common: [
        'Pain on IV injection (mitigated with IV lidocaine)',
        'Dose-dependent hypotension (vasodilation & myocardial depression)',
        'Transient apnea on induction',
      ],
      redFlag: [
        'Propofol Infusion Syndrome (PRIS — prolonged high-dose ICU infusion: severe metabolic acidosis, rhabdomyolysis, hyperkalemia, lipemia, refractory bradycardia/cardiac failure)',
        'Bacterial contamination risk in lipid emulsion (strict asepsis)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Benzodiazepines / Volatile Anaesthetics',
        severity: 'major',
        mechanism: 'Synergistic cardiovascular hypotension and respiratory apnea.',
        management: 'Titrate induction dose down (especially in elderly or shock) with airway/vasopressor readiness.',
      },
    ],
    contraindications: [
      'Hypersensitivity to propofol or emulsion components',
      'Prolonged high-dose ICU sedation in children (high PRIS mortality)',
      'Caution in hypovolemic/cardiogenic shock (prefer Etomidate or Ketamine)',
    ],
    antidoteOrMonitoring:
      'Continuous ECG, BP, SpO2, capnography, and airway equipment. On ICU infusions, monitor arterial lactate, CK, triglycerides, and K+ for PRIS.',
    examPearl:
      'Propofol’s single-bolus wake-up is driven by REDISTRIBUTION out of the brain (not metabolism). It is uniquely antiemetic and lowers ICP, but watch for hypotension and fatal Propofol Infusion Syndrome (PRIS) in prolonged ICU infusions.',
    highYieldTags: ['30 s induction / TIVA', 'Redistribution recovery', 'PRIS & hypotension'],
  },
  {
    id: 'etomidate',
    genericName: 'Etomidate',
    brandExamples: ['Amidate'],
    class: 'IV Anaesthetic — Imidazole',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'Haemodynamically stable IV induction agent for shock/heart disease; inhibits adrenal 11β-hydroxylase (cortisol suppression).',
    moaPD:
      'Potentiates GABA-A receptor Cl− conductance for rapid anaesthesia induction while preserving sympathetic tone, myocardial contractility, BP, HR, and respiratory drive.',
    pk: {
      absorption: 'IV administration only; onset within 30–60 seconds.',
      distribution: 'Rapid CNS uptake and redistribution (duration 3–5 min).',
      metabolism: 'Rapid hepatic and plasma esterase hydrolysis.',
      elimination: 'Renal excretion (~75%) as inactive carboxylic acid metabolite.',
      cypNotes: 'Potently inhibits adrenal mitochondrial CYP11B1 (11β-hydroxylase).',
      halfLife: '2.5–5 hours (clinical recovery 5–10 min via redistribution)',
    },
    indications: [
      'Rapid-sequence induction of anaesthesia in haemodynamically unstable shock or severe cardiac disease',
    ],
    adrs: {
      common: [
        'Injection-site pain',
        'Transient involuntary myoclonus',
        'Postoperative nausea and vomiting (PONV)',
      ],
      redFlag: [
        'Adrenocortical suppression (inhibits 11β-hydroxylase → ↓ cortisol synthesis for 24–72 h even after a single bolus)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Sedatives',
        severity: 'moderate',
        mechanism: 'Additive CNS depression (opioids help blunt etomidate myoclonus).',
        management: 'Monitor airway and vitals closely.',
      },
    ],
    contraindications: [
      'Known adrenal insufficiency',
      'Caution in septic shock (risk of adrenal suppression; never use as continuous infusion)',
    ],
    antidoteOrMonitoring:
      'Monitor BP, ECG, and adrenal function if repeated stress/sepsis; use single induction bolus only — never infuse continuously.',
    examPearl:
      'Etomidate is the haemodynamically stable induction drug for cardiac/shock patients, but its signature MBBS question is adrenal suppression via 11β-hydroxylase inhibition!',
    highYieldTags: ['Cardiostable induction', '11β-hydroxylase block', 'Adrenal suppression'],
  },
  {
    id: 'ketamine',
    genericName: 'Ketamine',
    brandExamples: ['Ketalar'],
    class: 'IV Anaesthetic — Phencyclidine Derivative',
    systems: ['CNS', 'Emergency'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'NMDA antagonist producing dissociative anaesthesia, strong analgesia, bronchodilation, and ↑BP/HR; CI in raised ICP/IHD/psychosis.',
    moaPD:
      'Non-competitive NMDA glutamate receptor antagonist causing dissociative anaesthesia (cortex dissociated from limbic system), potent analgesia, sympathetic stimulation (↑HR, ↑BP, ↑CO), bronchodilation, and preserved laryngeal/airway reflexes.',
    pk: {
      absorption: 'Rapid onset via IV (~30–60 s) or IM (3–5 min); also intranasal/oral.',
      distribution: 'Highly lipophilic; rapid CNS entry and redistribution.',
      metabolism: 'Hepatic CYP2B6/CYP3A4 N-demethylation to ACTIVE metabolite norketamine.',
      elimination: 'Renal excretion of conjugated metabolites.',
      cypNotes: 'CYP2B6/CYP3A4 substrate.',
      halfLife: '2–3 hours (clinical anaesthesia 10–15 min IV)',
    },
    indications: [
      'Anaesthesia induction in hypovolemic/septic shock (supports BP)',
      'Status asthmaticus / severe bronchospasm induction (bronchodilator)',
      'Pediatric procedures, burns dressing changes, and field/disaster anaesthesia',
    ],
    adrs: {
      common: [
        'Copious hypersalivation (pre-treat with anticholinergic if needed)',
        'Tachycardia and hypertension',
        'Nystagmus and vivid dreams',
      ],
      redFlag: [
        'Emergence delirium, hallucinations, and nightmares (mitigated by co-giving benzodiazepine e.g. Midazolam)',
        'Increased intracranial pressure (ICP) and intraocular pressure (IOP)',
        'Myocardial ischemia in coronary artery disease (↑ O2 demand)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Sympathomimetics / Theophylline',
        severity: 'moderate',
        mechanism: 'Additive hypertension, tachycardia, or lowered seizure threshold.',
        management: 'Monitor ECG and BP closely.',
      },
      {
        interactingDrug: 'Benzodiazepines (Midazolam)',
        severity: 'minor',
        mechanism: 'Beneficial clinical pairing that markedly reduces emergence hallucinations.',
        management: 'Commonly co-administered to blunt emergence reactions.',
      },
    ],
    contraindications: [
      'Raised intracranial pressure (ICP) or globe injury (↑ IOP)',
      'Ischaemic heart disease (IHD) and severe uncontrolled hypertension',
      'Psychosis / schizophrenia',
    ],
    antidoteOrMonitoring:
      'Monitor ECG, BP, SpO2, airway secretions, and emergence agitation (treat emergence delirium with IV Midazolam).',
    examPearl:
      'Ketamine is the ONLY IV anaesthetic that raises BP/HR, provides strong analgesia, causes bronchodilation, and preserves airway reflexes — ideal in shock, asthma, and burns dressing, but CI in raised ICP, IHD, severe HTN, and psychosis!',
    highYieldTags: ['NMDA antagonist', 'Dissociative + analgesia', 'Shock & asthma induction'],
  },
  {
    id: 'esketamine',
    genericName: 'Esketamine',
    brandExamples: ['Spravato'],
    class: 'Anaesthetic Derivative — NMDA Antagonist',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: false,
    summary:
      'S-enantiomer of Ketamine (NMDA antagonist) used for treatment-resistant depression under supervision.',
    moaPD:
      'Higher-affinity S-enantiomer of ketamine that non-competitively antagonizes NMDA glutamate receptors, promoting rapid synaptic plasticity and antidepressant response.',
    pk: {
      absorption: 'Administered intranasally (~48% bioavailability) or IV.',
      distribution: 'Rapid CNS penetration across the blood-brain barrier.',
      metabolism: 'Hepatic CYP2B6/CYP3A4 conversion to active noresketamine.',
      elimination: 'Renal excretion of glucuronide metabolites.',
      cypNotes: 'CYP2B6/CYP3A4 substrate.',
      halfLife: '7–12 hours (terminal)',
    },
    indications: [
      'Treatment-resistant major depressive disorder (in combination with an oral antidepressant)',
      'Major depressive disorder with acute suicidal ideation/behavior',
    ],
    adrs: {
      common: [
        'Transient dissociation, dizziness, and sedation',
        'Nausea and transient BP elevation',
      ],
      redFlag: [
        'Severe transient hypertension / hypertensive crisis',
        'Abuse/misuse potential and acute perceptual disturbances',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs / Stimulants / CNS Depressants',
        severity: 'major',
        mechanism: 'Additive hypertensive crisis or excessive sedation.',
        management: 'Monitor BP before and for 2 hours post-dose under medical supervision.',
      },
    ],
    contraindications: [
      'Aneurysmal vascular disease or history of intracerebral hemorrhage',
      'Uncontrolled severe hypertension',
    ],
    antidoteOrMonitoring:
      'Must be administered in a certified healthcare clinic with BP and sedation monitoring for at least 2 hours post-dose.',
    examPearl:
      'Esketamine is the more potent S-enantiomer of Ketamine, repurposed via NMDA antagonism for rapid-acting therapy in treatment-resistant depression.',
    highYieldTags: ['Ketamine S-enantiomer', 'NMDA antagonist', 'Resistant depression'],
  },
  {
    id: 'thiopentone',
    genericName: 'Thiopentone',
    brandExamples: ['Pentothal', 'Thiopental'],
    class: 'IV Anaesthetic — Barbiturate',
    systems: ['CNS'],
    block: 'CNS',
    isPrototype: true,
    summary:
      'Ultra-short-acting IV barbiturate (↓ICP, anticonvulsant); absolute CI in acute porphyria and causes tissue necrosis if extravasated.',
    moaPD:
      'Enhances GABA-A receptor inhibition by prolonging Cl− channel opening duration, producing rapid induction, marked cerebral metabolic/ICP reduction, and potent anticonvulsant action.',
    pk: {
      absorption: 'IV administration only (highly alkaline pH ~10.5 solution); onset ~15–30 seconds.',
      distribution: 'Extremely lipophilic — single-dose wake-up (5–10 min) occurs via rapid REDISTRIBUTION from brain to muscle/fat.',
      metabolism: 'Slow hepatic oxidation (causes prolonged "hangover" sedation after repeated doses).',
      elimination: 'Renal excretion of inactive metabolites.',
      cypNotes: 'Induces hepatic ALA synthase (precipitates porphyria) and CYP enzymes.',
      halfLife: 'Terminal elimination t½ 8–12 hours (despite 5–10 min clinical wake-up)',
    },
    indications: [
      'Rapid-sequence anaesthesia induction',
      'Refractory status epilepticus / neuroprotection (↓ ICP)',
    ],
    adrs: {
      common: [
        'Post-induction drowsiness / prolonged hangover effect',
        'Hypotension and transient apnea',
      ],
      redFlag: [
        'Severe tissue necrosis / distal gangrene if extravasated or injected intra-arterially (highly alkaline pH)',
        'Laryngospasm and bronchospasm',
        'Life-threatening acute porphyria attack (induces hepatic ALA synthase)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Benzodiazepines / Volatile Anaesthetics',
        severity: 'major',
        mechanism: 'Synergistic apnea and severe cardiovascular collapse.',
        management: 'Reduce dose in shock/elderly and ensure immediate airway support.',
      },
    ],
    contraindications: [
      'Acute intermittent porphyria (ABSOLUTE contraindication — induces ALA synthase!)',
      'Cardiovascular shock / severe hypovolemia',
      'Status asthmaticus (laryngospasm/bronchospasm risk)',
    ],
    antidoteOrMonitoring:
      'Verify secure IV cannula before injection (never intra-arterial!). Monitor ECG, BP, SpO2, and airway continuously.',
    examPearl:
      'Two classic Thiopentone exam pearls: (1) Single-dose recovery is by REDISTRIBUTION, whereas slow hepatic clearance causes hangover after repeat doses; (2) ABSOLUTE contraindication in acute porphyria (induces ALA synthase) and causes arterial gangrene if mis-injected!',
    highYieldTags: ['Porphyria absolute CI', 'Extravasation necrosis', 'Redistribution wake-up'],
  },
];
