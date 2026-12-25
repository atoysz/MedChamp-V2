import type { StudyCard } from '../../types/medchamp';

export const GIT_SEEDS: StudyCard[] = [
  {
    "id": "seed_sbaq_git_ulcer",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PAT",
    "semester": 3,
    "lectureId": "lec-git-lec-2-peptic-ulcer-disease",
    "lectureTitle": "LEC 2: Peptic Ulcer Disease",
    "sourceTag": "Core GIT",
    "highYieldCount": 2,
    "isSeed": true,
    "title": "Epigastric Pain Worse After Meals",
    "verification": "Verified",
    "highYield": false,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man taking daily ibuprofen for knee osteoarthritis develops burning epigastric pain worsened immediately after meals, with weight loss and guaiac-positive stool.",
    "question": "What is the MOST likely underlying diagnosis?",
    "options": [
      {
        "letter": "A",
        "text": "Duodenal ulcer",
        "rationale": "Duodenal ulcer pain typically improves with meals and worsens 2–3 h later."
      },
      {
        "letter": "B",
        "text": "Gastric ulcer",
        "rationale": "NSAID prostaglandin inhibition + pain worse with eating + weight loss strongly favour gastric ulcer."
      },
      {
        "letter": "C",
        "text": "Biliary colic",
        "rationale": "Episodic RUQ pain after fatty meals radiating to right scapula."
      },
      {
        "letter": "D",
        "text": "Acute pancreatitis",
        "rationale": "Severe constant epigastric pain radiating straight through to the back with high lipase."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "Always biopsy gastric ulcers to exclude gastric adenocarcinoma!"
  }
];

export default GIT_SEEDS;
