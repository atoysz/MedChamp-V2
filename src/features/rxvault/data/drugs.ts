import type { DrugEntry, DrugSystem } from '../types';
import { CURRICULUM_DRUGS } from './blocks';

export const DRUG_SYSTEMS: readonly DrugSystem[] = [
  'CVS',
  'Respi',
  'CNS',
  'GIT',
  'URS',
  'MSK',
  'HNL',
  'Endocrine',
  'Antimicrobials',
  'Emergency',
] as const;

const CORE_DRUGS: DrugEntry[] = [
  // ─── ANTIMICROBIALS ──────────────────────────────────────────────────────────
  {
    id: 'amoxicillin',
    genericName: 'Amoxicillin',
    brandExamples: ['Amoxil', 'Augmentin (with clavulanate)'],
    class: 'Aminopenicillin (β-lactam)',
    systems: ['Antimicrobials'],
    summary:
      'First-line oral β-lactam for mild CAP and streptococcal infections; watch for penicillin anaphylaxis and EBV rash.',
    moaPD:
      'Bactericidal β-lactam that binds penicillin-binding proteins (PBPs), inhibiting transpeptidation and peptidoglycan cross-linking in the bacterial cell wall, leading to osmotic lysis. Exhibits time-dependent killing (T > MIC).',
    pk: {
      absorption: 'Rapid, high oral bioavailability (~75–90%), unaffected by food.',
      distribution:
        'Widely distributed in body fluids and tissues; crosses into CSF only when meninges are inflamed.',
      metabolism: 'Minimal hepatic biotransformation (~10–20% hydrolyzed to penicilloic acid).',
      elimination:
        'Predominantly renal (~60–80% unchanged via glomerular filtration and active tubular secretion).',
      cypNotes: 'No significant CYP450 inhibition, induction, or substrate interaction.',
      halfLife: '1–1.5 hours (prolonged in severe renal impairment)',
    },
    indications: [
      'Mild community-acquired pneumonia (CAP — first-line per Malaysian NAG)',
      'Acute otitis media & bacterial sinusitis',
      'Group A Streptococcal pharyngitis',
      'Helicobacter pylori eradication (part of triple therapy)',
      'Dental and uncomplicated urinary/respiratory tract infections',
    ],
    adrs: {
      common: [
        'Mild diarrhea and nausea',
        'Non-urticarial maculopapular rash',
        'Oral or vaginal candidiasis',
      ],
      redFlag: [
        'IgE-mediated anaphylaxis (bronchospasm, angioedema, hypotension)',
        'Clostridioides difficile-associated colitis',
        'Stevens-Johnson Syndrome (SJS) / TEN',
        'Severe widespread maculopapular rash in EBV infectious mononucleosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Disrupts vitamin K-producing gut flora, potentiating anticoagulant effect.',
        management: 'Monitor INR closely during and after antibiotic course.',
      },
      {
        interactingDrug: 'Methotrexate',
        severity: 'major',
        mechanism: 'Competes for active renal tubular secretion, decreasing methotrexate clearance.',
        management: 'Avoid high-dose combinations; monitor FBC and signs of methotrexate toxicity.',
      },
      {
        interactingDrug: 'Allopurinol',
        severity: 'minor',
        mechanism: 'Unknown mechanism increasing incidence of cutaneous hypersensitivity rash.',
        management: 'Warn patient and monitor for rash.',
      },
    ],
    contraindications: [
      'History of IgE-mediated penicillin anaphylaxis or severe cutaneous reaction',
      'Avoid in suspected infectious mononucleosis (EBV) due to high rash incidence',
    ],
    antidoteOrMonitoring:
      'Always verify allergy history before prescribing. Treat anaphylaxis immediately with IM Adrenaline 0.5 mg (1:1,000). Adjust dosing interval if eGFR < 30 mL/min.',
    examPearl:
      'A non-allergic diffuse maculopapular rash after amoxicillin in a teenager with exudative tonsillitis strongly points to EBV infectious mononucleosis. Inactivated by β-lactamases unless paired with clavulanic acid.',
    highYieldTags: ['CAP first-line', 'EBV rash', 'Time-dependent killing'],
  },
  {
    id: 'azithromycin',
    genericName: 'Azithromycin',
    brandExamples: ['Zithromax'],
    class: 'Macrolide (Azalide)',
    systems: ['Antimicrobials'],
    summary:
      'Long-acting macrolide covering atypical CAP and Chlamydia; spares CYP3A4 but still prolongs QTc.',
    moaPD:
      'Reversibly binds the 50S bacterial ribosomal subunit, inhibiting translocation and protein synthesis. Primarily bacteriostatic (bactericidal against some streptococci/H. influenzae at high concentrations).',
    pk: {
      absorption: 'Acid-stable with moderate oral bioavailability (~37%).',
      distribution:
        'Extensive tissue and intracellular phagocyte accumulation (tissue concentrations far exceed serum).',
      metabolism: 'Minimal hepatic metabolism; largely excreted unchanged.',
      elimination: 'Primarily biliary/fecal excretion (~50% unchanged); <10% renal.',
      cypNotes:
        'Unlike erythromycin and clarithromycin, azithromycin does NOT significantly inhibit CYP3A4.',
      halfLife: '~68 hours (enables once-daily 3–5 day courses)',
    },
    indications: [
      'Atypical CAP (Mycoplasma, Chlamydophila, Legionella — with β-lactam in moderate-severe CAP)',
      'Uncomplicated Chlamydia trachomatis urethritis/cervicitis (single stat dose)',
      'Pertussis (treatment and prophylaxis)',
      'Penicillin-allergic alternative for respiratory/soft-tissue infections',
    ],
    adrs: {
      common: [
        'Nausea, abdominal cramping, and loose stools (better GI tolerance than erythromycin)',
        'Headache and mild taste disturbance',
      ],
      redFlag: [
        'QT interval prolongation and Torsades de Pointes (TdP)',
        'Hepatotoxicity / cholestatic jaundice',
        'Clostridioides difficile colitis',
        'Reversible sensorineural hearing loss (rare, prolonged high doses)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Amiodarone / Ondansetron / Haloperidol',
        severity: 'major',
        mechanism: 'Additive inhibition of cardiac hERG K+ channels prolonging QTc.',
        management: 'Check baseline ECG and correct K+/Mg2+; consider alternative antibiotic.',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Altered gut flora and possible reduced warfarin clearance may elevate INR.',
        management: 'Monitor INR closely if co-administered.',
      },
      {
        interactingDrug: 'Digoxin',
        severity: 'moderate',
        mechanism: 'Eradicates gut Eubacterium lentum that inactivates digoxin, raising serum levels.',
        management: 'Monitor for digoxin toxicity (nausea, arrhythmias, visual changes).',
      },
    ],
    contraindications: [
      'Macrolide hypersensitivity',
      'History of cholestatic jaundice or hepatic dysfunction linked to prior azithromycin use',
      'Use with extreme caution in congenital/acquired long QT syndrome or uncorrected hypokalemia',
    ],
    antidoteOrMonitoring:
      'Check baseline QTc and electrolytes (K+, Mg2+) in high-risk cardiac patients; monitor LFTs if prolonged therapy or jaundice develops.',
    examPearl:
      'Favorite pharmacology MCQ distinction: erythromycin and clarithromycin are potent CYP3A4 inhibitors, whereas azithromycin is NOT — yet azithromycin STILL carries a QT-prolongation warning!',
    highYieldTags: ['Atypical CAP', 'CYP3A4-sparing macrolide', 'QT prolongation'],
  },
  {
    id: 'metronidazole',
    genericName: 'Metronidazole',
    brandExamples: ['Flagyl'],
    class: 'Nitroimidazole',
    systems: ['Antimicrobials', 'GIT'],
    isPrototype: true,
    summary:
      'Obligate anaerobe and antiprotozoal agent; infamous for alcohol disulfiram reaction and CYP2C9 warfarin boost.',
    moaPD:
      'Prodrug selectively reduced by anaerobic and protozoal nitroreductase (ferredoxin pathways) into cytotoxic nitroso free radicals that cause bacterial/protozoal DNA strand breaks and cell death.',
    pk: {
      absorption: 'Rapid and nearly complete oral bioavailability (>90%); also available IV and PR.',
      distribution:
        'Excellent penetration into all tissues including abscesses, bone, and CSF/CNS.',
      metabolism: 'Hepatic oxidation (hydroxylation) and glucuronide conjugation.',
      elimination: 'Primarily renal (~60–80%, may turn urine dark reddish-brown); ~15% fecal.',
      cypNotes: 'Potent CYP2C9 inhibitor — markedly increases S-warfarin and phenytoin levels.',
      halfLife: '6–8 hours (prolonged in severe hepatic impairment)',
    },
    indications: [
      'Obligate anaerobic infections (intra-abdominal sepsis, pelvic infections, brain/liver abscess)',
      'Bacterial vaginosis and Trichomonas vaginalis',
      'Protozoal GI infections (Giardia lamblia, Entamoeba histolytica)',
      'Helicobacter pylori eradication regimens',
      'Non-severe Clostridioides difficile infection (when oral vancomycin unavailable)',
    ],
    adrs: {
      common: [
        'Metallic taste and dry mouth',
        'Nausea, anorexia, and epigastric discomfort',
        'Harmless dark reddish-brown urine discoloration',
      ],
      redFlag: [
        'Disulfiram-like reaction with alcohol (severe flushing, vomiting, hypotension, tachycardia)',
        'Peripheral neuropathy (paresthesia) and cerebellar encephalopathy/seizures on prolonged therapy',
        'Reversible neutropenia / leukopenia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin',
        severity: 'major',
        mechanism: 'Inhibits CYP2C9 metabolism of S-warfarin, causing steep INR spikes.',
        management: 'Avoid if possible or empirically reduce warfarin dose and check INR within 3 days.',
      },
      {
        interactingDrug: 'Alcohol',
        severity: 'major',
        mechanism: 'Inhibits aldehyde dehydrogenase, accumulating acetaldehyde.',
        management: 'Strictly avoid alcohol during therapy and for at least 48 hours after completion.',
      },
      {
        interactingDrug: 'Lithium',
        severity: 'major',
        mechanism: 'Reduces renal lithium clearance, risking toxicity.',
        management: 'Monitor serum lithium levels and renal function closely.',
      },
    ],
    contraindications: [
      'Nitroimidazole hypersensitivity',
      'Alcohol consumption during therapy and within 48 hours post-course',
      'Avoid high-dose regimens in 1st trimester pregnancy',
    ],
    antidoteOrMonitoring:
      'Monitor for peripheral numbness/ataxia if course exceeds 10–14 days; monitor INR closely in patients on warfarin; check FBC on prolonged therapy.',
    examPearl:
      'Active ONLY against obligate anaerobes and protozoa (aerobes lack the reducing enzyme). Two classic counter traps: prescribing metronidazole to a warfarinized patient (CYP2C9 → bleeding) and failing to counsel about alcohol avoidance.',
    highYieldTags: ['Anaerobes', 'Disulfiram reaction', 'CYP2C9 inhibitor'],
  },
  {
    id: 'gentamicin',
    genericName: 'Gentamicin',
    brandExamples: ['Garamycin'],
    class: 'Aminoglycoside',
    systems: ['Antimicrobials'],
    summary:
      'Concentration-dependent Gram-negative bactericidal drug; demands TDM troughs to prevent nephro- and ototoxicity.',
    moaPD:
      'Irreversibly binds the 30S ribosomal subunit, blocking initiation complex formation and causing mRNA misreading. Bactericidal with concentration-dependent killing and prolonged post-antibiotic effect (PAE). Requires O2-dependent transport → zero anaerobic activity.',
    pk: {
      absorption: 'Negligible oral absorption (polar cation); administered IV or IM.',
      distribution:
        'Hydrophilic — distributes primarily in extracellular fluid (poor CSF penetration); crosses placenta.',
      metabolism: 'Not metabolized in the liver.',
      elimination: 'Excreted >90% unchanged via renal glomerular filtration.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '2–3 hours (markedly prolonged in renal impairment)',
    },
    indications: [
      'Severe Gram-negative sepsis and complicated pyelonephritis / urosepsis',
      'Synergistic therapy with β-lactams for Enterococcal / Streptococcal infective endocarditis',
      'Empirical neonatal sepsis (combined with ampicillin or benzylpenicillin)',
      'Surgical prophylaxis in selected abdominal/urological procedures',
    ],
    adrs: {
      common: [
        'Mild reversible elevation in serum creatinine',
        'Injection-site discomfort (IM)',
      ],
      redFlag: [
        'Nephrotoxicity (acute tubular necrosis — non-oliguric AKI, usually reversible if detected early)',
        'Ototoxicity (irreversible vestibular vertigo/ataxia and cochlear high-frequency hearing loss)',
        'Neuromuscular blockade (can precipitate respiratory arrest in myasthenia gravis)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Loop Diuretics (Furosemide)',
        severity: 'major',
        mechanism: 'Synergistic cochlear hair-cell damage and additive dehydration/nephrotoxicity.',
        management: 'Avoid concurrent high-dose use; monitor renal function and hearing closely.',
      },
      {
        interactingDrug: 'Vancomycin / NSAIDs / Cisplatin',
        severity: 'major',
        mechanism: 'Additive proximal tubular nephrotoxicity.',
        management: 'Monitor daily creatinine, urine output, and drug trough levels.',
      },
      {
        interactingDrug: 'Neuromuscular Blockers (Rocuronium, Suxamethonium)',
        severity: 'major',
        mechanism: 'Inhibits presynaptic ACh release, prolonging skeletal muscle paralysis.',
        management: 'Alert anesthetist; monitor neuromuscular recovery.',
      },
    ],
    contraindications: [
      'Myasthenia gravis (risk of severe neuromuscular blockade)',
      'Pregnancy (fetal CN VIII ototoxicity)',
      'Aminoglycoside hypersensitivity or severe pre-existing renal failure without TDM',
    ],
    antidoteOrMonitoring:
      'Mandatory Therapeutic Drug Monitoring (TDM): check pre-dose trough level (target < 1 mg/L for once-daily extended-interval dosing), daily renal profile (creatinine/eGFR), urine output, and ask about tinnitus/vertigo.',
    examPearl:
      'Concentration-dependent killing + post-antibiotic effect justify once-daily extended-interval dosing: high peak maximizes bacterial kill while low trough minimizes renal tubular & inner ear accumulation.',
    highYieldTags: ['TDM required', 'Nephro- & Ototoxicity', 'Myasthenia gravis CI'],
  },
  {
    id: 'nitrofurantoin',
    genericName: 'Nitrofurantoin',
    brandExamples: ['Macrobid', 'Macrodantin'],
    class: 'Nitrofuran Urinary Antiseptic',
    systems: ['Antimicrobials'],
    summary:
      'First-line oral agent for uncomplicated lower UTI including 1st/2nd trimester pregnancy; avoid at term (≥36–38w), G6PD, and eGFR <45.',
    moaPD:
      'Reduced by bacterial flavoproteins into reactive intermediates that damage bacterial DNA, ribosomal proteins, and cell wall synthesis. Concentrates selectively in urine — bactericidal against E. coli and Enterococcus in lower urinary tract only.',
    pk: {
      absorption: 'Well absorbed orally; taking with food improves bioavailability and reduces nausea.',
      distribution: 'Achieves therapeutic concentrations ONLY in urine (subtherapeutic in blood and renal parenchyma).',
      metabolism: 'Partial hepatic/tissue enzymatic degradation.',
      elimination: 'Rapid renal excretion (~30–40% unchanged into urine — ineffective if eGFR < 45 mL/min).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '20–60 minutes',
    },
    indications: [
      'Uncomplicated acute cystitis / lower UTI (first-line per Malaysian NAG)',
      'Asymptomatic bacteriuria and uncomplicated cystitis in 1st & 2nd trimester pregnancy',
      'Prophylaxis of recurrent uncomplicated UTIs (low-dose bedtime regimen)',
    ],
    adrs: {
      common: [
        'Nausea and mild GI discomfort (take with meals)',
        'Harmless dark yellow-brown urine discoloration',
      ],
      redFlag: [
        'Hemolytic anemia in G6PD deficiency and neonates (AVOID at term ≥36–38 weeks pregnancy!)',
        'Acute or chronic pulmonary fibrosis / interstitial pneumonitis (long-term prophylaxis)',
        'Peripheral neuropathy and hepatotoxicity (especially in renal impairment)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Magnesium Trisilicate Antacids',
        severity: 'moderate',
        mechanism: 'Adsorbs nitrofurantoin in GI tract, reducing oral absorption and urinary levels.',
        management: 'Avoid concurrent magnesium trisilicate or separate dosing.',
      },
      {
        interactingDrug: 'Probenecid',
        severity: 'moderate',
        mechanism: 'Blocks renal tubular secretion, lowering urinary efficacy and raising systemic toxicity.',
        management: 'Avoid concurrent use.',
      },
    ],
    contraindications: [
      'Term pregnancy (≥36–38 weeks / labor & delivery — neonatal hemolytic anemia risk)',
      'G6PD deficiency',
      'Renal impairment (eGFR < 45 mL/min — poor urinary concentration & higher neuropathy risk)',
      'Acute pyelonephritis or urosepsis (does NOT achieve therapeutic tissue/blood levels!)',
    ],
    antidoteOrMonitoring:
      'Verify eGFR (≥45 mL/min), gestational age, and G6PD status before prescribing. On chronic prophylaxis, monitor pulmonary symptoms (cough/dyspnea) and LFTs.',
    examPearl:
      'First-line for lower UTI in 1st & 2nd trimester pregnancy, BUT remember three classic "NEVER" rules: never in pyelonephritis (urine-only levels), never at term (≥36–38 weeks / G6PD hemolysis), and never if eGFR < 45.',
    highYieldTags: ['Lower UTI first-line', 'Safe 1st/2nd trimester', 'Avoid at term & G6PD'],
  },
  {
    id: 'cephalexin',
    genericName: 'Cephalexin',
    brandExamples: ['Keflex'],
    class: '1st-Generation Cephalosporin (β-lactam)',
    systems: ['Antimicrobials'],
    summary:
      'Pregnancy-safe oral β-lactam for UTI across all trimesters and mild skin/soft-tissue infections.',
    moaPD:
      'Bactericidal β-lactam that binds penicillin-binding proteins (PBPs), inhibiting peptidoglycan cross-linking in the bacterial cell wall. Good Gram-positive coverage (MSSA, Streptococci) plus urinary E. coli/Klebsiella.',
    pk: {
      absorption: 'Rapid, almost complete oral absorption (~90%); stable in gastric acid.',
      distribution: 'Wide tissue and urinary distribution; poor CSF penetration.',
      metabolism: 'Not metabolized in the liver.',
      elimination: 'Excreted >90% unchanged in urine via glomerular filtration and tubular secretion.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '1–1.5 hours (prolonged in renal impairment)',
    },
    indications: [
      'Uncomplicated UTI and asymptomatic bacteriuria in pregnancy (safe across ALL trimesters per Malaysian NAG)',
      'Mild-to-moderate skin and soft-tissue infections (cellulitis, impetigo, MSSA)',
      'Streptococcal pharyngitis (alternative in non-severe penicillin allergy)',
    ],
    adrs: {
      common: [
        'Mild diarrhea, nausea, and dyspepsia',
        'Vulvovaginal candidiasis',
      ],
      redFlag: [
        'Hypersensitivity reactions / anaphylaxis (caution in severe immediate penicillin anaphylaxis)',
        'Clostridioides difficile-associated colitis',
        'Severe cutaneous reactions (SJS/TEN — rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Metformin',
        severity: 'moderate',
        mechanism: 'Competes for renal MATE/OCT tubular secretion, mildly increasing metformin levels.',
        management: 'Monitor glycemic control and renal function; rarely clinically limiting.',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Alters vitamin K-producing gut flora, occasionally elevating INR.',
        management: 'Monitor INR if co-prescribed.',
      },
    ],
    contraindications: [
      'Cephalosporin hypersensitivity',
      'History of severe immediate IgE-mediated anaphylaxis to penicillins (avoid due to cross-reactivity concern)',
    ],
    antidoteOrMonitoring:
      'Confirm allergy history (distinguish mild rash vs anaphylaxis); adjust dosing frequency in severe renal impairment (eGFR < 30 mL/min).',
    examPearl:
      'Cephalexin is the safest go-to oral UTI antibiotic across ALL three trimesters of pregnancy (especially in the 3rd trimester / at term when nitrofurantoin must be avoided due to neonatal hemolysis risk).',
    highYieldTags: ['Pregnancy-safe all trimesters', '1st-gen cephalosporin', 'UTI & MSSA'],
  },

  // ─── CNS ─────────────────────────────────────────────────────────────────────
  {
    id: 'diazepam',
    genericName: 'Diazepam',
    brandExamples: ['Valium'],
    class: 'Long-Acting Benzodiazepine',
    systems: ['CNS', 'Emergency'],
    isPrototype: true,
    summary:
      'Rapid-onset GABA-A modulator for status epilepticus and alcohol withdrawal; accumulates active metabolites in liver disease.',
    moaPD:
      'Positive allosteric modulator at the GABA-A receptor (α/γ subunit interface) that increases the FREQUENCY of Cl− channel opening in the presence of endogenous GABA, causing neuronal hyperpolarization.',
    pk: {
      absorption:
        'Rapid oral and rectal absorption; erratic/slow IM absorption (avoid IM in emergencies).',
      distribution:
        'Highly lipophilic — enters brain within seconds, then rapidly redistributes to fat/muscle (shortening single-dose seizure control).',
      metabolism:
        'Hepatic Phase I oxidation to active long-acting metabolites (desmethyldiazepam, temazepam, oxazepam).',
      elimination: 'Renal excretion of glucuronidated metabolites.',
      cypNotes:
        'Substrate of CYP2C19 and CYP3A4; inhibitors (e.g., omeprazole, clarithromycin) prolong sedation.',
      halfLife: '20–50 hours (active metabolite desmethyldiazepam up to 100 hours)',
    },
    indications: [
      'Status epilepticus and acute prolonged seizures (IV or rectal PR)',
      'Acute alcohol withdrawal syndrome (CIWA-guided regimen)',
      'Severe acute anxiety or agitation (short-term)',
      'Acute skeletal muscle spasm / tetanus spasms',
    ],
    adrs: {
      common: [
        'Drowsiness, sedation, and psychomotor slowing',
        'Ataxia, slurred speech, and anterograde amnesia',
      ],
      redFlag: [
        'Respiratory depression and apnea (especially rapid IV push or co-ingested opioids/alcohol)',
        'Physical dependence, tolerance, and life-threatening withdrawal seizures',
        'Paradoxical agitation/disinhibition and falls with hip fracture in elderly',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Alcohol / Sedatives',
        severity: 'major',
        mechanism: 'Synergistic CNS and medullary respiratory center depression.',
        management: 'Avoid concurrent prescribing; monitor SpO2, respiratory rate, and GCS closely.',
      },
      {
        interactingDrug: 'CYP3A4 / CYP2C19 Inhibitors (Omeprazole, Fluconazole)',
        severity: 'moderate',
        mechanism: 'Slows hepatic oxidation of diazepam, prolonging sedation.',
        management: 'Use lower doses or choose a glucuronidation-only benzodiazepine (lorazepam).',
      },
    ],
    contraindications: [
      'Severe respiratory insufficiency or obstructive sleep apnea',
      'Myasthenia gravis',
      'Severe hepatic impairment (accumulates active metabolites → hepatic encephalopathy)',
      'Acute narrow-angle glaucoma',
    ],
    antidoteOrMonitoring:
      'Antidote: IV Flumazenil (competitive GABA-A antagonist) — CAUTION: can trigger refractory seizures in chronic benzodiazepine users or mixed TCA overdose! Monitor RR, SpO2, BP, and GCS.',
    examPearl:
      'Benzodiazepines increase Cl− channel opening FREQUENCY (barbiturates increase DURATION). Avoid diazepam in cirrhosis and elderly patients — choose "LOT" (Lorazepam, Oxazepam, Temazepam) instead.',
    highYieldTags: ['Status epilepticus', 'Active metabolites', 'Flumazenil antidote'],
  },
  {
    id: 'lorazepam',
    genericName: 'Lorazepam',
    brandExamples: ['Ativan'],
    class: 'Intermediate-Acting Benzodiazepine',
    systems: ['CNS', 'Emergency'],
    isPrototype: true,
    summary:
      'Phase II glucuronidation-only benzodiazepine ("LOT"); preferred IV first-line in status epilepticus and liver disease.',
    moaPD:
      'Positive allosteric modulator at the GABA-A receptor, increasing the frequency of Cl− ion channel opening in response to GABA and enhancing inhibitory neurotransmission across the CNS.',
    pk: {
      absorption: 'Well absorbed orally, sublingually, IV, and IM (far more reliable IM than diazepam).',
      distribution:
        'Less lipophilic than diazepam → slower redistribution out of brain → longer duration of anticonvulsant action in CNS.',
      metabolism:
        'Direct hepatic Phase II glucuronidation (UGT) into inactive metabolites — bypasses Phase I oxidation.',
      elimination: 'Renal excretion of inactive lorazepam glucuronide (~88%).',
      cypNotes: 'No CYP450 metabolism — safe from CYP inhibitors/inducers and safer in hepatic impairment.',
      halfLife: '10–20 hours',
    },
    indications: [
      'Status epilepticus (preferred IV first-line where available)',
      'Acute severe agitation / rapid tranquilization (IM or oral)',
      'Alcohol withdrawal in patients with chronic liver disease',
      'Pre-procedural sedation and severe acute anxiety',
    ],
    adrs: {
      common: [
        'Sedation, fatigue, and dizziness',
        'Unsteadiness / ataxia and anterograde amnesia',
      ],
      redFlag: [
        'Respiratory depression and apnea (especially IV or with opioids)',
        'Hypotension and oversedation',
        'Dependence and withdrawal syndrome after prolonged use',
        'Delirium and fall risk in older adults',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Opioids / Alcohol',
        severity: 'major',
        mechanism: 'Synergistic CNS depression leading to respiratory arrest.',
        management: 'Avoid concurrent use; monitor airway, RR, and SpO2 continuously.',
      },
      {
        interactingDrug: 'Sodium Valproate / Probenecid',
        severity: 'moderate',
        mechanism: 'Inhibit UGT glucuronidation, increasing lorazepam plasma concentrations.',
        management: 'Consider 50% dose reduction of lorazepam when combined with valproate.',
      },
    ],
    contraindications: [
      'Severe respiratory depression or sleep apnea syndrome',
      'Myasthenia gravis',
      'Hypersensitivity to benzodiazepines',
    ],
    antidoteOrMonitoring:
      'Antidote: IV Flumazenil (avoid in epileptic patients or chronic users due to seizure risk). Monitor respiratory rate, SpO2, BP, and sedation score.',
    examPearl:
      'Remember the "LOT" mnemonic (Lorazepam, Oxazepam, Temazepam) — metabolized purely via Phase II glucuronidation with NO active metabolites, making lorazepam the safest benzodiazepine in liver cirrhosis and the elderly.',
    highYieldTags: ['LOT mnemonic', 'No CYP450', 'Longer CNS retention'],
  },
  {
    id: 'phenytoin',
    genericName: 'Phenytoin',
    brandExamples: ['Dilantin', 'Epanutin'],
    class: 'Hydantoin Antiepileptic (Na+ Channel Blocker)',
    systems: ['CNS', 'Emergency'],
    isPrototype: true,
    summary:
      'Zero-order kinetics & potent CYP450 inducer for status epilepticus; watch for HLA-B*1502 SJS and albumin correction.',
    moaPD:
      'Binds and stabilizes voltage-gated Na+ channels in the inactivated state, prolonging the refractory period and preventing repetitive high-frequency neuronal firing without impairing normal low-frequency conduction.',
    pk: {
      absorption:
        'Slow, variable oral absorption; IV loading must be slow (≤50 mg/min) in 0.9% saline ONLY (precipitates in dextrose).',
      distribution:
        '~90% bound to plasma albumin — hypoalbuminemia markedly increases free (active/toxic) fraction.',
      metabolism:
        'Hepatic hydroxylation exhibits ZERO-ORDER (saturation) kinetics near the therapeutic range: tiny dose increases cause huge plasma spikes.',
      elimination: 'Renal excretion of inactive hydroxylated/glucuronidated metabolites.',
      cypNotes:
        'Substrate of CYP2C9/2C19 AND a potent broad-spectrum CYP450 inducer (CYP3A4, CYP2C9, UGT).',
      halfLife: 'Variable (12–60+ hours; increases markedly as metabolism saturates)',
    },
    indications: [
      'Status epilepticus (second-line IV loading after benzodiazepines)',
      'Generalized tonic-clonic seizures (maintenance)',
      'Focal-onset seizures',
    ],
    adrs: {
      common: [
        'Gingival hyperplasia (good oral hygiene reduces severity)',
        'Hirsutism, acne, and coarsening of facial features',
        'Dose-dependent cerebellar toxicity: nystagmus, ataxia, diplopia, dysarthria',
      ],
      redFlag: [
        'Stevens-Johnson Syndrome (SJS) / TEN (associated with HLA-B*1502 in Asian/Malaysian populations)',
        'Hypotension and cardiac arrhythmias / AV block during rapid IV infusion (propylene glycol vehicle)',
        'Purple Glove Syndrome (soft-tissue ischemia from IV extravasation)',
        'Fetal Hydantoin Syndrome (teratogenic — cleft palate, microcephaly, hypoplastic nails)',
        'Megaloblastic anemia (folate depletion) and osteomalacia (Vitamin D catabolism)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Combined OCPs / Corticosteroids / DOACs',
        severity: 'major',
        mechanism: 'Potent CYP450 induction accelerates clearance, causing treatment/contraceptive failure.',
        management: 'Use non-interacting alternatives (e.g., copper IUD) or monitor INR/clinical response closely.',
      },
      {
        interactingDrug: 'Amiodarone / Fluconazole / Metronidazole / Isoniazid',
        severity: 'major',
        mechanism: 'Inhibit CYP2C9, rapidly precipitating phenytoin toxicity due to zero-order kinetics.',
        management: 'Monitor phenytoin levels and cerebellar signs; reduce phenytoin dose if required.',
      },
      {
        interactingDrug: 'Sodium Valproate',
        severity: 'major',
        mechanism: 'Displaces phenytoin from albumin AND inhibits its metabolism → high free phenytoin toxicity.',
        management: 'Check free phenytoin levels rather than total levels alone.',
      },
    ],
    contraindications: [
      'Sinus bradycardia, sinoatrial block, 2nd/3rd-degree AV block, or Adams-Stokes syndrome (IV)',
      'Pregnancy (high teratogenic risk — avoid unless no safer option)',
      'History of phenytoin-induced SJS/TEN or HLA-B*1502 positivity (where screening available)',
    ],
    antidoteOrMonitoring:
      'TDM target total level 10–20 mg/L (40–80 µmol/L) — ALWAYS adjust for low albumin (Winter-Tozer correction) or measure free phenytoin. Continuous ECG and BP monitoring during IV loading; infuse via large vein in saline only.',
    examPearl:
      'High-yield exam quartet: (1) Zero-order saturation kinetics, (2) Potent CYP450 inducer, (3) 90% albumin-bound (correct total level in hypoalbuminemia), and (4) Never dilute in dextrose + infuse ≤50 mg/min on ECG monitor.',
    highYieldTags: ['Zero-order kinetics', 'CYP inducer', 'Gingival hyperplasia'],
  },
  {
    id: 'paracetamol',
    genericName: 'Paracetamol',
    brandExamples: ['Panadol', 'Acetaminophen'],
    class: 'Non-Opioid Analgesic & Antipyretic',
    systems: ['CNS'],
    summary:
      'First-line analgesic safe in pregnancy, asthma, and peptic ulcer; overdose causes CYP2E1 NAPQI hepatotoxicity.',
    moaPD:
      'Inhibits central prostaglandin synthesis (peroxidase site of COX enzymes in the CNS) and activates descending serotonergic pain pathways. Negligible peripheral anti-inflammatory or antiplatelet effect.',
    pk: {
      absorption: 'Rapid and complete oral absorption (peak 30–60 min); also available IV and PR.',
      distribution: 'Uniformly distributed throughout body fluids with low plasma protein binding.',
      metabolism:
        '~90% hepatic Phase II conjugation (glucuronidation/sulfation); ~5–10% oxidized via CYP2E1 to toxic NAPQI, normally detoxified by glutathione (GSH).',
      elimination: 'Renal excretion of conjugated metabolites (<5% unchanged).',
      cypNotes:
        'CYP2E1 converts paracetamol to toxic NAPQI — chronic alcohol and CYP inducers increase NAPQI risk.',
      halfLife: '1.5–2.5 hours (prolonged in overdose / liver failure)',
    },
    indications: [
      'Mild-to-moderate pain (first-line across pregnancy, asthma, elderly, and peptic ulcer disease)',
      'Pyrexia / fever reduction',
      'Baseline analgesia in osteoarthritis and multimodal postoperative pain',
    ],
    adrs: {
      common: [
        'Very well tolerated at therapeutic doses (max 4 g/day in healthy adults)',
        'Rare mild skin rash',
      ],
      redFlag: [
        'Acute centrilobular hepatic necrosis and fulminant liver failure (overdose >150 mg/kg or >4 g/day)',
        'Acute kidney injury (acute tubular necrosis in severe overdose)',
        'Severe cutaneous reactions (SJS/TEN — extremely rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Chronic Alcohol / Rifampicin / Phenytoin / Carbamazepine',
        severity: 'major',
        mechanism: 'Induces CYP2E1 (and depletes glutathione in chronic alcoholism), increasing toxic NAPQI.',
        management: 'Lower maximum daily dose (≤2–3 g/day) and use high-risk threshold in overdose.',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism: 'Regular high-dose paracetamol (>2 g/day for days) may inhibit vitamin K regeneration.',
        management: 'Monitor INR if high daily doses are taken regularly.',
      },
    ],
    contraindications: [
      'Severe active hepatocellular failure / decompensated liver disease (use reduced dose with caution)',
      'Hypersensitivity to paracetamol',
    ],
    antidoteOrMonitoring:
      'Antidote: IV N-acetylcysteine (NAC) — replenishes glutathione and directly binds NAPQI (most effective within 8 h of overdose). Plot 4-hour serum paracetamol level on the Rumack-Matthew nomogram; monitor ALT/AST, INR, creatinine, and lactate.',
    examPearl:
      'In overdose, Phase II conjugation saturates and glutathione runs out, leaving CYP2E1-derived NAPQI to destroy Zone 3 (centrilobular) hepatocytes. Check serum level at 4 hours post-ingestion and start IV NAC promptly.',
    highYieldTags: ['Safe in pregnancy/asthma', 'CYP2E1 → NAPQI', 'NAC antidote'],
  },

  // ─── CVS ─────────────────────────────────────────────────────────────────────
  {
    id: 'amlodipine',
    genericName: 'Amlodipine',
    brandExamples: ['Norvasc'],
    class: 'Dihydropyridine Calcium Channel Blocker (CCB)',
    systems: ['CVS'],
    summary:
      'First-line once-daily vasodilator for hypertension and angina; causes arteriolar ankle edema and caps simvastatin at 20 mg.',
    moaPD:
      'Selectively blocks L-type voltage-gated Ca2+ channels in vascular smooth muscle, reducing intracellular Ca2+ and producing peripheral arterial vasodilation (↓SVR, ↓BP) and coronary artery dilation with minimal direct cardiac depression.',
    pk: {
      absorption: 'Well absorbed orally (~64–90%) with slow onset (peak plasma concentration 6–12 h).',
      distribution: 'High volume of distribution and ~98% plasma protein binding.',
      metabolism: 'Extensive slow hepatic metabolism to inactive metabolites.',
      elimination: 'Renal excretion of inactive metabolites (~60%).',
      cypNotes:
        'Metabolized via CYP3A4; competes with simvastatin for CYP3A4 clearance.',
      halfLife: '30–50 hours (true once-daily dosing)',
    },
    indications: [
      'Essential hypertension (first-line in Malaysian CPG, especially elderly / isolated systolic HTN)',
      'Chronic stable angina pectoris',
      'Vasospastic (Prinzmetal) angina',
    ],
    adrs: {
      common: [
        'Dose-dependent peripheral ankle edema (pre-capillary arteriolar vasodilation)',
        'Flushing and headache',
        'Dizziness and mild reflex palpitations',
      ],
      redFlag: [
        'Severe refractory hypotension / vasodilatory shock (overdose)',
        'Gingival hyperplasia (less frequent than nifedipine/phenytoin)',
        'Worsening angina rarely in severe obstructive coronary disease',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Simvastatin',
        severity: 'major',
        mechanism: 'CYP3A4 competition elevates simvastatin levels, increasing rhabdomyolysis/myopathy risk.',
        management: 'Cap simvastatin at maximum 20 mg/day or switch to atorvastatin/rosuvastatin.',
      },
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Clarithromycin, Itraconazole, Ritonavir)',
        severity: 'moderate',
        mechanism: 'Inhibits amlodipine metabolism → excessive hypotension and edema.',
        management: 'Monitor BP closely and reduce amlodipine dose if symptomatic.',
      },
    ],
    contraindications: [
      'Cardiogenic shock or severe hypotension',
      'Severe aortic stenosis (fixed outflow obstruction)',
      'Unstable angina or acute MI within 1 month',
    ],
    antidoteOrMonitoring:
      'Monitor BP, HR, and ankle edema. Overdose management: IV fluids, IV calcium gluconate/chloride, vasopressors, and high-dose insulin-euglycemia therapy.',
    examPearl:
      'Amlodipine ankle edema is caused by selective pre-capillary arteriolar dilation — do NOT prescribe furosemide for it! Instead lower the dose or add an ACEi/ARB (which dilates post-capillary venules). Always remember simvastatin max 20 mg/day.',
    highYieldTags: ['First-line HTN', 'Ankle edema', 'Simvastatin ≤20 mg'],
  },
  {
    id: 'perindopril',
    genericName: 'Perindopril',
    brandExamples: ['Coversyl'],
    class: 'ACE Inhibitor',
    systems: ['CVS'],
    summary:
      'First-line HTN/HFrEF/diabetic CKD drug; causes bradykinin cough, hyperkalemia, Triple Whammy AKI, and fetal toxicity.',
    moaPD:
      'Prodrug converted to perindoprilat, which inhibits Angiotensin-Converting Enzyme (ACE): blocks Angiotensin I → II conversion (↓vasoconstriction, ↓aldosterone, efferent glomerular arteriole dilation) AND prevents bradykinin breakdown.',
    pk: {
      absorption: 'Rapid oral absorption; converted via hepatic esterases to active perindoprilat.',
      distribution: 'Low protein binding (~20% for perindoprilat); binds tissue and plasma ACE.',
      metabolism: 'Hepatic hydrolysis/glucuronidation (non-CYP450).',
      elimination: 'Predominantly renal elimination (dose-reduce in CKD).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: 'Effective terminal half-life ~17 hours (once-daily dosing)',
    },
    indications: [
      'Essential hypertension (first-line in DM, CKD, and HFrEF per Malaysian CPG)',
      'Heart failure with reduced ejection fraction (HFrEF — proven mortality reduction)',
      'Secondary prevention post-myocardial infarction',
      'Diabetic nephropathy (reduces intraglomerular pressure and proteinuria)',
    ],
    adrs: {
      common: [
        'Persistent dry tickly cough (bradykinin accumulation — switch to ARB)',
        'First-dose postural hypotension and dizziness',
        'Mild hyperkalemia and mild initial creatinine rise (<30% expected)',
      ],
      redFlag: [
        'Angioedema (bradykinin-mediated airway swelling — can occur at any time during therapy)',
        'Severe hyperkalemia (arrhythmias)',
        'Acute kidney injury (especially in bilateral renal artery stenosis or dehydration)',
        'Teratogenicity (fetal renal dysplasia, oligohydramnios, skull hypoplasia)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs + Diuretics ("Triple Whammy")',
        severity: 'major',
        mechanism:
          'NSAID constricts afferent arteriole while ACEi dilates efferent arteriole + diuretic depletes volume → severe GFR drop.',
        management: 'Avoid NSAIDs; counsel "sick-day rules" to hold during vomiting/diarrhea.',
      },
      {
        interactingDrug: 'Spironolactone / K+ Supplements / Trimethoprim',
        severity: 'major',
        mechanism: 'Additive aldosterone suppression / potassium retention → life-threatening hyperkalemia.',
        management: 'Monitor serum K+ closely and avoid unnecessary potassium supplements.',
      },
      {
        interactingDrug: 'Lithium',
        severity: 'major',
        mechanism: 'Reduces renal sodium/lithium excretion, causing lithium toxicity.',
        management: 'Monitor serum lithium levels closely or avoid combination.',
      },
    ],
    contraindications: [
      'Pregnancy (absolute contraindication — teratogenic across 2nd/3rd trimesters, avoid throughout)',
      'History of ACEi-induced or hereditary angioedema',
      'Bilateral renal artery stenosis (or stenosis in a solitary kidney)',
      'Severe hyperkalemia (>5.5 mmol/L)',
    ],
    antidoteOrMonitoring:
      'Check Renal Profile (creatinine, eGFR, K+) at baseline and 1–2 weeks after starting or up-titrating. Stop if creatinine rises >30% above baseline or K+ > 5.5 mmol/L.',
    examPearl:
      'Classic MBBS counter safety checks: (1) Always check pregnancy status in women of childbearing age, (2) Spot the "Triple Whammy" (ACEi + NSAID + Diuretic), and (3) Switch to an ARB (e.g., losartan) if dry cough develops — NOT if angioedema occurred without careful review.',
    highYieldTags: ['Triple Whammy', 'Bradykinin cough', 'Teratogenic'],
  },
  {
    id: 'atenolol',
    genericName: 'Atenolol',
    brandExamples: ['Tenormin'],
    class: 'Cardioselective (β1) Beta-Blocker',
    systems: ['CVS'],
    summary:
      'Hydrophilic β1-blocker for angina and AF rate control; avoid in asthma & with verapamil, masks hypoglycemia.',
    moaPD:
      'Competitively blocks cardiac β1-adrenoceptors (selectivity diminishes at higher doses), reducing SA node firing, AV conduction, myocardial contractility (↓O2 demand), and juxtaglomerular renin release.',
    pk: {
      absorption: 'Incomplete oral absorption (~50%).',
      distribution: 'Hydrophilic — minimal blood-brain barrier penetration (fewer CNS nightmares than propranolol).',
      metabolism: 'Minimal hepatic metabolism (<10%).',
      elimination: 'Excreted ~90% unchanged by the kidneys (adjust dose in CKD).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '6–7 hours (prolonged in renal impairment)',
    },
    indications: [
      'Chronic stable angina (symptom control by lowering HR and O2 demand)',
      'Rate control in atrial fibrillation and supraventricular arrhythmias',
      'Secondary prevention post-MI (note: bisoprolol/carvedilol/metoprolol succinate preferred in HFrEF)',
      'Hypertension (adjunctive; no longer first-line monotherapy without cardiac indication)',
    ],
    adrs: {
      common: [
        'Fatigue, lethargy, and reduced exercise tolerance',
        'Cold extremities (peripheral vasoconstriction)',
        'Sinus bradycardia and erectile dysfunction',
      ],
      redFlag: [
        'Severe bronchospasm in asthma/COPD (loss of β1 selectivity at higher doses)',
        'Symptomatic bradycardia, high-grade AV block, and decompensated heart failure',
        'Masks adrenergic warning signs of hypoglycemia (blunts tachycardia/tremor — sweating remains)',
        'Rebound angina or severe hypertension if stopped abruptly',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem (Non-DHP CCBs)',
        severity: 'major',
        mechanism: 'Additive suppression of SA/AV nodes and contractility → severe bradycardia, heart block, or asystole.',
        management: 'Avoid concurrent prescribing (especially IV verapamil with any beta-blocker).',
      },
      {
        interactingDrug: 'Insulin / Sulfonylureas',
        severity: 'moderate',
        mechanism: 'Masks palpitations/tremor of hypoglycemia and impairs β2-mediated glycogenolysis recovery.',
        management: 'Counsel diabetic patients to monitor CBG closely and watch for sweating.',
      },
      {
        interactingDrug: 'Digoxin / Amiodarone',
        severity: 'moderate',
        mechanism: 'Additive negative chronotropy and AV nodal slowing.',
        management: 'Monitor heart rate and ECG PR interval.',
      },
    ],
    contraindications: [
      'Asthma (strong/absolute contraindication due to risk of fatal bronchospasm)',
      '2nd- or 3rd-degree AV block and severe sinus bradycardia (<50 bpm)',
      'Cardiogenic shock or acutely decompensated heart failure',
      'Severe symptomatic peripheral arterial disease',
    ],
    antidoteOrMonitoring:
      'Overdose antidote: IV Atropine (bradycardia) + IV Glucagon (bypasses β-receptor via Gs-coupled glucagon receptor to raise intracellular cAMP) + high-dose insulin-euglycemia. Monitor HR, BP, ECG, and renal function.',
    examPearl:
      'Four classic exam traps: (1) Never give in asthma, (2) Never combine with verapamil (AV block/asystole), (3) Masks hypoglycemia tachycardia while sweating persists, and (4) Overdose antidote is IV Glucagon.',
    highYieldTags: ['Asthma CI', 'Avoid verapamil', 'Glucagon antidote'],
  },
  {
    id: 'warfarin',
    genericName: 'Warfarin',
    brandExamples: ['Coumadin', 'Marevan'],
    class: 'Vitamin K Antagonist (Anticoagulant)',
    systems: ['CVS'],
    summary:
      'Oral anticoagulant for mechanical valves and AF; narrow INR window with major CYP2C9 DDIs and PCC + Vitamin K reversal.',
    moaPD:
      'Inhibits VKORC1 (vitamin K epoxide reductase), blocking regeneration of active reduced vitamin K needed for γ-carboxylation of clotting factors II, VII, IX, X and anticoagulant proteins C and S.',
    pk: {
      absorption: 'Rapid, nearly complete oral bioavailability (>95%).',
      distribution: '~99% bound to plasma albumin; crosses placenta (teratogenic), negligible breast milk excretion.',
      metabolism:
        'Hepatic hydroxylation: potent S-warfarin (3–5× more active) via CYP2C9; R-warfarin via CYP1A2/CYP3A4.',
      elimination: 'Renal excretion of inactive metabolites.',
      cypNotes:
        'CYP2C9 substrate (highly sensitive to inhibitors like metronidazole/amiodarone and inducers like rifampicin/phenytoin).',
      halfLife: '36–40 hours (full anticoagulant effect takes 3–5 days)',
    },
    indications: [
      'Mechanical prosthetic heart valves (DOACs are contraindicated)',
      'Valvular atrial fibrillation (moderate-to-severe mitral stenosis)',
      'Non-valvular atrial fibrillation (stroke prevention when DOAC unsuitable)',
      'Treatment and secondary prophylaxis of DVT and pulmonary embolism (with initial heparin bridging)',
    ],
    adrs: {
      common: [
        'Easy bruising and minor gingival/nasal bleeding',
        'Mild reversible alopecia',
      ],
      redFlag: [
        'Life-threatening hemorrhage (intracranial hemorrhage, major GI bleed)',
        'Warfarin-induced skin necrosis (early Protein C depletion causing microvascular thrombosis)',
        'Fetal Warfarin Syndrome (nasal hypoplasia, stippled epiphyses in 1st trimester; fetal CNS bleed in 3rd)',
        'Purple toe syndrome (cholesterol microembolization)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Metronidazole / Amiodarone / Fluconazole / Cotrimoxazole',
        severity: 'major',
        mechanism: 'Potent CYP2C9 inhibition raises S-warfarin concentrations → dangerous INR spike.',
        management: 'Avoid if possible; otherwise reduce warfarin dose and recheck INR within 2–4 days.',
      },
      {
        interactingDrug: 'Rifampicin / Phenytoin / Carbamazepine',
        severity: 'major',
        mechanism: 'Potent CYP450 induction accelerates warfarin clearance → subtherapeutic INR & thrombosis.',
        management: 'Monitor INR frequently and adjust dose (and re-adjust when inducer stops!).',
      },
      {
        interactingDrug: 'NSAIDs / Aspirin',
        severity: 'major',
        mechanism: 'Additive antiplatelet effect and gastric mucosal injury → high upper GI bleed risk.',
        management: 'Avoid NSAIDs; add PPI if dual antithrombotic therapy is strictly indicated.',
      },
    ],
    contraindications: [
      'Pregnancy (teratogenic — switch to LMWH)',
      'Active major hemorrhage or recent intracranial bleeding/neurosurgery',
      'Severe uncontrolled hypertension or severe bleeding diathesis',
    ],
    antidoteOrMonitoring:
      'Monitor INR (typical target 2.0–3.0; mechanical mitral valve 2.5–3.5). Reversal: major/life-threatening bleed = 4-factor Prothrombin Complex Concentrate (PCC) + IV Vitamin K (phytomenadione); non-bleeding high INR = hold warfarin ± oral Vitamin K.',
    examPearl:
      'Mnemonic "1972" for inhibited factors (X, IX, VII, II) + Proteins C & S. Because Protein C falls fastest (t½ ~6 h), bridge acute VTE with LMWH for ≥5 days until INR ≥ 2.0 to prevent warfarin skin necrosis.',
    highYieldTags: ['CYP2C9 DDIs', 'INR monitoring', 'PCC + Vit K reversal'],
  },
  {
    id: 'gtn',
    genericName: 'Glyceryl Trinitrate (GTN)',
    brandExamples: ['Nitroglycerin', 'Nitrolingual'],
    class: 'Organic Nitrate (Vasodilator)',
    systems: ['CVS', 'Emergency'],
    isPrototype: true,
    summary:
      'Rapid NO-mediated venodilator for acute angina & pulmonary edema; lethal hypotension with PDE5 inhibitors (sildenafil).',
    moaPD:
      'Converted in vascular smooth muscle to Nitric Oxide (NO), activating soluble guanylyl cyclase → ↑cGMP → smooth muscle relaxation. Predominantly dilates veins (↓preload & myocardial O2 demand) and dilates epicardial coronary arteries.',
    pk: {
      absorption:
        'Extensive hepatic first-pass metabolism prevents oral use; rapid sublingual/spray absorption (onset 1–3 min).',
      distribution: 'Wide tissue distribution; short duration (SL 20–30 min).',
      metabolism: 'Rapid hepatic denitration via glutathione S-transferase to dinitrates/mononitrates.',
      elimination: 'Renal excretion of inactive water-soluble metabolites.',
      cypNotes: 'No major CYP450 interactions.',
      halfLife: '1–4 minutes (parent GTN)',
    },
    indications: [
      'Acute relief and situational prophylaxis of angina pectoris (SL tablet/spray)',
      'Acute coronary syndrome (ischemic chest pain relief)',
      'Acute cardiogenic pulmonary edema (IV infusion to reduce preload)',
      'Hypertensive emergencies with myocardial ischemia (IV infusion)',
    ],
    adrs: {
      common: [
        'Throbbing vascular headache (most common ADR)',
        'Facial flushing and dizziness',
        'Postural hypotension and reflex tachycardia',
      ],
      redFlag: [
        'Profound refractory hypotension and cardiovascular collapse (with PDE5 inhibitors or RV infarction)',
        'Nitrate tolerance with continuous 24-hour exposure (sulfhydryl depletion)',
        'Methemoglobinemia (rare, prolonged high-dose IV infusion)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil, Vardenafil)',
        severity: 'major',
        mechanism:
          'Nitrates increase cGMP synthesis while PDE5 inhibitors block cGMP breakdown → severe refractory hypotension.',
        management: 'ABSOLUTE contraindication within 24 h of sildenafil/vardenafil or 48 h of tadalafil.',
      },
      {
        interactingDrug: 'Antihypertensives / Alcohol',
        severity: 'moderate',
        mechanism: 'Additive peripheral vasodilation and orthostatic hypotension.',
        management: 'Counsel patient to sit down when taking SL GTN and monitor BP.',
      },
    ],
    contraindications: [
      'Concurrent PDE5 inhibitor use (sildenafil within 24 h; tadalafil within 48 h)',
      'Right ventricular (inferior) myocardial infarction (preload-dependent cardiac output!)',
      'Severe hypotension (SBP < 90 mmHg), hypertrophic obstructive cardiomyopathy (HOCM), or severe aortic stenosis',
      'Raised intracranial pressure',
    ],
    antidoteOrMonitoring:
      'Monitor BP, HR, and chest pain response. Counsel patient: sit down before taking SL GTN; call emergency if pain persists after 1–2 doses (5 min apart); store SL tablets in original dark glass bottle and discard 8 weeks after opening.',
    examPearl:
      'Two golden emergency contraindications: (1) Sildenafil/PDE5 inhibitors (catastrophic cGMP-mediated hypotension), and (2) Inferior STEMI with right ventricular involvement (preload-dependent — GTN drops BP precipitously). Build an 8–12 h nitrate-free interval for patches/long-acting nitrates to prevent tolerance.',
    highYieldTags: ['NO → ↑cGMP', 'Sildenafil CI', 'RV MI CI'],
  },
  {
    id: 'aspirin',
    genericName: 'Aspirin',
    brandExamples: ['Cardiprin', 'Acetylsalicylic Acid (ASA)'],
    class: 'Irreversible COX-1 Inhibitor (Antiplatelet / NSAID)',
    systems: ['CVS', 'CNS'],
    isPrototype: true,
    summary:
      'Irreversible antiplatelet for ACS & stroke prevention; avoid in children <16 years (Reye syndrome) and aspirin-induced asthma.',
    moaPD:
      'Irreversibly acetylates serine residue of COX-1 (and COX-2), blocking thromboxane A2 (TXA2) synthesis and platelet aggregation for the platelet’s entire 7–10 day lifespan. Higher doses yield analgesic/anti-inflammatory effects.',
    pk: {
      absorption: 'Rapid absorption from stomach and upper small intestine (chewed 300 mg acts within 15–30 min).',
      distribution: 'Wide distribution; crosses placenta and enters breast milk.',
      metabolism:
        'Rapidly hydrolyzed by esterases to salicylate; hepatic glycine/glucuronide conjugation saturates in overdose (zero-order kinetics).',
      elimination:
        'Renal excretion — highly pH-dependent (alkalinizing urine markedly accelerates salicylate clearance).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: 'Aspirin 15–20 min; Salicylate 2–3 h (up to 15–30 h in overdose)',
    },
    indications: [
      'Acute coronary syndrome (300 mg chewed stat + lifelong 75–150 mg daily)',
      'Secondary prevention of MI, ischemic stroke, TIA, and peripheral arterial disease',
      'Acute ischemic stroke (after intracranial hemorrhage excluded on CT)',
      'Kawasaki disease (high-dose pediatric exception)',
    ],
    adrs: {
      common: [
        'Dyspepsia and gastric mucosal irritation',
        'Easy bruising and prolonged minor bleeding',
      ],
      redFlag: [
        'Peptic ulceration and upper GI hemorrhage',
        'Aspirin-exacerbated respiratory disease / severe bronchospasm (Samter triad: asthma + nasal polyps)',
        'Reye syndrome in children < 16 years (acute encephalopathy + fatty liver degeneration)',
        'Salicylate toxicity: tinnitus, hyperventilation → early respiratory alkalosis + high anion gap metabolic acidosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / DOACs / Clopidogrel / SSRIs',
        severity: 'major',
        mechanism: 'Additive impairment of hemostasis and mucosal bleeding risk.',
        management: 'Co-prescribe PPI gastroprotection when dual therapy is required; monitor Hb/bleeding.',
      },
      {
        interactingDrug: 'Ibuprofen / Other NSAIDs',
        severity: 'moderate',
        mechanism: 'Competes for platelet COX-1 binding site (blunting cardioprotection) and doubles GI ulcer risk.',
        management: 'Avoid concurrent chronic NSAIDs; add PPI if unavoidable.',
      },
      {
        interactingDrug: 'Methotrexate',
        severity: 'major',
        mechanism: 'High-dose aspirin displaces methotrexate and reduces renal tubular secretion.',
        management: 'Avoid high-dose aspirin with methotrexate; monitor FBC and renal function.',
      },
    ],
    contraindications: [
      'Children and adolescents < 16 years (Reye syndrome risk — sole classic exception is Kawasaki disease)',
      'Active peptic ulceration or GI bleeding',
      'History of aspirin/NSAID-induced asthma or angioedema',
      'Severe bleeding disorders (hemophilia) or high-dose use in 3rd trimester pregnancy',
    ],
    antidoteOrMonitoring:
      'Salicylate overdose: early activated charcoal, IV Sodium Bicarbonate for urinary alkalinization (ion trapping enhances renal excretion and limits CNS entry), correct K+, and hemodialysis in severe toxicity.',
    examPearl:
      'Irreversible COX-1 blockade lasts 7–10 days because anucleate platelets cannot synthesize new enzyme. Overdose presents with tinnitus + mixed respiratory alkalosis and high anion gap metabolic acidosis — treat with IV sodium bicarbonate.',
    highYieldTags: ['Irreversible COX-1', 'Reye syndrome <16y', 'ACS 300 mg stat'],
  },

  // ─── RESPI ───────────────────────────────────────────────────────────────────
  {
    id: 'salbutamol',
    genericName: 'Salbutamol',
    brandExamples: ['Ventolin', 'Albuterol'],
    class: 'Short-Acting β2-Agonist (SABA)',
    systems: ['Respi', 'CVS', 'Emergency'],
    isPrototype: true,
    summary:
      'Fast-acting bronchodilator for acute asthma/COPD and emergency hyperkalemia; watch for tremor, tachycardia, and hypokalemia.',
    moaPD:
      'Selective agonist at Gs-coupled β2-adrenoceptors on bronchial smooth muscle → activates adenylyl cyclase → ↑cAMP → smooth muscle relaxation and bronchodilation. Also stimulates Na+/K+-ATPase to shift K+ intracellularly.',
    pk: {
      absorption:
        'Rapid local airway onset via MDI/nebulizer (5 min, duration 4–6 h); swallowed portion absorbed orally.',
      distribution: 'Local pulmonary deposition with minimal systemic exposure at standard inhaled doses.',
      metabolism: 'Hepatic sulfate conjugation (no CYP450) of swallowed/systemic fraction.',
      elimination: 'Renal excretion (~70% as unchanged drug and sulfate conjugate).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '3–6 hours',
    },
    indications: [
      'Acute relief of bronchospasm in asthma and COPD',
      'Acute severe asthma exacerbation (repeated nebulization or MDI with spacer)',
      'Emergency management of severe hyperkalemia (nebulized salbutamol shifts K+ into cells)',
      'Exercise-induced bronchospasm prophylaxis',
    ],
    adrs: {
      common: [
        'Fine skeletal muscle tremor (direct β2 stimulation)',
        'Sinus tachycardia and palpitations',
        'Mild headache and restlessness',
      ],
      redFlag: [
        'Hypokalemia (especially with repeated nebulization + corticosteroids/theophylline → arrhythmias)',
        'Tachyarrhythmias and myocardial ischemia in cardiac patients',
        'Type B lactic acidosis (high-dose continuous nebulization)',
        'Paradoxical bronchospasm (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-Selective Beta-Blockers (Propranolol, Timolol)',
        severity: 'major',
        mechanism: 'Direct pharmacodynamic blockade of β2-receptors antagonizes bronchodilation.',
        management: 'Avoid non-selective beta-blockers in asthma/COPD patients.',
      },
      {
        interactingDrug: 'Systemic Corticosteroids / Loop Diuretics / Theophylline',
        severity: 'moderate',
        mechanism: 'Additive potassium depletion / intracellular shift → significant hypokalemia.',
        management: 'Monitor serum K+ closely during acute severe asthma exacerbations.',
      },
    ],
    contraindications: [
      'Hypersensitivity to salbutamol',
      'Use with caution in uncontrolled tachyarrhythmias, thyrotoxicosis, or severe hypokalemia',
    ],
    antidoteOrMonitoring:
      'Monitor PEFR, SpO2, respiratory rate, heart rate, and serum potassium during repeated nebulization in acute severe asthma.',
    examPearl:
      'GINA guidelines no longer recommend SABA-only therapy in asthma (overuse ≥3 canisters/year predicts severe exacerbations). Remember the dual exam angle of β2-driven K+ shift: hypokalemia is both an ADR in asthma and a therapy in hyperkalemia!',
    highYieldTags: ['Bronchodilator', 'Hypokalemia ADR', 'Hyperkalemia emergency'],
  },
  {
    id: 'budesonide',
    genericName: 'Budesonide',
    brandExamples: ['Pulmicort', 'Symbicort (with formoterol)'],
    class: 'Inhaled & High First-Pass GI Corticosteroid',
    systems: ['Respi', 'GIT'],
    summary:
      'First-line anti-inflammatory asthma controller; counsel mouth-rinsing for thrush and watch CYP3A4 inhibitors.',
    moaPD:
      'Diffuses into airway cells and binds intracellular glucocorticoid receptors, downregulating pro-inflammatory cytokines (IL-4, IL-5, IL-13, TNF-α), reducing eosinophilic airway inflammation and edema, and upregulating β2-receptor expression.',
    pk: {
      absorption: 'High local lung deposition; swallowed fraction has low systemic bioavailability (~10%).',
      distribution: 'High airway tissue affinity; ~85–90% plasma protein bound.',
      metabolism:
        'Extensive (~90%) hepatic first-pass metabolism into minimally active metabolites (limits systemic toxicity).',
      elimination: 'Excreted as metabolites in urine (~60%) and feces.',
      cypNotes:
        'CYP3A4 substrate — strong inhibitors (ritonavir, itraconazole) block first-pass clearance → systemic Cushing syndrome.',
      halfLife: '2–3.6 hours',
    },
    indications: [
      'First-line maintenance controller therapy in persistent asthma (or ICS-formoterol MART per GINA)',
      'COPD with frequent exacerbations and elevated blood eosinophils (combined with LABA)',
      'Moderate-to-severe pediatric croup (nebulized budesonide)',
      'IBD flare induction (oral high first-pass hepatic metabolism → fewer systemic steroid ADRs than Prednisolone)',
    ],
    adrs: {
      common: [
        'Oropharyngeal candidiasis (oral thrush)',
        'Dysphonia / hoarse voice (local laryngeal myopathy)',
        'Mild throat irritation or cough',
      ],
      redFlag: [
        'HPA-axis suppression and adrenal insufficiency (high prolonged doses or CYP3A4 DDI)',
        'Mild slowing of linear growth velocity in children (use lowest effective dose)',
        'Increased pneumonia risk (in COPD patients), osteoporosis, and cataracts on chronic high doses',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Ritonavir, Ketoconazole, Itraconazole, Clarithromycin)',
        severity: 'major',
        mechanism: 'Blocks extensive CYP3A4 first-pass metabolism, causing high systemic steroid levels.',
        management: 'Avoid strong CYP3A4 inhibitors (especially ritonavir) or switch to beclometasone.',
      },
    ],
    contraindications: [
      'NOT for immediate relief of acute bronchospasm (anti-inflammatory onset takes days to weeks)',
      'Hypersensitivity; use cautiously in active untreated pulmonary tuberculosis',
    ],
    antidoteOrMonitoring:
      'Review inhaler technique and spacer use at every visit; inspect oropharynx for candidiasis; monitor pediatric growth charts and asthma control score.',
    examPearl:
      'Mandatory OSCE counseling point: rinse mouth with water and spit out immediately after every inhalation (and use a spacer with MDI) to prevent oral thrush and hoarseness. Never substitute an ICS alone for acute rescue bronchodilation.',
    highYieldTags: ['Asthma controller', 'Rinse & spit (thrush)', 'CYP3A4 substrate'],
  },

  // ─── GIT ─────────────────────────────────────────────────────────────────────
  {
    id: 'omeprazole',
    genericName: 'Omeprazole',
    brandExamples: ['Losec', 'Prilosec'],
    class: 'Proton Pump Inhibitor (PPI)',
    systems: ['GIT'],
    isPrototype: true,
    summary:
      'Irreversible H+/K+-ATPase inhibitor taken pre-meal; inhibits CYP2C19 (blunts clopidogrel) and risks C. diff/hypomagnesemia.',
    moaPD:
      'Acid-activated prodrug concentrated in parietal cell canaliculi that irreversibly covalently binds the H+/K+-ATPase proton pump, blocking the final common pathway of basal and meal-stimulated gastric acid secretion for 24–72 h.',
    pk: {
      absorption:
        'Enteric-coated to survive gastric acid; best taken 30–60 min BEFORE meals when proton pumps are active.',
      distribution: '~95% plasma protein bound; selectively accumulates in acidic parietal canaliculi.',
      metabolism: 'Extensive hepatic metabolism via CYP2C19 (genetic polymorphism common in Asians) and CYP3A4.',
      elimination: 'Renal excretion of inactive metabolites (~80%).',
      cypNotes:
        'Potent CYP2C19 inhibitor — blocks bioactivation of clopidogrel and slows clearance of diazepam/phenytoin/warfarin.',
      halfLife: '0.5–1 hour (acid suppression persists 24–72 h due to irreversible pump binding)',
    },
    indications: [
      'Peptic ulcer disease (gastric & duodenal ulcers)',
      'Gastroesophageal reflux disease (GERD) and erosive esophagitis',
      'Helicobacter pylori eradication (combined with two antibiotics)',
      'Acute non-variceal upper GI bleeding (IV bolus + infusion post-endoscopy)',
      'NSAID-induced ulcer prophylaxis in high-risk patients',
    ],
    adrs: {
      common: [
        'Headache and mild dizziness',
        'Abdominal discomfort, nausea, diarrhea, or flatulence',
      ],
      redFlag: [
        'Clostridioides difficile infection and community-acquired pneumonia (loss of gastric acid barrier)',
        'Severe hypomagnesemia (arrhythmias, tetany, seizures on long-term therapy)',
        'Vitamin B12 and iron malabsorption, osteoporosis / hip fractures (chronic use)',
        'Acute interstitial nephritis (AIN)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Clopidogrel',
        severity: 'major',
        mechanism: 'Inhibits CYP2C19 required to convert clopidogrel prodrug into its active antiplatelet metabolite.',
        management: 'Avoid omeprazole/esomeprazole with clopidogrel — switch to Pantoprazole.',
      },
      {
        interactingDrug: 'Warfarin / Phenytoin / Diazepam',
        severity: 'moderate',
        mechanism: 'CYP2C19 inhibition reduces hepatic clearance of co-prescribed drugs.',
        management: 'Monitor INR or drug levels when initiating/stopping omeprazole.',
      },
      {
        interactingDrug: 'Methotrexate (high-dose)',
        severity: 'major',
        mechanism: 'Reduces renal tubular elimination of methotrexate.',
        management: 'Temporarily withhold PPI during high-dose methotrexate infusions.',
      },
    ],
    contraindications: [
      'Hypersensitivity to benzimidazole PPIs',
      'Never prescribe long-term empirically without excluding gastric cancer alarm features (dysphagia, weight loss, GI bleed, anemia)',
    ],
    antidoteOrMonitoring:
      'Review ongoing indication periodically to de-prescribe unnecessary chronic PPIs; check serum Mg2+, Vitamin B12, and renal function if on long-term therapy.',
    examPearl:
      'Classic pharmacy counter trap: patient on Clopidogrel post-PCI asks for gastroprotection — do NOT choose omeprazole (CYP2C19 inhibition blunts clopidogrel); pick Pantoprazole instead! Always take 30–60 min before breakfast.',
    highYieldTags: ['CYP2C19 / Clopidogrel DDI', 'Pre-meal dosing', 'Hypomagnesemia & C. diff'],
  },
  {
    id: 'ondansetron',
    genericName: 'Ondansetron',
    brandExamples: ['Zofran'],
    class: 'Selective 5-HT3 Receptor Antagonist',
    systems: ['GIT'],
    isPrototype: true,
    summary:
      'Potent antiemetic without extrapyramidal side effects; main exam red flags are QT prolongation and constipation.',
    moaPD:
      'Competitively antagonizes serotonin (5-HT3) receptors both peripherally on vagal nerve terminals in the GI mucosa and centrally in the chemoreceptor trigger zone (CTZ / area postrema).',
    pk: {
      absorption: 'Well absorbed orally (~60% bioavailability due to first-pass); also IV/IM and ODT.',
      distribution: 'Widely distributed; ~70–76% protein bound.',
      metabolism: 'Extensive hepatic hydroxylation followed by glucuronide/sulfate conjugation.',
      elimination: 'Renal excretion of metabolites (<5% unchanged).',
      cypNotes: 'Substrate of CYP3A4, CYP1A2, and CYP2D6 (no significant CYP inhibition or induction).',
      halfLife: '3–6 hours (prolonged in severe hepatic impairment — max 8 mg/day)',
    },
    indications: [
      'Chemotherapy- and radiotherapy-induced nausea and vomiting (CINV / RINV)',
      'Postoperative nausea and vomiting (PONV)',
      'Refractory acute vomiting / gastroenteritis in emergency settings',
    ],
    adrs: {
      common: [
        'Constipation (slowed colonic transit)',
        'Headache and flushing',
        'Transient mild elevation in hepatic transaminases',
      ],
      redFlag: [
        'Dose-dependent QT interval prolongation and Torsades de Pointes (especially IV doses ≥16 mg)',
        'Serotonin Syndrome (when combined with SSRIs/SNRIs/tramadol)',
        'Possible small increase in cleft palate risk if used in 1st trimester pregnancy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Amiodarone / Azithromycin / Haloperidol / Erythromycin',
        severity: 'major',
        mechanism: 'Additive prolongation of cardiac QTc interval → Torsades de Pointes.',
        management: 'Check baseline ECG and correct K+/Mg2+; avoid combining multiple QT-prolonging drugs.',
      },
      {
        interactingDrug: 'SSRIs / SNRIs / Tramadol / Linezolid',
        severity: 'moderate',
        mechanism: 'Excess serotonergic activity risking Serotonin Syndrome (and reduced tramadol efficacy).',
        management: 'Monitor for agitation, clonus, hyperreflexia, diaphoresis, and fever.',
      },
      {
        interactingDrug: 'Apomorphine',
        severity: 'major',
        mechanism: 'Causes profound hypotension and loss of consciousness.',
        management: 'Contraindicated together.',
      },
    ],
    contraindications: [
      'Congenital long QT syndrome',
      'Concurrent apomorphine therapy',
      'Avoid in 1st trimester pregnancy unless benefits outweigh small cleft-palate risk',
    ],
    antidoteOrMonitoring:
      'Check baseline ECG (QTc) and electrolytes (K+, Mg2+) in patients with cardiac disease or repeat IV dosing; cap dose at 8 mg/day in severe hepatic failure.',
    examPearl:
      'Unlike metoclopramide or prochlorperazine, ondansetron has ZERO dopamine (D2) antagonism — so it does NOT cause acute dystonia/extrapyramidal symptoms (EPS) and is safe in Parkinson disease. Remember its signature risks: constipation, headache, and QTc prolongation.',
    highYieldTags: ['5-HT3 antagonist', 'No EPS (Parkinson-safe)', 'QT prolongation'],
  },

  // ─── ENDOCRINE ───────────────────────────────────────────────────────────────
  {
    id: 'metformin',
    genericName: 'Metformin',
    brandExamples: ['Glucophage'],
    class: 'Biguanide (Oral Antidiabetic)',
    systems: ['Endocrine'],
    summary:
      'First-line T2DM agent (no hypoglycemia, weight-neutral); hold in eGFR <30, sepsis, or IV contrast to avoid MALA.',
    moaPD:
      'Activates hepatic AMP-activated protein kinase (AMPK), suppressing hepatic gluconeogenesis (primary mechanism), enhancing peripheral insulin-mediated glucose uptake (GLUT4), and slightly decreasing intestinal glucose absorption. Does not stimulate insulin secretion.',
    pk: {
      absorption: 'Incomplete oral absorption (~50–60%); take with/after meals to minimize GI upset.',
      distribution: 'Negligible plasma protein binding; concentrates in intestinal wall and liver.',
      metabolism: 'NOT metabolized in the liver.',
      elimination: 'Excreted 100% unchanged by the kidneys via glomerular filtration and active OCT2/MATE secretion.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '4–8 hours (markedly prolonged in renal impairment)',
    },
    indications: [
      'First-line therapy for Type 2 Diabetes Mellitus (Malaysian CPG — cardiovascular mortality benefit)',
      'Gestational diabetes mellitus (oral alternative/adjunct to insulin)',
      'Polycystic ovary syndrome (PCOS — improves insulin resistance and ovulation)',
    ],
    adrs: {
      common: [
        'GI upset: diarrhea, nausea, bloating, metallic taste (mitigated by slow titration, taking with food, or XR)',
        'Vitamin B12 deficiency on long-term therapy (can mimic diabetic neuropathy)',
      ],
      redFlag: [
        'Metformin-Associated Lactic Acidosis (MALA) — rare but fatal high anion gap metabolic acidosis in AKI, sepsis, or hypoxia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'IV Iodinated Contrast Media',
        severity: 'major',
        mechanism: 'Contrast-induced AKI causes metformin accumulation and lactic acidosis.',
        management: 'Hold metformin on day of contrast (especially if eGFR < 60); restart only after 48 h stable RP.',
      },
      {
        interactingDrug: 'Excessive Alcohol',
        severity: 'major',
        mechanism: 'Inhibits hepatic lactate clearance, potentiating lactic acidosis.',
        management: 'Advise against binge/chronic heavy alcohol intake.',
      },
      {
        interactingDrug: 'Cimetidine / Dolutegravir / Trimethoprim',
        severity: 'moderate',
        mechanism: 'Inhibit renal OCT2/MATE tubular transporters, raising metformin exposure.',
        management: 'Monitor renal function and consider metformin dose limit.',
      },
    ],
    contraindications: [
      'Severe renal impairment: eGFR < 30 mL/min/1.73 m² (reduce dose if eGFR 30–45)',
      'Acute tissue hypoxia or hypoperfusion (sepsis, cardiogenic shock, acute decompensated HF, respiratory failure)',
      'Diabetic ketoacidosis (DKA) or severe hepatic failure',
    ],
    antidoteOrMonitoring:
      'Check baseline and periodic Renal Profile (eGFR), HbA1c, and Vitamin B12 levels on chronic use. Teach "sick-day rules" (hold during acute dehydration, sepsis, or before IV contrast). Severe MALA requires supportive ICU care and hemodialysis.',
    examPearl:
      'Never causes hypoglycemia alone and is weight-neutral! Exam triad to remember: (1) Contraindicated if eGFR < 30, (2) Hold for IV contrast/acute illness to prevent MALA, and (3) Check Vitamin B12 in long-term metformin users with neuropathy/macrocytosis.',
    highYieldTags: ['First-line T2DM', 'MALA / eGFR <30 CI', 'B12 deficiency'],
  },
  {
    id: 'insulin',
    genericName: 'Insulin (Actrapid/Novorapid)',
    brandExamples: ['Actrapid (Regular Human)', 'NovoRapid (Insulin Aspart)'],
    class: 'Short-Acting / Rapid-Acting Prandial Insulin',
    systems: ['Endocrine', 'Emergency'],
    summary:
      'Actrapid (30 min pre-meal; IV for DKA/hyperkalemia) vs NovoRapid (right before meals); watch hypoglycemia and K+ <3.3 in DKA.',
    moaPD:
      'Binds transmembrane tyrosine kinase insulin receptors, promoting GLUT4 translocation for cellular glucose uptake, stimulating glycogenesis/lipogenesis, suppressing ketogenesis/gluconeogenesis, and activating Na+/K+-ATPase to shift K+ into cells.',
    pk: {
      absorption:
        'SC injection (abdomen fastest). Actrapid onset 30 min, peak 2–4 h, duration 6–8 h; NovoRapid onset 10–20 min, peak 1–3 h, duration 3–5 h. Only Actrapid is standard for IV infusion.',
      distribution: 'Distributes rapidly in ECF; minimal plasma protein binding.',
      metabolism: 'Degraded by insulinase primarily in liver (~50%), kidneys (~30%), and muscle.',
      elimination: 'Renal clearance is substantial — CKD reduces insulin degradation and raises hypoglycemia risk.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'IV plasma t½ ~5–6 minutes (biological effect lasts hours after SC depot)',
    },
    indications: [
      'Type 1 Diabetes Mellitus (prandial bolus in basal-bolus regimen)',
      'Type 2 Diabetes Mellitus (inadequate oral control, acute illness, perioperative, pregnancy)',
      'Diabetic Ketoacidosis (DKA) & Hyperosmolar Hyperglycemic State (HHS) — IV Actrapid infusion',
      'Emergency severe hyperkalemia — IV Actrapid (10 units) with IV Dextrose 50% (50 mL)',
    ],
    adrs: {
      common: [
        'Hypoglycemia (sweating, tremor, hunger, palpitations, confusion)',
        'Weight gain (anabolic effect)',
        'Injection-site lipohypertrophy (erratic absorption — rotate injection sites!)',
      ],
      redFlag: [
        'Severe neuroglycopenia (seizures, coma, irreversible brain injury)',
        'Severe hypokalemia during IV DKA infusion (fatal ventricular arrhythmias)',
        'Cerebral edema in pediatric DKA (overly rapid osmolar/glucose drop)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Beta-Blockers (Atenolol, Propranolol)',
        severity: 'major',
        mechanism: 'Masks adrenergic warning signs of hypoglycemia (tachycardia/tremor) and blunts recovery.',
        management: 'Counsel patient to check CBG frequently; sweating remains an intact warning sign.',
      },
      {
        interactingDrug: 'Systemic Corticosteroids / Thiazide Diuretics',
        severity: 'moderate',
        mechanism: 'Induces insulin resistance and hepatic gluconeogenesis → hyperglycemia.',
        management: 'Monitor CBG closely and anticipate temporary insulin dose escalation.',
      },
      {
        interactingDrug: 'Alcohol',
        severity: 'major',
        mechanism: 'Inhibits hepatic gluconeogenesis, causing severe delayed hypoglycemia.',
        management: 'Counsel never to drink alcohol on an empty stomach.',
      },
    ],
    contraindications: [
      'Active hypoglycemia',
      'In DKA: DO NOT initiate IV insulin if serum K+ < 3.3 mmol/L (aggressively replace potassium first!)',
    ],
    antidoteOrMonitoring:
      'Hypoglycemia rescue: oral fast-acting glucose (15–20 g) if conscious; IV Dextrose (D50%/D10%) or IM Glucagon 1 mg if unconscious. Monitor CBG, HbA1c, ketones, and serum K+ during IV infusions.',
    examPearl:
      'Hospital Malaysia staple: Actrapid is injected 30 min before meals and used IV for DKA & hyperkalemia; NovoRapid (aspart) is injected immediately before meals with lower late post-prandial hypoglycemia risk. In DKA, ALWAYS check K+ first — hold insulin if K+ < 3.3 mmol/L!',
    highYieldTags: ['Actrapid vs NovoRapid', 'DKA K+ <3.3 rule', 'Lipohypertrophy'],
  },
  {
    id: 'carbimazole',
    genericName: 'Carbimazole',
    brandExamples: ['Neo-Mercazole'],
    class: 'Thionamide Antithyroid Prodrug',
    systems: ['Endocrine'],
    summary:
      'First-line Graves’ therapy (non-pregnant); counsel urgently on agranulocytosis (sore throat/fever) and use PTU in 1st trimester.',
    moaPD:
      'Prodrug rapidly converted to active methimazole, which inhibits thyroid peroxidase (TPO), blocking iodide oxidation, organification onto thyroglobulin, and coupling of MIT/DIT into T3/T4. Does not block release of pre-formed hormone (effect takes 2–4 weeks).',
    pk: {
      absorption: 'Rapid and complete oral absorption; rapidly converted to methimazole in blood.',
      distribution: 'Actively concentrated in thyroid follicular tissue; crosses placenta.',
      metabolism: 'Hepatic metabolism to inactive metabolites.',
      elimination: 'Renal excretion of metabolites.',
      cypNotes: 'No direct CYP450 inhibition, but restoring euthyroidism alters clearance of warfarin/digoxin.',
      halfLife: 'Plasma t½ 4–6 hours (intrathyroidal action ~24 h allows once-daily dosing)',
    },
    indications: [
      'Hyperthyroidism / Graves’ disease (first-line in non-pregnant adults & 2nd/3rd trimester)',
      'Pre-operative or pre-radioactive iodine euthyroid preparation in toxic multinodular goiter',
    ],
    adrs: {
      common: [
        'Pruritic maculopapular rash and urticaria',
        'Arthralgia and mild GI upset',
        'Mild reversible hair thinning',
      ],
      redFlag: [
        'Agranulocytosis (neutrophils < 0.5 × 10⁹/L — presents with sore throat, fever, mouth ulcers: EMERGENCY!)',
        'Aplastic anemia / pancytopenia',
        'Cholestatic hepatitis (less hepatotoxic than PTU)',
        'Teratogenicity in 1st trimester (aplasia cutis congenita, choanal/esophageal atresia)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin',
        severity: 'moderate',
        mechanism:
          'Hyperthyroidism accelerates clotting factor breakdown; becoming euthyroid reduces warfarin effect (↓INR).',
        management: 'Monitor INR closely as thyroid status normalizes and adjust warfarin dose.',
      },
      {
        interactingDrug: 'Beta-Blockers / Digoxin / Theophylline',
        severity: 'moderate',
        mechanism: 'Drug clearance slows as hyperthyroidism resolves, raising plasma levels.',
        management: 'Monitor HR/clinical effect and consider dose reduction when euthyroid.',
      },
    ],
    contraindications: [
      '1st trimester of pregnancy (use Propylthiouracil [PTU] in 1st trimester, then switch to carbimazole in 2nd/3rd)',
      'History of thionamide-induced agranulocytosis or severe bone marrow suppression',
      'Severe hepatic failure or severe tracheal obstruction (large retrosternal goiter)',
    ],
    antidoteOrMonitoring:
      'Baseline FBC and LFTs; serial TFTs (fT4, TSH) every 4–6 weeks initially. MANDATORY patient counseling: stop carbimazole immediately and get an URGENT FBC if fever, sore throat, or mouth ulcers occur.',
    examPearl:
      'Two guaranteed MBBS/OSCE points: (1) Agranulocytosis counseling ("stop and check FBC urgently for sore throat/fever/mouth ulcers"), and (2) Pregnancy rule: PTU in 1st trimester (avoids carbimazole aplasia cutis) → switch to Carbimazole in 2nd/3rd trimester (avoids PTU fulminant liver failure).',
    highYieldTags: ['Agranulocytosis warning', 'PTU in 1st trimester', 'TPO inhibitor'],
  },

  // ─── EMERGENCY ───────────────────────────────────────────────────────────────
  {
    id: 'adrenaline',
    genericName: 'Adrenaline',
    brandExamples: ['Epinephrine', 'EpiPen'],
    class: 'Non-Selective α & β Adrenergic Agonist',
    systems: ['Emergency', 'CVS', 'Respi'],
    isPrototype: true,
    summary:
      'Life-saving drug for anaphylaxis (IM 0.5 mg 1:1,000) & cardiac arrest (IV 1 mg 1:10,000); never confuse the dilutions!',
    moaPD:
      'Endogenous catecholamine acting on α1 (vasoconstriction → ↑BP, ↓mucosal edema), β1 (↑HR, ↑contractility), and β2 (bronchodilation, inhibits mast cell histamine release) receptors in a dose-dependent manner.',
    pk: {
      absorption:
        'Destroyed orally by GI/hepatic MAO & COMT. Rapid reliable IM uptake in anterolateral thigh (anaphylaxis); instant IV onset.',
      distribution: 'Rapid systemic distribution; does not significantly cross blood-brain barrier.',
      metabolism: 'Rapidly inactivated in liver and nerve endings by COMT and MAO.',
      elimination: 'Renal excretion as inactive vanillylmandelic acid (VMA) and metanephrines.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~2 minutes (requires repeat dosing or continuous infusion)',
    },
    indications: [
      'Anaphylaxis (FIRST-LINE: 0.5 mg IM of 1:1,000 into anterolateral thigh, repeat q5 min)',
      'Cardiac arrest / ACLS (1 mg IV of 1:10,000 every 3–5 minutes)',
      'Refractory septic or cardiogenic shock (continuous IV infusion)',
      'Severe pediatric croup with stridor at rest (nebulized adrenaline)',
    ],
    adrs: {
      common: [
        'Palpitations, sinus tachycardia, and tremor',
        'Anxiety, pallor, and headache',
        'Transient hyperglycemia and hypokalemia',
      ],
      redFlag: [
        'Ventricular arrhythmias (VT/VF) and acute myocardial ischemia',
        'Hypertensive crisis and intracranial hemorrhage (classic error: giving 1:1,000 IV bolus!)',
        'Local tissue necrosis / digital ischemia (IV extravasation or end-artery local anesthetic mix)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-Selective Beta-Blockers (Propranolol)',
        severity: 'major',
        mechanism:
          'β2 blockade leaves unopposed α1 vasoconstriction → severe hypertension/reflex bradycardia & adrenaline-resistant anaphylaxis.',
        management: 'In refractory anaphylaxis on beta-blockers, administer IV Glucagon.',
      },
      {
        interactingDrug: 'Tricyclic Antidepressants (TCAs) / MAOIs',
        severity: 'major',
        mechanism: 'Blocks catecholamine reuptake/breakdown, markedly potentiating hypertension and arrhythmias.',
        management: 'Use cautious lower IV infusion doses with continuous ECG/BP monitoring.',
      },
    ],
    contraindications: [
      'NO absolute contraindication in life-threatening anaphylaxis or cardiac arrest',
      'Avoid adrenaline-containing local anesthetics in end-arteries (digits, nose, ears, penis) — ischemia risk',
    ],
    antidoteOrMonitoring:
      'Continuous ECG, BP, and SpO2 monitoring during IV use. Treat IV extravasation ischemia with local phentolamine infiltration. Use IV Glucagon for refractory anaphylaxis in beta-blocked patients.',
    examPearl:
      'Life-or-death dilution rule: Anaphylaxis = IM 0.5 mg (0.5 mL of 1:1,000) in the anterolateral thigh; Cardiac Arrest = IV 1 mg (10 mL of 1:10,000). Never inject 1:1,000 undiluted IV!',
    highYieldTags: ['IM 1:1,000 Anaphylaxis', 'IV 1:10,000 Arrest', 'Glucagon if β-blocked'],
  },
  {
    id: 'naloxone',
    genericName: 'Naloxone',
    brandExamples: ['Narcan'],
    class: 'Competitive Opioid Receptor Antagonist',
    systems: ['Emergency', 'CNS'],
    summary:
      'Pure μ-opioid antagonist reversing opioid respiratory arrest; short half-life (30–60 min) risks re-narcotization.',
    moaPD:
      'Pure competitive antagonist at CNS opioid receptors (highest affinity for μ-receptors, also κ and δ). Rapidly displaces opioid agonists to reverse respiratory depression, sedation, and pinpoint pupils within 1–2 min IV.',
    pk: {
      absorption: 'Poor oral bioavailability (~2% due to first-pass); administered IV, IM, SC, or intranasally.',
      distribution: 'Highly lipophilic — crosses BBB rapidly for near-instant CNS reversal.',
      metabolism: 'Rapid hepatic glucuronidation (UGT2B7) to inactive naloxone-3-glucuronide.',
      elimination: 'Renal excretion of glucuronide conjugates.',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '30–60 minutes (SHORTER than most opioids — high risk of recurrent sedation!)',
    },
    indications: [
      'Acute opioid overdose presenting with respiratory depression (RR < 8–10/min, miosis, coma)',
      'Reversal of iatrogenic or postoperative opioid-induced respiratory depression',
      'Neonatal opioid depression secondary to maternal intrapartum opioids',
    ],
    adrs: {
      common: [
        'Acute opioid withdrawal (agitation, sweating, nausea, vomiting, tachycardia, lacrimation)',
        'Abrupt return of severe underlying pain',
      ],
      redFlag: [
        'Recurrent respiratory depression ("re-narcotization") when naloxone wears off before the opioid clears',
        'Acute non-cardiogenic (flash) pulmonary edema',
        'Severe sympathetic surge: hypertension, ventricular arrhythmias, or seizures (rare)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'All Opioid Agonists (Morphine, Heroin, Methadone, Fentanyl, Tramadol)',
        severity: 'major',
        mechanism: 'Direct competitive antagonism reverses respiratory depression and analgesia.',
        management: 'Titrate small IV boluses (0.04–0.4 mg) to restore adequate respiration without violent withdrawal.',
      },
    ],
    contraindications: [
      'Hypersensitivity only (no contraindication in life-threatening opioid respiratory arrest)',
      'Titrate cautiously in chronic opioid-dependent patients and neonates of opioid-dependent mothers',
    ],
    antidoteOrMonitoring:
      'Observe continuously (RR, SpO2, GCS, pupils) for at least 4–6 hours after last dose (longer for methadone or sustained-release opioids). Be ready to repeat boluses or start a continuous IV naloxone infusion.',
    examPearl:
      'The #1 clinical trap with naloxone is its short half-life (30–60 min) compared to morphine or methadone (hours). Never discharge a patient immediately after they wake up — watch for re-narcotization and titrate to respiratory rate, not full agitation.',
    highYieldTags: ['μ-opioid antagonist', 'Short t½ → re-narcotization', 'Titrate to RR'],
  },
  {
    id: 'atropine',
    genericName: 'Atropine',
    brandExamples: ['AtroPen'],
    class: 'Muscarinic Acetylcholine Antagonist (Anticholinergic)',
    systems: ['Emergency', 'CVS', 'MSK'],
    isPrototype: true,
    summary:
      'First-line for symptomatic bradycardia and organophosphate muscarinic crisis; titrate to dry lung secretions in OP poisoning.',
    moaPD:
      'Competitively blocks muscarinic ACh receptors: M2 blockade at SA/AV nodes removes vagal tone (↑HR, ↑AV conduction); M3 blockade dries bronchial/salivary secretions, relaxes smooth muscle, and causes mydriasis. Has NO nicotinic activity.',
    pk: {
      absorption: 'Rapidly absorbed via IV, IM, endotracheal, and oral routes.',
      distribution: 'Tertiary amine — crosses the blood-brain barrier (causes central anticholinergic effects).',
      metabolism: 'Partial hepatic enzymatic hydrolysis (~50%).',
      elimination: 'Excreted ~50% unchanged in urine.',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '2–4 hours',
    },
    indications: [
      'Symptomatic sinus bradycardia or Mobitz I AV block (ACLS: 0.5–1 mg IV q3–5 min, max 3 mg)',
      'Organophosphate / carbamate insecticide poisoning (muscarinic SLUDGE/DUMBELS crisis)',
      'Co-administration with neostigmine to block muscarinic effects during neuromuscular reversal',
      'Pre-anesthetic antisialagogue (reduces excessive airway secretions)',
    ],
    adrs: {
      common: [
        'Dry mouth (xerostomia) and blurred near vision (cycloplegia/mydriasis)',
        'Sinus tachycardia and facial flushing',
        'Urinary retention and constipation',
      ],
      redFlag: [
        'Anticholinergic toxidrome ("Hot, Blind, Dry, Red, Mad" — hyperthermia, delirium, hallucinations, seizures)',
        'Acute angle-closure glaucoma precipitation',
        'Tachyarrhythmias and worsening myocardial ischemia',
        'Paradoxical bradycardia with sub-therapeutic IV doses (< 0.5 mg)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'TCAs / First-Gen Antihistamines / Antipsychotics / Oxybutynin',
        severity: 'major',
        mechanism: 'Additive antimuscarinic blockade → delirium, hyperthermia, ileus, urinary retention.',
        management: 'Avoid stacking anticholinergic drugs, especially in elderly patients.',
      },
      {
        interactingDrug: 'Acetylcholinesterase Inhibitors (Donepezil, Neostigmine, Pyridostigmine)',
        severity: 'moderate',
        mechanism: 'Direct pharmacodynamic antagonism at muscarinic receptors.',
        management: 'Avoid concurrent use unless intentional (e.g., reversal of neostigmine muscarinic side effects).',
      },
    ],
    contraindications: [
      'Acute narrow-angle glaucoma, severe BPH/urinary retention, obstructive GI disease/ileus, myasthenia gravis',
      'NO absolute contraindication in life-threatening organophosphate poisoning',
    ],
    antidoteOrMonitoring:
      'Monitor continuous ECG, HR, BP, and mental status. In organophosphate poisoning, titrate atropine to clear lungs / dry bronchial secretions (NOT pupil size alone!) and pair with IV Pralidoxime for nicotinic muscle weakness. Severe anticholinergic delirium antidote: Physostigmine.',
    examPearl:
      'In organophosphate poisoning, atropine reverses MUSCARINIC bronchorrhea/bradycardia (endpoint = dry lungs), whereas Pralidoxime regenerates AChE to reverse NICOTINIC paralysis. In ACLS bradycardia, atropine is unlikely to work in infranodal (Mobitz II / 3rd-degree wide-QRS) block — prepare pacing!',
    highYieldTags: ['OP poisoning (dry lungs)', 'ACLS bradycardia', 'Anticholinergic toxidrome'],
  },
  {
    id: 'hydrocortisone',
    genericName: 'Hydrocortisone',
    brandExamples: ['Solu-Cortef', 'Cortef'],
    class: 'Short-Acting Systemic Corticosteroid',
    systems: ['Emergency', 'Endocrine', 'GIT', 'HNL'],
    summary:
      'Balanced glucocorticoid + mineralocorticoid — drug of choice in adrenal crisis, IV acute severe asthma, and anaphylaxis adjunct.',
    moaPD:
      'Endogenous cortisol that binds intracellular glucocorticoid receptors to suppress phospholipase A2 (via annexin-1), COX-2, and inflammatory cytokines while providing mineralocorticoid Na+/H2O retention and restoring vascular tone.',
    pk: {
      absorption: 'Rapid IV/IM onset (sodium succinate ester in emergencies) and well absorbed orally.',
      distribution: '~90% bound to corticosteroid-binding globulin (transcortin) and albumin.',
      metabolism: 'Hepatic reduction and glucuronide/sulfate conjugation.',
      elimination: 'Renal excretion of water-soluble conjugated metabolites.',
      cypNotes:
        'Minor CYP3A4 substrate — strong CYP inducers (rifampicin, phenytoin) accelerate clearance and can trigger adrenal crisis!',
      halfLife: 'Plasma t½ ~1.5 hours (biological tissue effect 8–12 hours)',
    },
    indications: [
      'Acute adrenal (Addisonian) crisis (FIRST-LINE: 100 mg IV stat, then 50–100 mg q6–8h + IV saline)',
      'Acute severe or life-threatening asthma (IV when unable to tolerate oral prednisolone)',
      'IBD flare induction ONLY: IV for acute severe Ulcerative Colitis / rectal enema for distal disease',
      'Anaphylaxis adjunct, acute severe autoimmune/inflammatory flares, and vasopressor-refractory septic shock',
    ],
    adrs: {
      common: [
        'Hyperglycemia and mild fluid retention / elevated BP',
        'Insomnia, mood lability, and dyspepsia',
        'Demargination leukocytosis (elevated WBC without infection)',
      ],
      redFlag: [
        'HPA-axis suppression and secondary adrenal crisis upon abrupt withdrawal (courses > 3 weeks)',
        'Peptic ulceration and upper GI bleeding (especially with NSAIDs)',
        'Opportunistic infections and masking of sepsis signs',
        'Chronic use: Cushing syndrome, osteoporosis, avascular necrosis of femoral head, steroid psychosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs (Ibuprofen, Diclofenac, Aspirin)',
        severity: 'major',
        mechanism: 'Synergistic gastric mucosal injury → high risk of peptic ulcer and GI hemorrhage.',
        management: 'Avoid concurrent NSAIDs or co-prescribe a PPI for gastroprotection.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin, Carbamazepine)',
        severity: 'major',
        mechanism: 'Accelerates cortisol catabolism, risking acute adrenal crisis in steroid-dependent patients.',
        management: 'Double or triple hydrocortisone replacement dose when starting rifampicin.',
      },
      {
        interactingDrug: 'Loop/Thiazide Diuretics / Salbutamol',
        severity: 'moderate',
        mechanism: 'Mineralocorticoid action causes additive renal potassium loss → hypokalemia.',
        management: 'Monitor serum K+ closely.',
      },
    ],
    contraindications: [
      'NO absolute contraindication in life-threatening adrenal crisis, anaphylaxis, or severe asthma',
      'Caution in untreated systemic fungal infections, active peptic ulcer, uncontrolled diabetes, or active TB',
    ],
    antidoteOrMonitoring:
      'Monitor capillary blood glucose, BP, serum Na+/K+, and infection signs. Counsel steroid-dependent patients on "sick-day rules" (double oral dose during illness) and NEVER stop chronic systemic steroids abruptly.',
    examPearl:
      'Why is Hydrocortisone (not dexamethasone) the drug of choice in Adrenal Crisis? Because at stress doses it provides BOTH glucocorticoid AND mineralocorticoid activity (correcting hypotension, hyponatremia, and hyperkalemia). Remember rifampicin can precipitate adrenal crisis in patients on replacement steroids!',
    highYieldTags: ['Adrenal crisis first-line', 'Gluco + Mineralocorticoid', 'Never stop abruptly'],
  },
];

export const DRUGS: DrugEntry[] = [...CORE_DRUGS, ...CURRICULUM_DRUGS];
