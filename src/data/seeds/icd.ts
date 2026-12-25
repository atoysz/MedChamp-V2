import type { StudyCard } from '../../types/medchamp';

export const ICD_SEEDS: StudyCard[] = [
  {
    "id": "seed_mtf_ph_screening",
    "format": "MTF",
    "module": "ICD",
    "discipline": "PH",
    "semester": 4,
    "lectureId": "lec-icd-lec-2-screening-outbreak-epidemiology",
    "lectureTitle": "LEC 2: Screening & Outbreak Epidemiology",
    "sourceTag": "Public Health Core",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Sensitivity, Specificity & Outbreak Metrics",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "stem": "Regarding diagnostic screening tests in public health:",
    "statements": [
      {
        "id": "seed_mtf_ph_screening-a",
        "label": "A",
        "text": "Sensitivity measures a test’s ability to correctly identify people WITH the disease.",
        "isTrue": true,
        "rationale": "TP / (TP + FN). High sensitivity rules OUT disease when negative (SnNOut)."
      },
      {
        "id": "seed_mtf_ph_screening-b",
        "label": "B",
        "text": "Positive predictive value (PPV) increases as disease prevalence decreases.",
        "isTrue": false,
        "trapWord": "decreases",
        "rationale": "PPV rises with HIGHER prevalence; low prevalence increases false positives."
      },
      {
        "id": "seed_mtf_ph_screening-c",
        "label": "C",
        "text": "Specificity is unaffected by the prevalence of the disease in the population.",
        "isTrue": true,
        "rationale": "Sensitivity and specificity are intrinsic properties of the test."
      },
      {
        "id": "seed_mtf_ph_screening-d",
        "label": "D",
        "text": "Attack rate is a form of cumulative incidence measured during an outbreak.",
        "isTrue": true,
        "rationale": "New cases divided by the initial population at risk over the epidemic period."
      },
      {
        "id": "seed_mtf_ph_screening-e",
        "label": "E",
        "text": "Case-fatality rate uses the total population as the denominator.",
        "isTrue": false,
        "trapWord": "total population",
        "rationale": "Denominator is the number of diagnosed CASES of that disease."
      }
    ]
  },
  {
    "id": "seed_clash_epi_studies",
    "format": "CLASH",
    "module": "ICD",
    "discipline": "PH",
    "semester": 4,
    "lectureId": "lec-icd-lec-1-study-designs-biostatistics",
    "lectureTitle": "LEC 1: Study Designs & Biostatistics",
    "sourceTag": "PH Clash Deck",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Epidemiology Study Designs Clash",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "deckTitle": "Observational vs Experimental Study Designs",
    "columns": [
      "Direction",
      "Main Metric",
      "Best Use Case"
    ],
    "rows": [
      {
        "entity": "Cross-Sectional",
        "columns": {
          "Direction": "Snapshot in time",
          "Main Metric": "Prevalence",
          "Best Use Case": "Disease burden & planning"
        },
        "confusableNote": "Cannot establish temporal causality."
      },
      {
        "entity": "Case-Control",
        "columns": {
          "Direction": "Outcome → back to Exposure",
          "Main Metric": "Odds Ratio (OR)",
          "Best Use Case": "Rare diseases / long latency"
        },
        "confusableNote": "Prone to recall bias; cannot calculate true incidence."
      },
      {
        "entity": "Cohort",
        "columns": {
          "Direction": "Exposure → forward to Outcome",
          "Main Metric": "Relative Risk (RR) / Incidence",
          "Best Use Case": "Rare exposures & multiple outcomes"
        },
        "confusableNote": "Expensive for rare diseases; loss to follow-up bias."
      },
      {
        "entity": "RCT",
        "columns": {
          "Direction": "Randomized intervention → Outcome",
          "Main Metric": "RR / NNT / ARR",
          "Best Use Case": "Gold standard for drug efficacy"
        },
        "confusableNote": "Double-blinding minimizes observer & placebo bias."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_epi_studies-c1",
        "prompt": "Best design for a very rare disease; measures Odds Ratio.",
        "correctEntity": "Case-Control",
        "explanation": "Starts from diagnosed cases and matched controls."
      },
      {
        "id": "seed_clash_epi_studies-c2",
        "prompt": "Follows exposed vs unexposed groups forward to compute Relative Risk.",
        "correctEntity": "Cohort",
        "explanation": "Directly measures incidence over time."
      },
      {
        "id": "seed_clash_epi_studies-c3",
        "prompt": "Snapshot survey that measures prevalence, not causality.",
        "correctEntity": "Cross-Sectional",
        "explanation": "Exposure and outcome measured simultaneously."
      }
    ],
    "summaryTip": "Cannot establish temporal causality."
  }
];

export default ICD_SEEDS;
