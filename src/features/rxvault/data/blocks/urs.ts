import type { DrugEntry } from '../../types';

export const URS_CURRICULUM_DRUGS: DrugEntry[] = [
  {
    id: 'acetazolamide',
    genericName: 'Acetazolamide',
    brandExamples: ['Diamox'],
    class: 'Diuretic — Carbonic Anhydrase Inhibitor (Proximal Tubule)',
    systems: ['URS'],
    block: 'URS',
    isPrototype: true,
    summary:
      'Proximal tubule carbonic anhydrase inhibitor causing self-limiting weak diuresis, alkaline urine, and hyperchloraemic metabolic acidosis.',
    moaPD:
      'Reversibly inhibits carbonic anhydrase in proximal convoluted tubule (PCT) cells and lumen → ↓ H+ production/secretion → impairs HCO3− reabsorption and Na+/H+ exchange → Na+, HCO3−, and H2O loss (weak, self-limiting diuresis). Also ↓ aqueous humour & CSF production.',
    pk: {
      absorption: 'Well absorbed orally (onset ~1 h, duration 8–12 h); also IV.',
      distribution: 'High tissue affinity for carbonic anhydrase in renal PCT, erythrocytes, ciliary body, and choroid plexus.',
      metabolism: 'Not metabolized.',
      elimination: 'Excreted 100% unchanged in urine via active proximal tubular secretion.',
      cypNotes: 'No CYP450 interactions; urinary alkalinization alters renal clearance of weak acids/bases.',
      halfLife: '4–8 hours',
    },
    indications: [
      'Weak diuresis (proximal tubule site of action; rarely used for oedema alone)',
      'Open-angle and acute angle-closure glaucoma (↓ aqueous humour)',
      'High-altitude sickness prophylaxis & idiopathic intracranial hypertension (↓ CSF)',
      'Urinary alkalinization (e.g., cystine/uric acid stones) and metabolic alkalosis',
    ],
    adrs: {
      common: [
        'Paresthesia (tingling of fingers/toes), fatigue, and altered taste (carbonated drinks taste flat)',
        'Polyuria and mild hypokalaemia',
      ],
      redFlag: [
        'Hyperchloraemic (normal anion gap) metabolic acidosis',
        'Calcium phosphate renal stones (alkaline urine)',
        'Sulfonamide hypersensitivity (SJS/TEN) and worsening hepatic encephalopathy (↑ NH3 reabsorption)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'High-Dose Aspirin / Salicylates',
        severity: 'major',
        mechanism: 'Metabolic acidosis increases CNS entry of un-ionized salicylate → severe salicylate neurotoxicity.',
        management: 'Avoid high-dose aspirin with acetazolamide.',
      },
      {
        interactingDrug: 'Loop / Thiazide Diuretics',
        severity: 'moderate',
        mechanism: 'Additive potassium wasting → hypokalaemia.',
        management: 'Monitor serum electrolytes and acid-base status.',
      },
    ],
    contraindications: [
      'Cirrhosis / hepatic encephalopathy (alkaline urine traps less NH4+, raising blood ammonia)',
      'Severe renal or hepatic failure and hyperchloraemic metabolic acidosis',
      'Severe sulfonamide allergy',
    ],
    antidoteOrMonitoring:
      'Monitor serum electrolytes (K+, Cl−, HCO3−) and renal function; diuretic tolerance develops within 2–3 days as plasma HCO3− falls.',
    examPearl:
      'Acetazolamide acts at the PROXIMAL tubule — causes "ACID-azolamide" (normal anion gap metabolic acidosis with alkaline urine). Weak diuretic because downstream Loop/DCT reclaim most Na+.',
    highYieldTags: ['PCT carbonic anhydrase', 'Metabolic acidosis', 'Glaucoma & altitude'],
  },
  {
    id: 'mannitol',
    genericName: 'Mannitol',
    brandExamples: ['Osmitrol'],
    class: 'Diuretic — Osmotic Diuretic (Blood/Plasma & Tubular Fluid)',
    systems: ['URS', 'Emergency'],
    block: 'URS',
    isPrototype: true,
    summary:
      'IV osmotic "water magnet" filtered freely without reabsorption; lowers raised ICP/IOP but CI in pulmonary oedema and anuria.',
    moaPD:
      'Pharmacologically inert sugar alcohol freely filtered at the glomerulus without tubular reabsorption → raises plasma and tubular fluid osmotic pressure ("water magnet"), drawing intracellular water into plasma and preventing tubular water reabsorption → ↑ urine volume.',
    pk: {
      absorption: 'Administered IV ONLY (poor oral absorption causes osmotic diarrhoea).',
      distribution: 'Confined strictly to extracellular fluid (does NOT cross intact blood-brain barrier).',
      metabolism: 'Minimal (<10%) hepatic metabolism.',
      elimination: 'Excreted >80–90% unchanged via glomerular filtration.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '1–2 hours (markedly prolonged in renal failure)',
    },
    indications: [
      'Osmotic diuresis (prevention/management of oliguric states, rhabdomyolysis forced diuresis)',
      'Acute reduction of raised intracranial pressure (ICP) / cerebral oedema',
      'Acute reduction of severely raised intraocular pressure (acute glaucoma)',
    ],
    adrs: {
      common: [
        'Transient intravascular volume expansion, headache, and nausea',
        'Osmotic dehydration and thirst',
      ],
      redFlag: [
        'Acute cardiogenic pulmonary oedema and heart failure decompensation (initial fluid shift into plasma!)',
        'Severe hyponatraemia initially followed by hypernatraemia/hyperosmolality',
        'Acute kidney injury (osmotic nephrosis) in pre-existing renal impairment',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Nephrotoxins (Aminoglycosides, Cyclosporine)',
        severity: 'moderate',
        mechanism: 'Additive risk of renal tubular injury if dehydration occurs.',
        management: 'Monitor urine output, serum osmolality, and renal profile.',
      },
    ],
    contraindications: [
      'Pulmonary oedema and decompensated congestive heart failure',
      'Anuria / severe established renal failure',
      'Active intracranial bleeding (except during craniotomy) or severe dehydration',
    ],
    antidoteOrMonitoring:
      'Monitor serum osmolality (keep <320 mOsm/kg), serum Na+/K+, strict urine output, and lung auscultation for pulmonary oedema.',
    examPearl:
      'Mannitol is an IV-only osmotic "water magnet" — NEVER give in pulmonary oedema or CHF because it initially pulls water out of cells into the bloodstream, acutely expanding plasma volume before diuresis begins!',
    highYieldTags: ['Osmotic diuretic', 'Raised ICP / IOP', 'CI in pulmonary oedema'],
  },
  {
    id: 'frusemide',
    genericName: 'Frusemide (Furosemide)',
    brandExamples: ['Lasix'],
    class: 'Diuretic — Loop Diuretic (Thick Ascending Limb)',
    systems: ['URS', 'CVS'],
    block: 'URS',
    isPrototype: true,
    summary:
      'High-ceiling NKCC2 inhibitor in the thick ascending limb for acute pulmonary oedema and fluid overload; watch hypokalaemia and ototoxicity.',
    moaPD:
      'Competitively inhibits the Na+-K+-2Cl− cotransporter (NKCC2 via its Cl− binding site) in the thick ascending limb of the Loop of Henle, abolishing the medullary osmotic gradient for potent high-ceiling diuresis (plus rapid IV venodilation).',
    pk: {
      absorption: 'Oral bioavailability ~50% (erratic in gut oedema); IV onset within 5 minutes.',
      distribution: '>95% albumin-bound; reaches lumen via active OAT proximal tubular secretion.',
      metabolism: 'Minimal hepatic glucuronidation.',
      elimination: 'Predominantly renal excretion (active tubular secretion).',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '1–2 hours (prolonged in renal/heart failure)',
    },
    indications: [
      'High-volume diuresis in oedema / fluid overload states (heart failure, cirrhosis, nephrotic syndrome)',
      'Acute cardiogenic pulmonary oedema (IV bolus)',
      'Acute severe hypercalcaemia (with IV 0.9% saline hydration)',
    ],
    adrs: {
      common: [
        'Hypokalaemia, hyponatraemia, hypomagnesaemia, and hypocalcaemia ("Loops Lose Calcium")',
        'Contraction metabolic alkalosis and orthostatic hypotension',
        'Hyperuricaemia (gout) and mild hyperglycaemia',
      ],
      redFlag: [
        'Ototoxicity (tinnitus, reversible/irreversible deafness — rapid high-dose IV push or with aminoglycosides)',
        'Severe hypokalaemia precipitating arrhythmias or digoxin toxicity',
        'Prerenal AKI from over-diuresis and sulfonamide hypersensitivity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Aminoglycosides (Gentamicin)',
        severity: 'major',
        mechanism: 'Synergistic cochlear hair-cell ototoxicity and nephrotoxicity.',
        management: 'Avoid concurrent high doses; infuse frusemide slowly (≤4 mg/min) and monitor RP/hearing.',
      },
      {
        interactingDrug: 'Digoxin',
        severity: 'major',
        mechanism: 'Loop-diuretic hypokalaemia markedly increases risk of fatal digoxin arrhythmias.',
        management: 'Monitor serum K+ closely and supplement K+ as needed.',
      },
      {
        interactingDrug: 'NSAIDs + ACEi ("Triple Whammy")',
        severity: 'major',
        mechanism: 'NSAIDs block renal prostaglandins needed for loop diuretic efficacy and precipitate AKI.',
        management: 'Avoid NSAIDs and monitor daily renal profile.',
      },
    ],
    contraindications: [
      'Anuria unresponsive to trial dose or severe hypovolaemia',
      'Severe uncorrected hypokalaemia or hyponatraemia',
      'Pre-comatose hepatic encephalopathy',
    ],
    antidoteOrMonitoring:
      'Monitor daily renal profile (Na+, K+, Cr), strict I/O chart, daily weight, and BP. Replace K+/Mg2+ proactively.',
    examPearl:
      'High-ceiling NKCC2 inhibitor at the thick ascending limb. Remember "Loops LOSE Calcium" (opposite of thiazides which retain Ca2+) and watch for ototoxicity with rapid IV push or Gentamicin!',
    highYieldTags: ['NKCC2 (TAL)', 'Loops Lose Calcium', 'Ototoxicity & ↓K+'],
  },
  {
    id: 'spironolactone',
    genericName: 'Spironolactone',
    brandExamples: ['Aldactone'],
    class: 'Diuretic — K+-Sparing / Aldosterone Antagonist (Distal Tubule & Collecting Duct)',
    systems: ['URS', 'CVS'],
    block: 'URS',
    isPrototype: true,
    summary:
      'Mineralocorticoid receptor antagonist at collecting duct (↓ENaC & Na+/K+-ATPase); watch hyperkalaemia and gynaecomastia.',
    moaPD:
      'Competitively antagonizes intracellular mineralocorticoid (aldosterone) receptors in the late distal tubule and collecting duct, inhibiting transcription of ENaC and Na+/K+-ATPase → weak K+-sparing natriuresis (full effect takes 2–3 days).',
    pk: {
      absorption: 'Well absorbed orally (enhanced by food); delayed peak diuretic effect (2–3 days).',
      distribution: '>90% plasma protein bound.',
      metabolism: 'Extensive hepatic conversion to active metabolites (canrenone, 7α-thiomethylspironolactone).',
      elimination: 'Renal and biliary excretion of metabolites.',
      cypNotes: 'No major CYP450 inhibition, but major pharmacodynamic K+ interactions.',
      halfLife: 'Parent 1.4 h; active canrenone 16–20 hours',
    },
    indications: [
      'Weak K+-sparing diuresis (often paired with loop/thiazide diuretics to prevent hypokalaemia)',
      'Ascites due to liver cirrhosis (hyperaldosteronism — 1st-line diuretic)',
      'Heart failure with reduced ejection fraction (HFrEF — proven survival benefit)',
      'Primary hyperaldosteronism (Conn syndrome) and resistant hypertension',
    ],
    adrs: {
      common: [
        'Gynaecomastia, breast tenderness, impotence, and menstrual irregularities (anti-androgenic/progestogenic)',
        'Mild GI upset and dizziness',
      ],
      redFlag: [
        'Life-threatening hyperkalaemia (peaked T waves, ventricular fibrillation)',
        'Hyperchloraemic metabolic acidosis (↓ H+ secretion in collecting duct)',
        'Acute kidney injury in volume-depleted or CKD patients',
      ],
    },
    ddis: [
      {
        interactingDrug: 'ACE Inhibitors / ARBs / K+ Supplements / Trimethoprim',
        severity: 'major',
        mechanism: 'Additive aldosterone suppression / potassium retention → severe hyperkalaemia.',
        management: 'Check K+ and renal profile within 1–2 weeks; avoid K+ supplements.',
      },
      {
        interactingDrug: 'NSAIDs',
        severity: 'major',
        mechanism: 'Blunts diuresis and worsens hyperkalaemia and AKI.',
        management: 'Avoid concurrent NSAIDs.',
      },
    ],
    contraindications: [
      'Hyperkalaemia (K+ > 5.0–5.5 mmol/L)',
      'Severe renal impairment / anuria (eGFR < 30 mL/min)',
      'Addison disease (adrenal insufficiency)',
    ],
    antidoteOrMonitoring:
      'Monitor serum K+, Na+, and creatinine at baseline and periodically. Switch to Eplerenone (selective aldosterone antagonist) if painful gynaecomastia occurs.',
    examPearl:
      'Spironolactone inhibits transcription of ENaC & Na+/K+-ATPase in the collecting duct — spares K+ (so watch for hyperkalaemia with ACEi!) and causes painful gynaecomastia due to anti-androgen receptor blockade.',
    highYieldTags: ['Aldosterone antagonist', 'Hyperkalaemia', 'Gynaecomastia'],
  },
];
