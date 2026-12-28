import type { DrugEntry } from '../../types';

export const HNL_CURRICULUM_DRUGS: DrugEntry[] = [
  {
    id: 'prednisone',
    genericName: 'Prednisone',
    brandExamples: ['Deltasone'],
    class: 'Immunosuppressant — Glucocorticoid',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Oral glucocorticoid prodrug converted hepatically to Prednisolone; suppresses CMI and humoral immunity — always taper gradually.',
    moaPD:
      'Hepatically converted to active prednisolone, which binds intracellular glucocorticoid receptors (GR) → GRE → induces lipocortin-1 (inhibits PLA2 → ↓ PGs/LTs) and suppresses IL-2, IFN-γ, TNF-α, and COX-2, inhibiting both cell-mediated and humoral immunity.',
    pk: {
      absorption: 'Rapid and well absorbed orally (~80%).',
      distribution: '~70–90% bound to transcortin and albumin.',
      metabolism: 'Hepatic 11β-HSD1 activation to active Prednisolone (use Prednisolone directly in severe liver failure!).',
      elimination: 'Renal excretion of conjugated metabolites.',
      cypNotes: 'CYP3A4 substrate (rifampicin/phenytoin accelerate clearance).',
      halfLife: 'Plasma t½ 2–3 h (biological tissue effect 18–36 h)',
    },
    indications: [
      'Organ transplant rejection prophylaxis/treatment',
      'Autoimmune diseases (SLE, RA, AIHA, ITP)',
      'Severe allergic disorders and asthma exacerbations',
      'Haematologic malignancies (ALL, lymphomas, multiple myeloma)',
    ],
    adrs: {
      common: [
        'Short-term: hyperglycaemia, fluid retention, hypertension, insomnia/mood changes, dyspepsia',
        'Weight gain and increased appetite',
      ],
      redFlag: [
        'Long-term: Cushingoid features, osteoporosis (give Ca + Vit D), proximal myopathy, growth retardation in children',
        'Peptic ulcer/GI bleed, cataracts/glaucoma, impaired wound healing, and serious infections',
        'HPA-axis suppression → acute adrenal crisis on abrupt withdrawal (taper required!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs (Ibuprofen, Aspirin, Indomethacin)',
        severity: 'major',
        mechanism: 'Synergistic gastric mucosal injury → high risk of peptic ulcer and GI bleeding.',
        management: 'Avoid NSAIDs or co-prescribe PPI gastroprotection.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin)',
        severity: 'moderate',
        mechanism: 'Accelerates steroid catabolism, risking flare or adrenal crisis.',
        management: 'Increase steroid dose as clinically guided.',
      },
    ],
    contraindications: [
      'Untreated systemic fungal infections',
      'Live vaccines during high-dose immunosuppressive therapy',
    ],
    antidoteOrMonitoring:
      'Always taper courses >2–3 weeks gradually to prevent adrenal crisis; monitor BP, blood glucose, bone density (Ca + Vit D ± bisphosphonate), and infection signs.',
    examPearl:
      'Prednisone is a prodrug that requires liver activation into Prednisolone — in severe liver disease, prescribe Prednisolone directly! Never stop chronic glucocorticoids abruptly.',
    highYieldTags: ['Prodrug → Prednisolone', 'HPA suppression (taper)', 'CMI & humoral block'],
  },
  {
    id: 'methylprednisolone',
    genericName: 'Methylprednisolone',
    brandExamples: ['Solu-Medrol', 'Medrol'],
    class: 'Immunosuppressant — Glucocorticoid (IV)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'High-potency IV pulse glucocorticoid with minimal mineralocorticoid activity for acute transplant rejection and severe autoimmune flares.',
    moaPD:
      'Binds intracellular glucocorticoid receptors to broadly suppress phospholipase A2, pro-inflammatory cytokines (IL-2, TNF-α, IFN-γ), and T/B-lymphocyte activation with negligible Na+-retaining mineralocorticoid effect.',
    pk: {
      absorption: 'Administered IV (high-dose pulse therapy), IM, or orally.',
      distribution: 'Wide tissue distribution; ~78% protein bound.',
      metabolism: 'Hepatic CYP3A4 metabolism.',
      elimination: 'Renal excretion of inactive metabolites.',
      cypNotes: 'CYP3A4 substrate (rifampicin/phenytoin reduce exposure).',
      halfLife: 'Plasma t½ 2–3 h (biological effect 18–36 h)',
    },
    indications: [
      'IV pulse therapy for acute solid-organ transplant rejection',
      'Severe autoimmune flares (lupus nephritis, vasculitis, acute MS relapse)',
      'Severe anaphylaxis adjunct and haematologic malignancies',
    ],
    adrs: {
      common: [
        'Acute hyperglycaemia, metallic taste during IV pulse, insomnia, and facial flushing',
        'Hypertension and dyspepsia',
      ],
      redFlag: [
        'Acute steroid psychosis, severe infections, and GI hemorrhage',
        'Rapid IV pulse bradycardia/arrhythmias (infuse slowly over ≥30–60 min)',
        'Long-term Cushingoid syndrome, osteoporosis, avascular necrosis, and HPA suppression (taper required)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs / Anticoagulants',
        severity: 'major',
        mechanism: 'Increased risk of upper GI ulceration and bleeding.',
        management: 'Co-prescribe PPI during IV pulse therapy.',
      },
    ],
    contraindications: [
      'Untreated systemic fungal infection',
      'Live vaccines during high-dose therapy',
    ],
    antidoteOrMonitoring:
      'Infuse high-dose IV pulses slowly with ECG/BP/CBG monitoring; taper subsequent oral steroids to avoid adrenal crisis.',
    examPearl:
      'IV pulse Methylprednisolone (500–1,000 mg/day × 3 days) is the classic heavy-hitter for acute organ rejection, lupus nephritis, and acute MS relapses — minimal fluid retention compared to Hydrocortisone.',
    highYieldTags: ['IV pulse steroid', 'Acute rejection & MS', 'Taper required'],
  },
  {
    id: 'cyclosporine',
    genericName: 'Cyclosporine',
    brandExamples: ['Neoral', 'Sandimmune'],
    class: 'Immunosuppressant — Calcineurin Inhibitor (CNI)',
    systems: ['HNL', 'GIT'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Cyclophilin-binding calcineurin inhibitor (↓ IL-2, spares bone marrow) for transplants & severe UC rescue; watch nephrotoxicity, gingival hyperplasia, hirsutism, and CYP3A4 TDM.',
    moaPD:
      'Binds intracellular cyclophilin → complex inhibits calcineurin (phosphatase) → prevents NFAT dephosphorylation → blocks IL-2 transcription → selectively halts T-cell activation (does NOT cause myelosuppression!).',
    pk: {
      absorption: 'Variable oral bioavailability (microemulsion Neoral more consistent); also IV.',
      distribution: 'Highly lipophilic; ~90% bound to lipoproteins and RBCs.',
      metabolism: 'Extensive hepatic & intestinal CYP3A4 metabolism.',
      elimination: 'Predominantly biliary/fecal excretion (<1% unchanged in urine).',
      cypNotes:
        'Major CYP3A4 & P-gp substrate — macrolides, azoles, diltiazem, and grapefruit juice spike levels (nephrotoxicity); rifampicin/phenytoin drop levels (graft rejection!).',
      halfLife: '8–18 hours (narrow therapeutic index — TDM required)',
    },
    indications: [
      'Solid organ transplantation rejection prophylaxis (kidney, liver, heart)',
      'Rescue therapy in acute severe steroid-refractory Ulcerative Colitis (IV)',
      'Severe refractory Rheumatoid Arthritis, psoriasis, uveitis, and nephrotic syndrome',
    ],
    adrs: {
      common: [
        'Gingival hyperplasia and hirsutism (cosmetic ADRs — less with Tacrolimus!)',
        'Fine tremor and hyperlipidaemia',
      ],
      redFlag: [
        'Dose-limiting NEPHROTOXICITY (afferent arteriolar vasoconstriction → AKI/CKD)',
        'Hypertension, hyperkalaemia, hypomagnesaemia, and hyperuricaemia/gout',
        'Hepatotoxicity, neurotoxicity (seizures/PRES), opportunistic infections, and secondary malignancy (PTLD/skin cancer)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Macrolides, Azoles, Diltiazem, Grapefruit Juice)',
        severity: 'major',
        mechanism: 'Blocks CYP3A4 clearance → sharp surge in cyclosporine levels and acute nephrotoxicity.',
        management: 'Avoid or proactively reduce dose with frequent TDM trough monitoring.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin, Carbamazepine, St John’s Wort)',
        severity: 'major',
        mechanism: 'Accelerates clearance → subtherapeutic levels and acute organ graft rejection!',
        management: 'Avoid inducers; monitor TDM levels closely.',
      },
      {
        interactingDrug: 'Nephrotoxins (Aminoglycosides, NSAIDs, Amphotericin B) & Statins',
        severity: 'major',
        mechanism: 'Synergistic renal injury; increases statin rhabdomyolysis risk.',
        management: 'Avoid NSAIDs/aminoglycosides and cap/avoid simvastatin.',
      },
    ],
    contraindications: [
      'Uncontrolled hypertension, severe renal dysfunction (in non-transplant indications), or active malignancy',
      'Live attenuated vaccines',
    ],
    antidoteOrMonitoring:
      'Mandatory Therapeutic Drug Monitoring (TDM trough C0 or C2 levels), renal profile (Cr, K+, Mg2+), BP, LFTs, and lipids.',
    examPearl:
      'Classic CNI comparison: Cyclosporine binds CYCLOPHILIN (causes gingival hyperplasia & hirsutism); Tacrolimus binds FKBP-12 (causes diabetes/neurotoxicity & alopecia, fewer cosmetic ADRs). BOTH block calcineurin → ↓ IL-2, spare the bone marrow, are nephrotoxic, and require CYP3A4 TDM!',
    highYieldTags: ['Binds cyclophilin → ↓IL-2', 'Nephrotoxicity & HTN', 'Gingival hyperplasia & TDM'],
  },
  {
    id: 'tacrolimus',
    genericName: 'Tacrolimus',
    brandExamples: ['Prograf', 'Advagraf', 'Protopic'],
    class: 'Immunosuppressant — Calcineurin Inhibitor (CNI)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Potent FKBP-12 calcineurin inhibitor (preferred in organ transplant — no gingival hyperplasia/hirsutism); watch nephrotoxicity, diabetes, neurotoxicity, and CYP3A4 TDM.',
    moaPD:
      'Binds intracellular FKBP-12 → complex inhibits calcineurin → blocks NFAT activation and IL-2 transcription → potent T-cell suppression (10–100× more potent than Cyclosporine; spares bone marrow).',
    pk: {
      absorption: 'Incomplete, variable oral absorption (~25%); also IV and topical ointment.',
      distribution: 'Extensively bound to erythrocytes and plasma proteins.',
      metabolism: 'Extensive hepatic & gut-wall CYP3A4/CYP3A5 metabolism.',
      elimination: 'Predominantly biliary/fecal excretion.',
      cypNotes: 'Narrow-TI CYP3A4/P-gp substrate — extreme sensitivity to CYP3A4 inhibitors and inducers.',
      halfLife: '12–18 hours (TDM trough monitoring mandatory)',
    },
    indications: [
      'First-line solid organ transplantation immunosuppression (preferred over Cyclosporine — fewer cosmetic ADRs)',
      'Topical ointment for moderate-to-severe atopic dermatitis / eczema (steroid-sparing)',
    ],
    adrs: {
      common: [
        'Fine tremor and headache',
        'Alopecia (instead of hirsutism) and GI upset',
      ],
      redFlag: [
        'Dose-limiting NEPHROTOXICITY (afferent arteriolar vasoconstriction) and hyperkalaemia',
        'New-onset post-transplant diabetes mellitus / hyperglycaemia (more common than with Cyclosporine!)',
        'Severe neurotoxicity (seizures, confusion, PRES) and hypertension',
        'Opportunistic infections and QT prolongation',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Azoles, Clarithromycin, Erythromycin, Grapefruit Juice)',
        severity: 'major',
        mechanism: 'Markedly elevates tacrolimus troughs → acute nephrotoxicity and neurotoxicity.',
        management: 'Avoid or drastically reduce tacrolimus with daily TDM monitoring.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin, Carbamazepine)',
        severity: 'major',
        mechanism: 'Slashes tacrolimus levels → acute graft rejection.',
        management: 'Avoid inducers; monitor troughs closely.',
      },
    ],
    contraindications: [
      'Hypersensitivity to macrolides/tacrolimus',
      'Concurrent Cyclosporine (additive nephrotoxicity — never combine two CNIs!)',
    ],
    antidoteOrMonitoring:
      'Mandatory TDM trough levels, renal profile (Cr, K+, Mg2+), fasting blood glucose/HbA1c, and BP.',
    examPearl:
      'Tacrolimus ("FK-506") binds FKBP-12 → inhibits calcineurin → ↓ IL-2. Unlike Cyclosporine, it does NOT cause gingival hyperplasia or hirsutism — instead watch for DIABETES, neurotoxicity, alopecia, and nephrotoxicity!',
    highYieldTags: ['Binds FKBP → ↓IL-2', 'Nephrotoxicity & DM', 'Preferred CNI (TDM)'],
  },
  {
    id: 'sirolimus',
    genericName: 'Sirolimus (Rapamycin)',
    brandExamples: ['Rapamune'],
    class: 'Immunosuppressant — mTOR Inhibitor',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'FKBP-12 mTOR inhibitor blocking T-cell response to IL-2 (less nephrotoxic); watch myelosuppression, hyperlipidaemia, impaired wound healing — CI in liver/lung transplants!',
    moaPD:
      'Binds FKBP-12 → complex inhibits mTOR (mechanistic target of rapamycin) → blocks T-cell proliferation in RESPONSE to IL-2 (G1 → S arrest) without inhibiting calcineurin or IL-2 synthesis.',
    pk: {
      absorption: 'Rapid oral absorption (low bioavailability ~15%); requires loading dose due to long t½.',
      distribution: 'Extensively partitioned into RBCs and tissues.',
      metabolism: 'Extensive hepatic & intestinal CYP3A4 metabolism.',
      elimination: 'Predominantly fecal/biliary (~91%).',
      cypNotes: 'Narrow-TI CYP3A4 & P-gp substrate (TDM required).',
      halfLife: '~60 hours (once daily after loading)',
    },
    indications: [
      'Kidney transplant rejection prophylaxis (CNI-sparing regimen to avoid nephrotoxicity)',
      'Drug-eluting coronary artery stents (prevents smooth-muscle restenosis)',
    ],
    adrs: {
      common: [
        'Hyperlipidaemia / marked hypertriglyceridaemia (very common)',
        'Painful mouth ulcers (aphthous stomatitis) and peripheral oedema',
      ],
      redFlag: [
        'Myelosuppression (thrombocytopenia, leukopenia, anaemia — unlike CNIs!)',
        'Impaired wound healing and surgical dehiscence',
        'Hepatic artery thrombosis (liver transplant) and bronchial anastomotic dehiscence (lung transplant)',
        'Interstitial pneumonitis and proteinuria',
      ],
    },
    ddis: [
      {
        interactingDrug: 'CYP3A4 Inhibitors (Ketoconazole, Clarithromycin, Cyclosporine)',
        severity: 'major',
        mechanism: 'Sharp surge in sirolimus levels → severe myelosuppression and pneumonitis.',
        management: 'Avoid strong inhibitors; if combined with cyclosporine, separate by 4 hours and monitor TDM.',
      },
      {
        interactingDrug: 'CYP3A4 Inducers (Rifampicin, Phenytoin)',
        severity: 'major',
        mechanism: 'Drops sirolimus levels → graft rejection.',
        management: 'Avoid inducers and monitor troughs.',
      },
    ],
    contraindications: [
      'Liver transplantation (black-box risk of hepatic artery thrombosis and graft loss!)',
      'Lung transplantation (black-box risk of fatal bronchial anastomotic dehiscence!)',
    ],
    antidoteOrMonitoring:
      'Mandatory TDM trough monitoring, FBC (platelets/WBC), fasting lipid panel, urine protein, and wound healing checks.',
    examPearl:
      'High-yield CNI vs mTOR distinction: Tacrolimus binds FKBP-12 to block IL-2 PRODUCTION (nephrotoxic, spares marrow); Sirolimus binds FKBP-12 to block mTOR / IL-2 RESPONSE (spares kidneys, causes myelosuppression, ↑lipids, mouth ulcers, and poor wound healing — CI in liver & lung transplants!).',
    highYieldTags: ['FKBP-12 → mTOR block', 'Less nephrotoxic', 'CI in liver/lung transplant'],
  },
  {
    id: 'azathioprine',
    genericName: 'Azathioprine',
    brandExamples: ['Imuran'],
    class: 'Immunosuppressant & Antimetabolite — Purine Analogue (Prodrug)',
    systems: ['HNL', 'GIT'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Prodrug → 6-MP blocking purine/DNA synthesis for transplants, IBD maintenance, and autoimmune diseases; check TPMT/NUDT15 and watch FATAL Allopurinol DDI!',
    moaPD:
      'Prodrug non-enzymatically cleaved to 6-Mercaptopurine (6-MP) → converted to thioinosinic acid (Thio-IMP) → inhibits de novo purine synthesis and incorporates faulty nucleotides → halts T- and B-lymphocyte proliferation.',
    pk: {
      absorption: 'Well absorbed orally (~88%).',
      distribution: 'Widely distributed; ~30% protein bound.',
      metabolism:
        'Converted to 6-MP, then inactivated by TWO key enzymes: Xanthine Oxidase (XO) and Thiopurine Methyltransferase (TPMT) / NUDT15 (Asian pharmacogenetic variant!).',
      elimination: 'Renal excretion of oxidized/methylated metabolites.',
      cypNotes: 'Metabolized by Xanthine Oxidase & TPMT — Allopurinol/Febuxostat block XO and cause fatal marrow toxicity!',
      halfLife: 'Parent ~10–15 min; active 6-thioguanine nucleotides persist days',
    },
    indications: [
      'Solid organ transplantation immunosuppression',
      'IBD maintenance and steroid-dependent UC / Crohn’s disease',
      'Autoimmune diseases: SLE, RA, vasculitis, autoimmune hepatitis, myasthenia gravis',
      'ALL and lymphomas (via 6-MP pathway)',
    ],
    adrs: {
      common: [
        'GI upset (nausea, vomiting, anorexia)',
        'Mild reversible transaminitis',
      ],
      redFlag: [
        'Dose-limiting severe MYELOSUPPRESSION / early leukopenia (especially in low TPMT or NUDT15 mutation — common in Asians!)',
        'Acute idiosyncratic pancreatitis and hepatotoxicity',
        'Opportunistic infections and long-term lymphoma / non-melanoma skin cancer risk',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Allopurinol / Febuxostat (Xanthine Oxidase Inhibitors)',
        severity: 'major',
        mechanism: 'Blocks xanthine oxidase inactivation of 6-MP → massive build-up of cytotoxic thiopurines → FATAL pancytopenia!',
        management: 'AVOID combination (CI with Febuxostat); if Allopurinol unavoidable, cut Azathioprine dose by 65–75% and monitor FBC weekly.',
      },
      {
        interactingDrug: 'ACE Inhibitors / Co-trimoxazole',
        severity: 'moderate',
        mechanism: 'Additive leukopenia and anaemia.',
        management: 'Monitor FBC closely.',
      },
    ],
    contraindications: [
      'Complete TPMT or NUDT15 deficiency (life-threatening early bone marrow aplasia)',
      'Concurrent Febuxostat or unadjusted Allopurinol',
    ],
    antidoteOrMonitoring:
      'ALWAYS check TPMT activity / NUDT15 genotype before starting! Monitor FBC and LFTs frequently (weekly initially, then monthly) and counsel on sun protection.',
    examPearl:
      'Guaranteed pharmacology double-hit: (1) Check TPMT / NUDT15 (common in Asians!) before starting Azathioprine to prevent fatal early leukopenia; (2) NEVER combine blindly with Allopurinol (XO block → severe myelosuppression)!',
    highYieldTags: ['Prodrug → 6-MP', 'TPMT / NUDT15 screen', 'Allopurinol fatal DDI'],
  },
  {
    id: '6-mercaptopurine',
    genericName: '6-Mercaptopurine (6-MP)',
    brandExamples: ['Purinethol'],
    class: 'Anticancer Antimetabolite — Purine Analogue (CCS, S-Phase)',
    systems: ['HNL', 'GIT'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'S-phase purine analogue (Thio-IMP) for ALL maintenance & IBD; inactivated by XO and TPMT/NUDT15 — critical Allopurinol DDI!',
    moaPD:
      'Cell-cycle specific (S-phase) purine analogue activated by HGPRT to Thio-IMP, which inhibits de novo purine synthesis (↓ AMP/GMP) and incorporates faulty thioguanine nucleotides into DNA/RNA.',
    pk: {
      absorption: 'Incomplete, variable oral bioavailability (~50%; first-pass xanthine oxidase metabolism).',
      distribution: 'Distributes across total body water; limited CSF entry.',
      metabolism: 'Inactivated by Xanthine Oxidase (XO) and TPMT / NUDT15.',
      elimination: 'Renal excretion of inactive metabolites.',
      cypNotes: 'XO substrate — Allopurinol/Febuxostat inhibit inactivation and cause severe toxicity!',
      halfLife: '1–2 hours (intracellular active metabolites persist days)',
    },
    indications: [
      'Acute lymphoblastic leukaemia (ALL — mainstay of maintenance chemotherapy) and lymphomas',
      'IBD maintenance / steroid-dependent UC and Crohn’s disease',
      'Selected breast cancer and refractory RA regimens',
    ],
    adrs: {
      common: [
        'Nausea, anorexia, and mild mucositis',
      ],
      redFlag: [
        'Dose-limiting severe MYELOSUPPRESSION (leukopenia, thrombocytopenia, anaemia — catastrophic in TPMT/NUDT15 deficiency!)',
        'Hepatotoxicity (cholestatic jaundice, hepatic necrosis)',
        'Acute pancreatitis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Allopurinol / Febuxostat',
        severity: 'major',
        mechanism: 'Inhibits xanthine oxidase catabolism of 6-MP → massive drug accumulation and fatal marrow aplasia.',
        management: 'Reduce 6-MP dose by 65–75% if Allopurinol is essential (e.g., TLS); contraindicated with Febuxostat.',
      },
      {
        interactingDrug: 'Sulfasalazine / Mesalazine',
        severity: 'moderate',
        mechanism: 'Inhibits TPMT mildly, raising myelosuppression risk.',
        management: 'Monitor FBC closely in IBD patients on combination therapy.',
      },
    ],
    contraindications: [
      'Complete TPMT / NUDT15 deficiency',
      'Severe active liver disease or severe bone marrow suppression',
    ],
    antidoteOrMonitoring:
      'Screen TPMT/NUDT15 prior to therapy; monitor FBC, bilirubin, and transaminases regularly.',
    examPearl:
      '6-MP is the active purine analogue of Azathioprine — remember its S-phase CCS action (Thio-IMP), cholestatic jaundice, TPMT/NUDT15 pharmacogenetics, and mandatory dose cut with Allopurinol!',
    highYieldTags: ['S-phase purine analogue', 'Allopurinol XO DDI', 'TPMT / NUDT15'],
  },
  {
    id: 'mycophenolate-mofetil',
    genericName: 'Mycophenolate Mofetil (MMF)',
    brandExamples: ['CellCept'],
    class: 'Immunosuppressant — Antimetabolite (IMPDH Inhibitor)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Selective IMPDH inhibitor blocking de novo guanosine synthesis in T & B cells (CNI-sparing); watch diarrhoea, CMV, teratogenicity, and antacid/cholestyramine DDIs.',
    moaPD:
      'Prodrug hydrolyzed to mycophenolic acid (MPA), which reversibly inhibits inosine monophosphate dehydrogenase (IMPDH) → blocks de novo guanosine synthesis. Because T and B lymphocytes depend exclusively on the de novo pathway (lacking salvage), MMF selectively inhibits lymphocytes without nephrotoxicity.',
    pk: {
      absorption: 'Rapid, high oral absorption (~94%); undergoes enterohepatic recirculation.',
      distribution: '~97% bound to plasma albumin.',
      metabolism: 'Hepatic UGT glucuronidation to inactive MPAG (reconverted in gut by bacteria).',
      elimination: 'Predominantly renal (~93% as MPAG).',
      cypNotes: 'No CYP450 burden, but antacids and Cholestyramine markedly impair oral absorption/recirculation!',
      halfLife: '16–18 hours',
    },
    indications: [
      'Organ transplantation maintenance (CNI-sparing triple therapy)',
      'Lupus nephritis (1st-line induction and maintenance)',
      'Systemic vasculitis and refractory Myasthenia Gravis',
    ],
    adrs: {
      common: [
        'GI toxicity: diarrhoea, nausea, vomiting, and abdominal pain (most common dose-limiting ADR)',
      ],
      redFlag: [
        'Myelosuppression (leukopenia, anaemia, thrombocytopenia)',
        'Opportunistic infections (especially CMV reactivation and BK polyomavirus nephropathy)',
        'High teratogenicity (1st-trimester miscarriage, ear/facial clefts — strict contraception required!)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antacids (Mg/Al) & Cholestyramine',
        severity: 'major',
        mechanism: 'Binds MMF/MPAG in gut lumen, blocking absorption and enterohepatic recirculation → subtherapeutic levels & rejection!',
        management: 'Avoid Cholestyramine; separate antacids by at least 2 hours.',
      },
      {
        interactingDrug: 'Acyclovir / Ganciclovir',
        severity: 'moderate',
        mechanism: 'Competes for renal tubular secretion, raising levels of both drugs.',
        management: 'Monitor FBC and renal function closely.',
      },
    ],
    contraindications: [
      'Pregnancy and breastfeeding (ABSOLUTE CI — switch to Azathioprine when planning pregnancy in SLE/transplant)',
      'Severe active infection',
    ],
    antidoteOrMonitoring:
      'Check negative pregnancy test prior to starting (dual contraception required); monitor FBC, renal profile, and CMV symptoms.',
    examPearl:
      'Why does MMF selectively target lymphocytes? T & B cells rely purely on DE NOVO guanosine synthesis via IMPDH (unlike other body cells that use the salvage pathway). Remember: spares kidneys, causes diarrhoea/CMV, teratogenic, and absorption is blocked by antacids & Cholestyramine!',
    highYieldTags: ['IMPDH inhibitor', 'Lymphocyte-selective', 'Antacid/Cholestyramine DDI'],
  },
  {
    id: 'leucovorin',
    genericName: 'Leucovorin (Folinic Acid)',
    brandExamples: ['Wellcovorin'],
    class: 'Rescue Agent / Biochemical Modulator',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Reduced folate (5-formyl-THF) with a classic exam contrast: RESCUES normal cells from Methotrexate, but ENHANCES 5-Fluorouracil cytotoxicity!',
    moaPD:
      'Active reduced folate (5-formyl-tetrahydrofolate) that directly bypasses DHFR blockade to rescue normal host marrow/mucosal cells from Methotrexate; conversely, stabilizes the ternary complex between 5-FdUMP and thymidylate synthase to POTENTIATE 5-Fluorouracil.',
    pk: {
      absorption: 'Administered IV, IM, or orally (high bioavailability at low doses).',
      distribution: 'Distributes widely including CSF.',
      metabolism: 'Rapidly converted to 5,10-methylene-THF and 5-methyl-THF.',
      elimination: 'Renal (~80–90%) and fecal.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~6 hours (active reduced folates)',
    },
    indications: [
      'Leucovorin rescue after high-dose Methotrexate chemotherapy (and MTX overdose antidote)',
      'Biochemical modulator / enhancer combined with 5-Fluorouracil in colorectal cancer (FOLFOX/FOLFIRI)',
      'Megaloblastic anaemia from folate antagonists (e.g., trimethoprim/pyrimethamine)',
    ],
    adrs: {
      common: [
        'Very well tolerated alone; enhances GI mucositis/diarrhoea when combined with 5-FU',
      ],
      redFlag: [
        'Masks haematologic signs of Vitamin B12 deficiency while neurologic degeneration progresses (do NOT use for pernicious anaemia!)',
        'Rare allergic reactions',
      ],
    },
    ddis: [
      {
        interactingDrug: '5-Fluorouracil (5-FU)',
        severity: 'major',
        mechanism: 'Stabilizes 5-FdUMP–thymidylate synthase ternary complex → synergistically ENHANCES 5-FU cytotoxicity (and GI toxicity).',
        management: 'Intentional oncology synergy — monitor closely for severe diarrhoea and mucositis.',
      },
      {
        interactingDrug: 'Methotrexate (MTX)',
        severity: 'major',
        mechanism: 'Bypasses DHFR inhibition to rescue normal marrow and GI cells from MTX toxicity.',
        management: 'Timed rescue protocol (typically started 24 h after high-dose MTX until levels clear).',
      },
    ],
    contraindications: [
      'Vitamin B12 deficiency / pernicious anaemia (masks megaloblastic anaemia without preventing subacute combined degeneration)',
    ],
    antidoteOrMonitoring:
      'In high-dose MTX rescue, guide Leucovorin dosing and duration using serial serum MTX levels until non-toxic.',
    examPearl:
      'Favorite MBBS pharmacology contrast: Leucovorin (folinic acid) RESCUES Methotrexate toxicity (bypasses DHFR), yet ENHANCES 5-Fluorouracil cytotoxicity (locks 5-FdUMP onto thymidylate synthase)!',
    highYieldTags: ['Rescues Methotrexate', 'ENHANCES 5-FU', 'Bypasses DHFR'],
  },
  {
    id: '5-fluorouracil',
    genericName: '5-Fluorouracil (5-FU)',
    brandExamples: ['Adrucil', 'Efudex (topical)'],
    class: 'Anticancer Antimetabolite — Pyrimidine Analogue (CCS, S-Phase)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'S-phase pyrimidine analogue causing "thymineless death" (irreversible TS block); ENHANCED by Leucovorin, causes mucositis & hand-foot syndrome.',
    moaPD:
      'Converted intracellularly to 5-FdUMP, which forms a stable covalent ternary complex irreversibly inhibiting thymidylate synthase (TS) → depletes dTMP → "thymineless death" of S-phase cells (plus FUTP incorporation into RNA).',
    pk: {
      absorption: 'Administered IV (erratic oral bioavailability — oral prodrug is Capecitabine) or topically for superficial BCC.',
      distribution: 'Wide tissue distribution including CSF and tumour tissue.',
      metabolism: 'Rapidly catabolized (>80%) by dihydropyrimidine dehydrogenase (DPD — genetic DPD deficiency causes FATAL toxicity!).',
      elimination: 'Expired CO2 and urinary urea/metabolites.',
      cypNotes: 'DPD pharmacogenetic pathway; Leucovorin intentionally potentiates TS inhibition.',
      halfLife: '10–20 minutes (rapid plasma clearance)',
    },
    indications: [
      'Colorectal, gastric, pancreatic, and breast carcinomas (IV — often with Leucovorin)',
      'Topical cream for superficial basal cell carcinoma (BCC) and actinic keratoses',
    ],
    adrs: {
      common: [
        'Mucositis (oral/GI ulceration) and watery diarrhoea',
        'Nausea, alopecia, and hyperpigmentation',
      ],
      redFlag: [
        'Severe myelosuppression (neutropenia — life-threatening in genetic DPD deficiency!)',
        'Hand-foot syndrome (palmar-plantar erythrodysaesthesia: painful red peeling palms/soles)',
        'Coronary vasospasm / chest pain and cerebellar ataxia',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Leucovorin (Folinic Acid)',
        severity: 'major',
        mechanism: 'Stabilizes 5-FdUMP–TS binding → synergistically ENHANCES 5-FU antitumor effect and GI toxicity.',
        management: 'Intentional therapeutic combination — monitor mucositis, diarrhoea, and FBC closely.',
      },
      {
        interactingDrug: 'Warfarin',
        severity: 'major',
        mechanism: 'Impairs hepatic warfarin clearance, causing marked INR spikes.',
        management: 'Monitor INR frequently during 5-FU cycles.',
      },
    ],
    contraindications: [
      'Known complete DPD (dihydropyrimidine dehydrogenase) enzyme deficiency',
      'Severe bone marrow suppression, severe mucositis, or pregnancy',
    ],
    antidoteOrMonitoring:
      'Monitor FBC before each cycle, GI mucositis/diarrhoea, and palmar-plantar skin changes. Overdose/severe early toxicity antidote: Uridine triacetate.',
    examPearl:
      '5-FU → 5-FdUMP → irreversible thymidylate synthase block = "thymineless death" (S-phase). Remember: Leucovorin ENHANCES 5-FU (opposite of MTX!), and signature ADR is hand-foot syndrome + mucositis!',
    highYieldTags: ['Thymineless death (TS)', 'Enhanced by Leucovorin', 'Hand-foot syndrome'],
  },
  {
    id: 'cytarabine',
    genericName: 'Cytarabine (Ara-C)',
    brandExamples: ['Cytosar-U'],
    class: 'Anticancer Antimetabolite — Pyrimidine Analogue (CCS, S-Phase)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'S-phase DNA polymerase inhibitor cornerstone for AML; watch profound myelosuppression and high-dose CEREBELLAR toxicity.',
    moaPD:
      'Pyrimidine nucleoside analogue phosphorylated to active Ara-CTP, which competitively inhibits DNA polymerase α/β and incorporates into DNA to cause chain termination specifically in S-phase.',
    pk: {
      absorption: 'Poor oral bioavailability; administered IV, SC, or intrathecally (CNS leukaemia).',
      distribution: 'Crosses BBB moderately at high IV doses (~40% CSF penetration).',
      metabolism: 'Rapidly deaminated by cytidine deaminase to inactive Ara-U.',
      elimination: 'Renal excretion (>80% as Ara-U).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Initial 10–15 min; terminal 1–3 hours',
    },
    indications: [
      'Acute Myeloid Leukaemia (AML — backbone of induction & consolidation therapy)',
      'ALL, aggressive non-Hodgkin lymphomas, and CNS leukaemia (intrathecal)',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, mucositis, and conjunctivitis (prevent high-dose conjunctivitis with steroid eye drops)',
      ],
      redFlag: [
        'Profound dose-limiting myelosuppression (pancytopenia / febrile neutropenia)',
        'High-dose CEREBELLAR toxicity (ataxia, dysarthria, nystagmus — especially in elderly or CKD!)',
        'Cytarabine syndrome (fever, myalgia, bone pain, maculopapular rash, conjunctivitis)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Gentamicin / Digoxin / Flucytosine',
        severity: 'moderate',
        mechanism: 'May reduce oral digoxin absorption (mucositis) and antagonize flucytosine.',
        management: 'Monitor clinical response and serum drug levels.',
      },
    ],
    contraindications: [
      'Severe pre-existing bone marrow suppression (unless treating leukaemia) or pregnancy',
      'Severe renal impairment with high-dose Ara-C (extreme cerebellar toxicity risk)',
    ],
    antidoteOrMonitoring:
      'Perform daily cerebellar exam (finger-nose, gait, handwriting, nystagmus) during high-dose Ara-C, give corticosteroid eye drops, and monitor FBC/renal profile closely.',
    examPearl:
      'Cytarabine (Ara-C) = S-phase DNA polymerase inhibitor for AML ("Ara-C causes Cerebellar toxicity and Conjunctivitis at high doses")!',
    highYieldTags: ['AML backbone (S-phase)', 'DNA polymerase block', 'Cerebellar toxicity'],
  },
  {
    id: 'cyclophosphamide',
    genericName: 'Cyclophosphamide',
    brandExamples: ['Cytoxan', 'Endoxan'],
    class: 'Cytotoxic Immunosuppressant — Alkylating Agent (Prodrug)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'CYP450-activated DNA cross-linker for cancers & severe SLE/vasculitis; acrolein causes HAEMORRHAGIC CYSTITIS — prevent with Mesna + hydration!',
    moaPD:
      'Cell-cycle non-specific nitrogen mustard prodrug activated by hepatic CYP450 to phosphoramide mustard (alkylates guanine N7 → DNA cross-linking & apoptosis) plus toxic urothelial byproduct acrolein.',
    pk: {
      absorption: 'Well absorbed orally (>75%) and administered IV.',
      distribution: 'Wide tissue distribution; crosses placenta.',
      metabolism: 'Hepatic CYP2B6/CYP3A4 bioactivation to 4-hydroxycyclophosphamide → phosphoramide mustard + acrolein.',
      elimination: 'Renal excretion of active and inactive metabolites (acrolein concentrates in bladder!).',
      cypNotes: 'CYP2B6/CYP3A4 activation; phenobarbital/rifampicin alter activation rates.',
      halfLife: '3–12 hours',
    },
    indications: [
      'Lymphomas, leukaemias, breast and ovarian cancers, and bone marrow transplant conditioning',
      'Severe organ-threatening SLE / lupus nephritis and ANCA-associated vasculitis',
      'Refractory Rheumatoid Arthritis and steroid-resistant nephrotic syndrome',
    ],
    adrs: {
      common: [
        'Nausea, vomiting, and marked reversible alopecia',
      ],
      redFlag: [
        'HAEMORRHAGIC CYSTITIS (caused by acrolein irritating bladder mucosa — PREVENT with IV Mesna + vigorous hydration!)',
        'Profound myelosuppression (leukopenia/neutropenia nadir at 7–14 days)',
        'Gonadal failure / infertility, SIADH (hyponatraemia), cardiotoxicity (high dose), and secondary malignancies (AML, bladder cancer)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Allopurinol / Other Myelosuppressives',
        severity: 'moderate',
        mechanism: 'Potentiates bone marrow suppression.',
        management: 'Monitor FBC closely.',
      },
      {
        interactingDrug: 'Mesna (Uroprotective Antidote)',
        severity: 'major',
        mechanism: 'Binds and detoxifies acrolein directly within the urinary bladder.',
        management: 'Mandatory co-administration with vigorous IV hydration during high-dose IV Cyclophosphamide.',
      },
    ],
    contraindications: [
      'Severe bone marrow depression, active urinary tract obstruction, or active haemorrhagic cystitis',
      'Pregnancy and lactation',
    ],
    antidoteOrMonitoring:
      'ALWAYS co-administer Mesna + generous IV/oral hydration (encourage frequent voiding). Monitor FBC, urinalysis (haematuria), and serum Na+ (SIADH).',
    examPearl:
      'Cyclophosphamide is activated by liver CYP450 into phosphoramide mustard (kills DNA) + ACROLEIN (burns bladder → haemorrhagic cystitis). Prevent bladder bleeding with MESNA + hydration!',
    highYieldTags: ['DNA cross-linking prodrug', 'Acrolein → cystitis', 'Mesna + hydration'],
  },
  {
    id: 'mesna',
    genericName: 'Mesna',
    brandExamples: ['Mesnex', 'Uromitexan'],
    class: 'Uroprotective Antidote / Adjunct',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Sulfhydryl uroprotectant that detoxifies acrolein in urine to prevent Cyclophosphamide- and Ifosfamide-induced haemorrhagic cystitis.',
    moaPD:
      'Circulates as inactive dimesna in plasma (so it does NOT neutralize systemic anticancer alkylation), then is reduced back to active free-thiol mesna in renal tubular epithelium, where it binds and detoxifies acrolein in the bladder.',
    pk: {
      absorption: 'Administered IV (or orally) timed before, during, and after Cyclophosphamide/Ifosfamide.',
      distribution: 'Confined to vascular space; selectively reactivated in renal tubules.',
      metabolism: 'Rapidly oxidized to inactive dimesna in blood; reduced back to active mesna in kidney.',
      elimination: 'Rapidly excreted into urine (~80% within hours).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~0.4 hours (mesna); ~1.2 hours (dimesna — requires repeat dosing)',
    },
    indications: [
      'Prophylaxis against Cyclophosphamide- and Ifosfamide-induced haemorrhagic cystitis (always paired with hydration)',
    ],
    adrs: {
      common: [
        'Mild nausea, diarrhoea, headache, and unpleasant taste (oral)',
        'False-positive urine dipstick for ketones',
      ],
      redFlag: [
        'Rare hypersensitivity reactions / cutaneous rash (especially in autoimmune patients)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cyclophosphamide / Ifosfamide',
        severity: 'minor',
        mechanism: 'Neutralizes urinary acrolein specifically without impairing systemic antitumor efficacy.',
        management: 'Always pair with vigorous IV hydration and monitor urinalysis for haematuria.',
      },
    ],
    contraindications: [
      'Known hypersensitivity to mesna or thiol compounds',
    ],
    antidoteOrMonitoring:
      'Always co-administer with vigorous hydration and check urinalysis for microscopic/gross haematuria before each oxazaphosphorine dose.',
    examPearl:
      'Mesna stays INACTIVE (dimesna) in the bloodstream so Cyclophosphamide can still kill tumour cells, then reactivates ONLY in the kidneys/bladder to neutralize acrolein!',
    highYieldTags: ['Detoxifies acrolein', 'Prevents cystitis', 'Paired with Cyclophosphamide'],
  },
  {
    id: 'interferon-alpha',
    genericName: 'Interferon-alpha (IFN-α)',
    brandExamples: ['Pegasys', 'Intron A'],
    class: 'Immunomodulator — Interferon',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'JAK-STAT antiviral/antiproliferative cytokine for chronic HBV/HCV, Kaposi’s sarcoma, and hairy cell leukaemia; watch flu-like symptoms & depression.',
    moaPD:
      'Binds cell-surface Type I IFN receptors → activates JAK-STAT signalling → induces antiviral proteins (protein kinase R, RNase L), MHC-I upregulation, and NK/cytotoxic T-cell activation (pegylation prolongs t½).',
    pk: {
      absorption: 'Administered SC or IM (pegylated forms allow once-weekly SC dosing).',
      distribution: 'Extracellular space; negligible BBB penetration.',
      metabolism: 'Proteolytic degradation primarily in renal tubules.',
      elimination: 'Renal catabolism (pegylated form cleared more slowly).',
      cypNotes: 'Can inhibit CYP1A2 (raises theophylline levels).',
      halfLife: 'Standard 4–8 h; Pegylated IFN-α 40–80 hours',
    },
    indications: [
      'Chronic Hepatitis B (and historical Hepatitis C) viral infection',
      'Kaposi’s sarcoma and hairy cell leukaemia',
      'Selected melanoma, CML, and renal cell carcinoma regimens',
    ],
    adrs: {
      common: [
        'Pronounced flu-like syndrome (fever, chills, myalgia, headache, fatigue — pre-treat with Paracetamol)',
        'Injection-site erythema and anorexia',
      ],
      redFlag: [
        'Severe depression, neuropsychiatric changes, and suicidal ideation',
        'Myelosuppression (neutropenia, thrombocytopenia)',
        'Hepatotoxicity, autoimmune thyroiditis, and retinopathy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Zidovudine / Myelosuppressives',
        severity: 'major',
        mechanism: 'Additive severe neutropenia and anaemia.',
        management: 'Monitor FBC closely.',
      },
      {
        interactingDrug: 'Theophylline',
        severity: 'moderate',
        mechanism: 'Inhibits CYP1A2 clearance of theophylline.',
        management: 'Monitor theophylline levels.',
      },
    ],
    contraindications: [
      'Decompensated liver cirrhosis or autoimmune hepatitis',
      'Severe uncontrolled depression / suicidal ideation or severe cytopenias',
    ],
    antidoteOrMonitoring:
      'Monitor FBC, LFTs, TSH, and mood/depression screening throughout therapy; pre-medicate with Paracetamol for flu-like symptoms.',
    examPearl:
      'Remember the three Interferons: IFN-α = HBV/HCV, Kaposi’s, hairy cell leukaemia; IFN-β = Multiple Sclerosis; IFN-γ = Chronic Granulomatous Disease. All share JAK-STAT signalling, flu-like symptoms, depression, and myelosuppression!',
    highYieldTags: ['JAK-STAT cytokine', 'HBV / Hairy cell / Kaposi', 'Flu-like & depression'],
  },
  {
    id: 'interferon-beta',
    genericName: 'Interferon-beta (IFN-β)',
    brandExamples: ['Avonex', 'Rebif', 'Betaseron'],
    class: 'Immunomodulator — Interferon',
    systems: ['HNL', 'CNS'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'JAK-STAT immunoregulatory interferon reducing relapses in Multiple Sclerosis; watch flu-like symptoms, depression, and LFTs.',
    moaPD:
      'Binds Type I IFN receptors → JAK-STAT pathway → downregulates pro-inflammatory T-cell activation, reduces BBB leukocyte migration, and decreases relapse frequency in multiple sclerosis.',
    pk: {
      absorption: 'Administered SC or IM (weekly to alternate-day schedules).',
      distribution: 'Extracellular fluid; acts peripherally on immune cells.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Renal/proteolytic catabolism.',
      cypNotes: 'Minimal direct CYP interactions.',
      halfLife: '10–70 hours (formulation-dependent)',
    },
    indications: [
      'Relapsing-remitting Multiple Sclerosis (reduces relapse rate and MRI lesion progression)',
    ],
    adrs: {
      common: [
        'Flu-like symptoms (fever, chills, myalgia — diminishes over months)',
        'Injection-site reactions',
      ],
      redFlag: [
        'Depression and suicidal ideation',
        'Myelosuppression (leukopenia) and hepatotoxicity',
        'Rare thrombotic microangiopathy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Hepatotoxic or Myelosuppressive Agents',
        severity: 'moderate',
        mechanism: 'Additive LFT elevation or cytopenias.',
        management: 'Monitor FBC and LFTs periodically.',
      },
    ],
    contraindications: [
      'Severe active depression / suicidal ideation',
      'Decompensated liver disease',
    ],
    antidoteOrMonitoring:
      'Monitor FBC, LFTs, thyroid function, and depression scores; give Paracetamol/NSAIDs around injections.',
    examPearl:
      'IFN-β = "B for Brain / Multiple Sclerosis" — lowers MS relapse rates via JAK-STAT immunoregulation.',
    highYieldTags: ['Multiple Sclerosis', 'JAK-STAT interferon', 'Flu-like & depression'],
  },
  {
    id: 'interferon-gamma',
    genericName: 'Interferon-gamma (IFN-γ)',
    brandExamples: ['Actimmune'],
    class: 'Immunomodulator — Interferon',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Type II macrophage-activating interferon via JAK-STAT; specifically used in Chronic Granulomatous Disease (CGD).',
    moaPD:
      'Binds Type II IFN-γ receptors → JAK-STAT signalling → potently activates macrophages, boosts phagocyte oxidative burst/microbicidal activity, and upregulates MHC Class II expression.',
    pk: {
      absorption: 'Administered via subcutaneous (SC) injection (3×/week).',
      distribution: 'Extracellular fluid.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Renal/proteolytic catabolism.',
      cypNotes: 'May modestly suppress hepatic CYP450 activity during acute cytokine signalling.',
      halfLife: '~6 hours (SC)',
    },
    indications: [
      'Chronic Granulomatous Disease (CGD — reduces frequency and severity of serious infections)',
      'Severe malignant osteopetrosis',
    ],
    adrs: {
      common: [
        'Flu-like symptoms (fever, headache, chills, myalgia, fatigue)',
        'Injection-site erythema',
      ],
      redFlag: [
        'Myelosuppression (reversible neutropenia, thrombocytopenia)',
        'Hepatotoxicity and depression / CNS neurotoxicity',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Myelosuppressive Drugs',
        severity: 'moderate',
        mechanism: 'Additive neutropenia and thrombocytopenia.',
        management: 'Monitor FBC closely.',
      },
    ],
    contraindications: [
      'Hypersensitivity to E. coli-derived proteins or IFN-γ',
    ],
    antidoteOrMonitoring:
      'Monitor FBC, LFTs, renal function, and neuropsychiatric symptoms.',
    examPearl:
      'IFN-γ = "G for Granulomatous (CGD)" — activates macrophages via JAK-STAT to cut severe infections in Chronic Granulomatous Disease!',
    highYieldTags: ['Chronic Granulomatous Disease', 'Macrophage activation', 'Type II IFN'],
  },
  {
    id: 'epoetin-alfa',
    genericName: 'Epoetin alfa (Erythropoietin)',
    brandExamples: ['Eprex', 'Epogen'],
    class: 'Immunomodulator — Colony-Stimulating Factor (RBCs)',
    systems: ['HNL', 'URS'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Recombinant erythropoietin (SC/IV) stimulating RBC production in CKD & chemo anaemia; watch HTN, thrombosis, and pure red cell aplasia.',
    moaPD:
      'Recombinant human erythropoietin that binds erythroid progenitor receptors in bone marrow → JAK2-STAT5 signalling → stimulates proliferation, differentiation, and survival of RBC precursors (requires adequate iron stores!).',
    pk: {
      absorption: 'Administered SC (slower, prolonged absorption) or IV (during haemodialysis).',
      distribution: 'Confined largely to plasma volume.',
      metabolism: 'Degraded via erythropoietin receptor internalization and proteolysis.',
      elimination: 'Minimal renal excretion (<10%).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '4–13 hours (IV); ~24 hours (SC — dosed 1–3×/week)',
    },
    indications: [
      'Chronic Kidney Disease (CKD)-induced normocytic normochromic anaemia',
      'Chemotherapy-induced anaemia in selected non-myeloid malignancies',
      'Zidovudine-associated anaemia in HIV patients',
    ],
    adrs: {
      common: [
        'Hypertension / worsening BP control (↑ blood viscosity & loss of hypoxic vasodilation)',
        'Headache, arthralgia, and functional iron deficiency',
      ],
      redFlag: [
        'Arterial and venous thromboembolism (stroke, MI, DVT, dialysis access clotting — especially if Hb pushed > 11–12 g/dL!)',
        'Pure Red Cell Aplasia (PRCA — neutralizing anti-erythropoietin antibodies)',
        'Hypertensive encephalopathy / seizures',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antihypertensives',
        severity: 'moderate',
        mechanism: 'Rising haematocrit increases BP and may require antihypertensive escalation.',
        management: 'Monitor BP closely and ensure uncontrolled HTN is treated first.',
      },
    ],
    contraindications: [
      'Uncontrolled severe hypertension',
      'History of anti-erythropoietin antibody-mediated Pure Red Cell Aplasia (PRCA)',
    ],
    antidoteOrMonitoring:
      'Ensure adequate iron stores (ferritin & TSAT) before and during therapy; titrate to target Hb 10–11.5 g/dL (avoid overshooting > 12 g/dL) and monitor BP closely.',
    examPearl:
      'Epoetin alfa fails if the patient is iron-deficient! Always remember its classic ADR triad: HYPERTENSION, THROMBOSIS (do not normalize Hb > 12 g/dL), and Pure Red Cell Aplasia (PRCA).',
    highYieldTags: ['CKD anaemia (RBC CSF)', 'HTN & thrombosis', 'Pure red cell aplasia'],
  },
  {
    id: 'darbepoetin',
    genericName: 'Darbepoetin',
    brandExamples: ['Aranesp'],
    class: 'Immunomodulator — Colony-Stimulating Factor (RBCs)',
    systems: ['HNL', 'URS'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Hyperglycosylated long-acting erythropoietin analogue (SC/IV) for CKD & chemo anaemia; same HTN, thrombosis, and PRCA risks as Epoetin.',
    moaPD:
      'Hyperglycosylated erythropoiesis-stimulating agent (extra sialic acid chains) that activates marrow erythropoietin receptors with ~3× longer plasma half-life than Epoetin alfa.',
    pk: {
      absorption: 'Administered SC or IV (every 1–4 weeks).',
      distribution: 'Primarily intravascular.',
      metabolism: 'Receptor-mediated cellular degradation.',
      elimination: 'Non-renal proteolysis.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~25 hours (IV) to ~49 hours (SC)',
    },
    indications: [
      'Anaemia of Chronic Kidney Disease (CKD)',
      'Chemotherapy-induced anaemia',
    ],
    adrs: {
      common: [
        'Hypertension, peripheral oedema, and headache',
      ],
      redFlag: [
        'Thromboembolism (stroke, MI, DVT, vascular access thrombosis if Hb rises too rapidly)',
        'Pure Red Cell Aplasia (PRCA) and hypertensive crisis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Antihypertensives',
        severity: 'moderate',
        mechanism: 'May raise BP requiring antihypertensive adjustment.',
        management: 'Monitor BP and Hb regularly.',
      },
    ],
    contraindications: [
      'Uncontrolled hypertension',
      'Pure Red Cell Aplasia following prior ESA therapy',
    ],
    antidoteOrMonitoring:
      'Replete iron stores; monitor Hb, reticulocytes, and BP closely.',
    examPearl:
      'Darbepoetin is simply long-acting hyperglycosylated Epoetin (dosed weekly/biweekly instead of 3×/week) with the exact same HTN, thrombosis, and PRCA precautions.',
    highYieldTags: ['Long-acting ESA', 'CKD & chemo anaemia', 'HTN / thrombosis / PRCA'],
  },
  {
    id: 'filgrastim',
    genericName: 'Filgrastim (G-CSF)',
    brandExamples: ['Neupogen'],
    class: 'Immunomodulator — Colony-Stimulating Factor (Neutrophils)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Recombinant G-CSF (SC/IV) accelerating neutrophil recovery in chemo-induced neutropenia & BMT; signature ADRs are bone pain and splenic rupture.',
    moaPD:
      'Recombinant human granulocyte colony-stimulating factor (G-CSF) that selectively stimulates bone marrow myeloid progenitors to proliferate, mature into functional neutrophils, and mobilize into peripheral blood.',
    pk: {
      absorption: 'Administered daily SC or IV (start ≥24 h AFTER cytotoxic chemotherapy!).',
      distribution: 'Intravascular and bone marrow compartment.',
      metabolism: 'Cleared by neutrophil G-CSF receptor-mediated internalization and renal clearance.',
      elimination: 'Neutrophil-mediated and renal clearance.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~3.5 hours (daily dosing)',
    },
    indications: [
      'Chemotherapy-induced neutropenia prophylaxis/recovery (reduces febrile neutropenia)',
      'Bone marrow / haematopoietic stem cell transplantation (engraftment & peripheral stem cell mobilization)',
      'Severe chronic congenital or cyclic neutropenia',
    ],
    adrs: {
      common: [
        'Medullary BONE PAIN (from rapid marrow expansion — relieved with Paracetamol/antihistamine)',
        'Mild reversible elevation in LDH, ALP, and uric acid',
      ],
      redFlag: [
        'Splenomegaly and potentially fatal SPLENIC RUPTURE (watch for left upper quadrant / left shoulder tip pain!)',
        'Acute Respiratory Distress Syndrome (ARDS), capillary leak syndrome, and Sweet syndrome',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cytotoxic Chemotherapy',
        severity: 'major',
        mechanism: 'Giving G-CSF concurrently with S-phase chemo accelerates myeloid precursor division, making marrow MORE vulnerable to chemo kill!',
        management: 'Never administer within 24 hours before or after cytotoxic chemotherapy.',
      },
    ],
    contraindications: [
      'Hypersensitivity to E. coli-derived proteins or filgrastim',
      'Concurrent administration within 24 h of cytotoxic chemotherapy',
    ],
    antidoteOrMonitoring:
      'Monitor FBC (ANC) twice weekly and warn patient to report sudden left upper quadrant abdominal or left shoulder pain immediately (splenic rupture!).',
    examPearl:
      'Filgrastim (G-CSF) = Neutrophils ONLY ("Fill-the-granulocytes"). Signature ADRs: medullary BONE PAIN (very common) and SPLENIC RUPTURE (red flag)!',
    highYieldTags: ['G-CSF (neutrophils)', 'Bone pain ADR', 'Splenomegaly / rupture'],
  },
  {
    id: 'pegfilgrastim',
    genericName: 'Pegfilgrastim',
    brandExamples: ['Neulasta'],
    class: 'Immunomodulator — Colony-Stimulating Factor (Pegylated G-CSF)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Pegylated long-acting G-CSF given once per chemo cycle (self-regulated neutrophil clearance); same bone pain & splenic rupture risks.',
    moaPD:
      'PEG-conjugated G-CSF that stimulates neutrophil progenitor proliferation and maturation with drastically reduced renal clearance, persisting until recovering neutrophils clear it via receptor internalization.',
    pk: {
      absorption: 'Single SC injection per chemotherapy cycle (given ≥24 h after chemo).',
      distribution: 'Intravascular and bone marrow.',
      metabolism: 'Self-regulated neutrophil receptor-mediated clearance.',
      elimination: 'Minimal renal excretion (PEG size blocks filtration).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '15–80 hours (once per chemo cycle)',
    },
    indications: [
      'Prophylaxis of chemotherapy-induced febrile neutropenia (single dose per cycle)',
      'Bone marrow recovery support',
    ],
    adrs: {
      common: [
        'Medullary bone pain and arthralgia',
      ],
      redFlag: [
        'Splenomegaly and splenic rupture (LUQ / left shoulder pain)',
        'ARDS, capillary leak syndrome, and aortitis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Cytotoxic Chemotherapy',
        severity: 'major',
        mechanism: 'Increases sensitivity of rapidly dividing myeloid precursors to chemotherapy.',
        management: 'Do NOT give within 14 days before or 24 hours after cytotoxic chemotherapy.',
      },
    ],
    contraindications: [
      'Hypersensitivity to pegfilgrastim or filgrastim',
    ],
    antidoteOrMonitoring:
      'Monitor ANC recovery and instruct patient to report LUQ/left shoulder pain immediately.',
    examPearl:
      'Pegfilgrastim’s PEG chain blocks renal clearance so it stays active until the newly produced neutrophils themselves consume and clear it — allowing just ONE shot per chemo cycle!',
    highYieldTags: ['Pegylated G-CSF', 'Once per chemo cycle', 'Bone pain & splenic rupture'],
  },
  {
    id: 'sargramostim',
    genericName: 'Sargramostim (GM-CSF)',
    brandExamples: ['Leukine'],
    class: 'Immunomodulator — Colony-Stimulating Factor (Granulocytes/Monocytes)',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Recombinant GM-CSF (SC/IV) stimulating granulocyte AND monocyte/macrophage marrow recovery post-transplant; watch capillary leak syndrome.',
    moaPD:
      'Recombinant human granulocyte-macrophage colony-stimulating factor (GM-CSF) stimulating proliferation, differentiation, and activation of both granulocyte (neutrophil/eosinophil) and monocyte/macrophage lineages.',
    pk: {
      absorption: 'Administered SC or IV infusion.',
      distribution: 'Extracellular space and bone marrow.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Cellular/renal catabolism.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '1–3 hours',
    },
    indications: [
      'Myeloid reconstitution after autologous/allogeneic bone marrow transplantation (BMT)',
      'Neutrophil recovery after AML induction chemotherapy',
    ],
    adrs: {
      common: [
        'Fever, arthralgia, myalgia, malaise, and bone pain',
        'Rash and injection-site irritation',
      ],
      redFlag: [
        'Capillary leak syndrome (pleural/pericardial effusions, peripheral oedema, hypotension)',
        'First-dose dyspnoea/hypoxia syndrome and supraventricular arrhythmias',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Lithium / Corticosteroids',
        severity: 'moderate',
        mechanism: 'Potentiates myeloproliferative leukocytosis.',
        management: 'Monitor FBC closely.',
      },
    ],
    contraindications: [
      'Excessive leukaemic myeloid blasts (>10%) in marrow/blood',
      'Concurrent chemotherapy or radiotherapy (within 24 h)',
    ],
    antidoteOrMonitoring:
      'Monitor FBC twice weekly, body weight, fluid balance, and respiratory status for effusions/capillary leak.',
    examPearl:
      'GM-CSF (Sargramostim) boosts BOTH granulocytes and monocytes/macrophages, but causes more systemic cytokine toxicity (fever, arthralgia, capillary leak syndrome) than Filgrastim (G-CSF).',
    highYieldTags: ['GM-CSF (granulocytes + monocytes)', 'Post-BMT recovery', 'Capillary leak syndrome'],
  },
  {
    id: 'interleukin-2',
    genericName: 'Interleukin-2 (IL-2)',
    brandExamples: ['Aldesleukin', 'Proleukin'],
    class: 'Immunomodulator — Cytokine / Interleukin',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Recombinant T-cell/NK-cell activator for metastatic renal cell carcinoma and melanoma; severe hypotension, capillary leak oedema, and arrhythmias.',
    moaPD:
      'Recombinant human IL-2 (aldesleukin) stimulates T-cell proliferation, cytotoxic T-lymphocyte (CTL) differentiation, and natural killer (NK) cell antitumor immunity.',
    pk: {
      absorption: 'Administered IV infusion (high-dose ICU/inpatient monitoring).',
      distribution: 'Rapid plasma distribution to extravascular tissues.',
      metabolism: 'Renal tubular proteolysis.',
      elimination: 'Renal catabolism.',
      cypNotes: 'Can temporarily reduce hepatic CYP450 activity.',
      halfLife: '~85 minutes',
    },
    indications: [
      'Metastatic renal cell carcinoma (RCC)',
      'Metastatic melanoma',
    ],
    adrs: {
      common: [
        'Fever, chills, nausea, vomiting, diarrhoea, and rash',
      ],
      redFlag: [
        'Severe capillary leak syndrome: profound hypotension, pulmonary oedema, oliguria/AKI, and generalized oedema',
        'Cardiac arrhythmias, myocardial ischaemia, and CNS confusion/coma',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Corticosteroids',
        severity: 'major',
        mechanism: 'Directly antagonizes IL-2-induced antitumor T-cell activation.',
        management: 'Avoid concurrent steroids unless treating life-threatening toxicity.',
      },
      {
        interactingDrug: 'Antihypertensives / Nephrotoxins',
        severity: 'major',
        mechanism: 'Exacerbates severe capillary-leak hypotension and AKI.',
        management: 'Hold antihypertensives during high-dose IL-2 infusions.',
      },
    ],
    contraindications: [
      'Abnormal cardiac stress test, impaired pulmonary function, or organ allografts (precipitates rejection!)',
      'Active CNS metastases or severe renal/hepatic impairment',
    ],
    antidoteOrMonitoring:
      'Requires specialized inpatient monitoring (ECG, BP, urine output, SpO2, FBC, renal/liver panels) with vasopressor support ready.',
    examPearl:
      'Aldesleukin (IL-2) fires up T-cells and NK cells against RCC and melanoma, but remember its notorious capillary-leak triad: hypotension, oedema, and arrhythmias!',
    highYieldTags: ['T-cell & NK activator', 'RCC & melanoma', 'Hypotension / oedema / arrhythmia'],
  },
  {
    id: 'interleukin-11',
    genericName: 'Interleukin-11 (IL-11)',
    brandExamples: ['Oprelvekin', 'Neumega'],
    class: 'Immunomodulator — Cytokine / Interleukin',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Recombinant thrombopoietic cytokine stimulating megakaryocyte / platelet production; watch fluid retention and dilutional anaemia.',
    moaPD:
      'Recombinant human IL-11 (oprelvekin) binds megakaryocyte progenitor receptors in bone marrow, directly stimulating megakaryocytopoiesis and thrombopoiesis to increase circulating platelets.',
    pk: {
      absorption: 'Administered daily via SC injection.',
      distribution: 'Intravascular and marrow space.',
      metabolism: 'Proteolytic degradation.',
      elimination: 'Renal elimination of degraded fragments.',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '~7 hours',
    },
    indications: [
      'Prevention of severe chemotherapy-induced thrombocytopenia and platelet support in non-myeloid malignancies',
    ],
    adrs: {
      common: [
        'Fluid retention / peripheral oedema and dyspnoea',
        'Dilutional anaemia (from plasma volume expansion)',
      ],
      redFlag: [
        'Atrial fibrillation / flutter and congestive heart failure exacerbation (fluid overload)',
        'Papilloedema and severe allergic/anaphylactic reactions',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Diuretics',
        severity: 'moderate',
        mechanism: 'Aggressive diuresis to counter fluid retention can cause severe hypokalaemia.',
        management: 'Monitor fluid status and serum K+ carefully.',
      },
    ],
    contraindications: [
      'Hypersensitivity to oprelvekin; caution in heart failure or history of atrial arrhythmias',
    ],
    antidoteOrMonitoring:
      'Monitor platelet count, haemoglobin (dilutional drop), weight/oedema, and cardiac rhythm.',
    examPearl:
      'Match the haematopoietic factors: EPO = RBCs, G-CSF = Neutrophils, GM-CSF = Granulocytes/Monocytes, IL-11 (Oprelvekin) = Platelets (causes fluid retention & dilutional anaemia)!',
    highYieldTags: ['Megakaryocyte / platelets', 'Fluid retention', 'Dilutional anaemia'],
  },
  {
    id: 'levamisole',
    genericName: 'Levamisole',
    brandExamples: ['Ergamisol'],
    class: 'Immunomodulator — Synthetic Imidazothiazole',
    systems: ['HNL'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Synthetic imidazothiazole (originally antihelminthic) restoring depressed T-cell/macrophage immunity; causes agranulocytosis.',
    moaPD:
      'Restores depressed T-lymphocyte and macrophage function by enhancing IL-1, IL-2, and IFN-γ production and macrophage chemotaxis/phagocytosis (originally developed as a nicotinic-agonist antihelminthic).',
    pk: {
      absorption: 'Rapidly absorbed orally.',
      distribution: 'Widely distributed across body tissues.',
      metabolism: 'Extensive hepatic metabolism.',
      elimination: 'Renal (~70% as metabolites) and fecal.',
      cypNotes: 'Minimal direct CYP450 burden; disulfiram-like interaction with alcohol.',
      halfLife: '3–4 hours',
    },
    indications: [
      'Formerly used as immunostimulant adjuvant with 5-FU in Dukes C colon cancer and refractory RA',
      'Steroid-dependent nephrotic syndrome in children (selected specialist use) and historical antihelminthic',
    ],
    adrs: {
      common: [
        'Flu-like symptoms (fever, malaise, arthralgia)',
        'Stomatitis, nausea, and metallic/taste impairment (dysgeusia)',
      ],
      redFlag: [
        'Severe AGRANULOCYTOSIS / neutropenia (major reason for withdrawal in oncology/RA!)',
        'Cutaneous necrotizing vasculitis (retiform purpura of ears/cheeks) and leukoencephalopathy',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Alcohol / Phenytoin / Warfarin',
        severity: 'moderate',
        mechanism: 'Disulfiram-like reaction with alcohol; may elevate phenytoin levels and warfarin INR.',
        management: 'Avoid alcohol; monitor phenytoin and INR.',
      },
    ],
    contraindications: [
      'Pre-existing agranulocytosis or severe bone marrow disorders',
    ],
    antidoteOrMonitoring:
      'Monitor FBC (neutrophils) regularly; stop immediately if sore throat, fever, or leukopenia develops.',
    examPearl:
      'Levamisole is an old antihelminthic repurposed as a T-cell/macrophage immunostimulant (↑ IL-1/IL-2/IFN-γ, formerly paired with 5-FU in colon cancer), notorious for AGRANULOCYTOSIS and dysgeusia!',
    highYieldTags: ['T-cell/macrophage booster', 'Agranulocytosis', 'Formerly 5-FU adjuvant'],
  },
  {
    id: 'zidovudine',
    genericName: 'Zidovudine (AZT / ZDV)',
    brandExamples: ['Retrovir'],
    class: 'Antiretroviral — NRTI (Nucleoside Reverse Transcriptase Inhibitor)',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: true,
    summary:
      'Prototype thymidine NRTI causing viral DNA chain termination (crosses CSF & prevents HIV vertical transmission); watch macrocytic anaemia/neutropenia, myopathy, and lactic acidosis.',
    moaPD:
      'Thymidine nucleoside analogue prodrug phosphorylated intracellularly to AZT-triphosphate, which competes with endogenous dTTP for HIV reverse transcriptase and lacks a 3′-OH group → obligate viral DNA chain termination.',
    pk: {
      absorption: 'Rapid oral absorption (~65% bioavailability); also IV (intrapartum vertical transmission prophylaxis).',
      distribution: 'Crosses blood-brain barrier well into CSF (~60% of plasma — useful in HIV encephalopathy) and placenta.',
      metabolism: 'Hepatic UGT2B7 glucuronidation to inactive GZDV.',
      elimination: 'Renal excretion of GZDV (~75%) and unchanged AZT (~15%) — adjust in renal impairment!',
      cypNotes: 'UGT glucuronidation (no major CYP450 interactions); Probenecid/Valproate raise AZT levels.',
      halfLife: 'Plasma t½ ~1 h (intracellular triphosphate ~3–4 h; BD dosing)',
    },
    indications: [
      'HIV-1 treatment (combination antiretroviral therapy)',
      'Prevention of vertical mother-to-baby HIV transmission (14th–34th week gestation, intrapartum IV, and neonatal prophylaxis)',
    ],
    adrs: {
      common: [
        'Nausea, headache, fatigue, and nail hyperpigmentation',
        'Macrocytosis (↑ MCV — adherence marker even without anaemia)',
      ],
      redFlag: [
        'Severe BONE MARROW SUPPRESSION (macrocytic anaemia, neutropenia — dose-limiting!)',
        'Lactic acidosis with severe hepatic steatosis (mitochondrial DNA polymerase-γ toxicity — class black box)',
        'Skeletal myopathy (↑ CK), lipoatrophy, and CNS toxicity (insomnia, encephalopathy, convulsions)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Stavudine (d4T)',
        severity: 'major',
        mechanism: 'Both are thymidine analogues that compete for intracellular phosphorylation → mutual pharmacological antagonism!',
        management: 'NEVER combine Zidovudine with Stavudine.',
      },
      {
        interactingDrug: 'Ganciclovir / Co-trimoxazole / Interferon-α / Cytotoxics',
        severity: 'major',
        mechanism: 'Additive severe bone marrow suppression (neutropenia/anaemia).',
        management: 'Monitor FBC closely or select non-myelosuppressive NRTI (e.g., Tenofovir).',
      },
    ],
    contraindications: [
      'Severe anaemia (Hb < 7.5 g/dL) or severe neutropenia (ANC < 0.75 × 10⁹/L)',
      'Concurrent Stavudine (d4T)',
    ],
    antidoteOrMonitoring:
      'Monitor FBC (Hb, MCV, ANC), LFTs, CK, and lactate; adjust dose in severe renal impairment.',
    examPearl:
      'Zidovudine (AZT) is the classic NRTI prototype: crosses into CSF, prevents vertical HIV transmission, causes MACROCYTIC ANAEMIA + neutropenia + myopathy + mitochondrial lactic acidosis, and is NEVER combined with Stavudine!',
    highYieldTags: ['NRTI prototype (3′-OH block)', 'Macrocytic anaemia', 'Vertical HIV prophylaxis'],
  },
  {
    id: 'tenofovir',
    genericName: 'Tenofovir (TDF)',
    brandExamples: ['Viread', 'Truvada (with FTC)'],
    class: 'Antiretroviral — NRTI',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'First-line nucleotide reverse transcriptase inhibitor (already monophosphorylated) for HIV & HBV; watch Fanconi renal tubulopathy and ↓ bone mineral density.',
    moaPD:
      'Adenosine nucleotide analogue prodrug (TDF) phosphorylated to active tenofovir diphosphate → competes with dATP for HIV reverse transcriptase (and HBV DNA polymerase) → viral DNA chain termination.',
    pk: {
      absorption: 'Oral prodrug (TDF); bioavailable once daily (enhanced with meals).',
      distribution: 'Wide cellular distribution; low plasma protein binding.',
      metabolism: 'Intracellular phosphorylation (does NOT require first phosphorylation step; no CYP450).',
      elimination: 'Excreted unchanged via glomerular filtration and active proximal tubular secretion (adjust in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Plasma ~17 h; intracellular diphosphate >60 hours (once daily)',
    },
    indications: [
      'First-line HIV-1 treatment (backbone with Emtricitabine or Lamivudine) and HIV PrEP',
      'First-line Chronic Hepatitis B Virus (HBV) infection',
    ],
    adrs: {
      common: [
        'Mild nausea, diarrhoea, and headache',
      ],
      redFlag: [
        'Proximal renal tubular toxicity / Fanconi syndrome (hypophosphataemia, glycosuria, proteinuria, AKI — lower with TAF)',
        'Decreased bone mineral density / osteomalacia',
        'Class NRTI lactic acidosis & hepatic steatosis (low risk with TDF) and severe HBV flare on abrupt withdrawal',
      ],
    },
    ddis: [
      {
        interactingDrug: 'NSAIDs / Aminoglycosides / Acyclovir',
        severity: 'major',
        mechanism: 'Additive proximal renal tubular injury and reduced tenofovir clearance.',
        management: 'Avoid high-dose NSAIDs; monitor eGFR, phosphate, and urinalysis.',
      },
    ],
    contraindications: [
      'Severe renal impairment (eGFR < 30–50 mL/min — prefer TAF or Abacavir)',
    ],
    antidoteOrMonitoring:
      'Monitor baseline and periodic eGFR, serum phosphate, urine protein/glucose, and HBV status before stopping.',
    examPearl:
      'Tenofovir (TDF) is an NRTI nucleotide analogue active against BOTH HIV and HBV — its two signature exam ADRs are proximal renal tubulopathy (Fanconi syndrome) and osteopenia!',
    highYieldTags: ['HIV + HBV NRTI', 'Fanconi tubulopathy', 'Bone mineral loss'],
  },
  {
    id: 'lamivudine',
    genericName: 'Lamivudine (3TC)',
    brandExamples: ['Epivir'],
    class: 'Antiretroviral — NRTI',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Well-tolerated cytosine NRTI for HIV and HBV; lowest mitochondrial toxicity among NRTIs, adjust dose in renal impairment.',
    moaPD:
      'Cytidine nucleoside analogue phosphorylated intracellularly to active 3TC-triphosphate → competitively inhibits HIV reverse transcriptase and HBV DNA polymerase → obligate viral DNA chain termination.',
    pk: {
      absorption: 'High oral bioavailability (~86%), unaffected by food.',
      distribution: 'Wide tissue and CSF distribution.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Excreted >70% unchanged via renal tubular secretion (adjust in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: '5–7 h plasma; 16–19 h intracellular (OD/BD)',
    },
    indications: [
      'First-line HIV-1 combination ART backbone',
      'Chronic Hepatitis B infection (note higher HBV resistance than Tenofovir/Entecavir)',
    ],
    adrs: {
      common: [
        'Generally very well tolerated (mild headache, fatigue, nausea)',
      ],
      redFlag: [
        'Severe acute exacerbation of Hepatitis B upon abrupt cessation in HBV-coinfected patients',
        'Rare class NRTI lactic acidosis and pancreatitis (in children)',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Emtricitabine (FTC)',
        severity: 'major',
        mechanism: 'Identical cytosine analogue target & resistance mutation (M184V) — redundant duplication.',
        management: 'Never combine 3TC and FTC together.',
      },
      {
        interactingDrug: 'Co-trimoxazole (Trimethoprim)',
        severity: 'minor',
        mechanism: 'Reduces renal OCT2 tubular clearance of lamivudine (~40% higher exposure).',
        management: 'Usually well tolerated unless severe CKD.',
      },
    ],
    contraindications: [
      'Hypersensitivity to lamivudine; avoid combining with Emtricitabine',
    ],
    antidoteOrMonitoring:
      'Adjust dose if CrCl < 50 mL/min; check HBsAg before starting or discontinuing.',
    examPearl:
      'Lamivudine (3TC) and Emtricitabine (FTC) are clinically interchangeable cytosine NRTIs active against HIV and HBV with minimal toxicity — NEVER prescribe both together!',
    highYieldTags: ['Well-tolerated NRTI', 'HIV + HBV', 'Never pair with FTC'],
  },
  {
    id: 'emtricitabine',
    genericName: 'Emtricitabine (FTC)',
    brandExamples: ['Emtriva', 'Truvada (with TDF)'],
    class: 'Antiretroviral — NRTI',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Fluorinated long-acting cytosine NRTI for HIV ART and PrEP; very well tolerated, watch skin hyperpigmentation and HBV withdrawal flare.',
    moaPD:
      'Fluorinated cytidine analogue phosphorylated intracellularly to FTC-triphosphate → competes with dCTP for HIV reverse transcriptase (and HBV polymerase) → viral DNA chain termination.',
    pk: {
      absorption: 'High oral bioavailability (~93%), unaffected by food.',
      distribution: 'Wide tissue distribution; <4% plasma protein bound.',
      metabolism: 'Minimal hepatic metabolism.',
      elimination: 'Predominantly renal excretion (~86% unchanged — adjust in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Plasma ~10 h; intracellular triphosphate ~39 hours (once daily)',
    },
    indications: [
      'First-line HIV-1 combination ART (paired with Tenofovir)',
      'HIV Pre-Exposure Prophylaxis (PrEP)',
    ],
    adrs: {
      common: [
        'Mild headache, diarrhoea, or nausea',
        'Benign palm/sole skin hyperpigmentation (especially in darker-skinned patients)',
      ],
      redFlag: [
        'Severe acute Hepatitis B flare if discontinued abruptly in HBV-coinfected patients',
        'Rare class NRTI lactic acidosis / hepatic steatosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Lamivudine (3TC)',
        severity: 'major',
        mechanism: 'Same cytosine analogue class and resistance profile (M184V).',
        management: 'Never combine FTC with 3TC.',
      },
    ],
    contraindications: [
      'Hypersensitivity to emtricitabine; do not combine with Lamivudine',
    ],
    antidoteOrMonitoring:
      'Monitor renal function (adjust interval if CrCl < 50 mL/min) and check HBV status before stopping.',
    examPearl:
      'Emtricitabine (FTC) is a fluorinated analogue of Lamivudine (3TC) with a long intracellular half-life (~39 h) — paired with Tenofovir as the standard once-daily HIV/PrEP backbone.',
    highYieldTags: ['Once-daily HIV/PrEP', 'Palm/sole pigmentation', 'HBV withdrawal flare'],
  },
  {
    id: 'abacavir',
    genericName: 'Abacavir (ABC)',
    brandExamples: ['Ziagen', 'Triumeq'],
    class: 'Antiretroviral — NRTI',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Guanosine NRTI (renal-safe alternative to Tenofovir); MANDATORY HLA-B*5701 screen before starting — NEVER rechallenge after hypersensitivity!',
    moaPD:
      'Guanosine nucleoside analogue converted intracellularly to carbovir triphosphate, competing with dGTP for HIV reverse transcriptase → viral DNA chain termination.',
    pk: {
      absorption: 'High oral bioavailability (~83%).',
      distribution: 'Good tissue and CSF penetration.',
      metabolism: 'Hepatic alcohol dehydrogenase and UGT glucuronidation (no CYP450).',
      elimination: 'Renal excretion of inactive metabolites (no CKD dose adjustment required!).',
      cypNotes: 'No CYP450 interactions; ethanol slightly slows alcohol dehydrogenase clearance.',
      halfLife: 'Plasma ~1.5 h; intracellular carbovir-TP 12–21 hours (once daily)',
    },
    indications: [
      'HIV-1 combination ART (preferred renal-sparing NRTI backbone in CKD when HLA-B*5701 negative)',
    ],
    adrs: {
      common: [
        'Nausea, headache, and fatigue',
      ],
      redFlag: [
        'FATAL Abacavir Hypersensitivity Reaction (fever, rash, GI upset, dyspnoea, hypotension — strongly linked to HLA-B*5701! NEVER rechallenge!)',
        'Possible increased risk of myocardial infarction in high CV-risk patients',
        'Class NRTI lactic acidosis with hepatic steatosis',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Ethanol / Methadone',
        severity: 'minor',
        mechanism: 'Ethanol competes for alcohol dehydrogenase; abacavir mildly increases methadone clearance.',
        management: 'Monitor methadone withdrawal symptoms if co-prescribed.',
      },
    ],
    contraindications: [
      'HLA-B*5701 positive status (ABSOLUTE CI — mandatory test prior to prescribing!)',
      'Any prior abacavir hypersensitivity reaction (rechallenge can be rapidly fatal!) and moderate-severe hepatic impairment',
    ],
    antidoteOrMonitoring:
      'MANDATORY HLA-B*5701 genetic test before first dose! If hypersensitivity occurs, STOP permanently and record life-long allergy alert.',
    examPearl:
      'Memorize the three HLA pharmacogenetic superstars: HLA-B*1502 = Carbamazepine/Phenytoin (SJS); HLA-B*5801 = Allopurinol (SJS); HLA-B*5701 = ABACAVIR (fatal hypersensitivity — NEVER rechallenge)!',
    highYieldTags: ['HLA-B*5701 screen', 'Never rechallenge!', 'Renal-sparing NRTI'],
  },
  {
    id: 'stavudine',
    genericName: 'Stavudine (d4T)',
    brandExamples: ['Zerit'],
    class: 'Antiretroviral — NRTI',
    systems: ['HNL', 'Antimicrobials'],
    block: 'HNL',
    isPrototype: false,
    summary:
      'Older thymidine NRTI phased out due to severe mitochondrial toxicity (peripheral neuropathy, pancreatitis, lipoatrophy, lactic acidosis); never pair with Zidovudine.',
    moaPD:
      'Thymidine nucleoside analogue phosphorylated intracellularly to active d4T-triphosphate → competes with dTTP for HIV reverse transcriptase → viral DNA chain termination.',
    pk: {
      absorption: 'Well absorbed orally (~86%).',
      distribution: 'Good tissue and CSF penetration.',
      metabolism: 'Intracellular phosphorylation.',
      elimination: 'Renal excretion (~40% unchanged; adjust in CKD).',
      cypNotes: 'No CYP450 interactions.',
      halfLife: 'Plasma ~1.5 h; intracellular ~3.5 hours',
    },
    indications: [
      'HIV-1 treatment (historical NRTI — largely replaced by Tenofovir/Abacavir due to toxicity)',
    ],
    adrs: {
      common: [
        'Headache and GI upset',
      ],
      redFlag: [
        'Severe mitochondrial DNA polymerase-γ toxicity: painful distal sensory PERIPHERAL NEUROPATHY, LIPOATROPHY, acute PANCREATITIS, and fatal LACTIC ACIDOSIS with hepatic steatosis!',
      ],
    },
    ddis: [
      {
        interactingDrug: 'Zidovudine (AZT)',
        severity: 'major',
        mechanism: 'Mutual antagonism at thymidine kinase phosphorylation — reduces antiretroviral efficacy!',
        management: 'CONTRAINDICATED together.',
      },
      {
        interactingDrug: 'Didanosine (ddI)',
        severity: 'major',
        mechanism: 'Synergistic fatal lactic acidosis, pancreatitis, and severe peripheral neuropathy (especially in pregnancy).',
        management: 'CONTRAINDICATED together.',
      },
    ],
    contraindications: [
      'Concurrent Zidovudine or Didanosine',
      'Pre-existing severe peripheral neuropathy or pancreatitis',
    ],
    antidoteOrMonitoring:
      'Monitor for distal numbness/burning pain, abdominal pain/lipase, and serum lactate; switch to safer NRTIs (TDF/ABC).',
    examPearl:
      'Stavudine (d4T) carries the highest mitochondrial toxicity among NRTIs (neuropathy, lipoatrophy, pancreatitis, lactic acidosis) and must NEVER be combined with Zidovudine (competing thymidine analogues)!',
    highYieldTags: ['Highest mitochondrial toxicity', 'Peripheral neuropathy', 'Never pair with AZT'],
  },
];
