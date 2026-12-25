import type { StudyCard } from '../../types/medchamp';

export const MSK_SEEDS: StudyCard[] = [
  {
    "id": "seed_sbaq_msk_radial",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-lec-4-brachial-plexus-upper-limb-nerves",
    "lectureTitle": "LEC 4: Brachial Plexus & Upper Limb Nerves",
    "sourceTag": "Core MSK",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Mid-Shaft Humeral Fracture Deficit",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old man fractures the mid-shaft of his right humerus in a motorbike crash. He cannot extend his wrist or fingers (\"wrist drop\") and has numbness over the first dorsal web space.",
    "question": "Which nerve is MOST likely injured?",
    "options": [
      {
        "letter": "A",
        "text": "Axillary nerve",
        "rationale": "Injured at the surgical neck of humerus → deltoid weakness & regimental badge numbness."
      },
      {
        "letter": "B",
        "text": "Radial nerve",
        "rationale": "Runs directly in the spiral (radial) groove of the mid-shaft humerus → wrist drop."
      },
      {
        "letter": "C",
        "text": "Median nerve",
        "rationale": "Supracondylar fracture → ape hand / loss of lateral 3.5 palmar sensation."
      },
      {
        "letter": "D",
        "text": "Ulnar nerve",
        "rationale": "Medial epicondyle injury → claw hand & medial 1.5 finger numbness."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "ARM mnemonic for humerus fractures: Axillary (surgical neck), Radial (mid-shaft), Median (supracondylar)."
  },
  {
    "id": "seed_mtf_msk_achei",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PHM",
    "semester": 1,
    "lectureId": "lec-msk-lec-3-anticholinesterase-drugs",
    "lectureTitle": "LEC 3: Anticholinesterase Drugs",
    "sourceTag": "MSK L3 PHM (Hamizah)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Reversible vs Irreversible Anticholinesterases",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding anticholinesterase drugs acting at the neuromuscular junction:",
    "statements": [
      {
        "id": "seed_mtf_msk_achei-a",
        "label": "A",
        "text": "Neostigmine, edrophonium, and physostigmine are reversible anticholinesterase agents.",
        "isTrue": true,
        "rationale": "They inhibit AChE transiently (hydrostatic/carbamate bonds), increasing synaptic ACh."
      },
      {
        "id": "seed_mtf_msk_achei-b",
        "label": "B",
        "text": "Organophosphates bind irreversibly to AChE via covalent bonds and undergo \"aging\".",
        "isTrue": true,
        "rationale": "Once aged, the phosphorylated enzyme resists reactivation by oximes like pralidoxime."
      },
      {
        "id": "seed_mtf_msk_achei-c",
        "label": "C",
        "text": "Edrophonium is used diagnostically in myasthenia gravis because it has an ultra-short duration.",
        "isTrue": true,
        "rationale": "Temporarily improves muscle strength (Tensilon test) without prolonged cholinergic side effects."
      },
      {
        "id": "seed_mtf_msk_achei-d",
        "label": "D",
        "text": "Neostigmine crosses the blood-brain barrier readily to treat central anticholinergic delirium.",
        "isTrue": false,
        "trapWord": "Neostigmine",
        "rationale": "Neostigmine is a quaternary amine (does NOT cross BBB); physostigmine (tertiary) crosses the BBB."
      },
      {
        "id": "seed_mtf_msk_achei-e",
        "label": "E",
        "text": "Atropine alone reactivates organophosphate-inhibited acetylcholinesterase enzyme.",
        "isTrue": false,
        "trapWord": "Atropine alone",
        "rationale": "Atropine blocks muscarinic symptoms (bronchorrhoea/bradycardia); pralidoxime regenerates AChE before aging."
      }
    ]
  },
  {
    "id": "seed_mtf_msk_gout",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PHM",
    "semester": 1,
    "lectureId": "lec-msk-lec-6-antigout-antirheumatic-drugs",
    "lectureTitle": "LEC 6: Antigout & Antirheumatic Drugs",
    "sourceTag": "MSK PHM (Dr. Nurul Alimah)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Acute & Chronic Antigout Pharmacology",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "stem": "Regarding drugs used in the management of gout:",
    "statements": [
      {
        "id": "seed_mtf_msk_gout-a",
        "label": "A",
        "text": "Colchicine binds tubulin to inhibit microtubule polymerization and neutrophil migration.",
        "isTrue": true,
        "rationale": "Dampens MSU-crystal inflammatory cascade during acute flares; main toxicity is severe diarrhoea."
      },
      {
        "id": "seed_mtf_msk_gout-b",
        "label": "B",
        "text": "Glucocorticoids reduce acute inflammation primarily by inhibiting phospholipase A2.",
        "isTrue": true,
        "rationale": "Blocks release of arachidonic acid, lowering both prostaglandins and leukotrienes."
      },
      {
        "id": "seed_mtf_msk_gout-c",
        "label": "C",
        "text": "Allopurinol inhibits xanthine oxidase to reduce uric acid production in chronic gout.",
        "isTrue": true,
        "rationale": "First-line urate-lowering therapy (also prevents tumour lysis syndrome)."
      },
      {
        "id": "seed_mtf_msk_gout-d",
        "label": "D",
        "text": "Allopurinol should be started immediately as monotherapy during an acute gout attack.",
        "isTrue": false,
        "trapWord": "immediately",
        "rationale": "Rapid urate shifts during an acute flare can worsen or prolong the attack; treat flare first."
      },
      {
        "id": "seed_mtf_msk_gout-e",
        "label": "E",
        "text": "Probenecid acts by inhibiting renal tubular reabsorption of uric acid (uricosuric).",
        "isTrue": true,
        "rationale": "Contraindicated in uric acid stones or renal failure; maintain high fluid intake."
      }
    ]
  },
  {
    "id": "seed_sbaq_msk_op_poisoning",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PHM",
    "semester": 1,
    "lectureId": "lec-msk-lec-3-anticholinesterase-drugs",
    "lectureTitle": "LEC 3: Anticholinesterase Drugs",
    "sourceTag": "MSK L3 PHM",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Organophosphate Pesticide Toxicity",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old plantation worker arrives agitated and diaphoretic after spraying pesticide. Examination reveals pinpoint pupils (miosis), profuse salivation, frothy bronchorrhoea, HR 44/min, and diffuse skeletal muscle fasciculations.",
    "question": "Which FIRST-LINE antidote combination directly addresses both the muscarinic crisis and enzyme inhibition?",
    "options": [
      {
        "letter": "A",
        "text": "IV Atropine + Pralidoxime",
        "rationale": "Atropine dries lethal secretions/bronchospasm (muscarinic blocker); pralidoxime regenerates AChE before aging."
      },
      {
        "letter": "B",
        "text": "IV Neostigmine + Physostigmine",
        "rationale": "These are anticholinesterases that will catastrophically worsen the cholinergic crisis."
      },
      {
        "letter": "C",
        "text": "IV Naloxone",
        "rationale": "Antidote for opioid overdose (miosis + respiratory depression, NOT bronchorrhoea/fasciculations)."
      },
      {
        "letter": "D",
        "text": "IV Flumazenil",
        "rationale": "Antidote for benzodiazepine overdose."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "Remember DUMBBELSS for cholinergic crisis: Diarrhoea, Urination, Miosis, Bronchospasm/Bronchorrhoea, Bradycardia, Emesis, Lacrimation, Salivation, Sweating."
  },
  {
    "id": "seed_sbaq_msk_bone_tumour",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-lec-5-neoplasms-of-bone-cartilage",
    "lectureTitle": "LEC 5: Neoplasms of Bone & Cartilage",
    "sourceTag": "MSK L5 PAT",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Distal Femur Metaphyseal Sunburst Mass",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "vignette": "A 16-year-old boy presents with worsening knee pain and swelling over 2 months. X-ray reveals a destructive lytic-blastic lesion in the distal femur metaphysis with periosteal elevation (Codman triangle) and a sunburst appearance.",
    "question": "What is the MOST likely diagnosis?",
    "options": [
      {
        "letter": "A",
        "text": "Osteosarcoma",
        "rationale": "Most common malignant primary bone tumour in adolescents; classic knee metaphysis, Codman triangle, and sunburst pattern."
      },
      {
        "letter": "B",
        "text": "Giant cell tumour",
        "rationale": "Benign locally aggressive \"soap-bubble\" lesion in the EPIPHYSIS of skeletally mature young adults (20–40 y)."
      },
      {
        "letter": "C",
        "text": "Ewing sarcoma",
        "rationale": "Typically diaphysis of long bones / pelvis with \"onion-skin\" periosteal reaction (t(11;22))."
      },
      {
        "letter": "D",
        "text": "Chondrosarcoma",
        "rationale": "Typically older adults (>40 y) affecting axial skeleton/pelvis with \"popcorn\" calcifications."
      }
    ],
    "correctLetter": "A",
    "clinicalPearl": "Location rules bone tumours: Epiphysis (Giant cell), Metaphysis (Osteosarcoma/Osteochondroma), Diaphysis (Ewing sarcoma)."
  },
  {
    "id": "seed_sbaq_msk_foot_drop",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-lower-limb-nerves-joints",
    "lectureTitle": "Lower Limb Nerves & Joints",
    "sourceTag": "MSK ANA",
    "highYieldCount": 3,
    "isSeed": true,
    "title": "Lateral Knee Injury — Foot Drop",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old footballer receives a direct blow to the lateral neck of his right fibula. He subsequently walks with a high-stepping gait, cannot dorsiflex or evert the foot, and has reduced sensation over the dorsum of the foot.",
    "question": "Which nerve is MOST likely injured?",
    "options": [
      {
        "letter": "A",
        "text": "Tibial nerve",
        "rationale": "Supplies posterior compartment → loss of plantarflexion and sensation over sole."
      },
      {
        "letter": "B",
        "text": "Common fibular (peroneal) nerve",
        "rationale": "Wraps superficially around the fibular neck; supplies anterior (dorsiflexion) & lateral (eversion) compartments."
      },
      {
        "letter": "C",
        "text": "Femoral nerve",
        "rationale": "Supplies quadriceps → loss of knee extension and patellar reflex."
      },
      {
        "letter": "D",
        "text": "Obturator nerve",
        "rationale": "Supplies medial thigh adductors."
      }
    ],
    "correctLetter": "B",
    "clinicalPearl": "PED mnemonic for Common Fibular (Peroneal) nerve: Peroneal Everts and Dorsiflexes — injury gives Foot Drop."
  },
  {
    "id": "seed_clash_msk_arthritis",
    "format": "CLASH",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-lec-6-arthritis",
    "lectureTitle": "LEC 6: Arthritis",
    "sourceTag": "MSK L6 PAT & MMP",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Arthritis Clash — OA vs RA vs Gout vs Septic",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "deckTitle": "Major Joint Diseases Comparison",
    "columns": [
      "Joint Pattern",
      "Hallmark Feature",
      "Key Investigation"
    ],
    "rows": [
      {
        "entity": "Osteoarthritis (OA)",
        "columns": {
          "Joint Pattern": "Asymmetric, weight-bearing (knee, hip, DIP)",
          "Hallmark Feature": "Short stiffness (<30 min), Heberden/Bouchard nodes",
          "Key Investigation": "X-ray: LOSS (narrow space, osteophytes, sclerosis, cysts)"
        },
        "confusableNote": "Mechanical wear-and-tear; worse at the END of the day."
      },
      {
        "entity": "Rheumatoid Arthritis (RA)",
        "columns": {
          "Joint Pattern": "Symmetric small joints (MCP, PIP; spares DIP)",
          "Hallmark Feature": "Morning stiffness >1 hr, pannus, ulnar deviation",
          "Key Investigation": "Anti-CCP (specific), RF, raised ESR/CRP"
        },
        "confusableNote": "Improves with activity; spares DIP joints!"
      },
      {
        "entity": "Gout",
        "columns": {
          "Joint Pattern": "Monoarticular acute (1st MTP podagra)",
          "Hallmark Feature": "Sudden excruciating red hot joint, tophi",
          "Key Investigation": "Synovial fluid: negatively birefringent NEEDLE MSU crystals"
        },
        "confusableNote": "Pseudo-gout has positively birefringent rhomboid CPPD crystals."
      },
      {
        "entity": "Septic Arthritis",
        "columns": {
          "Joint Pattern": "Acute single hot swollen joint (knee)",
          "Hallmark Feature": "Fever, unable to bear weight, extreme ROM pain",
          "Key Investigation": "Urgent aspirate: WBC >50,000, Gram stain (Staph. aureus)"
        },
        "confusableNote": "Orthopaedic emergency — drain & start IV antibiotics immediately."
      }
    ],
    "clues": [
      {
        "id": "seed_clash_msk_arthritis-c1",
        "prompt": "Symmetric MCP/PIP swelling with morning stiffness >1 hour that spares DIP joints.",
        "correctEntity": "Rheumatoid Arthritis (RA)",
        "explanation": "Autoimmune synovitis with invasive pannus."
      },
      {
        "id": "seed_clash_msk_arthritis-c2",
        "prompt": "Acute 1st MTP joint swelling with negatively birefringent needle-shaped crystals.",
        "correctEntity": "Gout",
        "explanation": "Monosodium urate (MSU) crystal deposition."
      },
      {
        "id": "seed_clash_msk_arthritis-c3",
        "prompt": "Asymmetric knee pain worse in the evening with subchondral sclerosis & osteophytes.",
        "correctEntity": "Osteoarthritis (OA)",
        "explanation": "Degenerative loss of articular cartilage."
      },
      {
        "id": "seed_clash_msk_arthritis-c4",
        "prompt": "Hot, exquisitely painful single knee with fever and synovial WBC >50,000/mm3.",
        "correctEntity": "Septic Arthritis",
        "explanation": "Most commonly Staphylococcus aureus; requires urgent washout."
      }
    ],
    "summaryTip": "Mechanical wear-and-tear; worse at the END of the day."
  },
  {
    "id": "seed_seq_msk_nmj",
    "format": "SEQ",
    "module": "MSK",
    "discipline": "PHY",
    "semester": 1,
    "lectureId": "lec-msk-nmj-excitation-contraction-coupling",
    "lectureTitle": "NMJ & Excitation-Contraction Coupling",
    "sourceTag": "MSK PHY Core",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "SEQ — NMJ Transmission & Muscle Contraction",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "kind": "SEQ",
    "totalMarks": 6,
    "prompt": "Outline the key steps linking an action potential at the motor nerve terminal to skeletal muscle cross-bridge cycling (6 marks).",
    "modelAnswer": "1. AP depolarizes presynaptic terminal → opens voltage-gated Ca2+ channels → Ca2+ influx. 2. Synaptic vesicles release acetylcholine (ACh) by exocytosis into cleft. 3. ACh binds nicotinic (nAChR) receptors on motor end-plate → Na+ influx → end-plate potential (EPP). 4. AP propagates down T-tubules → activates DHP receptor coupled mechanically to SR ryanodine receptor (RyR1) → Ca2+ released into sarcoplasm. 5. Ca2+ binds troponin C → shifts tropomyosin to expose actin binding sites. 6. Myosin heads bind actin (cross-bridge) → power stroke (ADP+Pi released) → fresh ATP required for detachment.",
    "rubric": [
      {
        "id": "seed_seq_msk_nmj-r1",
        "label": "Presynaptic Ca2+ influx triggers ACh vesicle exocytosis",
        "keywords": [
          "calcium",
          "ca2",
          "ach",
          "acetylcholine",
          "exocytosis"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_msk_nmj-r2",
        "label": "ACh binds nicotinic receptors → Na+ influx / end-plate potential (EPP)",
        "keywords": [
          "nicotinic",
          "end-plate",
          "epp"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_msk_nmj-r3",
        "label": "T-tubule AP triggers DHP/ryanodine SR Ca2+ release",
        "keywords": [
          "t-tubule",
          "dhp",
          "ryanodine",
          "sarcoplasmic"
        ],
        "marks": 2
      },
      {
        "id": "seed_seq_msk_nmj-r4",
        "label": "Ca2+ binds troponin C → shifts tropomyosin → exposes actin sites",
        "keywords": [
          "troponin",
          "tropomyosin",
          "actin"
        ],
        "marks": 1
      },
      {
        "id": "seed_seq_msk_nmj-r5",
        "label": "Myosin cross-bridge power stroke; ATP needed for detachment",
        "keywords": [
          "myosin",
          "cross-bridge",
          "atp"
        ],
        "marks": 1
      }
    ]
  },
  {
    "id": "seed_mtf_msk_rti_ph",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PH",
    "semester": 1,
    "lectureId": "lec-msk-lec-3-4-home-road-traffic-injury",
    "lectureTitle": "LEC 3–4: Home & Road Traffic Injury",
    "sourceTag": "MSK PH L3 & L4",
    "highYieldCount": 2,
    "isSeed": true,
    "title": "Road Traffic Injury Prevention (Haddon Matrix)",
    "verification": "Verified",
    "highYield": false,
    "due": true,
    "weak": false,
    "stem": "Regarding injury epidemiology and the Haddon Matrix in road traffic injuries (RTI):",
    "statements": [
      {
        "id": "seed_mtf_msk_rti_ph-a",
        "label": "A",
        "text": "The Haddon Matrix combines 3 time phases (pre-event, event, post-event) with host, agent/vehicle, and environment.",
        "isTrue": true,
        "rationale": "Standard public health framework for systematic injury prevention."
      },
      {
        "id": "seed_mtf_msk_rti_ph-b",
        "label": "B",
        "text": "Wearing seatbelts and motorcycle helmets is a pre-event measure aimed at preventing the crash from occurring.",
        "isTrue": false,
        "trapWord": "pre-event",
        "rationale": "Helmets and seatbelts are EVENT-phase (crash protection) interventions reducing injury severity."
      },
      {
        "id": "seed_mtf_msk_rti_ph-c",
        "label": "C",
        "text": "Prompt pre-hospital EMS care and trauma resuscitation belong to the post-event phase.",
        "isTrue": true,
        "rationale": "Post-event measures limit mortality and permanent disability after impact."
      },
      {
        "id": "seed_mtf_msk_rti_ph-d",
        "label": "D",
        "text": "Enforcing speed limits and prohibiting drunk driving are primary (pre-event) prevention strategies.",
        "isTrue": true,
        "rationale": "They prevent the collision event from happening altogether."
      },
      {
        "id": "seed_mtf_msk_rti_ph-e",
        "label": "E",
        "text": "Better street lighting and pedestrian overpasses target the host factor only.",
        "isTrue": false,
        "trapWord": "host factor",
        "rationale": "Road design and lighting modify the PHYSICAL ENVIRONMENT factor."
      }
    ]
  },
  {
    "id": "seed_fc_msk_op_antidote",
    "format": "FLASHCARD",
    "module": "MSK",
    "discipline": "PHM",
    "semester": 1,
    "lectureId": "lec-msk-lec-3-anticholinesterase-drugs",
    "lectureTitle": "LEC 3: Anticholinesterase Drugs",
    "sourceTag": "Lecture Notes (MSK)",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Organophosphate Poisoning Antidotes",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "cloze",
    "frontPrompt": "Organophosphate Poisoning Antidotes",
    "clozeTemplate": "In organophosphate poisoning, give {{Atropine}} to reverse muscarinic signs (DUMBELS/bronchorrhoea) and {{Pralidoxime}} early to regenerate AChE at nicotinic NMJ sites.",
    "backExplanation": "Atropine blocks excess ACh at muscarinic receptors only (does NOT fix muscle paralysis). Pralidoxime (2-PAM) must be given before enzyme \"aging\" occurs.",
    "hint": "Two different receptor classes!",
    "pearl": "Titrate atropine until bronchial secretions dry (not pupil size alone)."
  },
  {
    "id": "seed_fc_msk_foot_drop",
    "format": "FLASHCARD",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-lower-limb-nerve-lesions",
    "lectureTitle": "Lower Limb Nerve Lesions",
    "sourceTag": "High-Yield MSK",
    "highYieldCount": 4,
    "isSeed": true,
    "title": "Common Fibular Nerve Injury Presentation",
    "verification": "Verified",
    "highYield": true,
    "due": true,
    "weak": true,
    "cardStyle": "flip",
    "frontPrompt": "A patient fractures the neck of the fibula. What motor & sensory deficits follow?",
    "backExplanation": "Foot drop (loss of dorsiflexion & eversion → high-steppage gait) plus sensory loss over the anterolateral leg and dorsum of the foot (except medial border).",
    "hint": "Supplies anterior & lateral compartments of leg.",
    "pearl": "Superficial fibular = eversion; Deep fibular = dorsiflexion & 1st web space sensation."
  }
];

export default MSK_SEEDS;
