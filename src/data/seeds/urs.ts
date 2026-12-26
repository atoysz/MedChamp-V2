import type { StudyCard } from '../../types/medchamp';

// Built-in URS seed bank imported from 12 UiTM MBBS Google Docs
// (PHY LEC 1–8, MMP/PHM UTI & Diuretics, ANA/Histo/Emb LEC 1–5, PAT/ChemPat LEC 1–8).
// Total: 300 curated questions (MTF A–E, SBAQ A–D evenly balanced, SEQ/PBQ mark-by-mark rubrics).
const URS_SEEDS: StudyCard[] = [
  {
    "id": "urs_phy_l1_2_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "General Renal Functions, Water Balance & Thirst Mechanisms (LEC 1)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the general physiological roles of the kidney and thirst regulation:",
    "statements": [
      {
        "id": "urs_phy_l1_2_mtf_1_a",
        "label": "A",
        "text": "The kidneys maintain blood osmolality close to 280–300 mOsm/kg and synthesize both calcitriol and erythropoietin.",
        "isTrue": true,
        "rationale": "Kidneys regulate ionic composition, pH (excrete H⁺, conserve HCO₃⁻), BP (renin/RAAS), waste excretion, osmolality (~300 mOsm/L), blood volume, hormones (calcitriol, erythropoietin), and blood glucose."
      },
      {
        "id": "urs_phy_l1_2_mtf_1_b",
        "label": "B",
        "text": "Like the liver, the kidneys can perform gluconeogenesis using the amino acid glutamine to help maintain blood glucose levels.",
        "isTrue": true,
        "rationale": "Renal gluconeogenesis uses glutamine to synthesize and release new glucose into the bloodstream."
      },
      {
        "id": "urs_phy_l1_2_mtf_1_c",
        "label": "C",
        "text": "Osmotic thirst is triggered by increased plasma osmolality detected by osmoreceptors in the supraoptic nucleus of the hypothalamus.",
        "isTrue": true,
        "rationale": "Elevated plasma osmolality (e.g. salty meal) stimulates hypothalamic osmoreceptors → ADH release + osmotic thirst to dilute plasma solutes."
      },
      {
        "id": "urs_phy_l1_2_mtf_1_d",
        "label": "D",
        "text": "Non-osmotic thirst is triggered by decreased blood volume or pressure detected by volume receptors in the right atrium, pulmonary veins, and vena cava.",
        "isTrue": true,
        "rationale": "Reduced stretch in atrial/pulmonary vein/vena cava volume receptors signals the paraventricular nucleus and activates ADH + RAAS."
      },
      {
        "id": "urs_phy_l1_2_mtf_1_e",
        "label": "E",
        "text": "Volume receptor activation suppresses the renin-angiotensin-aldosterone system (RAAS) to restore plasma osmolality.",
        "isTrue": false,
        "trapWord": "suppresses",
        "rationale": "Decreased stretch of volume receptors STIMULATES (not suppresses) RAAS (↑ renin → ↑ Ang II → vasoconstriction & aldosterone → Na⁺/water retention) to restore blood volume."
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Hormonal Control of Salt & Water Balance (LEC 1)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding ADH, aldosterone, ANP, and renal electrolyte handling:",
    "statements": [
      {
        "id": "urs_phy_l1_2_mtf_2_a",
        "label": "A",
        "text": "Antidiuretic hormone (ADH) is synthesized in the supraoptic and paraventricular nuclei of the hypothalamus and secreted by the posterior pituitary.",
        "isTrue": true,
        "rationale": "ADH acts on the renal collecting ducts to increase water reabsorption, thereby lowering plasma osmolality or raising blood volume."
      },
      {
        "id": "urs_phy_l1_2_mtf_2_b",
        "label": "B",
        "text": "Aldosterone is secreted by the adrenal zona glomerulosa in response to increased angiotensin II, elevated plasma K⁺, or low ECF Na⁺.",
        "isTrue": true,
        "rationale": "Additional stimuli for aldosterone secretion include physical/mental stress, haemorrhage/↓ ECF volume, reduced RBF, and standing/sitting from lying."
      },
      {
        "id": "urs_phy_l1_2_mtf_2_c",
        "label": "C",
        "text": "In the collecting duct, aldosterone promotes both Na⁺ reabsorption and K⁺ secretion by principal cells.",
        "isTrue": true,
        "rationale": "Aldosterone acts on distal tubules and collecting ducts to increase Na⁺ reabsorption (water follows) and K⁺ excretion."
      },
      {
        "id": "urs_phy_l1_2_mtf_2_d",
        "label": "D",
        "text": "Atrial natriuretic peptide (ANP) is released by atrial myocytes during volume overload and stimulates RAAS to increase Na⁺ reabsorption.",
        "isTrue": false,
        "trapWord": "stimulates RAAS\" and \"increase Na⁺ reabsorption",
        "rationale": "ANP INHIBITS RAAS (and opposes ADH), decreasing Na⁺ and water reabsorption in the collecting duct to promote salt and water excretion."
      },
      {
        "id": "urs_phy_l1_2_mtf_2_e",
        "label": "E",
        "text": "Approximately 65% of filtered sodium is reabsorbed in the proximal convoluted tubule (PCT).",
        "isTrue": true,
        "rationale": "Filtered Na⁺ is reabsorbed mainly in the PCT (65%), as well as the Loop of Henle and DCT."
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Diabetes Insipidus (LEC 1)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding diabetes insipidus (DI) and its clinical subtypes:",
    "statements": [
      {
        "id": "urs_phy_l1_2_mtf_3_a",
        "label": "A",
        "text": "Diabetes insipidus is characterized by polyuria (>3 L/24 hr) of dilute urine (<300 mOsm/kg) accompanied by polydipsia.",
        "isTrue": true,
        "rationale": "Impaired ADH secretion or action prevents urine concentration, producing large volumes (>3 L/day) of dilute urine (<300 mOsm/kg)."
      },
      {
        "id": "urs_phy_l1_2_mtf_3_b",
        "label": "B",
        "text": "Central diabetes insipidus features markedly reduced ADH levels with a normal renal collecting duct response to ADH.",
        "isTrue": true,
        "rationale": "Central DI results from ↓ ADH secretion (e.g. trauma, tumour) while renal responsiveness remains intact."
      },
      {
        "id": "urs_phy_l1_2_mtf_3_c",
        "label": "C",
        "text": "Nephrogenic diabetes insipidus features markedly reduced plasma ADH levels caused by pituitary trauma or tumour.",
        "isTrue": false,
        "trapWord": "markedly reduced plasma ADH\" and \"pituitary trauma or tumour\" — swapped with Central DI",
        "rationale": "Nephrogenic DI is caused by RENAL RESISTANCE to ADH (genetics, drugs), so ADH levels are NORMAL OR ELEVATED (↓↓ ADH from trauma/tumour defines Central DI)."
      },
      {
        "id": "urs_phy_l1_2_mtf_3_d",
        "label": "D",
        "text": "Gestational diabetes insipidus results from increased placental vasopressinase degrading circulating ADH.",
        "isTrue": true,
        "rationale": "Placental vasopressinase degrades ADH (↓ ADH, normal kidney response)."
      },
      {
        "id": "urs_phy_l1_2_mtf_3_e",
        "label": "E",
        "text": "Complications of untreated diabetes insipidus include dehydration, hypotension, and hypernatraemia.",
        "isTrue": true,
        "rationale": "Dehydration (dry mouth, hypotension, tachycardia, hypernatraemia, fever, headache) and electrolyte imbalances (lethargy, cramps, confusion) are classic complications."
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Glomerular Filtration Barrier, Starling Forces & GFR (LEC 2)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding glomerular structure, permeability, and Starling forces:",
    "statements": [
      {
        "id": "urs_phy_l1_2_mtf_4_a",
        "label": "A",
        "text": "The kidneys receive approximately 20% of cardiac output (~1,200 mL/min), and the filtration fraction (GFR / RPF) is approximately 20%.",
        "isTrue": true,
        "rationale": "~20% of cardiac output reaches the kidneys, and ~20% of renal plasma flow is filtered into Bowman's capsule."
      },
      {
        "id": "urs_phy_l1_2_mtf_4_b",
        "label": "B",
        "text": "The glomerular filtration barrier consists of glomerular capillary endothelial cells, the glomerular basement membrane (GBM), and epithelial podocytes.",
        "isTrue": true,
        "rationale": "These three layers filter water and small solutes while restricting large and negatively charged plasma proteins (cations filter more freely)."
      },
      {
        "id": "urs_phy_l1_2_mtf_4_c",
        "label": "C",
        "text": "Although albumin has a molecular diameter (~6–7 nm) smaller than glomerular membrane pores (~8 nm), it is normally excluded from filtration because of electrostatic repulsion by negatively charged wall proteoglycans.",
        "isTrue": true,
        "rationale": "Loss of negative charges in the glomerular wall/GBM during nephritis abolishes this repulsion and leads to albuminuria."
      },
      {
        "id": "urs_phy_l1_2_mtf_4_d",
        "label": "D",
        "text": "Normal GFR in a healthy adult is approximately 125 mL/min (180 L/day), of which ≥99% is reabsorbed to yield ~1 L/day of urine.",
        "isTrue": true,
        "rationale": "Reduced GFR indicates loss of filtering capacity and accumulation of metabolic waste products."
      },
      {
        "id": "urs_phy_l1_2_mtf_4_e",
        "label": "E",
        "text": "Under normal Starling forces (PGC = 55 mmHg, PBC = 15 mmHg, πGC = 30 mmHg, πBC = 0 mmHg), the net filtration pressure is 40 mmHg.",
        "isTrue": false,
        "trapWord": "40 mmHg\" — forgot to subtract πGC = 30 mmHg",
        "rationale": "Net filtration pressure = (PGC − PBC) − (πGC − πBC) = (55 − 15) − (30 − 0) = 40 − 30 = 10 mmHg (not 40 mmHg)."
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Arteriolar Control, Renal Clearance & Autoregulation (LEC 2)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding arteriolar resistance, GFR estimation, and renal autoregulation:",
    "statements": [
      {
        "id": "urs_phy_l1_2_mtf_5_a",
        "label": "A",
        "text": "Normally, the afferent arteriole is wider than the narrower efferent arteriole, maintaining a high glomerular capillary hydrostatic pressure (~55 mmHg) and lowering peritubular capillary pressure.",
        "isTrue": true,
        "rationale": "The \"wide tap in, narrow outlet out\" arrangement builds high glomerular capillary pressure (~55 mmHg) for filtration while dropping downstream peritubular pressure."
      },
      {
        "id": "urs_phy_l1_2_mtf_5_b",
        "label": "B",
        "text": "Severe constriction of the efferent arteriole increases glomerular capillary oncotic pressure (πGC) more than PGC, resulting in a decrease in GFR.",
        "isTrue": true,
        "rationale": "Mild-to-moderate efferent constriction raises PGC and GFR, whereas severe efferent constriction drops RBF markedly so ↑↑ πGC outweighs ↑ PGC → ↓ GFR."
      },
      {
        "id": "urs_phy_l1_2_mtf_5_c",
        "label": "C",
        "text": "For an ideal filtration marker that is freely filtered, neither reabsorbed nor secreted, GFR equals its renal plasma clearance: (Ux × Vu) / Px.",
        "isTrue": true,
        "rationale": "Since amount filtered (Px × GFR) = amount excreted (Ux × Vu), GFR = (Ux × Vu) / Px = Cx."
      },
      {
        "id": "urs_phy_l1_2_mtf_5_d",
        "label": "D",
        "text": "Serum creatinine concentration is directly proportional to GFR, so an elevated plasma creatinine indicates an increased GFR.",
        "isTrue": false,
        "trapWord": "directly proportional\" and \"increased GFR",
        "rationale": "GFR is INVERSELY proportional to plasma creatinine (Pcr); therefore, ↑ Pcr indicates ↓ GFR."
      },
      {
        "id": "urs_phy_l1_2_mtf_5_e",
        "label": "E",
        "text": "In tubuloglomerular feedback, increased NaCl delivery to the macula densa triggers afferent arteriolar constriction and decreases renin/local angiotensin II release to restore GFR toward normal.",
        "isTrue": true,
        "rationale": "High GFR → ↑ NaCl at macula densa → paracrine afferent constriction + ↓ renin → ↓ local Ang II → efferent vasodilation > afferent → ↓ GFR."
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Endocrine & Metabolic Functions of the Kidney",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with advanced chronic kidney disease develops normocytic anaemia, hypocalcaemia with secondary bone disease, and impaired fasting glucose maintenance during prolonged fasting. His physician explains that beyond excreting wastes and regulating fluid/electrolytes, healthy kidneys perform critical endocrine and metabolic functions.",
    "question": "Which of the following combinations represents The MOST accurate pair of hormones produced by the kidney alongside its gluconeogenic substrate?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Erythropoietin and calcitriol; glutamine",
        "rationale": "Healthy kidneys produce two key hormones—calcitriol (active vitamin D for calcium homeostasis) and erythropoietin (stimulates erythropoiesis)—and perform gluconeogenesis from the amino acid glutamine (like the liver)."
      },
      {
        "letter": "B",
        "text": "Aldosterone and ADH; alanine",
        "rationale": "Aldosterone is secreted by the adrenal cortex and ADH by the posterior pituitary."
      },
      {
        "letter": "C",
        "text": "ANP and renin; palmitate",
        "rationale": "ANP is secreted by atrial myocytes, and renin is an enzyme (not one of the two listed renal hormones alongside calcitriol/EPO)."
      },
      {
        "letter": "D",
        "text": "Insulin and parathyroid hormone; glycogen",
        "rationale": "Insulin is pancreatic and PTH is parathyroid."
      }
    ],
    "clinicalPearl": "Beyond fluid/electrolyte/pH/BP control, the kidney produces calcitriol + erythropoietin and performs gluconeogenesis using glutamine."
  },
  {
    "id": "urs_phy_l1_2_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Osmotic Thirst & Osmoreceptors",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A healthy 22-year-old student eats a large bag of very salty snacks without drinking water, causing his plasma osmolality to rise from 290 mOsm/kg to 308 mOsm/kg while his blood volume remains normal. Specialized sensory neurons in his hypothalamus detect this osmotic shift and trigger both an intense urge to drink water and renal water conservation.",
    "question": "Which of the following receptors and hypothalamic nuclei is The MOST direct sensor initiating this osmotic thirst response?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Baroreceptors in the carotid sinus inhibiting ADH release",
        "rationale": "High osmolality STIMULATES (not inhibits) ADH release."
      },
      {
        "letter": "B",
        "text": "Osmoreceptors in the supraoptic nucleus of the hypothalamus stimulating ADH release and thirst",
        "rationale": "Elevated plasma osmolality (e.g. salty food) activates osmoreceptors in the supraoptic nucleus of the hypothalamus → stimulates ADH secretion (posterior pituitary → collecting duct water reabsorption) and osmotic thirst → adds water to dilute plasma solutes back to ~280–300 mOsm/kg."
      },
      {
        "letter": "C",
        "text": "Macula densa cells in the distal tubule releasing atrial natriuretic peptide",
        "rationale": "Macula densa cells regulate tubuloglomerular feedback and renin release, not ANP."
      },
      {
        "letter": "D",
        "text": "Stretch receptors in the right atrium signalling the adrenal cortex",
        "rationale": "Right atrial stretch receptors are volume receptors detecting blood volume/BP changes, not primary plasma osmolality shifts."
      }
    ],
    "clinicalPearl": "Osmotic thirst (↑ plasma osmolality after salty food) = hypothalamic supraoptic osmoreceptors → ↑ ADH + thirst → adds water to dilute solutes."
  },
  {
    "id": "urs_phy_l1_2_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Non-Osmotic Thirst & Volume Receptors",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old motorcyclist suffers acute haemorrhage from a femoral fracture, losing 1.2 L of blood and developing hypotension while his plasma osmolality remains unchanged at 290 mOsm/kg. Despite normal osmolality, he experiences intense thirst and marked renal conservation of sodium and water.",
    "question": "Which of the following sensory pathways is The MOST direct driver of this non-osmotic thirst and volume-restoration response?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of renin secretion by sympathetic activation",
        "rationale": "Volume depletion stimulates (not inhibits) renin secretion."
      },
      {
        "letter": "B",
        "text": "Increased stretch of atrial myocytes releasing ANP to inhibit RAAS",
        "rationale": "Atrial stretch and ANP occur during volume OVERLOAD, not haemorrhage."
      },
      {
        "letter": "C",
        "text": "Decreased stretch of volume receptors in the right atrium, pulmonary veins, and vena cava activating ADH and RAAS",
        "rationale": "Haemorrhage (↓ blood volume/BP) reduces stretch of volume receptors in the right atrium, pulmonary veins, and vena cava (signalling the paraventricular nucleus) → stimulates ADH release, non-osmotic thirst, and RAAS (↑ renin → ↑ Ang II vasoconstriction + aldosterone Na⁺/water retention), while inhibiting parasympathetic output (↓ RBF, GFR, urine output) to restore volume without major osmolality change."
      },
      {
        "letter": "D",
        "text": "Direct stimulation of renal collecting ducts by low plasma osmolality",
        "rationale": "Plasma osmolality is normal here; non-osmotic thirst is volume-driven."
      }
    ],
    "clinicalPearl": "Non-osmotic thirst (haemorrhage/↓ BV) = ↓ atrial/vena cava volume receptor stretch → ↑ ADH + RAAS (Ang II + aldosterone) → restores volume without major osmolality change."
  },
  {
    "id": "urs_phy_l1_2_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Aldosterone Regulation & Action",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old patient experiences orthostatic volume depletion, reduced renal blood flow, low ECF sodium, and elevated serum potassium. In response, the zona glomerulosa of the adrenal cortex increases secretion of a steroid hormone that acts on the distal tubules and collecting ducts to restore blood volume and normalize potassium levels.",
    "question": "Which of the following renal tubular effects is The MOST accurate action of this hormone?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Decreases Na⁺ reabsorption in the PCT and retains K⁺ in the collecting duct",
        "rationale": "Aldosterone acts on the DCT and collecting duct to INCREASE Na⁺ reabsorption and EXCRETE K⁺."
      },
      {
        "letter": "B",
        "text": "Increases water permeability in the collecting duct without affecting Na⁺ or K⁺",
        "rationale": "Pure water reabsorption in the collecting duct describes ADH, not aldosterone."
      },
      {
        "letter": "C",
        "text": "Inhibits renin release and promotes natriuresis",
        "rationale": "Inhibiting renin and promoting natriuresis is the action of ANP."
      },
      {
        "letter": "D",
        "text": "Increases Na⁺ reabsorption (with water following) and promotes K⁺ secretion by principal cells",
        "rationale": "Aldosterone (adrenal zona glomerulosa; stimulated by ↑ Ang II, ↑ K⁺, ↓ Na⁺, stress, haemorrhage, ↓ RBF, standing) acts on DCT and collecting duct principal cells to increase Na⁺ reabsorption (water follows → ↑ BV) and increase K⁺ secretion/excretion."
      }
    ],
    "clinicalPearl": "Aldosterone (zona glomerulosa) = ↑ Na⁺ reabsorption + ↑ K⁺ secretion (collecting duct principal cells) → ↑ blood volume; triggered by ↑ Ang II, ↑ K⁺, ↓ Na⁺, stress, and haemorrhage."
  },
  {
    "id": "urs_phy_l1_2_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Atrial Natriuretic Peptide / ANP",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man receives excessive rapid intravenous saline infusion, acutely expanding his intravascular blood volume and distending his cardiac atria. Myocardial stretch receptors in the atria respond by secreting a peptide hormone targeting both the kidneys and the adrenal cortex to offload the excess sodium and water load.",
    "question": "Which of the following physiological effects is The MOST accurate action of this hormone?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inhibits RAAS and decreases collecting duct Na⁺ and water reabsorption to increase salt and water excretion",
        "rationale": "Atrial natriuretic peptide (ANP/ANF), secreted by atrial myocytes upon atrial stretch (↑ BV), acts as a volume reducer opposing RAAS and ADH by inhibiting RAAS and decreasing Na⁺ and water reabsorption in the collecting duct (↑ natriuresis and diuresis)."
      },
      {
        "letter": "B",
        "text": "Stimulates hypothalamic osmoreceptors to boost ADH release",
        "rationale": "ANP opposes ADH rather than stimulating it."
      },
      {
        "letter": "C",
        "text": "Constricts the afferent arteriole to halt glomerular filtration",
        "rationale": "ANP promotes excretion of excess fluid/sodium rather than shutting down GFR via afferent constriction."
      },
      {
        "letter": "D",
        "text": "Increases collecting duct Na⁺ reabsorption and stimulates aldosterone",
        "rationale": "Increasing Na⁺ reabsorption and aldosterone would worsen volume overload."
      }
    ],
    "clinicalPearl": "ANP (atrial myocytes, triggered by ↑ atrial stretch) opposes RAAS and ADH by inhibiting RAAS and reducing collecting duct Na⁺ & water reabsorption."
  },
  {
    "id": "urs_phy_l1_2_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Gestational Diabetes Insipidus",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old woman at 34 weeks of gestation presents with severe polydipsia and passage of 5.5 L/day of dilute urine (urine osmolality 160 mOsm/kg). Laboratory testing shows low circulating ADH levels, while her renal collecting ducts respond normally to exogenous vasopressin analogue.",
    "question": "Which of the following mechanisms is The MOST likely cause of her diabetes insipidus?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Excessive voluntary water drinking suppressing hypothalamic osmoreceptors",
        "rationale": "Excessive water intake due to hypothalamic thirst-centre dysfunction defines Dipsogenic DI."
      },
      {
        "letter": "B",
        "text": "Increased placental enzyme (vasopressinase) degrading circulating ADH",
        "rationale": "Gestational diabetes insipidus occurs during pregnancy due to increased placental vasopressinase enzyme degrading maternal ADH (resulting in ↓ ADH with normal renal response)."
      },
      {
        "letter": "C",
        "text": "Pituitary stalk transection from head trauma",
        "rationale": "Pituitary trauma/tumour causes Central DI, whereas pregnancy specifically points to gestational DI."
      },
      {
        "letter": "D",
        "text": "Genetic mutation causing renal collecting duct resistance to ADH",
        "rationale": "Renal collecting duct resistance defines Nephrogenic DI (where ADH is normal/↑ and kidney response is impaired)."
      }
    ],
    "clinicalPearl": "Four DI types: Central (↓↓ ADH, normal kidney), Nephrogenic (normal/↑ ADH, impaired kidney), Dipsogenic (excess water intake, ↓ ADH), Gestational (↑ placental vasopressinase degrading ADH)."
  },
  {
    "id": "urs_phy_l1_2_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 1 — Nephrogenic Diabetes Insipidus",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old man started on a new medication develops severe polyuria (6 L/24 hr), dilute urine (<200 mOsm/kg), dry mouth, hypernatraemia, and mild hypotension. Plasma ADH concentration is elevated, yet his kidneys fail to concentrate urine even after water deprivation.",
    "question": "Which of the following subtypes of diabetes insipidus is The MOST accurate diagnosis?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Central diabetes insipidus",
        "rationale": "Central DI shows markedly DECREASED (↓↓) ADH levels with a normal renal response."
      },
      {
        "letter": "B",
        "text": "Dipsogenic diabetes insipidus",
        "rationale": "Dipsogenic DI shows decreased ADH due to excessive water intake, not hypernatraemic dehydration with elevated ADH."
      },
      {
        "letter": "C",
        "text": "Nephrogenic diabetes insipidus",
        "rationale": "Nephrogenic DI is caused by renal resistance to ADH (genetic or drug-induced), yielding normal or elevated plasma ADH levels alongside an impaired renal collecting duct response (polyuria >3 L/day, urine <300 mOsm/kg, hypernatraemia/dehydration)."
      },
      {
        "letter": "D",
        "text": "Gestational diabetes insipidus",
        "rationale": "Gestational DI occurs in pregnancy via placental vasopressinase (↓ ADH)."
      }
    ],
    "clinicalPearl": "Polyuria (>3 L/day) + dilute urine (<300 mOsm/kg) + normal/↑ ADH + impaired renal response = Nephrogenic DI."
  },
  {
    "id": "urs_phy_l1_2_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Albuminuria & Glomerular Charge Barrier",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 10-year-old boy with acute glomerulonephritis develops heavy albuminuria (proteinuria). Because circulating albumin has a molecular diameter of ~6–7 nm—smaller than the ~8 nm pore size of the glomerular filtration membrane—a medical student asks why albumin is normally prevented from entering Bowman's capsule yet leaks freely in nephritis.",
    "question": "Which of the following explanations is The MOST accurate?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Glomerular capillary hydrostatic pressure drops to zero during nephritis",
        "rationale": "Dropping PGC to zero would halt filtration altogether rather than causing selective albuminuria."
      },
      {
        "letter": "B",
        "text": "Podocytes actively secrete albumin into Bowman's space during inflammation",
        "rationale": "Podocytes form part of the filtration barrier rather than secreting albumin."
      },
      {
        "letter": "C",
        "text": "Albumin is actively reabsorbed by the afferent arteriole before reaching the glomerulus",
        "rationale": "Arterioles do not reabsorb plasma proteins prior to filtration."
      },
      {
        "letter": "D",
        "text": "Loss of negative charges (proteoglycans) in the glomerular capillary wall/GBM eliminates electrostatic repulsion of negatively charged albumin",
        "rationale": "Although albumin's size (~6–7 nm) is smaller than glomerular pores (~8 nm), circulating albumin is negatively charged and is normally repelled electrostatically by negatively charged proteoglycans in the glomerular wall/GBM; nephritis causes loss of these negative charges → albuminuria."
      }
    ],
    "clinicalPearl": "Albumin (~6–7 nm) is smaller than glomerular pores (~8 nm) but is blocked by negative-charge repulsion from wall proteoglycans; loss of negative charge in nephritis → albuminuria."
  },
  {
    "id": "urs_phy_l1_2_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Starling Forces & Ureteral Obstruction",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man develops acute unilateral ureteral obstruction from an impacted kidney stone, causing hydrostatic pressure in Bowman's capsule (PBC) to rise from its normal 15 mmHg up to 22 mmHg while PGC remains 55 mmHg, πGC remains 30 mmHg, and πBC remains 0 mmHg. Using the Starling equation for glomerular filtration, what is The MOST accurate new net filtration pressure (NFP) in the affected kidney?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "3 mmHg",
        "rationale": "NFP = (PGC − PBC) − (πGC − πBC) = (55 − 22) − (30 − 0) = 33 − 30 = 3 mmHg; increased PBC (e.g. ureteral obstruction) directly opposes filtration and reduces GFR."
      },
      {
        "letter": "B",
        "text": "33 mmHg",
        "rationale": "33 mmHg equals (PGC − PBC) alone, forgetting to subtract glomerular capillary oncotic pressure (πGC = 30 mmHg)."
      },
      {
        "letter": "C",
        "text": "10 mmHg",
        "rationale": "10 mmHg is the NORMAL net filtration pressure: (55 − 15) − (30 − 0) = 10 mmHg."
      },
      {
        "letter": "D",
        "text": "25 mmHg",
        "rationale": "25 mmHg ignores the hydrostatic pressure in Bowman's capsule (PBC)."
      }
    ],
    "clinicalPearl": "Normal Starling NFP = (PGC 55 − PBC 15) − (πGC 30 − πBC 0) = 10 mmHg; ↑ PBC (ureteral stone) or ↑ πGC (haemoconcentration) directly ↓ GFR."
  },
  {
    "id": "urs_phy_l1_2_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Filtration Fraction & Normal GFR",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In a healthy adult of average body size, renal plasma flow (RPF) is measured at 625 mL/min and glomerular filtration rate (GFR) is 125 mL/min (180 L/day), with approximately 1 L of urine excreted per day.",
    "question": "Which of the following values represents The MOST accurate filtration fraction and percentage of glomerular filtrate reabsorbed?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Filtration fraction 5%; 50% of filtrate reabsorbed",
        "rationale": "125 / 625 = 0.20 (20%), not 5%, and far more than 50% of filtrate is reabsorbed."
      },
      {
        "letter": "B",
        "text": "Filtration fraction 20%; ≥99% of filtrate reabsorbed",
        "rationale": "Filtration fraction = GFR / RPF = 125 / 625 = 0.20 (~20% of plasma flowing through the kidney is filtered), and with 180 L/day filtered vs ~1 L/day urine output, ≥99% of filtrate is normally reabsorbed."
      },
      {
        "letter": "C",
        "text": "Filtration fraction 50%; 80% of filtrate reabsorbed",
        "rationale": "Filtration fraction is normally ~20%, not 50%."
      },
      {
        "letter": "D",
        "text": "Filtration fraction 80%; 20% of filtrate reabsorbed",
        "rationale": "Filtering 80% of plasma would cause massive haemoconcentration and halt capillary flow."
      }
    ],
    "clinicalPearl": "Normal healthy adult benchmarks: RBF ~1,200 mL/min (20% CO), GFR = 125 mL/min (180 L/day), Filtration Fraction = GFR/RPF ≈ 20%, and ≥99% of filtrate is reabsorbed (~1 L/day urine)."
  },
  {
    "id": "urs_phy_l1_2_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Efferent Arteriolar Constriction: Mild vs Severe",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A physiology student compares the effects of mild-to-moderate constriction versus severe constriction of the efferent arteriole (assuming constant arterial blood pressure). While mild-to-moderate efferent constriction raises glomerular capillary hydrostatic pressure (PGC) and tends to increase GFR, severe efferent constriction paradoxically causes GFR to fall.",
    "question": "Which of the following mechanisms is The MOST accurate explanation for why GFR falls during SEVERE efferent constriction?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Severe efferent constriction raises Bowman's capsule oncotic pressure (πBC) to 40 mmHg",
        "rationale": "Bowman's capsule oncotic pressure (πBC) remains ~0 mmHg because plasma proteins are not filtered."
      },
      {
        "letter": "B",
        "text": "Severe efferent constriction abolishes afferent arteriolar resistance completely",
        "rationale": "The fall in GFR is driven by ↑↑ πGC > ↑ PGC rather than loss of afferent resistance."
      },
      {
        "letter": "C",
        "text": "Marked drop in RBF elevates glomerular capillary oncotic pressure (πGC) more than PGC rises, reducing net filtration",
        "rationale": "Mild-to-moderate efferent constriction raises PGC and filtration fraction (tending to ↑ GFR), but severe efferent constriction causes ↑↑ outflow resistance → markedly ↓ RBF → plasma proteins become highly concentrated so ↑↑ πGC outweighs ↑ PGC → ↓ net filtration → ↓ GFR."
      },
      {
        "letter": "D",
        "text": "Severe efferent constriction drops glomerular capillary hydrostatic pressure (PGC) below 15 mmHg",
        "rationale": "Efferent constriction increases (not decreases) PGC."
      }
    ],
    "clinicalPearl": "Afferent constriction → ↓ RBF, ↓ PGC, ↓ GFR; Mild-moderate efferent constriction → ↑ PGC, ↑ FF, ↑ GFR; Severe efferent constriction → ↑↑ πGC > ↑ PGC → ↓ GFR."
  },
  {
    "id": "urs_phy_l1_2_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Renal Plasma Clearance Calculation",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 35-year-old volunteer receives an infusion of an ideal filtration marker 'X' that is freely filtered at the glomerulus, neither reabsorbed nor secreted by renal tubules, and not metabolized by the kidney. At steady state, plasma concentration (Px) is 0.5 mg/mL, urinary concentration (Ux) is 30 mg/mL, and urine flow rate (Vu) is 2.0 mL/min.",
    "question": "What is The MOST accurate calculated GFR (Clearance of X) for this volunteer?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "90 mL/min",
        "rationale": "90 mL/min does not follow the clearance equation."
      },
      {
        "letter": "B",
        "text": "30 mL/min",
        "rationale": "30 mL/min equals Ux / (Px × Vu) rather than (Ux × Vu) / Px."
      },
      {
        "letter": "C",
        "text": "60 mL/min",
        "rationale": "60 mL/min equals Ux × Vu without dividing by Px = 0.5 mg/mL."
      },
      {
        "letter": "D",
        "text": "120 mL/min",
        "rationale": "For an ideal GFR marker, GFR = Cx = (Ux × Vu) / Px = (30 mg/mL × 2.0 mL/min) / 0.5 mg/mL = 60 / 0.5 = 120 mL/min."
      }
    ],
    "clinicalPearl": "Renal clearance formula: Cx = (Ux × Vu) / Px; when 'X' is freely filtered and neither reabsorbed nor secreted, Cx = GFR."
  },
  {
    "id": "urs_phy_l1_2_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Clinical Use of Plasma Creatinine",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 65-year-old man with diabetic nephropathy has his serum creatinine (Pcr) measured at routine follow-up, and it has doubled from 1.0 mg/dL to 2.0 mg/dL over the past year. Because timed 24-hour urine collection for formal creatinine clearance is impractical in everyday clinic visits, clinicians rely on plasma creatinine to monitor glomerular filtration.",
    "question": "Which of the following statements is The MOST accurate regarding plasma creatinine as a clinical GFR marker?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Creatinine is a stable product of muscle metabolism, freely filtered, not metabolized by the kidney, and inversely proportional to GFR",
        "rationale": "Clinically, creatinine is used to estimate GFR because it is endogenously produced from muscle metabolism with stable plasma concentration, freely filtered at the glomerulus, not metabolized by the kidney, and easily measured; GFR is inversely proportional to Pcr (↑ Pcr → ↓ GFR)."
      },
      {
        "letter": "B",
        "text": "Creatinine is synthesized exclusively in renal tubules and directly increases GFR",
        "rationale": "Creatinine is a product of MUSCLE metabolism, not renal tubular synthesis."
      },
      {
        "letter": "C",
        "text": "Doubling of plasma creatinine indicates a 2-fold increase in GFR",
        "rationale": "Because GFR is INVERSELY proportional to Pcr, doubling Pcr indicates an approximate halving (↓) of GFR."
      },
      {
        "letter": "D",
        "text": "Creatinine is completely reabsorbed in the proximal convoluted tubule",
        "rationale": "An ideal/clinical GFR marker is NOT reabsorbed in the PCT."
      }
    ],
    "clinicalPearl": "Plasma creatinine (stable muscle product, freely filtered, not metabolized) is inversely proportional to GFR—rising Pcr signals falling GFR."
  },
  {
    "id": "urs_phy_l1_2_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Myogenic Reflex Autoregulation",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "When a healthy individual experiences a sudden rise in mean arterial pressure (MAP) from 95 mmHg to 140 mmHg, renal blood flow (RBF) and GFR remain remarkably constant within seconds. This rapid intrinsic vascular response occurs even in an isolated, denervated kidney perfused in the laboratory.",
    "question": "Which of the following mechanisms is The MOST accurate description of the myogenic reflex?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "High NaCl delivery to the macula densa triggers atrial natriuretic peptide secretion",
        "rationale": "Macula densa NaCl sensing describes tubuloglomerular feedback (not the myogenic reflex), and macula densa does not secrete ANP."
      },
      {
        "letter": "B",
        "text": "Increased renal perfusion pressure stretches afferent arteriolar smooth muscle, triggering intrinsic vasoconstriction to maintain constant RBF and GFR",
        "rationale": "The myogenic reflex is the intrinsic ability of vascular smooth muscle in the afferent arteriole to contract (vasoconstrict) when stretched by rising arterial pressure/RBF, increasing vascular resistance to keep RBF and GFR constant."
      },
      {
        "letter": "C",
        "text": "Sympathetic nerve activation dilates the afferent arteriole to prevent pressure diuresis",
        "rationale": "Sympathetic nerves constrict (not dilate) afferent arterioles, and the myogenic reflex is intrinsic (not neural)."
      },
      {
        "letter": "D",
        "text": "Decreased blood pressure stretches the efferent arteriole to stimulate renin release",
        "rationale": "The myogenic reflex operates primarily via afferent arteriolar smooth muscle stretch in response to ↑ BP, not efferent renin release."
      }
    ],
    "clinicalPearl": "Myogenic reflex = ↑ MAP/RBF stretches afferent arteriolar smooth muscle → intrinsic vasoconstriction → maintains constant RBF and GFR (limitation: mild pressure diuresis still occurs)."
  },
  {
    "id": "urs_phy_l1_2_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "LEC 2 — Tubuloglomerular Feedback Mechanism",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an acute elevation in mean arterial pressure (MAP), an initial rise in GFR increases tubular fluid flow rate and elevates NaCl delivery past the macula densa in the distal tubule. In response, the macula densa initiates tubuloglomerular feedback (TGF) via two coordinated local pathways to bring GFR back down to normal.",
    "question": "Which pair of vascular responses is The MOST accurate outcome of this tubuloglomerular feedback?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Increased glomerular filtration coefficient (Kf) doubling net filtration pressure",
        "rationale": "Increasing Kf would raise GFR instead of normalizing it."
      },
      {
        "letter": "B",
        "text": "Paracrine dilation of the afferent arteriole AND increased renin/local angiotensin II causing efferent constriction",
        "rationale": "Afferent dilation and efferent constriction would FURTHER INCREASE GFR rather than autoregulating it downward."
      },
      {
        "letter": "C",
        "text": "Paracrine constriction of the afferent arteriole AND reduced renin/local angiotensin II causing efferent arteriolar vasodilation",
        "rationale": "↑ MAP → ↑ GFR → ↑ NaCl delivery & transport in macula densa → (1) paracrine signals constrict the neighbouring afferent arteriole (↑ resistance → ↓ PGC → ↓ GFR), AND (2) ↓ renin release → ↓ local angiotensin II → vasodilation of efferent arterioles (greater than afferent) → ↓ GFR."
      },
      {
        "letter": "D",
        "text": "Systemic release of ADH causing collecting duct vasoconstriction",
        "rationale": "ADH acts on collecting duct water permeability, not TGF arteriolar autoregulation."
      }
    ],
    "clinicalPearl": "High NaCl at macula densa (TGF) lowers GFR via two arms: (1) paracrine afferent arteriolar constriction, and (2) ↓ renin → ↓ local Ang II → efferent arteriolar vasodilation. ---"
  },
  {
    "id": "urs_phy_l1_2_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Thirst Mechanisms & Hormonal Control of Salt and Water Homeostasis (LEC 1)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "The kidneys and hypothalamus coordinate fluid intake and renal excretion to keep plasma osmolality near 280–300 mOsm/kg and blood volume near 5 L.\n(a) Contrast Osmotic Thirst (osmoreceptors) and Non-Osmotic Thirst (volume receptors) across stimulus, sensor location, hormonal response, and effect on plasma. (3 M)\n(b) Summarize the site of secretion, main trigger(s), renal site of action, and physiological effect of ADH, Aldosterone, and Atrial Natriuretic Peptide (ANP). (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Osmotic vs Non-Osmotic Thirst (3 M):\n- Stimulus (0.75 M): Osmotic = ↑ plasma osmolality (e.g. salty food/dehydration); Non-osmotic = ↓ blood volume or ↓ BP (e.g. haemorrhage/fluid loss)\n- Sensor location (0.75 M): Osmotic = osmoreceptors in supraoptic nucleus of hypothalamus; Non-osmotic = stretch/volume receptors in right atrium, pulmonary veins, and vena cava (signalling paraventricular nucleus) + RAAS\n- Hormonal/neural response (0.75 M): Osmotic = ↑ ADH release + thirst; Non-osmotic = ↑ ADH + thirst + RAAS activation (renin → Ang II vasoconstriction + aldosterone Na⁺/water retention) + ↓ parasympathetic output (↓ RBF/GFR/urine)\n- Effect on plasma (0.75 M): Osmotic = water added to dilute solutes and lower plasma osmolality back to normal; Non-osmotic = blood volume and BP restored without major osmolality change\nPart (b) — ADH, Aldosterone & ANP (3 M; 1.0 M each):\n- ADH (1.0 M): Synthesized in supraoptic/paraventricular nuclei & secreted by posterior pituitary; triggered by ↑ plasma osmolality or ↓ BV; acts on renal collecting ducts → ↑ water reabsorption (↓ plasma osmolality / ↑ BV) (0.5 M site/trigger + 0.5 M action/effect)\n- Aldosterone (1.0 M): Secreted by adrenal cortex (zona glomerulosa); triggered by ↑ Ang II (RAAS), ↑ K⁺, ↓ Na⁺ (also stress/haemorrhage/standing); acts on DCT & collecting duct (principal cells) → ↑ Na⁺ reabsorption (water follows → ↑ BV) and ↑ K⁺ excretion (0.5 M site/trigger + 0.5 M action/effect)\n- ANP/ANF (1.0 M): Secreted by atrial myocytes; triggered by ↑ atrial stretch (↑ BV); acts on kidneys & adrenal cortex → inhibits RAAS (opposes ADH) and ↓ Na⁺ & water reabsorption in collecting duct → ↑ salt/water excretion (↓ BV & BP) (0.5 M site/trigger + 0.5 M action/effect)",
    "totalMarks": 6,
    "modelAnswer": "The kidneys and hypothalamus coordinate fluid intake and renal excretion to keep plasma osmolality near 280–300 mOsm/kg and blood volume near 5 L.\n(a) Contrast Osmotic Thirst (osmoreceptors) and Non-Osmotic Thirst (volume receptors) across stimulus, sensor location, hormonal response, and effect on plasma. (3 M)\n(b) Summarize the site of secretion, main trigger(s), renal site of action, and physiological effect of ADH, Aldosterone, and Atrial Natriuretic Peptide (ANP). (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Osmotic vs Non-Osmotic Thirst (3 M):\n- Stimulus (0.75 M): Osmotic = ↑ plasma osmolality (e.g. salty food/dehydration); Non-osmotic = ↓ blood volume or ↓ BP (e.g. haemorrhage/fluid loss)\n- Sensor location (0.75 M): Osmotic = osmoreceptors in supraoptic nucleus of hypothalamus; Non-osmotic = stretch/volume receptors in right atrium, pulmonary veins, and vena cava (signalling paraventricular nucleus) + RAAS\n- Hormonal/neural response (0.75 M): Osmotic = ↑ ADH release + thirst; Non-osmotic = ↑ ADH + thirst + RAAS activation (renin → Ang II vasoconstriction + aldosterone Na⁺/water retention) + ↓ parasympathetic output (↓ RBF/GFR/urine)\n- Effect on plasma (0.75 M): Osmotic = water added to dilute solutes and lower plasma osmolality back to normal; Non-osmotic = blood volume and BP restored without major osmolality change\nPart (b) — ADH, Aldosterone & ANP (3 M; 1.0 M each):\n- ADH (1.0 M): Synthesized in supraoptic/paraventricular nuclei & secreted by posterior pituitary; triggered by ↑ plasma osmolality or ↓ BV; acts on renal collecting ducts → ↑ water reabsorption (↓ plasma osmolality / ↑ BV) (0.5 M site/trigger + 0.5 M action/effect)\n- Aldosterone (1.0 M): Secreted by adrenal cortex (zona glomerulosa); triggered by ↑ Ang II (RAAS), ↑ K⁺, ↓ Na⁺ (also stress/haemorrhage/standing); acts on DCT & collecting duct (principal cells) → ↑ Na⁺ reabsorption (water follows → ↑ BV) and ↑ K⁺ excretion (0.5 M site/trigger + 0.5 M action/effect)\n- ANP/ANF (1.0 M): Secreted by atrial myocytes; triggered by ↑ atrial stretch (↑ BV); acts on kidneys & adrenal cortex → inhibits RAAS (opposes ADH) and ↓ Na⁺ & water reabsorption in collecting duct → ↑ salt/water excretion (↓ BV & BP) (0.5 M site/trigger + 0.5 M action/effect)",
    "rubric": [
      {
        "id": "urs_phy_l1_2_seq_1_r1",
        "label": "Complete answer covering key points of Thirst Mechanisms & Hormonal Control of Salt and Water Homeostasis (LEC 1)",
        "marks": 6,
        "keywords": [
          "thirst",
          "mechanisms",
          "hormonal",
          "control",
          "salt",
          "water"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Diabetes Insipidus (LEC 1)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A patient presents with passage of 5 L/day of dilute urine and unquenchable thirst.\n(a) Define Diabetes Insipidus, including the diagnostic urine volume and urine osmolality thresholds. (1 M)\n(b) Compare the FOUR types of Diabetes Insipidus (Central, Nephrogenic, Dipsogenic, and Gestational) across underlying cause, plasma ADH level, and renal response. (4 M)\n(c) List FOUR clinical complications of untreated Diabetes Insipidus. (1 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Definition & urine criteria (1 M):\n- Disorder of water balance caused by impaired ADH secretion or renal action resulting in inability to concentrate urine → polyuria and polydipsia (0.5 M)\n- Passage of large volumes >3 L/24 hr of dilute urine <300 mOsm/kg (0.5 M)\nPart (b) — Four types of DI (4 M; 1.0 M each):\n- Central DI: Cause = ↓ ADH secretion (e.g. trauma, tumour); ADH level = ↓↓ (markedly low); Kidney response = Normal (1.0 M)\n- Nephrogenic DI: Cause = Renal resistance to ADH (e.g. genetics, drugs); ADH level = Normal or ↑; Kidney response = Impaired (1.0 M)\n- Dipsogenic DI: Cause = Excessive water intake due to hypothalamic thirst-centre issues; ADH level = ↓; Kidney response = Normal (1.0 M)\n- Gestational DI: Cause = ↑ Placental enzyme (vasopressinase) degrading ADH; ADH level = ↓; Kidney response = Normal (1.0 M)\nPart (c) — Four complications (1 M; 0.25 M each):\n- Any FOUR of: dehydration (dry mouth, poor skin elasticity, weight loss), hypernatraemia, hypotension, tachycardia (rapid heart rate), fever, headache, fatigue/lethargy, nausea/loss of appetite, muscle cramps, confusion",
    "totalMarks": 6,
    "modelAnswer": "A patient presents with passage of 5 L/day of dilute urine and unquenchable thirst.\n(a) Define Diabetes Insipidus, including the diagnostic urine volume and urine osmolality thresholds. (1 M)\n(b) Compare the FOUR types of Diabetes Insipidus (Central, Nephrogenic, Dipsogenic, and Gestational) across underlying cause, plasma ADH level, and renal response. (4 M)\n(c) List FOUR clinical complications of untreated Diabetes Insipidus. (1 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Definition & urine criteria (1 M):\n- Disorder of water balance caused by impaired ADH secretion or renal action resulting in inability to concentrate urine → polyuria and polydipsia (0.5 M)\n- Passage of large volumes >3 L/24 hr of dilute urine <300 mOsm/kg (0.5 M)\nPart (b) — Four types of DI (4 M; 1.0 M each):\n- Central DI: Cause = ↓ ADH secretion (e.g. trauma, tumour); ADH level = ↓↓ (markedly low); Kidney response = Normal (1.0 M)\n- Nephrogenic DI: Cause = Renal resistance to ADH (e.g. genetics, drugs); ADH level = Normal or ↑; Kidney response = Impaired (1.0 M)\n- Dipsogenic DI: Cause = Excessive water intake due to hypothalamic thirst-centre issues; ADH level = ↓; Kidney response = Normal (1.0 M)\n- Gestational DI: Cause = ↑ Placental enzyme (vasopressinase) degrading ADH; ADH level = ↓; Kidney response = Normal (1.0 M)\nPart (c) — Four complications (1 M; 0.25 M each):\n- Any FOUR of: dehydration (dry mouth, poor skin elasticity, weight loss), hypernatraemia, hypotension, tachycardia (rapid heart rate), fever, headache, fatigue/lethargy, nausea/loss of appetite, muscle cramps, confusion",
    "rubric": [
      {
        "id": "urs_phy_l1_2_seq_2_r1",
        "label": "Complete answer covering key points of Diabetes Insipidus (LEC 1)",
        "marks": 6,
        "keywords": [
          "diabetes",
          "insipidus"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Glomerular Filtration Barrier, Albuminuria & Starling Forces (LEC 2)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Glomerular filtration produces ~180 L/day of cell-free, protein-free ultrafiltrate from 20% of cardiac output.\n(a) Name the THREE layers of the glomerular filtration barrier, state its approximate pore size, and explain why albumin (~6–7 nm) is normally excluded yet appears in urine during nephritis. (3 M)\n(b) Write the Starling equation for GFR, state the four normal Starling pressure values (in mmHg) to calculate normal Net Filtration Pressure, and define Filtration Fraction with its normal percentage. (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Filtration barrier & albuminuria (3 M):\n- Three layers (1.0 M; 0.5 M for any two, 1.0 M for all three): (1) Endothelial cells of glomerular capillaries, (2) Glomerular basement membrane (GBM), (3) Epithelial cells / podocytes\n- Pore size & size barrier (0.5 M): Pores are ~8 nm (restricts neutral substances >8 nm; cations filter more freely)\n- Charge barrier & albuminuria (1.5 M): Circulating albumin (~6–7 nm) is negatively charged and repelled electrostatically by negatively charged proteoglycans in the glomerular capillary wall/GBM (1.0 M); in nephritis, loss of negative charges abolishes repulsion → albuminuria (0.5 M)\nPart (b) — Starling forces & filtration fraction (3 M):\n- Starling equation: GFR = Kf [ (PGC − PBC) − (πGC − πBC) ] (0.5 M)\n- Normal values & NFP calculation (1.5 M): PGC = 55 mmHg, PBC = 15 mmHg, πGC = 30 mmHg, πBC = 0 mmHg (1.0 M; 0.25 M each) → NFP = (55 − 15) − (30 − 0) = 10 mmHg (0.5 M)\n- Filtration fraction (1.0 M): Filtration Fraction = GFR / RPF (0.5 M) ≈ 20% of renal plasma flow filtered (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "Glomerular filtration produces ~180 L/day of cell-free, protein-free ultrafiltrate from 20% of cardiac output.\n(a) Name the THREE layers of the glomerular filtration barrier, state its approximate pore size, and explain why albumin (~6–7 nm) is normally excluded yet appears in urine during nephritis. (3 M)\n(b) Write the Starling equation for GFR, state the four normal Starling pressure values (in mmHg) to calculate normal Net Filtration Pressure, and define Filtration Fraction with its normal percentage. (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Filtration barrier & albuminuria (3 M):\n- Three layers (1.0 M; 0.5 M for any two, 1.0 M for all three): (1) Endothelial cells of glomerular capillaries, (2) Glomerular basement membrane (GBM), (3) Epithelial cells / podocytes\n- Pore size & size barrier (0.5 M): Pores are ~8 nm (restricts neutral substances >8 nm; cations filter more freely)\n- Charge barrier & albuminuria (1.5 M): Circulating albumin (~6–7 nm) is negatively charged and repelled electrostatically by negatively charged proteoglycans in the glomerular capillary wall/GBM (1.0 M); in nephritis, loss of negative charges abolishes repulsion → albuminuria (0.5 M)\nPart (b) — Starling forces & filtration fraction (3 M):\n- Starling equation: GFR = Kf [ (PGC − PBC) − (πGC − πBC) ] (0.5 M)\n- Normal values & NFP calculation (1.5 M): PGC = 55 mmHg, PBC = 15 mmHg, πGC = 30 mmHg, πBC = 0 mmHg (1.0 M; 0.25 M each) → NFP = (55 − 15) − (30 − 0) = 10 mmHg (0.5 M)\n- Filtration fraction (1.0 M): Filtration Fraction = GFR / RPF (0.5 M) ≈ 20% of renal plasma flow filtered (0.5 M)",
    "rubric": [
      {
        "id": "urs_phy_l1_2_seq_3_r1",
        "label": "Complete answer covering key points of Glomerular Filtration Barrier, Albuminuria & Starling Forces (LEC 2)",
        "marks": 6,
        "keywords": [
          "glomerular",
          "filtration",
          "barrier",
          "albuminuria",
          "starling",
          "forces"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Arteriolar Control of GFR & Renal Plasma Clearance (LEC 2)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Independent control of afferent and efferent arteriolar resistance allows precise regulation of GFR, which is clinically estimated via renal clearance.\n(a) Explain why the normal afferent–efferent anatomical arrangement maintains high PGC, and contrast the effects on RBF, PGC, and GFR of (i) afferent constriction, (ii) mild-to-moderate efferent constriction, and (iii) severe efferent constriction. (3 M)\n(b) Derive/state the renal clearance formula for GFR, list FOUR criteria of an ideal GFR marker, and explain why plasma creatinine (Pcr) is used clinically to estimate GFR. (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Afferent & efferent arteriolar resistance (3 M):\n- Normal design (0.75 M): Wider afferent arteriole (low inflow resistance) + narrower efferent arteriole (higher outflow resistance) builds high glomerular capillary pressure (~55 mmHg) for filtration while lowering downstream peritubular capillary pressure\n- Afferent constriction (0.75 M): ↑ inflow resistance → ↓ RBF → ↓ PGC → ↓ GFR\n- Mild-to-moderate efferent constriction (0.75 M): ↑ PGC and ↑ filtration fraction (despite ↓ RBF) → tends to ↑ GFR\n- Severe efferent constriction (0.75 M): ↑↑ outflow resistance → markedly ↓ RBF → ↑↑ πGC outweighs ↑ PGC → ↓ net filtration → ↓ GFR\nPart (b) — Renal clearance & plasma creatinine (3 M):\n- Clearance formula (0.5 M): GFR = Cx = (Ux × Vu) / Px (since amount filtered Px × GFR = amount excreted Ux × Vu)\n- Four criteria of an ideal GFR marker (any FOUR, 0.25 M each = 1.0 M): Freely filtered at glomerulus; not reabsorbed; not secreted; not metabolized by kidney; not stored/accumulated; not protein-bound; non-toxic/no effect on renal function or GFR; easily measured in plasma\n- Clinical use of creatinine (1.5 M): Endogenous product of muscle metabolism with stable plasma concentration, freely filtered, not metabolized by kidney, easily measured (1.0 M); GFR is inversely proportional to Pcr (↑ Pcr indicates ↓ GFR; avoids impractical timed urine collection) (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "Independent control of afferent and efferent arteriolar resistance allows precise regulation of GFR, which is clinically estimated via renal clearance.\n(a) Explain why the normal afferent–efferent anatomical arrangement maintains high PGC, and contrast the effects on RBF, PGC, and GFR of (i) afferent constriction, (ii) mild-to-moderate efferent constriction, and (iii) severe efferent constriction. (3 M)\n(b) Derive/state the renal clearance formula for GFR, list FOUR criteria of an ideal GFR marker, and explain why plasma creatinine (Pcr) is used clinically to estimate GFR. (3 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Afferent & efferent arteriolar resistance (3 M):\n- Normal design (0.75 M): Wider afferent arteriole (low inflow resistance) + narrower efferent arteriole (higher outflow resistance) builds high glomerular capillary pressure (~55 mmHg) for filtration while lowering downstream peritubular capillary pressure\n- Afferent constriction (0.75 M): ↑ inflow resistance → ↓ RBF → ↓ PGC → ↓ GFR\n- Mild-to-moderate efferent constriction (0.75 M): ↑ PGC and ↑ filtration fraction (despite ↓ RBF) → tends to ↑ GFR\n- Severe efferent constriction (0.75 M): ↑↑ outflow resistance → markedly ↓ RBF → ↑↑ πGC outweighs ↑ PGC → ↓ net filtration → ↓ GFR\nPart (b) — Renal clearance & plasma creatinine (3 M):\n- Clearance formula (0.5 M): GFR = Cx = (Ux × Vu) / Px (since amount filtered Px × GFR = amount excreted Ux × Vu)\n- Four criteria of an ideal GFR marker (any FOUR, 0.25 M each = 1.0 M): Freely filtered at glomerulus; not reabsorbed; not secreted; not metabolized by kidney; not stored/accumulated; not protein-bound; non-toxic/no effect on renal function or GFR; easily measured in plasma\n- Clinical use of creatinine (1.5 M): Endogenous product of muscle metabolism with stable plasma concentration, freely filtered, not metabolized by kidney, easily measured (1.0 M); GFR is inversely proportional to Pcr (↑ Pcr indicates ↓ GFR; avoids impractical timed urine collection) (0.5 M)",
    "rubric": [
      {
        "id": "urs_phy_l1_2_seq_4_r1",
        "label": "Complete answer covering key points of Arteriolar Control of GFR & Renal Plasma Clearance (LEC 2)",
        "marks": 6,
        "keywords": [
          "arteriolar",
          "control",
          "renal",
          "plasma",
          "clearance"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l1_2_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-salt-water-homeostasis-renal-clearance-g",
    "lectureTitle": "LEC 1 & 2: Salt & Water Homeostasis, Renal Clearance & Glomerular Functions",
    "title": "Autoregulation of RBF and GFR (LEC 2)",
    "sourceTag": "UiTM URS · PHY LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Renal autoregulation keeps RBF and GFR relatively constant across wide variations in mean arterial pressure (MAP).\n(a) Define renal autoregulation, state its TWO primary physiological functions, and note its main limitation when arterial BP rises. (2 M)\n(b) Explain the Myogenic Reflex mechanism of autoregulation. (1.5 M)\n(c) Trace the Tubuloglomerular Feedback (TGF) response to an acute increase in MAP, including BOTH the macula densa paracrine arm and the renin/angiotensin II arm. (2.5 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Definition, functions & limitation (2 M):\n- Definition: Intrinsic ability of renal blood vessels to adjust vascular resistance with pressure changes so RBF and GFR remain relatively constant despite marked changes in arterial BP (0.5 M)\n- Two primary functions (0.5 M each = 1.0 M): (1) Maintain a relatively constant GFR; (2) Allow precise control of renal excretion of water and solutes\n- Limitation (0.5 M): An increase in BP still produces a small increase in salt and water excretion (pressure diuresis), though far less drastic than without autoregulation\nPart (b) — Myogenic reflex (1.5 M):\n- Intrinsic property of vascular smooth muscle to respond to arterial pressure changes (0.5 M)\n- ↑ MAP/RBF stretches smooth muscle in the afferent arteriole (0.5 M) → triggers reflex vasoconstriction → ↑ vascular resistance → restores RBF and GFR toward constant levels (0.5 M)\nPart (c) — Tubuloglomerular feedback (2.5 M):\n- Sensing step (1.0 M): ↑ MAP → ↑ afferent pressure → ↑ GFR → ↑ tubular fluid flow rate → ↑ NaCl delivery past and transport into macula densa cells in the distal tubule (0.5 M for ↑ GFR/flow + 0.5 M for ↑ NaCl delivery/transport at macula densa)\n- Paracrine afferent arm (0.75 M): Macula densa cells send paracrine signals to neighbouring afferent arteriole → afferent vasoconstriction → ↑ resistance → ↓ PGC → ↓ GFR\n- Renin / Angiotensin II efferent arm (0.75 M): ↑ NaCl at macula densa decreases renin release → ↓ local angiotensin II → vasodilation of efferent arterioles (greater than afferent) → ↓ GFR back to normal",
    "totalMarks": 6,
    "modelAnswer": "Renal autoregulation keeps RBF and GFR relatively constant across wide variations in mean arterial pressure (MAP).\n(a) Define renal autoregulation, state its TWO primary physiological functions, and note its main limitation when arterial BP rises. (2 M)\n(b) Explain the Myogenic Reflex mechanism of autoregulation. (1.5 M)\n(c) Trace the Tubuloglomerular Feedback (TGF) response to an acute increase in MAP, including BOTH the macula densa paracrine arm and the renin/angiotensin II arm. (2.5 M)\nGranular Mark-by-Mark Rubric (6 Marks):\nPart (a) — Definition, functions & limitation (2 M):\n- Definition: Intrinsic ability of renal blood vessels to adjust vascular resistance with pressure changes so RBF and GFR remain relatively constant despite marked changes in arterial BP (0.5 M)\n- Two primary functions (0.5 M each = 1.0 M): (1) Maintain a relatively constant GFR; (2) Allow precise control of renal excretion of water and solutes\n- Limitation (0.5 M): An increase in BP still produces a small increase in salt and water excretion (pressure diuresis), though far less drastic than without autoregulation\nPart (b) — Myogenic reflex (1.5 M):\n- Intrinsic property of vascular smooth muscle to respond to arterial pressure changes (0.5 M)\n- ↑ MAP/RBF stretches smooth muscle in the afferent arteriole (0.5 M) → triggers reflex vasoconstriction → ↑ vascular resistance → restores RBF and GFR toward constant levels (0.5 M)\nPart (c) — Tubuloglomerular feedback (2.5 M):\n- Sensing step (1.0 M): ↑ MAP → ↑ afferent pressure → ↑ GFR → ↑ tubular fluid flow rate → ↑ NaCl delivery past and transport into macula densa cells in the distal tubule (0.5 M for ↑ GFR/flow + 0.5 M for ↑ NaCl delivery/transport at macula densa)\n- Paracrine afferent arm (0.75 M): Macula densa cells send paracrine signals to neighbouring afferent arteriole → afferent vasoconstriction → ↑ resistance → ↓ PGC → ↓ GFR\n- Renin / Angiotensin II efferent arm (0.75 M): ↑ NaCl at macula densa decreases renin release → ↓ local angiotensin II → vasodilation of efferent arterioles (greater than afferent) → ↓ GFR back to normal",
    "rubric": [
      {
        "id": "urs_phy_l1_2_seq_5_r1",
        "label": "Complete answer covering key points of Autoregulation of RBF and GFR (LEC 2)",
        "marks": 6,
        "keywords": [
          "autoregulation"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Proximal Convoluted Tubule (PCT) Segments and Transport",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the proximal tubule and its segments (S1, S2, and S3):",
    "statements": [
      {
        "id": "urs_phy_l3_4_mtf_1_a",
        "label": "A",
        "text": "The S1 and S2 segments form the pars convoluta in the renal cortex and feature a prominent luminal brush border with abundant mitochondria.",
        "isTrue": true,
        "rationale": "S1 and S2 (pars convoluta, cortex) have a prominent brush border, numerous mitochondria, and extensive basolateral infoldings adapted for high-capacity reabsorption. (Trap-word check: \"pars convoluta in the renal cortex\" — accurate; S3 is in the outer medulla.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_1_b",
        "label": "B",
        "text": "The S3 segment (pars recta) is primarily specialized for solute reabsorption rather than tubular secretion.",
        "isTrue": false,
        "trapWord": "reabsorption rather than tubular secretion\" — reversed role of S3",
        "rationale": "The S3 segment (pars recta, outer medulla) has a less prominent brush border, fewer mitochondria, and little basolateral infolding, and is primarily specialized for secretion rather than reabsorption (S1 reabsorbs ~3× faster than S2 and ~10× faster than S3)."
      },
      {
        "id": "urs_phy_l3_4_mtf_1_c",
        "label": "C",
        "text": "The proximal tubule performs isosmotic reabsorption of approximately 60–65% of the glomerular filtrate, including virtually all filtered glucose and amino acids.",
        "isTrue": true,
        "rationale": "The PCT isosmotically reabsorbs ~60–65% of filtered load, ~100% of filtered glucose and amino acids, and ~2/3 of filtered Na⁺, Cl⁻, and H₂O. (Trap-word check: \"isosmotic\" and \"60–65%\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_1_d",
        "label": "D",
        "text": "In the proximal tubule, the tubular fluid-to-plasma (TF/P) ratio of sodium and osmolarity remains approximately equal to 1 along its length.",
        "isTrue": true,
        "rationale": "Because solute and water are reabsorbed at the same rate (isosmotic reabsorption), TF/P for Na⁺, K⁺, and osmolarity stays ~1 along the PCT. (Trap-word check: \"equal to 1\" — contrasts with glucose/HCO₃⁻ < 1 and inulin/Cl⁻/urea > 1.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_1_e",
        "label": "E",
        "text": "Water reabsorption in the proximal tubule occurs predominantly via the paracellular pathway rather than transcellular aquaporins.",
        "isTrue": false,
        "trapWord": "predominantly via the paracellular pathway\" — transcellular is more dominant in the PCT",
        "rationale": "Water reabsorption in the PCT occurs by osmosis and is transcellularly more dominant (via aquaporins) than paracellular."
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Renal Glucose Handling, Transport Maximum (Tm), and Splay",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning renal handling of glucose in the proximal tubule:",
    "statements": [
      {
        "id": "urs_phy_l3_4_mtf_2_a",
        "label": "A",
        "text": "Under normal physiological conditions, approximately 180 g/day (~125 mg/min) of glucose is filtered and ~100% is reabsorbed in the proximal tubule.",
        "isTrue": true,
        "rationale": "Normal filtered glucose load is ~180 g/day (~125 mg/min) and is virtually completely reabsorbed in the PCT. (Trap-word check: \"180 g/day\" and \"~100%\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_2_b",
        "label": "B",
        "text": "SGLT2 in the S1/S2 segments reabsorbs ~90% of filtered glucose with a stoichiometry of 2 Na⁺ : 1 glucose.",
        "isTrue": false,
        "trapWord": "2 Na⁺ : 1 glucose\" — swapped stoichiometry between SGLT2 and SGLT1",
        "rationale": "SGLT2 (S1/S2, low-affinity, high-capacity, ~90% of glucose) has a 1 Na⁺ : 1 glucose stoichiometry (glucose only, paired with basolateral GLUT2). The 2 Na⁺ : 1 glucose stoichiometry belongs to SGLT1."
      },
      {
        "id": "urs_phy_l3_4_mtf_2_c",
        "label": "C",
        "text": "SGLT1 in the S3 segment is a high-affinity, low-capacity transporter capable of transporting both glucose and galactose.",
        "isTrue": true,
        "rationale": "SGLT1 (S3, medulla) reabsorbs the remaining ~10% of glucose, has ~10× higher affinity (Km 0.35 mM vs 1.6 mM for SGLT2), transports both glucose and galactose, and pairs with basolateral GLUT1. (Trap-word check: \"both glucose and galactose\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_2_d",
        "label": "D",
        "text": "In adult humans, the transport maximum (Tm) for glucose is approximately 375 mg/min.",
        "isTrue": true,
        "rationale": "The adult human Tm for glucose is ~375 mg/min. (Trap-word check: \"375 mg/min\" — do not confuse with normal filtered load of 125 mg/min.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_2_e",
        "label": "E",
        "text": "The splay phenomenon causes the renal threshold for glucose to occur at a higher plasma glucose concentration than the ideal theoretical Tm.",
        "isTrue": false,
        "trapWord": "higher plasma glucose concentration\" — direction reversed; threshold is lower than ideal Tm",
        "rationale": "Splay causes the renal threshold (plasma glucose where glucose first appears in urine) to occur lower than the ideal theoretical Tm due to nephron heterogeneity and low affinity of the Na⁺-glucose cotransporter."
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Loop of Henle Functions",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding transport processes along the Loop of Henle:",
    "statements": [
      {
        "id": "urs_phy_l3_4_mtf_3_a",
        "label": "A",
        "text": "The thin descending limb is highly permeable to water and impermeable to solutes, concentrating the tubular filtrate to ~1,200 mOsm at the hairpin bend.",
        "isTrue": true,
        "rationale": "The thin descending limb has few mitochondria, is highly permeable to H₂O, and is impermeable to solutes, causing passive water exit and concentration to ~1,200 mOsm at the bend. (Trap-word check: \"highly permeable to water and impermeable to solutes\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_3_b",
        "label": "B",
        "text": "The thin ascending limb actively pumps NaCl out of the tubular lumen using abundant mitochondria.",
        "isTrue": false,
        "trapWord": "actively pumps\" and \"abundant mitochondria\" — thin ascending limb uses passive transport",
        "rationale": "The thin ascending limb is impermeable to water and performs passive NaCl reabsorption; active NaCl transport with abundant mitochondria occurs in the thick ascending limb (TAL)."
      },
      {
        "id": "urs_phy_l3_4_mtf_3_c",
        "label": "C",
        "text": "The thick ascending limb (TAL) is impermeable to water and reabsorbs ~25% of filtered Na⁺, Cl⁻, and K⁺ via the apical NKCC2 cotransporter.",
        "isTrue": true,
        "rationale": "The TAL is water-impermeable and actively reabsorbs ~25% of filtered Na⁺, Cl⁻, and K⁺ (along with Ca²⁺, Mg²⁺, and HCO₃⁻) via apical NKCC2 (1 Na⁺, 1 K⁺, 2 Cl⁻) and NHE3. (Trap-word check: \"impermeable to water\" and \"~25%\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_3_d",
        "label": "D",
        "text": "Recycling of K⁺ back into the lumen via apical ROMK channels in the TAL generates a lumen-positive potential difference (~+10 mV) that drives paracellular reabsorption of Ca²⁺ and Mg²⁺.",
        "isTrue": true,
        "rationale": "Apical ROMK K⁺ recycling produces a +10 mV lumen-positive PD, driving paracellular cation (Na⁺, Ca²⁺, Mg²⁺) reabsorption. (Trap-word check: \"lumen-positive\" — essential driving force for divalent cations in TAL.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_3_e",
        "label": "E",
        "text": "Fluid leaving the thick ascending limb to enter the distal convoluted tubule is hyperosmotic relative to plasma.",
        "isTrue": false,
        "trapWord": "hyperosmotic\" — TAL dilutes the filtrate to ~100 mOsm",
        "rationale": "Because the TAL reabsorbs solutes without water (\"diluting segment\"), fluid exiting the TAL is hypoosmotic/dilute (~100 mOsm) relative to plasma."
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Distal Convoluted Tubule (DCT), Collecting Duct, and Potassium Handling",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the distal convoluted tubule, collecting duct, and renal potassium regulation:",
    "statements": [
      {
        "id": "urs_phy_l3_4_mtf_4_a",
        "label": "A",
        "text": "The early distal convoluted tubule (DCT1) is virtually impermeable to water and urea and reabsorbs NaCl via the thiazide-sensitive NCC cotransporter.",
        "isTrue": true,
        "rationale": "Early DCT (DCT1) has the highest mitochondrial density, is virtually impermeable to H₂O and urea, and uses apical thiazide-sensitive NCC for NaCl reabsorption. (Trap-word check: \"thiazide-sensitive NCC\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_4_b",
        "label": "B",
        "text": "Principal cells in the late DCT and collecting duct express 11β-HSD2 to convert cortisol into cortisone, preventing cortisol from inappropriately activating the mineralocorticoid receptor.",
        "isTrue": true,
        "rationale": "11β-HSD2 in DCT2/CNT/CD principal cells inactivates cortisol to cortisone so aldosterone selectively activates the mineralocorticoid receptor (MR). (Trap-word check: \"convert cortisol into cortisone\" — accurate.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_4_c",
        "label": "C",
        "text": "Intercalated cells in the collecting duct secrete K⁺ via apical K⁺ channels and reabsorb Na⁺ via ENaC.",
        "isTrue": false,
        "trapWord": "Intercalated cells\" — cell-type swap with principal cells",
        "rationale": "Principal cells reabsorb Na⁺ via apical ENaC and secrete K⁺ via apical K⁺ channels; intercalated cells secrete H⁺ (via H⁺-ATPase), reabsorb K⁺ (via apical H⁺,K⁺-ATPase), and reabsorb HCO₃⁻."
      },
      {
        "id": "urs_phy_l3_4_mtf_4_d",
        "label": "D",
        "text": "Potassium secretion by collecting duct principal cells is stimulated by aldosterone, high dietary K⁺ intake, alkalosis, and increased distal tubular flow rate.",
        "isTrue": true,
        "rationale": "High dietary K⁺, aldosterone, alkalosis, and increased distal tubular flow all increase K⁺ secretion by principal cells (whereas acidosis decreases it). (Trap-word check: \"alkalosis\" and \"increased distal tubular flow\" — both stimulate K⁺ secretion.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_4_e",
        "label": "E",
        "text": "Acute metabolic acidosis and β-adrenergic blockers both shift K⁺ from the intracellular compartment into the extracellular fluid, raising serum K⁺.",
        "isTrue": true,
        "rationale": "Acidosis, β-blockers, α-agonists, hyperglycaemia, increased osmolality, and exercise shift K⁺ out of cells, raising serum K⁺. (Trap-word check: \"β-adrenergic blockers\" — β-blockers raise serum K⁺, whereas β₂-agonists and insulin lower serum K⁺.)"
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Renal Handling of Calcium, Magnesium, Phosphate, Urea, and Bicarbonate",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding tubular handling of divalent ions, phosphate, urea, and bicarbonate:",
    "statements": [
      {
        "id": "urs_phy_l3_4_mtf_5_a",
        "label": "A",
        "text": "The major site of renal magnesium reabsorption is the proximal convoluted tubule, accounting for 50–70% of filtered Mg²⁺.",
        "isTrue": false,
        "trapWord": "proximal convoluted tubule\" — unlike Na⁺/Ca²⁺/K⁺, Mg²⁺ is predominantly reabsorbed in the TAL",
        "rationale": "The thick ascending limb (TAL) is the major site of Mg²⁺ reabsorption (50–70%, paracellular via claudin-16/19); the PCT only reabsorbs 10–25% of filtered Mg²⁺."
      },
      {
        "id": "urs_phy_l3_4_mtf_5_b",
        "label": "B",
        "text": "In the distal convoluted tubule, transcellular Ca²⁺ reabsorption involves apical TRPV5 channels, intracellular calbindin D-28k, and basolateral NCX1 and PMCA4, and is stimulated by parathyroid hormone (PTH).",
        "isTrue": true,
        "rationale": "DCT accounts for ~10% of Ca²⁺ reabsorption via the PTH-regulated transcellular pathway (TRPV5 → calbindin D-28k → NCX1/PMCA4 via adenylate cyclase/↑ cAMP). (Trap-word check: \"transcellular\" and \"TRPV5\" — accurate for DCT.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_5_c",
        "label": "C",
        "text": "Parathyroid hormone (PTH) increases the transport maximum (Tm) for phosphate in the proximal tubule, thereby reducing urinary phosphate excretion.",
        "isTrue": false,
        "trapWord": "increases the transport maximum (Tm",
        "rationale": "PTH decreases the phosphate Tm by activating adenylyl cyclase (↑ urinary cAMP), inhibiting PCT Na⁺-Pi cotransport (NaPi-IIa), and causing phosphaturia (increased phosphate excretion). \" — PTH decreases phosphate Tm.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_5_d",
        "label": "D",
        "text": "Approximately 80–90% of filtered bicarbonate is reabsorbed in the proximal tubule via secondary active Na⁺-H⁺ exchange and carbonic anhydrase.",
        "isTrue": true,
        "rationale": "Of ~4,320 mEq/day filtered HCO₃⁻, 80–90% (85%) is reabsorbed in the PCT via secondary active Na⁺-H⁺ exchange, carbonic anhydrase, and basolateral Na⁺-HCO₃⁻ cotransport. (Trap-word check: \"80–90%\" — accurate; TAL reabsorbs 10%, DCT/CD ~4.9%.)"
      },
      {
        "id": "urs_phy_l3_4_mtf_5_e",
        "label": "E",
        "text": "The medullary collecting duct is permeable to urea, allowing urea recirculation into the medullary interstitium and thin Loop of Henle to maintain medullary hyperosmolarity.",
        "isTrue": true,
        "rationale": "While segments from TAL to cortical CD are impermeable to urea, the medullary CD is urea-permeable, trapping urea in the medulla via recirculation into the interstitium and thin LoH. (Trap-word check: \"medullary collecting duct is permeable to urea\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which pair of solutes BEST matches these two tubular flu — Chloride and sodium",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a renal micropuncture experiment in a healthy mammal, fluid is sampled sequentially along the length of the proximal convoluted tubule (PCT) and compared with simultaneous plasma concentrations (TF/P ratio). One solute demonstrates a progressive rise in its TF/P ratio above 1.0 along the PCT despite substantial passive reabsorption in the late PCT, while another solute maintains a TF/P ratio close to 1.0 throughout the entire PCT.",
    "question": "Which pair of solutes BEST matches these two tubular fluid-to-plasma (TF/P) profiles respectively?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Glucose and creatinine",
        "rationale": "Incorrect. Glucose is reabsorbed much faster than water (TF/P < 1, approaching 0), while creatinine is secreted/not reabsorbed (TF/P > 1) — neither maintains a TF/P of 1.0."
      },
      {
        "letter": "B",
        "text": "Bicarbonate and potassium",
        "rationale": "Incorrect. Bicarbonate is preferentially reabsorbed faster than water in the early PCT (TF/P < 1), not > 1."
      },
      {
        "letter": "C",
        "text": "Amino acids and osmolarity",
        "rationale": "Incorrect. Amino acids are actively reabsorbed faster than water (TF/P < 1), though osmolarity does stay ~1.0."
      },
      {
        "letter": "D",
        "text": "Chloride and sodium",
        "rationale": "Correct. In the early PCT, Na⁺ is reabsorbed with HCO₃⁻ and organic solutes while Cl⁻ is left behind, raising luminal Cl⁻ concentration (TF/P > 1, rising to ~140 vs 105 mEq/L in plasma) before passive Cl⁻ reabsorption in the late PCT; meanwhile, Na⁺ and water are reabsorbed isosmotically so Na⁺ TF/P remains ~1.0."
      }
    ],
    "clinicalPearl": "Along the PCT, solutes with TF/P < 1 (glucose, amino acids, HCO₃⁻, Pi) are reabsorbed faster than water, TF/P = 1 (Na⁺, K⁺, osmolarity) matches water reabsorption, and TF/P > 1 (Cl⁻, urea, inulin, creatinine, PAH) lags behind water or is secreted."
  },
  {
    "id": "urs_phy_l3_4_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which transporter pair BEST accounts for apical uptake a — SGLT1 (2 Na⁺ : 1 glucose) and GLUT1",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old man with type 2 diabetes mellitus is prescribed an oral medication that selectively blocks apical glucose reabsorption in the S1 and S2 segments of the proximal convoluted tubule, inducing glycosuria. Despite complete pharmacological inhibition of this transporter, a small fraction of filtered glucose (~10%) is still salvaged further downstream in the S3 segment of the proximal tubule.",
    "question": "Which transporter pair BEST accounts for apical uptake and basolateral exit of glucose in the S3 segment?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "SGLT1 (2 Na⁺ : 1 glucose) and GLUT1",
        "rationale": "Correct. The S3 segment (outer medulla) expresses high-affinity, low-capacity SGLT1 (Km 0.35 mM; 2 Na⁺ : 1 glucose stoichiometry; transports glucose and galactose) on the apical membrane paired with low-capacity, high-affinity GLUT1 on the basolateral membrane to reclaim the remaining ~10%."
      },
      {
        "letter": "B",
        "text": "SGLT2 (2 Na⁺ : 1 glucose) and GLUT1",
        "rationale": "Incorrect. SGLT2 does not have a 2 Na⁺ : 1 glucose stoichiometry and is not paired with GLUT1 in the S3 segment."
      },
      {
        "letter": "C",
        "text": "SGLT1 (1 Na⁺ : 1 glucose) and GLUT2",
        "rationale": "Incorrect. SGLT1 uses 2 Na⁺ per glucose (not 1:1) and pairs with GLUT1 rather than GLUT2."
      },
      {
        "letter": "D",
        "text": "SGLT2 (1 Na⁺ : 1 glucose) and GLUT2",
        "rationale": "Incorrect. SGLT2 (1 Na⁺ : 1 glucose) paired with basolateral GLUT2 operates in the S1/S2 segments of the outer cortex, reabsorbing ~90% of filtered glucose."
      }
    ],
    "clinicalPearl": "SGLT2 (S1/S2, 1 Na⁺:1 glucose, + GLUT2) handles ~90% of glucose reabsorption, whereas SGLT1 (S3, 2 Na⁺:1 glucose, + GLUT1) acts as a high-affinity scavenger for the remaining ~10%."
  },
  {
    "id": "urs_phy_l3_4_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which mechanism BEST explains this splay phenomenon — Nephron heterogeneity and low affinity of",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old woman with poorly controlled diabetes undergoes a glucose titration study. Her clinician observes that glucose begins to appear in her urine (renal threshold) at a filtered glucose load noticeably lower than the calculated theoretical transport maximum (Tm ~375 mg/min), producing a rounded curve (\"splay\") between the threshold and saturation.",
    "question": "Which mechanism BEST explains this splay phenomenon?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Saturable GLUT2 transport across the glomerular basement membrane",
        "rationale": "Incorrect. Glomerular filtration is passive ultrafiltration, not GLUT2-mediated transport."
      },
      {
        "letter": "B",
        "text": "Nephron heterogeneity and low affinity of the Na⁺-glucose cotransporter",
        "rationale": "Correct. Splay occurs because (1) individual nephrons differ in their physical dimensions and Tm (nephron heterogeneity, so some saturate earlier than the population mean) and (2) the low affinity of the Na⁺-glucose cotransporter means carriers are not 100% saturated right up to Tm."
      },
      {
        "letter": "C",
        "text": "Passive paracellular back-leak of glucose in the late proximal tubule",
        "rationale": "Incorrect. Glucose is not lost by paracellular back-leak in the late PCT; splay is a carrier-kinetics and nephron-heterogeneity phenomenon."
      },
      {
        "letter": "D",
        "text": "Active tubular secretion of glucose in the S3 segment",
        "rationale": "Incorrect. Glucose is freely filtered and reabsorbed, not actively secreted in S3."
      }
    ],
    "clinicalPearl": "Renal glucose splay—causing glycosuria before whole-kidney Tm (~375 mg/min) is reached—reflects nephron heterogeneity and low transporter affinity."
  },
  {
    "id": "urs_phy_l3_4_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which transport process is MOST directly driven by these — Passive paracellular NaCl reabsorption",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In the late proximal convoluted tubule (Phase 2 of PCT reabsorption), most filtered glucose, amino acids, and bicarbonate have already been reclaimed, leaving a luminal fluid rich in chloride (~140 mEq/L compared with ~105 mEq/L in peritubular plasma). This luminal composition reverses the transepithelial potential difference from slightly lumen-negative to lumen-positive.",
    "question": "Which transport process is MOST directly driven by these late-PCT gradients?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Secondary active Na⁺-glucose cotransport across the apical membrane",
        "rationale": "Incorrect. Na⁺-glucose cotransport occurs predominantly in Phase 1 (early PCT, S1/S2), where glucose is still abundant."
      },
      {
        "letter": "B",
        "text": "Primary active H⁺-ATPase secretion into the lumen",
        "rationale": "Incorrect. Primary active H⁺-ATPase secretion is a feature of collecting duct intercalated cells, not the late PCT."
      },
      {
        "letter": "C",
        "text": "Passive paracellular NaCl reabsorption",
        "rationale": "Correct. In Phase 2 (late PCT), the steep luminal-to-plasma Cl⁻ concentration gradient drives passive paracellular Cl⁻ exit, creating a lumen-positive potential difference that in turn drives passive paracellular Na⁺ reabsorption (accounting for 1/3 to 2/3 of late-PCT NaCl reabsorption)."
      },
      {
        "letter": "D",
        "text": "Facilitated diffusion of urea via apical aquaporins",
        "rationale": "Incorrect. Aquaporins transport water, not urea."
      }
    ],
    "clinicalPearl": "Early PCT (Phase 1) preferentially reabsorbs essential nutrients and HCO₃⁻, which raises luminal Cl⁻ and sets up passive paracellular NaCl reabsorption in the late PCT (Phase 2)."
  },
  {
    "id": "urs_phy_l3_4_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which combination of permeability properties MOST accura — Thin descending: water-permeable, solute-i",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student is comparing tubular fluid osmolarity along different segments of a juxtamedullary nephron in a dehydrated individual. Fluid entering the thin descending limb of the Loop of Henle is isosmotic (~300 mOsm), reaches ~1,200 mOsm at the hairpin bend, and then falls to ~100 mOsm as it exits the thick ascending limb into the early distal convoluted tubule.",
    "question": "Which combination of permeability properties MOST accurately accounts for the osmolarity change in the thin descending limb versus the thick ascending limb?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Thin descending: water-permeable, active NaCl secretion; Thick ascending: water-permeable, passive NaCl reabsorption",
        "rationale": "Incorrect. The thin descending limb has few mitochondria and does not actively secrete NaCl, and the TAL is impermeable to water."
      },
      {
        "letter": "B",
        "text": "Thin descending: water-impermeable, active urea uptake; Thick ascending: water-impermeable, passive urea exit",
        "rationale": "Incorrect. The thin descending limb is highly water-permeable, and the TAL is impermeable to urea."
      },
      {
        "letter": "C",
        "text": "Thin descending: solute-permeable, water-impermeable; Thick ascending: water-permeable, solute-impermeable",
        "rationale": "Incorrect. This completely reverses the permeability profiles of the two limbs."
      },
      {
        "letter": "D",
        "text": "Thin descending: water-permeable, solute-impermeable; Thick ascending: water-impermeable, active NaCl reabsorption",
        "rationale": "Correct. The thin descending limb is highly permeable to H₂O and impermeable to solutes (passive water exit concentrates filtrate to ~1,200 mOsm), whereas the thick ascending limb is impermeable to H₂O and actively reabsorbs Na⁺, Cl⁻, and K⁺ via NKCC2 (diluting filtrate to ~100 mOsm)."
      }
    ],
    "clinicalPearl": "The thin descending limb concentrates filtrate (~1,200 mOsm) via passive water exit, while the water-impermeable TAL dilutes filtrate (~100 mOsm) via active NKCC2 solute transport."
  },
  {
    "id": "urs_phy_l3_4_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which mechanism BEST explains why furosemide increases u — Abolition of the ROMK-dependent lumen-posi",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old man with congestive heart failure is started on intravenous furosemide, which inhibits the apical NKCC2 cotransporter in the thick ascending limb (TAL) of the Loop of Henle. Over the next several days, laboratory tests show not only increased urinary sodium and potassium excretion, but also markedly increased urinary excretion of calcium and magnesium.",
    "question": "Which mechanism BEST explains why furosemide increases urinary Ca²⁺ and Mg²⁺ excretion?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Abolition of the ROMK-dependent lumen-positive potential difference in the TAL",
        "rationale": "Correct. In the TAL, NKCC2 uptake plus K⁺ recycling back to the lumen via apical ROMK channels generates a +10 mV lumen-positive PD that drives paracellular reabsorption of Ca²⁺ (20%) and Mg²⁺ (50–70%) through claudin-16/19; inhibiting NKCC2 collapses this lumen-positive voltage, causing hypercalciuria and hypermagnesuria."
      },
      {
        "letter": "B",
        "text": "Activation of apical calcium-sensing receptors (CaSR) in the collecting duct",
        "rationale": "Incorrect. Apical CaSR in the collecting duct inhibits water reabsorption and acidifies urine to reduce stone risk, rather than mediating furosemide-induced calciuria/magnesuria."
      },
      {
        "letter": "C",
        "text": "Direct inhibition of apical TRPV5 and TRPM6 channels in the distal convoluted tubule",
        "rationale": "Incorrect. TRPV5 and TRPM6 mediate transcellular Ca²⁺ and Mg²⁺ reabsorption in the DCT, not the site of furosemide action."
      },
      {
        "letter": "D",
        "text": "Downregulation of intracellular calbindin D-28k in the proximal tubule",
        "rationale": "Incorrect. Calbindin D-28k functions in DCT transcellular Ca²⁺ transport, not PCT paracellular transport, and is not the target of furosemide."
      }
    ],
    "clinicalPearl": "Loop diuretics block NKCC2 in the TAL, abolishing the +10 mV lumen-positive potential and causing urinary wasting of both Ca²⁺ and Mg²⁺."
  },
  {
    "id": "urs_phy_l3_4_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which enzyme is MOST likely inhibited in this patient — 11β-hydroxysteroid dehydrogenase type 2 (1",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old man presents with hypertension, hypokalaemia, and suppressed plasma aldosterone levels after consuming large amounts of natural liquorice over several months. Liquorice inhibits a key intracellular enzyme in the late distal convoluted tubule (DCT2) and collecting duct principal cells, allowing endogenous cortisol to bind and activate the mineralocorticoid receptor (MR) unchecked.",
    "question": "Which enzyme is MOST likely inhibited in this patient?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Carbonic anhydrase IV",
        "rationale": "Incorrect. Carbonic anhydrase catalyzes H₂CO₃ interconversion in bicarbonate reabsorption, not cortisol metabolism."
      },
      {
        "letter": "B",
        "text": "11β-hydroxysteroid dehydrogenase type 2 (11β-HSD2)",
        "rationale": "Correct. 11β-HSD2 in DCT2, connecting tubule, and collecting duct principal cells converts active cortisol into inactive cortisone so that cortisol cannot activate the mineralocorticoid receptor; inhibiting it mimics aldosterone excess (Na⁺ retention, hypertension, K⁺ wasting)."
      },
      {
        "letter": "C",
        "text": "Adenylyl cyclase",
        "rationale": "Incorrect. Adenylyl cyclase generates cAMP in response to hormones such as PTH and ADH, not cortisol inactivation."
      },
      {
        "letter": "D",
        "text": "Na⁺/K⁺-ATPase",
        "rationale": "Incorrect. Na⁺/K⁺-ATPase maintains the basolateral Na⁺ gradient across tubular cells and does not metabolize cortisol."
      }
    ],
    "clinicalPearl": "Principal cells rely on 11β-HSD2 to convert cortisol to cortisone, keeping the mineralocorticoid receptor selective for aldosterone."
  },
  {
    "id": "urs_phy_l3_4_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which combination of physiological factors MOST effectiv — Insulin and β₂-adrenergic agonists",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old man with chronic kidney disease presents to the emergency department with peaked T waves on ECG and a serum potassium of 6.8 mEq/L. To rapidly stabilize his serum potassium by shifting K⁺ from the extracellular fluid into cells before definitive renal removal, the attending physician administers an intravenous infusion together with an inhaled bronchodilator.",
    "question": "Which combination of physiological factors MOST effectively shifts K⁺ into cells to lower serum K⁺?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Hyperglycaemia and α-adrenergic agonists",
        "rationale": "Incorrect. Hyperglycaemia and α-agonists both promote K⁺ efflux from cells, increasing serum K⁺."
      },
      {
        "letter": "B",
        "text": "Strenuous exercise and increased plasma osmolality",
        "rationale": "Incorrect. Exercise and increased plasma osmolality shift K⁺ out of cells into the ECF, elevating serum K⁺."
      },
      {
        "letter": "C",
        "text": "Insulin and β₂-adrenergic agonists",
        "rationale": "Correct. Insulin, β₂-adrenergic agonists, alkalosis, and α-antagonists drive K⁺ into cells, acutely lowering serum K⁺."
      },
      {
        "letter": "D",
        "text": "Metabolic acidosis and β-adrenergic blockers",
        "rationale": "Incorrect. Both metabolic acidosis and β-blockers shift K⁺ out of cells, raising serum K⁺."
      }
    ],
    "clinicalPearl": "Serum K⁺ is acutely lowered (shifted into cells) by insulin, β₂-agonists, alkalosis, and α-antagonists, whereas acidosis, β-blockers, α-agonists, hyperglycaemia, hyperosmolality, and exercise shift K⁺ out of cells."
  },
  {
    "id": "urs_phy_l3_4_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which pharmacological or physiological agent shares the  — Clonidine",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old university student attends a late-night celebration and consumes several alcoholic beverages. Within an hour, he notices frequent passage of large volumes of pale, dilute urine despite having normal serum sodium before drinking.",
    "question": "Which pharmacological or physiological agent shares the SAME directional effect on antidiuretic hormone (ADH) secretion as alcohol?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Cyclophosphamide",
        "rationale": "Incorrect. Cyclophosphamide increases ADH release/action."
      },
      {
        "letter": "B",
        "text": "Morphine",
        "rationale": "Incorrect. Morphine stimulates (increases) ADH secretion, promoting water retention."
      },
      {
        "letter": "C",
        "text": "Nicotine",
        "rationale": "Incorrect. Nicotine stimulates (increases) ADH secretion."
      },
      {
        "letter": "D",
        "text": "Clonidine",
        "rationale": "Correct. Alcohol, clonidine, and haloperidol (along with decreased plasma osmolarity and increased blood volume/blood pressure) all decrease ADH secretion, producing dilute urine (water diuresis)."
      }
    ],
    "clinicalPearl": "ADH secretion is inhibited by ↓ osmolarity, ↑ blood volume/BP, alcohol, clonidine, and haloperidol, and stimulated by ↑ osmolarity, ↓ blood volume/BP, nausea, hypoxia, morphine, nicotine, and cyclophosphamide."
  },
  {
    "id": "urs_phy_l3_4_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which mechanism BEST describes how urea contributes to m — Passive diffusion of urea out of the medul",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A renal physiologist evaluates how the kidney maintains the steep corticomedullary osmotic gradient required to produce concentrated urine during water deprivation. Approximately 50% of filtered urea is reabsorbed in the proximal convoluted tubule, while segments from the thick ascending limb through the cortical collecting duct are impermeable to urea.",
    "question": "Which mechanism BEST describes how urea contributes to medullary hyperosmolarity in the inner medulla?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Passive diffusion of urea out of the medullary collecting duct into the interstitium and recirculation into the thin Loop of Henle",
        "rationale": "Correct. The medullary collecting duct is permeable to urea; ADH-driven water reabsorption concentrates luminal urea, which then diffuses into the medullary interstitium and re-enters the thin Loop of Henle (urea recirculation), trapping urea in the medulla to build medullary hyperosmolarity."
      },
      {
        "letter": "B",
        "text": "Active secretion of urea by thick ascending limb NKCC2 transporters",
        "rationale": "Incorrect. The thick ascending limb is impermeable to urea, and NKCC2 transports Na⁺, K⁺, and 2 Cl⁻."
      },
      {
        "letter": "C",
        "text": "Primary active urea uptake across the early distal convoluted tubule via NCC",
        "rationale": "Incorrect. The early DCT is impermeable to urea, and NCC transports NaCl."
      },
      {
        "letter": "D",
        "text": "Impermeability of the medullary collecting duct to urea, forcing complete urinary excretion",
        "rationale": "Incorrect. The medullary collecting duct is permeable (not impermeable) to urea."
      }
    ],
    "clinicalPearl": "Urea recirculation from the urea-permeable medullary collecting duct into the medullary interstitium and thin Loop of Henle traps urea in the medulla to sustain hyperosmolarity."
  },
  {
    "id": "urs_phy_l3_4_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which sequence of transporters and intracellular protein — Apical TRPV5 → intracellular calbindin D-2",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old woman with primary hyperparathyroidism has elevated serum parathyroid hormone (PTH), which acts on the distal convoluted tubule (DCT) to enhance calcium conservation. Unlike the proximal tubule and thick ascending limb where calcium is reabsorbed paracellularly, the DCT accounts for ~10% of filtered Ca²⁺ reabsorption via a tightly regulated transcellular pathway.",
    "question": "Which sequence of transporters and intracellular proteins MOST accurately mediates PTH-stimulated Ca²⁺ reabsorption in the DCT?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Apical ENaC → intracellular 11β-HSD2 → basolateral GLUT2",
        "rationale": "Incorrect. ENaC and 11β-HSD2 belong to collecting duct principal cells for Na⁺/aldosterone handling; GLUT2 is in the PCT."
      },
      {
        "letter": "B",
        "text": "Apical TRPV5 → intracellular calbindin D-28k → basolateral NCX1 and PMCA4",
        "rationale": "Correct. In the DCT, Ca²⁺ enters across the apical membrane via TRPV5 channels, binds intracellular calbindin D-28k for cytosolic transport, and exits across the basolateral membrane via the Na⁺-Ca²⁺ exchanger (NCX1) and Ca²⁺-ATPase (PMCA4), stimulated by PTH via adenylate cyclase/↑ cAMP."
      },
      {
        "letter": "C",
        "text": "Apical NaPi-IIa → intracellular claudin-16 → basolateral NBCe1",
        "rationale": "Incorrect. NaPi-IIa transports phosphate in the PCT, and claudin-16 mediates paracellular Ca²⁺/Mg²⁺ transport in the TAL."
      },
      {
        "letter": "D",
        "text": "Apical TRPM6 → intracellular carbonic anhydrase → basolateral NKCC2",
        "rationale": "Incorrect. TRPM6 transports Mg²⁺ in the DCT, and NKCC2 is an apical transporter in the TAL."
      }
    ],
    "clinicalPearl": "DCT Ca²⁺ reabsorption (~10%) is uniquely transcellular and PTH-regulated via apical TRPV5, intracellular calbindin D-28k, and basolateral NCX1/PMCA4."
  },
  {
    "id": "urs_phy_l3_4_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which apical channel in the DCT is MOST directly regulat — TRPM6",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old man receiving an epidermal growth factor (EGF) receptor inhibitor for metastatic colorectal cancer develops symptomatic hypomagnesaemia due to renal magnesium wasting. Normally, 70–80% of plasma Mg²⁺ is freely filtered, with 50–70% reabsorbed paracellularly in the thick ascending limb via claudin-16/19 and a final ~10% fine-tuned transcellularly in the distal convoluted tubule (DCT).",
    "question": "Which apical channel in the DCT is MOST directly regulated by EGF to mediate transcellular Mg²⁺ reabsorption?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "ENaC",
        "rationale": "Incorrect. ENaC mediates apical Na⁺ entry in late DCT/collecting duct principal cells."
      },
      {
        "letter": "B",
        "text": "TRPV5",
        "rationale": "Incorrect. TRPV5 is the apical transcellular Ca²⁺ channel in the DCT, not the Mg²⁺ channel."
      },
      {
        "letter": "C",
        "text": "TRPM6",
        "rationale": "Correct. Fine-tuning of the final ~10% of filtered Mg²⁺ occurs transcellularly in the DCT via the apical TRPM6 channel (regulated by EGF, alongside the Kv1.1 channel)."
      },
      {
        "letter": "D",
        "text": "ROMK",
        "rationale": "Incorrect. ROMK is the apical K⁺ recycling channel in the TAL (and K⁺ secretory channel in CD)."
      }
    ],
    "clinicalPearl": "The TAL is the major site of Mg²⁺ reabsorption (50–70%, paracellular via claudin-16/19), whereas the DCT fine-tunes ~10% transcellularly via EGF-regulated apical TRPM6."
  },
  {
    "id": "urs_phy_l3_4_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which mechanism BEST explains her phosphaturia — PTH activates adenylyl cyclase (increasing",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old woman with a parathyroid adenoma exhibits serum calcium of 11.6 mg/dL, low serum phosphate, and markedly elevated urinary cyclic AMP (cAMP) and urinary phosphate excretion. Normally, ~7,000 mg/day of phosphate is filtered, with ~80% reabsorbed transcellularly in the proximal tubule via NaPi-IIa and ~10% in the DCT.",
    "question": "Which mechanism BEST explains her phosphaturia?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "PTH stimulates proximal tubular NaPi-IIa expression, raising the phosphate transport maximum (Tm)",
        "rationale": "Incorrect. PTH inhibits (not stimulates) PCT Na⁺-Pi cotransport and lowers (not raises) phosphate Tm."
      },
      {
        "letter": "B",
        "text": "PTH blocks paracellular phosphate reabsorption through claudin-16 in the thick ascending limb",
        "rationale": "Incorrect. Claudin-16 mediates paracellular Ca²⁺ and Mg²⁺ transport in the TAL, not phosphate reabsorption."
      },
      {
        "letter": "C",
        "text": "PTH converts urinary HPO₄²⁻ into HCO₃⁻ via apical carbonic anhydrase",
        "rationale": "Incorrect. HPO₄²⁻ buffers secreted H⁺ to form H₂PO₄⁻ (urinary titratable acid); carbonic anhydrase acts on H₂CO₃/HCO₃⁻."
      },
      {
        "letter": "D",
        "text": "PTH activates adenylyl cyclase (increasing urinary cAMP) to inhibit PCT Na⁺-Pi cotransport, lowering phosphate Tm",
        "rationale": "Correct. PTH binds PCT receptors to activate adenylyl cyclase (↑ urinary cAMP), inhibiting apical Na⁺-Pi cotransport (NaPi-IIa), decreasing phosphate Tm, and causing phosphaturia."
      }
    ],
    "clinicalPearl": "PTH decreases the renal phosphate Tm via adenylyl cyclase/↑ cAMP in the PCT (inhibiting NaPi-IIa), producing phosphaturia and elevated urinary cAMP."
  },
  {
    "id": "urs_phy_l3_4_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which factor in this patient MOST directly stimulates re — Decreased ECF volume, increased angiotensi",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with severe vomiting and volume contraction develops hypokalaemia and elevated plasma angiotensin II and aldosterone levels. Arterial blood gas analysis reveals a persistent metabolic alkalosis maintained by enhanced renal bicarbonate reclamation. Normally, ~4,320 mEq/day of HCO₃⁻ is filtered and 80–90% is reabsorbed in the proximal tubule.",
    "question": "Which factor in this patient MOST directly stimulates renal H⁺ secretion and HCO₃⁻ reabsorption?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Decreased ECF volume, increased angiotensin II, increased aldosterone, and hypokalaemia",
        "rationale": "Correct. H⁺ secretion and HCO₃⁻ reabsorption are stimulated by ↑ PCO₂, ↑ H⁺/↓ HCO₃⁻, ↓ ECF volume, ↑ angiotensin II, ↑ aldosterone, and hypokalaemia."
      },
      {
        "letter": "B",
        "text": "Decreased PCO₂, increased plasma HCO₃⁻, and inhibition of carbonic anhydrase",
        "rationale": "Incorrect. Lower PCO₂ and carbonic anhydrase inhibition decrease H⁺ secretion and HCO₃⁻ reabsorption."
      },
      {
        "letter": "C",
        "text": "Inhibition of proximal tubular Na⁺-H⁺ exchange and basolateral Na⁺-HCO₃⁻ cotransport",
        "rationale": "Incorrect. Inhibiting NHE3 (Na⁺-H⁺ exchange) and basolateral Na⁺-HCO₃⁻ cotransport impairs the 95% secondary active pathway of HCO₃⁻ reabsorption."
      },
      {
        "letter": "D",
        "text": "Increased ECF volume, decreased PCO₂, and hyperkalaemia",
        "rationale": "Incorrect. Increased ECF volume, decreased PCO₂, and hyperkalaemia suppress (rather than stimulate) H⁺ secretion and HCO₃⁻ reabsorption."
      }
    ],
    "clinicalPearl": "Renal H⁺ secretion and HCO₃⁻ reabsorption are increased by ↑ PCO₂, ↓ ECF volume, ↑ Ang II, ↑ aldosterone, and hypokalaemia—explaining why volume-depleted, hypokalaemic patients maintain metabolic alkalosis."
  },
  {
    "id": "urs_phy_l3_4_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Which tubular segment and apical transporter are the PRI — Early distal convoluted tubule (DCT1) — NC",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old woman with essential hypertension is initiated on hydrochlorothiazide, a diuretic that inhibits electroneutral NaCl reabsorption in the nephron segment containing the highest mitochondrial density and virtual impermeability to water and urea.",
    "question": "Which tubular segment and apical transporter are the PRIMARY target of hydrochlorothiazide?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Collecting duct principal cell — mineralocorticoid receptor / ENaC",
        "rationale": "Incorrect. The collecting duct is the site of action of K⁺-sparing diuretics (spironolactone)."
      },
      {
        "letter": "B",
        "text": "Early distal convoluted tubule (DCT1) — NCC cotransporter",
        "rationale": "Correct. Hydrochlorothiazide (thiazide diuretic) inhibits the apical Na⁺-Cl⁻ cotransporter (NCC) in the early distal convoluted tubule (DCT1), which is the most mitochondria-rich segment and is virtually impermeable to H₂O and urea."
      },
      {
        "letter": "C",
        "text": "Proximal convoluted tubule — carbonic anhydrase / NHE3",
        "rationale": "Incorrect. The PCT is the site of action of carbonic anhydrase inhibitors (acetazolamide) and osmotic diuretics (mannitol)."
      },
      {
        "letter": "D",
        "text": "Thick ascending limb of the Loop of Henle — NKCC2",
        "rationale": "Incorrect. The TAL (NKCC2) is the site of action of loop diuretics (furosemide)."
      }
    ],
    "clinicalPearl": "Classic diuretic sites: acetazolamide (PCT), mannitol (PCT/descending LoH), furosemide (TAL NKCC2), hydrochlorothiazide (early DCT NCC), and spironolactone (CD). ---"
  },
  {
    "id": "urs_phy_l3_4_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Proximal Tubule Glucose Handling & Splay",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare SGLT2 and SGLT1 in the proximal tubule across the following four parameters: tubular segment, percentage of filtered glucose reabsorbed, Na⁺ : glucose stoichiometry, and basolateral GLUT partner. (4 M)\n(b) Explain the two physiological mechanisms responsible for the splay phenomenon in the renal glucose titration curve. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) (4 M — 1 M per complete comparison row; 0.5 M per transporter fact):\nTubular segment (1 M): SGLT2 in S1/S2 (outer cortex) (0.5 M) vs SGLT1 in S3 (outer medulla) (0.5 M).\nPercentage of filtered glucose reabsorbed (1 M): SGLT2 reabsorbs ~90% (0.5 M) vs SGLT1 reabsorbs remaining ~10% (0.5 M).\nNa⁺ : glucose stoichiometry (1 M): SGLT2 = 1 Na⁺ : 1 glucose (glucose only) (0.5 M) vs SGLT1 = 2 Na⁺ : 1 glucose (glucose & galactose) (0.5 M).\nBasolateral GLUT partner (1 M): SGLT2 pairs with GLUT2 (high-capacity, low-affinity) (0.5 M) vs SGLT1 pairs with GLUT1 (low-capacity, high-affinity) (0.5 M).\nPart (b) (2 M — 1 M per mechanism):\nNephron heterogeneity (1 M): Different individual nephrons have different physical sizes and different transport maxima (Tm), so nephrons with lower Tm begin spilling glucose into urine before the whole-kidney Tm (~375 mg/min) is reached (1 M).\nLow affinity of the Na⁺-glucose cotransporter (1 M): Because the carrier has relatively low affinity (SGLT2 Km 1.6 mM), binding/saturation is not abrupt, allowing some glucose to escape reabsorption before full saturation (1 M).",
    "rubric": [
      {
        "id": "urs_phy_l3_4_seq_1_r1",
        "label": "Tubular segment : SGLT2 in S1/S2 (outer cortex) vs SGLT1 in S3 (outer medulla)",
        "marks": 1,
        "keywords": [
          "tubular",
          "segment",
          "sglt2",
          "sglt1"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r2",
        "label": "Percentage of filtered glucose reabsorbed : SGLT2 reabsorbs ~90% vs SGLT1 reabsorbs remaining ~10%",
        "marks": 1,
        "keywords": [
          "percentage",
          "filtered",
          "glucose",
          "reabsorbed",
          "sglt2",
          "reabsorbs"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r3",
        "label": "Na⁺ : glucose stoichiometry : SGLT2 = 1 Na⁺ : 1 glucose (glucose only) vs SGLT1 = 2 Na⁺ : 1 glucose (glucose & galactose)",
        "marks": 1,
        "keywords": [
          "glucose",
          "stoichiometry",
          "sglt2",
          "sglt1"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r4",
        "label": "Basolateral GLUT partner : SGLT2 pairs with GLUT2 (high-capacity, low-affinity) vs SGLT1 pairs with GLUT1 (low-capacity, high-affinity)",
        "marks": 1,
        "keywords": [
          "basolateral",
          "glut",
          "partner",
          "sglt2",
          "pairs",
          "glut2"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r5",
        "label": "Part (b) :",
        "marks": 2,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r6",
        "label": "Nephron heterogeneity : Different individual nephrons have different physical sizes and different transport maxima (Tm), so nephrons with lo",
        "marks": 1,
        "keywords": [
          "nephron",
          "heterogeneity",
          "different",
          "individual",
          "nephrons",
          "physical"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_1_r7",
        "label": "Low affinity of the Na⁺-glucose cotransporter : Because the carrier has relatively low affinity (SGLT2 Km 1.6 mM), binding/saturation is not",
        "marks": 1,
        "keywords": [
          "affinity",
          "-glucose",
          "cotransporter",
          "because",
          "carrier",
          "relatively"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "(PBQ): Loop of Henle Transport & Loop Diuretic Physiology",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 62-year-old man with decompensated heart failure is treated with intravenous furosemide. Three days later, his serum potassium, calcium, and magnesium levels have all decreased.\n(a) Describe the cellular transport mechanism in the thick ascending limb (TAL) of the Loop of Henle, explaining how the lumen-positive potential difference is generated and how furosemide causes urinary wasting of Ca²⁺ and Mg²⁺. (4 M)\n(b) Contrast the permeability properties and resulting tubular fluid osmolarity changes in the thin descending limb versus the thick ascending limb. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) (4 M — 1 M per point):\nApical NKCC2 uptake (1 M): Active reabsorption of ~25% filtered Na⁺, K⁺, and Cl⁻ via apical NKCC2 (1 Na⁺, 1 K⁺, 2 Cl⁻) driven by the basolateral Na⁺/K⁺-ATPase gradient (1 M).\nROMK K⁺ recycling & lumen-positive PD (1 M): K⁺ recycles back into the tubular lumen through apical ROMK channels, creating a lumen-positive potential difference (~+10 mV) (1 M).\nParacellular cation reabsorption (1 M): The lumen-positive PD repels cations, driving paracellular reabsorption of Ca²⁺ (20%), Mg²⁺ (50–70%), and Na⁺ through claudin-16 and claudin-19 (1 M).\nEffect of furosemide (1 M): Furosemide inhibits NKCC2, collapsing K⁺ recycling and abolishing the lumen-positive PD, thereby blocking paracellular Ca²⁺ and Mg²⁺ reabsorption (hypercalciuria and hypermagnesuria) (1 M).\nPart (b) (2 M — 1 M per limb):\nThin descending limb (1 M): Highly permeable to H₂O and impermeable to solutes (0.5 M); passive water exit concentrates tubular fluid to ~1,200 mOsm at the hairpin bend (0.5 M).\nThick ascending limb (1 M): Impermeable to H₂O with active NaCl reabsorption (0.5 M); dilutes tubular fluid to ~100 mOsm (\"diluting segment\") (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l3_4_seq_2_r1",
        "label": "Apical NKCC2 uptake : Active reabsorption of ~25% filtered Na⁺, K⁺, and Cl⁻ via apical NKCC2 (1 Na⁺, 1 K⁺, 2 Cl⁻) driven by the basolateral ",
        "marks": 1,
        "keywords": [
          "apical",
          "nkcc2",
          "uptake",
          "active",
          "reabsorption",
          "filtered"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r2",
        "label": "ROMK K⁺ recycling & lumen-positive PD : K⁺ recycles back into the tubular lumen through apical ROMK channels, creating a lumen-positive pote",
        "marks": 1,
        "keywords": [
          "romk",
          "recycling",
          "lumen-positive",
          "recycles",
          "back",
          "tubular"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r3",
        "label": "Paracellular cation reabsorption : The lumen-positive PD repels cations, driving paracellular reabsorption of Ca²⁺ (20%), Mg²⁺ (50–70%), and",
        "marks": 1,
        "keywords": [
          "paracellular",
          "cation",
          "reabsorption",
          "lumen-positive",
          "repels",
          "cations"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r4",
        "label": "Effect of furosemide : Furosemide inhibits NKCC2, collapsing K⁺ recycling and abolishing the lumen-positive PD, thereby blocking paracellula",
        "marks": 1,
        "keywords": [
          "effect",
          "furosemide",
          "inhibits",
          "nkcc2",
          "collapsing",
          "recycling"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r5",
        "label": "Part (b) :",
        "marks": 2,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r6",
        "label": "Thin descending limb : Highly permeable to H₂O and impermeable to solutes ; passive water exit concentrates tubular fluid to ~1,200 mOsm at ",
        "marks": 1,
        "keywords": [
          "thin",
          "descending",
          "limb",
          "highly",
          "permeable",
          "impermeable"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_2_r7",
        "label": "Thick ascending limb : Impermeable to H₂O with active NaCl reabsorption ; dilutes tubular fluid to ~100 mOsm (\"diluting segment\")",
        "marks": 1,
        "keywords": [
          "thick",
          "ascending",
          "limb",
          "impermeable",
          "active",
          "nacl"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Collecting Duct Cell Types & Potassium Homeostasis",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Distinguish the transport functions of principal cells and intercalated cells in the collecting duct, including the protective role of 11β-HSD2. (3 M)\n(b) List THREE factors that increase K⁺ secretion by collecting duct principal cells and THREE factors that shift K⁺ from the extracellular fluid into cells (lowering serum K⁺). (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) (3 M — 1 M per point):\nPrincipal cells (1 M): Reabsorb Na⁺ via apical ENaC, secrete K⁺ via apical K⁺ channels, and perform ADH-regulated H₂O reabsorption (1 M).\nRole of 11β-HSD2 (1 M): Expressed in late DCT (DCT2) and collecting duct principal cells; converts cortisol → cortisone so cortisol cannot inappropriately activate the mineralocorticoid receptor (MR) (1 M).\nIntercalated cells (1 M): Secrete H⁺ via primary active H⁺-ATPase, reabsorb K⁺ via apical H⁺,K⁺-ATPase, and reabsorb HCO₃⁻ (basolateral Cl⁻-HCO₃⁻ exchanger) (1 M).\nPart (b) (3 M — 0.5 M per correct factor, max 1.5 M per group):\nIncrease principal cell K⁺ secretion (any THREE, 0.5 M each = 1.5 M): High dietary K⁺ intake; aldosterone; alkalosis; increased distal tubular flow rate (max 1.5 M).\nShift K⁺ into cells / ↓ serum K⁺ (any THREE, 0.5 M each = 1.5 M): Insulin; β₂-adrenergic agonists; alkalosis; α-adrenergic antagonists (max 1.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l3_4_seq_3_r1",
        "label": "Part (a) :",
        "marks": 3,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_3_r2",
        "label": "Principal cells : Reabsorb Na⁺ via apical ENaC, secrete K⁺ via apical K⁺ channels, and perform ADH-regulated H₂O reabsorption",
        "marks": 1,
        "keywords": [
          "principal",
          "cells",
          "reabsorb",
          "apical",
          "enac",
          "secrete"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_3_r3",
        "label": "Role of 11β-HSD2 : Expressed in late DCT (DCT2) and collecting duct principal cells; converts cortisol → cortisone so cortisol cannot inappr",
        "marks": 1,
        "keywords": [
          "role",
          "-hsd2",
          "expressed",
          "late",
          "collecting",
          "duct"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_3_r4",
        "label": "Intercalated cells : Secrete H⁺ via primary active H⁺-ATPase, reabsorb K⁺ via apical H⁺,K⁺-ATPase, and reabsorb HCO₃⁻ (basolateral Cl⁻-HCO₃⁻",
        "marks": 1,
        "keywords": [
          "intercalated",
          "cells",
          "secrete",
          "primary",
          "active",
          "-atpase"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_3_r5",
        "label": "Increase principal cell K⁺ secretion (any THREE, 0.5 M each = 1.5 M): High dietary K⁺ intake; aldosterone; alkalosis; increased distal tubul",
        "marks": 1,
        "keywords": [
          "increase",
          "principal",
          "cell",
          "secretion",
          "high",
          "dietary"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_3_r6",
        "label": "Shift K⁺ into cells / ↓ serum K⁺ (any THREE, 0.5 M each = 1.5 M): Insulin; β₂-adrenergic agonists; alkalosis; α-adrenergic antagonists (max ",
        "marks": 1,
        "keywords": [
          "shift",
          "cells",
          "serum",
          "insulin",
          "-adrenergic",
          "agonists"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "(PBQ): Renal Calcium & Phosphate Regulation by PTH",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 48-year-old woman with primary hyperparathyroidism presents with hypercalcaemia, hypophosphataemia, and elevated urinary cAMP.\n(a) Outline the transcellular mechanism of Ca²⁺ reabsorption in the distal convoluted tubule (DCT) and state how PTH stimulates it. (3 M)\n(b) Explain how PTH regulates phosphate reabsorption in the proximal tubule and explain why filtered phosphate serves as an effective urinary titratable acid buffer. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) (3 M — 0.5 M to 1 M per step):\nApical entry (0.5 M): Ca²⁺ enters DCT cells via apical TRPV5 channels (0.5 M).\nIntracellular transport (0.5 M): Bound and shuttled across the cytoplasm by calbindin D-28k (0.5 M).\nBasolateral exit (1 M): Extruded into blood via basolateral NCX1 (Na⁺-Ca²⁺ exchanger) (0.5 M) and PMCA4 (Ca²⁺-ATPase) (0.5 M).\nPTH regulation (1 M): PTH stimulates this ~10% DCT transcellular Ca²⁺ reabsorption via adenylate cyclase / increased cAMP (1 M).\nPart (b) (3 M — 1 M per point):\nNormal PCT phosphate reabsorption (1 M): ~80% of filtered phosphate (~7,000 mg/day) is reabsorbed transcellularly in the PCT via apical NaPi-IIa (plus ~10% in DCT; ~10% excreted) (1 M).\nPTH action (1 M): PTH activates adenylyl cyclase (↑ urinary cAMP) to inhibit PCT Na⁺-Pi cotransport, decreasing phosphate Tm and causing phosphaturia (lowering serum phosphate) (1 M).\nUrinary titratable acid buffer (1 M): Unreabsorbed phosphate (HPO₄²⁻) combines with secreted H⁺ in the tubular lumen to form H₂PO₄⁻ (HPO₄²⁻ + H⁺ → H₂PO₄⁻), buffering urinary acid so H⁺ can be excreted (1 M).",
    "rubric": [
      {
        "id": "urs_phy_l3_4_seq_4_r1",
        "label": "Part (a) :",
        "marks": 3,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r2",
        "label": "Apical entry : Ca²⁺ enters DCT cells via apical TRPV5 channels",
        "marks": 0.5,
        "keywords": [
          "apical",
          "entry",
          "enters",
          "cells",
          "trpv5",
          "channels"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r3",
        "label": "Intracellular transport : Bound and shuttled across the cytoplasm by calbindin D-28k",
        "marks": 0.5,
        "keywords": [
          "intracellular",
          "transport",
          "bound",
          "shuttled",
          "across",
          "cytoplasm"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r4",
        "label": "Basolateral exit : Extruded into blood via basolateral NCX1 (Na⁺-Ca²⁺ exchanger) and PMCA4 (Ca²⁺-ATPase)",
        "marks": 1,
        "keywords": [
          "basolateral",
          "exit",
          "extruded",
          "blood",
          "ncx1",
          "pmca4"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r5",
        "label": "PTH regulation : PTH stimulates this ~10% DCT transcellular Ca²⁺ reabsorption via adenylate cyclase / increased cAMP",
        "marks": 1,
        "keywords": [
          "regulation",
          "stimulates",
          "transcellular",
          "reabsorption",
          "adenylate",
          "cyclase"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r6",
        "label": "Part (b) :",
        "marks": 3,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r7",
        "label": "Normal PCT phosphate reabsorption : ~80% of filtered phosphate (~7,000 mg/day) is reabsorbed transcellularly in the PCT via apical NaPi-IIa ",
        "marks": 1,
        "keywords": [
          "normal",
          "phosphate",
          "reabsorption",
          "filtered",
          "reabsorbed",
          "transcellularly"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r8",
        "label": "PTH action : PTH activates adenylyl cyclase (↑ urinary cAMP) to inhibit PCT Na⁺-Pi cotransport, decreasing phosphate Tm and causing phosphat",
        "marks": 1,
        "keywords": [
          "action",
          "activates",
          "adenylyl",
          "cyclase",
          "inhibit",
          "cotransport"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_4_r9",
        "label": "Urinary titratable acid buffer : Unreabsorbed phosphate (HPO₄²⁻) combines with secreted H⁺ in the tubular lumen to form H₂PO₄⁻ (HPO₄²⁻ + H⁺ ",
        "marks": 1,
        "keywords": [
          "urinary",
          "titratable",
          "acid",
          "buffer",
          "unreabsorbed",
          "phosphate"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l3_4_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-proximal-tubule-loop-of-henle-distal-tub",
    "lectureTitle": "LEC 3 & 4: Proximal Tubule, Loop of Henle & Distal Tubular Functions",
    "title": "Bicarbonate Reabsorption, Urea Recirculation & Diuretic Sites",
    "sourceTag": "UiTM URS · PHY LEC 3 & 4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the segmental percentages of filtered bicarbonate (HCO₃⁻) reabsorption along the nephron and list FOUR factors that increase renal H⁺ secretion and HCO₃⁻ reabsorption. (3 M)\n(b) Identify the primary tubular site of action of acetazolamide, furosemide, and hydrochlorothiazide, and explain how medullary collecting duct urea permeability maintains medullary hyperosmolarity. (3 M)",
    "totalMarks": 9.5,
    "modelAnswer": "Part (a) (3 M):\nSegmental HCO₃⁻ reabsorption (1 M total): PCT 80–90% (85%) (0.5 M), TAL 10%, and DCT/CD ~4.9% (5%) (0.5 M for both TAL and DCT/CD).\nFour factors increasing H⁺ secretion / HCO₃⁻ reabsorption (0.5 M each = 2 M; any FOUR): ↑ PCO₂; ↑ H⁺ / ↓ HCO₃⁻; ↓ ECF volume; ↑ angiotensin II; ↑ aldosterone; hypokalaemia (max 2 M).\nPart (b) (3 M):\nDiuretic sites (0.5 M each = 1.5 M): Acetazolamide → proximal convoluted tubule (PCT) (0.5 M); Furosemide → thick ascending limb (TAL / NKCC2) (0.5 M); Hydrochlorothiazide → early distal convoluted tubule (DCT1 / NCC) (0.5 M).\nMedullary urea recirculation (1.5 M): While segments from TAL to cortical CD are impermeable to urea (0.5 M), the medullary collecting duct is permeable to urea, allowing urea to diffuse into the medullary interstitium (0.5 M) and recirculate into the thin Loop of Henle, trapping urea in the medulla to maintain medullary hyperosmolarity (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l3_4_seq_5_r1",
        "label": "Part (a) :",
        "marks": 3,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_5_r2",
        "label": "Segmental HCO₃⁻ reabsorption : PCT 80–90% (85%) , TAL 10%, and DCT/CD ~4.9% (5%)",
        "marks": 1,
        "keywords": [
          "segmental",
          "reabsorption"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_5_r3",
        "label": "Four factors increasing H⁺ secretion / HCO₃⁻ reabsorption : ↑ PCO₂; ↑ H⁺ / ↓ HCO₃⁻; ↓ ECF volume; ↑ angiotensin II; ↑ aldosterone; hypokalae",
        "marks": 0.5,
        "keywords": [
          "four",
          "factors",
          "increasing",
          "secretion",
          "reabsorption",
          "volume"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_5_r4",
        "label": "Part (b) :",
        "marks": 3,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_5_r5",
        "label": "Diuretic sites : Acetazolamide → proximal convoluted tubule (PCT) ; Furosemide → thick ascending limb (TAL / NKCC2) ; Hydrochlorothiazide → ",
        "marks": 0.5,
        "keywords": [
          "diuretic",
          "sites",
          "acetazolamide",
          "proximal",
          "convoluted",
          "tubule"
        ]
      },
      {
        "id": "urs_phy_l3_4_seq_5_r6",
        "label": "Medullary urea recirculation : While segments from TAL to cortical CD are impermeable to urea , the medullary collecting duct is permeable t",
        "marks": 1.5,
        "keywords": [
          "medullary",
          "urea",
          "recirculation",
          "while",
          "segments",
          "cortical"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Water Balance, Urine Osmolarity, and Requirements for Urine Concentration",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding renal water balance and the basic requirements for concentrating urine:",
    "statements": [
      {
        "id": "urs_phy_l5_6_mtf_1_a",
        "label": "A",
        "text": "Normal daily urine volume is 0.5 to 1.5 L/day, and output below 0.5 L/day constitutes oliguria with insufficient fluid to excrete metabolites.",
        "isTrue": true,
        "rationale": "Normal urine output is 0.5–1.5 L/day; < 0.5 L/day is oliguria, which is insufficient to excrete metabolic wastes. (Trap-word check: \"< 0.5 L/day\" — exact threshold from lecture.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_1_b",
        "label": "B",
        "text": "The kidneys can regulate water excretion independently of solute excretion, producing urine osmolarity ranging from as low as 50 mOsm/L in water excess to 1,200–1,400 mOsm/L in water deficit.",
        "isTrue": true,
        "rationale": "In water excess (reduced ECF osmolarity), urine osmolarity falls as low as 50 mOsm/L; in water deficit (high ECF osmolarity), urine reaches 1,200–1,400 mOsm/L. (Trap-word check: \"50 mOsm/L\" and \"1,200–1,400 mOsm/L\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_1_c",
        "label": "C",
        "text": "Cortical (superficial) nephrons possess long Loops of Henle extending to the tip of the inner medulla and are the primary site of the countercurrent mechanism.",
        "isTrue": false,
        "trapWord": "Cortical (superficial",
        "rationale": "Juxtamedullary nephrons have long loops extending to the tip of the inner medulla and drive the countercurrent mechanism; cortical (superficial) nephrons have short loops reaching only the boundary between the outer and inner medulla. nephrons\" — swapped with juxtamedullary nephrons.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_1_d",
        "label": "D",
        "text": "The Loop of Henle functions as the countercurrent multiplier that creates the hypertonic medullary interstitium, whereas the vasa recta functions as the countercurrent exchanger that maintains it.",
        "isTrue": true,
        "rationale": "The Loop of Henle creates the hypertonic medullary interstitium (multiplier), while the U-shaped vasa recta preserves/maintains it (exchanger). (Trap-word check: \"creates\" vs \"maintains\" — exact functional distinction.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_1_e",
        "label": "E",
        "text": "In average daily water intake (~2,500 mL/day), metabolic water accounts for ~60% (1,500 mL) while beverages contribute only ~10% (250 mL).",
        "isTrue": false,
        "trapWord": "metabolic water accounts for ~60%\" — percentages reversed",
        "rationale": "Beverages provide 60% (1,500 mL), food provides 30% (750 mL), and metabolism provides 10% (250 mL) of the 2,500 mL/day average water intake."
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Countercurrent Exchanger (Vasa Recta), Urea Transporters, and Aquaporins",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the vasa recta, urea transport, and renal aquaporins:",
    "statements": [
      {
        "id": "urs_phy_l5_6_mtf_2_a",
        "label": "A",
        "text": "As blood flows down the descending vasa recta into the medulla, plasma becomes progressively hyperosmotic due to water diffusing out and solutes diffusing in.",
        "isTrue": true,
        "rationale": "In the descending (inlet) vasa recta, H₂O diffuses out and solutes diffuse in (plasma becomes hyperosmotic up to ~1,200 mOsm/L at the papilla); in the ascending (outlet) limb, solutes diffuse back into the interstitium and H₂O returns to blood. (Trap-word check: \"descending vasa recta\" and \"hyperosmotic\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_2_b",
        "label": "B",
        "text": "Rapid, high-velocity blood flow through the vasa recta is required to preserve the hypertonic medullary interstitium.",
        "isTrue": false,
        "trapWord": "Rapid, high-velocity blood flow\" — opposite of sluggish flow",
        "rationale": "Blood flow in the vasa recta is slow and sluggish to minimize solute washout from the medullary interstitium (and ADH further decreases medullary blood flow via V1 vasoconstriction)."
      },
      {
        "id": "urs_phy_l5_6_mtf_2_c",
        "label": "C",
        "text": "Urea transporters UT-A1 and UT-A3 facilitate urea diffusion out of the medullary collecting ducts, whereas UT-A2 facilitates urea diffusion into the thin descending Loop of Henle.",
        "isTrue": true,
        "rationale": "UT-A1 and UT-A3 mediate urea exit from the medullary collecting duct into the interstitium; UT-A2 mediates urea entry into the thin descending limb of the Loop of Henle. (Trap-word check: \"UT-A1 and UT-A3\" vs \"UT-A2\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_2_d",
        "label": "D",
        "text": "Aquaporin-1 (AQP1) is expressed on both apical and basolateral membranes of the S2/S3 proximal tubule, thin descending Loop of Henle, and vasa recta, and is not sensitive to ADH.",
        "isTrue": true,
        "rationale": "AQP1 is constitutively expressed (ADH-insensitive) on apical and basolateral membranes of S2/S3 PCT, thin descending LoH, and vasa recta. (Trap-word check: \"not sensitive to ADH\" — accurate for AQP1.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_2_e",
        "label": "E",
        "text": "ADH binds to V1 receptors on collecting duct principal cells to activate cAMP and PKA, causing insertion of AQP2 channels into the apical membrane.",
        "isTrue": false,
        "trapWord": "V1 receptors\" — swapped with V2 receptors",
        "rationale": "ADH acts on V2 receptors (not V1 receptors) in collecting duct principal cells to activate adenylate cyclase → ↑ cAMP → ↑ PKA → apical AQP2 insertion. V1 receptors mediate vascular smooth muscle vasoconstriction."
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Acid-Base Balance, Henderson-Hasselbalch Equation, and Chemical Buffers",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding acid-base homeostasis and chemical buffer systems:",
    "statements": [
      {
        "id": "urs_phy_l5_6_mtf_3_a",
        "label": "A",
        "text": "Normal arterial blood pH is tightly maintained between 7.35 and 7.45, while the pH range compatible with life is 6.8 to 8.0.",
        "isTrue": true,
        "rationale": "Normal arterial pH is 7.35–7.45 (venous/ISF ~7.35; intracellular < 7.4), and life is compatible only within pH 6.8–8.0. (Trap-word check: \"6.8 to 8.0\" — exact range.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_3_b",
        "label": "B",
        "text": "In the Henderson-Hasselbalch equation for the bicarbonate system (pK = 6.1), normal plasma [HCO₃⁻] of 24 mEq/L and PCO₂ of 40 mmHg yield a 20:1 ratio and a pH of 7.4.",
        "isTrue": true,
        "rationale": "pH = 6.1 + log(24 / [40 × 0.03]) = 6.1 + log(24 / 1.2) = 6.1 + log(20/1) = 6.1 + 1.3 = 7.4. (Trap-word check: \"20:1 ratio\" and \"pK = 6.1\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_3_c",
        "label": "C",
        "text": "Volatile acids from aerobic metabolism (CO₂) are handled by the lungs and kidneys, whereas non-volatile acids (sulphuric, phosphoric, lactic, and uric acids) are excreted by the kidneys.",
        "isTrue": true,
        "rationale": "Volatile acid (CO₂ + H₂O ↔ H₂CO₃ ↔ H⁺ + HCO₃⁻) is regulated by lungs and kidneys; non-volatile acids (sulphuric, phosphoric, lactic, uric) require renal excretion. (Trap-word check: \"non-volatile acids... excreted by the kidneys\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_3_d",
        "label": "D",
        "text": "Chemical buffer systems act within hours to days and permanently eliminate excess H⁺ from the body.",
        "isTrue": false,
        "trapWord": "hours to days\" and \"permanently eliminate\" — describes the renal mechanism, not chemical buffers",
        "rationale": "Chemical buffers are the first line of defense acting within seconds, and they are unable to remove H⁺ from the body (they only bind/tie up H⁺ temporarily until lungs/kidneys restore balance)."
      },
      {
        "id": "urs_phy_l5_6_mtf_3_e",
        "label": "E",
        "text": "The phosphate buffer system (pK 6.8) is the most important chemical buffer in the extracellular fluid (ECF) rather than in the intracellular fluid (ICF) or renal tubules.",
        "isTrue": false,
        "trapWord": "most important chemical buffer in the extracellular fluid\" — swapped with bicarbonate buffer",
        "rationale": "The bicarbonate buffer system (pK 6.1) is the most important buffer in ECF; the phosphate buffer system (pK 6.8) is more important in ICF and renal tubules where it is concentrated and pH is more acidic."
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Respiratory and Renal Mechanisms of Acid-Base Regulation",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning respiratory and renal mechanisms in acid-base regulation:",
    "statements": [
      {
        "id": "urs_phy_l5_6_mtf_4_a",
        "label": "A",
        "text": "Arterial CO₂ readily crosses the blood-brain barrier (BBB) to lower CSF pH and stimulate central chemoreceptors in the medulla, whereas H⁺ cannot cross the BBB.",
        "isTrue": true,
        "rationale": "CO₂ is highly diffusible across the BBB (stimulating central medullary chemoreceptors via ↓ CSF pH), whereas H⁺ cannot cross the BBB and acts on peripheral chemoreceptors (carotid and aortic bodies). (Trap-word check: \"H⁺ cannot cross the BBB\" — accurate.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_4_b",
        "label": "B",
        "text": "The compensatory respiratory response to metabolic acidosis is hypoventilation to conserve CO₂.",
        "isTrue": false,
        "trapWord": "hypoventilation\" — reversed direction",
        "rationale": "Metabolic acidosis triggers hyperventilation (exhaling more CO₂ to lower PCO₂); hypoventilation is the compensatory response to metabolic alkalosis."
      },
      {
        "id": "urs_phy_l5_6_mtf_4_c",
        "label": "C",
        "text": "Of approximately 4,320 mEq/day of filtered HCO₃⁻, ~85% is reabsorbed in the proximal tubule, ~10% in the thick ascending limb, and ~4.9% in the distal and collecting tubules.",
        "isTrue": true,
        "rationale": "Filtered HCO₃⁻ (~4,320 mEq/day) is reabsorbed 85% (3,672 mEq/day) in PCT, 10% (432 mEq/day) in TAL, ~4.9% (215 mEq/day) in DCT/CD, leaving only ~1 mEq/day excreted. (Trap-word check: \"85%... 10%... 4.9%\" — exact lecture figures.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_4_d",
        "label": "D",
        "text": "Reabsorption of filtered HCO₃⁻ via the Na⁺-H⁺ antiporter in the proximal tubule results in no net excretion of H⁺ into the urine.",
        "isTrue": true,
        "rationale": "Each H⁺ secreted via the Na⁺-H⁺ antiporter combines with filtered HCO₃⁻ (forming H₂CO₃ → H₂O + CO₂, which diffuses back into the cell), so there is no net secretion/excretion of H⁺. (Trap-word check: \"no net excretion of H⁺\" — key physiological principle.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_4_e",
        "label": "E",
        "text": "Intercalated cells in the late distal tubule and collecting tubule secrete H⁺ via primary active H⁺-ATPase and return newly formed HCO₃⁻ to blood via a basolateral Cl⁻-HCO₃⁻ exchanger.",
        "isTrue": true,
        "rationale": "Intercalated cells use primary active H⁺-ATPase to secrete H⁺ (concentrating H⁺ to form acidic urine) and export HCO₃⁻ into blood by basolateral antiport with Cl⁻. (Trap-word check: \"primary active H⁺-ATPase\" — distinguishes intercalated cells from PCT secondary active transport.)"
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Urinary Buffers and Acid-Base Disorders",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding urinary acid-base buffers and clinical acid-base disorders:",
    "statements": [
      {
        "id": "urs_phy_l5_6_mtf_5_a",
        "label": "A",
        "text": "Because the minimum achievable urine pH is 4.5, excess secreted H⁺ must combine with tubular buffers such as phosphate and ammonia to be excreted.",
        "isTrue": true,
        "rationale": "Once all filtered HCO₃⁻ has combined with H⁺, excess H⁺ cannot be excreted freely beyond the minimum urine pH of 4.5 and must bind phosphate, ammonia, or minor buffers (urate, citrate), generating new HCO₃⁻. (Trap-word check: \"minimum achievable urine pH is 4.5\" — exact value.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_5_b",
        "label": "B",
        "text": "In proximal tubular cells, glutamine metabolism yields 2 NH₄⁺ ions (secreted via the Na⁺-NH₄⁺ pump) and 2 new HCO₃⁻ ions that enter the blood.",
        "isTrue": true,
        "rationale": "Glutamine enters proximal tubular cells and is metabolized to 2 NH₄⁺ (secreted into lumen via Na⁺-NH₄⁺ pump, excreted as NH₄⁺ + Cl⁻) and 2 new HCO₃⁻ (reabsorbed into blood). (Trap-word check: \"2 NH₄⁺... and 2 new HCO₃⁻\" — exact stoichiometry.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_5_c",
        "label": "C",
        "text": "Collecting duct membranes are highly permeable to NH₄⁺ and impermeable to NH₃, enabling NH₄⁺ to diffuse freely into the tubular lumen.",
        "isTrue": false,
        "trapWord": "permeable to NH₄⁺ and impermeable to NH₃\" — permeabilities reversed",
        "rationale": "Collecting ducts are permeable to NH₃ (which diffuses easily into the lumen to combine with secreted H⁺) and less permeable to NH₄⁺ (which becomes trapped in the lumen as NH₄⁺ + Cl⁻)."
      },
      {
        "id": "urs_phy_l5_6_mtf_5_d",
        "label": "D",
        "text": "Diabetic ketoacidosis, diarrhoea, renal failure, shock, and sepsis are causes of metabolic acidosis.",
        "isTrue": true,
        "rationale": "All five conditions (DKA, diarrhoea, renal failure, shock, sepsis) are listed causes of metabolic acidosis (pH < 7.35, [HCO₃⁻] < 24 mM). (Trap-word check: all five match the lecture chart.)"
      },
      {
        "id": "urs_phy_l5_6_mtf_5_e",
        "label": "E",
        "text": "Vomiting and K⁺-wasting diuretics typically cause respiratory alkalosis.",
        "isTrue": false,
        "trapWord": "respiratory alkalosis\" — should be metabolic alkalosis",
        "rationale": "Vomiting and K⁺-wasting diuretics cause metabolic alkalosis (pH > 7.45, [HCO₃⁻] > 24 mM); respiratory alkalosis is caused by hyperventilation, hypoxia, anxiety, or high altitude."
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which vascular property of the vasa recta BEST explains  — Slow, sluggish blood flow combined with pa",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 35-year-old marathon runner becomes dehydrated during a race, raising his medullary interstitial osmolarity to 1,200 mOsm/L at the renal papilla. Despite continuous perfusion of the renal medulla to supply oxygen and nutrients to tubular cells, the steep corticomedullary osmotic gradient is preserved without being washed away into the systemic venous circulation.",
    "question": "Which vascular property of the vasa recta BEST explains how it maintains this hypertonic medullary interstitium?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Active pumping of NaCl from the ascending vasa recta into the interstitium via NKCC2",
        "rationale": "Incorrect. The vasa recta does not actively pump NaCl via NKCC2 (NKCC2 is in the thick ascending limb of the Loop of Henle); vasa recta exchange is passive."
      },
      {
        "letter": "B",
        "text": "Complete impermeability of both limbs of the vasa recta to water and solutes",
        "rationale": "Incorrect. The vasa recta is highly permeable (not impermeable) to both water and solutes, enabling passive equilibration with the interstitium."
      },
      {
        "letter": "C",
        "text": "Slow, sluggish blood flow combined with passive countercurrent solute and water exchange across U-shaped loops",
        "rationale": "Correct. The vasa recta is very permeable, has slow and sluggish blood flow (further reduced by ADH via V1 receptors), and its U-shaped countercurrent exchanger allows solutes to diffuse from outlet to inlet limb while water moves from inlet to outlet limb, minimizing solute washout."
      },
      {
        "letter": "D",
        "text": "ADH-mediated vasodilation of vasa recta via V2 receptors to accelerate medullary perfusion",
        "rationale": "Incorrect. ADH causes vasoconstriction (not vasodilation) in medullary blood vessels via V1 (not V2) receptors to decrease medullary blood flow and preserve hypertonicity."
      }
    ],
    "clinicalPearl": "The Loop of Henle creates the hypertonic medulla (countercurrent multiplier), whereas the slow-flowing, permeable, U-shaped vasa recta maintains it (countercurrent exchanger) by preventing solute washout."
  },
  {
    "id": "urs_phy_l5_6_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which combination of sensors and target receptor/second  — Hypothalamic osmoreceptors and carotid/aor",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old man walks for several hours in hot weather without drinking water. His plasma osmolarity rises above 280 mOsm/L and his blood volume decreases slightly, triggering the release of a 9-amino acid peptide hormone (half-life ~15 minutes) from the posterior pituitary that circulates dissolved in plasma to conserve water.",
    "question": "Which combination of sensors and target receptor/second messenger BEST mediates this hormonal response?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Juxtaglomerular cells → proximal tubule V2 receptor / cGMP",
        "rationale": "Incorrect. ADH targets the collecting duct (not PCT) via V2/cAMP (not cGMP)."
      },
      {
        "letter": "B",
        "text": "Central medullary chemoreceptors → thick ascending limb V1 receptor / cAMP",
        "rationale": "Incorrect. Central chemoreceptors respond to CSF PCO₂/pH for respiration, not osmolarity/ADH release."
      },
      {
        "letter": "C",
        "text": "Macula densa cells → collecting duct V1 receptor / IP₃",
        "rationale": "Incorrect. Hypothalamic osmoreceptors (not macula densa) sense plasma osmolarity > 280 mOsm/L, and collecting duct water reabsorption uses V2/cAMP (not V1/IP₃)."
      },
      {
        "letter": "D",
        "text": "Hypothalamic osmoreceptors and carotid/aortic/atrial baroreceptors → collecting duct V2 receptor / cAMP",
        "rationale": "Correct. Arginine vasopressin (AVP/ADH, synthesized in hypothalamic neurons and released from the posterior pituitary) is stimulated by osmolarity > 280 mOsm/L (hypothalamic osmoreceptors) and ↓ BP/blood volume (carotid, aortic, and atrial stretch receptors), acting on renal collecting duct V2 receptors via cAMP."
      }
    ],
    "clinicalPearl": "ADH (AVP) is a 9-amino acid peptide (half-life 15 min) triggered by osmolarity > 280 mOsm/L or ↓ BP/volume, acting on collecting duct V2 receptors via cAMP."
  },
  {
    "id": "urs_phy_l5_6_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which aquaporin is located on both the apical and basola — AQP1",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student constructs a table of renal aquaporins (AQP1–AQP4) to distinguish constitutive water channels from ADH-regulated channels along the nephron.",
    "question": "Which aquaporin is located on both the apical and basolateral membranes of the S2/S3 proximal tubule, thin descending limb of the Loop of Henle, and vasa recta, and is NOT sensitive to ADH?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "AQP1",
        "rationale": "Correct. AQP1 is localized to both apical and basolateral membranes of the S2 and S3 segments of the proximal tubule, the thin descending limb of the Loop of Henle, and the vasa recta, and is not sensitive to ADH."
      },
      {
        "letter": "B",
        "text": "AQP4",
        "rationale": "Incorrect. AQP4 is on the basolateral membrane of inner medullary collecting duct (IMCD) principal cells (levels increased by long-term ADH exposure)."
      },
      {
        "letter": "C",
        "text": "AQP2",
        "rationale": "Incorrect. AQP2 is located in intracellular vesicles and the apical membrane of connecting tubule and collecting duct principal cells and is directly sensitive to ADH."
      },
      {
        "letter": "D",
        "text": "AQP3",
        "rationale": "Incorrect. AQP3 is on the basolateral membrane of cortical and outer medullary collecting duct principal cells (abundance increased by chronic ADH exposure)."
      }
    ],
    "clinicalPearl": "AQP1 mediates constitutive (ADH-insensitive) water transport in PCT (S2/S3), thin descending LoH, and vasa recta, whereas AQP2 is the acute ADH-sensitive apical water channel in collecting duct principal cells."
  },
  {
    "id": "urs_phy_l5_6_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which intracellular signaling cascade MOST accurately de — Basolateral V2 receptor activation → adeny",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 26-year-old woman with central diabetes insipidus receives a synthetic analogue of arginine vasopressin (ADH). Within minutes, her urine volume decreases dramatically and her urine osmolarity climbs from 90 mOsm/L to 950 mOsm/L as water moves passively from the collecting duct lumen into the hypertonic medullary interstitium.",
    "question": "Which intracellular signaling cascade MOST accurately describes how ADH increases collecting duct water permeability?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Apical V1 receptor activation → ↓ cAMP → endocytosis of AQP1 vesicles → water exit via AQP2",
        "rationale": "Incorrect. ADH binds basolateral V2 (not apical V1) receptors, increases (not decreases) cAMP, and inserts AQP2 (not endocytoses AQP1)."
      },
      {
        "letter": "B",
        "text": "Basolateral V2 receptor activation → adenylate cyclase → ↑ cAMP → ↑ PKA → fusion of AQP2 vesicles with the apical membrane (water exits basolaterally via AQP3/AQP4)",
        "rationale": "Correct. Vasopressin binds basolateral V2 receptors → activates adenylate cyclase → ↑ intracellular cAMP → ↑ PKA activity → protein phosphorylation → ↑ fusion of AQP2-containing vesicles with the apical membrane; water enters passively via AQP2 and exits into the interstitium via basolateral AQP3 and AQP4."
      },
      {
        "letter": "C",
        "text": "Basolateral V2 receptor activation → ↑ cGMP → opening of tight junctions → paracellular water flow",
        "rationale": "Incorrect. V2 receptors signal via cAMP/PKA (not cGMP) to drive transcellular (not paracellular) water reabsorption."
      },
      {
        "letter": "D",
        "text": "Basolateral V1 receptor activation → ↑ PKA → insertion of AQP3 and AQP4 into the apical membrane",
        "rationale": "Incorrect. V2 (not V1) receptors mediate this pathway, and AQP3/AQP4 are basolateral (not apical) channels."
      }
    ],
    "clinicalPearl": "ADH opens the apical \"gate\" (V2 → cAMP → PKA → AQP2 insertion), while water exits collecting duct cells basolaterally through AQP3 and AQP4 down the medullary osmotic gradient."
  },
  {
    "id": "urs_phy_l5_6_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which change in inner medullary urea handling MOST likel — Reduced luminal urea concentration, decrea",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A healthy 22-year-old volunteer drinks 2.5 L of plain water rapidly, inducing marked water diuresis with suppressed plasma ADH levels and high urine flow rate. A renal physiologist measures his urinary urea excretion during this water-loaded state compared with a dehydrated state.",
    "question": "Which change in inner medullary urea handling MOST likely occurs during water diuresis?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Increased active secretion of urea into the thick ascending limb via UT-A2",
        "rationale": "Incorrect. The thick ascending limb is impermeable to urea, and UT-A2 is in the thin descending LoH (passive diffusion, not active secretion)."
      },
      {
        "letter": "B",
        "text": "Complete reabsorption of 100% of filtered urea in the proximal tubule",
        "rationale": "Incorrect. Normally ~50% of filtered urea is reabsorbed in the PCT, not 100%."
      },
      {
        "letter": "C",
        "text": "Reduced luminal urea concentration, decreased IMCD permeability to urea, and increased urinary urea excretion",
        "rationale": "Correct. In excess water (water diuresis), ↑ urine flow rate lowers urea concentration in the IMCD (reducing diffusion into the interstitium) and ↓ ADH lowers IMCD permeability to both water and urea, so more urea is excreted in the urine."
      },
      {
        "letter": "D",
        "text": "Increased inner medullary collecting duct urea permeability and increased medullary urea trapping",
        "rationale": "Incorrect. Low ADH decreases (not increases) IMCD urea permeability and reduces medullary urea trapping."
      }
    ],
    "clinicalPearl": "During water diuresis, high tubular flow and low ADH reduce IMCD urea permeability and interstitial diffusion, causing more urea to be washed out in the urine."
  },
  {
    "id": "urs_phy_l5_6_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which pairing of urea transporters and tubular locations — UT-A1 and UT-A3 in the medullary collectin",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During antidiuresis, urea recirculates repeatedly through the terminal nephron segments to help build the inner medullary osmotic gradient up to 1,200–1,400 mOsm/L. While segments from the thick ascending limb to the outer medullary collecting duct are relatively impermeable to urea, specific facilitated diffusion urea transporters operate in the inner medulla.",
    "question": "Which pairing of urea transporters and tubular locations is MOST accurate?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "UT-A2 and UT-A3 in the cortical collecting duct; UT-A1 in the vasa recta",
        "rationale": "Incorrect. The cortical collecting duct is impermeable to urea, and UT-A1 is in the medullary collecting duct."
      },
      {
        "letter": "B",
        "text": "UT-A1 and UT-A3 in the thin descending Loop of Henle; UT-A2 in the medullary collecting duct",
        "rationale": "Incorrect. This reverses the locations of UT-A1/A3 and UT-A2."
      },
      {
        "letter": "C",
        "text": "UT-A1 and UT-A2 in the thick ascending limb; UT-A3 in the proximal tubule",
        "rationale": "Incorrect. The thick ascending limb is impermeable to urea."
      },
      {
        "letter": "D",
        "text": "UT-A1 and UT-A3 in the medullary collecting duct; UT-A2 in the thin descending Loop of Henle",
        "rationale": "Correct. UT-A1 and UT-A3 facilitate urea diffusion out of the medullary collecting ducts into the inner medullary interstitium, and UT-A2 facilitates urea diffusion from the interstitium into the thin descending Loop of Henle to complete urea recirculation."
      }
    ],
    "clinicalPearl": "Inner medullary urea recycling relies on UT-A1 and UT-A3 (exit from medullary CD) paired with UT-A2 (re-entry into thin descending LoH)."
  },
  {
    "id": "urs_phy_l5_6_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which mechanism is a DIRECT action of ADH that helps cre — Increasing inner medullary collecting duct",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old man with severe protein malnutrition has markedly reduced urea production, blunting his inner medullary interstitial osmolarity despite high circulating levels of ADH. His clinician notes that ADH alone cannot concentrate urine without an intact hypertonic medullary interstitium, yet ADH itself also contributes directly to creating and maintaining that interstitium.",
    "question": "Which mechanism is a DIRECT action of ADH that helps create or maintain the hypertonic medullary interstitium?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Increasing inner medullary collecting duct urea permeability, stimulating TAL Na⁺/K⁺/2Cl⁻ cotransport, and decreasing medullary blood flow",
        "rationale": "Correct. Beyond increasing CD water permeability, ADH directly (1) increases IMCD urea permeability (helps create hypertonic ISF), (2) decreases medullary blood flow via V1 vasoconstriction (helps maintain hypertonic ISF), and (3) stimulates Na⁺, K⁺, and Cl⁻ cotransport in the TAL."
      },
      {
        "letter": "B",
        "text": "Increasing water permeability of the thick ascending limb and dilating the vasa recta",
        "rationale": "Incorrect. The TAL remains impermeable to water, and ADH decreases (not increases) medullary blood flow."
      },
      {
        "letter": "C",
        "text": "Inhibiting Na⁺/K⁺/2Cl⁻ cotransport in the thick ascending limb and increasing cortical blood flow",
        "rationale": "Incorrect. ADH stimulates (not inhibits) TAL cotransport."
      },
      {
        "letter": "D",
        "text": "Stimulating active water pumping from the collecting duct against an osmotic gradient",
        "rationale": "Incorrect. Water always moves passively by osmosis (never actively pumped); ADH only increases CD permeability so water moves down the hypertonic interstitial gradient."
      }
    ],
    "clinicalPearl": "Urine concentration requires BOTH ADH and a hypertonic interstitium—and ADH actively supports both by increasing CD H₂O/urea permeability, stimulating TAL cotransport, and reducing medullary blood flow."
  },
  {
    "id": "urs_phy_l5_6_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Select the SINGLE best answer. — 1.2 mEq/L and 20:1",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old patient's arterial blood sample shows a plasma bicarbonate concentration ([HCO₃⁻]) of 24 mEq/L and a partial pressure of carbon dioxide (PCO₂) of 40 mmHg. Using the Henderson-Hasselbalch equation for the carbonic acid–bicarbonate buffer system (pK = 6.1; CO₂ solubility constant = 0.03), what are the dissolved CO₂ concentration and the [HCO₃⁻] : [dissolved CO₂] ratio that yield a normal arterial pH of 7.4?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "2.4 mEq/L and 10:1",
        "rationale": "Incorrect. A 10:1 ratio would yield pH = 6.1 + log(10) = 7.1 (severe acidosis)."
      },
      {
        "letter": "B",
        "text": "1.2 mEq/L and 20:1",
        "rationale": "Correct. Dissolved CO₂ = PCO₂ × 0.03 = 40 × 0.03 = 1.2 mEq/L; the ratio [HCO₃⁻] / [dissolved CO₂] = 24 / 1.2 = 20:1; since log(20) = 1.3, pH = 6.1 + 1.3 = 7.4."
      },
      {
        "letter": "C",
        "text": "1.0 mEq/L and 24:1",
        "rationale": "Incorrect. 40 × 0.03 = 1.2 mEq/L, not 1.0 mEq/L."
      },
      {
        "letter": "D",
        "text": "0.6 mEq/L and 40:1",
        "rationale": "Incorrect. 40 × 0.03 equals 1.2 mEq/L, not 0.6 mEq/L."
      }
    ],
    "clinicalPearl": "Normal arterial pH of 7.4 depends on maintaining the 20:1 ratio of [HCO₃⁻] (24 mEq/L) to dissolved CO₂ (40 × 0.03 = 1.2 mEq/L) in the Henderson-Hasselbalch equation."
  },
  {
    "id": "urs_phy_l5_6_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which sequence of onset times BEST corresponds to the ch — Seconds → 1 to 3 minutes → hours to a day",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old man develops acute lactic acidosis after a brief episode of severe hypotension. His body recruits three sequential lines of defense to resist the sudden drop in blood pH: immediate binding of H⁺ in blood/ICF, rapid adjustment of ventilation to blow off CO₂, and a slower permanent adjustment that excretes H⁺ while generating new HCO₃⁻.",
    "question": "Which sequence of onset times BEST corresponds to the chemical buffer system, respiratory mechanism, and renal mechanism respectively?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "1 to 3 minutes → seconds → hours to a day or more",
        "rationale": "Incorrect. Chemical buffers act in seconds, faster than the respiratory mechanism (1–3 minutes)."
      },
      {
        "letter": "B",
        "text": "Minutes → hours → seconds",
        "rationale": "Incorrect. Chemical buffers act immediately (seconds), not in minutes, and the renal mechanism is slowest (hours to days), not seconds."
      },
      {
        "letter": "C",
        "text": "Seconds → 1 to 3 minutes → hours to a day or more",
        "rationale": "Correct. First line: chemical buffer systems (seconds — tie up H⁺ temporarily); second line: respiratory mechanism (1 to 3 minutes — CO₂ excretion via respiratory center); third line: renal mechanism (hours to a day or more — slow onset, but permanent solution via H⁺ excretion and new HCO₃⁻ generation)."
      },
      {
        "letter": "D",
        "text": "Hours to a day → seconds → 1 to 3 minutes",
        "rationale": "Incorrect. Reverses the slowest (renal) and fastest (chemical buffer) lines of defense."
      }
    ],
    "clinicalPearl": "Acid-base defense operates in three tiers: chemical buffers (seconds), respiratory regulation (1–3 minutes), and renal regulation (hours to a day or more — slow but permanent)."
  },
  {
    "id": "urs_phy_l5_6_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Select the SINGLE best answer. — In acidic pH, -NH₂ acts as a base acceptin",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A biochemistry tutor explains why plasma proteins and haemoglobin are highly versatile chemical buffers across fluctuating physiological pH ranges. Unlike bicarbonate, proteins contain ionizable amino (-NH₂) and carboxyl (-COOH) side groups that allow them to buffer both excess acids and excess bases. How do plasma proteins BEST behave in acidic pH versus alkaline pH?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "In acidic pH, -COOH donates H⁺; in alkaline pH, -NH₂ accepts H⁺",
        "rationale": "Incorrect. This reverses the acid/base behavior of -COOH and -NH₂ groups."
      },
      {
        "letter": "B",
        "text": "In both acidic and alkaline pH, proteins only accept protons via -NH₂ groups",
        "rationale": "Incorrect. Proteins are amphoteric and buffer both acids (-NH₂) and bases (-COOH)."
      },
      {
        "letter": "C",
        "text": "At normal blood pH (7.4), plasma proteins act strictly as bases combining with chloride anions",
        "rationale": "Incorrect. At normal pH, proteins act as acids combining with cations (especially Na⁺), not bases binding Cl⁻."
      },
      {
        "letter": "D",
        "text": "In acidic pH, -NH₂ acts as a base accepting H⁺ (forming -NH₃⁺); in alkaline pH, -COOH acts as an acid donating H⁺ (forming -COO⁻)",
        "rationale": "Correct. In acidic pH, -NH₂ groups act as bases and accept protons (→ -NH₃⁺); in alkaline pH, -COOH groups act as acids and donate protons (→ -COO⁻). At normal pH, proteins act as acids and combine with cations (especially Na⁺)."
      }
    ],
    "clinicalPearl": "Proteins are amphoteric buffers: -NH₂ accepts H⁺ in acidic pH, -COOH donates H⁺ in alkaline pH, and at normal pH proteins act as acids binding cations like Na⁺."
  },
  {
    "id": "urs_phy_l5_6_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Select the SINGLE best answer. — CO₂ is highly diffusible and readily cross",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old patient with severe pneumonia retains carbon dioxide, raising arterial PCO₂ from 40 mmHg to 58 mmHg. Within minutes, his medullary respiratory centers increase efferent drive to the respiratory muscles to elevate ventilation. Why does an acute rise in arterial PCO₂ stimulate central chemoreceptors in the medulla so effectively compared with a rise in arterial H⁺ alone?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "CO₂ is highly diffusible and readily crosses the blood-brain barrier (lowering CSF pH), whereas H⁺ cannot cross the blood-brain barrier",
        "rationale": "Correct. CO₂ is highly diffusible and readily crosses the blood-brain barrier (BBB) into CSF, where it lowers CSF pH and directly stimulates central chemoreceptors in the medulla; H⁺ cannot cross the BBB (acting instead via peripheral carotid and aortic body chemoreceptors)."
      },
      {
        "letter": "B",
        "text": "Central chemoreceptors respond only to plasma bicarbonate rather than CSF pH",
        "rationale": "Incorrect. Central chemoreceptors respond to increased PCO₂ / decreased pH in the CSF."
      },
      {
        "letter": "C",
        "text": "Arterial CO₂ cannot stimulate peripheral chemoreceptors in the carotid or aortic bodies",
        "rationale": "Incorrect. Peripheral chemoreceptors (carotid and aortic bodies) also respond to arterial PCO₂ and H⁺."
      },
      {
        "letter": "D",
        "text": "H⁺ crosses the blood-brain barrier faster than CO₂ and directly depolarizes central chemoreceptors",
        "rationale": "Incorrect. H⁺ is unable to cross the BBB."
      }
    ],
    "clinicalPearl": "CO₂ crosses the blood-brain barrier to lower CSF pH and drive central medullary chemoreceptors, whereas blood H⁺ cannot cross the BBB and acts on peripheral chemoreceptors."
  },
  {
    "id": "urs_phy_l5_6_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which statement MOST accurately describes H⁺ secretion b — Intercalated cells use primary active H⁺-A",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A renal physiology exam compares tubular H⁺ secretion in the proximal convoluted tubule (PCT) with H⁺ secretion in the late distal tubule and collecting tubule (intercalated cells). Although both segments require intracellular carbonic anhydrase to generate H⁺ and HCO₃⁻ from CO₂ and H₂O, their apical transporters and net acid-base outcomes differ critically.",
    "question": "Which statement MOST accurately describes H⁺ secretion by collecting tubule intercalated cells compared with the PCT?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Intercalated cells lack carbonic anhydrase and secrete H⁺ passively down a lumen-negative gradient",
        "rationale": "Incorrect. Intercalated cells rely on intracellular carbonic anhydrase and primary active H⁺-ATPase."
      },
      {
        "letter": "B",
        "text": "Intercalated cells use primary active H⁺-ATPase, can concentrate H⁺ to form acidic urine, and export new HCO₃⁻ into blood via basolateral Cl⁻-HCO₃⁻ antiport",
        "rationale": "Correct. Intercalated cells in the late distal tubule and collecting tubule secrete H⁺ via primary active transport (H⁺-ATPase), allowing H⁺ to be concentrated to form acidic urine, while each secreted H⁺ yields a new HCO₃⁻ that enters blood via basolateral antiport with Cl⁻."
      },
      {
        "letter": "C",
        "text": "Intercalated cells use secondary active Na⁺-H⁺ antiport and produce no net H⁺ excretion",
        "rationale": "Incorrect. Secondary active Na⁺-H⁺ antiport with no net H⁺ excretion describes the PCT, TAL, and early DCT—not intercalated cells."
      },
      {
        "letter": "D",
        "text": "Intercalated cells reabsorb 85% of filtered HCO₃⁻ via basolateral Na⁺-HCO₃⁻ symport",
        "rationale": "Incorrect. 85% of filtered HCO₃⁻ is reabsorbed in the proximal tubule (not intercalated cells)."
      }
    ],
    "clinicalPearl": "PCT/TAL/early DCT reclaim filtered HCO₃⁻ via secondary active Na⁺-H⁺ exchange (no net H⁺ excretion), whereas collecting tubule intercalated cells use primary active H⁺-ATPase to acidify urine and generate new HCO₃⁻."
  },
  {
    "id": "urs_phy_l5_6_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which TWO properties make the phosphate buffer system es — Poor reabsorption (causing high luminal co",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Once all filtered bicarbonate has been reabsorbed in the proximal nephron, any additional H⁺ secreted into the tubular lumen cannot remain free because the minimum urine pH is 4.5. Instead, excess H⁺ combines with filtered monohydrogen phosphate (HPO₄²⁻) to form dihydrogen phosphate (H₂PO₄⁻), which is excreted in the urine while a new HCO₃⁻ enters the blood.",
    "question": "Which TWO properties make the phosphate buffer system especially effective in the renal tubules?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Complete reabsorption in the PCT and a pK of 6.1",
        "rationale": "Incorrect. Phosphate is poorly reabsorbed (not completely reabsorbed) in the distal tubules, and its pK is 6.8 (not 6.1, which is the bicarbonate pK)."
      },
      {
        "letter": "B",
        "text": "Active secretion via the Na⁺-NH₄⁺ pump and a pK of 9.2",
        "rationale": "Incorrect. The Na⁺-NH₄⁺ pump belongs to the ammonia buffer system in the PCT."
      },
      {
        "letter": "C",
        "text": "Poor reabsorption (causing high luminal concentration as water is reabsorbed) and a pK of 6.8 close to urine pH",
        "rationale": "Correct. The phosphate buffer system is highly effective in renal tubules because (1) it becomes greatly concentrated in tubular fluid due to poor reabsorption and ongoing water reabsorption, and (2) its pK of 6.8 is close to the acidic tubular fluid/urine pH."
      },
      {
        "letter": "D",
        "text": "Rapid diffusion of HPO₄²⁻ across the blood-brain barrier and catalysis by carbonic anhydrase",
        "rationale": "Incorrect. Phosphate buffering in urine does not involve the BBB or carbonic anhydrase."
      }
    ],
    "clinicalPearl": "Phosphate is a prime urinary titratable acid buffer because it concentrates in the tubule (poor reabsorption + water reabsorption) and has a pK of 6.8 close to tubular fluid pH."
  },
  {
    "id": "urs_phy_l5_6_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which pair of transport events BEST describes the ammoni — PCT: glutamine metabolism yields 2 NH₄⁺ (s",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During chronic metabolic acidosis, the kidneys markedly upregulate the ammonia buffer system to excrete excess non-volatile acid and generate new bicarbonate. In the proximal tubule, glutamine is metabolized within tubular cells, whereas in the collecting tubule, ammonia gas diffuses across the luminal membrane to buffer secreted H⁺.",
    "question": "Which pair of transport events BEST describes the ammonia buffer system in the proximal tubule versus the collecting tubule?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "PCT: primary active H⁺-ATPase secretion; Collecting tubule: passive NH₄⁺ diffusion into lumen",
        "rationale": "Incorrect. Collecting ducts are permeable to NH₃ and less permeable to NH₄⁺ (trapping NH₄⁺ in the lumen)."
      },
      {
        "letter": "B",
        "text": "PCT: conversion of HPO₄²⁻ to NH₄⁺; Collecting tubule: impermeability to both NH₃ and NH₄⁺",
        "rationale": "Incorrect. Phosphate and ammonia are distinct buffer systems, and the collecting duct is permeable to NH₃."
      },
      {
        "letter": "C",
        "text": "PCT: passive NH₃ diffusion; Collecting tubule: glutamine breakdown via Na⁺-NH₄⁺ pump",
        "rationale": "Incorrect. This swaps the proximal tubule and collecting tubule mechanisms."
      },
      {
        "letter": "D",
        "text": "PCT: glutamine metabolism yields 2 NH₄⁺ (secreted via Na⁺-NH₄⁺ pump) and 2 new HCO₃⁻; Collecting tubule: permeable to NH₃ (diffuses into lumen to bind H⁺) and less permeable to NH₄⁺",
        "rationale": "Correct. In proximal tubular cells, glutamine is metabolized into 2 NH₄⁺ (secreted into the lumen via the Na⁺-NH₄⁺ pump, excreted as NH₄⁺ + Cl⁻) and 2 new HCO₃⁻ entering blood; in collecting tubules, NH₃ easily diffuses into the lumen to combine with secreted H⁺ (via H⁺-ATPase), forming NH₄⁺ which cannot easily diffuse back out."
      }
    ],
    "clinicalPearl": "Glutamine metabolism in the PCT generates 2 NH₄⁺ + 2 new HCO₃⁻, while in the collecting duct lipophilic NH₃ diffuses into the lumen and gets trapped as impermeant NH₄⁺ after binding H⁺."
  },
  {
    "id": "urs_phy_l5_6_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Which acid-base diagnosis and compensatory response BEST — Respiratory acidosis with renal compensati",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man with a long history of chronic obstructive pulmonary disease (COPD) presents with worsening dyspnoea and drowsiness. His arterial blood gas shows pH 7.31, PCO₂ 56 mmHg, and [HCO₃⁻] 28 mEq/L.",
    "question": "Which acid-base diagnosis and compensatory response BEST match his clinical presentation and blood gas results?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Respiratory acidosis with renal compensation (increased H⁺ secretion and increased new HCO₃⁻ generation)",
        "rationale": "Correct. pH < 7.35 (acidosis) with elevated PCO₂ > 40 mmHg (56 mmHg) in COPD indicates primary respiratory acidosis; the elevated [HCO₃⁻] (28 mEq/L > 24 mEq/L) reflects renal compensation (increased H⁺ secretion and increased HCO₃⁻ generation)."
      },
      {
        "letter": "B",
        "text": "Respiratory alkalosis with renal compensation (increased HCO₃⁻ excretion)",
        "rationale": "Incorrect. Respiratory alkalosis has pH > 7.45 and PCO₂ < 40 mmHg."
      },
      {
        "letter": "C",
        "text": "Metabolic acidosis with respiratory compensation (hyperventilation lowering PCO₂)",
        "rationale": "Incorrect. Metabolic acidosis presents with [HCO₃⁻] < 24 mEq/L and compensatory low PCO₂ (< 40 mmHg)."
      },
      {
        "letter": "D",
        "text": "Metabolic alkalosis with respiratory compensation (hypoventilation raising PCO₂)",
        "rationale": "Incorrect. Metabolic alkalosis has pH > 7.45, not pH 7.31."
      }
    ],
    "clinicalPearl": "In COPD-induced respiratory acidosis (pH < 7.35, PCO₂ > 40 mmHg), the kidneys compensate slowly by increasing H⁺ secretion and generating new HCO₃⁻ (raising plasma [HCO₃⁻] > 24 mEq/L). ---"
  },
  {
    "id": "urs_phy_l5_6_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Countercurrent Multiplier and Countercurrent Exchanger",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain how the Loop of Henle acts as a countercurrent multiplier to create a hypertonic medullary interstitium (1,200–1,400 mOsm/L). (3 M)\n(b) Explain how the vasa recta acts as a countercurrent exchanger to maintain (rather than create) the hypertonic medullary interstitium. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "Part (a) — Loop of Henle as Countercurrent Multiplier (3 M; 0.5 M per key step, max 3 M):\nActive solute pumping in TAL (0.5 M): Na⁺, Cl⁻, and K⁺ are actively cotransported (NKCC2 / Na⁺-K⁺-ATPase) out of the water-impermeable thick ascending limb (TAL) into the interstitium, making interstitium hypertonic (0.5 M).\nDilution in TAL (0.5 M): Fluid in the TAL becomes hypotonic (~100 mOsm/L) due to solute removal without water exit (0.5 M).\nOsmotic water exit in descending limb (0.5 M): Thin descending limb is highly permeable to H₂O and impermeable to solutes; water moves out by osmosis into the hypertonic interstitium, making descending limb fluid progressively hypertonic (0.5 M).\nPassive NaCl exit in thin ascending limb (0.5 M): Thin ascending limb is permeable to NaCl but impermeable to water, allowing Na⁺ and Cl⁻ to diffuse out down their concentration gradient (0.5 M).\nRole of urea (0.5 M): In the presence of ADH, concentrated urea diffuses from the inner medullary collecting duct into the interstitium, contributing to hypertonicity (0.5 M).\nMultiplication effect (0.5 M): Repeated flow/circulation of tubular fluid through the long juxtamedullary loops multiplies the osmotic gradient, reaching 1,200–1,400 mOsm/L at the tip of the loop and inner medullary interstitium (0.5 M).\nPart (b) — Vasa Recta as Countercurrent Exchanger (3 M; 0.5 M per key point, max 3 M):\nHigh permeability (0.5 M): Vasa recta capillaries are very permeable to water and solutes (0.5 M).\nDescending (inlet) limb equilibration (0.5 M): Plasma becomes more hyperosmotic as water diffuses out into the interstitium and solutes diffuse into blood (0.5 M).\nAscending (outlet) limb equilibration (0.5 M): Plasma becomes more hypoosmotic as solutes diffuse back out into the interstitium and water diffuses back into blood (0.5 M).\nNet countercurrent exchange (0.5 M): Solutes diffuse from outlet limb to inlet limb by concentration gradient while water moves from inlet to outlet limb by osmosis, minimizing solute washout (plasma leaving has osmolarity similar to plasma entering) (0.5 M).\nSlow, sluggish blood flow (0.5 M): Very slow medullary blood flow preserves the hypertonic interstitium by removing only minimal solutes (0.5 M).\nADH V1 effect (0.5 M): ADH decreases renal medullary blood flow via V1 receptor vasoconstriction, further preserving medullary hypertonicity (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l5_6_seq_1_r1",
        "label": "Active solute pumping in TAL : Na⁺, Cl⁻, and K⁺ are actively cotransported (NKCC2 / Na⁺-K⁺-ATPase) out of the water-impermeable thick ascend",
        "marks": 0.5,
        "keywords": [
          "active",
          "solute",
          "pumping",
          "actively",
          "cotransported",
          "water-impermeable"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r2",
        "label": "Dilution in TAL : Fluid in the TAL becomes hypotonic (~100 mOsm/L) due to solute removal without water exit",
        "marks": 0.5,
        "keywords": [
          "dilution",
          "fluid",
          "becomes",
          "hypotonic",
          "solute",
          "removal"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r3",
        "label": "Osmotic water exit in descending limb : Thin descending limb is highly permeable to H₂O and impermeable to solutes; water moves out by osmos",
        "marks": 0.5,
        "keywords": [
          "osmotic",
          "water",
          "exit",
          "descending",
          "limb",
          "thin"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r4",
        "label": "Passive NaCl exit in thin ascending limb : Thin ascending limb is permeable to NaCl but impermeable to water, allowing Na⁺ and Cl⁻ to diffus",
        "marks": 0.5,
        "keywords": [
          "passive",
          "nacl",
          "exit",
          "thin",
          "ascending",
          "limb"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r5",
        "label": "Role of urea : In the presence of ADH, concentrated urea diffuses from the inner medullary collecting duct into the interstitium, contributi",
        "marks": 0.5,
        "keywords": [
          "role",
          "urea",
          "presence",
          "concentrated",
          "diffuses",
          "inner"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r6",
        "label": "Multiplication effect : Repeated flow/circulation of tubular fluid through the long juxtamedullary loops multiplies the osmotic gradient, re",
        "marks": 0.5,
        "keywords": [
          "multiplication",
          "effect",
          "repeated",
          "flow",
          "circulation",
          "tubular"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r7",
        "label": "High permeability : Vasa recta capillaries are very permeable to water and solutes",
        "marks": 0.5,
        "keywords": [
          "high",
          "permeability",
          "vasa",
          "recta",
          "capillaries",
          "very"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r8",
        "label": "Descending (inlet) limb equilibration : Plasma becomes more hyperosmotic as water diffuses out into the interstitium and solutes diffuse int",
        "marks": 0.5,
        "keywords": [
          "descending",
          "limb",
          "equilibration",
          "plasma",
          "becomes",
          "more"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r9",
        "label": "Ascending (outlet) limb equilibration : Plasma becomes more hypoosmotic as solutes diffuse back out into the interstitium and water diffuses",
        "marks": 0.5,
        "keywords": [
          "ascending",
          "limb",
          "equilibration",
          "plasma",
          "becomes",
          "more"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r10",
        "label": "Net countercurrent exchange : Solutes diffuse from outlet limb to inlet limb by concentration gradient while water moves from inlet to outle",
        "marks": 0.5,
        "keywords": [
          "countercurrent",
          "exchange",
          "solutes",
          "diffuse",
          "outlet",
          "limb"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r11",
        "label": "Slow, sluggish blood flow : Very slow medullary blood flow preserves the hypertonic interstitium by removing only minimal solutes",
        "marks": 0.5,
        "keywords": [
          "slow",
          "sluggish",
          "blood",
          "flow",
          "very",
          "medullary"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_1_r12",
        "label": "ADH V1 effect : ADH decreases renal medullary blood flow via V1 receptor vasoconstriction, further preserving medullary hypertonicity",
        "marks": 0.5,
        "keywords": [
          "effect",
          "decreases",
          "renal",
          "medullary",
          "blood",
          "flow"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "(PBQ): ADH Cellular Mechanism, Aquaporins, and Urea Recirculation",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 29-year-old hiker runs out of water on a hot trail. His plasma osmolarity rises to 302 mOsm/L, and he excretes a small volume of concentrated urine (1,250 mOsm/L).\n(a) Describe the cellular mechanism by which ADH (vasopressin) increases water reabsorption in collecting duct principal cells, naming the receptor, second messenger cascade, and specific apical and basolateral aquaporins involved. (3 M)\n(b) Explain how urea recirculation (naming UT-A1, UT-A3, and UT-A2) contributes to medullary hyperosmolarity, and state TWO additional mechanisms by which ADH helps create or maintain the hypertonic interstitium. (3 M)",
    "totalMarks": 13.5,
    "modelAnswer": "Part (a) — ADH Mechanism & Aquaporins (3 M; 0.5 M per step):\nReceptor binding (0.5 M): ADH binds to basolateral V2 receptors on collecting duct principal cells (0.5 M).\nSecond messenger activation (0.5 M): Activates adenylate cyclase, increasing intracellular cAMP (0.5 M).\nProtein kinase & phosphorylation (0.5 M): Increased PKA activity causes protein phosphorylation (0.5 M).\nApical AQP2 insertion (0.5 M): Stimulates fusion of intracellular vesicles containing AQP2 with the apical (luminal) membrane (0.5 M).\nPassive water entry (0.5 M): Water enters CD cells passively by osmosis down the hypertonic medullary gradient (0.5 M).\nBasolateral water exit (0.5 M): Water exits CD cells into the interstitium via basolateral AQP3 (cortical/outer medullary CD) and AQP4 (inner medullary CD) (0.5 M).\nPart (b) — Urea Recirculation & Other ADH Roles (3 M):\nUrea exit from medullary CD (1 M): In the presence of ADH, urea transporters UT-A1 and UT-A3 facilitate diffusion of concentrated urea out of the inner medullary collecting duct into the medullary interstitium (1 M).\nUrea re-entry & trapping (1 M): Urea diffuses via UT-A2 into the thin descending Loop of Henle, passes through the urea-impermeable TAL/DCT/cortical CD, and returns to the medullary CD—recirculating multiple times to trap urea and raise inner medullary osmolarity (1 M).\nTwo other ADH actions on hypertonic interstitium (0.5 M each = 1 M; any TWO):\n1. Decreases renal medullary blood flow (via V1 vasoconstriction) to maintain hypertonic interstitium (0.5 M).\n1. Stimulates Na⁺, K⁺, and Cl⁻ cotransport in the thick ascending limb (TAL) of the Loop of Henle (0.5 M).\n(Note: Increasing IMCD urea permeability is already credited above; if listed instead of TAL/blood flow, award 0.5 M without double-counting.)",
    "rubric": [
      {
        "id": "urs_phy_l5_6_seq_2_r1",
        "label": "Part (a) — ADH Mechanism & Aquaporins :",
        "marks": 3,
        "keywords": [
          "part",
          "mechanism",
          "aquaporins"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r2",
        "label": "Receptor binding : ADH binds to basolateral V2 receptors on collecting duct principal cells",
        "marks": 0.5,
        "keywords": [
          "receptor",
          "binding",
          "binds",
          "basolateral",
          "receptors",
          "collecting"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r3",
        "label": "Second messenger activation : Activates adenylate cyclase, increasing intracellular cAMP",
        "marks": 0.5,
        "keywords": [
          "second",
          "messenger",
          "activation",
          "activates",
          "adenylate",
          "cyclase"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r4",
        "label": "Protein kinase & phosphorylation : Increased PKA activity causes protein phosphorylation",
        "marks": 0.5,
        "keywords": [
          "protein",
          "kinase",
          "phosphorylation",
          "increased",
          "activity",
          "causes"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r5",
        "label": "Apical AQP2 insertion : Stimulates fusion of intracellular vesicles containing AQP2 with the apical (luminal) membrane",
        "marks": 0.5,
        "keywords": [
          "apical",
          "aqp2",
          "insertion",
          "stimulates",
          "fusion",
          "intracellular"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r6",
        "label": "Passive water entry : Water enters CD cells passively by osmosis down the hypertonic medullary gradient",
        "marks": 0.5,
        "keywords": [
          "passive",
          "water",
          "entry",
          "enters",
          "cells",
          "passively"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r7",
        "label": "Basolateral water exit : Water exits CD cells into the interstitium via basolateral AQP3 (cortical/outer medullary CD) and AQP4 (inner medul",
        "marks": 0.5,
        "keywords": [
          "basolateral",
          "water",
          "exit",
          "exits",
          "cells",
          "interstitium"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r8",
        "label": "Part (b) — Urea Recirculation & Other ADH Roles :",
        "marks": 3,
        "keywords": [
          "part",
          "urea",
          "recirculation",
          "other",
          "roles"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r9",
        "label": "Urea exit from medullary CD : In the presence of ADH, urea transporters UT-A1 and UT-A3 facilitate diffusion of concentrated urea out of the",
        "marks": 1,
        "keywords": [
          "urea",
          "exit",
          "medullary",
          "presence",
          "transporters",
          "ut-a1"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r10",
        "label": "Urea re-entry & trapping : Urea diffuses via UT-A2 into the thin descending Loop of Henle, passes through the urea-impermeable TAL/DCT/corti",
        "marks": 1,
        "keywords": [
          "urea",
          "re-entry",
          "trapping",
          "diffuses",
          "ut-a2",
          "thin"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r11",
        "label": "Two other ADH actions on hypertonic interstitium :",
        "marks": 0.5,
        "keywords": [
          "other",
          "actions",
          "hypertonic",
          "interstitium"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r12",
        "label": "1. Decreases renal medullary blood flow (via V1 vasoconstriction) to maintain hypertonic interstitium",
        "marks": 0.5,
        "keywords": [
          "decreases",
          "renal",
          "medullary",
          "blood",
          "flow",
          "maintain"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r13",
        "label": "1. Stimulates Na⁺, K⁺, and Cl⁻ cotransport in the thick ascending limb (TAL) of the Loop of Henle",
        "marks": 0.5,
        "keywords": [
          "stimulates",
          "cotransport",
          "thick",
          "ascending",
          "limb",
          "loop"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_2_r14",
        "label": "(Note: Increasing IMCD urea permeability is already credited above; if listed instead of TAL/blood flow, award 0.5 M without double-counting",
        "marks": 1,
        "keywords": [
          "(note: increasing im"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Henderson-Hasselbalch Equation and Three Lines of Acid-Base Defense",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the Henderson-Hasselbalch equation for the bicarbonate buffer system and show how normal plasma [HCO₃⁻] (24 mEq/L) and PCO₂ (40 mmHg) produce a normal arterial pH of 7.4. (2 M)\n(b) Compare the three lines of defense against pH shifts (chemical buffer systems, respiratory mechanism, and renal mechanism) in terms of onset time and primary mode of action. (4 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Henderson-Hasselbalch Calculation (2 M):\nFormula (1 M): pH = pK + log([HCO₃⁻] / [PCO₂ × 0.03]), where pK = 6.1 and 0.03 = CO₂ solubility constant (1 M).\nSubstitution & 20:1 ratio (1 M): pH = 6.1 + log(24 / [40 × 0.03]) = 6.1 + log(24 / 1.2) = 6.1 + log(20/1) = 6.1 + 1.3 = 7.4 (0.5 M for 1.2 mEq/L & 20:1 ratio; 0.5 M for final pH 7.4).\nPart (b) — Three Lines of Defense (4 M):\n1st Line — Chemical Buffer Systems (1.5 M):\nOnset: Seconds (0.5 M).\nMode of action: Bicarbonate (ECF, pK 6.1), phosphate (ICF/renal tubules, pK 6.8), and protein/haemoglobin buffers bind H⁺ (if acid added) or release H⁺ (if base added) to minimize pH shifts, but cannot remove H⁺ from the body (1 M).\n2nd Line — Respiratory Mechanism (1 M):\nOnset: 1 to 3 minutes (rapid, short-term) (0.5 M).\nMode of action: Regulates CO₂ excretion via medullary respiratory center (hyperventilation in acidosis to exhale CO₂; hypoventilation in alkalosis to retain CO₂) (0.5 M).\n3rd Line — Renal Mechanism (1.5 M):\nOnset: Hours to a day or more (slow onset, permanent solution) (0.5 M).\nMode of action: Excretes H⁺, reabsorbs filtered HCO₃⁻, and generates new HCO₃⁻ in acidosis (or excretes HCO₃⁻ / generates H⁺ in alkalosis) (1 M).",
    "rubric": [
      {
        "id": "urs_phy_l5_6_seq_3_r1",
        "label": "Part (a) — Henderson-Hasselbalch Calculation :",
        "marks": 2,
        "keywords": [
          "part",
          "henderson-hasselbalch",
          "calculation"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r2",
        "label": "Formula : pH = pK + log([HCO₃⁻] / [PCO₂ × 0.03]), where pK = 6.1 and 0.03 = CO₂ solubility constant",
        "marks": 1,
        "keywords": [
          "formula",
          "solubility",
          "constant"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r3",
        "label": "Substitution & 20:1 ratio : pH = 6.1 + log(24 / [40 × 0.03]) = 6.1 + log(24 / 1.2) = 6.1 + log(20/1) = 6.1 + 1.3 = 7.4",
        "marks": 1,
        "keywords": [
          "substitution",
          "ratio"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r4",
        "label": "1st Line — Chemical Buffer Systems :",
        "marks": 1.5,
        "keywords": [
          "line",
          "chemical",
          "buffer",
          "systems"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r5",
        "label": "Onset: Seconds",
        "marks": 0.5,
        "keywords": [
          "onset",
          "seconds"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r6",
        "label": "Mode of action: Bicarbonate (ECF, pK 6.1), phosphate (ICF/renal tubules, pK 6.8), and protein/haemoglobin buffers bind H⁺ (if acid added) or",
        "marks": 1,
        "keywords": [
          "mode",
          "action",
          "bicarbonate",
          "phosphate",
          "protein",
          "haemoglobin"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r7",
        "label": "2nd Line — Respiratory Mechanism :",
        "marks": 1,
        "keywords": [
          "line",
          "respiratory",
          "mechanism"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r8",
        "label": "Onset: 1 to 3 minutes (rapid, short-term)",
        "marks": 0.5,
        "keywords": [
          "onset",
          "minutes"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r9",
        "label": "Mode of action: Regulates CO₂ excretion via medullary respiratory center (hyperventilation in acidosis to exhale CO₂; hypoventilation in alk",
        "marks": 0.5,
        "keywords": [
          "mode",
          "action",
          "regulates",
          "excretion",
          "medullary",
          "respiratory"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r10",
        "label": "3rd Line — Renal Mechanism :",
        "marks": 1.5,
        "keywords": [
          "line",
          "renal",
          "mechanism"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r11",
        "label": "Onset: Hours to a day or more (slow onset, permanent solution)",
        "marks": 0.5,
        "keywords": [
          "onset",
          "hours",
          "more"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_3_r12",
        "label": "Mode of action: Excretes H⁺, reabsorbs filtered HCO₃⁻, and generates new HCO₃⁻ in acidosis (or excretes HCO₃⁻ / generates H⁺ in alkalosis)",
        "marks": 1,
        "keywords": [
          "mode",
          "action",
          "excretes",
          "reabsorbs",
          "filtered",
          "generates"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "Tubular HCO₃⁻ Reabsorption and Urinary Buffer Systems",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare the cellular mechanism of H⁺ secretion in the proximal tubule versus intercalated cells of the late distal/collecting tubule, explaining why proximal HCO₃⁻ reabsorption produces no net excretion of H⁺. (3 M)\n(b) State the minimum urine pH explaining why urinary buffers are essential, and outline how the phosphate and ammonia buffer systems excrete excess H⁺ while generating new HCO₃⁻. (3 M)",
    "totalMarks": 13.5,
    "modelAnswer": "Part (a) — Proximal Tubule vs. Intercalated Cell H⁺ Secretion (3 M):\nProximal tubule (1 M): Uses secondary active transport via the apical Na⁺-H⁺ antiporter (driven by basolateral Na⁺/K⁺-ATPase), intracellular carbonic anhydrase, and basolateral Na⁺-HCO₃⁻ symport (or Cl⁻-HCO₃⁻ antiport); reabsorbs ~85% of filtered HCO₃⁻ (1 M).\nWhy no net H⁺ excretion (1 M): Each secreted H⁺ combines with a filtered HCO₃⁻ in the lumen to form H₂CO₃ → H₂O + CO₂, which diffuses back into the cell; thus H⁺ is consumed in reclaiming HCO₃⁻ with no net H⁺ secreted/excreted (1 M).\nIntercalated cells (1 M): Use primary active transport via apical H⁺-ATPase (can concentrate H⁺ to form acidic urine), intracellular carbonic anhydrase, and basolateral Cl⁻-HCO₃⁻ antiport to return new HCO₃⁻ to blood (1 M).\nPart (b) — Minimum Urine pH & Urinary Buffers (3 M):\nMinimum urine pH (0.5 M): Minimum achievable urine pH is 4.5, so once all filtered HCO₃⁻ is reabsorbed, excess H⁺ must combine with tubular buffers to be excreted (0.5 M).\nPhosphate buffer system (1 M): Concentrated in tubules (poorly reabsorbed + water reabsorption) with pK 6.8 near urine pH; secreted H⁺ binds HPO₄²⁻ to form H₂PO₄⁻ (excreted as NaH₂PO₄), while a new HCO₃⁻ enters blood (1 M).\nAmmonia buffer system (1.5 M):\nIn proximal tubule (0.75 M): Metabolism of glutamine produces 2 NH₄⁺ (secreted into lumen via Na⁺-NH₄⁺ pump, excreted with Cl⁻) and 2 new HCO₃⁻ returned to blood (0.75 M).\nIn collecting tubule (0.75 M): Tubule is permeable to NH₃ (diffuses into lumen to bind H⁺ secreted by H⁺-ATPase) and less permeable to NH₄⁺ (trapped in lumen as NH₄⁺ + Cl⁻), generating new HCO₃⁻ (0.75 M).",
    "rubric": [
      {
        "id": "urs_phy_l5_6_seq_4_r1",
        "label": "Part (a) — Proximal Tubule vs. Intercalated Cell H⁺ Secretion :",
        "marks": 3,
        "keywords": [
          "part",
          "proximal",
          "tubule",
          "intercalated",
          "cell",
          "secretion"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r2",
        "label": "Proximal tubule : Uses secondary active transport via the apical Na⁺-H⁺ antiporter (driven by basolateral Na⁺/K⁺-ATPase), intracellular carb",
        "marks": 1,
        "keywords": [
          "proximal",
          "tubule",
          "uses",
          "secondary",
          "active",
          "transport"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r3",
        "label": "Why no net H⁺ excretion : Each secreted H⁺ combines with a filtered HCO₃⁻ in the lumen to form H₂CO₃ → H₂O + CO₂, which diffuses back into t",
        "marks": 1,
        "keywords": [
          "excretion",
          "secreted",
          "combines",
          "filtered",
          "lumen",
          "form"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r4",
        "label": "Intercalated cells : Use primary active transport via apical H⁺-ATPase (can concentrate H⁺ to form acidic urine), intracellular carbonic anh",
        "marks": 1,
        "keywords": [
          "intercalated",
          "cells",
          "primary",
          "active",
          "transport",
          "apical"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r5",
        "label": "Part (b) — Minimum Urine pH & Urinary Buffers :",
        "marks": 3,
        "keywords": [
          "part",
          "minimum",
          "urine",
          "urinary",
          "buffers"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r6",
        "label": "Minimum urine pH : Minimum achievable urine pH is 4.5, so once all filtered HCO₃⁻ is reabsorbed, excess H⁺ must combine with tubular buffers",
        "marks": 0.5,
        "keywords": [
          "minimum",
          "urine",
          "achievable",
          "once",
          "filtered",
          "reabsorbed"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r7",
        "label": "Phosphate buffer system : Concentrated in tubules (poorly reabsorbed + water reabsorption) with pK 6.8 near urine pH; secreted H⁺ binds HPO₄",
        "marks": 1,
        "keywords": [
          "phosphate",
          "buffer",
          "system",
          "concentrated",
          "tubules",
          "near"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r8",
        "label": "Ammonia buffer system :",
        "marks": 1.5,
        "keywords": [
          "ammonia",
          "buffer",
          "system"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r9",
        "label": "In proximal tubule : Metabolism of glutamine produces 2 NH₄⁺ (secreted into lumen via Na⁺-NH₄⁺ pump, excreted with Cl⁻) and 2 new HCO₃⁻ retu",
        "marks": 0.75,
        "keywords": [
          "proximal",
          "tubule",
          "metabolism",
          "glutamine",
          "produces",
          "returned"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_4_r10",
        "label": "In collecting tubule : Tubule is permeable to NH₃ (diffuses into lumen to bind H⁺ secreted by H⁺-ATPase) and less permeable to NH₄⁺ (trapped",
        "marks": 0.75,
        "keywords": [
          "collecting",
          "tubule",
          "permeable",
          "less",
          "generating"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l5_6_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-6-urine-concentration-dilution-and-acid-ba",
    "lectureTitle": "LEC 5 & 6: Urine Concentration & Dilution and Acid-Base Balance",
    "title": "(PBQ): Acid-Base Disorder Identification and Compensatory Mechanisms",
    "sourceTag": "UiTM URS · PHY LEC 5 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 19-year-old man with uncontrolled type 1 diabetes mellitus is brought to the emergency department with deep, rapid breathing. Arterial blood gas analysis reveals pH 7.22, [HCO₃⁻] 14 mEq/L, and PCO₂ 28 mmHg.\n(a) Identify his primary acid-base disorder and list THREE other clinical causes of this same disorder mentioned in the lecture. (2 M)\n(b) Explain the three physiological compensatory responses (chemical buffering, respiratory compensation including chemoreceptors, and renal compensation) acting to restore his arterial pH. (4 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — Diagnosis & Other Causes (2 M):\nPrimary disorder (0.5 M): Metabolic acidosis (pH < 7.35 and [HCO₃⁻] < 24 mEq/L; caused here by diabetic ketoacidosis) (0.5 M).\nThree other clinical causes (0.5 M each = 1.5 M; any THREE): Diarrhoea; renal failure; shock; sepsis (max 1.5 M).\nPart (b) — Compensatory Responses (4 M):\nChemical buffering (1 M): Buffer systems other than the carbonic acid–bicarbonate system (e.g., intracellular phosphate and protein/haemoglobin buffers) absorb excess H⁺ ions immediately to limit the fall in pH (1 M).\nRespiratory compensation (1.5 M):\nElevated H⁺ stimulates peripheral chemoreceptors (carotid and aortic bodies; H⁺ cannot cross BBB) driving medullary respiratory centers (0.5 M).\nProduces hyperventilation (increased respiratory rate/depth) to exhale more CO₂ (0.5 M).\nLowers arterial PCO₂ (here 28 mmHg < 40 mmHg), shifting the H⁺ + HCO₃⁻ ↔ H₂CO₃ ↔ CO₂ + H₂O equilibrium right and raising pH toward normal (0.5 M).\nRenal compensation (1.5 M):\nKidneys increase H⁺ secretion/excretion (via intercalated cell H⁺-ATPase and urinary phosphate/ammonia buffers) (0.5 M).\nReabsorb all filtered HCO₃⁻ (0.5 M).\nGenerate new HCO₃⁻ to replenish depleted plasma bicarbonate reserves and achieve net loss of acid (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l5_6_seq_5_r1",
        "label": "Part (a) — Diagnosis & Other Causes :",
        "marks": 2,
        "keywords": [
          "part",
          "diagnosis",
          "other",
          "causes"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r2",
        "label": "Primary disorder : Metabolic acidosis (pH < 7.35 and [HCO₃⁻] < 24 mEq/L; caused here by diabetic ketoacidosis)",
        "marks": 0.5,
        "keywords": [
          "primary",
          "disorder",
          "metabolic",
          "acidosis"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r3",
        "label": "Three other clinical causes : Diarrhoea; renal failure; shock; sepsis (max 1.5 M).",
        "marks": 0.5,
        "keywords": [
          "three",
          "other",
          "clinical",
          "causes",
          "diarrhoea",
          "renal"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r4",
        "label": "Chemical buffering : Buffer systems other than the carbonic acid–bicarbonate system (e.g., intracellular phosphate and protein/haemoglobin b",
        "marks": 1,
        "keywords": [
          "chemical",
          "buffering",
          "buffer",
          "systems",
          "other",
          "carbonic"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r5",
        "label": "Respiratory compensation :",
        "marks": 1.5,
        "keywords": [
          "respiratory",
          "compensation"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r6",
        "label": "Elevated H⁺ stimulates peripheral chemoreceptors (carotid and aortic bodies; H⁺ cannot cross BBB) driving medullary respiratory centers",
        "marks": 0.5,
        "keywords": [
          "elevated",
          "stimulates",
          "peripheral",
          "chemoreceptors",
          "driving",
          "medullary"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r7",
        "label": "Produces hyperventilation (increased respiratory rate/depth) to exhale more CO₂",
        "marks": 0.5,
        "keywords": [
          "produces",
          "hyperventilation",
          "exhale",
          "more"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r8",
        "label": "Lowers arterial PCO₂ (here 28 mmHg < 40 mmHg), shifting the H⁺ + HCO₃⁻ ↔ H₂CO₃ ↔ CO₂ + H₂O equilibrium right and raising pH toward normal",
        "marks": 0.5,
        "keywords": [
          "lowers",
          "arterial",
          "shifting",
          "equilibrium",
          "right",
          "raising"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r9",
        "label": "Renal compensation :",
        "marks": 1.5,
        "keywords": [
          "renal",
          "compensation"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r10",
        "label": "Kidneys increase H⁺ secretion/excretion (via intercalated cell H⁺-ATPase and urinary phosphate/ammonia buffers)",
        "marks": 0.5,
        "keywords": [
          "kidneys",
          "increase",
          "secretion",
          "excretion"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r11",
        "label": "Reabsorb all filtered HCO₃⁻",
        "marks": 0.5,
        "keywords": [
          "reabsorb",
          "filtered"
        ]
      },
      {
        "id": "urs_phy_l5_6_seq_5_r12",
        "label": "Generate new HCO₃⁻ to replenish depleted plasma bicarbonate reserves and achieve net loss of acid",
        "marks": 0.5,
        "keywords": [
          "generate",
          "replenish",
          "depleted",
          "plasma",
          "bicarbonate",
          "reserves"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Lower Urinary Tract Innervation, Receptors, and Guarding Reflex",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the neural control of the urinary bladder and urethral sphincters:",
    "statements": [
      {
        "id": "urs_phy_l7_8_mtf_1_a",
        "label": "A",
        "text": "Pelvic parasympathetic nerves (S2–S4) provide the major excitatory input to the detrusor muscle via acetylcholine acting on M3 receptors and promote relaxation of the internal urethral sphincter.",
        "isTrue": true,
        "rationale": "Pelvic parasympathetic fibers (S2–S4) release ACh onto detrusor M3 receptors (+) to contract the detrusor for emptying and relax the internal urethral sphincter. (Trap-word check: \"S2–S4\" and \"M3 receptors\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_1_b",
        "label": "B",
        "text": "Hypogastric sympathetic nerves (T11–L2) mediate bladder storage by relaxing the detrusor muscle (via β3 receptors) and contracting the internal urethral sphincter (via α1 receptors).",
        "isTrue": true,
        "rationale": "Sympathetic hypogastric fibers (T11–L2) release noradrenaline acting on detrusor β3 receptors (−, relaxation) and internal urethral sphincter α1 receptors (+, contraction) to promote urine storage. (Trap-word check: \"β3\" for detrusor and \"α1\" for internal sphincter — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_1_c",
        "label": "C",
        "text": "The external urethral sphincter consists of smooth muscle under involuntary autonomic control via the hypogastric nerve.",
        "isTrue": false,
        "trapWord": "smooth muscle under involuntary autonomic control\" — describes the internal sphincter, not the external sphincter",
        "rationale": "The external urethral sphincter is striated muscle under voluntary somatic control via the pudendal nerve (S2–S4; ACh acting on nicotinic receptors)."
      },
      {
        "id": "urs_phy_l7_8_mtf_1_d",
        "label": "D",
        "text": "The vesico-sympathetic reflex functions as a positive feedback mechanism that triggers immediate bladder emptying as soon as urine enters the bladder.",
        "isTrue": false,
        "trapWord": "positive feedback mechanism\" — reversed; it is a negative feedback storage reflex",
        "rationale": "The vesico-sympathetic reflex is a negative feedback guarding reflex during filling that relaxes the detrusor and closes the internal sphincter so the bladder can accommodate a larger volume of urine."
      },
      {
        "id": "urs_phy_l7_8_mtf_1_e",
        "label": "E",
        "text": "Surgical interruption or pharmacological blockade of sympathetic innervation reduces urethral flow resistance, reduces bladder capacity, and increases the frequency and amplitude of bladder contractions.",
        "isTrue": true,
        "rationale": "Blocking or interrupting sympathetic innervation lowers urethral flow resistance, decreases bladder capacity, and increases the frequency and amplitude of bladder contractions. (Trap-word check: all three effects match lecture slide 13 verbatim.)"
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Cystometrogram, Micturition Reflex, and Micturition Abnormalities",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning pressure-volume relationships in the bladder, the micturition reflex, and micturition abnormalities:",
    "statements": [
      {
        "id": "urs_phy_l7_8_mtf_2_a",
        "label": "A",
        "text": "On a normal cystometrogram, Segment Ib (100–300 mL) is a flat plateau where intravesical pressure rises only slightly despite increasing volume due to bladder plasticity and the Law of Laplace (P = 2T/R).",
        "isTrue": true,
        "rationale": "Segment Ib (100–300 mL) exhibits a flat pressure plateau governed by smooth muscle plasticity and the Law of Laplace (P = 2T/R, valid < 400 mL). (Trap-word check: \"Segment Ib\" and \"P = 2T/R\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_2_b",
        "label": "B",
        "text": "The first micturition reflex typically occurs at ~150 mL, a marked sense of fullness occurs at 350–400 mL, and at ~600 mL holding urine becomes painful and the brain can no longer inhibit the reflex.",
        "isTrue": true,
        "rationale": "Key volume milestones: 150 mL (1st micturition reflex), 350–400 mL (marked sense of fullness), and 600 mL (painful to hold; cortical inhibition fails and micturition occurs). (Trap-word check: 150 mL, 350–400 mL, 600 mL — exact figures.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_2_c",
        "label": "C",
        "text": "In tabes dorsalis (deafferentation from dorsal root disease), the micturition reflex is exaggerated, producing a small, hypertrophied bladder.",
        "isTrue": false,
        "trapWord": "exaggerated, producing a small, hypertrophied bladder\" — confuses deafferentation with denervation",
        "rationale": "In deafferentation (tabes dorsalis), the micturition reflex disappears and the bladder becomes distended, thin-walled, and hypotonic. A small, hypertrophied bladder develops in denervation (e.g. cauda equina tumor) due to denervation hypersensitivity."
      },
      {
        "id": "urs_phy_l7_8_mtf_2_d",
        "label": "D",
        "text": "Immediately after spinal cord transection above the sacral segment (during spinal shock), all reflexes disappear and the bladder becomes flaccid and overfilled, leading to overflow incontinence.",
        "isTrue": true,
        "rationale": "During spinal shock, all spinal reflexes vanish, leaving a flaccid, overfilled bladder with overflow incontinence; after spinal shock, the reflex reappears without voluntary cortical control. (Trap-word check: \"during spinal shock... reflexes disappear\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_2_e",
        "label": "E",
        "text": "Idiopathic detrusor overactivity (IDO) causes urgency incontinence due to increased excitability of detrusor myocytes generating coordinated myogenic contractions.",
        "isTrue": true,
        "rationale": "IDO involves increased excitability of detrusor myocytes causing coordinated myogenic contractions of the whole detrusor and urgency incontinence. (Trap-word check: \"coordinated myogenic contractions\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Glomerular Filtration Barrier Ultrastructure, Resistance, and Selectivity",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the structure, resistance, and permeability selectivity of the glomerular filtration membrane:",
    "statements": [
      {
        "id": "urs_phy_l7_8_mtf_3_a",
        "label": "A",
        "text": "The filtration membrane comprises three layers: fenestrated capillary endothelium (70–100 nm pores), glomerular basement membrane (GBM), and Bowman's visceral epithelium (podocytes with 20–30 nm filtration slits).",
        "isTrue": true,
        "rationale": "All three layers and their dimensions (70–100 nm endothelial fenestrations; 20–30 nm podocyte filtration slits bridged by a slit diaphragm) match the lecture. (Trap-word check: \"70–100 nm\" and \"20–30 nm\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_3_b",
        "label": "B",
        "text": "The GBM consists of electron-lucent lamina rara interna and externa flanking a thick electron-dense lamina densa, containing type IV collagen, laminin, polyanionic proteoglycans (chondroitin sulphate, heparan sulphate), fibronectin, and glycoproteins.",
        "isTrue": true,
        "rationale": "The three GBM sublayers and their biochemical composition (type IV collagen, laminin, chondroitin/heparan sulphate, fibronectin, glycoproteins) are exact. (Trap-word check: \"lamina densa\" is electron-dense, rara interna/externa are electron-lucent.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_3_c",
        "label": "C",
        "text": "The capillary endothelium contributes approximately 50% of the total resistance to glomerular filtration.",
        "isTrue": false,
        "trapWord": "capillary endothelium contributes approximately 50%\" — swapped with GBM",
        "rationale": "The glomerular basement membrane contributes 50% of filtration resistance and podocytes (epithelial layer) contribute 48%, whereas the capillary endothelium contributes only 2%."
      },
      {
        "id": "urs_phy_l7_8_mtf_3_d",
        "label": "D",
        "text": "Molecules smaller than 4 nm are freely filtered, molecules larger than 8 nm have zero permeability, and molecules between 4 and 8 nm are filtered inversely proportional to their diameter.",
        "isTrue": true,
        "rationale": "Effective functional pore size corresponds to ~8 nm: < 4 nm freely filtered, > 8 nm zero permeability, 4–8 nm inversely proportional to diameter. (Trap-word check: \"< 4 nm\" and \"> 8 nm\" — exact cut-offs.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_3_e",
        "label": "E",
        "text": "Because the filtration barrier carries fixed negative charges (sialoproteins), it is more permeable to polyanionic molecules than to neutral or polycationic molecules of the same effective radius.",
        "isTrue": false,
        "trapWord": "more permeable to polyanionic molecules\" — direction reversed",
        "rationale": "Fixed negative charges (sialic acid–rich glycoproteins/sialoproteins) repel negatively charged macromolecules, making the membrane more permeable to neutral and polycationic particles than polyanionic particles."
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Starling Forces, Molecular Filtrability, and Renal Albumin Handling",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning glomerular filtration dynamics and normal renal handling of albumin:",
    "statements": [
      {
        "id": "urs_phy_l7_8_mtf_4_a",
        "label": "A",
        "text": "In the Starling equation (GFR = Kf [(P_GC − P_BS) − (π_GC − π_BS)]), glomerular capillary oncotic pressure (π_GC) rises from 25 mmHg at the afferent end to 34 mmHg at the efferent end, reducing effective filtration pressure from 10 mmHg to 0 mmHg.",
        "isTrue": true,
        "rationale": "Afferent end: (45 − 10) − (25 − 0) = 10 mmHg EFP; efferent end: (44 − 10) − (34 − 0) = 0 mmHg EFP (filtration equilibrium). (Trap-word check: 25 → 34 mmHg and 10 → 0 mmHg — exact values.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_4_b",
        "label": "B",
        "text": "The filtrability of inulin (MW 5,500) is 1.0, myoglobin (MW 17,000) is 0.75, and albumin (MW 69,000) is 0.005.",
        "isTrue": true,
        "rationale": "Water (18), Na⁺ (23), glucose (180), and inulin (5,500) have filtrability 1.0; myoglobin (17,000) = 0.75; albumin (69,000) = 0.005. (Trap-word check: 0.75 and 0.005 — exact table figures.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_4_c",
        "label": "C",
        "text": "Approximately 3,000–6,000 mg of albumin is filtered daily (filtrate concentration 25–35 mg/L), with less than 1% of filtered albumin lost in urine.",
        "isTrue": true,
        "rationale": "Daily filtered albumin load is 3,000–6,000 mg (4.3% of total plasma albumin; 25–35 mg/L across 150–180 L/day GFR), and < 1% (< 0.5% intact) is lost in urine. (Trap-word check: \"3,000–6,000 mg\" and \"< 1%\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_4_d",
        "label": "D",
        "text": "Filtered albumin is reabsorbed in the proximal tubule via receptor-mediated endocytosis involving megalin (517 kDa) and cubilin (460 kDa), dissociated in acidified endosomes, and degraded in lysosomes by cathepsin B.",
        "isTrue": true,
        "rationale": "Albumin binds brush-border megalin/cubilin → clathrin-coated vesicles → early/sorting endosomes (acidification dissociates albumin) → receptor recycling → lysosomal degradation by cathepsin B. (Trap-word check: \"megalin\", \"cubilin\", \"cathepsin B\" — exact pathway.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_4_e",
        "label": "E",
        "text": "Normal total urinary protein excretion (40–80 mg/day) consists entirely of intact albumin with no Tamm-Horsfall protein (uromodulin).",
        "isTrue": false,
        "trapWord": "consists entirely of intact albumin\" — ignores Tamm-Horsfall protein",
        "rationale": "Of the normal 40–80 mg/day total urinary protein, only 10–15 mg is albumin; the remainder is Tamm-Horsfall protein (uromodulin)."
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Clinical Proteinuria, Mechanisms, and Renal Progression",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding definitions, types, and pathophysiological consequences of proteinuria:",
    "statements": [
      {
        "id": "urs_phy_l7_8_mtf_5_a",
        "label": "A",
        "text": "Proteinuria is defined as urinary excretion of > 150 mg/day of mixed proteins (> 200 mg/L), whereas albuminuria is > 30 mg/day (or > 30 mg/g creatinine in females and > 20 mg/g creatinine in males).",
        "isTrue": true,
        "rationale": "Exact clinical definitions from lecture slide 23 (> 150 mg/day or > 200 mg/L for proteinuria; > 30 mg/day or 30 mg/g Cr female / 20 mg/g Cr male for albuminuria). (Trap-word check: sex-specific creatinine ratios 30 female / 20 male — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_5_b",
        "label": "B",
        "text": "Donnai-Barrow syndrome (lack of functional megalin / AMN-cubilin gene) and X-linked Lowe syndrome (inability to recycle megalin) cause proteinuria via decreased proximal tubular reabsorption.",
        "isTrue": true,
        "rationale": "Both Donnai-Barrow syndrome (autosomal recessive; absent functional megalin/cubilin) and X-linked Lowe syndrome (defective megalin recycling) impair tubular protein reabsorption. (Trap-word check: \"decreased proximal tubular reabsorption\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_5_c",
        "label": "C",
        "text": "Paroxysmal nocturnal haemoglobinuria, rhabdomyolysis (myoglobinuria), myelomonocytic leukaemia (lysozymuria), and myeloma (free light chains) are classic causes of glomerular proteinuria.",
        "isTrue": false,
        "trapWord": "glomerular proteinuria\" — misclassified; these are prerenal/overload",
        "rationale": "All four conditions cause prerenal / overload proteinuria due to overproduction of low-molecular-weight proteins, NOT glomerular proteinuria (which is caused by GN, infections, SLE, and hypertension)."
      },
      {
        "id": "urs_phy_l7_8_mtf_5_d",
        "label": "D",
        "text": "High luminal glucose in diabetes mellitus impairs proximal tubular protein reabsorption, contributing to tubular proteinuria.",
        "isTrue": true,
        "rationale": "High glucose in tubular fluid impairs proximal tubular protein reabsorption (tubular proteinuria). (Trap-word check: \"impairs proximal tubular protein reabsorption\" — accurate.)"
      },
      {
        "id": "urs_phy_l7_8_mtf_5_e",
        "label": "E",
        "text": "Excessive albumin in proximal tubular cells activates intracellular ROS via PKC–NADPH oxidase (activating NF-κB and AP-1), stimulates chemokines (MCP-1, RANTES), and promotes TGF-β release which inhibits megalin/cubilin endocytosis.",
        "isTrue": true,
        "rationale": "High tubular albumin triggers PKC–NADPH oxidase → ROS → NF-κB/AP-1, synthesizes MCP-1/RANTES, recruits inflammatory/profibrotic mediators (endothelin, Ang II, TGF-β), and TGF-β inhibits megalin/cubilin endocytosis while increasing albumin filtration. (Trap-word check: \"TGF-β... inhibits megalin/cubilin\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which pairing of nerve, neurotransmitter, receptor, and  — Hypogastric nerve (T11–L2) → noradrenaline",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 65-year-old man with benign prostatic hyperplasia is prescribed an oral α1-adrenergic receptor antagonist to reduce bladder outlet resistance and improve urinary flow. During normal bladder filling (storage phase), autonomic and somatic pathways coordinate reciprocal activity between the detrusor muscle and urethral sphincters.",
    "question": "Which pairing of nerve, neurotransmitter, receptor, and physiological action BEST represents the normal sympathetic storage input to the urinary bladder and internal urethral sphincter?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pelvic nerve (S2–S4) → ACh → M3 receptor (+) detrusor contraction and internal sphincter relaxation",
        "rationale": "Incorrect. This describes the pelvic parasympathetic pathway responsible for bladder emptying, not sympathetic storage."
      },
      {
        "letter": "B",
        "text": "Hypogastric nerve (T11–L2) → noradrenaline → β3 receptor (−) detrusor relaxation and α1 receptor (+) internal urethral sphincter contraction",
        "rationale": "Correct. Sympathetic hypogastric fibers (T11–L2) release noradrenaline (NA) acting on detrusor β3 receptors (−, relaxation) and bladder base/internal urethral sphincter α1 receptors (+, contraction) to promote continence during filling."
      },
      {
        "letter": "C",
        "text": "Pudendal nerve (S2–S4) → ACh → nicotinic receptor (+) external urethral sphincter contraction",
        "rationale": "Incorrect. This describes somatic voluntary innervation of the striated external urethral sphincter via the pudendal nerve."
      },
      {
        "letter": "D",
        "text": "Hypogastric nerve (T11–L2) → ACh → M3 receptor (−) detrusor relaxation and nicotinic receptor (+) external sphincter contraction",
        "rationale": "Incorrect. Sympathetic postganglionic fibers release noradrenaline (not ACh) onto β3 and α1 receptors (not M3/nicotinic)."
      }
    ],
    "clinicalPearl": "Storage is mediated by hypogastric sympathetic NA (β3 detrusor relaxation + α1 internal sphincter contraction) plus pudendal somatic ACh (nicotinic external sphincter tone), while emptying is driven by pelvic parasympathetic ACh (M3 detrusor contraction)."
  },
  {
    "id": "urs_phy_l7_8_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which combination of nerves MOST accurately conveys the  — Bladder fullness: pelvic and hypogastric n",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old woman undergoes urodynamic testing to evaluate altered bladder sensation after pelvic surgery. Her urologist explains that sensory afferents signaling bladder fullness travel through different peripheral nerves than sensory afferents originating from the bladder neck and urethra.",
    "question": "Which combination of nerves MOST accurately conveys the sensation of bladder fullness versus sensation from the bladder neck and urethra?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Bladder fullness: vagus and pelvic nerves; Bladder neck and urethra: obturator and pudendal nerves",
        "rationale": "Incorrect. Neither the vagus nor obturator nerve innervates the lower urinary tract."
      },
      {
        "letter": "B",
        "text": "Bladder fullness: hypogastric nerve only; Bladder neck and urethra: pelvic nerve only",
        "rationale": "Incorrect. Both pelvic and hypogastric nerves convey fullness, and pudendal + hypogastric convey bladder neck/urethral sensation."
      },
      {
        "letter": "C",
        "text": "Bladder fullness: pelvic and hypogastric nerves; Bladder neck and urethra: pudendal and hypogastric nerves",
        "rationale": "Correct. Sensation of bladder fullness is conveyed to the spinal cord by the pelvic and hypogastric nerves, whereas sensation from the bladder neck and urethra is carried in the pudendal and hypogastric nerves."
      },
      {
        "letter": "D",
        "text": "Bladder fullness: pudendal nerve only; Bladder neck and urethra: pelvic nerve only",
        "rationale": "Incorrect. The pudendal nerve carries bladder neck/urethral sensation (not fullness), and the pelvic nerve carries fullness (not isolated urethral sensation)."
      }
    ],
    "clinicalPearl": "Bladder fullness travels via pelvic + hypogastric afferents, while bladder neck and urethral sensation travels via pudendal + hypogastric afferents."
  },
  {
    "id": "urs_phy_l7_8_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which physiological principles BEST account for the flat — Smooth muscle plasticity and the Law of La",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a cystometrogram in a healthy adult, sterile saline is infused slowly into the urinary bladder while intravesical pressure is plotted against volume. Between 100 mL and 300 mL of intravesical volume (Segment Ib), the pressure curve flattens into a near-horizontal plateau with only a minimal rise in intravesical pressure before climbing steeply at 300–400 mL (Segment II).",
    "question": "Which physiological principles BEST account for the flat pressure plateau during Segment Ib?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Relaxation of both the internal and external urethral sphincters",
        "rationale": "Incorrect. Both internal and external sphincters remain contracted at rest during filling."
      },
      {
        "letter": "B",
        "text": "Active parasympathetic detrusor contraction and opening of the internal sphincter",
        "rationale": "Incorrect. Parasympathetic input is inhibited during filling (guarding reflex); detrusor contraction causes the steep pressure rise in Segment II."
      },
      {
        "letter": "C",
        "text": "Complete denervation of the sacral spinal cord (S2–S4)",
        "rationale": "Incorrect. Segment Ib is a normal physiological property of the healthy bladder, not a denervation defect."
      },
      {
        "letter": "D",
        "text": "Smooth muscle plasticity and the Law of Laplace (P = 2T/R)",
        "rationale": "Correct. During Segment Ib (100–300 mL), bladder wall smooth muscle plasticity and the Law of Laplace (P = 2T/R, valid < 400 mL) allow radius (R) and wall tension (T) to increase proportionally so intravesical pressure (P) stays nearly constant."
      }
    ],
    "clinicalPearl": "On a cystometrogram, Segment Ib (100–300 mL) stays flat thanks to detrusor plasticity and the Law of Laplace (P = 2T/R), before Segment II (300–400 mL) triggers a steep pressure rise and micturition reflex."
  },
  {
    "id": "urs_phy_l7_8_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which descending neural response from higher brain cente — Stimulation of sympathetic nerves, inhibit",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old man feels his first urge to urinate (~150 mL in the bladder) while stuck in heavy traffic on his way home from work. Because he is unable to stop immediately, he consciously decides to hold his urine, and the urge temporarily disappears for the next 20 minutes.",
    "question": "Which descending neural response from higher brain centers MOST accurately explains why his urge temporarily subsided?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Stimulation of sympathetic nerves, inhibition of parasympathetic nerves, and continued somatic contraction of the external urethral sphincter",
        "rationale": "Correct. When the cerebral cortex decides it is not ready to urinate, higher centers stimulate sympathetic outflow, inhibit parasympathetic outflow (relaxing the detrusor wall so the desire temporarily disappears), and maintain somatic pudendal firing to keep the external urethral sphincter closed."
      },
      {
        "letter": "B",
        "text": "Stimulation of pelvic parasympathetic nerves and inhibition of pudendal motor neurons",
        "rationale": "Incorrect. Stimulating pelvic parasympathetics and inhibiting pudendal motor neurons causes voiding, not urine retention."
      },
      {
        "letter": "C",
        "text": "Simultaneous inhibition of both sympathetic and somatic pudendal pathways",
        "rationale": "Incorrect. Inhibiting sympathetic and pudendal pathways would abolish storage and cause incontinence."
      },
      {
        "letter": "D",
        "text": "Activation of detrusor M3 receptors and mechanical pulling open of the internal urethral sphincter",
        "rationale": "Incorrect. Detrusor M3 activation opens the internal sphincter and initiates urination."
      }
    ],
    "clinicalPearl": "Voluntary suppression of the first micturition urge (~150 mL) works via higher-center inhibition of parasympathetics + stimulation of sympathetics (relaxing the detrusor) while keeping the external sphincter contracted."
  },
  {
    "id": "urs_phy_l7_8_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which voluntary maneuver BEST initiates the micturition  — Voluntarily contracting abdominal muscles",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "When the 30-year-old man reaches home and enters the washroom, he voluntarily initiates micturition even though his bladder is only moderately full. He can trigger the spinal micturition reflex voluntarily through two distinct somatic maneuvers involving the abdominal wall and pelvic floor.",
    "question": "Which voluntary maneuver BEST initiates the micturition reflex?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Activating hypogastric sympathetic nerves to relax the detrusor muscle",
        "rationale": "Incorrect. Sympathetic activation promotes storage, not initiation of voiding."
      },
      {
        "letter": "B",
        "text": "Voluntarily contracting abdominal muscles (increasing bladder pressure to force urine into the bladder neck/urethra) OR voluntarily relaxing the external sphincter and pelvic diaphragm (lowering the pelvic floor to pull open the internal sphincter)",
        "rationale": "Correct. Voluntary micturition can be initiated either by (1) contracting abdominal muscles to raise intravesical pressure and push urine into the bladder neck/urethra (stretching wall receptors and exciting the micturition reflex) or (2) voluntarily relaxing the external sphincter and pelvic diaphragm, lowering the pelvic floor to pull open the internal sphincter and stretch the bladder wall."
      },
      {
        "letter": "C",
        "text": "Inhibiting stretch receptors in the bladder wall so afferent pelvic firing ceases",
        "rationale": "Incorrect. Exciting (not inhibiting) stretch receptors is required to trigger the micturition reflex."
      },
      {
        "letter": "D",
        "text": "Contracting the external urethral sphincter to raise urethral resistance",
        "rationale": "Incorrect. Contracting the external sphincter prevents voiding rather than initiating it."
      }
    ],
    "clinicalPearl": "Voluntary voiding recruits the spinal micturition reflex by either abdominal contraction (pushing urine into the bladder neck) or pelvic floor/external sphincter relaxation (pulling open the internal sphincter)."
  },
  {
    "id": "urs_phy_l7_8_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which neurogenic bladder abnormality BEST classifies his — Deafferentation (loss of sensory afferents",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old man with tertiary neurosyphilis affecting the dorsal spinal nerve roots (tabes dorsalis) presents with chronic urinary incontinence. Urodynamic evaluation reveals an absent micturition reflex and a markedly distended, thin-walled, hypotonic bladder that leaks urine only when intrinsic smooth muscle stretch triggers weak contractions.",
    "question": "Which neurogenic bladder abnormality BEST classifies his condition, and how does it contrast with chronic cauda equina tumor damage?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Idiopathic detrusor overactivity; whereas cauda equina tumor causes pure stress incontinence",
        "rationale": "Incorrect. IDO has intact neural pathways with hyperexcitable detrusor myocytes."
      },
      {
        "letter": "B",
        "text": "Denervation (loss of motor efferents only); whereas cauda equina tumor causes an exaggerated spinal reflex with normal voluntary control",
        "rationale": "Incorrect. Tabes dorsalis damages dorsal sensory roots (deafferentation), not motor efferents alone."
      },
      {
        "letter": "C",
        "text": "Deafferentation (loss of sensory afferents only); whereas cauda equina tumor causes denervation (afferent + efferent loss) leading later to a small, hypertrophied bladder via denervation hypersensitivity",
        "rationale": "Correct. Tabes dorsalis (dorsal root disease) causes deafferentation: micturition reflex disappears, bladder becomes distended, thin-walled, and hypotonic with weak intrinsic myogenic contractions. In contrast, denervation (damage to both afferent and efferent nerves, e.g., cauda equina tumor) initially leaves a flaccid distended bladder that later becomes small with a hypertrophied wall due to denervation hypersensitivity."
      },
      {
        "letter": "D",
        "text": "Upper motor neuron lesion above S2–S4; whereas cauda equina tumor causes spinal shock",
        "rationale": "Incorrect. Tabes dorsalis is a dorsal root lesion, not a suprasacral spinal cord transection."
      }
    ],
    "clinicalPearl": "Deafferentation (tabes dorsalis) produces a distended, thin-walled, hypotonic bladder, whereas complete denervation (cauda equina tumor) evolves into a small, thick-walled hypertrophied bladder due to denervation hypersensitivity."
  },
  {
    "id": "urs_phy_l7_8_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which sequence of bladder states MOST accurately describ — During spinal shock: all reflexes disappea",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 27-year-old motorcyclist sustains a complete thoracic spinal cord transection at T8 (well above the sacral S2–S4 micturition center). During the first two weeks after injury (spinal shock), he requires urinary catheterization because his bladder fails to empty. Two months later, after spinal shock resolves, his bladder begins emptying periodically without his awareness or ability to stop it.",
    "question": "Which sequence of bladder states MOST accurately describes his condition during spinal shock versus after spinal shock?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "During spinal shock: exaggerated reflex and urgency incontinence; After spinal shock: permanent flaccid bladder",
        "rationale": "Incorrect. Reflexes disappear (not exaggerate) during spinal shock, and return after spinal shock."
      },
      {
        "letter": "B",
        "text": "During spinal shock: normal voluntary voiding; After spinal shock: absent micturition reflex",
        "rationale": "Incorrect. Voluntary voiding is permanently lost after complete transection above the sacral segment."
      },
      {
        "letter": "C",
        "text": "During spinal shock: small hypertrophied bladder; After spinal shock: thin-walled hypotonic bladder",
        "rationale": "Incorrect. Small hypertrophied bladder occurs in chronic peripheral denervation, not spinal shock."
      },
      {
        "letter": "D",
        "text": "During spinal shock: all reflexes disappear with a flaccid, overfilled bladder (overflow incontinence); After spinal shock: spinal micturition reflex reappears without voluntary cortical inhibition or facilitation",
        "rationale": "Correct. In spinal cord transection above S2–S4, during spinal shock all reflexes disappear and the bladder is flaccid and overfilled (overflow incontinence); after spinal shock, the intact sacral micturition reflex reappears automatically, but without voluntary cortical inhibition or facilitation."
      }
    ],
    "clinicalPearl": "Above-sacral cord transection causes a flaccid, overfilled bladder (overflow incontinence) during spinal shock, followed by an automatic reflex bladder without voluntary control once spinal shock resolves."
  },
  {
    "id": "urs_phy_l7_8_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "What are the percentage contributions of the capillary e — 2% endothelium, 50% GBM, 48% podocytes",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A renal pathology researcher evaluates the relative mechanical resistance offered by each of the three structural layers of the glomerular filtration membrane to macromolecular passage. She notes that although the innermost layer contains wide 70–100 nm pores, the middle and outermost layers together provide nearly all of the resistance to filtration.",
    "question": "What are the percentage contributions of the capillary endothelium, glomerular basement membrane (GBM), and epithelial layer (podocytes) to total filtration resistance respectively?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "2% endothelium, 50% GBM, 48% podocytes",
        "rationale": "Correct. Resistance to glomerular filtration is distributed as 2% capillary endothelium, 50% glomerular basement membrane, and 48% epithelial layer (podocytes)."
      },
      {
        "letter": "B",
        "text": "33% endothelium, 33% GBM, 34% podocytes",
        "rationale": "Incorrect. Resistance is not equally split among the three layers."
      },
      {
        "letter": "C",
        "text": "48% endothelium, 2% GBM, 50% podocytes",
        "rationale": "Incorrect. Swaps the endothelium (2%) and GBM (50%)."
      },
      {
        "letter": "D",
        "text": "50% endothelium, 48% GBM, 2% podocytes",
        "rationale": "Incorrect. The fenestrated capillary endothelium has large pores (70–100 nm) and contributes the least resistance (2%), not 50%."
      }
    ],
    "clinicalPearl": "The GBM (50%) and podocytes (48%) provide 98% of glomerular filtration resistance, while the fenestrated capillary endothelium contributes only 2%."
  },
  {
    "id": "urs_phy_l7_8_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which biochemical property of the glomerular filtration  — Fixed negative charges across all three GB",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In a classic renal physiology experiment, three dextran polymers of identical effective molecular radius (30 Å) but different electrical charges—polycationic, neutral, and polyanionic—are infused intravenously to measure their relative filterability (C_dextran / C_inulin) across the glomerular capillary wall. Polyanionic dextran exhibits the lowest filterability, neutral dextran is intermediate, and polycationic dextran exhibits the highest filterability.",
    "question": "Which biochemical property of the glomerular filtration barrier BEST accounts for this charge selectivity?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Active receptor-mediated uptake of polycationic dextran by parietal epithelial cells",
        "rationale": "Incorrect. Filtration is passive ultrafiltration; parietal cells do not actively transport dextran."
      },
      {
        "letter": "B",
        "text": "Fixed negative charges across all three GBM layers (polyanionic proteoglycans such as heparan sulphate and chondroitin sulphate) and negatively charged sialoproteins lining the filtration pores",
        "rationale": "Correct. All three layers of the GBM contain fixed negative charges (polyanionic proteoglycans: heparan sulphate, chondroitin sulphate), and filtration membrane pores are negatively charged due to sialic acid–rich glycoproteins (sialoproteins), repelling polyanions (like albumin) while favoring neutral and cationic molecules."
      },
      {
        "letter": "C",
        "text": "Fixed positive charges on type IV collagen in the lamina densa that attract polyanionic dextran",
        "rationale": "Incorrect. The electrostatic barrier is negatively charged, not positively charged."
      },
      {
        "letter": "D",
        "text": "Absence of endothelial fenestrations preventing polyanionic molecules from entering the GBM",
        "rationale": "Incorrect. Capillary endothelial cells have abundant 70–100 nm fenestrations."
      }
    ],
    "clinicalPearl": "Sialoproteins and polyanionic proteoglycans (heparan/chondroitin sulphate) give the glomerular barrier a negative charge, yielding filterability order: polycationic > neutral > polyanionic."
  },
  {
    "id": "urs_phy_l7_8_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which Starling force change BEST explains why filtration — Glomerular capillary oncotic pressure (π_G",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student analyzes Starling forces at the afferent and efferent ends of a normal glomerular capillary using the equation GFR = Kf [(P_GC − P_BS) − (π_GC − π_BS)]. At the afferent end, P_GC is 45 mmHg, π_BS is 0 mmHg, P_BS is 10 mmHg, and π_GC is 25 mmHg (yielding an effective filtration pressure of 10 mmHg). By the efferent end, P_GC has dropped only slightly to 44 mmHg and P_BS remains 10 mmHg, yet effective filtration pressure reaches 0 mmHg (filtration equilibrium).",
    "question": "Which Starling force change BEST explains why filtration ceases at the efferent end?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Bowman's space oncotic pressure (π_BS) rises to 10 mmHg",
        "rationale": "Incorrect. π_BS remains 0 mmHg at both ends because filtrate is essentially protein-free."
      },
      {
        "letter": "B",
        "text": "Bowman's space hydrostatic pressure (P_BS) rises to 34 mmHg",
        "rationale": "Incorrect. P_BS stays constant at 10 mmHg along the capillary."
      },
      {
        "letter": "C",
        "text": "Glomerular capillary oncotic pressure (π_GC) rises from 25 mmHg to 34 mmHg as protein-free fluid is filtered out",
        "rationale": "Correct. As protein-free plasma water is filtered along the glomerular capillary, plasma proteins become concentrated, raising π_GC from 25 mmHg at the afferent end to 34 mmHg at the efferent end: EFP = (44 − 10) − (34 − 0) = 0 mmHg."
      },
      {
        "letter": "D",
        "text": "Glomerular capillary hydrostatic pressure (P_GC) falls to 25 mmHg",
        "rationale": "Incorrect. P_GC drops only by ~1 mmHg (from 45 to 44 mmHg)."
      }
    ],
    "clinicalPearl": "Along the glomerular capillary, progressive concentration of plasma proteins raises π_GC from 25 to 34 mmHg until opposing forces equal P_GC (44 mmHg), reducing EFP from 10 mmHg to 0 mmHg."
  },
  {
    "id": "urs_phy_l7_8_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which step MOST directly triggers dissociation of albumi — Acidification of the endosomes (pH ~5–6),",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Although approximately 3,000–6,000 mg of albumin crosses the glomerular filtration barrier each day (filtrate concentration 25–35 mg/L), less than 1% appears in the final urine because of highly efficient reabsorption in the proximal tubule. Once albumin binds to its apical brush-border receptor complex and is internalized via clathrin-coated vesicles into early/sorting endosomes, a critical intracellular step separates albumin from its receptors so the receptors can be recycled while albumin proceeds to lysosomes.",
    "question": "Which step MOST directly triggers dissociation of albumin from the megalin/cubilin complex?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Alkalinization of lysosomes to pH 8.0",
        "rationale": "Incorrect. Endosomes/lysosomes are acidic, not alkaline."
      },
      {
        "letter": "B",
        "text": "Direct basolateral exocytosis of intact megalin–albumin complexes into peritubular capillaries",
        "rationale": "Incorrect. Megalin/cubilin recycle to the apical membrane; they are not exocytosed basolaterally into blood."
      },
      {
        "letter": "C",
        "text": "Phosphorylation of megalin by PKA",
        "rationale": "Incorrect. PKA phosphorylation mediates AQP2 vesicle fusion in collecting ducts, not megalin/cubilin dissociation."
      },
      {
        "letter": "D",
        "text": "Acidification of the endosomes (pH ~5–6), allowing megalin/cubilin recycling and transfer of unbound albumin to lysosomes for cathepsin B degradation",
        "rationale": "Correct. In the proximal tubular endocytic pathway, endosomal acidification (pH 5–6) dissociates albumin from the megalin (517 kDa)/cubilin (460 kDa) complex; the receptors recycle to the apical brush border while unbound albumin moves to lysosomes for degradation by cathepsin B and other proteases into peptides and amino acids."
      }
    ],
    "clinicalPearl": "Proximal tubular albumin uptake via megalin/cubilin relies on endosomal acidification to release albumin for lysosomal cathepsin B degradation while recycling the receptors to the brush border."
  },
  {
    "id": "urs_phy_l7_8_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which set of diagnostic thresholds MOST accurately defin — Proteinuria: > 150 mg/day (or > 200 mg/L);",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old woman with type 2 diabetes undergoes routine screening for early diabetic nephropathy using a single spot urine albumin-to-creatinine ratio and a 24-hour urine collection. Her physician explains the clinical cut-offs that distinguish normal urinary protein excretion from pathological albuminuria and overt proteinuria.",
    "question": "Which set of diagnostic thresholds MOST accurately defines clinical proteinuria and albuminuria respectively?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Proteinuria: > 150 mg/day (or > 200 mg/L); Albuminuria: > 30 mg/day (or > 30 mg/g creatinine in females and > 20 mg/g creatinine in males)",
        "rationale": "Correct. Clinical proteinuria is > 150 mg/day of mixed proteins (or > 200 mg/L); albuminuria is > 30 mg/day (normally < 5 mg/L), or > 30 mg/g creatinine in females and > 20 mg/g creatinine in males in a single spot sample."
      },
      {
        "letter": "B",
        "text": "Proteinuria: > 3,000 mg/day; Albuminuria: > 150 mg/day",
        "rationale": "Incorrect. 3,000–6,000 mg/day is the daily filtered load of albumin, not the threshold for clinical proteinuria."
      },
      {
        "letter": "C",
        "text": "Proteinuria: > 40 mg/day; Albuminuria: > 5 mg/day",
        "rationale": "Incorrect. 40–80 mg/day is the normal range of total daily urinary protein excretion (mostly Tamm-Horsfall protein), and < 5 mg/L is normal urine albumin concentration."
      },
      {
        "letter": "D",
        "text": "Proteinuria: > 80 mg/day; Albuminuria: > 15 mg/day",
        "rationale": "Incorrect. 10–15 mg/day is normal daily urinary albumin excretion."
      }
    ],
    "clinicalPearl": "Normal urinary protein is 40–80 mg/day (10–15 mg albumin); pathological thresholds are > 150 mg/day (> 200 mg/L) for proteinuria and > 30 mg/day (30 mg/g Cr female; 20 mg/g Cr male) for albuminuria."
  },
  {
    "id": "urs_phy_l7_8_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which category of proteinuria BEST classifies this patie — Prerenal (overload) proteinuria",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old man presents with bone pain, anaemia, and a 24-hour urine protein excretion of 3.2 g/day despite a normal glomerular filtration membrane on renal biopsy. Urine protein electrophoresis reveals massive excretion of monoclonal immunoglobulin free light chains produced in excess by malignant plasma cells (multiple myeloma), overwhelming proximal tubular reabsorptive capacity.",
    "question": "Which category of proteinuria BEST classifies this patient's condition?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Glomerular proteinuria",
        "rationale": "Incorrect. Glomerular proteinuria arises from altered glomerular barrier structure/charge (e.g., glomerulonephritis, SLE, infections, hypertension)."
      },
      {
        "letter": "B",
        "text": "Prerenal (overload) proteinuria",
        "rationale": "Correct. Prerenal / overload proteinuria results from systemic overproduction of filterable low-molecular-weight proteins that exceed tubular reabsorption—classic examples include multiple myeloma (free light chains), rhabdomyolysis (myoglobinuria), paroxysmal nocturnal haemoglobinuria, and myelomonocytic leukaemia (lysozymuria)."
      },
      {
        "letter": "C",
        "text": "Postrenal proteinuria",
        "rationale": "Incorrect. Postrenal proteinuria stems from lower urinary tract inflammation, infection, haemorrhage, or prostatic secretions."
      },
      {
        "letter": "D",
        "text": "Orthostatic (postural) proteinuria",
        "rationale": "Incorrect. Orthostatic proteinuria is caused by haemodynamic glomerular changes upon standing."
      }
    ],
    "clinicalPearl": "Prerenal (overload) proteinuria occurs when overproduced low-MW proteins (myeloma light chains, myoglobin, haemoglobin, lysozyme) overwhelm normal tubular reabsorption."
  },
  {
    "id": "urs_phy_l7_8_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which pairing of genetic syndromes BEST matches these tw — Donnai-Barrow syndrome and X-linked Lowe s",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two paediatric geneticists compare two rare inherited causes of tubular proteinuria presenting in childhood. The first child has an autosomal recessive disorder characterized by a complete lack of functional megalin/cubilin (AMN/cubilin gene defect), while the second child has an X-linked disorder characterized by defective regulation and inability to recycle megalin back to the apical brush border.",
    "question": "Which pairing of genetic syndromes BEST matches these two patients respectively?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Goodpasture syndrome and Gitelman syndrome",
        "rationale": "Incorrect. Goodpasture and Gitelman syndromes do not represent these megalin defects."
      },
      {
        "letter": "B",
        "text": "Liddle syndrome and Fanconi anaemia",
        "rationale": "Incorrect. Liddle syndrome affects ENaC in the collecting duct, not proximal tubular megalin."
      },
      {
        "letter": "C",
        "text": "Donnai-Barrow syndrome and X-linked Lowe syndrome",
        "rationale": "Correct. Donnai-Barrow syndrome (rare autosomal recessive; lack of functional megalin / AMN-cubilin) and X-linked Lowe syndrome (defective regulation / inability to recycle megalin) are the two inherited mechanisms of decreased tubular protein reabsorption highlighted in the lecture."
      },
      {
        "letter": "D",
        "text": "Alport syndrome and Bartter syndrome",
        "rationale": "Incorrect. Neither Alport nor Bartter syndrome is the megalin/cubilin defect described in the lecture."
      }
    ],
    "clinicalPearl": "Inherited tubular proteinuria from defective albumin endocytosis includes Donnai-Barrow syndrome (absent functional megalin/cubilin) and X-linked Lowe syndrome (impaired megalin recycling)."
  },
  {
    "id": "urs_phy_l7_8_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Which molecular sequence MOST accurately describes how h — High tubular albumin drives ROS (via PKC–N",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old man with diabetic nephropathy and persistent heavy proteinuria (3.5 g/day) is started on an angiotensin-converting enzyme (ACE) inhibitor to slow progression to chronic renal failure. In addition to lowering glomerular filtration pressure, his nephrologist explains that excessive albumin in the proximal tubule actively accelerates tubulo-interstitial fibrosis through inflammatory signaling and renin-angiotensin system (RAS) activation.",
    "question": "Which molecular sequence MOST accurately describes how heavy proteinuria promotes chronic kidney damage?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "High tubular albumin raises plasma oncotic pressure and enhances blood buffering capacity",
        "rationale": "Incorrect. Systemic protein loss decreases plasma oncotic pressure, blood buffering ability, hormone/drug binding, and antioxidant capacity."
      },
      {
        "letter": "B",
        "text": "High tubular albumin suppresses ROS production and upregulates megalin/cubilin to protect tubular cells",
        "rationale": "Incorrect. High tubular albumin increases (not suppresses) ROS and stimulates TGF-β which inhibits (not upregulates) megalin/cubilin."
      },
      {
        "letter": "C",
        "text": "High tubular albumin selectively destroys the vasa recta without stimulating cytokines or fibrosis",
        "rationale": "Incorrect. Proteinuria directly stimulates chemokines, inflammatory cell recruitment, and profibrotic mediators in the tubulo-interstitium."
      },
      {
        "letter": "D",
        "text": "High tubular albumin drives ROS (via PKC–NADPH oxidase → NF-κB and AP-1), induces chemokines (MCP-1, RANTES) and profibrotic TGF-β (which inhibits megalin/cubilin and increases albumin filtration), and activates RAS via megalin/cubilin",
        "rationale": "Correct. Excessive tubular albumin triggers intracellular ROS via PKC–NADPH oxidase (activating NF-κB and AP-1), stimulates proximal tubular cells to synthesize chemokines (MCP-1, RANTES) recruiting monocytes/T cells/neutrophils and profibrotic molecules (endothelin, Ang II, TGF-β—which further inhibits megalin/cubilin endocytosis and increases albumin filtration), and activates RAS via megalin/cubilin; RAS inhibitors delay or prevent chronic renal failure."
      }
    ],
    "clinicalPearl": "Heavy tubular albumin is nephrotoxic—driving PKC–NADPH oxidase ROS, MCP-1/RANTES inflammation, TGF-β fibrosis (which further blocks megalin/cubilin), and RAS activation, which is why RAS inhibitors slow chronic renal failure. ---"
  },
  {
    "id": "urs_phy_l7_8_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "(PBQ): Micturition Reflex and Voluntary Control of Urination",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 30-year-old man feels the urge to micturate while driving back home from work. He decides to hold his urge until he reaches home, where he voluntarily voids.\n(a) Describe the micturition reflex arc in this man once bladder filling excites bladder wall stretch receptors. (3 M)\n(b) Explain how he voluntarily holds his urge to micturate while driving (1.5 M), and describe ONE voluntary mechanism he uses to initiate voiding once he reaches home (1.5 M). (3 M)",
    "totalMarks": 14.5,
    "modelAnswer": "Part (a) — Micturition Reflex Arc (3 M; 0.5 M per component/step):\nReceptor (0.5 M): Bladder filling stretches stretch receptors in the bladder wall (detrusor) (0.5 M).\nAfferent fibers (0.5 M): Sensory impulses travel via pelvic nerve afferent fibers (0.5 M).\nIntegrating center (0.5 M): Relayed to the sacral spinal cord (S2–S4) (and ascending impulses inform the cerebral cortex of fullness) (0.5 M).\nEfferent parasympathetic outflow (0.5 M): Parasympathetic motor neurons in the pelvic nerve (S2–S4) release ACh (M3 receptors) (0.5 M).\nEffector — detrusor & internal sphincter (0.5 M): Detrusor muscle contracts, mechanically pulling open / relaxing the internal urethral sphincter (0.5 M).\nEffector — external sphincter (0.5 M): Inhibition of somatic motor neurons (pudendal nerve) relaxes the external urethral sphincter, allowing urine expulsion aided by gravity (0.5 M).\nPart (b) — Voluntary Holding & Voluntary Initiation (3 M):\nHolding the urge while driving (1.5 M; 0.5 M per point):\nHigher brain centers (cerebral cortex) stimulate sympathetic (hypogastric) outflow and inhibit parasympathetic (pelvic) outflow (0.5 M).\nDetrusor wall relaxes, causing the desire to urinate to temporarily disappear (0.5 M).\nSomatic pudendal motor neuron firing is maintained, keeping the external urethral sphincter closed (0.5 M).\nInitiating voiding voluntarily at home (1.5 M; accept EITHER mechanism in full):\nMechanism 1: Voluntarily contract abdominal muscles (0.5 M) → increases intravesical pressure forcing urine into the bladder neck and urethra (0.5 M) → stretches wall stretch receptors, exciting the micturition reflex and inhibiting the external sphincter (0.5 M).\nOR Mechanism 2: Voluntarily relax the external urethral sphincter and pelvic diaphragm (0.5 M) → lowering of the pelvic floor pulls open the internal urethral sphincter (0.5 M) → stretches the bladder wall, exciting the micturition reflex (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l7_8_seq_1_r1",
        "label": "Part (a) — Micturition Reflex Arc :",
        "marks": 3,
        "keywords": [
          "part",
          "micturition",
          "reflex"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r2",
        "label": "Receptor : Bladder filling stretches stretch receptors in the bladder wall (detrusor)",
        "marks": 0.5,
        "keywords": [
          "receptor",
          "bladder",
          "filling",
          "stretches",
          "stretch",
          "receptors"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r3",
        "label": "Afferent fibers : Sensory impulses travel via pelvic nerve afferent fibers",
        "marks": 0.5,
        "keywords": [
          "afferent",
          "fibers",
          "sensory",
          "impulses",
          "travel",
          "pelvic"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r4",
        "label": "Integrating center : Relayed to the sacral spinal cord (S2–S4) (and ascending impulses inform the cerebral cortex of fullness)",
        "marks": 0.5,
        "keywords": [
          "integrating",
          "center",
          "relayed",
          "sacral",
          "spinal",
          "cord"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r5",
        "label": "Efferent parasympathetic outflow : Parasympathetic motor neurons in the pelvic nerve (S2–S4) release ACh (M3 receptors)",
        "marks": 0.5,
        "keywords": [
          "efferent",
          "parasympathetic",
          "outflow",
          "motor",
          "neurons",
          "pelvic"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r6",
        "label": "Effector — detrusor & internal sphincter : Detrusor muscle contracts, mechanically pulling open / relaxing the internal urethral sphincter",
        "marks": 0.5,
        "keywords": [
          "effector",
          "detrusor",
          "internal",
          "sphincter",
          "muscle",
          "contracts"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r7",
        "label": "Effector — external sphincter : Inhibition of somatic motor neurons (pudendal nerve) relaxes the external urethral sphincter, allowing urine",
        "marks": 0.5,
        "keywords": [
          "effector",
          "external",
          "sphincter",
          "inhibition",
          "somatic",
          "motor"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r8",
        "label": "Part (b) — Voluntary Holding & Voluntary Initiation :",
        "marks": 3,
        "keywords": [
          "part",
          "voluntary",
          "holding",
          "initiation"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r9",
        "label": "Holding the urge while driving :",
        "marks": 1.5,
        "keywords": [
          "holding",
          "urge",
          "while",
          "driving"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r10",
        "label": "Higher brain centers (cerebral cortex) stimulate sympathetic (hypogastric) outflow and inhibit parasympathetic (pelvic) outflow",
        "marks": 0.5,
        "keywords": [
          "higher",
          "brain",
          "centers",
          "stimulate",
          "sympathetic",
          "outflow"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r11",
        "label": "Detrusor wall relaxes, causing the desire to urinate to temporarily disappear",
        "marks": 0.5,
        "keywords": [
          "detrusor",
          "wall",
          "relaxes",
          "causing",
          "desire",
          "urinate"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r12",
        "label": "Somatic pudendal motor neuron firing is maintained, keeping the external urethral sphincter closed",
        "marks": 0.5,
        "keywords": [
          "somatic",
          "pudendal",
          "motor",
          "neuron",
          "firing",
          "maintained"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r13",
        "label": "Initiating voiding voluntarily at home :",
        "marks": 1.5,
        "keywords": [
          "initiating",
          "voiding",
          "voluntarily",
          "home"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r14",
        "label": "Mechanism 1: Voluntarily contract abdominal muscles → increases intravesical pressure forcing urine into the bladder neck and urethra → stre",
        "marks": 0.5,
        "keywords": [
          "mechanism",
          "voluntarily",
          "contract",
          "abdominal",
          "muscles",
          "increases"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_1_r15",
        "label": "OR Mechanism 2: Voluntarily relax the external urethral sphincter and pelvic diaphragm → lowering of the pelvic floor pulls open the interna",
        "marks": 0.5,
        "keywords": [
          "mechanism",
          "voluntarily",
          "relax",
          "external",
          "urethral",
          "sphincter"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Cystometrogram and Micturition Abnormalities",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the three segments (Ia, Ib, and II) of a normal cystometrogram, explaining the physiological basis of Segment Ib. (3 M)\n(b) Compare the bladder pathophysiology of deafferentation (e.g. tabes dorsalis), denervation (e.g. cauda equina tumor), and spinal cord transection above the sacral segment (both during and after spinal shock). (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Cystometrogram Segments (3 M):\nSegment Ia (0.5 M): Volume < 100 mL; a slight initial linear increase in intravesical pressure (0.5 M).\nSegment Ib (1.5 M): Volume 100–300 mL; a flat plateau where increasing volume causes minimal/slight pressure rise (0.5 M), explained by smooth muscle plasticity (0.5 M) and the Law of Laplace (P = 2T/R) (valid < 400 mL) (0.5 M).\nSegment II (1 M): Volume 300–400 mL; a sudden rapid rise in intravesical pressure (0.5 M) that triggers the micturition reflex (0.5 M).\nPart (b) — Micturition Abnormalities (3 M; 1 M per condition):\nDeafferentation (e.g. tabes dorsalis / dorsal root disease) (1 M): Micturition reflex disappears (0.5 M); bladder becomes distended, thin-walled, and hypotonic, with incontinence from weak intrinsic smooth muscle stretch contractions (0.5 M).\nDenervation (e.g. cauda equina tumor; afferent + efferent damage) (1 M): Reflex disappears and bladder is initially flaccid and distended (0.5 M), then develops denervation hypersensitivity, becoming small with a hypertrophied wall and urinary incontinence (0.5 M).\nSpinal cord transection above sacral segment (1 M): During spinal shock: all reflexes disappear, bladder is flaccid and overfilled (overflow incontinence) (0.5 M). After spinal shock: sacral micturition reflex reappears, but with no voluntary cortical control (inhibition/facilitation) (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l7_8_seq_2_r1",
        "label": "Part (a) — Cystometrogram Segments :",
        "marks": 3,
        "keywords": [
          "part",
          "cystometrogram",
          "segments"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r2",
        "label": "Segment Ia : Volume < 100 mL; a slight initial linear increase in intravesical pressure",
        "marks": 0.5,
        "keywords": [
          "segment",
          "volume",
          "slight",
          "initial",
          "linear",
          "increase"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r3",
        "label": "Segment Ib : Volume 100–300 mL; a flat plateau where increasing volume causes minimal/slight pressure rise , explained by smooth muscle plas",
        "marks": 1.5,
        "keywords": [
          "segment",
          "volume",
          "flat",
          "plateau",
          "increasing",
          "causes"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r4",
        "label": "Segment II : Volume 300–400 mL; a sudden rapid rise in intravesical pressure that triggers the micturition reflex",
        "marks": 1,
        "keywords": [
          "segment",
          "volume",
          "sudden",
          "rapid",
          "rise",
          "intravesical"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r5",
        "label": "Part (b) — Micturition Abnormalities :",
        "marks": 3,
        "keywords": [
          "part",
          "micturition",
          "abnormalities"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r6",
        "label": "Deafferentation (e.g. tabes dorsalis / dorsal root disease) : Micturition reflex disappears ; bladder becomes distended, thin-walled, and hy",
        "marks": 1,
        "keywords": [
          "deafferentation",
          "micturition",
          "reflex",
          "disappears",
          "bladder",
          "becomes"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r7",
        "label": "Denervation (e.g. cauda equina tumor; afferent + efferent damage) : Reflex disappears and bladder is initially flaccid and distended , then ",
        "marks": 1,
        "keywords": [
          "denervation",
          "reflex",
          "disappears",
          "bladder",
          "initially",
          "flaccid"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_2_r8",
        "label": "Spinal cord transection above sacral segment : During spinal shock: all reflexes disappear, bladder is flaccid and overfilled (overflow inco",
        "marks": 1,
        "keywords": [
          "spinal",
          "cord",
          "transection",
          "above",
          "sacral",
          "segment"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Glomerular Filtration Barrier Structure, Resistance, and Selectivity",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the three layers of the glomerular filtration membrane (including pore/slit sizes or sublayers) and state each layer's percentage contribution to filtration resistance. (3 M)\n(b) Explain how pore size (including the 4 nm and 8 nm cut-offs) and electrical charge govern the permeability selectivity of the glomerular filtration barrier. (3 M)",
    "totalMarks": 15,
    "modelAnswer": "Part (a) — Three Layers & Filtration Resistance (3 M; 1 M per layer):\nCapillary endothelium (1 M): Fenestrated endothelial cells with 70–100 nm pores (0.5 M); contributes 2% of filtration resistance (0.5 M).\nGlomerular basement membrane (GBM) (1 M): Three sublayers (electron-lucent lamina rara interna & externa and thick electron-dense lamina densa) composed of type IV collagen, laminin, polyanionic proteoglycans (heparan/chondroitin sulphate), fibronectin, and glycoproteins (0.5 M); contributes 50% of filtration resistance (0.5 M).\nBowman's visceral epithelium / podocytes (1 M): Interdigitating foot processes (pedicels) separated by 20–30 nm filtration slits bridged by a thin slit diaphragm (0.5 M); contributes 48% of filtration resistance (0.5 M).\nPart (b) — Size & Charge Selectivity (3 M):\nPore size selectivity (1.5 M; 0.5 M per cut-off):\nFunctional permeability corresponds to a pore size of ~8 nm; molecules < 4 nm are freely filtered (0.5 M).\nMolecules > 8 nm are not filtered at all (zero permeability) (0.5 M).\nMolecules between 4 and 8 nm are filtered inversely proportional to their diameter (0.5 M).\nElectrical charge selectivity (1.5 M; 0.5 M per point):\nAll three GBM layers and membrane pores carry fixed negative charges (polyanionic proteoglycans and sialic acid–rich glycoproteins / sialoproteins) (0.5 M).\nActs as an electrostatic barrier repelling negatively charged macromolecules (polyanions such as albumin) (0.5 M).\nMembrane is more permeable to neutral and cationic particles than polyanionic particles of identical radius (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l7_8_seq_3_r1",
        "label": "Part (a) — Three Layers & Filtration Resistance :",
        "marks": 3,
        "keywords": [
          "part",
          "three",
          "layers",
          "filtration",
          "resistance"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r2",
        "label": "Capillary endothelium : Fenestrated endothelial cells with 70–100 nm pores ; contributes 2% of filtration resistance",
        "marks": 1,
        "keywords": [
          "capillary",
          "endothelium",
          "fenestrated",
          "endothelial",
          "cells",
          "pores"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r3",
        "label": "Glomerular basement membrane (GBM) : Three sublayers (electron-lucent lamina rara interna & externa and thick electron-dense lamina densa) c",
        "marks": 1,
        "keywords": [
          "glomerular",
          "basement",
          "membrane",
          "three",
          "sublayers",
          "composed"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r4",
        "label": "Bowman's visceral epithelium / podocytes : Interdigitating foot processes (pedicels) separated by 20–30 nm filtration slits bridged by a thi",
        "marks": 1,
        "keywords": [
          "bowman",
          "visceral",
          "epithelium",
          "podocytes",
          "interdigitating",
          "foot"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r5",
        "label": "Part (b) — Size & Charge Selectivity :",
        "marks": 3,
        "keywords": [
          "part",
          "size",
          "charge",
          "selectivity"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r6",
        "label": "Pore size selectivity :",
        "marks": 1.5,
        "keywords": [
          "pore",
          "size",
          "selectivity"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r7",
        "label": "Functional permeability corresponds to a pore size of ~8 nm; molecules < 4 nm are freely filtered",
        "marks": 0.5,
        "keywords": [
          "functional",
          "permeability",
          "corresponds",
          "pore",
          "size",
          "molecules"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r8",
        "label": "Molecules > 8 nm are not filtered at all (zero permeability)",
        "marks": 0.5,
        "keywords": [
          "molecules",
          "filtered"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r9",
        "label": "Molecules between 4 and 8 nm are filtered inversely proportional to their diameter",
        "marks": 0.5,
        "keywords": [
          "molecules",
          "between",
          "filtered",
          "inversely",
          "proportional",
          "diameter"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r10",
        "label": "Electrical charge selectivity :",
        "marks": 1.5,
        "keywords": [
          "electrical",
          "charge",
          "selectivity"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r11",
        "label": "All three GBM layers and membrane pores carry fixed negative charges (polyanionic proteoglycans and sialic acid–rich glycoproteins / sialopr",
        "marks": 0.5,
        "keywords": [
          "three",
          "layers",
          "membrane",
          "pores",
          "carry",
          "fixed"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r12",
        "label": "Acts as an electrostatic barrier repelling negatively charged macromolecules (polyanions such as albumin)",
        "marks": 0.5,
        "keywords": [
          "acts",
          "electrostatic",
          "barrier",
          "repelling",
          "negatively",
          "charged"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_3_r13",
        "label": "Membrane is more permeable to neutral and cationic particles than polyanionic particles of identical radius",
        "marks": 0.5,
        "keywords": [
          "membrane",
          "more",
          "permeable",
          "neutral",
          "cationic",
          "particles"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "Starling Forces and Proximal Tubular Albumin Endocytosis",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the Starling equation for GFR and calculate the Effective Filtration Pressure (EFP) at both the afferent end (P_GC 45, P_BS 10, π_GC 25, π_BS 0 mmHg) and efferent end (P_GC 44, P_BS 10, π_GC 34, π_BS 0 mmHg) of a glomerular capillary. (2 M)\n(b) Outline the step-by-step receptor-mediated endocytic pathway by which proximal tubular cells reabsorb and process filtered albumin. (4 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — Starling Equation & EFP Calculations (2 M):\nEquation (1 M): GFR = Kf [(P_GC − P_BS) − (π_GC − π_BS)] (or Net Filtration Pressure = (P_GC + π_BS) − (π_GC + P_BS)) (1 M).\nAfferent EFP (0.5 M): (45 − 10) − (25 − 0) = 10 mmHg (0.5 M).\nEfferent EFP (0.5 M): (44 − 10) − (34 − 0) = 0 mmHg (filtration equilibrium) (0.5 M).\nPart (b) — Proximal Tubular Albumin Endocytic Pathway (4 M; 0.5–1 M per step):\nStep 1 — Apical binding (1 M): Filtered albumin binds to the megalin (517 kDa) / cubilin (460 kDa) receptor complex on the apical brush border of proximal tubular cells (1 M).\nStep 2 — Internalization (0.5 M): Internalized via clathrin-coated vesicles, which fuse with early / sorting endosomes (0.5 M).\nStep 3 — Acidification & dissociation (1 M): Acidification of endosomes (pH 5–6) dissociates albumin from the megalin/cubilin complex (1 M).\nStep 4 — Receptor recycling (0.5 M): The megalin/cubilin complex is recycled back to the apical brush-border membrane via recycling endosomes (0.5 M).\nStep 5 — Lysosomal degradation & exocytosis (1 M): Unbound albumin moves to late endosomes/lysosomes for degradation by cathepsin B (and other lysosomal proteases) into peptides and amino acids (0.5 M), which are exocytosed to the basolateral and apical sides (with < 1% intact albumin lost in urine) (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l7_8_seq_4_r1",
        "label": "Part (a) — Starling Equation & EFP Calculations :",
        "marks": 2,
        "keywords": [
          "part",
          "starling",
          "equation",
          "calculations"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r2",
        "label": "Equation : GFR = Kf [(P_GC − P_BS) − (π_GC − π_BS)] (or Net Filtration Pressure = (P_GC + π_BS) − (π_GC + P_BS))",
        "marks": 1,
        "keywords": [
          "equation"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r3",
        "label": "Afferent EFP : (45 − 10) − (25 − 0) = 10 mmHg",
        "marks": 0.5,
        "keywords": [
          "afferent",
          "mmhg"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r4",
        "label": "Efferent EFP : (44 − 10) − (34 − 0) = 0 mmHg (filtration equilibrium)",
        "marks": 0.5,
        "keywords": [
          "efferent",
          "mmhg"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r5",
        "label": "Step 1 — Apical binding : Filtered albumin binds to the megalin (517 kDa) / cubilin (460 kDa) receptor complex on the apical brush border of",
        "marks": 1,
        "keywords": [
          "step",
          "apical",
          "binding",
          "filtered",
          "albumin",
          "binds"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r6",
        "label": "Step 2 — Internalization : Internalized via clathrin-coated vesicles, which fuse with early / sorting endosomes",
        "marks": 0.5,
        "keywords": [
          "step",
          "internalization",
          "internalized",
          "clathrin-coated",
          "vesicles",
          "fuse"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r7",
        "label": "Step 3 — Acidification & dissociation : Acidification of endosomes (pH 5–6) dissociates albumin from the megalin/cubilin complex",
        "marks": 1,
        "keywords": [
          "step",
          "acidification",
          "dissociation",
          "endosomes",
          "dissociates",
          "albumin"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r8",
        "label": "Step 4 — Receptor recycling : The megalin/cubilin complex is recycled back to the apical brush-border membrane via recycling endosomes",
        "marks": 0.5,
        "keywords": [
          "step",
          "receptor",
          "recycling",
          "megalin",
          "cubilin",
          "complex"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_4_r9",
        "label": "Step 5 — Lysosomal degradation & exocytosis : Unbound albumin moves to late endosomes/lysosomes for degradation by cathepsin B (and other ly",
        "marks": 1,
        "keywords": [
          "step",
          "lysosomal",
          "degradation",
          "exocytosis",
          "unbound",
          "albumin"
        ]
      }
    ]
  },
  {
    "id": "urs_phy_l7_8_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-7-8-micturition-glomerular-filtration-barrie",
    "lectureTitle": "LEC 7 & 8: Micturition, Glomerular Filtration Barriers & Proteinuria",
    "title": "(PBQ): Clinical Proteinuria, Systemic Effects, and Progression of Kidney Damage",
    "sourceTag": "UiTM URS · PHY LEC 7 & 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 55-year-old man with long-standing poorly controlled diabetes mellitus and hypertension presents with peripheral oedema and persistent proteinuria of 2.4 g/day.\n(a) Define clinical proteinuria and albuminuria (including sex-specific mg/g creatinine cut-offs), and state THREE systemic effects of excessive protein loss. (3 M)\n(b) Explain the cellular and molecular mechanisms by which excessive albumin in the proximal tubule drives progressive chronic tubulo-interstitial kidney damage, and state why RAS inhibitors are clinically beneficial. (3 M)",
    "totalMarks": 13,
    "modelAnswer": "Part (a) — Definitions & Systemic Effects (3 M):\nProteinuria definition (0.5 M): Urinary excretion of > 150 mg/day of mixed proteins (or concentration > 200 mg/L) (0.5 M).\nAlbuminuria definition (1 M): Urinary excretion of > 30 mg/day of albumin (0.5 M), or > 30 mg/g creatinine in females and > 20 mg/g creatinine in males in a single spot sample (0.5 M).\nThree systemic effects (0.5 M each = 1.5 M; any THREE):\n1. Decreases plasma oncotic pressure (altering fluid movement across ECF compartments / oedema) (0.5 M).\n2. Affects hormone or drug binding and transport (0.5 M).\n3. Decreases the buffering ability of blood (0.5 M).\n4. Decreases anti-oxidant capacity (0.5 M).\nPart (b) — Renal Progression Mechanisms & RAS Inhibitors (3 M; 0.5–1 M per point):\nROS & transcription factor activation (0.5 M): Excessive albumin drives intracellular ROS production via a PKC–NADPH oxidase pathway, activating NF-κB and AP-1 (0.5 M).\nChemokine & inflammatory recruitment (1 M): Stimulates proximal tubular cells to synthesize chemokines (MCP-1, RANTES), recruiting monocytes, T cells, interleukins, and neutrophils (0.5 M), plus fibrosis-promoting molecules (endothelin, angiotensin II, TGF-β) (0.5 M).\nTGF-β vicious cycle (0.5 M): TGF-β inhibits megalin- and cubilin-mediated albumin endocytosis (worsening albuminuria) and increases albumin filtration (0.5 M).\nRAS activation & RAS inhibitors (1 M): High albumin activates the renin-angiotensin system (RAS) through megalin and cubilin (0.5 M); therefore RAS inhibitors delay or prevent the development of chronic renal failure (0.5 M).",
    "rubric": [
      {
        "id": "urs_phy_l7_8_seq_5_r1",
        "label": "Part (a) — Definitions & Systemic Effects :",
        "marks": 3,
        "keywords": [
          "part",
          "definitions",
          "systemic",
          "effects"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r2",
        "label": "Proteinuria definition : Urinary excretion of > 150 mg/day of mixed proteins (or concentration > 200 mg/L)",
        "marks": 0.5,
        "keywords": [
          "proteinuria",
          "definition",
          "urinary",
          "excretion",
          "mixed",
          "proteins"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r3",
        "label": "Albuminuria definition : Urinary excretion of > 30 mg/day of albumin , or > 30 mg/g creatinine in females and > 20 mg/g creatinine in males ",
        "marks": 1,
        "keywords": [
          "albuminuria",
          "definition",
          "urinary",
          "excretion",
          "albumin",
          "creatinine"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r4",
        "label": "Three systemic effects :",
        "marks": 0.5,
        "keywords": [
          "three",
          "systemic",
          "effects"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r5",
        "label": "1. Decreases plasma oncotic pressure (altering fluid movement across ECF compartments / oedema)",
        "marks": 0.5,
        "keywords": [
          "decreases",
          "plasma",
          "oncotic",
          "pressure"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r6",
        "label": "2. Affects hormone or drug binding and transport",
        "marks": 0.5,
        "keywords": [
          "affects",
          "hormone",
          "drug",
          "binding",
          "transport"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r7",
        "label": "3. Decreases the buffering ability of blood",
        "marks": 0.5,
        "keywords": [
          "decreases",
          "buffering",
          "ability",
          "blood"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r8",
        "label": "4. Decreases anti-oxidant capacity",
        "marks": 0.5,
        "keywords": [
          "decreases",
          "anti-oxidant",
          "capacity"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r9",
        "label": "Part (b) — Renal Progression Mechanisms & RAS Inhibitors :",
        "marks": 3,
        "keywords": [
          "part",
          "renal",
          "progression",
          "mechanisms",
          "inhibitors"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r10",
        "label": "ROS & transcription factor activation : Excessive albumin drives intracellular ROS production via a PKC–NADPH oxidase pathway, activating NF",
        "marks": 0.5,
        "keywords": [
          "transcription",
          "factor",
          "activation",
          "excessive",
          "albumin",
          "drives"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r11",
        "label": "Chemokine & inflammatory recruitment : Stimulates proximal tubular cells to synthesize chemokines (MCP-1, RANTES), recruiting monocytes, T c",
        "marks": 1,
        "keywords": [
          "chemokine",
          "inflammatory",
          "recruitment",
          "stimulates",
          "proximal",
          "tubular"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r12",
        "label": "TGF-β vicious cycle : TGF-β inhibits megalin- and cubilin-mediated albumin endocytosis (worsening albuminuria) and increases albumin filtrat",
        "marks": 0.5,
        "keywords": [
          "tgf-",
          "vicious",
          "cycle",
          "inhibits",
          "megalin-",
          "cubilin-mediated"
        ]
      },
      {
        "id": "urs_phy_l7_8_seq_5_r13",
        "label": "RAS activation & RAS inhibitors : High albumin activates the renin-angiotensin system (RAS) through megalin and cubilin ; therefore RAS inhi",
        "marks": 1,
        "keywords": [
          "activation",
          "inhibitors",
          "high",
          "albumin",
          "activates",
          "renin-angiotensin"
        ]
      }
    ]
  },
  {
    "id": "urs_mmp_phm_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "UTI Classification, Aetiology, Host Factors, and Virulence Factors",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the epidemiology, aetiology, and pathogenesis of urinary tract infection (UTI):",
    "statements": [
      {
        "id": "urs_mmp_phm_mtf_1_a",
        "label": "A",
        "text": "Uncomplicated UTI is limited to non-pregnant women with no known relevant anatomical or functional urinary tract abnormalities or comorbidities, whereas UTIs in men, pregnant women, diabetics, or catheterized patients are complicated.",
        "isTrue": true,
        "rationale": "Uncomplicated UTI occurs only in non-pregnant women without urinary tract abnormalities or comorbidities; men, pregnant women, catheterized patients, renal disease, and diabetes are complicated UTIs. (Trap-word check: \"non-pregnant women\" — pregnancy automatically makes a UTI complicated.)"
      },
      {
        "id": "urs_mmp_phm_mtf_1_b",
        "label": "B",
        "text": "Common Gram-negative uropathogens include UPEC, Klebsiella pneumoniae, Proteus mirabilis, and Pseudomonas aeruginosa (HAI), while common Gram-positive agents include Staphylococcus saprophyticus, Enterococcus spp., Streptococcus agalactiae, and Staphylococcus aureus (HAI).",
        "isTrue": true,
        "rationale": "All listed Gram-negative and Gram-positive organisms (including HAI pathogens P. aeruginosa and S. aureus, plus C. albicans as a common HAI fungus) match the lecture table. (Trap-word check: HAI designations — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_1_c",
        "label": "C",
        "text": "Adenovirus is an uncommon viral cause of haemorrhagic cystitis, whereas Schistosoma haematobium causes urinary schistosomiasis with egg calcification, granulomatous reactions, and bladder cancer risk.",
        "isTrue": true,
        "rationale": "Adenovirus causes haemorrhagic cystitis (hantavirus causes renal syndrome), and S. haematobium eggs penetrate the bladder causing granulomatous reactions, calcification, obstruction/hydronephrosis, cystitis, urethritis, and bladder cancer. (Trap-word check: \"Adenovirus\" and \"S. haematobium\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_1_d",
        "label": "D",
        "text": "Urease produced by uropathogenic Escherichia coli (UPEC) hydrolyzes urea into ammonia (NH₃), alkalinizing urine to form struvite stones.",
        "isTrue": false,
        "trapWord": "uropathogenic Escherichia coli (UPEC",
        "rationale": "Urease (hydrolyzing urea → NH₃, alkalinizing urine, forming struvite stones) is a hallmark virulence factor of Proteus mirabilis, NOT UPEC. UPEC virulence factors are P. fimbriae (adhesion), capsular antigen (inhibits phagocytosis), and haemolysin (renal damage). \" — organism swap with P. mirabilis.)"
      },
      {
        "id": "urs_mmp_phm_mtf_1_e",
        "label": "E",
        "text": "Vesicoureteral reflux (VUR), renal stones, prostatic hypertrophy, and neurogenic bladder (paraplegia, spina bifida, multiple sclerosis) predispose to UTI by causing abnormal urine flow and incomplete bladder emptying.",
        "isTrue": true,
        "rationale": "Obstruction (pregnancy, prostatic hypertrophy, stone, tumour, stricture), neurogenic loss (paraplegia, spina bifida, MS, diabetes), and anatomical VUR all impair complete bladder emptying. (Trap-word check: all listed under abnormal urine flow/incomplete emptying.)"
      }
    ]
  },
  {
    "id": "urs_mmp_phm_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "UTI Clinical Features, Specimen Collection, Culture, and Treatment",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning clinical manifestations, laboratory diagnosis, and treatment of UTI:",
    "statements": [
      {
        "id": "urs_mmp_phm_mtf_2_a",
        "label": "A",
        "text": "Upper UTI (pyelonephritis) classically presents with fever, loin/flank/colic pain, nausea/vomiting, and costovertebral-angle tenderness, whereas lower UTI (cystitis) presents with dysuria, urgency, frequency, and suprapubic pain or tenderness.",
        "isTrue": true,
        "rationale": "Lower UTI may also be asymptomatic in elderly patients, children, and pregnancy; both lower and upper UTI can exhibit haematuria and pyuria. (Trap-word check: \"costovertebral-angle tenderness\" vs \"suprapubic tenderness\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_2_b",
        "label": "B",
        "text": "The optimal specimen for diagnosing urinary schistosomiasis is an early morning midstream urine (MSU) sample collected over three consecutive days.",
        "isTrue": false,
        "trapWord": "early morning midstream urine... three consecutive days\" — confuses schistosomiasis with renal TB",
        "rationale": "Urinary schistosomiasis requires an early afternoon, last-voided urine specimen; 3 consecutive early-morning samples are collected for renal tuberculosis (M. tuberculosis)."
      },
      {
        "id": "urs_mmp_phm_mtf_2_c",
        "label": "C",
        "text": "Significant bacteriuria is defined as > 10⁵ organisms/mL of a single or predominantly one species in an MSU sample, or ANY organism detected in urine from a catheter, nephrostomy tube, or suprapubic aspiration.",
        "isTrue": true,
        "rationale": "MSU requires > 10⁵ organisms/mL (≥ 25 colonies on CLED agar), whereas catheter, nephrostomy tube, or suprapubic aspiration samples are significant with any organism. (Trap-word check: \"ANY organism\" for invasive collection — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_2_d",
        "label": "D",
        "text": "On blood agar, Staphylococcus saprophyticus is gamma-haemolytic, Gram-positive cocci in clusters, catalase-positive, and novobiocin-resistant, whereas Enterococcus spp. is catalase-negative and PYR-positive.",
        "isTrue": true,
        "rationale": "Both biochemical profiles match the blood agar C&S identification slide verbatim. (Trap-word check: \"novobiocin-resistant\" for S. saprophyticus and \"PYR-positive\" for Enterococcus — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_2_e",
        "label": "E",
        "text": "First-line oral antibiotics for uncomplicated cystitis include nitrofurantoin, cephalexin, and trimethoprim-sulfamethoxazole, whereas complicated UTI and CAUTI are treated intravenously with agents such as amoxicillin-clavulanate, ampicillin-sulbactam, cefuroxime, or ceftriaxone.",
        "isTrue": true,
        "rationale": "Uncomplicated cystitis uses PO nitrofurantoin, cephalexin, or TMP-SMX; uncomplicated pyelonephritis uses PO (outpatient) or IV (inpatient) amoxicillin-clavulanate, ampicillin-sulbactam, or ciprofloxacin; complicated UTI/CAUTI uses IV amoxicillin-clavulanate, ampicillin-sulbactam, cefuroxime, or ceftriaxone. (Trap-word check: routes and drug lists match lecture table.)"
      }
    ]
  },
  {
    "id": "urs_mmp_phm_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Diuretic Classification, Sites of Action, and Pharmacodynamics",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the classification, sites of action, and molecular mechanisms of diuretic agents:",
    "statements": [
      {
        "id": "urs_mmp_phm_mtf_3_a",
        "label": "A",
        "text": "Acetazolamide reversibly binds the catalytic zinc atom of carbonic anhydrase in the proximal tubule, depleting intracellular H⁺, stalling NHE3, and forcing urinary excretion of up to 85% of filtered bicarbonate.",
        "isTrue": true,
        "rationale": "Zinc-site reversible inhibition of carbonic anhydrase in the PCT deprives NHE3 of H⁺, impairing HCO₃⁻ and Na⁺ reabsorption (up to 85% HCO₃⁻ wasting; weak diuresis). (Trap-word check: \"catalytic zinc atom\" and \"stalling NHE3\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_3_b",
        "label": "B",
        "text": "Mannitol is a metabolically inert osmotic diuretic that is freely filtered at the glomerulus, not reabsorbed, and remains in the tubular fluid acting as a \"water magnet.\"",
        "isTrue": true,
        "rationale": "Mannitol is metabolically inert, freely filtered, non-reabsorbed, and generates obligate osmotic diuresis. (Trap-word check: \"not reabsorbed\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_3_c",
        "label": "C",
        "text": "Frusemide competitively inhibits the chloride-binding site of the apical NKCC2 symporter in the thick ascending limb, abolishing the +10 mV lumen-positive charge and causing profound Ca²⁺ and Mg²⁺ wasting.",
        "isTrue": true,
        "rationale": "Frusemide binds the Cl⁻ site of NKCC2 in the TAL, collapsing the medullary osmotic gradient and +10 mV transepithelial potential, producing high-ceiling diuresis with Ca²⁺ and Mg²⁺ wasting. (Trap-word check: \"chloride-binding site\" and \"+10 mV\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_3_d",
        "label": "D",
        "text": "Hydrochlorothiazide inhibits the apical NCC cotransporter in the distal convoluted tubule, increasing urinary calcium excretion and lowering blood calcium levels.",
        "isTrue": false,
        "trapWord": "increasing urinary calcium excretion and lowering blood calcium\" — reversed; thiazides save calcium",
        "rationale": "Blocking NCC lowers intracellular Na⁺ in DCT cells, which drives basolateral Na⁺-Ca²⁺ exchange to enhance Ca²⁺ reabsorption (saving calcium and increasing blood Ca²⁺, while wasting K⁺)."
      },
      {
        "id": "urs_mmp_phm_mtf_3_e",
        "label": "E",
        "text": "Spironolactone competitively blocks intracellular mineralocorticoid receptors in the collecting duct to inhibit ENaC and Na⁺-K⁺-ATPase synthesis, producing high-ceiling diuresis.",
        "isTrue": false,
        "trapWord": "high-ceiling diuresis\" — efficacy class swapped with loop diuretics",
        "rationale": "Spironolactone produces weak diuresis (due to its distal collecting duct location), whereas loop diuretics (frusemide) produce high-ceiling diuresis."
      }
    ]
  },
  {
    "id": "urs_mmp_phm_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Pharmacokinetics (ADME) of Diuretic Agents",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the absorption, distribution, metabolism, and excretion (ADME) of diuretics:",
    "statements": [
      {
        "id": "urs_mmp_phm_mtf_4_a",
        "label": "A",
        "text": "Mannitol has ~20% oral bioavailability and acts as an osmotic laxative if taken orally, so it must be given intravenously and remains strictly confined to the extracellular fluid (ECF).",
        "isTrue": true,
        "rationale": "Mannitol cannot cross the GI tract effectively (~20% oral bioavailability → osmotic laxative), requires IV administration, stays strictly in the ECF, has zero metabolism, and is excreted by glomerular filtration. (Trap-word check: \"osmotic laxative\" and \"strict ECF confinement\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_4_b",
        "label": "B",
        "text": "Frusemide has erratic oral bioavailability (10%–100%, average ~50%) due to pH-dependent GI absorption, whereas torsemide and bumetanide offer predictable oral bioavailability (> 80%).",
        "isTrue": true,
        "rationale": "Frusemide (weak acid, pKa 3.6; 40 mg oral) has erratic 10%–100% bioavailability; equivalent doses of torsemide (20 mg) and bumetanide (1 mg) have predictable > 80% bioavailability. (Trap-word check: \"10%–100%\" vs \"> 80%\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_4_c",
        "label": "C",
        "text": "Spironolactone is a highly lipophilic 100% prodrug with a 48–72 hour onset delay whose oral absorption surges by ~95% when co-administered with food.",
        "isTrue": true,
        "rationale": "Taking lipophilic spironolactone with a meal boosts bioavailability by ~95%; it is > 90% protein-bound and a 100% prodrug with a 48–72 hour delay. (Trap-word check: \"100% prodrug (48–72h delay)\" and \"+95% with food\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_4_d",
        "label": "D",
        "text": "Because frusemide, hydrochlorothiazide, and acetazolamide are heavily protein-bound, they enter the nephron lumen mainly via passive glomerular filtration rather than active tubular secretion.",
        "isTrue": false,
        "trapWord": "passive glomerular filtration rather than active tubular secretion\" — reversed; passive filtration applies to mannitol",
        "rationale": "Protein-bound drugs (frusemide > 95%, acetazolamide ~90% in RBC reservoir, HCTZ 40–68%) bypass glomerular filtration and must be actively secreted into the proximal convoluted tubule via basolateral OAT1/OAT3 pumps."
      },
      {
        "id": "urs_mmp_phm_mtf_4_e",
        "label": "E",
        "text": "Active proximal tubular secretion via organic anion transporters (OAT1 and OAT3) is saturable and serves as the primary site of pharmacokinetic drug interactions with NSAIDs, probenecid, and certain ARBs.",
        "isTrue": true,
        "rationale": "OAT1/OAT3 secretion is saturable, explains reduced diuretic efficacy in severe renal failure, and is competitively blocked by NSAIDs, probenecid, and certain ARBs (e.g. valsartan). (Trap-word check: \"OAT1 and OAT3\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_mmp_phm_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Diuretic Adverse Effects and High-Risk Drug Interactions",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding serious adverse drug reactions and drug interactions of diuretics:",
    "statements": [
      {
        "id": "urs_mmp_phm_mtf_5_a",
        "label": "A",
        "text": "Acetazolamide can block the urea cycle and shunt neurotoxic ammonia to the brain (risking cerebral edema), while frusemide can paralyze inner ear ion transport causing irreversible deafness.",
        "isTrue": true,
        "rationale": "Both life-threatening physiological \"traps\" (acetazolamide → ammonia/brain swelling; frusemide → K⁺ loss & permanent deafness) are explicitly highlighted in the lecture. (Trap-word check: \"urea cycle\" and \"inner ear\" — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_5_b",
        "label": "B",
        "text": "Hydrochlorothiazide can precipitate acute angle-closure glaucoma and trigger latent diabetes mellitus by halting insulin release.",
        "isTrue": true,
        "rationale": "HCTZ risks emergency angle-closure glaucoma and latent diabetes by halting insulin release. (Trap-word check: both ADRs match slide 20.)"
      },
      {
        "id": "urs_mmp_phm_mtf_5_c",
        "label": "C",
        "text": "The \"Triple Whammy\" (NSAID + diuretic + ACE inhibitor/ARB) precipitates acute kidney injury (AKI) by combining volume depletion, afferent arteriolar constriction, and efferent arteriolar dilation.",
        "isTrue": true,
        "rationale": "NSAID (blocks vasodilatory PGE₂ → constricted afferent inflow) + diuretic (volume depletion) + ACEI/ARB (blocks Ang II → dilated efferent outflow) collapses glomerular filtration pressure to zero → AKI/ATN. (Trap-word check: afferent constriction + efferent dilation — accurate.)"
      },
      {
        "id": "urs_mmp_phm_mtf_5_d",
        "label": "D",
        "text": "Volume contraction induced by frusemide or hydrochlorothiazide accelerates renal lithium excretion, causing subtherapeutic lithium levels.",
        "isTrue": false,
        "trapWord": "accelerates renal lithium excretion\" — opposite direction; clearance plunges",
        "rationale": "Volume contraction triggers compensatory indiscriminate proximal tubular hoarding of Na⁺ and Li⁺, plunging lithium clearance and precipitating acute life-threatening lithium neurotoxicity (confusion, seizures, cardiovascular collapse)."
      },
      {
        "id": "urs_mmp_phm_mtf_5_e",
        "label": "E",
        "text": "Spironolactone metabolites (canrenone and 7α-TMS) both compete with digoxin for renal tubular secretion (raising serum digoxin 15%–25%) and cross-react with digoxin radioimmunoassays (causing falsely elevated lab readings).",
        "isTrue": true,
        "rationale": "Spironolactone metabolites (canrenone and 7α-TMS) create a \"twin threat\": pharmacokinetic toxicity (15%–25% ↑ digoxin → nausea, visual halos, heart block) AND analytical interference (falsely elevated radioimmunoassay readings). (Trap-word check: \"canrenone and 7α-TMS\" and \"15%–25%\" — exact details.)"
      }
    ]
  },
  {
    "id": "urs_mmp_phm_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which classification MOST accurately categorizes these p — Only Patient 1 has uncomplicated UTI; Pati",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Four patients present to an outpatient clinic with dysuria, urinary frequency, and bacteriuria: (1) a 25-year-old healthy non-pregnant woman with no comorbidities, (2) a 28-year-old pregnant woman at 20 weeks' gestation, (3) a 55-year-old man with benign prostatic hypertrophy, and (4) a 60-year-old woman with poorly controlled diabetes mellitus.",
    "question": "Which classification MOST accurately categorizes these patients' urinary tract infections?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Only Patient 1 has uncomplicated UTI; Patients 2, 3, and 4 have complicated UTI",
        "rationale": "Correct. Uncomplicated UTI is strictly limited to non-pregnant women with no known anatomical/functional urinary tract abnormalities or comorbidities (Patient 1); men, pregnant women, patients with urinary tract abnormalities/catheters/renal disease, and immunocompromised patients such as diabetics (Patients 2, 3, and 4) all have complicated UTIs."
      },
      {
        "letter": "B",
        "text": "Patients 1 and 2 have uncomplicated UTI; Patients 3 and 4 have complicated UTI",
        "rationale": "Incorrect. Pregnancy automatically classifies a UTI as complicated, so Patient 2 is not uncomplicated."
      },
      {
        "letter": "C",
        "text": "Patients 1, 2, and 4 have uncomplicated UTI; only Patient 3 has complicated UTI",
        "rationale": "Incorrect. Both pregnancy (Patient 2) and diabetes mellitus (Patient 4) are complicated UTIs."
      },
      {
        "letter": "D",
        "text": "All four patients have uncomplicated lower UTI because none has an indwelling catheter",
        "rationale": "Incorrect. Presence of a catheter is only one of several criteria for complicated UTI."
      }
    ],
    "clinicalPearl": "Any UTI in a man, pregnant woman, diabetic/immunocompromised host, catheterized patient, or patient with urinary tract obstruction/abnormality is classified as a complicated UTI."
  },
  {
    "id": "urs_mmp_phm_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which uropathogen and virulence factor are MOST likely r — Proteus mirabilis — urease",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with an indwelling urinary catheter develops recurrent urinary tract infections accompanied by strongly alkaline urine (pH 8.5) and a large staghorn struvite stone on abdominal imaging. Urine culture grows a Gram-negative rod whose primary virulence factor hydrolyzes urinary urea into ammonia, elevating urine pH and promoting magnesium ammonium phosphate crystal precipitation.",
    "question": "Which uropathogen and virulence factor are MOST likely responsible?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Staphylococcus saprophyticus — capsular antigen",
        "rationale": "Incorrect. S. saprophyticus is a Gram-positive coccus and does not cause urease-driven struvite stones here."
      },
      {
        "letter": "B",
        "text": "Proteus mirabilis — urease",
        "rationale": "Correct. Proteus mirabilis produces urease, which hydrolyzes urea to ammonia (NH₃), alkalinizing the urine and leading to struvite stone formation."
      },
      {
        "letter": "C",
        "text": "Pseudomonas aeruginosa — haemolysin",
        "rationale": "Incorrect. P. aeruginosa is an HAI Gram-negative rod, not the classic urease-producing struvite stone pathogen highlighted in the lecture."
      },
      {
        "letter": "D",
        "text": "Uropathogenic Escherichia coli — P. fimbriae",
        "rationale": "Incorrect. UPEC uses P. fimbriae (pyelonephritis-associated pili) for epithelial adhesion, capsular antigen (anti-phagocytic), and haemolysin, not urease."
      }
    ],
    "clinicalPearl": "Proteus mirabilis produces urease to hydrolyze urea into NH₃, alkalinizing urine and driving struvite stone formation."
  },
  {
    "id": "urs_mmp_phm_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which organism and urine collection timing are MOST appr — Schistosoma haematobium — early afternoon,",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old traveller returning from sub-Saharan Africa presents with painless terminal haematuria and dysuria. Cystoscopy reveals granulomatous lesions and calcified areas in the bladder wall, and his physician warns him about an increased long-term risk of bladder cancer and obstructive hydronephrosis.",
    "question": "Which organism and urine collection timing are MOST appropriate to confirm this diagnosis?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Adenovirus — 24-hour catheterized urine collection",
        "rationale": "Incorrect. Adenovirus causes acute haemorrhagic cystitis, not calcified eggs or chronic bladder cancer."
      },
      {
        "letter": "B",
        "text": "Mycobacterium tuberculosis — single early morning midstream urine",
        "rationale": "Incorrect. Renal TB (M. tuberculosis) requires 3 consecutive early-morning samples, not a single sample, and does not cause parasitic egg calcification."
      },
      {
        "letter": "C",
        "text": "Schistosoma haematobium — early afternoon, last-voided urine",
        "rationale": "Correct. Urinary schistosomiasis (S. haematobium) causes egg penetration into the bladder wall, granulomatous reactions, egg calcification, obstruction/hydronephrosis, cystitis/urethritis, and bladder cancer; diagnosis uses early afternoon, last-voided urine."
      },
      {
        "letter": "D",
        "text": "Trichomonas vaginalis — suprapubic aspiration at midnight",
        "rationale": "Incorrect. T. vaginalis is a protozoan causing urethritis, not calcified bladder granulomas or bladder cancer."
      }
    ],
    "clinicalPearl": "For urinary schistosomiasis (S. haematobium), collect early afternoon, last-voided urine to maximize detection of parasite eggs."
  },
  {
    "id": "urs_mmp_phm_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which storage condition and CLED colony count threshold  — Transport ASAP or refrigerate at 4°C withi",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old woman submits a clean-catch midstream urine (MSU) specimen before starting antibiotics. Because the microbiology laboratory is located off-site, the clinic nurse asks how the sample should be stored and how significant bacteriuria will be determined on CLED agar.",
    "question": "Which storage condition and CLED colony count threshold MOST accurately define significant bacteriuria for an MSU specimen?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Store at room temperature for up to 48 hours; ≥ 5 colonies (< 10⁴ organisms/mL)",
        "rationale": "Incorrect. Leaving urine at room temperature allows bacterial overgrowth (false positive), and 5–25 colonies represents 10⁴–10⁵/mL rather than > 10⁵/mL."
      },
      {
        "letter": "B",
        "text": "Refrigerate at 4°C for up to 7 days; any single colony of mixed flora",
        "rationale": "Incorrect. Storage limit at 4°C is within 18 hours (not 7 days), and mixed flora suggests contamination rather than significant bacteriuria."
      },
      {
        "letter": "C",
        "text": "Freeze at −20°C immediately; 5 to 25 colonies (10⁴–10⁵ organisms/mL)",
        "rationale": "Incorrect. Samples are refrigerated at 4°C (not frozen), and 5 < colonies < 25 corresponds to 10⁴–10⁵/mL."
      },
      {
        "letter": "D",
        "text": "Transport ASAP or refrigerate at 4°C within 18 hours; ≥ 25 colonies (> 10⁵ organisms/mL) of a single or predominantly one species",
        "rationale": "Correct. Urine specimens must be collected before antimicrobials, transported ASAP (or stored at 4°C within 18 hours), and significant bacteriuria in MSU is > 10⁵ organisms/mL (≥ 25 colonies on CLED agar) of a single or predominantly one species."
      }
    ],
    "clinicalPearl": "Send MSU before antibiotics (ASAP or at 4°C within 18 hours); significant bacteriuria is > 10⁵ organisms/mL (≥ 25 colonies on CLED) of a single/predominant species—whereas ANY organism is significant from catheter, nephrostomy, or suprapubic aspiration."
  },
  {
    "id": "urs_mmp_phm_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which uropathogen is MOST likely isolated — Staphylococcus saprophyticus",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old sexually active female university student presents with acute dysuria and urinary frequency. Clean-catch MSU culture on blood agar yields > 10⁵ CFU/mL of gamma-haemolytic colonies; Gram stain shows Gram-positive cocci in clusters that are catalase-positive and resistant to novobiocin.",
    "question": "Which uropathogen is MOST likely isolated?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Staphylococcus saprophyticus",
        "rationale": "Correct. Staphylococcus saprophyticus is a common Gram-positive uropathogen in young sexually active women characterized on blood agar as gamma-haemolytic, Gram-positive cocci in clusters, catalase-positive, and novobiocin-resistant."
      },
      {
        "letter": "B",
        "text": "Escherichia coli",
        "rationale": "Incorrect. E. coli is a lactose-fermenting, oxidase-negative Gram-negative rod on MacConkey agar."
      },
      {
        "letter": "C",
        "text": "Pseudomonas aeruginosa",
        "rationale": "Incorrect. P. aeruginosa is a non-lactose-fermenting, oxidase-positive Gram-negative rod (HAI)."
      },
      {
        "letter": "D",
        "text": "Enterococcus faecalis",
        "rationale": "Incorrect. Enterococcus spp. are gamma-haemolytic Gram-positive cocci in chains, catalase-negative, and PYR-positive."
      }
    ],
    "clinicalPearl": "On blood agar, S. saprophyticus = Gram+ clusters, catalase+, novobiocin-resistant; Enterococcus spp. = Gram+ chains, catalase−, PYR+; on MacConkey agar, E. coli/K. pneumoniae = lactose+, oxidase− vs. P. aeruginosa = lactose−, oxidase+."
  },
  {
    "id": "urs_mmp_phm_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which clinical diagnosis and empirical antimicrobial reg — Complicated pyelonephritis — intravenous a",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old diabetic woman presents to the emergency department with high fever (39.2°C), right loin pain radiating to the flank, nausea, vomiting, and marked right costovertebral-angle tenderness. Urinalysis shows pyuria and haematuria.",
    "question": "Which clinical diagnosis and empirical antimicrobial regimen are MOST appropriate according to the lecture guidelines?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Uncomplicated pyelonephritis — oral trimethoprim-sulfamethoxazole",
        "rationale": "Incorrect. Diabetes makes this a complicated pyelonephritis requiring IV therapy rather than oral TMP-SMX (which is for uncomplicated cystitis)."
      },
      {
        "letter": "B",
        "text": "Complicated pyelonephritis — intravenous amoxicillin-clavulanate, ampicillin-sulbactam, cefuroxime, or ceftriaxone",
        "rationale": "Correct. Fever, loin/flank pain, vomiting, and CVA tenderness indicate upper UTI (pyelonephritis), and underlying diabetes mellitus classifies it as complicated, requiring IV therapy (amoxicillin-clavulanate, ampicillin-sulbactam, cefuroxime, or ceftriaxone)."
      },
      {
        "letter": "C",
        "text": "Uncomplicated cystitis — oral nitrofurantoin",
        "rationale": "Incorrect. Fever, flank pain, nausea/vomiting, and CVA tenderness indicate upper UTI (pyelonephritis), not cystitis, and diabetes makes it complicated."
      },
      {
        "letter": "D",
        "text": "Uncomplicated cystitis — oral cephalexin",
        "rationale": "Incorrect. Oral cephalexin is for uncomplicated cystitis, not complicated pyelonephritis."
      }
    ],
    "clinicalPearl": "Fever + loin/flank pain + CVA tenderness = upper UTI (pyelonephritis); add diabetes, pregnancy, male sex, or a catheter = complicated UTI requiring IV antimicrobials."
  },
  {
    "id": "urs_mmp_phm_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which preventive strategy MOST aligns with recommended U — Avoid catheterization when possible; if un",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A hospital infection control team audits catheter-associated urinary tract infections (CAUTI) on a medical ward to reduce nosocomial Pseudomonas aeruginosa and Candida albicans rates.",
    "question": "Which preventive strategy MOST aligns with recommended UTI prevention measures in the lecture?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Maintain continuous long-term indwelling catheters with routine indefinite prophylactic antibiotics for all ward patients",
        "rationale": "Incorrect. Long-term continuous catheterization and indefinite antibiotics increase CAUTI and resistance."
      },
      {
        "letter": "B",
        "text": "Delay bladder emptying in sexually active women to increase urethral washout volume",
        "rationale": "Incorrect. Regular bladder emptying—especially in females following intercourse—helps prevent UTI; delaying voiding promotes stasis."
      },
      {
        "letter": "C",
        "text": "Avoid catheterization when possible; if unavoidable, use short-duration, intermittent catheterization rather than long-term continuous catheterization alongside strict infection control",
        "rationale": "Correct. Lecture prevention guidelines emphasize removing predisposing factors (catheter, stone, hypertrophic prostate, foreskin), good infection control, and if catheterization cannot be avoided, ensuring short (not long) duration and intermittent (not continuous) catheterization."
      },
      {
        "letter": "D",
        "text": "Routinely prescribe long-term lifelong prophylactic antibiotics to all patients with a single episode of uncomplicated cystitis",
        "rationale": "Incorrect. Prophylactic antibiotics may be used selectively (e.g., VUR cases), explicitly not for long-term."
      }
    ],
    "clinicalPearl": "Best CAUTI prevention: remove catheters early; if unavoidable, prefer short-duration and intermittent catheterization over long-term continuous drainage."
  },
  {
    "id": "urs_mmp_phm_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which molecular target and life-threatening physiologica — Reversible zinc-site inhibition of carboni",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old man with chronic liver cirrhosis is inadvertently given acetazolamide to manage mild fluid retention. Within 48 hours, he develops profound metabolic acidosis, urinary bicarbonate wasting (up to 85% of filtered HCO₃⁻), and acute confusion with signs of cerebral edema.",
    "question": "Which molecular target and life-threatening physiological trap BEST explain his deterioration?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of NCC in the DCT causing acute angle-closure glaucoma",
        "rationale": "Incorrect. NCC inhibition and angle-closure glaucoma are associated with hydrochlorothiazide."
      },
      {
        "letter": "B",
        "text": "Antagonism of collecting duct mineralocorticoid receptors causing lethal hyperkalaemia",
        "rationale": "Incorrect. Mineralocorticoid receptor antagonism and hyperkalaemia belong to spironolactone."
      },
      {
        "letter": "C",
        "text": "Inhibition of NKCC2 in the TAL causing profound hypokalaemia and arrhythmia",
        "rationale": "Incorrect. NKCC2 inhibition is the mechanism of frusemide, not acetazolamide."
      },
      {
        "letter": "D",
        "text": "Reversible zinc-site inhibition of carbonic anhydrase in the PCT stalling NHE3, coupled with urea-cycle blockade shunting neurotoxic ammonia to the brain",
        "rationale": "Correct. Acetazolamide reversibly binds the catalytic zinc atom of carbonic anhydrase in the PCT, depleting H⁺ to stall NHE3 (wasting up to 85% of filtered HCO₃⁻); additionally, it blocks the urea cycle, shunting neurotoxic ammonia to the brain and risking fatal cerebral edema."
      }
    ],
    "clinicalPearl": "Acetazolamide reversibly blocks the zinc site of PCT carbonic anhydrase (stalling NHE3 and wasting HCO₃⁻) and carries an ammonia-overload/cerebral edema trap via urea-cycle blockade."
  },
  {
    "id": "urs_mmp_phm_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Select the SINGLE best answer. — Initial fluid overload / heart failure (Ph",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old head-trauma patient with raised intracranial pressure (ICP) is administered intravenous hypertonic mannitol. In addition to pulling interstitial water across the blood-brain barrier into the vasculature via an osmotic gradient, mannitol lowers blood viscosity and increases RBC deformability to trigger autoregulatory cerebral vasoconstriction. However, the ICU physician closely monitors his cardiopulmonary status and electrolytes because of the \"Mannitol Two-Phase Trap.\" Which sequence of complications BEST describes the Mannitol Two-Phase Trap?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Initial fluid overload / heart failure (Phase 1) followed by profound dehydration and electrolyte crashes (Phase 2)",
        "rationale": "Correct. As an \"intravascular sponge\" strictly confined to the ECF, hypertonic mannitol first draws water from cells into the circulation—triggering Phase 1: initial fluid overload / heart failure—and then undergoes obligate osmotic diuresis—triggering Phase 2: profound dehydration and electrolyte crashes."
      },
      {
        "letter": "B",
        "text": "Initial metabolic alkalosis followed by urea-cycle ammonia neurotoxicity",
        "rationale": "Incorrect. Urea-cycle ammonia overload is associated with acetazolamide."
      },
      {
        "letter": "C",
        "text": "Initial profound dehydration followed by delayed hyperkalaemic heart block",
        "rationale": "Incorrect. Mannitol initially expands intravascular volume (fluid overload) before causing obligate osmotic diuresis (dehydration)."
      },
      {
        "letter": "D",
        "text": "Initial acute angle-closure glaucoma followed by permanent sensorineural deafness",
        "rationale": "Incorrect. Angle-closure glaucoma is associated with HCTZ and permanent deafness with frusemide."
      }
    ],
    "clinicalPearl": "Intravenous mannitol lowers ICP via osmotic extraction + rheological cerebral vasoconstriction, but risks the Two-Phase Trap: Phase 1 fluid overload/heart failure followed by Phase 2 profound dehydration and electrolyte crashes."
  },
  {
    "id": "urs_mmp_phm_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which pharmacological property BEST explains why oral fr — Erratic oral bioavailability (10%–100%, av",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man (like Mr. Aiman in the lecture) is admitted with decompensated heart failure and severe leg edema. Oral frusemide 40 mg fails to produce adequate diuresis, so his physician considers switching to intravenous frusemide or an alternative oral loop diuretic such as torsemide (20 mg) or bumetanide (1 mg), while monitoring his hearing and electrolytes.",
    "question": "Which pharmacological property BEST explains why oral frusemide response is unpredictable compared with torsemide or bumetanide, and what serious non-renal toxicity can high-dose frusemide cause?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Zero GI absorption (~20% bioavailability, acting as an osmotic laxative); risks acute angle-closure glaucoma",
        "rationale": "Incorrect. ~20% oral bioavailability / osmotic laxative effect describes mannitol; angle-closure glaucoma describes HCTZ."
      },
      {
        "letter": "B",
        "text": "Erratic oral bioavailability (10%–100%, avg ~50%) due to pH-dependent GI absorption; risks permanent deafness by paralyzing inner ear ion transport",
        "rationale": "Correct. Frusemide (weak acid, pKa 3.6) has erratic oral bioavailability (10%–100%, avg ~50%) due to pH-dependent GI absorption (versus > 80% predictable bioavailability for torsemide 20 mg and bumetanide 1 mg); it also paralyzes ion transport in the inner ear, risking irreversible hearing loss/permanent deafness."
      },
      {
        "letter": "C",
        "text": "100% prodrug requiring 48–72 hours for hepatic activation; risks lethal hyperkalaemia",
        "rationale": "Incorrect. 100% prodrug with 48–72 h delay and hyperkalaemia describes spironolactone."
      },
      {
        "letter": "D",
        "text": "Complete absence of plasma protein binding; risks urea-cycle ammonia accumulation",
        "rationale": "Incorrect. Frusemide is > 95% protein-bound, and ammonia accumulation is an acetazolamide ADR."
      }
    ],
    "clinicalPearl": "Oral frusemide has erratic bioavailability (10%–100%) compared with torsemide/bumetanide (> 80%), and high-dose loop diuretics risk permanent deafness by disrupting inner ear ion transport."
  },
  {
    "id": "urs_mmp_phm_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which cellular mechanism in the distal convoluted tubule — Blockade of apical NCC depletes intracellu",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man with essential hypertension and recurrent calcium kidney stones is started on hydrochlorothiazide (HCTZ) 25 mg daily. Over the next three months, his blood pressure normalizes and his urinary calcium excretion drops, though his serum potassium trends downward and his fasting blood glucose rises.",
    "question": "Which cellular mechanism in the distal convoluted tubule BEST explains why HCTZ reduces urinary calcium excretion while raising blood calcium?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Direct blockade of carbonic anhydrase prevents calcium precipitation in the PCT",
        "rationale": "Incorrect. Carbonic anhydrase inhibition is the mechanism of acetazolamide."
      },
      {
        "letter": "B",
        "text": "Antagonism of mineralocorticoid receptors induces transcription of TRPV5 calcium channels",
        "rationale": "Incorrect. Mineralocorticoid receptor antagonism is the mechanism of spironolactone."
      },
      {
        "letter": "C",
        "text": "Blockade of apical NCC depletes intracellular Na⁺, activating basolateral Na⁺-Ca²⁺ exchange to pull more Ca²⁺ out of the cell and enhance apical Ca²⁺ reabsorption from tubular fluid",
        "rationale": "Correct. HCTZ competitively inhibits apical NCC in the DCT, causing intracellular Na⁺ depletion; this enhances basolateral Na⁺-Ca²⁺ exchange (swapping plasma Na⁺ for intracellular Ca²⁺), which drives increased Ca²⁺ reabsorption from the tubular fluid into the cell (raising blood Ca²⁺, while wasting K⁺ downstream)."
      },
      {
        "letter": "D",
        "text": "Competitive blockade of NKCC2 increases the +10 mV lumen-positive potential, pushing Ca²⁺ into blood",
        "rationale": "Incorrect. NKCC2 blockade (frusemide) abolishes the +10 mV potential and wastes calcium."
      }
    ],
    "clinicalPearl": "Unlike loop diuretics (which waste Ca²⁺), thiazides (HCTZ) save Ca²⁺ by depleting DCT intracellular Na⁺ to drive basolateral Na⁺-Ca²⁺ exchange—useful for hypertension and calcium stones, but watch for ↓ K⁺, latent diabetes, and angle-closure glaucoma."
  },
  {
    "id": "urs_mmp_phm_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which pharmacokinetic profile BEST explains both pieces  — Highly lipophilic steroid derivative whose",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old man with chronic heart failure is prescribed spironolactone to prevent myocardial fibrosis and adverse vascular remodeling. His pharmacist advises him to take the tablets with meals and warns him not to expect full diuretic or clinical effects on day one.",
    "question": "Which pharmacokinetic profile BEST explains both pieces of counseling?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Non-protein-bound drug with ~20% oral bioavailability that acts as an osmotic laxative when fasting",
        "rationale": "Incorrect. ~20% bioavailability / osmotic laxative describes mannitol."
      },
      {
        "letter": "B",
        "text": "Hydrophilic drug with zero metabolism that is excreted unchanged by glomerular filtration within 2 hours",
        "rationale": "Incorrect. Hydrophilic, metabolically inert, and excreted by glomerular filtration describes mannitol."
      },
      {
        "letter": "C",
        "text": "Weak acid with pH-dependent gastric absorption that acts immediately on apical ENaC channels",
        "rationale": "Incorrect. Weak acid with pH-dependent absorption describes frusemide; spironolactone does not block ENaC directly—it inhibits MR-mediated transcription of ENaC and Na⁺-K⁺-ATPase."
      },
      {
        "letter": "D",
        "text": "Highly lipophilic steroid derivative whose absorption surges ~95% with food, and a 100% prodrug with a 48–72 hour onset delay (acting via transcriptional inhibition of MR)",
        "rationale": "Correct. Spironolactone is a highly lipophilic steroid derivative (> 90% protein-bound) whose oral absorption surges by ~95% with food, and it is a 100% prodrug requiring transcriptional inhibition of intracellular mineralocorticoid receptors with a 48–72 hour onset delay."
      }
    ],
    "clinicalPearl": "Give spironolactone with food (+95% absorption surge) and anticipate a 48–72 hour delay (100% prodrug + transcriptional MR blockade of ENaC and Na⁺-K⁺-ATPase)."
  },
  {
    "id": "urs_mmp_phm_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which pharmacokinetic mechanism BEST explains this bipha — Probenecid competitively inhibits proximal",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man with gout and hypertension taking oral hydrochlorothiazide is co-prescribed probenecid. During the first 60–90 minutes after dosing, his peak diuretic response is noticeably blunted, yet his total cumulative diuresis over the next several hours actually increases.",
    "question": "Which pharmacokinetic mechanism BEST explains this biphasic probenecid effect?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Probenecid competitively inhibits proximal tubular OAT1/OAT3 secretion (blunting peak delivery to the lumen for 60–90 min), while trapping the drug systemically to prolong its half-life for greater cumulative diuresis",
        "rationale": "Correct. Frusemide and HCTZ must be actively secreted into the PCT lumen via OAT1/OAT3; probenecid competitively blocks OAT1/OAT3, blunting peak diuresis for 60–90 minutes, while trapping the diuretic systemically to prolong its half-life and produce greater cumulative diuresis."
      },
      {
        "letter": "B",
        "text": "Probenecid inhibits glomerular filtration of HCTZ completely for 24 hours",
        "rationale": "Incorrect. HCTZ enters the lumen via active OAT1/OAT3 tubular secretion, not passive glomerular filtration."
      },
      {
        "letter": "C",
        "text": "Probenecid stimulates hepatic conversion of HCTZ into an active prodrug",
        "rationale": "Incorrect. HCTZ has zero metabolism (inert) and is not a prodrug."
      },
      {
        "letter": "D",
        "text": "Probenecid blocks cyclooxygenase (COX), halting vasodilatory PGE₂ production in the afferent arteriole",
        "rationale": "Incorrect. Blocking COX and PGE₂ vasodilation is the second hit delivered by NSAIDs, not probenecid."
      }
    ],
    "clinicalPearl": "Probenecid competitively blocks OAT1/OAT3 to create a biphasic effect on loop/thiazide diuretics (60–90 min blunted peak, then prolonged half-life and greater cumulative diuresis), whereas NSAIDs deliver a double hit (OAT blockade + COX/PGE₂ vasoconstriction)."
  },
  {
    "id": "urs_mmp_phm_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which combination of glomerular haemodynamic effects BES — Diuretic causes volume depletion (pre-rena",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 72-year-old woman taking lisinopril (an ACE inhibitor) and hydrochlorothiazide for hypertension takes over-the-counter diclofenac (an NSAID) for five days for severe back pain. She presents with oliguria and a sharp rise in serum creatinine consistent with acute kidney injury (AKI) / acute tubular necrosis (ATN).",
    "question": "Which combination of glomerular haemodynamic effects BEST explains this \"Triple Whammy\" collapse?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "NSAID directly blocks NKCC2 + ACEI blocks carbonic anhydrase + diuretic triggers lithium neurotoxicity",
        "rationale": "Incorrect. Neither mechanism describes the haemodynamic Triple Whammy."
      },
      {
        "letter": "B",
        "text": "Diuretic causes volume depletion (pre-renal state) + NSAID blocks vasodilatory prostaglandins (constricting afferent inflow) + ACEI blocks Ang II (dilating efferent outflow), collapsing glomerular filtration pressure to zero",
        "rationale": "Correct. The \"Triple Whammy\" (Diuretic + NSAID + ACEI/ARB) combines (1) pre-renal volume depletion from the diuretic, (2) afferent arteriolar constriction (NSAID blocks vasodilatory PGE₂), and (3) efferent arteriolar dilation (ACEI/ARB blocks angiotensin II)—dropping glomerular filtration pressure to zero and precipitating AKI/ATN."
      },
      {
        "letter": "C",
        "text": "Diuretic causes hyperkalaemia + NSAID causes angle-closure glaucoma + ACEI blocks OAT1/OAT3",
        "rationale": "Incorrect. Does not explain the collapse of glomerular filtration pressure causing AKI."
      },
      {
        "letter": "D",
        "text": "Diuretic dilates the afferent arteriole + NSAID dilates the efferent arteriole + ACEI expands ECF volume",
        "rationale": "Incorrect. All three haemodynamic effects are reversed."
      }
    ],
    "clinicalPearl": "The \"Triple Whammy\" (Diuretic + NSAID + ACEI/ARB) collapses glomerular filtration pressure via volume depletion + constricted afferent inflow + dilated efferent outflow, reliably precipitating AKI/ATN."
  },
  {
    "id": "urs_mmp_phm_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Which \"twin threat\" mechanism BEST explains how spironol — Canrenone and 7α-TMS compete with digoxin",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 71-year-old man with chronic heart failure stabilized on digoxin is started on spironolactone. Two weeks later, he presents with intractable nausea, yellow-green visual halos, and bradycardia with heart block; his laboratory serum digoxin concentration is markedly elevated.",
    "question": "Which \"twin threat\" mechanism BEST explains how spironolactone metabolites (canrenone and 7α-TMS) complicate digoxin therapy?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Spironolactone causes volume contraction triggering proximal tubular hoarding of digoxin alongside sodium",
        "rationale": "Incorrect. Proximal tubular hoarding during volume contraction describes lithium toxicity with frusemide/HCTZ, not spironolactone–digoxin."
      },
      {
        "letter": "B",
        "text": "Canrenone and 7α-TMS accelerate digoxin excretion in urine AND cause falsely low radioimmunoassay readings",
        "rationale": "Incorrect. Both clearance and assay directions are reversed."
      },
      {
        "letter": "C",
        "text": "Canrenone and 7α-TMS compete with digoxin for active renal tubular secretion (raising true serum digoxin by 15%–25%) AND cross-react with digoxin radioimmunoassays (generating falsely elevated lab readings)",
        "rationale": "Correct. Spironolactone metabolites (canrenone and 7α-TMS) create a twin threat: (1) pharmacokinetic toxicity by competing with digoxin for active renal tubular secretion (decreasing clearance and raising serum digoxin by 15%–25% → nausea, visual halos, heart block), and (2) analytical interference by cross-reacting with digoxin radioimmunoassays to produce falsely elevated lab values."
      },
      {
        "letter": "D",
        "text": "Spironolactone induces severe hypokalaemia that enhances digoxin binding AND blocks OAT1 secretion of digoxin",
        "rationale": "Incorrect. Spironolactone is K⁺-sparing (causes hyperkalaemia, not hypokalaemia)."
      }
    ],
    "clinicalPearl": "Spironolactone's metabolites (canrenone & 7α-TMS) both raise true serum digoxin by 15%–25% (competing for renal tubular secretion) and falsely elevate digoxin radioimmunoassays."
  },
  {
    "id": "urs_mmp_phm_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Pathogenesis and Virulence Factors of Bacterial UTI",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List FOUR host predisposing factors for UTI: two that allow easy access of pathogens to the bladder and two that cause abnormal urine flow or incomplete bladder emptying. (2 M)\n(b) Describe FOUR uropathogen virulence factors highlighted in the lecture, stating the associated uropathogen and mechanism of action for each. (4 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — Host Predisposing Factors (2 M; 0.5 M per valid factor):\nEasy access to bladder (any TWO, 0.5 M each = 1 M): Shorter urethra (female); thinner urethral epithelium (elderly); faecal flora colonization of prepuce (uncircumcised male infant); pathogen movement facilitation (sexually active female); catheterized patient (CAUTI) (max 1 M).\nAbnormal urine flow / incomplete bladder emptying (any TWO, 0.5 M each = 1 M): Obstruction (pregnancy, prostatic hypertrophy, renal stone, tumour, stricture); loss of neurogenic bladder/sphincter control (paraplegia, spina bifida, MS, diabetes mellitus); anatomical abnormality such as vesicoureteral reflux (VUR) (max 1 M).\nPart (b) — Uropathogen Virulence Factors (4 M; 1 M per virulence factor: 0.5 M organism + 0.5 M mechanism):\nAdhesion / P. fimbriae (pyelonephritis-associated pili) (1 M): In UPEC (0.5 M); allows adherence to urethral and bladder epithelium to prevent washout (0.5 M).\nCapsular antigen (1 M): In UPEC (0.5 M); inhibits phagocytosis (immune evasion) (0.5 M).\nHaemolysin (1 M): In UPEC (and other uropathogens) (0.5 M); causes renal damage / acts as a membrane-damaging toxin (0.5 M).\nUrease (1 M): In Proteus mirabilis (0.5 M); hydrolyzes urea to ammonia (NH₃), alkalinizing urine and forming struvite stones (0.5 M).",
    "rubric": [
      {
        "id": "urs_mmp_phm_seq_1_r1",
        "label": "Part (a) — Host Predisposing Factors :",
        "marks": 2,
        "keywords": [
          "part",
          "host",
          "predisposing",
          "factors"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r2",
        "label": "Easy access to bladder (any TWO, 0.5 M each = 1 M): Shorter urethra (female); thinner urethral epithelium (elderly); faecal flora colonizati",
        "marks": 1,
        "keywords": [
          "easy",
          "access",
          "bladder",
          "shorter",
          "urethra",
          "thinner"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r3",
        "label": "Abnormal urine flow / incomplete bladder emptying (any TWO, 0.5 M each = 1 M): Obstruction (pregnancy, prostatic hypertrophy, renal stone, t",
        "marks": 1,
        "keywords": [
          "abnormal",
          "urine",
          "flow",
          "incomplete",
          "bladder",
          "emptying"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r4",
        "label": "Adhesion / P. fimbriae (pyelonephritis-associated pili) : In UPEC ; allows adherence to urethral and bladder epithelium to prevent washout",
        "marks": 1,
        "keywords": [
          "adhesion",
          "fimbriae",
          "upec",
          "allows",
          "adherence",
          "urethral"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r5",
        "label": "Capsular antigen : In UPEC ; inhibits phagocytosis (immune evasion)",
        "marks": 1,
        "keywords": [
          "capsular",
          "antigen",
          "upec",
          "inhibits",
          "phagocytosis"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r6",
        "label": "Haemolysin : In UPEC (and other uropathogens) ; causes renal damage / acts as a membrane-damaging toxin",
        "marks": 1,
        "keywords": [
          "haemolysin",
          "upec",
          "causes",
          "renal",
          "damage",
          "acts"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_1_r7",
        "label": "Urease : In Proteus mirabilis ; hydrolyzes urea to ammonia (NH₃), alkalinizing urine and forming struvite stones",
        "marks": 1,
        "keywords": [
          "urease",
          "proteus",
          "mirabilis",
          "hydrolyzes",
          "urea",
          "ammonia"
        ]
      }
    ]
  },
  {
    "id": "urs_mmp_phm_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "(PBQ): Laboratory Diagnosis and Treatment of Uncomplicated Cystitis",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 24-year-old non-pregnant, sexually active woman presents with a 2-day history of dysuria, urgency, frequency, and suprapubic tenderness. She is afebrile with no loin pain.\n(a) Describe how her urine specimen should be collected and transported/stored for microbiology, and state the criterion for significant bacteriuria on CLED agar. (3 M)\n(b) Differentiate the blood agar identification features of Staphylococcus saprophyticus versus Enterococcus spp., and list THREE first-line oral antibiotics recommended for her uncomplicated cystitis. (3 M)",
    "totalMarks": 14,
    "modelAnswer": "Part (a) — Specimen Collection, Transport & CLED Criteria (3 M):\nTiming & Clean-Catch MSU Technique (1.5 M): Collect before starting antimicrobials (preferably early morning) (0.5 M); part labia and clean urethral opening, void the first part of urine (to remove periurethral normal flora), and catch midstream urine (MSU) into a sterile wide-mouthed container (1 M).\nStorage & Transport (0.5 M): Transport to lab ASAP, or refrigerate at 4°C within 18 hours (0.5 M).\nSignificant Bacteriuria on CLED (1 M): > 10⁵ organisms/mL (≥ 25 colonies on CLED agar) (0.5 M) of a single or predominantly one species (0.5 M).\nPart (b) — Blood Agar Identification & Oral Antibiotics (3 M):\nS. saprophyticus vs Enterococcus spp. (1.5 M):\nS. saprophyticus: gamma-haemolytic, Gram-positive cocci in clusters, catalase-positive, novobiocin-resistant (0.75 M).\nEnterococcus spp.: gamma-haemolytic, Gram-positive cocci in chains, catalase-negative, PYR-positive (0.75 M).\nThree first-line oral antibiotics for uncomplicated cystitis (0.5 M each = 1.5 M):\n1. Nitrofurantoin (PO) (0.5 M)\n2. Cephalexin (PO) (0.5 M)\n3. Trimethoprim-sulfamethoxazole (PO) (0.5 M)",
    "rubric": [
      {
        "id": "urs_mmp_phm_seq_2_r1",
        "label": "Part (a) — Specimen Collection, Transport & CLED Criteria :",
        "marks": 3,
        "keywords": [
          "part",
          "specimen",
          "collection",
          "transport",
          "cled",
          "criteria"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r2",
        "label": "Timing & Clean-Catch MSU Technique : Collect before starting antimicrobials (preferably early morning) ; part labia and clean urethral openi",
        "marks": 1.5,
        "keywords": [
          "timing",
          "clean-catch",
          "technique",
          "collect",
          "before",
          "starting"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r3",
        "label": "Storage & Transport : Transport to lab ASAP, or refrigerate at 4°C within 18 hours",
        "marks": 0.5,
        "keywords": [
          "storage",
          "transport",
          "asap",
          "refrigerate",
          "within",
          "hours"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r4",
        "label": "Significant Bacteriuria on CLED : > 10⁵ organisms/mL (≥ 25 colonies on CLED agar) of a single or predominantly one species",
        "marks": 1,
        "keywords": [
          "significant",
          "bacteriuria",
          "cled",
          "organisms",
          "single",
          "predominantly"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r5",
        "label": "Part (b) — Blood Agar Identification & Oral Antibiotics :",
        "marks": 3,
        "keywords": [
          "part",
          "blood",
          "agar",
          "identification",
          "oral",
          "antibiotics"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r6",
        "label": "S. saprophyticus vs Enterococcus spp. :",
        "marks": 1.5,
        "keywords": [
          "saprophyticus",
          "enterococcus"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r7",
        "label": "S. saprophyticus: gamma-haemolytic, Gram-positive cocci in clusters, catalase-positive, novobiocin-resistant",
        "marks": 0.75,
        "keywords": [
          "saprophyticus",
          "gamma-haemolytic",
          "gram-positive",
          "cocci",
          "clusters",
          "catalase-positive"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r8",
        "label": "Enterococcus spp.: gamma-haemolytic, Gram-positive cocci in chains, catalase-negative, PYR-positive",
        "marks": 0.75,
        "keywords": [
          "enterococcus",
          "gamma-haemolytic",
          "gram-positive",
          "cocci",
          "chains",
          "catalase-negative"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r9",
        "label": "Three first-line oral antibiotics for uncomplicated cystitis :",
        "marks": 0.5,
        "keywords": [
          "three",
          "first-line",
          "oral",
          "antibiotics",
          "uncomplicated",
          "cystitis"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r10",
        "label": "1. Nitrofurantoin (PO)",
        "marks": 0.5,
        "keywords": [
          "nitrofurantoin"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r11",
        "label": "2. Cephalexin (PO)",
        "marks": 0.5,
        "keywords": [
          "cephalexin"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_2_r12",
        "label": "3. Trimethoprim-sulfamethoxazole (PO)",
        "marks": 0.5,
        "keywords": [
          "trimethoprim-sulfamethoxazole"
        ]
      }
    ]
  },
  {
    "id": "urs_mmp_phm_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Classification, Molecular Targets, and Calcium Handling of Diuretics",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare acetazolamide, frusemide, hydrochlorothiazide, and spironolactone with respect to primary tubular site of action, molecular target, and diuresis efficacy. (4 M)\n(b) Explain why frusemide increases urinary calcium excretion whereas hydrochlorothiazide enhances calcium reabsorption. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — Four Diuretic Prototypes (4 M; 1 M per drug):\nAcetazolamide (1 M): Site: Proximal tubule (0.25 M); Target: Carbonic anhydrase (reversible zinc-site inhibition stalling NHE3) (0.5 M); Efficacy: Weak (0.25 M).\nFrusemide (1 M): Site: Thick ascending limb (TAL) of Loop of Henle (0.25 M); Target: NKCC2 (Na⁺-K⁺-2Cl⁻ cotransporter, competitive Cl⁻-site inhibition) (0.5 M); Efficacy: High-ceiling (0.25 M).\nHydrochlorothiazide (1 M): Site: Distal convoluted tubule (DCT) (0.25 M); Target: NCC (Na⁺-Cl⁻ cotransporter, competitive inhibition) (0.5 M); Efficacy: Moderate (0.25 M).\nSpironolactone (1 M): Site: Distal tubule & collecting duct (0.25 M); Target: Intracellular mineralocorticoid / aldosterone receptor (MR) (inhibits transcription of ENaC & Na⁺-K⁺-ATPase) (0.5 M); Efficacy: Weak (0.25 M).\nPart (b) — Contrasting Calcium Effects (2 M; 1 M each):\nFrusemide (1 M): Blocking NKCC2 in the TAL dissipates/collapses the +10 mV lumen-positive transepithelial potential, preventing paracellular reabsorption of Ca²⁺ (and Mg²⁺) → urinary Ca²⁺ wasting (1 M).\nHydrochlorothiazide (1 M): Blocking NCC in the DCT lowers intracellular Na⁺, which stimulates the basolateral Na⁺-Ca²⁺ exchanger (swapping plasma Na⁺ for intracellular Ca²⁺), enhancing Ca²⁺ reabsorption from tubular fluid into the cell and blood (1 M).",
    "rubric": [
      {
        "id": "urs_mmp_phm_seq_3_r1",
        "label": "Acetazolamide : Site: Proximal tubule ; Target: Carbonic anhydrase (reversible zinc-site inhibition stalling NHE3) ; Efficacy: Weak",
        "marks": 1,
        "keywords": [
          "acetazolamide",
          "site",
          "proximal",
          "tubule",
          "target",
          "carbonic"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r2",
        "label": "Frusemide : Site: Thick ascending limb (TAL) of Loop of Henle ; Target: NKCC2 (Na⁺-K⁺-2Cl⁻ cotransporter, competitive Cl⁻-site inhibition) ;",
        "marks": 1,
        "keywords": [
          "frusemide",
          "site",
          "thick",
          "ascending",
          "limb",
          "loop"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r3",
        "label": "Hydrochlorothiazide : Site: Distal convoluted tubule (DCT) ; Target: NCC (Na⁺-Cl⁻ cotransporter, competitive inhibition) ; Efficacy: Moderat",
        "marks": 1,
        "keywords": [
          "hydrochlorothiazide",
          "site",
          "distal",
          "convoluted",
          "tubule",
          "target"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r4",
        "label": "Spironolactone : Site: Distal tubule & collecting duct ; Target: Intracellular mineralocorticoid / aldosterone receptor (MR) (inhibits trans",
        "marks": 1,
        "keywords": [
          "spironolactone",
          "site",
          "distal",
          "tubule",
          "collecting",
          "duct"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r5",
        "label": "Part (b) — Contrasting Calcium Effects :",
        "marks": 2,
        "keywords": [
          "part",
          "contrasting",
          "calcium",
          "effects"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r6",
        "label": "Frusemide : Blocking NKCC2 in the TAL dissipates/collapses the +10 mV lumen-positive transepithelial potential, preventing paracellular reab",
        "marks": 1,
        "keywords": [
          "frusemide",
          "blocking",
          "nkcc2",
          "dissipates",
          "collapses",
          "lumen-positive"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_3_r7",
        "label": "Hydrochlorothiazide : Blocking NCC in the DCT lowers intracellular Na⁺, which stimulates the basolateral Na⁺-Ca²⁺ exchanger (swapping plasma",
        "marks": 1,
        "keywords": [
          "hydrochlorothiazide",
          "blocking",
          "lowers",
          "intracellular",
          "stimulates",
          "basolateral"
        ]
      }
    ]
  },
  {
    "id": "urs_mmp_phm_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "Pharmacokinetics of Diuretics and the OAT1/OAT3 Pathway",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast how mannitol versus frusemide, hydrochlorothiazide, and acetazolamide enter the nephron lumen, explaining why OAT1/OAT3 is a critical pharmacological bottleneck. (3 M)\n(b) State THREE key pharmacokinetic properties of spironolactone (absorption with food, protein binding, and prodrug onset delay) and explain the biphasic probenecid effect on frusemide/HCTZ. (3 M)",
    "totalMarks": 15,
    "modelAnswer": "Part (a) — Passive Filtration vs. Active OAT Secretion (3 M):\nMannitol (1 M): Has ~20% oral bioavailability (acts as osmotic laxative orally, so requires IV administration), stays confined to ECF, and enters the lumen via passive glomerular filtration (not secreted, not reabsorbed) (1 M).\nFrusemide, HCTZ, Acetazolamide (1 M): Heavily plasma protein-bound (e.g. frusemide > 95%, acetazolamide ~90%, HCTZ 40–68%), so they bypass glomerular filtration and must be actively secreted into the proximal convoluted tubule via basolateral OAT1/OAT3 transporters (1 M).\nWhy OAT1/OAT3 is a bottleneck (1 M): It is a highly saturable pathway, making it the primary site for competitive drug-drug interactions (NSAIDs, probenecid, certain ARBs) and explaining loss of efficacy in severe renal failure (1 M).\nPart (b) — Spironolactone PK & Biphasic Probenecid Effect (3 M):\nSpironolactone PK (1.5 M; 0.5 M each):\n1. Highly lipophilic steroid whose oral absorption surges by ~95% when taken with food (0.5 M).\n2. > 90% plasma protein-bound (0.5 M).\n3. 100% prodrug with a 48–72 hour onset delay (0.5 M).\nBiphasic Probenecid Effect (1.5 M):\n• Phase 1 (0.75 M): Probenecid competitively blocks OAT1/OAT3, blunting peak diuresis for 60–90 minutes (0.75 M).\n• Phase 2 (0.75 M): By trapping the diuretic systemically, probenecid prolongs its half-life, resulting in greater cumulative diuresis over time (0.75 M).",
    "rubric": [
      {
        "id": "urs_mmp_phm_seq_4_r1",
        "label": "Part (a) — Passive Filtration vs. Active OAT Secretion :",
        "marks": 3,
        "keywords": [
          "part",
          "passive",
          "filtration",
          "active",
          "secretion"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r2",
        "label": "Mannitol : Has ~20% oral bioavailability (acts as osmotic laxative orally, so requires IV administration), stays confined to ECF, and enters",
        "marks": 1,
        "keywords": [
          "mannitol",
          "oral",
          "bioavailability",
          "stays",
          "confined",
          "enters"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r3",
        "label": "Frusemide, HCTZ, Acetazolamide : Heavily plasma protein-bound (e.g. frusemide > 95%, acetazolamide ~90%, HCTZ 40–68%), so they bypass glomer",
        "marks": 1,
        "keywords": [
          "frusemide",
          "hctz",
          "acetazolamide",
          "heavily",
          "plasma",
          "protein-bound"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r4",
        "label": "Why OAT1/OAT3 is a bottleneck : It is a highly saturable pathway, making it the primary site for competitive drug-drug interactions (NSAIDs,",
        "marks": 1,
        "keywords": [
          "oat1",
          "oat3",
          "bottleneck",
          "highly",
          "saturable",
          "pathway"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r5",
        "label": "Part (b) — Spironolactone PK & Biphasic Probenecid Effect :",
        "marks": 3,
        "keywords": [
          "part",
          "spironolactone",
          "biphasic",
          "probenecid",
          "effect"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r6",
        "label": "Spironolactone PK :",
        "marks": 1.5,
        "keywords": [
          "spironolactone"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r7",
        "label": "1. Highly lipophilic steroid whose oral absorption surges by ~95% when taken with food",
        "marks": 0.5,
        "keywords": [
          "highly",
          "lipophilic",
          "steroid",
          "whose",
          "oral",
          "absorption"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r8",
        "label": "2. > 90% plasma protein-bound",
        "marks": 0.5,
        "keywords": [
          "plasma",
          "protein-bound"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r9",
        "label": "3. 100% prodrug with a 48–72 hour onset delay",
        "marks": 0.5,
        "keywords": [
          "prodrug",
          "hour",
          "onset",
          "delay"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r10",
        "label": "Biphasic Probenecid Effect :",
        "marks": 1.5,
        "keywords": [
          "biphasic",
          "probenecid",
          "effect"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r11",
        "label": "Phase 1 : Probenecid competitively blocks OAT1/OAT3, blunting peak diuresis for 60–90 minutes",
        "marks": 0.75,
        "keywords": [
          "phase",
          "probenecid",
          "competitively",
          "blocks",
          "oat1",
          "oat3"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_4_r12",
        "label": "Phase 2 : By trapping the diuretic systemically, probenecid prolongs its half-life, resulting in greater cumulative diuresis over time",
        "marks": 0.75,
        "keywords": [
          "phase",
          "trapping",
          "diuretic",
          "systemically",
          "probenecid",
          "prolongs"
        ]
      }
    ]
  },
  {
    "id": "urs_mmp_phm_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-urinary-tract-infection-diuretic-agents-microbio",
    "lectureTitle": "Urinary Tract Infection & Diuretic Agents (Microbiology & Pharmacology)",
    "title": "(PBQ): High-Risk Diuretic Drug Interactions",
    "sourceTag": "UiTM URS · MMP & PHM",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 70-year-old man with heart failure taking frusemide, spironolactone, enalapril (ACE inhibitor), and digoxin starts self-medicating with ibuprofen (NSAID) for knee osteoarthritis.\n(a) Explain the haemodynamic mechanism of the \"Triple Whammy\" acute kidney injury triggered by combining an NSAID, diuretic, and ACE inhibitor. (3 M)\n(b) Explain the \"twin threat\" interaction between spironolactone and digoxin (2 M), and state why combining spironolactone with enalapril carries a lethal cardiac risk (1 M). (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Triple Whammy Haemodynamics (3 M; 0.75 M per component + 0.75 M outcome):\nDiuretic (0.75 M): Causes volume depletion / pre-renal state (0.75 M).\nNSAID (0.75 M): Inhibits cyclooxygenase (COX), halting vasodilatory prostaglandins (PGE₂) → constricted afferent arteriole (reduced inflow) (0.75 M).\nACE Inhibitor / ARB (0.75 M): Blocks angiotensin II → dilated efferent arteriole (dilated outflow) (0.75 M).\nNet Consequence (0.75 M): Low volume + constricted inflow + dilated outflow = collapse of glomerular filtration pressure (zero filtration pressure), reliably precipitating Acute Kidney Injury (AKI) and Acute Tubular Necrosis (ATN) (0.75 M).\nPart (b) — Spironolactone–Digoxin Twin Threat & RAAS Hyperkalaemia (3 M):\nPharmacokinetic toxicity (1 M): Spironolactone metabolites (canrenone and 7α-TMS) compete with digoxin for active renal tubular secretion, decreasing digoxin clearance and elevating serum digoxin by 15%–25% (causing nausea, visual halos, heart block) (1 M).\nAnalytical interference (1 M): Spironolactone metabolites cross-react with digoxin radioimmunoassays, generating falsely elevated laboratory readings that complicate monitoring (1 M).\nSpironolactone + Enalapril lethal cardiac risk (1 M): Simultaneous RAAS blockade seals off endogenous potassium clearance pathways, causing severe, lethal hyperkalaemia that alters cardiac resting membrane potentials → fatal ventricular arrhythmias or asystole (1 M).",
    "rubric": [
      {
        "id": "urs_mmp_phm_seq_5_r1",
        "label": "Part (a) — Triple Whammy Haemodynamics :",
        "marks": 3,
        "keywords": [
          "part",
          "triple",
          "whammy",
          "haemodynamics"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r2",
        "label": "Diuretic : Causes volume depletion / pre-renal state",
        "marks": 0.75,
        "keywords": [
          "diuretic",
          "causes",
          "volume",
          "depletion",
          "pre-renal"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r3",
        "label": "NSAID : Inhibits cyclooxygenase (COX), halting vasodilatory prostaglandins (PGE₂) → constricted afferent arteriole (reduced inflow)",
        "marks": 0.75,
        "keywords": [
          "nsaid",
          "inhibits",
          "cyclooxygenase",
          "halting",
          "vasodilatory",
          "prostaglandins"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r4",
        "label": "ACE Inhibitor / ARB : Blocks angiotensin II → dilated efferent arteriole (dilated outflow)",
        "marks": 0.75,
        "keywords": [
          "inhibitor",
          "blocks",
          "angiotensin",
          "dilated",
          "efferent",
          "arteriole"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r5",
        "label": "Net Consequence : Low volume + constricted inflow + dilated outflow = collapse of glomerular filtration pressure (zero filtration pressure),",
        "marks": 0.75,
        "keywords": [
          "consequence",
          "volume",
          "constricted",
          "inflow",
          "dilated",
          "outflow"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r6",
        "label": "Part (b) — Spironolactone–Digoxin Twin Threat & RAAS Hyperkalaemia :",
        "marks": 3,
        "keywords": [
          "part",
          "spironolactone",
          "digoxin",
          "twin",
          "threat",
          "raas"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r7",
        "label": "Pharmacokinetic toxicity : Spironolactone metabolites (canrenone and 7α-TMS) compete with digoxin for active renal tubular secretion, decrea",
        "marks": 1,
        "keywords": [
          "pharmacokinetic",
          "toxicity",
          "spironolactone",
          "metabolites",
          "compete",
          "digoxin"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r8",
        "label": "Analytical interference : Spironolactone metabolites cross-react with digoxin radioimmunoassays, generating falsely elevated laboratory read",
        "marks": 1,
        "keywords": [
          "analytical",
          "interference",
          "spironolactone",
          "metabolites",
          "cross-react",
          "digoxin"
        ]
      },
      {
        "id": "urs_mmp_phm_seq_5_r9",
        "label": "Spironolactone + Enalapril lethal cardiac risk : Simultaneous RAAS blockade seals off endogenous potassium clearance pathways, causing sever",
        "marks": 1,
        "keywords": [
          "spironolactone",
          "enalapril",
          "lethal",
          "cardiac",
          "risk",
          "simultaneous"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Kidney Location, Hilum, Coverings, and Posterior Relations",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the gross anatomy, coverings, and relations of the kidneys:",
    "statements": [
      {
        "id": "urs_ana_l1_2_mtf_1_a",
        "label": "A",
        "text": "The kidneys are retroperitoneal organs lying on the posterior abdominal wall at vertebral levels T12–L3, with the right kidney lower than the left due to the liver, and move 2–3 cm vertically with respiration.",
        "isTrue": true,
        "rationale": "Both kidneys are retroperitoneal (T12–L3), descend/ascend 2–3 cm with respiration, and the right kidney is pushed lower by the liver (its inferior pole lies ~1 finger breadth above the iliac crest). (Trap-word check: \"T12–L3\" and \"2–3 cm\" — exact lecture facts.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_1_b",
        "label": "B",
        "text": "At the transpyloric plane (L1), the left renal hilum lies above the plane whereas the right renal hilum lies below the plane.",
        "isTrue": true,
        "rationale": "The transpyloric plane passes through L1, placing the left renal hilum above it and the right renal hilum below it. (Trap-word check: \"left... above\" and \"right... below\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_1_c",
        "label": "C",
        "text": "From anterior to posterior, the main structures passing through the renal hilum are ordered as renal artery, renal vein, and renal pelvis (AVP).",
        "isTrue": false,
        "trapWord": "renal artery, renal vein, and renal pelvis (AVP",
        "rationale": "From anterior to posterior, structures at the renal hilum are ordered VAP: Renal Vein → Renal Artery → Renal Pelvis (along with lymphatics and autonomic nerves). \" — reversed vein and artery.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_1_d",
        "label": "D",
        "text": "Renal fascia (Gerota's fascia) is continuous superiorly with the diaphragmatic fascia and loosely fused inferiorly, allowing pus or blood to spread inferiorly into the pelvis.",
        "isTrue": true,
        "rationale": "Gerota's fascia encloses the kidney, perinephric fat, and suprarenal gland; it fuses with diaphragmatic fascia superiorly, transversalis fascia laterally, and psoas fascia posteriorly, while remaining loosely fused inferiorly (allowing pus/blood spread to the pelvis). (Trap-word check: \"loosely fused inferiorly\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_1_e",
        "label": "E",
        "text": "Posterior relations common to both kidneys include the diaphragm, psoas major, quadratus lumborum, transversus abdominis, and the subcostal, iliohypogastric, and ilioinguinal nerves.",
        "isTrue": true,
        "rationale": "All four muscles (diaphragm, psoas major, quadratus lumborum, transversus abdominis) and all three nerves (subcostal, iliohypogastric, ilioinguinal) are posterior relations of both kidneys (note: 12th rib relates to both, 11th rib relates to the left kidney only). (Trap-word check: common to both kidneys — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Renal Interior, Vasculature, Segments, and Innervation",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the internal structure, vascular supply, lymphatics, and innervation of the kidneys:",
    "statements": [
      {
        "id": "urs_ana_l1_2_mtf_2_a",
        "label": "A",
        "text": "A renal lobe consists of one renal pyramid and its overlying cortical arch, while extensions of cortical tissue between adjacent pyramids form renal columns.",
        "isTrue": true,
        "rationale": "Renal pyramid + overlying cortical arch = renal lobe; cortical extensions between pyramids = renal columns; striations from pyramid bases into cortex = medullary rays. (Trap-word check: \"renal pyramid and its overlying cortical arch\" — exact definition.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_2_b",
        "label": "B",
        "text": "Each kidney contains five renal segments supplied by segmental end arteries with little or no collateral circulation, enabling segmental nephrectomy.",
        "isTrue": true,
        "rationale": "Five renal segments (apical/superior, anterosuperior, anteroinferior, inferior, posterior) each receive an end artery without significant collateral circulation, permitting segmental nephrectomy. (Trap-word check: \"five renal segments\" and \"end arteries\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_2_c",
        "label": "C",
        "text": "The left renal artery is longer than the right renal artery because it passes posterior to the inferior vena cava (IVC).",
        "isTrue": false,
        "trapWord": "left renal artery is longer\" — side swap; the left renal VEIN is longer, not the left renal artery",
        "rationale": "The right renal artery is longer because the abdominal aorta lies to the left of midline and the right renal artery must pass posterior to the IVC; the left renal artery is shorter."
      },
      {
        "id": "urs_ana_l1_2_mtf_2_d",
        "label": "D",
        "text": "Major tributaries draining into the left renal vein include the left suprarenal vein and the left gonadal (testicular/ovarian) vein.",
        "isTrue": true,
        "rationale": "The longer left renal vein passes between the SMA (anterior) and aorta (posterior) and receives the left suprarenal vein and left gonadal vein before draining into the IVC. (Trap-word check: \"left suprarenal vein and left gonadal vein\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_2_e",
        "label": "E",
        "text": "Renal lymphatics drain into lumbar (para-aortic/aortic and caval) lymph nodes, while renal colic pain travels with sympathetic fibers to T11–L2 dermatomes producing loin-to-groin referred pain.",
        "isTrue": true,
        "rationale": "Renal lymphatics follow the renal veins to lumbar (para-aortic/aortic & caval) nodes; sympathetic innervation arises from T10–L1, and renal colic pain follows T11–L2 dermatomes (loin → groin). (Trap-word check: \"lumbar (para-aortic/aortic and caval)\" and \"T11–L2\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Gross Anatomy, Course, Constrictions, and Relations of the Ureter",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the ureter, its anatomical constrictions, relations, and blood supply:",
    "statements": [
      {
        "id": "urs_ana_l1_2_mtf_3_a",
        "label": "A",
        "text": "The ureter is a retroperitoneal muscular tube (~25 cm long, ~3 mm in diameter) that descends on the anterior surface of psoas major, crosses the common iliac artery bifurcation at the pelvic brim, and pierces the bladder obliquely to prevent urinary reflux.",
        "isTrue": true,
        "rationale": "Exact dimensions (~25 cm, ~3 mm), course (psoas major → common iliac bifurcation → lateral pelvic wall → turns forward/medially at ischial spine), and oblique bladder entry preventing reflux. (Trap-word check: \"obliquely to prevent urinary reflux\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_3_b",
        "label": "B",
        "text": "The three normal constrictions of the ureter are the ureteropelvic junction (L2 transverse process), the pelvic brim (common iliac bifurcation), and the ureterovesical junction (medial to the ischial spine).",
        "isTrue": true,
        "rationale": "All three constrictions and their exact radiological/anatomical landmarks represent the most common sites of ureteric stone impaction. (Trap-word check: L2 transverse process, common iliac bifurcation, medial to ischial spine — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_3_c",
        "label": "C",
        "text": "Anterior relations of the right ureter include the sigmoid colon, sigmoid mesocolon, and left colic vessels.",
        "isTrue": false,
        "trapWord": "right ureter\" — side swap with left ureter",
        "rationale": "The sigmoid colon, sigmoid mesocolon, and left colic vessels (plus left gonadal vessels) are anterior relations of the left ureter. Anterior relations of the right ureter are the 2nd part of the duodenum, gonadal vessels, right colic and ileocolic vessels, and root of the small intestinal mesentery."
      },
      {
        "id": "urs_ana_l1_2_mtf_3_d",
        "label": "D",
        "text": "In females, the pelvic ureter lies in the base of the broad ligament and is crossed superiorly by the uterine artery 1–2 cm lateral to the lateral vaginal fornix (\"water under the bridge\").",
        "isTrue": true,
        "rationale": "Classic surgical landmark in females (\"water under the bridge\" — ureter runs under the uterine artery 1–2 cm lateral to the lateral vaginal fornix). (Trap-word check: \"crossed superiorly by the uterine artery\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_3_e",
        "label": "E",
        "text": "During surgery, traction on the ureter should be applied away from its blood supply to prevent ischaemic injury.",
        "isTrue": false,
        "trapWord": "away from its blood supply\" — opposite direction",
        "rationale": "Slide 65 explicitly emphasizes that surgical traction on the ureter should be applied TOWARDS (not away from) its blood supply."
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Urinary Bladder Location, Relations, Internal Features, and Procedures",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the gross anatomy of the urinary bladder:",
    "statements": [
      {
        "id": "urs_ana_l1_2_mtf_4_a",
        "label": "A",
        "text": "In infants and children under 6 years of age, the urinary bladder lies in the abdomen even when empty, descending into the greater pelvis around age 6 and into the true (lesser) pelvis after puberty.",
        "isTrue": true,
        "rationale": "Exact developmental descent milestones: < 6 years (abdomen even when empty), age 6 (greater pelvis), after puberty (true/lesser pelvis). (Trap-word check: \"< 6 years... age 6... after puberty\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_4_b",
        "label": "B",
        "text": "The superior surface is the only part of the urinary bladder covered by peritoneum, forming the vesicouterine pouch in females and the rectovesical pouch in males.",
        "isTrue": true,
        "rationale": "Only the superior surface is covered by peritoneum; posterior reflections form the vesicouterine pouch (females, anterior to uterus) and rectovesical pouch (males, anterior to rectum). (Trap-word check: \"only part... covered by peritoneum\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_4_c",
        "label": "C",
        "text": "The neck of the urinary bladder is anchored to the pelvic bones by the pubovesical ligaments in males and the puboprostatic ligaments in females.",
        "isTrue": false,
        "trapWord": "pubovesical ligaments in males and puboprostatic ligaments in females\" — sex swap",
        "rationale": "The bladder neck is anchored by puboprostatic ligaments in males and pubovesical ligaments in females."
      },
      {
        "id": "urs_ana_l1_2_mtf_4_d",
        "label": "D",
        "text": "The trigone is a smooth triangular area on the bladder floor bounded by the two ureteric orifices and the internal urethral orifice, with the uvula vesicae at its apex produced by the underlying middle lobe of the prostate.",
        "isTrue": true,
        "rationale": "Both the trigone boundaries (2 ureteric orifices + internal urethral orifice) and the uvula vesicae (middle lobe of prostate behind internal urethral opening) match the lecture. (Trap-word check: \"middle lobe of the prostate\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_4_e",
        "label": "E",
        "text": "Because a distended bladder rises above the pubic symphysis and displaces the peritoneum superiorly, a suprapubic cystostomy catheter can be inserted above the pubic symphysis without entering the peritoneal cavity.",
        "isTrue": true,
        "rationale": "Superior displacement of the peritoneum by a distended bladder permits safe extraperitoneal suprapubic cystostomy just above the pubic symphysis. (Trap-word check: \"without entering the peritoneal cavity\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Male and Female Urethra, Sphincters, and Clinical Implications",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the male and female urethra and urethral sphincters:",
    "statements": [
      {
        "id": "urs_ana_l1_2_mtf_5_a",
        "label": "A",
        "text": "The four parts of the male urethra (18–22 cm) are the intramural/preprostatic (0.5–1.5 cm, shortest), prostatic (3–4 cm, widest and most dilatable), intermediate/membranous (1–1.5 cm, narrowest and least distensible), and spongy/penile (15–16 cm, longest and most mobile).",
        "isTrue": true,
        "rationale": "All four parts, lengths, and distinguishing features of the male urethra match slide 95 verbatim. (Trap-word check: prostatic = widest/most dilatable; membranous = narrowest/least distensible segment; spongy = longest/most mobile.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_5_b",
        "label": "B",
        "text": "The external urethral meatus at the tip of the spongy urethra is the narrowest part of the entire male urethra.",
        "isTrue": true,
        "rationale": "The external urethral meatus (orifice) at the tip of the glans penis is the narrowest point of the entire male urethra. (Trap-word check: \"external urethral meatus\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_5_c",
        "label": "C",
        "text": "The female urethra (~4 cm long) lies posterior to the vagina and features a thick, well-defined internal urethral sphincter at the bladder neck.",
        "isTrue": false,
        "trapWord": "posterior to the vagina\" and \"well-defined internal urethral sphincter\" — both inverted",
        "rationale": "The female urethra (~4 cm) lies anterior (not posterior) and parallel to the vagina, and lacks a well-defined internal urethral sphincter at the bladder neck (it contains Skene's para-urethral glands)."
      },
      {
        "id": "urs_ana_l1_2_mtf_5_d",
        "label": "D",
        "text": "The internal urethral sphincter is involuntary smooth muscle that prevents retrograde ejaculation of semen into the bladder, whereas the external urethral sphincter is skeletal muscle in the deep perineal pouch innervated by the pudendal nerve.",
        "isTrue": true,
        "rationale": "Internal sphincter = circular smooth muscle (ANS, prevents retrograde ejaculation); external sphincter = skeletal muscle in deep perineal pouch (somatic pudendal nerve / perineal branch). (Trap-word check: \"deep perineal pouch\" and \"pudendal nerve\" — accurate.)"
      },
      {
        "id": "urs_ana_l1_2_mtf_5_e",
        "label": "E",
        "text": "Urethral catheterization is easier and ascending urinary tract infection is more common in females due to their short, straight urethra.",
        "isTrue": true,
        "rationale": "Female short, straight urethra makes catheterization easier than the curved, multi-part male urethra, but facilitates bacterial ascent causing cystitis. (Trap-word check: both clinical implications match slides 107–108.)"
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Select the SINGLE best answer. — Perirenal (perinephric) fat",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 36-year-old woman who recently underwent rapid, severe weight loss presents with intermittent right flank discomfort upon standing that resolves when lying supine. Imaging demonstrates abnormal downward displacement of the right kidney (\"floating kidney\" or nephroptosis). Loss of which specific renal covering MOST directly contributes to nephroptosis?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Fibrous (renal) capsule",
        "rationale": "Incorrect. The fibrous capsule is a thin, tough dense connective tissue layer firmly adherent to the kidney surface (easily stripped in healthy kidneys), not the fat cushion stabilizing kidney position."
      },
      {
        "letter": "B",
        "text": "Parietal peritoneum",
        "rationale": "Incorrect. Kidneys are retroperitoneal; peritoneum only covers parts of their anterior surfaces indirectly."
      },
      {
        "letter": "C",
        "text": "Transversalis fascia",
        "rationale": "Incorrect. Transversalis fascia blends laterally with Gerota's fascia but is not the stabilizing adipose cushion lost in weight loss."
      },
      {
        "letter": "D",
        "text": "Perirenal (perinephric) fat",
        "rationale": "Correct. Perirenal (perinephric) fat is a thick layer of adipose tissue surrounding the kidney and suprarenal gland (and extending into the renal sinus) that cushions and stabilizes the kidney; loss of perinephric fat during severe weight loss contributes to nephroptosis (floating kidney)."
      }
    ],
    "clinicalPearl": "Perirenal (perinephric) fat cushions and stabilizes the kidney (loss → nephroptosis), while the loose inferior fusion of Gerota's fascia allows perinephric pus or blood to track down into the pelvis."
  },
  {
    "id": "urs_ana_l1_2_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Select the SINGLE best answer. — Subcostal, iliohypogastric, and ilioinguin",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old man undergoes posterior flank surgery to remove a large left renal calculus. Postoperatively, he develops numbness and localized muscular weakness over the left lower abdominal wall and groin skin. Injury to which group of posterior renal nerve relations MOST likely accounts for his postoperative deficit?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Subcostal, iliohypogastric, and ilioinguinal nerves",
        "rationale": "Correct. The subcostal, iliohypogastric, and ilioinguinal nerves are direct posterior relations of both kidneys and give cutaneous branches to the lower abdominal wall and groin; posterior kidney surgery can injure them (causing weakness/sensory loss), and an enlarged kidney can refer pain to their distribution."
      },
      {
        "letter": "B",
        "text": "Vagus, phrenic, and pelvic splanchnic nerves",
        "rationale": "Incorrect. Vagus, phrenic, and pelvic splanchnic nerves do not supply cutaneous sensation to the lower abdominal wall and groin."
      },
      {
        "letter": "C",
        "text": "Pudendal, inferior anal, and dorsal penile nerves",
        "rationale": "Incorrect. Pudendal nerve branches innervate the perineum and external urethral sphincter, not the posterior renal bed."
      },
      {
        "letter": "D",
        "text": "Femoral, obturator, and sciatic nerves",
        "rationale": "Incorrect. Femoral, obturator, and sciatic nerves are lower limb nerves not coursing directly behind the kidney."
      }
    ],
    "clinicalPearl": "Three nerves lie directly posterior to the kidneys—subcostal, iliohypogastric, and ilioinguinal—explaining both postoperative groin/lower-abdominal numbness after flank surgery and referred pain from renal enlargement."
  },
  {
    "id": "urs_ana_l1_2_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which anatomical space is being examined — Hepatorenal recess (Morison's pouch)",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old man involved in a high-speed road traffic accident is brought to the emergency department lying supine with suspected intra-abdominal bleeding. During a focused ultrasound scan (FAST), the clinician immediately checks the potential peritoneal space between the liver and the upper two-thirds of the right kidney because it is the lowest dependent space in the supine position.",
    "question": "Which anatomical space is being examined?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Vesicouterine pouch",
        "rationale": "Incorrect. The vesicouterine pouch lies between the superior surface of the bladder and anterior wall of the uterus in females."
      },
      {
        "letter": "B",
        "text": "Hepatorenal recess (Morison's pouch)",
        "rationale": "Correct. The hepatorenal recess (Morison's pouch) is the potential peritoneal space separating the liver from the superior two-thirds of the right kidney (indirect anterior relation); it is the lowest space in the supine position and a common site of free fluid accumulation."
      },
      {
        "letter": "C",
        "text": "Lesser sac (omental bursa)",
        "rationale": "Incorrect. The lesser sac lies behind the stomach and is an indirect anterior relation of the left kidney, not between the liver and right kidney."
      },
      {
        "letter": "D",
        "text": "Retropubic space (space of Retzius)",
        "rationale": "Incorrect. The space of Retzius lies anterior to the urinary bladder behind the pubic symphysis."
      }
    ],
    "clinicalPearl": "The hepatorenal recess (Morison's pouch) lies between the liver and right kidney and is the lowest dependent peritoneal pouch in a supine patient."
  },
  {
    "id": "urs_ana_l1_2_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Select the SINGLE best answer. — Superior mesenteric artery (anterior) and",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 23-year-old slender woman presents with intermittent left flank pain and microscopic haematuria. Contrast-enhanced CT angiography reveals severe compression of her left renal vein as it crosses the midline to reach the inferior vena cava, a condition known as nutcracker syndrome. Between which TWO arterial structures is the left renal vein MOST likely compressed?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Coeliac trunk and splenic artery",
        "rationale": "Incorrect. The splenic artery courses along the pancreas and left kidney, not compressing the left renal vein anteriorly against the aorta."
      },
      {
        "letter": "B",
        "text": "Right renal artery and inferior vena cava",
        "rationale": "Incorrect. The right renal artery passes posterior to the IVC; it does not compress the left renal vein."
      },
      {
        "letter": "C",
        "text": "Superior mesenteric artery (anterior) and abdominal aorta (posterior)",
        "rationale": "Correct. The longer left renal vein passes horizontally between the superior mesenteric artery (SMA) anteriorly and the abdominal aorta posteriorly; compression between these two vessels causes nutcracker syndrome."
      },
      {
        "letter": "D",
        "text": "Common iliac artery and internal iliac artery",
        "rationale": "Incorrect. The common iliac bifurcation is crossed by the ureter at the pelvic brim, not the left renal vein."
      }
    ],
    "clinicalPearl": "Nutcracker syndrome occurs when the left renal vein is compressed between the SMA (anterior) and abdominal aorta (posterior)."
  },
  {
    "id": "urs_ana_l1_2_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which vascular variant and frequency BEST describe this  — Accessory renal artery; present in 20–30%",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old man presents with progressive right flank aching and ultrasound evidence of right-sided hydronephrosis with an enlarged renal pelvis. CT angiography reveals no urinary stones, but identifies an anomalous vessel arising directly from the abdominal aorta and entering the inferior pole of the right kidney, crossing directly across the proximal ureter.",
    "question": "Which vascular variant and frequency BEST describe this finding?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Persistent umbilical artery; present in 50% of individuals",
        "rationale": "Incorrect. The umbilical artery supplies the superior vesical artery in the pelvis, not the kidney."
      },
      {
        "letter": "B",
        "text": "Duplicated inferior vena cava; present in 5% of individuals",
        "rationale": "Incorrect. The compressing structure in the vignette is an arterial vessel arising from the aorta."
      },
      {
        "letter": "C",
        "text": "Aberrant gonadal artery; present in < 1% of individuals",
        "rationale": "Incorrect. Gonadal arteries normally cross the ureter anteriorly without causing inferior-pole renal entry or this classic variant presentation."
      },
      {
        "letter": "D",
        "text": "Accessory renal artery; present in 20–30% of individuals",
        "rationale": "Correct. An accessory renal artery is present in 20–30% of individuals, usually arises directly from the abdominal aorta, may enter the hilum or poles, and can compress the ureter if it crosses it—causing hydronephrosis (kidney swelling) and an enlarged renal pelvis."
      }
    ],
    "clinicalPearl": "Accessory renal arteries occur in 20–30% of people (typically directly from the aorta) and can compress the ureter to cause hydronephrosis."
  },
  {
    "id": "urs_ana_l1_2_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which grouping MOST accurately lists the segmental arter — Anterior branch: superior (apical), antero",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A urological surgeon plans a partial (segmental) nephrectomy to excise a small localized tumor in the posterior aspect of the right kidney while preserving the remaining four segments. Because each renal segment is supplied by an independent segmental end artery with little or no collateral circulation, the surgeon selectively clamps the single segmental artery arising from the posterior division of the renal artery.",
    "question": "Which grouping MOST accurately lists the segmental arteries arising from the anterior branch versus the posterior branch of the renal artery?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Anterior branch: superior (apical), anterosuperior, anteroinferior, and inferior (4); Posterior branch: posterior segmental artery (1)",
        "rationale": "Correct. Near the hilum, the renal artery divides into an anterior branch giving rise to 4 segmental arteries (superior/apical, anterosuperior, anteroinferior, inferior) and a posterior branch giving rise to 1 segmental artery (posterior segmental artery)."
      },
      {
        "letter": "B",
        "text": "Anterior branch: anterosuperior and anteroinferior (2); Posterior branch: apical, posterior, and inferior (3)",
        "rationale": "Incorrect. Superior (apical) and inferior segmental arteries arise from the anterior branch."
      },
      {
        "letter": "C",
        "text": "Anterior branch: apical and posterior; Posterior branch: anterosuperior, anteroinferior, and inferior",
        "rationale": "Incorrect. The posterior segmental artery arises from the posterior branch, not the anterior branch."
      },
      {
        "letter": "D",
        "text": "Anterior branch: superior (apical) and inferior; Posterior branch: anterosuperior, anteroinferior, and posterior",
        "rationale": "Incorrect. The anterosuperior and anteroinferior segmental arteries arise from the anterior branch."
      }
    ],
    "clinicalPearl": "Each kidney has 5 independent end-artery renal segments (4 from the anterior branch: apical, anterosuperior, anteroinferior, inferior; 1 from the posterior branch: posterior), enabling segmental nephrectomy."
  },
  {
    "id": "urs_ana_l1_2_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which set of radiological/anatomical landmarks BEST corr — Tip of L2 transverse process (UPJ) → sacro",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 46-year-old man presents with acute severe right loin-to-groin colicky pain. A plain abdominal radiograph (KUB) and 3-D CT urogram are reviewed to trace the course of the right ureter for a radiopaque calculus lodged at one of the three physiological narrowings.",
    "question": "Which set of radiological/anatomical landmarks BEST corresponds to the three normal constrictions of the ureter from superior to inferior?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "T10 vertebral body → costal margin → pubic symphysis",
        "rationale": "Incorrect. None of these landmarks represent the ureteric constrictions."
      },
      {
        "letter": "B",
        "text": "Tip of L2 transverse process (UPJ) → sacroiliac joint / common iliac bifurcation (pelvic brim) → medial to tip of ischial spine (UVJ)",
        "rationale": "Correct. The three normal ureteric constrictions (most common sites of stone impaction) are: (1) ureteropelvic junction (UPJ) at the tip of the L2 transverse process, (2) crossing the pelvic brim at the bifurcation of common iliac vessels / sacroiliac joint, and (3) ureterovesical junction (UVJ) entering the bladder medial to the tip of the ischial spine."
      },
      {
        "letter": "C",
        "text": "L4 spinous process → greater trochanter → obturator foramen",
        "rationale": "Incorrect. Incorrect bony landmarks."
      },
      {
        "letter": "D",
        "text": "11th rib → umbilicus → coccyx",
        "rationale": "Incorrect. Incorrect landmarks."
      }
    ],
    "clinicalPearl": "Trace the ureter on imaging via its 3 stone-impaction constrictions: UPJ (L2 transverse process), pelvic brim (common iliac bifurcation / SI joint), and UVJ (medial to ischial spine)."
  },
  {
    "id": "urs_ana_l1_2_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which exact anatomical relationship places the ureter at — The ureter lies in the base of the broad l",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a total abdominal hysterectomy for uterine fibroids in a 47-year-old woman, the gynaecologist carefully identifies and isolates the pelvic ureter before clamping and ligating the main arterial supply to the uterus near the base of the broad ligament.",
    "question": "Which exact anatomical relationship places the ureter at high risk of iatrogenic injury during this step?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "The ureter crosses superiorly over the ovarian artery at the L1 vertebra",
        "rationale": "Incorrect. The ureter crosses the pelvic brim at the common iliac bifurcation, and the uterine artery crossing is in the pelvis, not L1."
      },
      {
        "letter": "B",
        "text": "The ureter lies anterior to the pubic symphysis inside the space of Retzius",
        "rationale": "Incorrect. The ureter enters the posterolateral wall of the bladder, not anterior to the pubic symphysis."
      },
      {
        "letter": "C",
        "text": "The ureter lies in the base of the broad ligament and is crossed superiorly by the uterine artery 1–2 cm lateral to the lateral vaginal fornix (\"water under the bridge\")",
        "rationale": "Correct. In females, the ureter lies in the base of the broad ligament and is crossed above by the uterine artery 1–2 cm lateral to the lateral vaginal fornix (\"water under the bridge\")—making it vulnerable during uterine artery ligation in hysterectomy."
      },
      {
        "letter": "D",
        "text": "The ureter runs directly through the lumen of the uterine cavity",
        "rationale": "Incorrect. The ureter does not traverse the uterine cavity."
      }
    ],
    "clinicalPearl": "Remember \"water under the bridge\": the female ureter passes beneath the uterine artery in the base of the broad ligament 1–2 cm lateral to the lateral vaginal fornix (whereas in males it lies posterolateral to the ductus deferens)."
  },
  {
    "id": "urs_ana_l1_2_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which set of structures BEST represents the arterial sup — Abdominal arterial supply: renal, gonadal,",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During retroperitoneal lymph node dissection in a male patient, the surgeon carefully preserves the segmental blood supply and posterior relations of the abdominal ureter.",
    "question": "Which set of structures BEST represents the arterial supply to the abdominal ureter versus the posterior relations of the ureter?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Abdominal arterial supply: femoral and obturator arteries; Posterior relations: levator ani and obturator internus",
        "rationale": "Incorrect. Levator ani and obturator internus are inferolateral relations of the urinary bladder, not posterior relations of the abdominal ureter."
      },
      {
        "letter": "B",
        "text": "Abdominal arterial supply: internal pudendal and middle rectal arteries; Posterior relations: sigmoid colon and duodenum",
        "rationale": "Incorrect. Internal pudendal and middle rectal arteries supply the urethra/pelvic viscera; sigmoid colon and duodenum are anterior relations of the left and right ureters respectively."
      },
      {
        "letter": "C",
        "text": "Abdominal arterial supply: superior and inferior mesenteric arteries; Posterior relations: pancreas and spleen",
        "rationale": "Incorrect. Neither mesenteric arteries nor pancreas/spleen are ureteric blood supply/posterior relations."
      },
      {
        "letter": "D",
        "text": "Abdominal arterial supply: renal, gonadal, abdominal aorta, and common iliac arteries; Posterior relations: psoas major muscle, bifurcation of common iliac artery, and genitofemoral nerve",
        "rationale": "Correct. The abdominal ureter receives branches from the renal artery, gonadal (testicular/ovarian) artery, abdominal aorta, and common iliac artery (whereas the pelvic ureter receives internal iliac branches: superior vesical, inferior vesical in males, uterine and vaginal in females); posterior relations of the ureter are the psoas major muscle, common iliac bifurcation, and genitofemoral nerve."
      }
    ],
    "clinicalPearl": "The abdominal ureter lies on psoas major, the genitofemoral nerve, and the common iliac bifurcation, and is supplied by renal, gonadal, aortic, and common iliac branches (apply surgical traction towards its blood supply)."
  },
  {
    "id": "urs_ana_l1_2_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which pair of anatomical structures BEST corresponds to  — Anterior: retropubic space (space of Retzi",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man undergoes radical prostatectomy and pelvic reconstruction. The surgeon identifies the fascial septum separating the posterior fundus (base) of the urinary bladder centrally from the rectum, as well as the potential space separating the anterior bladder wall from the pubic bones.",
    "question": "Which pair of anatomical structures BEST corresponds to these anterior and posterior bladder relations in males?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Anterior: retropubic space (space of Retzius); Posterior: rectovesical septum (Denonvilliers' fascia), flanked laterally by seminal glands, vas deferens, and ureters",
        "rationale": "Correct. Anteriorly, the bladder is separated from the pubic bones by the retropubic space (space of Retzius); posteriorly in males, the fundus is separated centrally from the rectum by the rectovesical septum (Denonvilliers' fascia), with the seminal glands, vas deferens, and ureters positioned laterally."
      },
      {
        "letter": "B",
        "text": "Anterior: Morison's pouch; Posterior: Gerota's fascia",
        "rationale": "Incorrect. Morison's pouch and Gerota's fascia are renal relations, not bladder relations."
      },
      {
        "letter": "C",
        "text": "Anterior: lesser sac; Posterior: broad ligament",
        "rationale": "Incorrect. The lesser sac is behind the stomach and the broad ligament is in females."
      },
      {
        "letter": "D",
        "text": "Anterior: deep perineal pouch; Posterior: anterior vaginal fornix",
        "rationale": "Incorrect. The anterior vaginal fornix is a female posterior bladder fundus relation."
      }
    ],
    "clinicalPearl": "Anterior to the bladder lies the retropubic space of Retzius; posterior to the fundus lies Denonvilliers' fascia + seminal glands/vas deferens/ureters in males, and the anterior vaginal wall/fornix/cervix in females."
  },
  {
    "id": "urs_ana_l1_2_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Select the SINGLE best answer. — Superior surface; vesicouterine (uterovesi",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old woman sustains blunt lower abdominal trauma with a full urinary bladder, causing an intraperitoneal bladder rupture that leaks urine directly into the peritoneal cavity. Because only one surface of the urinary bladder is covered by peritoneum, which bladder surface was MOST likely ruptured, and what is the peritoneal pouch formed where this peritoneum reflects onto the anterior wall of the uterus?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Fundus (base); retropubic space of Retzius",
        "rationale": "Incorrect. The fundus is not peritonealized, and the space of Retzius is extraperitoneal."
      },
      {
        "letter": "B",
        "text": "Superior surface; vesicouterine (uterovesical) pouch",
        "rationale": "Correct. The superior surface is the only part of the urinary bladder covered by peritoneum; in females, peritoneum reflects from the superior surface onto the anterior wall of the uterus forming the vesicouterine (uterovesical) pouch (whereas peritoneum from uterus to rectum forms the rectouterine pouch of Douglas, and in males bladder-to-rectum forms the rectovesical pouch)."
      },
      {
        "letter": "C",
        "text": "Neck; rectovesical pouch",
        "rationale": "Incorrect. The bladder neck is extraperitoneal, and the rectovesical pouch is in males."
      },
      {
        "letter": "D",
        "text": "Inferolateral surface; rectouterine pouch (of Douglas)",
        "rationale": "Incorrect. Inferolateral surfaces rest on the pubic bones, obturator internus, and levator ani without peritoneal covering."
      }
    ],
    "clinicalPearl": "Only the superior surface of the bladder is peritonealized—forming the vesicouterine pouch in females and the rectovesical pouch in males."
  },
  {
    "id": "urs_ana_l1_2_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "What is this anatomical elevation called, and what is th — Uvula vesicae (caused by underlying middle",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During cystoscopy in a 68-year-old man with benign prostatic hyperplasia, the urologist inspects the smooth triangular floor of the urinary bladder (trigone) and notes a prominent mucosal elevation at the apex of the trigone just behind the internal urethral orifice.",
    "question": "What is this anatomical elevation called, and what is the primary physiological role of the circular smooth muscle sphincter surrounding the internal urethral orifice in males?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Detrusor fold; propulsion of urine down the ureter",
        "rationale": "Incorrect. Detrusor muscle is the folded smooth muscle of the bladder wall, not the specific elevation at the trigone apex."
      },
      {
        "letter": "B",
        "text": "Interureteric ridge; voluntary control of urination during coughing",
        "rationale": "Incorrect. The interureteric ridge runs between the right and left ureteric orifices; voluntary continence is mediated by the skeletal external urethral sphincter."
      },
      {
        "letter": "C",
        "text": "Uvula vesicae (caused by underlying middle lobe of prostate); internal urethral sphincter contracts during ejaculation to prevent retrograde ejaculation of semen into the bladder",
        "rationale": "Correct. The uvula vesicae is the elevation at the apex of the trigone just behind the internal urethral opening produced by the underlying middle lobe of the prostate, and the involuntary smooth-muscle internal urethral sphincter contracts during ejaculation to prevent retrograde ejaculation of semen into the bladder."
      },
      {
        "letter": "D",
        "text": "Uretero-urethral ridge; prevention of vesicoureteral reflux",
        "rationale": "Incorrect. The uretero-urethral ridge runs from each ureteric orifice to the internal urethral orifice; VUR is prevented by oblique ureteric entry through the bladder wall."
      }
    ],
    "clinicalPearl": "The uvula vesicae reflects the underlying middle lobe of the prostate at the apex of the trigone, where the smooth-muscle internal urethral sphincter prevents retrograde ejaculation."
  },
  {
    "id": "urs_ana_l1_2_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which statement MOST accurately describes the arterial s — Supplied by internal iliac branches (super",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old patient with bladder carcinoma is assessed for lymphatic spread, venous drainage, and visceral pain pathways.",
    "question": "Which statement MOST accurately describes the arterial supply, venous communications, lymphatic drainage, and sensory pain innervation of the urinary bladder?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Supplied by external iliac arteries; drains into lumbar nodes; all bladder pain travels via the pudendal nerve",
        "rationale": "Incorrect. Main arterial supply is from the internal iliac arteries, lymphatics go to internal & external iliac nodes, and visceral bladder pain travels with autonomic (not pudendal) fibers."
      },
      {
        "letter": "B",
        "text": "Supplied by inferior mesenteric artery; drains into portal vein; all bladder pain travels via vagus nerve",
        "rationale": "Incorrect. Neither IMA, portal vein, nor vagus nerve supplies the urinary bladder."
      },
      {
        "letter": "C",
        "text": "Supplied by renal arteries; drains into para-aortic nodes only; inferior bladder pain travels with sympathetic fibers",
        "rationale": "Incorrect. Renal arteries and para-aortic nodes serve the kidneys, not the bladder."
      },
      {
        "letter": "D",
        "text": "Supplied by internal iliac branches (superior vesical + inferior vesical in males / vaginal in females); drains via vesical venous plexus to internal iliac veins and internal/external iliac lymph nodes; superior bladder pain travels with sympathetic fibers (T11–L2/3) while inferior bladder pain travels with parasympathetic fibers (S2–S4)",
        "rationale": "Correct. The bladder is supplied mainly by internal iliac artery branches (superior vesical to anterosuperior parts; inferior vesical [male] or vaginal [female] to fundus/neck; plus obturator, uterine, inferior gluteal), drains via the vesical venous plexus (communicating with prostatic or uterovaginal plexus) → inferior vesical veins → internal iliac veins, drains to internal & external iliac lymph nodes, and transmits pain from the superior bladder via sympathetic fibers (T11–L2/3) and inferior bladder via parasympathetic fibers (S2–S4)."
      }
    ],
    "clinicalPearl": "Bladder pain splits by region: superior bladder pain travels with sympathetic fibers (T11–L2/3), whereas inferior bladder pain travels with pelvic splanchnic parasympathetic fibers (S2–S4)."
  },
  {
    "id": "urs_ana_l1_2_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Which two parts of the male urethra are being traversed  — Intermediate (membranous) urethra (narrowe",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old man undergoes emergency urethral catheterization for acute urinary retention. The clinician encounters physiological resistance while advancing the catheter past the 1–1.5 cm segment passing through the deep perineal pouch before entering the widest, most dilatable 3–4 cm segment of the male urethra.",
    "question": "Which two parts of the male urethra are being traversed in that order (from distal to proximal)?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Intermediate (membranous) urethra (narrowest & least distensible segment) → prostatic urethra (widest & most dilatable segment)",
        "rationale": "Correct. Passing from distal to proximal, the catheter traverses the intermediate (membranous) urethra (1–1.5 cm, narrowest and least distensible segment, passing through the deep perineal pouch surrounded by the external urethral sphincter) into the prostatic urethra (3–4 cm, widest and most dilatable segment). (Note: the external urethral meatus at the tip is the narrowest point of the entire urethra.)"
      },
      {
        "letter": "B",
        "text": "Intramural (preprostatic) urethra → spongy (penile) urethra",
        "rationale": "Incorrect. Incorrect order and wrong anatomical properties."
      },
      {
        "letter": "C",
        "text": "Prostatic urethra → navicular fossa",
        "rationale": "Incorrect. The navicular fossa is at the distal tip of the spongy urethra, not proximal to the prostatic urethra."
      },
      {
        "letter": "D",
        "text": "Spongy (penile) urethra → intramural (preprostatic) urethra",
        "rationale": "Incorrect. The spongy urethra is 15–16 cm (longest & most mobile) and the preprostatic urethra is 0.5–1.5 cm (shortest)."
      }
    ],
    "clinicalPearl": "Male urethra (18–22 cm) superlatives: preprostatic = shortest (0.5–1.5 cm); prostatic = widest/most dilatable (3–4 cm); membranous = narrowest/least distensible segment (1–1.5 cm); spongy = longest/most mobile (15–16 cm); external meatus = narrowest point overall."
  },
  {
    "id": "urs_ana_l1_2_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Select the SINGLE best answer. — As the bladder distends, it rises above th",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 62-year-old man with severe urethral stricture preventing Foley catheterization develops painful acute urinary retention with a markedly distended bladder palpable above the pubic symphysis. The urologist performs a suprapubic cystostomy by inserting a catheter directly through the lower anterior abdominal wall just above the pubic symphysis. Why does this approach safely avoid injuring the peritoneal cavity?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "The rectovesical pouch pushes the bladder posteriorly away from the pubic symphysis",
        "rationale": "Incorrect. The rectovesical pouch lies posterior to the bladder, not pushing it away from the pubic symphysis."
      },
      {
        "letter": "B",
        "text": "As the bladder distends, it rises above the pubic symphysis and displaces the peritoneum superiorly, exposing the non-peritonealized anterior bladder wall behind the abdominal wall",
        "rationale": "Correct. A distended bladder rises above the pubic symphysis and displaces the peritoneum superiorly, allowing a suprapubic cystostomy catheter inserted just above the pubic symphysis to enter the bladder directly while avoiding the peritoneal cavity."
      },
      {
        "letter": "C",
        "text": "The urinary bladder is completely intraperitoneal, so the catheter passes harmlessly through the greater sac",
        "rationale": "Incorrect. The bladder is subperitoneal/extraperitoneal except for its superior surface."
      },
      {
        "letter": "D",
        "text": "The urinary bladder lies permanently in the abdomen above the umbilicus in all adults",
        "rationale": "Incorrect. Only infants and children < 6 years old have an abdominal bladder when empty; in adults after puberty, the empty bladder lies in the true (lesser) pelvis."
      }
    ],
    "clinicalPearl": "Suprapubic cystostomy is safe when the bladder is distended because the rising bladder lifts the peritoneal reflection superiorly off the anterior abdominal wall above the pubic symphysis."
  },
  {
    "id": "urs_ana_l1_2_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Renal Coverings, Hilum, and Posterior Relations",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the four renal coverings in order from innermost to outermost, and explain the clinical significance of (i) loss of perirenal fat and (ii) the loose inferior attachment of renal (Gerota's) fascia. (3 M)\n(b) State the anterior-to-posterior order of the three main structures at the renal hilum, and list FOUR posterior muscular relations and THREE posterior nerve relations of the kidneys. (3 M)",
    "totalMarks": 12.25,
    "modelAnswer": "Part (a) — Renal Coverings & Clinical Significance (3 M):\nFour coverings (innermost → outermost) (2 M; 0.5 M each in correct order):\n1. Fibrous / renal capsule (0.5 M)\n2. Perirenal (perinephric) fat (0.5 M)\n3. Renal fascia (Gerota's fascia) (0.5 M)\n4. Pararenal (paranephric) fat (0.5 M)\nLoss of perirenal fat (0.5 M): Reduces cushioning/stabilization (e.g., severe weight loss) → may contribute to nephroptosis (floating kidney) (0.5 M).\nLoose inferior attachment of Gerota's fascia (0.5 M): Allows pus or blood around the kidney to spread inferiorly into the pelvis (0.5 M).\nPart (b) — Renal Hilum & Posterior Relations (3 M):\nHilum order (anterior → posterior) (0.75 M): Renal vein → Renal artery → Renal pelvis (VAP) (0.75 M for exact order).\nFour posterior muscles (0.25 M each = 1 M): Diaphragm (0.25 M), psoas major (0.25 M), quadratus lumborum (0.25 M), transversus abdominis (0.25 M).\nThree posterior nerves (0.25 M each = 0.75 M) + Clinical note (0.5 M): Subcostal nerve (0.25 M), iliohypogastric nerve (0.25 M), ilioinguinal nerve (0.25 M); injury during posterior kidney surgery causes weakness/sensory loss in the lower abdominal wall and groin (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l1_2_seq_1_r1",
        "label": "Part (a) — Renal Coverings & Clinical Significance :",
        "marks": 3,
        "keywords": [
          "part",
          "renal",
          "coverings",
          "clinical",
          "significance"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r2",
        "label": "Four coverings (innermost → outermost) :",
        "marks": 2,
        "keywords": [
          "four",
          "coverings"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r3",
        "label": "1. Fibrous / renal capsule",
        "marks": 0.5,
        "keywords": [
          "fibrous",
          "renal",
          "capsule"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r4",
        "label": "2. Perirenal (perinephric) fat",
        "marks": 0.5,
        "keywords": [
          "perirenal"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r5",
        "label": "3. Renal fascia (Gerota's fascia)",
        "marks": 0.5,
        "keywords": [
          "renal",
          "fascia"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r6",
        "label": "4. Pararenal (paranephric) fat",
        "marks": 0.5,
        "keywords": [
          "pararenal"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r7",
        "label": "Loss of perirenal fat : Reduces cushioning/stabilization (e.g., severe weight loss) → may contribute to nephroptosis (floating kidney)",
        "marks": 0.5,
        "keywords": [
          "loss",
          "perirenal",
          "reduces",
          "cushioning",
          "stabilization",
          "contribute"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r8",
        "label": "Loose inferior attachment of Gerota's fascia : Allows pus or blood around the kidney to spread inferiorly into the pelvis",
        "marks": 0.5,
        "keywords": [
          "loose",
          "inferior",
          "attachment",
          "gerota",
          "fascia",
          "allows"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r9",
        "label": "Part (b) — Renal Hilum & Posterior Relations :",
        "marks": 3,
        "keywords": [
          "part",
          "renal",
          "hilum",
          "posterior",
          "relations"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r10",
        "label": "Hilum order (anterior → posterior) : Renal vein → Renal artery → Renal pelvis (VAP)",
        "marks": 0.75,
        "keywords": [
          "hilum",
          "order",
          "renal",
          "vein",
          "artery",
          "pelvis"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r11",
        "label": "Four posterior muscles : Diaphragm , psoas major , quadratus lumborum , transversus abdominis",
        "marks": 0.25,
        "keywords": [
          "four",
          "posterior",
          "muscles",
          "diaphragm",
          "psoas",
          "major"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_1_r12",
        "label": "Three posterior nerves + Clinical note : Subcostal nerve , iliohypogastric nerve , ilioinguinal nerve ; injury during posterior kidney surge",
        "marks": 0.25,
        "keywords": [
          "three",
          "posterior",
          "nerves",
          "clinical",
          "note",
          "subcostal"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "(PBQ): Renal Vasculature, Nutcracker Syndrome, and Renal Segments",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 26-year-old slender woman presents with intermittent left flank pain and microscopic haematuria. CT angiography demonstrates compression of the left renal vein as it crosses the midline.\n(a) Explain the anatomical basis of nutcracker syndrome (naming the two vessels compressing the left renal vein) and list TWO major venous tributaries that drain into the left renal vein. (2.5 M)\n(b) Name the five renal segments (specifying which arise from the anterior versus posterior branch of the renal artery) and explain why their arterial pattern allows segmental nephrectomy. (3.5 M)",
    "totalMarks": 9,
    "modelAnswer": "Part (a) — Nutcracker Syndrome & Left Renal Vein Tributaries (2.5 M):\nNutcracker syndrome (1.5 M): The longer left renal vein passes between the superior mesenteric artery (SMA) anteriorly (0.5 M) and the abdominal aorta posteriorly (0.5 M); compression between these two vessels causes nutcracker syndrome (0.5 M).\nTwo tributaries of left renal vein (0.5 M each = 1 M): Left suprarenal vein (0.5 M) and left gonadal (testicular/ovarian) vein (0.5 M).\nPart (b) — Five Renal Segments & Segmental Nephrectomy (3.5 M):\nFour segments from anterior branch (0.5 M each = 2 M):\n1. Superior (apical) (0.5 M)\n2. Anterosuperior (0.5 M)\n3. Anteroinferior (0.5 M)\n4. Inferior (0.5 M)\nOne segment from posterior branch (0.5 M):\n5. Posterior (0.5 M)\nBasis for segmental nephrectomy (1 M): Each renal segment is supplied by a single segmental end artery with little or no collateral circulation (0.5 M), allowing surgical excision of one diseased segment without compromising the blood supply of the remaining segments (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l1_2_seq_2_r1",
        "label": "Part (a) — Nutcracker Syndrome & Left Renal Vein Tributaries :",
        "marks": 2.5,
        "keywords": [
          "part",
          "nutcracker",
          "syndrome",
          "left",
          "renal",
          "vein"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r2",
        "label": "Nutcracker syndrome : The longer left renal vein passes between the superior mesenteric artery (SMA) anteriorly and the abdominal aorta post",
        "marks": 1.5,
        "keywords": [
          "nutcracker",
          "syndrome",
          "longer",
          "left",
          "renal",
          "vein"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r3",
        "label": "Two tributaries of left renal vein : Left suprarenal vein and left gonadal (testicular/ovarian) vein",
        "marks": 0.5,
        "keywords": [
          "tributaries",
          "left",
          "renal",
          "vein",
          "suprarenal",
          "gonadal"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r4",
        "label": "Four segments from anterior branch :",
        "marks": 0.5,
        "keywords": [
          "four",
          "segments",
          "anterior",
          "branch"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r5",
        "label": "1. Superior (apical)",
        "marks": 0.5,
        "keywords": [
          "superior"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r6",
        "label": "2. Anterosuperior",
        "marks": 0.5,
        "keywords": [
          "anterosuperior"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r7",
        "label": "3. Anteroinferior",
        "marks": 0.5,
        "keywords": [
          "anteroinferior"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r8",
        "label": "4. Inferior",
        "marks": 0.5,
        "keywords": [
          "inferior"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r9",
        "label": "One segment from posterior branch :",
        "marks": 0.5,
        "keywords": [
          "segment",
          "posterior",
          "branch"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r10",
        "label": "5. Posterior",
        "marks": 0.5,
        "keywords": [
          "posterior"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_2_r11",
        "label": "Basis for segmental nephrectomy : Each renal segment is supplied by a single segmental end artery with little or no collateral circulation ,",
        "marks": 1,
        "keywords": [
          "basis",
          "segmental",
          "nephrectomy",
          "renal",
          "segment",
          "supplied"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "(PBQ): Ureteric Constrictions, Renal Colic, and Pelvic Surgical Relations",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 44-year-old man presents to the emergency department with agonizing colicky pain starting in the right loin and radiating to the groin. CT KUB confirms a 5 mm calculus impacted in the right ureter.\n(a) List the three normal anatomical constrictions of the ureter together with their anatomical/radiological landmarks (2.5 M), and explain the neuroanatomical basis of his loin-to-groin referred pain (1 M). (3.5 M)\n(b) Contrast the critical pelvic surgical relation of the terminal ureter before it enters the bladder in females versus males. (2.5 M)",
    "totalMarks": 11,
    "modelAnswer": "Part (a) — Ureteric Constrictions & Referred Pain (3.5 M):\nThree constrictions + landmarks (2.5 M):\n1. Ureteropelvic junction (UPJ) — at the tip of the transverse process of L2 (0.75 M).\n2. Crossing the pelvic brim — at the bifurcation of common iliac vessels / sacroiliac joint (0.75 M).\n3. Ureterovesical junction (UVJ) — entering the bladder obliquely medial to the tip of the ischial spine (1 M).\nLoin-to-groin referred pain (1 M): Distension of the ureter/renal capsule stimulates pain fibers that travel with sympathetic nerves to spinal cord segments T11–L2 (0.5 M); pain is referred to the somatic dermatomes (T11–L2) extending from the loin (flank) to the groin (0.5 M).\nPart (b) — Pelvic Ureter Relations: Female vs. Male (2.5 M):\nIn females (1.5 M): Lies in the base of the broad ligament (0.5 M), crossed superiorly (above) by the uterine artery (\"water under the bridge\") (0.5 M), 1–2 cm lateral to the lateral vaginal fornix before entering the bladder (0.5 M).\nIn males (1 M): Lies posterolateral to the ductus deferens (vas deferens) before entering the bladder (1 M).",
    "rubric": [
      {
        "id": "urs_ana_l1_2_seq_3_r1",
        "label": "Three constrictions + landmarks :",
        "marks": 2.5,
        "keywords": [
          "three",
          "constrictions",
          "landmarks"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r2",
        "label": "1. Ureteropelvic junction (UPJ) — at the tip of the transverse process of L2",
        "marks": 0.75,
        "keywords": [
          "ureteropelvic",
          "junction",
          "transverse",
          "process"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r3",
        "label": "2. Crossing the pelvic brim — at the bifurcation of common iliac vessels / sacroiliac joint",
        "marks": 0.75,
        "keywords": [
          "crossing",
          "pelvic",
          "brim",
          "bifurcation",
          "common",
          "iliac"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r4",
        "label": "3. Ureterovesical junction (UVJ) — entering the bladder obliquely medial to the tip of the ischial spine",
        "marks": 1,
        "keywords": [
          "ureterovesical",
          "junction",
          "entering",
          "bladder",
          "obliquely",
          "medial"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r5",
        "label": "Loin-to-groin referred pain : Distension of the ureter/renal capsule stimulates pain fibers that travel with sympathetic nerves to spinal co",
        "marks": 1,
        "keywords": [
          "loin-to-groin",
          "referred",
          "pain",
          "distension",
          "ureter",
          "renal"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r6",
        "label": "Part (b) — Pelvic Ureter Relations: Female vs. Male :",
        "marks": 2.5,
        "keywords": [
          "part",
          "pelvic",
          "ureter",
          "relations",
          "female",
          "male"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r7",
        "label": "In females : Lies in the base of the broad ligament , crossed superiorly (above) by the uterine artery (\"water under the bridge\") , 1–2 cm l",
        "marks": 1.5,
        "keywords": [
          "females",
          "lies",
          "base",
          "broad",
          "ligament",
          "crossed"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_3_r8",
        "label": "In males : Lies posterolateral to the ductus deferens (vas deferens) before entering the bladder",
        "marks": 1,
        "keywords": [
          "males",
          "lies",
          "posterolateral",
          "ductus",
          "deferens",
          "before"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Urinary Bladder Location, Suprapubic Cystostomy, and Internal Features",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe how the anatomical location of the empty urinary bladder changes with age (infants < 6 years, age 6, after puberty) and explain the anatomical principle that makes suprapubic cystostomy safe. (3 M)\n(b) Describe the internal features of the trigone (boundaries, ridges, uvula vesicae, and internal urethral sphincter) and contrast the posterior relations of the bladder fundus in males versus females. (3 M)",
    "totalMarks": 16.5,
    "modelAnswer": "Part (a) — Bladder Location by Age & Suprapubic Cystostomy (3 M):\nLocation by age (1.5 M; 0.5 M each):\n1. Infants & children < 6 years: lies in the abdomen even when empty (0.5 M).\n2. Age 6: descends into the greater pelvis (0.5 M).\n3. After puberty: lies within the true (lesser) pelvis when empty (0.5 M).\nAnatomical basis of suprapubic cystostomy (1.5 M): Only the superior surface is covered by peritoneum (0.5 M); when distended, the bladder rises above the pubic symphysis and displaces the peritoneum superiorly (0.5 M), allowing catheter insertion above the pubic symphysis without entering the peritoneal cavity (0.5 M).\nPart (b) — Trigone Internal Features & Posterior Fundus Relations (3 M):\nTrigone features (2 M; 0.5 M each):\n1. Smooth triangular floor bounded by the two ureteric orifices and the internal urethral orifice (0.5 M).\n2. Interureteric ridge (between the two ureteric orifices) and uretero-urethral ridge (ureteric to internal urethral orifice) (0.5 M).\n3. Uvula vesicae (elevation at apex of trigone from underlying middle lobe of prostate) (0.5 M).\n4. Internal urethral sphincter (involuntary circular smooth muscle preventing retrograde ejaculation) (0.5 M).\nPosterior relations of fundus (1 M; 0.5 M per sex):\nMales (0.5 M): Centrally separated from rectum by rectovesical septum (Denonvilliers' fascia); laterally seminal glands, vas deferens, and ureters (0.5 M).\nFemales (0.5 M): Rests directly on anterior wall of vagina, anterior vaginal fornix, and cervix (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l1_2_seq_4_r1",
        "label": "Part (a) — Bladder Location by Age & Suprapubic Cystostomy :",
        "marks": 3,
        "keywords": [
          "part",
          "bladder",
          "location",
          "suprapubic",
          "cystostomy"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r2",
        "label": "Location by age :",
        "marks": 1.5,
        "keywords": [
          "location"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r3",
        "label": "1. Infants & children < 6 years: lies in the abdomen even when empty",
        "marks": 0.5,
        "keywords": [
          "infants",
          "children",
          "years",
          "lies",
          "abdomen",
          "even"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r4",
        "label": "2. Age 6: descends into the greater pelvis",
        "marks": 0.5,
        "keywords": [
          "descends",
          "greater",
          "pelvis"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r5",
        "label": "3. After puberty: lies within the true (lesser) pelvis when empty",
        "marks": 0.5,
        "keywords": [
          "after",
          "puberty",
          "lies",
          "within",
          "pelvis",
          "empty"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r6",
        "label": "Anatomical basis of suprapubic cystostomy : Only the superior surface is covered by peritoneum ; when distended, the bladder rises above the",
        "marks": 1.5,
        "keywords": [
          "anatomical",
          "basis",
          "suprapubic",
          "cystostomy",
          "superior",
          "surface"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r7",
        "label": "Part (b) — Trigone Internal Features & Posterior Fundus Relations :",
        "marks": 3,
        "keywords": [
          "part",
          "trigone",
          "internal",
          "features",
          "posterior",
          "fundus"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r8",
        "label": "Trigone features :",
        "marks": 2,
        "keywords": [
          "trigone",
          "features"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r9",
        "label": "1. Smooth triangular floor bounded by the two ureteric orifices and the internal urethral orifice",
        "marks": 0.5,
        "keywords": [
          "smooth",
          "triangular",
          "floor",
          "bounded",
          "ureteric",
          "orifices"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r10",
        "label": "2. Interureteric ridge (between the two ureteric orifices) and uretero-urethral ridge (ureteric to internal urethral orifice)",
        "marks": 0.5,
        "keywords": [
          "interureteric",
          "ridge",
          "uretero-urethral"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r11",
        "label": "3. Uvula vesicae (elevation at apex of trigone from underlying middle lobe of prostate)",
        "marks": 0.5,
        "keywords": [
          "uvula",
          "vesicae"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r12",
        "label": "4. Internal urethral sphincter (involuntary circular smooth muscle preventing retrograde ejaculation)",
        "marks": 0.5,
        "keywords": [
          "internal",
          "urethral",
          "sphincter"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r13",
        "label": "Posterior relations of fundus :",
        "marks": 1,
        "keywords": [
          "posterior",
          "relations",
          "fundus"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r14",
        "label": "Males : Centrally separated from rectum by rectovesical septum (Denonvilliers' fascia); laterally seminal glands, vas deferens, and ureters",
        "marks": 0.5,
        "keywords": [
          "males",
          "centrally",
          "separated",
          "rectum",
          "rectovesical",
          "septum"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_4_r15",
        "label": "Females : Rests directly on anterior wall of vagina, anterior vaginal fornix, and cervix",
        "marks": 0.5,
        "keywords": [
          "females",
          "rests",
          "directly",
          "anterior",
          "wall",
          "vagina"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l1_2_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-gross-anatomy-of-the-urinary-system",
    "lectureTitle": "LEC 1 & 2: Gross Anatomy of the Urinary System",
    "title": "Male vs. Female Urethra and Clinical Implications",
    "sourceTag": "UiTM URS · ANA LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the four parts of the male urethra (total length 18–22 cm) in order from bladder to exterior, stating one distinguishing anatomical feature (length and/or caliber/distensibility) for each, and name the narrowest point of the entire male urethra. (3.5 M)\n(b) Contrast the female urethra with the male urethra (length, position, glands, and internal sphincter) and explain TWO clinical implications of these anatomical differences. (2.5 M)",
    "totalMarks": 9,
    "modelAnswer": "Part (a) — Four Parts of Male Urethra & Narrowest Point (3.5 M):\n1. Intramural (preprostatic) urethra (0.75 M): Shortest (0.5–1.5 cm), surrounded by the internal urethral sphincter (0.75 M).\n2. Prostatic urethra (0.75 M): Widest and most dilatable (3–4 cm) (0.75 M).\n3. Intermediate (membranous) urethra (0.75 M): Narrowest and least distensible segment (1–1.5 cm), passes through the deep perineal pouch surrounded by the external urethral sphincter (0.75 M).\n4. Spongy (penile) urethra (0.75 M): Longest and most mobile (15–16 cm), courses through corpus spongiosum (0.75 M).\nNarrowest point overall (0.5 M): External urethral meatus (orifice) at the tip of the spongy urethra (0.5 M).\nPart (b) — Female Urethra & Two Clinical Implications (2.5 M):\nFemale urethra features (1.5 M; 0.5 M each, max 1.5 M):\n• Short (~4 cm / 1.5 inches), straight, distensible muscular tube lying anterior and parallel to the vagina (0.5 M).\n• Lacks a well-defined internal urethral sphincter at the bladder neck (0.5 M).\n• Contains urethral / Skene's (para-urethral) glands (0.5 M).\nTwo clinical implications (0.5 M each = 1 M):\n1. Urethral catheterization: Easier in females (short, straight urethra) and more difficult in males (longer, multiple parts and two bends/curves) (0.5 M).\n2. Urinary tract infection (UTI): More common in females because the short, straight urethra allows bowel/periurethral bacteria to ascend easily into the bladder (cystitis) (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l1_2_seq_5_r1",
        "label": "1. Intramural (preprostatic) urethra : Shortest (0.5–1.5 cm), surrounded by the internal urethral sphincter",
        "marks": 0.75,
        "keywords": [
          "intramural",
          "urethra",
          "shortest",
          "surrounded",
          "internal",
          "urethral"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r2",
        "label": "2. Prostatic urethra : Widest and most dilatable (3–4 cm)",
        "marks": 0.75,
        "keywords": [
          "prostatic",
          "urethra",
          "widest",
          "most",
          "dilatable"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r3",
        "label": "3. Intermediate (membranous) urethra : Narrowest and least distensible segment (1–1.5 cm), passes through the deep perineal pouch surrounded",
        "marks": 0.75,
        "keywords": [
          "intermediate",
          "urethra",
          "narrowest",
          "least",
          "distensible",
          "segment"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r4",
        "label": "4. Spongy (penile) urethra : Longest and most mobile (15–16 cm), courses through corpus spongiosum",
        "marks": 0.75,
        "keywords": [
          "spongy",
          "urethra",
          "longest",
          "most",
          "mobile",
          "courses"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r5",
        "label": "Narrowest point overall : External urethral meatus (orifice) at the tip of the spongy urethra",
        "marks": 0.5,
        "keywords": [
          "narrowest",
          "overall",
          "external",
          "urethral",
          "meatus",
          "spongy"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r6",
        "label": "Part (b) — Female Urethra & Two Clinical Implications :",
        "marks": 2.5,
        "keywords": [
          "part",
          "female",
          "urethra",
          "clinical",
          "implications"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r7",
        "label": "Short (~4 cm / 1.5 inches), straight, distensible muscular tube lying anterior and parallel to the vagina",
        "marks": 0.5,
        "keywords": [
          "short",
          "straight",
          "distensible",
          "muscular",
          "tube",
          "lying"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r8",
        "label": "Lacks a well-defined internal urethral sphincter at the bladder neck",
        "marks": 0.5,
        "keywords": [
          "lacks",
          "well-defined",
          "internal",
          "urethral",
          "sphincter",
          "bladder"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r9",
        "label": "Contains urethral / Skene's (para-urethral) glands",
        "marks": 0.5,
        "keywords": [
          "contains",
          "urethral",
          "skene",
          "glands"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r10",
        "label": "Two clinical implications :",
        "marks": 0.5,
        "keywords": [
          "clinical",
          "implications"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r11",
        "label": "1. Urethral catheterization: Easier in females (short, straight urethra) and more difficult in males (longer, multiple parts and two bends/c",
        "marks": 0.5,
        "keywords": [
          "urethral",
          "catheterization",
          "easier",
          "females",
          "more",
          "difficult"
        ]
      },
      {
        "id": "urs_ana_l1_2_seq_5_r12",
        "label": "2. Urinary tract infection (UTI): More common in females because the short, straight urethra allows bowel/periurethral bacteria to ascend ea",
        "marks": 0.5,
        "keywords": [
          "urinary",
          "tract",
          "infection",
          "more",
          "common",
          "females"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l3_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Renal Architecture, Nephron Distribution, and Renal Corpuscle",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the microscopic organization of the kidney and renal corpuscle:",
    "statements": [
      {
        "id": "urs_ana_l3_mtf_1_a",
        "label": "A",
        "text": "The renal cortex contains renal corpuscles, JGA, PCT, DCT, and collecting tubules, whereas the medulla contains Loops of Henle, collecting tubules/ducts, and papillary ducts (ducts of Bellini).",
        "isTrue": true,
        "rationale": "Cortex houses RC, JGA, PCT, DCT, and cortical collecting tubules (with PST/DST at CMJ); medulla houses ascending/descending Loops of Henle, collecting tubules/ducts, and papillary ducts (ducts of Bellini) opening at the area cribrosa. (Trap-word check: cortex vs. medulla contents — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_1_b",
        "label": "B",
        "text": "Cortical nephrons are located within the renal cortex, whereas juxtamedullary nephrons are located near the corticomedullary junction (CMJ).",
        "isTrue": true,
        "rationale": "The two nephron types are distinguished by location: cortical nephrons in the cortex vs. juxtamedullary nephrons near the corticomedullary junction (CMJ). (Trap-word check: \"corticomedullary junction (CMJ)\" — exact.)"
      },
      {
        "id": "urs_ana_l3_mtf_1_c",
        "label": "C",
        "text": "The parietal (outer) layer of Bowman's capsule is lined by simple cuboidal epithelium, whereas the visceral (inner) layer consists of podocytes with pedicels.",
        "isTrue": false,
        "trapWord": "simple cuboidal epithelium\" — wrong epithelium; parietal layer is simple squamous",
        "rationale": "The parietal (outer) layer of Bowman's capsule is lined by simple squamous epithelium (NOT simple cuboidal epithelium); the visceral (inner) layer consists of podocytes with pedicels."
      },
      {
        "id": "urs_ana_l3_mtf_1_d",
        "label": "D",
        "text": "The glomerular filtration barrier comprises three layers: fenestrated capillary endothelium, a three-layered glomerular basement membrane (lamina rara interna, central lamina densa, lamina rara externa), and podocytes.",
        "isTrue": true,
        "rationale": "All three filtration barrier layers (fenestrated endothelium, GBM with thick central lamina densa + two thinner lamina rara interna/externa, and podocytes) match slide 17. (Trap-word check: three GBM sublayers — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_1_e",
        "label": "E",
        "text": "Diabetes mellitus can cause apoptosis of podocytes, leading to diabetic nephropathy.",
        "isTrue": true,
        "rationale": "Slide 18 specifically highlights the clinical importance that diabetes can cause podocyte apoptosis leading to diabetic nephropathy. (Trap-word check: \"apoptosis of podocytes\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l3_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Juxtaglomerular Apparatus (JGA)",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the microscopic components of the juxtaglomerular apparatus (JGA):",
    "statements": [
      {
        "id": "urs_ana_l3_mtf_2_a",
        "label": "A",
        "text": "The JGA is an assembly of specialized structures located at the glomerular hilum between the afferent and efferent arterioles.",
        "isTrue": true,
        "rationale": "The JGA lies at the glomerular hilum (vascular pole) between the afferent and efferent arterioles. (Trap-word check: \"between the afferent and efferent arterioles\" — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_2_b",
        "label": "B",
        "text": "Juxtaglomerular (JG) granular cells are modified smooth muscle cells located in the efferent arteriole that secrete erythropoietin.",
        "isTrue": false,
        "trapWord": "efferent arteriole\" and \"erythropoietin\" — both wrong",
        "rationale": "JG granular cells are modified smooth muscle cells located in the afferent arteriole (at the glomerular hilum) and produce RENIN to regulate blood pressure (not efferent arteriole / erythropoietin)."
      },
      {
        "id": "urs_ana_l3_mtf_2_c",
        "label": "C",
        "text": "Extraglomerular mesangial cells (lacis cells) synthesize extracellular matrix, provide structural support to the glomerulus, and phagocytose antigen-antibody complexes.",
        "isTrue": true,
        "rationale": "All three functions of extraglomerular mesangial (lacis) cells (ECM synthesis, glomerular support, phagocytosis of antigen-antibody complexes) match slide 19 verbatim. (Trap-word check: \"lacis cells\" — accurate synonym.)"
      },
      {
        "id": "urs_ana_l3_mtf_2_d",
        "label": "D",
        "text": "The macula densa is a specialized region of the distal convoluted tubule where simple cuboidal cells become taller, more columnar, and closely packed together.",
        "isTrue": true,
        "rationale": "In the macula densa (modified DCT adjacent to the hilum), simple cuboidal epithelium becomes taller, more columnar, and tightly packed. (Trap-word check: \"taller, more columnar, and closely packed\" — exact.)"
      },
      {
        "id": "urs_ana_l3_mtf_2_e",
        "label": "E",
        "text": "Under light microscopy, the macula densa is situated at the urinary pole of the renal corpuscle directly continuous with the proximal convoluted tubule.",
        "isTrue": false,
        "trapWord": "urinary pole\" — pole swap",
        "rationale": "The macula densa is located at the vascular pole (glomerular hilum), NOT the urinary/tubular pole where the PCT begins."
      }
    ]
  },
  {
    "id": "urs_ana_l3_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Renal Tubules (PCT, Loop of Henle, DCT) and Collecting System",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the histological features of the renal tubules and collecting ducts:",
    "statements": [
      {
        "id": "urs_ana_l3_mtf_3_a",
        "label": "A",
        "text": "Both convoluted (PCT) and straight proximal tubules are composed of simple cuboidal epithelium rich in mitochondria and microvilli (brush border), with a star-shaped lumen.",
        "isTrue": true,
        "rationale": "PCT and proximal straight tubule (thick descending limb) have simple cuboidal epithelium with abundant mitochondria, a prominent microvilli brush border (for absorption/secretion), and a star-shaped lumen. (Trap-word check: \"star-shaped lumen\" and \"brush border\" — classic PCT features.)"
      },
      {
        "id": "urs_ana_l3_mtf_3_b",
        "label": "B",
        "text": "The thin descending and thin ascending limbs of the Loop of Henle are lined by simple squamous epithelium with few organelles, little to no microvilli, and a round or oval lumen.",
        "isTrue": true,
        "rationale": "Thin limbs of the Loop of Henle have simple squamous epithelium, few organelles, little to no microvilli, round/oval lumen, and run parallel with surrounding vasa recta. (Trap-word check: \"simple squamous epithelium\" — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_3_c",
        "label": "C",
        "text": "Both straight and convoluted distal tubules (DCT) are lined by simple cuboidal epithelium with a prominent dense brush border and a star-shaped lumen.",
        "isTrue": false,
        "trapWord": "prominent dense brush border and a star-shaped lumen\" — describes PCT, not DCT",
        "rationale": "Distal tubules (straight/TAL and DCT) have simple cuboidal epithelium with short/sparse or NO microvilli (no brush border) and a round/oval lumen (not star-shaped)."
      },
      {
        "id": "urs_ana_l3_mtf_3_d",
        "label": "D",
        "text": "Cortical collecting ducts are lined by simple cuboidal epithelium, whereas medullary collecting ducts and papillary ducts (ducts of Bellini) are lined by simple columnar epithelium with a well-defined round/oval lumen.",
        "isTrue": true,
        "rationale": "Epithelium transitions from simple cuboidal (cortical CD) to simple columnar (medullary CD and papillary duct of Bellini), with a well-defined oval/round lumen. (Trap-word check: cuboidal → columnar progression — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_3_e",
        "label": "E",
        "text": "Collecting ducts contain pale-staining principal cells with distinct cell boundaries and fewer, darker-staining intercalated cells.",
        "isTrue": true,
        "rationale": "Principal (P) cells are pale-staining with distinct cell boundaries, while intercalated (I) cells are fewer in number and darker-staining. (Trap-word check: pale principal vs. darker intercalated — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l3_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Histology of the Ureter and Urinary Bladder",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the microscopic structure of the ureter and urinary bladder:",
    "statements": [
      {
        "id": "urs_ana_l3_mtf_4_a",
        "label": "A",
        "text": "The ureter displays a star-shaped lumen (due to mucosal folding) lined by urothelium (3–5 cell layers) overlying a connective tissue lamina propria.",
        "isTrue": true,
        "rationale": "Ureter has a star-shaped folded lumen lined by transitional epithelium/urothelium (3–5 cell layers) and lamina propria, surrounded by muscularis and fibroelastic/adipose adventitia. (Trap-word check: \"star-shaped lumen\" and \"3–5 cell layers\" — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_4_b",
        "label": "B",
        "text": "The muscularis of the ureter has an inner longitudinal and outer circular smooth muscle layer, with a third outer longitudinal layer present in the lower third near the urinary bladder.",
        "isTrue": true,
        "rationale": "Ureter muscularis has inner longitudinal + outer circular smooth muscle, gaining an additional outer longitudinal layer in the lower third near the bladder. (Trap-word check: \"lower third near the urinary bladder\" — exact.)"
      },
      {
        "id": "urs_ana_l3_mtf_4_c",
        "label": "C",
        "text": "Compared with the ureter, the urinary bladder exhibits a very large lumen whose whole margin cannot be seen in a single low-power field, a distinct submucosa, and a thick three-layered detrusor muscularis.",
        "isTrue": true,
        "rationale": "Bladder features a large lumen (whole margin not visible), mucosa, submucosa, and thick three-layered detrusor smooth muscle (inner longitudinal, intermediate circular, outer longitudinal). (Trap-word check: key OSPE differences from ureter — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_4_d",
        "label": "D",
        "text": "The outer layer of the urinary bladder is adventitia on the superior surface and serosa on the inferior surface.",
        "isTrue": false,
        "trapWord": "adventitia on the superior surface and serosa on the inferior surface\" — reversed",
        "rationale": "The urinary bladder has serosa on its superior surface and adventitia on its inferior surface (fibroelastic connective tissue and adipose tissue with vessels/nerves)."
      },
      {
        "id": "urs_ana_l3_mtf_4_e",
        "label": "E",
        "text": "Urothelium of the urinary bladder contains up to 6 cell layers, composed of large dome/umbrella-shaped superficial cells, polyhedral intermediate cells, and low columnar or cuboidal basal cells.",
        "isTrue": true,
        "rationale": "Bladder urothelium has up to 6 cell layers made of superficial dome/umbrella cells, intermediate polyhedral cells, and basal low columnar/cuboidal cells. (Trap-word check: all three cell types match slide 52.)"
      }
    ]
  },
  {
    "id": "urs_ana_l3_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Histology of the Urethra and Functional Changes of Urothelium",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the microscopic anatomy of the urethra and urothelial stretching:",
    "statements": [
      {
        "id": "urs_ana_l3_mtf_5_a",
        "label": "A",
        "text": "From proximal to distal, the urethral epithelium transitions from transitional epithelium (proximal) to pseudostratified columnar epithelium (mid) and finally non-keratinized stratified squamous epithelium (distal).",
        "isTrue": true,
        "rationale": "Both male and female urethral mucosae follow this exact proximal-to-distal 3-epithelium sequence. (Trap-word check: non-keratinized stratified squamous distally — accurate.)"
      },
      {
        "id": "urs_ana_l3_mtf_5_b",
        "label": "B",
        "text": "In the male urethra, the pre-prostatic, prostatic, and membranous parts are lined by transitional epithelium, the penile urethra by pseudostratified columnar epithelium, and the navicular fossa and external urethral orifice by non-keratinized stratified squamous epithelium.",
        "isTrue": true,
        "rationale": "Exact regional epithelial mapping from slide 47 (pre-prostatic/prostatic/membranous = transitional; penile = pseudostratified columnar; navicular fossa/external orifice = non-keratinized stratified squamous). (Trap-word check: all five regions match slide 47.)"
      },
      {
        "id": "urs_ana_l3_mtf_5_c",
        "label": "C",
        "text": "The membranous urethra contains abundant prostatic glands and is surrounded by the corpus spongiosum.",
        "isTrue": false,
        "trapWord": "prostatic glands... surrounded by the corpus spongiosum\" — mixes up three urethral segments",
        "rationale": "The membranous urethra has NO glands and is surrounded by the pelvic diaphragm (slide 48); prostatic glands are in the prostatic urethra, and corpus spongiosum surrounds the penile urethra."
      },
      {
        "id": "urs_ana_l3_mtf_5_d",
        "label": "D",
        "text": "The urethra is completely covered externally by a thick serosa layer throughout its length.",
        "isTrue": false,
        "trapWord": "thick serosa layer\" — urethra lacks serosa/adventitia",
        "rationale": "Slide 46 explicitly states that the urethra has no serosa / adventitia."
      },
      {
        "id": "urs_ana_l3_mtf_5_e",
        "label": "E",
        "text": "As urine accumulates and distends the bladder, all layers of the urothelium—including the dome-shaped umbrella cells—stretch and progressively flatten.",
        "isTrue": true,
        "rationale": "In the empty/relaxed bladder, superficial cells are dome/umbrella-shaped, intermediate cells are polyhedral, and basal cells are columnar; in the distended bladder, the urothelium stretches and all layers flatten proportional to urine volume. (Trap-word check: \"stretch and progressively flatten\" — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l3_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which combination of structures is MOST accurately locat — Loops of Henle (ascending and descending),",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a Year 2 MBBS OSPE station, a student examines a low-magnification H&E section of the kidney spanning the renal capsule, cortex, and medulla. The examiner points to a region containing prominent circular renal corpuscles, convoluted tubules, and longitudinally arranged medullary rays, and asks which structures are strictly confined to the deeper renal medulla rather than the cortex.",
    "question": "Which combination of structures is MOST accurately located in the renal medulla?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Renal corpuscles, juxtaglomerular apparatus, and proximal convoluted tubules",
        "rationale": "Incorrect. Renal corpuscles, JGA, and PCT are located in the renal cortex, not the medulla."
      },
      {
        "letter": "B",
        "text": "Distal convoluted tubules, macula densa, and Bowman's capsules",
        "rationale": "Incorrect. DCT, macula densa, and Bowman's capsule are cortical structures."
      },
      {
        "letter": "C",
        "text": "Loops of Henle (ascending and descending), medullary collecting tubules/ducts, and papillary ducts (ducts of Bellini)",
        "rationale": "Correct. The renal medulla contains the Loops of Henle (ascending and descending limbs), collecting tubules/ducts, and papillary ducts (ducts of Bellini) opening at the area cribrosa into the renal pelvis."
      },
      {
        "letter": "D",
        "text": "Fibrous renal capsule, cortical nephrons, and afferent arterioles",
        "rationale": "Incorrect. The renal capsule is the external connective tissue covering, and cortical nephrons lie in the cortex."
      }
    ],
    "clinicalPearl": "Cortex = renal corpuscles, JGA, PCT, DCT, cortical CT; Medulla = Loops of Henle, medullary collecting ducts, and papillary ducts (ducts of Bellini)."
  },
  {
    "id": "urs_ana_l3_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which cells are undergoing apoptosis, and what epitheliu — Podocytes (with pedicels); simple squamous",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with poorly controlled type 2 diabetes mellitus undergoes a diagnostic renal biopsy for progressive proteinuria. Electron microscopy shows thickening of the glomerular basement membrane and widespread apoptosis of the specialized epithelial cells forming the inner visceral layer of Bowman's capsule.",
    "question": "Which cells are undergoing apoptosis, and what epithelium lines the opposite outer parietal layer of Bowman's capsule?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Lacis cells; transitional epithelium",
        "rationale": "Incorrect. Lacis cells are extraglomerular mesangial cells in the JGA, not Bowman's visceral layer."
      },
      {
        "letter": "B",
        "text": "Principal cells; pseudostratified columnar epithelium",
        "rationale": "Incorrect. Principal cells line collecting ducts, not Bowman's capsule."
      },
      {
        "letter": "C",
        "text": "Endothelial cells; simple columnar epithelium",
        "rationale": "Incorrect. Endothelial cells line glomerular capillaries (not Bowman's visceral layer), and the parietal layer is simple squamous, not columnar."
      },
      {
        "letter": "D",
        "text": "Podocytes (with pedicels); simple squamous epithelium",
        "rationale": "Correct. The inner visceral layer of Bowman's capsule consists of podocytes (with pedicels/foot processes)—whose apoptosis in diabetes leads to diabetic nephropathy—while the outer parietal layer is lined by simple squamous epithelium."
      }
    ],
    "clinicalPearl": "Bowman's capsule has a simple squamous parietal layer and a podocyte visceral layer; podocyte apoptosis is a key microscopic hallmark of diabetic nephropathy."
  },
  {
    "id": "urs_ana_l3_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which sequence from capillary lumen to capsular space is — Fenestrated capillary endothelium → GBM (l",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student sketches the ultrastructure of the glomerular filtration apparatus from capillary lumen to Bowman's capsular space. To earn full marks, she must correctly identify all three layers of the filtration barrier, including the three sublayers of the middle basement membrane.",
    "question": "Which sequence from capillary lumen to capsular space is MOST accurate?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Fenestrated capillary endothelium → GBM (lamina rara interna, thick central lamina densa, lamina rara externa) → podocyte foot processes with filtration slit diaphragm",
        "rationale": "Correct. From blood to urinary space, the filtration apparatus comprises (1) fenestrated glomerular capillary endothelium (pores), (2) glomerular basement membrane (GBM) with three layers (lamina rara interna, thick central lamina densa, lamina rara externa), and (3) podocytes (visceral layer with pedicels and thin semipermeable filtration slit diaphragm)."
      },
      {
        "letter": "B",
        "text": "Extraglomerular mesangial cells → lamina rara externa → brush-border cuboidal epithelium",
        "rationale": "Incorrect. Neither mesangial cells nor brush-border cuboidal cells form the filtration barrier."
      },
      {
        "letter": "C",
        "text": "Simple squamous parietal epithelium → lamina densa → fenestrated capillary endothelium",
        "rationale": "Incorrect. Reverses the direction and mistakenly includes the parietal layer (which is outside the capsular space)."
      },
      {
        "letter": "D",
        "text": "Podocytes → continuous non-fenestrated endothelium → lamina rara interna",
        "rationale": "Incorrect. Glomerular capillaries are fenestrated, not continuous, and the order is reversed."
      }
    ],
    "clinicalPearl": "Filtration barrier order (blood → urine): fenestrated endothelium → 3-layered GBM (rara interna / densa / rara externa) → podocyte pedicels & slit diaphragm."
  },
  {
    "id": "urs_ana_l3_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which cells, exact vessel wall, and secreted product are — Juxtaglomerular (JG) granular cells — affe",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A histology tutor highlights a cluster of modified smooth muscle cells containing prominent secretory granules in the wall of an arteriole directly at the glomerular hilum. These cells belong to the juxtaglomerular apparatus (JGA) and respond to drops in blood pressure by secreting a key vasoactive enzyme.",
    "question": "Which cells, exact vessel wall, and secreted product are MOST accurately described?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Macula densa cells — efferent arteriole — aldosterone",
        "rationale": "Incorrect. Macula densa cells are modified DCT epithelial cells, not smooth muscle cells in the efferent arteriole."
      },
      {
        "letter": "B",
        "text": "Juxtaglomerular (JG) granular cells — afferent arteriole — renin",
        "rationale": "Correct. Juxtaglomerular (JG) granular cells are modified smooth muscle cells located in the wall of the afferent arteriole at the glomerular hilum that produce renin to regulate blood pressure."
      },
      {
        "letter": "C",
        "text": "Lacis cells — peritubular capillary — erythropoietin",
        "rationale": "Incorrect. Lacis cells are extraglomerular mesangial cells that support the glomerulus and phagocytose immune complexes, not erythropoietin-secreting cells."
      },
      {
        "letter": "D",
        "text": "Podocytes — glomerular capillary — antidiuretic hormone",
        "rationale": "Incorrect. Podocytes form the visceral layer of Bowman's capsule and do not secrete ADH."
      }
    ],
    "clinicalPearl": "JG granular cells are modified smooth muscle cells in the afferent arteriole at the glomerular hilum that secrete renin."
  },
  {
    "id": "urs_ana_l3_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which JGA cell population performs these THREE functions — Extraglomerular mesangial (lacis) cells",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In a high-magnification section of the glomerular hilum, a cluster of cells occupies the triangular space between the afferent arteriole, efferent arteriole, and macula densa. In addition to providing mechanical support for the glomerulus and synthesizing extracellular matrix, these cells clear trapped immune deposits from the glomerular region.",
    "question": "Which JGA cell population performs these THREE functions?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Intercalated cells",
        "rationale": "Incorrect. Intercalated cells are dark-staining cells in collecting ducts, not in the JGA."
      },
      {
        "letter": "B",
        "text": "Umbrella cells",
        "rationale": "Incorrect. Umbrella cells are superficial cells of urothelium in the ureter/bladder."
      },
      {
        "letter": "C",
        "text": "Extraglomerular mesangial (lacis) cells",
        "rationale": "Correct. Extraglomerular mesangial cells (lacis cells) perform three stated functions: (1) synthesize extracellular matrix, (2) provide a supportive system for the glomerulus, and (3) phagocytose antigen-antibody complexes."
      },
      {
        "letter": "D",
        "text": "Parietal epithelial cells",
        "rationale": "Incorrect. Parietal epithelial cells are simple squamous cells lining the outer Bowman's capsule."
      }
    ],
    "clinicalPearl": "Extraglomerular mesangial (lacis) cells synthesize ECM, support the glomerulus, and phagocytose antigen-antibody complexes."
  },
  {
    "id": "urs_ana_l3_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "What is this specialized histological structure — Macula densa",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "While inspecting a renal cortex slide at high magnification, a student spots a distal convoluted tubule (DCT) pressed directly against the vascular pole of a renal corpuscle. On the side facing the glomerulus, the normally simple cuboidal tubular cells abruptly become taller, more columnar, and densely packed with closely spaced nuclei.",
    "question": "What is this specialized histological structure?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Area cribrosa",
        "rationale": "Incorrect. The area cribrosa is the perforated tip of the renal papilla where papillary ducts open."
      },
      {
        "letter": "B",
        "text": "Medullary ray",
        "rationale": "Incorrect. Medullary rays are straight bundles of collecting tubules and straight nephron segments extending into the cortex."
      },
      {
        "letter": "C",
        "text": "Papillary duct of Bellini",
        "rationale": "Incorrect. Papillary ducts (ducts of Bellini) are large simple columnar ducts in the inner medulla."
      },
      {
        "letter": "D",
        "text": "Macula densa",
        "rationale": "Correct. The macula densa is a specialized region of the distal convoluted tubule adjacent to the glomerular hilum where its simple cuboidal epithelium becomes taller, more columnar, and tightly packed together."
      }
    ],
    "clinicalPearl": "Spot the macula densa on OSPE slides as a crowded palisade of taller, columnar DCT nuclei pressed directly against the vascular pole of a renal corpuscle."
  },
  {
    "id": "urs_ana_l3_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which identification is MOST accurate — Star-shaped lumen with brush border = PCT;",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "At an OSPE microscopy station, a student must distinguish cross-sections of proximal convoluted tubules (PCT) from distal convoluted tubules (DCT) in the renal cortex. One tubule shows an irregular, fuzzy, star-shaped lumen lined by deeply eosinophilic simple cuboidal cells with a prominent brush border, whereas the adjacent tubule has a clean, round/oval lumen with simple cuboidal cells lacking a brush border.",
    "question": "Which identification is MOST accurate?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Star-shaped lumen with brush border = PCT; Round/oval lumen without brush border = DCT",
        "rationale": "Correct. PCT (and straight PT) features simple cuboidal epithelium rich in mitochondria and microvilli (brush border) with a star-shaped lumen; DCT (and straight DT) is shorter/less convoluted with simple cuboidal epithelium, short/sparse/no microvilli (no brush border), and a clean round/oval lumen."
      },
      {
        "letter": "B",
        "text": "Star-shaped lumen with brush border = DCT; Round/oval lumen without brush border = PCT",
        "rationale": "Incorrect. Completely reverses the key histological hallmarks of PCT and DCT."
      },
      {
        "letter": "C",
        "text": "Star-shaped lumen with brush border = thin Loop of Henle; Round/oval lumen without brush border = papillary duct",
        "rationale": "Incorrect. Thin Loop of Henle has simple squamous epithelium, not simple cuboidal with a brush border."
      },
      {
        "letter": "D",
        "text": "Star-shaped lumen with brush border = cortical collecting duct; Round/oval lumen without brush border = PCT",
        "rationale": "Incorrect. Cortical collecting ducts have a well-defined oval/round lumen and pale principal cells, not a star-shaped brush-border lumen."
      }
    ],
    "clinicalPearl": "OSPE quick-spotter: PCT = star-shaped fuzzy lumen + dense brush border; DCT = clean round/oval lumen + no brush border."
  },
  {
    "id": "urs_ana_l3_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which nephron segment is the student MOST likely viewing — Thin descending or thin ascending limb of",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A student examines a high-magnification histological section of the renal medulla and sees numerous small tubular profiles with round-to-oval lumens lined by flat simple squamous epithelium containing very few organelles and little to no microvilli, running in parallel alongside thin-walled vasa recta capillaries.",
    "question": "Which nephron segment is the student MOST likely viewing?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Distal straight tubule (thick ascending limb)",
        "rationale": "Incorrect. The distal straight tubule (thick ascending limb) is lined by simple cuboidal epithelium."
      },
      {
        "letter": "B",
        "text": "Thin descending or thin ascending limb of the Loop of Henle",
        "rationale": "Correct. The thin descending and thin ascending limbs of the Loop of Henle are lined by simple squamous epithelium with few organelles, little to no microvilli, and a round/oval lumen, running parallel with the vasa recta."
      },
      {
        "letter": "C",
        "text": "Medullary collecting duct",
        "rationale": "Incorrect. The medullary collecting duct is lined by simple columnar epithelium with pale principal cells and dark intercalated cells."
      },
      {
        "letter": "D",
        "text": "Proximal straight tubule (thick descending limb)",
        "rationale": "Incorrect. The proximal straight tubule (thick descending limb) is lined by simple cuboidal epithelium with a brush border."
      }
    ],
    "clinicalPearl": "In the renal medulla, distinguish thin Loops of Henle (simple squamous epithelium, few organelles) from vasa recta (contain RBCs) and medullary collecting ducts (simple columnar with distinct cell borders)."
  },
  {
    "id": "urs_ana_l3_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which epithelial progression and cell-type pairing MOST  — Cortical CD: simple cuboidal → Medullary C",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "While tracing the collecting system from the renal cortex down to the tip of a medullary pyramid, a histology student notes that the tubular lumen remains well-defined and round/oval, while the lining epithelium increases in height and shows two distinct cell populations: numerous pale-staining cells with sharp cell boundaries and fewer darker-staining cells.",
    "question": "Which epithelial progression and cell-type pairing MOST accurately describe the collecting system?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Cortical CD: pseudostratified columnar → Medullary CD: stratified squamous; pale cells = umbrella cells, dark cells = basal cells",
        "rationale": "Incorrect. Pseudostratified columnar and stratified squamous belong to the urethra, not renal collecting ducts."
      },
      {
        "letter": "B",
        "text": "Cortical CD: simple squamous → Medullary CD: transitional epithelium; pale cells = intercalated cells, dark cells = principal cells",
        "rationale": "Incorrect. Reverses principal and intercalated cell staining and misstates the epithelial types."
      },
      {
        "letter": "C",
        "text": "Cortical CD: simple cuboidal → Medullary CD & papillary duct (duct of Bellini): simple columnar; pale cells = principal cells, dark cells = intercalated cells",
        "rationale": "Correct. Cortical collecting ducts are lined by simple cuboidal epithelium, transitioning to simple columnar epithelium in medullary collecting ducts and papillary ducts (ducts of Bellini); they contain pale-staining principal (P) cells with distinct cell boundaries and fewer, darker-staining intercalated (I) cells."
      },
      {
        "letter": "D",
        "text": "Cortical CD: simple columnar → Papillary duct: simple squamous; pale cells = podocytes, dark cells = lacis cells",
        "rationale": "Incorrect. Collecting ducts grow taller (cuboidal → columnar) rather than flattening to simple squamous."
      }
    ],
    "clinicalPearl": "Collecting ducts progress from simple cuboidal (cortical) to simple columnar (medullary/Bellini), easily spotted by crisp cell borders of pale principal cells interspersed with darker intercalated cells."
  },
  {
    "id": "urs_ana_l3_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which organ and exact muscularis layer arrangement (from — Ureter (lower third) — inner longitudinal,",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A Year 2 medical student is given an unlabeled histological slide of a muscular tube with a prominent star-shaped lumen caused by longitudinal mucosal folds lined by 3–5 layers of transitional epithelium (urothelium) over a connective tissue lamina propria. Because the specimen was taken from the lower third of this organ near its entrance into the urinary bladder, the muscularis displays three smooth muscle layers rather than two.",
    "question": "Which organ and exact muscularis layer arrangement (from inner to outer) is the student MOST likely examining?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Urinary bladder — inner circular, middle longitudinal, outer circular",
        "rationale": "Incorrect. The urinary bladder does not show a complete star-shaped lumen under low power, and its detrusor layers are inner longitudinal, intermediate circular, outer longitudinal."
      },
      {
        "letter": "B",
        "text": "Spongy urethra — inner circular and outer striated skeletal muscle only",
        "rationale": "Incorrect. The spongy urethra is lined by pseudostratified columnar epithelium and surrounded by corpus spongiosum."
      },
      {
        "letter": "C",
        "text": "Proximal convoluted tubule — single layer of simple cuboidal myocytes",
        "rationale": "Incorrect. PCT has no smooth muscle coat."
      },
      {
        "letter": "D",
        "text": "Ureter (lower third) — inner longitudinal, middle/outer circular, and an additional outer longitudinal layer",
        "rationale": "Correct. The ureter has a star-shaped lumen (urothelium 3–5 layers), fibroelastic/adipose adventitia, and a smooth muscle coat of inner longitudinal + outer circular, gaining a third outer longitudinal layer in the lower third near the urinary bladder."
      }
    ],
    "clinicalPearl": "Remember the ureter's muscularis is reversed compared with the GI tract: inner longitudinal + outer circular (adding an outer longitudinal third layer in the lower third near the bladder)."
  },
  {
    "id": "urs_ana_l3_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which set of microscopic features BEST distinguishes the — Very large lumen (whole margin cannot be s",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "At an OSPE station comparing two low-magnification H&E slides lined by transitional epithelium (urothelium)—one from the ureter and one from the urinary bladder—the student identifies the urinary bladder slide immediately without seeing the organ label.",
    "question": "Which set of microscopic features BEST distinguishes the urinary bladder from the ureter?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Very large lumen (whole margin cannot be seen), distinct submucosa, thick 3-layered detrusor muscularis (inner longitudinal, intermediate circular, outer longitudinal), up to 6 urothelial layers, and serosa on the superior surface (adventitia inferiorly)",
        "rationale": "Correct. The urinary bladder is distinguished by its large lumen (whole margin cannot be seen in one field), presence of a submucosa, thick 3-layered detrusor smooth muscle (inner longitudinal, intermediate circular, outer longitudinal), urothelium up to 6 cell layers, and serosa covering the superior surface (adventitia on the inferior surface)."
      },
      {
        "letter": "B",
        "text": "Simple columnar epithelium, absent lamina propria, and surrounding corpus spongiosum",
        "rationale": "Incorrect. Describes neither ureter nor bladder."
      },
      {
        "letter": "C",
        "text": "Stratified squamous non-keratinized epithelium with no serosa or adventitia",
        "rationale": "Incorrect. Describes the distal urethra, not the urinary bladder."
      },
      {
        "letter": "D",
        "text": "Complete star-shaped lumen visible in one low-power field, no submucosa, thin 2-layer muscularis, and 100% adventitia",
        "rationale": "Incorrect. Describes the ureter (small star-shaped lumen fully visible in one field, no submucosa, thinner muscularis, adventitia)."
      }
    ],
    "clinicalPearl": "OSPE ureter vs. bladder: ureter = whole star-shaped lumen fits in view, no submucosa, thinner muscle; bladder = huge lumen (can't see whole margin), submucosa present, thick 3-layer detrusor, superior serosa."
  },
  {
    "id": "urs_ana_l3_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "What are the superficial cells called, and what is the p — Umbrella (dome) cells; allows the urotheli",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A histology examiner shows two side-by-side photomicrographs of urinary bladder mucosa: Slide X from an empty, relaxed bladder and Slide Y from a maximally distended, urine-filled bladder. Slide X shows plump, dome-shaped superficial cells sitting atop polyhedral intermediate cells and columnar basal cells, whereas Slide Y shows markedly flattened superficial and underlying cell layers.",
    "question": "What are the superficial cells called, and what is the primary physiological role of this morphological adaptation?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Lacis cells; phagocytosis of urinary bacteria",
        "rationale": "Incorrect. Lacis cells are extraglomerular mesangial cells in the JGA."
      },
      {
        "letter": "B",
        "text": "Umbrella (dome) cells; allows the urothelium to stretch and flatten so the urinary tract can distend as a temporary urine reservoir",
        "rationale": "Correct. Urothelium (transitional epithelium, 2–6 layers) has three main cell types: superficial large cuboidal dome/umbrella cells, polyhedral intermediate cells, and low columnar/cuboidal basal cells; as urine volume increases, all layers stretch and flatten, allowing the bladder to distend as a temporary reservoir."
      },
      {
        "letter": "C",
        "text": "Principal cells; active sodium reabsorption",
        "rationale": "Incorrect. Principal cells are found in collecting ducts, not bladder urothelium."
      },
      {
        "letter": "D",
        "text": "Intercalated cells; secretion of hydrogen ions into urine",
        "rationale": "Incorrect. Intercalated cells are in collecting ducts."
      }
    ],
    "clinicalPearl": "Urothelium is an intermediate stratified epithelium (umbrella superficial + polyhedral intermediate + cuboidal/columnar basal cells) that stretches and flattens proportionally as urine volume increases."
  },
  {
    "id": "urs_ana_l3_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which regional progression of epithelial linings from pr — Pre-prostatic, prostatic, and membranous:",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A pathology resident examines sequential cross-sections taken along the entire length of a normal adult male urethra from the bladder neck to the tip of the glans penis.",
    "question": "Which regional progression of epithelial linings from proximal to distal is MOST accurate according to the lecture?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Pre-prostatic, prostatic, and membranous: simple squamous → Penile: transitional → Navicular fossa/external orifice: simple columnar",
        "rationale": "Incorrect. Simple squamous and simple columnar are not the lining epithelia of the male urethra."
      },
      {
        "letter": "B",
        "text": "Entire male urethra: keratinized stratified squamous epithelium throughout",
        "rationale": "Incorrect. Urethral epithelium transitions through three distinct non-keratinized types."
      },
      {
        "letter": "C",
        "text": "Pre-prostatic, prostatic, and membranous: transitional epithelium → Penile (spongy) urethra: pseudostratified columnar epithelium → Navicular fossa and external urethral orifice: non-keratinized stratified squamous epithelium",
        "rationale": "Correct. According to slide 47, the pre-prostatic, prostatic, and membranous urethra are lined by transitional epithelium; the penile (spongy) urethra is lined by pseudostratified columnar epithelium; and the navicular fossa and external urethral orifice are lined by non-keratinized stratified squamous epithelium."
      },
      {
        "letter": "D",
        "text": "Pre-prostatic and prostatic: pseudostratified columnar → Membranous and penile: transitional epithelium → External orifice: simple cuboidal",
        "rationale": "Incorrect. Reverses the locations of transitional and pseudostratified columnar epithelium."
      }
    ],
    "clinicalPearl": "Male urethra epithelial progression: Transitional (pre-prostatic, prostatic, membranous) → Pseudostratified columnar (penile) → Non-keratinized stratified squamous (navicular fossa & external meatus)."
  },
  {
    "id": "urs_ana_l3_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which identification of Sections 1, 2, and 3 is MOST acc — Section 1 = Prostatic urethra; Section 2 =",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a histology practical, a student views three unlabeled cross-sections of the male urethra: Section 1 shows transitional epithelium surrounded by abundant prostatic glands and ejaculatory ducts near the colliculus seminalis; Section 2 shows transitional epithelium with no glands surrounded by skeletal muscle of the pelvic diaphragm; Section 3 shows pseudostratified columnar epithelium surrounded by erectile tissue of the corpus spongiosum beneath paired corpora cavernosa.",
    "question": "Which identification of Sections 1, 2, and 3 is MOST accurate?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Section 1 = Spongy urethra; Section 2 = Navicular fossa; Section 3 = Prostatic urethra",
        "rationale": "Incorrect. Misidentifies all three cross-sections."
      },
      {
        "letter": "B",
        "text": "Section 1 = Pre-prostatic urethra; Section 2 = Spongy urethra; Section 3 = Membranous urethra",
        "rationale": "Incorrect. Misidentifies all three cross-sections."
      },
      {
        "letter": "C",
        "text": "Section 1 = Membranous urethra; Section 2 = Prostatic urethra; Section 3 = Pre-prostatic urethra",
        "rationale": "Incorrect. Reverses prostatic and membranous urethrae."
      },
      {
        "letter": "D",
        "text": "Section 1 = Prostatic urethra; Section 2 = Membranous urethra; Section 3 = Spongy (penile) urethra",
        "rationale": "Correct. Prostatic urethra = transitional epithelium + prostatic glands, colliculus seminalis, prostatic utricle, and ejaculatory ducts; Membranous urethra = transitional epithelium + no glands, surrounded by pelvic diaphragm; Spongy (penile) urethra = pseudostratified columnar epithelium surrounded by corpus spongiosum (below paired corpora cavernosa and Buck's fascia)."
      }
    ],
    "clinicalPearl": "Cross-section spotters: Prostatic = prostatic glands/ejaculatory ducts; Membranous = NO glands + pelvic diaphragm; Penile = pseudostratified columnar + corpus spongiosum."
  },
  {
    "id": "urs_ana_l3_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Which description MOST accurately summarizes the mucosa, — Mucosa (epithelium + connective tissue lam",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A student reviews the histological layers of the female urethra from the internal urethral orifice to the external urethral orifice.",
    "question": "Which description MOST accurately summarizes the mucosa, epithelial sequence, and outer covering of the urethra?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Mucosa (epithelium + connective tissue lamina propria) transitions from transitional epithelium (proximal) → pseudostratified columnar (mid) → non-keratinized stratified squamous (distal), with smooth muscle coat and NO serosa or adventitia",
        "rationale": "Correct. Slide 46 details the urethral wall (inner to outer): mucosa (epithelium transitioning proximal → mid → distal: transitional → pseudostratified columnar → non-keratinized stratified squamous, 4–5 urothelial layers proximally, + connective tissue lamina propria), muscle coat (muscularis externa) of smooth muscle fibers, and no serosa / adventitia."
      },
      {
        "letter": "B",
        "text": "Lined by transitional epithelium throughout (up to 10 cell layers) with a three-layered detrusor muscle and superior serosa",
        "rationale": "Incorrect. Describes the urinary bladder (detrusor + superior serosa), not the urethra."
      },
      {
        "letter": "C",
        "text": "Lined entirely by keratinized stratified squamous epithelium with a thick outer serosa",
        "rationale": "Incorrect. The distal urethral epithelium is non-keratinized stratified squamous, not keratinized throughout, and the urethra lacks a serosa."
      },
      {
        "letter": "D",
        "text": "Lined by simple cuboidal epithelium over a submucosa with an outer renal capsule",
        "rationale": "Incorrect. Simple cuboidal epithelium does not line the urethra."
      }
    ],
    "clinicalPearl": "Both male and female urethrae transition proximal-to-distal from transitional → pseudostratified columnar → non-keratinized stratified squamous epithelium and have no serosa or adventitia. ---"
  },
  {
    "id": "urs_ana_l3_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Renal Corpuscle and Juxtaglomerular Apparatus (JGA)",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the three histological layers of the glomerular filtration barrier (including the three sublayers of the GBM) and state the epithelial lining of the parietal layer of Bowman's capsule. (3 M)\n(b) Name the three cellular components of the Juxtaglomerular Apparatus (JGA), stating the histological location and primary function(s) of each. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Glomerular Filtration Barrier & Parietal Bowman's Capsule (3 M):\nLayer 1 (0.75 M): Fenestrated capillary endothelium of glomerular capillaries (fenestrations act as pores) (0.75 M).\nLayer 2 (1 M): Glomerular basement membrane (GBM) consisting of three layers: a thick central lamina densa and two thinner layers (lamina rara interna and lamina rara externa) (1 M).\nLayer 3 (0.75 M): Podocytes (visceral layer of Bowman's capsule) with foot processes (pedicels) and thin semipermeable filtration slit diaphragm (0.75 M).\nParietal layer of Bowman's capsule (0.5 M): Lined by simple squamous epithelium (0.5 M).\nPart (b) — Three Components of JGA (3 M; 1 M per component: 0.5 M location/histology + 0.5 M function):\n1. Juxtaglomerular (JG) granular cells (1 M): Modified smooth muscle cells located in the wall of the afferent arteriole at the glomerular hilum (0.5 M); produce renin to regulate blood pressure (0.5 M).\n2. Extraglomerular mesangial cells / Lacis cells (1 M): Located at the glomerular hilum between afferent/efferent arterioles and macula densa (0.5 M); synthesize extracellular matrix, provide support to the glomerulus, and phagocytose antigen-antibody complexes (0.5 M for any two functions).\n3. Macula densa (1 M): Specialized region of the distal convoluted tubule (DCT) adjacent to the glomerular hilum (0.5 M); simple cuboidal cells become taller, more columnar, and closely packed together (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l3_seq_1_r1",
        "label": "Part (a) — Glomerular Filtration Barrier & Parietal Bowman's Capsule :",
        "marks": 3,
        "keywords": [
          "part",
          "glomerular",
          "filtration",
          "barrier",
          "parietal",
          "bowman"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r2",
        "label": "Layer 1 : Fenestrated capillary endothelium of glomerular capillaries (fenestrations act as pores)",
        "marks": 0.75,
        "keywords": [
          "layer",
          "fenestrated",
          "capillary",
          "endothelium",
          "glomerular",
          "capillaries"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r3",
        "label": "Layer 2 : Glomerular basement membrane (GBM) consisting of three layers: a thick central lamina densa and two thinner layers (lamina rara in",
        "marks": 1,
        "keywords": [
          "layer",
          "glomerular",
          "basement",
          "membrane",
          "consisting",
          "three"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r4",
        "label": "Layer 3 : Podocytes (visceral layer of Bowman's capsule) with foot processes (pedicels) and thin semipermeable filtration slit diaphragm",
        "marks": 0.75,
        "keywords": [
          "layer",
          "podocytes",
          "foot",
          "processes",
          "thin",
          "semipermeable"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r5",
        "label": "Parietal layer of Bowman's capsule : Lined by simple squamous epithelium",
        "marks": 0.5,
        "keywords": [
          "parietal",
          "layer",
          "bowman",
          "capsule",
          "lined",
          "simple"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r6",
        "label": "Part (b) — Three Components of JGA :",
        "marks": 3,
        "keywords": [
          "part",
          "three",
          "components"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r7",
        "label": "1. Juxtaglomerular (JG) granular cells : Modified smooth muscle cells located in the wall of the afferent arteriole at the glomerular hilum ",
        "marks": 1,
        "keywords": [
          "juxtaglomerular",
          "granular",
          "cells",
          "modified",
          "smooth",
          "muscle"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r8",
        "label": "2. Extraglomerular mesangial cells / Lacis cells : Located at the glomerular hilum between afferent/efferent arterioles and macula densa ; s",
        "marks": 1,
        "keywords": [
          "extraglomerular",
          "mesangial",
          "cells",
          "lacis",
          "located",
          "glomerular"
        ]
      },
      {
        "id": "urs_ana_l3_seq_1_r9",
        "label": "3. Macula densa : Specialized region of the distal convoluted tubule (DCT) adjacent to the glomerular hilum ; simple cuboidal cells become t",
        "marks": 1,
        "keywords": [
          "macula",
          "densa",
          "specialized",
          "region",
          "distal",
          "convoluted"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l3_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "(OSPE-Style): Microscopic Differentiation of Renal Tubules and Collecting Ducts",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare the histological features of the proximal convoluted tubule (PCT), thin Loop of Henle, and distal convoluted tubule (DCT) with respect to epithelium, microvilli/brush border, and luminal shape. (3 M)\n(b) State the epithelial lining of the cortical collecting duct, medullary collecting duct, and papillary duct (duct of Bellini), and distinguish principal cells from intercalated cells microscopically. (3 M)",
    "totalMarks": 15,
    "modelAnswer": "Part (a) — PCT vs. Thin LoH vs. DCT (3 M; 1 M per segment):\nPCT (1 M): Simple cuboidal epithelium rich in mitochondria (0.25 M), prominent microvilli (brush border) (0.5 M), and star-shaped lumen (0.25 M).\nThin Loop of Henle (1 M): Simple squamous epithelium with few organelles (0.5 M), little to no microvilli (0.25 M), and round/oval lumen (0.25 M).\nDCT (1 M): Simple cuboidal epithelium (0.25 M), short/sparse or no microvilli (no brush border) (0.5 M), and round/oval lumen (0.25 M).\nPart (b) — Collecting System Epithelium & Cell Types (3 M):\nEpithelial progression (1.5 M; 0.5 M each):\n1. Cortical collecting duct: simple cuboidal epithelium (0.5 M).\n2. Medullary collecting duct: simple columnar epithelium (0.5 M).\n3. Papillary duct (duct of Bellini): simple columnar epithelium (well-defined oval/round lumen) (0.5 M).\nPrincipal vs. Intercalated cells (1.5 M; 0.75 M each):\nPrincipal (P) cells (0.75 M): Pale-staining cells with distinct cell boundaries (0.75 M).\nIntercalated (I) cells (0.75 M): Fewer in number, darker-staining, located at interdigitations (0.75 M).",
    "rubric": [
      {
        "id": "urs_ana_l3_seq_2_r1",
        "label": "Part (a) — PCT vs. Thin LoH vs. DCT :",
        "marks": 3,
        "keywords": [
          "part",
          "thin"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r2",
        "label": "PCT : Simple cuboidal epithelium rich in mitochondria , prominent microvilli (brush border) , and star-shaped lumen",
        "marks": 1,
        "keywords": [
          "simple",
          "cuboidal",
          "epithelium",
          "rich",
          "mitochondria",
          "prominent"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r3",
        "label": "Thin Loop of Henle : Simple squamous epithelium with few organelles , little to no microvilli , and round/oval lumen",
        "marks": 1,
        "keywords": [
          "thin",
          "loop",
          "henle",
          "simple",
          "squamous",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r4",
        "label": "DCT : Simple cuboidal epithelium , short/sparse or no microvilli (no brush border) , and round/oval lumen",
        "marks": 1,
        "keywords": [
          "simple",
          "cuboidal",
          "epithelium",
          "short",
          "sparse",
          "microvilli"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r5",
        "label": "Part (b) — Collecting System Epithelium & Cell Types :",
        "marks": 3,
        "keywords": [
          "part",
          "collecting",
          "system",
          "epithelium",
          "cell",
          "types"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r6",
        "label": "Epithelial progression :",
        "marks": 1.5,
        "keywords": [
          "epithelial",
          "progression"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r7",
        "label": "1. Cortical collecting duct: simple cuboidal epithelium",
        "marks": 0.5,
        "keywords": [
          "cortical",
          "collecting",
          "duct",
          "simple",
          "cuboidal",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r8",
        "label": "2. Medullary collecting duct: simple columnar epithelium",
        "marks": 0.5,
        "keywords": [
          "medullary",
          "collecting",
          "duct",
          "simple",
          "columnar",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r9",
        "label": "3. Papillary duct (duct of Bellini): simple columnar epithelium (well-defined oval/round lumen)",
        "marks": 0.5,
        "keywords": [
          "papillary",
          "duct",
          "simple",
          "columnar",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r10",
        "label": "Principal vs. Intercalated cells :",
        "marks": 1.5,
        "keywords": [
          "principal",
          "intercalated",
          "cells"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r11",
        "label": "Principal (P) cells : Pale-staining cells with distinct cell boundaries",
        "marks": 0.75,
        "keywords": [
          "principal",
          "cells",
          "pale-staining",
          "distinct",
          "cell",
          "boundaries"
        ]
      },
      {
        "id": "urs_ana_l3_seq_2_r12",
        "label": "Intercalated (I) cells : Fewer in number, darker-staining, located at interdigitations",
        "marks": 0.75,
        "keywords": [
          "intercalated",
          "cells",
          "fewer",
          "number",
          "darker-staining",
          "located"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l3_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Histological Comparison of the Ureter and Urinary Bladder",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the four histological features/layers of the ureter from inner to outer, specifically noting how the muscularis changes in the lower third near the urinary bladder. (3 M)\n(b) State THREE histological features that distinguish the urinary bladder from the ureter under light microscopy. (3 M)",
    "totalMarks": 13,
    "modelAnswer": "Part (a) — Ureter Histology (Inner → Outer) (3 M):\n1. Lumen (0.5 M): Star-shaped due to folding of the epithelium/mucosa (0.5 M).\n2. Mucosa (0.75 M): Urothelium / transitional epithelium (3–5 cell layers) + connective tissue lamina propria (0.75 M).\n3. Muscle coat / Muscularis (1.25 M): Smooth muscle arranged as inner longitudinal and outer circular (0.75 M), plus a third outer longitudinal layer present in the lower third near the urinary bladder (0.5 M).\n4. Adventitia (0.5 M): Fibroelastic connective tissue and adipose tissue containing numerous arterioles, venules, and nerves (0.5 M).\nPart (b) — Three Distinguishing Features of Urinary Bladder vs. Ureter (3 M; 1 M each, any THREE):\n1. Lumen size (1 M): Very large lumen whose whole margin cannot be seen in one low-power field (unlike the ureter's small star-shaped lumen) (1 M).\n2. Submucosa & thick 3-layer detrusor muscularis (1 M): Presence of a connective tissue submucosa and a thick three-layered smooth muscle coat (inner longitudinal, intermediate circular, outer longitudinal) throughout (1 M).\n3. Outer covering (1 M): Covered by serosa on the superior surface and adventitia on the inferior surface (ureter has adventitia only) (1 M).\n4. Urothelium thickness (1 M): Bladder urothelium has up to 6 cell layers (vs. 3–5 cell layers in the ureter) (1 M).",
    "rubric": [
      {
        "id": "urs_ana_l3_seq_3_r1",
        "label": "Part (a) — Ureter Histology (Inner → Outer) :",
        "marks": 3,
        "keywords": [
          "part",
          "ureter",
          "histology"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r2",
        "label": "1. Lumen : Star-shaped due to folding of the epithelium/mucosa",
        "marks": 0.5,
        "keywords": [
          "lumen",
          "star-shaped",
          "folding",
          "epithelium",
          "mucosa"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r3",
        "label": "2. Mucosa : Urothelium / transitional epithelium (3–5 cell layers) + connective tissue lamina propria",
        "marks": 0.75,
        "keywords": [
          "mucosa",
          "urothelium",
          "transitional",
          "epithelium",
          "connective",
          "tissue"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r4",
        "label": "3. Muscle coat / Muscularis : Smooth muscle arranged as inner longitudinal and outer circular , plus a third outer longitudinal layer presen",
        "marks": 1.25,
        "keywords": [
          "muscle",
          "coat",
          "muscularis",
          "smooth",
          "arranged",
          "inner"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r5",
        "label": "4. Adventitia : Fibroelastic connective tissue and adipose tissue containing numerous arterioles, venules, and nerves",
        "marks": 0.5,
        "keywords": [
          "adventitia",
          "fibroelastic",
          "connective",
          "tissue",
          "adipose",
          "containing"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r6",
        "label": "Part (b) — Three Distinguishing Features of Urinary Bladder vs. Ureter :",
        "marks": 3,
        "keywords": [
          "part",
          "three",
          "distinguishing",
          "features",
          "urinary",
          "bladder"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r7",
        "label": "1. Lumen size : Very large lumen whose whole margin cannot be seen in one low-power field (unlike the ureter's small star-shaped lumen)",
        "marks": 1,
        "keywords": [
          "lumen",
          "size",
          "very",
          "large",
          "whose",
          "whole"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r8",
        "label": "2. Submucosa & thick 3-layer detrusor muscularis : Presence of a connective tissue submucosa and a thick three-layered smooth muscle coat (i",
        "marks": 1,
        "keywords": [
          "submucosa",
          "thick",
          "3-layer",
          "detrusor",
          "muscularis",
          "presence"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r9",
        "label": "3. Outer covering : Covered by serosa on the superior surface and adventitia on the inferior surface (ureter has adventitia only)",
        "marks": 1,
        "keywords": [
          "outer",
          "covering",
          "covered",
          "serosa",
          "superior",
          "surface"
        ]
      },
      {
        "id": "urs_ana_l3_seq_3_r10",
        "label": "4. Urothelium thickness : Bladder urothelium has up to 6 cell layers (vs. 3–5 cell layers in the ureter)",
        "marks": 1,
        "keywords": [
          "urothelium",
          "thickness",
          "bladder",
          "cell",
          "layers"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l3_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Urothelium Structure and Functional Adaptation",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the three main cell layers of urothelium (transitional epithelium) from superficial to basal, and state the typical number of cell layers in the ureter, urinary bladder, and urethra. (3 M)\n(b) Explain the microscopic changes that occur in the urothelium when the urinary bladder moves from an empty (relaxed) state to a distended (urine-filled) state, and state the functional significance of this adaptation. (3 M)",
    "totalMarks": 15,
    "modelAnswer": "Part (a) — Three Cell Types & Layer Counts (3 M):\nThree cell layers (1.5 M; 0.5 M each):\n1. Superficial cells: Large cuboidal dome / umbrella-shaped cells (0.5 M).\n2. Intermediate cells: Polyhedral in shape (0.5 M).\n3. Basal cells: Low columnar or cuboidal epithelium (0.5 M).\nNumber of cell layers by organ (1.5 M; 0.5 M each):\n1. Ureter: 3 to 5 cell layers (0.5 M).\n2. Urinary bladder: up to 6 cell layers (overall variable 2–6 layers) (0.5 M).\n3. Urethra: 4 to 5 cell layers (0.5 M).\nPart (b) — Empty vs. Distended Urothelium & Function (3 M):\nEmpty/relaxed bladder (1 M): Superficial cells are plump dome/umbrella-shaped, intermediate cells are polyhedral, and basal cells are columnar (1 M).\nDistended bladder (1 M): Urothelium stretches and all layers flatten proportionally to urine volume (the higher the urine volume, the flatter the cells become) (1 M).\nFunctional importance (1 M): Allows the urinary organs (especially the bladder) to stretch and distend to store urine as a temporary reservoir without tearing (1 M).",
    "rubric": [
      {
        "id": "urs_ana_l3_seq_4_r1",
        "label": "Part (a) — Three Cell Types & Layer Counts :",
        "marks": 3,
        "keywords": [
          "part",
          "three",
          "cell",
          "types",
          "layer",
          "counts"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r2",
        "label": "Three cell layers :",
        "marks": 1.5,
        "keywords": [
          "three",
          "cell",
          "layers"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r3",
        "label": "1. Superficial cells: Large cuboidal dome / umbrella-shaped cells",
        "marks": 0.5,
        "keywords": [
          "superficial",
          "cells",
          "large",
          "cuboidal",
          "dome",
          "umbrella-shaped"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r4",
        "label": "2. Intermediate cells: Polyhedral in shape",
        "marks": 0.5,
        "keywords": [
          "intermediate",
          "cells",
          "polyhedral",
          "shape"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r5",
        "label": "3. Basal cells: Low columnar or cuboidal epithelium",
        "marks": 0.5,
        "keywords": [
          "basal",
          "cells",
          "columnar",
          "cuboidal",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r6",
        "label": "Number of cell layers by organ :",
        "marks": 1.5,
        "keywords": [
          "number",
          "cell",
          "layers",
          "organ"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r7",
        "label": "1. Ureter: 3 to 5 cell layers",
        "marks": 0.5,
        "keywords": [
          "ureter",
          "cell",
          "layers"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r8",
        "label": "2. Urinary bladder: up to 6 cell layers (overall variable 2–6 layers)",
        "marks": 0.5,
        "keywords": [
          "urinary",
          "bladder",
          "cell",
          "layers"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r9",
        "label": "3. Urethra: 4 to 5 cell layers",
        "marks": 0.5,
        "keywords": [
          "urethra",
          "cell",
          "layers"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r10",
        "label": "Part (b) — Empty vs. Distended Urothelium & Function :",
        "marks": 3,
        "keywords": [
          "part",
          "empty",
          "distended",
          "urothelium",
          "function"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r11",
        "label": "Empty/relaxed bladder : Superficial cells are plump dome/umbrella-shaped, intermediate cells are polyhedral, and basal cells are columnar",
        "marks": 1,
        "keywords": [
          "empty",
          "relaxed",
          "bladder",
          "superficial",
          "cells",
          "plump"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r12",
        "label": "Distended bladder : Urothelium stretches and all layers flatten proportionally to urine volume (the higher the urine volume, the flatter the",
        "marks": 1,
        "keywords": [
          "distended",
          "bladder",
          "urothelium",
          "stretches",
          "layers",
          "flatten"
        ]
      },
      {
        "id": "urs_ana_l3_seq_4_r13",
        "label": "Functional importance : Allows the urinary organs (especially the bladder) to stretch and distend to store urine as a temporary reservoir wi",
        "marks": 1,
        "keywords": [
          "functional",
          "importance",
          "allows",
          "urinary",
          "organs",
          "stretch"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l3_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-histology-of-the-urinary-system",
    "lectureTitle": "LEC 3: Histology of the Urinary System",
    "title": "Regional Histology of the Male Urethra",
    "sourceTag": "UiTM URS · HISTO LEC 3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Trace the epithelial lining along the male urethra from the pre-prostatic segment to the external urethral orifice, naming all five anatomical regions/landmarks and their corresponding epithelium. (3.5 M)\n(b) Distinguish the surrounding histological features of the prostatic urethra, membranous urethra, and spongy (penile) urethra on cross-section. (2.5 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — Regional Epithelial Lining of Male Urethra (3.5 M):\n1. Pre-prostatic urethra (0.5 M): Transitional epithelium (0.5 M).\n2. Prostatic urethra (0.75 M): Transitional epithelium (0.75 M).\n3. Membranous urethra (0.75 M): Transitional epithelium (0.75 M).\n4. Penile (spongy) urethra (0.75 M): Pseudostratified columnar epithelium (0.75 M).\n5. Navicular fossa & external urethral orifice (0.75 M): Stratified squamous non-keratinized epithelium (0.75 M).\nPart (b) — Cross-Sectional Surrounding Structures (2.5 M):\nProstatic urethra (1 M): Surrounded by prostatic glands (peripheral, central, and transitional zones / fibromuscular stroma) and shows the colliculus seminalis, prostatic utricle, and ejaculatory ducts (1 M).\nMembranous urethra (0.75 M): Contains no glands and is surrounded by skeletal muscle of the pelvic diaphragm (0.75 M).\nSpongy (penile) urethra (0.75 M): Surrounded by erectile tissue of the corpus spongiosum (lying ventral/posterior to paired corpora cavernosa and enclosed by deep/Buck's fascia) (0.75 M).",
    "rubric": [
      {
        "id": "urs_ana_l3_seq_5_r1",
        "label": "1. Pre-prostatic urethra : Transitional epithelium",
        "marks": 0.5,
        "keywords": [
          "pre-prostatic",
          "urethra",
          "transitional",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r2",
        "label": "2. Prostatic urethra : Transitional epithelium",
        "marks": 0.75,
        "keywords": [
          "prostatic",
          "urethra",
          "transitional",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r3",
        "label": "3. Membranous urethra : Transitional epithelium",
        "marks": 0.75,
        "keywords": [
          "membranous",
          "urethra",
          "transitional",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r4",
        "label": "4. Penile (spongy) urethra : Pseudostratified columnar epithelium",
        "marks": 0.75,
        "keywords": [
          "penile",
          "urethra",
          "pseudostratified",
          "columnar",
          "epithelium"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r5",
        "label": "5. Navicular fossa & external urethral orifice : Stratified squamous non-keratinized epithelium",
        "marks": 0.75,
        "keywords": [
          "navicular",
          "fossa",
          "external",
          "urethral",
          "orifice",
          "stratified"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r6",
        "label": "Part (b) — Cross-Sectional Surrounding Structures :",
        "marks": 2.5,
        "keywords": [
          "part",
          "cross-sectional",
          "surrounding",
          "structures"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r7",
        "label": "Prostatic urethra : Surrounded by prostatic glands (peripheral, central, and transitional zones / fibromuscular stroma) and shows the collic",
        "marks": 1,
        "keywords": [
          "prostatic",
          "urethra",
          "surrounded",
          "glands",
          "shows",
          "colliculus"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r8",
        "label": "Membranous urethra : Contains no glands and is surrounded by skeletal muscle of the pelvic diaphragm",
        "marks": 0.75,
        "keywords": [
          "membranous",
          "urethra",
          "contains",
          "glands",
          "surrounded",
          "skeletal"
        ]
      },
      {
        "id": "urs_ana_l3_seq_5_r9",
        "label": "Spongy (penile) urethra : Surrounded by erectile tissue of the corpus spongiosum (lying ventral/posterior to paired corpora cavernosa and en",
        "marks": 0.75,
        "keywords": [
          "spongy",
          "urethra",
          "surrounded",
          "erectile",
          "tissue",
          "corpus"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Intermediate Mesoderm, Pronephros, and Mesonephros",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding early kidney development from the intermediate mesoderm:",
    "statements": [
      {
        "id": "urs_ana_l4_5_mtf_1_a",
        "label": "A",
        "text": "The urinary system develops along with the genital system from intermediate mesoderm (nephrogenic cord of the urogenital ridge) as three overlapping sets of kidneys: pronephros, mesonephros, and metanephros.",
        "isTrue": true,
        "rationale": "Intermediate cell masses form the urogenital ridge (gonadal ridge + nephrogenic cord), giving rise craniocaudally to pronephros, mesonephros, and metanephros. (Trap-word check: \"intermediate mesoderm\" and \"three overlapping sets\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_1_b",
        "label": "B",
        "text": "The pronephros is rudimentary and non-functional, regressing by the end of the 4th week, although its duct persists to become the mesonephric (Wolffian) duct.",
        "isTrue": true,
        "rationale": "Pronephros is rudimentary/non-functional and regresses by the end of week 4, while its duct persists as the mesonephric (Wolffian) duct. (Trap-word check: \"duct persists\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_1_c",
        "label": "C",
        "text": "Mesonephric tubules appear at the end of the 4th week (upper thorax to L3) and have two openings: medially into a renal corpuscle and laterally into the mesonephric (Wolffian) duct.",
        "isTrue": true,
        "rationale": "Mesonephric tubules (upper thorax to L3, end of 4th week) open medially to a renal corpuscle and laterally to the mesonephric/Wolffian duct, which opens into the cloaca. (Trap-word check: medial = corpuscle, lateral = mesonephric duct — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_1_d",
        "label": "D",
        "text": "Persistent caudal mesonephric tubules form the epoophoron and paroophoron in males and the efferent ductules of the testis in females.",
        "isTrue": false,
        "trapWord": "epoophoron and paroophoron in males... efferent ductules... in females\" — sex swap",
        "rationale": "Reversed by sex: persistent caudal mesonephric tubules become the efferent ductules in males, and the epoophoron and paroophoron in females."
      },
      {
        "id": "urs_ana_l4_5_mtf_1_e",
        "label": "E",
        "text": "In both sexes, derivatives of the mesonephric duct include the ureter, renal pelvis, calyces, collecting tubules, and trigone of the bladder (plus epididymis, vas deferens, and ejaculatory duct in males).",
        "isTrue": true,
        "rationale": "Exact derivatives listed on slide 14 for both male and female mesonephric duct remnants. (Trap-word check: trigone and collecting system in both sexes — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Metanephros, Reciprocal Induction, Fetal Function, and Positional Changes",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning the development, function, and positional changes of the metanephros (permanent kidney):",
    "statements": [
      {
        "id": "urs_ana_l4_5_mtf_2_a",
        "label": "A",
        "text": "Starting in the 5th week, the metanephros develops from the ureteric bud (collecting system: ureter, pelvis, major/minor calyces, collecting ducts) and the metanephric mesoderm/blastema (excretory system: Bowman's capsule, PCT, Loop of Henle, DCT).",
        "isTrue": true,
        "rationale": "Dual origin of the permanent kidney (5th week): ureteric bud (metanephric diverticulum) = collecting system; metanephric mesoderm/blastema = excretory system (nephrons). (Trap-word check: collecting vs. excretory lists — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_2_b",
        "label": "B",
        "text": "During reciprocal induction, branching of the ureteric bud is induced by the metanephric mesenchyme, whereas nephron differentiation is induced by the ends of the collecting tubules.",
        "isTrue": true,
        "rationale": "Slide 22 defines reciprocal induction: ureteric bud branching is induced by metanephric mesenchyme, and nephron differentiation is induced by collecting tubules. (Trap-word check: both directions of induction — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_2_c",
        "label": "C",
        "text": "After birth, the kidney continues to generate new nephrons throughout childhood until puberty.",
        "isTrue": false,
        "trapWord": "continues to generate new nephrons throughout childhood\" — false; only PCT lengthens after birth",
        "rationale": "Nephrons form only until birth; after birth there is NO increase in the number of nephrons—ONLY lengthening of the PCT (and smoothing of fetal lobulation)."
      },
      {
        "id": "urs_ana_l4_5_mtf_2_d",
        "label": "D",
        "text": "Although the fetal kidney becomes functional around the 10th week, it does NOT excrete fetal metabolic waste products during fetal life.",
        "isTrue": true,
        "rationale": "Fetal kidneys become functional at 10–18 weeks (producing water/electrolyte urine into amniotic fluid, swallowed and recycled) and do NOT excrete waste products during fetal life (kidneys < 36 weeks are immature). (Trap-word check: \"does NOT excrete fetal metabolic waste products\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_2_e",
        "label": "E",
        "text": "Formed in the pelvic region, the permanent kidney ascends to T12–L3 and rotates medially by ~90° to attain its adult position by the 9th week.",
        "isTrue": true,
        "rationale": "Kidneys originate in the pelvis, ascend to T12–L3 (via diminished body curvature, lumbar/sacral growth, and ureteric lengthening), rotate medially ~90° (initially facing anteriorly), and reach adult position by the 9th week. (Trap-word check: \"90°\" and \"9th week\" — exact.)"
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Development of the Cloaca, Urinary Bladder, and Urethra",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the embryological development of the urinary bladder and urethra:",
    "statements": [
      {
        "id": "urs_ana_l4_5_mtf_3_a",
        "label": "A",
        "text": "During the 7th week, the urorectal septum divides the cloaca into the anterior urogenital sinus and posterior rectum/upper anal canal, with its tip forming the perineal body, and the cloacal membrane ruptures in the 8th week.",
        "isTrue": true,
        "rationale": "Exact timeline (7th week septum fusion, 8th week membrane rupture) and perineal body origin from slides 30–32. (Trap-word check: \"7th week... perineal body... 8th week\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_3_b",
        "label": "B",
        "text": "The upper part of the urogenital sinus forms the urinary bladder, continuous with the allantois which degenerates into a fibrous cord called the urachus (median umbilical ligament).",
        "isTrue": true,
        "rationale": "Upper urogenital sinus = urinary bladder; allantois degenerates into the fibrous urachus / median umbilical ligament. (Trap-word check: \"allantois → urachus / median umbilical ligament\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_3_c",
        "label": "C",
        "text": "The epithelial lining of the urinary bladder is derived from endoderm, the trigone from mesoderm, and the connective tissue and smooth muscle from splanchnic mesoderm.",
        "isTrue": true,
        "rationale": "Slide 36: bladder epithelium = endoderm; trigone = mesoderm (absorbed caudal mesonephric ducts); connective tissue & smooth muscle = splanchnic mesoderm. (Trap-word check: all three germ-layer origins — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_3_d",
        "label": "D",
        "text": "As the posterior wall of the urogenital sinus grows, the ureteric openings migrate caudo-medially while the mesonephric duct openings migrate cranio-laterally.",
        "isTrue": false,
        "trapWord": "ureteric openings migrate caudo-medially\" — swapped directions",
        "rationale": "Directions are reversed: ascent of the kidneys pulls the ureteric openings cranio-laterally, whereas the mesonephric duct openings migrate caudo-medially to enter the prostatic urethra as the ejaculatory ducts."
      },
      {
        "id": "urs_ana_l4_5_mtf_3_e",
        "label": "E",
        "text": "The pelvic part of the urogenital sinus forms the prostatic and membranous urethra in males and the entire urethra in females, whereas the distal end of the male urethra arises from surface ectoderm.",
        "isTrue": true,
        "rationale": "Slide 37: pelvic urogenital sinus → prostatic & membranous urethra (males) / entire urethra (females); epithelium is endoderm except the distal end of the male urethra (surface ectoderm). (Trap-word check: \"surface ectoderm\" for distal male urethra — accurate.)"
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Congenital Renal Anomalies (Agenesis, PKD, Wilms Tumor, and Positional Defects)",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning congenital malformations of the kidneys:",
    "statements": [
      {
        "id": "urs_ana_l4_5_mtf_4_a",
        "label": "A",
        "text": "Unilateral renal agenesis (1/1,000 births, usually affecting the left kidney) results from failure of ureteric bud development or lack of interaction with metanephric mesoderm, accompanied by compensatory hypertrophy of the remaining kidney.",
        "isTrue": true,
        "rationale": "Unilateral agenesis (1/1,000, usually left) occurs when the ureteric bud fails to develop/regresses with no metanephric interaction; the contralateral kidney undergoes compensatory hypertrophy. (Trap-word check: \"1/1,000... usually left\" — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_4_b",
        "label": "B",
        "text": "Bilateral renal agenesis (1/10,000 births) leads to Potter syndrome, characterized by oligohydramnios (< 400 mL), anuria, hypoplastic lungs, deformed limbs, wrinkled skin, and abnormal facial appearance.",
        "isTrue": true,
        "rationale": "Bilateral renal agenesis (1/10,000) causes Potter syndrome with oligohydramnios (< 400 mL), anuria, pulmonary hypoplasia, limb deformities, wrinkled skin, abnormal facies, and absent/abnormal reproductive ducts. (Trap-word check: \"< 400 mL\" — exact threshold.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_4_c",
        "label": "C",
        "text": "Autosomal recessive polycystic kidney disease (1/5,000 births) causes huge spongy kidneys with collecting duct cysts and infantile renal failure, whereas autosomal dominant PKD (1/500–1,000 births) forms cysts from all nephron segments.",
        "isTrue": true,
        "rationale": "ARPKD (1/5,000, collecting duct cysts, infantile renal failure) vs. ADPKD (1/500–1,000, cysts from all nephron segments, usually does not cause infantile renal failure). (Trap-word check: collecting ducts vs. all segments — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_4_d",
        "label": "D",
        "text": "Nephroblastoma (Wilms tumor, typically < 5 years old) is linked to WT1 gene mutations on chromosome 11p13 and occurs in WAGR syndrome and Denys-Drash syndrome.",
        "isTrue": true,
        "rationale": "Wilms tumor (< 5 yrs, WT1 on 11p13) is associated with WAGR (Wilms, aniridia, gonadoblastoma, mental retardation) and Denys-Drash (renal failure, ambiguous genitalia, Wilms tumor). (Trap-word check: \"WT1 gene on 11p13\" — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_4_e",
        "label": "E",
        "text": "In horseshoe kidney (1/600 live births), fusion of the upper renal poles arrests ascent at the coeliac trunk.",
        "isTrue": false,
        "trapWord": "upper renal poles... coeliac trunk\" — both wrong",
        "rationale": "In horseshoe kidney (1/600), the lower poles fuse into a U-shaped kidney (L3–L5 hypogastrium) whose further ascent is prevented by the inferior mesenteric artery (not upper poles / coeliac trunk)."
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Ureteric, Urachal, Bladder, and Urethral Congenital Anomalies",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding congenital malformations of the ureter, urachus, urinary bladder, and urethra:",
    "statements": [
      {
        "id": "urs_ana_l4_5_mtf_5_a",
        "label": "A",
        "text": "Early partial splitting of the ureteric bud produces a bifid ureter or pelvis, whereas complete splitting produces a supernumerary kidney.",
        "isTrue": true,
        "rationale": "Slide 54: early partial splitting of ureteric bud → bifid ureter/pelvis; complete splitting → supernumerary kidney. (Trap-word check: partial vs. complete splitting — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_5_b",
        "label": "B",
        "text": "A retrocaval ureter (pre-ureteral vena cava) is a rare anomaly in which the ureter passes posterior to the inferior vena cava.",
        "isTrue": true,
        "rationale": "Retrocaval ureter (pre-ureteral vena cava) places the ureter posterior to the IVC. (Trap-word check: \"posterior to the inferior vena cava\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_5_c",
        "label": "C",
        "text": "Persistence of the entire allantoic lumen produces a urachal fistula (urinary discharge at the umbilicus), persistence of only the upper allantois produces a urachal sinus, and a local persistent dilatation produces a urachal cyst.",
        "isTrue": true,
        "rationale": "Exact distinction among urachal fistula (entire lumen → umbilical urine discharge), urachal sinus (upper allantois), and urachal cyst (local dilatation). (Trap-word check: fistula vs. sinus vs. cyst — exact.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_5_d",
        "label": "D",
        "text": "Exstrophy of the bladder (2/10,000 live births) results from failure of the lateral body wall folds to close in the pelvic midline, exposing bladder mucosa and frequently co-occurring with epispadias.",
        "isTrue": true,
        "rationale": "Bladder exstrophy (2/10,000) is a ventral body wall defect (failed midline closure of lateral body wall folds in pelvis) with exposed bladder mucosa and strong association with epispadias. (Trap-word check: \"epispadias\" — accurate.)"
      },
      {
        "id": "urs_ana_l4_5_mtf_5_e",
        "label": "E",
        "text": "Hypospadias is an abnormal urethral opening on the dorsum of the penis, whereas epispadias opens along the inferior aspect of the penis.",
        "isTrue": false,
        "trapWord": "dorsum... inferior aspect\" — definitions swapped",
        "rationale": "Reversed: hypospadias is an abnormal urethral opening along the inferior aspect of the penis, whereas epispadias opens on the dorsum of the penis."
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Select the SINGLE best answer. — Intermediate mesoderm → pronephros, mesone",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-week-old human embryo develops a longitudinal ridge of tissue along the posterior abdominal wall containing both a gonadal ridge and an underlying nephrogenic cord, from which three successive overlapping kidney systems emerge in a craniocaudal sequence. From which embryonic germ-layer subdivision does the nephrogenic cord arise, and what are the three successive kidney systems in order?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Paraxial mesoderm → mesonephros, pronephros, metanephros",
        "rationale": "Incorrect. Paraxial mesoderm forms somites (sclerotome, myotome, dermatome), not the kidneys, and the sequence is reversed."
      },
      {
        "letter": "B",
        "text": "Intermediate mesoderm → pronephros, mesonephros, metanephros",
        "rationale": "Correct. The urinary system arises from intermediate mesoderm (urogenital ridge → nephrogenic cord) forming three overlapping sets craniocaudally: pronephros (rudimentary, non-functional), mesonephros (functions briefly), and metanephros (permanent kidney)."
      },
      {
        "letter": "C",
        "text": "Lateral plate somatic mesoderm → metanephros, mesonephros, pronephros",
        "rationale": "Incorrect. Lateral plate mesoderm forms body cavity/circulatory structures, and the sequence is backward."
      },
      {
        "letter": "D",
        "text": "Surface ectoderm → pronephros, allantois, metanephros",
        "rationale": "Incorrect. Surface ectoderm only contributes to the distal end of the male urethra, not the nephrogenic cord."
      }
    ],
    "clinicalPearl": "The kidneys arise from intermediate mesoderm (nephrogenic cord) in three overlapping craniocaudal waves: pronephros → mesonephros → metanephros."
  },
  {
    "id": "urs_ana_l4_5_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which pairing of embryonic origin and adult structures i — Ureteric bud (collecting portion): ureter,",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During the 5th week of gestation, an outgrowth from the caudal mesonephric duct penetrates a mass of caudal nephrogenic cord tissue to initiate development of the permanent kidney (metanephros). An embryology exam asks which adult renal structures derive from the ureteric bud versus the metanephric mesenchyme.",
    "question": "Which pairing of embryonic origin and adult structures is MOST accurate?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Ureteric bud: glomerulus and renal artery only; Metanephric mesenchyme: urinary bladder and urethra",
        "rationale": "Incorrect. The urinary bladder and urethra derive from the urogenital sinus, not metanephric mesenchyme."
      },
      {
        "letter": "B",
        "text": "Ureteric bud: PCT and DCT only; Metanephric mesenchyme: major calyces and renal pelvis",
        "rationale": "Incorrect. PCT and DCT come from metanephric mesenchyme, while calyces and pelvis come from the ureteric bud."
      },
      {
        "letter": "C",
        "text": "Ureteric bud (collecting portion): ureter, renal pelvis, major and minor calyces, collecting ducts; Metanephric mesenchyme (excretory portion): Bowman's capsule, PCT, Loop of Henle, DCT",
        "rationale": "Correct. The ureteric bud (metanephric diverticulum) forms the collecting portion (ureter, renal pelvis, major & minor calyces, collecting ducts), whereas the metanephric mesenchyme/blastema forms the excretory portion / nephron (Bowman's capsule, PCT, Loop of Henle, DCT)."
      },
      {
        "letter": "D",
        "text": "Ureteric bud: Bowman's capsule, PCT, Loop of Henle, DCT; Metanephric mesenchyme: ureter, renal pelvis, calyces, collecting ducts",
        "rationale": "Incorrect. Completely swaps the collecting and excretory derivatives."
      }
    ],
    "clinicalPearl": "Ureteric bud = collecting system (ureter, pelvis, calyces, collecting ducts); Metanephric mesenchyme = nephron/excretory system (Bowman's capsule, PCT, LoH, DCT)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "What is this bidirectional developmental mechanism calle — Reciprocal induction; the outer cortex is",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In an experimental mouse model, researchers selectively delete signaling factors secreted by the metanephric mesenchyme, halting dichotomous branching of the ureteric bud; conversely, removing the tips of the collecting tubules prevents mesenchymal cell clusters from forming comma- and S-shaped metanephric tubules.",
    "question": "What is this bidirectional developmental mechanism called, and which region of the definitive kidney is formed LAST?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Linear craniocaudal stacking; the hilum is the last part formed",
        "rationale": "Incorrect. Linear craniocaudal stacking applies to pronephros and mesonephros, whereas metanephros is arranged radially/concentrically."
      },
      {
        "letter": "B",
        "text": "Apoptosis; the renal pelvis is the last part formed",
        "rationale": "Incorrect. Apoptosis is programmed cell death, not inductive tissue crosstalk."
      },
      {
        "letter": "C",
        "text": "Denervation hypersensitivity; the inner medulla is the last part formed",
        "rationale": "Incorrect. Unrelated physiological concept."
      },
      {
        "letter": "D",
        "text": "Reciprocal induction; the outer cortex is the last part formed (radial/concentric development)",
        "rationale": "Correct. Reciprocal induction describes how metanephric mesenchyme induces ureteric bud branching while collecting tubule tips induce metanephric blastema → metanephric vesicles → S-shaped tubules; because metanephric development is patterned radially/concentrically, the outer cortex is the last part formed."
      }
    ],
    "clinicalPearl": "Metanephric development depends on reciprocal induction between the ureteric bud and metanephric mesenchyme, progressing radially so the outer cortex forms last."
  },
  {
    "id": "urs_ana_l4_5_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which statement MOST accurately describes fetal renal fu — Fetal kidneys begin producing urine at 10–",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A neonatologist counsels parents of a preterm infant born at 32 weeks' gestation regarding immature renal homeostasis, and contrasts this with a full-term newborn whose kidneys appear lobulated on ultrasound.",
    "question": "Which statement MOST accurately describes fetal renal function and postnatal kidney maturation?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Fetal kidneys begin producing urine at 10–18 weeks (water and electrolytes only, no waste excretion), are immature before 36 weeks, appear lobulated at birth, and form NO new nephrons after birth (only PCT lengthening)",
        "rationale": "Correct. By 10–18 weeks, fetal kidneys produce dilute urine (water and electrolytes only) into the amniotic cavity (swallowed and recycled), do NOT excrete waste products, remain immature < 36 weeks (incompletely differentiated cortical nephrons), appear lobulated at birth, and after birth show no increase in nephron number—only lengthening of the PCT."
      },
      {
        "letter": "B",
        "text": "Fetal kidneys excrete all fetal nitrogenous waste from week 10 onward, and new nephrons continue forming until age 5",
        "rationale": "Incorrect. Fetal kidneys do NOT excrete metabolic waste products during fetal life, and no new nephrons form after birth."
      },
      {
        "letter": "C",
        "text": "Fetal kidneys remain completely non-functional until the first breath at birth",
        "rationale": "Incorrect. Urine production starts around 10 weeks and is essential for maintaining amniotic fluid volume."
      },
      {
        "letter": "D",
        "text": "Postnatal kidney growth occurs exclusively by doubling the number of collecting ducts",
        "rationale": "Incorrect. Postnatal maturation involves lengthening of existing PCTs and smoothing of lobulations, not doubling collecting ducts."
      }
    ],
    "clinicalPearl": "Fetal kidneys start making water/electrolyte urine by week 10 (sustaining amniotic fluid, NOT excreting waste), are immature < 36 weeks, and form zero new nephrons after birth (only PCT lengthening)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which embryological process during the 6th to 9th week M — Failure of lower embryonic aortic branches",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old man undergoes CT angiography as a potential kidney donor and is found to have an inferior polar accessory renal artery arising directly from the abdominal aorta and crossing anterior to the ureteropelvic junction (UPJ), causing mild hydronephrosis.",
    "question": "Which embryological process during the 6th to 9th week MOST directly explains the origin of accessory renal vessels?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Incomplete septation of the cloaca by the urorectal septum",
        "rationale": "Incorrect. Cloacal septation affects the bladder/rectum, not renal vessels."
      },
      {
        "letter": "B",
        "text": "Failure of lower embryonic aortic branches to degenerate as the kidney ascends from the pelvis to T12–L3 and rotates medially ~90°",
        "rationale": "Correct. As the kidney ascends from the pelvis to T12–L3 (attaining adult position at week 9 with ~90° medial rotation), it receives successively higher branches from the abdominal aorta while lower vessels degenerate; persistence of lower embryonic vessels creates aberrant/accessory renal arteries or veins, which can cross the UPJ as a secondary constrictive factor causing hydronephrosis."
      },
      {
        "letter": "C",
        "text": "Failure of the allantois to obliterate into the median umbilical ligament",
        "rationale": "Incorrect. Allantois persistence causes urachal anomalies, not accessory renal arteries."
      },
      {
        "letter": "D",
        "text": "Persistence of the pronephric duct in the thoracic cavity",
        "rationale": "Incorrect. The pronephric duct becomes the mesonephric duct, not renal arteries."
      }
    ],
    "clinicalPearl": "Accessory/aberrant renal arteries represent persistent lower embryonic aortic branches that failed to regress during renal ascent—and can compress the UPJ to cause hydronephrosis."
  },
  {
    "id": "urs_ana_l4_5_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "What is this partition called, what adult structure does — Urorectal septum; tip forms perineal body;",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During the 7th week of embryonic development, a coronal partition of mesoderm and endoderm grows downward toward the cloacal membrane, dividing the expanded terminal hindgut (cloaca) into an anterior urogenital sinus and a posterior anorectal canal before the cloacal membrane ruptures in the 8th week.",
    "question": "What is this partition called, what adult structure does its tip form, and what are the germ-layer origins of the urinary bladder epithelium and smooth muscle?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Nephrogenic cord; tip forms median umbilical ligament; epithelium = endoderm, smooth muscle = ectoderm",
        "rationale": "Incorrect. Nephrogenic cord forms kidneys, not the cloacal partition."
      },
      {
        "letter": "B",
        "text": "Urogenital ridge; tip forms urachus; epithelium = mesoderm, smooth muscle = endoderm",
        "rationale": "Incorrect. The urogenital ridge forms kidneys/gonads, and germ-layer assignments are reversed."
      },
      {
        "letter": "C",
        "text": "Urorectal septum; tip forms perineal body; bladder epithelium = endoderm (trigone = mesoderm), smooth muscle/connective tissue = splanchnic mesoderm",
        "rationale": "Correct. The urorectal septum divides the cloaca in week 7 (tip forms the perineal body; membrane ruptures week 8); the bladder is lined by endoderm (except the trigone from mesoderm) and its connective tissue/smooth muscle derives from splanchnic mesoderm."
      },
      {
        "letter": "D",
        "text": "Mesonephric duct; tip forms prostate; epithelium = ectoderm, smooth muscle = somatic mesoderm",
        "rationale": "Incorrect. Mesonephric ducts do not divide the cloaca, and bladder epithelium is endoderm."
      }
    ],
    "clinicalPearl": "The urorectal septum divides the cloaca at week 7 (tip = perineal body), yielding a bladder lined by endoderm (with a mesodermal trigone) and splanchnic mesoderm smooth muscle."
  },
  {
    "id": "urs_ana_l4_5_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which directional migration of the ureteric openings ver — Ureteric openings migrate cranio-laterally",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "As the posterior wall of the urogenital sinus expands rapidly to form the urinary bladder, the lowest portions of both the ureters and the mesonephric ducts are absorbed into the posterior bladder wall, creating the triangular trigone.",
    "question": "Which directional migration of the ureteric openings versus the mesonephric duct openings BEST describes this remodeling?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Ureteric openings migrate caudo-medially into the prostatic urethra, while mesonephric ducts migrate cranio-laterally to the bladder apex",
        "rationale": "Incorrect. Reverses the migration paths of ureters and mesonephric ducts."
      },
      {
        "letter": "B",
        "text": "Both ureteric and mesonephric duct openings fuse permanently at the umbilicus",
        "rationale": "Incorrect. The urachus (allantois), not the ureters, connects to the umbilicus."
      },
      {
        "letter": "C",
        "text": "Neither duct is absorbed into the bladder wall; both open exclusively into the rectum",
        "rationale": "Incorrect. Both enter the urogenital sinus, not the rectum."
      },
      {
        "letter": "D",
        "text": "Ureteric openings migrate cranio-laterally (due to kidney ascent), while mesonephric duct openings migrate caudo-medially to enter the prostatic urethra as ejaculatory ducts",
        "rationale": "Correct. Slide 35 illustrates that as the posterior urogenital sinus grows, kidney ascent pulls the ureteric openings cranio-laterally, whereas the mesonephric duct openings migrate caudo-medially to open into the prostatic urethra as the ejaculatory ducts (leaving the absorbed mesonephric tissue in between as the trigone)."
      }
    ],
    "clinicalPearl": "During trigone incorporation, ureters migrate cranio-laterally (up with ascending kidneys) while mesonephric ducts migrate caudo-medially (down to become ejaculatory ducts in the prostatic urethra)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which diagnosis and mechanism for the facial/limb deform — Bilateral renal agenesis (Potter syndrome)",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A newborn infant delivered after pregnancy complicated by severe oligohydramnios (amniotic fluid volume < 400 mL) exhibits complete anuria, severe respiratory distress due to bilateral pulmonary hypoplasia, clubbed/deformed limbs, wrinkled skin, and distinctive facies with widely separated eyes and a broad nasal bridge. Ultrasound confirms complete absence of both kidneys.",
    "question": "Which diagnosis and mechanism for the facial/limb deformities are MOST accurate?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Bilateral renal agenesis (Potter syndrome); lack of fetal urine causes oligohydramnios (< 400 mL), leaving the fetus uncushioned against uterine wall pressure",
        "rationale": "Correct. Bilateral renal agenesis (1/10,000 births) causes Potter syndrome: absent fetal urine → oligohydramnios (< 400 mL) → fetus is not cushioned from the uterine wall, so uterine wall pressure causes unusual facial appearance (broad nasal bridge, widely separated eyes), deformed limbs, wrinkled skin, and hypoplastic lungs (often with absent/abnormal uterus/vagina or vas deferens/seminal vesicles)."
      },
      {
        "letter": "B",
        "text": "Horseshoe kidney; compression of the face by the inferior mesenteric artery",
        "rationale": "Incorrect. Horseshoe kidney is usually functional and does not cause Potter syndrome."
      },
      {
        "letter": "C",
        "text": "Bladder exstrophy; failure of lateral body wall closure",
        "rationale": "Incorrect. Bladder exstrophy is a ventral body wall defect, not bilateral renal agenesis."
      },
      {
        "letter": "D",
        "text": "Autosomal dominant polycystic kidney disease; increased fetal urine output stretching the uterus",
        "rationale": "Incorrect. ADPKD does not cause anuria or oligohydramnios-induced Potter facies."
      }
    ],
    "clinicalPearl": "Bilateral renal agenesis → anuria → oligohydramnios (< 400 mL) → Potter syndrome (pulmonary hypoplasia + uterine-compression facies and limb deformities)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which inheritance pattern, incidence, and tubular cyst o — Autosomal recessive polycystic kidney dise",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 3-week-old neonate presents with bilateral huge, spongy abdominal masses and rapidly worsening renal failure in infancy. Renal histology reveals countless dilated cysts arising predominantly from the collecting ducts, attributed to failure to establish luminal continuity between developing nephrons and collecting tubules so filtrate accumulates without an outlet.",
    "question": "Which inheritance pattern, incidence, and tubular cyst origin BEST distinguish this infant's condition from the more common autosomal dominant form?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Sporadic non-inherited variant (1/600 births); incomplete fusion of fetal lobules",
        "rationale": "Incorrect. Incomplete fusion of developing renal lobules describes persistent fetal lobulation (a normal variant), not polycystic kidney disease."
      },
      {
        "letter": "B",
        "text": "Autosomal recessive polycystic kidney disease (1/5,000 births); cysts from collecting ducts causing infantile renal failure (vs. ADPKD: 1/500–1,000 births, cysts from all nephron segments)",
        "rationale": "Correct. Autosomal recessive PKD (1/5,000 births) produces huge spongy kidneys with cysts arising from collecting ducts and causes renal failure in infancy; by contrast, autosomal dominant PKD is more common (1/500–1,000 births), has cysts from all segments of the nephron, and usually does not cause infantile renal failure."
      },
      {
        "letter": "C",
        "text": "Autosomal dominant (1/5,000 births); cysts from proximal tubules only",
        "rationale": "Incorrect. Incidence 1/5,000 and infantile renal failure belong to autosomal recessive PKD, not autosomal dominant."
      },
      {
        "letter": "D",
        "text": "X-linked recessive (1/10,000 births); cysts from Bowman's space only",
        "rationale": "Incorrect. Congenital PKD is inherited as autosomal recessive or autosomal dominant, not X-linked."
      }
    ],
    "clinicalPearl": "ARPKD (1/5,000) = huge spongy kidneys, collecting duct cysts, renal failure in infancy; ADPKD (1/500–1,000) = cysts from all nephron segments."
  },
  {
    "id": "urs_ana_l4_5_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which tumor, gene locus, and syndrome are MOST accuratel — Nephroblastoma (Wilms tumor) — WT1 gene on",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 3-year-old child presents with a large painless abdominal mass, complete absence of the iris (aniridia), gonadoblastoma, and intellectual disability (mental retardation). Genetic testing reveals a deletion involving a tumor suppressor gene on the short arm of chromosome 11.",
    "question": "Which tumor, gene locus, and syndrome are MOST accurately identified?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Renal cell carcinoma — VHL gene on 3p25 — Potter syndrome",
        "rationale": "Incorrect. Potter syndrome is bilateral renal agenesis, not Wilms tumor."
      },
      {
        "letter": "B",
        "text": "Nephroblastoma (Wilms tumor) — WT1 gene on 11p13 — Denys-Drash syndrome",
        "rationale": "Incorrect. Denys-Drash syndrome also involves WT1 / Wilms tumor, but its triad is renal failure, ambiguous genitalia, and Wilms tumor (not aniridia/gonadoblastoma/mental retardation)."
      },
      {
        "letter": "C",
        "text": "Nephroblastoma (Wilms tumor) — WT1 gene on 11p13 — WAGR syndrome",
        "rationale": "Correct. Nephroblastoma (Wilms tumor) (< 5 years old) is caused by mutations in the WT1 gene on 11p13; WAGR syndrome comprises Wilms tumor, Aniridia (absence of iris), Gonadoblastomas, and mental Retardation."
      },
      {
        "letter": "D",
        "text": "Transitional cell carcinoma — AMN gene — Donnai-Barrow syndrome",
        "rationale": "Incorrect. Unrelated tumor and syndrome."
      }
    ],
    "clinicalPearl": "Wilms tumor (< 5 yrs, WT1 on 11p13) links to WAGR (Wilms, Aniridia, Gonadoblastoma, mental Retardation) and Denys-Drash (renal failure, ambiguous genitalia, Wilms tumor)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which embryological anomaly occurred, and which exact bl — Horseshoe kidney (1/600 live births; fusio",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 10-year-old boy with recurrent urinary tract infections undergoes abdominal CT scanning, which reveals a single U-shaped renal mass lying anteriorly in the hypogastrium at vertebral levels L3–L5 with angulated ureters.",
    "question": "Which embryological anomaly occurred, and which exact blood vessel arrested the upward ascent of this fused kidney?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Pelvic cake kidney; arrested by the internal iliac artery",
        "rationale": "Incorrect. Pelvic cake/lump kidney is an abnormal fusion remaining in the pelvis without the classic U-shaped L3–L5 IMA arrest."
      },
      {
        "letter": "B",
        "text": "Malrotation of the kidney; arrested by the coeliac trunk",
        "rationale": "Incorrect. The coeliac trunk is far superior to L3–L5."
      },
      {
        "letter": "C",
        "text": "Crossed renal ectopia; arrested by the superior mesenteric artery",
        "rationale": "Incorrect. The superior mesenteric artery compresses the left renal vein (nutcracker syndrome), not a horseshoe kidney."
      },
      {
        "letter": "D",
        "text": "Horseshoe kidney (1/600 live births; fusion of lower poles); further ascent prevented by the inferior mesenteric artery",
        "rationale": "Correct. Horseshoe kidney (1/600 live births) occurs when the lower poles fuse in the pelvis forming a U-shaped kidney that lies in the hypogastrium (L3–L5) because further ascent is blocked by the inferior mesenteric artery (IMA); angulated ureters cause urinary obstruction and recurrent infection."
      }
    ],
    "clinicalPearl": "Horseshoe kidney (1/600) = fused lower poles arrested at L3–L5 by the inferior mesenteric artery (IMA), causing angulated ureters and recurrent UTIs."
  },
  {
    "id": "urs_ana_l4_5_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "What is the PRIMARY clinical concern of a pelvic (ectopi — Risk of direct injury to the pelvic kidney",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 27-year-old pregnant woman undergoes a routine prenatal ultrasound that incidentally discovers her right kidney located entirely within the true pelvis, receiving arterial blood directly from the common iliac artery near the aortic bifurcation. Her obstetrician notes this carefully in her delivery plan.",
    "question": "What is the PRIMARY clinical concern of a pelvic (ectopic) kidney during childbirth in a female patient?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Risk of direct injury to the pelvic kidney or obstruction of labor during childbirth",
        "rationale": "Correct. A pelvic/ectopic kidney fails to ascend, receives blood from the common iliac artery / aortic bifurcation, and in females could be injured or cause obstruction during childbirth."
      },
      {
        "letter": "B",
        "text": "Immediate progression to Wilms tumor during labor",
        "rationale": "Incorrect. Pelvic kidney is a positional anomaly, not a premalignant lesion for Wilms tumor."
      },
      {
        "letter": "C",
        "text": "Spontaneous rupture of the urachus at the umbilicus",
        "rationale": "Incorrect. Urachal anomalies relate to the allantois, not a pelvic kidney."
      },
      {
        "letter": "D",
        "text": "Severe pulmonary hypoplasia in the mother",
        "rationale": "Incorrect. Pulmonary hypoplasia occurs in fetuses with Potter syndrome (bilateral agenesis), not mothers with a pelvic kidney."
      }
    ],
    "clinicalPearl": "A pelvic (ectopic) kidney retains its lower blood supply (common iliac artery / aortic bifurcation) and risks injury or labor obstruction during childbirth."
  },
  {
    "id": "urs_ana_l4_5_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which embryological error BEST explains an ectopic urete — Presence of two ureteric buds—one normal a",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 6-year-old girl has normal periodic daytime voiding yet experiences continuous, unexplained dribbling of urine between voids. Cystoscopy and MR urography show two ureters draining the left kidney: one enters the urinary bladder trigone normally, while the second opens ectopically into the vaginal vestibule.",
    "question": "Which embryological error BEST explains an ectopic ureter opening into the urethra, vagina, or vestibule?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Persistence of the entire lumen of the allantois from bladder apex to umbilicus",
        "rationale": "Incorrect. Describes a urachal fistula (umbilical urine discharge)."
      },
      {
        "letter": "B",
        "text": "Presence of two ureteric buds—one normal and one carried downward with the mesonephric duct to open into the lower bladder, urethra, vagina, or vestibule",
        "rationale": "Correct. An ectopic ureter arises from the presence of 2 ureteric buds (1 normal + 1 that moves downward with the mesonephric duct), causing abnormal opening into the lower bladder, urethra, vagina, or vestibule (classic continuous dribbling with normal voiding). (Contrast with early partial/complete splitting of a single ureteric bud → bifid ureter/pelvis or supernumerary kidney.)"
      },
      {
        "letter": "C",
        "text": "Failure of the lateral body wall folds to fuse in the pelvic midline",
        "rationale": "Incorrect. Describes exstrophy of the bladder."
      },
      {
        "letter": "D",
        "text": "Passage of the right ureter posterior to the inferior vena cava (retrocaval ureter)",
        "rationale": "Incorrect. Describes a retrocaval ureter (pre-ureteral vena cava)."
      }
    ],
    "clinicalPearl": "Ectopic ureter = 2 ureteric buds (one dragged down with the mesonephric duct to open into urethra, vagina, or vestibule); early splitting of one bud = bifid ureter (partial) or supernumerary kidney (complete)."
  },
  {
    "id": "urs_ana_l4_5_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which urachal anomaly BEST explains urinary discharge at — Urachal fistula (entire lumen of the allan",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 2-week-old male infant is brought to clinic by his parents because clear, urine-smelling fluid continuously leaks from his umbilicus whenever he cries or strains. Embryologically, the upper urogenital sinus (urinary bladder) is continuous with the allantois, which normally degenerates into the fibrous urachus (median umbilical ligament).",
    "question": "Which urachal anomaly BEST explains urinary discharge at the umbilicus?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Urachal sinus (persistent lumen of the upper allantois only)",
        "rationale": "Incorrect. A urachal sinus has a persistent upper allantoic lumen opening at the umbilicus without communicating with the bladder lumen."
      },
      {
        "letter": "B",
        "text": "Persistent fetal lobulation",
        "rationale": "Incorrect. Persistent fetal lobulation is a benign normal variant of the kidney surface."
      },
      {
        "letter": "C",
        "text": "Urachal fistula (entire lumen of the allantois persists, connecting bladder to umbilicus)",
        "rationale": "Correct. A urachal fistula occurs when the entire lumen of the allantois persists, creating an open channel between the bladder and umbilicus resulting in urinary discharge at the umbilicus."
      },
      {
        "letter": "D",
        "text": "Urachal cyst (local persistent dilatation only)",
        "rationale": "Incorrect. A urachal cyst is a closed local dilatation along the obliterated urachus and does not discharge urine continuously from the umbilicus."
      }
    ],
    "clinicalPearl": "Allantois/urachus anomalies: Fistula = entire lumen open (urine leaks at umbilicus); Sinus = upper lumen open; Cyst = isolated local dilatation."
  },
  {
    "id": "urs_ana_l4_5_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Which congenital malformation, embryological defect, and — Exstrophy of the bladder; failure of later",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A male newborn (incidence ~2/10,000 live births) presents at delivery with a midline lower abdominal wall defect revealing bright red, exposed posterior urinary bladder mucosa continuously weeping urine, accompanied by an abnormal urethral opening on the dorsum of the penis.",
    "question": "Which congenital malformation, embryological defect, and associated penile anomaly BEST describe this presentation?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Retrocaval ureter; persistence of posterior cardinal vein; associated with hydronephrosis",
        "rationale": "Incorrect. Retrocaval ureter is an internal retroperitoneal anomaly, not a ventral body wall defect."
      },
      {
        "letter": "B",
        "text": "Hypospadias; incomplete fusion of urethral folds; associated with opening on the inferior aspect of the penis",
        "rationale": "Incorrect. Hypospadias opens on the inferior (ventral) aspect of the penis and is not the classic bladder exstrophy defect."
      },
      {
        "letter": "C",
        "text": "Potter syndrome; bilateral ureteric bud agenesis; associated with pulmonary hypoplasia",
        "rationale": "Incorrect. Potter syndrome is bilateral renal agenesis, not exposed bladder mucosa."
      },
      {
        "letter": "D",
        "text": "Exstrophy of the bladder; failure of lateral body wall folds to close in the midline in the pelvic region; strongly associated with epispadias (dorsal urethral opening)",
        "rationale": "Correct. Exstrophy of the bladder (2/10,000 live births) results from failure of the lateral body wall folds to close in the midline in the pelvic region, producing a ventral body wall defect with exposed bladder mucosa and strong association with epispadias (abnormal urethral opening on the dorsum of the penis)."
      }
    ],
    "clinicalPearl": "Bladder exstrophy (2/10,000) = failed midline closure of pelvic lateral body wall folds → exposed bladder mucosa + epispadias (dorsal urethral opening; contrast with hypospadias on the inferior penile aspect). ---"
  },
  {
    "id": "urs_ana_l4_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Development of the Metanephros and Positional Changes of the Kidney",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast the adult derivatives of the ureteric bud (collecting portion) versus the metanephric mesenchyme (excretory portion), and explain the principle of reciprocal induction between them. (3 M)\n(b) Explain the ascent (naming three driving factors) and rotation of the permanent kidney to its adult position, and explain how accessory/aberrant renal arteries arise. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Metanephric Derivatives & Reciprocal Induction (3 M):\nUreteric bud / collecting portion (1 M): Forms the ureter, renal pelvis, major and minor calyces, and collecting ducts/tubules (0.25 M each = 1 M).\nMetanephric mesenchyme / excretory portion (1 M): Forms the nephron: Bowman's capsule, proximal convoluted tubule (PCT), Loop of Henle, and distal convoluted tubule (DCT) (0.25 M each = 1 M).\nReciprocal induction (1 M): Branching of the ureteric bud is induced by metanephric mesenchyme (0.5 M), while differentiation of nephrons (metanephric vesicles → S-shaped tubules) is induced by the ends of the collecting tubules (0.5 M).\nPart (b) — Ascent, Rotation & Accessory Renal Arteries (3 M):\nAscent & three driving factors (1.5 M): Kidney originates in the pelvic region and ascends to T12–L3 (adult position attained at 9th week) driven by: (1) diminishment of body curvature (0.5 M), (2) growth of lumbar and sacral regions (0.5 M), and (3) lengthening of the ureteric outgrowth (0.5 M).\nRotation (0.5 M): Kidneys initially face anteriorly and rotate medially by ~90° (0.5 M).\nAccessory/aberrant renal arteries (1 M): During ascent, kidneys receive successively higher aortic branches while lower vessels normally degenerate (0.5 M); failure of lower embryonic vessels to degenerate/regress results in accessory renal arteries (which may cross the UPJ causing hydronephrosis) (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l4_5_seq_1_r1",
        "label": "Part (a) — Metanephric Derivatives & Reciprocal Induction :",
        "marks": 3,
        "keywords": [
          "part",
          "metanephric",
          "derivatives",
          "reciprocal",
          "induction"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r2",
        "label": "Ureteric bud / collecting portion : Forms the ureter, renal pelvis, major and minor calyces, and collecting ducts/tubules",
        "marks": 1,
        "keywords": [
          "ureteric",
          "collecting",
          "portion",
          "forms",
          "ureter",
          "renal"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r3",
        "label": "Metanephric mesenchyme / excretory portion : Forms the nephron: Bowman's capsule, proximal convoluted tubule (PCT), Loop of Henle, and dista",
        "marks": 1,
        "keywords": [
          "metanephric",
          "mesenchyme",
          "excretory",
          "portion",
          "forms",
          "nephron"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r4",
        "label": "Reciprocal induction : Branching of the ureteric bud is induced by metanephric mesenchyme , while differentiation of nephrons (metanephric v",
        "marks": 1,
        "keywords": [
          "reciprocal",
          "induction",
          "branching",
          "ureteric",
          "induced",
          "metanephric"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r5",
        "label": "Part (b) — Ascent, Rotation & Accessory Renal Arteries :",
        "marks": 3,
        "keywords": [
          "part",
          "ascent",
          "rotation",
          "accessory",
          "renal",
          "arteries"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r6",
        "label": "Ascent & three driving factors : Kidney originates in the pelvic region and ascends to T12–L3 (adult position attained at 9th week) driven b",
        "marks": 1.5,
        "keywords": [
          "ascent",
          "three",
          "driving",
          "factors",
          "kidney",
          "originates"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r7",
        "label": "Rotation : Kidneys initially face anteriorly and rotate medially by ~90°",
        "marks": 0.5,
        "keywords": [
          "rotation",
          "kidneys",
          "initially",
          "face",
          "anteriorly",
          "rotate"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_1_r8",
        "label": "Accessory/aberrant renal arteries : During ascent, kidneys receive successively higher aortic branches while lower vessels normally degenera",
        "marks": 1,
        "keywords": [
          "accessory",
          "aberrant",
          "renal",
          "arteries",
          "during",
          "ascent"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Development of the Cloaca, Urinary Bladder, Trigone, and Urethra",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe how the urorectal septum partitions the cloaca (including timing and the fate of its tip) and state the germ-layer origins of the urinary bladder epithelium, trigone, and smooth muscle. (3 M)\n(b) Explain the directional migration of the ureteric and mesonephric duct openings during bladder growth, and state the urogenital sinus origins of the male and female urethra. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Cloacal Partitioning & Bladder Germ Layers (3 M):\nUrorectal septum partitioning (1.5 M): By the 7th week, the urorectal septum divides the cloaca into the anterior urogenital sinus and posterior rectum / upper anal canal (0.5 M); its tip forms the perineal body (0.5 M), and the cloacal membrane ruptures in the 8th week (0.5 M).\nBladder germ layers (1.5 M; 0.5 M each): Epithelial lining = endoderm (0.5 M); Trigone = mesoderm (absorbed caudal mesonephric ducts) (0.5 M); Connective tissue & smooth muscle = splanchnic mesoderm (0.5 M).\nPart (b) — Duct Migration & Urethral Origins (3 M):\nDuct migration (1.5 M): Rapid growth of the posterior urogenital sinus absorbs the lowest ureter and mesonephric duct into the bladder wall (0.5 M); kidney ascent pulls ureteric openings cranio-laterally (0.5 M), whereas mesonephric duct openings migrate caudo-medially into the prostatic urethra as the ejaculatory ducts (0.5 M).\nUrethral origins (1.5 M): Pelvic part of urogenital sinus forms the prostatic and membranous urethra in males and the entire urethra in females (0.75 M); epithelium is endoderm of urogenital sinus except the distal end of the male urethra, which derives from surface ectoderm (0.75 M).",
    "rubric": [
      {
        "id": "urs_ana_l4_5_seq_2_r1",
        "label": "Part (a) — Cloacal Partitioning & Bladder Germ Layers :",
        "marks": 3,
        "keywords": [
          "part",
          "cloacal",
          "partitioning",
          "bladder",
          "germ",
          "layers"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_2_r2",
        "label": "Urorectal septum partitioning : By the 7th week, the urorectal septum divides the cloaca into the anterior urogenital sinus and posterior re",
        "marks": 1.5,
        "keywords": [
          "urorectal",
          "septum",
          "partitioning",
          "week",
          "divides",
          "cloaca"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_2_r3",
        "label": "Bladder germ layers : Epithelial lining = endoderm ; Trigone = mesoderm (absorbed caudal mesonephric ducts) ; Connective tissue & smooth mus",
        "marks": 1.5,
        "keywords": [
          "bladder",
          "germ",
          "layers",
          "epithelial",
          "lining",
          "endoderm"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_2_r4",
        "label": "Part (b) — Duct Migration & Urethral Origins :",
        "marks": 3,
        "keywords": [
          "part",
          "duct",
          "migration",
          "urethral",
          "origins"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_2_r5",
        "label": "Duct migration : Rapid growth of the posterior urogenital sinus absorbs the lowest ureter and mesonephric duct into the bladder wall ; kidne",
        "marks": 1.5,
        "keywords": [
          "duct",
          "migration",
          "rapid",
          "growth",
          "posterior",
          "urogenital"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_2_r6",
        "label": "Urethral origins : Pelvic part of urogenital sinus forms the prostatic and membranous urethra in males and the entire urethra in females ; e",
        "marks": 1.5,
        "keywords": [
          "urethral",
          "origins",
          "pelvic",
          "part",
          "urogenital",
          "sinus"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "(PBQ): Bilateral Renal Agenesis (Potter Syndrome) and Wilms Tumor Syndromes",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A newborn delivered after severe oligohydramnios (< 400 mL) presents with anuria, bilateral pulmonary hypoplasia, limb deformities, wrinkled skin, and widely separated eyes with a broad nasal bridge.\n(a) Identify this syndrome, state the embryological mechanism causing renal agenesis, and explain how oligohydramnios produces the infant's abnormal facial appearance. (3 M)\n(b) State the genetic locus mutated in nephroblastoma (Wilms tumor) and list the clinical features of WAGR syndrome and Denys-Drash syndrome. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Potter Syndrome & Renal Agenesis (3 M):\nSyndrome & incidence (1 M): Potter syndrome due to bilateral renal agenesis (1/10,000 births) (1 M).\nEmbryological defect (1 M): Ureteric bud fails to develop or regresses after developing, resulting in no interaction between the ureteric bud and metanephric mesoderm (1 M).\nMechanism of facial deformities (1 M): Absent fetal urine causes oligohydramnios (< 400 mL), leaving the fetus uncushioned against the uterine wall (0.5 M); direct pressure of the uterine wall compresses the face, producing widely separated eyes and a broad nasal bridge (0.5 M).\nPart (b) — Wilms Tumor Genetics & Associated Syndromes (3 M):\nGenetic mutation (1 M): Mutations in the WT1 gene on chromosome 11p13 (typically occurring in children < 5 years old) (1 M).\nWAGR syndrome (1 M; 0.25 M each): Wilms tumor, Aniridia (absence of iris), Gonadoblastomas, and mental Retardation (1 M).\nDenys-Drash syndrome (1 M): Renal failure, ambiguous genitalia, and Wilms tumor (1 M).",
    "rubric": [
      {
        "id": "urs_ana_l4_5_seq_3_r1",
        "label": "Part (a) — Potter Syndrome & Renal Agenesis :",
        "marks": 3,
        "keywords": [
          "part",
          "potter",
          "syndrome",
          "renal",
          "agenesis"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r2",
        "label": "Syndrome & incidence : Potter syndrome due to bilateral renal agenesis (1/10,000 births)",
        "marks": 1,
        "keywords": [
          "syndrome",
          "incidence",
          "potter",
          "bilateral",
          "renal",
          "agenesis"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r3",
        "label": "Embryological defect : Ureteric bud fails to develop or regresses after developing, resulting in no interaction between the ureteric bud and",
        "marks": 1,
        "keywords": [
          "embryological",
          "defect",
          "ureteric",
          "fails",
          "develop",
          "regresses"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r4",
        "label": "Mechanism of facial deformities : Absent fetal urine causes oligohydramnios (< 400 mL), leaving the fetus uncushioned against the uterine wa",
        "marks": 1,
        "keywords": [
          "mechanism",
          "facial",
          "deformities",
          "absent",
          "fetal",
          "urine"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r5",
        "label": "Part (b) — Wilms Tumor Genetics & Associated Syndromes :",
        "marks": 3,
        "keywords": [
          "part",
          "wilms",
          "tumor",
          "genetics",
          "associated",
          "syndromes"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r6",
        "label": "Genetic mutation : Mutations in the WT1 gene on chromosome 11p13 (typically occurring in children < 5 years old)",
        "marks": 1,
        "keywords": [
          "genetic",
          "mutation",
          "mutations",
          "gene",
          "chromosome",
          "11p13"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r7",
        "label": "WAGR syndrome : Wilms tumor, Aniridia (absence of iris), Gonadoblastomas, and mental Retardation",
        "marks": 1,
        "keywords": [
          "wagr",
          "syndrome",
          "wilms",
          "tumor",
          "aniridia",
          "gonadoblastomas"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_3_r8",
        "label": "Denys-Drash syndrome : Renal failure, ambiguous genitalia, and Wilms tumor",
        "marks": 1,
        "keywords": [
          "denys-drash",
          "syndrome",
          "renal",
          "failure",
          "ambiguous",
          "genitalia"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "(PBQ): Positional and Ureteric Congenital Malformations",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 12-year-old boy with recurrent urinary tract infections undergoes CT imaging revealing a U-shaped kidney lying in the hypogastrium at vertebral levels L3–L5 with angulated ureters.\n(a) Identify this congenital anomaly, explain its embryological mechanism (naming the exact vessel arresting ascent), and explain why it causes recurrent urinary tract infections. (3 M)\n(b) Briefly explain the embryological basis of: (i) bifid ureter versus supernumerary kidney, (ii) ectopic ureter, and (iii) pelvic kidney (including its obstetric significance in females). (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Horseshoe Kidney (3 M):\nIdentification & incidence (1 M): Horseshoe kidney (1/600 live births) (1 M).\nEmbryological mechanism (1 M): Lower poles of the kidneys fuse in the pelvic region forming a U-shaped kidney (0.5 M); further ascent is prevented by the inferior mesenteric artery (IMA), leaving it at L3–L5 (0.5 M).\nCause of recurrent UTI (1 M): The fused lower pole causes angulated ureters, leading to urinary obstruction and recurrent urinary tract infections (1 M).\nPart (b) — Ureteric & Pelvic Kidney Anomalies (3 M; 1 M each):\n(i) Bifid ureter vs. supernumerary kidney (1 M): Early partial splitting of the ureteric bud causes a bifid ureter/pelvis (0.5 M), whereas complete splitting produces a supernumerary kidney (0.5 M).\n(ii) Ectopic ureter (1 M): Presence of two ureteric buds (one normal, one moving downward with the mesonephric duct) (0.5 M), opening abnormally into the lower bladder, urethra, vagina, or vestibule (0.5 M).\n(iii) Pelvic (ectopic) kidney (1 M): Failure of kidney ascent (retaining blood supply from common iliac artery / aortic bifurcation) (0.5 M); in females it may be injured or obstruct childbirth (0.5 M).",
    "rubric": [
      {
        "id": "urs_ana_l4_5_seq_4_r1",
        "label": "Part (a) — Horseshoe Kidney :",
        "marks": 3,
        "keywords": [
          "part",
          "horseshoe",
          "kidney"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r2",
        "label": "Identification & incidence : Horseshoe kidney (1/600 live births)",
        "marks": 1,
        "keywords": [
          "identification",
          "incidence",
          "horseshoe",
          "kidney"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r3",
        "label": "Embryological mechanism : Lower poles of the kidneys fuse in the pelvic region forming a U-shaped kidney ; further ascent is prevented by th",
        "marks": 1,
        "keywords": [
          "embryological",
          "mechanism",
          "lower",
          "poles",
          "kidneys",
          "fuse"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r4",
        "label": "Cause of recurrent UTI : The fused lower pole causes angulated ureters, leading to urinary obstruction and recurrent urinary tract infection",
        "marks": 1,
        "keywords": [
          "cause",
          "recurrent",
          "fused",
          "lower",
          "pole",
          "causes"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r5",
        "label": "Part (b) — Ureteric & Pelvic Kidney Anomalies :",
        "marks": 3,
        "keywords": [
          "part",
          "ureteric",
          "pelvic",
          "kidney",
          "anomalies"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r6",
        "label": "(i) Bifid ureter vs. supernumerary kidney : Early partial splitting of the ureteric bud causes a bifid ureter/pelvis , whereas complete spli",
        "marks": 1,
        "keywords": [
          "bifid",
          "ureter",
          "supernumerary",
          "kidney",
          "early",
          "partial"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r7",
        "label": "(ii) Ectopic ureter : Presence of two ureteric buds (one normal, one moving downward with the mesonephric duct) , opening abnormally into th",
        "marks": 1,
        "keywords": [
          "ectopic",
          "ureter",
          "presence",
          "ureteric",
          "buds",
          "opening"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_4_r8",
        "label": "(iii) Pelvic (ectopic) kidney : Failure of kidney ascent (retaining blood supply from common iliac artery / aortic bifurcation) ; in females",
        "marks": 1,
        "keywords": [
          "pelvic",
          "kidney",
          "failure",
          "ascent",
          "females",
          "injured"
        ]
      }
    ]
  },
  {
    "id": "urs_ana_l4_5_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-4-5-development-congenital-malformations-of-",
    "lectureTitle": "LEC 4 & 5: Development & Congenital Malformations of the Urinary System",
    "title": "Congenital Anomalies of the Urachus, Bladder, and Urethra",
    "sourceTag": "UiTM URS · EMB LEC 4 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Distinguish urachal fistula, urachal sinus, and urachal cyst according to persistence of the allantoic lumen and key clinical feature. (3 M)\n(b) Explain the embryological mechanism and associated penile anomaly of exstrophy of the bladder, and contrast hypospadias with epispadias. (3 M)",
    "totalMarks": 13.5,
    "modelAnswer": "Part (a) — Urachal Anomalies (3 M; 1 M each):\nUrachal fistula (1 M): Entire lumen of the allantois persists (connecting bladder to umbilicus) (0.5 M), presenting with urinary discharge at the umbilicus (0.5 M).\nUrachal sinus (1 M): Lumen of only the upper allantois persists (opening at the umbilicus without bladder communication) (1 M).\nUrachal cyst (1 M): Only a local dilatation of the allantoic lumen persists along the urachus (closed at both ends) (1 M).\nPart (b) — Bladder Exstrophy, Hypospadias & Epispadias (3 M):\nBladder exstrophy (1.5 M): Incidence 2/10,000 live births; caused by failure of the lateral body wall folds to close in the midline in the pelvic region (ventral body wall defect) (0.75 M), resulting in exposed bladder mucosa and strong association with epispadias (0.75 M).\nHypospadias vs. Epispadias (1.5 M; 0.75 M each):\nHypospadias (0.75 M): Abnormal opening of the urethra along the inferior (ventral) aspect of the penis (glanular to perineal types) (0.75 M).\nEpispadias (0.75 M): Abnormal opening of the urethra on the dorsum (superior aspect) of the penis (0.75 M).",
    "rubric": [
      {
        "id": "urs_ana_l4_5_seq_5_r1",
        "label": "Part (a) — Urachal Anomalies :",
        "marks": 3,
        "keywords": [
          "part",
          "urachal",
          "anomalies"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r2",
        "label": "Urachal fistula : Entire lumen of the allantois persists (connecting bladder to umbilicus) , presenting with urinary discharge at the umbili",
        "marks": 1,
        "keywords": [
          "urachal",
          "fistula",
          "entire",
          "lumen",
          "allantois",
          "persists"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r3",
        "label": "Urachal sinus : Lumen of only the upper allantois persists (opening at the umbilicus without bladder communication)",
        "marks": 1,
        "keywords": [
          "urachal",
          "sinus",
          "lumen",
          "upper",
          "allantois",
          "persists"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r4",
        "label": "Urachal cyst : Only a local dilatation of the allantoic lumen persists along the urachus (closed at both ends)",
        "marks": 1,
        "keywords": [
          "urachal",
          "cyst",
          "local",
          "dilatation",
          "allantoic",
          "lumen"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r5",
        "label": "Part (b) — Bladder Exstrophy, Hypospadias & Epispadias :",
        "marks": 3,
        "keywords": [
          "part",
          "bladder",
          "exstrophy",
          "hypospadias",
          "epispadias"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r6",
        "label": "Bladder exstrophy : Incidence 2/10,000 live births; caused by failure of the lateral body wall folds to close in the midline in the pelvic r",
        "marks": 1.5,
        "keywords": [
          "bladder",
          "exstrophy",
          "incidence",
          "live",
          "births",
          "caused"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r7",
        "label": "Hypospadias vs. Epispadias :",
        "marks": 1.5,
        "keywords": [
          "hypospadias",
          "epispadias"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r8",
        "label": "Hypospadias : Abnormal opening of the urethra along the inferior (ventral) aspect of the penis (glanular to perineal types)",
        "marks": 0.75,
        "keywords": [
          "hypospadias",
          "abnormal",
          "opening",
          "urethra",
          "along",
          "inferior"
        ]
      },
      {
        "id": "urs_ana_l4_5_seq_5_r9",
        "label": "Epispadias : Abnormal opening of the urethra on the dorsum (superior aspect) of the penis",
        "marks": 0.75,
        "keywords": [
          "epispadias",
          "abnormal",
          "opening",
          "urethra",
          "dorsum",
          "penis"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Glomerular Injury Mechanisms, Nephrotic vs. Nephritic Syndromes, and Complications",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding the pathogenesis and clinical syndromes of glomerular disease:",
    "statements": [
      {
        "id": "urs_pat_l1_2_mtf_1_a",
        "label": "A",
        "text": "Subepithelial immune deposits (outside the capillary) are non-inflammatory and cause podocyte complement (MAC) injury leading to nephrotic syndrome, whereas subendothelial and mesangial deposits contact capillary blood flow, triggering severe leukocyte inflammation and nephritic syndrome.",
        "isTrue": true,
        "rationale": "Location dictates pathology: Zone 1 (subepithelial) pushes chemoattractants away from the lumen (non-inflammatory, proteinuria/nephrotic); Zone 2 (subendothelial/mesangial) contacts blood directly (leukocyte influx, haematuria/nephritic). (Trap-word check: subepithelial vs. subendothelial — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_1_b",
        "label": "B",
        "text": "The diagnostic triad of nephrotic syndrome comprises massive proteinuria (> 3.5 g/day), hypoalbuminaemia (< 3.0 g/dL), and severe generalized edema, accompanied by hyperlipidaemia and lipiduria.",
        "isTrue": true,
        "rationale": "Classic nephrotic triad (> 3.5 g/day proteinuria, < 3.0 g/dL albumin, severe generalized edema) plus secondary hyperlipidaemia and lipiduria. (Trap-word check: \"> 3.5 g/day\" and \"< 3.0 g/dL\" — exact cut-offs.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_1_c",
        "label": "C",
        "text": "Thromboembolism (such as renal vein thrombosis and pulmonary embolism) in nephrotic syndrome results from urinary loss of antithrombin III, increased hepatic clotting factor synthesis, and increased blood viscosity.",
        "isTrue": true,
        "rationale": "Loss of antithrombin III, increased clotting factor synthesis, and raised haematocrit/blood viscosity create a hypercoagulable state risking renal vein thrombosis and PE. (Trap-word check: \"antithrombin III\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_1_d",
        "label": "D",
        "text": "In nephritic syndrome, red blood cell casts are pathognomonic, and hypertension results from reduced GFR (Na⁺ and water retention) combined with renal ischaemia–induced RAAS overactivation.",
        "isTrue": true,
        "rationale": "RBC casts (trapped in Tamm-Horsfall protein) are pathognomonic of nephritic syndrome; hypertension arises from both Na⁺/H₂O retention (↓ GFR) and ischaemia-driven renin/RAAS activation. (Trap-word check: both hypertension mechanisms match slide 25.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_1_e",
        "label": "E",
        "text": "Urinary loss of immunoglobulins (IgG) and complement in nephrotic syndrome protects patients against bacterial peritonitis and cellulitis.",
        "isTrue": false,
        "trapWord": "protects patients\" — opposite of actual clinical risk",
        "rationale": "Urinary loss of IgG and complement causes immunological vulnerability and increased infection risk (e.g., peritonitis, sepsis, cellulitis), NOT protection."
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Primary Nephrotic Glomerulopathies and Systemic Glomerular Diseases",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning primary nephrotic diseases and systemic diseases affecting the glomeruli:",
    "statements": [
      {
        "id": "urs_pat_l1_2_mtf_2_a",
        "label": "A",
        "text": "Minimal change disease (MCD) is the most common cause of nephrotic syndrome in children (peak age 2–6), shows normal light microscopy and negative immunofluorescence, has diffuse podocyte foot process effacement on electron microscopy, and responds dramatically (> 90%) to corticosteroids.",
        "isTrue": true,
        "rationale": "All features of MCD (children 2–6 yrs, normal LM, negative IF, diffuse EM foot process effacement, highly selective albuminuria, > 90% steroid response) match slide 16. (Trap-word check: \"normal LM\" and \"> 90% corticosteroids\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_2_b",
        "label": "B",
        "text": "Focal segmental glomerulosclerosis (FSGS) displays non-specific trapping of IgM and C3 in sclerotic segments, non-selective proteinuria, and high risk of progression to end-stage renal disease (ESRD).",
        "isTrue": true,
        "rationale": "FSGS shows focal segmental sclerosis, non-specific IgM/C3 trapping, > 80% EM effacement in primary disease, non-selective proteinuria, variable steroid response, and high ESRD risk. (Trap-word check: \"IgM and C3\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_2_c",
        "label": "C",
        "text": "Primary membranous nephropathy (80%) involves circulating IgG4 autoantibodies binding podocyte PLA2R receptors, yielding a \"spike and dome\" pattern on silver stain and subepithelial electron-dense deposits on EM.",
        "isTrue": true,
        "rationale": "Primary MN (80%) is driven by IgG4 anti-PLA2R in-situ immune complexes with MAC podocyte injury, silver-stain \"spike and dome\", granular IgG/C3 on IF, and subepithelial deposits on EM. (Trap-word check: \"IgG4\" and \"PLA2R\" — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_2_d",
        "label": "D",
        "text": "Diabetic nephropathy causes hyalinosis restricted strictly to the afferent arteriole, whereas hypertensive nephrosclerosis causes marked hyalinosis of both afferent and efferent arterioles.",
        "isTrue": false,
        "trapWord": "restricted strictly to the afferent arteriole\" — swapped with hypertensive nephrosclerosis",
        "rationale": "Reversed: diabetic nephropathy causes marked hyalinosis of BOTH afferent and efferent arterioles (plus Kimmelstiel-Wilson nodules & diffuse GBM thickening), whereas hypertensive nephrosclerosis causes hyalinosis of afferent arterioles and focal global glomerulosclerosis."
      },
      {
        "id": "urs_pat_l1_2_mtf_2_e",
        "label": "E",
        "text": "Lupus nephritis (SLE) exhibits a pathognomonic \"full-house\" immunofluorescence pattern (strong granular IgG, IgA, IgM, C3, and C1q) and wire-loop lesions on light microscopy.",
        "isTrue": true,
        "rationale": "Lupus nephritis (Classes I–VI) classically shows \"full-house\" granular IF (IgG, IgA, IgM, C3, C1q) and wire-loop lesions on LM. (Trap-word check: \"full-house\" — exact.)"
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Nephritic and Mixed Glomerulopathies (PSGN, IgA Nephropathy, MPGN, RPGN)",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding nephritic and mixed glomerular diseases:",
    "statements": [
      {
        "id": "urs_pat_l1_2_mtf_3_a",
        "label": "A",
        "text": "Post-streptococcal glomerulonephritis (PSGN) develops 1–4 weeks after Group A beta-haemolytic streptococcal pharyngitis or impetigo, showing hypercellular glomeruli, \"starry sky\" granular IgG/C3 on IF, and large subepithelial \"lumpy-bumpy\" humps on EM.",
        "isTrue": true,
        "rationale": "Exact PSGN features: 1–4 wk latent period (ages 6–10), SpeB/GAPDH antigens, globally hypercellular glomeruli, \"starry sky\" granular IgG/C3, and large subepithelial \"lumpy-bumpy\" humps. (Trap-word check: \"1–4 weeks\" and \"subepithelial humps\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_3_b",
        "label": "B",
        "text": "IgA nephropathy (Berger's disease) is the most common primary glomerulonephritis globally and presents with recurrent gross haematuria concurrent with respiratory infections (synpharyngitic) due to galactose-deficient IgA1 (Gd-IgA1) mesangial deposits.",
        "isTrue": true,
        "rationale": "IgA nephropathy follows the 4-hit hypothesis (mucosal Gd-IgA1 → IgG autoantibodies → circulating complexes → mesangial deposition; graded by MEST-C score) with synpharyngitic gross haematuria. (Trap-word check: \"concurrent with respiratory infections (synpharyngitic)\" — contrasts with PSGN's 1–4 wk lag.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_3_c",
        "label": "C",
        "text": "Membranoproliferative glomerulonephritis (MPGN) is frequently associated with Hepatitis C and displays classic \"tram-track\" (double contour) GBM splitting on silver stain caused by mesangial cell interposition.",
        "isTrue": true,
        "rationale": "MPGN (\"clinical bridge\" presenting as nephrotic, nephritic, or mixed) shows lobular hypercellular glomeruli, subendothelial immune deposits (often Hepatitis C), and silver-stain \"tram-track\" double contour from mesangial interposition. (Trap-word check: \"tram-track\" and \"mesangial interposition\" — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_3_d",
        "label": "D",
        "text": "Rapidly progressive glomerulonephritis (RPGN) is a medical emergency in which cellular crescents (proliferating parietal epithelial cells and macrophages) compress and destroy the glomerular tuft within days to weeks.",
        "isTrue": true,
        "rationale": "RPGN is a clinical emergency where capillary wall breaks spill fibrin and macrophages into Bowman's space, driving massive parietal epithelial cell proliferation into crescents. (Trap-word check: \"parietal epithelial cells\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_3_e",
        "label": "E",
        "text": "Anti-GBM antibody disease (RPGN) classically demonstrates a granular \"starry sky\" IgG deposition pattern on immunofluorescence.",
        "isTrue": false,
        "trapWord": "granular 'starry sky' IgG\" — anti-GBM is linear IgG",
        "rationale": "Anti-GBM antibody disease shows LINEAR IgG on immunofluorescence (slide 30); granular \"starry sky\" IgG/C3 is PSGN."
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Acute Tubular Injury (ATI) and Drug-Induced Tubulointerstitial Nephritis",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Concerning acute tubular injury (ATI) and drug-induced tubulointerstitial nephritis:",
    "statements": [
      {
        "id": "urs_pat_l1_2_mtf_4_a",
        "label": "A",
        "text": "Acute tubular injury (ATI) is the most common cause of acute kidney injury (AKI), and proximal tubules are the most vulnerable segment to ischaemia and nephrotoxins.",
        "isTrue": true,
        "rationale": "ATI is the #1 cause of AKI, is potentially reversible, and preferentially injures proximal tubules. (Trap-word check: \"proximal tubules\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_4_b",
        "label": "B",
        "text": "Histologically, ischaemic ATI causes patchy tubular necrosis whereas nephrotoxic ATI (e.g., gentamicin, radiocontrast, mercury, carbon tetrachloride) causes extensive proximal tubular necrosis.",
        "isTrue": true,
        "rationale": "Slide 11: tubular necrosis is patchy in ischaemic ATI and extensive in toxic ATI, with proteinaceous casts (Tamm-Horsfall + Hb + plasma proteins) in DCT/CD. (Trap-word check: patchy vs. extensive — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_4_c",
        "label": "C",
        "text": "Muddy brown granular casts on urinalysis are the hallmark of ATI, and the recovery phase (urine output up to 3 L/day) carries significant risks of hypokalaemia and infection.",
        "isTrue": true,
        "rationale": "Muddy brown granular casts are pathognomonic/hallmark of ATI; recovery diuresis (up to 3 L/day) loses water, Na⁺, and K⁺, risking hypokalaemia and infection. (Trap-word check: \"hypokalaemia\" in recovery vs. \"hyperkalaemia\" in maintenance — crucial contrast.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_4_d",
        "label": "D",
        "text": "The maintenance phase (oliguric crisis) of ATI features sustained oliguria (40–400 mL/day), salt and water overload, uraemia, hyperkalaemia, and metabolic acidosis.",
        "isTrue": true,
        "rationale": "Initiation (~36 h) progresses to maintenance oliguric crisis (40–400 mL/day) with hyperkalaemia, metabolic acidosis, salt/water overload, and raised BUN/creatinine. (Trap-word check: \"40–400 mL/day\" — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_4_e",
        "label": "E",
        "text": "Drug-induced acute hypersensitivity tubulointerstitial nephritis classically presents with nephrotic-range proteinuria (> 3.5 g/day) and Kimmelstiel-Wilson nodules on biopsy.",
        "isTrue": false,
        "trapWord": "nephrotic-range proteinuria... Kimmelstiel-Wilson nodules\" — belongs to diabetic nephropathy, not TIN",
        "rationale": "Tubulointerstitial nephritis is distinguished by the absence of nephrotic or nephritic syndrome; acute drug hypersensitivity TIN (penicillins, rifampicin, thiazides, NSAIDs; 2–40 days post-exposure) presents with fever, rash, eosinophilia, haematuria, leukocyturia, and biopsy showing interstitial oedema, lymphocytes/macrophages, eosinophils, and tubulitis."
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Acute and Chronic Pyelonephritis",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Stem: Regarding acute and chronic pyelonephritis:",
    "statements": [
      {
        "id": "urs_pat_l1_2_mtf_5_a",
        "label": "A",
        "text": "Acute pyelonephritis is suppurative renal inflammation caused in > 85% of cases by Gram-negative bacilli (most commonly",
        "isTrue": true,
        "rationale": "> 85% of UTIs are Gram-negative bacilli (E. coli, Proteus, Klebsiella, Enterobacter), ascending via P-fimbriae adhesion and vesicoureteral reflux. (Trap-word check: \"> 85%\" and \"ascending route\" — accurate.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_5_b",
        "label": "B",
        "text": "Microscopically, acute pyelonephritis shows interstitial suppurative inflammation (abundant neutrophils), neutrophilic tubulitis, and intratubular neutrophil casts, while glomeruli are usually spared.",
        "isTrue": true,
        "rationale": "Slide 25 explicitly highlights: abundant interstitial neutrophils, neutrophilic tubulitis, intratubular neutrophil casts, and glomeruli are usually not affected. (Trap-word check: \"glomeruli are usually spared\" — high-yield fact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_5_c",
        "label": "C",
        "text": "Papillary necrosis is a usually bilateral complication of acute pyelonephritis seen particularly in diabetes mellitus, sickle cell disease, and urinary tract obstruction.",
        "isTrue": true,
        "rationale": "Slide 27 lists papillary necrosis (usually bilateral; DM, sickle cell disease, obstruction), pyonephrosis, perinephric abscess, recurrent/chronic pyelonephritis, sepsis, and ARF. (Trap-word check: DM, sickle cell, obstruction — classic triad.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_5_d",
        "label": "D",
        "text": "Grossly, chronic pyelonephritis presents with asymmetrically contracted kidneys showing irregular corticomedullary scars, coarse granular surfaces, and dilated, blunted calyces.",
        "isTrue": true,
        "rationale": "Chronic pyelonephritis (often reflux nephropathy in children) causes asymmetrically contracted kidneys, irregular corticomedullary scars, papillary blunting, and dilated blunted calyces. (Trap-word check: \"asymmetrical\" and \"blunted calyces\" — exact.)"
      },
      {
        "id": "urs_pat_l1_2_mtf_5_e",
        "label": "E",
        "text": "Microscopically, chronic pyelonephritis is characterized by subepithelial \"lumpy-bumpy\" humps and linear IgG deposition without tubular atrophy.",
        "isTrue": false,
        "trapWord": "subepithelial humps and linear IgG\" — belongs to PSGN/anti-GBM, not chronic pyelonephritis",
        "rationale": "Chronic pyelonephritis shows chronic lymphocytic interstitial inflammation, interstitial fibrosis, tubular atrophy, dilated tubules filled with colloid casts (\"thyroidization of tubules\"), arteriosclerosis, and secondary glomerulosclerosis."
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which electron microscopy finding and treatment prognosi — Diffuse, near-total effacement of podocyte",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old boy develops abrupt periorbital puffiness and severe generalized edema one week after a viral upper respiratory tract infection. Urinalysis reveals massive, highly selective proteinuria (4.6 g/day, mostly albumin) with no haematuria or RBC casts, and serum albumin is 1.8 g/dL. Renal biopsy shows completely normal glomeruli on light microscopy and negative immunofluorescence.",
    "question": "Which electron microscopy finding and treatment prognosis are MOST likely?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Diffuse, near-total effacement of podocyte foot processes; dramatic response to corticosteroids (> 90% reversible)",
        "rationale": "Correct. Minimal change disease (MCD) is the #1 cause of nephrotic syndrome in children (peak age 2–6), often triggered by respiratory infections/immunizations, showing normal LM, negative IF, diffuse podocyte foot process effacement on EM (reversible withdrawal of dendritic processes with loss of anionic charge barrier), highly selective albuminuria, and > 90% response to corticosteroids."
      },
      {
        "letter": "B",
        "text": "Subepithelial \"lumpy-bumpy\" humps; self-limiting without steroids",
        "rationale": "Incorrect. Subepithelial humps belong to post-streptococcal GN (nephritic syndrome), not nephrotic MCD."
      },
      {
        "letter": "C",
        "text": "\"Tram-track\" GBM splitting with mesangial interposition; rapid progression to ESRD",
        "rationale": "Incorrect. Tram-track splitting belongs to MPGN."
      },
      {
        "letter": "D",
        "text": "Cellular crescents filling Bowman's space; requires emergency plasmapheresis",
        "rationale": "Incorrect. Cellular crescents belong to RPGN."
      }
    ],
    "clinicalPearl": "Minimal Change Disease (child 2–6 yrs): normal LM, negative IF, diffuse EM foot process effacement, selective albuminuria, and > 90% steroid responsiveness."
  },
  {
    "id": "urs_pat_l1_2_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which glomerular disease and underlying mechanism are MO — Focal segmental glomerulosclerosis (FSGS);",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old man with HIV infection and obesity presents with nephrotic-range, non-selective proteinuria that responds poorly to oral corticosteroids. Renal biopsy reveals sclerosis affecting only some glomeruli and only parts of each affected glomerular tuft, obliterating capillary lumens, with non-specific trapping of IgM and C3 on immunofluorescence and > 80% podocyte foot process effacement on EM.",
    "question": "Which glomerular disease and underlying mechanism are MOST likely?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Post-streptococcal glomerulonephritis; circulating SpeB immune complexes",
        "rationale": "Incorrect. PSGN is a diffuse global hypercellular nephritic disease."
      },
      {
        "letter": "B",
        "text": "Focal segmental glomerulosclerosis (FSGS); podocyte depletion denuding the GBM with capillary-parietal adhesion, hyalinosis, and high risk of ESRD",
        "rationale": "Correct. FSGS (primary via suPAR; secondary/maladaptive via obesity, reflux, HIV; genetic via NPHS2 podocin) is the severe/irreversible end of the podocytopathy spectrum—podocyte depletion denudes the GBM, causing focal (some glomeruli) and segmental (parts of tuft) sclerosis, non-specific IgM/C3 trapping, non-selective proteinuria, variable steroid response, and high ESRD risk."
      },
      {
        "letter": "C",
        "text": "IgA nephropathy; mesangial deposition of galactose-deficient IgA1",
        "rationale": "Incorrect. IgA nephropathy shows mesangial proliferation and IgA deposits."
      },
      {
        "letter": "D",
        "text": "Minimal change disease; reversible T-cell cytokine charge-barrier loss",
        "rationale": "Incorrect. MCD is reversible with no podocyte cell death, no sclerosis on LM, and negative IF."
      }
    ],
    "clinicalPearl": "FSGS represents irreversible podocyte depletion (primary suPAR, HIV/obesity, or NPHS2 podocin), showing focal segmental sclerosis, non-specific IgM/C3 trapping, and high ESRD risk."
  },
  {
    "id": "urs_pat_l1_2_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which primary glomerular disease and target antigen are  — Primary membranous nephropathy — podocyte",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 56-year-old man presents with insidious-onset generalized edema, proteinuria of 6.2 g/day, hypoalbuminaemia, and sudden acute left flank pain with gross haematuria caused by left renal vein thrombosis. Renal biopsy shows diffuse homogeneous thickening of glomerular capillary walls with a classic \"spike and dome\" pattern on silver stain, granular IgG and C3 along capillary walls on immunofluorescence, and subepithelial electron-dense deposits on EM.",
    "question": "Which primary glomerular disease and target antigen are MOST likely?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Diabetic nephropathy — non-enzymatically glycosylated type IV collagen",
        "rationale": "Incorrect. Diabetic nephropathy shows Kimmelstiel-Wilson nodules and afferent/efferent arteriolar hyalinosis."
      },
      {
        "letter": "B",
        "text": "Minimal change disease — slit diaphragm nephrin",
        "rationale": "Incorrect. MCD has normal LM and negative IF."
      },
      {
        "letter": "C",
        "text": "Primary membranous nephropathy — podocyte PLA2R receptor targeted by IgG4 autoantibodies",
        "rationale": "Correct. Membranous nephropathy is the most common primary nephrotic syndrome in adults (80% primary via IgG4 autoantibodies against podocyte PLA2R; 20% secondary to Hep B/C, syphilis, SLE, solid tumors, NSAIDs), showing silver-stain \"spike and dome\", granular IgG/C3, subepithelial deposits, high risk of renal vein thrombosis, and following the rule of thirds (30% remit, 30% persist, 30% ESRD)."
      },
      {
        "letter": "D",
        "text": "Lupus nephritis — circulating anti-dsDNA antibodies",
        "rationale": "Incorrect. Lupus nephritis shows \"full-house\" IF (IgG, IgA, IgM, C3, C1q) and wire-loop lesions."
      }
    ],
    "clinicalPearl": "Primary membranous nephropathy (most common adult primary nephrotic syndrome) = IgG4 anti-PLA2R, silver-stain \"spike and dome\", high renal vein thrombosis risk, and the rule of thirds."
  },
  {
    "id": "urs_pat_l1_2_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which combination of microscopic findings is MOST charac — Diffuse GBM thickening (earliest change),",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old woman with a 15-year history of poorly controlled diabetes mellitus and diabetic retinopathy progresses from microalbuminuria to overt nephrotic syndrome. On gross inspection at autopsy, the kidneys show a diffuse finely granular surface with cortical thinning.",
    "question": "Which combination of microscopic findings is MOST characteristic of her renal disease?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Normal light microscopy with diffuse podocyte effacement on EM",
        "rationale": "Incorrect. Describes minimal change disease."
      },
      {
        "letter": "B",
        "text": "Focal global glomerulosclerosis with hyalinosis restricted to afferent arterioles only",
        "rationale": "Incorrect. Describes hypertensive nephrosclerosis (afferent arteriolar hyalinosis + focal global glomerulosclerosis + sub-nephrotic proteinuria)."
      },
      {
        "letter": "C",
        "text": "Cellular crescents compressing the glomerular tuft with linear IgG on IF",
        "rationale": "Incorrect. Describes anti-GBM RPGN."
      },
      {
        "letter": "D",
        "text": "Diffuse GBM thickening (earliest change), nodular glomerulosclerosis (Kimmelstiel-Wilson nodules), and marked hyalinosis of BOTH afferent and efferent arterioles",
        "rationale": "Correct. Diabetic nephropathy (microalbuminuria = earliest clinical marker; non-enzymatic glycosylation of GBM proteins) features diffuse GBM thickening (earliest morphological change), diffuse mesangial sclerosis, nodular glomerulosclerosis (Kimmelstiel-Wilson nodules), and marked hyalinosis of BOTH afferent and efferent arterioles."
      }
    ],
    "clinicalPearl": "Diabetic nephropathy's morphological fingerprint: diffuse GBM thickening (earliest) + Kimmelstiel-Wilson nodules + hyalinosis of BOTH afferent and efferent arterioles."
  },
  {
    "id": "urs_pat_l1_2_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which immunofluorescence pattern is pathognomonic of lup — \"Full-house\" pattern showing strong granul",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 26-year-old woman with systemic lupus erythematosus (positive ANA and anti-dsDNA) presents with hypertension, haematuria, and nephrotic-range proteinuria (mixed nephrotic–nephritic presentation). Renal biopsy reveals prominent \"wire-loop\" lesions on light microscopy and large subendothelial deposits on electron microscopy.",
    "question": "Which immunofluorescence pattern is pathognomonic of lupus nephritis?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "\"Full-house\" pattern showing strong granular positivity for IgG, IgA, IgM, C3, and C1q",
        "rationale": "Correct. Lupus nephritis (Classes I–VI) exhibits the pathognomonic \"full-house\" immunofluorescence pattern (strong granular IgG, IgA, IgM, C3, and C1q) with subendothelial (wire-loop), subepithelial, and mesangial immune complex deposits."
      },
      {
        "letter": "B",
        "text": "Isolated linear IgG along the GBM without complement",
        "rationale": "Incorrect. Linear IgG is characteristic of anti-GBM antibody disease."
      },
      {
        "letter": "C",
        "text": "Isolated mesangial IgA deposition only",
        "rationale": "Incorrect. Isolated mesangial IgA is characteristic of IgA nephropathy (Berger's disease)."
      },
      {
        "letter": "D",
        "text": "Completely negative immunofluorescence",
        "rationale": "Incorrect. Negative IF is characteristic of minimal change disease."
      }
    ],
    "clinicalPearl": "Lupus nephritis = wire-loop lesions on LM + pathognomonic \"full-house\" granular IF (IgG, IgA, IgM, C3, C1q)."
  },
  {
    "id": "urs_pat_l1_2_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which combination of light, immunofluorescence, and elec — LM: diffuse globally enlarged hypercellula",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An 8-year-old boy presents with malaise, fever, periorbital edema, oliguria, hypertension, and cola-colored urine 2 weeks after recovering from impetigo caused by Group A beta-haemolytic Streptococcus. Urinalysis reveals dysmorphic RBCs and RBC casts.",
    "question": "Which combination of light, immunofluorescence, and electron microscopy findings BEST characterizes his condition?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "LM: Kimmelstiel-Wilson nodules; IF: negative; EM: diffuse GBM thickening",
        "rationale": "Incorrect. Describes diabetic nephropathy."
      },
      {
        "letter": "B",
        "text": "LM: diffuse globally enlarged hypercellular glomeruli (neutrophil influx); IF: granular IgG and C3 (\"starry sky\"); EM: large subepithelial \"lumpy-bumpy\" humps",
        "rationale": "Correct. Post-streptococcal glomerulonephritis (PSGN) (ages 6–10; 1–4 weeks post-pharyngitis or impetigo; planted streptococcal antigens SpeB and GAPDH) shows diffuse globally hypercellular glomeruli (leukocytes/neutrophils), \"starry sky\" granular IgG and C3, and characteristic large subepithelial \"lumpy-bumpy\" humps on EM (self-limiting with excellent prognosis in most children)."
      },
      {
        "letter": "C",
        "text": "LM: normal glomeruli; IF: negative; EM: diffuse podocyte effacement",
        "rationale": "Incorrect. Describes minimal change disease."
      },
      {
        "letter": "D",
        "text": "LM: \"spike and dome\" on silver stain; IF: IgG4 anti-PLA2R; EM: small subepithelial deposits without inflammation",
        "rationale": "Incorrect. Describes membranous nephropathy."
      }
    ],
    "clinicalPearl": "PSGN (1–4 wks post-Group A Strep) = hypercellular glomeruli + \"starry sky\" IgG/C3 + large subepithelial \"lumpy-bumpy\" humps, self-limiting in most children."
  },
  {
    "id": "urs_pat_l1_2_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which initial immunological \"Hit 1\" initiates this disea — Overproduction of poorly glycosylated (gal",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 22-year-old man notices painless gross haematuria starting on the very same day he develops an acute viral sore throat (synpharyngitic haematuria), representing his third similar episode in two years. Renal biopsy reveals mesangial cell proliferation and mesangial matrix expansion with dominant mesangial immune deposits, graded using the MEST-C score.",
    "question": "Which initial immunological \"Hit 1\" initiates this disease?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Binding of IgG4 autoantibodies to podocyte PLA2R receptors",
        "rationale": "Incorrect. Describes primary membranous nephropathy."
      },
      {
        "letter": "B",
        "text": "Implantation of streptococcal SpeB and GAPDH antigens in the GBM",
        "rationale": "Incorrect. Describes PSGN (which also has a 1–4 week lag, NOT synpharyngitic onset)."
      },
      {
        "letter": "C",
        "text": "Overproduction of poorly glycosylated (galactose-deficient) IgA1 (Gd-IgA1) from mucosal B cells triggered by a respiratory or GI infection",
        "rationale": "Correct. IgA nephropathy (Berger's disease)—the most common primary GN globally—follows the 4-Hit Hypothesis: Hit 1 = overproduction of poorly glycosylated Gd-IgA1 from mucosal B cells; Hit 2 = IgG autoantibodies against the hinge region; Hit 3 = circulating Gd-IgA1–IgG complexes escaping hepatic clearance; Hit 4 = mesangial deposition, proliferation, and complement activation (graded by MEST-C)."
      },
      {
        "letter": "D",
        "text": "Unregulated alternative complement activation producing C5b-9 MAC",
        "rationale": "Incorrect. Describes dense deposit disease / complement-mediated glomerulopathy."
      }
    ],
    "clinicalPearl": "Synpharyngitic gross haematuria (same day as URI) = IgA nephropathy (4-Hit Gd-IgA1 hypothesis, mesangial deposits, MEST-C score), unlike PSGN's 1–4 week post-infectious delay."
  },
  {
    "id": "urs_pat_l1_2_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which glomerular disease and electron microscopy finding — Membranoproliferative glomerulonephritis (",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 49-year-old man with chronic Hepatitis C virus infection presents with a mixed clinical picture of nephrotic-range proteinuria (4.0 g/day), haematuria, and hypertension. Light microscopy shows enlarged, hypercellular glomeruli with a lobular accentuation, and silver staining reveals classic \"tram-track\" (double contour) splitting of the glomerular basement membrane.",
    "question": "Which glomerular disease and electron microscopy finding BEST account for this appearance?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Post-streptococcal GN — subepithelial humps",
        "rationale": "Incorrect. PSGN shows subepithelial humps and acute nephritic syndrome, not tram-track splitting."
      },
      {
        "letter": "B",
        "text": "Rapidly progressive GN — parietal epithelial crescents",
        "rationale": "Incorrect. RPGN shows cellular crescents in Bowman's space."
      },
      {
        "letter": "C",
        "text": "Minimal change disease — reversible podocyte simplification",
        "rationale": "Incorrect. MCD shows normal LM and pure nephrotic syndrome."
      },
      {
        "letter": "D",
        "text": "Membranoproliferative glomerulonephritis (MPGN) — subendothelial immune complex deposits with mesangial cell interposition",
        "rationale": "Correct. MPGN acts as the \"clinical bridge\" (presenting as nephrotic, nephritic, or mixed), is frequently associated with Hepatitis C (Type I subendothelial circulating immune complexes), and produces lobular hypercellular glomeruli with silver-stain \"tram-track\" (double contour) splitting due to mesangial cell interposition."
      }
    ],
    "clinicalPearl": "MPGN (Hepatitis C–associated, mixed nephrotic/nephritic) = lobular hypercellular glomeruli + silver-stain \"tram-track\" double contour from subendothelial deposits and mesangial interposition."
  },
  {
    "id": "urs_pat_l1_2_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which cellular mechanism BEST explains formation of the  — Spillage of fibrin, plasma proteins, and m",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 41-year-old man presents as a medical emergency with severe oliguria, haematuria, RBC casts, and rapid loss of renal function over 10 days. Renal biopsy shows catastrophic glomerular capillary wall necrosis and GBM breaks, with collapsed glomerular tufts compressed by large cellular crescents filling Bowman's space and linear IgG staining on immunofluorescence.",
    "question": "Which cellular mechanism BEST explains formation of the crescents in rapidly progressive glomerulonephritis (RPGN)?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Spillage of fibrin, plasma proteins, and macrophages through ruptured GBM into Bowman's space, triggering massive proliferation of parietal epithelial cells",
        "rationale": "Correct. In RPGN (a clinical emergency causing rapid renal failure in days to weeks), severe capillary wall breaks allow fibrin, plasma proteins, and macrophages to spill into Bowman's space, triggering massive proliferation of parietal epithelial cells to form cellular crescents that compress and destroy the glomerular tuft (linear IgG = anti-GBM antibody disease)."
      },
      {
        "letter": "B",
        "text": "Interposition of mesangial cells splitting the GBM into tram tracks",
        "rationale": "Incorrect. Describes MPGN."
      },
      {
        "letter": "C",
        "text": "Reversible withdrawal of podocyte foot processes without capillary wall rupture",
        "rationale": "Incorrect. Describes minimal change disease."
      },
      {
        "letter": "D",
        "text": "Deposition of non-enzymatically glycosylated matrix forming Kimmelstiel-Wilson nodules",
        "rationale": "Incorrect. Describes diabetic nephropathy."
      }
    ],
    "clinicalPearl": "RPGN crescents = capillary rupture spilling fibrin + macrophages into Bowman's space → proliferation of parietal epithelial cells compressing the tuft (linear IgG = anti-GBM disease)."
  },
  {
    "id": "urs_pat_l1_2_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which cellular redistribution and endothelial mediator s — Redistribution of Na⁺-K⁺-ATPase from basol",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 65-year-old man suffers severe hypovolaemic shock following massive gastrointestinal bleeding and develops ischaemic acute tubular injury (ATI). As proximal tubular epithelial cells lose polarity during ischaemia, a critical membrane transporter redistributes abnormally, reducing proximal Na⁺ reabsorption and triggering intrarenal vasoconstriction that further slashes GFR.",
    "question": "Which cellular redistribution and endothelial mediator shift BEST explain the steep fall in GFR in ischaemic ATI?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Redistribution of aquaporins to the basolateral membrane + increased nitric oxide and prostacyclin",
        "rationale": "Incorrect. Nitric oxide and prostacyclin are vasodilators that decrease (not increase) in ATI endothelial injury."
      },
      {
        "letter": "B",
        "text": "Redistribution of Na⁺-K⁺-ATPase from basolateral to luminal surface (↑ distal Na⁺ delivery → tubuloglomerular feedback arteriolar vasoconstriction) + sublethal endothelial injury (↑ endothelin, ↓ nitric oxide and prostacyclin)",
        "rationale": "Correct. In ischaemic ATI, structural tubular cell alteration causes redistribution of Na⁺-K⁺-ATPase from the basolateral to the luminal surface, reducing proximal Na⁺ reabsorption → ↑ Na⁺ delivery to distal tubules → arteriolar vasoconstriction via tubuloglomerular feedback; concurrently, sublethal endothelial injury causes ↑ endothelin (vasoconstrictor) and ↓ nitric oxide & prostacyclin (vasodilators), slashing blood flow and GFR."
      },
      {
        "letter": "C",
        "text": "Upregulation of megalin/cubilin + systemic vasodilation via ANP",
        "rationale": "Incorrect. Does not explain ischaemic ATI vasoconstriction."
      },
      {
        "letter": "D",
        "text": "Deposition of subepithelial immune complexes + complement MAC activation",
        "rationale": "Incorrect. Describes immune-mediated glomerulopathy, not ischaemic ATI."
      }
    ],
    "clinicalPearl": "Ischaemic ATI slashes GFR via luminal Na⁺-K⁺-ATPase mislocalization (activating tubuloglomerular feedback vasoconstriction), tubular obstruction/backleak, and ↑ endothelin / ↓ NO & prostacyclin."
  },
  {
    "id": "urs_pat_l1_2_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which microscopic tubular pattern and repair feature are — Extensive proximal tubular necrosis (atten",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man develops acute kidney injury 4 days after receiving high-dose intravenous gentamicin and iodinated radiocontrast dye for coronary angiography. Urinalysis demonstrates muddy brown granular casts, while renal ultrasound appears normal.",
    "question": "Which microscopic tubular pattern and repair feature are MOST characteristic of his nephrotoxic acute tubular injury (ATI)?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Granulomatous interstitial inflammation with giant cells; repair by amyloid deposition",
        "rationale": "Incorrect. Not a feature of nephrotoxic ATI."
      },
      {
        "letter": "B",
        "text": "Normal tubules with isolated glomerular wire-loop lesions",
        "rationale": "Incorrect. Wire-loop lesions belong to lupus nephritis."
      },
      {
        "letter": "C",
        "text": "Extensive proximal tubular necrosis (attenuated brush borders, blebbing, vacuolization, sloughing), proteinaceous casts in DCT/CD, and repair via re-epithelialization with flattened hyperchromatic epithelial cells and mitosis",
        "rationale": "Correct. Nephrotoxic ATI (gentamicin, radiocontrast, mercury, carbon tetrachloride, myoglobin, Hb, light chains) causes extensive proximal tubular necrosis (attenuated brush borders, blebbing, vacuolization, sloughing/detachment from basement membrane), proteinaceous casts in DCT/CD (Tamm-Horsfall + Hb + plasma proteins → muddy brown granular casts), and re-epithelialization with flattened epithelial cells showing hyperchromatic nuclei and mitosis."
      },
      {
        "letter": "D",
        "text": "Patchy necrosis confined to distal tubules with no casts; repair by parietal crescents",
        "rationale": "Incorrect. Patchy necrosis occurs in ischaemic ATI (whereas toxic ATI is extensive in proximal tubules), and crescents are glomerular, not tubular repair."
      }
    ],
    "clinicalPearl": "ATI urinalysis hallmark = muddy brown granular casts; biopsy shows patchy (ischaemic) vs. extensive (toxic) proximal tubular necrosis and repair with flattened hyperchromatic mitotic cells."
  },
  {
    "id": "urs_pat_l1_2_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which electrolyte derangement and clinical hazard requir — Hypokalaemia (due to urinary K⁺, Na⁺, and",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old woman recovering from septic shock–induced acute tubular injury (ATI) passes from 10 days of severe oliguria (urine output 250 mL/day, hyperkalaemia, metabolic acidosis) into the recovery phase, during which her urine output steadily climbs to 2.8 L/day as tubular reabsorptive and concentrating functions gradually return.",
    "question": "Which electrolyte derangement and clinical hazard require the MOST vigilant monitoring during this recovery phase?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Hypercalcaemia and renal vein thrombosis",
        "rationale": "Incorrect. Renal vein thrombosis is a complication of nephrotic syndrome."
      },
      {
        "letter": "B",
        "text": "Severe hyperkalaemia and hypernatraemia",
        "rationale": "Incorrect. Hyperkalaemia (and hyponatraemia/metabolic acidosis) characterizes the maintenance (oliguric) phase, NOT the polyuric recovery phase."
      },
      {
        "letter": "C",
        "text": "Metabolic alkalosis and nephrotic-range proteinuria",
        "rationale": "Incorrect. Neither is the classic recovery-phase hazard of ATI."
      },
      {
        "letter": "D",
        "text": "Hypokalaemia (due to urinary K⁺, Na⁺, and water loss) and increased susceptibility to infection",
        "rationale": "Correct. During the recovery phase of ATI (urine output up to 3 L/day), impaired tubular conservation causes substantial urinary loss of water, Na⁺, and K⁺, placing the patient at high risk for hypokalaemia and increased susceptibility to infection (while BUN/creatinine slowly normalize)."
      }
    ],
    "clinicalPearl": "Watch the potassium flip in ATI: Maintenance phase (40–400 mL/day) = hyperkalaemia & metabolic acidosis; Recovery phase (up to 3 L/day) = hypokalaemia & infection risk."
  },
  {
    "id": "urs_pat_l1_2_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which diagnosis and immunological mechanism are MOST lik — Drug-induced acute hypersensitivity tubulo",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old man started on oral rifampicin and an NSAID two weeks ago presents with low-grade fever, a maculopapular skin rash, peripheral eosinophilia, leukocyturia, mild haematuria, and rising serum creatinine without nephrotic-range proteinuria or hypertension. Renal biopsy demonstrates interstitial oedema, mononuclear infiltrates (lymphocytes and macrophages), prominent eosinophils, and tubulitis.",
    "question": "Which diagnosis and immunological mechanism are MOST likely?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Drug-induced acute hypersensitivity tubulointerstitial nephritis (Type I or Type IV hypersensitivity)",
        "rationale": "Correct. Drug-induced acute hypersensitivity tubulointerstitial nephritis (2nd most common cause of AKI; triggered by penicillins, rifampicin, thiazides, NSAIDs) begins 2 to 40 days after exposure via Type I or Type IV hypersensitivity, presenting with fever, rash, eosinophilia, haematuria, leukocyturia, and renal impairment (no nephrotic/nephritic syndrome), with biopsy showing interstitial oedema, lymphocytes/macrophages, eosinophils, and tubulitis."
      },
      {
        "letter": "B",
        "text": "Post-streptococcal glomerulonephritis (Type III immune complex deposition)",
        "rationale": "Incorrect. PSGN presents with acute nephritic syndrome and glomerular hypercellularity, not eosinophilic interstitial nephritis."
      },
      {
        "letter": "C",
        "text": "Chronic analgesic nephropathy (phenacetin cumulative toxicity)",
        "rationale": "Incorrect. Chronic analgesic nephropathy (phenacetin) develops over years of cumulative tubular injury, not 2 weeks with fever/rash/eosinophilia."
      },
      {
        "letter": "D",
        "text": "Minimal change disease (T-cell podocytopathy)",
        "rationale": "Incorrect. MCD causes massive nephrotic proteinuria with normal LM."
      }
    ],
    "clinicalPearl": "Drug-induced acute hypersensitivity TIN (2–40 days post-penicillin/rifampicin/thiazide/NSAID) = fever + rash + eosinophilia + eosinophilic tubulitis (Type I/IV), without nephrotic/nephritic syndrome."
  },
  {
    "id": "urs_pat_l1_2_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which microscopic hallmark of acute pyelonephritis and s — Interstitial suppurative inflammation (abu",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 57-year-old woman with poorly controlled diabetes mellitus presents with sudden-onset high fever, severe right flank pain, dysuria, and turbid urine containing abundant neutrophil casts. Despite delayed antibiotic therapy, she develops sudden gross haematuria and worsening renal failure from a classic bilateral complication seen in diabetics, sickle cell disease, and urinary obstruction.",
    "question": "Which microscopic hallmark of acute pyelonephritis and specific complication are MOST likely?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Thyroidization of tubules with lymphoid follicles; secondary amyloidosis",
        "rationale": "Incorrect. Thyroidization of tubules belongs to chronic pyelonephritis, not acute pyelonephritis."
      },
      {
        "letter": "B",
        "text": "Interstitial suppurative inflammation (abundant neutrophils), neutrophilic tubulitis, and intratubular neutrophil casts (usually sparing glomeruli); bilateral papillary necrosis",
        "rationale": "Correct. Acute pyelonephritis (suppurative inflammation, > 85% Gram-negative bacilli esp. E. coli via ascending route) shows enlarged kidneys with cortical abscesses and microscopically abundant interstitial neutrophils, neutrophilic tubulitis, and neutrophil casts while glomeruli are usually spared; papillary necrosis (usually bilateral) is a major complication in diabetes mellitus, sickle cell disease, and urinary tract obstruction."
      },
      {
        "letter": "C",
        "text": "Subepithelial humps with effaced podocytes; Kimmelstiel-Wilson nodules",
        "rationale": "Incorrect. Belongs to PSGN / diabetic glomerulosclerosis."
      },
      {
        "letter": "D",
        "text": "Glomerular crescents sparing the tubules; renal vein thrombosis",
        "rationale": "Incorrect. Acute pyelonephritis spares glomeruli; crescents belong to RPGN."
      }
    ],
    "clinicalPearl": "Acute pyelonephritis = neutrophilic tubulitis & neutrophil casts that spare glomeruli; watch for bilateral papillary necrosis in DM, sickle cell disease, and obstruction."
  },
  {
    "id": "urs_pat_l1_2_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Which microscopic feature is MOST pathognomonic of his d — Chronic interstitial lymphocytic inflammat",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 16-year-old adolescent with a history of childhood vesicoureteral reflux (reflux nephropathy) and repeated urinary tract infections presents insidiously with polyuria, nocturia (impaired urine concentrating ability), hypertension, and slowly progressive renal insufficiency without fever. Grossly, his kidneys are asymmetrically contracted with coarse granular surfaces, irregular corticomedullary scars, and dilated, blunted calyces.",
    "question": "Which microscopic feature is MOST pathognomonic of his diagnosis?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Normal light microscopy with diffuse podocyte foot process effacement",
        "rationale": "Incorrect. Describes minimal change disease."
      },
      {
        "letter": "B",
        "text": "Muddy brown granular casts with flattened mitotic proximal tubular cells",
        "rationale": "Incorrect. Describes acute tubular injury (ATI)."
      },
      {
        "letter": "C",
        "text": "Chronic interstitial lymphocytic inflammation, interstitial fibrosis, tubular atrophy, and dilated tubules filled with pink colloid casts (\"thyroidization of tubules\")",
        "rationale": "Correct. Chronic pyelonephritis (commonly associated with childhood reflux nephropathy; silent onset with polyuria/nocturia from loss of tubular concentrating ability) shows asymmetrically contracted kidneys with corticomedullary scars and blunted calyces, and microscopically chronic lymphocytic inflammation, interstitial fibrosis, tubular atrophy, dilated tubules containing colloid casts (\"thyroidization of tubules\"), arteriosclerosis, and secondary glomerulosclerosis."
      },
      {
        "letter": "D",
        "text": "Diffuse globally hypercellular glomeruli with \"starry sky\" IgG/C3",
        "rationale": "Incorrect. Describes acute post-streptococcal GN."
      }
    ],
    "clinicalPearl": "Chronic pyelonephritis = asymmetrically contracted kidneys with corticomedullary scars + blunted calyces and microscopic \"thyroidization of tubules\" (atrophic dilated tubules with colloid casts). ---"
  },
  {
    "id": "urs_pat_l1_2_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "(PBQ): Nephrotic Syndrome Complications and Minimal Change Disease",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 4-year-old boy develops abrupt periorbital and generalized edema 1 week after an upper respiratory tract infection. Investigations show 24-hour urine protein of 4.8 g/day (selective albuminuria) and serum albumin of 1.9 g/dL.\n(a) Identify the MOST likely primary glomerular disease and state its light microscopy (LM), immunofluorescence (IF), and electron microscopy (EM) findings. (2.5 M) (b) Explain the pathophysiological mechanisms of THREE major complications of nephrotic syndrome: thromboembolism, hyperlipidaemia/cardiovascular risk, and increased infection risk. (3.5 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — Minimal Change Disease & Morphology (2.5 M):\nDiagnosis (0.5 M): Minimal change disease (MCD) (most common cause in children ages 2–6; > 90% steroid responsive) (0.5 M).\nLight microscopy (0.5 M): Normal glomeruli (\"minimal change\") (0.5 M).\nImmunofluorescence (0.5 M): Negative (0.5 M).\nElectron microscopy (1 M): Diffuse, near-total effacement of podocyte foot processes (reversible withdrawal/simplification without cell death; loss of anionic charge barrier) (1 M).\nPart (b) — Three Nephrotic Syndrome Complications (3.5 M):\nThromboembolism (1.5 M): Urinary loss of antithrombin III (0.5 M) + increased hepatic synthesis of clotting factors (0.5 M) + increased blood viscosity from raised haematocrit → hypercoagulable state risking renal vein thrombosis (RVT) and pulmonary embolism (PE) (0.5 M).\nHyperlipidaemia / cardiovascular risk (1 M): Hypoalbuminaemia / low plasma oncotic pressure triggers hepatic overcompensation (increased hepatic protein and lipoprotein synthesis) → hypercholesterolaemia/hyperlipidaemia and lipiduria, raising cardiovascular risk (1 M).\nIncreased infection risk (1 M): Urinary loss of immunoglobulins (IgG) and complement causes immunological vulnerability → bacterial infections such as peritonitis, sepsis, and cellulitis (1 M).",
    "rubric": [
      {
        "id": "urs_pat_l1_2_seq_1_r1",
        "label": "Part (a) — Minimal Change Disease & Morphology :",
        "marks": 2.5,
        "keywords": [
          "part",
          "minimal",
          "change",
          "disease",
          "morphology"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r2",
        "label": "Diagnosis : Minimal change disease (MCD) (most common cause in children ages 2–6; > 90% steroid responsive)",
        "marks": 0.5,
        "keywords": [
          "diagnosis",
          "minimal",
          "change",
          "disease"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r3",
        "label": "Light microscopy : Normal glomeruli (\"minimal change\")",
        "marks": 0.5,
        "keywords": [
          "light",
          "microscopy",
          "normal",
          "glomeruli"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r4",
        "label": "Immunofluorescence : Negative",
        "marks": 0.5,
        "keywords": [
          "immunofluorescence",
          "negative"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r5",
        "label": "Electron microscopy : Diffuse, near-total effacement of podocyte foot processes (reversible withdrawal/simplification without cell death; lo",
        "marks": 1,
        "keywords": [
          "electron",
          "microscopy",
          "diffuse",
          "near-total",
          "effacement",
          "podocyte"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r6",
        "label": "Thromboembolism : Urinary loss of antithrombin III + increased hepatic synthesis of clotting factors + increased blood viscosity from raised",
        "marks": 1.5,
        "keywords": [
          "thromboembolism",
          "urinary",
          "loss",
          "antithrombin",
          "increased",
          "hepatic"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r7",
        "label": "Hyperlipidaemia / cardiovascular risk : Hypoalbuminaemia / low plasma oncotic pressure triggers hepatic overcompensation (increased hepatic ",
        "marks": 1,
        "keywords": [
          "hyperlipidaemia",
          "cardiovascular",
          "risk",
          "hypoalbuminaemia",
          "plasma",
          "oncotic"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_1_r8",
        "label": "Increased infection risk : Urinary loss of immunoglobulins (IgG) and complement causes immunological vulnerability → bacterial infections su",
        "marks": 1,
        "keywords": [
          "increased",
          "infection",
          "risk",
          "urinary",
          "loss",
          "immunoglobulins"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Diabetic Nephropathy, Hypertensive Nephrosclerosis, and Membranous Nephropathy",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the gross and microscopic morphological features of diabetic nephropathy (including its earliest morphological change, nodular lesions, and arteriolar involvement), and contrast its arteriolar lesion with hypertensive nephrosclerosis. (3.5 M) (b) Outline the pathogenesis and LM, IF, and EM findings of primary membranous nephropathy. (2.5 M)",
    "totalMarks": 10.5,
    "modelAnswer": "Part (a) — Diabetic Nephropathy vs. Hypertensive Nephrosclerosis (3.5 M):\nGross morphology of diabetic nephropathy (0.5 M): Diffuse finely granular surface of the kidney with thinning of the cortex (0.5 M).\nMicroscopic hallmarks of diabetic nephropathy (2 M; 0.5 M each):\n1. Diffuse GBM thickening (earliest morphological change; non-enzymatic glycosylation) (0.5 M).\n2. Diffuse mesangial sclerosis (0.5 M).\n3. Nodular glomerulosclerosis (Kimmelstiel-Wilson nodules) (0.5 M).\n4. Marked hyalinosis of BOTH afferent and efferent arterioles (0.5 M).\nContrast with hypertensive nephrosclerosis (1 M): Hypertensive nephrosclerosis shows arteriosclerosis / hyalinosis of AFFERENT arterioles only (intimal thickening) (0.5 M) and focal global glomerulosclerosis due to ischemia (usually sub-nephrotic proteinuria) (0.5 M).\nPart (b) — Primary Membranous Nephropathy (2.5 M):\nPathogenesis (1 M): In-situ immune complex formation where circulating IgG4 autoantibodies bind podocyte PLA2R receptors (0.5 M), activating complement (MAC) to injure podocytes without frank inflammation (0.5 M).\nLM (0.5 M): Homogeneous diffuse capillary/GBM thickening; silver stain shows classic \"spike and dome\" pattern (0.5 M).\nIF (0.5 M): Granular (pseudo-linear) IgG and C3 along capillary walls (0.5 M).\nEM (0.5 M): Subepithelial electron-dense deposits with effaced podocytes (0.5 M).",
    "rubric": [
      {
        "id": "urs_pat_l1_2_seq_2_r1",
        "label": "Gross morphology of diabetic nephropathy : Diffuse finely granular surface of the kidney with thinning of the cortex",
        "marks": 0.5,
        "keywords": [
          "gross",
          "morphology",
          "diabetic",
          "nephropathy",
          "diffuse",
          "finely"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r2",
        "label": "Microscopic hallmarks of diabetic nephropathy :",
        "marks": 2,
        "keywords": [
          "microscopic",
          "hallmarks",
          "diabetic",
          "nephropathy"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r3",
        "label": "1. Diffuse GBM thickening (earliest morphological change; non-enzymatic glycosylation)",
        "marks": 0.5,
        "keywords": [
          "diffuse",
          "thickening"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r4",
        "label": "2. Diffuse mesangial sclerosis",
        "marks": 0.5,
        "keywords": [
          "diffuse",
          "mesangial",
          "sclerosis"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r5",
        "label": "3. Nodular glomerulosclerosis (Kimmelstiel-Wilson nodules)",
        "marks": 0.5,
        "keywords": [
          "nodular",
          "glomerulosclerosis"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r6",
        "label": "4. Marked hyalinosis of BOTH afferent and efferent arterioles",
        "marks": 0.5,
        "keywords": [
          "marked",
          "hyalinosis",
          "afferent",
          "efferent",
          "arterioles"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r7",
        "label": "Contrast with hypertensive nephrosclerosis : Hypertensive nephrosclerosis shows arteriosclerosis / hyalinosis of AFFERENT arterioles only (i",
        "marks": 1,
        "keywords": [
          "contrast",
          "hypertensive",
          "nephrosclerosis",
          "shows",
          "arteriosclerosis",
          "hyalinosis"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r8",
        "label": "Part (b) — Primary Membranous Nephropathy :",
        "marks": 2.5,
        "keywords": [
          "part",
          "primary",
          "membranous",
          "nephropathy"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r9",
        "label": "Pathogenesis : In-situ immune complex formation where circulating IgG4 autoantibodies bind podocyte PLA2R receptors , activating complement ",
        "marks": 1,
        "keywords": [
          "pathogenesis",
          "in-situ",
          "immune",
          "complex",
          "formation",
          "circulating"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r10",
        "label": "LM : Homogeneous diffuse capillary/GBM thickening; silver stain shows classic \"spike and dome\" pattern",
        "marks": 0.5,
        "keywords": [
          "homogeneous",
          "diffuse",
          "capillary",
          "thickening",
          "silver",
          "stain"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r11",
        "label": "IF : Granular (pseudo-linear) IgG and C3 along capillary walls",
        "marks": 0.5,
        "keywords": [
          "granular",
          "along",
          "capillary",
          "walls"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_2_r12",
        "label": "EM : Subepithelial electron-dense deposits with effaced podocytes",
        "marks": 0.5,
        "keywords": [
          "subepithelial",
          "electron-dense",
          "deposits",
          "effaced",
          "podocytes"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "(PBQ): Post-Streptococcal Glomerulonephritis (PSGN) and Rapidly Progressive GN (RPGN)",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "An 8-year-old girl presents with cola-colored urine, periorbital edema, oliguria, and hypertension (145/95 mmHg) two weeks after recovering from streptococcal pharyngitis. Urinalysis reveals dysmorphic RBCs and RBC casts.\n(a) Explain the TWO mechanisms causing hypertension in acute nephritic syndrome (1.5 M), and state the LM, IF, and EM hallmarks of PSGN (2 M). (3.5 M) (b) Explain how cellular crescents form in rapidly progressive glomerulonephritis (RPGN) (1.5 M) and contrast the immunofluorescence pattern of anti-GBM antibody disease with lupus nephritis (1 M). (2.5 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Nephritic Hypertension & PSGN Morphology (3.5 M):\nTwo mechanisms of hypertension (1.5 M):\n1. Sodium and water retention (0.75 M): Inflamed glomeruli + tubular blockage by inflammatory casts sharply reduce GFR, causing Na⁺/water retention and expanded plasma volume (0.75 M).\n2. RAAS overactivation (0.75 M): Microvascular damage causes renal ischaemia, augmenting renin secretion and RAAS activity (0.75 M).\nPSGN morphology (2 M):\nLM (0.5 M): Diffuse, globally enlarged, hypercellular glomeruli (leukocyte/neutrophil influx) (0.5 M).\nIF (0.75 M): Granular IgG and C3 deposition (\"starry sky\" appearance) (0.75 M).\nEM (0.75 M): Characteristic large, subepithelial \"lumpy-bumpy\" humps (0.75 M).\nPart (b) — RPGN Crescents & IF Comparison (2.5 M):\nCrescent pathogenesis (1.5 M): Severe capillary wall necrosis and GBM breaks (0.5 M) allow fibrin, plasma proteins, and macrophages to spill into Bowman's space (0.5 M), triggering massive proliferation of parietal epithelial cells to form cellular crescents that compress/destroy the glomerular tuft (0.5 M).\nIF contrast (1 M): Anti-GBM disease shows linear IgG along the GBM (0.5 M), whereas lupus nephritis shows a pathognomonic \"full-house\" granular pattern (IgG, IgA, IgM, C3, and C1q) (0.5 M).",
    "rubric": [
      {
        "id": "urs_pat_l1_2_seq_3_r1",
        "label": "Two mechanisms of hypertension :",
        "marks": 1.5,
        "keywords": [
          "mechanisms",
          "hypertension"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r2",
        "label": "1. Sodium and water retention : Inflamed glomeruli + tubular blockage by inflammatory casts sharply reduce GFR, causing Na⁺/water retention ",
        "marks": 0.75,
        "keywords": [
          "sodium",
          "water",
          "retention",
          "inflamed",
          "glomeruli",
          "tubular"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r3",
        "label": "2. RAAS overactivation : Microvascular damage causes renal ischaemia, augmenting renin secretion and RAAS activity",
        "marks": 0.75,
        "keywords": [
          "raas",
          "overactivation",
          "microvascular",
          "damage",
          "causes",
          "renal"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r4",
        "label": "PSGN morphology :",
        "marks": 2,
        "keywords": [
          "psgn",
          "morphology"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r5",
        "label": "LM : Diffuse, globally enlarged, hypercellular glomeruli (leukocyte/neutrophil influx)",
        "marks": 0.5,
        "keywords": [
          "diffuse",
          "globally",
          "enlarged",
          "hypercellular",
          "glomeruli"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r6",
        "label": "IF : Granular IgG and C3 deposition (\"starry sky\" appearance)",
        "marks": 0.75,
        "keywords": [
          "granular",
          "deposition"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r7",
        "label": "EM : Characteristic large, subepithelial \"lumpy-bumpy\" humps",
        "marks": 0.75,
        "keywords": [
          "characteristic",
          "large",
          "subepithelial",
          "lumpy-bumpy",
          "humps"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r8",
        "label": "Part (b) — RPGN Crescents & IF Comparison :",
        "marks": 2.5,
        "keywords": [
          "part",
          "rpgn",
          "crescents",
          "comparison"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r9",
        "label": "Crescent pathogenesis : Severe capillary wall necrosis and GBM breaks allow fibrin, plasma proteins, and macrophages to spill into Bowman's ",
        "marks": 1.5,
        "keywords": [
          "crescent",
          "pathogenesis",
          "severe",
          "capillary",
          "wall",
          "necrosis"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_3_r10",
        "label": "IF contrast : Anti-GBM disease shows linear IgG along the GBM , whereas lupus nephritis shows a pathognomonic \"full-house\" granular pattern ",
        "marks": 1,
        "keywords": [
          "contrast",
          "anti-gbm",
          "disease",
          "shows",
          "linear",
          "along"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "Acute Tubular Injury (ATI) Pathogenesis and Clinical Phases",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the pathogenesis of reduced GFR in ischaemic acute tubular injury, incorporating tubular epithelial polarity loss, tubuloglomerular feedback, tubular obstruction/backleak, and endothelial vasoactive mediators. (3 M) (b) Outline the three clinical phases of ATI (stating key urine output and electrolyte features in each) and name the hallmark urinalysis finding. (3 M)",
    "totalMarks": 12,
    "modelAnswer": "Part (a) — Pathogenesis of Reduced GFR in Ischaemic ATI (3 M; 0.75 M per mechanism):\nNa⁺-K⁺-ATPase redistribution & TGF (0.75 M): Ischaemia causes redistribution of Na⁺-K⁺-ATPase from basolateral to luminal surface, reducing proximal Na⁺ reabsorption → ↑ distal Na⁺ delivery → arteriolar vasoconstriction via tubuloglomerular feedback (0.75 M).\nTubular obstruction (0.75 M): Detached dead/sloughed tubular cells form intratubular casts blocking urine flow → ↑ intratubular pressure → ↓ GFR and ↓ urine output (0.75 M).\nTubular backleak (0.75 M): Injured tubular walls allow glomerular filtrate to leak back into the interstitium → ↑ interstitial pressure, interstitial oedema, and tubular lumen collapse (0.75 M).\nEndothelial injury & vasoconstriction (0.75 M): Sublethal endothelial injury increases endothelin (vasoconstrictor) and decreases nitric oxide and prostacyclin (vasodilators), alongside RAAS activation, further reducing renal blood flow and GFR (0.75 M).\nPart (b) — Three Clinical Phases & Urinalysis Hallmark (3 M):\n1. Initiation phase (~36 hours) (0.75 M): Slight reduction in urine output from transient ↓ blood flow/GFR and rising BUN (0.75 M).\n2. Maintenance phase / oliguric crisis (1 M): Sustained oliguria (40–400 mL/day), salt and water overload, uraemia (↑ BUN/creatinine), hyperkalaemia, hyponatraemia, and metabolic acidosis (1 M).\n3. Recovery phase (0.75 M): Steady polyuria (up to 3 L/day) with urinary water, Na⁺, and K⁺ loss → risk of hypokalaemia and increased susceptibility to infection while BUN/creatinine slowly normalize (0.75 M).\nHallmark urinalysis finding (0.5 M): Muddy brown granular casts (0.5 M).",
    "rubric": [
      {
        "id": "urs_pat_l1_2_seq_4_r1",
        "label": "Part (a) — Pathogenesis of Reduced GFR in Ischaemic ATI :",
        "marks": 3,
        "keywords": [
          "part",
          "pathogenesis",
          "reduced",
          "ischaemic"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r2",
        "label": "Na⁺-K⁺-ATPase redistribution & TGF : Ischaemia causes redistribution of Na⁺-K⁺-ATPase from basolateral to luminal surface, reducing proximal",
        "marks": 0.75,
        "keywords": [
          "-atpase",
          "redistribution",
          "ischaemia",
          "causes",
          "basolateral",
          "luminal"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r3",
        "label": "Tubular obstruction : Detached dead/sloughed tubular cells form intratubular casts blocking urine flow → ↑ intratubular pressure → ↓ GFR and",
        "marks": 0.75,
        "keywords": [
          "tubular",
          "obstruction",
          "detached",
          "dead",
          "sloughed",
          "cells"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r4",
        "label": "Tubular backleak : Injured tubular walls allow glomerular filtrate to leak back into the interstitium → ↑ interstitial pressure, interstitia",
        "marks": 0.75,
        "keywords": [
          "tubular",
          "backleak",
          "injured",
          "walls",
          "allow",
          "glomerular"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r5",
        "label": "Endothelial injury & vasoconstriction : Sublethal endothelial injury increases endothelin (vasoconstrictor) and decreases nitric oxide and p",
        "marks": 0.75,
        "keywords": [
          "endothelial",
          "injury",
          "vasoconstriction",
          "sublethal",
          "increases",
          "endothelin"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r6",
        "label": "Part (b) — Three Clinical Phases & Urinalysis Hallmark :",
        "marks": 3,
        "keywords": [
          "part",
          "three",
          "clinical",
          "phases",
          "urinalysis",
          "hallmark"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r7",
        "label": "1. Initiation phase (~36 hours) : Slight reduction in urine output from transient ↓ blood flow/GFR and rising BUN",
        "marks": 0.75,
        "keywords": [
          "initiation",
          "phase",
          "slight",
          "reduction",
          "urine",
          "output"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r8",
        "label": "2. Maintenance phase / oliguric crisis : Sustained oliguria (40–400 mL/day), salt and water overload, uraemia (↑ BUN/creatinine), hyperkalae",
        "marks": 1,
        "keywords": [
          "maintenance",
          "phase",
          "oliguric",
          "crisis",
          "sustained",
          "oliguria"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r9",
        "label": "3. Recovery phase : Steady polyuria (up to 3 L/day) with urinary water, Na⁺, and K⁺ loss → risk of hypokalaemia and increased susceptibility",
        "marks": 0.75,
        "keywords": [
          "recovery",
          "phase",
          "steady",
          "polyuria",
          "urinary",
          "water"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_4_r10",
        "label": "Hallmark urinalysis finding : Muddy brown granular casts",
        "marks": 0.5,
        "keywords": [
          "hallmark",
          "urinalysis",
          "finding",
          "muddy",
          "brown",
          "granular"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l1_2_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-2-glomerular-diseases-tubulointerstitial-d",
    "lectureTitle": "LEC 1 & 2: Glomerular Diseases, Tubulointerstitial Diseases & Pyelonephritis",
    "title": "(PBQ): Acute vs. Chronic Pyelonephritis and Drug-Induced TIN",
    "sourceTag": "UiTM URS · PAT LEC 1 & 2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 55-year-old diabetic woman presents with fever, flank pain, dysuria, and turbid urine containing neutrophil casts. Two years later, following repeated infections, she develops polyuria, nocturia, and slowly rising creatinine.\n(a) Describe the microscopic features of acute pyelonephritis (noting glomerular involvement) and list THREE serious complications of acute pyelonephritis. (3 M) (b) Contrast the gross and microscopic features of chronic pyelonephritis (2 M), and list THREE clinical or biopsy features of drug-induced acute hypersensitivity tubulointerstitial nephritis (1 M). (3 M)",
    "totalMarks": 11,
    "modelAnswer": "Part (a) — Acute Pyelonephritis Microscopy & Complications (3 M):\nMicroscopic features (1.5 M; 0.5 M each, max 1.5 M): Interstitial suppurative inflammation (abundant neutrophils) and interstitial oedema (0.5 M); neutrophilic tubulitis and intratubular aggregates of neutrophils (neutrophil casts) (0.5 M); glomeruli are usually spared / not affected (0.5 M).\nThree complications (0.5 M each = 1.5 M; any THREE): Papillary necrosis (usually bilateral; DM/sickle cell/obstruction); pyonephrosis; perinephric abscess; recurrent/chronic pyelonephritis; sepsis; acute renal failure (max 1.5 M).\nPart (b) — Chronic Pyelonephritis & Drug-Induced TIN (3 M):\nChronic pyelonephritis gross (1 M): Asymmetrically contracted kidneys with coarse granular surface, irregular corticomedullary scars, papillary blunting, and dilated, blunted calyces (1 M).\nChronic pyelonephritis microscopic (1 M): Chronic interstitial lymphocytic inflammation, interstitial fibrosis, tubular atrophy, dilated tubules with colloid casts (\"thyroidization of tubules\"), arteriosclerosis, and secondary glomerulosclerosis (1 M).\nDrug-induced acute hypersensitivity TIN (1 M; any THREE features): Onset 2–40 days after drug (penicillins, rifampicin, thiazides, NSAIDs); fever, rash, eosinophilia, leukocyturia/haematuria (absent nephrotic/nephritic syndrome); biopsy shows interstitial oedema, lymphocytes/macrophages, eosinophils, and tubulitis (1 M).",
    "rubric": [
      {
        "id": "urs_pat_l1_2_seq_5_r1",
        "label": "Part (a) — Acute Pyelonephritis Microscopy & Complications :",
        "marks": 3,
        "keywords": [
          "part",
          "acute",
          "pyelonephritis",
          "microscopy",
          "complications"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r2",
        "label": "Microscopic features : Interstitial suppurative inflammation (abundant neutrophils) and interstitial oedema ; neutrophilic tubulitis and int",
        "marks": 1.5,
        "keywords": [
          "microscopic",
          "features",
          "interstitial",
          "suppurative",
          "inflammation",
          "oedema"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r3",
        "label": "Three complications : Papillary necrosis (usually bilateral; DM/sickle cell/obstruction); pyonephrosis; perinephric abscess; recurrent/chron",
        "marks": 0.5,
        "keywords": [
          "three",
          "complications",
          "papillary",
          "necrosis",
          "pyonephrosis",
          "perinephric"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r4",
        "label": "Part (b) — Chronic Pyelonephritis & Drug-Induced TIN :",
        "marks": 3,
        "keywords": [
          "part",
          "chronic",
          "pyelonephritis",
          "drug-induced"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r5",
        "label": "Chronic pyelonephritis gross : Asymmetrically contracted kidneys with coarse granular surface, irregular corticomedullary scars, papillary b",
        "marks": 1,
        "keywords": [
          "chronic",
          "pyelonephritis",
          "gross",
          "asymmetrically",
          "contracted",
          "kidneys"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r6",
        "label": "Chronic pyelonephritis microscopic : Chronic interstitial lymphocytic inflammation, interstitial fibrosis, tubular atrophy, dilated tubules ",
        "marks": 1,
        "keywords": [
          "chronic",
          "pyelonephritis",
          "microscopic",
          "interstitial",
          "lymphocytic",
          "inflammation"
        ]
      },
      {
        "id": "urs_pat_l1_2_seq_5_r7",
        "label": "Drug-induced acute hypersensitivity TIN : Onset 2–40 days after drug (penicillins, rifampicin, thiazides, NSAIDs); fever, rash, eosinophilia",
        "marks": 1,
        "keywords": [
          "drug-induced",
          "acute",
          "hypersensitivity",
          "onset",
          "days",
          "after"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "MTF 1",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding hyponatraemia and its clinical classification:",
    "statements": [
      {
        "id": "urs_pat_l3_5_mtf_1_a",
        "label": "A",
        "text": "Serum sodium concentration below 135 mmol/L defines hyponatraemia.",
        "isTrue": true,
        "rationale": "Hyponatraemia is defined as serum Na⁺ < 135 mmol/L."
      },
      {
        "id": "urs_pat_l3_5_mtf_1_b",
        "label": "B",
        "text": "Pseudohyponatraemia is characterised by increased plasma osmolality due to hypertriglyceridaemia or hyperproteinaemia.",
        "isTrue": false,
        "trapWord": "increased\" plasma osmolality — that describes hypertonic hyponatraemia, not pseudohyponatraemia",
        "rationale": "Pseudohyponatraemia has normal plasma osmolality (280–295 mosm/kg); large lipid or protein molecules displace plasma water, and dilution during indirect ion-selective electrode (ISE) measurement yields an artificially low Na⁺."
      },
      {
        "id": "urs_pat_l3_5_mtf_1_c",
        "label": "C",
        "text": "In hypertonic hyponatraemia caused by hyperglycaemia, water shifts from the intracellular fluid (ICF) to the extracellular fluid (ECF) by osmosis.",
        "isTrue": true,
        "rationale": "Osmotically active solutes (glucose, mannitol) increase plasma osmolality, drawing water from ICF into ECF and causing dilutional hyponatraemia."
      },
      {
        "id": "urs_pat_l3_5_mtf_1_d",
        "label": "D",
        "text": "In hypovolaemic hyponatraemia due to extra-renal salt loss such as vomiting or diarrhoea, urine sodium is typically > 20 mmol/L.",
        "isTrue": false,
        "trapWord": "> 20 mmol/L\" swaps renal with extra-renal urinary sodium thresholds",
        "rationale": "Extra-renal salt losses (vomiting, diarrhoea, burns, sweating) have urine Na⁺ < 10 mmol/L because intact kidneys conserve sodium; urine Na⁺ > 20 mmol/L indicates renal salt loss (diuretics, salt-wasting nephropathy, Addison's disease)."
      },
      {
        "id": "urs_pat_l3_5_mtf_1_e",
        "label": "E",
        "text": "Syndrome of Inappropriate ADH (SIADH) is characterised by euvolaemia, plasma osmolality < 285 mmol/kg, and urine sodium > 20 mmol/L.",
        "isTrue": true,
        "rationale": "Diagnostic criteria for SIADH include serum Na⁺ < 135 mmol/L, low plasma osmolality (< 285 mmol/kg), urine Na⁺ > 20 mmol/L, inappropriately concentrated urine (urine osmolality > serum osmolality), euvolaemia, and normal thyroid, adrenal, renal, and liver function."
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "MTF 2",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding hypernatraemia and sodium-water regulation:",
    "statements": [
      {
        "id": "urs_pat_l3_5_mtf_2_a",
        "label": "A",
        "text": "Sodium is the predominant cation in the extracellular fluid and the main determinant of plasma osmolality.",
        "isTrue": true,
        "rationale": "Na⁺ is the predominant ECF cation, the main determinant of plasma osmolality, and total body Na⁺ content determines ECF volume."
      },
      {
        "id": "urs_pat_l3_5_mtf_2_b",
        "label": "B",
        "text": "Hypernatraemia is defined as serum sodium > 145 mmol/L and is more common than hyponatraemia.",
        "isTrue": false,
        "trapWord": "more common\" reverses the relative clinical frequency",
        "rationale": "Serum Na⁺ > 145 mmol/L defines hypernatraemia, but it is less common than hyponatraemia."
      },
      {
        "id": "urs_pat_l3_5_mtf_2_c",
        "label": "C",
        "text": "Pure water loss due to neurogenic or nephrogenic diabetes insipidus typically presents with urine osmolality < 800 mosmol/kg.",
        "isTrue": true,
        "rationale": "Renal pure water loss (neurogenic or nephrogenic diabetes insipidus) impairs urine concentration, resulting in urine osmolality < 800 mosmol/kg."
      },
      {
        "id": "urs_pat_l3_5_mtf_2_d",
        "label": "D",
        "text": "Extra-renal pure water loss from fever or inadequate water access typically produces urine osmolality > 800 mosmol/kg.",
        "isTrue": true,
        "rationale": "In extra-renal water loss (insensible loss, fever, hyperventilation, oesophageal obstruction, thirst centre lesions), intact kidneys maximally concentrate urine to > 800 mosmol/kg."
      },
      {
        "id": "urs_pat_l3_5_mtf_2_e",
        "label": "E",
        "text": "Neurological complications of hypernatraemia arise from brain swelling and cerebral demyelination.",
        "isTrue": false,
        "trapWord": "brain swelling and cerebral demyelination\" — swapped from hyponatraemia",
        "rationale": "Hypernatraemia causes significant brain shrinkage, producing mechanical traction on cerebral vasculature and leading to cerebral haemorrhages (seizures, permanent brain damage). Brain swelling/demyelination is a complication of hyponatraemia."
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "MTF 3",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding potassium homeostasis, hypokalaemia, and hyperkalaemia:",
    "statements": [
      {
        "id": "urs_pat_l3_5_mtf_3_a",
        "label": "A",
        "text": "Approximately 98% of total body potassium resides in the intracellular fluid, while normal ECF potassium is 3.5–5.0 mmol/L.",
        "isTrue": true,
        "rationale": "ICF holds ~98% of body K⁺ (ECF ~2%), and normal ECF K⁺ is 3.5–5.0 mmol/L."
      },
      {
        "id": "urs_pat_l3_5_mtf_3_b",
        "label": "B",
        "text": "Insulin, β₂-adrenergic agonists, and alkalosis promote potassium shift from the extracellular fluid into cells.",
        "isTrue": true,
        "rationale": "Insulin, β₂-adrenergic stimulation (e.g., salbutamol), and alkalosis drive K⁺ intracellularly, causing transcellular hypokalaemia."
      },
      {
        "id": "urs_pat_l3_5_mtf_3_c",
        "label": "C",
        "text": "Diarrhoea, villous adenoma of the colon, and enterocutaneous fistula cause hypokalaemia with urinary potassium > 20 mmol/L.",
        "isTrue": false,
        "trapWord": "> 20 mmol/L\" confuses extra-renal with renal K⁺ wasting",
        "rationale": "Extra-renal GI losses (diarrhoea, purgative abuse, villous adenoma, enterocutaneous fistula, vomiting) cause hypokalaemia with urinary [K⁺] < 20 mmol/L; urinary [K⁺] > 20 mmol/L indicates renal K⁺ loss (diuretics, mineralocorticoid excess, nephrotoxic drugs)."
      },
      {
        "id": "urs_pat_l3_5_mtf_3_d",
        "label": "D",
        "text": "Delayed separation of serum, haemolysis, EDTA contamination, and marked thrombocytosis can cause pseudohyperkalaemia.",
        "isTrue": true,
        "rationale": "All four are classic causes of pseudohyperkalaemia that must be excluded before diagnosing true hyperkalaemia."
      },
      {
        "id": "urs_pat_l3_5_mtf_3_e",
        "label": "E",
        "text": "Hyperkalaemia lowers resting membrane potential, shortens the cardiac action potential, and produces tall T waves, loss of P waves, and abnormal QRS complexes on ECG.",
        "isTrue": true,
        "rationale": "Hyperkalaemia lowers resting membrane potential, shortens cardiac action potential, increases speed of repolarisation, and can progress to fatal ventricular fibrillation or cardiac arrest."
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "MTF 4",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding principles of acid-base balance and metabolic acidosis:",
    "statements": [
      {
        "id": "urs_pat_l3_5_mtf_4_a",
        "label": "A",
        "text": "The carbonic acid/bicarbonate buffer pair is the major extracellular buffer system, accounting for about 50% of total buffering.",
        "isTrue": true,
        "rationale": "Carbonic acid/bicarbonate is the major ECF buffer system (~50% of total buffering), acting immediately alongside intracellular proteins, haemoglobin, and phosphate."
      },
      {
        "id": "urs_pat_l3_5_mtf_4_b",
        "label": "B",
        "text": "Respiratory regulation eliminates approximately 15,000 mmol/day of volatile acid (CO₂) within minutes to hours, whereas renal regulation handles about 70 mmol/day of fixed non-volatile acids over hours to days.",
        "isTrue": true,
        "rationale": "Lungs excrete ~15,000 mmol/day of volatile acid (CO₂), while kidneys excrete H⁺ and replenish HCO₃⁻ to clear ~70 mmol/day of fixed non-volatile acids (e.g., ketoacids, lactic acid)."
      },
      {
        "id": "urs_pat_l3_5_mtf_4_c",
        "label": "C",
        "text": "In simple acid-base disorders, the direction of the compensatory response is always opposite to that of the initial primary change.",
        "isTrue": false,
        "trapWord": "opposite\" directly contradicts the compensation rule",
        "rationale": "The direction of the compensatory response is always the same as the initial change (e.g., ↓ HCO₃⁻ in metabolic acidosis triggers ↓ PCO₂ via hyperventilation) to preserve the [HCO₃⁻]/PCO₂ ratio."
      },
      {
        "id": "urs_pat_l3_5_mtf_4_d",
        "label": "D",
        "text": "Using the formula AG = ([Na⁺] + [K⁺]) − ([Cl⁻] + [HCO₃⁻]), the typical serum anion gap reference range is 8–16 mmol/L.",
        "isTrue": true,
        "rationale": "In Lec 4, AG = ([Na⁺] + [K⁺]) − ([Cl⁻] + [HCO₃⁻]) with a typical reference range of 8–16 mmol/L."
      },
      {
        "id": "urs_pat_l3_5_mtf_4_e",
        "label": "E",
        "text": "Chronic diarrhoea, renal tubular acidosis (RTA), and carbonic anhydrase inhibitors (acetazolamide) cause high anion gap metabolic acidosis.",
        "isTrue": false,
        "trapWord": "high anion gap\" — swapped with MUDPILES causes",
        "rationale": "Chronic diarrhoea, RTA, and carbonic anhydrase inhibitors cause normal anion gap (hyperchloraemic) metabolic acidosis because Cl⁻ is reabsorbed to replace lost HCO₃⁻ and maintain electroneutrality."
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "MTF 5",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding respiratory acidosis and alkalotic disorders:",
    "statements": [
      {
        "id": "urs_pat_l3_5_mtf_5_a",
        "label": "A",
        "text": "Compensation of simple acid-base disorders returns arterial pH towards normal but never to normal, with the exception of chronic respiratory alkalosis.",
        "isTrue": true,
        "rationale": "Compensation is typically partial (returning pH towards, not to, normal); chronic respiratory alkalosis is the notable exception where complete compensation can occur."
      },
      {
        "id": "urs_pat_l3_5_mtf_5_b",
        "label": "B",
        "text": "Elevated PCO₂ in respiratory acidosis is primarily caused by increased endogenous CO₂ production rather than hypoventilation.",
        "isTrue": false,
        "rationale": "Increases in PCO₂ in respiratory acidosis are always due to hypoventilation, not increased CO₂ production, because normal lungs have an excellent capacity to excrete excess CO₂. (Trap phrase: \"increased endogenous CO₂ production rather than hypoventilation\".)"
      },
      {
        "id": "urs_pat_l3_5_mtf_5_c",
        "label": "C",
        "text": "Prolonged vomiting causes metabolic alkalosis solely through direct loss of gastric hydrogen ions, without involving aldosterone or chloride depletion.",
        "isTrue": false,
        "trapWord": "solely",
        "rationale": "Prolonged vomiting causes metabolic alkalosis via three additive mechanisms: (1) direct gastric H⁺ loss, (2) volume depletion triggering aldosterone-mediated Na⁺ reabsorption in exchange for H⁺ excretion, and (3) Cl⁻ depletion limiting renal HCO₃⁻ excretion to maintain electroneutrality."
      },
      {
        "id": "urs_pat_l3_5_mtf_5_d",
        "label": "D",
        "text": "In metabolic and respiratory alkalosis, H⁺ dissociates from albumin, increasing calcium binding to albumin and lowering ionized calcium levels, which causes paraesthesia and tetany.",
        "isTrue": true,
        "rationale": "Alkalosis promotes H⁺ dissociation from albumin → increased Ca²⁺ binding to albumin → reduced ionized Ca²⁺ → circumoral paraesthesia, muscle cramps, and tetany."
      },
      {
        "id": "urs_pat_l3_5_mtf_5_e",
        "label": "E",
        "text": "Status asthmaticus is a classic cause of respiratory alkalosis rather than respiratory acidosis.",
        "isTrue": false,
        "rationale": "Asthma (mild/moderate) causes respiratory alkalosis via hyperventilation, explicitly excluding status asthmaticus (which causes hypoventilation and respiratory acidosis). (Trap phrase: \"Status asthmaticus\".)"
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely mechanism explaining his reported serum  — Displacement of plasma water by lipids amp",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man with poorly controlled hyperlipidaemia undergoes routine blood testing. His serum appears markedly turbid and milky (\"lipaemic\"), with a serum Na⁺ of 124 mmol/L, serum triglycerides of 28 mmol/L, and a measured plasma osmolality of 288 mosm/kg (reference: 280–295 mosm/kg). He is completely asymptomatic and clinically euvolaemic.",
    "question": "The MOST likely mechanism explaining his reported serum sodium result is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Osmotic shift of water from intracellular to extracellular space",
        "rationale": "Osmotic water shift from ICF to ECF causes hypertonic hyponatraemia (plasma osmolality > 295 mosm/kg), seen in hyperglycaemia or mannitol infusion."
      },
      {
        "letter": "B",
        "text": "Inappropriate non-osmotic secretion of antidiuretic hormone",
        "rationale": "SIADH produces hypotonic hyponatraemia (plasma osmolality < 285 mmol/kg), not isotonic pseudohyponatraemia."
      },
      {
        "letter": "C",
        "text": "Excessive renal sodium wasting from proximal tubular dysfunction",
        "rationale": "Renal salt wasting causes hypovolaemic hypotonic hyponatraemia with low plasma osmolality and urine Na⁺ > 20 mmol/L."
      },
      {
        "letter": "D",
        "text": "Displacement of plasma water by lipids amplified by indirect ISE sample dilution",
        "rationale": "Severe hypertriglyceridaemia (or hyperproteinaemia) reduces the aqueous fraction of plasma by displacing water; when diluted during indirect ion-selective electrode (ISE) analysis, this yields artificially low Na⁺ with normal plasma osmolality (pseudohyponatraemia)."
      }
    ],
    "clinicalPearl": "Always check plasma osmolality and inspect serum for lipaemia or hyperproteinaemia before treating asymptomatic hyponatraemia."
  },
  {
    "id": "urs_pat_l3_5_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely initial mechanism responsible for his lo — Osmotic movement of water from the intrace",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old man with type 1 diabetes mellitus presents to the emergency department with polyuria, abdominal pain, and deep rapid breathing. Laboratory tests reveal blood glucose of 38 mmol/L, serum Na⁺ of 126 mmol/L, and plasma osmolality of 312 mosm/kg (reference: 280–295 mosm/kg).",
    "question": "The MOST likely initial mechanism responsible for his low serum sodium concentration is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Osmotic movement of water from the intracellular fluid into the extracellular fluid",
        "rationale": "Severe hyperglycaemia (or mannitol) adds osmotically active solutes to plasma, raising plasma osmolality and drawing water out of the ICF into the ECF by osmosis (dilutional hypertonic hyponatraemia), followed by osmotic diuresis."
      },
      {
        "letter": "B",
        "text": "Direct aldosterone-mediated renal sodium excretion",
        "rationale": "Aldosterone promotes Na⁺ reabsorption, not excretion."
      },
      {
        "letter": "C",
        "text": "Impaired free-water excretion due to ectopic ADH secretion",
        "rationale": "SIADH causes hypotonic hyponatraemia (low plasma osmolality < 285 mmol/kg), whereas this patient has elevated plasma osmolality (312 mosm/kg)."
      },
      {
        "letter": "D",
        "text": "Reduced fraction of plasma water displaced by circulating ketone bodies",
        "rationale": "Displacement of plasma water occurs with large macromolecules (triglycerides, proteins) causing isotonic pseudohyponatraemia, not hypertonic hyponatraemia."
      }
    ],
    "clinicalPearl": "Hyponatraemia accompanied by high plasma osmolality (> 295 mosm/kg) defines hypertonic hyponatraemia, classically due to hyperglycaemia or mannitol."
  },
  {
    "id": "urs_pat_l3_5_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely diagnosis is — Syndrome of Inappropriate ADH (SIADH)",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 63-year-old heavy smoker with a newly diagnosed bronchogenic carcinoma presents with lethargy and mild confusion. On examination, he has normal skin turgor, no peripheral oedema, and normal blood pressure. Investigations show serum Na⁺ 122 mmol/L, plasma osmolality 260 mmol/kg, urine osmolality 510 mosm/kg, urine Na⁺ 48 mmol/L, and normal renal, thyroid, liver, and adrenal function tests.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Psychogenic polydipsia",
        "rationale": "Psychogenic polydipsia causes maximally dilute urine (low urine osmolality), not inappropriately concentrated urine (510 mosm/kg > plasma osmolality)."
      },
      {
        "letter": "B",
        "text": "Syndrome of Inappropriate ADH (SIADH)",
        "rationale": "The patient meets all diagnostic criteria for SIADH: serum Na⁺ < 135 mmol/L, plasma osmolality < 285 mmol/kg, urine Na⁺ > 20 mmol/L, urine osmolality > serum osmolality, euvolaemia, and normal thyroid/adrenal/renal/liver function; CA bronchus is a classic cause of ectopic ADH secretion."
      },
      {
        "letter": "C",
        "text": "Hypervolaemic hyponatraemia",
        "rationale": "Hypervolaemic hyponatraemia presents with oedema (CHF, cirrhosis, renal disease), whereas this patient is euvolaemic."
      },
      {
        "letter": "D",
        "text": "Hypovolaemic hyponatraemia from extra-renal loss",
        "rationale": "Extra-renal salt loss presents with hypovolaemia and urine Na⁺ < 10 mmol/L."
      }
    ],
    "clinicalPearl": "Ectopic ADH secretion from bronchogenic carcinoma causes euvolaemic hypotonic hyponatraemia with inappropriately concentrated urine and natriuresis (urine Na⁺ > 20 mmol/L)."
  },
  {
    "id": "urs_pat_l3_5_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely pathophysiological sequence causing his  — Decreased effective ECF volume activating",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 66-year-old man with decompensated congestive heart failure presents with worsening bilateral leg oedema, ascites, and dyspnoea. His serum Na⁺ is 127 mmol/L and plasma osmolality is 268 mosm/kg.",
    "question": "The MOST likely pathophysiological sequence causing his hyponatraemia is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Pure sodium depletion with secondary water loss exceeding sodium loss",
        "rationale": "Sodium depletion with ECF water loss causes hypovolaemic hyponatraemia, not an oedematous hypervolaemic state."
      },
      {
        "letter": "B",
        "text": "Increased plasma oncotic pressure drawing interstitial water into the circulation",
        "rationale": "Oedematous states involve decreased oncotic pressure (cirrhosis/renal disease) or increased hydrostatic pressure (CHF), shifting fluid into the interstitium, not into the circulation."
      },
      {
        "letter": "C",
        "text": "Decreased effective ECF volume activating RAS and ADH with water retention exceeding sodium retention",
        "rationale": "In CHF, reduced cardiac output lowers renal perfusion and effective ECF volume, triggering ADH release and RAS activation (secondary hyperaldosteronism), causing combined Na⁺ and H₂O retention where water volume expands disproportionately to sodium content (H₂O > Na⁺)."
      },
      {
        "letter": "D",
        "text": "Primary adrenal insufficiency causing renal sodium wasting and volume expansion",
        "rationale": "Primary adrenal insufficiency (Addison's disease) causes hypovolaemic hyponatraemia due to mineralocorticoid deficiency and renal Na⁺ loss."
      }
    ],
    "clinicalPearl": "Hypervolaemic hyponatraemia in CHF, cirrhosis, and renal disease reflects combined sodium and water excess with disproportionate water retention driven by low effective circulating volume."
  },
  {
    "id": "urs_pat_l3_5_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely mechanism underlying her hypernatraemia  — Renal pure water loss due to neurogenic di",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 39-year-old woman who underwent pituitary surgery 3 days ago develops intense thirst and passes 6.5 L of pale urine over 24 hours. Laboratory investigations reveal serum Na⁺ of 154 mmol/L, elevated serum osmolality, and a urine osmolality of 180 mosm/kg.",
    "question": "The MOST likely mechanism underlying her hypernatraemia is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Iatrogenic sodium excess from hypertonic saline infusion",
        "rationale": "Iatrogenic sodium excess (IV NaHCO₃ or hypertonic saline) causes hypernatraemia via solute loading rather than massive hypotonic polyuria after pituitary surgery."
      },
      {
        "letter": "B",
        "text": "Combined sodium and water loss from osmotic diuresis",
        "rationale": "Osmotic diuresis (e.g., hyperglycaemia) causes combined Na⁺ and H₂O loss (H₂O > Na⁺) with elevated urine osmolality from osmotically active solutes."
      },
      {
        "letter": "C",
        "text": "Extra-renal pure water loss with maximally concentrated urine",
        "rationale": "Extra-renal pure water loss (e.g., fever, inadequate access to water) stimulates intact ADH secretion and produces maximally concentrated urine (urine osmolality > 800 mosmol/kg)."
      },
      {
        "letter": "D",
        "text": "Renal pure water loss due to neurogenic diabetes insipidus",
        "rationale": "Pituitary/hypothalamic injury causes neurogenic diabetes insipidus, resulting in renal pure water loss characterized by hypernatraemia (> 145 mmol/L) and dilute urine (urine osmolality < 800 mosmol/kg)."
      }
    ],
    "clinicalPearl": "In pure-water-loss hypernatraemia, urine osmolality < 800 mosmol/kg points to renal loss (diabetes insipidus), whereas > 800 mosmol/kg indicates extra-renal loss."
  },
  {
    "id": "urs_pat_l3_5_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST accurate interpretation of her urinary potassiu — Appropriate renal potassium conservation c",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old woman presents with generalized muscle weakness, constipation, and polyuria after 10 days of profuse watery diarrhoea. Her serum K⁺ is 2.6 mmol/L, and a spot urinary potassium concentration is 11 mmol/L.",
    "question": "The MOST accurate interpretation of her urinary potassium result is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Appropriate renal potassium conservation consistent with extra-renal loss",
        "rationale": "Urinary [K⁺] < 20 mmol/L indicates intact renal K⁺ conservation and points to extra-renal GI loss (diarrhoea, purgative abuse, villous adenoma, enterocutaneous fistula), decreased K⁺ intake, or transcellular shift."
      },
      {
        "letter": "B",
        "text": "Proof of transcellular potassium shift secondary to hyperkalaemic acidosis",
        "rationale": "Acidosis shifts K⁺ out of cells causing hyperkalaemia, not hypokalaemia; moreover, this patient has clear GI loss from profuse diarrhoea."
      },
      {
        "letter": "C",
        "text": "Inappropriate renal potassium wasting consistent with primary hyperaldosteronism",
        "rationale": "Primary hyperaldosteronism (Conn's syndrome) causes renal K⁺ wasting with urinary [K⁺] > 20 mmol/L."
      },
      {
        "letter": "D",
        "text": "Evidence of loop diuretic–induced distal tubular potassium excretion",
        "rationale": "Loop and thiazide diuretics cause renal K⁺ loss with urinary [K⁺] > 20 mmol/L."
      }
    ],
    "clinicalPearl": "Urinary [K⁺] < 20 mmol/L distinguishes extra-renal loss, poor intake, or transcellular shift from renal K⁺ wasting (> 20 mmol/L)."
  },
  {
    "id": "urs_pat_l3_5_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "Which of the following ECG and electrophysiological find — Shortened cardiac action potential with ta",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old man with advanced chronic renal failure misses two consecutive haemodialysis sessions and arrives in the emergency department with palpitations and profound weakness. His serum K⁺ is 7.2 mmol/L.",
    "question": "Which of the following ECG and electrophysiological findings is MOST characteristic of this condition?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Prolonged cardiac action potential with prominent U waves",
        "rationale": "Prominent U waves and prolonged repolarisation are not features of hyperkalaemia; hyperkalaemia shortens the cardiac action potential."
      },
      {
        "letter": "B",
        "text": "Shortened cardiac action potential with tall T waves, loss of P waves, and abnormal QRS complexes",
        "rationale": "Hyperkalaemia lowers resting membrane potential, shortens the cardiac action potential, and increases the speed of repolarisation, manifesting on ECG as tall T waves, loss of P waves, and abnormal QRS complexes, risking fatal ventricular fibrillation or cardiac arrest."
      },
      {
        "letter": "C",
        "text": "Elevated resting membrane potential with flattened T waves",
        "rationale": "Hyperkalaemia lowers resting membrane potential and causes tall (peaked) T waves, not flattened T waves."
      },
      {
        "letter": "D",
        "text": "Slowed speed of repolarisation with shortened PR interval",
        "rationale": "Hyperkalaemia increases the speed of repolarisation rather than slowing it."
      }
    ],
    "clinicalPearl": "Hyperkalaemia shortens the cardiac action potential and produces tall T waves, loss of P waves, and abnormal QRS complexes that can rapidly degenerate into ventricular fibrillation."
  },
  {
    "id": "urs_pat_l3_5_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely explanation for this laboratory result i — Pseudohyperkalaemia due to thrombocytosis",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An asymptomatic 42-year-old woman with essential thrombocythaemia (platelet count 1,150 × 10⁹/L) has a routine outpatient serum K⁺ reported as 6.3 mmol/L. Her renal profile, plasma glucose, and 12-lead ECG are completely normal, and the blood tube sat at room temperature for several hours before centrifugation.",
    "question": "The MOST likely explanation for this laboratory result is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Acute transcellular shift from diabetic ketoacidosis",
        "rationale": "Her plasma glucose is normal, ruling out diabetic ketoacidosis."
      },
      {
        "letter": "B",
        "text": "Excessive oral potassium ingestion",
        "rationale": "Oral potassium intake is a rare cause of hyperkalaemia when renal function is normal."
      },
      {
        "letter": "C",
        "text": "Pseudohyperkalaemia due to thrombocytosis and delayed serum separation",
        "rationale": "Marked thrombocytosis (or leucocytosis), delayed separation of serum, haemolysis, and EDTA contamination release intracellular K⁺ in vitro, producing pseudohyperkalaemia in an asymptomatic patient with a normal ECG."
      },
      {
        "letter": "D",
        "text": "Mineralocorticoid deficiency from Addison's disease",
        "rationale": "Addison's disease causes true hyperkalaemia (and hyponatraemia) via hypoaldosteronism, typically with symptoms and ECG changes at K⁺ 6.3 mmol/L."
      }
    ],
    "clinicalPearl": "Always exclude pseudohyperkalaemia (haemolysis, delayed separation, EDTA contamination, leucocytosis/thrombocytosis) when severe hyperkalaemia occurs with a normal ECG and normal renal function."
  },
  {
    "id": "urs_pat_l3_5_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely biochemical classification and toxic met — High anion gap metabolic acidosis (AG 32.2",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 35-year-old mechanic is brought to the emergency department confused and drowsy after accidentally ingesting radiator coolant (antifreeze). His arterial blood gas shows pH 7.16 (7.35–7.45), PCO₂ 24 mmHg (35–45 mmHg), and HCO₃⁻ 11 mmol/L (22–28 mmol/L). Serum electrolytes reveal Na⁺ 139 mmol/L, K⁺ 5.2 mmol/L, and Cl⁻ 101 mmol/L (reference anion gap: 8–16 mmol/L).",
    "question": "The MOST likely biochemical classification and toxic metabolites responsible are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Uncompensated respiratory acidosis due to acetaldehyde and acetic acid",
        "rationale": "Acetaldehyde and acetic acid are breakdown products of paraldehyde, and the patient's low PCO₂ (24 mmHg) represents respiratory compensation for metabolic acidosis, not respiratory acidosis."
      },
      {
        "letter": "B",
        "text": "Normal anion gap metabolic acidosis (AG 12.2 mmol/L) due to bicarbonate wasting",
        "rationale": "The calculated anion gap is 32.2 mmol/L (high), not normal."
      },
      {
        "letter": "C",
        "text": "High anion gap metabolic acidosis (AG 32.2 mmol/L) due to formaldehyde and formic acid",
        "rationale": "Formaldehyde and formic acid are toxic hepatic metabolites of methanol (industrial solvents, home-distilled spirits), not ethylene glycol."
      },
      {
        "letter": "D",
        "text": "High anion gap metabolic acidosis (AG 32.2 mmol/L) due to glycolic and oxalic acids",
        "rationale": "AG = ([Na⁺] + [K⁺]) − ([Cl⁻] + [HCO₃⁻]) = (139 + 5.2) − (101 + 11) = 144.2 − 112 = 32.2 mmol/L (> 16 mmol/L, high anion gap). Antifreeze contains ethylene glycol, which is metabolised to glycolic and oxalic acids (and also promotes lactic acid production)."
      }
    ],
    "clinicalPearl": "Remember MUDPILES for high anion gap metabolic acidosis — ethylene glycol (antifreeze) forms glycolic and oxalic acids, whereas methanol forms formaldehyde and formic acid. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely reason his serum chloride is elevated wh — Increased renal chloride reabsorption repl",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 51-year-old man with a high-output enterocutaneous intestinal fistula presents with deep, rapid breathing. His ABG shows pH 7.24, PCO₂ 28 mmHg, and HCO₃⁻ 13 mmol/L, with serum Na⁺ 137 mmol/L, K⁺ 3.1 mmol/L, and Cl⁻ 115 mmol/L (AG = 12.1 mmol/L; reference 8–16 mmol/L).",
    "question": "The MOST likely reason his serum chloride is elevated while his anion gap remains normal is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Increased renal chloride reabsorption replacing lost bicarbonate to maintain electroneutrality",
        "rationale": "Intestinal fistulae, severe diarrhoea, renal tubular acidosis (RTA), and carbonic anhydrase inhibitors (acetazolamide) cause direct HCO₃⁻ loss; Cl⁻ takes its place to maintain electroneutrality, resulting in hyperchloraemic normal anion gap metabolic acidosis (AG 12.1 mmol/L)."
      },
      {
        "letter": "B",
        "text": "Accumulation of unmeasured sulphate and phosphate ions from impaired renal acid excretion",
        "rationale": "Retention of sulphates and phosphates occurs in uraemia of renal failure, which produces a high anion gap metabolic acidosis."
      },
      {
        "letter": "C",
        "text": "Direct inhibition of distal tubular potassium secretion by intestinal secretions",
        "rationale": "Extra-renal GI fluid loss causes hypokalaemia (K⁺ 3.1 mmol/L here), not inhibited K⁺ secretion."
      },
      {
        "letter": "D",
        "text": "Consumption of serum bicarbonate buffering excess endogenous ketoacids",
        "rationale": "Buffering excess ketoacids consumes HCO₃⁻ and raises unmeasured anions, producing a high anion gap metabolic acidosis."
      }
    ],
    "clinicalPearl": "Whenever HCO₃⁻ is lost directly via the GI tract or kidneys (RTA/acetazolamide), Cl⁻ rises to preserve electroneutrality — producing hyperchloraemic normal anion gap metabolic acidosis. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST accurate explanation for this mixed acid-base p — Salicylates directly stimulate the respira",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 20-year-old woman is brought to the emergency department 4 hours after ingesting a large overdose of aspirin tablets. Her serum salicylate concentration is 52 mg/dL (toxicity > 30 mg/dL). She is hyperventilating, and her ABG shows both low PCO₂ and low HCO₃⁻ with an elevated anion gap.",
    "question": "The MOST accurate explanation for this mixed acid-base picture is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Salicylates induce severe vomiting leading to metabolic alkalosis with respiratory compensation",
        "rationale": "Salicylate toxicity causes metabolic acidosis (often mixed with respiratory alkalosis), not metabolic alkalosis."
      },
      {
        "letter": "B",
        "text": "Salicylates directly stimulate the respiratory centre while accumulating as acidic ions and promoting organic acid production",
        "rationale": "At concentrations > 30 mg/dL, salicylate directly stimulates the respiratory centre (increasing rate and depth of breathing → ↓ PCO₂ → respiratory alkalosis) while acting as an acidic ion and altering peripheral metabolism to generate organic acids (high anion gap metabolic acidosis)."
      },
      {
        "letter": "C",
        "text": "Salicylates block carbonic anhydrase in the proximal tubule while causing pulmonary oedema",
        "rationale": "Carbonic anhydrase inhibition is the mechanism of acetazolamide (normal anion gap metabolic acidosis), not salicylates."
      },
      {
        "letter": "D",
        "text": "Salicylates depress the medullary respiratory centre while causing proximal tubular bicarbonate loss",
        "rationale": "Salicylates stimulate (not depress) the respiratory centre, and they cause high anion gap metabolic acidosis rather than proximal tubular HCO₃⁻ wasting."
      }
    ],
    "clinicalPearl": "Salicylate toxicity (> 30 mg/dL) classically presents either as a simple high anion gap metabolic acidosis or a mixed respiratory alkalosis and metabolic acidosis. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely primary physiological defect and compens — Hypoventilation causing hypercapnia with p",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 69-year-old man with severe chronic obstructive airway disease (emphysema) presents with worsening dyspnoea, headache, warm extremities with a bounding pulse, papilloedema, a flapping tremor, and progressive drowsiness. His ABG shows pH 7.27 (7.35–7.45), PCO₂ 68 mmHg (35–45 mmHg), and HCO₃⁻ 31 mmol/L (22–28 mmol/L).",
    "question": "The MOST likely primary physiological defect and compensatory response are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Acute uncompensated respiratory acidosis without renal bicarbonate generation",
        "rationale": "His elevated HCO₃⁻ (31 mmol/L > 28 mmol/L) confirms active renal compensation (not uncompensated), though pH remains < 7.35 (partially compensated)."
      },
      {
        "letter": "B",
        "text": "Increased endogenous CO₂ production with respiratory hyperventilation",
        "rationale": "Increased PCO₂ in respiratory acidosis is always due to hypoventilation, never increased CO₂ production, because healthy lungs have an excellent capacity to excrete excess CO₂."
      },
      {
        "letter": "C",
        "text": "Hypoventilation causing hypercapnia with partial renal compensation via increased HCO₃⁻",
        "rationale": "Airway obstruction causes hypoventilation and CO₂ retention (↑ PCO₂ → peripheral vasodilation, bounding pulse, headache, papilloedema, and late signs of flapping tremor and drowsiness); kidneys compensate by generating HCO₃⁻ (one HCO₃⁻ generated for every H⁺ produced), partially restoring pH towards normal."
      },
      {
        "letter": "D",
        "text": "Primary metabolic alkalosis with compensatory hypoventilation",
        "rationale": "His pH is acidaemic (7.27 < 7.35), confirming primary respiratory acidosis rather than metabolic alkalosis."
      }
    ],
    "clinicalPearl": "Hypercapnia in respiratory acidosis is always due to hypoventilation, and late clinical signs include flapping tremor, drowsiness, and coma. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "Select the SINGLE best answer. — Volume depletion activating aldosterone-me",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 6-week-old male infant with pyloric stenosis presents with persistent projectile non-bilious vomiting for 5 days, dehydration, and lethargy. His ABG reveals pH 7.54, PCO₂ 49 mmHg, and HCO₃⁻ 40 mmol/L, with low serum Cl⁻ and K⁺. Besides direct gastric H⁺ loss, which additional renal mechanisms MOST directly sustain his metabolic alkalosis?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Decreased aldosterone secretion causing Na⁺ wasting and retention of H⁺ ions",
        "rationale": "Volume depletion stimulates (increases) aldosterone secretion, promoting H⁺ excretion rather than retention."
      },
      {
        "letter": "B",
        "text": "Increased glomerular filtration of Cl⁻ enhancing proximal tubular HCO₃⁻ excretion",
        "rationale": "Cl⁻ depletion limits (not enhances) renal HCO₃⁻ excretion because negative charges are needed to balance cations."
      },
      {
        "letter": "C",
        "text": "Suppression of the Na⁺-H⁺ transporter in the renal tubule preventing acid secretion",
        "rationale": "Aldosterone increases Na⁺ reabsorption exchanged for H⁺ across the Na⁺-H⁺ transporter, increasing renal H⁺ loss."
      },
      {
        "letter": "D",
        "text": "Volume depletion activating aldosterone-mediated H⁺ excretion and Cl⁻ depletion limiting HCO₃⁻ excretion",
        "rationale": "Prolonged vomiting sustains metabolic alkalosis via three additive mechanisms: (1) direct loss of gastric H⁺, (2) volume depletion stimulating aldosterone to reabsorb Na⁺ in exchange for H⁺ excretion, and (3) Cl⁻ depletion limiting renal HCO₃⁻ excretion to maintain electroneutrality."
      }
    ],
    "clinicalPearl": "In persistent vomiting, the kidney's overriding priority becomes electrolyte and water retention—volume contraction (aldosterone) and hypochloraemia lock in the metabolic alkalosis. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "Which mechanism BEST explains how hypokalaemia directly  — Transcellular exchange of intracellular K⁺",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old woman taking high-dose loop diuretics for oedema develops severe hypokalaemia (serum K⁺ 2.4 mmol/L) alongside metabolic alkalosis (pH 7.52, HCO₃⁻ 35 mmol/L, PCO₂ 48 mmHg). She complains of circumoral tingling, numbness, and painful carpopedal muscle cramps.",
    "question": "Which mechanism BEST explains how hypokalaemia directly contributes to her metabolic alkalosis?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Transcellular exchange of intracellular K⁺ for extracellular H⁺ alongside increased proximal tubular ammonia production and distal H⁺ secretion",
        "rationale": "Hypokalaemia causes metabolic alkalosis via three mechanisms: (1) transcellular shift of ICF K⁺ out for ECF H⁺ in (raising ECF pH), (2) intracellular acidosis in proximal tubular cells promoting ammonia production and excretion, and (3) increased H⁺ secretion in distal tubules."
      },
      {
        "letter": "B",
        "text": "Inhibition of distal tubular hydrogen secretion and enhanced renal bicarbonate wasting",
        "rationale": "Hypokalaemia increases (not inhibits) distal tubular H⁺ secretion and promotes HCO₃⁻ retention."
      },
      {
        "letter": "C",
        "text": "Decreased ionized calcium directly stimulating renal bicarbonate synthesis",
        "rationale": "Reduced ionized Ca²⁺ is a consequence of alkalosis causing her circumoral paraesthesia and tetany, not a cause of renal HCO₃⁻ synthesis."
      },
      {
        "letter": "D",
        "text": "Shift of extracellular K⁺ into cells in exchange for intracellular H⁺ ions",
        "rationale": "The transcellular shift in hypokalaemia is in the opposite direction: intracellular K⁺ exits cells in exchange for extracellular H⁺ entering cells, which raises ECF pH."
      }
    ],
    "clinicalPearl": "Hypokalaemia and metabolic alkalosis reinforce each other through transcellular H⁺/K⁺ exchange, proximal tubular intracellular acidosis (↑ NH₃ excretion), and distal H⁺ secretion. ---"
  },
  {
    "id": "urs_pat_l3_5_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "The MOST likely ABG interpretation and mechanism causing — Uncompensated respiratory alkalosis; incre",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 23-year-old student presents to the emergency department during an acute anxiety episode with rapid, deep breathing, dizziness, circumoral numbness, and finger cramps. Her ABG reveals pH 7.62 (7.35–7.45), PCO₂ 30 mmHg (35–45 mmHg), and HCO₃⁻ 26 mmol/L (22–28 mmol/L).",
    "question": "The MOST likely ABG interpretation and mechanism causing her neurological and neuromuscular symptoms are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Fully compensated respiratory alkalosis; decreased albumin binding of Ca²⁺ and cerebral hyperperfusion",
        "rationale": "Full compensation requires a normal pH (7.35–7.45) with markedly abnormal HCO₃⁻ and PCO₂, and alkalosis increases (not decreases) Ca²⁺ binding to albumin."
      },
      {
        "letter": "B",
        "text": "Uncompensated respiratory alkalosis; increased albumin binding of Ca²⁺ and cerebral vasoconstriction",
        "rationale": "High pH (7.62), low PCO₂ (30 mmHg), and normal HCO₃⁻ (26 mmol/L) indicate uncompensated respiratory alkalosis (hysterical overbreathing). Alkalosis causes H⁺ to dissociate from albumin → increased Ca²⁺ binding to albumin → ↓ ionized Ca²⁺ (paraesthesia, cramps, tetany), while ↓ PCO₂ causes cerebral vasoconstriction → ↓ cerebral blood flow (dizziness, headache, confusion, seizures)."
      },
      {
        "letter": "C",
        "text": "Partially compensated respiratory alkalosis; hypercalcaemia and cerebral vasodilation",
        "rationale": "Her HCO₃⁻ (26 mmol/L) is still within the normal reference range (22–28 mmol/L), so it is uncompensated; moreover, alkalosis causes reduced ionized Ca²⁺ and ↓ PCO₂ causes cerebral vasoconstriction."
      },
      {
        "letter": "D",
        "text": "Uncompensated metabolic alkalosis; increased ionized calcium and cerebral oedema",
        "rationale": "High pH with low PCO₂ and normal HCO₃⁻ is respiratory alkalosis, not metabolic alkalosis."
      }
    ],
    "clinicalPearl": "In respiratory alkalosis, neuromuscular tetany comes from ↓ ionized Ca²⁺ (↑ albumin binding), while dizziness/confusion/seizures come from hypocapnia-induced cerebral vasoconstriction. ---"
  },
  {
    "id": "urs_pat_l3_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "A 60-year-old man with pneumonia is found to have a serum Na⁺ of 121 mmol/L. (a) Classif",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 60-year-old man with pneumonia is found to have a serum Na⁺ of 121 mmol/L. (a) Classify hyponatraemia into three main clinical categories based on plasma osmolality, stating the expected osmolality status and ONE example for each category. (3 M) (b) List SIX diagnostic criteria required to diagnose Syndrome of Inappropriate ADH (SIADH). (3 M)",
    "totalMarks": 6,
    "modelAnswer": "Part (a) — 3 Marks (1 M per category: 0.5 M for category + osmolality status, 0.5 M for valid example):\n1. Pseudohyponatraemia / Isotonic hyponatraemia — normal plasma osmolality (280–295 mosm/kg) (0.5 M); example: hyperlipidaemia / hypertriglyceridaemia OR hyperproteinaemia (0.5 M).\n2. Hypertonic hyponatraemia — increased plasma osmolality (> 295 mosm/kg) (0.5 M); example: hyperglycaemia (e.g., DKA), mannitol, sorbitol, glycerol, maltose, or radiocontrast agents (0.5 M).\n3. Hypotonic hyponatraemia — decreased plasma osmolality (< 280 mosm/kg) (0.5 M); example: hypovolaemic (diuretics, Addison's disease, vomiting/diarrhoea/burns), euvolaemic (SIADH, beer potomania, psychogenic polydipsia, post-op hypotonic IV fluid), OR hypervolaemic oedematous states (CHF, liver cirrhosis, renal disease) (0.5 M).\nPart (b) — 3 Marks (0.5 M each × 6 criteria):\n1. Hyponatraemia: serum Na⁺ < 135 mmol/L (0.5 M).\n2. Low plasma osmolality: < 285 mmol/kg (0.5 M).\n3. Natriuresis: urine sodium > 20 mmol/L (0.5 M).\n4. Inappropriately concentrated urine: urine osmolality > serum osmolality (0.5 M).\n5. Euvolaemia (absence of oedema or dehydration) (0.5 M).\n6. Normal thyroid, adrenal, renal, and liver function (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l3_5_seq_1_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r2",
        "label": "1. Pseudohyponatraemia / Isotonic hyponatraemia — normal plasma osmolality (280–295 mosm/kg) ; example: hyperlipidaemia / hypertriglyceridae",
        "marks": 0.5,
        "keywords": [
          "pseudohyponatraemia",
          "isotonic",
          "hyponatraemia",
          "normal",
          "plasma",
          "osmolality"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r3",
        "label": "2. Hypertonic hyponatraemia — increased plasma osmolality (> 295 mosm/kg) ; example: hyperglycaemia (e.g., DKA), mannitol, sorbitol, glycero",
        "marks": 0.5,
        "keywords": [
          "hypertonic",
          "hyponatraemia",
          "increased",
          "plasma",
          "osmolality",
          "example"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r4",
        "label": "3. Hypotonic hyponatraemia — decreased plasma osmolality (< 280 mosm/kg) ; example: hypovolaemic (diuretics, Addison's disease, vomiting/dia",
        "marks": 0.5,
        "keywords": [
          "hypotonic",
          "hyponatraemia",
          "decreased",
          "plasma",
          "osmolality",
          "example"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r6",
        "label": "1. Hyponatraemia: serum Na⁺ < 135 mmol/L",
        "marks": 0.5,
        "keywords": [
          "hyponatraemia",
          "serum",
          "mmol"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r7",
        "label": "2. Low plasma osmolality: < 285 mmol/kg",
        "marks": 0.5,
        "keywords": [
          "plasma",
          "osmolality",
          "mmol"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r8",
        "label": "3. Natriuresis: urine sodium > 20 mmol/L",
        "marks": 0.5,
        "keywords": [
          "natriuresis",
          "urine",
          "sodium",
          "mmol"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r9",
        "label": "4. Inappropriately concentrated urine: urine osmolality > serum osmolality",
        "marks": 0.5,
        "keywords": [
          "inappropriately",
          "concentrated",
          "urine",
          "osmolality",
          "serum"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r10",
        "label": "5. Euvolaemia (absence of oedema or dehydration)",
        "marks": 0.5,
        "keywords": [
          "euvolaemia"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_1_r11",
        "label": "6. Normal thyroid, adrenal, renal, and liver function",
        "marks": 0.5,
        "keywords": [
          "normal",
          "thyroid",
          "adrenal",
          "renal",
          "liver",
          "function"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "A 46-year-old patient is investigated in the medical clinic for abnormal serum potassium",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 46-year-old patient is investigated in the medical clinic for abnormal serum potassium results. (a) Explain how urinary potassium concentration differentiates the causes of hypokalaemia, and list TWO specific causes for each category. (3 M) (b) List FOUR causes of pseudohyperkalaemia and TWO characteristic ECG changes of true hyperkalaemia. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks (1.5 M per group):\n1. Renal potassium loss — urinary [K⁺] > 20 mmol/L (0.5 M): any TWO causes (0.5 M each, max 1 M) from diuretics, nephrotoxic drugs, or mineralocorticoid excess (primary hyperaldosteronism / Conn's syndrome, secondary hyperaldosteronism in CHF/cirrhosis, Cushing's syndrome).\n2. Extra-renal potassium loss, decreased intake, or transcellular shift — urinary [K⁺] < 20 mmol/L (0.5 M): any TWO causes (0.5 M each, max 1 M) from diarrhoea / purgative abuse, villous adenoma of colon, enterocutaneous fistula, vomiting / gastric aspiration, excessive sweating, poor intake (anorexia nervosa / inappropriate IV therapy), or transcellular shift (alkalosis, insulin administration, β-adrenergic agonists such as salbutamol).\nPart (b) — 3 Marks:\nCauses of pseudohyperkalaemia (0.5 M each × 4 = 2 M):\n1. Haemolysis (0.5 M).\n2. Delayed separation of serum (0.5 M).\n3. EDTA contamination (0.5 M).\n4. Leucocytosis / thrombocytosis (0.5 M).\nECG changes of true hyperkalaemia (0.5 M each × 2 = 1 M, any two):\n1. Tall (peaked) T waves (0.5 M).\n2. Loss of P waves (0.5 M).\n3. Abnormal (widened) QRS complexes (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l3_5_seq_2_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r2",
        "label": "1. Renal potassium loss — urinary [K⁺] > 20 mmol/L : any TWO causes from diuretics, nephrotoxic drugs, or mineralocorticoid excess (primary ",
        "marks": 0.5,
        "keywords": [
          "renal",
          "potassium",
          "loss",
          "urinary",
          "mmol",
          "causes"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r3",
        "label": "2. Extra-renal potassium loss, decreased intake, or transcellular shift — urinary [K⁺] < 20 mmol/L : any TWO causes from diarrhoea / purgati",
        "marks": 0.5,
        "keywords": [
          "extra-renal",
          "potassium",
          "loss",
          "decreased",
          "intake",
          "transcellular"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r4",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r5",
        "label": "Causes of pseudohyperkalaemia :",
        "marks": 0.5,
        "keywords": [
          "causes",
          "pseudohyperkalaemia"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r6",
        "label": "1. Haemolysis",
        "marks": 0.5,
        "keywords": [
          "haemolysis"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r7",
        "label": "2. Delayed separation of serum",
        "marks": 0.5,
        "keywords": [
          "delayed",
          "separation",
          "serum"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r8",
        "label": "3. EDTA contamination",
        "marks": 0.5,
        "keywords": [
          "edta",
          "contamination"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r9",
        "label": "4. Leucocytosis / thrombocytosis",
        "marks": 0.5,
        "keywords": [
          "leucocytosis",
          "thrombocytosis"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r10",
        "label": "ECG changes of true hyperkalaemia :",
        "marks": 0.5,
        "keywords": [
          "changes",
          "hyperkalaemia"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r11",
        "label": "1. Tall (peaked) T waves",
        "marks": 0.5,
        "keywords": [
          "tall",
          "waves"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r12",
        "label": "2. Loss of P waves",
        "marks": 0.5,
        "keywords": [
          "loss",
          "waves"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_2_r13",
        "label": "3. Abnormal (widened) QRS complexes",
        "marks": 0.5,
        "keywords": [
          "abnormal",
          "complexes"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "A 28-year-old man with poorly controlled type 1 diabetes mellitus is admitted with vomit",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 28-year-old man with poorly controlled type 1 diabetes mellitus is admitted with vomiting, abdominal pain, and Kussmaul respiration. His arterial blood gas and serum electrolyte results are: • pH: 7.18 (ref: 7.35–7.45) • PCO₂: 24 mmHg (ref: 35–45 mmHg) • HCO₃⁻: 10 mmol/L (ref: 22–28 mmol/L) • Na⁺: 138 mmol/L | K⁺: 5.6 mmol/L | Cl⁻: 100 mmol/L (AG reference range: 8–16 mmol/L) (a) Calculate this patient's serum anion gap (showing the formula) and interpret both his ABG and anion gap results. (3 M) (b) Briefly explain the pathophysiology of normal anion gap (hyperchloraemic) metabolic acidosis, and list FOUR causes of high anion gap metabolic acidosis using the MUDPILES mnemonic. (3 M)",
    "totalMarks": 6.5,
    "modelAnswer": "Part (a) — 3 Marks:\n1. Formula: Anion gap = ([Na⁺] + [K⁺]) − ([Cl⁻] + [HCO₃⁻]) (0.5 M).\n2. Calculation: (138 + 5.6) − (100 + 10) = 143.6 − 110 = 33.6 mmol/L (1 M).\n3. Anion gap interpretation: High anion gap (> 16 mmol/L), indicating excess unmeasured acid anions (ketoacids) (0.5 M).\n4. ABG interpretation: Partially compensated metabolic acidosis — low pH (< 7.35) with low HCO₃⁻ (primary metabolic acidosis) and low PCO₂ (respiratory compensation via hyperventilation), with pH not yet restored to normal (1 M).\nPart (b) — 3 Marks:\nPathophysiology of normal anion gap metabolic acidosis (1 M): Increased loss of HCO₃⁻ from the body (GI tract or kidneys) (0.5 M) → increased Cl⁻ reabsorption with Na⁺/K⁺ to replace lost HCO₃⁻ and maintain electroneutrality, resulting in hyperchloraemia with a normal anion gap (0.5 M).\nCauses of high anion gap metabolic acidosis — MUDPILES (0.5 M each × 4 = 2 M, any four): Methanol toxicity, Uraemia of renal failure, Diabetic ketoacidosis (DKA), Paraldehyde toxicity, Isoniazid / Iron toxicity, Lactic acidosis, Ethylene glycol toxicity, Salicylate toxicity.\n---",
    "rubric": [
      {
        "id": "urs_pat_l3_5_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r2",
        "label": "1. Formula: Anion gap = ([Na⁺] + [K⁺]) − ([Cl⁻] + [HCO₃⁻])",
        "marks": 0.5,
        "keywords": [
          "formula",
          "anion"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r3",
        "label": "2. Calculation: (138 + 5.6) − (100 + 10) = 143.6 − 110 = 33.6 mmol/L",
        "marks": 1,
        "keywords": [
          "calculation",
          "mmol"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r4",
        "label": "3. Anion gap interpretation: High anion gap (> 16 mmol/L), indicating excess unmeasured acid anions (ketoacids)",
        "marks": 0.5,
        "keywords": [
          "anion",
          "interpretation",
          "high",
          "indicating",
          "excess",
          "unmeasured"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r5",
        "label": "4. ABG interpretation: Partially compensated metabolic acidosis — low pH (< 7.35) with low HCO₃⁻ (primary metabolic acidosis) and low PCO₂ (",
        "marks": 1,
        "keywords": [
          "interpretation",
          "partially",
          "compensated",
          "metabolic",
          "acidosis",
          "restored"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r6",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r7",
        "label": "Pathophysiology of normal anion gap metabolic acidosis : Increased loss of HCO₃⁻ from the body (GI tract or kidneys) → increased Cl⁻ reabsor",
        "marks": 1,
        "keywords": [
          "pathophysiology",
          "normal",
          "anion",
          "metabolic",
          "acidosis",
          "increased"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_3_r8",
        "label": "Causes of high anion gap metabolic acidosis — MUDPILES : Methanol toxicity, Uraemia of renal failure, Diabetic ketoacidosis (DKA), Paraldehy",
        "marks": 0.5,
        "keywords": [
          "causes",
          "high",
          "anion",
          "metabolic",
          "acidosis",
          "mudpiles"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "State the THREE physiological defence mechanisms against blood pH change, specifying the",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the THREE physiological defence mechanisms against blood pH change, specifying their onset times and key mechanism/buffer or acid load handled. (3 M) (b) List FOUR major categories of causes of respiratory acidosis (with ONE example for each) and state FOUR clinical manifestations of elevated PCO₂. (3 M)",
    "totalMarks": 6.25,
    "modelAnswer": "Part (a) — 3 Marks (1 M per defence mechanism):\n1. pH buffer systems — immediate response (0.5 M): intracellular buffers (proteins, haemoglobin, phosphate) and extracellular buffers (proteins, carbonic acid/bicarbonate pair accounting for ~50% of total buffering) (0.5 M).\n2. Respiratory regulation — minutes to hours (0.5 M): eliminates volatile acid (CO₂, ~15,000 mmol/day) via changes in ventilation (0.5 M).\n3. Renal regulation — hours to days (long-term) (0.5 M): excretes H⁺ and replenishes HCO₃⁻ to eliminate fixed non-volatile acids (~70 mmol/day, e.g., ketoacids, lactic acid) (0.5 M).\nPart (b) — 3 Marks:\nFour categories of causes of respiratory acidosis (0.5 M each × 4 = 2 M; 0.25 M category + 0.25 M valid example):\n1. Depression of respiratory centre (CNS): cerebral trauma/tumour/infection, anaesthetics, narcotic overdose, or CVA (0.5 M).\n2. Thoracic disorders: hydrothorax, pneumothorax, flail chest, or severe kyphoscoliosis (0.5 M).\n3. Lung disorders (airway obstruction or pulmonary disease): COAD (bronchitis/emphysema), asthma/bronchospasm, aspiration, pulmonary fibrosis, severe pneumonia, or respiratory distress syndrome (0.5 M).\n4. Neuromuscular disease: poliomyelitis, Guillain-Barré syndrome, or myopathy e.g., myasthenia gravis (0.5 M).\nClinical manifestations of ↑ PCO₂ (0.25 M each × 4 = 1 M, any four): Peripheral vasodilation, headache, bounding pulse, papilloedema, flapping tremor (late), drowsiness (late), coma (late).\n---",
    "rubric": [
      {
        "id": "urs_pat_l3_5_seq_4_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r2",
        "label": "1. pH buffer systems — immediate response : intracellular buffers (proteins, haemoglobin, phosphate) and extracellular buffers (proteins, ca",
        "marks": 0.5,
        "keywords": [
          "buffer",
          "systems",
          "immediate",
          "response",
          "intracellular",
          "buffers"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r3",
        "label": "2. Respiratory regulation — minutes to hours : eliminates volatile acid (CO₂, ~15,000 mmol/day) via changes in ventilation",
        "marks": 0.5,
        "keywords": [
          "respiratory",
          "regulation",
          "minutes",
          "hours",
          "eliminates",
          "volatile"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r4",
        "label": "3. Renal regulation — hours to days (long-term) : excretes H⁺ and replenishes HCO₃⁻ to eliminate fixed non-volatile acids (~70 mmol/day, e.g",
        "marks": 0.5,
        "keywords": [
          "renal",
          "regulation",
          "hours",
          "days",
          "excretes",
          "replenishes"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r6",
        "label": "Four categories of causes of respiratory acidosis :",
        "marks": 0.5,
        "keywords": [
          "four",
          "categories",
          "causes",
          "respiratory",
          "acidosis"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r7",
        "label": "1. Depression of respiratory centre (CNS): cerebral trauma/tumour/infection, anaesthetics, narcotic overdose, or CVA",
        "marks": 0.5,
        "keywords": [
          "depression",
          "respiratory",
          "centre",
          "cerebral",
          "trauma",
          "tumour"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r8",
        "label": "2. Thoracic disorders: hydrothorax, pneumothorax, flail chest, or severe kyphoscoliosis",
        "marks": 0.5,
        "keywords": [
          "thoracic",
          "disorders",
          "hydrothorax",
          "pneumothorax",
          "flail",
          "chest"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r9",
        "label": "3. Lung disorders (airway obstruction or pulmonary disease): COAD (bronchitis/emphysema), asthma/bronchospasm, aspiration, pulmonary fibrosi",
        "marks": 0.5,
        "keywords": [
          "lung",
          "disorders",
          "coad",
          "asthma",
          "bronchospasm",
          "aspiration"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r10",
        "label": "4. Neuromuscular disease: poliomyelitis, Guillain-Barré syndrome, or myopathy e.g., myasthenia gravis",
        "marks": 0.5,
        "keywords": [
          "neuromuscular",
          "disease",
          "poliomyelitis",
          "guillain-barr",
          "syndrome",
          "myopathy"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_4_r11",
        "label": "Clinical manifestations of ↑ PCO₂ : Peripheral vasodilation, headache, bounding pulse, papilloedema, flapping tremor (late), drowsiness (lat",
        "marks": 0.25,
        "keywords": [
          "clinical",
          "manifestations",
          "peripheral",
          "vasodilation",
          "headache",
          "bounding"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l3_5_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-3-4-5-water-electrolyte-imbalance-and-acid-b",
    "lectureTitle": "LEC 3, 4 & 5: Water & Electrolyte Imbalance and Acid-Base Disorders",
    "title": "Explain the THREE additive pathophysiological mechanisms by which prolonged, severe vomi",
    "sourceTag": "UiTM URS · CHEMPAT LEC 3–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the THREE additive pathophysiological mechanisms by which prolonged, severe vomiting causes and maintains metabolic alkalosis. (3 M) (b) Explain the pathophysiological mechanisms behind (i) paraesthesia/tetany and (ii) neurological symptoms (headache, drowsiness, confusion, seizures) in respiratory alkalosis. (3 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — 3 Marks (1 M per mechanism):\n1. Direct loss of hydrogen ions: continuous loss of H⁺-rich gastric secretions reduces blood H⁺ and raises arterial pH (1 M).\n2. Volume depletion (hypovolaemia): triggers aldosterone secretion → increased renal Na⁺ reabsorption in exchange for H⁺ excretion (via Na⁺-H⁺ exchange), exacerbating H⁺ loss (1 M).\n3. Loss of chloride ions (Cl⁻ depletion): limits renal HCO₃⁻ excretion because sufficient anions must remain in blood to balance cations (maintaining electroneutrality) → blood [HCO₃⁻] rises and sustains metabolic alkalosis (1 M).\nPart (b) — 3 Marks (1.5 M each):\n1. Mechanism of paraesthesia / muscle cramps / tetany (due to alkalosis) (1.5 M): Alkalosis causes H⁺ ions to dissociate from albumin (0.5 M) → increased Ca²⁺ binding to albumin (0.5 M) → reduced ionized Ca²⁺ concentration, causing neuromuscular excitability / paraesthesia, muscle cramps, and tetany (0.5 M).\n2. Mechanism of neurological symptoms (due to ↓ PCO₂) (1.5 M): Low PCO₂ (hypocapnia) induces cerebral vasoconstriction (0.5 M) → reduced cerebral blood flow (0.5 M) → headache, drowsiness, confusion, loss of consciousness, or seizures (0.5 M).",
    "rubric": [
      {
        "id": "urs_pat_l3_5_seq_5_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r2",
        "label": "1. Direct loss of hydrogen ions: continuous loss of H⁺-rich gastric secretions reduces blood H⁺ and raises arterial pH",
        "marks": 1,
        "keywords": [
          "direct",
          "loss",
          "hydrogen",
          "ions",
          "continuous",
          "-rich"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r3",
        "label": "2. Volume depletion (hypovolaemia): triggers aldosterone secretion → increased renal Na⁺ reabsorption in exchange for H⁺ excretion (via Na⁺-",
        "marks": 1,
        "keywords": [
          "volume",
          "depletion",
          "triggers",
          "aldosterone",
          "secretion",
          "increased"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r4",
        "label": "3. Loss of chloride ions (Cl⁻ depletion): limits renal HCO₃⁻ excretion because sufficient anions must remain in blood to balance cations (ma",
        "marks": 1,
        "keywords": [
          "loss",
          "chloride",
          "ions",
          "limits",
          "renal",
          "excretion"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 1.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r6",
        "label": "1. Mechanism of paraesthesia / muscle cramps / tetany (due to alkalosis) : Alkalosis causes H⁺ ions to dissociate from albumin → increased C",
        "marks": 1.5,
        "keywords": [
          "mechanism",
          "paraesthesia",
          "muscle",
          "cramps",
          "tetany",
          "alkalosis"
        ]
      },
      {
        "id": "urs_pat_l3_5_seq_5_r7",
        "label": "2. Mechanism of neurological symptoms (due to ↓ PCO₂) : Low PCO₂ (hypocapnia) induces cerebral vasoconstriction → reduced cerebral blood flo",
        "marks": 1.5,
        "keywords": [
          "mechanism",
          "neurological",
          "symptoms",
          "induces",
          "cerebral",
          "vasoconstriction"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "MTF 1",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding acute kidney injury (AKI) definition and pre-renal autoregulation:",
    "statements": [
      {
        "id": "urs_pat_l6_7_mtf_1_a",
        "label": "A",
        "text": "Under the 2012 KDIGO criteria, AKI is diagnosed if serum creatinine rises by ≥ 0.3 mg/dL (≥ 26.5 µmol/L) within 48 hours.",
        "isTrue": true,
        "rationale": "KDIGO 2012 defines AKI by any one of: serum creatinine increase ≥ 0.3 mg/dL (≥ 26.5 µmol/L) within 48 h, increase to ≥ 1.5× baseline within 7 days, or urine output < 0.5 mL/kg/h for > 6 h."
      },
      {
        "id": "urs_pat_l6_7_mtf_1_b",
        "label": "B",
        "text": "Urine output < 0.5 mL/kg/hour for more than 6 hours fulfils the KDIGO urine output criterion for AKI.",
        "isTrue": true,
        "rationale": "Urine output < 0.5 mL/kg/h for > 6 hours is one of the three KDIGO 2012 diagnostic criteria."
      },
      {
        "id": "urs_pat_l6_7_mtf_1_c",
        "label": "C",
        "text": "Post-renal AKI accounts for the majority (35–70%) of all AKI cases.",
        "isTrue": false,
        "trapWord": "Post-renal\" swapped with intrinsic renal AKI percentage",
        "rationale": "Post-renal AKI accounts for < 5% of AKI cases; intrinsic (renal) AKI accounts for 35–70% and pre-renal AKI for 25–60%."
      },
      {
        "id": "urs_pat_l6_7_mtf_1_d",
        "label": "D",
        "text": "During decreased renal perfusion pressure, vasodilatory prostaglandins (PGE₂, PGI₂) dilate the afferent arteriole to maintain glomerular blood flow.",
        "isTrue": true,
        "rationale": "Vasodilatory prostaglandins (PGE₂, PGI₂) dilate the afferent arteriole to preserve glomerular capillary inflow during hypotension/hypovolaemia."
      },
      {
        "id": "urs_pat_l6_7_mtf_1_e",
        "label": "E",
        "text": "ACE inhibitors and ARBs worsen pre-renal AKI by blocking prostaglandin-mediated afferent arteriole dilation.",
        "isTrue": false,
        "rationale": "ACE inhibitors and ARBs block angiotensin II–mediated efferent arteriole constriction; it is NSAIDs that block prostaglandin-mediated afferent arteriole dilation. (Trap phrase: \"prostaglandin-mediated afferent arteriole dilation\" — swaps ACEi/ARB with NSAID mechanism.)"
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "MTF 2",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding intrinsic AKI, post-renal AKI, and biochemical alterations in AKI:",
    "statements": [
      {
        "id": "urs_pat_l6_7_mtf_2_a",
        "label": "A",
        "text": "Ischaemic and nephrotoxic injury together account for 80–90% of intrinsic renal AKI.",
        "isTrue": true,
        "rationale": "Ischaemic and nephrotoxic causes constitute 80–90% of intrinsic renal AKI."
      },
      {
        "id": "urs_pat_l6_7_mtf_2_b",
        "label": "B",
        "text": "In intrinsic AKI, backleak of glomerular filtrate through damaged tubular epithelium and intraluminal obstruction by casts and debris both reduce GFR.",
        "isTrue": true,
        "rationale": "Tubular cell sloughing/casts obstruct the lumen (raising tubular pressure), while damaged tubular epithelium permits backleak of filtrate into renal interstitium."
      },
      {
        "id": "urs_pat_l6_7_mtf_2_c",
        "label": "C",
        "text": "In oliguric pre-renal AKI, urine sodium concentration is typically > 40 mmol/L and the urine:plasma urea ratio is < 10:1.",
        "isTrue": false,
        "trapWord": "> 40 mmol/L\" and \"< 10:1\" — swapped from intrinsic AKI",
        "rationale": "In pre-renal oliguria, urine Na⁺ is < 20 mmol/L, urine:plasma urea is > 20:1, and urine:plasma osmolality is > 1.5:1; values of > 40 mmol/L and < 10:1 characterise intrinsic AKI."
      },
      {
        "id": "urs_pat_l6_7_mtf_2_d",
        "label": "D",
        "text": "Biochemical plasma changes in AKI typically include increased potassium, phosphate, magnesium, urate, and hydrogen ions alongside decreased sodium, bicarbonate, and calcium.",
        "isTrue": true,
        "rationale": "Plasma K⁺, urea, creatinine, phosphate, Mg²⁺, H⁺, and urate increase, while Na⁺, HCO₃⁻, and Ca²⁺ decrease in AKI."
      },
      {
        "id": "urs_pat_l6_7_mtf_2_e",
        "label": "E",
        "text": "Post-renal AKI reduces GFR because elevated urinary tract hydrostatic pressure is transmitted back to Bowman's space, opposing net filtration pressure.",
        "isTrue": true,
        "rationale": "Urinary outflow obstruction elevates hydrostatic pressure from the renal pelvis and calyces back to Bowman's space, lowering net glomerular filtration pressure and GFR."
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "MTF 3",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding chronic kidney disease (CKD), its morphology, and systemic complications:",
    "statements": [
      {
        "id": "urs_pat_l6_7_mtf_3_a",
        "label": "A",
        "text": "CKD is defined as eGFR < 60 mL/min/1.73 m² or evidence of kidney damage (such as ACR ≥ 3 mg/mmol) present for more than 3 months.",
        "isTrue": true,
        "rationale": "CKD requires eGFR < 60 mL/min/1.73 m² for > 3 months (with/without damage) OR kidney damage markers (e.g., AER ≥ 30 mg/24 h or ACR ≥ 3 mg/mmol) for > 3 months."
      },
      {
        "id": "urs_pat_l6_7_mtf_3_b",
        "label": "B",
        "text": "Stage 4 CKD corresponds to an eGFR of 30–44 mL/min/1.73 m².",
        "isTrue": false,
        "rationale": "Stage 4 CKD is eGFR 15–29 mL/min/1.73 m² (moderate-to-severe damage); 30–44 mL/min/1.73 m² is Stage 3B. (Trap range: \"30–44\" is Stage 3B, not Stage 4.)"
      },
      {
        "id": "urs_pat_l6_7_mtf_3_c",
        "label": "C",
        "text": "On microscopy, an end-stage kidney shows fibrotic cortex, hyaline sclerotic glomeruli, thickened arteries, and dilated tubules filled with pink casts resembling \"thyroidization\".",
        "isTrue": true,
        "rationale": "End-stage kidneys display this classic uniform morphology regardless of the underlying aetiology, which is why late biopsy often yields little diagnostic information."
      },
      {
        "id": "urs_pat_l6_7_mtf_3_d",
        "label": "D",
        "text": "Insulin-treated diabetic patients who develop progressive CKD typically require higher doses of exogenous insulin because of increased renal insulin degradation.",
        "isTrue": false,
        "trapWord": "higher doses\" and \"increased renal insulin degradation\" reverse the physiology",
        "rationale": "Because insulin is metabolised in the kidney, CKD causes reduced degradation of insulin, so insulin-treated diabetic patients often have decreased insulin requirements."
      },
      {
        "id": "urs_pat_l6_7_mtf_3_e",
        "label": "E",
        "text": "In CKD-MBD, phosphate retention stimulates FGF23, which inhibits calcitriol synthesis, leading to hypocalcaemia and secondary hyperparathyroidism.",
        "isTrue": true,
        "rationale": "Hyperphosphataemia elevates FGF23 → inhibits 1α-hydroxylase → ↓ calcitriol → ↓ gut Ca²⁺ absorption → hypocalcaemia → ↑ PTH (secondary hyperparathyroidism)."
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "MTF 4",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding haematuria definitions, pathophysiology, and investigations:",
    "statements": [
      {
        "id": "urs_pat_l6_7_mtf_4_a",
        "label": "A",
        "text": "Microscopic haematuria is defined as ≥ 3 RBC per high-power field (hpf) on microscopic examination of a single properly collected urine specimen.",
        "isTrue": true,
        "rationale": "Per AUA Guidelines 2025 cited in LEC 7, microscopic haematuria is defined as ≥ 3 RBC/hpf on microscopy."
      },
      {
        "id": "urs_pat_l6_7_mtf_4_b",
        "label": "B",
        "text": "A urine dipstick testing positive for blood is sufficient on its own to confirm microscopic haematuria.",
        "isTrue": false,
        "rationale": "A positive urine dipstick for blood does not equal microscopic haematuria; it must always be confirmed by urine microscopy (dipsticks can react with myoglobin/haemoglobin without intact RBCs). (Trap phrase: \"sufficient on its own\".)"
      },
      {
        "id": "urs_pat_l6_7_mtf_4_c",
        "label": "C",
        "text": "Rifampicin, phenazopyridine, beetroot, and myoglobin can cause false gross haematuria (pigmenturia).",
        "isTrue": true,
        "rationale": "Foods (beetroot, rhubarb, blackberries), drugs (rifampicin, phenazopyridine, phenytoin, hydroxocobalamin), and endogenous pigments (myoglobin, bilirubin, porphyrins) cause pigmenturia."
      },
      {
        "id": "urs_pat_l6_7_mtf_4_d",
        "label": "D",
        "text": "Glomerular haematuria is characterised by dysmorphic RBCs, RBC casts trapped in Tamm-Horsfall protein, and significant proteinuria.",
        "isTrue": true,
        "rationale": "Mechanical damage to RBCs squeezing through the injured glomerular barrier produces dysmorphic RBCs (e.g., acanthocytes), and distal tubular trapping in Tamm-Horsfall protein forms RBC casts."
      },
      {
        "id": "urs_pat_l6_7_mtf_4_e",
        "label": "E",
        "text": "Non-glomerular haematuria from renal stones or transitional cell carcinoma typically produces monomorphic, uniform-shaped RBCs in urine.",
        "isTrue": true,
        "rationale": "Because RBCs enter the urine distal to the glomeruli via disrupted uroepithelium, they bypass the narrow glomerular/tubular passages and retain their normal monomorphic shape."
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "MTF 5",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding renal stones (urolithiasis), their pathogenesis, and subtypes:",
    "statements": [
      {
        "id": "urs_pat_l6_7_mtf_5_a",
        "label": "A",
        "text": "Calcium stones (calcium oxalate and calcium phosphate) account for approximately 80% of all renal stones and are strongly radiopaque.",
        "isTrue": true,
        "rationale": "Calcium stones make up ~80% of stones (struvite 10%, uric acid 6–7%, cystine 1–2%) and are strongly radiopaque (+++)."
      },
      {
        "id": "urs_pat_l6_7_mtf_5_b",
        "label": "B",
        "text": "Calcium oxalate stones require an alkaline urinary pH (> 7.0) to precipitate.",
        "isTrue": false,
        "rationale": "Calcium oxalate stones can form at any urinary pH; it is calcium phosphate and struvite stones that require alkaline urine (pH > 7.0). (Trap phrase: \"alkaline urinary pH (> 7.0)\" applies to calcium phosphate/struvite, not calcium oxalate.)"
      },
      {
        "id": "urs_pat_l6_7_mtf_5_c",
        "label": "C",
        "text": "Urinary citrate inhibits stone formation by forming a soluble complex with calcium ions and preventing crystal aggregation, growth, and epithelial adherence.",
        "isTrue": true,
        "rationale": "Citrate (along with magnesium, Tamm-Horsfall protein, osteopontin, and nephrocalcin) chelates Ca²⁺ to reduce supersaturation and blocks crystal growth/aggregation."
      },
      {
        "id": "urs_pat_l6_7_mtf_5_d",
        "label": "D",
        "text": "Struvite (triple phosphate) stones are associated with urease-producing bacteria such as Proteus, Klebsiella, and Pseudomonas and show coffin-lid crystals microscopically.",
        "isTrue": true,
        "rationale": "Urease splits urea into NH₃ + CO₂ → NH₄⁺ + OH⁻, alkalinising urine to precipitate MgNH₄PO₄ staghorn calculi with characteristic coffin-lid crystals."
      },
      {
        "id": "urs_pat_l6_7_mtf_5_e",
        "label": "E",
        "text": "Pure uric acid stones are strongly radiopaque on plain abdominal X-ray and form in alkaline urine.",
        "isTrue": false,
        "trapWord": "strongly radiopaque\" and \"alkaline urine\" — both inverted",
        "rationale": "Pure uric acid stones are radiolucent on plain X-ray and form in acidic urine (pH < 5.5)."
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST likely mechanism by which ibuprofen worsened hi — Inhibition of vasodilatory prostaglandin–m",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 71-year-old man with severe gastroenteritis and dehydration takes high-dose ibuprofen for knee pain over 48 hours. His serum creatinine rises from a baseline of 85 µmol/L to 140 µmol/L within 48 hours, and his urine output drops to 20 mL/hour (weight 70 kg).",
    "question": "The MOST likely mechanism by which ibuprofen worsened his acute kidney injury is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Direct intraluminal tubular obstruction by drug crystals",
        "rationale": "Intraluminal obstruction is seen with Bence Jones protein or tubular casts in intrinsic AKI, not the primary haemodynamic mechanism of NSAID-aggravated pre-renal AKI."
      },
      {
        "letter": "B",
        "text": "Blockade of angiotensin II–mediated efferent arteriole constriction",
        "rationale": "Blocking angiotensin II–mediated efferent arteriole constriction is the mechanism of ACE inhibitors and ARBs, not NSAIDs."
      },
      {
        "letter": "C",
        "text": "Inhibition of vasodilatory prostaglandin–mediated afferent arteriole dilation",
        "rationale": "During hypovolaemia/decreased perfusion pressure, renal autoregulation relies on vasodilatory prostaglandins (PGE₂, PGI₂) to dilate the afferent arteriole; NSAIDs inhibit prostaglandin synthesis, blunting this compensation and causing a sharp fall in GFR."
      },
      {
        "letter": "D",
        "text": "Immune-mediated glomerular basement membrane destruction",
        "rationale": "Anti-GBM destruction is a mechanism of rapidly progressive glomerulonephritis, not NSAID-induced pre-renal hypoperfusion."
      }
    ],
    "clinicalPearl": "In hypoperfused kidneys, NSAIDs collapse GFR by blocking prostaglandin-driven afferent dilation, while ACEi/ARBs block angiotensin II–driven efferent constriction."
  },
  {
    "id": "urs_pat_l6_7_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST likely category of her acute kidney injury is — Pre-renal acute kidney injury",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old woman develops oliguria (urine output 250 mL/24 h) two days after major abdominal surgery with significant intraoperative blood loss. Spot urinary investigations show urine Na⁺ of 12 mmol/L, urine:plasma urea ratio of 26:1, and urine:plasma osmolality ratio of 1.8:1.",
    "question": "The MOST likely category of her acute kidney injury is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Post-renal acute kidney injury from bilateral ureteric ligation",
        "rationale": "Post-renal obstruction does not classically present with preserved maximal tubular Na⁺ and water avidity following intraoperative blood loss."
      },
      {
        "letter": "B",
        "text": "End-stage chronic kidney disease",
        "rationale": "CKD develops over > 3 months and impairs urinary concentrating ability (isosthenuria), rather than producing a U:P osmolality ratio of 1.8:1."
      },
      {
        "letter": "C",
        "text": "Established intrinsic acute tubular necrosis",
        "rationale": "Intrinsic AKI (ATN) impairs tubular reabsorption and concentration, yielding urine Na⁺ > 40 mmol/L, urine:plasma urea < 10:1, and urine:plasma osmolality < 1.1:1."
      },
      {
        "letter": "D",
        "text": "Pre-renal acute kidney injury",
        "rationale": "Per Table 5.3, oliguric pre-renal AKI shows avid tubular salt and water conservation: urine Na⁺ < 20 mmol/L, urine:plasma urea > 20:1, and urine:plasma osmolality > 1.5:1."
      }
    ],
    "clinicalPearl": "Intact tubules in pre-renal AKI aggressively conserve sodium and water (U_Na < 20 mmol/L, U:P urea > 20:1, U:P osmolality > 1.5:1), whereas damaged tubules in intrinsic AKI cannot."
  },
  {
    "id": "urs_pat_l6_7_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which combination of intrarenal mechanisms BEST explains — Tubular lumen obstruction by sloughed cell",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 59-year-old man receiving intravenous aminoglycosides for Gram-negative sepsis develops oliguric AKI on day 6, with urine Na⁺ 58 mmol/L and U:P osmolality 1.05:1.",
    "question": "Which combination of intrarenal mechanisms BEST explains the fall in GFR in his condition?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Tubular lumen obstruction by sloughed cells/casts, tubular filtrate backleak, and intrarenal vasoconstriction",
        "rationale": "In ischaemic or nephrotoxic intrinsic AKI (e.g., aminoglycosides, contrast media), tubular injury causes sloughed cells/debris/casts to obstruct the lumen (raising intratubular pressure), damaged tubular walls allow backleak of glomerular filtrate into the interstitium, and intrarenal vasoactive substances cause vasoconstriction and interstitial oedema — all reducing GFR."
      },
      {
        "letter": "B",
        "text": "Pure afferent arteriole dilation from excess vasodilatory prostaglandins",
        "rationale": "Afferent arteriole dilation increases glomerular blood flow and helps maintain GFR rather than reducing it."
      },
      {
        "letter": "C",
        "text": "Systemic vasodilation with preserved proximal tubular sodium reabsorption",
        "rationale": "Systemic vasodilation with avid tubular reabsorption describes pre-renal AKI, not aminoglycoside-induced intrinsic AKI (U_Na 58 mmol/L > 40 mmol/L)."
      },
      {
        "letter": "D",
        "text": "Backpressure from bladder outlet obstruction transmitted directly to Bowman's space",
        "rationale": "Backpressure from bladder outlet obstruction is the mechanism of post-renal AKI."
      }
    ],
    "clinicalPearl": "Intrinsic AKI drops GFR through a triad of tubular lumen obstruction (casts/debris), tubular backleak of filtrate, and intrarenal vasoconstriction/interstitial oedema."
  },
  {
    "id": "urs_pat_l6_7_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST direct physiological mechanism causing his decl — Transmission of elevated urinary tract hyd",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 74-year-old man with benign prostatic hyperplasia presents with lower abdominal pain, inability to pass urine for 18 hours, and a rapid rise in serum creatinine from 92 µmol/L to 245 µmol/L. Renal ultrasound shows bilateral pelvicalyceal dilation.",
    "question": "The MOST direct physiological mechanism causing his declining GFR is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Immune-complex deposition blocking glomerular capillary fenestrations",
        "rationale": "Immune-complex glomerular deposition causes intrinsic glomerular AKI, not obstructive uropathy with pelvicalyceal dilation."
      },
      {
        "letter": "B",
        "text": "Transmission of elevated urinary tract hydrostatic pressure back to Bowman's space opposing net filtration pressure",
        "rationale": "Post-renal urinary outflow obstruction (here intramural bladder outlet obstruction from BPH) elevates hydrostatic pressure in the renal pelvis, calyces, and collecting ducts; backpressure extends to Bowman's space, directly opposing glomerular filtration pressure and reducing GFR."
      },
      {
        "letter": "C",
        "text": "Reduced cardiac output decreasing renal artery perfusion pressure",
        "rationale": "Reduced cardiac output causes pre-renal AKI without bilateral hydronephrosis."
      },
      {
        "letter": "D",
        "text": "Direct nephrotoxic necrosis of proximal convoluted tubular epithelium",
        "rationale": "Proximal tubular necrosis occurs in intrinsic nephrotoxic/ischaemic AKI."
      }
    ],
    "clinicalPearl": "Post-renal AKI (< 5% of AKI) drops GFR because upstream backpressure in Bowman's space directly opposes net glomerular filtration pressure."
  },
  {
    "id": "urs_pat_l6_7_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which mechanism BEST accounts for her hypocalcaemia — Hyperphosphataemia complexing serum calciu",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old woman with severe oliguric AKI secondary to rhabdomyolysis has serum creatinine 480 µmol/L, serum K⁺ 6.1 mmol/L, serum phosphate 2.9 mmol/L (high), and serum Ca²⁺ 1.78 mmol/L (low).",
    "question": "Which mechanism BEST accounts for her hypocalcaemia?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Increased conversion of 25-OH cholecalciferol to active calcitriol in damaged proximal tubules",
        "rationale": "Kidney injury and hyperphosphataemia reduce (not increase) 1α-hydroxylation and calcitriol synthesis."
      },
      {
        "letter": "B",
        "text": "Enhanced intestinal calcium absorption suppressed by hyponatraemia",
        "rationale": "Hyponatraemia does not directly suppress intestinal calcium absorption."
      },
      {
        "letter": "C",
        "text": "Hyperphosphataemia complexing serum calcium and inhibiting 1α-hydroxylase to reduce calcitriol-mediated gut calcium absorption",
        "rationale": "Retained phosphate in AKI causes hypocalcaemia via two mechanisms: (1) high serum phosphorus complexes with serum Ca²⁺ and deposits into bone/tissues, and (2) hyperphosphataemia inhibits renal 1α-hydroxylase, reducing conversion of inactive vitamin D to active calcitriol, thereby decreasing intestinal Ca²⁺ absorption."
      },
      {
        "letter": "D",
        "text": "Excessive renal calcium excretion driven by elevated parathyroid hormone",
        "rationale": "PTH conserves (reabsorbs) renal calcium rather than causing excessive renal calcium excretion."
      }
    ],
    "clinicalPearl": "In AKI, retained phosphate drives hypocalcaemia both by direct Ca-phosphate complexing/deposition and by inhibiting renal 1α-hydroxylase (↓ calcitriol)."
  },
  {
    "id": "urs_pat_l6_7_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which adaptive process BEST explains both his initially  — Compensatory hyperfiltration and hypertrop",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with long-standing diabetes mellitus and hypertension has early nephron loss on biopsy, yet his serum creatinine remains within the normal range for several years before eventually rising steeply.",
    "question": "Which adaptive process BEST explains both his initially normal serum creatinine and his subsequent progressive nephron destruction?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Chronic vasodilation of efferent arterioles preventing proteinuria",
        "rationale": "Efferent arteriole vasodilation reduces intraglomerular pressure rather than driving progressive glomerulosclerosis."
      },
      {
        "letter": "B",
        "text": "Complete regeneration of new glomeruli from juxtaglomerular smooth muscle cells",
        "rationale": "Damaged adult nephrons do not regenerate new glomeruli; surviving nephrons instead hypertrophy and hyperfilter."
      },
      {
        "letter": "C",
        "text": "Compensatory reduction in single-nephron GFR to protect glomerular capillaries",
        "rationale": "Surviving nephrons increase (not reduce) their workload and single-nephron filtration."
      },
      {
        "letter": "D",
        "text": "Compensatory hyperfiltration and hypertrophy in surviving nephrons causing glomerular hypertension and glomerulosclerosis",
        "rationale": "Initial nephron loss triggers compensatory hyperfiltration and hypertrophy in remaining nephrons (keeping serum creatinine normal initially); over time, sustained glomerular hypertension stretches and injures capillaries, leading to glomerulosclerosis, proteinuria, tubulointerstitial inflammation, fibrosis, and nephron dropout."
      }
    ],
    "clinicalPearl": "Compensatory hyperfiltration masks early CKD by keeping serum creatinine normal, but the resulting glomerular hypertension drives maladaptive glomerulosclerosis and nephron dropout."
  },
  {
    "id": "urs_pat_l6_7_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which microscopic description MOST characteristically ma — Fibrotic cortex, hyaline sclerotic glomeru",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 62-year-old man with newly discovered Stage 5 CKD (eGFR 9 mL/min/1.73 m²) undergoes bilateral renal ultrasound showing symmetrically shrunken, atrophic kidneys (length 7.5 cm). A renal biopsy is performed to determine the original cause of his kidney disease, but the pathologist reports that the underlying aetiology cannot be identified.",
    "question": "Which microscopic description MOST characteristically matches this \"end-stage kidney\"?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Fibrotic cortex, hyaline sclerotic glomeruli, thickened arteries, chronic inflammatory infiltrates, and dilated tubules with pink casts (\"thyroidization\")",
        "rationale": "Regardless of the initial aetiology, an end-stage kidney shows a uniform microscopic appearance: fibrotic cortex, sclerotic glomeruli from hyaline obliteration, scattered interstitial chronic inflammatory infiltrates, thickened arteries, and dilated tubules filled with pink casts giving the appearance of \"thyroidization\"."
      },
      {
        "letter": "B",
        "text": "Normal-sized glomeruli with thin capillary loops and 2–4 mesangial cells per mesangial area",
        "rationale": "Thin delicate capillary loops with 2–4 mesangial cells describe a normal glomerulus on PAS stain."
      },
      {
        "letter": "C",
        "text": "Isolated neutrophil infiltration of the renal papillae with sparing of all glomeruli and arteries",
        "rationale": "Neutrophilic tubulitis with glomerular sparing describes acute pyelonephritis, not end-stage CKD."
      },
      {
        "letter": "D",
        "text": "Purely normal light microscopy with intact tubules and isolated foot process effacement",
        "rationale": "Normal light microscopy with isolated foot process effacement is minimal change disease, not shrunken end-stage kidneys."
      }
    ],
    "clinicalPearl": "Biopsy in late Stage 5 CKD often yields little aetiologic information because all end-stage kidneys converge on cortical fibrosis, hyaline glomerulosclerosis, thickened vessels, and tubular \"thyroidization\"."
  },
  {
    "id": "urs_pat_l6_7_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST likely explanation for his recurrent hypoglycae — Reduced renal degradation of insulin leadi",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old man with type 2 diabetes mellitus on stable insulin therapy progresses to Stage 5 CKD (eGFR 11 mL/min/1.73 m²). Over the past two months, he has experienced frequent unexplained hypoglycaemic episodes despite unchanged diet and insulin doses, alongside pallor (Hb 8.4 g/dL, MCV 88 fL) and elevated serum triglycerides.",
    "question": "The MOST likely explanation for his recurrent hypoglycaemia is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Enhanced hepatic clearance of exogenous insulin triggered by uraemic toxins",
        "rationale": "Enhanced insulin clearance would cause hyperglycaemia, not hypoglycaemia."
      },
      {
        "letter": "B",
        "text": "Reduced renal degradation of insulin leading to decreased insulin requirements",
        "rationale": "Insulin is metabolised in the kidney; in CKD, reduced degradation of insulin prolongs its half-life, so insulin-treated diabetic patients commonly develop decreased insulin requirements and recurrent hypoglycaemia if doses are not reduced."
      },
      {
        "letter": "C",
        "text": "Excess erythropoietin production stimulating peripheral glucose uptake",
        "rationale": "CKD causes decreased renal erythropoietin production (resulting in his normochromic normocytic anaemia)."
      },
      {
        "letter": "D",
        "text": "Increased renal gluconeogenesis from hypertrophied proximal tubules",
        "rationale": "Advanced CKD impairs renal mass and does not cause excessive gluconeogenesis (which would raise, not lower, blood glucose)."
      }
    ],
    "clinicalPearl": "Watch for falling insulin requirements (unexplained hypoglycaemia) as a classic clinical clue to worsening CKD in insulin-treated diabetics, alongside normochromic normocytic anaemia (↓ EPO) and hypertriglyceridaemia (↓ VLDL lipolysis)."
  },
  {
    "id": "urs_pat_l6_7_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which mediator is MOST directly upregulated by phosphate — Fibroblast growth factor 23 (FGF23)",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 56-year-old woman with Stage 5 CKD on maintenance dialysis presents with bone pain and vascular calcifications on imaging. Laboratory tests reveal hyperphosphataemia, hypocalcaemia, low serum calcitriol, and markedly elevated parathyroid hormone (PTH).",
    "question": "Which mediator is MOST directly upregulated by phosphate retention to inhibit renal calcitriol synthesis in CKD-MBD?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Antidiuretic hormone (ADH)",
        "rationale": "ADH regulates collecting duct water reabsorption, not vitamin D activation."
      },
      {
        "letter": "B",
        "text": "Erythropoietin (EPO)",
        "rationale": "Erythropoietin regulates red blood cell production and is decreased in CKD."
      },
      {
        "letter": "C",
        "text": "Fibroblast growth factor 23 (FGF23)",
        "rationale": "In CKD-MBD (renal osteodystrophy), phosphate retention → hyperphosphataemia → increased production of FGF23, which inhibits renal calcitriol synthesis → hypocalcaemia (reduced gut Ca²⁺ absorption) → secondary hyperparathyroidism (also driven by low calcitriol and down-regulation of CaSR and VDR), while exceeding the Ca × P solubility product causes metastatic vascular calcification and osteosclerosis."
      },
      {
        "letter": "D",
        "text": "Tamm-Horsfall protein",
        "rationale": "Tamm-Horsfall protein is a urinary glycoprotein that inhibits stone crystallisation and forms tubular casts, not a phosphate-regulated endocrine inhibitor of calcitriol."
      }
    ],
    "clinicalPearl": "In CKD-MBD, phosphate retention raises FGF23, suppressing calcitriol and driving hypocalcaemia, secondary hyperparathyroidism, osteomalacia, and metastatic vascular calcification. ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST likely mechanism producing the red cell casts s — Entrapment of glomerular-origin RBCs withi",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 10-year-old boy presents with early-morning periorbital puffiness, reduced urination frequency, and cloudy dark-brown urine. Urinalysis reveals protein 0.5 g/L, 20–30 RBCs/µL, dysmorphic RBCs (acanthocytes), and red cell casts, with elevated serum creatinine (94 µmol/L) and ASOT > 200 units/mL.",
    "question": "The MOST likely mechanism producing the red cell casts seen on urine microscopy is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Direct erosion of the bladder uroepithelium by a migrating ureteric calculus",
        "rationale": "Bladder/ureteric erosion causes non-glomerular haematuria with monomorphic RBCs and no RBC casts."
      },
      {
        "letter": "B",
        "text": "Excretion of free myoglobin binding to proximal tubular brush border enzymes",
        "rationale": "Myoglobin causes false gross haematuria (pigmenturia) without intact RBCs or RBC casts."
      },
      {
        "letter": "C",
        "text": "Mechanical trauma to uniform monomorphic RBCs during urethral catheterisation",
        "rationale": "Urethral trauma produces monomorphic RBCs without casts or significant proteinuria."
      },
      {
        "letter": "D",
        "text": "Entrapment of glomerular-origin RBCs within Tamm-Horsfall protein in the distal tubules",
        "rationale": "In glomerular haematuria (here post-streptococcal GN), injury to the glomerular filtration barrier lets RBCs and protein escape; passage through narrow glomeruli/tubules creates dysmorphic RBCs, and RBCs trapped in Tamm-Horsfall protein in the distal tubules form RBC casts."
      }
    ],
    "clinicalPearl": "Dysmorphic RBCs (acanthocytes), RBC casts (RBCs trapped in Tamm-Horsfall protein), and significant proteinuria localize haematuria squarely to the glomerulus. ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST appropriate conclusion regarding his presentati — False gross haematuria (pigmenturia) most",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old man recently started on antituberculosis therapy notices reddish-orange discolouration of his urine and worries he is passing blood. He has no flank pain or dysuria. A urine dipstick is negative for blood, and urine microscopy reveals 1 RBC/hpf.",
    "question": "The MOST appropriate conclusion regarding his presentation is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "False gross haematuria (pigmenturia) most likely caused by rifampicin",
        "rationale": "Rifampicin (along with phenazopyridine, phenytoin, hydroxocobalamin, beetroot, rhubarb, myoglobin, bilirubin, and porphyrins) causes false gross haematuria (pigmenturia) — coloured urine without pathological RBCs on microscopy."
      },
      {
        "letter": "B",
        "text": "Glomerular haematuria secondary to drug-induced IgA nephropathy",
        "rationale": "Glomerular haematuria shows ≥ 3 RBC/hpf with dysmorphic RBCs, RBC casts, and proteinuria."
      },
      {
        "letter": "C",
        "text": "Non-glomerular upper tract haematuria from a radiolucent uric acid stone",
        "rationale": "A renal stone causes true non-glomerular haematuria (≥ 3 monomorphic RBC/hpf), not 1 RBC/hpf with a negative dipstick."
      },
      {
        "letter": "D",
        "text": "Confirmed microscopic haematuria requiring urgent cystoscopy",
        "rationale": "Microscopic haematuria is defined as ≥ 3 RBC/hpf; 1 RBC/hpf is normal."
      }
    ],
    "clinicalPearl": "Always confirm suspected gross or dipstick-positive haematuria with urine microscopy (≥ 3 RBC/hpf) to exclude pigmenturia from foods, drugs like rifampicin, or myoglobin. ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "The MOST likely stone composition is — Calcium oxalate stone",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old steel-factory worker who works in high ambient heat, drinks little water, and takes high-dose calcium, vitamin D, and vitamin C supplements presents with severe left loin-to-groin colicky pain and gross haematuria. Urinalysis shows pH 6.0, 240 monomorphic RBC/hpf, no casts, and envelope-shaped (octahedral) crystals, while plain KUB X-ray demonstrates two strongly radiopaque calculi.",
    "question": "The MOST likely stone composition is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Struvite (triple phosphate) stone",
        "rationale": "Struvite stones require alkaline urine (pH > 7.0) from urease-producing UTI and show coffin-lid crystals."
      },
      {
        "letter": "B",
        "text": "Calcium oxalate stone",
        "rationale": "Calcium oxalate is the most common renal stone (~80% calcium stones), forms at any urinary pH (here pH 6.0), is strongly radiopaque, shows envelope-shaped / octahedral (dihydrate) or dumbbell/ovoid (monohydrate) crystals, and is promoted by dehydration (low urine volume), hypercalciuria (high calcium/vitamin D), and hyperoxaluria (high vitamin C)."
      },
      {
        "letter": "C",
        "text": "Pure uric acid stone",
        "rationale": "Pure uric acid stones are radiolucent on plain X-ray, form in acidic urine (pH < 5.5), and show rhomboid or rosette crystals."
      },
      {
        "letter": "D",
        "text": "Cystine stone",
        "rationale": "Cystine stones are faintly radiopaque/radiolucent, occur in inherited cystinuria (usually peak in 20s), and form hexagonal crystals."
      }
    ],
    "clinicalPearl": "Strongly radiopaque stones forming at any urinary pH with octahedral (\"envelope-shaped\") or dumbbell crystals are pathognomonic for calcium oxalate calculi. ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Select the SINGLE best answer. — Proteus species (a urease-producing bacter",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old woman with recurrent urinary tract infections presents with right flank pain, fever, and alkaline urine (pH 8.0). Plain abdominal X-ray shows a large radiopaque branching calculus filling the right renal pelvis and calyces, and urine microscopy reveals \"coffin-lid\" crystals. Urine culture is MOST likely to grow which organism?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Group A beta-haemolytic Streptococcus",
        "rationale": "Group A Streptococcus causes post-streptococcal GN, not urease-mediated staghorn calculi."
      },
      {
        "letter": "B",
        "text": "Enterococcus faecalis (non-urease-producing)",
        "rationale": "Non-urease-producing organisms do not hydrolyse urea to raise urinary pH > 7.0 and precipitate magnesium ammonium phosphate."
      },
      {
        "letter": "C",
        "text": "Proteus species (a urease-producing bacterium)",
        "rationale": "Struvite (magnesium ammonium phosphate / triple phosphate) stones (~10% of stones) form branching staghorn calculi in alkaline urine (pH > 7.0) with coffin-lid crystals, driven by urease-producing bacteria (Proteus, Klebsiella, Pseudomonas) that hydrolyse urea to NH₃ + CO₂ → NH₄⁺ + OH⁻, reducing phosphate solubility."
      },
      {
        "letter": "D",
        "text": "Candida albicans",
        "rationale": "Candida is not a urease-splitting bacterium responsible for triple-phosphate staghorn stones."
      }
    ],
    "clinicalPearl": "Staghorn calculus + alkaline urine (pH > 7.0) + coffin-lid crystals = struvite stone from urease-producing bacteria (Proteus, Klebsiella, Pseudomonas). ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which stone type and gold-standard imaging modality are  — Uric acid stone; non-contrast CT scan",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old man with chronic gout and a history of chemotherapy-induced tumour lysis presents with acute left renal colic and microscopic haematuria. His urinary pH is 5.0, and urine microscopy reveals rhomboid and rosette-shaped crystals. A plain abdominal KUB X-ray shows no visible calculus.",
    "question": "Which stone type and gold-standard imaging modality are MOST appropriate?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Struvite stone; abdominal X-ray repeat",
        "rationale": "Struvite stones are radiopaque (++), form in alkaline urine, and produce coffin-lid crystals."
      },
      {
        "letter": "B",
        "text": "Calcium oxalate stone; renal biopsy",
        "rationale": "Calcium oxalate stones are strongly radiopaque on KUB X-ray, and renal biopsy is not used to diagnose urolithiasis."
      },
      {
        "letter": "C",
        "text": "Calcium phosphate stone; intravenous urography",
        "rationale": "Calcium phosphate stones are strongly radiopaque on plain X-ray, form in alkaline urine, and show needle-like rosettes."
      },
      {
        "letter": "D",
        "text": "Uric acid stone; non-contrast CT scan",
        "rationale": "Uric acid stones (6–7% of stones) are radiolucent if pure (invisible on plain KUB X-ray), form in acidic urine (pH < 5.5) with hyperuricosuria (gout, tumour lysis syndrome, leukaemia), and display rhomboid or rosette crystals; CT scan is the gold-standard imaging test for renal stones."
      }
    ],
    "clinicalPearl": "Pure uric acid stones are radiolucent on plain X-ray, favour acidic urine (pH < 5.5) in gout/tumour lysis, and require a CT scan (gold standard) for confirmation. ---"
  },
  {
    "id": "urs_pat_l6_7_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Which additional qualitative laboratory test is MOST spe — Cyanide-nitroprusside test",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old man presents with his third episode of recurrent renal stones since adolescence. His urinary pH is 5.2, plain KUB X-ray shows a faintly radiopaque calculus, and urine microscopy reveals flat hexagonal crystals. Gross inspection of a previously passed stone showed an amber-coloured, waxy appearance.",
    "question": "Which additional qualitative laboratory test is MOST specific to confirm his underlying stone disorder?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Cyanide-nitroprusside test",
        "rationale": "Cystine stones (1–2% of stones) arise from an inherited renal transport defect (cystinuria, presenting in children/peak in 20s), favour acidic urine (pH < 5.5), are faintly radiopaque or radiolucent, appear amber and waxy grossly with hexagonal crystals microscopically, and are screened qualitatively using the cyanide-nitroprusside test."
      },
      {
        "letter": "B",
        "text": "Serum parathyroid hormone (PTH)",
        "rationale": "Serum PTH is ordered when serum calcium is elevated (hyperparathyroidism causing calcium stones)."
      },
      {
        "letter": "C",
        "text": "Anti-streptolysin O titre (ASOT)",
        "rationale": "ASOT detects prior streptococcal infection in post-streptococcal GN, not cystinuria."
      },
      {
        "letter": "D",
        "text": "Ammonium chloride loading test",
        "rationale": "Ammonium chloride loading test (along with serum HCO₃⁻ and urine anion gap) is used to investigate renal tubular acidosis (associated with calcium phosphate stones and alkaline urine)."
      }
    ],
    "clinicalPearl": "Young adult (20s) + recurrent stones + acidic urine + amber waxy stone + hexagonal crystals = cystinuria, confirmed qualitatively by the cyanide-nitroprusside test. ---"
  },
  {
    "id": "urs_pat_l6_7_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "A 65-year-old man develops reduced urine output 24 hours after an emergency laparotomy. ",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 65-year-old man develops reduced urine output 24 hours after an emergency laparotomy. (a) State the THREE diagnostic criteria for acute kidney injury (AKI) according to the 2012 KDIGO guidelines. (3 M) (b) Compare pre-renal oliguric AKI and intrinsic oliguric AKI across THREE urinary biochemical indices (urine sodium concentration, urine:plasma urea ratio, and urine:plasma osmolality ratio). (3 M)",
    "totalMarks": 6.5,
    "modelAnswer": "Part (a) — 3 Marks (1 M each × 3 KDIGO 2012 criteria):\n1. Increase in serum creatinine by ≥ 0.3 mg/dL (≥ 26.5 µmol/L) within 48 hours (1 M).\n2. Increase in serum creatinine to ≥ 1.5 times baseline within the prior 7 days (1 M).\n3. Urine output < 0.5 mL/kg/hour for > 6 hours (1 M).\nPart (b) — 3 Marks (1 M per parameter: 0.5 M for pre-renal value, 0.5 M for intrinsic value):\n1. Urine sodium concentration: Pre-renal < 20 mmol/L (0.5 M) vs. Intrinsic > 40 mmol/L (0.5 M).\n2. Urine : plasma urea ratio: Pre-renal > 20 : 1 (0.5 M) vs. Intrinsic < 10 : 1 (0.5 M).\n3. Urine : plasma osmolality ratio: Pre-renal > 1.5 : 1 (0.5 M) vs. Intrinsic < 1.1 : 1 (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l6_7_seq_1_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r2",
        "label": "1. Increase in serum creatinine by ≥ 0.3 mg/dL (≥ 26.5 µmol/L) within 48 hours",
        "marks": 1,
        "keywords": [
          "increase",
          "serum",
          "creatinine",
          "within",
          "hours"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r3",
        "label": "2. Increase in serum creatinine to ≥ 1.5 times baseline within the prior 7 days",
        "marks": 1,
        "keywords": [
          "increase",
          "serum",
          "creatinine",
          "times",
          "baseline",
          "within"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r4",
        "label": "3. Urine output < 0.5 mL/kg/hour for > 6 hours",
        "marks": 1,
        "keywords": [
          "urine",
          "output",
          "hour",
          "hours"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r6",
        "label": "1. Urine sodium concentration: Pre-renal < 20 mmol/L vs. Intrinsic > 40 mmol/L",
        "marks": 0.5,
        "keywords": [
          "urine",
          "sodium",
          "concentration",
          "pre-renal",
          "mmol",
          "intrinsic"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r7",
        "label": "2. Urine : plasma urea ratio: Pre-renal > 20 : 1 vs. Intrinsic < 10 : 1",
        "marks": 0.5,
        "keywords": [
          "urine",
          "plasma",
          "urea",
          "ratio",
          "pre-renal",
          "intrinsic"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_1_r8",
        "label": "3. Urine : plasma osmolality ratio: Pre-renal > 1.5 : 1 vs. Intrinsic < 1.1 : 1",
        "marks": 0.5,
        "keywords": [
          "urine",
          "plasma",
          "osmolality",
          "ratio",
          "pre-renal",
          "intrinsic"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Explain the TWO glomerular arteriolar autoregulatory responses that maintain GFR during ",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the TWO glomerular arteriolar autoregulatory responses that maintain GFR during decreased renal perfusion pressure, and explain how NSAIDs and ACE inhibitors/ARBs disrupt each mechanism. (4 M) (b) Outline TWO mechanisms that cause hypocalcaemia in acute kidney injury. (2 M)",
    "totalMarks": 7,
    "modelAnswer": "Part (a) — 4 Marks (2 M per arteriole):\n1. Afferent arteriole dilation: Mediated by vasodilatory prostaglandins (PGE₂, PGI₂) to increase blood flow into the glomerulus (1 M); NSAIDs inhibit prostaglandin synthesis, blocking afferent dilation and dropping GFR / worsening pre-renal AKI (1 M).\n2. Efferent arteriole constriction: Mediated by angiotensin II to maintain intraglomerular capillary hydrostatic/filtration pressure (1 M); ACE inhibitors / ARBs reduce angiotensin II action, blocking efferent constriction and lowering GFR further (1 M).\nPart (b) — 2 Marks (1 M per mechanism):\n1. Hyperphosphataemia / calcium-phosphate complexing: Retained serum phosphate complexes with serum calcium and deposits it into bone and other tissues, lowering serum Ca²⁺ (1 M).\n2. Inhibition of 1α-hydroxylase (↓ calcitriol): Hyperphosphataemia inhibits renal 1α-hydroxylase, reducing conversion of inactive vitamin D to active calcitriol, which decreases intestinal calcium absorption (1 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l6_7_seq_2_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 2,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_2_r2",
        "label": "1. Afferent arteriole dilation: Mediated by vasodilatory prostaglandins (PGE₂, PGI₂) to increase blood flow into the glomerulus ; NSAIDs inh",
        "marks": 1,
        "keywords": [
          "afferent",
          "arteriole",
          "dilation",
          "mediated",
          "vasodilatory",
          "prostaglandins"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_2_r3",
        "label": "2. Efferent arteriole constriction: Mediated by angiotensin II to maintain intraglomerular capillary hydrostatic/filtration pressure ; ACE i",
        "marks": 1,
        "keywords": [
          "efferent",
          "arteriole",
          "constriction",
          "mediated",
          "angiotensin",
          "maintain"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_2_r4",
        "label": "Part (b) — 2 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_2_r5",
        "label": "1. Hyperphosphataemia / calcium-phosphate complexing: Retained serum phosphate complexes with serum calcium and deposits it into bone and ot",
        "marks": 1,
        "keywords": [
          "hyperphosphataemia",
          "calcium-phosphate",
          "complexing",
          "retained",
          "serum",
          "phosphate"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_2_r6",
        "label": "2. Inhibition of 1α-hydroxylase (↓ calcitriol): Hyperphosphataemia inhibits renal 1α-hydroxylase, reducing conversion of inactive vitamin D ",
        "marks": 1,
        "keywords": [
          "inhibition",
          "-hydroxylase",
          "hyperphosphataemia",
          "inhibits",
          "renal",
          "reducing"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "A 60-year-old man with Stage 5 CKD (eGFR 10 mL/min/1.73 m²) has bilateral shrunken kidne",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 60-year-old man with Stage 5 CKD (eGFR 10 mL/min/1.73 m²) has bilateral shrunken kidneys and biochemical features of mineral and bone disorder (CKD-MBD). (a) State FOUR characteristic microscopic features of an \"end-stage kidney\". (2 M) (b) Explain the pathogenesis of CKD-MBD (renal osteodystrophy), including the roles of phosphate retention, FGF23, calcitriol, PTH, and metastatic calcification. (4 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 2 Marks (0.5 M each × 4, any four):\n1. Fibrotic renal cortex (0.5 M).\n2. Sclerotic glomeruli with hyaline obliteration (0.5 M).\n3. Scattered interstitial chronic inflammatory cell infiltrates (0.5 M).\n4. Thickened renal arteries (0.5 M).\n5. Dilated tubules filled with pink casts giving a \"thyroidization\" appearance (0.5 M).\nPart (b) — 4 Marks (0.5–1 M per linked step):\n1. Phosphate retention & FGF23: Nephron loss causes phosphate retention (hyperphosphataemia), which increases FGF23 production and inhibits renal calcitriol (1α-hydroxylase) synthesis (1 M).\n2. Hypocalcaemia: Reduced calcitriol decreases intestinal Ca²⁺ absorption, resulting in hypocalcaemia (1 M).\n3. Secondary hyperparathyroidism: Hypocalcaemia, low calcitriol, and down-regulation of calcium-sensing receptors (CaSR) and vitamin D receptors (VDR) stimulate excessive PTH secretion → increased bone resorption (plus acidosis-induced bone demineralization / osteomalacia) (1 M).\n4. Metastatic calcification: When high serum phosphate exceeds the calcium × phosphate solubility product, metastatic calcification occurs in blood vessels and contributes to sclerotic bone deposits (osteosclerosis) (1 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l6_7_seq_3_r1",
        "label": "Part (a) — 2 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r2",
        "label": "1. Fibrotic renal cortex",
        "marks": 0.5,
        "keywords": [
          "fibrotic",
          "renal",
          "cortex"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r3",
        "label": "2. Sclerotic glomeruli with hyaline obliteration",
        "marks": 0.5,
        "keywords": [
          "sclerotic",
          "glomeruli",
          "hyaline",
          "obliteration"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r4",
        "label": "3. Scattered interstitial chronic inflammatory cell infiltrates",
        "marks": 0.5,
        "keywords": [
          "scattered",
          "interstitial",
          "chronic",
          "inflammatory",
          "cell",
          "infiltrates"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r5",
        "label": "4. Thickened renal arteries",
        "marks": 0.5,
        "keywords": [
          "thickened",
          "renal",
          "arteries"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r6",
        "label": "5. Dilated tubules filled with pink casts giving a \"thyroidization\" appearance",
        "marks": 0.5,
        "keywords": [
          "dilated",
          "tubules",
          "filled",
          "pink",
          "casts",
          "giving"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r7",
        "label": "Part (b) — 4 Marks (0.5–1 M per linked step):",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r8",
        "label": "1. Phosphate retention & FGF23: Nephron loss causes phosphate retention (hyperphosphataemia), which increases FGF23 production and inhibits ",
        "marks": 1,
        "keywords": [
          "phosphate",
          "retention",
          "fgf23",
          "nephron",
          "loss",
          "causes"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r9",
        "label": "2. Hypocalcaemia: Reduced calcitriol decreases intestinal Ca²⁺ absorption, resulting in hypocalcaemia",
        "marks": 1,
        "keywords": [
          "hypocalcaemia",
          "reduced",
          "calcitriol",
          "decreases",
          "intestinal",
          "absorption"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r10",
        "label": "3. Secondary hyperparathyroidism: Hypocalcaemia, low calcitriol, and down-regulation of calcium-sensing receptors (CaSR) and vitamin D recep",
        "marks": 1,
        "keywords": [
          "secondary",
          "hyperparathyroidism",
          "hypocalcaemia",
          "calcitriol",
          "down-regulation",
          "calcium-sensing"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_3_r11",
        "label": "4. Metastatic calcification: When high serum phosphate exceeds the calcium × phosphate solubility product, metastatic calcification occurs i",
        "marks": 1,
        "keywords": [
          "metastatic",
          "calcification",
          "high",
          "serum",
          "phosphate",
          "exceeds"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Define microscopic haematuria and list FOUR causes of false gross haematuria (pigmenturi",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Define microscopic haematuria and list FOUR causes of false gross haematuria (pigmenturia), including at least ONE food, ONE drug, and ONE endogenous substance. (3 M) (b) Contrast glomerular and non-glomerular haematuria in terms of site/pathophysiology, RBC morphology, and associated urinary findings. (3 M)",
    "totalMarks": 7,
    "modelAnswer": "Part (a) — 3 Marks:\nDefinition of microscopic haematuria (1 M): Presence of ≥ 3 RBC per high-power field (hpf) on microscopic examination of a single properly collected urine specimen (0.5 M); positive urine dipstick alone must be confirmed by microscopy (0.5 M).\nFour causes of false gross haematuria / pigmenturia (0.5 M each × 4 = 2 M; must include ≥ 1 food, ≥ 1 drug, ≥ 1 endogenous):\nFood: beetroot, rhubarb, blackberries, or artificial food colourings (0.5 M).\nDrug: rifampicin, phenazopyridine, phenytoin, or hydroxocobalamin (0.5 M).\nEndogenous: myoglobin, bilirubin, or porphyrins (0.5 M).\nAny fourth valid item from the above lists (0.5 M).\nPart (b) — 3 Marks (1 M per comparison domain: 0.5 M glomerular vs. 0.5 M non-glomerular):\n1. Pathophysiology: Glomerular = damage/dysfunction of the glomerular filtration barrier allowing RBCs and protein to escape (0.5 M); Non-glomerular = disruption of uroepithelium integrity distal to glomeruli (mechanical, chemical, inflammation, erosion, trauma) (0.5 M).\n2. RBC morphology: Glomerular = dysmorphic RBCs (misshapen/fragmented, e.g., acanthocytes, crenated/ghost cells from mechanical passage through narrow glomeruli/tubules) (0.5 M); Non-glomerular = monomorphic RBCs (uniform normal size and shape) (0.5 M).\n3. Associated urinary findings: Glomerular = RBC casts (trapped in Tamm-Horsfall protein in distal tubules) and significant proteinuria (0.5 M); Non-glomerular = absence of RBC casts and no significant glomerular proteinuria (may show crystals, leukocytes/nitrites if UTI, or neoplastic cells on cytology) (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l6_7_seq_4_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r2",
        "label": "Definition of microscopic haematuria : Presence of ≥ 3 RBC per high-power field (hpf) on microscopic examination of a single properly collec",
        "marks": 1,
        "keywords": [
          "definition",
          "microscopic",
          "haematuria",
          "presence",
          "high-power",
          "field"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r3",
        "label": "Four causes of false gross haematuria / pigmenturia :",
        "marks": 0.5,
        "keywords": [
          "four",
          "causes",
          "gross",
          "haematuria",
          "pigmenturia"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r4",
        "label": "Food: beetroot, rhubarb, blackberries, or artificial food colourings",
        "marks": 0.5,
        "keywords": [
          "food",
          "beetroot",
          "rhubarb",
          "blackberries",
          "artificial",
          "colourings"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r5",
        "label": "Drug: rifampicin, phenazopyridine, phenytoin, or hydroxocobalamin",
        "marks": 0.5,
        "keywords": [
          "drug",
          "rifampicin",
          "phenazopyridine",
          "phenytoin",
          "hydroxocobalamin"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r6",
        "label": "Endogenous: myoglobin, bilirubin, or porphyrins",
        "marks": 0.5,
        "keywords": [
          "endogenous",
          "myoglobin",
          "bilirubin",
          "porphyrins"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r7",
        "label": "Any fourth valid item from the above lists",
        "marks": 0.5,
        "keywords": [
          "fourth",
          "valid",
          "item",
          "above",
          "lists"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r8",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r9",
        "label": "1. Pathophysiology: Glomerular = damage/dysfunction of the glomerular filtration barrier allowing RBCs and protein to escape ; Non-glomerula",
        "marks": 0.5,
        "keywords": [
          "pathophysiology",
          "glomerular",
          "damage",
          "dysfunction",
          "filtration",
          "barrier"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r10",
        "label": "2. RBC morphology: Glomerular = dysmorphic RBCs (misshapen/fragmented, e.g., acanthocytes, crenated/ghost cells from mechanical passage thro",
        "marks": 0.5,
        "keywords": [
          "morphology",
          "glomerular",
          "dysmorphic",
          "rbcs",
          "non-glomerular",
          "monomorphic"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_4_r11",
        "label": "3. Associated urinary findings: Glomerular = RBC casts (trapped in Tamm-Horsfall protein in distal tubules) and significant proteinuria ; No",
        "marks": 0.5,
        "keywords": [
          "associated",
          "urinary",
          "findings",
          "glomerular",
          "casts",
          "significant"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l6_7_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-6-7-aki-ckd-haematuria-renal-stones",
    "lectureTitle": "LEC 6 & 7: AKI, CKD, Haematuria & Renal Stones",
    "title": "Outline the pathogenesis of renal stone formation under supersaturation, THREE promoters",
    "sourceTag": "UiTM URS · PAT LEC 6 & 7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Outline the pathogenesis of renal stone formation under supersaturation, THREE promoters of crystallisation, and inhibitors of crystallisation (explaining citrate's mechanism). (3 M) (b) Compare calcium oxalate, struvite, uric acid, and cystine stones with respect to preferred urinary pH, radiopacity on plain X-ray, and microscopic crystal shape. (3 M)",
    "totalMarks": 6.25,
    "modelAnswer": "Part (a) — 3 Marks:\n1. Supersaturation (0.5 M): Excess urinary concentration of stone-forming solutes (calcium, oxalate, phosphate, uric acid) exceeds their solubility → crystal nucleation (0.5 M).\n2. Three promoters of crystallisation (0.5 M each × 3 = 1.5 M):\nDecreased urine volume → concentrated urine (supersaturation) + low flow rate (less crystal washout) (0.5 M).\nChanges in urinary pH → acidic urine (< 5.5) promotes uric acid/cystine; alkaline urine (> 7.0) promotes struvite/calcium phosphate (0.5 M).\nBacterial infection → urea-splitting organisms produce NH₃ and alkaline urine (struvite), and bacteria act as a nidus (0.5 M).\n3. Deficiency of inhibitors & citrate mechanism (1 M): Inhibitors include citrate, magnesium, Tamm-Horsfall proteins, osteopontin, and nephrocalcin (0.5 M for naming citrate + ≥ 1 other inhibitor); citrate chelates Ca²⁺ to form a soluble complex (reducing supersaturation) and binds crystal surfaces to prevent aggregation, growth, and epithelial adherence (0.5 M).\nPart (b) — 3 Marks (0.75 M per stone: 0.25 M pH, 0.25 M radiopacity, 0.25 M microscopic crystal):\n1. Calcium oxalate: Any urinary pH (0.25 M) | Strongly radiopaque +++ (0.25 M) | Dumbbell/ovoid (monohydrate) or octahedral / envelope-shaped (dihydrate) (0.25 M).\n2. Struvite (triple phosphate): Alkaline urine, pH > 7.0 (0.25 M) | Radiopaque ++ (0.25 M) | Coffin-lid crystals (0.25 M).\n3. Uric acid: Acidic urine, pH < 5.5 (0.25 M) | Radiolucent if pure (0.25 M) | Rhomboid or rosettes (0.25 M).\n4. Cystine: Acidic urine, pH < 5.5 (0.25 M) | Faintly radiopaque (+/-) or radiolucent (0.25 M) | Hexagonal crystals (0.25 M).",
    "rubric": [
      {
        "id": "urs_pat_l6_7_seq_5_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r2",
        "label": "1. Supersaturation : Excess urinary concentration of stone-forming solutes (calcium, oxalate, phosphate, uric acid) exceeds their solubility",
        "marks": 0.5,
        "keywords": [
          "supersaturation",
          "excess",
          "urinary",
          "concentration",
          "stone-forming",
          "solutes"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r3",
        "label": "2. Three promoters of crystallisation :",
        "marks": 0.5,
        "keywords": [
          "three",
          "promoters",
          "crystallisation"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r4",
        "label": "Decreased urine volume → concentrated urine (supersaturation) + low flow rate (less crystal washout)",
        "marks": 0.5,
        "keywords": [
          "decreased",
          "urine",
          "volume",
          "concentrated",
          "flow",
          "rate"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r5",
        "label": "Changes in urinary pH → acidic urine (< 5.5) promotes uric acid/cystine; alkaline urine (> 7.0) promotes struvite/calcium phosphate",
        "marks": 0.5,
        "keywords": [
          "changes",
          "urinary",
          "acidic",
          "urine",
          "promotes",
          "uric"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r6",
        "label": "Bacterial infection → urea-splitting organisms produce NH₃ and alkaline urine (struvite), and bacteria act as a nidus",
        "marks": 0.5,
        "keywords": [
          "bacterial",
          "infection",
          "urea-splitting",
          "organisms",
          "produce",
          "alkaline"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r7",
        "label": "3. Deficiency of inhibitors & citrate mechanism : Inhibitors include citrate, magnesium, Tamm-Horsfall proteins, osteopontin, and nephrocalc",
        "marks": 1,
        "keywords": [
          "deficiency",
          "inhibitors",
          "citrate",
          "mechanism",
          "include",
          "magnesium"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r8",
        "label": "Part (b) — 3 Marks :",
        "marks": 0.75,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r9",
        "label": "1. Calcium oxalate: Any urinary pH | Strongly radiopaque +++ | Dumbbell/ovoid (monohydrate) or octahedral / envelope-shaped (dihydrate)",
        "marks": 0.25,
        "keywords": [
          "calcium",
          "oxalate",
          "urinary",
          "strongly",
          "radiopaque",
          "dumbbell"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r10",
        "label": "2. Struvite (triple phosphate): Alkaline urine, pH > 7.0 | Radiopaque ++ | Coffin-lid crystals",
        "marks": 0.25,
        "keywords": [
          "struvite",
          "alkaline",
          "urine",
          "radiopaque",
          "coffin-lid",
          "crystals"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r11",
        "label": "3. Uric acid: Acidic urine, pH < 5.5 | Radiolucent if pure | Rhomboid or rosettes",
        "marks": 0.25,
        "keywords": [
          "uric",
          "acid",
          "acidic",
          "urine",
          "radiolucent",
          "pure"
        ]
      },
      {
        "id": "urs_pat_l6_7_seq_5_r12",
        "label": "4. Cystine: Acidic urine, pH < 5.5 | Faintly radiopaque (+/-) or radiolucent | Hexagonal crystals",
        "marks": 0.25,
        "keywords": [
          "cystine",
          "acidic",
          "urine",
          "faintly",
          "radiopaque",
          "radiolucent"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l8_mtf_1",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "MTF 1",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding renal oncocytoma and general features of renal cell carcinoma (RCC):",
    "statements": [
      {
        "id": "urs_pat_l8_mtf_1_a",
        "label": "A",
        "text": "Oncocytoma is a benign renal tumour arising from the intercalated cells of the collecting ducts and accounts for 10% of renal neoplasms.",
        "isTrue": true,
        "rationale": "Oncocytoma is a benign tumour arising from intercalated cells of collecting ducts, comprising 10% of renal neoplasms."
      },
      {
        "id": "urs_pat_l8_mtf_1_b",
        "label": "B",
        "text": "Grossly, oncocytoma has a mahogany-brown cut surface with a characteristic central stellate scar.",
        "isTrue": true,
        "rationale": "Oncocytoma is classically well-circumscribed, mahogany brown on cut surface, with a central stellate scar."
      },
      {
        "id": "urs_pat_l8_mtf_1_c",
        "label": "C",
        "text": "Renal cell carcinoma accounts for 80–85% of all primary malignant neoplasms of the kidney and is derived from the renal tubular epithelium.",
        "isTrue": true,
        "rationale": "RCC makes up 80–85% of primary malignant kidney neoplasms and originates from renal tubular epithelium."
      },
      {
        "id": "urs_pat_l8_mtf_1_d",
        "label": "D",
        "text": "Renal cell carcinoma affects women twice as commonly as men and is mainly located in the renal medulla.",
        "isTrue": false,
        "trapWord": "women\" and \"medulla\" — both reversed",
        "rationale": "RCC affects men twice as commonly as women and is mainly located in the renal cortex (not medulla)."
      },
      {
        "id": "urs_pat_l8_mtf_1_e",
        "label": "E",
        "text": "Long-term dialysis (acquired adult cystic kidney disease), cigarette smoking, cadmium/asbestos exposure, and unopposed oestrogen therapy are risk factors for RCC.",
        "isTrue": true,
        "rationale": "Risk factors include male gender, cigarette smoking, hypertension, obesity, cadmium/asbestos/heavy metals, long-term dialysis (acquired adult cystic kidney disease), tuberous sclerosis, unopposed oestrogen therapy, and VHL gene mutation."
      }
    ]
  },
  {
    "id": "urs_pat_l8_mtf_2",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "MTF 2",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding clear cell renal cell carcinoma genetics, paraneoplastic syndromes, and morphology:",
    "statements": [
      {
        "id": "urs_pat_l8_mtf_2_a",
        "label": "A",
        "text": "Clear cell carcinoma is the most common subtype of RCC (65%) and is associated with homozygous loss or inactivation of the VHL tumour suppressor protein.",
        "isTrue": true,
        "rationale": "Clear cell RCC comprises 65% of RCCs (mostly sporadic in 60s–70s) and is linked to homozygous loss/inactivation of VHL tumour suppressor protein."
      },
      {
        "id": "urs_pat_l8_mtf_2_b",
        "label": "B",
        "text": "Von Hippel-Lindau (VHL) disease is an autosomal recessive disorder presenting with cerebellar and retinal haemangioblastomas, bilateral renal cysts, and clear cell RCC.",
        "isTrue": false,
        "trapWord": "autosomal recessive",
        "rationale": "Von Hippel-Lindau disease is an autosomal dominant disorder, not autosomal recessive."
      },
      {
        "id": "urs_pat_l8_mtf_2_c",
        "label": "C",
        "text": "Paraneoplastic syndromes occur in up to 40% of RCC cases and include hypercalcaemia (PTHrP), hypertension (renin), polycythaemia (EPO), and Cushing syndrome (ectopic ACTH).",
        "isTrue": true,
        "rationale": "Up to 40% of RCC patients develop paraneoplastic endocrine/metabolic syndromes mediated by PTHrP, renin, EPO, or ectopic ACTH."
      },
      {
        "id": "urs_pat_l8_mtf_2_d",
        "label": "D",
        "text": "Grossly, clear cell RCC is typically golden yellow due to its high lipid content, with a well-circumscribed pseudocapsule and areas of haemorrhage and necrosis.",
        "isTrue": true,
        "rationale": "Clear cell RCC is characteristically golden yellow (lipid-rich), solitary, well-circumscribed with a pseudocapsule, variegated solid-cystic, with haemorrhage and necrosis."
      },
      {
        "id": "urs_pat_l8_mtf_2_e",
        "label": "E",
        "text": "Histologically, clear cell RCC shows nests and sheets of lipid-laden clear cells separated by a prominent dense desmoplastic stroma.",
        "isTrue": false,
        "rationale": "Clear cell RCC has a delicate chicken-wire vasculature and usually NO desmoplastic stroma. (Trap phrase: \"prominent dense desmoplastic stroma\".)"
      }
    ]
  },
  {
    "id": "urs_pat_l8_mtf_3",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "MTF 3",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding RCC spread, non-clear cell RCC subtypes, and Wilms tumour:",
    "statements": [
      {
        "id": "urs_pat_l8_mtf_3_a",
        "label": "A",
        "text": "Renal sinus invasion is the most common pathway of spread in clear cell RCC.",
        "isTrue": true,
        "rationale": "Renal sinus invasion is the most common pathway of spread in clear cell RCC (alongside direct invasion and haematogenous spread)."
      },
      {
        "id": "urs_pat_l8_mtf_3_b",
        "label": "B",
        "text": "Lymphatic spread is more common in clear cell RCC than in papillary RCC or chromophobe RCC.",
        "isTrue": false,
        "trapWord": "more common\" reverses the comparison",
        "rationale": "Lymphatic spread is less common in clear cell RCC compared to papillary RCC and chromophobe RCC (clear cell RCC spreads predominantly via renal sinus and haematogenous routes)."
      },
      {
        "id": "urs_pat_l8_mtf_3_c",
        "label": "C",
        "text": "Papillary RCC is frequently associated with activating mutations of the MET oncogene and is often bilateral and multiple.",
        "isTrue": true,
        "rationale": "Papillary RCC is linked to increased expression and activating mutations of the MET oncogene, tends to be bilateral and multiple, and shows papillae with fibrovascular cores."
      },
      {
        "id": "urs_pat_l8_mtf_3_d",
        "label": "D",
        "text": "Chromophobe RCC characteristically shows reticulated cytoplasm and raisinoid hyperchromatic nuclei surrounded by perinuclear halos.",
        "isTrue": true,
        "rationale": "Chromophobe RCC is tan-brown grossly and shows distinct cell membranes, reticulated cytoplasm, and raisinoid hyperchromatic nuclei with halos."
      },
      {
        "id": "urs_pat_l8_mtf_3_e",
        "label": "E",
        "text": "Wilms tumour (nephroblastoma) is the 3rd most common solid cancer in children under 10 years old and displays a triphasic pattern of blastemal, epithelial, and stromal elements.",
        "isTrue": true,
        "rationale": "Wilms tumour arises from nephrogenic blastema, is a \"small round blue cell\" embryonal tumour with triphasic elements (blastemal, epithelial, stromal), and is the 3rd most common solid cancer in children < 10 years old."
      }
    ]
  },
  {
    "id": "urs_pat_l8_mtf_4",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "MTF 4",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding inverted urothelial papilloma and precursor pathways of urothelial carcinoma:",
    "statements": [
      {
        "id": "urs_pat_l8_mtf_4_a",
        "label": "A",
        "text": "Inverted urothelial papilloma is a benign urothelial neoplasm showing an endophytic growth of complex interconnecting trabeculae composed of bland cells without cytologic atypia.",
        "isTrue": true,
        "rationale": "Inverted urothelial papilloma is benign, grows endophytically as interconnecting trabeculae, and consists of uniform bland urothelial cells with preserved polarity and no atypia."
      },
      {
        "id": "urs_pat_l8_mtf_4_b",
        "label": "B",
        "text": "Majority of urinary bladder cancers are transitional cell (urothelial) carcinomas, typically affecting patients aged 50–80 years.",
        "isTrue": true,
        "rationale": "Transitional cell carcinoma (invasive urothelial carcinoma) accounts for the majority of bladder cancers (peak age 50–80 years)."
      },
      {
        "id": "urs_pat_l8_mtf_4_c",
        "label": "C",
        "text": "In the non-papillary (flat) pathway, urothelial carcinoma in situ (CIS) is driven by FGFR3 mutations and 9q loss and rarely progresses to invasion.",
        "isTrue": false,
        "rationale": "Flat urothelial CIS is driven by TP53 mutations, RB loss, and 17p loss and carries a 50–75% risk of progression to invasive carcinoma; FGFR3/9q loss drives the low-grade papillary pathway. (Trap phrase: swaps CIS drivers/risk with the low-grade papillary pathway.)"
      },
      {
        "id": "urs_pat_l8_mtf_4_d",
        "label": "D",
        "text": "Low-grade papillary urothelial carcinoma is associated with FGFR3 mutations and 9q loss, with < 10% progression to high-grade disease.",
        "isTrue": true,
        "rationale": "Low-grade papillary urothelial carcinoma is driven by FGFR3 mutations and 9q loss, progresses to high-grade in < 10% of cases, and is rarely invasive."
      },
      {
        "id": "urs_pat_l8_mtf_4_e",
        "label": "E",
        "text": "About 50% of patients presenting with invasive urothelial carcinoma have no identifiable precursor lesion.",
        "isTrue": true,
        "rationale": "Approximately 50% of invasive urothelial carcinomas present with no precursor lesion found."
      }
    ]
  },
  {
    "id": "urs_pat_l8_mtf_5",
    "format": "MTF",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "MTF 5",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding bladder carcinoma morphology, squamous cell carcinoma, and clinical features:",
    "statements": [
      {
        "id": "urs_pat_l8_mtf_5_a",
        "label": "A",
        "text": "Occupational exposure to aromatic amines and azo dyes, prior cyclophosphamide therapy, and tobacco smoking are established risk factors for bladder carcinoma.",
        "isTrue": true,
        "rationale": "Risk factors include tobacco smoking, aromatic amines/hydrocarbons (azo dyes), cyclophosphamide, radiation, long-term analgesics, chronic inflammation, male gender, family history, and Schistosoma haematobium."
      },
      {
        "id": "urs_pat_l8_mtf_5_b",
        "label": "B",
        "text": "Squamous cell carcinoma of the bladder is more common in Middle Eastern countries such as Egypt where urinary Schistosoma haematobium is endemic.",
        "isTrue": true,
        "rationale": "Endemic urinary schistosomiasis (Schistosoma haematobium) causes chronic bladder irritation and infection, strongly predisposing to squamous cell carcinoma (e.g., in Egypt)."
      },
      {
        "id": "urs_pat_l8_mtf_5_c",
        "label": "C",
        "text": "Painless haematuria (visible or microscopic) is the key early warning symptom of urothelial carcinoma and helps differentiate it from UTI or stones.",
        "isTrue": true,
        "rationale": "Painless (often intermittent) haematuria is frequently the sole early symptom of urothelial carcinoma; absence of pain differentiates it from UTI or renal stones."
      },
      {
        "id": "urs_pat_l8_mtf_5_d",
        "label": "D",
        "text": "Recurrence of urothelial carcinoma is rare after local excision.",
        "isTrue": false,
        "trapWord": "rare",
        "rationale": "Recurrence is common after excision of urothelial carcinoma."
      },
      {
        "id": "urs_pat_l8_mtf_5_e",
        "label": "E",
        "text": "Positive involvement of the muscularis propria (detrusor muscle) is a crucial prognostic factor that usually requires radical cystectomy.",
        "isTrue": true,
        "rationale": "Extent of invasion (especially detrusor / muscularis propria involvement), stage, and grade determine prognosis; muscularis propria invasion typically mandates radical cystectomy."
      }
    ]
  },
  {
    "id": "urs_pat_l8_sbaq_1",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "The MOST likely diagnosis is — Renal oncocytoma",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old man undergoes partial nephrectomy for an incidental, well-circumscribed 4 cm renal mass discovered on ultrasound. Gross sectioning reveals a homogeneous mahogany-brown tumour with a prominent central stellate scar. Microscopy shows nests of large, round eosinophilic cells with dense granular cytoplasm packed with mitochondria and regular round nuclei with even chromatin.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Clear cell renal cell carcinoma",
        "rationale": "Clear cell RCC is golden yellow (lipid-rich) with haemorrhage/necrosis and clear cytoplasm, not mahogany brown with a central stellate scar and eosinophilic granular cytoplasm."
      },
      {
        "letter": "B",
        "text": "Renal oncocytoma",
        "rationale": "Oncocytoma is a benign kidney tumour (10% of renal neoplasms) arising from intercalated cells of collecting ducts, classically showing a well-circumscribed mahogany-brown cut surface with a central stellate scar and mitochondria-rich eosinophilic oncocytes with regular round nuclei."
      },
      {
        "letter": "C",
        "text": "Chromophobe renal cell carcinoma",
        "rationale": "Chromophobe RCC is tan-brown without the classic oncocytoma uniform mitochondrial granularity, and histologically features reticulated cytoplasm and raisinoid hyperchromatic nuclei with perinuclear halos."
      },
      {
        "letter": "D",
        "text": "Papillary renal cell carcinoma",
        "rationale": "Papillary RCC is often bilateral/multiple and shows papillary architecture with fibrovascular cores."
      }
    ],
    "clinicalPearl": "Mahogany-brown renal tumour + central stellate scar + mitochondria-packed eosinophilic cells with regular round nuclei = benign renal oncocytoma."
  },
  {
    "id": "urs_pat_l8_sbaq_2",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which genetic defect and inheritance pattern MOST accura — Autosomal dominant inactivation of the VHL",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old man presents with ataxia, visual disturbance, and gross haematuria. MRI reveals cerebellar and retinal haemangioblastomas, while abdominal CT demonstrates bilateral renal cysts and a solid cortical mass in the left kidney. Biopsy confirms clear cell renal cell carcinoma.",
    "question": "Which genetic defect and inheritance pattern MOST accurately explain his syndrome?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Autosomal dominant mutation of FGFR3 with 9q loss",
        "rationale": "FGFR3 mutations and 9q loss drive low-grade papillary urothelial carcinoma of the urinary tract."
      },
      {
        "letter": "B",
        "text": "Sporadic deletion of the RB1 gene without germline inheritance",
        "rationale": "RB1 loss is a driver of flat urothelial CIS, not VHL syndrome."
      },
      {
        "letter": "C",
        "text": "Autosomal dominant inactivation of the VHL tumour suppressor gene",
        "rationale": "Von Hippel-Lindau (VHL) disease is an autosomal dominant familial syndrome caused by VHL tumour suppressor gene inactivation, classically presenting with cerebellar and retinal haemangioblastomas, bilateral renal cysts, and clear cell RCC."
      },
      {
        "letter": "D",
        "text": "Autosomal recessive activating mutation of the MET oncogene",
        "rationale": "Activating mutations of the MET oncogene are associated with papillary RCC, and VHL disease is autosomal dominant (not recessive)."
      }
    ],
    "clinicalPearl": "Autosomal dominant von Hippel-Lindau disease pairs cerebellar/retinal haemangioblastomas with bilateral renal cysts and clear cell RCC."
  },
  {
    "id": "urs_pat_l8_sbaq_3",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which underlying condition MOST directly predisposed thi — Acquired adult cystic kidney disease",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old male smoker who has been on long-term haemodialysis for 9 years presents with right-sided flank pain, gross haematuria, and a palpable abdominal mass. CT imaging reveals a solitary, large cortical mass arising from a kidney containing multiple acquired cysts.",
    "question": "Which underlying condition MOST directly predisposed this dialysis patient to renal cell carcinoma?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Nephrogenic blastema persistence",
        "rationale": "Persistence of nephrogenic blastema gives rise to Wilms tumour in young children (< 10 years old), not adult RCC."
      },
      {
        "letter": "B",
        "text": "Urinary schistosomiasis",
        "rationale": "Schistosoma haematobium predisposes to squamous cell carcinoma of the urinary bladder, not renal cell carcinoma."
      },
      {
        "letter": "C",
        "text": "Inverted urothelial papilloma",
        "rationale": "Inverted urothelial papilloma is a benign urothelial lesion of the urinary tract, not a precursor of RCC."
      },
      {
        "letter": "D",
        "text": "Acquired adult cystic kidney disease",
        "rationale": "Long-term dialysis predisposes patients to acquired adult cystic kidney disease, an established risk factor for RCC (alongside male gender, smoking, hypertension, obesity, cadmium/asbestos exposure, tuberous sclerosis, unopposed oestrogen, and VHL mutation); the patient also exhibits the classic RCC triad (flank pain, gross haematuria, palpable mass)."
      }
    ],
    "clinicalPearl": "Long-term dialysis patients with acquired adult cystic kidney disease carry an elevated risk of clear cell RCC, classically presenting with the triad of flank pain, gross haematuria, and a palpable mass."
  },
  {
    "id": "urs_pat_l8_sbaq_4",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which tumour-derived mediator is MOST likely responsible — Parathyroid hormone-related protein (PTHrP",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 65-year-old man with a newly diagnosed unilateral renal cell carcinoma presents with progressive fatigue, confusion, bone pain, and recurrent kidney stones. Serum calcium is markedly elevated, while endogenous parathyroid hormone is suppressed.",
    "question": "Which tumour-derived mediator is MOST likely responsible for this paraneoplastic syndrome?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Parathyroid hormone-related protein (PTHrP)",
        "rationale": "Tumour secretion of PTHrP increases bone resorption and decreases renal Ca²⁺ excretion, producing paraneoplastic hypercalcaemia (fatigue, confusion, bone pain, kidney stones) — one of the paraneoplastic syndromes seen in up to 40% of RCC cases."
      },
      {
        "letter": "B",
        "text": "Ectopic adrenocorticotropic hormone (ACTH)",
        "rationale": "Ectopic ACTH stimulates adrenal cortisol overproduction, causing paraneoplastic Cushing syndrome (moon face, buffalo hump, central obesity, striae, muscle weakness)."
      },
      {
        "letter": "C",
        "text": "Erythropoietin (EPO)",
        "rationale": "Excess EPO causes polycythaemia (erythrocytosis) with elevated haematocrit, red flush (plethora), headache, and clot risk."
      },
      {
        "letter": "D",
        "text": "Excess renin",
        "rationale": "Excess renin activates RAAS and causes salt retention with severe, resistant hypertension."
      }
    ],
    "clinicalPearl": "Up to 40% of RCCs produce paraneoplastic syndromes — hypercalcaemia is driven by PTHrP, increasing bone resorption and decreasing renal Ca²⁺ excretion."
  },
  {
    "id": "urs_pat_l8_sbaq_5",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which paraneoplastic hormone produced by his tumour is M — Erythropoietin (EPO)",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man with a 7 cm left renal cortical tumour presents with headaches, a ruddy facial plethora, and an elevated haematocrit of 58% despite normal oxygen saturation and no lung disease.",
    "question": "Which paraneoplastic hormone produced by his tumour is MOST likely causing this presentation?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Excess renin",
        "rationale": "Excess renin activates RAAS to cause severe, resistant hypertension."
      },
      {
        "letter": "B",
        "text": "Erythropoietin (EPO)",
        "rationale": "Excess erythropoietin (EPO) production by RCC stimulates bone marrow erythrocyte production, resulting in paraneoplastic polycythaemia (erythrocytosis) characterized by elevated haematocrit, red flush (plethora), headache, and increased clot risk."
      },
      {
        "letter": "C",
        "text": "Ectopic ACTH",
        "rationale": "Ectopic ACTH causes Cushing syndrome rather than isolated erythrocytosis."
      },
      {
        "letter": "D",
        "text": "Parathyroid hormone-related protein (PTHrP)",
        "rationale": "PTHrP causes hypercalcaemia, not erythrocytosis."
      }
    ],
    "clinicalPearl": "Unexplained polycythaemia (high haematocrit and plethora) in an older patient with a renal mass is a classic paraneoplastic effect of tumour-derived EPO."
  },
  {
    "id": "urs_pat_l8_sbaq_6",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which microscopic appearance is MOST characteristic of t — Nests and sheets of lipid-laden clear cell",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A radical nephrectomy specimen from a 64-year-old man contains a solitary, large, well-circumscribed cortical mass with a pseudocapsule and a golden-yellow, variegated solid-cystic cut surface with haemorrhage and necrosis.",
    "question": "Which microscopic appearance is MOST characteristic of this tumour?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Cells with reticulated cytoplasm and raisinoid hyperchromatic nuclei surrounded by halos",
        "rationale": "Reticulated cytoplasm with raisinoid hyperchromatic nuclei and perinuclear halos defines chromophobe RCC."
      },
      {
        "letter": "B",
        "text": "Papillary fronds lined by eosinophilic cells over fibrovascular cores",
        "rationale": "Papillary fronds with fibrovascular cores define papillary RCC."
      },
      {
        "letter": "C",
        "text": "Nests and sheets of lipid-laden clear cells with well-defined membranes and chicken-wire vasculature",
        "rationale": "Clear cell RCC appears golden yellow grossly due to high lipid content and histologically shows nests and sheets of cells with well-defined cell membranes, lipid-laden clear cytoplasm, small round nuclei, chicken-wire vasculature, and usually no desmoplastic stroma (high-grade tumours may show anaplastic cells and sarcomatoid differentiation)."
      },
      {
        "letter": "D",
        "text": "Triphasic blastemal, epithelial, and stromal elements forming small round blue cells",
        "rationale": "Triphasic small round blue cells define childhood Wilms tumour."
      }
    ],
    "clinicalPearl": "Golden-yellow lipid-rich gross appearance + nests of clear cells + chicken-wire vasculature without desmoplastic stroma = clear cell RCC."
  },
  {
    "id": "urs_pat_l8_sbaq_7",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Select the SINGLE best answer. — Renal sinus invasion is the most common pa",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 70-year-old man is diagnosed with clear cell renal cell carcinoma and undergoes staging CT scans. Regarding the pathways of spread and prognosis of clear cell RCC compared with other RCC subtypes, which statement is MOST accurate?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Lymphatic spread is the earliest and most frequent route of dissemination, exceeding that of papillary RCC",
        "rationale": "Lymphatic spread is less common in clear cell RCC compared with papillary RCC and chromophobe RCC."
      },
      {
        "letter": "B",
        "text": "Clear cell RCC carries a significantly better prognosis than both papillary and chromophobe RCC",
        "rationale": "Clear cell RCC has a worse prognosis than papillary and chromophobe RCC."
      },
      {
        "letter": "C",
        "text": "Haematogenous metastases are confined exclusively to the contralateral kidney and bladder",
        "rationale": "Haematogenous spread commonly targets the adrenals, lung, bone, liver, retroperitoneum, and CNS."
      },
      {
        "letter": "D",
        "text": "Renal sinus invasion is the most common pathway of spread, and 5-year survival drops to 10% in metastatic disease",
        "rationale": "Renal sinus invasion is the most common pathway of spread in clear cell RCC (with haematogenous spread to adrenals, lung, bone, liver, retroperitoneum, and CNS); 5-year survival is 50–70% after nephrectomy but falls to 10% in metastatic disease."
      }
    ],
    "clinicalPearl": "Clear cell RCC spreads primarily via the renal sinus and haematogenous routes (lung, bone, adrenals, liver, CNS), has worse prognosis than papillary/chromophobe RCC, and has a 10% 5-year survival once metastatic."
  },
  {
    "id": "urs_pat_l8_sbaq_8",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which molecular alteration is MOST frequently associated — Activating mutation and increased expressi",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 57-year-old man undergoes bilateral renal imaging that reveals multiple bilateral cortical renal masses. Histological examination of a resected nodule shows branching papillae with fibrovascular cores lined by tumour cells with eosinophilic cytoplasm.",
    "question": "Which molecular alteration is MOST frequently associated with this RCC subtype?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Activating mutation and increased expression of the MET oncogene",
        "rationale": "Papillary RCC is classically bilateral and multiple, demonstrates papillary formations with fibrovascular cores, and is frequently associated with increased expression and activating mutations of the MET oncogene."
      },
      {
        "letter": "B",
        "text": "FGFR3 mutation with chromosome 9q loss",
        "rationale": "FGFR3 mutation and 9q loss drive low-grade papillary urothelial carcinoma."
      },
      {
        "letter": "C",
        "text": "TP53 mutation with chromosome 17p loss",
        "rationale": "TP53 mutation and 17p loss drive flat urothelial CIS."
      },
      {
        "letter": "D",
        "text": "Homozygous inactivation of the VHL tumour suppressor gene",
        "rationale": "VHL inactivation is the hallmark of clear cell RCC."
      }
    ],
    "clinicalPearl": "Bilateral, multifocal renal cortical tumours with fibrovascular papillary cores point directly to papillary RCC driven by the MET oncogene."
  },
  {
    "id": "urs_pat_l8_sbaq_9",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "The MOST likely diagnosis is — Chromophobe renal cell carcinoma",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old woman undergoes nephrectomy for a solitary, well-circumscribed tan-brown renal mass. Histological sections show sheets of cells with distinct cell membranes, reticulated cytoplasm, and raisinoid hyperchromatic nuclei surrounded by perinuclear halos.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Wilms tumour (nephroblastoma)",
        "rationale": "Wilms tumour is a childhood (< 10 y/o) triphasic \"small round blue cell\" embryonal tumour."
      },
      {
        "letter": "B",
        "text": "Chromophobe renal cell carcinoma",
        "rationale": "Chromophobe RCC is a less common RCC subtype with a tan-brown gross appearance and distinctive histology: prominent cell membranes, reticulated cytoplasm, and raisinoid hyperchromatic nuclei surrounded by halos."
      },
      {
        "letter": "C",
        "text": "Renal oncocytoma",
        "rationale": "Oncocytoma has dense eosinophilic granular cytoplasm (mitochondria-packed) with round, regular nuclei and even chromatin, without raisinoid hyperchromatic nuclei or perinuclear halos."
      },
      {
        "letter": "D",
        "text": "Clear cell renal cell carcinoma",
        "rationale": "Clear cell RCC is golden yellow grossly with lipid-laden clear cytoplasm and chicken-wire vasculature."
      }
    ],
    "clinicalPearl": "Tan-brown gross tumour + reticulated cytoplasm + raisinoid hyperchromatic nuclei with perinuclear halos = chromophobe RCC. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_10",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "The MOST likely origin and diagnosis of this tumour are — Nephrogenic blastema; Wilms tumour (nephro",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old girl is brought to clinic after her mother notices a painless, firm abdominal mass while bathing her. Imaging confirms a large unilateral renal mass. Biopsy reveals a \"small round blue cell\" tumour displaying a triphasic pattern of blastemal, epithelial, and stromal elements.",
    "question": "The MOST likely origin and diagnosis of this tumour are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Intercalated cells of collecting ducts; renal oncocytoma",
        "rationale": "Intercalated cells of collecting ducts give rise to benign adult renal oncocytoma."
      },
      {
        "letter": "B",
        "text": "Renal tubular epithelium; papillary renal cell carcinoma",
        "rationale": "Papillary RCC arises from adult renal tubular epithelium and shows papillae with fibrovascular cores."
      },
      {
        "letter": "C",
        "text": "Nephrogenic blastema; Wilms tumour (nephroblastoma)",
        "rationale": "Wilms tumour (nephroblastoma) is the 3rd most common solid cancer in children < 10 years old (rare in adults); it is a malignant embryonal tumour arising from nephrogenic blastema showing a classic triphasic pattern (blastemal, epithelial, stromal) and \"small round blue cell\" histology."
      },
      {
        "letter": "D",
        "text": "Bladder urothelium; invasive transitional cell carcinoma",
        "rationale": "Invasive transitional cell carcinoma arises from urothelium in older adults (50–80 years old)."
      }
    ],
    "clinicalPearl": "A renal mass in a child under 10 showing a triphasic (blastemal, epithelial, stromal) \"small round blue cell\" histology is Wilms tumour (nephroblastoma) from nephrogenic blastema. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_11",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "The MOST likely diagnosis is — Inverted urothelial papilloma",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man undergoes cystoscopy for intermittent haematuria, revealing a small, smooth-surfaced polypoid bladder lesion. Histological examination shows an endophytic growth of complex, interconnecting trabeculae composed of uniform, bland urothelial cells with preserved polarity and no cytologic atypia.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "High-grade invasive urothelial carcinoma",
        "rationale": "High-grade invasive urothelial carcinoma shows nuclear pleomorphism, coarse chromatin, prominent nucleoli, mitoses, necrosis, and lamina propria or muscularis propria invasion."
      },
      {
        "letter": "B",
        "text": "Squamous cell carcinoma of the bladder",
        "rationale": "Squamous cell carcinoma is a malignant keratinising/squamous neoplasm linked to chronic irritation or S. haematobium."
      },
      {
        "letter": "C",
        "text": "Urothelial carcinoma in situ (CIS)",
        "rationale": "Urothelial CIS is a flat, severe/high-grade atypia lesion with 50–75% risk of progression to invasive carcinoma."
      },
      {
        "letter": "D",
        "text": "Inverted urothelial papilloma",
        "rationale": "Inverted urothelial papilloma is a benign urothelial neoplasm characterized by endophytic growth of complex interconnecting trabeculae lined by uniform bland urothelial cells with preserved polarity and no atypia."
      }
    ],
    "clinicalPearl": "Endophytic interconnecting trabeculae of bland urothelial cells with preserved polarity and zero atypia define benign inverted urothelial papilloma. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_12",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which occupational carcinogen MOST specifically increase — Aromatic amines (azo dyes)",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 66-year-old retired textile dye factory worker with a 40-pack-year smoking history presents with painless visible haematuria. Cystoscopy and biopsy confirm invasive transitional cell carcinoma of the urinary bladder.",
    "question": "Which occupational carcinogen MOST specifically increased his risk of developing this malignancy?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Aromatic amines (azo dyes)",
        "rationale": "Occupational carcinogens for bladder urothelial carcinoma specifically include aromatic amines and aromatic hydrocarbons (e.g., azo dyes), alongside tobacco smoking, cyclophosphamide, radiation, and long-term analgesics."
      },
      {
        "letter": "B",
        "text": "Unopposed oestrogen",
        "rationale": "Unopposed oestrogen therapy is a risk factor for renal cell carcinoma."
      },
      {
        "letter": "C",
        "text": "Asbestos fibres",
        "rationale": "Asbestos (along with cadmium and heavy metals) is listed as an occupational risk factor for renal cell carcinoma, not specifically bladder dye exposure."
      },
      {
        "letter": "D",
        "text": "Cadmium heavy metal",
        "rationale": "Cadmium is a risk factor for renal cell carcinoma."
      }
    ],
    "clinicalPearl": "Tobacco smoking and occupational aromatic amines / azo dyes (plus cyclophosphamide and radiation) are the classic environmental risk factors for bladder urothelial carcinoma. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_13",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which genetic alterations and clinical progression risk  — TP53 mutations, RB loss, and 17p loss; 50–",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man undergoes bladder biopsy for painless haematuria, revealing a flat, non-papillary mucosal lesion with severe high-grade nuclear atypia confined to the urothelium, diagnosed as urothelial carcinoma in situ (CIS).",
    "question": "Which genetic alterations and clinical progression risk are MOST characteristic of this precursor pathway?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "FGFR3 mutations and 9q loss; < 10% risk of high-grade progression and rarely invasive",
        "rationale": "FGFR3 mutations and 9q loss are the genetic drivers of low-grade papillary urothelial carcinoma, which progresses to high-grade in < 10% of cases and is rarely invasive."
      },
      {
        "letter": "B",
        "text": "TP53 mutations, RB loss, and 17p loss; 50–75% risk of progression to invasive carcinoma",
        "rationale": "The non-papillary (flat) pathway progresses to urothelial CIS, driven by TP53 mutations, RB loss, and 17p loss, carrying a high (50–75%) risk of progression to invasive urothelial carcinoma (T1 and T2+)."
      },
      {
        "letter": "C",
        "text": "Homozygous VHL inactivation; 10% risk of progression to papillary carcinoma",
        "rationale": "VHL inactivation drives clear cell RCC, not urothelial CIS."
      },
      {
        "letter": "D",
        "text": "MET oncogene activating mutation; benign clinical course without invasion",
        "rationale": "MET oncogene activation drives papillary RCC, not bladder urothelial carcinoma."
      }
    ],
    "clinicalPearl": "Flat urothelial CIS = TP53/RB/17p loss with 50–75% invasion risk, whereas low-grade papillary tumours = FGFR3/9q loss with < 10% progression. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_14",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Select the SINGLE best answer. — Squamous cell carcinoma; Schistosoma haema",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old Egyptian farmer with a long history of chronic urinary tract irritation and recurrent childhood blood in the urine presents with an invasive fungating bladder mass. Biopsy is MOST likely to reveal which histological subtype of bladder carcinoma and underlying infectious cause?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Inverted urothelial papilloma; Proteus mirabilis",
        "rationale": "Inverted urothelial papilloma is a benign lesion, not an invasive fungating mass caused by schistosomiasis."
      },
      {
        "letter": "B",
        "text": "Low-grade papillary urothelial carcinoma; Klebsiella pneumoniae",
        "rationale": "Low-grade papillary urothelial carcinoma is non-invasive and linked to FGFR3/9q loss rather than S. haematobium."
      },
      {
        "letter": "C",
        "text": "Squamous cell carcinoma; Schistosoma haematobium",
        "rationale": "Squamous cell carcinoma of the bladder is much more common in Middle Eastern countries such as Egypt where urinary schistosomiasis (Schistosoma haematobium) is endemic, driven by chronic bladder irritation and infection."
      },
      {
        "letter": "D",
        "text": "Adenocarcinoma; Escherichia coli",
        "rationale": "Although adenocarcinoma is a rare bladder cancer type, urinary schistosomiasis in Egypt is specifically linked to squamous cell carcinoma."
      }
    ],
    "clinicalPearl": "Endemic Schistosoma haematobium infection (e.g., in Egypt) causes chronic bladder irritation predisposing specifically to squamous cell carcinoma of the bladder. ---"
  },
  {
    "id": "urs_pat_l8_sbaq_15",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Which management decision is MOST directly mandated by t — Radical cystectomy due to positive muscula",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 72-year-old man presents with a single episode of painless gross haematuria without dysuria or flank pain. Cystoscopy shows a large, friable, fungating exophytic bladder tumour, and transurethral resection biopsy confirms high-grade urothelial carcinoma invading into the muscularis propria (detrusor muscle).",
    "question": "Which management decision is MOST directly mandated by this biopsy finding?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Simple nephrectomy without bladder intervention",
        "rationale": "The primary invasive tumour is in the urinary bladder, requiring radical cystectomy rather than isolated nephrectomy."
      },
      {
        "letter": "B",
        "text": "Reassurance and observation because recurrence is rare after excision",
        "rationale": "Recurrence of urothelial carcinoma is common after excision, and muscle-invasive disease cannot be managed by observation."
      },
      {
        "letter": "C",
        "text": "Oral antibiotics alone to treat underlying cystitis",
        "rationale": "Painless haematuria with a friable fungating mass invading detrusor muscle is invasive bladder carcinoma, not simple cystitis."
      },
      {
        "letter": "D",
        "text": "Radical cystectomy due to positive muscularis propria (detrusor muscle) involvement",
        "rationale": "Painless haematuria (even a single episode) is the key early warning sign of urothelial carcinoma; detrusor muscle (muscularis propria) involvement is a critical prognostic factor that usually requires radical cystectomy."
      }
    ],
    "clinicalPearl": "Always investigate even a single episode of painless haematuria — once biopsy confirms muscularis propria (detrusor) invasion, radical cystectomy is usually required. ---"
  },
  {
    "id": "urs_pat_l8_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Compare and contrast Renal Oncocytoma, Clear Cell RCC, Papillary RCC, and Chromophobe RC",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Compare and contrast Renal Oncocytoma, Clear Cell RCC, Papillary RCC, and Chromophobe RCC in terms of (i) cell of origin or key genetic driver, (ii) gross appearance, and (iii) characteristic microscopic features. (6 M)",
    "totalMarks": 12,
    "modelAnswer": "1. Renal Oncocytoma (1.5 M):\nOrigin: Benign tumour arising from intercalated cells of collecting ducts (0.5 M).\nGross: Well-circumscribed, mahogany-brown cut surface with central stellate scar (0.5 M).\nMicroscopy: Large round eosinophilic cells (oncocytes) with dense granular cytoplasm packed with mitochondria, round regular nuclei with even chromatin (0.5 M).\n1. Clear Cell RCC (1.5 M):\nGenetics/Origin: Renal tubular epithelium; homozygous loss/inactivation of VHL tumour suppressor gene (0.5 M).\nGross: Solitary, golden-yellow (high lipid), well-circumscribed with pseudocapsule, variegated solid-cystic, haemorrhage/necrosis (0.5 M).\nMicroscopy: Nests/sheets of lipid-laden clear cells with well-defined membranes, chicken-wire vasculature, small round nuclei, usually no desmoplastic stroma (0.5 M).\n1. Papillary RCC (1.5 M):\nGenetics: Increased expression / activating mutations of MET oncogene (0.5 M).\nGross: Often bilateral and multiple cortical tumours (0.5 M).\nMicroscopy: Papillary formation with fibrovascular cores, lined by cells with clear or eosinophilic cytoplasm (0.5 M).\n1. Chromophobe RCC (1.5 M):\nContext: Less common malignant RCC subtype (0.5 M).\nGross: Tan-brown tumour (0.5 M).\nMicroscopy: Distinct cell membranes, reticulated cytoplasm, and raisinoid hyperchromatic nuclei surrounded by halos (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l8_seq_1_r1",
        "label": "1. Renal Oncocytoma :",
        "marks": 1.5,
        "keywords": [
          "renal",
          "oncocytoma"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r2",
        "label": "Origin: Benign tumour arising from intercalated cells of collecting ducts",
        "marks": 0.5,
        "keywords": [
          "origin",
          "benign",
          "tumour",
          "arising",
          "intercalated",
          "cells"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r3",
        "label": "Gross: Well-circumscribed, mahogany-brown cut surface with central stellate scar",
        "marks": 0.5,
        "keywords": [
          "gross",
          "well-circumscribed",
          "mahogany-brown",
          "surface",
          "central",
          "stellate"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r4",
        "label": "Microscopy: Large round eosinophilic cells (oncocytes) with dense granular cytoplasm packed with mitochondria, round regular nuclei with eve",
        "marks": 0.5,
        "keywords": [
          "microscopy",
          "large",
          "round",
          "eosinophilic",
          "cells",
          "dense"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r5",
        "label": "1. Clear Cell RCC :",
        "marks": 1.5,
        "keywords": [
          "clear",
          "cell"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r6",
        "label": "Genetics/Origin: Renal tubular epithelium; homozygous loss/inactivation of VHL tumour suppressor gene",
        "marks": 0.5,
        "keywords": [
          "genetics",
          "origin",
          "renal",
          "tubular",
          "epithelium",
          "homozygous"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r7",
        "label": "Gross: Solitary, golden-yellow (high lipid), well-circumscribed with pseudocapsule, variegated solid-cystic, haemorrhage/necrosis",
        "marks": 0.5,
        "keywords": [
          "gross",
          "solitary",
          "golden-yellow",
          "well-circumscribed",
          "pseudocapsule",
          "variegated"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r8",
        "label": "Microscopy: Nests/sheets of lipid-laden clear cells with well-defined membranes, chicken-wire vasculature, small round nuclei, usually no de",
        "marks": 0.5,
        "keywords": [
          "microscopy",
          "nests",
          "sheets",
          "lipid-laden",
          "clear",
          "cells"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r9",
        "label": "1. Papillary RCC :",
        "marks": 1.5,
        "keywords": [
          "papillary"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r10",
        "label": "Genetics: Increased expression / activating mutations of MET oncogene",
        "marks": 0.5,
        "keywords": [
          "genetics",
          "increased",
          "expression",
          "activating",
          "mutations",
          "oncogene"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r11",
        "label": "Gross: Often bilateral and multiple cortical tumours",
        "marks": 0.5,
        "keywords": [
          "gross",
          "often",
          "bilateral",
          "multiple",
          "cortical",
          "tumours"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r12",
        "label": "Microscopy: Papillary formation with fibrovascular cores, lined by cells with clear or eosinophilic cytoplasm",
        "marks": 0.5,
        "keywords": [
          "microscopy",
          "papillary",
          "formation",
          "fibrovascular",
          "cores",
          "lined"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r13",
        "label": "1. Chromophobe RCC :",
        "marks": 1.5,
        "keywords": [
          "chromophobe"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r14",
        "label": "Context: Less common malignant RCC subtype",
        "marks": 0.5,
        "keywords": [
          "context",
          "less",
          "common",
          "malignant",
          "subtype"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r15",
        "label": "Gross: Tan-brown tumour",
        "marks": 0.5,
        "keywords": [
          "gross",
          "tan-brown",
          "tumour"
        ]
      },
      {
        "id": "urs_pat_l8_seq_1_r16",
        "label": "Microscopy: Distinct cell membranes, reticulated cytoplasm, and raisinoid hyperchromatic nuclei surrounded by halos",
        "marks": 0.5,
        "keywords": [
          "microscopy",
          "distinct",
          "cell",
          "membranes",
          "reticulated",
          "cytoplasm"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l8_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "A 66-year-old man presents with a unilateral renal cortical mass and paraneoplastic feat",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 66-year-old man presents with a unilateral renal cortical mass and paraneoplastic features.\n(a) State the classic clinical triad of renal cell carcinoma and list FOUR risk factors for developing RCC. (3 M)\n(b) List THREE paraneoplastic endocrine or metabolic syndromes associated with RCC, naming the causative agent and primary physiological effect for each. (3 M)",
    "totalMarks": 5.5,
    "modelAnswer": "Part (a) — 3 Marks:\nClassic triad (1 M total; must state all 3 for full 1 M, or 0.5 M for 2): Flank pain, gross haematuria, palpable mass (1 M).\nFour risk factors (0.5 M each × 4 = 2 M, any four): Male gender, cigarette smoking, hypertension, obesity, occupational exposure (cadmium, asbestos, heavy metals), long-term dialysis (acquired adult cystic kidney disease), tuberous sclerosis, unopposed oestrogen therapy, genetic VHL gene mutation.\nPart (b) — 3 Marks (1 M per syndrome: 0.5 M syndrome + causative agent, 0.5 M physiological effect; any three):\n1. Hypercalcaemia — PTHrP (0.5 M): increased bone resorption and decreased renal Ca²⁺ excretion (0.5 M).\n2. Hypertension — excess Renin (0.5 M): activation of the RAAS pathway and salt retention causing severe resistant BP elevation (0.5 M).\n3. Polycythaemia (erythrocytosis) — excess EPO (0.5 M): stimulation of bone marrow erythrocyte production increasing haematocrit (plethora, clot risk) (0.5 M).\n4. Cushing syndrome — ectopic ACTH (0.5 M): adrenal gland overstimulation producing excessive cortisol (0.5 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l8_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r2",
        "label": "Classic triad : Flank pain, gross haematuria, palpable mass",
        "marks": 1,
        "keywords": [
          "classic",
          "triad",
          "flank",
          "pain",
          "gross",
          "haematuria"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r3",
        "label": "Four risk factors : Male gender, cigarette smoking, hypertension, obesity, occupational exposure (cadmium, asbestos, heavy metals), long-ter",
        "marks": 0.5,
        "keywords": [
          "four",
          "risk",
          "factors",
          "male",
          "gender",
          "cigarette"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r4",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r5",
        "label": "1. Hypercalcaemia — PTHrP : increased bone resorption and decreased renal Ca²⁺ excretion",
        "marks": 0.5,
        "keywords": [
          "hypercalcaemia",
          "pthrp",
          "increased",
          "bone",
          "resorption",
          "decreased"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r6",
        "label": "2. Hypertension — excess Renin : activation of the RAAS pathway and salt retention causing severe resistant BP elevation",
        "marks": 0.5,
        "keywords": [
          "hypertension",
          "excess",
          "renin",
          "activation",
          "raas",
          "pathway"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r7",
        "label": "3. Polycythaemia (erythrocytosis) — excess EPO : stimulation of bone marrow erythrocyte production increasing haematocrit (plethora, clot ri",
        "marks": 0.5,
        "keywords": [
          "polycythaemia",
          "excess",
          "stimulation",
          "bone",
          "marrow",
          "erythrocyte"
        ]
      },
      {
        "id": "urs_pat_l8_seq_2_r8",
        "label": "4. Cushing syndrome — ectopic ACTH : adrenal gland overstimulation producing excessive cortisol",
        "marks": 0.5,
        "keywords": [
          "cushing",
          "syndrome",
          "ectopic",
          "acth",
          "adrenal",
          "gland"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l8_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "For clear cell renal cell carcinoma, state (i) its most common pathway of spread, (ii) F",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) For clear cell renal cell carcinoma, state (i) its most common pathway of spread, (ii) FOUR haematogenous metastatic sites, and (iii) its 5-year survival rates after nephrectomy and in metastatic disease. (3 M)\n(b) Describe Wilms tumour (nephroblastoma) under epidemiology, cell of origin, and microscopic features. (3 M)",
    "totalMarks": 6.75,
    "modelAnswer": "Part (a) — 3 Marks:\n1. Most common pathway of spread (1 M): Renal sinus invasion (1 M). (Note: direct invasion to calyces/ureter/perinephric fat may be mentioned as additional routes, but renal sinus invasion is required for the mark.)\n2. Four haematogenous metastatic sites (0.25 M each × 4 = 1 M, any four): Adrenals, lung, bone, liver, retroperitoneum, CNS.\n3. 5-year survival rates (0.5 M each × 2 = 1 M): 50–70% after nephrectomy (0.5 M) and 10% in metastatic disease (0.5 M).\nPart (b) — 3 Marks (1 M each):\n1. Epidemiology: 3rd most common solid cancer in children < 10 years old (rare in adults) (1 M).\n2. Cell of origin: Malignant embryonal tumour arising from nephrogenic blastema (1 M).\n3. Microscopic features: \"Small round blue cell\" tumour showing a triphasic pattern consisting of blastemal, epithelial, and stromal elements in variable amounts (1 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l8_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r2",
        "label": "1. Most common pathway of spread : Renal sinus invasion (Note: direct invasion to calyces/ureter/perinephric fat may be mentioned as additio",
        "marks": 1,
        "keywords": [
          "most",
          "common",
          "pathway",
          "spread",
          "renal",
          "sinus"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r3",
        "label": "2. Four haematogenous metastatic sites : Adrenals, lung, bone, liver, retroperitoneum, CNS.",
        "marks": 0.25,
        "keywords": [
          "four",
          "haematogenous",
          "metastatic",
          "sites",
          "adrenals",
          "lung"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r4",
        "label": "3. 5-year survival rates : 50–70% after nephrectomy and 10% in metastatic disease",
        "marks": 0.5,
        "keywords": [
          "5-year",
          "survival",
          "rates",
          "after",
          "nephrectomy",
          "metastatic"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r6",
        "label": "1. Epidemiology: 3rd most common solid cancer in children < 10 years old (rare in adults)",
        "marks": 1,
        "keywords": [
          "epidemiology",
          "most",
          "common",
          "solid",
          "cancer",
          "children"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r7",
        "label": "2. Cell of origin: Malignant embryonal tumour arising from nephrogenic blastema",
        "marks": 1,
        "keywords": [
          "cell",
          "origin",
          "malignant",
          "embryonal",
          "tumour",
          "arising"
        ]
      },
      {
        "id": "urs_pat_l8_seq_3_r8",
        "label": "3. Microscopic features: \"Small round blue cell\" tumour showing a triphasic pattern consisting of blastemal, epithelial, and stromal element",
        "marks": 1,
        "keywords": [
          "microscopic",
          "features",
          "small",
          "round",
          "blue",
          "cell"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l8_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "Contrast the Non-papillary (Flat) Pathway and the Papillary Pathway of urothelial carcin",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast the Non-papillary (Flat) Pathway and the Papillary Pathway of urothelial carcinoma precursor lesions in terms of precursor lesions, key genetic drivers, and risk of progression to invasive carcinoma. (4 M)\n(b) List FOUR risk factors for urinary bladder carcinoma, explicitly identifying which histological subtype is associated with Schistosoma haematobium infection. (2 M)",
    "totalMarks": 12.25,
    "modelAnswer": "Part (a) — 4 Marks (2 M per pathway):\n1. Non-papillary (Flat) Pathway (2 M):\nPrecursor lesions: Urothelial dysplasia (< 20% to CIS) → Urothelial Carcinoma in Situ (CIS) with severe/high-grade atypia (0.5 M).\nGenetic drivers: TP53 mutations, RB loss, 17p loss (0.75 M).\nInvasion risk: High (50–75%) risk of progression to invasive urothelial carcinoma (T1/T2+) (0.75 M).\n2. Papillary Pathway (2 M):\nPrecursor lesions: Urothelial papilloma / PUNLMP → Low-grade papillary urothelial carcinoma (and high-grade papillary Ta variant) (0.5 M).\nGenetic drivers: FGFR3 mutations, 9q loss (0.75 M).\nInvasion risk: Low-grade papillary has < 10% progression to high-grade and is rarely invasive (whereas high-grade papillary Ta has 50–75% invasion risk) (0.75 M).\nPart (b) — 2 Marks:\nFour risk factors (0.25 M each × 4 = 1 M, any four): Male gender, tobacco smoking, occupational carcinogens (aromatic amines / azo dyes), prior cyclophosphamide or radiation therapy, long-term analgesic use, chronic bladder inflammation, family history, Schistosoma haematobium, genetic mutations (TP53, PIK3CA, RB1, FGFR3).\nSchistosoma haematobium association (1 M): Associated with squamous cell carcinoma (SqCC) of the bladder (endemic in Middle East e.g., Egypt, via chronic bladder irritation and infection) (1 M).\n---",
    "rubric": [
      {
        "id": "urs_pat_l8_seq_4_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 2,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r2",
        "label": "1. Non-papillary (Flat) Pathway :",
        "marks": 2,
        "keywords": [
          "non-papillary",
          "pathway"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r3",
        "label": "Precursor lesions: Urothelial dysplasia (< 20% to CIS) → Urothelial Carcinoma in Situ (CIS) with severe/high-grade atypia",
        "marks": 0.5,
        "keywords": [
          "precursor",
          "lesions",
          "urothelial",
          "dysplasia",
          "carcinoma",
          "situ"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r4",
        "label": "Genetic drivers: TP53 mutations, RB loss, 17p loss",
        "marks": 0.75,
        "keywords": [
          "genetic",
          "drivers",
          "tp53",
          "mutations",
          "loss"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r5",
        "label": "Invasion risk: High (50–75%) risk of progression to invasive urothelial carcinoma (T1/T2+)",
        "marks": 0.75,
        "keywords": [
          "invasion",
          "risk",
          "high",
          "progression",
          "invasive",
          "urothelial"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r6",
        "label": "2. Papillary Pathway :",
        "marks": 2,
        "keywords": [
          "papillary",
          "pathway"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r7",
        "label": "Precursor lesions: Urothelial papilloma / PUNLMP → Low-grade papillary urothelial carcinoma (and high-grade papillary Ta variant)",
        "marks": 0.5,
        "keywords": [
          "precursor",
          "lesions",
          "urothelial",
          "papilloma",
          "punlmp",
          "low-grade"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r8",
        "label": "Genetic drivers: FGFR3 mutations, 9q loss",
        "marks": 0.75,
        "keywords": [
          "genetic",
          "drivers",
          "fgfr3",
          "mutations",
          "loss"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r9",
        "label": "Invasion risk: Low-grade papillary has < 10% progression to high-grade and is rarely invasive (whereas high-grade papillary Ta has 50–75% in",
        "marks": 0.75,
        "keywords": [
          "invasion",
          "risk",
          "low-grade",
          "papillary",
          "progression",
          "high-grade"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r10",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r11",
        "label": "Four risk factors : Male gender, tobacco smoking, occupational carcinogens (aromatic amines / azo dyes), prior cyclophosphamide or radiation",
        "marks": 0.25,
        "keywords": [
          "four",
          "risk",
          "factors",
          "male",
          "gender",
          "tobacco"
        ]
      },
      {
        "id": "urs_pat_l8_seq_4_r12",
        "label": "Schistosoma haematobium association : Associated with squamous cell carcinoma (SqCC) of the bladder (endemic in Middle East e.g., Egypt, via",
        "marks": 1,
        "keywords": [
          "schistosoma",
          "haematobium",
          "association",
          "associated",
          "squamous",
          "cell"
        ]
      }
    ]
  },
  {
    "id": "urs_pat_l8_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-8-neoplasms-of-the-kidneys-urinary-tract",
    "lectureTitle": "LEC 8: Neoplasms of the Kidneys & Urinary Tract",
    "title": "A 70-year-old male smoker undergoes transurethral resection of a urinary bladder mass",
    "sourceTag": "UiTM URS · PAT LEC 8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 70-year-old male smoker undergoes transurethral resection of a urinary bladder mass.\n(a) Describe the gross and microscopic features of invasive urothelial carcinoma. (3 M)\n(b) State (i) the key early warning symptom (and how it differs from UTI/stones), (ii) FOUR common metastatic sites, and (iii) the key histological finding that usually mandates radical cystectomy. (3 M)",
    "totalMarks": 7.25,
    "modelAnswer": "Part (a) — 3 Marks:\nGross features (1.5 M; 0.5 M each, any three): Large tumour, fungating, friable, exophytic mass, muscle invasion, haemorrhage, necrosis.\nMicroscopic features (1.5 M; 0.5 M each, any three): Papillary arrangement of tumour cells, muscularis propria invasion, nuclear pleomorphism, coarse chromatin, prominent nucleoli, mitoses, necrosis.\nPart (b) — 3 Marks:\n1. Key early warning symptom (1 M): Painless haematuria (visible or microscopic, often intermittent and the sole early symptom) (0.5 M); absence of pain differentiates it from UTI or renal stones (0.5 M).\n2. Four common metastatic sites (0.25 M each × 4 = 1 M): Regional lymph nodes (0.25 M), liver (0.25 M), lung (0.25 M), bone (0.25 M).\n3. Determinant for radical cystectomy (1 M): Positive involvement / invasion of the muscularis propria (detrusor muscle) (1 M).",
    "rubric": [
      {
        "id": "urs_pat_l8_seq_5_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r2",
        "label": "Gross features : Large tumour, fungating, friable, exophytic mass, muscle invasion, haemorrhage, necrosis.",
        "marks": 1.5,
        "keywords": [
          "gross",
          "features",
          "large",
          "tumour",
          "fungating",
          "friable"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r3",
        "label": "Microscopic features : Papillary arrangement of tumour cells, muscularis propria invasion, nuclear pleomorphism, coarse chromatin, prominent",
        "marks": 1.5,
        "keywords": [
          "microscopic",
          "features",
          "papillary",
          "arrangement",
          "tumour",
          "cells"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r4",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r5",
        "label": "1. Key early warning symptom : Painless haematuria (visible or microscopic, often intermittent and the sole early symptom) ; absence of pain",
        "marks": 1,
        "keywords": [
          "early",
          "warning",
          "symptom",
          "painless",
          "haematuria",
          "absence"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r6",
        "label": "2. Four common metastatic sites : Regional lymph nodes , liver , lung , bone",
        "marks": 0.25,
        "keywords": [
          "four",
          "common",
          "metastatic",
          "sites",
          "regional",
          "lymph"
        ]
      },
      {
        "id": "urs_pat_l8_seq_5_r7",
        "label": "3. Determinant for radical cystectomy : Positive involvement / invasion of the muscularis propria (detrusor muscle)",
        "marks": 1,
        "keywords": [
          "determinant",
          "radical",
          "cystectomy",
          "positive",
          "involvement",
          "invasion"
        ]
      }
    ]
  }
];

export default URS_SEEDS;
