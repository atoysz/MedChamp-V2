import type { StudyCard } from '../../types/medchamp';

export const URS_SEEDS: StudyCard[] = [
  {
    "id": "seed_mtf_diuretics",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-diuretic-agents",
    "lectureTitle": "LEC 1: Diuretic Agents",
    "sourceTag": "PT Xanthron / PT Troizeanz",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Loop & Thiazide Diuretics",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding loop diuretics (furosemide) and thiazides (hydrochlorothiazide):",
    "statements": [
      {
        "id": "seed_mtf_diuretics-a",
        "label": "A",
        "text": "Furosemide inhibits the Na+/K+/2Cl− symporter in the thick ascending limb of loop of Henle.",
        "isTrue": true,
        "rationale": "Abolishes lumen-positive potential, driving massive Na+, K+, Mg2+, and Ca2+ excretion."
      },
      {
        "id": "seed_mtf_diuretics-b",
        "label": "B",
        "text": "Hydrochlorothiazide acts at the distal convoluted tubule (Na+–Cl− cotransporter).",
        "isTrue": true,
        "rationale": "Blocks NCC in early DCT, producing moderate natriuresis."
      },
      {
        "id": "seed_mtf_diuretics-c",
        "label": "C",
        "text": "Thiazides promote calcium reabsorption and help prevent recurrent calcium kidney stones.",
        "isTrue": true,
        "rationale": "Unlike loops (\"loops lose calcium\"), thiazides spare urinary calcium."
      },
      {
        "id": "seed_mtf_diuretics-d",
        "label": "D",
        "text": "Thiazides predispose patients to hypoglycaemia.",
        "isTrue": false,
        "trapWord": "hypoglycaemia",
        "rationale": "Thiazides cause hyperGLYCAEMIA (plus hyperuricaemia, hyperlipidaemia, hypercalcaemia)."
      },
      {
        "id": "seed_mtf_diuretics-e",
        "label": "E",
        "text": "Loop diuretics are safe to pair with aminoglycosides with no added ototoxicity risk.",
        "isTrue": false,
        "trapWord": "no added ototoxicity",
        "rationale": "Both are ototoxic and show synergistic inner-ear toxicity."
      }
    ]
  },
  {
    "id": "seed_mtf_uti_mmp",
    "format": "MTF",
    "module": "URS",
    "discipline": "MMP",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-urinary-tract-infections",
    "lectureTitle": "LEC 1: Urinary Tract Infections",
    "sourceTag": "PT Xanthron / PT Invictus",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "UTI Pathogens & Lab Diagnosis",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding urinary tract infection (UTI) pathogens and lab testing:",
    "statements": [
      {
        "id": "seed_mtf_uti_mmp-a",
        "label": "A",
        "text": "Candida albicans is a common cause of UTI in immunocompromised or catheterized patients.",
        "isTrue": true,
        "rationale": "Opportunistic yeast causing ascending or haematogenous renal candidiasis."
      },
      {
        "id": "seed_mtf_uti_mmp-b",
        "label": "B",
        "text": "Staphylococcus saprophyticus is most common in elderly men with prostatic hypertrophy.",
        "isTrue": false,
        "trapWord": "elderly men",
        "rationale": "Classic cause of acute uncomplicated cystitis in sexually active young women."
      },
      {
        "id": "seed_mtf_uti_mmp-c",
        "label": "C",
        "text": "Boric acid is added to urine containers to enhance bacterial growth.",
        "isTrue": false,
        "trapWord": "enhance",
        "rationale": "Boric acid is a bacteriostatic preservative that prevents overgrowth during transport."
      },
      {
        "id": "seed_mtf_uti_mmp-d",
        "label": "D",
        "text": "Pregnancy is a predisposing factor for UTI due to progesterone-induced ureteric dilation.",
        "isTrue": true,
        "rationale": "Urinary stasis raises the risk of asymptomatic bacteriuria progressing to pyelonephritis."
      },
      {
        "id": "seed_mtf_uti_mmp-e",
        "label": "E",
        "text": "Positive leukocyte esterase and nitrite on urine dipstick strongly support bacterial UTI.",
        "isTrue": true,
        "rationale": "WBCs release esterase; Enterobacteriaceae reduce urinary nitrate to nitrite."
      }
    ]
  },
  {
    "id": "seed_mtf_renal_congenital",
    "format": "MTF",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-congenital-malformations-of-urinary-tract",
    "lectureTitle": "LEC 5: Congenital Malformations of Urinary Tract",
    "sourceTag": "PT Xan",
    "highYieldCount": 2,
    "isSeed": true,
    "title": "Congenital Anomalies of Kidney & Penis",
    "verification": "Verified",
    "highYield": false,
    "due": true,
    "weak": false,
    "stem": "Regarding congenital anomalies of the urinary system:",
    "statements": [
      {
        "id": "seed_mtf_renal_congenital-a",
        "label": "A",
        "text": "Horseshoe kidney results from fusion of the lower poles of both kidneys.",
        "isTrue": true,
        "rationale": "Its ascent is arrested under the inferior mesenteric artery (IMA)."
      },
      {
        "id": "seed_mtf_renal_congenital-b",
        "label": "B",
        "text": "Hypospadias is an abnormal urethral opening on the dorsum of the penis.",
        "isTrue": false,
        "trapWord": "dorsum",
        "rationale": "Hypospadias opens on the VENTRAL surface; epispadias opens on the dorsal surface."
      },
      {
        "id": "seed_mtf_renal_congenital-c",
        "label": "C",
        "text": "Bladder exstrophy is caused by a defect in closure of the ventral body wall.",
        "isTrue": true,
        "rationale": "Failure of mesoderm migration leaves anterior bladder mucosa exposed."
      },
      {
        "id": "seed_mtf_renal_congenital-d",
        "label": "D",
        "text": "Renal agenesis occurs when the ureteric bud fails to develop or induce metanephric mesenchyme.",
        "isTrue": true,
        "rationale": "Bilateral agenesis causes oligohydramnios and Potter sequence."
      },
      {
        "id": "seed_mtf_renal_congenital-e",
        "label": "E",
        "text": "Malrotation of the kidney can leave the renal pelvis facing anteriorly or laterally.",
        "isTrue": true,
        "rationale": "Normally kidneys rotate 90° medially during ascent so the hilum faces medially."
      }
    ]
  },
  {
    "id": "seed_sbaq_ureter_stone",
    "format": "SBAQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-2-ureter-renal-calculi",
    "lectureTitle": "LEC 2: Ureter & Renal Calculi",
    "sourceTag": "PT Tro",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "Renal Calculus Most Likely Lodging Site",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "vignette": "A 45-year-old man presents with acute colicky right loin-to-groin pain. Non-contrast CT KUB confirms a ureteric calculus.",
    "question": "Which anatomical site is a classic narrowing where a renal calculus lodges?",
    "options": [
      {
        "letter": "A",
        "text": "Neck of the urinary bladder",
        "rationale": "Bladder neck is distal to the ureter; stones lodge at the vesicoureteric junction (VUJ) instead."
      },
      {
        "letter": "B",
        "text": "Pelvi-ureteric junction (PUJ)",
        "rationale": "One of the 3 classic ureteric constrictions (PUJ, pelvic brim/iliac vessels, and VUJ)."
      },
      {
        "letter": "C",
        "text": "Where the gonadal vessels cross the ureter",
        "rationale": "Gonadal vessels cross anteriorly but do not normally constrict the lumen."
      },
      {
        "letter": "D",
        "text": "Where the ureter crosses colic vessels",
        "rationale": "Colic vessels do not create a physiological narrowing."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "Memorize the 3 ureteric constrictions: (1) PUJ, (2) Pelvic brim crossing common/external iliac vessels, (3) VUJ (narrowest)."
  },
  {
    "id": "seed_ospe_kidney_ureter",
    "format": "OSPE",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-ospe-kidney-ureter-gross-model",
    "lectureTitle": "OSPE: Kidney & Ureter Gross Model",
    "sourceTag": "Sem 2 OSPE Bank",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "OSPE Station — Kidney & Ureter Replica",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "diagramType": "kidney_ureter",
    "mediaKind": "gross_diagram",
    "stationCaption": "Gross / Replica Model: Coronal Section of Right Kidney & Descending Ureter",
    "totalMarks": 10,
    "stationPrompt": "Examine the labelled plastic replica diagram and answer all 3 sub-questions within 3 minutes.",
    "timeLimitSec": 180,
    "pins": [
      {
        "id": "A",
        "x": 35,
        "y": 24,
        "structure": "Renal cortex",
        "clinicalNote": "Outer granular zone"
      },
      {
        "id": "B",
        "x": 42,
        "y": 40,
        "structure": "Renal pyramid (medulla)",
        "clinicalNote": "Striated conical region"
      },
      {
        "id": "C",
        "x": 52,
        "y": 45,
        "structure": "Renal pelvis",
        "clinicalNote": "Funnel collecting major calyces"
      },
      {
        "id": "D",
        "x": 64,
        "y": 74,
        "structure": "Ureter",
        "clinicalNote": "Retroperitoneal muscular tube"
      },
      {
        "id": "E",
        "x": 70,
        "y": 34,
        "structure": "Renal artery",
        "clinicalNote": "Branch of abdominal aorta"
      },
      {
        "id": "F",
        "x": 84,
        "y": 50,
        "structure": "Inferior vena cava",
        "clinicalNote": "Receives renal veins"
      }
    ],
    "labPanelTitle": "Gross / Replica Model: Coronal Section of Right Kidney & Descending Ureter",
    "labRows": [],
    "subQuestions": [
      {
        "id": "seed_ospe_kidney_ureter-q1",
        "label": "Q1",
        "prompt": "Identify structures A, B, C, D, E, and F.",
        "expectedAnswer": "A: Renal cortex | B: Renal pyramid (medulla) | C: Renal pelvis | D: Ureter | E: Renal artery | F: Inferior vena cava (IVC).",
        "keywords": [
          "cortex",
          "pyramid",
          "pelvis",
          "ureter",
          "artery",
          "vena cava"
        ],
        "marks": 6
      },
      {
        "id": "seed_ospe_kidney_ureter-q2",
        "label": "Q2",
        "prompt": "State 3 anatomical sites of constriction in structure D (ureter).",
        "expectedAnswer": "1. Pelvi-ureteric junction (PUJ)  2. Pelvic brim where ureter crosses common/external iliac vessels  3. Vesicoureteric junction (VUJ / intramural bladder wall).",
        "keywords": [
          "pelvi-ureteric",
          "pelvic brim",
          "iliac",
          "vesicoureteric"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_kidney_ureter-q3",
        "label": "Q3",
        "prompt": "State 1 common clinical condition affecting structure D.",
        "expectedAnswer": "Ureteric calculi / nephrolithiasis (renal stone) causing ureteric colic and hydronephrosis.",
        "keywords": [
          "calcul",
          "stone",
          "hydronephrosis",
          "colic"
        ],
        "marks": 1
      }
    ],
    "stationAnswer": "Q1: A: Renal cortex | B: Renal pyramid (medulla) | C: Renal pelvis | D: Ureter | E: Renal artery | F: Inferior vena cava (IVC). | Q2: 1. Pelvi-ureteric junction (PUJ)  2. Pelvic brim where ureter crosses common/external iliac vessels  3. Vesicoureteric junction (VUJ / intramural bladder wall). | Q3: Ureteric calculi / nephrolithiasis (renal stone) causing ureteric colic and hydronephrosis."
  },
  {
    "id": "seed_ospe_bladder_trigone",
    "format": "OSPE",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-ospe-urinary-bladder-trigone",
    "lectureTitle": "OSPE: Urinary Bladder & Trigone",
    "sourceTag": "Sem 2 OSPE Bank",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "OSPE Station — Male Urinary Bladder",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "diagramType": "bladder_trigone",
    "mediaKind": "gross_diagram",
    "stationCaption": "Gross / Model View: Coronal Cut of Male Urinary Bladder & Prostate",
    "totalMarks": 10,
    "stationPrompt": "Gross / Model View: Coronal Cut of Male Urinary Bladder & Prostate",
    "timeLimitSec": 180,
    "pins": [
      {
        "id": "A",
        "x": 50,
        "y": 20,
        "structure": "Detrusor muscle (bladder wall)"
      },
      {
        "id": "B",
        "x": 34,
        "y": 38,
        "structure": "Left ureteric orifice"
      },
      {
        "id": "C",
        "x": 66,
        "y": 38,
        "structure": "Right ureteric orifice"
      },
      {
        "id": "D",
        "x": 50,
        "y": 68,
        "structure": "Prostate gland"
      },
      {
        "id": "E",
        "x": 50,
        "y": 86,
        "structure": "Prostatic urethra"
      },
      {
        "id": "X",
        "x": 50,
        "y": 49,
        "structure": "Trigone of urinary bladder"
      }
    ],
    "labPanelTitle": "Gross / Model View: Coronal Cut of Male Urinary Bladder & Prostate",
    "labRows": [],
    "subQuestions": [
      {
        "id": "seed_ospe_bladder_trigone-q1",
        "label": "Q1",
        "prompt": "Identify structures A, B, C, D, and E.",
        "expectedAnswer": "A: Detrusor muscle | B & C: Ureteric orifices | D: Prostate gland | E: Prostatic urethra.",
        "keywords": [
          "detrusor",
          "ureteric",
          "prostate",
          "urethra"
        ],
        "marks": 5
      },
      {
        "id": "seed_ospe_bladder_trigone-q2",
        "label": "Q2",
        "prompt": "State 2 arteries supplying structure A (urinary bladder) in the male.",
        "expectedAnswer": "Superior vesical artery and inferior vesical artery (branches of anterior division of internal iliac artery).",
        "keywords": [
          "superior vesical",
          "inferior vesical"
        ],
        "marks": 2
      },
      {
        "id": "seed_ospe_bladder_trigone-q3",
        "label": "Q3",
        "prompt": "Identify area X and state its clinical significance.",
        "expectedAnswer": "Trigone of the bladder: smooth triangular mucosa (mesodermal origin) where mucosa does not fold when empty; sensitive to stretch/pain and most common site of bladder infections/tumours.",
        "keywords": [
          "trigone",
          "smooth",
          "infection",
          "pain",
          "stretch"
        ],
        "marks": 2
      },
      {
        "id": "seed_ospe_bladder_trigone-q4",
        "label": "Q4",
        "prompt": "State 1 common clinical procedure involving the bladder.",
        "expectedAnswer": "Urinary catheterization (Foley), suprapubic catheterization, or cystoscopy.",
        "keywords": [
          "catheter",
          "cystoscopy"
        ],
        "marks": 1
      }
    ],
    "stationAnswer": "Q1: A: Detrusor muscle | B & C: Ureteric orifices | D: Prostate gland | E: Prostatic urethra. | Q2: Superior vesical artery and inferior vesical artery (branches of anterior division of internal iliac artery). | Q3: Trigone of the bladder: smooth triangular mucosa (mesodermal origin) where mucosa does not fold when empty; sensitive to stretch/pain and most common site of bladder infections/tumours. | Q4: Urinary catheterization (Foley), suprapubic catheterization, or cystoscopy."
  },
  {
    "id": "seed_ospe_mmp_uti",
    "format": "OSPE",
    "module": "URS",
    "discipline": "MMP",
    "semester": 2,
    "lectureId": "lec-urs-ospe-uti-culture-microscopy",
    "lectureTitle": "OSPE: UTI Culture & Microscopy",
    "sourceTag": "Sem 2 MMP OSPE",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "OSPE Lab — MacConkey Culture & Urinalysis",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "diagramType": "mmp_uti_plate",
    "mediaKind": "mmp_culture",
    "stationCaption": "Microbiology Station: Midstream Urine Culture (MacConkey Agar) + Gram Stain",
    "totalMarks": 10,
    "stationPrompt": "22-year-old female with dysuria, frequency, and suprapubic tenderness for 2 days. Colony count: >10^5 CFU/mL.",
    "timeLimitSec": 180,
    "pins": [],
    "labPanelTitle": "Microbiology Station: Midstream Urine Culture (MacConkey Agar) + Gram Stain",
    "labRows": [
      {
        "parameter": "MacConkey Agar",
        "value": "Pink flat dry colonies (LF)",
        "reference": "—",
        "flag": "Pos"
      },
      {
        "parameter": "Gram Stain",
        "value": "Gram-negative straight rods",
        "reference": "—",
        "flag": "Pos"
      },
      {
        "parameter": "Urease / Oxidase",
        "value": "Negative / Negative",
        "reference": "—",
        "flag": "Normal"
      },
      {
        "parameter": "Dipstick Nitrite",
        "value": "POSITIVE",
        "reference": "—",
        "flag": "Pos"
      },
      {
        "parameter": "Leukocyte Esterase",
        "value": "++ (High)",
        "reference": "—",
        "flag": "High"
      },
      {
        "parameter": "WBC Count",
        "value": ">100 / hpf",
        "reference": "<5 / hpf",
        "flag": "High"
      }
    ],
    "subQuestions": [
      {
        "id": "seed_ospe_mmp_uti-q1",
        "label": "Q1",
        "prompt": "Identify the MOST likely causative organism.",
        "expectedAnswer": "Escherichia coli (Uropathogenic E. coli / UPEC) — lactose fermenter (pink on MacConkey), Gram-negative rod, urease-negative, nitrite-positive.",
        "keywords": [
          "e. coli",
          "escherichia"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_mmp_uti-q2",
        "label": "Q2",
        "prompt": "State 2 virulence factors enabling it to ascend the urinary tract.",
        "expectedAnswer": "P-fimbriae (pyelonephritis-associated pili) and Type 1 fimbriae (adhesion to urothelium); K-antigen capsule; haemolysin.",
        "keywords": [
          "fimbriae",
          "pili",
          "capsule",
          "adhesin"
        ],
        "marks": 2
      },
      {
        "id": "seed_ospe_mmp_uti-q3",
        "label": "Q3",
        "prompt": "How do you confirm the midstream urine (MSU) sample indicates true infection?",
        "expectedAnswer": "Significant bacteriuria: pure growth of ≥10^5 CFU/mL of a single organism (or ≥10^3 in symptomatic female).",
        "keywords": [
          "10^5",
          "100,000",
          "cfu",
          "pure"
        ],
        "marks": 2
      },
      {
        "id": "seed_ospe_mmp_uti-q4",
        "label": "Q4",
        "prompt": "Name 2 appropriate first-line oral antibiotics for uncomplicated cystitis.",
        "expectedAnswer": "Nitrofurantoin (5 days), trimethoprim-sulfamethoxazole (TMP-SMX), or fosfomycin (avoid fluoroquinolones first-line).",
        "keywords": [
          "nitrofurantoin",
          "trimethoprim",
          "fosfomycin",
          "tmp"
        ],
        "marks": 3
      }
    ],
    "stationAnswer": "Q1: Escherichia coli (Uropathogenic E. coli / UPEC) — lactose fermenter (pink on MacConkey), Gram-negative rod, urease-negative, nitrite-positive. | Q2: P-fimbriae (pyelonephritis-associated pili) and Type 1 fimbriae (adhesion to urothelium); K-antigen capsule; haemolysin. | Q3: Significant bacteriuria: pure growth of ≥10^5 CFU/mL of a single organism (or ≥10^3 in symptomatic female). | Q4: Nitrofurantoin (5 days), trimethoprim-sulfamethoxazole (TMP-SMX), or fosfomycin (avoid fluoroquinolones first-line)."
  },
  {
    "id": "seed_clash_diuretics",
    "format": "CLASH",
    "module": "URS",
    "discipline": "PHM",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-diuretic-agents",
    "lectureTitle": "LEC 1: Diuretic Agents",
    "sourceTag": "PHM Clash Deck",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "Diuretics Clash — Site, MOA & Electrolytes",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "Antihypertensive & Oedema Diuretics",
    "columns": [
      "Nephron Site",
      "Mechanism",
      "Key Side Effects",
      "Calcium Effect"
    ],
    "rows": [
      {
        "entity": "Furosemide (Loop)",
        "columns": {
          "Nephron Site": "Thick ascending limb (TAL)",
          "Mechanism": "Blocks Na+/K+/2Cl− symporter",
          "Key Side Effects": "OH DANG: Ototoxicity, Hypokalaemia, Dehydration, Allergy, Nephritis, Gout",
          "Calcium Effect": "↑ Excretion (\"Loops lose Ca2+\")"
        },
        "confusableNote": "Strongest diuretic; synergy with aminoglycosides causes permanent hearing loss."
      },
      {
        "entity": "Hydrochlorothiazide",
        "columns": {
          "Nephron Site": "Early DCT",
          "Mechanism": "Blocks Na+–Cl− cotransporter (NCC)",
          "Key Side Effects": "HyperGLUC: Glycaemia, Lipidaemia, Uricaemia, Calcaemia + ↓K+",
          "Calcium Effect": "↓ Excretion (spares Ca2+)"
        },
        "confusableNote": "Used to prevent recurrent calcium kidney stones; avoid in gout."
      },
      {
        "entity": "Spironolactone",
        "columns": {
          "Nephron Site": "Late DCT & Collecting duct",
          "Mechanism": "Aldosterone receptor antagonist",
          "Key Side Effects": "Hyperkalaemia, gynaecomastia (anti-androgen)",
          "Calcium Effect": "Minimal"
        },
        "confusableNote": "Mortality benefit in HFrEF & cirrhosis ascites. Eplerenone avoids gynaecomastia."
      },
      {
        "entity": "Mannitol (Osmotic)",
        "columns": {
          "Nephron Site": "PCT & Thin descending limb",
          "Mechanism": "Osmotic water pull into lumen",
          "Key Side Effects": "Pulmonary oedema, acute CHF, dehydration",
          "Calcium Effect": "Washout"
        },
        "confusableNote": "IV only for raised ICP / acute glaucoma; CONTRAINDICATED in CHF/anuria."
      },
      {
        "entity": "Acetazolamide",
        "columns": {
          "Nephron Site": "Proximal convoluted tubule (PCT)",
          "Mechanism": "Carbonic anhydrase inhibitor",
          "Key Side Effects": "Normal-AG metabolic acidosis, NH3 toxicity, stones",
          "Calcium Effect": "↑ Excretion (alkaline urine)"
        },
        "confusableNote": "Used for glaucoma, altitude sickness, and metabolic alkalosis."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_diuretics-c1",
        "prompt": "Inhibits Na+/K+/2Cl− in thick ascending limb and causes ototoxicity.",
        "correctEntity": "Furosemide (Loop)",
        "explanation": "Classic loop diuretic action and toxicity."
      },
      {
        "id": "seed_clash_diuretics-c2",
        "prompt": "Prevents recurrent calcium oxalate stones but raises blood glucose & uric acid.",
        "correctEntity": "Hydrochlorothiazide",
        "explanation": "Thiazides increase Ca2+ reabsorption in the DCT."
      },
      {
        "id": "seed_clash_diuretics-c3",
        "prompt": "Causes hyperkalaemia and painful gynaecomastia.",
        "correctEntity": "Spironolactone",
        "explanation": "Aldosterone antagonist with anti-androgenic cross-reactivity."
      },
      {
        "id": "seed_clash_diuretics-c4",
        "prompt": "Contraindicated in acute congestive heart failure due to sudden ECF expansion.",
        "correctEntity": "Mannitol (Osmotic)",
        "explanation": "Draws intracellular water into plasma before excretion."
      }
    ],
    "summaryTip": "Strongest diuretic; synergy with aminoglycosides causes permanent hearing loss."
  },
  {
    "id": "seed_clash_uti_bugs",
    "format": "CLASH",
    "module": "URS",
    "discipline": "MMP",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-urinary-tract-infections",
    "lectureTitle": "LEC 1: Urinary Tract Infections",
    "sourceTag": "MMP Clash Deck",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "UTI Pathogens & Classic Clues",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "Urinary Tract Infection Organisms",
    "columns": [
      "Lab / Morphology",
      "Hallmark Feature",
      "Key Patient Group"
    ],
    "rows": [
      {
        "entity": "E. coli (UPEC)",
        "columns": {
          "Lab / Morphology": "Gram-neg rod, LF (pink MacConkey)",
          "Hallmark Feature": "P-fimbriae, Nitrite +, Urease −",
          "Key Patient Group": "#1 overall cause (80% community UTIs)"
        },
        "confusableNote": "Most common ascending infection from faecal flora."
      },
      {
        "entity": "Proteus mirabilis",
        "columns": {
          "Lab / Morphology": "Gram-neg rod, swarming motility",
          "Hallmark Feature": "Urease +++ → alkaline urine → staghorn stones",
          "Key Patient Group": "Recurrent stone-formers & catheters"
        },
        "confusableNote": "Produces struvite (magnesium ammonium phosphate) calculi."
      },
      {
        "entity": "Staph. saprophyticus",
        "columns": {
          "Lab / Morphology": "Gram-pos cocci, novobiocin-RESISTANT",
          "Hallmark Feature": "Coagulase-negative, Nitrite −",
          "Key Patient Group": "Young sexually active women"
        },
        "confusableNote": "#2 cause of acute cystitis in young women (not elderly men!)."
      },
      {
        "entity": "Schistosoma haematobium",
        "columns": {
          "Lab / Morphology": "Trematode egg with terminal spine",
          "Hallmark Feature": "Painless terminal haematuria",
          "Key Patient Group": "Freshwater exposure (Africa/Middle East); SCC bladder"
        },
        "confusableNote": "Eggs penetrate bladder venous plexus, causing squamous cell carcinoma."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_uti_bugs-c1",
        "prompt": "Swarming motility on agar, strongly urease-positive, staghorn calculi.",
        "correctEntity": "Proteus mirabilis",
        "explanation": "Splits urea to ammonia, alkalizing urine."
      },
      {
        "id": "seed_clash_uti_bugs-c2",
        "prompt": "Novobiocin-resistant Gram-positive coccus in a 21-year-old woman.",
        "correctEntity": "Staph. saprophyticus",
        "explanation": "Classic honeymoon cystitis pathogen."
      },
      {
        "id": "seed_clash_uti_bugs-c3",
        "prompt": "Egg with terminal spine causing squamous cell carcinoma of the bladder.",
        "correctEntity": "Schistosoma haematobium",
        "explanation": "Parasitic cause of painless haematuria."
      }
    ],
    "summaryTip": "Most common ascending infection from faecal flora."
  },
  {
    "id": "seed_seq_kidney_blood",
    "format": "SEQ",
    "module": "URS",
    "discipline": "ANA",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-gross-anatomy-of-kidney",
    "lectureTitle": "LEC 1: Gross Anatomy of Kidney",
    "sourceTag": "Final Sem Xanthron",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "SEQ — Arterial Supply & Hilum of Kidney",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "kind": "SEQ",
    "totalMarks": 5,
    "prompt": "Regarding the kidney:\na) Describe its arterial blood supply (4M)\nb) State the anatomical plane and spinal level of the hilum of the left kidney (1M)",
    "modelAnswer": "a) Abdominal aorta (L1–L2) → renal artery (right passes posterior to IVC) → 5 segmental (end) arteries → lobar → interlobar → arcuate → interlobular (cortical radiate) → afferent arterioles → glomerular capillaries → efferent arterioles (peritubular capillaries / vasa recta).\nb) Transpyloric plane at vertebral level L1.",
    "rubric": [
      {
        "id": "seed_seq_kidney_blood-r1",
        "label": "Originates from abdominal aorta (L1–L2); right runs posterior to IVC",
        "keywords": [
          "aorta",
          "renal artery",
          "ivc"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_kidney_blood-r2",
        "label": "Divides into 5 segmental arteries (end arteries — infarction risk)",
        "keywords": [
          "segmental",
          "end arter"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_kidney_blood-r3",
        "label": "Interlobar → arcuate → interlobular → afferent arteriole → glomerulus",
        "keywords": [
          "interlobar",
          "arcuate",
          "interlobular",
          "afferent"
        ],
        "marks": 2
      },
      {
        "id": "seed_seq_kidney_blood-r4",
        "label": "Transpyloric plane at spinal level L1",
        "keywords": [
          "transpyloric",
          "l1"
        ],
        "marks": 1
      }
    ]
  },
  {
    "id": "seed_mtf_urs_countercurrent",
    "format": "MTF",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-lec-5-urine-concentration-renal-clearance",
    "lectureTitle": "LEC 5: Urine Concentration & Renal Clearance",
    "sourceTag": "URS Guide PHY (Dr. Nasibah)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Counter-Current System, ADH & Renal Clearance",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding urine concentration and measurement of renal clearance:",
    "statements": [
      {
        "id": "seed_mtf_urs_countercurrent-a",
        "label": "A",
        "text": "The loop of Henle functions as a counter-current multiplier that generates the corticomedullary osmotic gradient.",
        "isTrue": true,
        "rationale": "Thick ascending limb pumps Na+/K+/2Cl− out while impermeable to water."
      },
      {
        "id": "seed_mtf_urs_countercurrent-b",
        "label": "B",
        "text": "The vasa recta serves as a counter-current exchanger that preserves the medullary hyperosmolarity.",
        "isTrue": true,
        "rationale": "Slow medullary blood flow prevents washing out NaCl and urea."
      },
      {
        "id": "seed_mtf_urs_countercurrent-c",
        "label": "C",
        "text": "Antidiuretic hormone (ADH) stimulates insertion of aquaporin-2 channels into the collecting duct apical membrane.",
        "isTrue": true,
        "rationale": "Acts via V2 receptors → cAMP → water reabsorption → concentrated urine."
      },
      {
        "id": "seed_mtf_urs_countercurrent-d",
        "label": "D",
        "text": "The thick ascending limb of loop of Henle is freely permeable to water.",
        "isTrue": false,
        "trapWord": "freely permeable",
        "rationale": "TAL is the \"diluting segment\" and is strictly impermeable to water."
      },
      {
        "id": "seed_mtf_urs_countercurrent-e",
        "label": "E",
        "text": "Para-aminohippuric acid (PAH) clearance is used to measure glomerular filtration rate (GFR).",
        "isTrue": false,
        "trapWord": "PAH",
        "rationale": "PAH measures effective renal plasma flow (ERPF); INULIN (or creatinine clinically) estimates GFR."
      }
    ]
  },
  {
    "id": "seed_clash_urs_aki_gn",
    "format": "CLASH",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-lec-1-6-aki-glomerular-diseases",
    "lectureTitle": "LEC 1 & 6: AKI & Glomerular Diseases",
    "sourceTag": "URS Guide PAT (Dr. Fathimah / Dr. Awla)",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "AKI & Glomerular Syndromes Clash",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "Pre-renal vs Intrinsic vs Post-renal AKI & Nephritic vs Nephrotic",
    "columns": [
      "Core Mechanism",
      "Urine / Lab Hallmarks",
      "Classic Example"
    ],
    "rows": [
      {
        "entity": "Pre-renal AKI",
        "columns": {
          "Core Mechanism": "↓Renal perfusion (tubules intact)",
          "Urine / Lab Hallmarks": "FENa <1%, BUN:Cr >20:1, high urine osmolality",
          "Classic Example": "Dehydration, haemorrhage, cardiogenic shock"
        },
        "confusableNote": "Rapidly reversible with prompt IV fluid resuscitation."
      },
      {
        "entity": "Intrinsic AKI (ATN)",
        "columns": {
          "Core Mechanism": "Direct tubular epithelial necrosis",
          "Urine / Lab Hallmarks": "FENa >2%, BUN:Cr <15:1, muddy brown granular casts",
          "Classic Example": "Prolonged ischaemia, aminoglycosides, contrast"
        },
        "confusableNote": "Damaged tubules cannot reabsorb filtered sodium."
      },
      {
        "entity": "Post-renal AKI",
        "columns": {
          "Core Mechanism": "Bilateral urinary outflow obstruction",
          "Urine / Lab Hallmarks": "Hydronephrosis on ultrasound, variable FENa",
          "Classic Example": "BPH, bilateral ureteric stones, pelvic tumour"
        },
        "confusableNote": "Relieved by catheterization or nephrostomy."
      },
      {
        "entity": "Nephritic Syndrome",
        "columns": {
          "Core Mechanism": "Glomerular inflammation (GBM damage)",
          "Urine / Lab Hallmarks": "Haematuria, dysmorphic RBC casts, HTN, oliguria",
          "Classic Example": "Post-streptococcal GN, IgA nephropathy"
        },
        "confusableNote": "Proteinuria is usually mild-to-moderate (<3.5 g/day)."
      },
      {
        "entity": "Nephrotic Syndrome",
        "columns": {
          "Core Mechanism": "Podocyte/charge barrier injury",
          "Urine / Lab Hallmarks": "Proteinuria >3.5 g/day, hypoalbuminaemia, oedema, hyperlipidaemia",
          "Classic Example": "Minimal change disease (kids), FSGS, membranous"
        },
        "confusableNote": "Risk of VTE (loss of antithrombin III) and infections."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_urs_aki_gn-c1",
        "prompt": "Muddy brown granular casts with FENa > 2% after prolonged hypotension or gentamicin.",
        "correctEntity": "Intrinsic AKI (ATN)",
        "explanation": "Hallmark acute tubular necrosis finding."
      },
      {
        "id": "seed_clash_urs_aki_gn-c2",
        "prompt": "BUN:Cr > 20:1 and FENa < 1% in a severely dehydrated patient.",
        "correctEntity": "Pre-renal AKI",
        "explanation": "Intact tubules avidly conserve Na+ and water."
      },
      {
        "id": "seed_clash_urs_aki_gn-c3",
        "prompt": "Cola-coloured urine, dysmorphic RBC casts, periorbital oedema, and hypertension.",
        "correctEntity": "Nephritic Syndrome",
        "explanation": "Glomerular inflammatory injury."
      },
      {
        "id": "seed_clash_urs_aki_gn-c4",
        "prompt": "Proteinuria > 3.5 g/day, frothy urine, hypoalbuminaemia, and hyperlipidaemia.",
        "correctEntity": "Nephrotic Syndrome",
        "explanation": "Massive loss of plasma proteins across glomerular filter."
      }
    ],
    "summaryTip": "Rapidly reversible with prompt IV fluid resuscitation."
  },
  {
    "id": "seed_fc_urs_nkcc2",
    "format": "FLASHCARD",
    "module": "URS",
    "discipline": "PHY",
    "semester": 2,
    "lectureId": "lec-urs-renal-concentration-countercurrent",
    "lectureTitle": "Renal Concentration & Countercurrent",
    "sourceTag": "Module Guide (URS)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Countercurrent Multiplier Site & Transporter",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "cloze",
    "frontPrompt": "Countercurrent Multiplier Site & Transporter",
    "clozeTemplate": "The {{thick ascending limb}} of the loop of Henle drives the countercurrent multiplier by actively pumping Na+/K+/2Cl− via {{NKCC2}} while remaining impermeable to {{water}}.",
    "backExplanation": "Loop diuretics (furosemide) inhibit NKCC2 here, abolishing the medullary osmotic gradient and causing potent natriuresis and diuresis.",
    "hint": "Target of furosemide.",
    "pearl": "Thin descending limb is freely permeable to water but impermeable to salt."
  },
  {
    "id": "seed_fc_urs_proteinuria",
    "format": "FLASHCARD",
    "module": "URS",
    "discipline": "PAT",
    "semester": 2,
    "lectureId": "lec-urs-glomerular-diseases",
    "lectureTitle": "Glomerular Diseases",
    "sourceTag": "Module Guide (URS)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Nephrotic vs Nephritic Proteinuria Threshold",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "flip",
    "frontPrompt": "How do urine proteinuria and sediment distinguish Nephrotic from Nephritic syndrome?",
    "backExplanation": "Nephrotic: massive proteinuria (>3.5 g/day), fatty/oval fat body casts, hypoalbuminaemia, generalised oedema & hyperlipidaemia.\nNephritic: mild-moderate proteinuria (<3.5 g/day), dysmorphic RBCs & RBC casts, haematuria, HTN, oliguria.",
    "hint": "Cutoff is 3.5 g per 24 hours.",
    "pearl": "Watch for mixed nephritic-nephrotic presentations (e.g., MPGN, lupus nephritis)."
  }
];

export default URS_SEEDS;
