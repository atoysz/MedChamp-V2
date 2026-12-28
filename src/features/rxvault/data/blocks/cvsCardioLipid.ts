import type { DrugEntry } from '../../types';

export const CVS_CARDIO_LIPID_DRUGS: DrugEntry[] = [
  {
    id: 'captopril',
    genericName: 'Captopril',
    brandExamples: ['Capoten'],
    class: 'ACE Inhibitor',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Short-acting active ACEi prototype (NOT a prodrug); watch dry cough, angioedema, first-dose hypotension, hyperkalaemia — ABSOLUTE CI in pregnancy & bilateral RAS!',
    moaPD:
      'Directly inhibits Angiotensin-Converting Enzyme (ACE) → ↓ Angiotensin II (vasodilation, ↓ aldosterone, efferent glomerular arteriolar dilation) AND prevents bradykinin breakdown (explaining cough/angioedema).',
    pk: {
      absorption: 'Rapid oral absorption (~75%; food slightly lowers absorption); short-acting (BD/TDS dosing).',
      distribution: 'Active drug directly (NOT a prodrug, unlike Enalapril/Ramipril!).',
      metabolism: 'Partial hepatic disulfide conjugation (~50%).',
      elimination: 'Predominantly renal excretion (~50% unchanged — adjust in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~2 hours (short-acting)',
    },
    indications: [
      'Hypertension and hypertensive urgency (sublingual/oral rapid onset)',
      'Heart failure (HFrEF), post-MI remodelling prevention, and diabetic nephropathy',
    ],
    adrs: {
      common: [
        'Persistent dry tickly cough (bradykinin — switch to ARB)',
        'First-dose hypotension (start low at night), dizziness, and metallic taste/rash (sulfhydryl group)',
      ],
      redFlag: [
        'Bradykinin-mediated ANGIOEDEMA (airway emergency!)',
        'Hyperkalaemia and acute kidney injury (bilateral renal artery stenosis or Triple Whammy)',
        'Severe teratogenicity: fetal renal dysplasia, oligohydramnios (Potter sequence), skull hypoplasia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs + Diuretics ("Triple Whammy")',
        severity: 'major',
        mechanism: 'Afferent constriction (NSAID) + efferent dilation (ACEi) + volume depletion → AKI.',
        management: 'Avoid NSAIDs and counsel sick-day rules.',
      },
      {
        interactingDrug: 'Spironolactone / K+ Supplements / Lithium',
        severity: 'major',
        mechanism: 'Additive hyperkalaemia; impairs renal lithium clearance.',
        management: 'Monitor serum K+, creatinine, and lithium levels closely.',
      },
    ],
    contraindications: [
      'Pregnancy (ABSOLUTE CI — fetal renal/skull defects, oligohydramnios)',
      'Bilateral renal artery stenosis (or stenosis in a solitary kidney)',
      'History of angioedema or severe hyperkalaemia (>5.5 mmol/L)',
    ],
    antidoteOrMonitoring:
      'Start low at bedtime to prevent first-dose hypotension; check Renal Profile (Cr, eGFR, K+) at baseline and 1–2 weeks after starting/titrating.',
    examPearl:
      'Captopril (and Lisinopril) are ACTIVE drugs — all other common ACEi (Enalapril, Ramipril, Perindopril) are hepatic PRODRUGS! Remember the CAPTOPRIL mnemonic: Cough, Angioedema, Potassium↑, Teratogen, Orthostasis, Proteinuria↓, Renal artery stenosis CI, Impaired taste, Leukopenia.',
    highYieldTags: ['ACEi prototype (active)', 'Cough / angioedema / ↑K+', 'Pregnancy & RAS CI'],
  },
  {
    id: 'enalapril',
    genericName: 'Enalapril',
    brandExamples: ['Renitec', 'Vasotec'],
    class: 'ACE Inhibitor (Prodrug)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Long-acting hepatic ACEi prodrug (→ enalaprilat) for HTN, HF, post-MI, and diabetic nephropathy; adjust in CKD, CI in pregnancy & bilateral RAS.',
    moaPD:
      'Hepatic prodrug hydrolyzed by esterases to active enalaprilat, inhibiting ACE to lower Angiotensin II/aldosterone and raise bradykinin.',
    pk: {
      absorption: 'Oral bioavailability ~60% (unaffected by food); IV enalaprilat available.',
      distribution: 'Enalaprilat ~50% protein bound.',
      metabolism: 'Hepatic esterase activation to enalaprilat (no CYP450).',
      elimination: 'Predominantly renal excretion (adjust dose in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~11 hours (OD or BD dosing)',
    },
    indications: [
      'Hypertension',
      'Heart failure (HFrEF — SOLVD/CONSENSUS mortality benefit), post-MI, and diabetic nephropathy',
    ],
    adrs: {
      common: [
        'Dry bradykinin cough and first-dose hypotension',
        'Mild hyperkalaemia and dizziness',
      ],
      redFlag: [
        'Angioedema, severe hyperkalaemia, AKI in bilateral RAS, and fetal toxicity in pregnancy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs / Spironolactone / K+ Supplements / Lithium',
        severity: 'major',
        mechanism: 'Triple Whammy AKI, severe hyperkalaemia, and lithium toxicity.',
        management: 'Avoid NSAIDs/K+ supplements; check RP at 1–2 weeks.',
      },
    ],
    contraindications: [
      'Pregnancy, bilateral renal artery stenosis, angioedema history, and severe hyperkalaemia',
    ],
    antidoteOrMonitoring:
      'Adjust dose in CKD; monitor serum K+, creatinine, and BP 1–2 weeks after initiation.',
    examPearl:
      'Enalapril is a long-acting hepatic prodrug (→ enalaprilat) lacking Captopril’s sulfhydryl rash/taste ADRs while carrying the exact same ACEi cough, angioedema, ↑K+, and pregnancy CIs.',
    highYieldTags: ['ACEi prodrug (OD)', 'HF & diabetic nephropathy', 'Adjust in CKD'],
  },
  {
    id: 'ramipril',
    genericName: 'Ramipril',
    brandExamples: ['Tritace', 'Altace'],
    class: 'ACE Inhibitor (Prodrug)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Long-acting OD ACEi prodrug (→ ramiprilat) with strong post-MI and high-CV-risk protection (HOPE trial); adjust in CKD.',
    moaPD:
      'Hepatic prodrug converted to potent active ramiprilat, inhibiting tissue and plasma ACE to lower Ang II/aldosterone and dilate efferent glomerular arterioles.',
    pk: {
      absorption: 'Well absorbed orally (~50–60%).',
      distribution: 'High tissue ACE affinity.',
      metabolism: 'Hepatic esterase hydrolysis to active ramiprilat.',
      elimination: 'Renal (~60%) and fecal (~40%) — adjust dose in CKD.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '13–17 hours (once daily)',
    },
    indications: [
      'Hypertension and cardiovascular event prevention in high-risk patients',
      'Heart failure, post-MI LV dysfunction, and diabetic nephropathy',
    ],
    adrs: {
      common: [
        'Dry cough, dizziness, and first-dose hypotension',
      ],
      redFlag: [
        'Angioedema, hyperkalaemia, AKI in bilateral RAS, and pregnancy teratogenicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs / Spironolactone / K+ Supplements / Lithium',
        severity: 'major',
        mechanism: 'Additive hyperkalaemia, Triple Whammy AKI, and lithium accumulation.',
        management: 'Avoid NSAIDs/K+ supplements; monitor RP and K+ closely.',
      },
    ],
    contraindications: [
      'Pregnancy, bilateral renal artery stenosis, angioedema history, and severe hyperkalaemia',
    ],
    antidoteOrMonitoring:
      'Start low at night; monitor Renal Profile (Cr, eGFR, K+) at baseline and 1–2 weeks; adjust in CKD.',
    examPearl:
      'Ramipril is a long-acting OD ACEi prodrug widely used post-MI and in diabetic nephropathy — same class CIs as Captopril (pregnancy, bilateral RAS, angioedema, severe ↑K+).',
    highYieldTags: ['ACEi prodrug (OD)', 'Post-MI & CKD protection', 'Cough / angioedema'],
  },
  {
    id: 'hydrochlorothiazide',
    genericName: 'Hydrochlorothiazide',
    brandExamples: ['Esidrex', 'Microzide'],
    class: 'Diuretic — Thiazide (Distal Convoluted Tubule)',
    systems: ['CVS', 'URS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      '1st-line DCT NCC inhibitor for HTN & Ca2+ stone prevention; causes "Hyper-GLUC" (↑glucose, lipids, urate/gout, Ca2+) + ↓K+/↓Na+/↓Mg2+ alkalosis.',
    moaPD:
      'Competitively inhibits the Na+/Cl− cotransporter (NCC) in the early distal convoluted tubule (DCT) → moderate natriuresis & vasodilation, while ENHANCING Ca2+ reabsorption via the basolateral Na+/Ca2+ exchanger.',
    pk: {
      absorption: 'Oral bioavailability ~65–70%; onset 2 h, duration 6–12 h.',
      distribution: 'Distributed in extracellular fluid; crosses placenta.',
      metabolism: 'Not metabolized.',
      elimination: 'Excreted unchanged in urine via active proximal tubular secretion (ineffective if eGFR < 30 mL/min!).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '6–15 hours',
    },
    indications: [
      '1st-line essential hypertension (low dose)',
      'Mild heart failure, oedema, and nephrotic syndrome',
      'Idiopathic hypercalciuria / calcium kidney stone prevention (retains Ca2+ in blood, lowers urine Ca2+!)',
    ],
    adrs: {
      common: [
        '"Hyper-GLUC": HyperGlycaemia, hyperLipidaemia, hyperUricaemia (gout), hyperCalcaemia',
        'Hypokalaemia, hyponatraemia, hypomagnesaemia, and hypokalaemic metabolic alkalosis',
      ],
      redFlag: [
        'Severe hyponatraemia (confusion/seizures, esp. elderly women) and severe hypokalaemia (arrhythmias/digoxin toxicity)',
        'Acute gout flares, pancreatitis, and sulfonamide hypersensitivity / photosensitivity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Digoxin',
        severity: 'major',
        mechanism: 'Thiazide-induced hypokalaemia and hypomagnesaemia precipitate fatal digoxin arrhythmias.',
        management: 'Monitor serum K+ closely and pair with ACEi/ARB or K+-sparing agent.',
      },
      {
        interactingDrug: 'Lithium / NSAIDs',
        severity: 'major',
        mechanism: 'Increases proximal Na+/Li+ reabsorption → lithium toxicity; NSAIDs blunt diuresis & cause AKI.',
        management: 'Monitor lithium levels closely and avoid NSAIDs.',
      },
    ],
    contraindications: [
      'Severe renal failure / anuria (eGFR < 30 mL/min — loses efficacy)',
      'Refractory hypokalaemia, hyponatraemia, hypercalcaemia, or acute/recurrent gout',
    ],
    antidoteOrMonitoring:
      'Monitor serum Na+, K+, Mg2+, Ca2+, uric acid, fasting glucose, lipids, and renal profile.',
    examPearl:
      'Remember "Hyper-GLUC" for Thiazides (↑ Glucose, ↑ Lipids, ↑ Uric acid [gout], ↑ Calcium) + ↓ Na+, ↓ K+, ↓ Mg2+! Because thiazides RETAIN Ca2+, they prevent calcium kidney stones (opposite of Loop diuretics which lose Ca2+)!',
    highYieldTags: ['DCT NCC inhibitor', 'Hyper-GLUC & ↓K+/↓Na+', 'Prevents Ca2+ stones'],
  },
  {
    id: 'indapamide',
    genericName: 'Indapamide',
    brandExamples: ['Natrilix'],
    class: 'Diuretic — Thiazide-Like',
    systems: ['CVS', 'URS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Thiazide-like NCC diuretic with direct vasodilation and milder metabolic disturbance; preferred 1st-line HTN option in elderly & diabetic patients.',
    moaPD:
      'Inhibits NCC in the DCT to lower plasma volume AND exerts direct arterial vasodilatory effects reducing TPR, with less hyperglycaemia and dyslipidaemia than classic thiazides.',
    pk: {
      absorption: 'Rapid and complete oral absorption (~93%); sustained-release OD.',
      distribution: 'Highly lipophilic; concentrates in vascular smooth muscle and RBCs.',
      metabolism: 'Extensive hepatic metabolism.',
      elimination: 'Renal (~60–70% as metabolites) and fecal (~20%).',
      cypNotes: 'Minimal CYP450 interactions.',
      halfLife: '14–18 hours (once daily)',
    },
    indications: [
      '1st-line essential hypertension (preferred thiazide-like diuretic in elderly and diabetic patients)',
    ],
    adrs: {
      common: [
        'Mild hypokalaemia, hyponatraemia, and dizziness (milder glucose/lipid impact than HCTZ)',
      ],
      redFlag: [
        'Severe hyponatraemia, hypokalaemia (QT prolongation), hyperuricaemia/gout, and sulfonamide allergy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Lithium / Digoxin / QT-Prolonging Drugs',
        severity: 'major',
        mechanism: 'Raises lithium levels; hypokalaemia triggers digoxin toxicity and Torsades de Pointes.',
        management: 'Monitor serum K+, Na+, and lithium closely.',
      },
    ],
    contraindications: [
      'Severe renal or hepatic failure, refractory hypokalaemia, or severe sulfonamide allergy',
    ],
    antidoteOrMonitoring:
      'Monitor serum Na+, K+, renal profile, and BP.',
    examPearl:
      'Indapamide is a thiazide-LIKE diuretic favored over Hydrochlorothiazide in elderly and diabetic hypertension because it delivers strong 24-h BP reduction with fewer glucose/lipid disturbances!',
    highYieldTags: ['Thiazide-like (OD)', 'Preferred in elderly/DM', 'Milder metabolic ADRs'],
  },
  {
    id: 'chlorthalidone',
    genericName: 'Chlorthalidone',
    brandExamples: ['Hygroton'],
    class: 'Diuretic — Thiazide-Like',
    systems: ['CVS', 'URS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Ultra-long-acting thiazide-like DCT diuretic (t½ 40–60 h) for 1st-line HTN and mild HF; same Hyper-GLUC and electrolyte precautions as HCTZ.',
    moaPD:
      'Inhibits the DCT Na+/Cl− cotransporter (NCC), providing potent, sustained 24-to-48-hour natriuresis and peripheral vasodilation.',
    pk: {
      absorption: 'Oral bioavailability ~65%.',
      distribution: 'Strongly binds carbonic anhydrase inside RBCs (very long residence time).',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Excreted primarily unchanged in urine.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '40–60 hours (true sustained OD coverage)',
    },
    indications: [
      '1st-line essential hypertension (strongest CV outcome trial evidence among thiazide-class drugs)',
      'Mild heart failure and oedema',
    ],
    adrs: {
      common: [
        'Hypokalaemia (slightly higher rate than HCTZ), hyponatraemia, hypomagnesaemia',
        'Hyperglycaemia, hyperuricaemia (gout), hyperlipidaemia, and hypercalcaemia',
      ],
      redFlag: [
        'Severe hypokalaemia, hyponatraemia, and gout flares',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Digoxin / Lithium / NSAIDs',
        severity: 'major',
        mechanism: 'Hypokalaemia precipitates digoxin toxicity; raises lithium levels; NSAIDs blunt efficacy.',
        management: 'Monitor serum K+, Na+, and lithium.',
      },
    ],
    contraindications: [
      'Anuria / severe renal failure, refractory hypokalaemia, and acute gout',
    ],
    antidoteOrMonitoring:
      'Monitor serum K+, Na+, renal profile, uric acid, and fasting glucose/lipids.',
    examPearl:
      'Chlorthalidone has a huge 40–60 hour half-life (binds RBC carbonic anhydrase), providing better nighttime BP control than HCTZ — just watch serum K+ closely!',
    highYieldTags: ['Ultra-long thiazide-like', '40–60 h half-life', 'Hyper-GLUC & ↓K+'],
  },
  {
    id: 'isosorbide-mononitrate',
    genericName: 'Isosorbide mononitrate (ISMN)',
    brandExamples: ['Imdur', 'Ismo'],
    class: 'Anti-Anginal — Organic Nitrate',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Long-acting oral organic nitrate (100% bioavailability, no first-pass) for CIHD angina prophylaxis; requires daily 8–12 h nitrate-free interval & CI with Sildenafil!',
    moaPD:
      'Active organic nitrate metabolite that releases Nitric Oxide (NO) → activates guanylyl cyclase → ↑ cGMP → predominantly venous dilation (↓ preload & myocardial O2 demand) plus coronary vasodilation.',
    pk: {
      absorption: 'Complete ~100% oral bioavailability (bypasses hepatic first-pass!).',
      distribution: 'Wide vascular distribution.',
      metabolism: 'Hepatic denitration and glucuronidation to inactive metabolites.',
      elimination: 'Renal excretion of inactive conjugates.',
      cypNotes: 'No CYP450 interactions; fatal pharmacodynamic cGMP synergy with PDE5 inhibitors!',
      halfLife: '4–5 hours (asymmetric BD or OD MR dosing for nitrate-free window)',
    },
    indications: [
      'Prophylaxis / maintenance therapy of chronic ischaemic heart disease (CIHD) / stable angina (NOT for acute attack relief!)',
    ],
    adrs: {
      common: [
        'Throbbing vascular headache, facial flushing, dizziness, and orthostatic hypotension',
        'Reflex tachycardia (often paired with a β-blocker)',
      ],
      redFlag: [
        'Catastrophic refractory hypotension with PDE5 inhibitors (Sildenafil/Tadalafil)',
        'Nitrate tolerance (tachyphylaxis) if dosed symmetrically around the clock without an 8–12 h nitrate-free interval!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil, Vardenafil)',
        severity: 'major',
        mechanism: 'Massive cGMP accumulation → lethal refractory hypotension and MI.',
        management: 'ABSOLUTE contraindication!',
      },
    ],
    contraindications: [
      'Concurrent PDE5 inhibitor use',
      'Severe hypotension, HOCM, severe aortic stenosis, or right ventricular MI',
    ],
    antidoteOrMonitoring:
      'Prescribe asymmetric dosing (e.g., 8 AM & 2 PM, or OD morning modified-release) to guarantee an 8–12 hour overnight nitrate-free period preventing tolerance.',
    examPearl:
      'ISMN is already the active metabolite of ISDN — ~100% oral bioavailability (no first-pass). Always enforce an 8–12 h daily nitrate-free window to prevent sulfhydryl-depletion tolerance!',
    highYieldTags: ['Long-acting CIHD nitrate', 'Nitrate-free window', 'PDE5 inhibitor CI'],
  },
  {
    id: 'isosorbide-dinitrate',
    genericName: 'Isosorbide dinitrate (ISDN)',
    brandExamples: ['Isordil'],
    class: 'Anti-Anginal — Organic Nitrate',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Organic nitrate (SL or oral) for CIHD angina & HFrEF (with Hydralazine); undergoes hepatic first-pass to ISMN — CI with PDE5 inhibitors.',
    moaPD:
      'Releases Nitric Oxide (NO) → ↑ cGMP → smooth muscle venodilation (↓ preload & wall stress) and epicardial coronary artery dilation.',
    pk: {
      absorption: 'Sublingual (rapid onset) or oral (~25% bioavailability due to hepatic first-pass conversion to active ISMN).',
      distribution: 'Wide vascular distribution.',
      metabolism: 'Hepatic denitration to active 2- and 5-isosorbide mononitrate.',
      elimination: 'Renal excretion of conjugates.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Parent ~1 h (active ISMN 4–5 h)',
    },
    indications: [
      'Chronic ischaemic heart disease (CIHD) / angina prophylaxis (oral) and acute relief (SL)',
      'HFrEF combined with Hydralazine (mortality benefit when ACEi/ARB intolerant)',
    ],
    adrs: {
      common: [
        'Headache, flushing, postural hypotension, and reflex tachycardia',
      ],
      redFlag: [
        'Profound refractory hypotension with PDE5 inhibitors (Sildenafil/Tadalafil)',
        'Nitrate tolerance without daily nitrate-free period',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil)',
        severity: 'major',
        mechanism: 'Synergistic cGMP surge causing life-threatening hypotension.',
        management: 'ABSOLUTE contraindication!',
      },
    ],
    contraindications: [
      'Concurrent PDE5 inhibitors, severe hypotension, RV infarction, HOCM, or severe aortic stenosis',
    ],
    antidoteOrMonitoring:
      'Ensure daily nitrate-free interval; monitor BP and headache.',
    examPearl:
      'ISDN + Hydralazine is the classic HFrEF vasodilator combo (ISDN cuts preload, Hydralazine cuts afterload) — remember ISDN undergoes first-pass conversion to active ISMN!',
    highYieldTags: ['CIHD organic nitrate', 'First-pass → ISMN', 'PDE5 inhibitor CI'],
  },
  {
    id: 'verapamil',
    genericName: 'Verapamil',
    brandExamples: ['Isoptin', 'Calan'],
    class: 'Calcium Channel Blocker — Non-DHP',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Cardio-predominant non-DHP CCB for angina (incl. Prinzmetal), HTN & SVT/AF; signature ADR is CONSTIPATION — NEVER combine with β-blockers!',
    moaPD:
      'Blocks cardiac and vascular L-type voltage-gated Ca2+ channels (strongest cardiac SA/AV nodal & myocardial selectivity among CCBs) → ↓ HR, ↓ AV conduction, ↓ contractility, and ↓ afterload.',
    pk: {
      absorption: 'Oral (>90% absorbed, ~20–35% bioavailability due to heavy first-pass); also IV for SVT.',
      distribution: '~90% protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 metabolism (to active norverapamil).',
      elimination: 'Renal (~70% as metabolites) and fecal.',
      cypNotes: 'Potent CYP3A4 & P-gp INHIBITOR — markedly raises Digoxin, Simvastatin, and Cyclosporine levels!',
      halfLife: '4–12 hours',
    },
    indications: [
      'Stable, unstable, and Prinzmetal (vasospastic) angina maintenance',
      'Hypertension',
      'Supraventricular tachycardia (SVT) and rate control in atrial fibrillation/flutter',
    ],
    adrs: {
      common: [
        'CONSTIPATION (signature Verapamil ADR — blocks GI smooth muscle Ca2+ channels!)',
        'Ankle oedema, headache, hypotension, and gingival hyperplasia',
      ],
      redFlag: [
        'Severe bradycardia, 2nd/3rd-degree AV block, and asystole (especially with β-blockers!)',
        'Decompensation of heart failure (HFrEF — potent negative inotrope!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Beta-Blockers (Propranolol, Atenolol, Metoprolol)',
        severity: 'major',
        mechanism: 'Additive cardiac depression of SA/AV nodes and contractility → severe bradycardia, heart block, or cardiac arrest!',
        management: 'AVOID concurrent prescribing (especially IV Verapamil with any β-blocker!).',
      },
      {
        interactingDrug: 'Digoxin / Simvastatin / Cyclosporine',
        severity: 'major',
        mechanism: 'P-gp and CYP3A4 inhibition increases Digoxin levels (~50–70%) and statin myopathy risk.',
        management: 'Reduce Digoxin dose and cap Simvastatin at 10 mg/day.',
      },
    ],
    contraindications: [
      'Bradycardia, sick sinus syndrome, 2nd/3rd-degree AV block, or WPW with atrial fibrillation',
      'Heart failure with reduced ejection fraction (HFrEF) or cardiogenic shock',
    ],
    antidoteOrMonitoring:
      'Monitor HR, BP, ECG PR interval, and bowel habits. Overdose: IV Calcium gluconate/chloride, IV fluids, vasopressors, high-dose insulin-euglycemia.',
    examPearl:
      'Verapamil = "Very-cardiac + Very-constipating": strongest cardiac L-type Ca2+ blocker (NEVER give in HFrEF or with β-blockers!) and blocks P-gp/CYP3A4 (raises Digoxin & Simvastatin)!',
    highYieldTags: ['Non-DHP CCB prototype', 'Constipation & AV block', 'Avoid β-blockers & HFrEF'],
  },
  {
    id: 'diltiazem',
    genericName: 'Diltiazem',
    brandExamples: ['Herbesser', 'Cardizem'],
    class: 'Calcium Channel Blocker — Non-DHP',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Balanced cardiac/vascular non-DHP CCB for angina (incl. Prinzmetal), HTN, and AF rate control; CI in heart block/HFrEF and avoid β-blockers.',
    moaPD:
      'Blocks cardiac and vascular L-type Ca2+ channels (intermediate between Verapamil and DHPs) → ↓ HR, ↓ AV conduction, ↓ contractility, and arterial/coronary vasodilation.',
    pk: {
      absorption: 'Oral (~40% bioavailability due to first-pass; SR/CD formulations) and IV (acute AF rate control).',
      distribution: '~70–80% protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 metabolism.',
      elimination: 'Fecal (~65%) and renal (~35%).',
      cypNotes: 'Moderate CYP3A4 inhibitor — elevates Simvastatin, Cyclosporine, and Carbamazepine.',
      halfLife: '3–6 hours (SR/CD allows OD/BD)',
    },
    indications: [
      'Stable, unstable, and Prinzmetal (vasospastic) angina maintenance',
      'Hypertension',
      'Atrial fibrillation / flutter ventricular rate control and SVT',
    ],
    adrs: {
      common: [
        'Peripheral ankle oedema, headache, dizziness, and flushing (less constipation than Verapamil)',
      ],
      redFlag: [
        'Bradycardia, AV heart block, hypotension, and HFrEF decompensation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Beta-Blockers',
        severity: 'major',
        mechanism: 'Additive SA/AV nodal suppression and myocardial depression.',
        management: 'Avoid concurrent prescribing or monitor ECG/HR closely if specialist-directed.',
      },
      {
        interactingDrug: 'Simvastatin / Cyclosporine / Carbamazepine',
        severity: 'major',
        mechanism: 'CYP3A4 inhibition increases statin rhabdomyolysis and CNI nephrotoxicity.',
        management: 'Cap Simvastatin at 10 mg/day and monitor Cyclosporine troughs.',
      },
    ],
    contraindications: [
      'Severe bradycardia, sick sinus syndrome, 2nd/3rd-degree AV block, and HFrEF',
    ],
    antidoteOrMonitoring:
      'Monitor HR, BP, and ECG PR interval; overdose managed with IV calcium, fluids, and high-dose insulin-euglycemia.',
    examPearl:
      'Diltiazem sits right between Verapamil (most cardiac) and Nifedipine/Amlodipine (most vascular) — great for Prinzmetal angina and AF rate control, but still avoid in HFrEF and with β-blockers!',
    highYieldTags: ['Non-DHP CCB', 'Prinzmetal & AF rate', 'Avoid β-blockers & HFrEF'],
  },
  {
    id: 'nifedipine',
    genericName: 'Nifedipine',
    brandExamples: ['Adalat', 'Adalat LA'],
    class: 'Calcium Channel Blocker — Dihydropyridine (DHP)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Vascular-selective DHP CCB prototype for HTN (safe in pregnancy!), angina & Prinzmetal; short-acting form triggers REFLEX TACHYCARDIA (use LA/SR!).',
    moaPD:
      'Selectively blocks vascular smooth muscle L-type Ca2+ channels → potent peripheral and coronary arterial vasodilation (↓ SVR & BP) without directly slowing cardiac AV conduction.',
    pk: {
      absorption: 'Rapid oral absorption (~50% bioavailability); ALWAYS prefer sustained-release (LA/XL) formulations.',
      distribution: '~95% plasma protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 oxidation to inactive metabolites.',
      elimination: 'Renal excretion (~80% as inactive metabolites).',
      cypNotes: 'CYP3A4 substrate — grapefruit juice, azoles, and macrolides markedly increase hypotension!',
      halfLife: 'IR ~2 hours (causes reflex tachycardia spikes!); LA/SR once daily',
    },
    indications: [
      'Hypertension (including 1st-line oral therapy in PREGNANCY!)',
      'Stable, unstable (with β-blocker), and Prinzmetal (vasospastic) angina maintenance',
      'Raynaud phenomenon and tocolysis in preterm labour',
    ],
    adrs: {
      common: [
        'Flushing, throbbing headache, ankle oedema, dizziness, and gingival hyperplasia',
      ],
      redFlag: [
        'Marked REFLEX TACHYCARDIA with immediate-release capsules — can WORSEN angina and precipitate MI! (Never bite/give SL IR Nifedipine for acute HTN!)',
        'Severe hypotension',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Grapefruit Juice, Clarithromycin, Ketoconazole)',
        severity: 'moderate',
        mechanism: 'Inhibits nifedipine clearance → excessive hypotension, flushing, and oedema.',
        management: 'Avoid grapefruit juice and monitor BP closely.',
      },
    ],
    contraindications: [
      'Cardiogenic shock, severe aortic stenosis, and immediate-release monotherapy in unstable angina / acute MI',
    ],
    antidoteOrMonitoring:
      'Always prescribe long-acting (LA/SR) Nifedipine; monitor BP, HR, and ankle oedema.',
    examPearl:
      'Classic MBBS trap: NEVER use short-acting/sublingual Nifedipine for hypertensive crisis or angina — its sudden BP drop triggers reflex tachycardia that worsens myocardial ischaemia! Extended-release Nifedipine is safe in pregnancy HTN.',
    highYieldTags: ['DHP CCB prototype', 'Reflex tachycardia (IR)', 'Pregnancy HTN safe (SR)'],
  },
  {
    id: 'ivabradine',
    genericName: 'Ivabradine',
    brandExamples: ['Procoralan', 'Corlanor'],
    class: 'Anti-Anginal — If Channel Antagonist',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Pure SA-node funny current (If) blocker lowering HR ONLY in sinus rhythm without lowering BP or contractility; signature ADR is luminous visual phenomena (phosphenes).',
    moaPD:
      'Selectively inhibits the hyperpolarization-activated cyclic nucleotide-gated "funny" current (If) in sinoatrial (SA) nodal pacemaker cells → slows Phase 4 spontaneous diastolic depolarization → pure HR reduction with ZERO negative inotropy or hypotension.',
    pk: {
      absorption: 'Oral bioavailability ~40% (take WITH meals to enhance absorption).',
      distribution: '~70% protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 oxidation.',
      elimination: 'Balanced renal and fecal excretion.',
      cypNotes: 'CYP3A4 substrate — strong inhibitors (azoles, clarithromycin, diltiazem/verapamil) are CONTRAINDICATED!',
      halfLife: 'Effective t½ ~6 hours (BD dosing)',
    },
    indications: [
      'Chronic ischaemic heart disease (CIHD) / stable angina in sinus rhythm (when β-blockers contraindicated or HR remains ≥70 bpm)',
      'Chronic HFrEF in sinus rhythm with resting HR ≥70–75 bpm despite maximally tolerated β-blocker',
    ],
    adrs: {
      common: [
        'Luminous visual phenomena / PHOSPHENES (transient bright flashes in visual field — inhibits retinal Ih channels!)',
      ],
      redFlag: [
        'Symptomatic sinus bradycardia and increased risk of atrial fibrillation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Ketoconazole, Clarithromycin) & Verapamil/Diltiazem',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance and adds severe SA nodal depression.',
        management: 'CONTRAINDICATED together.',
      },
    ],
    contraindications: [
      'Atrial fibrillation / non-sinus rhythm (ineffective — acts ONLY on SA node!)',
      'Resting HR < 60–70 bpm, sick sinus syndrome, acute MI, pregnancy, or strong CYP3A4 inhibitors',
    ],
    antidoteOrMonitoring:
      'Verify sinus rhythm and resting HR before starting and at follow-up; warn patient about transient visual brightness while driving at night.',
    examPearl:
      'Ivabradine blocks SA-node If ("funny") channels → lowers HR cleanly without dropping BP or squeeze, ONLY works in SINUS RHYTHM, and causes transient visual flashes (phosphenes) via retinal Ih channels!',
    highYieldTags: ['SA-node If blocker', 'Sinus rhythm only', 'Phosphenes (visual flashes)'],
  },
  {
    id: 'nicorandil',
    genericName: 'Nicorandil',
    brandExamples: ['Ikorel'],
    class: 'Anti-Anginal — K+ Channel Activator',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Dual-action anti-anginal (ATP-sensitive K+ channel opener + NO nitrate moiety) for CIHD; watch painful mucocutaneous/GI ulcerations and PDE5 inhibitor CI!',
    moaPD:
      'Dual vasodilator: (1) opens vascular ATP-sensitive K+ (KATP) channels → hyperpolarization → arterial dilation (↓ afterload) & ischaemic preconditioning; (2) nitrate moiety raises cGMP → venous dilation (↓ preload).',
    pk: {
      absorption: 'Rapid and complete oral absorption (~75–80%; minimal first-pass).',
      distribution: 'Low protein binding (~25%).',
      metabolism: 'Hepatic denitration into nicotinamide pathway.',
      elimination: 'Renal excretion as metabolites.',
      cypNotes: 'No CYP450 interactions; nitrate component creates absolute CI with PDE5 inhibitors!',
      halfLife: '~1 hour (BD dosing)',
    },
    indications: [
      'Chronic ischaemic heart disease (CIHD) / stable angina (2nd-line prophylaxis when β-blocker/CCB insufficient or intolerant)',
    ],
    adrs: {
      common: [
        'Vascular headache (common initially), flushing, dizziness, and hypotension',
      ],
      redFlag: [
        'Refractory painful oral, perianal, GI, or ocular ULCERATIONS (can progress to GI perforation — STOP immediately if persistent ulcers develop!)',
        'Severe hypotension with PDE5 inhibitors',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil)',
        severity: 'major',
        mechanism: 'Nitrate moiety synergizes with PDE5 blockade → severe refractory hypotension.',
        management: 'ABSOLUTE contraindication!',
      },
      {
        interactingDrug: 'NSAIDs / Aspirin / Corticosteroids',
        severity: 'moderate',
        mechanism: 'Increases risk of GI ulceration and perforation.',
        management: 'Monitor closely for persistent oral/GI/perianal ulcers.',
      },
    ],
    contraindications: [
      'Concurrent PDE5 inhibitors, cardiogenic shock, hypotension, or acute pulmonary oedema',
    ],
    antidoteOrMonitoring:
      'Warn patient to report persistent mouth, perianal, or skin ulcers immediately (only heal once Nicorandil is stopped!).',
    examPearl:
      'Nicorandil = K+ channel activator (dilates arteries) + Nitrate group (dilates veins) for CIHD — remember its two exam buzzwords: CI with Sildenafil AND refractory oral/perianal/GI ulcers!',
    highYieldTags: ['KATP channel activator', 'Dual arterial + venous', 'Oral/GI ulcers & PDE5 CI'],
  },
  {
    id: 'trimetazidine',
    genericName: 'Trimetazidine',
    brandExamples: ['Vastarel MR'],
    class: 'Anti-Anginal — Metabolic Agent',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Myocardial metabolic modulator (blocks fatty acid β-oxidation → shifts to O2-efficient glucose oxidation) for CIHD without altering HR or BP; CI in Parkinson’s!',
    moaPD:
      'Inhibits long-chain 3-ketoacyl-CoA thiolase (3-KAT) in myocardial mitochondria → shifts cardiac energy metabolism away from oxygen-expensive free fatty acid β-oxidation toward more O2-efficient glucose oxidation without affecting HR or BP.',
    pk: {
      absorption: 'Rapid oral absorption (MR tablet BD with meals).',
      distribution: 'Low plasma protein binding (~16%).',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Excreted >60–80% unchanged by the kidneys (CI if CrCl < 30 mL/min!).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '6–7 hours',
    },
    indications: [
      'Add-on symptomatic therapy for chronic ischaemic heart disease (CIHD) / stable angina (haemodynamically neutral)',
    ],
    adrs: {
      common: [
        'Mild dizziness, headache, and GI upset (nausea, dyspepsia)',
      ],
      redFlag: [
        'Drug-induced PARKINSONISM / extrapyramidal symptoms (tremor, akinesia, gait instability — usually reversible on stopping!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antipsychotics / Metoclopramide',
        severity: 'moderate',
        mechanism: 'Additive risk of extrapyramidal / parkinsonian symptoms.',
        management: 'Avoid in patients with movement disorders and stop if tremor/rigidity appears.',
      },
    ],
    contraindications: [
      'Parkinson’s disease, parkinsonian symptoms, tremor, or restless legs syndrome',
      'Severe renal impairment (CrCl < 30 mL/min)',
    ],
    antidoteOrMonitoring:
      'Check renal function before starting and monitor elderly patients for new tremor or gait stiffness.',
    examPearl:
      'Trimetazidine shifts ischaemic heart cells from fatty acids to O2-efficient glucose (ZERO effect on HR or BP!) — key contraindication is PARKINSON’S DISEASE (can trigger/worsen parkinsonism)!',
    highYieldTags: ['3-KAT metabolic shift', 'Haemodynamically neutral', 'Parkinson’s CI'],
  },
  {
    id: 'ranolazine',
    genericName: 'Ranolazine',
    brandExamples: ['Ranexa'],
    class: 'Anti-Anginal — Sodium Current Inhibitor',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Late cardiac Na+ current (INa) inhibitor reducing intracellular Ca2+ overload and diastolic wall tension in CIHD without altering HR or BP; watch QTc prolongation & CYP3A4!',
    moaPD:
      'Selectively inhibits the pathological late inward cardiac sodium current (late INa) in ischaemic myocytes → prevents intracellular Na+ and secondary Ca2+ overload → improves diastolic relaxation and reduces myocardial O2 demand without lowering HR or BP.',
    pk: {
      absorption: 'Oral extended-release (BD); ~35–50% bioavailability.',
      distribution: '~62% protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 (major) and CYP2D6 metabolism.',
      elimination: 'Renal (~75% as metabolites) and fecal (~25%).',
      cypNotes: 'CYP3A4 substrate & moderate CYP3A4/P-gp inhibitor — CI with strong CYP3A4 inhibitors/inducers; cap Simvastatin at 20 mg!',
      halfLife: '~7 hours (ER)',
    },
    indications: [
      'Chronic ischaemic heart disease (CIHD) / refractory stable angina (2nd-line add-on; haemodynamically neutral)',
    ],
    adrs: {
      common: [
        'Dizziness, headache, constipation, and nausea',
      ],
      redFlag: [
        'Dose-dependent QTc interval prolongation (check baseline ECG!)',
        'Acute kidney injury in severe CKD',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Ketoconazole, Clarithromycin) & Inducers (Rifampicin)',
        severity: 'major',
        mechanism: 'Drastically alters ranolazine plasma levels and QTc risk.',
        management: 'CONTRAINDICATED together.',
      },
      {
        interactingDrug: 'Simvastatin / Digoxin / Metformin',
        severity: 'moderate',
        mechanism: 'Inhibits CYP3A4/P-gp/OCT2, raising partner drug levels.',
        management: 'Cap Simvastatin ≤20 mg/day and monitor Digoxin/Metformin.',
      },
    ],
    contraindications: [
      'Liver cirrhosis, severe renal impairment, congenital long QT syndrome, or strong CYP3A4 inhibitors/inducers',
    ],
    antidoteOrMonitoring:
      'Check baseline ECG (QTc), renal profile, and CYP3A4 co-medications before starting.',
    examPearl:
      'Ranolazine inhibits the LATE cardiac Na+ current (↓ Ca2+ overload, ↓ diastolic stiffness) without dropping HR or BP — watch for QTc prolongation and CYP3A4 interactions!',
    highYieldTags: ['Late Na+ current block', 'No HR/BP drop', 'QTc & CYP3A4'],
  },
  {
    id: 'clopidogrel',
    genericName: 'Clopidogrel',
    brandExamples: ['Plavix'],
    class: 'Antiplatelet (CIHD Prognostic Agent)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Irreversible P2Y12 ADP receptor blocker (CYP2C19 prodrug) for ACS/PCI/CIHD & stroke prevention; Omeprazole inhibits CYP2C19 activation — use Pantoprazole!',
    moaPD:
      'Hepatic prodrug activated via CYP2C19 into an active thiol metabolite that irreversibly blocks platelet P2Y12 ADP receptors → prevents GPIIb/IIIa activation and platelet aggregation for the platelet’s 7–10 day lifespan.',
    pk: {
      absorption: 'Rapid oral absorption (loading 300–600 mg in ACS, maintenance 75 mg OD).',
      distribution: 'High protein binding (>94%).',
      metabolism: 'Two-step hepatic bioactivation heavily dependent on CYP2C19 (genetic poor metabolizers common in Asians!).',
      elimination: 'Renal (~50%) and fecal (~46%).',
      cypNotes: 'CRITICAL CYP2C19 activation — Omeprazole & Esomeprazole inhibit CYP2C19 and blunt antiplatelet efficacy!',
      halfLife: 'Active metabolite ~30 min (irreversible platelet block lasts 7–10 days)',
    },
    indications: [
      'Prognostic event prevention in CIHD / ACS / post-PCI stenting (dual antiplatelet therapy with Aspirin)',
      'Secondary prevention of ischaemic stroke, TIA, and peripheral arterial disease (or Aspirin-intolerant CAD)',
    ],
    adrs: {
      common: [
        'Easy bruising, epistaxis, and mild dyspepsia',
      ],
      redFlag: [
        'Major haemorrhage (GI bleeding, intracranial haemorrhage)',
        'Rare Thrombotic Thrombocytopenic Purpura (TTP) and neutropenia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Omeprazole / Esomeprazole (CYP2C19 Inhibitors)',
        severity: 'major',
        mechanism: 'Inhibits CYP2C19 conversion of clopidogrel prodrug into active metabolite → stent thrombosis / recurrent MI risk!',
        management: 'AVOID Omeprazole/Esomeprazole — prescribe Pantoprazole for GI gastroprotection instead!',
      },
      {
        interactingDrug: 'Warfarin / DOACs / NSAIDs',
        severity: 'major',
        mechanism: 'Additive major bleeding risk.',
        management: 'Co-prescribe Pantoprazole and minimize duration of triple antithrombotic therapy.',
      },
    ],
    contraindications: [
      'Active pathological bleeding (e.g., active peptic ulcer or intracranial haemorrhage)',
      'Stop 5–7 days before elective major surgery (never stop prematurely after recent coronary stent!)',
    ],
    antidoteOrMonitoring:
      'Monitor for GI/mucosal bleeding and FBC; always pair with Pantoprazole (NOT Omeprazole) when PPI gastroprotection is needed.',
    examPearl:
      'Clopidogrel is an irreversible P2Y12 prodrug activated by CYP2C19 — guaranteed pharmacy trap: NEVER co-prescribe Omeprazole (blocks CYP2C19 activation); choose Pantoprazole instead!',
    highYieldTags: ['Irreversible P2Y12 blocker', 'CYP2C19 prodrug', 'Avoid Omeprazole'],
  },
  {
    id: 'simvastatin',
    genericName: 'Simvastatin',
    brandExamples: ['Zocor'],
    class: 'Lipid-Lowering — Statin (HMG-CoA Reductase Inhibitor)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Lipophilic HMG-CoA reductase inhibitor (give AT NIGHT) with highest SAMS/rhabdomyolysis & CYP3A4 DDI risk; ABSOLUTE CI in pregnancy & active liver disease!',
    moaPD:
      'Competitively inhibits HMG-CoA reductase (rate-limiting enzyme of hepatic cholesterol synthesis) → ↓ intracellular hepatocyte cholesterol → SREBP-2 upregulates hepatic LDL receptors → ↑ plasma LDL clearance (give at night because peak endogenous cholesterol synthesis is nocturnal).',
    pk: {
      absorption: 'Lactone prodrug orally (~5% bioavailability due to high hepatic extraction); give at NIGHT.',
      distribution: 'Highly lipophilic (higher skeletal muscle penetration → highest SAMS risk among statins!).',
      metabolism: 'Extensive hepatic CYP3A4 metabolism.',
      elimination: 'Predominantly biliary/fecal (~60%).',
      cypNotes: 'HIGHLY sensitive CYP3A4 substrate — macrolides, azoles, PIs, amiodarone, verapamil, amlodipine, and grapefruit juice spike rhabdomyolysis risk!',
      halfLife: '~2–3 hours (short t½ → MUST take at night!)',
    },
    indications: [
      '1st-choice drug class for familial hypercholesterolaemia',
      'Primary and secondary ASCVD prevention (CAD, stroke, diabetes)',
    ],
    adrs: {
      common: [
        'Statin-Associated Muscle Symptoms (SAMS): myalgia (normal CK), mild headache, GI upset',
        'Asymptomatic transaminitis and modest increased risk of new-onset T2DM',
      ],
      redFlag: [
        'Myositis (↑ CK) and RHABDOMYOLYSIS (severe muscle pain, dark tea-coloured urine, CK > 10× ULN, AKI — STOP immediately + aggressive IV fluids!)',
        'Hepatotoxicity (stop if ALT/AST > 3× ULN)',
        'Teratogenicity (absolute CI in pregnancy & lactation)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Clarithromycin, Erythromycin, Ketoconazole, Itraconazole, HIV PIs, Grapefruit Juice)',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance → massive simvastatin levels and fatal rhabdomyolysis!',
        management: 'CONTRAINDICATED together (hold simvastatin during macrolide/azole courses).',
      },
      {
        interactingDrug: 'Fibrates (Gemfibrozil/Fenofibrate) / Amiodarone / Amlodipine / Verapamil',
        severity: 'major',
        mechanism: 'Additive myotoxicity and CYP3A4 competition.',
        management: 'Avoid combining with fibrates; cap Simvastatin at ≤20 mg with Amlodipine/Amiodarone (≤10 mg with Verapamil/Diltiazem).',
      },
    ],
    contraindications: [
      'Active liver disease or unexplained persistent transaminase elevation',
      'Pregnancy (ABSOLUTE CI) and lactation',
      'Concurrent strong CYP3A4 inhibitors or Gemfibrozil',
    ],
    antidoteOrMonitoring:
      'Baseline LFTs and fasting lipid panel; check CK immediately if muscle pain/weakness or dark urine occurs (rhabdomyolysis = STOP statin + vigorous IV 0.9% saline!).',
    examPearl:
      'Why give Simvastatin/Lovastatin AT NIGHT? Short half-life (~2–3 h) matches nocturnal peak hepatic cholesterol synthesis! Lipophilic Simvastatin has the HIGHEST CYP3A4 DDI and rhabdomyolysis risk — STOP + IV fluids if rhabdomyolysis occurs!',
    highYieldTags: ['HMG-CoA reductase (night)', 'SAMS / rhabdomyolysis', 'CYP3A4 & pregnancy CI'],
  },
  {
    id: 'atorvastatin',
    genericName: 'Atorvastatin',
    brandExamples: ['Lipitor'],
    class: 'Lipid-Lowering — Statin (HMG-CoA Reductase Inhibitor)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'High-intensity long-acting statin (any time of day) for ASCVD & familial hypercholesterolaemia; watch high-dose SAMS, transaminitis, CYP3A4 DDIs & pregnancy CI.',
    moaPD:
      'Potently inhibits HMG-CoA reductase → upregulates hepatic LDL receptor expression → achieves >50% LDL-C reduction at high doses (40–80 mg) plus plaque-stabilizing pleiotropic benefits.',
    pk: {
      absorption: 'Oral (active acid form — long t½ allows dosing ANY time of day).',
      distribution: 'Lipophilic; >98% protein bound.',
      metabolism: 'Hepatic CYP3A4 metabolism to active ortho/para-hydroxylated metabolites.',
      elimination: 'Predominantly biliary/fecal (<2% renal — safe in CKD!).',
      cypNotes: 'CYP3A4 substrate (less vulnerable than Simvastatin, still watch macrolides, azoles, PIs, grapefruit juice).',
      halfLife: '~14 hours (active inhibitory t½ 20–30 hours)',
    },
    indications: [
      'High-intensity secondary prevention in ACS / CAD / ischaemic stroke',
      'Primary ASCVD prevention and familial hypercholesterolaemia',
    ],
    adrs: {
      common: [
        'Asymptomatic mild transaminitis and myalgia',
        'Slight increased risk of new-onset T2DM',
      ],
      redFlag: [
        'SAMS / myositis / rhabdomyolysis (higher risk at high dose 80 mg or with CYP3A4 inhibitors/fibrates)',
        'Hepatotoxicity and teratogenicity (CI in pregnancy/lactation)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Clarithromycin, Azoles, HIV PIs, Grapefruit Juice) & Fibrates',
        severity: 'major',
        mechanism: 'Elevates atorvastatin levels and raises myopathy/rhabdomyolysis risk.',
        management: 'Use lower dose or hold during strong inhibitor therapy; avoid combining with gemfibrozil.',
      },
    ],
    contraindications: [
      'Active liver disease, pregnancy (ABSOLUTE CI), and lactation',
    ],
    antidoteOrMonitoring:
      'Check baseline lipids and LFTs; check CK if unexplained muscle pain/weakness develops; no renal dose adjustment needed in CKD.',
    examPearl:
      'Atorvastatin (and Rosuvastatin) have long half-lives so they can be taken ANY time of day and achieve high-intensity (>50%) LDL lowering — plus Atorvastatin needs NO renal adjustment in CKD!',
    highYieldTags: ['High-intensity statin', 'Any time of day / CKD-safe', 'SAMS & CYP3A4'],
  },
  {
    id: 'lovastatin',
    genericName: 'Lovastatin',
    brandExamples: ['Mevacor'],
    class: 'Lipid-Lowering — Statin (HMG-CoA Reductase Inhibitor)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'First natural lipophilic statin prodrug (give WITH EVENING MEAL); shares Simvastatin’s CYP3A4, SAMS/rhabdomyolysis, liver, and pregnancy precautions.',
    moaPD:
      'Lactone prodrug hydrolyzed to active β-hydroxyacid that inhibits HMG-CoA reductase → upregulates hepatic LDL receptors and LDL clearance.',
    pk: {
      absorption: 'Oral absorption increased by ~50% when taken WITH evening meal.',
      distribution: 'Lipophilic; >95% protein bound.',
      metabolism: 'Extensive hepatic CYP3A4 metabolism.',
      elimination: 'Primarily biliary/fecal (~83%).',
      cypNotes: 'Highly sensitive CYP3A4 substrate (same DDIs as Simvastatin).',
      halfLife: '2–4 hours (evening dosing)',
    },
    indications: [
      'Familial hypercholesterolaemia',
      'Primary and secondary ASCVD prevention',
    ],
    adrs: {
      common: [
        'Myalgia, GI upset, headache, mild transaminitis, and slight T2DM risk',
      ],
      redFlag: [
        'Myositis / rhabdomyolysis (STOP + IV fluids), hepatotoxicity, and pregnancy teratogenicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Macrolides, Azoles, PIs, Grapefruit) & Fibrates',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance → sharp rhabdomyolysis risk.',
        management: 'Contraindicated with strong CYP3A4 inhibitors; avoid fibrate combinations.',
      },
    ],
    contraindications: [
      'Active liver disease, pregnancy (ABSOLUTE CI), lactation, and strong CYP3A4 inhibitors',
    ],
    antidoteOrMonitoring:
      'Take with evening meal; monitor baseline LFTs/lipids and CK if muscle pain develops.',
    examPearl:
      'Lovastatin shares Simvastatin’s lipophilic CYP3A4/SAMS profile and short half-life — take with the evening meal to boost absorption and match nocturnal cholesterol synthesis!',
    highYieldTags: ['Lipophilic CYP3A4 statin', 'Take with evening meal', 'SAMS & pregnancy CI'],
  },
  {
    id: 'rosuvastatin',
    genericName: 'Rosuvastatin',
    brandExamples: ['Crestor'],
    class: 'Lipid-Lowering — Statin (HMG-CoA Reductase Inhibitor)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Most potent hydrophilic high-intensity statin (bypasses CYP3A4 — minimal CYP3A4 DDIs!); start low in Asian patients, CI in pregnancy & active liver disease.',
    moaPD:
      'Potently inhibits HMG-CoA reductase with highest affinity for hepatic OATP1B1 uptake → strongest LDL-C reduction and hepatic LDL receptor upregulation.',
    pk: {
      absorption: 'Oral bioavailability ~20% (any time of day).',
      distribution: 'Hydrophilic (lower skeletal muscle penetration than lipophilic statins; higher plasma exposure in East/Southeast Asians!).',
      metabolism: 'Minimal metabolism (~10% via CYP2C9 — does NOT rely on CYP3A4!).',
      elimination: 'Excreted ~90% unchanged in feces (biliary) and ~10% renal (cap at 10 mg if severe CKD).',
      cypNotes: 'Spares CYP3A4 (safer with macrolides/amlodipine!); Cyclosporine/Gemfibrozil still raise levels via OATP1B1.',
      halfLife: '~19 hours (longest-acting statin)',
    },
    indications: [
      'Familial hypercholesterolaemia and high-intensity primary/secondary ASCVD prevention',
    ],
    adrs: {
      common: [
        'Myalgia, headache, asymptomatic transaminitis, and slight new-onset T2DM risk',
        'Transient mild dipstick proteinuria at 40 mg (tubular, benign)',
      ],
      redFlag: [
        'Myositis / rhabdomyolysis (use lower starting dose 5 mg in Asian patients!)',
        'Hepatotoxicity and pregnancy teratogenicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cyclosporine / Gemfibrozil / Warfarin',
        severity: 'major',
        mechanism: 'OATP1B1 transporter inhibition elevates rosuvastatin; may modestly elevate Warfarin INR.',
        management: 'Cap Rosuvastatin at 5 mg with Cyclosporine; monitor INR with Warfarin.',
      },
    ],
    contraindications: [
      'Active liver disease, pregnancy (ABSOLUTE CI), and lactation',
    ],
    antidoteOrMonitoring:
      'Start at lower dose (5 mg) in Asian patients (higher plasma levels); monitor lipids, baseline LFTs, and muscle symptoms.',
    examPearl:
      'Rosuvastatin is HYDROPHILIC and skips CYP3A4 (ideal when a patient needs Amlodipine or Clarithromycin!) — remember to start low (5 mg) in Asian patients due to ~2× higher plasma exposure!',
    highYieldTags: ['Hydrophilic / spares CYP3A4', 'Most potent statin', 'Start 5 mg in Asians'],
  },
  {
    id: 'fenofibrate',
    genericName: 'Fenofibrate',
    brandExamples: ['Lipanthyl', 'Tricor'],
    class: 'Lipid-Lowering — Fibrate',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'PPAR-α agonist (↑ LPL, ↓ ApoC-III) — drug of choice for severe hypertriglyceridaemia; watch gallstones, reversible Cr rise, and rhabdomyolysis with statins!',
    moaPD:
      'Activates nuclear PPAR-α transcription factor → upregulates lipoprotein lipase (LPL) and ApoA-I/II while inhibiting ApoC-III → markedly accelerates VLDL breakdown and triglyceride clearance (↓ TG 30–50%, ↑ HDL).',
    pk: {
      absorption: 'Prodrug hydrolyzed to active fenofibric acid (micronized formulations well absorbed).',
      distribution: '>99% albumin-bound.',
      metabolism: 'Hepatic UGT glucuronidation (unlike Gemfibrozil, does NOT block statin glucuronidation as strongly).',
      elimination: 'Predominantly renal excretion (~60% — adjust/avoid in severe CKD!).',
      cypNotes: 'Potentiates Warfarin (protein displacement/CYP2C9) and increases statin myopathy risk.',
      halfLife: '~20 hours (once daily)',
    },
    indications: [
      'Drug of choice for severe hypertriglyceridaemia (especially TG > 5.6–10 mmol/L to prevent acute pancreatitis)',
      'Mixed dyslipidaemia when statins alone fail to control severe TG',
    ],
    adrs: {
      common: [
        'Mild GI upset, headache, and reversible slight elevation in serum creatinine',
      ],
      redFlag: [
        'Cholesterol GALLSTONES (↑ biliary cholesterol excretion via ↓ 7α-hydroxylase)',
        'Myopathy and RHABDOMYOLYSIS (especially if combined with statins!)',
        'Hepatotoxicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Statins (Simvastatin, Atorvastatin)',
        severity: 'major',
        mechanism: 'Additive skeletal muscle myotoxicity → increased rhabdomyolysis risk.',
        management: 'Avoid combining unless essential (Fenofibrate is safer than Gemfibrozil if combo required; monitor CK/myalgia closely).',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'major',
        mechanism: 'Displaces warfarin from albumin and potentiates anticoagulation → bleeding.',
        management: 'Reduce warfarin dose and monitor INR closely.',
      },
    ],
    contraindications: [
      'Severe renal impairment (eGFR < 30), active liver disease, pre-existing gallbladder disease, or pregnancy',
    ],
    antidoteOrMonitoring:
      'Monitor fasting lipids (TG), LFTs, renal profile, and CK if muscle symptoms develop.',
    examPearl:
      'Fibrates activate PPAR-α → ↑ LPL & ↓ ApoC-III → #1 drug for HYPERTRIGLYCERIDAEMIA (prevents TG pancreatitis)! Watch out for cholesterol gallstones and avoid stacking with statins (rhabdomyolysis)!',
    highYieldTags: ['PPAR-α agonist (↑LPL)', 'Hypertriglyceridaemia DOC', 'Gallstones & statin DDI'],
  },
  {
    id: 'clofibrate',
    genericName: 'Clofibrate',
    brandExamples: ['Atromid-S'],
    class: 'Lipid-Lowering — Fibrate',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'First-generation PPAR-α fibrate lowering VLDL/triglycerides; historically phased out due to gallstone and myopathy risk — avoid with statins.',
    moaPD:
      'Activates nuclear PPAR-α → stimulates lipoprotein lipase (LPL) and reduces ApoC-III → enhances VLDL catabolism and plasma triglyceride clearance.',
    pk: {
      absorption: 'Rapidly absorbed orally and hydrolyzed to active clofibric acid.',
      distribution: '>95% bound to plasma albumin.',
      metabolism: 'Hepatic glucuronidation.',
      elimination: 'Renal excretion of glucuronide conjugate.',
      cypNotes: 'Displaces warfarin from plasma protein binding; additive myotoxicity with statins.',
      halfLife: '12–22 hours',
    },
    indications: [
      'Hypertriglyceridaemia / type III dysbetalipoproteinaemia (largely replaced by Fenofibrate)',
    ],
    adrs: {
      common: [
        'Nausea, abdominal discomfort, and mild LFT elevation',
      ],
      redFlag: [
        'Cholelithiasis / cholesterol gallstones (classic WHO trial signal)',
        'Myositis / rhabdomyolysis (especially with statins or in renal impairment)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Statins / Warfarin',
        severity: 'major',
        mechanism: 'Additive rhabdomyolysis with statins; warfarin displacement raises INR.',
        management: 'Avoid combining with statins; monitor INR closely.',
      },
    ],
    contraindications: [
      'Gallbladder disease, severe renal or hepatic impairment, and pregnancy',
    ],
    antidoteOrMonitoring:
      'Monitor lipids, LFTs, renal function, and muscle symptoms.',
    examPearl:
      'Clofibrate is the original PPAR-α fibrate prototype — superseded by Fenofibrate due to high gallstone incidence, with the same statin rhabdomyolysis caution.',
    highYieldTags: ['1st-gen PPAR-α fibrate', 'Lowers TG/VLDL', 'Gallstones & statin DDI'],
  },
  {
    id: 'cholestyramine',
    genericName: 'Cholestyramine',
    brandExamples: ['Questran'],
    class: 'Lipid-Lowering — Bile Acid Resin & Antidiarrhoeal Sequestrant',
    systems: ['CVS', 'GIT'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Non-absorbed bile acid resin (↑ hepatic LDL uptake, safe in pregnancy/children!); also treats bile acid diarrhoea & Leflunomide washout — can ↑ TG and blocks drug absorption!',
    moaPD:
      'Positively charged non-absorbed oral resin that binds negatively charged intestinal bile acids in the gut lumen → prevents enterohepatic recirculation → liver converts endogenous cholesterol into new bile acids → upregulates hepatic LDL receptors → ↓ plasma LDL.',
    pk: {
      absorption: 'ZERO systemic absorption (acts exclusively inside the GI lumen!).',
      distribution: 'Confined strictly to the gastrointestinal tract (safe in pregnancy & children!).',
      metabolism: 'Not metabolized.',
      elimination: 'Excreted 100% unchanged in feces bound to bile acids.',
      cypNotes: 'No CYP450 interactions, BUT physically binds and blocks gut absorption of many co-administered drugs!',
      halfLife: 'GI transit time',
    },
    indications: [
      'Hypercholesterolaemia (safe adjunct/alternative in pregnancy & children)',
      'Bile acid diarrhoea (e.g., post-distal ileal resection / Crohn’s disease) and cholestatic pruritus',
      'Accelerated washout antidote for Leflunomide toxicity or pregnancy planning',
    ],
    adrs: {
      common: [
        'Very common GI disturbance: gritty taste, bloating, constipation, flatulence, and nausea',
      ],
      redFlag: [
        'Can INCREASE plasma TRIGLYCERIDES (risk of acute pancreatitis — AVOID in hypertriglyceridaemia!)',
        'Fat-soluble vitamin malabsorption (Vitamins A, D, E, K → bleeding/steatorrhoea with high doses)',
        'Hyperchloraemic metabolic acidosis (exchanges Cl− for bile acids)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Mycophenolate Mofetil (MMF) / Warfarin / Digoxin / Levothyroxine / Thiazides / Fat-Soluble Vitamins',
        severity: 'major',
        mechanism: 'Physically binds co-administered drugs in gut lumen, blocking absorption and enterohepatic recycling.',
        management: 'Administer all other medications at least 1 hour BEFORE or 4–6 hours AFTER Cholestyramine (avoid with MMF!).',
      },
    ],
    contraindications: [
      'Complete biliary obstruction',
      'Severe hypertriglyceridaemia (TG > 4.5–5.6 mmol/L — worsens TG & risks acute pancreatitis!)',
    ],
    antidoteOrMonitoring:
      'Separate all other oral drugs by 1 h before or 4–6 h after dosing; monitor triglycerides and fat-soluble vitamin / INR status.',
    examPearl:
      'Cholestyramine stays 100% inside the gut (safe in pregnancy!), treats hypercholesterolaemia + bile acid diarrhoea + Leflunomide washout — remember its 3 classic traps: (1) raises TG (acute pancreatitis!), (2) depletes Vit A/D/E/K, and (3) blocks absorption of MMF, Warfarin, Digoxin & Levothyroxine!',
    highYieldTags: ['Bile acid resin', '↑ TG (pancreatitis risk)', 'Leflunomide washout & MMF DDI'],
  },
  {
    id: 'colestipol',
    genericName: 'Colestipol',
    brandExamples: ['Colestid'],
    class: 'Lipid-Lowering — Bile Acid Resin & Antidiarrhoeal Sequestrant',
    systems: ['CVS', 'GIT'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Non-absorbed bile acid sequestrant resin lowering LDL and treating bile acid diarrhoea; causes GI bloating/constipation, ↑ TG, and drug-binding DDIs.',
    moaPD:
      'Binds intestinal bile acids and bacterial toxins in the GI lumen without systemic absorption, interrupting enterohepatic recirculation so hepatocytes consume cholesterol to synthesize replacement bile acids → ↑ hepatic LDL uptake.',
    pk: {
      absorption: 'Not absorbed from GI tract.',
      distribution: 'Confined to GI lumen.',
      metabolism: 'None.',
      elimination: '100% fecal excretion.',
      cypNotes: 'No CYP450 activity; physically impairs gut absorption of co-administered drugs.',
      halfLife: 'GI transit time',
    },
    indications: [
      'Hypercholesterolaemia (adjunct or statin-intolerant/pregnancy option)',
      'Bile acid diarrhoea (e.g., distal ileal resection)',
    ],
    adrs: {
      common: [
        'Constipation, bloating, abdominal discomfort, and nausea',
      ],
      redFlag: [
        'Elevation of serum triglycerides (acute pancreatitis risk)',
        'Fat-soluble vitamin (A, D, E, K) malabsorption',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Digoxin / Levothyroxine / MMF / Thiazides',
        severity: 'major',
        mechanism: 'Binds co-administered oral medications in gut lumen.',
        management: 'Give other oral drugs at least 1 hour before or 4 hours after Colestipol.',
      },
    ],
    contraindications: [
      'Complete biliary obstruction and severe hypertriglyceridaemia',
    ],
    antidoteOrMonitoring:
      'Space other medications appropriately; monitor fasting TG and GI tolerance.',
    examPearl:
      'Colestipol shares the exact luminal bile-acid-binding mechanism, pregnancy safety, ↑ TG pancreatitis caution, and 1 h before / 4 h after spacing rule as Cholestyramine.',
    highYieldTags: ['Bile acid sequestrant', 'Bile acid diarrhoea', '↑ TG & drug binding'],
  },
  {
    id: 'ezetimibe',
    genericName: 'Ezetimibe',
    brandExamples: ['Ezetrol', 'Zetia'],
    class: 'Lipid-Lowering — Cholesterol Absorption Inhibitor',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Selective intestinal NPC1L1 cholesterol absorption blocker (~18–20% LDL drop); synergistic add-on to statins with minimal systemic ADRs.',
    moaPD:
      'Selectively inhibits the Niemann-Pick C1-Like 1 (NPC1L1) sterol transporter on small-intestinal brush-border enterocytes, blocking dietary and biliary cholesterol absorption → ↓ hepatic cholesterol delivery → ↑ hepatic LDL receptors.',
    pk: {
      absorption: 'Rapidly absorbed and glucuronidated in gut wall/liver; undergoes enterohepatic recirculation back to brush border.',
      distribution: 'Acts primarily at intestinal brush border; >90% protein bound.',
      metabolism: 'UGT glucuronidation to active ezetimibe-glucuronide (no CYP450!).',
      elimination: 'Predominantly fecal (~78%) and renal (~11%).',
      cypNotes: 'No CYP450 interactions (Cholestyramine blocks its absorption!).',
      halfLife: '~22 hours (once daily)',
    },
    indications: [
      'Hypercholesterolaemia (1st-line non-statin add-on when LDL target not met on max-tolerated statin, or statin-intolerant patients)',
      'Homozygous sitosterolaemia',
    ],
    adrs: {
      common: [
        'Very well tolerated; occasional mild diarrhoea, abdominal pain, or fatigue',
      ],
      redFlag: [
        'Mildly increased transaminases when combined with a statin (rare hepatotoxicity or myalgia)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cholestyramine / Colestipol',
        severity: 'moderate',
        mechanism: 'Bile acid resins bind ezetimibe in gut lumen, slashing bioavailability by ~55%.',
        management: 'Give Ezetimibe ≥2 h before or ≥4 h after bile acid resins.',
      },
      {
        interactingDrug: 'Cyclosporine',
        severity: 'moderate',
        mechanism: 'Markedly increases ezetimibe exposure.',
        management: 'Monitor closely when co-prescribed.',
      },
    ],
    contraindications: [
      'Moderate-to-severe hepatic impairment',
      'Active liver disease or pregnancy when co-prescribed with a statin',
    ],
    antidoteOrMonitoring:
      'Monitor fasting lipid profile and LFTs (when paired with a statin).',
    examPearl:
      'Ezetimibe blocks intestinal NPC1L1 cholesterol absorption without touching CYP450 or fat-soluble vitamins — making it the cleanest add-on to statins (IMPROVE-IT trial)!',
    highYieldTags: ['NPC1L1 blocker', 'Cholesterol absorption', 'Statin add-on'],
  },
  {
    id: 'niacin',
    genericName: 'Niacin (Nicotinic Acid)',
    brandExamples: ['Niaspan'],
    class: 'Lipid-Lowering — Nicotinic Acid',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Most effective agent for raising HDL (↓ adipose lipolysis & ↑ ApoA1); notorious for prostaglandin-mediated FLUSHING (give Aspirin 30 min prior), hyperglycaemia, and gout!',
    moaPD:
      'Inhibits hormone-sensitive lipase in adipose tissue → ↓ free fatty acid (FFA) release to liver → ↓ VLDL/TG & LDL synthesis; simultaneously decreases hepatic clearance of ApoA-I → most potent pharmacologic HDL raiser (+15–35%).',
    pk: {
      absorption: 'Rapid oral absorption (extended-release reduces flushing vs immediate-release).',
      distribution: 'Wide tissue distribution.',
      metabolism: 'Hepatic glycine conjugation (nicotinuric acid) and amidation.',
      elimination: 'Renal excretion.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~45 minutes (immediate-release)',
    },
    indications: [
      'Dyslipidaemia (historically used for low HDL and severe mixed hyperlipidaemia; now rarely used after AIM-HIGH/HPS2-THRIVE lacked CV mortality benefit)',
    ],
    adrs: {
      common: [
        'Intense cutaneous FLUSHING and pruritus (PGD2-mediated — mitigate with Aspirin/NSAID 30 min beforehand!)',
        'GI dyspepsia',
      ],
      redFlag: [
        'Hyperuricaemia and acute GOUT (competes with renal tubular urate excretion)',
        'Hyperglycaemia / insulin resistance (worsens diabetes)',
        'Hepatotoxicity (especially sustained-release formulations) and myopathy with statins',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Statins',
        severity: 'moderate',
        mechanism: 'Increased risk of myopathy/rhabdomyolysis (notably in Asian patients).',
        management: 'Avoid routine niacin + statin combinations.',
      },
    ],
    contraindications: [
      'Active liver disease, active peptic ulcer disease, severe gout, or uncontrolled diabetes',
    ],
    antidoteOrMonitoring:
      'Pre-treat with Aspirin 30 min prior to blunt PGD2 flushing; monitor LFTs, fasting glucose, and serum uric acid.',
    examPearl:
      'Niacin (Vitamin B3) = #1 drug for RAISING HDL (blocks adipose lipolysis & preserves ApoA1). Memorize its classic exam triad: PGD2 cutaneous FLUSHING (prevent with Aspirin), HYPERGLYCAEMIA, and GOUT!',
    highYieldTags: ['Most effective ↑ HDL', 'PGD2 flushing (Aspirin)', 'Hyperglycaemia & gout'],
  },
  {
    id: 'evolocumab',
    genericName: 'Evolocumab',
    brandExamples: ['Repatha'],
    class: 'Lipid-Lowering — PCSK9 Inhibitor',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Subcutaneous monoclonal anti-PCSK9 antibody preserving hepatic LDL receptors for massive (~60%) LDL lowering in familial hypercholesterolaemia & high-risk ASCVD.',
    moaPD:
      'Fully human monoclonal antibody that binds circulating PCSK9, preventing PCSK9-mediated lysosomal degradation of hepatic LDL receptors → dramatically increases LDL receptor recycling and hepatic LDL-C clearance (~50–65% reduction on top of statins!).',
    pk: {
      absorption: 'Subcutaneous (SC) injection every 2 weeks or once monthly.',
      distribution: 'Primarily intravascular/extracellular space.',
      metabolism: 'Proteolytic degradation via reticuloendothelial system.',
      elimination: 'Target-mediated and linear proteolysis (no renal/hepatic adjustment).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '11–17 days',
    },
    indications: [
      'Familial hypercholesterolaemia (heterozygous and homozygous)',
      'Very high-risk ASCVD patients not achieving LDL-C goals on maximally tolerated statin + Ezetimibe (FOURIER trial)',
    ],
    adrs: {
      common: [
        'Mild injection-site reactions (erythema, bruising)',
        'Nasopharyngitis, upper respiratory symptoms, and mild flu-like symptoms',
      ],
      redFlag: [
        'Rare hypersensitivity reactions (rash, urticaria, angioedema)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'None clinically significant (biologic mAb)',
        severity: 'minor',
        mechanism: 'No CYP450 or transporter interactions; synergizes safely with statins and Ezetimibe.',
        management: 'Combine freely with statins/Ezetimibe.',
      },
    ],
    contraindications: [
      'History of serious hypersensitivity to evolocumab',
    ],
    antidoteOrMonitoring:
      'Monitor fasting LDL-C 4–8 weeks after initiation; store refrigerated and rotate SC injection sites.',
    examPearl:
      'Normally PCSK9 tags hepatic LDL receptors for destruction — Evolocumab neutralizes PCSK9 so LDL receptors recycle back to the hepatocyte surface, slashing LDL by ~60% with zero CYP450 DDIs!',
    highYieldTags: ['PCSK9 mAb prototype', 'Recycles LDL receptors', 'SC q2w / monthly'],
  },
  {
    id: 'alirocumab',
    genericName: 'Alirocumab',
    brandExamples: ['Praluent'],
    class: 'Lipid-Lowering — PCSK9 Inhibitor',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Subcutaneous monoclonal anti-PCSK9 antibody enhancing hepatic LDL receptor recycling for familial hypercholesterolaemia and post-ACS LDL reduction.',
    moaPD:
      'Fully human monoclonal antibody that inhibits circulating PCSK9, preventing LDL receptor degradation and driving robust hepatic LDL-C clearance.',
    pk: {
      absorption: 'Subcutaneous (SC) injection every 2 weeks (or monthly).',
      distribution: 'Intravascular and interstitial space.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Non-renal proteolysis.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '17–20 days',
    },
    indications: [
      'Familial hypercholesterolaemia',
      'Secondary ASCVD / post-ACS event reduction when LDL-C remains above target despite statin + Ezetimibe (ODYSSEY OUTCOMES)',
    ],
    adrs: {
      common: [
        'Injection-site reactions, nasopharyngitis, and mild myalgia',
      ],
      redFlag: [
        'Rare hypersensitivity reactions (vasculitis, angioedema)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'None clinically significant (biologic mAb)',
        severity: 'minor',
        mechanism: 'Does not interact with CYP450 enzymes.',
        management: 'Safe to combine with statins and Ezetimibe.',
      },
    ],
    contraindications: [
      'Serious hypersensitivity to alirocumab',
    ],
    antidoteOrMonitoring:
      'Monitor fasting lipid panel 4–8 weeks after starting; rotate SC injection sites.',
    examPearl:
      'Alirocumab and Evolocumab are both SC monoclonal PCSK9 inhibitors ("-cumab") — remember: block PCSK9 → save LDL receptors → crush LDL-C by ~50–60%!',
    highYieldTags: ['PCSK9 inhibitor (SC)', 'Preserves LDL receptors', 'No CYP450 DDIs'],
  },
];
