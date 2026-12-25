import type { StudyCard } from '../../types/medchamp';

export const HNL_SEEDS: StudyCard[] = [
  {
    "id": "seed_seq_hnl_iron",
    "format": "SEQ",
    "module": "HNL",
    "discipline": "PAT",
    "semester": 3,
    "lectureId": "lec-hnl-lec-1-microcytic-hypochromic-anaemias",
    "lectureTitle": "LEC 1: Microcytic Hypochromic Anaemias",
    "sourceTag": "Core H&L",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "SAQ — Iron Deficiency vs Thalassaemia Trait",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "kind": "SAQ",
    "totalMarks": 4,
    "prompt": "State TWO laboratory differences that distinguish Iron Deficiency Anaemia (IDA) from β-thalassaemia trait, and explain why the Mentzer index helps.",
    "modelAnswer": "1. Serum ferritin: markedly LOW in IDA, normal/elevated in thalassaemia trait.  2. RDW (red cell distribution width): HIGH in IDA (anisocytosis), normal in thalassaemia trait.  3. TIBC: raised in IDA, normal in thalassaemia.  4. Mentzer index (MCV / RBC count): >13 favours IDA, <13 favours thalassaemia trait (normal/high RBC count despite low MCV).",
    "rubric": [
      {
        "id": "seed_seq_hnl_iron-r1",
        "label": "Ferritin is low in IDA vs normal/raised in thalassaemia",
        "keywords": [
          "ferritin"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_hnl_iron-r2",
        "label": "RDW is elevated in IDA vs normal in thalassaemia",
        "keywords": [
          "rdw"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_hnl_iron-r3",
        "label": "TIBC elevated in IDA vs normal (or HbA2 >3.5% in β-thal)",
        "keywords": [
          "tibc",
          "hba2"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_hnl_iron-r4",
        "label": "Mentzer index (MCV/RBC): >13 IDA, <13 thalassaemia trait",
        "keywords": [
          "mentzer",
          "13"
        ],
        "marks": 1
      }
    ]
  }
];

export default HNL_SEEDS;
