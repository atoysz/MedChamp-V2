import type { DrugEntry } from '../../types';

export const RESPI_CURRICULUM_DRUGS: DrugEntry[] = [
  {
    id: 'diphenhydramine',
    genericName: 'Diphenhydramine',
    brandExamples: ['Benadryl'],
    class: 'Oral H1 Antihistamine — 1st Generation (Non-Selective)',
    systems: ['Respi'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'Sedating 1st-gen H1 blocker with strong antimuscarinic and α1 blockade; avoid in elderly, BPH, and drivers.',
    moaPD:
      'Competitively blocks central and peripheral H1 histamine receptors as well as muscarinic (anticholinergic) and α1-adrenergic receptors. High lipophilicity allows rapid blood-brain barrier penetration.',
    pk: {
      absorption: 'Well absorbed orally; onset 15–30 min, duration 4–6 hours.',
      distribution: 'Widely distributed including CNS (readily crosses BBB) and placenta.',
      metabolism: 'Extensive hepatic first-pass metabolism (CYP2D6 substrate/inhibitor).',
      elimination: 'Renal excretion primarily as inactive metabolites.',
      cypNotes: 'CYP2D6 inhibitor; additive sedation with CNS depressants.',
      halfLife: '4–8 hours (prolonged in elderly)',
    },
    indications: [
      'Allergic rhinitis, hay fever, and common cold symptom relief',
      'Acute urticaria and allergic rashes',
      'Motion sickness prophylaxis and treatment',
      'Nausea and vomiting in pregnancy (selected cases)',
    ],
    adrs: {
      common: [
        'Marked sedation, drowsiness, and impaired psychomotor performance',
        'Dry mouth, nose, and throat (anticholinergic)',
        'Constipation and blurred vision',
      ],
      redFlag: [
        'Urinary retention (especially in BPH)',
        'Postural hypotension with reflex tachycardia (α1 blockade)',
        'Delirium, falls, and cognitive worsening in elderly or dementia patients',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Benzodiazepines / Opioids',
        severity: 'major',
        mechanism: 'Additive CNS depression and impaired alertness.',
        management: 'Avoid concurrent sedatives and advise against driving or operating machinery.',
      },
      {
        interactingDrug: 'Atropine / TCAs / Antimuscarinics',
        severity: 'moderate',
        mechanism: 'Additive anticholinergic toxicity (delirium, urinary retention, ileus).',
        management: 'Avoid stacking anticholinergic drugs, especially in older adults.',
      },
    ],
    contraindications: [
      'Drivers, pilots, or machinery operators requiring full alertness',
      'Elderly patients and patients with dementia (delirium/falls risk)',
      'Benign prostatic hyperplasia (BPH) / urinary retention and narrow-angle glaucoma',
    ],
    antidoteOrMonitoring:
      'Counsel on drowsiness and driving avoidance. Severe anticholinergic overdose is managed supportively (and Physostigmine in selected severe central/peripheral anticholinergic toxicity).',
    examPearl:
      '1st-generation H1 antihistamines cross the BBB and lack receptor selectivity (blocking H1, M1, and α1). Always prefer 2nd-generation agents (Cetirizine, Loratadine) for daytime allergic rhinitis.',
    highYieldTags: ['1st-gen antihistamine', 'Crosses BBB', 'Anticholinergic ADRs'],
  },
  {
    id: 'chlorpheniramine',
    genericName: 'Chlorpheniramine',
    brandExamples: ['Piriton'],
    class: 'Oral H1 Antihistamine — 1st Generation (Non-Selective)',
    systems: ['Respi'],
    block: 'Respi',
    isPrototype: false,
    summary:
      '1st-gen sedating H1 antihistamine (4–6 h duration) for urticaria and allergic rhinitis; avoid in BPH, elderly, and drivers.',
    moaPD:
      'Competitively antagonizes central and peripheral H1 receptors alongside muscarinic and α1 receptors, crossing the blood-brain barrier.',
    pk: {
      absorption: 'Well absorbed orally; clinical duration 4–6 hours (also available IV/IM for acute urticaria).',
      distribution: 'Crosses blood-brain barrier readily; ~70% protein bound.',
      metabolism: 'Extensive hepatic metabolism via CYP2D6/CYP3A4.',
      elimination: 'Renal excretion as unchanged drug and metabolites.',
      cypNotes: 'Hepatic CYP metabolism; potentiates other CNS depressants.',
      halfLife: '12–24 hours (duration of antihistamine action 4–6 hours)',
    },
    indications: [
      'Allergic rhinitis, hay fever, and common cold symptoms',
      'Urticaria, pruritic allergic rashes, and anaphylaxis adjunct (after IM adrenaline)',
      'Motion sickness and nausea/vomiting in pregnancy',
    ],
    adrs: {
      common: [
        'Sedation and drowsiness',
        'Dry mouth, dry throat, and constipation',
        'Blurred vision and dizziness',
      ],
      redFlag: [
        'Urinary retention in BPH',
        'Postural hypotension and reflex tachycardia',
        'Delirium and fall risk in elderly/dementia patients',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Sedatives / Opioids',
        severity: 'major',
        mechanism: 'Additive CNS depression and impaired reaction times.',
        management: 'Avoid concurrent alcohol/sedatives; warn against driving.',
      },
      {
        interactingDrug: 'MAOIs / TCAs',
        severity: 'moderate',
        mechanism: 'Prolongs and intensifies anticholinergic and sedative effects.',
        management: 'Avoid concurrent use.',
      },
    ],
    contraindications: [
      'Benign prostatic hyperplasia (BPH) with urinary retention',
      'Elderly patients with cognitive impairment/dementia and drivers/pilots',
      'Narrow-angle glaucoma',
    ],
    antidoteOrMonitoring:
      'Counsel on sedation and driving risks; switch to a non-sedating 2nd-generation antihistamine when daytime alertness is needed.',
    examPearl:
      'Shares the same 1st-generation H1/M1/α1 profile as Diphenhydramine (4–6 h dosing). In anaphylaxis, antihistamines are ONLY secondary adjuncts and must never delay IM Adrenaline.',
    highYieldTags: ['1st-gen antihistamine', 'Sedation', 'Avoid in BPH/elderly'],
  },
  {
    id: 'cetirizine',
    genericName: 'Cetirizine',
    brandExamples: ['Zyrtec'],
    class: 'Oral H1 Antihistamine — 2nd Generation (Selective Peripheral)',
    systems: ['Respi'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'Preferred non-sedating peripheral H1 blocker (12–24 h OD/BD); watch CYP3A4 inhibitor interactions.',
    moaPD:
      'Selectively and competitively blocks peripheral H1 histamine receptors with minimal muscarinic/α1 activity and poor blood-brain barrier penetration (zwitterionic / P-gp efflux).',
    pk: {
      absorption: 'Rapid and reliable oral absorption; long duration of action (12–24 hours, OD/BD).',
      distribution: 'Does NOT significantly cross the blood-brain barrier.',
      metabolism: 'Minimal hepatic metabolism (active metabolite of hydroxyzine).',
      elimination: 'Predominantly renal excretion (~70% unchanged; dose-adjust in CKD).',
      cypNotes: 'CYP3A4 inhibitors (ketoconazole, erythromycin) can elevate exposure/sedation risk in class.',
      halfLife: '8–10 hours',
    },
    indications: [
      'Allergic rhinitis (preferred first-line oral antihistamine)',
      'Allergic conjunctivitis',
      'Acute and chronic urticaria',
      'Atopic dermatitis and pruritus',
    ],
    adrs: {
      common: [
        'Mild fatigue or minimal drowsiness in sensitive individuals (far less than 1st-gen)',
        'Mild dry mouth or headache',
      ],
      redFlag: [
        'Excessive sedation or toxicity if combined with strong CYP3A4 inhibitors or in severe renal failure',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Ketoconazole, Erythromycin)',
        severity: 'moderate',
        mechanism: 'Can elevate systemic exposure and increase sedation/toxicity risk.',
        management: 'Monitor for drowsiness and avoid unnecessary concurrent inhibitors.',
      },
      {
        interactingDrug: 'Alcohol / CNS Depressants',
        severity: 'minor',
        mechanism: 'May mildly add to drowsiness in sensitive patients.',
        management: 'Advise caution with alcohol.',
      },
    ],
    contraindications: [
      'Hypersensitivity to cetirizine or hydroxyzine',
      'End-stage renal disease (eGFR < 10 mL/min — dose-reduce in moderate CKD)',
    ],
    antidoteOrMonitoring:
      'Adjust dosing interval in moderate-to-severe renal impairment; monitor symptom control and daytime alertness.',
    examPearl:
      '2nd-generation H1 blockers (Cetirizine, Loratadine) stay peripheral (do NOT cross the BBB), lack anticholinergic/α1 effects, and last 12–24 hours — making them first-line for allergic rhinitis and urticaria.',
    highYieldTags: ['2nd-gen antihistamine', 'Non-sedating', 'Peripheral H1'],
  },
  {
    id: 'loratadine',
    genericName: 'Loratadine',
    brandExamples: ['Clarityne', 'Claritin'],
    class: 'Oral H1 Antihistamine — 2nd Generation (Selective Peripheral)',
    systems: ['Respi'],
    block: 'Respi',
    isPrototype: false,
    summary:
      'Once-daily non-sedating peripheral H1 blocker metabolized by CYP450; preferred safe choice for allergic rhinitis.',
    moaPD:
      'Selectively blocks peripheral H1 histamine receptors without crossing the blood-brain barrier and without significant antimuscarinic or α1-blocking activity.',
    pk: {
      absorption: 'Rapid oral absorption; long duration of action (12–24 hours, once daily).',
      distribution: 'Does NOT cross the blood-brain barrier; >97% plasma protein bound.',
      metabolism: 'Hepatic CYP3A4 and CYP2D6 conversion to active metabolite desloratadine.',
      elimination: 'Excreted roughly equally in urine and feces as metabolites.',
      cypNotes: 'CYP3A4/CYP2D6 substrate — ketoconazole and erythromycin increase plasma concentrations.',
      halfLife: '8 hours (desloratadine ~28 hours)',
    },
    indications: [
      'Allergic rhinitis (preferred, safer daytime option)',
      'Allergic conjunctivitis',
      'Urticaria, atopic dermatitis, and pruritus',
    ],
    adrs: {
      common: [
        'Headache',
        'Mild fatigue or dry mouth (rare)',
      ],
      redFlag: [
        'Increased sedation/toxicity when co-administered with potent CYP3A4 inhibitors',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Ketoconazole, Erythromycin)',
        severity: 'moderate',
        mechanism: 'Inhibits CYP3A4 metabolism of loratadine, increasing drug levels and sedation/toxicity risk.',
        management: 'Monitor for adverse effects or choose a non-interacting alternative.',
      },
    ],
    contraindications: [
      'Hypersensitivity to loratadine',
      'Caution / dose adjustment in severe hepatic impairment',
    ],
    antidoteOrMonitoring:
      'Reduce frequency to alternate-day dosing in severe hepatic failure; check for CYP3A4 inhibitor co-prescriptions.',
    examPearl:
      'Loratadine is CYP450-metabolized into active desloratadine and causes even less drowsiness than cetirizine, making it a staple non-sedating choice for drivers and students.',
    highYieldTags: ['2nd-gen antihistamine', 'CYP3A4 metabolized', 'Once daily'],
  },
  {
    id: 'rifampicin',
    genericName: 'Rifampicin (R)',
    brandExamples: ['Rifadin', 'Rimactane'],
    class: 'Anti-Tuberculosis — 1st-Line (Rifamycin)',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'Bactericidal RNA polymerase inhibitor in 1st-line TB (RIPE); potent CYP450 inducer and causes harmless orange-red secretions.',
    moaPD:
      'Binds the β-subunit of bacterial DNA-dependent RNA polymerase, inhibiting transcription initiation and bacterial RNA synthesis (bactericidal against intracellular and extracellular Mycobacterium tuberculosis).',
    pk: {
      absorption: 'Well absorbed orally on an EMPTY stomach (food reduces absorption).',
      distribution: 'Wide tissue penetration including caseous lesions, macrophages, and inflamed meninges.',
      metabolism: 'Hepatic deacetylation with enterohepatic recirculation.',
      elimination: 'Primarily biliary/fecal (~60%) and renal (~30%).',
      cypNotes:
        'POTENT broad-spectrum CYP450 inducer (CYP3A4, CYP2C9, CYP2C19, UGT) — slashes levels of warfarin, OCPs, digoxin, theophylline, steroids, and HIV ART!',
      halfLife: '2–5 hours (shortens with auto-induction)',
    },
    indications: [
      '1st-line pulmonary and extrapulmonary TB (RIPE/EHRZ: 2 mo intensive + 4 mo continuation)',
      'Meningococcal and H. influenzae prophylaxis',
      'Leprosy (multidrug therapy) and prosthetic valve staphylococcal endocarditis adjunct',
    ],
    adrs: {
      common: [
        'Harmless orange-red discoloration of urine, sweat, tears, and saliva (stains contact lenses)',
        'Mild GI upset and nausea',
      ],
      redFlag: [
        'Hepatotoxicity (drug-induced liver injury / cholestatic or hepatocellular hepatitis)',
        'Hypersensitivity / flu-like syndrome (fever, chills, myalgia — especially with intermittent dosing)',
        'Thrombocytopenia, hemolytic anemia, and acute interstitial nephritis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Combined OCPs / Warfarin / Digoxin / Theophylline / Corticosteroids',
        severity: 'major',
        mechanism: 'Potent CYP450 induction accelerates hepatic clearance, causing treatment/contraceptive failure or adrenal crisis.',
        management: 'Use non-hormonal contraception (barrier/copper IUD), monitor INR/levels closely, and increase steroid doses.',
      },
      {
        interactingDrug: 'HIV Protease Inhibitors & Integrase Inhibitors',
        severity: 'major',
        mechanism: 'Strong CYP3A4/UGT induction drops antiretroviral levels, risking HIV virologic failure.',
        management: 'Substitute Rifabutin (less CYP induction) in HIV patients on ART.',
      },
    ],
    contraindications: [
      'Active jaundice or severe decompensated liver disease',
      'Rifamycin hypersensitivity',
      'Concurrent ritonavir-boosted protease inhibitors (use Rifabutin instead)',
    ],
    antidoteOrMonitoring:
      'Check baseline and periodic LFTs (ALT/AST, bilirubin) and FBC. Always counsel patients upfront that orange-red urine/tears are harmless (adherence marker!) and that oral contraceptives will fail.',
    examPearl:
      'High-yield TB triad for Rifampicin: (1) Inhibits bacterial RNA polymerase β-subunit, (2) Potent CYP450 inducer (OCPs/warfarin/HIV ART fail — switch to Rifabutin in HIV), and (3) Harmless orange-red urine/tears (great compliance check!).',
    highYieldTags: ['1st-line TB (RIPE)', 'Potent CYP450 inducer', 'Orange-red secretions'],
  },
  {
    id: 'rifabutin',
    genericName: 'Rifabutin',
    brandExamples: ['Mycobutin'],
    class: 'Anti-Tuberculosis — Rifamycin Alternative',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: false,
    summary:
      'Rifamycin with much weaker CYP450 induction than Rifampicin; preferred TB rifamycin in HIV patients on ART.',
    moaPD:
      'Inhibits bacterial DNA-dependent RNA polymerase β-subunit (bactericidal), matching rifampicin’s antimycobacterial activity with substantially less CYP3A4 induction.',
    pk: {
      absorption: 'Oral absorption ~50% (less affected by food than rifampicin).',
      distribution: 'High lipophilicity and extensive intracellular/tissue distribution.',
      metabolism: 'Hepatic metabolism via CYP3A4 to active 25-O-desacetyl metabolite.',
      elimination: 'Renal (~50% as metabolites) and fecal (~30%).',
      cypNotes: 'Much weaker CYP450 inducer than Rifampicin, making it compatible with HIV protease inhibitors.',
      halfLife: '35–45 hours',
    },
    indications: [
      'Alternative to Rifampicin for TB in HIV-positive patients receiving antiretroviral therapy (ART)',
      'Mycobacterium avium complex (MAC) prophylaxis and treatment',
    ],
    adrs: {
      common: [
        'Mild orange-brown discoloration of body fluids',
        'GI upset and rash',
      ],
      redFlag: [
        'Anterior uveitis (especially with clarithromycin or ritonavir)',
        'Neutropenia / leukopenia',
        'Hepatotoxicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ritonavir / Protease Inhibitors / Clarithromycin',
        severity: 'moderate',
        mechanism: 'CYP3A4 inhibition raises rifabutin levels, increasing uveitis and neutropenia risk.',
        management: 'Reduce rifabutin dose per HIV-TB co-infection guidelines and monitor FBC/eye symptoms.',
      },
    ],
    contraindications: [
      'Rifamycin hypersensitivity',
      'Severe active hepatic dysfunction',
    ],
    antidoteOrMonitoring:
      'Monitor LFTs, FBC (neutrophils), and ask about eye pain, redness, or photophobia (uveitis).',
    examPearl:
      'When an HIV patient on protease-inhibitor ART needs TB therapy, swap Rifampicin for Rifabutin to avoid catastrophic CYP450 induction and ART failure.',
    highYieldTags: ['HIV-TB co-infection', 'Less CYP induction', 'Uveitis ADR'],
  },
  {
    id: 'rifapentine',
    genericName: 'Rifapentine',
    brandExamples: ['Priftin'],
    class: 'Anti-Tuberculosis — Rifamycin Alternative',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: false,
    summary:
      'Long-acting rifamycin inhibiting bacterial RNA polymerase; enables once-weekly latent TB regimens.',
    moaPD:
      'Inhibits bacterial DNA-dependent RNA polymerase β-subunit, blocking mycobacterial RNA synthesis (bactericidal).',
    pk: {
      absorption: 'Oral absorption is enhanced when taken with food.',
      distribution: 'High plasma protein binding (~97%) with wide tissue penetration.',
      metabolism: 'Hepatic esterase hydrolysis to active 25-desacetyl rifapentine.',
      elimination: 'Predominantly fecal/biliary (~70%) and renal (~17%).',
      cypNotes: 'Significant CYP3A4 and CYP2C8/9 inducer (similar class precautions to Rifampicin).',
      halfLife: '13–15 hours (enables intermittent/weekly LTBI dosing)',
    },
    indications: [
      'Rifamycin alternative to Rifampicin in selected TB regimens',
      'Latent TB infection (once-weekly 3HP regimen with Isoniazid)',
    ],
    adrs: {
      common: [
        'Harmless orange-red discoloration of urine, sweat, and tears',
        'Mild GI discomfort',
      ],
      redFlag: [
        'Hepatotoxicity',
        'Systemic hypersensitivity / flu-like reactions',
        'Cytopenias (thrombocytopenia, leukopenia)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / OCPs / HIV ART / Steroids',
        severity: 'major',
        mechanism: 'CYP450 induction accelerates clearance of co-administered substrates.',
        management: 'Use non-hormonal contraception and review all concomitant medications.',
      },
    ],
    contraindications: [
      'Rifamycin hypersensitivity',
      'Active severe hepatitis / hepatic failure',
    ],
    antidoteOrMonitoring:
      'Monitor LFTs and hypersensitivity symptoms; counsel on harmless orange-red body fluids and hormonal contraceptive failure.',
    examPearl:
      'Rifapentine has a much longer half-life than Rifampicin, allowing once-weekly latent TB therapy (3HP with INH), while carrying the same rifamycin RNA polymerase mechanism and CYP induction class cautions.',
    highYieldTags: ['Long-acting rifamycin', 'RNA polymerase inhibitor', 'LTBI 3HP'],
  },
  {
    id: 'isoniazid',
    genericName: 'Isoniazid (INH / H)',
    brandExamples: ['INH'],
    class: 'Anti-Tuberculosis — 1st-Line',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'KatG-activated mycolic acid inhibitor in RIPE; prevent neuropathy with Pyridoxine (Vit B6) and watch CYP450 inhibition.',
    moaPD:
      'Prodrug activated by mycobacterial catalase-peroxidase (KatG), which then inhibits InhA (enoyl-ACP reductase) to block mycolic acid synthesis in the mycobacterial cell wall (bactericidal against actively dividing bacilli).',
    pk: {
      absorption: 'Rapid and complete oral absorption (best on empty stomach).',
      distribution: 'Distributes into all body fluids, caseous granulomas, and CSF.',
      metabolism:
        'Hepatic N-acetylation via NAT2 (genetically bimodal: slow vs fast acetylators; slow acetylators face higher neuropathy/toxicity risk).',
      elimination: 'Renal excretion of acetylated metabolites.',
      cypNotes:
        'Potent CYP450 inhibitor (CYP2C9, CYP2C19, CYP2E1) — raises warfarin, phenytoin, and theophylline levels!',
      halfLife: '1 hour (fast acetylators) vs 3–4 hours (slow acetylators)',
    },
    indications: [
      '1st-line TB treatment (RIPE/EHRZ: full 6-month course)',
      'Latent TB infection (LTBI) monotherapy or 3HP prophylaxis',
    ],
    adrs: {
      common: [
        'Mild asymptomatic transaminase elevation',
        'GI upset and mild rash',
      ],
      redFlag: [
        'Peripheral neuropathy (paresthesia — esp. slow acetylators, diabetics, alcoholics, pregnancy; prevent with Pyridoxine/Vit B6)',
        'Hepatotoxicity (potentially fatal hepatitis — risk increases with age & alcohol)',
        'Overdose triad: refractory seizures, high anion gap metabolic acidosis, and coma',
        'Drug-induced lupus (anti-histone Ab) and sideroblastic anemia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Warfarin / Phenytoin / Theophylline / Carbamazepine',
        severity: 'major',
        mechanism: 'Potent CYP450 inhibition reduces hepatic clearance, precipitating toxicity.',
        management: 'Monitor INR, phenytoin/theophylline levels, and clinical toxicity closely.',
      },
      {
        interactingDrug: 'Alcohol / Rifampicin / Pyrazinamide',
        severity: 'moderate',
        mechanism: 'Additive hepatocellular liver injury.',
        management: 'Strictly avoid alcohol and monitor LFTs.',
      },
    ],
    contraindications: [
      'Acute liver disease or history of severe INH-induced hepatitis',
      'Previous severe hypersensitivity to isoniazid',
    ],
    antidoteOrMonitoring:
      'Co-prescribe Pyridoxine (Vitamin B6) to prevent peripheral neuropathy. Acute INH overdose antidote: high-dose IV Pyridoxine (gram-for-gram matching ingested INH) to restore GABA synthesis and stop refractory seizures. Monitor LFTs.',
    examPearl:
      'Classic MBBS distinctions: (1) KatG mutation = INH resistance; (2) NAT2 slow acetylators get peripheral neuropathy — always co-prescribe Vitamin B6; (3) Rifampicin INDUCES CYP450, whereas Isoniazid INHIBITS CYP450!',
    highYieldTags: ['Mycolic acid (KatG/InhA)', 'NAT2 acetylation', 'Vitamin B6 prophylaxis'],
  },
  {
    id: 'pyridoxine',
    genericName: 'Pyridoxine (Vitamin B6)',
    brandExamples: ['Vitamin B6'],
    class: 'Anti-TB Adjunct / Vitamin Prophylaxis',
    systems: ['Respi', 'Emergency'],
    block: 'Respi',
    isPrototype: false,
    summary:
      'Essential co-prescription with Isoniazid to prevent peripheral neuropathy; high-dose IV antidote for INH-induced seizures.',
    moaPD:
      'Replenishes pyridoxal-5-phosphate (PLP) depleted by Isoniazid hydrazone binding, preserving peripheral nerve myelin integrity and central glutamate decarboxylase (GABA) synthesis.',
    pk: {
      absorption: 'Rapidly absorbed from jejunum orally; immediate onset IV in INH toxicity.',
      distribution: 'Stored primarily in liver, muscle, and brain as active PLP.',
      metabolism: 'Phosphorylated to active pyridoxal-5-phosphate and oxidized to 4-pyridoxic acid.',
      elimination: 'Renal excretion as 4-pyridoxic acid.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '15–20 days (tissue turnover)',
    },
    indications: [
      'Prophylaxis against Isoniazid-induced peripheral neuropathy (esp. slow acetylators, diabetics, alcohol use, pregnancy, CKD)',
      'Specific antidote for acute Isoniazid overdose causing refractory seizures and metabolic acidosis',
      'Vitamin B6 deficiency and sideroblastic anemia',
    ],
    adrs: {
      common: [
        'Extremely well tolerated at prophylactic doses (10–50 mg/day)',
      ],
      redFlag: [
        'Paradoxical sensory peripheral neuropathy with chronic mega-doses (>200–500 mg/day)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Levodopa (without Carbidopa)',
        severity: 'moderate',
        mechanism: 'Accelerates peripheral dopa decarboxylase conversion of levodopa before BBB entry.',
        management: 'Not clinically significant when levodopa is combined with carbidopa/benserazide.',
      },
    ],
    contraindications: [
      'Hypersensitivity to pyridoxine',
    ],
    antidoteOrMonitoring:
      'Routine co-prescription (10–25 mg OD) with Isoniazid; in INH overdose seizures, give IV Pyridoxine gram-for-gram alongside benzodiazepines.',
    examPearl:
      'Isoniazid depletes Vitamin B6 → peripheral neuropathy (prevent with daily oral Pyridoxine) AND in overdose blocks GABA synthesis → benzodiazepine-refractory seizures (treat with IV Pyridoxine)!',
    highYieldTags: ['INH neuropathy prophylaxis', 'INH overdose antidote', 'PLP cofactor'],
  },
  {
    id: 'pyrazinamide',
    genericName: 'Pyrazinamide (Z)',
    brandExamples: ['PZA'],
    class: 'Anti-Tuberculosis — 1st-Line',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'Intensive-phase TB sterilizing agent active in acidic phagolysosomes; causes hepatotoxicity and hyperuricaemia/gout.',
    moaPD:
      'Prodrug converted by mycobacterial pyrazinamidase (pncA) into active pyrazinoic acid, which lowers intracellular pH, disrupts membrane transport/metabolism, and inhibits mycolic acid/fatty acid synthesis — especially active against semi-dormant bacilli in acidic environments.',
    pk: {
      absorption: 'Well absorbed orally (>90%).',
      distribution: 'Widely distributed; penetrates inflamed meninges (useful in TB meningitis) and macrophages.',
      metabolism: 'Hepatic hydrolysis to pyrazinoic acid, then oxidized by xanthine oxidase.',
      elimination: 'Primarily renal (~70% as metabolites) — reduce frequency in renal failure.',
      cypNotes: 'No major CYP450 interactions; pyrazinoic acid inhibits renal urate secretion.',
      halfLife: '9–10 hours (prolonged in renal/hepatic impairment)',
    },
    indications: [
      '1st-line TB treatment (2-month intensive phase of RIPE/EHRZ)',
      'TB meningitis (good penetration across inflamed meninges)',
    ],
    adrs: {
      common: [
        'Non-gouty polyarthralgia (shoulders, knees, fingers)',
        'Malaise, mild nausea, and anorexia',
      ],
      redFlag: [
        'Hepatotoxicity (highest hepatotoxic potential among RIPE drugs)',
        'Hyperuricaemia and acute gout flares (blocks renal tubular urate excretion)',
        'Sideroblastic anemia and severe rash',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Isoniazid / Rifampicin / Alcohol',
        severity: 'moderate',
        mechanism: 'Additive risk of severe drug-induced liver injury.',
        management: 'Monitor baseline and serial LFTs; stop hepatotoxic TB drugs if ALT > 3× ULN with symptoms or > 5× ULN.',
      },
      {
        interactingDrug: 'Allopurinol / Probenecid',
        severity: 'minor',
        mechanism: 'Pyrazinamide antagonizes urate-lowering efficacy.',
        management: 'Treat symptomatic gout flares with NSAIDs/colchicine; asymptomatic hyperuricaemia does not require stopping PZA.',
      },
    ],
    contraindications: [
      'Severe hepatic damage or acute hepatitis',
      'Acute gout (relative/avoid during active flare)',
    ],
    antidoteOrMonitoring:
      'Monitor LFTs and serum uric acid; adjust dosing frequency (e.g., 3×/week) in severe renal failure (CrCl < 30 mL/min).',
    examPearl:
      'Pyrazinamide is given ONLY in the 2-month intensive phase of TB. Two high-yield ADRs: hepatotoxicity (most hepatotoxic of RIPE) and hyperuricaemia/arthralgia (inhibits renal urate excretion).',
    highYieldTags: ['2-month intensive TB', 'Hepatotoxicity', 'Hyperuricaemia / gout'],
  },
  {
    id: 'ethambutol',
    genericName: 'Ethambutol (E)',
    brandExamples: ['Myambutol'],
    class: 'Anti-Tuberculosis — 1st-Line',
    systems: ['Respi', 'Antimicrobials'],
    block: 'Respi',
    isPrototype: true,
    summary:
      'Bacteriostatic arabinosyl transferase inhibitor in RIPE; signature ADR is dose-dependent optic/retrobulbar neuritis.',
    moaPD:
      'Inhibits mycobacterial arabinosyl transferase III (embB), blocking polymerization of arabinogalactan in the mycobacterial cell wall (bacteriostatic; prevents emergence of drug resistance).',
    pk: {
      absorption: 'Well absorbed orally (~75–80%), unaffected by food.',
      distribution: 'Distributes widely in body tissues and crosses inflamed meninges moderately.',
      metabolism: 'Minimal hepatic metabolism (~20%).',
      elimination: 'Excreted ~80% unchanged in urine — MUST adjust dose/interval in renal failure!',
      cypNotes: 'No significant CYP450 interactions.',
      halfLife: '3–4 hours (markedly prolonged in CKD)',
    },
    indications: [
      '1st-line TB treatment (2-month intensive phase of RIPE/EHRZ to cover possible INH resistance)',
      'Mycobacterium avium complex (MAC) combination therapy',
    ],
    adrs: {
      common: [
        'Mild GI upset, headache, or pruritus/rash',
        'Mild hyperuricaemia',
      ],
      redFlag: [
        'Retrobulbar / optic neuritis: red-green colour blindness (dyschromatopsia), decreased visual acuity, central scotoma (dose-dependent; usually reversible if stopped early)',
        'Hypersensitivity rash and fever',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Aluminium Hydroxide Antacids',
        severity: 'minor',
        mechanism: 'Decreases oral ethambutol absorption.',
        management: 'Separate administration by at least 2–4 hours.',
      },
    ],
    contraindications: [
      'Pre-existing optic neuritis or severe visual impairment',
      'Young children unable to report visual acuity or colour vision changes (caution)',
    ],
    antidoteOrMonitoring:
      'Perform baseline and periodic eye exams (Snellen visual acuity + Ishihara red-green colour plates). Adjust dosing to 3×/week in renal impairment (CrCl < 30 mL/min) to prevent optic toxicity.',
    examPearl:
      'Remember "E = Eyes" for Ethambutol! It inhibits arabinosyl transferase III, is ~80% renally excreted unchanged (adjust in CKD), and causes dose-dependent retrobulbar neuritis presenting as red-green colour blindness.',
    highYieldTags: ['E = Eyes (optic neuritis)', 'Red-green blindness', '80% renal excretion'],
  },
];
