import type { StudyCard } from '../../types/medchamp';

export const RESPI_SEEDS: StudyCard[] = [
  {
    "id": "seed_mtf_copd",
    "format": "MTF",
    "module": "RESPI",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-respi-lec-1-copd-obstructive-airway-disease",
    "lectureTitle": "LEC 1: COPD & Obstructive Airway Disease",
    "sourceTag": "Tutorial 2023",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "COPD Pathology Matching",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding chronic obstructive airway diseases and their major pathologic changes:",
    "statements": [
      {
        "id": "seed_mtf_copd-a",
        "label": "A",
        "text": "Asthma is characterized by eosinophilic infiltration of the bronchial wall.",
        "isTrue": true,
        "rationale": "Th2-mediated eosinophils, Curschmann spirals, and Charcot-Leyden crystals are hallmarks."
      },
      {
        "id": "seed_mtf_copd-b",
        "label": "B",
        "text": "Chronic bronchitis is defined by permanent bronchial wall dilation.",
        "isTrue": false,
        "trapWord": "permanent bronchial wall dilation",
        "rationale": "Permanent dilation describes bronchiectasis; chronic bronchitis shows mucous gland hypertrophy (Reid index >0.4)."
      },
      {
        "id": "seed_mtf_copd-c",
        "label": "C",
        "text": "Emphysema involves permanent distal airspace enlargement with alveolar wall destruction.",
        "isTrue": true,
        "rationale": "Protease–antiprotease imbalance destroys elastin without obvious fibrosis."
      },
      {
        "id": "seed_mtf_copd-d",
        "label": "D",
        "text": "Cyanosis (\"blue bloater\") is a classic clinical manifestation of chronic bronchitis.",
        "isTrue": true,
        "rationale": "V/Q mismatch, mucus plugging, and CO2 retention cause early cyanosis and cor pulmonale."
      },
      {
        "id": "seed_mtf_copd-e",
        "label": "E",
        "text": "Right-sided heart failure (cor pulmonale) is a complication of chronic bronchitis.",
        "isTrue": true,
        "rationale": "Chronic hypoxic pulmonary vasoconstriction induces pulmonary hypertension and RV failure."
      }
    ]
  },
  {
    "id": "seed_mtf_rifampicin",
    "format": "MTF",
    "module": "RESPI",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-respi-lec-4-anti-tuberculosis-agents",
    "lectureTitle": "LEC 4: Anti-Tuberculosis Agents",
    "sourceTag": "Quiz SGS PHM 2023",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Rifampicin Mechanism & Interactions",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "stem": "Regarding rifampicin in tuberculosis management:",
    "statements": [
      {
        "id": "seed_mtf_rifampicin-a",
        "label": "A",
        "text": "It inhibits bacterial DNA-dependent RNA polymerase.",
        "isTrue": true,
        "rationale": "Blocks the β-subunit of prokaryotic RNA polymerase, halting transcription."
      },
      {
        "id": "seed_mtf_rifampicin-b",
        "label": "B",
        "text": "It reduces the anticoagulant effect of warfarin via CYP450 induction.",
        "isTrue": true,
        "rationale": "Potent CYP inducer speeds warfarin, OCP, and protease-inhibitor clearance."
      },
      {
        "id": "seed_mtf_rifampicin-c",
        "label": "C",
        "text": "It is replaced by rifabutin in HIV patients on protease inhibitors.",
        "isTrue": true,
        "rationale": "Rifabutin causes far less CYP3A4 induction and drug–drug interaction."
      },
      {
        "id": "seed_mtf_rifampicin-d",
        "label": "D",
        "text": "It is useful ONLY in the continuation phase of TB treatment.",
        "isTrue": false,
        "trapWord": "ONLY in the continuation",
        "rationale": "Used in BOTH the 2-month intensive (RIPE) and 4-month continuation (RI) phases."
      },
      {
        "id": "seed_mtf_rifampicin-e",
        "label": "E",
        "text": "It harmlessly stains urine, tears, and contact lenses red-orange.",
        "isTrue": true,
        "rationale": "Important patient counselling point so patients do not mistake it for haematuria."
      }
    ]
  },
  {
    "id": "seed_ospe_ctpa_pe",
    "format": "OSPE",
    "module": "RESPI",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-respi-ospe-ctpa-pulmonary-embolism",
    "lectureTitle": "OSPE: CTPA & Pulmonary Embolism",
    "sourceTag": "Sem 2 PAT OSPE",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "OSPE Radiology — CTPA Filling Defect",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "diagramType": "ctpa_pe",
    "mediaKind": "radiology",
    "stationCaption": "Radiology Station: Axial CT Pulmonary Angiogram (CTPA)",
    "totalMarks": 10,
    "stationPrompt": "35-year-old immobilized pregnant patient with sudden pleuritic chest pain, tachypnoea, SpO2 88%, and unilateral calf swelling.",
    "timeLimitSec": 180,
    "pins": [
      {
        "id": "A",
        "x": 50,
        "y": 42,
        "structure": "Saddle filling defect in pulmonary artery bifurcation"
      },
      {
        "id": "B",
        "x": 33,
        "y": 50,
        "structure": "Right main pulmonary artery"
      },
      {
        "id": "C",
        "x": 67,
        "y": 50,
        "structure": "Left main pulmonary artery"
      }
    ],
    "labPanelTitle": "Radiology Station: Axial CT Pulmonary Angiogram (CTPA)",
    "labRows": [],
    "subQuestions": [
      {
        "id": "seed_ospe_ctpa_pe-q1",
        "label": "Q1",
        "prompt": "State the radiological abnormality at A and most likely diagnosis.",
        "expectedAnswer": "Large low-attenuation filling defect bridging the bifurcation (\"saddle embolus\") → Massive acute pulmonary thromboembolism (PE).",
        "keywords": [
          "filling defect",
          "saddle",
          "pulmonary",
          "embolism"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_ctpa_pe-q2",
        "label": "Q2",
        "prompt": "State the 3 components of Virchow’s triad predisposing to DVT/PE.",
        "expectedAnswer": "1. Endothelial injury  2. Stasis / abnormal blood flow  3. Hypercoagulability.",
        "keywords": [
          "endothelial",
          "stasis",
          "hypercoag"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_ctpa_pe-q3",
        "label": "Q3",
        "prompt": "State 2 acute haemodynamic or respiratory consequences.",
        "expectedAnswer": "Increased dead-space ventilation & V/Q mismatch (hypoxaemia); acute pulmonary hypertension → right ventricular strain/failure (cor pulmonale), decreased LV preload, obstructive shock, or pulmonary infarction.",
        "keywords": [
          "v/q",
          "hypox",
          "pulmonary hypertension",
          "right ventricular",
          "shock",
          "infarct"
        ],
        "marks": 4
      }
    ],
    "stationAnswer": "Q1: Large low-attenuation filling defect bridging the bifurcation (\"saddle embolus\") → Massive acute pulmonary thromboembolism (PE). | Q2: 1. Endothelial injury  2. Stasis / abnormal blood flow  3. Hypercoagulability. | Q3: Increased dead-space ventilation & V/Q mismatch (hypoxaemia); acute pulmonary hypertension → right ventricular strain/failure (cor pulmonale), decreased LV preload, obstructive shock, or pulmonary infarction."
  },
  {
    "id": "seed_clash_tb_ripe",
    "format": "CLASH",
    "module": "RESPI",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-respi-lec-4-anti-tuberculosis-agents",
    "lectureTitle": "LEC 4: Anti-Tuberculosis Agents",
    "sourceTag": "PHM Clash Deck",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "TB Drugs (RIPE) — Confusable Toxicities",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "First-Line Anti-TB Regimen (RIPE)",
    "columns": [
      "Target / MOA",
      "Hallmark Toxicity",
      "Key Pearl"
    ],
    "rows": [
      {
        "entity": "Rifampicin (R)",
        "columns": {
          "Target / MOA": "DNA-dependent RNA polymerase",
          "Hallmark Toxicity": "Orange-red secretions, hepatitis",
          "Key Pearl": "Potent CYP450 inducer (replace with rifabutin in HIV)"
        },
        "confusableNote": "Used in BOTH intensive and continuation phases."
      },
      {
        "entity": "Isoniazid (H)",
        "columns": {
          "Target / MOA": "Mycolic acid synthesis",
          "Hallmark Toxicity": "Peripheral neuropathy, hepatitis, SLE-like",
          "Key Pearl": "Always co-prescribe Pyridoxine (Vitamin B6)"
        },
        "confusableNote": "Slow acetylators have higher toxicity risk."
      },
      {
        "entity": "Pyrazinamide (Z)",
        "columns": {
          "Target / MOA": "Fatty acid synthase I (acidic pH)",
          "Hallmark Toxicity": "Hyperuricaemia (gout), hepatotoxicity",
          "Key Pearl": "Kills dormant bacilli in acidic macrophage phagolysosomes"
        },
        "confusableNote": "Used in intensive phase only (first 2 months)."
      },
      {
        "entity": "Ethambutol (E)",
        "columns": {
          "Target / MOA": "Arabinosyltransferase (arabinogalactan)",
          "Hallmark Toxicity": "Optic neuritis (red-green colour blindness)",
          "Key Pearl": "E = Eyes! Check visual acuity before & during therapy"
        },
        "confusableNote": "Bacteriostatic; renally cleared."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_tb_ripe-c1",
        "prompt": "Red-green colour blindness and decreased visual acuity.",
        "correctEntity": "Ethambutol (E)",
        "explanation": "Ethambutol causes retrobulbar optic neuritis."
      },
      {
        "id": "seed_clash_tb_ripe-c2",
        "prompt": "Prevents peripheral neuropathy by supplementing Vitamin B6.",
        "correctEntity": "Isoniazid (H)",
        "explanation": "INH depletes pyridoxal phosphate."
      },
      {
        "id": "seed_clash_tb_ripe-c3",
        "prompt": "Precipitates acute gout attacks in the intensive 2-month phase.",
        "correctEntity": "Pyrazinamide (Z)",
        "explanation": "Competes with uric acid for renal tubular secretion."
      },
      {
        "id": "seed_clash_tb_ripe-c4",
        "prompt": "Inhibits RNA polymerase and reduces warfarin INR via CYP450.",
        "correctEntity": "Rifampicin (R)",
        "explanation": "Strongest enzyme inducer in the RIPE regimen."
      }
    ],
    "summaryTip": "Used in BOTH intensive and continuation phases."
  },
  {
    "id": "seed_clash_copd",
    "format": "CLASH",
    "module": "RESPI",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-respi-lec-1-copd-obstructive-airway-disease",
    "lectureTitle": "LEC 1: COPD & Obstructive Airway Disease",
    "sourceTag": "PAT Clash Deck",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Obstructive Airway Diseases Clash",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "Asthma vs Chronic Bronchitis vs Emphysema vs Bronchiectasis",
    "columns": [
      "Hallmark Lesion",
      "Key Cell / Feature",
      "Clinical Archetype"
    ],
    "rows": [
      {
        "entity": "Asthma",
        "columns": {
          "Hallmark Lesion": "Reversible bronchoconstriction + smooth muscle hypertrophy",
          "Key Cell / Feature": "Eosinophils, Curschmann spirals, Charcot-Leyden",
          "Clinical Archetype": "Episodic wheeze, nocturnal cough, triggers"
        },
        "confusableNote": "Only one that is classically fully reversible on spirometry."
      },
      {
        "entity": "Chronic Bronchitis",
        "columns": {
          "Hallmark Lesion": "Submucosal mucous gland hypertrophy (Reid >0.4)",
          "Key Cell / Feature": "Productive cough ≥3 mo for ≥2 consecutive yrs",
          "Clinical Archetype": "\"Blue bloater\" (cyanosis, oedema, cor pulmonale)"
        },
        "confusableNote": "Permanent dilation is NOT chronic bronchitis (that is bronchiectasis)."
      },
      {
        "entity": "Emphysema",
        "columns": {
          "Hallmark Lesion": "Permanent distal airspace enlargement + wall destruction",
          "Key Cell / Feature": "Centriacinar (smoking) vs Panacinar (α1-AT def.)",
          "Clinical Archetype": "\"Pink puffer\" (barrel chest, pursed-lip breathing)"
        },
        "confusableNote": "Reduced DLCO due to lost alveolar-capillary surface area."
      },
      {
        "entity": "Bronchiectasis",
        "columns": {
          "Hallmark Lesion": "Permanent abnormal bronchial dilation",
          "Key Cell / Feature": "Necrotizing infection + CF / Kartagener",
          "Clinical Archetype": "Copious foul purulent sputum, clubbing"
        },
        "confusableNote": "High-res CT shows \"signet ring\" sign."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_copd-c1",
        "prompt": "Reid index > 0.4 with early cyanosis and cor pulmonale.",
        "correctEntity": "Chronic Bronchitis",
        "explanation": "Mucous gland hyperplasia defines chronic bronchitis."
      },
      {
        "id": "seed_clash_copd-c2",
        "prompt": "Permanent dilation of bronchi with foul purulent sputum and signet-ring CT.",
        "correctEntity": "Bronchiectasis",
        "explanation": "Destruction of bronchial elastic/muscular wall."
      },
      {
        "id": "seed_clash_copd-c3",
        "prompt": "Eosinophilic infiltrate with Curschmann spirals and reversible airflow.",
        "correctEntity": "Asthma",
        "explanation": "Type I hypersensitivity chronic airway inflammation."
      },
      {
        "id": "seed_clash_copd-c4",
        "prompt": "Distal airspace enlargement with decreased DLCO and α1-antitrypsin deficiency.",
        "correctEntity": "Emphysema",
        "explanation": "Loss of alveolar septa causes gas trapping & barrel chest."
      }
    ],
    "summaryTip": "Only one that is classically fully reversible on spirometry."
  },
  {
    "id": "seed_mtf_respi_fungal",
    "format": "MTF",
    "module": "RESPI",
    "discipline": "MMP",
    "semester": 2,
    "lectureId": "lec-respi-fungal-viral-parasitic-lung-infections",
    "lectureTitle": "Fungal, Viral & Parasitic Lung Infections",
    "sourceTag": "RESPI Guide MMP",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Opportunistic, Fungal & Parasitic Lung Infections",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "stem": "Regarding non-bacterial respiratory infections:",
    "statements": [
      {
        "id": "seed_mtf_respi_fungal-a",
        "label": "A",
        "text": "Pneumocystis jirovecii causes severe bilateral pneumonia in HIV patients with CD4 <200 cells/μL.",
        "isTrue": true,
        "rationale": "Treated and prevented with trimethoprim-sulfamethoxazole (TMP-SMX); silver stain shows cup/disc cysts."
      },
      {
        "id": "seed_mtf_respi_fungal-b",
        "label": "B",
        "text": "Aspergillus species can colonize a pre-existing tuberculous lung cavity to form an aspergilloma (\"fungus ball\").",
        "isTrue": true,
        "rationale": "Shows septate hyphae branching at acute (45°) angles."
      },
      {
        "id": "seed_mtf_respi_fungal-c",
        "label": "C",
        "text": "Paragonimus westermani (lung fluke) is acquired by eating raw/undercooked freshwater crabs and mimics pulmonary TB.",
        "isTrue": true,
        "rationale": "Causes chronic cough with rusty-brown sputum/haemoptysis; endemic in East/Southeast Asia."
      },
      {
        "id": "seed_mtf_respi_fungal-d",
        "label": "D",
        "text": "Respiratory syncytial virus (RSV) is the commonest cause of acute bronchiolitis in infants.",
        "isTrue": true,
        "rationale": "Causes wheezing, nasal flaring, and poor feeding in children <2 years."
      },
      {
        "id": "seed_mtf_respi_fungal-e",
        "label": "E",
        "text": "Talaromyces marneffei is primarily found in healthy athletes in arid desert climates.",
        "isTrue": false,
        "trapWord": "healthy athletes",
        "rationale": "Endemic opportunistic dimorphic fungus in Southeast Asia affecting immunocompromised/HIV patients."
      }
    ]
  },
  {
    "id": "seed_sbaq_respi_ards",
    "format": "SBAQ",
    "module": "RESPI",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-respi-lec-3-ards-restrictive-lung-disease",
    "lectureTitle": "LEC 3: ARDS & Restrictive Lung Disease",
    "sourceTag": "RESPI Guide PAT Topic 3",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Sepsis-Induced Bilateral White-Out (ARDS)",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old man admitted with Gram-negative sepsis develops acute severe dyspnoea 24 hours later. ABG shows PaO2/FiO2 ratio of 140 mmHg. Chest X-ray shows diffuse bilateral alveolar infiltrates (\"white-out\") with a normal pulmonary capillary wedge pressure (12 mmHg).",
    "question": "Which microscopic lung finding is the HALLMARK of this condition?",
    "options": [
      {
        "letter": "A",
        "text": "Diffuse alveolar damage with hyaline membranes lining alveolar ducts",
        "rationale": "Classic ARDS histology from endothelial/epithelial barrier injury and protein-rich exudate."
      },
      {
        "letter": "B",
        "text": "Eosinophilic infiltration with Curschmann spirals",
        "rationale": "Characteristic of bronchial asthma."
      },
      {
        "letter": "C",
        "text": "Non-caseating epithelioid granulomas",
        "rationale": "Classic finding in sarcoidosis."
      },
      {
        "letter": "D",
        "text": "Protein-poor transudate with haemosiderin-laden macrophages",
        "rationale": "Seen in cardiogenic pulmonary oedema (high PCWP >18 mmHg)."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "ARDS key rule: acute (<1 wk), bilateral opacities, PaO2/FiO2 ≤300, NON-cardiogenic (normal PCWP)."
  },
  {
    "id": "seed_seq_respi_oxy_curve",
    "format": "SEQ",
    "module": "RESPI",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-respi-gas-transport-spirometry",
    "lectureTitle": "Gas Transport & Spirometry",
    "sourceTag": "RESPI Guide PHY",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "SAQ — O2-Hb Curve Right Shift & Spirometry Limit",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "kind": "SAQ",
    "totalMarks": 5,
    "prompt": "List FOUR physiological factors that shift the oxyhaemoglobin dissociation curve to the RIGHT (and state the benefit), and explain why Residual Volume (RV) cannot be measured by simple spirometry (5 marks).",
    "modelAnswer": "Right-shift (\"CADET, face Right!\") factors: (1) ↑CO2, (2) ↑H+ / ↓pH (Acidosis — Bohr effect), (3) ↑2,3-BPG (high altitude/anaemia), (4) ↑Temperature (Exercise). Benefit: ↓Hb affinity for O2 (↑P50), facilitating O2 unloading to metabolically active tissues. Simple spirometry cannot measure RV (or FRC/TLC) because air remaining in the lungs after maximal expiration cannot be exhaled into the spirometer (requires helium dilution or body plethysmography).",
    "rubric": [
      {
        "id": "seed_seq_respi_oxy_curve-r1",
        "label": "Lists 4 right-shift factors (↑CO2, ↓pH/↑H+, ↑2,3-BPG, ↑Temp)",
        "keywords": [
          "co2",
          "ph",
          "bpg",
          "temp"
        ],
        "marks": 2
      },
      {
        "id": "seed_seq_respi_oxy_curve-r2",
        "label": "Benefit: lowers Hb affinity / raises P50 → easier O2 unloading to tissues",
        "keywords": [
          "affinity",
          "unloading",
          "p50"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_respi_oxy_curve-r3",
        "label": "RV cannot be exhaled even after maximal expiration (needs He dilution / plethysmography)",
        "keywords": [
          "exhale",
          "maximal",
          "helium",
          "plethysmography",
          "frc"
        ],
        "marks": 2
      }
    ]
  },
  {
    "id": "seed_fc_respi_curve",
    "format": "FLASHCARD",
    "module": "RESPI",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-respi-gas-transport-hb-curve",
    "lectureTitle": "Gas Transport & Hb Curve",
    "sourceTag": "Module Guide (RESPI)",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "Right-Shift Oxyhaemoglobin Curve Factors",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "cloze",
    "frontPrompt": "Right-Shift Oxyhaemoglobin Curve Factors",
    "clozeTemplate": "Factors shifting the oxyhaemoglobin dissociation curve RIGHT (easier O2 unloading) follow the mnemonic {{CADET}}: ↑CO2, ↑Acid (↓pH), ↑2,3-DPG, {{Exercise}}, and ↑{{Temperature}}.",
    "backExplanation": "Right shift increases P50 (decreases O2 affinity) so metabolically active tissues extract more oxygen easily.",
    "hint": "Think of exercising skeletal muscle!",
    "pearl": "Left shift: fetal Hb (HbF), CO poisoning, hypothermia, alkalosis, low 2,3-DPG."
  },
  {
    "id": "seed_fc_respi_ards",
    "format": "FLASHCARD",
    "module": "RESPI",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-respi-ards-respiratory-failure",
    "lectureTitle": "ARDS & Respiratory Failure",
    "sourceTag": "Module Guide (RESPI)",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Berlin Criteria ARDS Severity Cutoffs",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "cardStyle": "flip",
    "frontPrompt": "State the PaO2/FiO2 ratio thresholds (with PEEP ≥ 5 cmH2O) for Mild, Moderate, and Severe ARDS.",
    "backExplanation": "Mild: 200 < PaO2/FiO2 ≤ 300 mmHg\nModerate: 100 < PaO2/FiO2 ≤ 200 mmHg\nSevere: PaO2/FiO2 ≤ 100 mmHg",
    "hint": "Clean steps of 100 starting at 300.",
    "pearl": "Also requires acute onset ≤1 week, bilateral opacities, and non-cardiogenic cause."
  }
];

export default RESPI_SEEDS;
