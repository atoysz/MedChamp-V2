import type { StudyCard } from '../../types/medchamp';

export const ENDOCRINE_SEEDS: StudyCard[] = [
  {
    "id": "seed_ospe_bmm_dka",
    "format": "OSPE",
    "module": "ENDOCRINE",
    "discipline": "BMM",
    "semester": 4,
    "lectureId": "lec-endocrine-ospe-ketoacidosis-lab-panel",
    "lectureTitle": "OSPE: Ketoacidosis Lab Panel",
    "sourceTag": "Sem 2 BMM PBQ",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "OSPE Data — ABG & Biochemistry (DKA)",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "diagramType": "bmm_dka_panel",
    "mediaKind": "bmm_panel",
    "stationCaption": "Biochemistry Station: 16 y/o T1DM Boy, Missed Insulin 24 h",
    "totalMarks": 10,
    "stationPrompt": "Semiconscious, Kussmaul deep rapid breathing, fruity breath odour, vomiting.",
    "timeLimitSec": 180,
    "pins": [],
    "labPanelTitle": "Biochemistry Station: 16 y/o T1DM Boy, Missed Insulin 24 h",
    "labRows": [
      {
        "parameter": "Plasma Glucose",
        "value": "28.4 mmol/L",
        "reference": "3.9–5.5",
        "flag": "High"
      },
      {
        "parameter": "Arterial pH",
        "value": "7.18",
        "reference": "7.35–7.45",
        "flag": "Low"
      },
      {
        "parameter": "HCO3−",
        "value": "11 mmol/L",
        "reference": "22–26",
        "flag": "Low"
      },
      {
        "parameter": "PaCO2",
        "value": "28 mmHg",
        "reference": "35–45",
        "flag": "Low"
      },
      {
        "parameter": "Anion Gap",
        "value": "24 mmol/L",
        "reference": "8–12",
        "flag": "High"
      },
      {
        "parameter": "Urine Ketones",
        "value": "+++",
        "reference": "Negative",
        "flag": "Pos"
      }
    ],
    "subQuestions": [
      {
        "id": "seed_ospe_bmm_dka-q1",
        "label": "Q1",
        "prompt": "Interpret the acid-base disturbance and clinical diagnosis.",
        "expectedAnswer": "High-anion-gap metabolic acidosis with partial respiratory compensation (Kussmaul breathing) due to Diabetic Ketoacidosis (DKA).",
        "keywords": [
          "anion",
          "metabolic acidosis",
          "dka",
          "ketoacidosis"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_bmm_dka-q2",
        "label": "Q2",
        "prompt": "State the primary substrate and organ site of ketogenesis.",
        "expectedAnswer": "Substrate: Acetyl-CoA (from β-oxidation of free fatty acids). Organ: Liver hepatocyte mitochondria.",
        "keywords": [
          "acetyl-coa",
          "acetyl coa",
          "liver",
          "mitochondria"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_bmm_dka-q3",
        "label": "Q3",
        "prompt": "Explain why elevated glucagon / absent insulin triggers ketogenesis.",
        "expectedAnswer": "Activates hormone-sensitive lipase in adipose tissue → massive FFA release → hepatic β-oxidation → excess acetyl-CoA overflows into ketone synthesis (HMG-CoA lyase).",
        "keywords": [
          "hormone-sensitive",
          "lipase",
          "fatty acid",
          "hmg"
        ],
        "marks": 2
      },
      {
        "id": "seed_ospe_bmm_dka-q4",
        "label": "Q4",
        "prompt": "Name 1 cell type unable to utilize ketone bodies and state why.",
        "expectedAnswer": "Mature erythrocytes (RBCs) — they lack mitochondria. (Liver also cannot utilize them because it lacks thiophorase / succinyl-CoA transferase.)",
        "keywords": [
          "erythrocyte",
          "rbc",
          "mitochondria",
          "liver",
          "thiophorase"
        ],
        "marks": 2
      }
    ],
    "stationAnswer": "Q1: High-anion-gap metabolic acidosis with partial respiratory compensation (Kussmaul breathing) due to Diabetic Ketoacidosis (DKA). | Q2: Substrate: Acetyl-CoA (from β-oxidation of free fatty acids). Organ: Liver hepatocyte mitochondria. | Q3: Activates hormone-sensitive lipase in adipose tissue → massive FFA release → hepatic β-oxidation → excess acetyl-CoA overflows into ketone synthesis (HMG-CoA lyase). | Q4: Mature erythrocytes (RBCs) — they lack mitochondria. (Liver also cannot utilize them because it lacks thiophorase / succinyl-CoA transferase.)"
  }
];

export default ENDOCRINE_SEEDS;
