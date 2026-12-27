import type { CounterCase } from '../types';

export const COUNTER_CASES: CounterCase[] = [
  // ─── CASE 1: Strep Pharyngitis + Penicillin Allergy Trap ─────────────────────
  {
    id: 'case-01-strep-allergy',
    caseNumber: 1,
    title: 'Exudative Sore Throat & Penicillin Allergy',
    system: 'Antimicrobials',
    difficulty: 'Year 3',
    chiefComplaint: 'Severe sore throat, high fever, and painful swallowing × 2 days',
    vignette:
      'A 24-year-old university student presents to Klinik Kesihatan with fever (38.8 °C), bilateral tonsillar exudates, tender anterior cervical lymphadenopathy, and NO cough (Centor score 4/4 — high likelihood of Group A Streptococcal pharyngitis). Select appropriate oral antimicrobial therapy plus symptomatic fever/pain relief.',
    patient: {
      age: 24,
      sex: 'M',
      vitals: {
        bp: '118/74 mmHg',
        hr: '98 bpm',
        rr: '16 /min',
        temp: '38.8 °C',
        spo2: '99% RA',
      },
      allergies: ['Penicillin (severe urticaria & lip angioedema)'],
      comorbidities: ['None'],
      currentMeds: ['None'],
    },
    requiredSlots: [
      {
        label: 'Penicillin-safe antibiotic (Azithromycin PO)',
        options: [
          { drugId: 'azithromycin', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 65,
        matchedFeedback:
          'Correct antibiotic choice: Oral Azithromycin safely covers Group A Streptococcus while avoiding β-lactam cross-reactivity in severe penicillin allergy.',
        missingFeedback:
          'Missed penicillin-safe antibiotic: With a Centor score of 4/4 and severe penicillin allergy, oral Azithromycin is indicated.',
      },
      {
        label: 'Analgesic / antipyretic (Paracetamol PO)',
        options: [
          { drugId: 'paracetamol', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 35,
        matchedFeedback:
          'Appropriate symptomatic relief: Oral Paracetamol safely reduces throat pain and fever.',
        missingFeedback:
          'Missed symptomatic relief: Add oral Paracetamol for fever (38.8 °C) and odynophagia.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'amoxicillin',
        kind: 'ALLERGY',
        title: 'Dangerous Penicillin Allergy Error',
        message:
          'Amoxicillin is a penicillin β-lactam! Prescribing it to a patient with documented penicillin angioedema risks fatal IgE-mediated anaphylaxis.',
      },
      {
        drugId: 'cephalexin',
        kind: 'ALLERGY',
        title: 'β-Lactam Cross-Reactivity Risk',
        message:
          'Avoid 1st-generation cephalosporins (Cephalexin) in patients with severe immediate IgE-mediated penicillin allergy (angioedema/anaphylaxis) — use a macrolide (Azithromycin) instead.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'metronidazole',
        kind: 'CONTRAINDICATION',
        title: 'Inappropriate Spectrum',
        message:
          'Metronidazole only covers obligate anaerobes and protozoa — it has zero activity against Group A Streptococcus.',
        penalty: 25,
      },
      {
        drugId: 'aspirin',
        kind: 'CONTRAINDICATION',
        title: 'Suboptimal Analgesic Choice',
        message:
          'Paracetamol is preferred over Aspirin for routine pharyngitis fever/analgesia due to lower GI bleeding risk.',
        penalty: 15,
      },
    ],
    recommendedRegimenLabel: 'Azithromycin (PO) + Paracetamol (PO)',
    rubricExplanation:
      'Centor 4/4 strongly supports Group A Streptococcal pharyngitis. Although Amoxicillin/Penicillin V is standard first-line, this patient has a documented severe immediate penicillin allergy (angioedema) — making Amoxicillin a life-threatening error. Oral Azithromycin + Paracetamol provides safe targeted coverage and symptom relief.',
    keyDrugIds: ['azithromycin', 'paracetamol', 'amoxicillin', 'cephalexin'],
    examPearl:
      'Always screen the allergy banner BEFORE picking first-line β-lactams! Severe immediate penicillin allergy (urticaria, angioedema, wheeze, anaphylaxis) contraindicates Amoxicillin and 1st-gen cephalosporins — switch to a macrolide like Azithromycin.',
  },

  // ─── CASE 2: Pediatric Active Generalized Tonic-Clonic Seizure ───────────────
  {
    id: 'case-02-peds-seizure',
    caseNumber: 2,
    title: 'Pediatric Active Tonic-Clonic Seizure',
    system: 'CNS',
    difficulty: 'Year 4',
    chiefComplaint: 'Continuous generalized tonic-clonic jerking × 6 minutes',
    vignette:
      'A 7-year-old boy (22 kg) is brought to the Emergency Resuscitation Bay actively convulsing with generalized tonic-clonic movements for 6 minutes (impending status epilepticus). Airway is positioned, high-flow O2 is on, capillary blood glucose is 5.4 mmol/L, and an IV cannula has just been secured. Select immediate first-line seizure-terminating therapy and route.',
    patient: {
      age: 7,
      sex: 'M',
      weightKg: 22,
      vitals: {
        bp: '104/66 mmHg',
        hr: '138 bpm',
        rr: '24 /min',
        temp: '38.4 °C',
        spo2: '94% on O2',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Known childhood epilepsy (missed morning medication)'],
      currentMeds: ['Sodium Valproate syrup'],
      labs: { CBG: '5.4 mmol/L' },
    },
    requiredSlots: [
      {
        label: 'First-line emergency benzodiazepine (IV Lorazepam or IV/PR Diazepam)',
        options: [
          { drugId: 'lorazepam', validRoutes: ['IV'], preferredRoute: 'IV' },
          { drugId: 'diazepam', validRoutes: ['IV', 'PR'], preferredRoute: 'IV' },
        ],
        weight: 100,
        matchedFeedback:
          'Correct first-line emergency benzodiazepine: IV Lorazepam (preferred for longer CNS retention) or IV/PR Diazepam rapidly terminates status epilepticus.',
        missingFeedback:
          'Missed first-line seizure termination: Give IV Lorazepam (0.1 mg/kg) or IV/PR Diazepam immediately once seizure lasts >5 minutes.',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'paracetamol',
        validRoutes: ['PR', 'IV'],
        praise:
          'Reasonable supportive antipyretic (PR/IV only — never oral during an active seizure!) once airway and seizure are controlled.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'diazepam',
        routes: ['PO', 'IM', 'SL', 'SC', 'Neb'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Diazepam)',
        message:
          'Never give oral Diazepam during an active seizure (aspiration risk & delayed onset), and avoid IM Diazepam (erratic, slow absorption). Use IV or PR Diazepam instead.',
      },
      {
        drugId: 'lorazepam',
        routes: ['PO', 'SL', 'Neb', 'PR'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Lorazepam)',
        message:
          'Never administer oral tablets during an active generalized tonic-clonic seizure (high aspiration risk). With IV access secured, give IV Lorazepam.',
      },
      {
        drugId: 'paracetamol',
        routes: ['PO'],
        kind: 'WRONG_ROUTE',
        title: 'Aspiration Risk (Oral Route in Active Seizure)',
        message:
          'Never give oral medications to an actively seizing child due to airway aspiration risk.',
      },
      {
        drugId: 'aspirin',
        kind: 'PEDIATRIC',
        title: 'Dangerous Pediatric Contraindication (Reye Syndrome)',
        message:
          'Aspirin is contraindicated in children < 16 years due to Reye syndrome (acute hepatic encephalopathy) and has zero role in terminating seizures.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'phenytoin',
        kind: 'CONTRAINDICATION',
        title: 'Second-Line Agent Chosen Too Early',
        message:
          'IV Phenytoin (in saline only, ≤50 mg/min) is SECOND-LINE if seizures persist after two doses of first-line benzodiazepine — do not delay IV Lorazepam or IV/PR Diazepam.',
        penalty: 25,
      },
    ],
    recommendedRegimenLabel: 'Lorazepam (IV) — or Diazepam (IV / PR)',
    rubricExplanation:
      'In pediatric status epilepticus (>5 min), rapid first-line GABA-A potentiation with IV Lorazepam (preferred due to longer brain retention) or IV/PR Diazepam is essential. Never use oral drugs during active convulsions (aspiration), avoid IM Diazepam (erratic uptake), and NEVER give Aspirin to children <16 years (Reye syndrome).',
    keyDrugIds: ['lorazepam', 'diazepam', 'phenytoin', 'aspirin'],
    examPearl:
      'IV Lorazepam stays in the CNS longer than IV Diazepam (less lipophilic → slower redistribution out of brain). If no IV access exists, rectal (PR) Diazepam or buccal Midazolam is used — never IM Diazepam!',
  },

  // ─── CASE 3: Elderly CAP on Warfarin (DDI Trap) ──────────────────────────────
  {
    id: 'case-03-warfarin-cap',
    caseNumber: 3,
    title: 'Community-Acquired Pneumonia on Warfarin',
    system: 'CVS',
    difficulty: 'Year 4',
    chiefComplaint: 'Productive cough with yellowish sputum & fever × 3 days',
    vignette:
      'A 71-year-old gentleman with hypertension and atrial fibrillation (stable on Warfarin, INR 2.4 last week) presents with productive cough, fever, and right basal crepitations. CXR shows right lower zone consolidation. CURB-65 score is 1 (age only — mild outpatient CAP). Choose the safest first-line oral antibiotic per Malaysian NAG while avoiding major Warfarin drug interactions.',
    patient: {
      age: 71,
      sex: 'M',
      vitals: {
        bp: '134/78 mmHg',
        hr: '86 bpm (irreg)',
        rr: '18 /min',
        temp: '38.2 °C',
        spo2: '96% RA',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Hypertension', 'Non-valvular Atrial Fibrillation'],
      currentMeds: ['Warfarin 3 mg ON', 'Amlodipine 5 mg OD'],
      labs: { INR: '2.4 (target 2.0–3.0)', eGFR: '68 mL/min' },
    },
    requiredSlots: [
      {
        label: 'First-line mild CAP antibiotic (Amoxicillin PO)',
        options: [
          { drugId: 'amoxicillin', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 100,
        matchedFeedback:
          'Optimal selection: Oral Amoxicillin is first-line for mild outpatient CAP (CURB-65 0–1) per Malaysian NAG and avoids CYP450 inhibition of Warfarin (still advise INR check).',
        missingFeedback:
          'Missed first-line mild CAP therapy: Oral Amoxicillin is the preferred choice for mild CAP without penicillin allergy, avoiding macrolide/metronidazole Warfarin DDIs.',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'paracetamol',
        validRoutes: ['PO'],
        praise:
          'Short-term oral Paracetamol is reasonable for fever relief (avoid NSAIDs/Aspirin on Warfarin!).',
      },
    ],
    dangerTraps: [
      {
        drugId: 'metronidazole',
        kind: 'DDI',
        title: 'Dangerous Warfarin DDI (CYP2C9 Inhibition)',
        message:
          'Metronidazole potently inhibits CYP2C9 metabolism of S-warfarin, causing dangerous INR spikes and major hemorrhage — and it does not cover typical CAP pathogens (S. pneumoniae)!',
      },
      {
        drugId: 'aspirin',
        kind: 'DDI',
        title: 'Dangerous Bleeding Risk (Aspirin + Warfarin)',
        message:
          'Adding Aspirin/NSAIDs to Warfarin markedly increases upper GI hemorrhage risk and has no indication for uncomplicated CAP fever.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'azithromycin',
        kind: 'DDI',
        title: 'Warfarin Interaction & Guideline Caution (Azithromycin)',
        message:
          'Macrolides can potentiate Warfarin (elevated INR + QT risk in AF patients) and are NOT required as monotherapy for mild typical CAP (CURB-65 1) when the patient has no penicillin allergy. Prefer Amoxicillin PO.',
        penalty: 30,
      },
    ],
    recommendedRegimenLabel: 'Amoxicillin (PO) (± short-term Paracetamol PO)',
    rubricExplanation:
      'For mild outpatient CAP (CURB-65 1) without penicillin allergy, Malaysian NAG recommends oral Amoxicillin first-line. Metronidazole is a dangerous CYP2C9 Warfarin DDI (and wrong spectrum), while Azithromycin should be avoided unnecessarily in warfarinized AF patients unless atypical coverage or penicillin allergy dictates it.',
    keyDrugIds: ['amoxicillin', 'warfarin', 'azithromycin', 'metronidazole'],
    examPearl:
      'Any systemic antibiotic can mildly nudge INR via gut flora changes, so always counsel INR monitoring — but CYP2C9 inhibitors (Metronidazole, Cotrimoxazole, Fluconazole) cause dramatic, life-threatening Warfarin bleeding!',
  },

  // ─── CASE 4: 2nd Trimester Pregnancy Acute Uncomplicated UTI ─────────────────
  {
    id: 'case-04-pregnancy-uti',
    caseNumber: 4,
    title: '2nd Trimester Pregnancy Acute Cystitis (UTI)',
    system: 'Antimicrobials',
    difficulty: 'Year 4',
    chiefComplaint: 'Burning micturition, urinary frequency, and suprapubic ache × 2 days',
    vignette:
      'A 28-year-old primigravida at 24 weeks gestation (2nd trimester) presents with dysuria, frequency, and suprapubic discomfort. She is afebrile with NO flank pain or renal punch tenderness (lower UTI / acute cystitis). Urine FEME shows 3+ leukocyte esterase and positive nitrites. Normal G6PD status and normal renal function. Prescribe safe first-line oral pregnancy UTI therapy.',
    patient: {
      age: 28,
      sex: 'F',
      isPregnant: true,
      pregnancyNote: '24 weeks gestation (2nd Trimester)',
      vitals: {
        bp: '112/70 mmHg',
        hr: '82 bpm',
        rr: '16 /min',
        temp: '36.9 °C',
        spo2: '99% RA',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['24 weeks pregnant (uncomplicated)', 'Normal G6PD'],
      currentMeds: ['Folic acid & Iron supplements'],
      labs: { 'Urine Dipstick': 'Nitrite +, Leukocyte +++', eGFR: '>90 mL/min' },
    },
    requiredSlots: [
      {
        label: 'Pregnancy-safe 1st-line lower UTI antibiotic (Nitrofurantoin PO or Cephalexin PO)',
        options: [
          { drugId: 'nitrofurantoin', validRoutes: ['PO'], preferredRoute: 'PO' },
          { drugId: 'cephalexin', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 100,
        matchedFeedback:
          'Safe first-line pregnancy choice: Oral Nitrofurantoin (safe in 1st & 2nd trimester with normal G6PD/eGFR) and oral Cephalexin (safe across all trimesters) are recommended by Malaysian NAG for pregnancy cystitis.',
        missingFeedback:
          'Missed pregnancy-safe UTI first-line therapy: Choose oral Nitrofurantoin (safe at 24 weeks) or oral Cephalexin.',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'paracetamol',
        validRoutes: ['PO'],
        praise:
          'Oral Paracetamol is pregnancy-safe if symptomatic suprapubic discomfort requires analgesia.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'gentamicin',
        kind: 'PREGNANCY',
        title: 'Dangerous Pregnancy Error (Fetal Ototoxicity)',
        message:
          'Gentamicin crosses the placenta and risks fetal CN VIII sensorineural deafness — never use IV aminoglycosides for uncomplicated lower UTI in pregnancy.',
      },
      {
        drugId: 'metronidazole',
        kind: 'CONTRAINDICATION',
        title: 'Wrong Spectrum for UTI (Zero E. coli Activity)',
        message:
          'Metronidazole only treats anaerobes/protozoa and has zero activity against urinary E. coli — leaving pregnancy bacteriuria untreated risks progression to acute pyelonephritis and preterm labor.',
      },
      {
        drugId: 'warfarin',
        kind: 'PREGNANCY',
        title: 'Teratogenic Drug in Pregnancy',
        message: 'Warfarin is strictly contraindicated in pregnancy (teratogenic & fetal hemorrhage).',
      },
      {
        drugId: 'perindopril',
        kind: 'PREGNANCY',
        title: 'Fetotoxic Drug in 2nd Trimester',
        message: 'ACE inhibitors cause fetal renal dysplasia and oligohydramnios in 2nd/3rd trimester.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'amoxicillin',
        kind: 'CONTRAINDICATION',
        title: 'High Local E. coli Resistance (Suboptimal Empirical UTI Choice)',
        message:
          'Although pregnancy-safe, empirical Amoxicillin alone has high urinary E. coli resistance in Malaysia — prefer Nitrofurantoin or Cephalexin unless urine C&S confirms susceptibility.',
        penalty: 25,
      },
    ],
    recommendedRegimenLabel: 'Nitrofurantoin (PO) — or Cephalexin (PO)',
    rubricExplanation:
      'In Malaysia (NAG), first-line empirical therapy for acute cystitis in the 2nd trimester (24 weeks) is oral Nitrofurantoin (safe before 36 weeks with normal G6PD & eGFR ≥45) or oral Cephalexin (safe in all trimesters). Gentamicin risks fetal CN VIII ototoxicity, and empirical Amoxicillin has high E. coli resistance.',
    keyDrugIds: ['nitrofurantoin', 'cephalexin', 'gentamicin', 'amoxicillin'],
    examPearl:
      'Always check gestational age for Nitrofurantoin: safe in 1st & 2nd trimesters, but AVOID at term (≥36–38 weeks) due to neonatal G6PD hemolytic anemia — switch to Cephalexin near term!',
  },

  // ─── CASE 5: Acute Severe Asthma Exacerbation ────────────────────────────────
  {
    id: 'case-05-acute-asthma',
    caseNumber: 5,
    title: 'Acute Severe Asthma Exacerbation',
    system: 'Respi',
    difficulty: 'Year 3',
    chiefComplaint: 'Severe shortness of breath and audible wheezing × 4 hours',
    vignette:
      'A 26-year-old woman with known asthma arrives in ED speaking only short phrases with diffuse expiratory wheezes. PEFR is 45% of predicted, RR 28/min, HR 118 bpm, and SpO2 is 91% on room air (supplemental O2 started). She is too breathless to swallow tablets reliably. Select immediate emergency bronchodilator and systemic anti-inflammatory therapy.',
    patient: {
      age: 26,
      sex: 'F',
      vitals: {
        bp: '124/78 mmHg',
        hr: '118 bpm',
        rr: '28 /min',
        temp: '37.0 °C',
        spo2: '91% RA (95% on O2)',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Bronchial Asthma (ran out of controller inhaler 2 weeks ago)'],
      currentMeds: ['Budesonide MDI (non-adherent)', 'Salbutamol MDI PRN'],
      labs: { PEFR: '45% predicted' },
    },
    requiredSlots: [
      {
        label: 'Emergency bronchodilator (Salbutamol Neb)',
        options: [
          { drugId: 'salbutamol', validRoutes: ['Neb'], preferredRoute: 'Neb' },
        ],
        weight: 60,
        matchedFeedback:
          'Correct acute bronchodilator: Oxygen-driven nebulized Salbutamol rapidly relaxes bronchial smooth muscle via β2 receptors.',
        missingFeedback:
          'Missed immediate bronchodilator: Nebulized Salbutamol is mandatory first-line rescue therapy in acute severe asthma.',
      },
      {
        label: 'Systemic corticosteroid (Hydrocortisone IV)',
        options: [
          { drugId: 'hydrocortisone', validRoutes: ['IV'], preferredRoute: 'IV' },
        ],
        weight: 40,
        matchedFeedback:
          'Correct systemic steroid: IV Hydrocortisone (100–200 mg) reduces airway inflammation when the patient is too breathless for oral prednisolone.',
        missingFeedback:
          'Missed systemic steroid: Add IV Hydrocortisone early to treat underlying airway inflammation and prevent relapse.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'atenolol',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous Contraindication (Beta-Blocker in Acute Asthma)',
        message:
          'Beta-blockers (even cardioselective Atenolol) risk fatal bronchospasm in acute severe asthma and directly antagonize Salbutamol!',
      },
      {
        drugId: 'salbutamol',
        routes: ['PO', 'SL', 'IM', 'PR', 'SC'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Salbutamol)',
        message:
          'Oral or non-inhaled Salbutamol has slow onset and excessive systemic toxicity — acute severe asthma requires nebulized Salbutamol.',
      },
      {
        drugId: 'aspirin',
        kind: 'CONTRAINDICATION',
        title: 'Bronchospasm Risk in Asthma',
        message:
          'Aspirin/NSAIDs can trigger severe leukotriene-mediated bronchospasm in asthmatic patients.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'budesonide',
        kind: 'CONTRAINDICATION',
        title: 'Maintenance Controller Not Rescue Therapy',
        message:
          'Inhaled Budesonide takes days to weeks for full anti-inflammatory effect — it does NOT replace nebulized Salbutamol + systemic IV Hydrocortisone in acute severe asthma.',
        penalty: 20,
      },
      {
        drugId: 'hydrocortisone',
        routes: ['PO'],
        kind: 'WRONG_ROUTE',
        title: 'Suboptimal Route in Severe Breathlessness',
        message:
          'Patient is too tachypneic to swallow tablets safely — give IV Hydrocortisone in acute severe asthma.',
        penalty: 15,
      },
    ],
    recommendedRegimenLabel: 'Salbutamol (Neb) + Hydrocortisone (IV)',
    rubricExplanation:
      'Acute severe asthma (PEFR <50%, RR ≥25, HR ≥110, inability to complete sentences) requires immediate O2, nebulized Salbutamol (β2 bronchodilation), and systemic IV Hydrocortisone (anti-inflammatory). Never give beta-blockers (Atenolol) — and monitor serum K+ during repeated salbutamol nebulization!',
    keyDrugIds: ['salbutamol', 'hydrocortisone', 'atenolol', 'budesonide'],
    examPearl:
      'Repeated nebulized Salbutamol + IV Hydrocortisone synergistically drive K+ down — always check serum potassium and ECG in severe exacerbations! Discharge the patient back onto a regular ICS controller (Budesonide).',
  },

  // ─── CASE 6: Anaphylaxis After Bee Sting (IM vs IV Adrenaline Route Trap) ────
  {
    id: 'case-06-anaphylaxis',
    caseNumber: 6,
    title: 'Anaphylactic Shock After Bee Sting',
    system: 'Emergency',
    difficulty: 'Year 3',
    chiefComplaint: 'Sudden facial swelling, stridor, generalized hives, and collapse',
    vignette:
      'A 31-year-old hiker is stung by a bee and develops generalized urticaria, lip/tongue edema, audible inspiratory stridor, wheeze, and hypotension (BP 78/46 mmHg) within 10 minutes. An IV line is already in place. Choose the immediate life-saving first-line drug AND exact route of administration.',
    patient: {
      age: 31,
      sex: 'M',
      vitals: {
        bp: '78/46 mmHg',
        hr: '134 bpm',
        rr: '28 /min',
        temp: '36.8 °C',
        spo2: '90% RA',
      },
      allergies: ['Bee venom (new presentation)'],
      comorbidities: ['None'],
      currentMeds: ['None'],
    },
    requiredSlots: [
      {
        label: 'Immediate life-saving first-line (Adrenaline IM)',
        options: [
          { drugId: 'adrenaline', validRoutes: ['IM'], preferredRoute: 'IM' },
        ],
        weight: 100,
        matchedFeedback:
          'Life-saving first-line choice: IM Adrenaline (0.5 mg of 1:1,000 into the anterolateral thigh) rapidly reverses airway edema, bronchospasm, and shock while avoiding IV bolus arrhythmia toxicity.',
        missingFeedback:
          'CRITICAL MISS: IM Adrenaline (0.5 mg of 1:1,000 into anterolateral thigh) is the ONLY immediate life-saving first-line drug for anaphylaxis.',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'hydrocortisone',
        validRoutes: ['IV'],
        praise:
          'Acceptable secondary adjunct: IV Hydrocortisone may follow IM Adrenaline (never delays or replaces IM Adrenaline!).',
      },
      {
        drugId: 'salbutamol',
        validRoutes: ['Neb'],
        praise:
          'Helpful secondary adjunct for persistent bronchospasm after IM Adrenaline is given.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'adrenaline',
        routes: ['IV'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (IV Adrenaline Bolus in Anaphylaxis)',
        message:
          'Giving an IV Adrenaline bolus (especially 1:1,000) in anaphylaxis risks fatal ventricular arrhythmias (VT/VF), myocardial infarction, and hypertensive intracranial hemorrhage! Always give 0.5 mg IM (1:1,000) into the anterolateral thigh first-line.',
      },
      {
        drugId: 'adrenaline',
        routes: ['PO', 'SC', 'SL', 'PR', 'Neb'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Adrenaline)',
        message:
          'Adrenaline is destroyed orally, and SC absorption is dangerously slow in vasodilatory shock. Always administer IM into the anterolateral thigh.',
      },
      {
        drugId: 'atenolol',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous Contraindication in Anaphylaxis',
        message:
          'Beta-blockers worsen anaphylactic shock/bronchospasm and block β-mediated adrenaline rescue.',
      },
    ],
    recommendedRegimenLabel: 'Adrenaline (IM — 0.5 mg of 1:1,000) [± Hydrocortisone IV adjunct]',
    rubricExplanation:
      'IM Adrenaline (0.5 mg of 1:1,000 into the anterolateral thigh, repeatable q5 min) is the undisputed first-line emergency treatment for anaphylaxis. Giving IV bolus Adrenaline is a classic fatal prescribing error (reserved only for cardiac arrest as 1:10,000 or specialist diluted ICU infusion). Hydrocortisone alone does NOT save an anaphylactic airway.',
    keyDrugIds: ['adrenaline', 'hydrocortisone', 'salbutamol'],
    examPearl:
      'Never mix up the two emergency Adrenaline rules: Anaphylaxis = IM 0.5 mg of 1:1,000 (anterolateral thigh); Cardiac Arrest = IV 1 mg of 1:10,000. If a patient on a beta-blocker has refractory anaphylaxis, give IV Glucagon!',
  },

  // ─── CASE 7: Acute Angina / ACS After Sildenafil (GTN DDI Trap) ──────────────
  {
    id: 'case-07-sildenafil-gtn',
    caseNumber: 7,
    title: 'Acute Ischemic Chest Pain After Sildenafil',
    system: 'CVS',
    difficulty: 'Year 4',
    chiefComplaint: 'Central crushing chest pain radiating to left jaw × 25 minutes',
    vignette:
      'A 58-year-old man with hypertension and hyperlipidemia arrives in ED with central crushing chest tightness radiating to his left arm. ECG shows 2 mm ST-segment depression in V4–V6 (suspected NSTEMI/ACS). On targeted history, he admits taking Sildenafil 50 mg 3 hours ago and asks for "the spray under the tongue". Choose safe immediate anti-ischemic / antiplatelet therapy.',
    patient: {
      age: 58,
      sex: 'M',
      vitals: {
        bp: '132/82 mmHg',
        hr: '96 bpm',
        rr: '20 /min',
        temp: '36.7 °C',
        spo2: '97% RA',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Hypertension', 'Dyslipidemia', 'Erectile dysfunction (NO asthma, NO GI bleed)'],
      currentMeds: ['Amlodipine 5 mg OD', 'Sildenafil 50 mg taken 3 hours ago'],
      labs: { ECG: 'ST depression V4–V6 (no RV STEMI)' },
    },
    requiredSlots: [
      {
        label: 'Immediate ACS antiplatelet (Aspirin PO — 300 mg chewed stat)',
        options: [
          { drugId: 'aspirin', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 100,
        matchedFeedback:
          'Correct immediate ACS therapy: Chewed oral Aspirin (300 mg stat) irreversibly blocks platelet TXA2 synthesis and reduces mortality without interacting with Sildenafil.',
        missingFeedback:
          'Missed core ACS therapy: Administer chewed oral Aspirin (300 mg stat) immediately once intracranial/GI hemorrhage is excluded.',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'atenolol',
        validRoutes: ['PO', 'IV'],
        praise:
          'Appropriate anti-ischemic adjunct: A cardioselective β1-blocker lowers heart rate (96 bpm) and myocardial O2 demand safely (patient has no asthma, bradycardia, or acute HF).',
      },
    ],
    dangerTraps: [
      {
        drugId: 'gtn',
        kind: 'DDI',
        title: 'Dangerous DDI Error (GTN + Sildenafil)',
        message:
          'ABSOLUTE CONTRAINDICATION! GTN generates NO → ↑cGMP while Sildenafil blocks PDE5 breakdown of cGMP, causing catastrophic refractory hypotension, coronary hypoperfusion, and cardiovascular collapse! Strictly avoid nitrates within 24 h of Sildenafil (48 h for Tadalafil).',
      },
    ],
    cautionTraps: [
      {
        drugId: 'paracetamol',
        kind: 'CONTRAINDICATION',
        title: 'Ineffective for Ischemic ACS Chest Pain',
        message:
          'Paracetamol provides no antiplatelet or anti-ischemic benefit in suspected ACS — prioritize chewed Aspirin 300 mg stat.',
        penalty: 15,
      },
    ],
    recommendedRegimenLabel: 'Aspirin (PO — 300 mg chewed stat) [± Atenolol PO adjunct; STRICTLY AVOID GTN]',
    rubricExplanation:
      'Every patient with ischemic chest pain MUST be asked about PDE5 inhibitor use (Sildenafil/Tadalafil) before touching GTN! Combining GTN with Sildenafil taken 3 hours ago triggers lethal cGMP-mediated hypotension. Treat acute ischemia safely with chewed oral Aspirin (300 mg stat) and rate-control/anti-ischemic therapy (e.g., β-blocker if no contraindication).',
    keyDrugIds: ['aspirin', 'gtn', 'atenolol'],
    examPearl:
      'Golden ED rule before giving SL GTN: check TWO absolute killers — (1) PDE5 inhibitors within 24–48 hours (Sildenafil/Tadalafil), and (2) Right Ventricular (inferior) STEMI (preload-dependent shock)!',
  },

  // ─── CASE 8: Acute Opioid Overdose with Respiratory Depression ───────────────
  {
    id: 'case-08-opioid-overdose',
    caseNumber: 8,
    title: 'Opioid Overdose & Respiratory Depression',
    system: 'Emergency',
    difficulty: 'Year 3',
    chiefComplaint: 'Found unresponsive with shallow breathing (RR 5/min)',
    vignette:
      'A 29-year-old man is brought by ambulance unresponsive (GCS E1V1M3) with cyanosis, SpO2 82%, respiratory rate 5 breaths/min, bilateral pinpoint (1 mm) pupils, and fresh antecubital injection marks. Bag-valve-mask ventilation is underway and an IV cannula is secured. Prescribe the specific emergency reversal agent and route.',
    patient: {
      age: 29,
      sex: 'M',
      vitals: {
        bp: '96/60 mmHg',
        hr: '62 bpm',
        rr: '5 /min',
        temp: '36.2 °C',
        spo2: '82% RA (improving on BVM)',
      },
      allergies: ['Unknown'],
      comorbidities: ['Suspected IV substance use'],
      currentMeds: ['Unknown (suspected heroin / opioid overdose)'],
      labs: { CBG: '5.8 mmol/L', Pupils: '1 mm bilateral (miosis)' },
    },
    requiredSlots: [
      {
        label: 'Specific opioid antagonist (Naloxone IV or IM)',
        options: [
          { drugId: 'naloxone', validRoutes: ['IV', 'IM'], preferredRoute: 'IV' },
        ],
        weight: 100,
        matchedFeedback:
          'Correct life-saving antidote: IV Naloxone (titrated small boluses) competitively reverses μ-opioid respiratory depression within 1–2 minutes.',
        missingFeedback:
          'Missed specific antidote: Administer IV Naloxone immediately to reverse opioid-induced respiratory arrest.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'naloxone',
        routes: ['PO', 'SL', 'PR', 'Neb'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Oral/Non-Parenteral Naloxone)',
        message:
          'Oral Naloxone undergoes ~98% hepatic first-pass inactivation and is completely ineffective in respiratory arrest (plus aspiration risk in coma). Give IV (or IM if no IV access).',
      },
      {
        drugId: 'diazepam',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous CNS Depressant Stacking',
        message:
          'Diazepam synergistically worsens opioid respiratory depression and precipitates fatal apnea!',
      },
      {
        drugId: 'lorazepam',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous CNS Depressant Stacking',
        message:
          'Lorazepam deepens coma and medullary respiratory arrest in opioid overdose!',
      },
    ],
    recommendedRegimenLabel: 'Naloxone (IV — titrated to restore RR ≥12/min)',
    rubricExplanation:
      'The classic opioid toxidrome triad (coma + respiratory depression RR <8 + pinpoint pupils) demands airway support plus titrated IV Naloxone. Because Naloxone has a very short half-life (30–60 min), monitor continuously for ≥4–6 hours for re-narcotization and repeat doses or start an infusion as needed.',
    keyDrugIds: ['naloxone', 'diazepam', 'lorazepam'],
    examPearl:
      'Titrate IV Naloxone to adequate RESPIRATORY RATE (not full violent wakefulness) to avoid acute withdrawal agitation/flash pulmonary edema — and NEVER discharge early because Naloxone wears off (30–60 min) faster than morphine or methadone!',
  },

  // ─── CASE 9: Hypertension in a Patient with Chronic Asthma ───────────────────
  {
    id: 'case-09-htn-asthma',
    caseNumber: 9,
    title: 'Hypertension with Co-Existing Chronic Asthma',
    system: 'CVS',
    difficulty: 'Year 3',
    chiefComplaint: 'Persistently elevated home and clinic BP readings',
    vignette:
      'A 49-year-old woman (post-menopausal, not pregnant) attends Klinik Kesihatan for newly confirmed Stage 1–2 essential hypertension (clinic BP 158/96 mmHg; home average 152/92 mmHg). She has well-controlled chronic persistent asthma on daily Budesonide inhaler and PRN Salbutamol. Renal profile and potassium are normal. Initiate safe first-line oral antihypertensive monotherapy per Malaysian CPG.',
    patient: {
      age: 49,
      sex: 'F',
      isPregnant: false,
      vitals: {
        bp: '158/96 mmHg',
        hr: '76 bpm',
        rr: '16 /min',
        temp: '36.6 °C',
        spo2: '99% RA',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Newly diagnosed Essential Hypertension', 'Chronic Persistent Asthma'],
      currentMeds: ['Budesonide MDI 200 mcg BD', 'Salbutamol MDI PRN'],
      labs: { eGFR: '88 mL/min', 'Serum K+': '4.2 mmol/L' },
    },
    requiredSlots: [
      {
        label: 'Asthma-safe 1st-line antihypertensive (Amlodipine PO or Perindopril PO)',
        options: [
          { drugId: 'amlodipine', validRoutes: ['PO'], preferredRoute: 'PO' },
          { drugId: 'perindopril', validRoutes: ['PO'], preferredRoute: 'PO' },
        ],
        weight: 100,
        matchedFeedback:
          'Optimal asthma-safe choice: Oral Amlodipine (DHP CCB) or Perindopril (ACEi) are Malaysian CPG first-line antihypertensives that do not provoke bronchospasm.',
        missingFeedback:
          'Missed first-line antihypertensive: Initiate oral Amlodipine or oral Perindopril for persistent hypertension in an asthmatic patient.',
      },
    ],
    dangerTraps: [
      {
        drugId: 'atenolol',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous Contraindication (Beta-Blocker in Asthma)',
        message:
          'Even cardioselective β1-blockers like Atenolol lose selectivity at higher doses and can precipitate life-threatening bronchospasm in asthma — AND beta-blockers are no longer first-line monotherapy for uncomplicated hypertension!',
      },
      {
        drugId: 'aspirin',
        kind: 'CONTRAINDICATION',
        title: 'Not an Antihypertensive + Asthma Bronchospasm Risk',
        message:
          'Aspirin does not lower BP and can trigger aspirin-exacerbated bronchospasm in asthmatic patients.',
      },
      {
        drugId: 'amlodipine',
        routes: ['IV', 'IM', 'PR', 'Neb', 'SL', 'SC'],
        kind: 'WRONG_ROUTE',
        title: 'Wrong Route for Outpatient Hypertension',
        message: 'Amlodipine is formulated for once-daily oral (PO) administration.',
      },
      {
        drugId: 'perindopril',
        routes: ['IV', 'IM', 'PR', 'Neb', 'SL', 'SC'],
        kind: 'WRONG_ROUTE',
        title: 'Wrong Route for Outpatient Hypertension',
        message: 'Perindopril is administered orally (PO) once daily.',
      },
    ],
    cautionTraps: [
      {
        drugId: 'gtn',
        kind: 'CONTRAINDICATION',
        title: 'Not for Chronic Hypertension',
        message:
          'GTN is a short-acting nitrate for acute angina/pulmonary edema — never used for chronic outpatient hypertension.',
        penalty: 25,
      },
    ],
    recommendedRegimenLabel: 'Amlodipine (PO) — or Perindopril (PO)',
    rubricExplanation:
      'Malaysian Hypertension CPG recommends CCBs (Amlodipine) or ACEi/ARBs (Perindopril) as first-line monotherapy. In any patient with asthma, beta-blockers (Atenolol) are contraindicated due to bronchospasm risk. Note: if Perindopril causes a dry cough later, distinguish ACEi cough from worsening asthma and switch to an ARB.',
    keyDrugIds: ['amlodipine', 'perindopril', 'atenolol', 'budesonide'],
    examPearl:
      'If an asthmatic patient started on Perindopril develops a persistent dry cough with normal PEFR and clear lungs, think bradykinin-induced ACEi cough (switch to an ARB) rather than immediately escalating asthma steroids!',
  },

  // ─── CASE 10: Severe Symptomatic Bradycardia (ACLS IV Atropine) ──────────────
  {
    id: 'case-10-symptomatic-bradycardia',
    caseNumber: 10,
    title: 'Severe Symptomatic Sinus Bradycardia',
    system: 'Emergency',
    difficulty: 'Year 4',
    chiefComplaint: 'Lightheadedness, cold sweats, and near-syncope',
    vignette:
      'A 68-year-old man in the ED complains of severe dizziness and diaphoresis. Monitor shows narrow-complex sinus bradycardia at 34 bpm with hemodynamic instability (BP 80/48 mmHg, delayed capillary refill). Supplemental O2 is on and an IV cannula is patent. Choose immediate ACLS first-line pharmacotherapy and route.',
    patient: {
      age: 68,
      sex: 'M',
      vitals: {
        bp: '80/48 mmHg',
        hr: '34 bpm',
        rr: '20 /min',
        temp: '36.5 °C',
        spo2: '95% on O2',
      },
      allergies: ['NKDA (No Known Drug Allergies)'],
      comorbidities: ['Ischemic heart disease'],
      currentMeds: ['Aspirin 75 mg OD', 'Omeprazole 20 mg OD'],
      labs: { ECG: 'Narrow-complex sinus bradycardia 34 bpm (no Mobitz II / 3rd-degree block)' },
    },
    requiredSlots: [
      {
        label: 'ACLS first-line vagolytic (Atropine IV — 0.5–1 mg bolus)',
        options: [
          { drugId: 'atropine', validRoutes: ['IV'], preferredRoute: 'IV' },
        ],
        weight: 100,
        matchedFeedback:
          'Correct ACLS first-line therapy: IV Atropine blocks cardiac M2 muscarinic receptors, rapidly lifting vagal tone to restore heart rate and cardiac output.',
        missingFeedback:
          'Missed ACLS first-line drug: Symptomatic unstable bradycardia (HR 34, BP 80/48) requires immediate IV Atropine bolus (0.5–1 mg IV, max 3 mg).',
      },
    ],
    optionalHelpfulDrugs: [
      {
        drugId: 'adrenaline',
        validRoutes: ['IV'],
        praise:
          'IV Adrenaline infusion is a valid ACLS second-line escalation if IV Atropine fails (while preparing transcutaneous pacing).',
      },
    ],
    dangerTraps: [
      {
        drugId: 'atropine',
        routes: ['PO', 'SL', 'PR', 'Neb', 'SC', 'IM'],
        kind: 'WRONG_ROUTE',
        title: 'Dangerous Route Error (Atropine in Hemodynamic Shock)',
        message:
          'Unstable symptomatic bradycardia (BP 80/48 mmHg) requires immediate IV bolus Atropine via the existing IV line — oral/SC/IM routes are dangerously slow or unreliable in shock.',
      },
      {
        drugId: 'atenolol',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous Contraindication (Beta-Blocker in Bradycardia)',
        message:
          'Atenolol further depresses SA/AV node firing and contractility, risking immediate asystole and cardiogenic shock!',
      },
      {
        drugId: 'gtn',
        kind: 'CONTRAINDICATION',
        title: 'Dangerous Vasodilator in Hypotensive Shock',
        message:
          'GTN reduces preload and BP further in a patient already in hypotensive shock (BP 80/48 mmHg)!',
      },
    ],
    recommendedRegimenLabel: 'Atropine (IV — 0.5–1 mg bolus q3–5 min, max 3 mg)',
    rubricExplanation:
      'In unstable symptomatic narrow-complex sinus bradycardia (hypotension, diaphoresis, presyncope), ACLS first-line therapy is IV Atropine (M2 muscarinic antagonist). Avoid sub-therapeutic doses (<0.5 mg IV can paradoxically slow HR) and prepare transcutaneous pacing or IV Adrenaline/Dopamine infusion if unresponsive.',
    keyDrugIds: ['atropine', 'adrenaline', 'atenolol', 'gtn'],
    examPearl:
      'Atropine works best for supranodal/nodal bradycardia (sinus bradycardia, Mobitz I). In infranodal wide-QRS Mobitz II or 3rd-degree AV block, Atropine is usually ineffective — go straight to transcutaneous pacing or IV Adrenaline/Isoprenaline infusion!',
  },
];
