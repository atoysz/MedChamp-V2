import type { StudyCard } from '../../types/medchamp';

export const CNS_SEEDS: StudyCard[] = [
  {
    "id": "seed_sbaq_cns_meningitis",
    "format": "SBAQ",
    "module": "CNS",
    "discipline": "MMP",
    "semester": 3,
    "lectureId": "lec-cns-lec-3-bacterial-meningitis",
    "lectureTitle": "LEC 3: Bacterial Meningitis",
    "sourceTag": "Core CNS",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "CSF Panel — Acute Meningitis",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old student presents with fever, neck stiffness, and photophobia. Lumbar puncture shows: turbid CSF, opening pressure 29 cmH2O, WBC 1,200 (92% neutrophils), glucose 1.4 mmol/L (serum 5.8), protein 2.3 g/L.",
    "question": "Which diagnosis BEST matches this CSF pattern?",
    "options": [
      {
        "letter": "A",
        "text": "Acute bacterial meningitis",
        "rationale": "Turbid, neutrophil predominance, markedly LOW glucose (<40% serum), HIGH protein."
      },
      {
        "letter": "B",
        "text": "Viral (aseptic) meningitis",
        "rationale": "Usually clear, lymphocytes, NORMAL glucose, mildly raised protein."
      },
      {
        "letter": "C",
        "text": "Tuberculous meningitis",
        "rationale": "Lymphocyte-predominant with cobweb fibrin clot, low glucose, very high protein, subacute course."
      },
      {
        "letter": "D",
        "text": "Subarachnoid haemorrhage",
        "rationale": "Uniformly blood-stained/xanthochromic CSF with abundant RBCs, not 1,200 neutrophils."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "Low CSF glucose + neutrophil shift = bacterial until proven otherwise; never delay empiric IV ceftriaxone."
  },
  {
    "id": "seed_mtf_cns_invasion",
    "format": "MTF",
    "module": "CNS",
    "discipline": "MMP",
    "semester": 3,
    "lectureId": "lec-cns-lec-1-bacterial-cns-infections",
    "lectureTitle": "LEC 1: Bacterial CNS Infections",
    "sourceTag": "CNS L1 MMP (Dr. Normi)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Routes of CNS Invasion & Meningitis Pathogens",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding routes of microbial invasion into the central nervous system:",
    "statements": [
      {
        "id": "seed_mtf_cns_invasion-a",
        "label": "A",
        "text": "Haematogenous (blood-borne) spread across the blood-brain barrier is the MOST common route for bacterial meningitis.",
        "isTrue": true,
        "rationale": "Classically used by Streptococcus pneumoniae, Neisseria meningitidis, and Haemophilus influenzae."
      },
      {
        "id": "seed_mtf_cns_invasion-b",
        "label": "B",
        "text": "HSV and VZV reach the dorsal root ganglia via anterograde arterial embolization.",
        "isTrue": false,
        "trapWord": "anterograde arterial",
        "rationale": "They travel via retrograde axonal transport along peripheral nerves to the dorsal root ganglia."
      },
      {
        "id": "seed_mtf_cns_invasion-c",
        "label": "C",
        "text": "Rabies virus binds to nicotinic acetylcholine receptors at the neuromuscular junction to enter peripheral nerves.",
        "isTrue": true,
        "rationale": "After replicating in muscle fibres/spindles, rabies binds AChR and ascends to the CNS."
      },
      {
        "id": "seed_mtf_cns_invasion-d",
        "label": "D",
        "text": "Direct local invasion can occur from adjacent paranasal sinuses, middle ear, or mastoid sinuses.",
        "isTrue": true,
        "rationale": "Otitis media, mastoiditis, and compound skull fractures bypass the blood-brain barrier directly."
      },
      {
        "id": "seed_mtf_cns_invasion-e",
        "label": "E",
        "text": "Peripheral nerve transport is the most common route for acute bacterial meningitis.",
        "isTrue": false,
        "trapWord": "Peripheral nerve",
        "rationale": "Peripheral nerve transport is typical of viruses (HSV, VZV, Rabies), not bacteria."
      }
    ]
  },
  {
    "id": "seed_mtf_cns_la",
    "format": "MTF",
    "module": "CNS",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-cns-lec-5-local-anaesthetics",
    "lectureTitle": "LEC 5: Local Anaesthetics",
    "sourceTag": "CNS L5 PHM (Prof. Nazrun)",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Local Anaesthetics — Ester vs Amide",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "stem": "Regarding local anaesthetics (LAs):",
    "statements": [
      {
        "id": "seed_mtf_cns_la-a",
        "label": "A",
        "text": "Lidocaine, bupivacaine, and ropivacaine belong to the amide class.",
        "isTrue": true,
        "rationale": "Amides have two \"i\"s in their name (lidocaine, bupivacaine, ropivacaine, mepivacaine)."
      },
      {
        "id": "seed_mtf_cns_la-b",
        "label": "B",
        "text": "Procaine and tetracaine are esters metabolized mainly by hepatic CYP450.",
        "isTrue": false,
        "trapWord": "hepatic CYP450",
        "rationale": "Esters are rapidly hydrolysed by plasma pseudocholinesterase (amides are hepatic)."
      },
      {
        "id": "seed_mtf_cns_la-c",
        "label": "C",
        "text": "Local anaesthetics produce loss of sensation in a restricted region WITHOUT loss of consciousness.",
        "isTrue": true,
        "rationale": "Unlike general anaesthetics (CNS action with LOC), LAs act on peripheral nerves."
      },
      {
        "id": "seed_mtf_cns_la-d",
        "label": "D",
        "text": "Cocaine is avoided clinically except in selected ENT procedures due to abuse potential and CVS/CNS toxicity.",
        "isTrue": true,
        "rationale": "Unique among LAs because it also blocks catecholamine reuptake (vasoconstrictor)."
      },
      {
        "id": "seed_mtf_cns_la-e",
        "label": "E",
        "text": "Bupivacaine is classified as a short-acting (0.5–1 hr) local anaesthetic.",
        "isTrue": false,
        "trapWord": "short-acting",
        "rationale": "Bupivacaine is long-acting (2–8 hrs); procaine is short-acting and lidocaine is intermediate (1–2 hrs)."
      }
    ]
  },
  {
    "id": "seed_sbaq_cns_tumour",
    "format": "SBAQ",
    "module": "CNS",
    "discipline": "PAT",
    "semester": 3,
    "lectureId": "lec-cns-lec-5-tumours-of-cns-pns",
    "lectureTitle": "LEC 5: Tumours of CNS & PNS",
    "sourceTag": "CNS L5 PAT (Dr. Awla)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Child Posterior Fossa Mass — Tumour Blitz",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "vignette": "A 7-year-old boy presents with progressive morning headache, projectile vomiting, and unsteady gait (truncal ataxia). Brain MRI reveals a midline posterior fossa mass compressing the 4th ventricle.",
    "question": "Which CNS tumour is MOST likely?",
    "options": [
      {
        "letter": "A",
        "text": "Medulloblastoma",
        "rationale": "Classic paediatric midline cerebellar vermis tumour causing obstructive hydrocephalus and ataxia (Homer-Wright rosettes)."
      },
      {
        "letter": "B",
        "text": "Meningioma",
        "rationale": "Typically affects older adults, extra-axial dural-based over cerebral convexities with psammoma bodies."
      },
      {
        "letter": "C",
        "text": "Vestibular schwannoma",
        "rationale": "Adult tumour at cerebellopontine angle (CN VIII) presenting with unilateral hearing loss and tinnitus."
      },
      {
        "letter": "D",
        "text": "Glioblastoma (GBM)",
        "rationale": "Typically older adults in cerebral hemispheres (\"butterfly\" lesion crossing corpus callosum)."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "Posterior fossa tumours in children: think Medulloblastoma (midline vermis, fast-growing) or Pilocytic astrocytoma (cerebellar hemisphere, cystic with mural nodule)."
  },
  {
    "id": "seed_sbaq_cns_brown_sequard",
    "format": "SBAQ",
    "module": "CNS",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-cns-lec-6-7-spinal-cord-transection",
    "lectureTitle": "LEC 6–7: Spinal Cord Transection",
    "sourceTag": "CNS Guide PHY",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Hemisection of Spinal Cord (Brown-Séquard)",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "vignette": "A 30-year-old man suffers a knife stab wound that cleanly hemisects the RIGHT half of his spinal cord at the T8 vertebral level.",
    "question": "After spinal shock resolves, which neurological deficit is expected BELOW the T8 level?",
    "options": [
      {
        "letter": "A",
        "text": "Ipsilateral (right) loss of pain & temperature + contralateral spastic weakness",
        "rationale": "Spinothalamic pain/temperature fibres decussate near entry level, so loss is CONTRALATERAL."
      },
      {
        "letter": "B",
        "text": "Ipsilateral (right) spastic weakness & vibration loss + contralateral (left) pain & temperature loss",
        "rationale": "Corticospinal tract and dorsal columns decussate in medulla (ipsilateral loss); spinothalamic crosses in cord (contralateral loss)."
      },
      {
        "letter": "C",
        "text": "Bilateral flaccid paralysis and bilateral loss of all sensations",
        "rationale": "Seen in complete spinal cord transection, not unilateral hemisection."
      },
      {
        "letter": "D",
        "text": "Isolated bilateral loss of pain and temperature (\"cape-like\") with preserved proprioception",
        "rationale": "Classic central cord lesion / syringomyelia affecting the anterior white commissure."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "Right hemisection: Right limb = weak + numb to vibration; Left limb = numb to pinprick/temperature (starts 1–2 levels below)."
  },
  {
    "id": "seed_sbaq_cns_edh_sdh",
    "format": "SBAQ",
    "module": "CNS",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-cns-lec-4-ventricles-meninges-haemorrhage",
    "lectureTitle": "LEC 4: Ventricles, Meninges & Haemorrhage",
    "sourceTag": "CNS Guide ANA/PAT",
    "highYieldCount": 5,
    "isSeed": true,
    "title": "Lucid Interval After Head Trauma",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "vignette": "A 22-year-old cyclist strikes the right side of his head (pterion). He loses consciousness briefly, wakes up talking normally for 45 minutes, then rapidly deteriorates with a blown right pupil. Non-contrast CT shows a biconvex (lens-shaped) hyperdense bleed.",
    "question": "Which vessel is MOST likely ruptured?",
    "options": [
      {
        "letter": "A",
        "text": "Bridging cortical veins",
        "rationale": "Causes crescent-shaped subdural haematoma crossing suture lines, typically slower onset in elderly/alcoholics."
      },
      {
        "letter": "B",
        "text": "Middle meningeal artery",
        "rationale": "Runs deep to the thin pterion; rupture produces an arterial extradural (epidural) lentiform bleed limited by sutures."
      },
      {
        "letter": "C",
        "text": "Anterior communicating berry aneurysm",
        "rationale": "Produces spontaneous subarachnoid haemorrhage (\"thunderclap\" headache, blood in basal cisterns)."
      },
      {
        "letter": "D",
        "text": "Lenticulostriate arteries",
        "rationale": "Hypertensive deep intraparenchymal haemorrhage affecting the internal capsule / basal ganglia."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "Extradural = biconvex/lens, stops at sutures (arterial, pterion). Subdural = crescent, crosses sutures (bridging veins)."
  },
  {
    "id": "seed_clash_cns_la_aed",
    "format": "CLASH",
    "module": "CNS",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-cns-lec-2-5-antiepileptics-local-anaesthetics",
    "lectureTitle": "LEC 2 & 5: Antiepileptics & Local Anaesthetics",
    "sourceTag": "CNS PHM L2 & L5",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "CNS Drugs Clash — Antiepileptics & LAs",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "High-Yield Antiepileptics & Local Anaesthetic Clash",
    "columns": [
      "Mechanism",
      "Hallmark Use",
      "Key Toxicity / Trap"
    ],
    "rows": [
      {
        "entity": "Phenytoin",
        "columns": {
          "Mechanism": "Blocks voltage-gated Na+ channels",
          "Hallmark Use": "Focal & tonic-clonic seizures",
          "Key Toxicity / Trap": "Gingival hyperplasia, hirsutism, CYP inducer, teratogenic"
        },
        "confusableNote": "Zero-order saturation kinetics at therapeutic doses."
      },
      {
        "entity": "Sodium Valproate",
        "columns": {
          "Mechanism": "↑GABA + blocks Na+ & T-type Ca2+",
          "Hallmark Use": "Broad-spectrum (generalized, absence, myoclonic)",
          "Key Toxicity / Trap": "Neural tube defects, hepatotoxicity, weight gain, tremor"
        },
        "confusableNote": "Avoid in women of childbearing age due to high teratogenicity."
      },
      {
        "entity": "Carbamazepine",
        "columns": {
          "Mechanism": "Blocks voltage-gated Na+ channels",
          "Hallmark Use": "Focal seizures & trigeminal neuralgia",
          "Key Toxicity / Trap": "SIADH, Stevens-Johnson (HLA-B*1502), auto-inducer"
        },
        "confusableNote": "Screen HLA-B*1502 in Southeast Asian patients before starting!"
      },
      {
        "entity": "Ethosuximide",
        "columns": {
          "Mechanism": "Blocks thalamic T-type Ca2+ channels",
          "Hallmark Use": "Absence seizures (3 Hz spike-and-wave) ONLY",
          "Key Toxicity / Trap": "GI upset, fatigue, SJS (\"EFG\" side effects)"
        },
        "confusableNote": "Does NOT cover tonic-clonic or focal seizures."
      },
      {
        "entity": "Lidocaine",
        "columns": {
          "Mechanism": "Blocks peripheral Na+ channels (amide)",
          "Hallmark Use": "Intermediate LA (1–2 h) & Class IB antiarrhythmic",
          "Key Toxicity / Trap": "Perioral numbness, tinnitus, seizures at toxic dose"
        },
        "confusableNote": "Amide class; metabolized by hepatic CYP450."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_cns_la_aed-c1",
        "prompt": "First-line for trigeminal neuralgia; requires HLA-B*1502 screening due to SJS risk.",
        "correctEntity": "Carbamazepine",
        "explanation": "Classic carbamazepine pharmacogenetics pearl in Malaysia."
      },
      {
        "id": "seed_clash_cns_la_aed-c2",
        "prompt": "Blocks thalamic T-type Ca2+ channels strictly for childhood absence seizures.",
        "correctEntity": "Ethosuximide",
        "explanation": "Narrow-spectrum drug for 3 Hz spike-and-wave absence seizures."
      },
      {
        "id": "seed_clash_cns_la_aed-c3",
        "prompt": "Gingival hyperplasia and zero-order saturation kinetics.",
        "correctEntity": "Phenytoin",
        "explanation": "Small dose increases cause disproportionate toxicity."
      },
      {
        "id": "seed_clash_cns_la_aed-c4",
        "prompt": "Broad-spectrum AED associated with neural tube defects and hepatotoxicity.",
        "correctEntity": "Sodium Valproate",
        "explanation": "Strongest teratogen among standard antiepileptics."
      }
    ],
    "summaryTip": "Zero-order saturation kinetics at therapeutic doses."
  },
  {
    "id": "seed_clash_cns_tumours",
    "format": "CLASH",
    "module": "CNS",
    "discipline": "PAT",
    "semester": 3,
    "lectureId": "lec-cns-lec-5-tumours-of-cns-pns",
    "lectureTitle": "LEC 5: Tumours of CNS & PNS",
    "sourceTag": "CNS L5 PAT (Dr. Awla)",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "CNS & PNS Tumours Clash",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "deckTitle": "Primary CNS & Peripheral Nerve Tumours",
    "columns": [
      "Typical Location",
      "Histology Hallmark",
      "Key Patient Clue"
    ],
    "rows": [
      {
        "entity": "Meningioma",
        "columns": {
          "Typical Location": "Extra-axial, dural-based (convexities)",
          "Histology Hallmark": "Whorls & psammoma bodies",
          "Key Patient Clue": "Benign, adult females (oestrogen/PR+)"
        },
        "confusableNote": "Most common benign primary CNS tumour in adults."
      },
      {
        "entity": "Glioblastoma (GBM)",
        "columns": {
          "Typical Location": "Cerebral hemispheres (\"butterfly\")",
          "Histology Hallmark": "Pseudopalisading necrosis, endothelial proliferation",
          "Key Patient Clue": "WHO Grade 4, rapid progression in older adults"
        },
        "confusableNote": "Crosses the corpus callosum; GFAP-positive."
      },
      {
        "entity": "Medulloblastoma",
        "columns": {
          "Typical Location": "Cerebellar vermis (posterior fossa)",
          "Histology Hallmark": "Small round blue cells, Homer-Wright rosettes",
          "Key Patient Clue": "Child with ataxia, headache & CSF drop mets"
        },
        "confusableNote": "Radiosensitive malignant embryonal tumour."
      },
      {
        "entity": "Schwannoma",
        "columns": {
          "Typical Location": "Cerebellopontine angle (CN VIII)",
          "Histology Hallmark": "Antoni A (Verocay bodies) & Antoni B areas",
          "Key Patient Clue": "Unilateral sensorineural deafness; NF2 (bilateral)"
        },
        "confusableNote": "S100-positive, encapsulates nerve (resectable)."
      },
      {
        "entity": "Ependymoma",
        "columns": {
          "Typical Location": "4th ventricle floor (children) / cord (adults)",
          "Histology Hallmark": "Perivascular pseudorosettes",
          "Key Patient Clue": "Early obstructive hydrocephalus"
        },
        "confusableNote": "Derived from ependymal lining of ventricles."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_cns_tumours-c1",
        "prompt": "Butterfly lesion crossing corpus callosum with pseudopalisading necrosis.",
        "correctEntity": "Glioblastoma (GBM)",
        "explanation": "Hallmark WHO Grade 4 astrocytoma."
      },
      {
        "id": "seed_clash_cns_tumours-c2",
        "prompt": "Dural-based adult tumour showing whorls and concentric calcified psammoma bodies.",
        "correctEntity": "Meningioma",
        "explanation": "Extra-axial benign tumour attached to dura mater."
      },
      {
        "id": "seed_clash_cns_tumours-c3",
        "prompt": "Bilateral cerebellopontine angle masses in Neurofibromatosis Type 2.",
        "correctEntity": "Schwannoma",
        "explanation": "Shows biphasic Antoni A/B pattern and Verocay bodies."
      },
      {
        "id": "seed_clash_cns_tumours-c4",
        "prompt": "4th ventricle tumour with perivascular pseudorosettes.",
        "correctEntity": "Ependymoma",
        "explanation": "Causes early CSF outflow obstruction."
      }
    ],
    "summaryTip": "Most common benign primary CNS tumour in adults."
  },
  {
    "id": "seed_seq_cns_brain_metab",
    "format": "SEQ",
    "module": "CNS",
    "discipline": "BMM",
    "semester": 3,
    "lectureId": "lec-cns-lec-1-brain-metabolism-csf-bbb",
    "lectureTitle": "LEC 1: Brain Metabolism & CSF/BBB",
    "sourceTag": "CNS Guide BMM/PHY",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "SAQ — Brain Fuel Use & CSF/BBB Role",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "kind": "SAQ",
    "totalMarks": 5,
    "prompt": "Explain why the adult brain relies primarily on glucose in the well-fed state, why it cannot use free fatty acids as fuel during starvation, and how it adapts during prolonged fasting.",
    "modelAnswer": "Brain has high constant ATP demand (~20% total O2/glucose) with minimal glycogen stores, relying on aerobic glycolysis of glucose crossing the blood-brain barrier (GLUT-1/GLUT-3). Free fatty acids are bound to albumin and cannot readily cross the BBB (and brain neurons lack efficient β-oxidation enzymes). During prolonged starvation (>3 days), the brain adapts to oxidize liver-derived ketone bodies (β-hydroxybutyrate and acetoacetate), supplying up to ~60–70% of energy needs and sparing muscle protein.",
    "rubric": [
      {
        "id": "seed_seq_cns_brain_metab-r1",
        "label": "High ATP demand with negligible glycogen stores; relies on glucose via GLUT-1/GLUT-3",
        "keywords": [
          "glucose",
          "glycogen",
          "glut",
          "atp"
        ],
        "marks": 2
      },
      {
        "id": "seed_seq_cns_brain_metab-r2",
        "label": "FFAs bound to albumin cannot cross BBB efficiently (low β-oxidation capacity)",
        "keywords": [
          "bbb",
          "albumin",
          "fatty acid",
          "oxidation"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_cns_brain_metab-r3",
        "label": "Prolonged starvation: shifts to hepatic ketone bodies (β-hydroxybutyrate / acetoacetate)",
        "keywords": [
          "ketone",
          "hydroxybutyrate",
          "acetoacetate",
          "starvation"
        ],
        "marks": 2
      }
    ]
  },
  {
    "id": "seed_fc_cns_meningitis",
    "format": "FLASHCARD",
    "module": "CNS",
    "discipline": "MMP",
    "semester": 3,
    "lectureId": "lec-cns-lec-1-bacterial-cns-infections",
    "lectureTitle": "LEC 1: Bacterial CNS Infections",
    "sourceTag": "Module Guide (CNS)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Neonatal Bacterial Meningitis Pathogens",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "cloze",
    "frontPrompt": "Neonatal Bacterial Meningitis Pathogens",
    "clozeTemplate": "Top 3 causes of neonatal bacterial meningitis (<1 month): {{Group B Streptococcus}}, {{E. coli}}, and {{Listeria monocytogenes}}.",
    "backExplanation": "Neonates are uniquely vulnerable to Listeria (intracellular) — empiric therapy must add Ampicillin to cover it alongside Cefotaxime/Gentamicin.",
    "hint": "Mnemonic: G.E.L.",
    "pearl": "Never give Ceftriaxone to neonates with hyperbilirubinaemia (risk of kernicterus)."
  },
  {
    "id": "seed_fc_cns_la_pka",
    "format": "FLASHCARD",
    "module": "CNS",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-cns-lec-5-local-anaesthetics",
    "lectureTitle": "LEC 5: Local Anaesthetics",
    "sourceTag": "Module Guide (CNS)",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Why Local Anaesthetics Fail in Inflamed Tissue",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "cardStyle": "flip",
    "frontPrompt": "Why do local anaesthetics (weak bases) work poorly in infected / abscessed tissue?",
    "backExplanation": "Inflamed tissue is acidic (low pH). More of the weak-base drug becomes protonated (ionised / charged) and cannot cross the lipid nerve membrane to block the intracellular gate of Na+ channels.",
    "hint": "Think Henderson–Hasselbalch & ionisation.",
    "pearl": "Higher lipid solubility = greater potency; lower pKa = faster onset."
  },
  {
    "id": "seed_ospe_cns_willis",
    "format": "OSPE",
    "module": "CNS",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-cns-lec-4-cerebral-circulation-circle-of-willis",
    "lectureTitle": "LEC 4: Cerebral Circulation & Circle of Willis",
    "sourceTag": "CNS OSPE Bank",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "OSPE Neuroanatomy — Circle of Willis & Berry Aneurysm",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "diagramType": "cns-willis",
    "mediaKind": "gross_diagram",
    "stationCaption": "Ventral Brain Base Schematic: Circle of Willis Arterial Anastomosis",
    "totalMarks": 10,
    "stationPrompt": "Examine the ventral cerebral arterial schematic (Pins A–E) and answer Q1–Q3.",
    "timeLimitSec": 180,
    "pins": [
      {
        "id": "A",
        "x": 50,
        "y": 22,
        "structure": "Anterior communicating artery (AComA)",
        "clinicalNote": "Most common site of saccular (berry) aneurysm (~30–35%); compression affects optic chiasm."
      },
      {
        "id": "B",
        "x": 42,
        "y": 42,
        "structure": "Internal carotid artery (ICA)",
        "clinicalNote": "Terminates by bifurcating into ACA and MCA."
      },
      {
        "id": "C",
        "x": 70,
        "y": 42,
        "structure": "Middle cerebral artery (MCA)",
        "clinicalNote": "Supplies lateral cerebral cortex (motor/sensory face & upper limb, Broca/Wernicke in dominant hemisphere)."
      },
      {
        "id": "D",
        "x": 35,
        "y": 67,
        "structure": "Posterior cerebral artery (PCA)",
        "clinicalNote": "Supplies occipital lobe visual cortex; occlusion causes contralateral homonymous hemianopia with macular sparing."
      },
      {
        "id": "E",
        "x": 50,
        "y": 76,
        "structure": "Basilar artery",
        "clinicalNote": "Formed by union of paired vertebral arteries at the pontomedullary junction."
      }
    ],
    "labRows": [],
    "subQuestions": [
      {
        "id": "seed_ospe_cns_willis-q1",
        "label": "Q1",
        "prompt": "Identify the pinned cerebral arteries A, C, D, and E.",
        "expectedAnswer": "A: Anterior communicating artery (AComA) | C: Middle cerebral artery (MCA) | D: Posterior cerebral artery (PCA) | E: Basilar artery.",
        "keywords": [
          "anterior communicating",
          "middle cerebral",
          "posterior cerebral",
          "basilar"
        ],
        "marks": 4
      },
      {
        "id": "seed_ospe_cns_willis-q2",
        "label": "Q2",
        "prompt": "Name the most common vascular pathology at Pin A and its immediate life-threatening complication upon rupture.",
        "expectedAnswer": "Saccular (berry) aneurysm at the anterior communicating artery junction; rupture causes acute subarachnoid haemorrhage (SAH).",
        "keywords": [
          "berry",
          "aneurysm",
          "subarachnoid"
        ],
        "marks": 3
      },
      {
        "id": "seed_ospe_cns_willis-q3",
        "label": "Q3",
        "prompt": "State 3 classic clinical or CSF features of this rupture (and the cranial nerve compressed by a posterior communicating artery aneurysm).",
        "expectedAnswer": "Sudden 'thunderclap' headache, meningism/photophobia, CSF xanthochromia; PComA aneurysm compresses CN III (oculomotor palsy with blown pupil).",
        "keywords": [
          "thunderclap",
          "xanthochromia",
          "oculomotor"
        ],
        "marks": 3
      }
    ],
    "stationAnswer": "Q1: A = Anterior communicating artery, C = Middle cerebral artery, D = Posterior cerebral artery, E = Basilar artery | Q2: Saccular (berry) aneurysm → Subarachnoid haemorrhage (SAH) | Q3: Thunderclap headache, meningism, CSF xanthochromia; PComA aneurysm compresses CN III (dilated pupil + ptosis)."
  }
];

export default CNS_SEEDS;
