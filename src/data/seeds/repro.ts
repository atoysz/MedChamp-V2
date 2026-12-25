import type { StudyCard } from '../../types/medchamp';

export const REPRO_SEEDS: StudyCard[] = [
  {
    "id": "seed_sbaq_repro_ectopic",
    "format": "SBAQ",
    "module": "REPRO",
    "discipline": "PHY",
    "semester": 4,
    "lectureId": "lec-repro-lec-3-early-pregnancy-implantation",
    "lectureTitle": "LEC 3: Early Pregnancy & Implantation",
    "sourceTag": "Core REPRO",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Amenorrhoea, Shoulder Tip Pain & Shock",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old woman with 7 weeks of amenorrhoea presents with sudden right iliac fossa pain, right shoulder-tip pain, BP 82/50 mmHg, and a positive urine hCG.",
    "question": "Which is the MOST common site of this condition?",
    "options": [
      {
        "letter": "A",
        "text": "Ampulla of the Fallopian tube",
        "rationale": "About 70–80% of ectopic pregnancies implant in the tubal ampulla; rupture causes haemoperitoneum & diaphragmatic irritation (shoulder pain)."
      },
      {
        "letter": "B",
        "text": "Ovary",
        "rationale": "Accounts for <3% of ectopic pregnancies."
      },
      {
        "letter": "C",
        "text": "Cervix",
        "rationale": "Very rare (<1%) ectopic site."
      },
      {
        "letter": "D",
        "text": "Peritoneal cavity",
        "rationale": "Abdominal ectopic pregnancy is ~1% of cases."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "Shoulder-tip pain = phrenic nerve (C3–C5) referred pain from blood irritating the diaphragm."
  }
];

export default REPRO_SEEDS;
