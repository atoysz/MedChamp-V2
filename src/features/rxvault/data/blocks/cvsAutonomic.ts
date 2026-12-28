import type { DrugEntry } from '../../types';

export const CVS_AUTONOMIC_DRUGS: DrugEntry[] = [
  {
    id: 'noradrenaline',
    genericName: 'Noradrenaline (Norepinephrine)',
    brandExamples: ['Levophed'],
    class: 'Sympathomimetic — Direct, Non-Selective (α1, α2, β1)',
    systems: ['CVS', 'Emergency'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'First-line IV vasopressor in septic/vasodilatory shock (α1/α2/β1, NO β2); raises TPR & BP (watch reflex bradycardia & severe hypertension).',
    moaPD:
      'Directly activates α1, α2, and β1 adrenoceptors (minimal β2 activity), producing potent arterial and venous vasoconstriction that markedly increases TPR, systolic BP, and diastolic BP (with reflex vagal bradycardia).',
    pk: {
      absorption: 'IV continuous infusion only (destroyed orally; never SC/IM due to necrosis).',
      distribution: 'Acts rapidly on systemic vasculature; does not cross blood-brain barrier.',
      metabolism: 'Rapidly inactivated by neuronal uptake-1, COMT, and MAO.',
      elimination: 'Renal excretion as VMA and normetanephrine.',
      cypNotes: 'No CYP450 interactions; potentiated by MAOIs and TCAs.',
      halfLife: '~2–3 minutes',
    },
    indications: [
      'Vasodilatory shock (1st-line vasopressor in septic shock)',
      'Refractory anaphylactic shock (after IM adrenaline) and cardiogenic shock with severe hypotension',
    ],
    adrs: {
      common: [
        'Reflex bradycardia and headache',
        'Peripheral coldness / blanching',
      ],
      redFlag: [
        'Severe hypertension and intracranial hemorrhage',
        'Peripheral/mesenteric/renal ischaemia and tissue necrosis if IV extravasates (treat with local Phentolamine!)',
        'Cardiac arrhythmias and increased myocardial O2 demand',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine) / TCAs (Amitriptyline)',
        severity: 'major',
        mechanism: 'Blocks catecholamine breakdown/reuptake → severe hypertensive crisis.',
        management: 'Start at drastically reduced infusion rates with continuous invasive BP monitoring.',
      },
    ],
    contraindications: [
      'Uncorrected hypovolaemia (restore fluids concurrently) or mesenteric/peripheral vascular thrombosis',
      'Avoid peripheral small-vein infusion when central venous access is available',
    ],
    antidoteOrMonitoring:
      'Continuous arterial BP, ECG, and urine output monitoring; infuse via central venous line. Treat extravasation ischaemia with local Phentolamine infiltration.',
    examPearl:
      'Noradrenaline hits α1, α2, and β1 — NO β2! So diastolic BP rises sharply (↑ TPR) and triggers baroreceptor reflex BRADYCARDIA (unlike Adrenaline which stimulates β2 and causes tachycardia).',
    highYieldTags: ['Septic shock 1st-line', 'α1/α2/β1 (no β2)', 'Reflex bradycardia'],
  },
  {
    id: 'dopamine',
    genericName: 'Dopamine',
    brandExamples: ['Intropin'],
    class: 'Sympathomimetic — Direct, Non-Selective (D1, D2, β1; high-dose α1)',
    systems: ['CVS', 'Emergency'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Dose-dependent IV catecholamine: low (D1/D2 renal vasodilation), moderate (β1 inotropy), high (α1 vasoconstriction); watch arrhythmias & digital gangrene.',
    moaPD:
      'Exhibits classic dose-dependent receptor activation: low dose (1–2 µg/kg/min) activates D1/D2 (renal/mesenteric vasodilation); moderate dose (2–10) activates β1 (+ inotropy/chronotropy); high dose (>10) activates α1 (potent vasoconstriction).',
    pk: {
      absorption: 'IV continuous infusion only (inactivated orally).',
      distribution: 'Does NOT cross the blood-brain barrier (cannot treat Parkinson’s directly!).',
      metabolism: 'Rapidly metabolized by MAO and COMT in liver, kidneys, and plasma.',
      elimination: 'Renal excretion as HVA and DOPAC.',
      cypNotes: 'No CYP450 interactions; potentiated by MAOIs.',
      halfLife: '~2 minutes',
    },
    indications: [
      'Severe congestive cardiac failure (CCF) with hypotension',
      'Cardiogenic shock and vasodilatory / septic shock (alternative to noradrenaline)',
      'Symptomatic atropine-refractory bradycardia',
    ],
    adrs: {
      common: [
        'Sinus tachycardia, palpitations, and nausea',
      ],
      redFlag: [
        'Tachyarrhythmias (AF, VT/VF) and myocardial ischaemia',
        'Severe peripheral vasoconstriction → gangrene of fingers and toes (high doses or extravasation)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine) / TCAs',
        severity: 'major',
        mechanism: 'Impaired catecholamine breakdown causes severe hypertensive crisis and arrhythmias.',
        management: 'Reduce initial dopamine dose to 1/10th usual rate and monitor ECG/BP continuously.',
      },
    ],
    contraindications: [
      'Phaeochromocytoma',
      'Uncorrected tachyarrhythmias or ventricular fibrillation',
    ],
    antidoteOrMonitoring:
      'Continuous ECG, BP, urine output, and extremity perfusion checks; treat extravasation with local Phentolamine.',
    examPearl:
      'Classic receptor-dose ladder: Low = D1 (renal dilation), Medium = β1 (heart squeeze), High = α1 (vasoconstriction → risk of digital gangrene!). Also note: IV Dopamine cannot cross the BBB.',
    highYieldTags: ['D1 → β1 → α1 ladder', 'Cardiogenic shock', 'Digital gangrene & arrhythmias'],
  },
  {
    id: 'isoproterenol',
    genericName: 'Isoproterenol',
    brandExamples: ['Isuprel', 'Isoprenaline'],
    class: 'Sympathomimetic — Direct, Non-Selective (β1, β2)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Pure synthetic β1 + β2 agonist prototype (↑ HR/CO, ↓ diastolic BP via β2 dilation); loses selectivity at high concentrations and risks arrhythmias.',
    moaPD:
      'Directly activates cardiac β1 receptors (strong + inotropy and + chronotropy) and vascular/bronchial β2 receptors (arteriolar vasodilation → ↓ TPR & ↓ diastolic BP, bronchodilation) with virtually zero α activity.',
    pk: {
      absorption: 'Administered IV infusion (rapid first-pass inactivation orally).',
      distribution: 'Rapid systemic vascular and cardiac distribution.',
      metabolism: 'Metabolized predominantly by COMT (poor substrate for MAO).',
      elimination: 'Renal excretion of O-methylated sulfate conjugates.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '2–5 minutes',
    },
    indications: [
      'Direct non-selective β1/β2 agonist prototype',
      'Refractory severe bradycardia / complete heart block (bridge to pacing) and torsades de pointes in bradycardia',
    ],
    adrs: {
      common: [
        'Palpitations, flushing, tremor, and headache',
      ],
      redFlag: [
        'Severe tachycardia, ventricular arrhythmias, and angina/MI (markedly ↑ myocardial O2 demand)',
        'Hypotension (steep drop in diastolic BP / MAP from β2 vasodilation)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Adrenaline / Other Sympathomimetics',
        severity: 'major',
        mechanism: 'Additive β1 cardiac stimulation → fatal ventricular arrhythmias.',
        management: 'Never co-administer with adrenaline.',
      },
    ],
    contraindications: [
      'Tachyarrhythmias, digoxin toxicity tachycardia, and acute angina/MI',
    ],
    antidoteOrMonitoring:
      'Continuous ECG and arterial BP monitoring; loses selectivity at high concentrations.',
    examPearl:
      'Isoproterenol is the textbook pure β1 + β2 tracing: ↑↑ HR, ↑ pulse pressure (↑ SBP, ↓↓ DBP due to β2 vasodilation), and ↓ MAP — ZERO α1 vasoconstriction!',
    highYieldTags: ['Pure β1 + β2 prototype', 'Widened pulse pressure', '↑ HR / ↓ DBP'],
  },
  {
    id: 'phenylephrine',
    genericName: 'Phenylephrine',
    brandExamples: ['Neo-Synephrine'],
    class: 'Sympathomimetic — Direct, Selective (α1)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Pure selective α1 agonist causing vasoconstriction (↑TPR/BP + reflex bradycardia), nasal decongestion, and mydriasis without cycloplegia.',
    moaPD:
      'Directly and selectively activates α1-adrenoceptors on vascular smooth muscle (↑ TPR and BP → reflex vagal bradycardia), nasal mucosal vessels (decongestion), and iris radial dilator muscle (mydriasis without cycloplegia).',
    pk: {
      absorption: 'Topical (nasal/ophthalmic), IV, or oral (low oral bioavailability ~38% due to gut-wall MAO).',
      distribution: 'Does not cross BBB significantly.',
      metabolism: 'Metabolized by MAO in gut wall and liver (not a catechol — resists COMT).',
      elimination: 'Renal excretion as sulfate conjugates.',
      cypNotes: 'No CYP450 interactions; severe hypertensive crisis with MAOIs.',
      halfLife: '2–3 hours (IV clinical duration 15–20 min)',
    },
    indications: [
      'Nasal decongestant in allergic rhinitis / common cold (topical/oral)',
      'Vasopressor for spinal-anaesthesia hypotension and vasodilatory shock (IV)',
      'Ophthalmic mydriatic (dilates pupil WITHOUT blocking accommodation)',
    ],
    adrs: {
      common: [
        'Rebound nasal congestion (rhinitis medicamentosa if nasal spray used > 3–5 days)',
        'Reflex bradycardia and headache',
      ],
      redFlag: [
        'Severe hypertension and loss of α1 selectivity at high concentrations',
        'Tissue ischaemia on IV extravasation and acute angle-closure glaucoma (ocular drops)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine)',
        severity: 'major',
        mechanism: 'Blocks MAO breakdown of phenylephrine → hypertensive crisis.',
        management: 'Contraindicated within 14 days of irreversible MAOIs.',
      },
    ],
    contraindications: [
      'Severe hypertension, severe CAD, or narrow-angle glaucoma (eye drops)',
      'Avoid topical nasal spray > 3–5 days (rebound congestion)',
    ],
    antidoteOrMonitoring:
      'Monitor BP and HR during IV use; treat extravasation with local Phentolamine.',
    examPearl:
      'Pure α1 tracing = ↑ SBP, ↑ DBP, ↑ MAP, and REFLEX BRADYCARDIA (vagal baroreceptor reflex, abolished by Atropine). In the eye, Phenylephrine causes mydriasis WITHOUT cycloplegia (unlike Atropine/Tropicamide)!',
    highYieldTags: ['Selective α1 prototype', 'Reflex bradycardia', 'Nasal decongestant'],
  },
  {
    id: 'dobutamine',
    genericName: 'Dobutamine',
    brandExamples: ['Dobutrex'],
    class: 'Sympathomimetic — Direct, Selective (β1)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Selective β1 inotrope (IV) for acute decompensated CCF and cardiogenic shock; increases contractility > HR with minimal TPR change.',
    moaPD:
      'Selective β1-adrenoceptor agonist producing strong positive inotropy (↑ stroke volume & CO), chronotropy, dromotropy, and bathmotropy, with weak balanced α1/β2 effects that keep TPR stable or slightly reduced.',
    pk: {
      absorption: 'IV continuous infusion only.',
      distribution: 'Rapid systemic onset (1–2 min).',
      metabolism: 'Rapidly methylated by COMT and conjugated in liver.',
      elimination: 'Renal excretion of inactive conjugates.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~2 minutes',
    },
    indications: [
      'Short-term IV inotropic support in acute decompensated congestive cardiac failure (CCF) and cardiogenic shock',
      'Pharmacologic cardiac stress echocardiography',
    ],
    adrs: {
      common: [
        'Sinus tachycardia, mild BP fluctuations, and headache',
      ],
      redFlag: [
        'Ventricular arrhythmias, rapid AF ventricular response (↑ AV conduction), and angina/myocardial ischaemia',
        'Loses β1 selectivity at high concentrations; receptor desensitization (tachyphylaxis) after >72 h',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Beta-Blockers (Propranolol, Metoprolol)',
        severity: 'moderate',
        mechanism: 'Directly antagonizes β1 inotropic action of dobutamine.',
        management: 'May require higher dobutamine dose or alternative inotrope (e.g., milrinone).',
      },
    ],
    contraindications: [
      'Idiopathic hypertrophic subaortic stenosis (HOCM) or severe aortic stenosis',
      'Uncorrected severe hypovolaemia or rapid uncontrolled tachyarrhythmias',
    ],
    antidoteOrMonitoring:
      'Continuous ECG, BP, urine output, and serum K+ monitoring during IV infusion.',
    examPearl:
      'Dobutamine = "Do-beat-amine" (selective β1 prototype) — boosts contractility (inotropy) more than heart rate, making it the go-to IV inotrope for acute CCF/cardiogenic shock!',
    highYieldTags: ['Selective β1 prototype', 'Positive inotrope (IV)', 'Acute CCF'],
  },
  {
    id: 'amphetamine',
    genericName: 'Amphetamine',
    brandExamples: ['Adderall', 'Dexedrine'],
    class: 'Sympathomimetic — Indirect (Releasing Agent)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Indirect catecholamine releasing agent (NA, adrenaline, dopamine) for narcolepsy & ADHD; high CNS stimulation, ↑BP, arrhythmias, and abuse risk.',
    moaPD:
      'Enters presynaptic nerve terminals via NET/DAT and displaces vesicular stores of endogenous noradrenaline, adrenaline, and dopamine into the synapse (plus weak MAO inhibition).',
    pk: {
      absorption: 'Well absorbed orally; lipophilic with rapid CNS penetration.',
      distribution: 'Crosses blood-brain barrier readily.',
      metabolism: 'Partial hepatic CYP2D6 hydroxylation and deamination.',
      elimination: 'Renal excretion — strongly pH-dependent (acidic urine accelerates excretion via ion trapping!).',
      cypNotes: 'CYP2D6 substrate; fatal hypertensive crisis with MAOIs.',
      halfLife: '10–13 hours',
    },
    indications: [
      'Attention-Deficit/Hyperactivity Disorder (ADHD)',
      'Narcolepsy (limited clinically by abuse and dependence potential)',
    ],
    adrs: {
      common: [
        'Insomnia, nervousness, anorexia/weight loss, dry mouth, and tremor',
        'Tachycardia and elevated blood pressure',
      ],
      redFlag: [
        'High abuse, tolerance, and psychological dependence potential',
        'Hypertensive crisis, cardiac arrhythmias, myocardial ischaemia, and sudden cardiac death',
        'Stimulant psychosis (paranoia, hallucinations), hyperthermia, and seizures in overdose',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine, Selegiline)',
        severity: 'major',
        mechanism: 'Massive unopposed synaptic catecholamine flood → fatal hypertensive crisis and hyperpyrexia!',
        management: 'CONTRAINDICATED within 14 days of MAOIs.',
      },
    ],
    contraindications: [
      'Uncontrolled hypertension, CAD, arrhythmias, hyperthyroidism, or glaucoma',
      'History of substance abuse or concurrent MAOI use',
    ],
    antidoteOrMonitoring:
      'Monitor BP, HR, growth (children), and misuse signs. Overdose: IV benzodiazepines for agitation/seizures, cooling, and α/vasodilator therapy (avoid unopposed β-blockers!).',
    examPearl:
      'Amphetamine is the prototype INDIRECT catecholamine releasing agent (crosses BBB). Remember urinary ion trapping: weak base amphetamine is cleared MUCH faster in ACIDIC urine (ammonium chloride)!',
    highYieldTags: ['Indirect NA/DA releaser', 'ADHD & narcolepsy', 'Abuse & ↑BP / arrhythmias'],
  },
  {
    id: 'methamphetamine',
    genericName: 'Methamphetamine',
    brandExamples: ['Desoxyn'],
    class: 'Sympathomimetic — Indirect (Releasing Agent)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Highly lipophilic N-methylated amphetamine releasing endogenous catecholamines; intense CNS/CVS toxicity and high abuse potential.',
    moaPD:
      'Indirectly displaces and releases stored endogenous noradrenaline, dopamine, and serotonin from presynaptic vesicles with even greater BBB penetration than amphetamine.',
    pk: {
      absorption: 'Rapid oral, intranasal, smoked, or IV absorption.',
      distribution: 'Extremely lipophilic with rapid, intense CNS accumulation.',
      metabolism: 'Hepatic CYP2D6 metabolism (partially to amphetamine).',
      elimination: 'pH-dependent renal excretion (accelerated in acidic urine).',
      cypNotes: 'CYP2D6 substrate; lethal hypertensive interaction with MAOIs.',
      halfLife: '9–12 hours',
    },
    indications: [
      'Indirect-acting catecholamine releasing agent (rarely prescribed for refractory ADHD due to extreme abuse liability)',
    ],
    adrs: {
      common: [
        'Agitation, insomnia, anorexia, bruxism, and tachycardia',
      ],
      redFlag: [
        'Extreme abuse/addiction potential and severe stimulant psychosis',
        'Hypertensive emergency, aortic dissection, stroke, MI, arrhythmias, rhabdomyolysis, and hyperthermia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine)',
        severity: 'major',
        mechanism: 'Excessive synaptic catecholamine surge → fatal hypertensive crisis.',
        management: 'Strictly contraindicated.',
      },
    ],
    contraindications: [
      'Cardiovascular disease, uncontrolled hypertension, hyperthyroidism, glaucoma, or MAOI therapy',
    ],
    antidoteOrMonitoring:
      'Toxicity care: IV benzodiazepines for agitation/seizures, aggressive cooling, and vasodilators/phentolamine for severe hypertension.',
    examPearl:
      'Methamphetamine is the N-methylated, more lipophilic cousin of Amphetamine — faster BBB entry, longer duration, and severe indirect sympathomimetic CNS/CVS toxicity.',
    highYieldTags: ['Indirect releaser', 'High lipophilicity', 'Severe abuse & CVS toxicity'],
  },
  {
    id: 'tyramine',
    genericName: 'Tyramine',
    brandExamples: ['Dietary amine (aged cheese, red wine, cured meats)'],
    class: 'Sympathomimetic — Indirect (Releasing Agent)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Dietary indirect catecholamine releaser normally destroyed by gut MAO-A; triggers lethal "Cheese Reaction" hypertensive crisis in patients on MAOIs!',
    moaPD:
      'Indirectly enters sympathetic varicosities via NET and displaces stored endogenous noradrenaline into the synaptic cleft (zero direct receptor binding).',
    pk: {
      absorption: 'Ingested in fermented/aged foods (cheese, red wine, soy sauce, pickled fish).',
      distribution: 'Normally destroyed before reaching systemic circulation.',
      metabolism: 'Rapid first-pass oxidative deamination by intestinal and hepatic MAO-A.',
      elimination: 'Renal excretion as p-hydroxyphenylacetic acid.',
      cypNotes: 'MAO-A substrate — non-selective MAOIs (Phenelzine) block first-pass breakdown → massive systemic NA surge!',
      halfLife: 'Minutes (unless MAO-A is inhibited)',
    },
    indications: [
      'Pharmacological prototype of indirect catecholamine release (no therapeutic clinical use)',
    ],
    adrs: {
      common: [
        'No clinical effect in healthy people with intact intestinal MAO-A',
      ],
      redFlag: [
        '"Cheese Reaction" in patients on MAOIs: sudden severe occipital headache, malignant hypertension, intracranial haemorrhage, and arrhythmias!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-Selective MAOIs (Phenelzine, Tranylcypromine)',
        severity: 'major',
        mechanism: 'Inhibition of gut-wall MAO-A allows dietary tyramine into blood → massive NA release → hypertensive crisis.',
        management: 'Strict low-tyramine diet for patients on MAOIs; treat crisis with IV Phentolamine or Nitroprusside.',
      },
    ],
    contraindications: [
      'Patients taking non-selective MAOIs (avoid tyramine-rich aged/fermented foods)',
    ],
    antidoteOrMonitoring:
      'Treat MAOI-tyramine hypertensive crisis immediately with IV Phentolamine (reversible α-blocker) or IV Labetalol/Nitroprusside.',
    examPearl:
      'Why does Tyramine cause a hypertensive crisis ONLY with MAOIs? Normally gut MAO-A destroys dietary tyramine on first pass; Phenelzine blocks MAO-A, letting tyramine dump endogenous NA everywhere — treat with IV Phentolamine!',
    highYieldTags: ['"Cheese Reaction"', 'Gut MAO-A first-pass', 'IV Phentolamine rescue'],
  },
  {
    id: 'amitriptyline',
    genericName: 'Amitriptyline',
    brandExamples: ['Elavil', 'Tryptanol'],
    class: 'Sympathomimetic — Indirect (Reuptake Inhibitor / TCA)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'TCA blocking neuronal NA & 5-HT reuptake (depression, neuropathic pain, migraine); overdose causes anticholinergic toxidrome + QRS widening (IV NaHCO3 / Physostigmine).',
    moaPD:
      'Indirectly increases synaptic noradrenaline and serotonin by blocking presynaptic NET and SERT reuptake; also strongly blocks M1 muscarinic, H1 histamine, α1 adrenergic, and cardiac fast Na+ channels.',
    pk: {
      absorption: 'Well absorbed orally (extensive first-pass metabolism).',
      distribution: 'Highly lipophilic and >90% protein bound; large Vd.',
      metabolism: 'Hepatic CYP2C19 (to active nortriptyline) and CYP2D6 hydroxylation.',
      elimination: 'Renal excretion of glucuronide conjugates.',
      cypNotes: 'CYP2C19/CYP2D6 substrate — SSRIs (fluoxetine) and cimetidine elevate TCA levels.',
      halfLife: '10–28 hours',
    },
    indications: [
      'Major depressive disorder (2nd-line after SSRIs)',
      'Neuropathic pain (diabetic neuropathy, post-herpetic neuralgia) and migraine prophylaxis',
    ],
    adrs: {
      common: [
        'Sedation (H1 block), weight gain, and orthostatic hypotension (α1 block)',
        'Anticholinergic: dry mouth, constipation, blurred vision, urinary retention',
      ],
      redFlag: [
        'Cardiotoxicity: sinus tachycardia, QRS widening (>100 ms), lethal ventricular arrhythmias (fast Na+ channel block)',
        'Anticholinergic toxidrome ("Hot, Blind, Dry, Red, Mad"), coma, and seizures in overdose',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs / Direct Sympathomimetics (Adrenaline)',
        severity: 'major',
        mechanism: 'Risk of serotonin syndrome and potentiated severe hypertension/arrhythmias.',
        management: 'Avoid MAOIs within 14 days; monitor ECG closely.',
      },
    ],
    contraindications: [
      'Recent MI, cardiac arrhythmias / bundle branch block, or severe heart failure',
      'Narrow-angle glaucoma, severe BPH, and concurrent MAOIs',
    ],
    antidoteOrMonitoring:
      'Overdose: IV Sodium Bicarbonate is 1st-line for QRS widening/arrhythmias (overcomes Na+ block + reduces free drug); Physostigmine noted for pure anticholinergic toxidrome (avoid if QRS widened!).',
    examPearl:
      'Remember TCA "Tri-C’s" in overdose: Coma, Convulsions, Cardiotoxicity (wide QRS > 100 ms → give IV Sodium Bicarbonate!) + classic anticholinergic toxidrome!',
    highYieldTags: ['NA/5-HT reuptake block', 'Anticholinergic toxidrome', 'QRS widening / arrhythmias'],
  },
  {
    id: 'cocaine',
    genericName: 'Cocaine',
    brandExamples: ['Topical ENT local anaesthetic (restricted)'],
    class: 'Sympathomimetic — Indirect (Reuptake Inhibitor)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Indirect catecholamine reuptake inhibitor (NET/DAT/SERT) + local Na+ blocker; causes coronary vasospasm, HTN, arrhythmias — AVOID pure β-blockers!',
    moaPD:
      'Blocks presynaptic neuronal reuptake of noradrenaline, dopamine, and serotonin (causing intense sympathomimetic stimulation & euphoria) and blocks voltage-gated Na+ channels (local anaesthetic + vasoconstrictor).',
    pk: {
      absorption: 'Rapid mucosal, intranasal, smoked, or IV absorption.',
      distribution: 'Highly lipophilic; rapid BBB entry.',
      metabolism: 'Hydrolyzed by plasma and hepatic esterases (pseudocholinesterase) to benzoylecgonine.',
      elimination: 'Renal excretion as benzoylecgonine (urine toxicology marker).',
      cypNotes: 'Combined with alcohol forms cardiotoxic cocaethylene.',
      halfLife: '0.5–1.5 hours',
    },
    indications: [
      'Indirect catecholamine reuptake inhibitor prototype',
      'Rarely used topically in ENT surgery (combined local anaesthesia + mucosal vasoconstriction)',
    ],
    adrs: {
      common: [
        'Euphoria, agitation, mydriasis, diaphoresis, and tachycardia',
      ],
      redFlag: [
        'Coronary artery vasospasm → acute MI (even in young patients with normal coronaries!)',
        'Hypertensive crisis, aortic dissection, haemorrhagic stroke, arrhythmias, hyperthermia, and seizures',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-Selective Beta-Blockers (Propranolol)',
        severity: 'major',
        mechanism: 'Blocks β2 coronary vasodilation leaving UNOPPOSED α1 vasoconstriction → worsening coronary vasospasm & malignant HTN!',
        management: 'Treat cocaine chest pain/HTN with IV Benzodiazepines + Nitrates / Phentolamine — AVOID pure β-blockers!',
      },
    ],
    contraindications: [
      'Hypertension, CAD, arrhythmias, and pregnancy (placental abruption)',
    ],
    antidoteOrMonitoring:
      'Toxicity management: IV Benzodiazepines (1st-line to calm central sympathetic outflow), Aspirin + Nitrates / Phentolamine for chest pain/HTN.',
    examPearl:
      'Young patient with acute chest pain after cocaine: NEVER give Propranolol (unopposed α1 vasospasm!) — treat with IV Benzodiazepines + Nitrates + Phentolamine!',
    highYieldTags: ['NA/DA reuptake blocker', 'Coronary vasospasm', 'Avoid pure β-blockers'],
  },
  {
    id: 'phenelzine',
    genericName: 'Phenelzine',
    brandExamples: ['Nardil'],
    class: 'Sympathomimetic — Indirect (Non-Selective MAOi)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Irreversible non-selective MAO-A/B inhibitor for atypical/refractory depression; risks Tyramine "Cheese Reaction" and Serotonin Syndrome.',
    moaPD:
      'Irreversibly inhibits both MAO-A (breaks down NA, 5-HT, dietary tyramine) and MAO-B (breaks down dopamine), elevating intracellular and synaptic catecholamine and serotonin stores for ~2 weeks until new enzyme is synthesized.',
    pk: {
      absorption: 'Rapid oral absorption.',
      distribution: 'Crosses BBB readily.',
      metabolism: 'Hepatic acetylation and oxidation.',
      elimination: 'Renal excretion of metabolites.',
      cypNotes: 'Irreversible MAO inhibition persists 14 days after discontinuation (mandatory 2-week washout!).',
      halfLife: 'Plasma ~11 h; enzyme recovery ~14 days',
    },
    indications: [
      'Atypical depression and treatment-resistant major depressive disorder',
    ],
    adrs: {
      common: [
        'Orthostatic hypotension (paradoxical — false neurotransmitter octopamine), weight gain, and insomnia',
        'Sexual dysfunction and pyridoxine depletion',
      ],
      redFlag: [
        'Hypertensive crisis ("Cheese Reaction") with dietary tyramine or indirect sympathomimetics (Ephedrine, Amphetamine)',
        'Fatal Serotonin Syndrome with SSRIs, SNRIs, TCAs, Tramadol, or Pethidine/Meperidine',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Tyramine Foods / Sympathomimetics / SSRIs / TCAs',
        severity: 'major',
        mechanism: 'Blocks amine degradation → malignant hypertensive crisis or fatal serotonin syndrome.',
        management: 'Strict low-tyramine diet and 14-day washout before/after switching antidepressants.',
      },
    ],
    contraindications: [
      'Phaeochromocytoma, severe CVD/HTN, severe liver disease, and concurrent SSRIs/sympathomimetics',
    ],
    antidoteOrMonitoring:
      'Counsel strict low-tyramine diet and 2-week washout rule; treat hypertensive crisis with IV Phentolamine.',
    examPearl:
      'Phenelzine irreversibly knocks out BOTH MAO-A and MAO-B — remember the 14-day washout period, Tyramine "Cheese Reaction" (IV Phentolamine), and fatal Serotonin Syndrome with SSRIs!',
    highYieldTags: ['Non-selective MAOi', 'Cheese Reaction', '14-day washout'],
  },
  {
    id: 'selegiline',
    genericName: 'Selegiline',
    brandExamples: ['Eldepryl', 'Emsam'],
    class: 'Sympathomimetic — Indirect (MAO-B Inhibitor)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Selective irreversible MAO-B inhibitor preserving striatal dopamine in Parkinson’s disease; avoids "Cheese Reaction" at low selective doses.',
    moaPD:
      'At low oral doses (≤10 mg/day), selectively and irreversibly inhibits MAO-B in the CNS, blocking dopamine breakdown in the striatum while sparing gut MAO-A (loses selectivity at higher doses!).',
    pk: {
      absorption: 'Oral or transdermal patch (oral undergoes extensive first-pass metabolism).',
      distribution: 'Lipophilic; enters CNS readily.',
      metabolism: 'Hepatic CYP2B6/CYP2C19 conversion to L-amphetamine and L-methamphetamine metabolites (can cause insomnia!).',
      elimination: 'Renal excretion.',
      cypNotes: 'Selective for MAO-B at ≤10 mg/day; at >10 mg/day inhibits MAO-A too (tyramine crisis risk).',
      halfLife: '~10 hours (irreversible MAO-B inhibition lasts ~1–2 weeks)',
    },
    indications: [
      'Parkinson’s disease (early monotherapy or adjunct to Levodopa/Carbidopa to smooth wearing-off)',
      'Major depressive disorder (high-dose transdermal patch)',
    ],
    adrs: {
      common: [
        'Insomnia (from amphetamine metabolites — take in morning/noon!), nausea, and dizziness',
        'Potentiation of Levodopa dyskinesias and orthostatic hypotension',
      ],
      redFlag: [
        'Serotonin syndrome if combined with SSRIs/SNRIs/TCAs/Meperidine',
        'Tyramine hypertensive crisis if dose exceeds selective MAO-B range (>10 mg/day)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'SSRIs / SNRIs / TCAs / Meperidine (Pethidine) / Tramadol',
        severity: 'major',
        mechanism: 'Risk of severe Serotonin Syndrome and hyperpyrexia.',
        management: 'Avoid concurrent serotonergic agents and opioids like pethidine/tramadol.',
      },
    ],
    contraindications: [
      'Concurrent pethidine/tramadol, SSRIs/SNRIs, or other MAOIs',
    ],
    antidoteOrMonitoring:
      'Dose in morning/midday to prevent insomnia; monitor BP, dyskinesias, and serotonergic co-medications.',
    examPearl:
      'Selegiline selectively inhibits MAO-B (dopamine-specific) in Parkinson’s disease, sparing gut MAO-A so low doses avoid the Cheese Reaction — remember its amphetamine metabolites cause insomnia!',
    highYieldTags: ['Selective MAO-B (PD)', 'Spares MAO-A (low dose)', 'Amphetamine metabolites'],
  },
  {
    id: 'tolcapone',
    genericName: 'Tolcapone',
    brandExamples: ['Tasmar'],
    class: 'Sympathomimetic — Indirect (COMT Inhibitor)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Central & peripheral COMT inhibitor prolonging Levodopa "on" time in Parkinson’s disease; restricted due to FULMINANT HEPATOTOXICITY.',
    moaPD:
      'Reversibly inhibits catechol-O-methyltransferase (COMT) both peripherally AND centrally (crosses BBB), preventing O-methylation of Levodopa and dopamine to prolong Levodopa half-life and reduce "wearing-off".',
    pk: {
      absorption: 'Rapid oral absorption (~65%).',
      distribution: '>99% protein bound; penetrates CNS (unlike Entacapone, which is peripheral-only).',
      metabolism: 'Hepatic UGT glucuronidation and CYP3A4/CYP2A6 oxidation.',
      elimination: 'Renal (~60%) and fecal (~40%).',
      cypNotes: 'Minimal CYP burden; always given alongside Levodopa/Carbidopa.',
      halfLife: '2–3 hours',
    },
    indications: [
      'Adjunct to Levodopa/Carbidopa in Parkinson’s disease with refractory end-of-dose "wearing-off" fluctuations (2nd-line after Entacapone)',
    ],
    adrs: {
      common: [
        'Exacerbated Levodopa dyskinesias, nausea, orthostatic hypotension, and hallucinations',
        'Diarrhoea and harmless dark yellow-orange urine discoloration',
      ],
      redFlag: [
        'FATAL FULMINANT HEPATOTOXICITY / acute liver failure (black-box warning — requires strict LFT monitoring!)',
        'Rhabdomyolysis and neuroleptic malignant-like syndrome on abrupt withdrawal',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-Selective MAOIs (Phenelzine)',
        severity: 'major',
        mechanism: 'Blocks both major catecholamine degradation pathways (COMT + MAO) → hypertensive crisis.',
        management: 'Contraindicated with non-selective MAOIs.',
      },
    ],
    contraindications: [
      'Active liver disease or baseline elevated ALT/AST',
      'Concurrent non-selective MAOIs',
    ],
    antidoteOrMonitoring:
      'Mandatory baseline and frequent LFT monitoring (every 2–4 weeks initially); discontinue immediately if ALT/AST exceeds 2× ULN or no benefit within 3 weeks.',
    examPearl:
      'Compare the two COMT inhibitors in Parkinson’s: Tolcapone acts centrally & peripherally but causes FATAL HEPATOTOXICITY (black box); Entacapone acts peripherally only and is safer for the liver!',
    highYieldTags: ['COMT inhibitor (PD)', 'Central + peripheral', 'Fulminant hepatotoxicity'],
  },
  {
    id: 'ephedrine',
    genericName: 'Ephedrine',
    brandExamples: ['Akovaz'],
    class: 'Sympathomimetic — Mixed-Acting',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Mixed-acting sympathomimetic (direct α/β agonist + indirect NA release); orally active, long duration, excreted unchanged in urine, CNS stimulation/abuse risk.',
    moaPD:
      'Mixed mechanism: directly activates α1, α2, β1, and β2 adrenoceptors AND indirectly promotes endogenous noradrenaline release from sympathetic nerve endings (shows tachyphylaxis with repeat doses as NA stores deplete).',
    pk: {
      absorption: 'Orally active (non-catechol — resistant to gut MAO and COMT); also IV/IM.',
      distribution: 'Lipophilic — readily crosses blood-brain barrier (CNS stimulation).',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Excreted largely UNCHANGED in urine (acidic urine accelerates elimination).',
      cypNotes: 'No CYP450 interactions; hypertensive crisis with MAOIs.',
      halfLife: '3–6 hours (much longer duration than adrenaline)',
    },
    indications: [
      'Spinal/epidural anaesthesia-induced hypotension (IV bolus — preserves uterine blood flow in obstetric C-section)',
      'Limited oral use today due to CNS stimulation and abuse/precursor risk (historically asthma/decongestant)',
    ],
    adrs: {
      common: [
        'CNS stimulation: insomnia, tremor, anxiety, and restlessness',
        'Tachycardia, palpitations, and elevated BP',
      ],
      redFlag: [
        'Abuse potential (and illicit methamphetamine precursor)',
        'Hypertensive crisis, arrhythmias, myocardial ischaemia, and urinary retention in BPH',
      ],
    },
    ddis: [
      {
        interactingDrug: 'MAOIs (Phenelzine)',
        severity: 'major',
        mechanism: 'Potentiates indirect NA release → malignant hypertensive crisis.',
        management: 'Contraindicated with MAOIs.',
      },
    ],
    contraindications: [
      'Uncontrolled hypertension, severe CAD, tachyarrhythmias, hyperthyroidism, and MAOI use',
    ],
    antidoteOrMonitoring:
      'Monitor BP, HR, and ECG during IV perioperative use; expect tachyphylaxis with repeated boluses.',
    examPearl:
      'Ephedrine is the textbook MIXED-ACTING sympathomimetic (direct α/β + indirect NA release): orally effective (resists MAO/COMT), crosses BBB (CNS stimulation), excreted unchanged in urine, and exhibits tachyphylaxis!',
    highYieldTags: ['Mixed-acting prototype', 'Orally active / renal unchanged', 'Tachyphylaxis & abuse risk'],
  },
  {
    id: 'clonidine',
    genericName: 'Clonidine',
    brandExamples: ['Catapres'],
    class: 'Central Sympatholytic / Selective α2 Agonist',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Central brainstem α2 agonist lowering sympathetic outflow, HR, CO & TPR; notorious for REBOUND HYPERTENSION on abrupt withdrawal!',
    moaPD:
      'Stimulates presynaptic/central α2-adrenoceptors in the brainstem vasomotor centre (nucleus tractus solitarius / RVLM) → ↓ central sympathetic outflow & peripheral NA release → ↓ HR, ↓ CO, and ↓ TPR.',
    pk: {
      absorption: 'High oral bioavailability (~75–95%); also transdermal patch (weekly).',
      distribution: 'Lipophilic — rapidly enters CNS.',
      metabolism: 'Partial hepatic metabolism (~50%).',
      elimination: 'Renal excretion (~50% unchanged).',
      cypNotes: 'No major CYP450 interactions, but dangerous pharmacodynamic interaction with β-blockers on withdrawal.',
      halfLife: '12–16 hours',
    },
    indications: [
      'Hypertension (resistant/adjunctive) and hypertensive urgency',
      'Opioid/alcohol withdrawal symptom relief and ADHD (extended-release)',
    ],
    adrs: {
      common: [
        'Marked sedation, fatigue, dizziness, and dry mouth',
        'Postural hypotension and bradycardia',
      ],
      redFlag: [
        'Severe REBOUND HYPERTENSIVE CRISIS upon abrupt withdrawal (sympathetic surge — ALWAYS taper slowly over days!)',
        'AV block and severe bradycardia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Beta-Blockers (Propranolol, Metoprolol)',
        severity: 'major',
        mechanism: 'Additive bradycardia/AV block, AND abruptly stopping clonidine while on a β-blocker causes catastrophic unopposed α1 rebound HTN!',
        management: 'Always taper off the β-blocker FIRST over several days before tapering clonidine.',
      },
      {
        interactingDrug: 'TCAs (Amitriptyline)',
        severity: 'moderate',
        mechanism: 'TCAs block α2 receptors and antagonize clonidine’s antihypertensive action.',
        management: 'Avoid combination or monitor BP closely.',
      },
    ],
    contraindications: [
      'Severe sinus bradycardia, sick sinus syndrome, or 2nd/3rd-degree AV block',
      'Never discontinue abruptly!',
    ],
    antidoteOrMonitoring:
      'Counsel strict adherence (never miss doses abruptly); taper over ≥4–7 days when stopping. Treat rebound crisis with IV Labetalol or Phentolamine + restarting Clonidine.',
    examPearl:
      'Central α2 agonist = turns DOWN the brainstem sympathetic tap (sedation, dry mouth, bradycardia). #1 exam trap: ABRUPT WITHDRAWAL triggers malignant REBOUND HYPERTENSION (especially dangerous if still taking a β-blocker)!',
    highYieldTags: ['Central α2 agonist', 'Rebound hypertension', 'Sedation & dry mouth'],
  },
  {
    id: 'methyldopa',
    genericName: 'Methyldopa',
    brandExamples: ['Aldomet'],
    class: 'Central Sympatholytic (α2 Agonist Prodrug)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'First-line antihypertensive in PREGNANCY (CNS prodrug → α-methylnorepinephrine); watch Coombs-positive haemolytic anaemia and hepatotoxicity.',
    moaPD:
      'Prodrug transported into CNS neurons and converted via dopa decarboxylase & dopamine β-hydroxylase into active α-methylnorepinephrine (a "false neurotransmitter") that stimulates central α2 receptors → ↓ sympathetic outflow and BP while preserving uteroplacental perfusion.',
    pk: {
      absorption: 'Incomplete, variable oral absorption (~25–50%).',
      distribution: 'Crosses blood-brain barrier via active L-amino acid transport.',
      metabolism: 'CNS enzymatic conversion to active α-methylnorepinephrine; hepatic sulfate conjugation.',
      elimination: 'Renal excretion (~70% as parent and conjugates).',
      cypNotes: 'No major CYP450 interactions; iron supplements reduce oral absorption.',
      halfLife: 'Plasma ~2 h (antihypertensive effect persists 12–24 h)',
    },
    indications: [
      'Hypertension in PREGNANCY (long-established fetal safety — classic first-line alongside Labetalol/Nifedipine)',
    ],
    adrs: {
      common: [
        'Sedation, drowsiness, dry mouth, and nasal congestion',
        'Postural hypotension and bradycardia',
      ],
      redFlag: [
        'Direct Coombs-positive autoimmune HAEMOLYTIC ANAEMIA (classic high-yield ADR!)',
        'Hepatotoxicity / drug-induced hepatitis',
        'Drug-induced lupus (ANA+) and hyperprolactinaemia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Oral Iron Supplements (Ferrous Sulfate)',
        severity: 'moderate',
        mechanism: 'Chelates methyldopa in GI tract, reducing absorption and causing uncontrolled pregnancy BP.',
        management: 'Separate methyldopa and prenatal iron tablets by at least 2 hours!',
      },
      {
        interactingDrug: 'Lithium',
        severity: 'moderate',
        mechanism: 'May precipitate neurotoxic lithium signs even at normal serum levels.',
        management: 'Monitor for tremor/ataxia.',
      },
    ],
    contraindications: [
      'Active liver disease (acute hepatitis or active cirrhosis)',
      'History of methyldopa-induced liver injury or haemolytic anaemia',
    ],
    antidoteOrMonitoring:
      'Monitor BP, baseline/periodic FBC + Coombs test (if anaemia develops), and LFTs; separate from prenatal iron tablets by 2 hours.',
    examPearl:
      'Pregnancy HTN classic: Methyldopa → CNS α-methylnorepinephrine → activates central α2 receptors (safe for fetus!). Remember its two signature red flags: POSITIVE COOMBS HAEMOLYTIC ANAEMIA and HEPATOTOXICITY!',
    highYieldTags: ['Pregnancy HTN safe', 'α-methylnorepinephrine', 'Coombs+ haemolysis & LFTs'],
  },
  {
    id: 'phenoxybenzamine',
    genericName: 'Phenoxybenzamine',
    brandExamples: ['Dibenzyline'],
    class: 'Alpha-Adrenoceptor Blocker — Non-Selective (α1 + α2)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'IRREVERSIBLE (non-competitive) α1 + α2 blocker for pre-op phaeochromocytoma (lasts days); causes postural hypotension and marked reflex tachycardia.',
    moaPD:
      'Forms a covalent bond causing IRREVERSIBLE (non-competitive) blockade of both α1 (prolonged arterial/venous dilation) and presynaptic α2 receptors (removes negative feedback → ↑ NA release → marked β1 reflex tachycardia).',
    pk: {
      absorption: 'Incomplete oral absorption (~20–30%).',
      distribution: 'Highly lipophilic; accumulates in adipose tissue.',
      metabolism: 'Hepatic dealkylation.',
      elimination: 'Renal and biliary.',
      cypNotes: 'No major CYP450 interactions.',
      halfLife: 'Plasma ~24 h; clinical α-blockade lasts 3–7 DAYS until new α-receptors are synthesized!',
    },
    indications: [
      'Pre-operative BP stabilization in phaeochromocytoma (start 7–14 days BEFORE surgery and ALWAYS BEFORE any β-blocker!)',
      'Inoperable or metastatic phaeochromocytoma',
    ],
    adrs: {
      common: [
        'Postural (orthostatic) hypotension and dizziness',
        'Nasal congestion, miosis, and inhibition of ejaculation',
      ],
      redFlag: [
        'Marked REFLEX TACHYCARDIA and arrhythmias (due to presynaptic α2 blockade + vasodilation!)',
        'Prolonged refractory hypotension (lasts days because blockade is irreversible — cannot be overcome by adrenaline!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Adrenaline ("Epinephrine Reversal")',
        severity: 'major',
        mechanism: 'With α1 receptors irreversibly blocked, adrenaline stimulates unopposed β2 vasodilation → PARADOXICAL HYPOTENSION!',
        management: 'Never use adrenaline to treat phenoxybenzamine hypotension — use Noradrenaline/fluids.',
      },
    ],
    contraindications: [
      'Conditions where hypotension is dangerous (severe CAD, cerebrovascular disease, shock)',
    ],
    antidoteOrMonitoring:
      'In phaeochromocytoma, ALWAYS establish α-blockade FIRST (phenoxybenzamine + high salt/fluid) before adding a β-blocker to control reflex tachycardia!',
    examPearl:
      'Phaeochromocytoma golden rule: Give α-blocker (Phenoxybenzamine) FIRST, β-blocker SECOND — giving a β-blocker alone leaves unopposed α1 vasoconstriction and triggers fatal hypertensive crisis! Also remember "Epinephrine Reversal" (adrenaline drops BP after α-blockade).',
    highYieldTags: ['Irreversible α1+α2', 'Pre-op phaeochromocytoma', 'Reflex tachycardia & days duration'],
  },
  {
    id: 'phentolamine',
    genericName: 'Phentolamine',
    brandExamples: ['Regitine', 'OraVerse'],
    class: 'Alpha-Adrenoceptor Blocker — Non-Selective (α1 + α2)',
    systems: ['CVS', 'Emergency'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'REVERSIBLE (competitive) short-acting IV/IM α1 + α2 blocker for acute phaeochromocytoma/MAOI-tyramine/clonidine hypertensive crises and catecholamine extravasation.',
    moaPD:
      'Competitively and reversibly blocks α1 and α2 adrenoceptors, producing rapid, short-acting peripheral vasodilation (plus marked reflex tachycardia from α2 blockade).',
    pk: {
      absorption: 'Administered IV or IM (or local subcutaneous infiltration for vasopressor extravasation).',
      distribution: 'Rapid onset (1–2 min IV); short duration (10–30 min).',
      metabolism: 'Extensive hepatic metabolism.',
      elimination: 'Renal (~10–13% unchanged).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~19 minutes (IV)',
    },
    indications: [
      'Hypertensive crisis in phaeochromocytoma (intra-operative or acute)',
      'MAOI–tyramine "Cheese Reaction" and clonidine-withdrawal hypertensive crisis',
      'Local infiltration antidote for IV catecholamine (Noradrenaline/Dopamine) extravasation necrosis',
    ],
    adrs: {
      common: [
        'Flushing, nasal congestion, dizziness, and orthostatic hypotension',
      ],
      redFlag: [
        'Marked reflex tachycardia and cardiac arrhythmias',
        'Acute myocardial ischaemia / angina (from severe tachycardia + hypotension)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Adrenaline ("Epinephrine Reversal")',
        severity: 'major',
        mechanism: 'Blocks α1 receptors, unmasking adrenaline’s β2-mediated hypotension.',
        management: 'Use Noradrenaline if vasopressor rescue is required.',
      },
    ],
    contraindications: [
      'Myocardial infarction, history of MI, coronary insufficiency, or angina',
    ],
    antidoteOrMonitoring:
      'Continuous ECG and invasive/frequent BP monitoring during IV administration.',
    examPearl:
      'Phenoxybenzamine = IRREVERSIBLE oral α-blocker (days, pre-op phaeo); Phentolamine = REVERSIBLE short-acting IV α-blocker (minutes, acute phaeo/Cheese Reaction crisis & Noradrenaline extravasation rescue)!',
    highYieldTags: ['Reversible α1+α2 (IV)', 'Cheese Reaction & extravasation', 'Marked reflex tachycardia'],
  },
  {
    id: 'prazosin',
    genericName: 'Prazosin',
    brandExamples: ['Minipress'],
    class: 'Alpha-Adrenoceptor Blocker — Selective α1',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Selective postsynaptic α1 blocker for HTN & BPH (spares presynaptic α2 → mild reflex tachycardia); start low AT BEDTIME to avoid first-dose syncope!',
    moaPD:
      'Selectively and competitively blocks postsynaptic α1-adrenoceptors on arterioles/veins (vasodilation → ↓ TPR & ↓ BP) and prostatic/bladder neck smooth muscle (relieves BPH obstruction), sparing presynaptic α2 autoreceptors so reflex tachycardia is much milder.',
    pk: {
      absorption: 'Oral bioavailability ~50–70% (first-pass metabolism); requires BD/TDS dosing.',
      distribution: '~95% bound to plasma proteins.',
      metabolism: 'Extensive hepatic metabolism (demethylation and conjugation).',
      elimination: 'Primarily biliary/fecal (>90%).',
      cypNotes: 'No major CYP450 inhibition; additive hypotension with PDE5 inhibitors & diuretics.',
      halfLife: '2–3 hours',
    },
    indications: [
      'Hypertension (especially with co-existing BPH; 2nd/3rd-line add-on)',
      'Benign prostatic hyperplasia (BPH — improves urinary flow)',
      'PTSD-associated nightmares (off-label — crosses BBB)',
    ],
    adrs: {
      common: [
        'Postural hypotension, dizziness, headache, and drowsiness',
        'Nasal congestion and mild reflex tachycardia',
      ],
      redFlag: [
        'FIRST-DOSE PHENOMENON / SYNCOPE (severe sudden orthostatic collapse 30–90 min after 1st dose — ALWAYS start low at bedtime!)',
        'Intraoperative Floppy Iris Syndrome (IFIS) during cataract surgery',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil) / Diuretics',
        severity: 'major',
        mechanism: 'Additive venous/arterial dilation → severe symptomatic hypotension and syncope.',
        management: 'Start at lowest doses and monitor standing BP carefully.',
      },
    ],
    contraindications: [
      'Severe hypotension or history of orthostatic syncope',
      'Caution in elderly patients (high fall/hip-fracture risk) and heart failure (ALLHAT increased HF)',
    ],
    antidoteOrMonitoring:
      'Counsel patient to take the FIRST dose (and any dose increase) at BEDTIME lying down and rise slowly from bed.',
    examPearl:
      'Why does Prazosin cause LESS reflex tachycardia than Phenoxybenzamine? It selectively blocks postsynaptic α1 while sparing presynaptic α2 negative feedback! Mandatory OSCE counseling: take 1st dose AT BEDTIME to prevent first-dose syncope!',
    highYieldTags: ['Selective α1 prototype', 'First-dose syncope (bedtime)', 'HTN + BPH'],
  },
  {
    id: 'doxazosin',
    genericName: 'Doxazosin',
    brandExamples: ['Cardura'],
    class: 'Alpha-Adrenoceptor Blocker — Selective α1',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Long-acting once-daily selective α1 blocker for HTN and BPH; same first-dose syncope and orthostatic hypotension precautions as Prazosin.',
    moaPD:
      'Selectively blocks postsynaptic α1 receptors on vascular smooth muscle and prostatic/bladder neck stroma, lowering BP and improving BPH urinary flow with OD convenience.',
    pk: {
      absorption: 'Oral bioavailability ~65%; slow onset enables once-daily (OD) dosing.',
      distribution: '~98% plasma protein bound.',
      metabolism: 'Extensive hepatic metabolism.',
      elimination: 'Predominantly biliary/fecal (~63%) and renal (~9%).',
      cypNotes: 'No major CYP450 interactions.',
      halfLife: '19–22 hours (longer t½ than Prazosin → OD dosing)',
    },
    indications: [
      'Hypertension (add-on therapy, especially with BPH)',
      'Benign prostatic hyperplasia (BPH)',
    ],
    adrs: {
      common: [
        'Dizziness, postural hypotension, fatigue, nasal congestion, and mild peripheral oedema',
      ],
      redFlag: [
        'First-dose phenomenon / orthostatic syncope (start 1 mg at bedtime!)',
        'Increased heart failure hospitalization risk as HTN monotherapy and intraoperative floppy iris syndrome (IFIS)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'PDE5 Inhibitors (Sildenafil, Tadalafil)',
        severity: 'major',
        mechanism: 'Additive vasodilation → symptomatic hypotension/syncope.',
        management: 'Stabilize α-blocker dose first and start PDE5 inhibitor at lowest dose.',
      },
    ],
    contraindications: [
      'History of orthostatic hypotension/syncope; caution in elderly (falls) and heart failure',
    ],
    antidoteOrMonitoring:
      'Start 1 mg at bedtime and titrate slowly; monitor standing BP.',
    examPearl:
      'Doxazosin shares Prazosin’s exact selective α1 pharmacology and bedtime first-dose rule, with a much longer t½ (~22 h) allowing convenient once-daily dosing.',
    highYieldTags: ['Long-acting selective α1', 'OD dosing (HTN + BPH)', 'First-dose syncope'],
  },
  {
    id: 'tamsulosin',
    genericName: 'Tamsulosin',
    brandExamples: ['Flomax', 'Harnal'],
    class: 'Alpha-Adrenoceptor Blocker — Selective α1',
    systems: ['CVS', 'URS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Uroselective α1A/α1D blocker relaxing prostate & bladder neck in BPH with minimal BP drop; watch retrograde ejaculation and floppy iris (IFIS).',
    moaPD:
      'Selectively blocks α1A (and α1D) adrenoceptors concentrated in the prostate, prostatic urethra, and bladder neck smooth muscle, relieving BPH urinary outflow obstruction with much less vascular α1B vasodilation.',
    pk: {
      absorption: 'Well absorbed orally (take 30 min after the same meal daily to keep levels steady).',
      distribution: '>99% bound to plasma proteins.',
      metabolism: 'Hepatic CYP3A4 and CYP2D6 metabolism.',
      elimination: 'Renal excretion as metabolites.',
      cypNotes: 'CYP3A4/CYP2D6 substrate (strong inhibitors increase orthostatic risk).',
      halfLife: '9–15 hours (once daily modified-release)',
    },
    indications: [
      'Benign prostatic hyperplasia (BPH — preferred 1st-line α-blocker because minimal BP drop; NOT used for HTN!)',
      'Medical expulsive therapy for distal ureteric stones (off-label)',
    ],
    adrs: {
      common: [
        'Abnormal / retrograde ejaculation (very common)',
        'Mild dizziness and nasal congestion',
      ],
      redFlag: [
        'Intraoperative Floppy Iris Syndrome (IFIS) during cataract surgery (inform ophthalmologist!)',
        'Orthostatic hypotension/syncope (much rarer than Prazosin, still caution in elderly/severe orthostasis)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Strong CYP3A4 Inhibitors (Ketoconazole, Clarithromycin) / PDE5 Inhibitors',
        severity: 'moderate',
        mechanism: 'Elevates tamsulosin exposure and increases orthostatic dizziness.',
        management: 'Monitor standing BP and dizziness.',
      },
    ],
    contraindications: [
      'History of severe orthostatic hypotension/syncope or severe hepatic impairment',
    ],
    antidoteOrMonitoring:
      'Take 30 min after meal; inform eye surgeon before any cataract surgery (IFIS risk).',
    examPearl:
      'Tamsulosin selectively targets prostatic α1A receptors — making it 1st-line for BPH WITHOUT lowering systemic BP (unlike Prazosin/Doxazosin), with signature ADRs of retrograde ejaculation and cataract Floppy Iris Syndrome!',
    highYieldTags: ['Uroselective α1A (BPH)', 'Minimal BP drop', 'Retrograde ejaculation & IFIS'],
  },
  {
    id: 'propranolol',
    genericName: 'Propranolol',
    brandExamples: ['Inderal'],
    class: 'Beta-Blocker — Non-Selective (β1 + β2)',
    systems: ['CVS', 'CNS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Lipophilic non-selective β1/β2 blocker prototype (crosses BBB) for HTN, angina, MI, migraine, tremor & thyroid storm; STRICT CI in asthma/COPD!',
    moaPD:
      'Competitively blocks cardiac/renal JG β1 receptors (↓ HR, ↓ contractility, ↓ CO, ↓ renin) AND bronchial/vascular/metabolic β2 receptors; high lipophilicity enables CNS entry and peripheral T4 → T3 inhibition.',
    pk: {
      absorption: 'Complete oral absorption, but high variable hepatic first-pass (~25% bioavailability).',
      distribution: 'Highly lipophilic — readily CROSSES blood-brain barrier (explains migraine, tremor, nightmares!).',
      metabolism: 'Extensive hepatic CYP2D6 and CYP1A2 oxidation.',
      elimination: 'Renal excretion as inactive glucuronides.',
      cypNotes: 'CYP2D6/CYP1A2 substrate; cimetidine and fluoxetine raise levels.',
      halfLife: '3–6 hours',
    },
    indications: [
      'Hypertension, stable angina (CIHD), post-MI secondary prevention, and tachyarrhythmias',
      'Migraine prophylaxis, essential tremor, and performance anxiety (CNS penetration)',
      'Thyroid storm / thyrotoxicosis symptom control & variceal bleeding prophylaxis in portal hypertension',
    ],
    adrs: {
      common: [
        'Fatigue, cold extremities, vivid dreams/nightmares, depression, and insomnia (lipophilic CNS entry)',
        'Hyperlipidaemia (↑ TG, ↓ HDL) and erectile dysfunction',
      ],
      redFlag: [
        'Severe BRONCHOSPASM in asthma/COPD (β2 blockade — ABSOLUTE CI!)',
        'Severe bradycardia, hypotension, AV heart block, and acute HF decompensation',
        'Masks hypoglycaemia warning symptoms (tachycardia/tremor) AND impairs β2 hepatic glycogenolysis recovery in diabetics!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-DHP CCBs (Verapamil, Diltiazem)',
        severity: 'major',
        mechanism: 'Additive SA/AV nodal suppression and negative inotropy → severe bradycardia, heart block, or asystole.',
        management: 'Avoid concurrent prescribing.',
      },
      {
        interactingDrug: 'Insulin / Sulfonylureas / Adrenaline',
        severity: 'major',
        mechanism: 'Masks hypoglycaemia & delays recovery; with adrenaline leaves unopposed α1 hypertensive crisis.',
        management: 'Monitor CBG closely; in β-blocked anaphylaxis give IV Glucagon.',
      },
    ],
    contraindications: [
      'Asthma and COPD (bronchospasm)',
      'Severe bradycardia (<50 bpm), 2nd/3rd-degree AV block, and acute decompensated heart failure',
    ],
    antidoteOrMonitoring:
      'Overdose antidote: IV Glucagon (activates cardiac cAMP via non-β Gs receptors) + IV Atropine + high-dose insulin-euglycemia. Never stop abruptly (rebound angina/MI)!',
    examPearl:
      'Propranolol is the lipophilic non-selective β1+β2 prototype — crosses BBB (treats migraine/tremor/anxiety, causes nightmares/depression), treats portal HTN & thyroid storm, masks hypoglycaemia, and is STRICTLY CI in asthma/COPD!',
    highYieldTags: ['Non-selective β1+β2', 'Lipophilic (crosses BBB)', 'Asthma CI / Glucagon rescue'],
  },
  {
    id: 'nadolol',
    genericName: 'Nadolol',
    brandExamples: ['Corgard'],
    class: 'Beta-Blocker — Non-Selective',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Long-acting hydrophilic non-selective β1/β2 blocker (renally excreted unchanged, OD); same asthma/bradycardia/AV-block CIs as Propranolol.',
    moaPD:
      'Competitively blocks β1 and β2 adrenoceptors with very long plasma half-life (OD dosing) and low lipophilicity (minimal CNS penetration compared to Propranolol).',
    pk: {
      absorption: 'Incomplete oral absorption (~30%).',
      distribution: 'Hydrophilic — poor blood-brain barrier penetration (fewer CNS nightmares).',
      metabolism: 'Not metabolized in the liver.',
      elimination: 'Excreted unchanged by the kidneys (adjust in CKD!).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '14–24 hours (longest-acting non-selective β-blocker)',
    },
    indications: [
      'Hypertension and chronic stable angina pectoris',
      'Portal hypertension / oesophageal variceal bleed prophylaxis and congenital long QT syndrome',
    ],
    adrs: {
      common: [
        'Fatigue, bradycardia, and cold extremities',
      ],
      redFlag: [
        'Bronchospasm in asthma/COPD (non-selective β2 blockade)',
        'Severe bradycardia, AV heart block, and acute HF decompensation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem',
        severity: 'major',
        mechanism: 'Additive AV nodal depression and bradycardia.',
        management: 'Avoid concurrent prescribing.',
      },
    ],
    contraindications: [
      'Asthma/COPD, severe bradycardia, 2nd/3rd-degree AV block, and acute decompensated HF',
    ],
    antidoteOrMonitoring:
      'Adjust dosing interval in CKD; monitor HR, BP, and never stop abruptly (rebound angina). Overdose antidote: IV Glucagon.',
    examPearl:
      'Nadolol = Non-selective β-blocker with a LONG half-life (14–24 h, OD), hydrophilic (less CNS sedation), and 100% renal excretion!',
    highYieldTags: ['Long t½ non-selective β', 'Hydrophilic / renal', 'Asthma & AV block CI'],
  },
  {
    id: 'pindolol',
    genericName: 'Pindolol',
    brandExamples: ['Visken'],
    class: 'Beta-Blocker — Partial Agonist (ISA)',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Non-selective β-blocker with Intrinsic Sympathomimetic Activity (ISA / partial agonist) causing less resting bradycardia; NOT preferred post-MI.',
    moaPD:
      'Acts as a partial agonist at β-adrenoceptors (ISA): blocks high sympathetic surges during exercise/stress (↓ exercise HR & angina), while providing mild baseline β stimulation at rest (less resting bradycardia and less adverse lipid shift).',
    pk: {
      absorption: 'Well absorbed orally (~85–95%).',
      distribution: 'Moderately lipophilic.',
      metabolism: 'Partial hepatic metabolism (~60%).',
      elimination: 'Renal (~35–40% unchanged).',
      cypNotes: 'Minimal CYP450 burden.',
      halfLife: '3–4 hours',
    },
    indications: [
      'Chronic ischaemic heart disease (CIHD) / angina and hypertension (especially if resting bradycardia limits standard β-blockers)',
    ],
    adrs: {
      common: [
        'Insomnia, vivid dreams, fatigue, and mild tremor',
      ],
      redFlag: [
        'Still risks bronchospasm in asthma/COPD and AV block (class precautions)',
        'Does NOT reduce mortality post-MI (avoid in acute MI / post-MI secondary prevention!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem',
        severity: 'major',
        mechanism: 'Additive cardiac conduction slowing.',
        management: 'Avoid combination.',
      },
    ],
    contraindications: [
      'Asthma/COPD, overt heart failure, cardiogenic shock, and 2nd/3rd-degree AV block',
    ],
    antidoteOrMonitoring:
      'Monitor resting/exercise HR and BP; avoid abrupt discontinuation.',
    examPearl:
      'Pindolol & Acebutolol = Partial Agonists (ISA) — cause less resting bradycardia, BUT lose cardioprotective mortality benefit post-MI!',
    highYieldTags: ['Partial agonist (ISA)', 'Less resting bradycardia', 'CIHD / avoid post-MI'],
  },
  {
    id: 'metoprolol',
    genericName: 'Metoprolol',
    brandExamples: ['Betaloc', 'Lopressor', 'Toprol-XL'],
    class: 'Beta-Blocker — β1-Selective',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Cardioselective β1-blocker prototype (hepatic CYP2D6 metabolism) for HTN, angina, MI, HFrEF (succinate), and arrhythmias; avoid with non-DHP CCBs.',
    moaPD:
      'Selectively blocks cardiac β1 receptors (↓ HR, ↓ contractility, ↓ AV conduction, ↓ myocardial O2 demand) and renal juxtaglomerular β1 receptors (↓ renin release); selectivity diminishes at high doses.',
    pk: {
      absorption: 'Well absorbed orally (~95%; ~50% first-pass); tartrate (IR, BD) vs succinate (CR/XL, OD for HFrEF).',
      distribution: 'Moderately lipophilic (crosses BBB).',
      metabolism: 'Extensive hepatic CYP2D6 oxidation (no renal adjustment needed!).',
      elimination: 'Renal excretion as inactive metabolites (<5% unchanged).',
      cypNotes: 'CYP2D6 substrate — fluoxetine, paroxetine, and amiodarone increase metoprolol levels.',
      halfLife: '3–7 hours (IR); 24 h effect (succinate XL)',
    },
    indications: [
      'Hypertension and stable angina (CIHD)',
      'Acute MI and post-MI secondary prevention (reduces mortality)',
      'Heart failure with reduced ejection fraction (HFrEF — Metoprolol succinate XL proves mortality benefit!)',
      'Supraventricular arrhythmias / AF rate control',
    ],
    adrs: {
      common: [
        'Fatigue, dizziness, bradycardia, and mild hypotension',
        'Cold extremities and sleep disturbance',
      ],
      redFlag: [
        'Severe bradycardia, 2nd/3rd-degree AV block, and acute decompensated heart failure',
        'Bronchospasm in asthma at higher doses (loss of β1 selectivity)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Non-DHP CCBs (Verapamil, Diltiazem)',
        severity: 'major',
        mechanism: 'Additive SA/AV nodal depression and negative inotropy → heart block or asystole.',
        management: 'Avoid concurrent prescribing.',
      },
      {
        interactingDrug: 'CYP2D6 Inhibitors (Fluoxetine, Paroxetine, Amiodarone)',
        severity: 'moderate',
        mechanism: 'Slows hepatic metoprolol clearance → pronounced bradycardia.',
        management: 'Monitor HR and ECG PR interval.',
      },
    ],
    contraindications: [
      'Severe bradycardia, 2nd/3rd-degree AV block, and acutely decompensated HF',
      'Caution/avoid in brittle asthma (even β1-selective blockers lose selectivity at high doses)',
    ],
    antidoteOrMonitoring:
      'Monitor HR, BP, and ECG; never discontinue abruptly (rebound angina). Overdose antidote: IV Glucagon.',
    examPearl:
      'Metoprolol (hepatic CYP2D6) vs Atenolol (hydrophilic, renal): Metoprolol succinate is one of the 3 β-blockers proven to save lives in HFrEF (Bisoprolol, Carvedilol, Metoprolol succinate)!',
    highYieldTags: ['β1-selective prototype', 'Hepatic CYP2D6', 'HFrEF / MI / CIHD'],
  },
  {
    id: 'bisoprolol',
    genericName: 'Bisoprolol',
    brandExamples: ['Concor'],
    class: 'Beta-Blocker — β1-Selective',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Highly β1-selective once-daily blocker with balanced hepatic/renal clearance; cornerstone mortality-reducing β-blocker in HFrEF, MI, HTN, and angina.',
    moaPD:
      'Potently and highly selectively blocks cardiac and renal JG β1-adrenoceptors (↓ HR, ↓ CO, ↓ renin), improving survival in HFrEF and controlling ischaemia in angina.',
    pk: {
      absorption: 'High oral bioavailability (~90%), unaffected by food.',
      distribution: 'Low-moderate lipophilicity.',
      metabolism: 'Balanced 50% hepatic (CYP3A4) and 50% unchanged renal excretion.',
      elimination: 'Dual renal (50% unchanged) and hepatic clearance.',
      cypNotes: 'Minimal clinically significant CYP interactions.',
      halfLife: '9–12 hours (once daily)',
    },
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF — start low, go slow; proven mortality reduction)',
      'Hypertension, stable angina (CIHD), post-MI, and AF rate control',
    ],
    adrs: {
      common: [
        'Fatigue, dizziness, bradycardia, and cold extremities',
      ],
      redFlag: [
        'Severe bradycardia, AV heart block, hypotension, and worsening acute decompensated HF',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem / Digoxin',
        severity: 'major',
        mechanism: 'Additive negative chronotropy and AV block.',
        management: 'Avoid Verapamil/Diltiazem; monitor HR and ECG.',
      },
    ],
    contraindications: [
      'Acute decompensated heart failure, cardiogenic shock, severe bradycardia, 2nd/3rd-degree AV block, and severe asthma',
    ],
    antidoteOrMonitoring:
      'Start very low (1.25 mg OD) in stable HFrEF and titrate every 2 weeks while monitoring HR, BP, and fluid status.',
    examPearl:
      'Remember the "BCM" trio of HFrEF mortality-reducing β-blockers: Bisoprolol, Carvedilol, Metoprolol succinate (start ONLY once acute congestion is resolved, start low & go slow)!',
    highYieldTags: ['Highly β1-selective', 'HFrEF mortality benefit', '50% renal / 50% hepatic'],
  },
  {
    id: 'esmolol',
    genericName: 'Esmolol',
    brandExamples: ['Brevibloc'],
    class: 'Beta-Blocker — β1-Selective (Ultra-Short Acting)',
    systems: ['CVS', 'Emergency'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Ultra-short-acting IV β1-blocker (t½ ~9 min, RBC esterase hydrolysis) for acute perioperative tachyarrhythmias and aortic dissection.',
    moaPD:
      'Selectively blocks cardiac β1 adrenoceptors to rapidly slow SA/AV nodal conduction and reduce myocardial contractility/BP, with effects vanishing within 15–20 minutes after stopping the infusion.',
    pk: {
      absorption: 'IV bolus/infusion only; onset 1–2 minutes.',
      distribution: 'Rapid vascular/cardiac distribution.',
      metabolism: 'Rapidly hydrolyzed by RED BLOOD CELL (erythrocyte) esterases (independent of liver or kidney!).',
      elimination: 'Renal excretion of inactive acid metabolite.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~9 minutes (ultra-short acting!)',
    },
    indications: [
      'Acute perioperative tachycardia / hypertension',
      'Rapid ventricular rate control in acute AF/flutter or SVT',
      'Acute aortic dissection (rapidly titratable ↓ HR and dP/dt)',
    ],
    adrs: {
      common: [
        'Transient hypotension, diaphoresis, and infusion-site irritation',
      ],
      redFlag: [
        'Severe symptomatic bradycardia, AV heart block, and acute HF decompensation',
        'Bronchospasm at high doses',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem / Digoxin',
        severity: 'major',
        mechanism: 'Additive AV nodal block and cardiogenic shock.',
        management: 'Avoid IV non-DHP CCBs concurrently.',
      },
    ],
    contraindications: [
      'Severe sinus bradycardia, 2nd/3rd-degree AV block, cardiogenic shock, and acute decompensated HF',
    ],
    antidoteOrMonitoring:
      'Continuous ECG and arterial/frequent BP monitoring; if toxicity occurs, simply stop the infusion (clears in minutes!).',
    examPearl:
      'Esmolol = "Express-molol" (IV only, t½ ~9 min via RBC esterases) — ideal in acute ICU/aortic dissection because if BP drops, stopping the drip reverses it within minutes!',
    highYieldTags: ['Ultra-short IV β1 (9 min)', 'RBC esterase cleared', 'Aortic dissection / SVT'],
  },
  {
    id: 'labetalol',
    genericName: 'Labetalol',
    brandExamples: ['Trandate'],
    class: 'Combined Alpha + Beta Blocker',
    systems: ['CVS', 'Emergency'],
    block: 'CVS',
    isPrototype: true,
    summary:
      'Combined α1 + non-selective β blocker (IV/PO) for hypertensive emergencies, pregnancy HTN/pre-eclampsia, aortic dissection, and CIHD.',
    moaPD:
      'Blocks vascular α1 receptors (peripheral vasodilation → ↓ TPR without reflex tachycardia!) AND non-selective β1/β2 receptors (↓ HR, ↓ CO, ↓ renin; ~3:1 to 7:1 β:α potency ratio).',
    pk: {
      absorption: 'Oral (first-pass ~25% bioavailability) and IV (onset 2–5 min for hypertensive emergencies).',
      distribution: 'Moderately lipophilic.',
      metabolism: 'Hepatic glucuronidation (no renal adjustment required).',
      elimination: 'Renal (~55%) and biliary as inactive conjugates.',
      cypNotes: 'Minimal CYP450 interactions.',
      halfLife: '6–8 hours',
    },
    indications: [
      'Severe hypertension & hypertensive emergencies (IV — including acute aortic dissection & pre-eclampsia/eclampsia)',
      'Hypertension in pregnancy (1st-line oral agent alongside Methyldopa/Nifedipine)',
      'Chronic ischaemic heart disease (CIHD)',
    ],
    adrs: {
      common: [
        'Postural hypotension, dizziness, fatigue, and scalp tingling',
        'Nausea and nasal congestion',
      ],
      redFlag: [
        'Bradycardia, AV heart block, and acute HF decompensation',
        'Bronchospasm in asthma/COPD (blocks β2!)',
        'Rare idiosyncratic hepatotoxicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem',
        severity: 'major',
        mechanism: 'Additive bradycardia, AV block, and severe hypotension.',
        management: 'Avoid concurrent prescribing.',
      },
    ],
    contraindications: [
      'Asthma/COPD, severe bradycardia, 2nd/3rd-degree AV block, and acute decompensated HF',
    ],
    antidoteOrMonitoring:
      'Monitor BP (lying and standing) and ECG continuously during IV administration; check LFTs if jaundice/malaise occurs.',
    examPearl:
      'Labetalol blocks BOTH α1 and β receptors — lowering BP smoothly WITHOUT reflex tachycardia and preserving uteroplacental blood flow, making IV/oral Labetalol a superstar in pre-eclampsia and hypertensive emergencies!',
    highYieldTags: ['Combined α1 + β blocker', 'Pregnancy HTN / pre-eclampsia', 'Hypertensive emergency'],
  },
  {
    id: 'carvedilol',
    genericName: 'Carvedilol',
    brandExamples: ['Coreg', 'Dilatrend'],
    class: 'Combined Alpha + Beta Blocker',
    systems: ['CVS'],
    block: 'CVS',
    isPrototype: false,
    summary:
      'Combined α1 + non-selective β blocker with antioxidant properties; cornerstone mortality-reducing agent in HFrEF, severe HTN, and CIHD.',
    moaPD:
      'Blocks vascular α1 receptors (reduces afterload/TPR) and cardiac β1/β2 receptors (blunts sympathetic remodelling and lowers HR/O2 demand), plus exerts antiproliferative/antioxidant vascular effects.',
    pk: {
      absorption: 'Oral bioavailability ~25–35% (take WITH food to slow absorption and cut orthostatic dizziness!).',
      distribution: '>98% protein bound; lipophilic.',
      metabolism: 'Extensive hepatic CYP2D6 and CYP2C9 oxidation + glucuronidation.',
      elimination: 'Primarily biliary/fecal.',
      cypNotes: 'CYP2D6/CYP2C9 substrate; increases cyclosporine and digoxin levels.',
      halfLife: '7–10 hours (BD dosing)',
    },
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF — strong mortality reduction)',
      'Severe hypertension and chronic ischaemic heart disease (CIHD) / post-MI LV dysfunction',
    ],
    adrs: {
      common: [
        'Dizziness, postural hypotension (α1 block), fatigue, and mild fluid retention during early titration',
      ],
      redFlag: [
        'Bradycardia, AV heart block, and acute HF worsening if titrated too rapidly',
        'Bronchospasm in asthma/COPD (non-selective β2 blockade)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Verapamil / Diltiazem / Digoxin / Cyclosporine',
        severity: 'major',
        mechanism: 'Additive AV block with CCBs; increases digoxin and cyclosporine troughs.',
        management: 'Avoid non-DHP CCBs; monitor digoxin/cyclosporine TDM.',
      },
    ],
    contraindications: [
      'Asthma/COPD, severe bradycardia, 2nd/3rd-degree AV block, decompensated HF, and severe hepatic impairment',
    ],
    antidoteOrMonitoring:
      'Give WITH food; in HFrEF start low (3.125 mg BD) and double every 2 weeks while monitoring BP, HR, and weight.',
    examPearl:
      'Carvedilol = combined α1 + β blocker in the HFrEF "BCM" mortality-saving trio (Bisoprolol, Carvedilol, Metoprolol succinate) — give with food to prevent orthostatic dizziness!',
    highYieldTags: ['Combined α1 + β', 'HFrEF mortality benefit', 'Take with food'],
  },
];
