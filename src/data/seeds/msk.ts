import type { StudyCard } from '../../types/medchamp';

// Built-in MSK seed bank imported from 12 UiTM MBBS Google Docs (ANA L1–L12, BMM L1–L3, MMP L4–L8, PAT L1–L7).
// Total: 300 curated questions (60 MTF A–E, 180 SBAQ A–D evenly balanced, 60 SEQ/PBQ mark-by-mark rubrics).
const MSK_SEEDS: StudyCard[] = [
  {
    "id": "msk_ana_l1_3_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Clavicle, Scapula & Pectoral Girdle Muscles",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the bones and muscles of the pectoral girdle:",
    "statements": [
      {
        "id": "msk_ana_l1_3_mtf_1_a",
        "label": "A",
        "text": "The clavicle is the first bone to ossify (5 weeks intrauterine life), ossifies intramembranously, and lacks a medullary cavity.",
        "isTrue": true,
        "rationale": "Among its 7 special features, the clavicle is the first bone to ossify (5 weeks IUL), last to stop growth (25–31 years), only long bone ossifying intramembranously with 2 primary centres, lies horizontally, is subcutaneous throughout, and has no medullary cavity."
      },
      {
        "id": "msk_ana_l1_3_mtf_1_b",
        "label": "B",
        "text": "The most common site of clavicle fracture is the junction between the medial ⅔ and lateral ⅓ after falling on an outstretched hand.",
        "isTrue": true,
        "rationale": "Indirect force from a fall on an outstretched hand most commonly fractures the clavicle at the junction of the medial ⅔ and lateral ⅓."
      },
      {
        "id": "msk_ana_l1_3_mtf_1_c",
        "label": "C",
        "text": "The supraglenoid tubercle of the scapula gives attachment to the long head of triceps brachii.",
        "isTrue": false,
        "trapWord": "triceps brachii",
        "rationale": "The supraglenoid tubercle attaches the long head of BICEPS brachii; the infraglenoid tubercle attaches the long head of triceps brachii."
      },
      {
        "id": "msk_ana_l1_3_mtf_1_d",
        "label": "D",
        "text": "The rotator cuff (\"SItS\") muscles consist of supraspinatus, infraspinatus, teres major, and subscapularis.",
        "isTrue": false,
        "trapWord": "teres major",
        "rationale": "The rotator cuff (\"SItS\") includes teres MINOR (small \"t\"), NOT teres major."
      },
      {
        "id": "msk_ana_l1_3_mtf_1_e",
        "label": "E",
        "text": "Paralysis of serratus anterior due to long thoracic nerve injury causes winging of the scapula.",
        "isTrue": true,
        "rationale": "Serratus anterior (innervated by the long thoracic nerve) protracts and holds the scapula against the thoracic wall; paralysis causes winged scapula."
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Axilla Boundaries, Brachial Plexus & Axillary Vessels",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning the axilla and its neurovascular contents:",
    "statements": [
      {
        "id": "msk_ana_l1_3_mtf_2_a",
        "label": "A",
        "text": "The posterior wall of the axilla is formed by subscapularis, teres major, and latissimus dorsi.",
        "isTrue": true,
        "rationale": "The posterior axillary wall consists of subscapularis, teres major, and latissimus dorsi (with teres major and latissimus dorsi forming the posterior axillary fold)."
      },
      {
        "id": "msk_ana_l1_3_mtf_2_b",
        "label": "B",
        "text": "The medial, lateral, and posterior cords of the brachial plexus are named according to their relation to the second part of the axillary artery.",
        "isTrue": true,
        "rationale": "Only cords and branches of the brachial plexus lie in the axilla, and the three cords are named medial, lateral, and posterior relative to the 2nd part of the axillary artery."
      },
      {
        "id": "msk_ana_l1_3_mtf_2_c",
        "label": "C",
        "text": "The axillary artery begins at the outer border of the first rib and ends at the lower border of teres minor to become the brachial artery.",
        "isTrue": false,
        "trapWord": "teres minor",
        "rationale": "The axillary artery terminates at the lower border of TERES MAJOR (not teres minor) to continue as the brachial artery."
      },
      {
        "id": "msk_ana_l1_3_mtf_2_d",
        "label": "D",
        "text": "The second part of the axillary artery lies posterior to pectoralis minor and gives off the thoraco-acromial and lateral thoracic arteries.",
        "isTrue": true,
        "rationale": "Pectoralis minor divides the axillary artery into 3 parts: 1st part (1 branch: superior thoracic), 2nd part (2 branches: thoraco-acromial, lateral thoracic), and 3rd part (3 branches: subscapular, anterior and posterior circumflex humeral)."
      },
      {
        "id": "msk_ana_l1_3_mtf_2_e",
        "label": "E",
        "text": "The axillary vein is the direct continuation of the cephalic vein starting at the inferior border of teres major.",
        "isTrue": false,
        "trapWord": "cephalic vein",
        "rationale": "The axillary vein is the continuation of the BASILIC vein at the lower border of teres major; the cephalic vein pierces the clavipectoral fascia to drain into the axillary vein as a tributary."
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Humerus, Radius, Ulna & Intermuscular Spaces",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the osteology and muscles of the arm and forearm:",
    "statements": [
      {
        "id": "msk_ana_l1_3_mtf_3_a",
        "label": "A",
        "text": "The axillary nerve and posterior circumflex humeral artery pass through the quadrangular space and wind around the surgical neck of the humerus.",
        "isTrue": true,
        "rationale": "The quadrangular space (bounded by teres minor, teres major, long head of triceps, and surgical neck of humerus) transmits the axillary nerve and posterior circumflex humeral artery."
      },
      {
        "id": "msk_ana_l1_3_mtf_3_b",
        "label": "B",
        "text": "The radial nerve and profunda brachii artery traverse the lower triangular space (triangular interval) and run in the spiral groove of the humerus.",
        "isTrue": true,
        "rationale": "The lower triangular space transmits the radial nerve and profunda brachii artery (largest branch of the brachial artery) into the spiral/radial groove."
      },
      {
        "id": "msk_ana_l1_3_mtf_3_c",
        "label": "C",
        "text": "The biceps brachii attaches directly to the humeral shaft and inserts into the ulnar tuberosity.",
        "isTrue": false,
        "trapWord": "humeral shaft\", \"ulnar tuberosity",
        "rationale": "Biceps brachii does NOT attach to the humerus (long head: supraglenoid tubercle; short head: coracoid process) and inserts into the RADIAL tuberosity; brachialis inserts into the ulnar tuberosity."
      },
      {
        "id": "msk_ana_l1_3_mtf_3_d",
        "label": "D",
        "text": "The head of the ulna is located distally at the wrist, whereas the head of the radius is located proximally at the elbow.",
        "isTrue": true,
        "rationale": "The radius has its head proximally (articulating with capitulum and radial notch of ulna), while the ulna has its head distally (inferior radio-ulnar joint)."
      },
      {
        "id": "msk_ana_l1_3_mtf_3_e",
        "label": "E",
        "text": "The coracobrachialis muscle arises from the tip of the coracoid process and is pierced by the musculocutaneous nerve.",
        "isTrue": true,
        "rationale": "Coracobrachialis originates at the coracoid process, inserts on the medial humeral shaft, and is pierced by the musculocutaneous nerve."
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Forearm Muscles, Cubital Fossa & Arteries",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the forearm compartments, cubital fossa, and upper limb arteries:",
    "statements": [
      {
        "id": "msk_ana_l1_3_mtf_4_a",
        "label": "A",
        "text": "All superficial anterior forearm muscles arise from the medial epicondyle (common flexor origin) and are innervated by the median nerve except flexor carpi ulnaris.",
        "isTrue": true,
        "rationale": "Pronator teres, FCR, palmaris longus, and FCU arise from the common flexor origin (medial epicondyle); all are supplied by the median nerve except FCU (ulnar nerve)."
      },
      {
        "id": "msk_ana_l1_3_mtf_4_b",
        "label": "B",
        "text": "Flexor digitorum profundus has dual innervation from the ulnar nerve (medial part) and median nerve (lateral part).",
        "isTrue": true,
        "rationale": "FDP inserts into the bases of the 2nd–5th distal phalanges and receives ulnar nerve supply medially and median nerve supply laterally."
      },
      {
        "id": "msk_ana_l1_3_mtf_4_c",
        "label": "C",
        "text": "The cubital fossa is bounded medially by brachioradialis and laterally by pronator teres.",
        "isTrue": false,
        "trapWord": "medially by brachioradialis and laterally by pronator teres",
        "rationale": "The cubital fossa is bounded MEDIALLY by pronator teres and LATERALLY by brachioradialis (superiorly by the epicondylar line)."
      },
      {
        "id": "msk_ana_l1_3_mtf_4_d",
        "label": "D",
        "text": "From medial to lateral, the contents of the cubital fossa are the median nerve, brachial artery, biceps tendon, and radial nerve.",
        "isTrue": true,
        "rationale": "Mnemonic \"My Bottom Turn Red\" (medial → lateral): Median nerve, Brachial artery (dividing into radial/ulnar), Tendon of biceps brachii, Radial nerve."
      },
      {
        "id": "msk_ana_l1_3_mtf_4_e",
        "label": "E",
        "text": "The ulnar artery terminates primarily as the superficial palmar arch, whereas the radial artery terminates primarily as the deep palmar arch.",
        "isTrue": true,
        "rationale": "Both radial and ulnar arteries begin at the neck of the radius; the ulnar artery forms the bulk of the superficial palmar arch and the radial artery forms the bulk of the deep palmar arch."
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Carpal Bones, Intrinsic Hand Muscles, Carpal Tunnel & Snuff Box",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the anatomy of the hand and wrist:",
    "statements": [
      {
        "id": "msk_ana_l1_3_mtf_5_a",
        "label": "A",
        "text": "The pisiform is a sesamoid bone within the tendon of flexor carpi ulnaris that gives attachment to the flexor retinaculum.",
        "isTrue": true,
        "rationale": "Pisiform articulates posteriorly with the triquetrum, sits inside the FCU tendon, and anchors the medial side of the flexor retinaculum (with the hamate)."
      },
      {
        "id": "msk_ana_l1_3_mtf_5_b",
        "label": "B",
        "text": "All 20 intrinsic muscles of the hand are supplied by the ulnar nerve except three thenar muscles (APB, FPB, OP) and the 1st and 2nd lumbricals.",
        "isTrue": true,
        "rationale": "Of the 20 intrinsic hand muscles, 15 are innervated by the ulnar nerve and 5 by the median nerve (abductor pollicis brevis, flexor pollicis brevis, opponens pollicis, and 1st & 2nd lumbricals)."
      },
      {
        "id": "msk_ana_l1_3_mtf_5_c",
        "label": "C",
        "text": "Palmar interossei abduct the fingers away from the 3rd finger (DAB), whereas dorsal interossei adduct the fingers toward the 3rd finger (PAD).",
        "isTrue": false,
        "trapWord": "Palmar... abduct\", \"dorsal... adduct",
        "rationale": "PALMAR interossei ADduct (PAD) and DORSAL interossei ABduct (DAB)—all supplied by the ulnar nerve."
      },
      {
        "id": "msk_ana_l1_3_mtf_5_d",
        "label": "D",
        "text": "The flexor carpi radialis tendon passes directly through the carpal tunnel alongside the median nerve and FDS/FDP/FPL tendons.",
        "isTrue": false,
        "trapWord": "passes directly through the carpal tunnel",
        "rationale": "The flexor carpi radialis tendon does NOT pass through the carpal tunnel; it runs in its own separate compartment between the two laminae of the flexor retinaculum on the trapezium."
      },
      {
        "id": "msk_ana_l1_3_mtf_5_e",
        "label": "E",
        "text": "The floor of the anatomical snuff box is formed by the styloid process of the radius, scaphoid, and trapezium, and contains the radial artery.",
        "isTrue": true,
        "rationale": "The snuff box floor comprises the radial styloid, scaphoid, and trapezium; its main vascular content is the radial artery (vulnerable in scaphoid fractures)."
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Clavicle Fracture Site",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old university footballer falls directly onto his outstretched right hand during a match in Shah Alam. He arrives at the emergency department supporting his right arm, with focal tenderness and a palpable step deformity over the collarbone. Radiographs confirm an indirect fracture of the clavicle.",
    "question": "The MOST common site for this fracture is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Junction of medial ⅔ and lateral ⅓",
        "rationale": "The clavicle is the most commonly fractured bone in the body, and indirect forces from a fall on an outstretched hand most frequently fracture it at the junction between its medial ⅔ (convex forward) and lateral ⅓ (concave forward)."
      },
      {
        "letter": "B",
        "text": "Sternal end of clavicle",
        "rationale": "The sternal end is enlarged and strongly stabilised by the sternoclavicular, interclavicular, and costoclavicular ligaments, making fracture uncommon there."
      },
      {
        "letter": "C",
        "text": "Acromial end of clavicle",
        "rationale": "Lateral/acromial fractures occur less often than midshaft junction fractures because the coracoclavicular ligament strongly anchors the lateral end."
      },
      {
        "letter": "D",
        "text": "Conoid tubercle inferiorly",
        "rationale": "The conoid tubercle is an inferior ligamentous attachment site for the coracoclavicular ligament, not the classic weakest fracture site."
      }
    ],
    "clinicalPearl": "Fall on an outstretched hand → clavicle fractures most commonly at the junction of the medial ⅔ and lateral ⅓."
  },
  {
    "id": "msk_ana_l1_3_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Winged Scapula & Long Thoracic Nerve",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 47-year-old woman undergoes axillary lymph node clearance for right-sided breast carcinoma. Two weeks postoperatively, she notices difficulty raising her arm overhead and marked posterior protrusion (\"winging\") of the medial border of her right scapula whenever she pushes her hands against a wall.",
    "question": "The MOST likely nerve injured during surgery is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Thoracodorsal nerve",
        "rationale": "Thoracodorsal nerve innervates latissimus dorsi (adduction, extension, medial rotation of humerus), not serratus anterior."
      },
      {
        "letter": "B",
        "text": "Long thoracic nerve",
        "rationale": "The long thoracic nerve descends along the medial wall of the axilla to supply serratus anterior (which protracts and holds the medial scapular border against the thoracic wall); injury causes winged scapula."
      },
      {
        "letter": "C",
        "text": "Dorsal scapular nerve",
        "rationale": "Dorsal scapular nerve innervates levator scapulae and rhomboid major/minor."
      },
      {
        "letter": "D",
        "text": "Spinal accessory nerve",
        "rationale": "Spinal accessory nerve (CN XI) injury paralyses trapezius, causing a dropped shoulder rather than classic serratus anterior winging."
      }
    ],
    "clinicalPearl": "Winged scapula = Serratus anterior paralysis = Long thoracic nerve injury (vulnerable on the medial wall of the axilla)."
  },
  {
    "id": "msk_ana_l1_3_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Dropped Shoulder & Spinal Accessory Nerve",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old man undergoes an excisional lymph node biopsy in the posterior triangle of his right neck. Following the procedure, his right shoulder visibly droops lower than the left (\"dropped shoulder\") and he has marked weakness when attempting to elevate or retract his right scapula.",
    "question": "The MOST likely nerve injured is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Lower subscapular nerve",
        "rationale": "Lower subscapular nerve supplies subscapularis (with upper subscapular) and teres major."
      },
      {
        "letter": "B",
        "text": "Long thoracic nerve",
        "rationale": "Long thoracic nerve injury paralyses serratus anterior, producing a winged scapula."
      },
      {
        "letter": "C",
        "text": "Spinal accessory nerve",
        "rationale": "The spinal accessory nerve (CN XI) supplies the trapezius muscle (upper fibres elevate, middle fibres retract, lower fibres depress the scapula); paralysis causes a dropped shoulder."
      },
      {
        "letter": "D",
        "text": "Suprascapular nerve",
        "rationale": "Suprascapular nerve supplies supraspinatus (initiates abduction) and infraspinatus (lateral rotation)."
      }
    ],
    "clinicalPearl": "Dropped shoulder = Trapezius paralysis = Spinal accessory nerve (CN XI) injury."
  },
  {
    "id": "msk_ana_l1_3_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Intertubercular Groove Muscle Attachments",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During upper limb anatomy dissection, a Year 2 MBBS student traces the three muscles inserting into the intertubercular (bicipital) groove of the proximal humerus. Having identified pectoralis major on the lateral lip and teres major on the medial lip, she isolates the broad back muscle tendon inserting directly into the floor of the groove.",
    "question": "The MOST likely muscle inserting into the floor of the intertubercular groove is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Subscapularis",
        "rationale": "Subscapularis inserts into the lesser tubercle of the humerus."
      },
      {
        "letter": "B",
        "text": "Supraspinatus",
        "rationale": "Supraspinatus inserts into the superior facet of the greater tubercle of the humerus."
      },
      {
        "letter": "C",
        "text": "Coracobrachialis",
        "rationale": "Coracobrachialis inserts into the anterior/medial shaft of the humerus, below the groove."
      },
      {
        "letter": "D",
        "text": "Latissimus dorsi",
        "rationale": "Using the mnemonic \"A Lady Between Two Majors\", Latissimus dorsi (\"Lady\") inserts into the floor of the intertubercular groove between Pectoralis major (lateral lip) and Teres major (medial lip)."
      }
    ],
    "clinicalPearl": "Intertubercular groove (\"Lady Between Two Majors\"): Lateral lip = Pectoralis major, Floor = Latissimus dorsi, Medial lip = Teres major."
  },
  {
    "id": "msk_ana_l1_3_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L1 – Axillary Artery Divisions & Branches",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During reconstructive axillary surgery, the surgeon identifies pectoralis minor as the key surgical landmark dividing the axillary artery into three parts. Distal to the lateral border of pectoralis minor (third part), the surgeon protects a large branch that travels posteriorly through the quadrangular space to encircle the surgical neck of the humerus.",
    "question": "The MOST likely arterial branch identified is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Posterior circumflex humeral artery",
        "rationale": "The 3rd part of the axillary artery (below/lateral to pectoralis minor) gives 3 branches: subscapular, anterior circumflex humeral, and posterior circumflex humeral arteries (the latter traversing the quadrangular space around the surgical neck)."
      },
      {
        "letter": "B",
        "text": "Thoraco-acromial artery",
        "rationale": "The thoraco-acromial artery arises from the 2nd part of the axillary artery (posterior to pectoralis minor)."
      },
      {
        "letter": "C",
        "text": "Lateral thoracic artery",
        "rationale": "The lateral thoracic artery arises from the 2nd part of the axillary artery (posterior to pectoralis minor)."
      },
      {
        "letter": "D",
        "text": "Superior thoracic artery",
        "rationale": "The superior thoracic artery is the sole branch of the 1st part of the axillary artery (above pectoralis minor)."
      }
    ],
    "clinicalPearl": "Axillary artery branches (\"Screw The Lawyer Save A Patient\"): 1st part = 1 (Superior thoracic); 2nd part = 2 (Thoraco-acromial, Lateral thoracic); 3rd part = 3 (Subscapular, Ant & Post circumflex humeral)."
  },
  {
    "id": "msk_ana_l1_3_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Surgical Neck of Humerus Fracture",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 66-year-old woman slips on a wet floor and lands heavily on her left shoulder. Radiographs demonstrate a displaced fracture of the surgical neck of the humerus, and clinical testing reveals weakness of arm abduction (deltoid) and lateral rotation (teres minor).",
    "question": "The MOST likely nerve injured at this fracture site is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Musculocutaneous nerve",
        "rationale": "The musculocutaneous nerve pierces coracobrachialis anteriorly and is not directly wrapped around the surgical neck."
      },
      {
        "letter": "B",
        "text": "Axillary nerve",
        "rationale": "The axillary nerve curves directly around the surgical neck of the humerus (accompanied by the posterior circumflex humeral artery) to supply deltoid and teres minor."
      },
      {
        "letter": "C",
        "text": "Radial nerve",
        "rationale": "The radial nerve runs in the spiral (radial) groove of the humeral midshaft, accompanied by the profunda brachii artery."
      },
      {
        "letter": "D",
        "text": "Ulnar nerve",
        "rationale": "The ulnar nerve passes posteriorly behind the medial epicondyle of the distal humerus."
      }
    ],
    "clinicalPearl": "Three classic humeral fracture-nerve pairs: Surgical neck → Axillary nerve; Midshaft spiral groove → Radial nerve; Medial epicondyle → Ulnar nerve."
  },
  {
    "id": "msk_ana_l1_3_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Midshaft Humerus Fracture & Wrist Drop",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 25-year-old motorcyclist sustains a displaced midshaft fracture of his right humerus across the spiral (radial) groove in a road traffic accident. On examination in Hospital Al-Sultan Abdullah, he exhibits a classic \"wrist drop\" with inability to extend his wrist and fingers, accompanied by significant deep arterial bleeding in the posterior arm.",
    "question": "The MOST likely neurovascular structures injured together in the spiral groove are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Axillary nerve and circumflex humeral artery",
        "rationale": "The axillary nerve and circumflex humeral arteries are located proximally around the surgical neck of the humerus, not the midshaft spiral groove."
      },
      {
        "letter": "B",
        "text": "Ulnar nerve and superior ulnar collateral artery",
        "rationale": "The ulnar nerve and superior ulnar collateral vessels pass behind the medial epicondyle at the elbow."
      },
      {
        "letter": "C",
        "text": "Radial nerve and profunda brachii artery",
        "rationale": "The radial nerve and profunda brachii artery run together through the lower triangular space into the spiral (radial) groove of the humerus; radial nerve injury paralyses the posterior forearm extensors, producing wrist drop."
      },
      {
        "letter": "D",
        "text": "Median nerve and brachial artery",
        "rationale": "The median nerve and brachial artery descend anteriorly/medially in the arm rather than in the posterior spiral groove."
      }
    ],
    "clinicalPearl": "Midshaft humeral fracture in the spiral groove damages the radial nerve (causing wrist drop) and the accompanying profunda brachii artery."
  },
  {
    "id": "msk_ana_l1_3_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Medial Epicondyle & Ulnar Nerve",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 14-year-old boy falls onto his elbow and fractures the medial epicondyle of the humerus. He subsequently reports tingling and numbness over his little finger and the medial half of his ring finger, along with weakness when trying to spread or bring his fingers together.",
    "question": "The MOST likely nerve injured posterior to the medial epicondyle is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Radial nerve",
        "rationale": "The radial nerve passes laterally in front of the lateral epicondyle after leaving the spiral groove."
      },
      {
        "letter": "B",
        "text": "Musculocutaneous nerve",
        "rationale": "The musculocutaneous nerve terminates as the lateral cutaneous nerve of the forearm and does not supply intrinsic hand muscles or pass behind the medial epicondyle."
      },
      {
        "letter": "C",
        "text": "Median nerve",
        "rationale": "The median nerve lies anteriorly in the medial cubital fossa and supplies the lateral 3½ fingers, not posterior to the medial epicondyle."
      },
      {
        "letter": "D",
        "text": "Ulnar nerve",
        "rationale": "The ulnar nerve passes directly behind the medial epicondyle (accompanied by superior ulnar collateral vessels) and supplies 15 intrinsic hand muscles (including all interossei) and sensation to the medial 1½ fingers."
      }
    ],
    "clinicalPearl": "The ulnar nerve travels directly behind the medial epicondyle—injury impairs interossei (finger abduction/adduction) and sensation to the medial 1½ digits."
  },
  {
    "id": "msk_ana_l1_3_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Cubital Fossa Venepuncture & Roof",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student prepares to draw a routine venous blood sample from the anterior elbow of a patient in the ward. She selects the prominent superficial vein running obliquely across the roof of the cubital fossa that connects the cephalic and basilic veins, lying superficial to the bicipital aponeurosis which protects the deeper brachial artery and median nerve.",
    "question": "The MOST likely vein chosen for venepuncture is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Median cubital vein",
        "rationale": "The median cubital vein lies in the roof of the cubital fossa connecting the cephalic (lateral) and basilic (medial) veins; it is the preferred site for venepuncture, separated from the deeper brachial artery by the bicipital aponeurosis."
      },
      {
        "letter": "B",
        "text": "Axillary vein",
        "rationale": "The axillary vein lies proximally in the axilla from the lower border of teres major to the 1st rib."
      },
      {
        "letter": "C",
        "text": "Brachial venae comitantes",
        "rationale": "Brachial venae comitantes are deep paired veins accompanying the brachial artery within the cubital fossa, not superficial venepuncture veins."
      },
      {
        "letter": "D",
        "text": "Profunda brachii vein",
        "rationale": "Profunda brachii vessels lie deep in the posterior compartment/spiral groove of the arm."
      }
    ],
    "clinicalPearl": "The median cubital vein in the roof of the cubital fossa links the cephalic and basilic veins and is cushioned from the brachial artery by the bicipital aponeurosis."
  },
  {
    "id": "msk_ana_l1_3_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L2 – Allen's Test & Palmar Collateral Circulation",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Before performing an arterial blood gas (ABG) puncture of the radial artery at the wrist (palpated between brachioradialis laterally and flexor carpi radialis medially), a house officer asks the patient to clench his fist while occluding both radial and ulnar arteries until the palm blanches. She then releases pressure on the ulnar artery while keeping the radial artery occluded to confirm prompt palmar flushing.",
    "question": "The MOST accurate name for this clinical test is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Phalen's test",
        "rationale": "Phalen's test is a wrist-flexion provocative manoeuvre for carpal tunnel syndrome, not palmar arterial patency."
      },
      {
        "letter": "B",
        "text": "Allen's test",
        "rationale": "Allen's test assesses collateral arterial blood flow to the hand (via the palmar arches) by occluding both radial and ulnar arteries and releasing the ulnar artery to verify patency before radial arterial puncture (ABG)."
      },
      {
        "letter": "C",
        "text": "Tinel's sign",
        "rationale": "Tinel's sign elicits tingling by tapping over a compressed nerve (e.g., median nerve at the carpal tunnel), not collateral blood flow."
      },
      {
        "letter": "D",
        "text": "Babinski sign",
        "rationale": "Babinski sign assesses upper motor neuron pyramidal tract integrity at the sole of the foot."
      }
    ],
    "clinicalPearl": "Always perform Allen's test before radial artery ABG puncture to verify intact ulnar collateral flow via the palmar arches."
  },
  {
    "id": "msk_ana_l1_3_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Lumbricals: Action & Innervation",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "While writing notes during a ward round, a student holds her pen with her metacarpophalangeal (MCP) joints flexed and her proximal and distal interphalangeal (IP) joints simultaneously extended (\"handwriting position\"). These small intrinsic muscles arise directly from the tendons of flexor digitorum profundus and insert into the lateral slips of the extensor expansions.",
    "question": "The MOST likely intrinsic muscles producing this combined movement are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Hypothenar muscles",
        "rationale": "Hypothenar muscles (ADM, FDM, ODM) move the little finger only."
      },
      {
        "letter": "B",
        "text": "Thenar muscles",
        "rationale": "Thenar muscles (APB, FPB, OP, adductor pollicis) act on the thumb only."
      },
      {
        "letter": "C",
        "text": "Lumbricals",
        "rationale": "The 4 lumbricals arise from the FDP tendons and insert into the extensor expansion to flex the MCP joints and extend the IP joints (\"handwriting position\"); the 1st & 2nd are supplied by the median nerve and 3rd & 4th by the ulnar nerve."
      },
      {
        "letter": "D",
        "text": "Palmar interossei",
        "rationale": "Palmar interossei adduct the fingers toward the 3rd finger (PAD), rather than being the primary origin from FDP tendons driving the classic lumbrical handwriting action."
      }
    ],
    "clinicalPearl": "Lumbricals arise from FDP tendons and flex MCP + extend IP joints (\"handwriting position\"): lateral 2 = Median nerve, medial 2 = Ulnar nerve."
  },
  {
    "id": "msk_ana_l1_3_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Carpal Tunnel Syndrome & Spared Palmar Cutaneous Branch",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old typist presents with gradual-onset nocturnal pain, pins-and-needles over the palmar surface of her thumb, index, middle, and lateral half of her ring fingers, and weak grip strength due to carpal tunnel syndrome. On sensory testing, however, skin sensation over the central palm remains completely normal.",
    "question": "The MOST likely anatomical explanation for preserved central palmar sensation is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Median nerve carries only motor fibres",
        "rationale": "The main median nerve in the carpal tunnel carries both motor fibres (to 5 intrinsic muscles) and digital sensory fibres (to the lateral 3½ digits)."
      },
      {
        "letter": "B",
        "text": "Ulnar nerve supplies the entire palm",
        "rationale": "The ulnar nerve supplies sensation only to the medial 1/3 of the palm and medial 1½ fingers, whereas the median nerve supplies the lateral 2/3 of the palm."
      },
      {
        "letter": "C",
        "text": "Radial nerve supplies the central palm",
        "rationale": "The radial nerve supplies the lateral 2/3 of the DORSUM of the hand (plus a tiny thenar skin area), not the central palm."
      },
      {
        "letter": "D",
        "text": "Palmar cutaneous branch passes superficially",
        "rationale": "The palmar cutaneous branch of the median nerve arises in the forearm and passes SUPERFICIAL to the flexor retinaculum (outside the carpal tunnel), sparing central palmar sensation when the main median nerve is compressed inside the tunnel."
      }
    ],
    "clinicalPearl": "In carpal tunnel syndrome, central palm sensation is spared because the palmar cutaneous branch of the median nerve travels superficial to the flexor retinaculum."
  },
  {
    "id": "msk_ana_l1_3_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Hook of Hamate & Ulnar Canal",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old cyclist falls directly onto the medial heel of his outstretched palm and sustains a fracture of the hook of the hamate. This bony projection forms the radial border of the ulnar canal (roofed by the palmar carpal ligament, floored by the flexor retinaculum, and bordered ulnarly by the pisiform).",
    "question": "The MOST likely nerve closely related to the hook of the hamate and at risk of injury is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Ulnar nerve",
        "rationale": "The ulnar nerve (and ulnar artery) enter the hand superficial to the flexor retinaculum through the ulnar canal between the pisiform and the hook of the hamate, making the ulnar nerve vulnerable in hook-of-hamate fractures."
      },
      {
        "letter": "B",
        "text": "Median nerve",
        "rationale": "The median nerve passes deep to the flexor retinaculum inside the carpal tunnel, not beside the hook of the hamate in the ulnar canal."
      },
      {
        "letter": "C",
        "text": "Superficial radial nerve",
        "rationale": "The superficial branch of the radial nerve passes dorsolaterally near the anatomical snuff box."
      },
      {
        "letter": "D",
        "text": "Anterior interosseous nerve",
        "rationale": "The anterior interosseous nerve is a deep branch of the median nerve supplying pronator quadratus in the forearm."
      }
    ],
    "clinicalPearl": "The ulnar nerve runs superficial to the flexor retinaculum right beside the pisiform and hook of the hamate."
  },
  {
    "id": "msk_ana_l1_3_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Superficial vs. Deep Palmar Arch",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During surgical exploration of the palm, a hand surgeon reflects the triangular palmar aponeurosis to expose the superficial palmar arterial arch immediately deep to it. This arch supplies the proper palmar digital artery to the 5th digit and common palmar digital arteries to digits 2, 3, and 4.",
    "question": "The MOST accurate arterial formation of the superficial palmar arch is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Brachial artery and common interosseous artery",
        "rationale": "The brachial artery bifurcates at the neck of the radius; the common interosseous artery arises from the ulnar artery in the forearm, not the superficial palmar arch."
      },
      {
        "letter": "B",
        "text": "Ulnar artery and superficial radial branch",
        "rationale": "The superficial palmar arch lies deep to the palmar aponeurosis and is formed mainly by the superficial division of the ulnar artery completed laterally by the superficial palmar branch of the radial artery (SBRA)."
      },
      {
        "letter": "C",
        "text": "Profunda brachii and radial recurrent artery",
        "rationale": "Profunda brachii and radial recurrent arteries supply the arm and elbow anastomosis, not the palmar arches."
      },
      {
        "letter": "D",
        "text": "Radial artery and deep ulnar branch",
        "rationale": "The radial artery + deep palmar branch of the ulnar artery (DBUA) form the DEEP palmar arch (lying in front of the metacarpal bones)."
      }
    ],
    "clinicalPearl": "Superficial palmar arch = Ulnar artery + Superficial branch of Radial artery; Deep palmar arch = Radial artery + Deep branch of Ulnar artery."
  },
  {
    "id": "msk_ana_l1_3_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "L3 – Anatomical Snuff Box & Scaphoid Fracture",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old skateboarder falls onto an outstretched hand and presents with pain and localised swelling in the posterolateral depression at the base of his extended thumb (anatomical snuff box). Tenderness is elicited over the bony floor of the snuff box, and the emergency physician worries about vascular compromise of the main artery crossing its floor.",
    "question": "The MOST likely fractured bone and artery at risk in the anatomical snuff box are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Hamate and ulnar artery",
        "rationale": "The hook of the hamate and ulnar artery are located on the medial palmar wrist."
      },
      {
        "letter": "B",
        "text": "Pisiform and ulnar artery",
        "rationale": "Pisiform and ulnar artery lie on the medial (ulnar) anterior wrist, opposite the posterolateral snuff box."
      },
      {
        "letter": "C",
        "text": "Scaphoid and radial artery",
        "rationale": "The floor of the anatomical snuff box is formed by the styloid process of the radius, scaphoid, and trapezium, and its key vascular content is the radial artery; scaphoid fracture causes snuff box pain/swelling and risks affecting the radial artery."
      },
      {
        "letter": "D",
        "text": "Lunate and median nerve",
        "rationale": "The lunate lies centrally in the proximal carpal row and its dislocation compresses the median nerve in the carpal tunnel, not the snuff box."
      }
    ],
    "clinicalPearl": "Anatomical snuff box tenderness after a fall on an outstretched hand = suspect Scaphoid fracture, with the Radial artery crossing directly over its floor."
  },
  {
    "id": "msk_ana_l1_3_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "(L1 – Clavicle Special Features & Rotator Cuff Muscles)",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List FOUR (4) of the seven special anatomical characteristics of the clavicle. (2 M)\n(b) Name the FOUR (4) rotator cuff (\"SItS\") muscles, stating the exact humeral insertion and nerve supply of each muscle. (4 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Four special characteristics of the clavicle (0.5 M each; any 4 of 7; max 2 M):\nFirst bone to ossify (at 5 weeks intrauterine life) (0.5 M).\nLast bone to stop growth (25–31 years old) (0.5 M).\nOnly long bone that ossifies by intramembranous ossification (0.5 M).\nOnly long bone that lies horizontally (0.5 M).\nHas no medullary cavity (0.5 M).\nSubcutaneous throughout its entire extent (0.5 M).\nOnly long bone that ossifies with 2 primary ossification centres (0.5 M).\n(b) Four rotator cuff muscles — name, insertion & nerve supply (1 M per muscle: 0.5 M name + insertion, 0.5 M nerve supply; max 4 M):\nSupraspinatus: Inserts into superior facet of greater tubercle of humerus (0.5 M); supplied by suprascapular nerve (0.5 M).\nInfraspinatus: Inserts into middle facet of greater tubercle of humerus (0.5 M); supplied by suprascapular nerve (0.5 M).\nTeres minor: Inserts into inferior facet of greater tubercle of humerus (0.5 M); supplied by axillary nerve (0.5 M).\nSubscapularis: Inserts into lesser tubercle of humerus (0.5 M); supplied by upper and lower subscapular nerves (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l1_3_seq_1_r1",
        "label": "First bone to ossify (at 5 weeks intrauterine life)",
        "marks": 0.5,
        "keywords": [
          "first",
          "bone",
          "ossify"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r2",
        "label": "Last bone to stop growth (25–31 years old)",
        "marks": 0.5,
        "keywords": [
          "last",
          "bone",
          "stop",
          "growth"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r3",
        "label": "Only long bone that ossifies by intramembranous ossification",
        "marks": 0.5,
        "keywords": [
          "long",
          "bone",
          "ossifies",
          "intramembranous",
          "ossification"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r4",
        "label": "Only long bone that lies horizontally",
        "marks": 0.5,
        "keywords": [
          "long",
          "bone",
          "lies",
          "horizontally"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r5",
        "label": "Has no medullary cavity",
        "marks": 0.5,
        "keywords": [
          "medullary",
          "cavity"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r6",
        "label": "Subcutaneous throughout its entire extent",
        "marks": 0.5,
        "keywords": [
          "subcutaneous",
          "throughout",
          "entire",
          "extent"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r7",
        "label": "Only long bone that ossifies with 2 primary ossification centres",
        "marks": 0.5,
        "keywords": [
          "long",
          "bone",
          "ossifies",
          "primary",
          "ossification",
          "centres"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r8",
        "label": "Supraspinatus: Inserts into superior facet of greater tubercle of humerus ; supplied by suprascapular nerve",
        "marks": 0.5,
        "keywords": [
          "supraspinatus",
          "inserts",
          "superior",
          "facet",
          "greater",
          "tubercle"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r9",
        "label": "Infraspinatus: Inserts into middle facet of greater tubercle of humerus ; supplied by suprascapular nerve",
        "marks": 0.5,
        "keywords": [
          "infraspinatus",
          "inserts",
          "middle",
          "facet",
          "greater",
          "tubercle"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r10",
        "label": "Teres minor: Inserts into inferior facet of greater tubercle of humerus ; supplied by axillary nerve",
        "marks": 0.5,
        "keywords": [
          "teres",
          "minor",
          "inserts",
          "inferior",
          "facet",
          "greater"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_1_r11",
        "label": "Subscapularis: Inserts into lesser tubercle of humerus ; supplied by upper and lower subscapular nerves",
        "marks": 0.5,
        "keywords": [
          "subscapularis",
          "inserts",
          "lesser",
          "tubercle",
          "humerus",
          "supplied"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "(L1 – Axilla Boundaries, Axillary Artery & Brachial Plexus)",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the anatomical boundaries of the axilla, specifying the THREE (3) structures forming its apex and the key muscles/bones forming each of its FOUR (4) walls. (3 M)\n(b) Name the surgical landmark muscle that divides the axillary artery into three parts, list ALL branches arising from each of the three parts, and state how the brachial plexus cords are named relative to this artery. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "(a) Boundaries of the axilla (max 3 M):\nApex (1 M): Bounded by (1) external/outer border of 1st rib, (2) superior border of scapula, and (3) posterior surface of clavicle (all 3 = 1 M; 2 of 3 = 0.5 M).\nAnterior wall (0.5 M): Pectoralis major and pectoralis minor.\nPosterior wall (0.5 M): Subscapularis, teres major, and latissimus dorsi.\nMedial wall (0.5 M): Serratus anterior and thoracic wall (upper 4–5 ribs & intercostal muscles).\nLateral wall (0.5 M): Intertubercular sulcus of humerus, coracobrachialis, and short head of biceps brachii.\n(b) Axillary artery divisions, branches & brachial plexus relation (max 3 M):\nSurgical landmark (0.5 M): Pectoralis minor divides the axillary artery into 1st (above), 2nd (posterior to), and 3rd (below/lateral to) parts.\nBranches of the 3 parts (2 M total):\n– 1st part (1 branch): Superior thoracic artery (0.5 M).\n– 2nd part (2 branches): Thoraco-acromial artery and lateral thoracic artery (0.5 M).\n– 3rd part (3 branches): Subscapular artery, anterior circumflex humeral artery, and posterior circumflex humeral artery (1 M; 0.5 M if only 2 named).\nBrachial plexus cord naming (0.5 M): Medial, lateral, and posterior cords are named according to their anatomical position relative to the 2nd part of the axillary artery.",
    "rubric": [
      {
        "id": "msk_ana_l1_3_seq_2_r1",
        "label": "Apex : Bounded by (1) external/outer border of 1st rib, (2) superior border of scapula, and (3) posterior surface of clavicle (all 3 = 1 M; ",
        "marks": 1,
        "keywords": [
          "apex",
          "bounded",
          "external",
          "outer",
          "border",
          "superior"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r2",
        "label": "Anterior wall : Pectoralis major and pectoralis minor.",
        "marks": 0.5,
        "keywords": [
          "anterior",
          "wall",
          "pectoralis",
          "major",
          "minor"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r3",
        "label": "Posterior wall : Subscapularis, teres major, and latissimus dorsi.",
        "marks": 0.5,
        "keywords": [
          "posterior",
          "wall",
          "subscapularis",
          "teres",
          "major",
          "latissimus"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r4",
        "label": "Medial wall : Serratus anterior and thoracic wall (upper 4–5 ribs & intercostal muscles).",
        "marks": 0.5,
        "keywords": [
          "medial",
          "wall",
          "serratus",
          "anterior",
          "thoracic"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r5",
        "label": "Lateral wall : Intertubercular sulcus of humerus, coracobrachialis, and short head of biceps brachii.",
        "marks": 0.5,
        "keywords": [
          "lateral",
          "wall",
          "intertubercular",
          "sulcus",
          "humerus",
          "coracobrachialis"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r6",
        "label": "Surgical landmark : Pectoralis minor divides the axillary artery into 1st (above), 2nd (posterior to), and 3rd (below/lateral to) parts.",
        "marks": 0.5,
        "keywords": [
          "surgical",
          "landmark",
          "pectoralis",
          "minor",
          "divides",
          "axillary"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r7",
        "label": "Branches of the 3 parts :",
        "marks": 2,
        "keywords": [
          "branches",
          "parts"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r8",
        "label": "1st part (1 branch): Superior thoracic artery",
        "marks": 0.5,
        "keywords": [
          "part",
          "superior",
          "thoracic",
          "artery"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r9",
        "label": "2nd part (2 branches): Thoraco-acromial artery and lateral thoracic artery",
        "marks": 0.5,
        "keywords": [
          "part",
          "thoraco-acromial",
          "artery",
          "lateral",
          "thoracic"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r10",
        "label": "3rd part (3 branches): Subscapular artery, anterior circumflex humeral artery, and posterior circumflex humeral artery",
        "marks": 1,
        "keywords": [
          "part",
          "subscapular",
          "artery",
          "anterior",
          "circumflex",
          "humeral"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_2_r11",
        "label": "Brachial plexus cord naming : Medial, lateral, and posterior cords are named according to their anatomical position relative to the 2nd part",
        "marks": 0.5,
        "keywords": [
          "brachial",
          "plexus",
          "cord",
          "naming",
          "medial",
          "lateral"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "(L2 – Intermuscular Spaces of the Arm & Humeral Fracture Neurovascular Risks)",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the boundaries and neurovascular contents of the THREE (3) intermuscular spaces of the scapular/arm region: quadrangular space, upper triangular space, and lower triangular space. (3 M)\n(b) A trauma patient presents with humeral fractures at three classic anatomical sites: (i) surgical neck, (ii) midshaft (spiral groove), and (iii) medial epicondyle. For each site, name BOTH the nerve AND the accompanying artery most likely to be injured. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Three intermuscular spaces — boundaries & contents (1 M each: 0.5 M boundaries + 0.5 M contents; max 3 M):\nQuadrangular space (1 M): Boundaries — Sup: teres minor, Inf: teres major, Med: long head of triceps, Lat: surgical neck of humerus (0.5 M). Contents — Axillary nerve and posterior circumflex humeral artery (0.5 M).\nUpper triangular space / triangular space (1 M): Boundaries — Sup: teres minor, Inf: teres major, Lat: long head of triceps (0.5 M). Contents — Circumflex scapular artery (0.5 M).\nLower triangular space / triangular interval (1 M): Boundaries — Sup: teres major, Med: long head of triceps, Lat: shaft of humerus (0.5 M). Contents — Radial nerve and profunda brachii artery (0.5 M).\n(b) Three humeral fracture sites — nerve & accompanying artery (1 M each: 0.5 M nerve + 0.5 M artery; max 3 M):\n(i) Surgical neck of humerus (1 M): Axillary nerve (0.5 M) + Posterior (and anterior) circumflex humeral artery (0.5 M).\n(ii) Midshaft / spiral (radial) groove (1 M): Radial nerve (0.5 M) + Profunda brachii artery (0.5 M).\n(iii) Medial epicondyle (1 M): Ulnar nerve (0.5 M) + Superior ulnar collateral artery/vessels (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l1_3_seq_3_r1",
        "label": "Quadrangular space : Boundaries — Sup: teres minor, Inf: teres major, Med: long head of triceps, Lat: surgical neck of humerus Contents — Ax",
        "marks": 1,
        "keywords": [
          "quadrangular",
          "space",
          "boundaries",
          "teres",
          "minor",
          "major"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_3_r2",
        "label": "Upper triangular space / triangular space : Boundaries — Sup: teres minor, Inf: teres major, Lat: long head of triceps Contents — Circumflex",
        "marks": 1,
        "keywords": [
          "upper",
          "triangular",
          "space",
          "boundaries",
          "teres",
          "minor"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_3_r3",
        "label": "Lower triangular space / triangular interval : Boundaries — Sup: teres major, Med: long head of triceps, Lat: shaft of humerus Contents — Ra",
        "marks": 1,
        "keywords": [
          "lower",
          "triangular",
          "space",
          "interval",
          "boundaries",
          "teres"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_3_r4",
        "label": "(i) Surgical neck of humerus : Axillary nerve + Posterior (and anterior) circumflex humeral artery",
        "marks": 1,
        "keywords": [
          "surgical",
          "neck",
          "humerus",
          "axillary",
          "nerve",
          "posterior"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_3_r5",
        "label": "(ii) Midshaft / spiral (radial) groove : Radial nerve + Profunda brachii artery",
        "marks": 1,
        "keywords": [
          "midshaft",
          "spiral",
          "groove",
          "radial",
          "nerve",
          "profunda"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_3_r6",
        "label": "(iii) Medial epicondyle : Ulnar nerve + Superior ulnar collateral artery/vessels",
        "marks": 1,
        "keywords": [
          "medial",
          "epicondyle",
          "ulnar",
          "nerve",
          "superior",
          "collateral"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "(L2 – Cubital Fossa & Anterior Forearm Flexor Compartment)",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the cubital fossa under the following headings:\n(i) Three borders (1 M)\n(ii) Two muscles forming the floor (1 M)\n(iii) Key venous and deep fascial structures in the roof (1 M)\n(iv) Four contents ordered from medial to lateral (1 M)\n(b) State the general nerve supply rule for the anterior compartment of the forearm, naming the TWO (2) muscles (or muscle part) supplied by the ulnar nerve, and distinguish between the phalangeal actions of FDS and FDP. (2 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Cubital fossa (max 4 M):\n(i) Borders (1 M): Superior/base = imaginary line between medial and lateral humeral epicondyles; Medial = pronator teres; Lateral = brachioradialis (all 3 = 1 M; 2 of 3 = 0.5 M).\n(ii) Floor (1 M): Brachialis (above and medial) (0.5 M) and Supinator (below and lateral) (0.5 M).\n(iii) Roof (1 M): Skin/superficial fascia containing basilic vein, cephalic vein, and median cubital vein (0.5 M), plus deep fascia reinforced by bicipital aponeurosis (0.5 M).\n(iv) Contents from medial to lateral (\"My Bottom Turn Red\") (1 M; 0.25 M each, must be in medial → lateral order): (1) Median nerve, (2) Terminal brachial artery (dividing into radial & ulnar arteries), (3) Tendon of biceps brachii, (4) Radial nerve (and its interosseous branch).\n(b) Anterior forearm innervation & FDS vs. FDP (max 2 M):\nGeneral innervation & ulnar exceptions (1 M): Supplied predominantly by the median nerve EXCEPT (1) flexor carpi ulnaris (0.5 M) and (2) the medial part of flexor digitorum profundus (0.5 M), which are supplied by the ulnar nerve.\nFDS vs. FDP action (1 M): Flexor digitorum superficialis (inserts on middle phalanges of digits 2–5) flexes the proximal interphalangeal (PIP) joints (0.5 M), whereas flexor digitorum profundus (passes through split FDS tendon to insert on distal phalanges) flexes both PIP and distal interphalangeal (DIP) joints (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l1_3_seq_4_r1",
        "label": "(i) Borders : Superior/base = imaginary line between medial and lateral humeral epicondyles; Medial = pronator teres; Lateral = brachioradia",
        "marks": 1,
        "keywords": [
          "borders",
          "superior",
          "base",
          "imaginary",
          "line",
          "between"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_4_r2",
        "label": "(ii) Floor : Brachialis (above and medial) and Supinator (below and lateral)",
        "marks": 1,
        "keywords": [
          "floor",
          "brachialis",
          "supinator"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_4_r3",
        "label": "(iii) Roof : Skin/superficial fascia containing basilic vein, cephalic vein, and median cubital vein , plus deep fascia reinforced by bicipi",
        "marks": 1,
        "keywords": [
          "roof",
          "skin",
          "superficial",
          "fascia",
          "containing",
          "basilic"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_4_r4",
        "label": "(iv) Contents from medial to lateral (\"My Bottom Turn Red\") : (1) Median nerve, (2) Terminal brachial artery (dividing into radial & ulnar a",
        "marks": 1,
        "keywords": [
          "contents",
          "medial",
          "lateral",
          "median",
          "nerve",
          "terminal"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_4_r5",
        "label": "General innervation & ulnar exceptions : Supplied predominantly by the median nerve EXCEPT (1) flexor carpi ulnaris and (2) the medial part ",
        "marks": 1,
        "keywords": [
          "general",
          "innervation",
          "ulnar",
          "exceptions",
          "supplied",
          "predominantly"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_4_r6",
        "label": "FDS vs. FDP action : Flexor digitorum superficialis (inserts on middle phalanges of digits 2–5) flexes the proximal interphalangeal (PIP) jo",
        "marks": 1,
        "keywords": [
          "action",
          "flexor",
          "digitorum",
          "superficialis",
          "flexes",
          "proximal"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l1_3_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-upper-limb-pectoral-girdle-axilla-arm-fore",
    "lectureTitle": "L1–L3: Upper Limb — Pectoral Girdle, Axilla, Arm, Forearm & Hand",
    "title": "(L3 – Carpal Tunnel, Intrinsic Hand Muscles & Anatomical Snuff Box)",
    "sourceTag": "UiTM MSK · ANA L1–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 48-year-old woman presents with nocturnal tingling of her lateral 3½ fingers and thenar weakness consistent with carpal tunnel syndrome.\n(a) State the bony attachments of the flexor retinaculum, list the structures passing THROUGH the carpal tunnel, and name TWO (2) structures passing SUPERFICIAL to the flexor retinaculum. (2.5 M)\n(b) State the motor innervation rule for the 20 intrinsic muscles of the hand (specifically naming the 5 muscles supplied by the median nerve) and contrast the actions of palmar versus dorsal interossei. (2 M)\n(c) State the boundaries (anterolateral and posteromedial), bony floor (3 bones), and main arterial content of the anatomical snuff box, noting its clinical relevance in scaphoid fracture. (1.5 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Flexor retinaculum & carpal tunnel (max 2.5 M):\nBony attachments (0.5 M): Medially to pisiform and hamate; laterally to scaphoid and trapezium.\nContents passing THROUGH carpal tunnel (1 M): Median nerve (0.5 M), plus 4 tendons of FDS, 4 tendons of FDP (sharing ulnar bursa/synovial sheath), and 1 tendon of FPL (in its own radial bursa/synovial sheath) (0.5 M; note FCR does NOT pass through the tunnel).\nTwo structures passing SUPERFICIAL to flexor retinaculum (0.5 M each; any 2; max 1 M): Ulnar nerve, ulnar artery, palmar cutaneous branch of median nerve, palmar cutaneous branch of ulnar nerve, palmaris longus tendon.\n(b) Intrinsic hand muscles & interossei (max 2 M):\nInnervation rule (1.5 M): Of 20 intrinsic hand muscles, 15 are supplied by the ulnar nerve and 5 by the median nerve (0.5 M); the 5 median-supplied muscles are Abductor pollicis brevis, Flexor pollicis brevis, Opponens pollicis, 1st lumbrical, and 2nd lumbrical (1 M; 0.5 M if 3–4 named).\nPalmar vs. dorsal interossei (0.5 M): Palmar interossei ADduct fingers toward the 3rd finger (PAD), whereas dorsal interossei ABduct fingers away from the 3rd finger (DAB) (all supplied by ulnar nerve).\n(c) Anatomical snuff box (0.5 M per point; max 1.5 M):\nBoundaries (0.5 M): Anterolaterally by tendons of abductor pollicis longus (lecture also notes APB/APL) and extensor pollicis brevis; posteromedially by tendon of extensor pollicis longus.\nFloor (0.5 M): Styloid process of radius, scaphoid, and trapezium.\nMain arterial content & clinical relevance (0.5 M): Radial artery crosses the floor (alongside ECRL/ECRB tendons); pain and swelling in a scaphoid fracture can affect the radial artery.",
    "rubric": [
      {
        "id": "msk_ana_l1_3_seq_5_r1",
        "label": "Bony attachments : Medially to pisiform and hamate; laterally to scaphoid and trapezium.",
        "marks": 0.5,
        "keywords": [
          "bony",
          "attachments",
          "medially",
          "pisiform",
          "hamate",
          "laterally"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r2",
        "label": "Contents passing THROUGH carpal tunnel : Median nerve , plus 4 tendons of FDS, 4 tendons of FDP (sharing ulnar bursa/synovial sheath), and 1",
        "marks": 1,
        "keywords": [
          "contents",
          "passing",
          "through",
          "carpal",
          "tunnel",
          "median"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r3",
        "label": "Two structures passing SUPERFICIAL to flexor retinaculum : Ulnar nerve, ulnar artery, palmar cutaneous branch of median nerve, palmar cutane",
        "marks": 0.5,
        "keywords": [
          "structures",
          "passing",
          "superficial",
          "flexor",
          "retinaculum",
          "ulnar"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r4",
        "label": "Innervation rule : Of 20 intrinsic hand muscles, 15 are supplied by the ulnar nerve and 5 by the median nerve ; the 5 median-supplied muscle",
        "marks": 1.5,
        "keywords": [
          "innervation",
          "rule",
          "intrinsic",
          "hand",
          "muscles",
          "supplied"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r5",
        "label": "Palmar vs. dorsal interossei : Palmar interossei ADduct fingers toward the 3rd finger (PAD), whereas dorsal interossei ABduct fingers away f",
        "marks": 0.5,
        "keywords": [
          "palmar",
          "dorsal",
          "interossei",
          "adduct",
          "fingers",
          "toward"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r6",
        "label": "Boundaries : Anterolaterally by tendons of abductor pollicis longus (lecture also notes APB/APL) and extensor pollicis brevis; posteromedial",
        "marks": 0.5,
        "keywords": [
          "boundaries",
          "anterolaterally",
          "tendons",
          "abductor",
          "pollicis",
          "longus"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r7",
        "label": "Floor : Styloid process of radius, scaphoid, and trapezium.",
        "marks": 0.5,
        "keywords": [
          "floor",
          "styloid",
          "process",
          "radius",
          "scaphoid",
          "trapezium"
        ]
      },
      {
        "id": "msk_ana_l1_3_seq_5_r8",
        "label": "Main arterial content & clinical relevance : Radial artery crosses the floor (alongside ECRL/ECRB tendons); pain and swelling in a scaphoid ",
        "marks": 0.5,
        "keywords": [
          "main",
          "arterial",
          "content",
          "clinical",
          "relevance",
          "radial"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Sternoclavicular, Acromioclavicular & Glenohumeral Joints",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the joints of the shoulder complex:",
    "statements": [
      {
        "id": "msk_ana_l4_5_mtf_1_a",
        "label": "A",
        "text": "The sternoclavicular joint is a synovial modified saddle joint containing a fibrocartilage articular disc.",
        "isTrue": true,
        "rationale": "The sternoclavicular joint (sternal end of clavicle + clavicular notch of manubrium) is a synovial modified saddle joint reinforced by interclavicular, costoclavicular, and anterior/posterior SC ligaments with a fibrocartilage disc."
      },
      {
        "id": "msk_ana_l4_5_mtf_1_b",
        "label": "B",
        "text": "The coracoclavicular ligament (conoid and trapezoid parts) suspends the scapula from the clavicle and prevents acromioclavicular joint dislocation.",
        "isTrue": true,
        "rationale": "The coracoclavicular ligament (conoid + trapezoid) connects the clavicle to the coracoid process, transmitting upper limb weight and preventing AC joint dislocation."
      },
      {
        "id": "msk_ana_l4_5_mtf_1_c",
        "label": "C",
        "text": "The tendon of the long head of biceps brachii is entirely extracapsular, lying outside the glenohumeral joint capsule.",
        "isTrue": false,
        "trapWord": "entirely extracapsular",
        "rationale": "The tendon of the long head of biceps brachii is INTRACAPSULAR (and extrasynovial), traversing inside the fibrous capsule. , \"outside\""
      },
      {
        "id": "msk_ana_l4_5_mtf_1_d",
        "label": "D",
        "text": "The coracoacromial arch (acromion, coracoid process, and coracoacromial ligament) limits superior displacement of the humeral head.",
        "isTrue": true,
        "rationale": "The coracoacromial arch forms a rigid roof over the humeral head, preventing superior displacement from the glenoid cavity."
      },
      {
        "id": "msk_ana_l4_5_mtf_1_e",
        "label": "E",
        "text": "The superior aspect of the glenohumeral joint capsule is the least supported region and the most common site of shoulder dislocation.",
        "isTrue": false,
        "trapWord": "superior aspect",
        "rationale": "The INFERIOR aspect of the glenohumeral capsule is the least supported part; inferior dislocation is vulnerable near the quadrangular space (risking axillary nerve and posterior circumflex humeral artery)."
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Elbow, Radio-Ulnar, Wrist & Distal Hand Joints",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning the elbow, radio-ulnar, radiocarpal, and hand joints:",
    "statements": [
      {
        "id": "msk_ana_l4_5_mtf_2_a",
        "label": "A",
        "text": "The elbow joint is a synovial hinge joint formed by the humeroulnar and humeroradial articulations.",
        "isTrue": true,
        "rationale": "The elbow is a synovial hinge joint uniting the humeral trochlea with the ulnar trochlear notch and the humeral capitulum with the radial head."
      },
      {
        "id": "msk_ana_l4_5_mtf_2_b",
        "label": "B",
        "text": "Both the superior and inferior radio-ulnar joints are synovial pivot joints that permit pronation and supination.",
        "isTrue": true,
        "rationale": "Superior and inferior radio-ulnar joints are synovial pivot joints (while the middle radio-ulnar joint is a fibrous interosseous membrane), allowing rotary pronation and supination."
      },
      {
        "id": "msk_ana_l4_5_mtf_2_c",
        "label": "C",
        "text": "The head of the ulna articulates directly with the triquetrum to form the medial portion of the radiocarpal (wrist) joint.",
        "isTrue": false,
        "trapWord": "articulates directly",
        "rationale": "The head of the ulna is separated from the wrist joint by the fibrocartilage triangular articular disc; the ulna does NOT participate in forming the radiocarpal joint."
      },
      {
        "id": "msk_ana_l4_5_mtf_2_d",
        "label": "D",
        "text": "The carpometacarpal (CMC) joint of the thumb is a synovial saddle joint between the trapezium and base of the 1st metacarpal.",
        "isTrue": true,
        "rationale": "The 1st CMC (thumb) joint is a synovial saddle joint permitting flexion, extension, abduction, adduction, and opposition (medial 4 CMC joints are plane joints)."
      },
      {
        "id": "msk_ana_l4_5_mtf_2_e",
        "label": "E",
        "text": "Metacarpophalangeal joints are synovial condyloid joints, whereas interphalangeal joints are synovial hinge joints.",
        "isTrue": true,
        "rationale": "MCP joints are condyloid (flexion/extension/abduction/adduction) and IP joints are hinge (flexion/extension)."
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Brachial Plexus Organisation & Cutaneous Innervation",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the brachial plexus and upper limb cutaneous nerves:",
    "statements": [
      {
        "id": "msk_ana_l4_5_mtf_3_a",
        "label": "A",
        "text": "A brachial plexus receiving a contribution from C4 is termed prefixed, whereas a contribution from T2 is termed postfixed.",
        "isTrue": true,
        "rationale": "Standard brachial plexus roots are anterior primary rami of C5–T1; C4 contribution = prefixed, T2 contribution = postfixed."
      },
      {
        "id": "msk_ana_l4_5_mtf_3_b",
        "label": "B",
        "text": "The upper trunk (C5, C6) gives rise to two collateral branches: the nerve to subclavius and the suprascapular nerve.",
        "isTrue": true,
        "rationale": "Roots give dorsal scapular and long thoracic nerves; upper trunk gives nerve to subclavius and suprascapular nerve."
      },
      {
        "id": "msk_ana_l4_5_mtf_3_c",
        "label": "C",
        "text": "The musculocutaneous nerve arises from the lateral cord (C5–C7), pierces coracobrachialis, and ends as the lateral cutaneous nerve of the forearm.",
        "isTrue": true,
        "rationale": "Musculocutaneous nerve (C5–C7, lateral cord) supplies coracobrachialis, biceps, and brachialis, terminating laterally as the lateral antebrachial cutaneous nerve."
      },
      {
        "id": "msk_ana_l4_5_mtf_3_d",
        "label": "D",
        "text": "The ulnar nerve arises from the posterior cord with spinal root values C5–T1.",
        "isTrue": false,
        "trapWord": "posterior cord",
        "rationale": "The ulnar nerve arises from the MEDIAL cord with root values C8 and T1 (not posterior cord C5–T1, which describes the radial nerve). , \"C5–T1\""
      },
      {
        "id": "msk_ana_l4_5_mtf_3_e",
        "label": "E",
        "text": "The floor of the axilla is supplied cutaneously by the intercostobrachial nerve (lateral cutaneous branch of the 2nd intercostal nerve, T2).",
        "isTrue": true,
        "rationale": "The intercostobrachial nerve (T2) supplies the skin of the axillary floor and adjacent medial/anterior arm."
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Brachial Plexus Trunk Lesions: Erb-Duchenne vs. Klumpke-Dejerine",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding upper and lower trunk lesions of the brachial plexus:",
    "statements": [
      {
        "id": "msk_ana_l4_5_mtf_4_a",
        "label": "A",
        "text": "Erb-Duchenne palsy is an upper trunk (C5, C6) injury at Erb's point caused by undue separation of the head from the shoulder.",
        "isTrue": true,
        "rationale": "Erb-Duchenne palsy occurs from birth trauma or a fall on the shoulder stretching C5–C6 at Erb's point."
      },
      {
        "id": "msk_ana_l4_5_mtf_4_b",
        "label": "B",
        "text": "The classic \"waiter's tip\" posture in Erb-Duchenne palsy features an adducted, medially rotated arm, extended and pronated forearm, and flexed wrist.",
        "isTrue": true,
        "rationale": "Paralysis of shoulder abductors/lateral rotators, elbow flexors/supinators, and wrist extensors leaves the limb in the \"waiter's tip\" posture with flattened deltoid contour."
      },
      {
        "id": "msk_ana_l4_5_mtf_4_c",
        "label": "C",
        "text": "Klumpke-Dejerine palsy is a lower trunk (C8, T1) injury caused by undue abduction of the arm.",
        "isTrue": true,
        "rationale": "Klumpke-Dejerine palsy (C8, T1) results from sudden upward hyperabduction of the arm (e.g., breech birth or grabbing an overhead object during a fall)."
      },
      {
        "id": "msk_ana_l4_5_mtf_4_d",
        "label": "D",
        "text": "Klumpke-Dejerine palsy produces a true claw hand characterised by flexed MCP joints and extended IP joints.",
        "isTrue": false,
        "trapWord": "flexed MCP joints and extended IP joints",
        "rationale": "A true claw hand (paralysis of all 20 intrinsic hand muscles, including lumbricals and interossei) presents with EXTENDED MCP joints and FLEXED IP joints, plus loss of thumb opposition."
      },
      {
        "id": "msk_ana_l4_5_mtf_4_e",
        "label": "E",
        "text": "Sensory loss in Klumpke-Dejerine palsy involves the medial side of the arm and forearm and the palmar aspect of the hand.",
        "isTrue": true,
        "rationale": "C8–T1 dermatome loss affects the medial arm/forearm and palmar hand alongside atrophy of both thenar and hypothenar eminences."
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Peripheral Nerve Lesions of the Upper Limb",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding peripheral nerve injuries of the upper limb:",
    "statements": [
      {
        "id": "msk_ana_l4_5_mtf_5_a",
        "label": "A",
        "text": "Median nerve injury at the wrist (carpal tunnel syndrome) produces thenar atrophy (\"ape hand\") while preserving sensation over the lateral ⅔ of the palm.",
        "isTrue": true,
        "rationale": "Wrist-level median injury affects the 3 lateral thenar muscles (APB, FPB, OP) and lateral 2 lumbricals (ape hand) while sparing the superficial palmar cutaneous branch (lateral ⅔ palm intact)."
      },
      {
        "id": "msk_ana_l4_5_mtf_5_b",
        "label": "B",
        "text": "Median nerve injury at the elbow produces the \"benediction hand\" (pointing finger) when attempting to make a fist, with loss of lateral ⅔ palmar sensation.",
        "isTrue": true,
        "rationale": "Elbow-level median injury paralyses all median forearm flexors (FDS, lateral FDP, FPL) and hand muscles, leaving index/middle fingers extended when attempting a fist (\"benediction hand\") and losing lateral ⅔ palmar sensation."
      },
      {
        "id": "msk_ana_l4_5_mtf_5_c",
        "label": "C",
        "text": "In the ulnar paradox, an ulnar nerve lesion at the elbow causes a MORE prominent claw hand deformity than an ulnar nerve lesion at the wrist.",
        "isTrue": false,
        "trapWord": "MORE prominent",
        "rationale": "In the ulnar paradox, a DISTAL wrist lesion produces a MORE prominent claw (medial FDP intact → strong IPJ flexion), whereas a PROXIMAL elbow lesion also paralyses medial FDP → LESS prominent claw."
      },
      {
        "id": "msk_ana_l4_5_mtf_5_d",
        "label": "D",
        "text": "Radial nerve compression in the axilla (Saturday night palsy / crutch palsy) paralyses ALL extensors of both the elbow and the wrist.",
        "isTrue": true,
        "rationale": "Axillary radial nerve injury is proximal to the triceps branches, paralysing both elbow extension (triceps) and wrist extension (wrist drop)."
      },
      {
        "id": "msk_ana_l4_5_mtf_5_e",
        "label": "E",
        "text": "Axillary nerve injury causes loss of arm abduction from 15° to 90°, a flattened shoulder contour, and sensory loss over the \"regimental badge\" area.",
        "isTrue": true,
        "rationale": "Axillary nerve injury (inferior shoulder dislocation, surgical neck fracture, IM injection error) paralyses deltoid (15°–90° abduction, flat shoulder) and teres minor, with sensory loss over the lateral shoulder (\"regimental badge\")."
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Acromioclavicular Joint Dislocation / Shoulder Separation",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old rugby player takes a severe direct blow to the lateral shoulder while blocking an opponent. Physical examination reveals a prominent step deformity over the top of the shoulder where the acromion is pushed downward below the lateral end of the clavicle (\"shoulder separation\").",
    "question": "The MOST likely ligaments torn in a complete acromioclavicular joint dislocation are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Sternoclavicular and interclavicular ligaments",
        "rationale": "Sternoclavicular and interclavicular ligaments stabilise the medial sternoclavicular joint at the manubrium."
      },
      {
        "letter": "B",
        "text": "Transverse humeral and glenohumeral ligaments",
        "rationale": "Transverse humeral and glenohumeral ligaments stabilise the shoulder (glenohumeral) joint and biceps tendon."
      },
      {
        "letter": "C",
        "text": "Radial and ulnar collateral ligaments",
        "rationale": "Radial and ulnar collateral ligaments stabilise the elbow and wrist joints."
      },
      {
        "letter": "D",
        "text": "Acromioclavicular and coracoclavicular ligaments",
        "rationale": "Severe impact pushes the scapula/acromion below the lateral clavicle (AC dislocation / shoulder separation), tearing the acromioclavicular ligament and the coracoclavicular ligament (conoid and trapezoid parts)."
      }
    ],
    "clinicalPearl": "\"Shoulder separation\" = Acromioclavicular (AC) joint dislocation with tearing of the AC and coracoclavicular ligaments."
  },
  {
    "id": "msk_ana_l4_5_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Glenohumeral Abduction Arcs",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a musculoskeletal clinical skills OSCE, a Year 2 student examines full 180° shoulder abduction in three distinct functional arcs: 0–15° initiation, 15°–90° humeral elevation, and 90°–180° overhead elevation via upward scapular rotation.",
    "question": "The MOST accurate muscle pair responsible for rotating the scapula during abduction from 90° to 180° is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Trapezius and serratus anterior",
        "rationale": "Full overhead abduction from 90° to 180° is achieved by upward rotation of the scapula through the combined action of trapezius and serratus anterior."
      },
      {
        "letter": "B",
        "text": "Middle deltoid and teres minor",
        "rationale": "Middle fibres of deltoid abduct the arm from 15° to 90°, not 90°–180°."
      },
      {
        "letter": "C",
        "text": "Pectoralis major and latissimus dorsi",
        "rationale": "Pectoralis major and latissimus dorsi (with teres major) are the main ADductors and medial rotators of the shoulder."
      },
      {
        "letter": "D",
        "text": "Supraspinatus and infraspinatus",
        "rationale": "Supraspinatus initiates abduction from 0–15° only, while infraspinatus laterally rotates the arm."
      }
    ],
    "clinicalPearl": "Shoulder abduction breakdown: 0–15° = Supraspinatus; 15°–90° = Middle deltoid; 90°–180° = Trapezius + Serratus anterior (scapular rotation)."
  },
  {
    "id": "msk_ana_l4_5_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Inferior Glenohumeral Dislocation",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 23-year-old basketball player falls onto an abducted arm and suffers an inferior dislocation of the glenohumeral joint through the least supported inferior aspect of the capsule directly above the quadrangular space. Emergency assessment checks for neurovascular compromise before reduction.",
    "question": "The MOST likely neurovascular structures injured by this inferior shoulder dislocation are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Musculocutaneous nerve and brachial artery",
        "rationale": "The musculocutaneous nerve pierces coracobrachialis anteriorly and is not situated in the inferior quadrangular space."
      },
      {
        "letter": "B",
        "text": "Axillary nerve and posterior circumflex humeral artery",
        "rationale": "The inferior aspect of the shoulder joint capsule is the least supported part and directly overlies the quadrangular space; inferior dislocation risks injuring the axillary nerve and posterior circumflex humeral artery."
      },
      {
        "letter": "C",
        "text": "Radial nerve and profunda brachii artery",
        "rationale": "The radial nerve and profunda brachii artery traverse the lower triangular space and spiral groove of the humeral midshaft."
      },
      {
        "letter": "D",
        "text": "Ulnar nerve and superior ulnar collateral artery",
        "rationale": "The ulnar nerve and superior ulnar collateral artery lie distally behind the medial epicondyle."
      }
    ],
    "clinicalPearl": "Inferior shoulder dislocation breaks through the weakest inferior capsule directly onto the quadrangular space → Axillary nerve + Posterior circumflex humeral artery."
  },
  {
    "id": "msk_ana_l4_5_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Adhesive Capsulitis / Frozen Shoulder",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 56-year-old woman presents to the orthopaedic outpatient clinic with a 4-month history of dull shoulder ache and progressive stiffness restricting both active and passive abduction, flexion, and rotation. Arthroscopic evaluation shows a markedly thickened, inflamed, and contracted glenohumeral joint capsule without bony fracture or dislocation.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Acromioclavicular separation",
        "rationale": "AC separation involves displacement of the acromion below the lateral clavicle after trauma, not diffuse capsular thickening."
      },
      {
        "letter": "B",
        "text": "Inferior shoulder dislocation",
        "rationale": "Inferior dislocation is an acute traumatic displacement of the humeral head out of the glenoid cavity."
      },
      {
        "letter": "C",
        "text": "Adhesive capsulitis",
        "rationale": "Frozen shoulder (adhesive capsulitis) is characterised by thickening and inflammation of the glenohumeral joint capsule leading to painful, restricted shoulder mobility."
      },
      {
        "letter": "D",
        "text": "Biceps tendon avulsion",
        "rationale": "Biceps tendon avulsion presents acutely with a distal muscle bulge rather than global capsular inflammation and thickening."
      }
    ],
    "clinicalPearl": "Frozen shoulder (adhesive capsulitis) = thick, inflamed glenohumeral capsule causing global shoulder stiffness."
  },
  {
    "id": "msk_ana_l4_5_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Superior Radio-Ulnar Joint & Annular Ligament",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During forearm supination and pronation at the superior radio-ulnar synovial pivot joint, the circumference of the radial head rotates smoothly within a stable osseo-fibrous ring. This ring is formed by the radial notch of the ulna together with a strong curved ligament spanning ¾ of a circle around the radial head.",
    "question": "The MOST likely ligament forming this ring is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Ulnar collateral ligament",
        "rationale": "The ulnar collateral ligament lies on the medial aspect of the elbow joint (crossed by the ulnar nerve)."
      },
      {
        "letter": "B",
        "text": "Oblique cord",
        "rationale": "The oblique cord lies near the upper border of the interosseous membrane, not encircling the radial head."
      },
      {
        "letter": "C",
        "text": "Quadrate ligament",
        "rationale": "The quadrate ligament is a thin quadrangular band running from the lower border of the radial notch to the neck of the radius to close the joint inferiorly."
      },
      {
        "letter": "D",
        "text": "Annular ligament",
        "rationale": "The annular ligament forms ¾ of a circle and attaches to the margins of the radial notch of the ulna, creating an osseo-fibrous ring around the radial head (reinforced laterally by the radial collateral ligament)."
      }
    ],
    "clinicalPearl": "Annular ligament (¾ circle) + Radial notch of ulna = osseo-fibrous pivot ring holding the radial head during pronation and supination."
  },
  {
    "id": "msk_ana_l4_5_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Radiocarpal Joint Classification",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student inspects an anteroposterior radiograph of the wrist and notes that the distal end of the radius and the triangular fibrocartilage articular disc articulate with the scaphoid, lunate, and triquetrum, while the head of the ulna is excluded from the wrist joint. This joint permits flexion, extension, abduction, and adduction.",
    "question": "The MOST accurate classification of the radiocarpal (wrist) joint is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Synovial ellipsoidal joint",
        "rationale": "The radiocarpal (wrist) joint—and midcarpal joint—are synovial ellipsoidal joints permitting biaxial flexion, extension, abduction, and adduction (with the ulna excluded by the articular disc)."
      },
      {
        "letter": "B",
        "text": "Synovial saddle joint",
        "rationale": "Synovial saddle joints include the 1st carpometacarpal (thumb) joint and modified saddle sternoclavicular joint."
      },
      {
        "letter": "C",
        "text": "Synovial hinge joint",
        "rationale": "Synovial hinge joints (e.g., elbow, interphalangeal joints) allow flexion and extension in one plane only."
      },
      {
        "letter": "D",
        "text": "Synovial pivot joint",
        "rationale": "Synovial pivot joints (e.g., superior and inferior radio-ulnar joints) allow uniaxial rotation (pronation/supination)."
      }
    ],
    "clinicalPearl": "Radiocarpal (wrist) joint = Synovial ellipsoidal joint; the ulna does NOT participate in it because of the triangular articular disc."
  },
  {
    "id": "msk_ana_l4_5_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L4 – Thumb Carpometacarpal Joint",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A patient's ability to oppose the thumb across the palm to touch the tip of the little finger depends on wide-ranging motion at the articulation between the trapezium and the base of the first metacarpal bone. Unlike the plane gliding carpometacarpal joints of the medial four fingers, this thumb joint allows flexion, extension, abduction, adduction, and opposition.",
    "question": "The MOST accurate classification of the thumb carpometacarpal joint is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Synovial plane joint",
        "rationale": "Synovial plane joints are found at the medial 4 CMC joints, intercarpal joints, and acromioclavicular joint (gliding only)."
      },
      {
        "letter": "B",
        "text": "Synovial saddle joint",
        "rationale": "The carpometacarpal (CMC) joint of the thumb (trapezium + base of 1st metacarpal) is a synovial saddle joint permitting flexion, extension, abduction, adduction, and opposition."
      },
      {
        "letter": "C",
        "text": "Synovial condyloid joint",
        "rationale": "Synovial condyloid joints are the metacarpophalangeal (MCP) joints."
      },
      {
        "letter": "D",
        "text": "Synovial hinge joint",
        "rationale": "Synovial hinge joints are the interphalangeal (IP) joints and the elbow joint."
      }
    ],
    "clinicalPearl": "Thumb CMC joint (trapezium + 1st metacarpal) = Synovial saddle joint → uniquely enables opposition."
  },
  {
    "id": "msk_ana_l4_5_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Erb-Duchenne Palsy / Upper Trunk Injury",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following a difficult vaginal delivery complicated by shoulder dystocia with undue traction separating the head from the shoulder, a newborn holds his right upper limb adducted and medially rotated, with the elbow extended, forearm pronated, and wrist flexed (\"waiter's tip\" position). Sensory testing suggests diminished response over the lateral arm and forearm.",
    "question": "The MOST likely spinal nerve roots injured in this infant are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "C8 and T1 roots",
        "rationale": "C8 and T1 (lower trunk) injury causes Klumpke-Dejerine palsy with true claw hand and intrinsic hand wasting, not waiter's tip."
      },
      {
        "letter": "B",
        "text": "T1 and T2 roots",
        "rationale": "T2 contributes only to a postfixed plexus and does not cause Erb-Duchenne palsy."
      },
      {
        "letter": "C",
        "text": "C5 and C6 roots",
        "rationale": "Erb-Duchenne palsy is an upper trunk (C5, C6) injury at Erb's point affecting suprascapular, axillary, musculocutaneous, subscapular, and C5–C6 radial fibres, producing the classic \"waiter's tip\" posture."
      },
      {
        "letter": "D",
        "text": "C7 root alone",
        "rationale": "Isolated C7 (middle trunk) injury does not produce the classic C5–C6 waiter's tip palsy."
      }
    ],
    "clinicalPearl": "Erb-Duchenne palsy = Upper trunk (C5, C6) traction injury → \"Waiter's tip\" (adducted, medially rotated, extended, pronated, wrist flexed)."
  },
  {
    "id": "msk_ana_l4_5_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Klumpke-Dejerine Palsy / Lower Trunk Injury",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old construction worker slips from scaffolding and catches an overhead iron bar with his right hand, causing sudden violent hyperabduction of the arm. Weeks later, he exhibits a true claw hand (extended MCP joints, flexed IP joints), inability to oppose the thumb, marked atrophy of both thenar and hypothenar eminences, and sensory loss along the medial arm, medial forearm, and palm.",
    "question": "The MOST likely brachial plexus structure injured is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Lateral cord (C5–C7)",
        "rationale": "Lateral cord supplies musculocutaneous and lateral root of median nerve, sparing ulnar-innervated hypothenar and interosseous muscles."
      },
      {
        "letter": "B",
        "text": "Upper trunk (C5, C6)",
        "rationale": "Upper trunk (C5, C6) injury causes Erb-Duchenne palsy (\"waiter's tip\") with proximal shoulder/elbow weakness rather than intrinsic hand paralysis and true claw hand."
      },
      {
        "letter": "C",
        "text": "Middle trunk (C7)",
        "rationale": "Middle trunk (C7) injury does not produce complete paralysis of all 20 C8–T1 intrinsic hand muscles."
      },
      {
        "letter": "D",
        "text": "Lower trunk (C8, T1)",
        "rationale": "Klumpke-Dejerine palsy is a lower trunk (C8, T1) injury caused by undue abduction of the arm, paralysing all 20 intrinsic hand muscles (true claw hand + thenar & hypothenar atrophy) with medial arm/forearm and palmar sensory loss."
      }
    ],
    "clinicalPearl": "Klumpke-Dejerine palsy = Lower trunk (C8, T1) hyperabduction injury → True claw hand (all 20 intrinsic muscles) + thenar & hypothenar wasting."
  },
  {
    "id": "msk_ana_l4_5_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Median Nerve Injury at Wrist: Ape Hand",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 51-year-old woman with longstanding severe carpal tunnel syndrome develops pronounced flattening of her thenar eminence, leaving her thumb adducted, extended, and unable to oppose (\"ape hand\" deformity). Sensation is lost over the palmar and distal dorsal tips of the lateral 3½ fingers, but sensation over the lateral ⅔ of the palm and flexion of the forearm/digits (FDS, FPL, lateral FDP) remain intact.",
    "question": "The MOST likely level of median nerve injury is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "At the wrist",
        "rationale": "Wrist-level median nerve compression (carpal tunnel) affects only the 5 distal median intrinsic muscles (APB, FPB, OP, lateral 2 lumbricals → ape hand) and digital sensation to the lateral 3½ digits, while sparing forearm flexors and the superficial palmar cutaneous branch (lateral ⅔ palm)."
      },
      {
        "letter": "B",
        "text": "At the axilla",
        "rationale": "Axillary median nerve injury would paralyse all forearm median flexors (producing a benediction hand) and cause lateral ⅔ palmar sensory loss."
      },
      {
        "letter": "C",
        "text": "At the elbow",
        "rationale": "Elbow-level median nerve injury paralyses FDS, lateral FDP, and FPL (\"benediction hand\") and knocks out the palmar cutaneous branch (lateral ⅔ palm)."
      },
      {
        "letter": "D",
        "text": "At the upper trunk",
        "rationale": "Upper trunk (C5–C6) injury causes waiter's tip deformity rather than isolated distal thenar atrophy."
      }
    ],
    "clinicalPearl": "Median nerve at WRIST = Ape hand + spared lateral ⅔ palm sensation + intact forearm flexors (FPL, FDS, lateral FDP)."
  },
  {
    "id": "msk_ana_l4_5_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Median Nerve Injury at Elbow: Benediction Hand",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old man suffers a deep stab wound across the anterior elbow damaging a major nerve medial to the brachial artery in the cubital fossa. When instructed to clench a tight fist, his ring and little fingers flex normally, but his thumb, index, and middle fingers remain extended (\"benediction hand\" / pointing finger), accompanied by numbness over the lateral ⅔ of the palm and lateral 3½ fingers.",
    "question": "The MOST likely nerve injured at the elbow is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Radial nerve",
        "rationale": "Radial nerve injury produces wrist drop (extensor paralysis), not loss of index/middle finger flexion."
      },
      {
        "letter": "B",
        "text": "Median nerve",
        "rationale": "Proximal median nerve injury at the elbow paralyses ALL median forearm flexors (PT, FCR, PL, FDS, FPL, lateral half of FDP, PQ) and the 5 median hand muscles → inability to flex digits 1–3 when making a fist (\"benediction hand\") plus loss of lateral ⅔ palmar and lateral 3½ digital sensation."
      },
      {
        "letter": "C",
        "text": "Musculocutaneous nerve",
        "rationale": "Musculocutaneous nerve injury weakens elbow flexion/supination and causes lateral forearm sensory loss without hand paralysis."
      },
      {
        "letter": "D",
        "text": "Ulnar nerve",
        "rationale": "Ulnar nerve injury at the elbow affects the medial 2 digits (4th & 5th) and medial ⅓ of palm, not the index/middle fingers."
      }
    ],
    "clinicalPearl": "Median nerve at ELBOW = \"Benediction hand\" (pointing finger when making a fist) + loss of lateral ⅔ palmar sensation."
  },
  {
    "id": "msk_ana_l4_5_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Ulnar Paradox: Wrist vs. Elbow",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two adult patients sustain complete ulnar nerve lacerations: Patient A at the wrist and Patient B behind the medial epicondyle at the elbow. During follow-up, Patient A displays a much MORE pronounced clawing of the 4th and 5th fingers (hyperextended MCP joints, tightly flexed IP joints) than Patient B, whose 4th and 5th fingers appear noticeably straighter (\"ulnar paradox\").",
    "question": "The MOST likely anatomical reason for the LESS prominent claw deformity in the elbow lesion is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Intact flexor carpi ulnaris contraction",
        "rationale": "Flexor carpi ulnaris is paralysed in an elbow lesion (not intact) and does not flex the finger IP joints."
      },
      {
        "letter": "B",
        "text": "Preservation of the medial two lumbricals",
        "rationale": "Both wrist and elbow ulnar nerve lesions paralyse the 3rd and 4th lumbricals."
      },
      {
        "letter": "C",
        "text": "Paralysis of medial flexor digitorum profundus",
        "rationale": "In a distal wrist ulnar lesion, the medial half of FDP (digits 4 & 5) remains intact and strongly flexes the IP/DIP joints while paralysed medial lumbricals allow MCP hyperextension → prominent claw. In a proximal elbow lesion, the medial half of FDP is ALSO paralysed → no IPJ flexion → straighter digits (less claw deformity = Ulnar Paradox)."
      },
      {
        "letter": "D",
        "text": "Sparing of palmar and dorsal interossei",
        "rationale": "Both wrist and elbow ulnar nerve lesions paralyse all palmar and dorsal interossei."
      }
    ],
    "clinicalPearl": "Ulnar Paradox = Proximal (elbow) ulnar lesion looks LESS clawed than distal (wrist) lesion because medial FDP is also paralysed, removing IP joint flexion."
  },
  {
    "id": "msk_ana_l4_5_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Radial Nerve Injury in Axilla: Saturday Night Palsy",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old man falls asleep intoxicated with his right armpit hanging heavily over the back of a wooden chair (\"Saturday night palsy\").",
    "question": "The next morning, he cannot extend his right elbow against gravity and has a complete wrist drop with inability to extend his fingers, plus numbness over the posterior arm, posterior forearm, and dorsal base of the thumb. The MOST likely anatomical level of radial nerve compression is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "In the radial groove",
        "rationale": "Injury in the midshaft radial (spiral) groove causes wrist drop, but elbow extension is typically spared/may not be affected because proximal triceps branches arise above the groove."
      },
      {
        "letter": "B",
        "text": "At the lateral epicondyle",
        "rationale": "Injury at the lateral epicondyle/deep branch spares triceps elbow extension and posterior arm sensation."
      },
      {
        "letter": "C",
        "text": "At the anatomical snuff box",
        "rationale": "Injury at the anatomical snuff box affects only the superficial sensory branch of the radial nerve (no wrist drop or triceps weakness)."
      },
      {
        "letter": "D",
        "text": "In the axilla",
        "rationale": "Radial nerve injury in the axilla (Saturday night palsy or improper crutch use) is proximal to the branches supplying the triceps heads, paralysing ALL extensors of both the elbow and the wrist, with sensory loss across the posterior arm, posterior forearm, and dorsal thumb/hand."
      }
    ],
    "clinicalPearl": "Radial nerve in AXILLA (Saturday night / crutch palsy) = ALL elbow + wrist extensors paralysed; in SPIRAL GROOVE = wrist drop with elbow extension spared."
  },
  {
    "id": "msk_ana_l4_5_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Axillary Nerve Injury: Regimental Badge Area",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two days after receiving an improperly placed intramuscular injection low into the deltoid region, a 27-year-old man notices a flattened lateral shoulder contour, inability to abduct his arm between 15° and 90°, weakened lateral rotation, and a distinct patch of numbness over the lower half of the deltoid (\"regimental badge\" area).",
    "question": "The MOST likely nerve injured is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Axillary nerve",
        "rationale": "Axillary nerve (C5, C6, posterior cord) injury—from inferior shoulder dislocation, surgical neck fracture, or deltoid IM injection error—paralyses deltoid (loss of 15°–90° abduction, flat shoulder) and teres minor (weak lateral rotation) and causes sensory loss over the \"regimental badge\" area (upper lateral cutaneous nerve of arm)."
      },
      {
        "letter": "B",
        "text": "Radial nerve",
        "rationale": "Radial nerve injury produces wrist drop and posterior arm/forearm/dorsal hand sensory loss, not deltoid paralysis."
      },
      {
        "letter": "C",
        "text": "Musculocutaneous nerve",
        "rationale": "Musculocutaneous nerve injury impairs elbow flexion/supination and lateral forearm sensation."
      },
      {
        "letter": "D",
        "text": "Suprascapular nerve",
        "rationale": "Suprascapular nerve injury weakens 0–15° abduction (supraspinatus) and lateral rotation (infraspinatus) without deltoid flattening or regimental badge numbness."
      }
    ],
    "clinicalPearl": "Axillary nerve palsy (inferior dislocation, surgical neck #, IM injection error) = Flat shoulder + loss of 15°–90° abduction + \"regimental badge\" numbness."
  },
  {
    "id": "msk_ana_l4_5_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "L5 – Long Thoracic Nerve Injury",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following a radical mastectomy and chest tube insertion on the left side, a 54-year-old woman is unable to protract her left scapula and demonstrates prominent posterior winging of the scapula when leaning against a doorway. The injured nerve descends vertically down the medial wall of the axilla to supply the serratus anterior muscle.",
    "question": "The MOST accurate spinal root values of this injured nerve are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "C7, C8, and T1",
        "rationale": "The long thoracic nerve does not receive C8 or T1 roots."
      },
      {
        "letter": "B",
        "text": "C5, C6, and C7",
        "rationale": "The long thoracic nerve arises directly from the C5, C6, and C7 roots of the brachial plexus (\"C5, 6, 7 keep the wings from heaven\"), descending on the medial axillary wall to supply serratus anterior; injury during radical mastectomy, chest tube placement, or trauma causes winged scapula."
      },
      {
        "letter": "C",
        "text": "C5 and C6 only",
        "rationale": "C5 and C6 form the upper trunk (suprascapular and axillary nerves), missing the C7 contribution to the long thoracic nerve."
      },
      {
        "letter": "D",
        "text": "C8 and T1 only",
        "rationale": "C8 and T1 form the lower trunk and ulnar nerve, not the long thoracic nerve."
      }
    ],
    "clinicalPearl": "Long thoracic nerve (roots C5, C6, C7) → Serratus anterior → injured in radical mastectomy/chest tube insertion → Winged scapula."
  },
  {
    "id": "msk_ana_l4_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "(L4 – Glenohumeral Joint Stability, Abduction & Inferior Dislocation)",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the FOUR (4) main anatomical factors responsible for stabilising the glenohumeral (shoulder) joint. (2 M)\n(b) Outline the prime mover muscles for each of the THREE (3) sequential ranges of shoulder abduction: 0–15°, 15°–90°, and 90°–180°. (2 M)\n(c) Explain why inferior dislocation is a classic vulnerability of the glenohumeral joint and name the TWO (2) neurovascular structures most likely injured. (2 M)",
    "totalMarks": 5,
    "modelAnswer": "(a) Four stabilising factors of the glenohumeral joint (0.5 M each; max 2 M):\nGlenoid labrum (deepens the shallow glenoid cavity) (0.5 M).\nRotator cuff muscles (supraspinatus, infraspinatus, teres minor, subscapularis stabilising humeral head) (0.5 M).\nCapsular / extracapsular ligaments (coracohumeral, superior/middle/inferior glenohumeral, transverse humeral) (0.5 M).\nCoracoacromial arch (acromion, coracoid process, coracoacromial ligament preventing superior displacement) (0.5 M).\n(b) Three arcs of shoulder abduction (max 2 M):\n0–15°: Supraspinatus (0.5 M).\n15°–90°: Middle (acromial) fibres of deltoid (0.5 M).\n90°–180°: Scapular rotation by the combination of trapezius (0.5 M) and serratus anterior (0.5 M).\n(c) Inferior shoulder dislocation & neurovascular injury (max 2 M):\nAnatomical vulnerability (1 M): The inferior aspect of the joint capsule is the least supported part and directly overlies the quadrangular space (0.5 M + 0.5 M).\nTwo structures injured (0.5 M each; max 1 M): Axillary nerve (0.5 M) and posterior circumflex humeral artery (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l4_5_seq_1_r1",
        "label": "Glenoid labrum (deepens the shallow glenoid cavity)",
        "marks": 0.5,
        "keywords": [
          "glenoid",
          "labrum"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r2",
        "label": "Rotator cuff muscles (supraspinatus, infraspinatus, teres minor, subscapularis stabilising humeral head)",
        "marks": 0.5,
        "keywords": [
          "rotator",
          "cuff",
          "muscles"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r3",
        "label": "Capsular / extracapsular ligaments (coracohumeral, superior/middle/inferior glenohumeral, transverse humeral)",
        "marks": 0.5,
        "keywords": [
          "capsular",
          "extracapsular",
          "ligaments"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r4",
        "label": "Coracoacromial arch (acromion, coracoid process, coracoacromial ligament preventing superior displacement)",
        "marks": 0.5,
        "keywords": [
          "coracoacromial",
          "arch"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r5",
        "label": "0–15°: Supraspinatus",
        "marks": 0.5,
        "keywords": [
          "supraspinatus"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r6",
        "label": "15°–90°: Middle (acromial) fibres of deltoid",
        "marks": 0.5,
        "keywords": [
          "middle",
          "fibres",
          "deltoid"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r7",
        "label": "90°–180°: Scapular rotation by the combination of trapezius and serratus anterior",
        "marks": 0.5,
        "keywords": [
          "scapular",
          "rotation",
          "combination",
          "trapezius",
          "serratus",
          "anterior"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r8",
        "label": "Anatomical vulnerability : The inferior aspect of the joint capsule is the least supported part and directly overlies the quadrangular space",
        "marks": 1,
        "keywords": [
          "anatomical",
          "vulnerability",
          "inferior",
          "aspect",
          "joint",
          "capsule"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_1_r9",
        "label": "Two structures injured : Axillary nerve and posterior circumflex humeral artery",
        "marks": 0.5,
        "keywords": [
          "structures",
          "injured",
          "axillary",
          "nerve",
          "posterior",
          "circumflex"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "(L4 – Elbow, Radio-Ulnar & Radiocarpal Joints)",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the joint type, articulating bones/surfaces, and FOUR (4) stabilising factors of the elbow joint. (2.5 M)\n(b) Compare the superior, middle, and inferior radio-ulnar joints by stating each joint's classification and key stabilising/separating structure (annular ligament, interosseous membrane, triangular articular disc). (2 M)\n(c) Explain why the ulna does NOT participate in the radiocarpal (wrist) joint, and state the main prime movers of wrist flexion and wrist extension. (1.5 M)",
    "totalMarks": 5.25,
    "modelAnswer": "(a) Elbow joint (max 2.5 M):\nJoint type (0.5 M): Synovial hinge joint.\nArticulating surfaces (1 M): Humeroulnar (trochlea of humerus + trochlear notch of ulna) (0.5 M) and Humeroradial (capitulum of humerus + head of radius) (0.5 M).\nFour stabilising factors (0.25 M each; max 1 M): Articular capsule, ulnar collateral ligament, radial collateral ligament, and annular ligament.\n(b) Radio-ulnar joints (max 2 M):\nSuperior radio-ulnar joint (0.75 M): Synovial pivot joint; radial head rotates within the osseo-fibrous ring formed by the radial notch of the ulna and the annular ligament (¾ circle; plus quadrate ligament inferiorly).\nMiddle radio-ulnar joint (0.5 M): Fibrous joint formed by the strong interosseous membrane between radius and ulna (transmits anterior/posterior interosseous arteries).\nInferior radio-ulnar joint (0.75 M): Synovial pivot joint between head of ulna, ulnar notch of radius, and the fibrocartilage triangular articular disc (permits pronation and supination).\n(c) Radiocarpal (wrist) joint exclusion of ulna & prime movers (max 1.5 M):\nExclusion of ulna (0.5 M): The triangular fibrocartilage articular disc lies below the head of the ulna, separating the ulna from the carpal bones (scaphoid, lunate, triquetrum) so the ulna does not participate in the radiocarpal joint.\nMain wrist flexors (0.5 M): Flexor carpi radialis (FCR), flexor carpi ulnaris (FCU), and palmaris longus.\nMain wrist extensors (0.5 M): Extensor carpi radialis longus (ECRL), extensor carpi radialis brevis (ECRB), and extensor carpi ulnaris (ECU).",
    "rubric": [
      {
        "id": "msk_ana_l4_5_seq_2_r1",
        "label": "Joint type : Synovial hinge joint.",
        "marks": 0.5,
        "keywords": [
          "joint",
          "type",
          "synovial",
          "hinge"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r2",
        "label": "Articulating surfaces : Humeroulnar (trochlea of humerus + trochlear notch of ulna) and Humeroradial (capitulum of humerus + head of radius)",
        "marks": 1,
        "keywords": [
          "articulating",
          "surfaces",
          "humeroulnar",
          "humeroradial"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r3",
        "label": "Four stabilising factors : Articular capsule, ulnar collateral ligament, radial collateral ligament, and annular ligament.",
        "marks": 0.25,
        "keywords": [
          "four",
          "stabilising",
          "factors",
          "articular",
          "capsule",
          "ulnar"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r4",
        "label": "Superior radio-ulnar joint : Synovial pivot joint; radial head rotates within the osseo-fibrous ring formed by the radial notch of the ulna ",
        "marks": 0.75,
        "keywords": [
          "superior",
          "radio-ulnar",
          "joint",
          "synovial",
          "pivot",
          "radial"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r5",
        "label": "Middle radio-ulnar joint : Fibrous joint formed by the strong interosseous membrane between radius and ulna (transmits anterior/posterior in",
        "marks": 0.5,
        "keywords": [
          "middle",
          "radio-ulnar",
          "joint",
          "fibrous",
          "formed",
          "strong"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r6",
        "label": "Inferior radio-ulnar joint : Synovial pivot joint between head of ulna, ulnar notch of radius, and the fibrocartilage triangular articular d",
        "marks": 0.75,
        "keywords": [
          "inferior",
          "radio-ulnar",
          "joint",
          "synovial",
          "pivot",
          "between"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r7",
        "label": "Exclusion of ulna : The triangular fibrocartilage articular disc lies below the head of the ulna, separating the ulna from the carpal bones ",
        "marks": 0.5,
        "keywords": [
          "exclusion",
          "ulna",
          "triangular",
          "fibrocartilage",
          "articular",
          "disc"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r8",
        "label": "Main wrist flexors : Flexor carpi radialis (FCR), flexor carpi ulnaris (FCU), and palmaris longus.",
        "marks": 0.5,
        "keywords": [
          "main",
          "wrist",
          "flexors",
          "flexor",
          "carpi",
          "radialis"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_2_r9",
        "label": "Main wrist extensors : Extensor carpi radialis longus (ECRL), extensor carpi radialis brevis (ECRB), and extensor carpi ulnaris (ECU).",
        "marks": 0.5,
        "keywords": [
          "main",
          "wrist",
          "extensors",
          "extensor",
          "carpi",
          "radialis"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "(L5 – Brachial Plexus Trunk Lesions: Erb-Duchenne vs. Klumpke-Dejerine)",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Compare Erb-Duchenne palsy and Klumpke-Dejerine palsy under the following FOUR (4) headings:\n(a) Brachial plexus trunk and spinal roots affected (1 M)\n(b) Common mechanism/cause of injury (1 M)\n(c) Characteristic limb/hand deformity and key motor deficits (2.5 M)\n(d) Distribution of cutaneous sensory loss (1.5 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Trunk & roots affected (0.5 M each; max 1 M):\nErb-Duchenne palsy: Upper trunk — C5 and C6 roots (Erb's point) (0.5 M).\nKlumpke-Dejerine palsy: Lower trunk — C8 and T1 roots (0.5 M).\n(b) Mechanism / cause of injury (0.5 M each; max 1 M):\nErb-Duchenne palsy: Undue separation of the head from the shoulder (birth injury / fall on the shoulder) (0.5 M).\nKlumpke-Dejerine palsy: Undue abduction (hyperabduction) of the arm (birth injury / catching an overhead support during a fall) (0.5 M).\n(c) Deformity & motor deficits (max 2.5 M):\nErb-Duchenne palsy (1.25 M): \"Waiter's tip\" position — arm adducted and medially rotated, lost rounded shoulder contour (deltoid paralysed), elbow extended and forearm pronated, wrist flexed (due to paralysis of shoulder abductors/lateral rotators, elbow flexors/supinators, and wrist extensors).\nKlumpke-Dejerine palsy (1.25 M): \"True claw hand\" affecting all 20 intrinsic hand muscles (lumbricals + interossei → extended MCP joints, flexed IP joints), inability to oppose the thumb, and atrophy of BOTH thenar and hypothenar eminences.\n(d) Sensory loss (0.75 M each; max 1.5 M):\nErb-Duchenne palsy: Loss of sensation on the lateral and posterior aspect of the arm and forearm (0.75 M).\nKlumpke-Dejerine palsy: Loss of sensation on the medial side of the arm and forearm and the palmar aspect of the hand (0.75 M).",
    "rubric": [
      {
        "id": "msk_ana_l4_5_seq_3_r1",
        "label": "Erb-Duchenne palsy: Upper trunk — C5 and C6 roots (Erb's point)",
        "marks": 0.5,
        "keywords": [
          "erb-duchenne",
          "palsy",
          "upper",
          "trunk",
          "roots"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r2",
        "label": "Klumpke-Dejerine palsy: Lower trunk — C8 and T1 roots",
        "marks": 0.5,
        "keywords": [
          "klumpke-dejerine",
          "palsy",
          "lower",
          "trunk",
          "roots"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r3",
        "label": "Erb-Duchenne palsy: Undue separation of the head from the shoulder (birth injury / fall on the shoulder)",
        "marks": 0.5,
        "keywords": [
          "erb-duchenne",
          "palsy",
          "undue",
          "separation",
          "head",
          "shoulder"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r4",
        "label": "Klumpke-Dejerine palsy: Undue abduction (hyperabduction) of the arm (birth injury / catching an overhead support during a fall)",
        "marks": 0.5,
        "keywords": [
          "klumpke-dejerine",
          "palsy",
          "undue",
          "abduction"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r5",
        "label": "Erb-Duchenne palsy : \"Waiter's tip\" position — arm adducted and medially rotated, lost rounded shoulder contour (deltoid paralysed), elbow e",
        "marks": 1.25,
        "keywords": [
          "erb-duchenne",
          "palsy",
          "waiter",
          "position",
          "adducted",
          "medially"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r6",
        "label": "Klumpke-Dejerine palsy : \"True claw hand\" affecting all 20 intrinsic hand muscles (lumbricals + interossei → extended MCP joints, flexed IP ",
        "marks": 1.25,
        "keywords": [
          "klumpke-dejerine",
          "palsy",
          "claw",
          "hand",
          "affecting",
          "intrinsic"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r7",
        "label": "Erb-Duchenne palsy: Loss of sensation on the lateral and posterior aspect of the arm and forearm",
        "marks": 0.75,
        "keywords": [
          "erb-duchenne",
          "palsy",
          "loss",
          "sensation",
          "lateral",
          "posterior"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_3_r8",
        "label": "Klumpke-Dejerine palsy: Loss of sensation on the medial side of the arm and forearm and the palmar aspect of the hand",
        "marks": 0.75,
        "keywords": [
          "klumpke-dejerine",
          "palsy",
          "loss",
          "sensation",
          "medial",
          "side"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "(L5 – Median Nerve & Ulnar Nerve Lesions: Wrist vs. Elbow)",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare a median nerve injury at the wrist (carpal tunnel syndrome) versus at the elbow in terms of hand deformity, muscles affected/spared, and palmar cutaneous sensation. (3 M)\n(b) Explain the anatomical basis of the \"Ulnar Paradox\" by contrasting an ulnar nerve lesion at the wrist versus at the elbow. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Median nerve injury: Wrist vs. Elbow (1.5 M each; max 3 M):\nAt the wrist (carpal tunnel) (1.5 M): Affects the 5 median hand muscles (APB, FPB, OP, lateral 2 lumbricals) → thenar atrophy (\"Ape hand\" deformity, thumb adducted/extended, loss of opposition) (0.5 M); forearm flexors (FPL, FDS, lateral 2 FDP) are preserved (0.5 M); sensation lost over palmar and upper dorsal lateral 3½ digits, while lateral ⅔ of palm is PRESERVED (palmar cutaneous branch runs superficial to flexor retinaculum) (0.5 M).\nAt the elbow (1.5 M): Paralyses ALL median-supplied muscles of BOTH forearm and hand (0.5 M) → unable to make a fist with index and middle fingers remaining extended (\"Benediction hand\" / pointing finger) (0.5 M); sensory loss affects lateral ⅔ of the palm AND palmar/upper dorsal lateral 3½ digits (0.5 M).\n(b) Ulnar Paradox: Wrist vs. Elbow (max 3 M):\nDefinition (0.5 M): A distal ulnar nerve lesion (at the wrist) produces a MORE prominent/worse claw hand deformity than a proximal lesion (at the elbow).\nUlnar injury at the wrist (1.25 M): Paralyses the 15 intrinsic hand muscles (including medial 2 lumbricals → MCP hyperextension of digits 4 & 5, plus hypothenar/interossei wasting) (0.5 M), while the medial half of flexor digitorum profundus (FDP to digits 4 & 5) remains INTACT, pulling the IP/DIP joints into strong flexion → prominent ulnar claw hand (0.75 M).\nUlnar injury at the elbow (1.25 M): Paralyses BOTH the intrinsic hand muscles (lumbricals/interossei) AND the medial half of FDP (digits 4 & 5) (0.5 M) → loss of IP/DIP joint flexion produces straighter 4th and 5th fingers → LESS prominent claw deformity (0.75 M).",
    "rubric": [
      {
        "id": "msk_ana_l4_5_seq_4_r1",
        "label": "At the wrist (carpal tunnel) : Affects the 5 median hand muscles (APB, FPB, OP, lateral 2 lumbricals) → thenar atrophy (\"Ape hand\" deformity",
        "marks": 1.5,
        "keywords": [
          "wrist",
          "affects",
          "median",
          "hand",
          "muscles",
          "thenar"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_4_r2",
        "label": "At the elbow : Paralyses ALL median-supplied muscles of BOTH forearm and hand → unable to make a fist with index and middle fingers remainin",
        "marks": 1.5,
        "keywords": [
          "elbow",
          "paralyses",
          "median-supplied",
          "muscles",
          "forearm",
          "hand"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_4_r3",
        "label": "Definition : A distal ulnar nerve lesion (at the wrist) produces a MORE prominent/worse claw hand deformity than a proximal lesion (at the e",
        "marks": 0.5,
        "keywords": [
          "definition",
          "distal",
          "ulnar",
          "nerve",
          "lesion",
          "produces"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_4_r4",
        "label": "Ulnar injury at the wrist : Paralyses the 15 intrinsic hand muscles (including medial 2 lumbricals → MCP hyperextension of digits 4 & 5, plu",
        "marks": 1.25,
        "keywords": [
          "ulnar",
          "injury",
          "wrist",
          "paralyses",
          "intrinsic",
          "hand"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_4_r5",
        "label": "Ulnar injury at the elbow : Paralyses BOTH the intrinsic hand muscles (lumbricals/interossei) AND the medial half of FDP (digits 4 & 5) → lo",
        "marks": 1.25,
        "keywords": [
          "ulnar",
          "injury",
          "elbow",
          "paralyses",
          "intrinsic",
          "hand"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l4_5_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-joints-nerve-lesions-of-the-upper-limb",
    "lectureTitle": "L4–L5: Joints & Nerve Lesions of the Upper Limb",
    "title": "(L5 – Radial, Axillary & Long Thoracic Nerve Lesions)",
    "sourceTag": "UiTM MSK · ANA L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast radial nerve injury in the axilla (Saturday night / crutch palsy) versus in the spiral (radial) groove of the humerus regarding elbow extension, wrist extension, and sensory loss. (2.5 M)\n(b) State THREE (3) causes of axillary nerve injury and describe its classic motor and sensory clinical findings. (2 M)\n(c) State TWO (2) surgical/traumatic causes of long thoracic nerve injury and describe its clinical presentation. (1.5 M)",
    "totalMarks": 4.75,
    "modelAnswer": "(a) Radial nerve injury: Axilla vs. Spiral groove (max 2.5 M):\nIn the axilla (Saturday night / crutch palsy) (1.25 M): Paralyses ALL extensors of BOTH the elbow (triceps) AND the wrist (wrist drop) (0.75 M); sensory loss involves posterior arm, posterior forearm, and dorsal surface of base of thumb/hand (0.5 M).\nIn the radial/spiral groove (midshaft humeral fracture) (1.25 M): Paralyses wrist/finger extensors causing wrist drop, whereas elbow extension (triceps) may NOT be affected/spared (0.75 M); sensory loss affects dorsal aspect of base of thumb (variable posterior forearm) (0.5 M).\n(b) Axillary nerve injury (max 2 M):\nThree causes (0.25 M each; max 0.75 M; credit 1 M for all 3): (1) Inferior dislocation of shoulder joint, (2) Fracture of surgical neck of humerus, (3) Error in intramuscular injection into deltoid muscle (1 M for all 3; 0.5 M for 2).\nMotor & sensory presentation (1 M): Deltoid paralysis → loss of arm abduction from 15°–90° and flattened shoulder contour (+ teres minor weakness in lateral rotation) (0.5 M); sensory loss over the lateral shoulder / lower half of deltoid (\"regimental badge\" area) (0.5 M).\n(c) Long thoracic nerve injury (max 1.5 M):\nTwo causes (0.5 M each; any 2; max 1 M): Radical mastectomy, chest tube insertion, direct trauma or stretch injury.\nClinical presentation (0.5 M): Paralysis of serratus anterior → inability to protract the scapula and winging of the scapula.",
    "rubric": [
      {
        "id": "msk_ana_l4_5_seq_5_r1",
        "label": "In the axilla (Saturday night / crutch palsy) : Paralyses ALL extensors of BOTH the elbow (triceps) AND the wrist (wrist drop) ; sensory los",
        "marks": 1.25,
        "keywords": [
          "axilla",
          "paralyses",
          "extensors",
          "elbow",
          "wrist",
          "sensory"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_5_r2",
        "label": "In the radial/spiral groove (midshaft humeral fracture) : Paralyses wrist/finger extensors causing wrist drop, whereas elbow extension (tric",
        "marks": 1.25,
        "keywords": [
          "radial",
          "spiral",
          "groove",
          "paralyses",
          "wrist",
          "finger"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_5_r3",
        "label": "Three causes : (1) Inferior dislocation of shoulder joint, (2) Fracture of surgical neck of humerus, (3) Error in intramuscular injection in",
        "marks": 0.25,
        "keywords": [
          "three",
          "causes",
          "inferior",
          "dislocation",
          "shoulder",
          "joint"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_5_r4",
        "label": "Motor & sensory presentation : Deltoid paralysis → loss of arm abduction from 15°–90° and flattened shoulder contour (+ teres minor weakness",
        "marks": 1,
        "keywords": [
          "motor",
          "sensory",
          "presentation",
          "deltoid",
          "paralysis",
          "loss"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_5_r5",
        "label": "Two causes : Radical mastectomy, chest tube insertion, direct trauma or stretch injury.",
        "marks": 0.5,
        "keywords": [
          "causes",
          "radical",
          "mastectomy",
          "chest",
          "tube",
          "insertion"
        ]
      },
      {
        "id": "msk_ana_l4_5_seq_5_r6",
        "label": "Clinical presentation : Paralysis of serratus anterior → inability to protract the scapula and winging of the scapula.",
        "marks": 0.5,
        "keywords": [
          "clinical",
          "presentation",
          "paralysis",
          "serratus",
          "anterior",
          "inability"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Hip Bone, Sciatic Foramina & Gluteal Muscles",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the hip bone (os coxae), sciatic foramina, and gluteal muscles:",
    "statements": [
      {
        "id": "msk_ana_l6_7_mtf_1_a",
        "label": "A",
        "text": "The ilium, ischium, and pubis meet at the acetabulum, and the ischial spine separates the greater and lesser sciatic notches.",
        "isTrue": true,
        "rationale": "Each hip bone comprises the superior ilium, posteroinferior ischium, and anteroinferior pubis fusing at the acetabulum; the pointed ischial spine divides the greater and lesser sciatic notches."
      },
      {
        "id": "msk_ana_l6_7_mtf_1_b",
        "label": "B",
        "text": "The sacrotuberous and sacrospinous ligaments convert the greater and lesser sciatic notches into the greater and lesser sciatic foramina.",
        "isTrue": true,
        "rationale": "The sacrotuberous and sacrospinous ligaments enclose the notches to form the greater and lesser sciatic foramina."
      },
      {
        "id": "msk_ana_l6_7_mtf_1_c",
        "label": "C",
        "text": "The piriformis muscle, sciatic nerve, and superior and inferior gluteal vessels exit the pelvis through the lesser sciatic foramen.",
        "isTrue": false,
        "trapWord": "lesser sciatic foramen",
        "rationale": "Piriformis, sciatic nerve, and superior/inferior gluteal vessels exit through the GREATER sciatic foramen; the lesser sciatic foramen transmits the obturator internus tendon, nerve to obturator internus, pudendal nerve, and internal pudendal vessels."
      },
      {
        "id": "msk_ana_l6_7_mtf_1_d",
        "label": "D",
        "text": "Gluteus maximus is supplied by the inferior gluteal nerve (L5, S1, S2), whereas gluteus medius, gluteus minimus, and tensor fasciae latae are supplied by the superior gluteal nerve (L4, L5, S1).",
        "isTrue": true,
        "rationale": "Gluteus maximus is uniquely supplied by the inferior gluteal nerve, while gluteus medius, minimus, and TFL share the superior gluteal nerve."
      },
      {
        "id": "msk_ana_l6_7_mtf_1_e",
        "label": "E",
        "text": "Gluteus medius and gluteus minimus abduct the hip joint and keep the pelvis level when the opposite lower limb is elevated.",
        "isTrue": true,
        "rationale": "Gluteus medius and minimus abduct and (anteriorly) medially rotate the hip while stabilising the pelvis level during single-leg stance."
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Femur & Thigh Compartments",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning the femur and fascial compartments of the thigh:",
    "statements": [
      {
        "id": "msk_ana_l6_7_mtf_2_a",
        "label": "A",
        "text": "The fovea capitis on the femoral head attaches the ligamentum teres, while the lesser trochanter provides attachment for the iliopsoas muscle.",
        "isTrue": true,
        "rationale": "The fovea capitis anchors ligamentum teres, greater trochanter attaches gluteus medius/minimus/piriformis, and lesser trochanter attaches iliopsoas."
      },
      {
        "id": "msk_ana_l6_7_mtf_2_b",
        "label": "B",
        "text": "Three intermuscular septa from the fascia lata attach to the linea aspera, dividing the thigh into anterior (femoral nerve), medial (obturator nerve), and posterior (sciatic nerve) compartments.",
        "isTrue": true,
        "rationale": "Medial, lateral, and posterior intermuscular septa attach to the linea aspera and supracondylar ridges to form the 3 thigh compartments (anterior: knee extensors/hip flexors; medial: hip adductors; posterior: hamstrings)."
      },
      {
        "id": "msk_ana_l6_7_mtf_2_c",
        "label": "C",
        "text": "The short head of biceps femoris is innervated by the common fibular division of the sciatic nerve, whereas the long head, semitendinosus, and semimembranosus are supplied by the tibial division.",
        "isTrue": true,
        "rationale": "All true hamstrings (semitendinosus, semimembranosus, long head of biceps femoris) are supplied by the tibial division of the sciatic nerve, EXCEPT the short head of biceps femoris (common fibular division)."
      },
      {
        "id": "msk_ana_l6_7_mtf_2_d",
        "label": "D",
        "text": "Adductor magnus is innervated exclusively by the obturator nerve across both its adductor and hamstring parts.",
        "isTrue": false,
        "trapWord": "exclusively by the obturator nerve",
        "rationale": "Adductor magnus has dual innervation—its adductor part is supplied by the obturator nerve (L2–L4), while its hamstring part (inserting into the adductor tubercle) is supplied by the TIBIAL part of the sciatic nerve (L4)."
      },
      {
        "id": "msk_ana_l6_7_mtf_2_e",
        "label": "E",
        "text": "Sartorius arises from the anterior superior iliac spine (ASIS) and flexes, abducts, and laterally rotates the hip while flexing the knee.",
        "isTrue": true,
        "rationale": "Sartorius (femoral nerve, L2–L3) runs from ASIS to the superior medial tibia, flexing/abducting/laterally rotating the hip and flexing the knee."
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Femoral Triangle, Femoral Sheath & Clinical Anatomy",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the femoral triangle and femoral sheath:",
    "statements": [
      {
        "id": "msk_ana_l6_7_mtf_3_a",
        "label": "A",
        "text": "The femoral triangle is bounded superiorly by the inguinal ligament, laterally by the medial border of sartorius, and medially by the medial border of adductor longus.",
        "isTrue": true,
        "rationale": "The femoral triangle sits in the superoanterior upper ⅓ of the thigh, with its apex where sartorius and adductor longus meet."
      },
      {
        "id": "msk_ana_l6_7_mtf_3_b",
        "label": "B",
        "text": "From medial to lateral, the floor of the femoral triangle is formed by adductor longus, pectineus, and iliopsoas.",
        "isTrue": true,
        "rationale": "Floor from medial to lateral = Adductor longus → Pectineus → Iliopsoas; roof = skin, superficial fascia, and fascia lata containing the saphenous opening."
      },
      {
        "id": "msk_ana_l6_7_mtf_3_c",
        "label": "C",
        "text": "The femoral nerve lies inside the lateral compartment of the femoral sheath alongside the femoral artery.",
        "isTrue": false,
        "trapWord": "inside the lateral compartment of the femoral sheath",
        "rationale": "The femoral nerve lies OUTSIDE the femoral sheath (lateral to it); the lateral compartment of the sheath contains the femoral artery and femoral branch of the genitofemoral nerve."
      },
      {
        "id": "msk_ana_l6_7_mtf_3_d",
        "label": "D",
        "text": "The medial compartment of the femoral sheath is the femoral canal, containing fat and deep inguinal lymph nodes, with the femoral ring as its upper opening.",
        "isTrue": true,
        "rationale": "The funnel-shaped femoral sheath is divided by 2 fibrous septa into 3 compartments: lateral (femoral artery + femoral branch of GFN), intermediate (femoral vein), and medial (femoral canal with fat/lymph nodes, opening superiorly at the femoral ring)."
      },
      {
        "id": "msk_ana_l6_7_mtf_3_e",
        "label": "E",
        "text": "A femoral hernia is a protrusion of abdominal contents such as intestine or fat through the femoral canal.",
        "isTrue": true,
        "rationale": "Abdominal contents can herniate through the femoral ring into the femoral canal, producing a femoral hernia below the inguinal ligament."
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Leg Bones, Compartments & Popliteal Fossa",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning the bones and muscles of the leg and the popliteal fossa:",
    "statements": [
      {
        "id": "msk_ana_l6_7_mtf_4_a",
        "label": "A",
        "text": "The patella is a triangular sesamoid bone whose superior base receives the quadriceps tendon and whose inferior apex connects to the tibial tuberosity via the patellar ligament.",
        "isTrue": true,
        "rationale": "The patella sits anterior to the knee joint, articulating posteriorly via medial and lateral facets with the femoral condyles."
      },
      {
        "id": "msk_ana_l6_7_mtf_4_b",
        "label": "B",
        "text": "The anterior leg compartment dorsiflexes the ankle (deep fibular nerve), the lateral compartment everts the foot (superficial fibular nerve), and the posterior compartments plantarflex the ankle (tibial nerve).",
        "isTrue": true,
        "rationale": "The 3 intermuscular septa + interosseous membrane divide the leg into 4 compartments with these exact nerve-action pairings."
      },
      {
        "id": "msk_ana_l6_7_mtf_4_c",
        "label": "C",
        "text": "Popliteus unlocks the extended knee by rotating the femur 5° on a fixed tibia and is innervated by the tibial nerve.",
        "isTrue": true,
        "rationale": "Popliteus (deep posterior compartment, tibial nerve L4–S1) weakly flexes and unlocks the knee (5° lateral rotation of femur on fixed tibia, or medial rotation of unplanted tibia)."
      },
      {
        "id": "msk_ana_l6_7_mtf_4_d",
        "label": "D",
        "text": "The superolateral border of the popliteal fossa is formed by semimembranosus and semitendinosus, and the superomedial border by biceps femoris.",
        "isTrue": false,
        "trapWord": "superolateral... semimembranosus\", \"superomedial... biceps femoris",
        "rationale": "The borders are reversed—SUPEROLATERAL border is biceps femoris, and SUPEROMEDIAL border is semimembranosus and semitendinosus."
      },
      {
        "id": "msk_ana_l6_7_mtf_4_e",
        "label": "E",
        "text": "A popliteal artery diameter ≥15 mm defines a popliteal artery aneurysm, whereas a synovial fluid-filled posterior knee swelling is a Baker's (popliteal) cyst.",
        "isTrue": true,
        "rationale": "Normal popliteal artery diameter is <15 mm (aneurysm ≥15 mm); Baker's cyst is a posterior synovial fluid collection in the popliteal fossa."
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Foot Bones & Arches of the Foot",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the arches of the foot and their stability:",
    "statements": [
      {
        "id": "msk_ana_l6_7_mtf_5_a",
        "label": "A",
        "text": "The medial longitudinal arch is the highest and most significant arch, composed of the calcaneus, talus, navicular, 3 cuneiforms, and 1st–3rd metatarsals.",
        "isTrue": true,
        "rationale": "The medial longitudinal arch plays the primary role in shock absorption, flexibility, and weight distribution."
      },
      {
        "id": "msk_ana_l6_7_mtf_5_b",
        "label": "B",
        "text": "The cuboid bone acts as the anatomical keystone of the medial longitudinal arch.",
        "isTrue": false,
        "trapWord": "cuboid bone",
        "rationale": "The TALAR HEAD (not the cuboid) is the keystone of the medial longitudinal arch; the cuboid is part of the lateral longitudinal arch."
      },
      {
        "id": "msk_ana_l6_7_mtf_5_c",
        "label": "C",
        "text": "The lateral longitudinal arch is lower and formed by the calcaneus, cuboid, and 4th–5th metatarsal bones.",
        "isTrue": true,
        "rationale": "The lateral longitudinal arch is lower and less prominent, providing lateral stability and side-to-side balance."
      },
      {
        "id": "msk_ana_l6_7_mtf_5_d",
        "label": "D",
        "text": "Dynamic muscular support for the medial longitudinal arch includes the tendons of tibialis anterior, tibialis posterior, and fibularis (peroneus) longus.",
        "isTrue": true,
        "rationale": "Tibialis anterior, tibialis posterior, fibularis longus (along with FHL and FDL) actively support the medial longitudinal arch."
      },
      {
        "id": "msk_ana_l6_7_mtf_5_e",
        "label": "E",
        "text": "The anterior transverse arch is formed by the heads of the metatarsals, while the posterior transverse arch is formed by the tarsal and metatarsal bones.",
        "isTrue": true,
        "rationale": "The transverse arch spans the midfoot in anterior (metatarsal heads) and posterior (cuneiforms, cuboid, metatarsal bases) segments."
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Greater vs. Lesser Sciatic Foramen",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During pelvic cadaveric dissection, a medical student traces the pudendal nerve and internal pudendal vessels as they exit the pelvis via the greater sciatic foramen, curve around the ischial spine and sacrospinous ligament, and re-enter the perineum alongside the tendon of obturator internus and its nerve.",
    "question": "The MOST likely opening transmitting the obturator internus tendon and pudendal neurovascular bundle is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Greater sciatic foramen",
        "rationale": "The greater sciatic foramen transmits piriformis, sciatic nerve, posterior cutaneous nerve of thigh, superior/inferior gluteal neurovascular bundles, and pudendal structures exiting the pelvis, NOT the obturator internus tendon."
      },
      {
        "letter": "B",
        "text": "Obturator foramen",
        "rationale": "The obturator foramen is covered by the obturator membrane and transmits the obturator nerve and vessels to the medial thigh."
      },
      {
        "letter": "C",
        "text": "Lesser sciatic foramen",
        "rationale": "The lesser sciatic foramen (bounded by the sacrotuberous and sacrospinous ligaments below the ischial spine) transmits the tendon of obturator internus, nerve to obturator internus, pudendal nerve, and internal pudendal artery and vein."
      },
      {
        "letter": "D",
        "text": "Femoral ring",
        "rationale": "The femoral ring is the superior opening of the femoral canal in the anterior thigh."
      }
    ],
    "clinicalPearl": "Lesser sciatic foramen transmits four key structures: Obturator internus tendon, Nerve to obturator internus, Pudendal nerve, and Internal pudendal vessels."
  },
  {
    "id": "msk_ana_l6_7_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Superior Gluteal Nerve Injury",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old patient receives a misplaced intramuscular injection into the superomedial gluteal region rather than the safe superolateral quadrant. On follow-up, he exhibits marked weakness in hip abduction and his pelvis drops toward the contralateral side whenever he lifts the opposite foot off the ground.",
    "question": "The MOST likely nerve injured supplying gluteus medius and gluteus minimus is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Pudendal nerve",
        "rationale": "The pudendal nerve supplies the perineum, not the gluteal abductors."
      },
      {
        "letter": "B",
        "text": "Obturator nerve",
        "rationale": "The obturator nerve supplies the medial thigh adductors."
      },
      {
        "letter": "C",
        "text": "Inferior gluteal nerve",
        "rationale": "The inferior gluteal nerve (L5, S1, S2) supplies gluteus maximus (hip extension from seated position), not gluteus medius/minimus."
      },
      {
        "letter": "D",
        "text": "Superior gluteal nerve",
        "rationale": "The superior gluteal nerve (L4, L5, S1) innervates gluteus medius, gluteus minimus, and tensor fasciae latae; gluteus medius and minimus abduct the hip and keep the pelvis level when the opposite limb is elevated."
      }
    ],
    "clinicalPearl": "Superior gluteal nerve (L4–S1) → Gluteus medius, minimus & TFL → keeps the pelvis level during single-leg stance."
  },
  {
    "id": "msk_ana_l6_7_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Gluteus Maximus & Inferior Gluteal Nerve",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old man recovering from a posterior pelvic fracture complains of severe difficulty rising from a seated position and climbing stairs, with marked weakness of hip extension from a flexed position. Hip abduction and pelvic levelling while standing on one leg remain completely normal.",
    "question": "The MOST likely muscle and nerve affected are:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Gluteus maximus and inferior gluteal nerve",
        "rationale": "Gluteus maximus (supplied by the inferior gluteal nerve, L5, S1, S2) is the powerful hip extensor between flexed and standing positions, assisting in rising from a sitting position and lateral hip rotation."
      },
      {
        "letter": "B",
        "text": "Iliopsoas and femoral nerve",
        "rationale": "Iliopsoas is the prime hip FLEXOR, not extensor."
      },
      {
        "letter": "C",
        "text": "Gluteus medius and superior gluteal nerve",
        "rationale": "Gluteus medius and the superior gluteal nerve control hip abduction and pelvic levelling, which are normal here."
      },
      {
        "letter": "D",
        "text": "Piriformis and sciatic nerve",
        "rationale": "Piriformis (S1, S2) laterally rotates the extended hip and stabilises the femoral head, not primary power extension from sitting."
      }
    ],
    "clinicalPearl": "Difficulty rising from a chair / climbing stairs = Gluteus maximus weakness = Inferior gluteal nerve (L5, S1, S2)."
  },
  {
    "id": "msk_ana_l6_7_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Femur Lesser Trochanter & Iliopsoas",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 17-year-old sprinter feels a sudden sharp groin pull during an explosive block start. A hip radiograph reveals an avulsion fracture of the small posteromedial bony prominence at the junction of the femoral neck and shaft (lesser trochanter).",
    "question": "The MOST likely hip flexor muscle inserting into the lesser trochanter is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Gluteus medius",
        "rationale": "Gluteus medius inserts into the lateral surface of the GREATER trochanter."
      },
      {
        "letter": "B",
        "text": "Iliopsoas",
        "rationale": "The lesser trochanter on the posteromedial proximal femur is the insertion site of the iliopsoas muscle (psoas major + iliacus), the chief flexor of the hip joint."
      },
      {
        "letter": "C",
        "text": "Piriformis",
        "rationale": "Piriformis inserts into the superior border of the GREATER trochanter."
      },
      {
        "letter": "D",
        "text": "Quadratus femoris",
        "rationale": "Quadratus femoris inserts into the quadrate tubercle on the intertrochanteric crest."
      }
    ],
    "clinicalPearl": "Lesser trochanter = Iliopsoas insertion (prime hip flexor); Greater trochanter = Gluteus medius, minimus, piriformis, obturator internus."
  },
  {
    "id": "msk_ana_l6_7_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Short Head of Biceps Femoris Innervation",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old patient suffers a penetrating injury in the posterior thigh that selectively damages the common fibular division of the sciatic nerve while completely sparing the tibial division.",
    "question": "The MOST likely posterior thigh (hamstring) muscle paralysed by this isolated common fibular division injury is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Semitendinosus",
        "rationale": "Semitendinosus is innervated by the tibial division of the sciatic nerve."
      },
      {
        "letter": "B",
        "text": "Semimembranosus",
        "rationale": "Semimembranosus is innervated by the tibial division of the sciatic nerve."
      },
      {
        "letter": "C",
        "text": "Short head of biceps femoris",
        "rationale": "The short head of biceps femoris (arising from the linea aspera and lateral supracondylar line) is the ONLY posterior thigh muscle innervated by the common fibular division of the sciatic nerve (L5, S1, S2)."
      },
      {
        "letter": "D",
        "text": "Long head of biceps femoris",
        "rationale": "The long head of biceps femoris (arising from the ischial tuberosity) is innervated by the tibial division of the sciatic nerve."
      }
    ],
    "clinicalPearl": "Every posterior thigh hamstring muscle is innervated by the tibial division of the sciatic nerve EXCEPT the short head of biceps femoris (common fibular division)."
  },
  {
    "id": "msk_ana_l6_7_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Adductor Magnus Dual Innervation",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an anatomy spotter exam, a pin is placed on the large medial-compartment thigh muscle whose posterior \"hamstring part\" originates from the ischial tuberosity, inserts onto the adductor tubercle of the femur, and acts to extend the hip joint. Unlike its anterior adductor part, this hamstring part is not supplied by the obturator nerve.",
    "question": "The MOST likely nerve supplying the hamstring part of adductor magnus is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Common fibular nerve",
        "rationale": "The common fibular nerve supplies the short head of biceps femoris, not adductor magnus."
      },
      {
        "letter": "B",
        "text": "Obturator nerve",
        "rationale": "The obturator nerve (L2, L3, L4) supplies the adductor part of adductor magnus (and adductor longus, brevis, gracilis, obturator externus), not its hamstring part."
      },
      {
        "letter": "C",
        "text": "Femoral nerve",
        "rationale": "The femoral nerve supplies the anterior compartment of the thigh (quadriceps, sartorius, iliacus, pectineus)."
      },
      {
        "letter": "D",
        "text": "Tibial division of sciatic nerve",
        "rationale": "The hamstring part of adductor magnus (ischial tuberosity → adductor tubercle) is supplied by the tibial part of the sciatic nerve (L4) and extends the hip."
      }
    ],
    "clinicalPearl": "Adductor magnus has dual innervation: Adductor part = Obturator nerve; Hamstring part (to adductor tubercle) = Tibial division of sciatic nerve."
  },
  {
    "id": "msk_ana_l6_7_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Femoral Triangle & Femoral Sheath Exclusion",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Before performing ultrasound-guided femoral venous catheterisation in the femoral triangle, a house officer identifies the funnel-shaped femoral sheath enclosing the proximal femoral vessels in three fascial compartments (lateral, intermediate, medial). One major neurovascular structure of the femoral triangle lies strictly OUTSIDE this sheath.",
    "question": "The MOST likely structure lying OUTSIDE the femoral sheath is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Femoral nerve",
        "rationale": "The femoral nerve lies in the femoral triangle lateral to the femoral sheath and is NOT enclosed within it (mnemonic from lateral to medial: NAVEL — Nerve outside, Artery–Vein–Empty space/Lymphatics inside sheath)."
      },
      {
        "letter": "B",
        "text": "Femoral artery",
        "rationale": "The femoral artery (with the femoral branch of the genitofemoral nerve) occupies the lateral compartment of the femoral sheath."
      },
      {
        "letter": "C",
        "text": "Femoral vein",
        "rationale": "The femoral vein occupies the intermediate compartment of the femoral sheath."
      },
      {
        "letter": "D",
        "text": "Deep inguinal lymph node",
        "rationale": "Deep inguinal lymph nodes and fat occupy the medial compartment (femoral canal) of the femoral sheath."
      }
    ],
    "clinicalPearl": "Inside the femoral sheath (lateral → medial): Femoral artery (+ femoral branch of GFN), Femoral vein, Femoral canal (fat & lymph nodes); the Femoral nerve lies OUTSIDE."
  },
  {
    "id": "msk_ana_l6_7_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L6 – Femoral Hernia & Femoral Canal",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old woman presents to the surgical clinic with an irreducible, tender swelling in the superomedial thigh just inferior to the inguinal ligament and medial to the femoral vein pulsation. Surgical exploration confirms a loop of intestine protruding from the abdomen through the femoral ring into the medial compartment of the femoral sheath.",
    "question": "The MOST likely anatomical passage containing this hernia is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Intermediate sheath compartment",
        "rationale": "The intermediate compartment is occupied by the femoral vein."
      },
      {
        "letter": "B",
        "text": "Femoral canal",
        "rationale": "A femoral hernia protrudes through the femoral ring (upper opening) into the femoral canal—the medial compartment of the femoral sheath normally containing only loose fat and lymph nodes."
      },
      {
        "letter": "C",
        "text": "Obturator foramen",
        "rationale": "Herniation through the obturator foramen is an obturator hernia, not a femoral hernia within the femoral sheath."
      },
      {
        "letter": "D",
        "text": "Lateral sheath compartment",
        "rationale": "The lateral compartment is occupied tightly by the femoral artery and femoral branch of the genitofemoral nerve."
      }
    ],
    "clinicalPearl": "A femoral hernia enters through the femoral ring into the medial compartment of the femoral sheath (the femoral canal), medial to the femoral vein."
  },
  {
    "id": "msk_ana_l6_7_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Anterior Compartment of Leg & Deep Fibular Nerve",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old footballer suffers direct trauma to the anterolateral leg compressing the nerve that supplies tibialis anterior, extensor hallucis longus, extensor digitorum longus, and fibularis tertius. On examination, he is unable to dorsiflex his ankle or extend his great and lateral four toes, while ankle plantarflexion remains strong.",
    "question": "The MOST likely nerve injured is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Obturator nerve",
        "rationale": "The obturator nerve supplies the medial compartment of the thigh, not the leg."
      },
      {
        "letter": "B",
        "text": "Superficial fibular nerve",
        "rationale": "The superficial fibular nerve (L5, S1, S2) supplies the lateral compartment (fibularis longus and brevis) responsible for foot eversion."
      },
      {
        "letter": "C",
        "text": "Deep fibular nerve",
        "rationale": "The deep fibular nerve (L4, L5, S1) innervates all four muscles of the anterior compartment of the leg (TA, EHL, EDL, fibularis tertius), whose primary action is ankle dorsiflexion (and toe extension)."
      },
      {
        "letter": "D",
        "text": "Tibial nerve",
        "rationale": "The tibial nerve supplies both the superficial and deep posterior compartments responsible for plantarflexion and toe flexion."
      }
    ],
    "clinicalPearl": "Anterior leg compartment = Dorsiflexion = Deep fibular nerve; Lateral compartment = Eversion = Superficial fibular nerve; Posterior compartments = Plantarflexion = Tibial nerve."
  },
  {
    "id": "msk_ana_l6_7_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Lateral Compartment of Leg & Superficial Fibular Nerve",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following a lateral fibular shaft injury, a 31-year-old man develops weakness in everting his right foot due to paralysis of fibularis longus and fibularis brevis, while ankle dorsiflexion (tibialis anterior) and plantarflexion (gastrocnemius/soleus) remain completely intact.",
    "question": "The MOST likely nerve injured is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Deep fibular nerve",
        "rationale": "Deep fibular nerve injury paralyses the anterior leg dorsiflexors, which are intact here."
      },
      {
        "letter": "B",
        "text": "Tibial nerve",
        "rationale": "The tibial nerve supplies the posterior plantarflexor compartments, which are intact."
      },
      {
        "letter": "C",
        "text": "Femoral nerve",
        "rationale": "The femoral nerve supplies the anterior thigh, not the lateral leg."
      },
      {
        "letter": "D",
        "text": "Superficial fibular nerve",
        "rationale": "The superficial fibular nerve (L5, S1, S2) innervates the lateral compartment muscles (fibularis longus and fibularis brevis), which evert the foot and weakly plantarflex the ankle (with fibularis longus supporting the transverse arch)."
      }
    ],
    "clinicalPearl": "Loss of foot eversion with preserved dorsiflexion and plantarflexion points to the Superficial fibular nerve (lateral compartment)."
  },
  {
    "id": "msk_ana_l6_7_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Popliteus Muscle: Unlocking the Knee",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "When initiating knee flexion from a fully extended, weight-bearing standing posture, a deep triangular muscle in the floor of the popliteal fossa (arising from the lateral femoral condyle and lateral meniscus and inserting onto the posterior tibia above the soleal line) contracts to rotate the femur 5° on the fixed tibia.",
    "question": "The MOST likely muscle responsible for unlocking the extended knee is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Popliteus",
        "rationale": "Popliteus (deep posterior compartment, tibial nerve L4–S1) weakly flexes the knee and unlocks it by laterally rotating the femur 5° on a fixed tibia (or medially rotating the tibia of an unplanted limb)."
      },
      {
        "letter": "B",
        "text": "Soleus",
        "rationale": "Soleus plantarflexes the ankle independent of knee position and steadies the leg on the foot without crossing the knee joint."
      },
      {
        "letter": "C",
        "text": "Tibialis posterior",
        "rationale": "Tibialis posterior plantarflexes the ankle and inverts the foot without unlocking the knee."
      },
      {
        "letter": "D",
        "text": "Plantaris",
        "rationale": "Plantaris lies in the superficial posterior compartment and weakly assists gastrocnemius in ankle plantarflexion."
      }
    ],
    "clinicalPearl": "Popliteus (in the floor of the popliteal fossa) is the \"key that unlocks the knee\" by rotating the femur 5° on the fixed tibia."
  },
  {
    "id": "msk_ana_l6_7_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Popliteal Artery Aneurysm",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man presents with a throbbing, pulsatile swelling behind his right knee inside the diamond-shaped popliteal fossa (bounded superolaterally by biceps femoris and inferomedially by the medial head of gastrocnemius). Duplex ultrasonography measures the popliteal artery diameter at 19 mm (normal <15 mm).",
    "question": "The MOST likely clinical diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Deep venous thrombosis",
        "rationale": "Deep venous thrombosis occludes the popliteal vein rather than dilating the popliteal artery to ≥15 mm."
      },
      {
        "letter": "B",
        "text": "Popliteal artery aneurysm",
        "rationale": "A popliteal artery diameter ≥15 mm defines a popliteal artery aneurysm, classically presenting as a pulsatile mass within the popliteal fossa."
      },
      {
        "letter": "C",
        "text": "Baker's popliteal cyst",
        "rationale": "A Baker's (popliteal) cyst is a non-pulsatile synovial fluid collection behind the knee, not an arterial dilation ≥15 mm."
      },
      {
        "letter": "D",
        "text": "Femoral canal hernia",
        "rationale": "A femoral hernia occurs anteriorly in the superomedial thigh below the inguinal ligament, not behind the knee."
      }
    ],
    "clinicalPearl": "Normal popliteal artery diameter is <15 mm; a diameter ≥15 mm confirms a popliteal artery aneurysm."
  },
  {
    "id": "msk_ana_l6_7_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Baker's / Popliteal Cyst",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 57-year-old woman with chronic knee osteoarthritis notices a smooth, fluctuant, non-pulsatile swelling behind her right knee that feels tighter when the knee is fully extended. Ultrasound confirms a well-defined pocket of synovial fluid bulging posteriorly into the popliteal fossa with a normal-calibre (<15 mm) popliteal artery.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Popliteal artery aneurysm",
        "rationale": "A popliteal artery aneurysm is pulsatile and demonstrates an arterial diameter ≥15 mm on ultrasound."
      },
      {
        "letter": "B",
        "text": "Popliteus muscle tear",
        "rationale": "A popliteus muscle tear does not present as a discrete synovial fluid-filled cyst."
      },
      {
        "letter": "C",
        "text": "Baker's cyst",
        "rationale": "A Baker's (popliteal) cyst is a benign synovial fluid-filled swelling arising from the posterior knee joint capsule into the popliteal fossa."
      },
      {
        "letter": "D",
        "text": "Common fibular neuroma",
        "rationale": "A common fibular neuroma is a solid nerve lesion along the superolateral/fibular neck aspect, not a synovial fluid pocket."
      }
    ],
    "clinicalPearl": "The two classic masses of the popliteal fossa are a pulsatile Popliteal artery aneurysm (≥15 mm) and a fluid-filled Baker's (popliteal) cyst."
  },
  {
    "id": "msk_ana_l6_7_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Medial Longitudinal Arch Keystone",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 20-year-old military recruit with flat feet (low arch) complains of medial midfoot fatigue and poor shock absorption during long marches. The medial longitudinal arch is the highest and most significant arch of the foot, stabilised dynamically by tendons of tibialis anterior, tibialis posterior, and fibularis longus around a central bony keystone.",
    "question": "The MOST likely bony keystone of the medial longitudinal arch is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Fifth metatarsal base",
        "rationale": "The 5th metatarsal belongs to the lateral longitudinal arch and receives fibularis brevis/tertius."
      },
      {
        "letter": "B",
        "text": "Calcaneal tuberosity",
        "rationale": "The calcaneus forms the posterior pillar of both longitudinal arches rather than the central keystone."
      },
      {
        "letter": "C",
        "text": "Cuboid bone",
        "rationale": "The cuboid bone forms part of the lower lateral longitudinal arch (calcaneus, cuboid, 4th–5th metatarsals), not the medial arch keystone."
      },
      {
        "letter": "D",
        "text": "Talar head",
        "rationale": "The talar head acts as the keystone at the summit of the medial longitudinal arch (formed by calcaneus, talus, navicular, 3 cuneiforms, and 1st–3rd metatarsals)."
      }
    ],
    "clinicalPearl": "Medial longitudinal arch keystone = Talar head, dynamically slung by tibialis posterior, tibialis anterior, and fibularis longus."
  },
  {
    "id": "msk_ana_l6_7_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "L7 – Lateral Longitudinal Arch Components",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During walking on uneven terrain, lateral stability and side-to-side balance of the foot depend on the lower, flatter lateral longitudinal arch. Unlike the higher medial longitudinal arch, this arch rests much closer to the ground during weight-bearing.",
    "question": "The MOST accurate bony composition of the lateral longitudinal arch is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Calcaneus, cuboid, and 4th–5th metatarsals",
        "rationale": "The lateral longitudinal arch is formed by the calcaneus, cuboid, and the 4th and 5th metatarsal bones, providing lateral stability and balance."
      },
      {
        "letter": "B",
        "text": "Tibia, fibula, and talus",
        "rationale": "Tibia, fibula, and talus form the ankle (talocrural) joint, not the lateral longitudinal arch of the foot."
      },
      {
        "letter": "C",
        "text": "Calcaneus, talus, navicular, and 3 cuneiforms",
        "rationale": "Calcaneus, talus, navicular, 3 cuneiforms (and 1st–3rd metatarsals) form the MEDIAL longitudinal arch."
      },
      {
        "letter": "D",
        "text": "Heads of all five metatarsals",
        "rationale": "The heads of the metatarsals form the anterior transverse arch."
      }
    ],
    "clinicalPearl": "Medial longitudinal arch = Calcaneus, Talus, Navicular, 3 Cuneiforms, Metatarsals 1–3; Lateral longitudinal arch = Calcaneus, Cuboid, Metatarsals 4–5."
  },
  {
    "id": "msk_ana_l6_7_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "(L6 – Sciatic Foramina & Gluteal Muscles)",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Name the TWO (2) ligaments that convert the greater and lesser sciatic notches into foramina, and list FOUR (4) structures passing through the greater sciatic foramen and TWO (2) structures passing through the lesser sciatic foramen. (3 M)\n(b) Compare Gluteus maximus with Gluteus medius/minimus based on THREE (3) criteria: nerve supply (with root values), distal attachment, and main action(s). (3 M)",
    "totalMarks": 4.25,
    "modelAnswer": "(a) Sciatic ligaments & foramina contents (max 3 M):\nTwo ligaments (0.5 M each; max 1 M): Sacrotuberous ligament and sacrospinous ligament.\nFour structures exiting greater sciatic foramen (0.25 M each; any 4; max 1 M): Piriformis muscle, sciatic nerve, posterior cutaneous nerve of thigh, superior/inferior gluteal nerves, superior/inferior gluteal arteries & veins, nerves to obturator internus & quadratus femoris, pudendal nerve, internal pudendal artery & vein.\nTwo structures passing through lesser sciatic foramen (0.5 M each; any 2; max 1 M): Tendon of obturator internus, nerve to obturator internus, pudendal nerve, internal pudendal artery & vein.\n(b) Gluteus maximus vs. Gluteus medius/minimus (1 M per criterion; 0.5 M each side; max 3 M):\nNerve supply (1 M): Gluteus maximus = Inferior gluteal nerve (L5, S1, S2) (0.5 M) vs. Gluteus medius & minimus = Superior gluteal nerve (L4, L5, S1) (0.5 M).\nDistal attachment (1 M): Gluteus maximus = Iliotibial tract (inserting into lateral tibial condyle) and gluteal tuberosity of femur (0.5 M) vs. Gluteus medius (lateral surface) and minimus (anterior surface) = Greater trochanter of femur (0.5 M).\nMain actions (1 M): Gluteus maximus = Extends hip from flexed to standing position (rising from sitting) and assists lateral rotation (0.5 M) vs. Gluteus medius & minimus = Abduct and (anteriorly) medially rotate hip, keeping pelvis level when opposite limb is lifted (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l6_7_seq_1_r1",
        "label": "Two ligaments : Sacrotuberous ligament and sacrospinous ligament.",
        "marks": 0.5,
        "keywords": [
          "ligaments",
          "sacrotuberous",
          "ligament",
          "sacrospinous"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_1_r2",
        "label": "Four structures exiting greater sciatic foramen : Piriformis muscle, sciatic nerve, posterior cutaneous nerve of thigh, superior/inferior gl",
        "marks": 0.25,
        "keywords": [
          "four",
          "structures",
          "exiting",
          "greater",
          "sciatic",
          "foramen"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_1_r3",
        "label": "Two structures passing through lesser sciatic foramen : Tendon of obturator internus, nerve to obturator internus, pudendal nerve, internal ",
        "marks": 0.5,
        "keywords": [
          "structures",
          "passing",
          "through",
          "lesser",
          "sciatic",
          "foramen"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_1_r4",
        "label": "Nerve supply : Gluteus maximus = Inferior gluteal nerve (L5, S1, S2) vs. Gluteus medius & minimus = Superior gluteal nerve (L4, L5, S1)",
        "marks": 1,
        "keywords": [
          "nerve",
          "supply",
          "gluteus",
          "maximus",
          "inferior",
          "gluteal"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_1_r5",
        "label": "Distal attachment : Gluteus maximus = Iliotibial tract (inserting into lateral tibial condyle) and gluteal tuberosity of femur vs. Gluteus m",
        "marks": 1,
        "keywords": [
          "distal",
          "attachment",
          "gluteus",
          "maximus",
          "iliotibial",
          "tract"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_1_r6",
        "label": "Main actions : Gluteus maximus = Extends hip from flexed to standing position (rising from sitting) and assists lateral rotation vs. Gluteus",
        "marks": 1,
        "keywords": [
          "main",
          "actions",
          "gluteus",
          "maximus",
          "extends",
          "flexed"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "(L6 – Thigh Fascial Compartments & Innervation Exceptions)",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Outline the THREE (3) fascial compartments of the thigh (formed by intermuscular septa attaching to the linea aspera), stating the main action(s) and primary nerve supply of each compartment. (3 M)\n(b) State the specific nerve supply of THREE (3) notable thigh innervation exceptions:\n(i) Short head of biceps femoris (1 M)\n(ii) Hamstring part of adductor magnus (1 M)\n(iii) Psoas major (contrasted with iliacus) (1 M)",
    "totalMarks": 4.5,
    "modelAnswer": "(a) Three compartments of the thigh (1 M each: 0.5 M compartment + action, 0.5 M primary nerve; max 3 M):\nAnterior compartment: Knee extensors (quadriceps femoris) and hip flexors (iliopsoas, sartorius, pectineus) (0.5 M) — supplied by Femoral nerve (0.5 M).\nMedial compartment: Hip adductors (adductor longus, brevis, magnus, gracilis, obturator externus) (0.5 M) — supplied by Obturator nerve (0.5 M).\nPosterior compartment: Hamstrings — hip extensors and knee flexors (semitendinosus, semimembranosus, biceps femoris) (0.5 M) — supplied by Sciatic nerve (0.5 M).\n(b) Three thigh innervation exceptions (1 M each; max 3 M):\n(i) Short head of biceps femoris: Supplied by the COMMON FIBULAR division of the sciatic nerve (L5, S1, S2) (whereas long head, semitendinosus, and semimembranosus are supplied by the tibial division) (1 M).\n(ii) Hamstring part of adductor magnus: Supplied by the TIBIAL part of the sciatic nerve (L4) (whereas its adductor part is supplied by the obturator nerve) (1 M).\n(iii) Psoas major: Supplied directly by anterior rami of lumbar nerves (L1, L2, L3) (whereas iliacus is supplied by the femoral nerve, L2–L3) (1 M).",
    "rubric": [
      {
        "id": "msk_ana_l6_7_seq_2_r1",
        "label": "Anterior compartment: Knee extensors (quadriceps femoris) and hip flexors (iliopsoas, sartorius, pectineus) — supplied by Femoral nerve",
        "marks": 0.5,
        "keywords": [
          "anterior",
          "compartment",
          "knee",
          "extensors",
          "flexors",
          "supplied"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_2_r2",
        "label": "Medial compartment: Hip adductors (adductor longus, brevis, magnus, gracilis, obturator externus) — supplied by Obturator nerve",
        "marks": 0.5,
        "keywords": [
          "medial",
          "compartment",
          "adductors",
          "supplied",
          "obturator",
          "nerve"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_2_r3",
        "label": "Posterior compartment: Hamstrings — hip extensors and knee flexors (semitendinosus, semimembranosus, biceps femoris) — supplied by Sciatic n",
        "marks": 0.5,
        "keywords": [
          "posterior",
          "compartment",
          "hamstrings",
          "extensors",
          "knee",
          "flexors"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_2_r4",
        "label": "(i) Short head of biceps femoris: Supplied by the COMMON FIBULAR division of the sciatic nerve (L5, S1, S2) (whereas long head, semitendinos",
        "marks": 1,
        "keywords": [
          "short",
          "head",
          "biceps",
          "femoris",
          "supplied",
          "common"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_2_r5",
        "label": "(ii) Hamstring part of adductor magnus: Supplied by the TIBIAL part of the sciatic nerve (L4) (whereas its adductor part is supplied by the ",
        "marks": 1,
        "keywords": [
          "hamstring",
          "part",
          "adductor",
          "magnus",
          "supplied",
          "tibial"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_2_r6",
        "label": "(iii) Psoas major: Supplied directly by anterior rami of lumbar nerves (L1, L2, L3) (whereas iliacus is supplied by the femoral nerve, L2–L3",
        "marks": 1,
        "keywords": [
          "psoas",
          "major",
          "supplied",
          "directly",
          "anterior",
          "rami"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "(L6 – Femoral Triangle, Femoral Sheath & Clinical Applications)",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A cardiologist accesses the right femoral artery inside the femoral triangle for coronary angiography.\n(a) State the boundaries of the femoral triangle: base (superior), lateral border, medial border, and the THREE (3) muscles forming its floor from medial to lateral. (2.5 M)\n(b) Describe the THREE (3) compartments of the femoral sheath and their contents, explicitly noting the anatomical position of the femoral nerve relative to the sheath. (2.5 M)\n(c) State TWO (2) clinical applications related to the femoral triangle and femoral sheath. (1 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Boundaries of the femoral triangle (max 2.5 M):\nBase (superior): Inguinal ligament (ASIS to pubic tubercle) (0.5 M).\nLateral border: Medial border of sartorius muscle (0.5 M).\nMedial border: Medial border of adductor longus muscle (0.5 M).\nFloor (medial to lateral): Adductor longus, pectineus, and iliopsoas (1 M for all 3 in order; 0.5 M for 2).\n(b) Femoral sheath compartments & femoral nerve (max 2.5 M):\nLateral compartment (0.75 M): Contains femoral artery and femoral branch of the genitofemoral nerve (GFN).\nIntermediate compartment (0.5 M): Contains femoral vein.\nMedial compartment (femoral canal) (0.75 M): Contains fat and deep inguinal lymph node(s), with the femoral ring as its upper opening.\nRelation of femoral nerve (0.5 M): The femoral nerve lies OUTSIDE (lateral to) the femoral sheath.\n(c) Two clinical applications (0.5 M each; max 1 M):\nVascular procedures & assessment: Femoral pulse palpation, venipuncture, and arterial catheterisation (e.g., coronary angiography) (0.5 M).\nFemoral hernia: Protrusion of abdominal contents (intestine/fat) through the femoral ring into the femoral canal (0.5 M).",
    "rubric": [
      {
        "id": "msk_ana_l6_7_seq_3_r1",
        "label": "Base (superior): Inguinal ligament (ASIS to pubic tubercle)",
        "marks": 0.5,
        "keywords": [
          "base",
          "inguinal",
          "ligament"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r2",
        "label": "Lateral border: Medial border of sartorius muscle",
        "marks": 0.5,
        "keywords": [
          "lateral",
          "border",
          "medial",
          "sartorius",
          "muscle"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r3",
        "label": "Medial border: Medial border of adductor longus muscle",
        "marks": 0.5,
        "keywords": [
          "medial",
          "border",
          "adductor",
          "longus",
          "muscle"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r4",
        "label": "Floor (medial to lateral): Adductor longus, pectineus, and iliopsoas",
        "marks": 1,
        "keywords": [
          "floor",
          "adductor",
          "longus",
          "pectineus",
          "iliopsoas"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r5",
        "label": "Lateral compartment : Contains femoral artery and femoral branch of the genitofemoral nerve (GFN).",
        "marks": 0.75,
        "keywords": [
          "lateral",
          "compartment",
          "contains",
          "femoral",
          "artery",
          "branch"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r6",
        "label": "Intermediate compartment : Contains femoral vein.",
        "marks": 0.5,
        "keywords": [
          "intermediate",
          "compartment",
          "contains",
          "femoral",
          "vein"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r7",
        "label": "Medial compartment (femoral canal) : Contains fat and deep inguinal lymph node(s), with the femoral ring as its upper opening.",
        "marks": 0.75,
        "keywords": [
          "medial",
          "compartment",
          "contains",
          "deep",
          "inguinal",
          "lymph"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r8",
        "label": "Relation of femoral nerve : The femoral nerve lies OUTSIDE (lateral to) the femoral sheath.",
        "marks": 0.5,
        "keywords": [
          "relation",
          "femoral",
          "nerve",
          "lies",
          "outside",
          "sheath"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r9",
        "label": "Vascular procedures & assessment: Femoral pulse palpation, venipuncture, and arterial catheterisation (e.g., coronary angiography)",
        "marks": 0.5,
        "keywords": [
          "vascular",
          "procedures",
          "assessment",
          "femoral",
          "pulse",
          "palpation"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_3_r10",
        "label": "Femoral hernia: Protrusion of abdominal contents (intestine/fat) through the femoral ring into the femoral canal",
        "marks": 0.5,
        "keywords": [
          "femoral",
          "hernia",
          "protrusion",
          "abdominal",
          "contents",
          "through"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "(L7 – Leg Compartments & Popliteal Fossa)",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the FOUR (4) fascial compartments of the leg, stating the primary action, nerve supply, and ONE (1) example muscle for each compartment. (3 M)\n(b) Describe the popliteal fossa under the following headings:\n(i) Four muscular borders (superolateral, superomedial, inferomedial, inferolateral) (1 M)\n(ii) Three structures forming the floor (0.75 M)\n(iii) Four neurovascular/lymphatic contents (0.75 M)\n(iv) One clinical condition affecting the popliteal fossa (0.5 M)",
    "totalMarks": 4.25,
    "modelAnswer": "(a) Four leg compartments (0.75 M each: 0.25 M action + 0.25 M nerve + 0.25 M muscle; max 3 M):\nAnterior compartment: Dorsiflexion of ankle; Deep fibular nerve; e.g., tibialis anterior / EHL / EDL / fibularis tertius (0.75 M).\nLateral compartment: Eversion of foot; Superficial fibular nerve; e.g., fibularis longus / fibularis brevis (0.75 M).\nSuperficial posterior compartment: Plantarflexion of ankle; Tibial nerve; e.g., gastrocnemius / soleus / plantaris (0.75 M).\nDeep posterior compartment: Plantarflexion of ankle (and toe flexion/knee unlocking); Tibial nerve; e.g., popliteus / FHL / FDL / tibialis posterior (0.75 M).\n(b) Popliteal fossa (max 3 M):\n(i) Four borders (0.25 M each; max 1 M): Superolateral = biceps femoris; Superomedial = semimembranosus & semitendinosus; Inferomedial = medial head of gastrocnemius; Inferolateral = lateral head of gastrocnemius & plantaris.\n(ii) Floor (0.25 M each; max 0.75 M): Popliteal surface of femur, capsule of the knee joint, and popliteus muscle.\n(iii) Contents (0.25 M each; any 3–4; max 0.75 M): Popliteal artery & branches, popliteal vein & tributaries, tibial nerve, common peroneal/fibular nerve, popliteal lymph nodes, fat.\n(iv) Clinical condition (0.5 M; any 1): Popliteal artery aneurysm (diameter ≥15 mm) OR Baker's (popliteal) cyst (synovial fluid collection).",
    "rubric": [
      {
        "id": "msk_ana_l6_7_seq_4_r1",
        "label": "Anterior compartment: Dorsiflexion of ankle; Deep fibular nerve; e.g., tibialis anterior / EHL / EDL / fibularis tertius",
        "marks": 0.75,
        "keywords": [
          "anterior",
          "compartment",
          "dorsiflexion",
          "ankle",
          "deep",
          "fibular"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r2",
        "label": "Lateral compartment: Eversion of foot; Superficial fibular nerve; e.g., fibularis longus / fibularis brevis",
        "marks": 0.75,
        "keywords": [
          "lateral",
          "compartment",
          "eversion",
          "foot",
          "superficial",
          "fibular"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r3",
        "label": "Superficial posterior compartment: Plantarflexion of ankle; Tibial nerve; e.g., gastrocnemius / soleus / plantaris",
        "marks": 0.75,
        "keywords": [
          "superficial",
          "posterior",
          "compartment",
          "plantarflexion",
          "ankle",
          "tibial"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r4",
        "label": "Deep posterior compartment: Plantarflexion of ankle (and toe flexion/knee unlocking); Tibial nerve; e.g., popliteus / FHL / FDL / tibialis p",
        "marks": 0.75,
        "keywords": [
          "deep",
          "posterior",
          "compartment",
          "plantarflexion",
          "ankle",
          "tibial"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r5",
        "label": "(i) Four borders : Superolateral = biceps femoris; Superomedial = semimembranosus & semitendinosus; Inferomedial = medial head of gastrocnem",
        "marks": 0.25,
        "keywords": [
          "four",
          "borders",
          "superolateral",
          "biceps",
          "femoris",
          "superomedial"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r6",
        "label": "(ii) Floor : Popliteal surface of femur, capsule of the knee joint, and popliteus muscle.",
        "marks": 0.25,
        "keywords": [
          "floor",
          "popliteal",
          "surface",
          "femur",
          "capsule",
          "knee"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r7",
        "label": "(iii) Contents : Popliteal artery & branches, popliteal vein & tributaries, tibial nerve, common peroneal/fibular nerve, popliteal lymph nod",
        "marks": 0.25,
        "keywords": [
          "contents",
          "popliteal",
          "artery",
          "branches",
          "vein",
          "tributaries"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_4_r8",
        "label": "(iv) Clinical condition : Popliteal artery aneurysm (diameter ≥15 mm) OR Baker's (popliteal) cyst (synovial fluid collection).",
        "marks": 0.5,
        "keywords": [
          "clinical",
          "condition",
          "popliteal",
          "artery",
          "aneurysm",
          "baker"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l6_7_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l6-l7-lower-limb-gluteal-thigh-leg-foot",
    "lectureTitle": "L6–L7: Lower Limb — Gluteal, Thigh, Leg & Foot",
    "title": "(L7 – Arches of the Foot: Functions, Components & Stability)",
    "sourceTag": "UiTM MSK · ANA L6–L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State FOUR (4) major functions of the arches of the foot. (2 M)\n(b) List the bony components forming each of the THREE (3) arches of the foot: medial longitudinal arch, lateral longitudinal arch, and transverse arch (anterior and posterior). (2.5 M)\n(c) Name the keystone bone and THREE (3) supporting muscle tendons of the medial longitudinal arch, and state TWO (2) clinical arch deformities. (1.5 M)",
    "totalMarks": 5.75,
    "modelAnswer": "(a) Four functions of the arches of the foot (0.5 M each; max 2 M):\nDistribute body weight (0.5 M).\nProvide flexibility and resilience (0.5 M).\nAct as a shock absorber (0.5 M).\nProtect important neurovascular structures on the sole (0.5 M).\n(b) Bony components of the three arches (max 2.5 M):\nMedial longitudinal arch (1 M): Calcaneus (calcaneum), talus, navicular, 3 cuneiforms (medial, intermediate, lateral), and 1st–3rd metatarsal bones.\nLateral longitudinal arch (0.75 M): Calcaneus, cuboid, and 4th–5th metatarsal bones.\nTransverse arch (0.75 M): Anterior transverse arch = heads of the metatarsals (0.25 M); Posterior transverse arch = tarsal bones (3 cuneiforms + cuboid) and metatarsal bones (0.5 M).\n(c) Medial longitudinal arch support & clinical deformities (max 1.5 M):\nKeystone bone (0.5 M): Talar head (talus).\nThree supporting muscle tendons (0.5 M total; any 3): Tibialis anterior, tibialis posterior, fibularis (peroneus) longus (also credit FHL / FDL).\nTwo arch deformities (0.25 M each; max 0.5 M): Flat foot (low arch) and Hollow foot (high arch).",
    "rubric": [
      {
        "id": "msk_ana_l6_7_seq_5_r1",
        "label": "Distribute body weight",
        "marks": 0.5,
        "keywords": [
          "distribute",
          "body",
          "weight"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r2",
        "label": "Provide flexibility and resilience",
        "marks": 0.5,
        "keywords": [
          "provide",
          "flexibility",
          "resilience"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r3",
        "label": "Act as a shock absorber",
        "marks": 0.5,
        "keywords": [
          "shock",
          "absorber"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r4",
        "label": "Protect important neurovascular structures on the sole",
        "marks": 0.5,
        "keywords": [
          "protect",
          "important",
          "neurovascular",
          "structures",
          "sole"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r5",
        "label": "Medial longitudinal arch : Calcaneus (calcaneum), talus, navicular, 3 cuneiforms (medial, intermediate, lateral), and 1st–3rd metatarsal bon",
        "marks": 1,
        "keywords": [
          "medial",
          "longitudinal",
          "arch",
          "calcaneus",
          "talus",
          "navicular"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r6",
        "label": "Lateral longitudinal arch : Calcaneus, cuboid, and 4th–5th metatarsal bones.",
        "marks": 0.75,
        "keywords": [
          "lateral",
          "longitudinal",
          "arch",
          "calcaneus",
          "cuboid",
          "metatarsal"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r7",
        "label": "Transverse arch : Anterior transverse arch = heads of the metatarsals ; Posterior transverse arch = tarsal bones (3 cuneiforms + cuboid) and",
        "marks": 0.75,
        "keywords": [
          "transverse",
          "arch",
          "anterior",
          "heads",
          "metatarsals",
          "posterior"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r8",
        "label": "Keystone bone : Talar head (talus).",
        "marks": 0.5,
        "keywords": [
          "keystone",
          "bone",
          "talar",
          "head"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r9",
        "label": "Three supporting muscle tendons : Tibialis anterior, tibialis posterior, fibularis (peroneus) longus (also credit FHL / FDL).",
        "marks": 0.5,
        "keywords": [
          "three",
          "supporting",
          "muscle",
          "tendons",
          "tibialis",
          "anterior"
        ]
      },
      {
        "id": "msk_ana_l6_7_seq_5_r10",
        "label": "Two arch deformities : Flat foot (low arch) and Hollow foot (high arch).",
        "marks": 0.25,
        "keywords": [
          "arch",
          "deformities",
          "flat",
          "foot",
          "hollow"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Articulated Pelvis & Hip Joint",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the articulated pelvis and hip joint:",
    "statements": [
      {
        "id": "msk_ana_l8_9_mtf_1_a",
        "label": "A",
        "text": "The sacroiliac joint is a synovial joint of an irregular plane type that transmits body weight to the hip bone.",
        "isTrue": true,
        "rationale": "The sacroiliac joint is an irregular plane-type synovial joint reinforced by anterior, posterior, and interosseous sacroiliac ligaments that transmits body weight to the hip bone."
      },
      {
        "id": "msk_ana_l8_9_mtf_1_b",
        "label": "B",
        "text": "The pubic symphysis is a synovial joint located in the median plane between the pubic bones.",
        "isTrue": false,
        "trapWord": "synovial",
        "rationale": "* The pubic symphysis is a cartilaginous (fibrocartilaginous) joint between the pubic bones in the median plane."
      },
      {
        "id": "msk_ana_l8_9_mtf_1_c",
        "label": "C",
        "text": "The iliofemoral ligament is inverted Y-shaped and is the strongest ligament stabilizing the hip joint.",
        "isTrue": true,
        "rationale": "The inverted Y-shaped iliofemoral ligament runs from the anterior inferior iliac spine (AIIS) to the intertrochanteric line and is the strongest ligament of the hip joint."
      },
      {
        "id": "msk_ana_l8_9_mtf_1_d",
        "label": "D",
        "text": "The artery of the ligamentum teres capitis femoris arises from the anterior branch of the obturator artery.",
        "isTrue": false,
        "trapWord": "anterior branch",
        "rationale": "* The artery of the ligamentum teres capitis femoris arises from the posterior branch of the obturator artery."
      },
      {
        "id": "msk_ana_l8_9_mtf_1_e",
        "label": "E",
        "text": "The gluteus medius and gluteus minimus muscles produce both abduction and medial rotation at the hip joint.",
        "isTrue": true,
        "rationale": "Gluteus medius and minimus are prime movers for both hip abduction (assisted by TFL and sartorius) and hip medial rotation."
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Knee, Tibiofibular, Ankle & Foot Joints",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the knee, tibiofibular, ankle, and foot joints:",
    "statements": [
      {
        "id": "msk_ana_l8_9_mtf_2_a",
        "label": "A",
        "text": "The knee joint is a compound modified hinge joint in which extension is associated with medial rotation of the femur.",
        "isTrue": true,
        "rationale": "The knee is a compound modified hinge joint; knee extension is accompanied by medial rotation of the femur, while flexion is accompanied by lateral rotation of the femur."
      },
      {
        "id": "msk_ana_l8_9_mtf_2_b",
        "label": "B",
        "text": "The oblique popliteal ligament is an expansion derived from the tendon of the semitendinosus muscle.",
        "isTrue": false,
        "trapWord": "semitendinosus",
        "rationale": "* The oblique popliteal ligament is an expansion from the tendon of the semimembranosus muscle."
      },
      {
        "id": "msk_ana_l8_9_mtf_2_c",
        "label": "C",
        "text": "The inferior tibiofibular joint is a fibrous joint, whereas the superior tibiofibular joint is a plane-type synovial joint.",
        "isTrue": true,
        "rationale": "The superior (proximal) tibiofibular joint is a plane-type synovial joint allowing slight gliding, while the inferior (distal) tibiofibular joint is a fibrous joint."
      },
      {
        "id": "msk_ana_l8_9_mtf_2_d",
        "label": "D",
        "text": "The talocalcaneonavicular joint is a ball-and-socket joint supported by the spring (plantar calcaneonavicular) ligament.",
        "isTrue": true,
        "rationale": "The talocalcaneonavicular joint articulates the head of the talus (ball) with the calcaneus and navicular (socket) and is supported by the spring (plantar calcaneonavicular) ligament."
      },
      {
        "id": "msk_ana_l8_9_mtf_2_e",
        "label": "E",
        "text": "The metatarsophalangeal joints are hinge-type (ginglymus) synovial joints.",
        "isTrue": false,
        "trapWord": "hinge-type (ginglymus)",
        "rationale": "* Metatarsophalangeal joints are ellipsoid (condyloid) synovial joints; interphalangeal joints are hinge-type (ginglymus) synovial joints."
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Lumbar & Sacral Plexuses, Femoral & Obturator Nerves",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the lumbar and sacral plexuses and their anterior/medial thigh branches:",
    "statements": [
      {
        "id": "msk_ana_l8_9_mtf_3_a",
        "label": "A",
        "text": "The lumbar plexus (L1–L4) is formed within the psoas muscle, whereas the sacral plexus lies on the posterior pelvic wall anterior to the piriformis muscle.",
        "isTrue": true,
        "rationale": "The lumbar plexus (anterior rami L1–L4) forms within the psoas muscle, while the sacral plexus (anterior rami S1–S4 plus L4–L5 via lumbosacral trunk) lies anterior to piriformis on the posterior pelvic wall."
      },
      {
        "id": "msk_ana_l8_9_mtf_3_b",
        "label": "B",
        "text": "The femoral nerve (L2–L4) enters the thigh medial to the femoral artery behind the inguinal ligament.",
        "isTrue": false,
        "trapWord": "medial",
        "rationale": "* The femoral nerve descends between psoas and iliacus and enters the thigh lateral to the femoral artery behind the inguinal ligament."
      },
      {
        "id": "msk_ana_l8_9_mtf_3_c",
        "label": "C",
        "text": "The saphenous nerve arises from the posterior (deep) division of the femoral nerve and supplies skin on the medial side of the leg and medial border of the foot up to the ball of the big toe.",
        "isTrue": true,
        "rationale": "The posterior (deep) division of the femoral nerve gives off the saphenous nerve (medial leg and medial foot up to the ball of the big toe) as well as muscular branches to quadriceps femoris."
      },
      {
        "id": "msk_ana_l8_9_mtf_3_d",
        "label": "D",
        "text": "The obturator nerve (L2–L4) emerges from the medial border of the psoas muscle, and its posterior division supplies obturator externus and the adductor part of adductor magnus.",
        "isTrue": true,
        "rationale": "The obturator nerve arises at the medial border of psoas, passes through the obturator foramen, and its posterior division penetrates obturator externus to supply obturator externus and the adductor part of adductor magnus."
      },
      {
        "id": "msk_ana_l8_9_mtf_3_e",
        "label": "E",
        "text": "The femoral nerve supplies all muscles of the anterior compartment of the thigh, including psoas major and psoas minor.",
        "isTrue": false,
        "trapWord": "including psoas major and psoas minor",
        "rationale": "* Psoas major and psoas minor are exceptions supplied directly by L1–L3 anterior rami, not the femoral nerve."
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Sciatic, Tibial & Common Peroneal Nerves and Nerve Injuries",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the sciatic nerve, its terminal branches, and lower limb nerve lesions:",
    "statements": [
      {
        "id": "msk_ana_l8_9_mtf_4_a",
        "label": "A",
        "text": "The sciatic nerve (L4–S3) leaves the pelvis through the greater sciatic foramen inferior to the piriformis muscle.",
        "isTrue": true,
        "rationale": "The sciatic nerve (largest and thickest nerve in the body) exits the pelvis via the greater sciatic foramen inferior to piriformis and descends midway between the ischial tuberosity and greater trochanter."
      },
      {
        "id": "msk_ana_l8_9_mtf_4_b",
        "label": "B",
        "text": "The tibial nerve (L4–S3) passes anterior to the medial malleolus before dividing into the medial and lateral plantar nerves.",
        "isTrue": false,
        "trapWord": "anterior",
        "rationale": "* The tibial nerve runs deep to soleus and passes posterior to the medial malleolus (through the tarsal tunnel) before dividing into medial and lateral plantar nerves."
      },
      {
        "id": "msk_ana_l8_9_mtf_4_c",
        "label": "C",
        "text": "Injury to the common peroneal nerve at the fibular neck causes foot drop, weakness in foot eversion, and numbness over the dorsum of the foot.",
        "isTrue": true,
        "rationale": "Because the common peroneal nerve winds around the fibular neck and divides into deep (dorsiflexors) and superficial (evertors + dorsal foot skin) peroneal nerves, fibular neck fracture causes foot drop, weak eversion, and dorsal foot numbness."
      },
      {
        "id": "msk_ana_l8_9_mtf_4_d",
        "label": "D",
        "text": "The deep peroneal nerve provides cutaneous innervation to most of the dorsum of the foot.",
        "isTrue": false,
        "trapWord": "most of the dorsum of the foot",
        "rationale": "* The deep peroneal nerve supplies only the 1st interdigital cleft (between big toe and 2nd toe); the superficial peroneal nerve supplies most of the dorsum of the foot."
      },
      {
        "id": "msk_ana_l8_9_mtf_4_e",
        "label": "E",
        "text": "Isolated superior gluteal nerve injury causes weakness of gluteus medius, gluteus minimus, and tensor fasciae latae with no sensory loss.",
        "isTrue": true,
        "rationale": "Superior gluteal nerve injury results in motor loss to gluteus medius, gluteus minimus, and tensor fasciae latae with nil sensory loss."
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Dermatomes & Venous Drainage of the Lower Limb",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding lower limb dermatomes and venous drainage:",
    "statements": [
      {
        "id": "msk_ana_l8_9_mtf_5_a",
        "label": "A",
        "text": "The L4 dermatome is tested over the medial malleolus, whereas the S1 dermatome is tested over the lateral heel (calcaneus).",
        "isTrue": true,
        "rationale": "Standard lower limb dermatome testing sites are L4 at the medial malleolus and S1 at the lateral heel (calcaneus)."
      },
      {
        "id": "msk_ana_l8_9_mtf_5_b",
        "label": "B",
        "text": "The great (long) saphenous vein ascends posteriorly to the medial malleolus at the ankle and anteriorly to the medial condyle at the knee.",
        "isTrue": false,
        "trapWord": "posteriorly... anteriorly",
        "rationale": "* The great saphenous vein passes anteriorly to the medial malleolus at the ankle and posteriorly to the medial condyle at the knee."
      },
      {
        "id": "msk_ana_l8_9_mtf_5_c",
        "label": "C",
        "text": "The small (short) saphenous vein passes posteriorly to the lateral malleolus and empties into the popliteal vein in the popliteal fossa.",
        "isTrue": true,
        "rationale": "The small saphenous vein arises from the dorsal venous arch, passes posteriorly to the lateral malleolus along the lateral border of the calcaneal tendon, ascends between the two heads of gastrocnemius, and empties into the popliteal vein."
      },
      {
        "id": "msk_ana_l8_9_mtf_5_d",
        "label": "D",
        "text": "Once the popliteal vein enters the thigh it is known as the femoral vein, which becomes the external iliac vein after passing the inguinal ligament.",
        "isTrue": true,
        "rationale": "The deep veins unite to form the popliteal vein, which continues as the femoral vein in the thigh and becomes the external iliac vein above the inguinal ligament."
      },
      {
        "id": "msk_ana_l8_9_mtf_5_e",
        "label": "E",
        "text": "Incompetent venous valves allow blood to flow back from the superficial veins into the deep veins, causing varicose veins.",
        "isTrue": false,
        "trapWord": "superficial veins into the deep veins",
        "rationale": "* When valves become incompetent, blood flows back from the deep veins into the superficial veins, increasing intraluminal pressure and causing dilated, tortuous varicose veins."
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Hip Joint Stabilizing Ligaments",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old gymnast lands awkwardly in forced hip hyperextension during a vault routine. An orthopedic resident reviews the major extracapsular ligaments stabilizing the hip joint and notes the strongest ligament attaches proximally to the anterior inferior iliac spine and distally to the intertrochanteric line.",
    "question": "The MOST likely ligament described is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pubofemoral ligament",
        "rationale": "The pubofemoral ligament is triangular and extends from the iliopubic eminence and obturator crest to blend with the capsule."
      },
      {
        "letter": "B",
        "text": "Iliofemoral ligament",
        "rationale": "The iliofemoral ligament is inverted Y-shaped, attaches from the anterior inferior iliac spine to the intertrochanteric line, and is the strongest ligament stabilizing the hip joint."
      },
      {
        "letter": "C",
        "text": "Ischiofemoral ligament",
        "rationale": "The ischiofemoral ligament reinforces the posterior aspect of the hip joint capsule rather than attaching to the AIIS."
      },
      {
        "letter": "D",
        "text": "Ligament of head of femur",
        "rationale": "The ligament of the head of the femur is intracapsular, attaching the fovea capitis to the transverse acetabular ligament."
      }
    ],
    "clinicalPearl": "The inverted Y-shaped iliofemoral ligament (AIIS to intertrochanteric line) is the strongest hip ligament and prevents excessive hyperextension."
  },
  {
    "id": "msk_ana_l8_9_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Arterial Supply of the Hip Joint",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 76-year-old woman sustains a displaced intracapsular fracture of the femoral neck after a fall at home. The orthopedic team explains that disruption of the retinacular vessels places the femoral head at risk of ischemia, leaving only the small artery traveling within the ligamentum teres capitis femoris.",
    "question": "The MOST likely parent vessel giving rise to this artery is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Superior gluteal artery",
        "rationale": "The superior gluteal artery participates in the periarticular hip anastomosis but does not supply the ligamentum teres."
      },
      {
        "letter": "B",
        "text": "Inferior gluteal artery",
        "rationale": "The inferior gluteal artery contributes to the periarticular anastomosis around the hip joint, not the artery of the ligamentum teres."
      },
      {
        "letter": "C",
        "text": "Posterior branch of obturator artery",
        "rationale": "The posterior branch of the obturator artery gives rise to the artery of the ligamentum teres capitis femoris."
      },
      {
        "letter": "D",
        "text": "Lateral femoral circumflex artery",
        "rationale": "The lateral femoral circumflex artery contributes to the periarticular anastomosis around the hip joint, not the artery of the ligamentum teres."
      }
    ],
    "clinicalPearl": "While medial/lateral femoral circumflex and gluteal arteries form the hip periarticular anastomosis, the artery of the ligamentum teres specifically arises from the posterior branch of the obturator artery."
  },
  {
    "id": "msk_ana_l8_9_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Knee Joint Locking & Unlocking",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old basketball player develops posterolateral knee pain after a twisting injury. On examination, he can fully extend and lock his knee using his quadriceps femoris, but experiences sharp pain when initiating flexion from full extension because the femur cannot smoothly rotate laterally to unlock the joint.",
    "question": "The MOST likely muscle impaired in this patient is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Tensor fasciae latae muscle",
        "rationale": "Tensor fasciae latae assists quadriceps femoris in knee extension."
      },
      {
        "letter": "B",
        "text": "Quadriceps femoris muscle",
        "rationale": "Continued action of the quadriceps femoris produces locking of the knee in full extension, not unlocking."
      },
      {
        "letter": "C",
        "text": "Semimembranosus muscle",
        "rationale": "Semimembranosus assists in knee flexion (as a hamstring) and gives off the oblique popliteal ligament, but does not unlock the knee."
      },
      {
        "letter": "D",
        "text": "Popliteus muscle",
        "rationale": "Unlocking of the fully extended knee joint (associated with lateral rotation of the femur to initiate flexion) is brought about by the popliteus muscle."
      }
    ],
    "clinicalPearl": "Quadriceps femoris locks the knee in full extension (medial rotation of femur), whereas popliteus unlocks the knee to begin flexion (lateral rotation of femur)."
  },
  {
    "id": "msk_ana_l8_9_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Posterior Knee Joint Ligaments",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a cadaveric dissection of the posterior aspect of the knee joint, medical students identify a strong oblique fibrous band reinforcing the posterior joint capsule. The anatomy demonstrator points out that this ligament is a direct fibrous expansion arising from the tendon of the semimembranosus muscle.",
    "question": "The MOST likely ligament being demonstrated is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Oblique popliteal ligament",
        "rationale": "The oblique popliteal ligament strengthens the posterior knee capsule and is specifically an expansion from the tendon of the semimembranosus muscle."
      },
      {
        "letter": "B",
        "text": "Arcuate popliteal ligament",
        "rationale": "The arcuate popliteal ligament reinforces the posterolateral knee capsule but is not an expansion of the semimembranosus tendon."
      },
      {
        "letter": "C",
        "text": "Tibial collateral ligament",
        "rationale": "The tibial (medial) collateral ligament stabilizes the medial side of the knee joint."
      },
      {
        "letter": "D",
        "text": "Fibular collateral ligament",
        "rationale": "The fibular (lateral) collateral ligament stabilizes the lateral side of the knee joint."
      }
    ],
    "clinicalPearl": "Remember the \"M\" pairing: the oblique popliteal ligament is an expansion of the semiMembranosus tendon (not semitendinosus)."
  },
  {
    "id": "msk_ana_l8_9_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Ankle Joint Stabilizing Ligaments",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old football player sustains a forceful eversion injury to his right ankle during a tackle. Examination reveals marked tenderness and swelling directly inferior to the medial malleolus, where the thickened medial aspect of the ankle capsule blends with a broad fan-shaped collateral ligament.",
    "question": "The MOST likely ligament injured in this patient is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Posterior talofibular ligament",
        "rationale": "The posterior talofibular ligament (PTFL) reinforces the lateral side of the ankle joint."
      },
      {
        "letter": "B",
        "text": "Deltoid ligament",
        "rationale": "The deltoid (medial collateral) ligament stabilizes the medial aspect of the ankle joint and blends with the thickened medial capsule."
      },
      {
        "letter": "C",
        "text": "Calcaneofibular ligament",
        "rationale": "The calcaneofibular ligament (CFL) is a lateral stabilizing ligament of the ankle joint."
      },
      {
        "letter": "D",
        "text": "Anterior talofibular ligament",
        "rationale": "The anterior talofibular ligament (ATFL) is one of the lateral ligaments of the ankle joint."
      }
    ],
    "clinicalPearl": "The ankle capsule is thin anteriorly and posteriorly, but thickened medially by the deltoid ligament and laterally by the ATFL, PTFL, and CFL."
  },
  {
    "id": "msk_ana_l8_9_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Intertarsal Joints of the Foot",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 35-year-old hiker walks along a steep, uneven rocky trail that requires continuous side-to-side adaptation of the sole of the foot without losing ankle stability. A physiotherapy lecturer explains that true inversion and eversion of the foot occur primarily at a plane synovial joint formed between the talus and calcaneus.",
    "question": "The MOST likely joint responsible for these movements is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Interphalangeal joint",
        "rationale": "Interphalangeal joints are hinge-type (ginglymus) joints of the toes allowing flexion and extension."
      },
      {
        "letter": "B",
        "text": "Tibiotalar (ankle) joint",
        "rationale": "The tibiotalar (ankle) joint is a uniaxial modified hinge joint permitting dorsiflexion and plantarflexion around a transverse axis."
      },
      {
        "letter": "C",
        "text": "Talocalcaneal (subtalar) joint",
        "rationale": "The talocalcaneal (subtalar) joint is a plane synovial joint between the talus and calcaneus that allows inversion and eversion of the foot."
      },
      {
        "letter": "D",
        "text": "Tarsometatarsal joint",
        "rationale": "Tarsometatarsal joints are plane synovial joints that strengthen the transverse arch rather than serving as the primary site of inversion/eversion."
      }
    ],
    "clinicalPearl": "Dorsiflexion/plantarflexion occur at the tibiotalar (ankle) mortise, whereas inversion and eversion occur at the subtalar (talocalcaneal) joint."
  },
  {
    "id": "msk_ana_l8_9_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L8 — Upper Femur Fracture Anatomy",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An 80-year-old man slips in the bathroom and presents with severe hip pain and inability to bear weight. Plain radiographs demonstrate a fracture line running across the upper femur below the femoral neck and above the shaft, specifically spanning between the greater trochanter and the lesser trochanter.",
    "question": "The MOST likely anatomical region fractured is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Subtrochanteric area",
        "rationale": "The subtrochanteric area is the upper part of the femoral shaft located below the greater and lesser trochanters."
      },
      {
        "letter": "B",
        "text": "Femoral head",
        "rationale": "The femoral head is the spherical ball of the femur sitting inside the acetabular socket."
      },
      {
        "letter": "C",
        "text": "Acetabular fossa",
        "rationale": "The acetabular fossa is part of the hip bone socket rather than the upper femur."
      },
      {
        "letter": "D",
        "text": "Intertrochanteric area",
        "rationale": "The intertrochanteric area lies below the femoral neck and above the femoral shaft and is marked by the greater and lesser trochanters."
      }
    ],
    "clinicalPearl": "Hip fractures/dislocations affect key upper femoral regions—femoral head, femoral neck, intertrochanteric area (between trochanters), and subtrochanteric area (below trochanters)—and risk surrounding ligaments, labrum, muscles, nerves, and blood vessels."
  },
  {
    "id": "msk_ana_l8_9_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Femoral Nerve Lesion",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man develops right lower limb weakness after retroperitoneal surgery involving the psoas region. On examination, he has severe weakness of knee extension due to quadriceps femoris paralysis and sensory loss over the anterior thigh extending down the medial side of the leg to the ball of the big toe.",
    "question": "The MOST likely nerve injured in this patient is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Femoral nerve",
        "rationale": "Femoral nerve (L2–L4) injury causes motor loss of quadriceps femoris and sensory loss over the anterior thigh and medial side of the leg up to the ball of the big toe (via the saphenous nerve)."
      },
      {
        "letter": "B",
        "text": "Sciatic nerve",
        "rationale": "Sciatic nerve injury causes hamstring weakness, foot drop, loss of plantarflexion/dorsiflexion/eversion, and sensory loss over the posterior/lateral leg and foot (sparing the saphenous medial leg territory)."
      },
      {
        "letter": "C",
        "text": "Tibial nerve",
        "rationale": "Tibial nerve injury causes loss of ankle plantarflexion and numbness over the sole of the foot."
      },
      {
        "letter": "D",
        "text": "Obturator nerve",
        "rationale": "Obturator nerve injury causes thigh adductor weakness and sensory loss over only a small area on the medial thigh."
      }
    ],
    "clinicalPearl": "Loss of quadriceps femoris knee extension paired with anterior thigh and medial leg/foot (saphenous) numbness is the classic signature of a femoral nerve (L2–L4) lesion. # SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "msk_ana_l8_9_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Obturator Nerve Lesion",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old woman undergoes pelvic surgery and subsequently notices difficulty pulling her left thigh inward when getting into a car. Neurological examination reveals marked weakness of thigh adduction—although the hamstring part of adductor magnus remains spared—alongside sensory loss limited to a small patch on the medial side of the thigh.",
    "question": "The MOST likely nerve injured in this patient is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pudendal nerve",
        "rationale": "Pudendal nerve injury causes motor and sensory loss in the perineum rather than the medial thigh."
      },
      {
        "letter": "B",
        "text": "Obturator nerve",
        "rationale": "Obturator nerve (L2–L4) injury causes motor loss of the thigh adductors (except the hamstring part of adductor magnus, supplied by the sciatic/tibial nerve) and sensory loss over a small area on the medial side of the thigh."
      },
      {
        "letter": "C",
        "text": "Femoral nerve",
        "rationale": "Femoral nerve injury causes quadriceps femoris weakness and sensory loss over the anterior thigh and medial leg up to the ball of the big toe."
      },
      {
        "letter": "D",
        "text": "Superior gluteal nerve",
        "rationale": "Superior gluteal nerve injury causes weakness of gluteus medius, gluteus minimus, and tensor fasciae latae with no sensory loss."
      }
    ],
    "clinicalPearl": "Obturator nerve palsy weakens thigh adduction (sparing the hamstring part of adductor magnus) and causes numbness over a small medial thigh patch."
  },
  {
    "id": "msk_ana_l8_9_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Sciatic Nerve Injury & Safe Gluteal Injection Site",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old man receives an improperly placed intramuscular gluteal injection and immediately develops radiating pain down the back of his thigh, hamstring weakness, paralysis of all ankle and foot muscles, and sensory loss below the knee. During a clinical skills debrief, the lecturer asks students where intramuscular gluteal injections should be administered to avoid injuring the sciatic nerve.",
    "question": "The MOST appropriate site for intramuscular gluteal injection is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Lower medial quadrant",
        "rationale": "The lower medial quadrant lies close to the sciatic nerve and gluteal neurovascular structures, placing the sciatic nerve at high risk of injury."
      },
      {
        "letter": "B",
        "text": "Upper medial quadrant",
        "rationale": "The upper medial quadrant risks injuring superior gluteal structures and lies closer to the greater sciatic foramen."
      },
      {
        "letter": "C",
        "text": "Upper lateral quadrant",
        "rationale": "The upper lateral quadrant of the gluteal region (into the gluteus medius) is the safe area for intramuscular injection because it avoids the sciatic nerve."
      },
      {
        "letter": "D",
        "text": "Lower lateral quadrant",
        "rationale": "The lower lateral quadrant is inferior to the safe zone and risks encroaching on the descending course of the sciatic nerve."
      }
    ],
    "clinicalPearl": "Always give gluteal IM injections in the upper lateral quadrant (gluteus medius) to protect the sciatic nerve as it exits inferior to piriformis."
  },
  {
    "id": "msk_ana_l8_9_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Common Peroneal Nerve Injury",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 26-year-old motorcyclist sustains a fracture of the neck of the right fibula after a side-impact collision. On examination, his right toes drag on the floor during the swing phase of gait due to inability to dorsiflex the ankle, foot eversion is weak, and sensation is lost over the lateral leg and dorsum of the foot.",
    "question": "The MOST likely nerve injured in this patient is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Femoral nerve",
        "rationale": "Femoral nerve injury causes quadriceps femoris weakness and anterior thigh/medial leg numbness without foot drop."
      },
      {
        "letter": "B",
        "text": "Deep peroneal nerve",
        "rationale": "Isolated deep peroneal nerve injury causes foot drop with sensory loss restricted to the 1st interdigital cleft, preserving foot eversion (superficial peroneal)."
      },
      {
        "letter": "C",
        "text": "Tibial nerve",
        "rationale": "Tibial nerve injury causes loss of ankle plantarflexion (inability to stand on tiptoes) and numbness over the sole of the foot."
      },
      {
        "letter": "D",
        "text": "Common peroneal nerve",
        "rationale": "The common peroneal (fibular) nerve winds around the neck of the fibula; injury causes foot drop (loss of dorsiflexion and toe extension via deep peroneal), weak foot eversion (via superficial peroneal), and numbness over the lateral leg and dorsum of the foot."
      }
    ],
    "clinicalPearl": "Fibular neck fracture damages the common peroneal nerve, combining deep (foot drop) and superficial (weak eversion + dorsal foot numbness) deficits."
  },
  {
    "id": "msk_ana_l8_9_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Deep Peroneal Nerve Injury",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old runner sustains localized trauma to the anterior compartment of his left leg. He presents with foot drop and inability to dorsiflex the ankle or extend his toes, yet foot eversion remains completely intact. Sensory examination reveals a very small, sharply localized patch of numbness strictly between the big toe and the second toe.",
    "question": "The MOST likely nerve injured in this patient is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Deep peroneal nerve",
        "rationale": "The deep peroneal nerve supplies the anterior compartment leg muscles (tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius) and provides cutaneous sensation strictly to the 1st interdigital cleft (between big toe and 2nd toe)."
      },
      {
        "letter": "B",
        "text": "Saphenous nerve",
        "rationale": "The saphenous nerve is purely sensory to the medial side of the leg and medial border of the foot up to the ball of the big toe."
      },
      {
        "letter": "C",
        "text": "Superficial peroneal nerve",
        "rationale": "The superficial peroneal nerve supplies the lateral compartment evertors (peroneus longus and brevis) and most of the dorsum of the foot."
      },
      {
        "letter": "D",
        "text": "Tibial nerve",
        "rationale": "The tibial nerve supplies posterior leg plantarflexors and the skin of the sole of the foot."
      }
    ],
    "clinicalPearl": "Foot drop + preserved eversion + numbness strictly in the 1st web space (between 1st and 2nd toes) localizes the lesion to the deep peroneal nerve."
  },
  {
    "id": "msk_ana_l8_9_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Tibial Nerve Injury",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 41-year-old construction worker suffers a displaced fracture of the posterior tibia. Following initial stabilization, he cannot plantarflex his ankle or stand on his tiptoes, and he has complete loss of sensation over the sole of his foot, placing him at future risk of developing trophic ulcers.",
    "question": "The MOST likely nerve injured in this patient is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Common peroneal nerve",
        "rationale": "Common peroneal nerve injury produces foot drop, weak eversion, and dorsal foot numbness rather than loss of plantarflexion."
      },
      {
        "letter": "B",
        "text": "Tibial nerve",
        "rationale": "Tibial nerve (L4–S3) injury—such as from a tibia fracture—causes paralysis of ankle plantarflexors (inability to stand on tiptoes) and intrinsic sole muscles, plus sensory loss over the skin of the sole (predisposing to trophic ulcers)."
      },
      {
        "letter": "C",
        "text": "Superficial peroneal nerve",
        "rationale": "Superficial peroneal nerve injury weakens foot eversion and causes numbness over the lateral leg and dorsum of the foot."
      },
      {
        "letter": "D",
        "text": "Obturator nerve",
        "rationale": "Obturator nerve injury affects medial thigh adductors and a small patch of medial thigh skin."
      }
    ],
    "clinicalPearl": "Tibial nerve injury causes inability to stand on tiptoes (lost plantarflexion) and an anesthetic sole prone to trophic ulcers."
  },
  {
    "id": "msk_ana_l8_9_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Lower Limb Dermatome Assessment",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old man presents with low back pain radiating into his right leg following heavy lifting. On neurological examination to assess for a spinal nerve root lesion, pinprick sensation is sharply reduced over the dorsum of the foot at the third metatarsophalangeal joint, whereas sensation over the medial malleolus and lateral heel is completely normal.",
    "question": "The MOST likely spinal nerve root affected is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "S1 spinal nerve root",
        "rationale": "The S1 dermatome is tested over the lateral heel (calcaneus), which is preserved here."
      },
      {
        "letter": "B",
        "text": "L3 spinal nerve root",
        "rationale": "The L3 dermatome is tested over the medial femoral condyle above the knee."
      },
      {
        "letter": "C",
        "text": "L5 spinal nerve root",
        "rationale": "The clinical sensory testing site for the L5 dermatome is the dorsum of the foot at the third metatarsophalangeal joint."
      },
      {
        "letter": "D",
        "text": "L4 spinal nerve root",
        "rationale": "The L4 dermatome is tested over the medial malleolus, which is normal in this patient."
      }
    ],
    "clinicalPearl": "High-yield lower limb dermatome landmarks: L3 = medial femoral condyle, L4 = medial malleolus, L5 = dorsum of foot at 3rd MTP joint, S1 = lateral heel (calcaneus)."
  },
  {
    "id": "msk_ana_l8_9_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "L9 — Venous Cut-Down & Great Saphenous Vein Course",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 22-year-old trauma patient arrives in the emergency department in hypovolemic shock with collapsed peripheral veins, making routine intravenous cannulation impossible. The emergency physician decides to perform an emergency venous cut-down using the preferred superficial vein of the lower limb.",
    "question": "The MOST reliable anatomical landmark to surgically expose this vein at the ankle is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Anterior to the lateral malleolus",
        "rationale": "Neither the great nor the small saphenous vein runs anterior to the lateral malleolus."
      },
      {
        "letter": "B",
        "text": "Posterior to the medial malleolus",
        "rationale": "The tibial nerve and posterior tibial vessels pass posterior to the medial malleolus (tarsal tunnel), not the great saphenous vein."
      },
      {
        "letter": "C",
        "text": "Posterior to the lateral malleolus",
        "rationale": "The small (short) saphenous vein passes posteriorly to the lateral malleolus along the lateral border of the calcaneal tendon."
      },
      {
        "letter": "D",
        "text": "Anterior to the medial malleolus",
        "rationale": "The great (long) saphenous vein is the preferred vein for emergency venous cut-down and consistently ascends anteriorly to the medial malleolus at the ankle."
      }
    ],
    "clinicalPearl": "For emergency venous cut-down in shock or collapsed veins, incise immediately anterior to the medial malleolus to reliably locate the great saphenous vein. ---"
  },
  {
    "id": "msk_ana_l8_9_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "(L8 — Hip Joint Anatomy, Movements & Injury)",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the joint type and subtype of the hip joint, its articulating surfaces, and name TWO (2) major extracapsular ligaments stabilizing it. (2.5 M)\n(b) Name the prime mover muscles responsible for hip flexion and hip extension. (1.5 M)\n(c) List FOUR (4) upper femoral areas or surrounding structures that may be injured by a fracture of the femoral neck or dislocation of the hip. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Joint Classification, Articular Surfaces & Ligaments (2.5 M):\nType & subtype: Synovial joint — multiaxial ball-and-socket subtype (0.5 M)\nArticular surfaces: Spheroidal head of femur (ball) (0.5 M) articulating with the acetabulum / acetabular cavity (lunate surface) of the hip bone (socket) (0.5 M)\nAny TWO (2) major extracapsular ligaments (0.5 M each, max 1 M): Iliofemoral ligament (strongest, inverted Y-shaped); Pubofemoral ligament (triangular); Ischiofemoral ligament.\n(b) Prime Mover Muscles (1.5 M):\nHip flexion (any 2–3 accepted keywords, max 0.75 M — 0.25 M each up to 3, or 0.75 M for core group): Iliopsoas, pectineus, rectus femoris, sartorius.\nHip extension (0.75 M — 0.5 M + 0.25 M): Gluteus maximus (0.5 M) and hamstrings (0.25 M).\n(c) Structures / Areas Injured by Femoral Neck Fracture or Hip Dislocation (2 M — 0.5 M each, any 4):\nIntertrochanteric area (between greater and lesser trochanters) (0.5 M)\nSubtrochanteric area (upper femoral shaft below trochanters) (0.5 M)\nFemoral head (0.5 M)\nLigaments / acetabular labrum / joint capsule / surrounding muscles and soft tissues (0.5 M)\nSurrounding nerves around the hip (0.5 M)\nSurrounding blood vessels (e.g., retinacular / circumflex femoral vessels) (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) State the joint type and subtype of the hip joint, its articulating surfaces, and name TWO (2) major extracapsular ligaments stabilizing it. (2.5 M)\n(b) Name the prime mover muscles responsible for hip flexion and hip extension. (1.5 M)\n(c) List FOUR (4) upper femoral areas or surrounding structures that may be injured by a fracture of the femoral neck or dislocation of the hip. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Joint Classification, Articular Surfaces & Ligaments (2.5 M):\nType & subtype: Synovial joint — multiaxial ball-and-socket subtype (0.5 M)\nArticular surfaces: Spheroidal head of femur (ball) (0.5 M) articulating with the acetabulum / acetabular cavity (lunate surface) of the hip bone (socket) (0.5 M)\nAny TWO (2) major extracapsular ligaments (0.5 M each, max 1 M): Iliofemoral ligament (strongest, inverted Y-shaped); Pubofemoral ligament (triangular); Ischiofemoral ligament.\n(b) Prime Mover Muscles (1.5 M):\nHip flexion (any 2–3 accepted keywords, max 0.75 M — 0.25 M each up to 3, or 0.75 M for core group): Iliopsoas, pectineus, rectus femoris, sartorius.\nHip extension (0.75 M — 0.5 M + 0.25 M): Gluteus maximus (0.5 M) and hamstrings (0.25 M).\n(c) Structures / Areas Injured by Femoral Neck Fracture or Hip Dislocation (2 M — 0.5 M each, any 4):\nIntertrochanteric area (between greater and lesser trochanters) (0.5 M)\nSubtrochanteric area (upper femoral shaft below trochanters) (0.5 M)\nFemoral head (0.5 M)\nLigaments / acetabular labrum / joint capsule / surrounding muscles and soft tissues (0.5 M)\nSurrounding nerves around the hip (0.5 M)\nSurrounding blood vessels (e.g., retinacular / circumflex femoral vessels) (0.5 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l8_9_seq_1_r1",
        "label": "Complete answer covering key points of (L8 — Hip Joint Anatomy, Movements & Injury)",
        "marks": 6,
        "keywords": [
          "(l8 — hip joint anat"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "(L8 — Knee, Ankle & Foot Joints)",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the joint type of the knee joint, explain how locking and unlocking of the knee occur, and state the femoral rotation associated with flexion and extension. (2.5 M)\n(b) Name the medial and lateral stabilizing ligaments of the ankle joint. (1.5 M)\n(c) Classify each of the following four joints by exact joint type/subtype: (i) Inferior tibiofibular joint, (ii) Talocalcaneonavicular joint, (iii) Metatarsophalangeal joints, and (iv) Interphalangeal joints. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Knee Joint Type, Locking/Unlocking & Associated Rotations (2.5 M):\nJoint type: Compound modified hinge synovial joint (0.5 M)\nLocking: Produced by continued action of quadriceps femoris (0.5 M)\nUnlocking: Brought about by the action of the popliteus muscle (0.5 M)\nExtension is associated with medial rotation of the femur (0.5 M)\nFlexion is associated with lateral rotation of the femur (0.5 M)\n(b) Ankle Joint Stabilizing Ligaments (1.5 M):\nMedially: Deltoid ligament (medial collateral ligament) (0.5 M)\nLaterally (any 2 of 3 for 1 M, or 0.5 M each up to 1 M): Anterior talofibular ligament (ATFL), Posterior talofibular ligament (PTFL), Calcaneofibular ligament (CFL).\n(c) Classification of Tibiofibular & Foot Joints (2 M — 0.5 M each):\n(i) Inferior (distal) tibiofibular joint: Fibrous joint (0.5 M)\n(ii) Talocalcaneonavicular joint: Ball-and-socket synovial joint (0.5 M)\n(iii) Metatarsophalangeal joints: Ellipsoid (condyloid) synovial joints (0.5 M)\n(iv) Interphalangeal joints: Hinge-type (ginglymus) synovial joints (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) State the joint type of the knee joint, explain how locking and unlocking of the knee occur, and state the femoral rotation associated with flexion and extension. (2.5 M)\n(b) Name the medial and lateral stabilizing ligaments of the ankle joint. (1.5 M)\n(c) Classify each of the following four joints by exact joint type/subtype: (i) Inferior tibiofibular joint, (ii) Talocalcaneonavicular joint, (iii) Metatarsophalangeal joints, and (iv) Interphalangeal joints. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Knee Joint Type, Locking/Unlocking & Associated Rotations (2.5 M):\nJoint type: Compound modified hinge synovial joint (0.5 M)\nLocking: Produced by continued action of quadriceps femoris (0.5 M)\nUnlocking: Brought about by the action of the popliteus muscle (0.5 M)\nExtension is associated with medial rotation of the femur (0.5 M)\nFlexion is associated with lateral rotation of the femur (0.5 M)\n(b) Ankle Joint Stabilizing Ligaments (1.5 M):\nMedially: Deltoid ligament (medial collateral ligament) (0.5 M)\nLaterally (any 2 of 3 for 1 M, or 0.5 M each up to 1 M): Anterior talofibular ligament (ATFL), Posterior talofibular ligament (PTFL), Calcaneofibular ligament (CFL).\n(c) Classification of Tibiofibular & Foot Joints (2 M — 0.5 M each):\n(i) Inferior (distal) tibiofibular joint: Fibrous joint (0.5 M)\n(ii) Talocalcaneonavicular joint: Ball-and-socket synovial joint (0.5 M)\n(iii) Metatarsophalangeal joints: Ellipsoid (condyloid) synovial joints (0.5 M)\n(iv) Interphalangeal joints: Hinge-type (ginglymus) synovial joints (0.5 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l8_9_seq_2_r1",
        "label": "Complete answer covering key points of (L8 — Knee, Ankle & Foot Joints)",
        "marks": 6,
        "keywords": [
          "(l8 — knee, ankle & "
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "(L9 — Common Peroneal vs. Tibial Nerve Injuries)",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Two road traffic accident patients are admitted to the orthopedic ward: Patient A sustained a displaced fracture of the neck of the fibula, while Patient B sustained a severe fracture of the posterior tibia.\n(a) State the spinal root values and two terminal branches of the sciatic nerve. (1.5 M)\n(b) For Patient A (common peroneal nerve injury), explain the anatomical basis for foot drop, weak foot eversion, and dorsal foot numbness by identifying the affected terminal branches and their target muscles/skin. (2.5 M)\n(c) For Patient B (tibial nerve injury), state the expected motor deficit, sensory loss, and potential long-term skin complication on the foot. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Sciatic Nerve Roots & Terminal Branches (1.5 M):\nRoot values: L4–S3 (0.5 M)\nTerminal branches (in popliteal fossa): Tibial nerve (L4–S3) (0.5 M) and Common peroneal / common fibular nerve (L4–S2) (0.5 M)\n(b) Anatomical Basis of Patient A's Deficits — Common Peroneal Nerve (2.5 M):\nDeep peroneal nerve (anterior leg compartment) paralysis -> loss of ankle dorsiflexion and toe extension (tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius) -> foot drop (toes fail to clear ground during swing phase) (1 M)\nSuperficial peroneal nerve (lateral leg compartment) paralysis -> weakness of foot eversion (peroneus longus and peroneus brevis) (0.75 M)\nSensory loss: Superficial peroneal supplies most of the dorsum of the foot and lateral leg (0.5 M); deep peroneal supplies the 1st interdigital cleft (between big toe and 2nd toe) (0.25 M)\n(c) Patient B's Deficits — Tibial Nerve Injury (2 M):\nMotor deficit: Paralysis of ankle plantarflexors (inability to stand on tiptoes) (0.5 M) and intrinsic muscles of the sole of the foot (0.5 M)\nSensory loss: Numbness over the skin of the sole of the foot (0.5 M)\nLong-term complication: Development of trophic ulcers on the sole of the foot (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "Two road traffic accident patients are admitted to the orthopedic ward: Patient A sustained a displaced fracture of the neck of the fibula, while Patient B sustained a severe fracture of the posterior tibia.\n(a) State the spinal root values and two terminal branches of the sciatic nerve. (1.5 M)\n(b) For Patient A (common peroneal nerve injury), explain the anatomical basis for foot drop, weak foot eversion, and dorsal foot numbness by identifying the affected terminal branches and their target muscles/skin. (2.5 M)\n(c) For Patient B (tibial nerve injury), state the expected motor deficit, sensory loss, and potential long-term skin complication on the foot. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Sciatic Nerve Roots & Terminal Branches (1.5 M):\nRoot values: L4–S3 (0.5 M)\nTerminal branches (in popliteal fossa): Tibial nerve (L4–S3) (0.5 M) and Common peroneal / common fibular nerve (L4–S2) (0.5 M)\n(b) Anatomical Basis of Patient A's Deficits — Common Peroneal Nerve (2.5 M):\nDeep peroneal nerve (anterior leg compartment) paralysis -> loss of ankle dorsiflexion and toe extension (tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius) -> foot drop (toes fail to clear ground during swing phase) (1 M)\nSuperficial peroneal nerve (lateral leg compartment) paralysis -> weakness of foot eversion (peroneus longus and peroneus brevis) (0.75 M)\nSensory loss: Superficial peroneal supplies most of the dorsum of the foot and lateral leg (0.5 M); deep peroneal supplies the 1st interdigital cleft (between big toe and 2nd toe) (0.25 M)\n(c) Patient B's Deficits — Tibial Nerve Injury (2 M):\nMotor deficit: Paralysis of ankle plantarflexors (inability to stand on tiptoes) (0.5 M) and intrinsic muscles of the sole of the foot (0.5 M)\nSensory loss: Numbness over the skin of the sole of the foot (0.5 M)\nLong-term complication: Development of trophic ulcers on the sole of the foot (0.5 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l8_9_seq_3_r1",
        "label": "Complete answer covering key points of (L9 — Common Peroneal vs. Tibial Nerve Injuries)",
        "marks": 6,
        "keywords": [
          "(l9 — common peronea"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "(L9 — Lumbar & Sacral Plexuses, Femoral vs. Obturator Lesions & Dermatomes)",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A neurology registrar assesses patients with lower limb weakness and sensory disturbances to distinguish peripheral nerve lesions from spinal nerve root (dermatomal) injuries.\n(a) Compare the anatomical site of formation and spinal nerve root composition of the lumbar plexus versus the sacral plexus. (2 M)\n(b) State the motor and sensory deficits expected in (i) Femoral nerve injury and (ii) Obturator nerve injury. (2 M)\n(c) Define a dermatome and list the standard clinical sensory testing sites for L3, L4, L5, and S1. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Lumbar vs. Sacral Plexus (2 M):\nLumbar plexus: Formed within the psoas muscle (0.5 M); anterior rami of L1–L4 (0.5 M)\nSacral plexus: Lies on the posterior pelvic wall anterior to the piriformis muscle (0.5 M); anterior rami of S1–S4 with contributions from L4–L5 (lumbosacral trunk) (0.5 M)\n(b) Femoral vs. Obturator Nerve Injury (2 M):\n(i) Femoral nerve: Motor loss of quadriceps femoris (0.5 M); sensory loss over anterior thigh and medial side of leg up to ball of big toe (saphenous nerve) (0.5 M)\n(ii) Obturator nerve: Motor loss of thigh adductors except hamstring part of adductor magnus (0.5 M); sensory loss over a small area on the medial side of the thigh (0.5 M)\n(c) Dermatome Definition & Testing Landmarks (2 M):\nDefinition: An area of skin supplied by sensory fibers from a single spinal nerve root (0.5 M)\nTesting sites (0.375 M each — or 0.5 M for any 3, full 1.5 M for all 4):\nL3: Medial femoral condyle above the knee\nL4: Medial malleolus\nL5: Dorsum of the foot at the third metatarsophalangeal joint\nS1: Lateral heel (calcaneus)\n---",
    "totalMarks": 6,
    "modelAnswer": "A neurology registrar assesses patients with lower limb weakness and sensory disturbances to distinguish peripheral nerve lesions from spinal nerve root (dermatomal) injuries.\n(a) Compare the anatomical site of formation and spinal nerve root composition of the lumbar plexus versus the sacral plexus. (2 M)\n(b) State the motor and sensory deficits expected in (i) Femoral nerve injury and (ii) Obturator nerve injury. (2 M)\n(c) Define a dermatome and list the standard clinical sensory testing sites for L3, L4, L5, and S1. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Lumbar vs. Sacral Plexus (2 M):\nLumbar plexus: Formed within the psoas muscle (0.5 M); anterior rami of L1–L4 (0.5 M)\nSacral plexus: Lies on the posterior pelvic wall anterior to the piriformis muscle (0.5 M); anterior rami of S1–S4 with contributions from L4–L5 (lumbosacral trunk) (0.5 M)\n(b) Femoral vs. Obturator Nerve Injury (2 M):\n(i) Femoral nerve: Motor loss of quadriceps femoris (0.5 M); sensory loss over anterior thigh and medial side of leg up to ball of big toe (saphenous nerve) (0.5 M)\n(ii) Obturator nerve: Motor loss of thigh adductors except hamstring part of adductor magnus (0.5 M); sensory loss over a small area on the medial side of the thigh (0.5 M)\n(c) Dermatome Definition & Testing Landmarks (2 M):\nDefinition: An area of skin supplied by sensory fibers from a single spinal nerve root (0.5 M)\nTesting sites (0.375 M each — or 0.5 M for any 3, full 1.5 M for all 4):\nL3: Medial femoral condyle above the knee\nL4: Medial malleolus\nL5: Dorsum of the foot at the third metatarsophalangeal joint\nS1: Lateral heel (calcaneus)\n---",
    "rubric": [
      {
        "id": "msk_ana_l8_9_seq_4_r1",
        "label": "Complete answer covering key points of (L9 — Lumbar & Sacral Plexuses, Femoral vs. Obturator Lesions & Dermatomes)",
        "marks": 6,
        "keywords": [
          "(l9 — lumbar & sacra"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l8_9_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l8-l9-lower-limb-joints-nerve-lesions-dermatomes",
    "lectureTitle": "L8–L9: Lower Limb — Joints, Nerve Lesions, Dermatomes & Venous Drainage",
    "title": "(L9 — Venous Drainage of the Lower Limb & Clinical Applications)",
    "sourceTag": "UiTM MSK · ANA L8–L9",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "In the emergency department, a trauma patient in hypovolemic shock requires emergency venous cut-down after failed peripheral IV access. Meanwhile, in the surgical clinic, two patients present with dilated tortuous leg veins and acute painful unilateral calf swelling respectively.\n(a) Trace the origin, key ankle/knee anatomical landmarks, and site of termination of the great (long) saphenous vein versus the small (short) saphenous vein. (2.5 M)\n(b) Define venous cut-down, state its clinical indication, and name the preferred vein. (1.5 M)\n(c) Explain the mechanism of varicose veins and state the main life-threatening complication of deep vein thrombosis (DVT). (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Course & Termination of Superficial Veins (2.5 M):\nGreat (long) saphenous vein (1.25 M): Arises from dorsal venous arch of foot; ascends medial side of leg passing anteriorly to the medial malleolus at the ankle (0.5 M) and posteriorly to the medial condyle at the knee (0.25 M); terminates by draining into the femoral vein in the femoral triangle (0.5 M)\nSmall (short) saphenous vein (1.25 M): Arises from dorsal venous arch of foot; passes posteriorly to the lateral malleolus along lateral border of calcaneal tendon (0.5 M); ascends posterior leg between the two heads of gastrocnemius (0.25 M); empties into the popliteal vein in the popliteal fossa (0.5 M)\n(b) Venous Cut-Down (1.5 M):\nDefinition: Surgical procedure exposing a superficial vein, inserting a cannula/catheter, and securing it for fluid, blood, or medication administration (0.5 M)\nClinical indication: Emergency venous access when routine IV cannulation is difficult or impossible (e.g., trauma, shock, collapsed veins) (0.5 M)\nPreferred vein: Great (long) saphenous vein (0.5 M)\n(c) Varicose Veins & DVT Complication (2 M):\nVaricose veins: Incompetent venous valves allow retrograde blood flow from deep veins back into superficial veins (0.5 M) -> increased intraluminal pressure -> superficial veins become dilated and tortuous (0.5 M)\nMain complication of DVT: Pulmonary embolism (PE) (0.5 M) — dislodged thrombus travels to the pulmonary circulation, causing pulmonary occlusion that prevents blood returning to the heart and results in mechanical shock (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "In the emergency department, a trauma patient in hypovolemic shock requires emergency venous cut-down after failed peripheral IV access. Meanwhile, in the surgical clinic, two patients present with dilated tortuous leg veins and acute painful unilateral calf swelling respectively.\n(a) Trace the origin, key ankle/knee anatomical landmarks, and site of termination of the great (long) saphenous vein versus the small (short) saphenous vein. (2.5 M)\n(b) Define venous cut-down, state its clinical indication, and name the preferred vein. (1.5 M)\n(c) Explain the mechanism of varicose veins and state the main life-threatening complication of deep vein thrombosis (DVT). (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Course & Termination of Superficial Veins (2.5 M):\nGreat (long) saphenous vein (1.25 M): Arises from dorsal venous arch of foot; ascends medial side of leg passing anteriorly to the medial malleolus at the ankle (0.5 M) and posteriorly to the medial condyle at the knee (0.25 M); terminates by draining into the femoral vein in the femoral triangle (0.5 M)\nSmall (short) saphenous vein (1.25 M): Arises from dorsal venous arch of foot; passes posteriorly to the lateral malleolus along lateral border of calcaneal tendon (0.5 M); ascends posterior leg between the two heads of gastrocnemius (0.25 M); empties into the popliteal vein in the popliteal fossa (0.5 M)\n(b) Venous Cut-Down (1.5 M):\nDefinition: Surgical procedure exposing a superficial vein, inserting a cannula/catheter, and securing it for fluid, blood, or medication administration (0.5 M)\nClinical indication: Emergency venous access when routine IV cannulation is difficult or impossible (e.g., trauma, shock, collapsed veins) (0.5 M)\nPreferred vein: Great (long) saphenous vein (0.5 M)\n(c) Varicose Veins & DVT Complication (2 M):\nVaricose veins: Incompetent venous valves allow retrograde blood flow from deep veins back into superficial veins (0.5 M) -> increased intraluminal pressure -> superficial veins become dilated and tortuous (0.5 M)\nMain complication of DVT: Pulmonary embolism (PE) (0.5 M) — dislodged thrombus travels to the pulmonary circulation, causing pulmonary occlusion that prevents blood returning to the heart and results in mechanical shock (0.5 M)",
    "rubric": [
      {
        "id": "msk_ana_l8_9_seq_5_r1",
        "label": "Complete answer covering key points of (L9 — Venous Drainage of the Lower Limb & Clinical Applications)",
        "marks": 6,
        "keywords": [
          "(l9 — venous drainag"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Regional Vertebrae & Sacrum",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding regional characteristics of the vertebral column and sacrum:",
    "statements": [
      {
        "id": "msk_ana_l10_12_mtf_1_a",
        "label": "A",
        "text": "The vertebral artery passes through the foramen transversarium of cervical vertebrae C1 to C6 only, not C7.",
        "isTrue": true,
        "rationale": "The foramen transversarium transmits the vertebral artery only through C1–C6; the small foramen transversarium of C7 transmits vertebral vein(s)."
      },
      {
        "id": "msk_ana_l10_12_mtf_1_b",
        "label": "B",
        "text": "The atlas (C1) has a large kidney-shaped vertebral body and a prominent non-bifid spinous process.",
        "isTrue": false,
        "trapWord": "large kidney-shaped vertebral body and a prominent non-bifid spinous process",
        "rationale": "* C1 (atlas) has NO vertebral body and NO spinous process; it consists of anterior and posterior arches and lateral masses."
      },
      {
        "id": "msk_ana_l10_12_mtf_1_c",
        "label": "C",
        "text": "Typical thoracic vertebrae possess heart-shaped vertebral bodies, circular vertebral foramina, and costal demifacets on the body.",
        "isTrue": true,
        "rationale": "Typical thoracic vertebrae have heart-shaped bodies, circular vertebral foramina, long downward-inclined spinous processes, and superior/inferior costal demifacets."
      },
      {
        "id": "msk_ana_l10_12_mtf_1_d",
        "label": "D",
        "text": "The median sacral crest represents the fused transverse processes of the sacral vertebrae.",
        "isTrue": false,
        "trapWord": "transverse processes",
        "rationale": "* The median sacral crest represents fused spinous processes, whereas the lateral sacral crests represent fused transverse processes (and intermediate crests represent fused articular processes)."
      },
      {
        "id": "msk_ana_l10_12_mtf_1_e",
        "label": "E",
        "text": "The sacral hiatus is an inverted U-shaped opening caused by the absence of the laminae and spinous process of S5 (± S4).",
        "isTrue": true,
        "rationale": "Failure of the laminae and spinous process of S5 (± S4) to fuse creates the inverted U-shaped sacral hiatus flanked by sacral cornua."
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Curvatures, Intervertebral Discs, Ligaments & Back Muscles",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding vertebral curvatures, intervertebral discs, spinal ligaments, and back muscles:",
    "statements": [
      {
        "id": "msk_ana_l10_12_mtf_2_a",
        "label": "A",
        "text": "Thoracic kyphosis and sacral kyphosis are primary curvatures that are concave anteriorly and begin developing during fetal life.",
        "isTrue": true,
        "rationale": "Thoracic and sacral kyphoses are primary (1°) curvatures concave anteriorly that start during fetal life, whereas cervical and lumbar lordoses are secondary (2°) curvatures concave posteriorly."
      },
      {
        "id": "msk_ana_l10_12_mtf_2_b",
        "label": "B",
        "text": "Intervertebral discs are present between all adjacent vertebral bodies from C1 to the sacrum.",
        "isTrue": false,
        "trapWord": "from C1",
        "rationale": "* Intervertebral discs are present from C2 to the sacrum and are ABSENT between C1 and C2."
      },
      {
        "id": "msk_ana_l10_12_mtf_2_c",
        "label": "C",
        "text": "The anterior longitudinal ligament (ALL) is the only spinal ligament that limits hyperextension of the vertebral column.",
        "isTrue": true,
        "rationale": "The broad, strong anterior longitudinal ligament extends from sacrum to C1 and is the only spinal ligament that prevents hyperextension."
      },
      {
        "id": "msk_ana_l10_12_mtf_2_d",
        "label": "D",
        "text": "Posterolateral lumbar disc herniation at L4–L5 typically compresses the exiting L4 spinal nerve root above the disc.",
        "isTrue": false,
        "trapWord": "exiting L4 spinal nerve root above the disc",
        "rationale": "* Posterolateral lumbar disc herniation compresses the traversing nerve root below the disc level (L4–L5 herniation compresses the L5 spinal nerve, not L4)."
      },
      {
        "id": "msk_ana_l10_12_mtf_2_e",
        "label": "E",
        "text": "All deep (intrinsic) back muscles, including the erector spinae columns, are innervated by the posterior rami of spinal nerves.",
        "isTrue": true,
        "rationale": "Deep (intrinsic) back muscles (splenius, erector spinae: iliocostalis/longissimus/spinalis, and semispinalis/multifidus/rotatores) are innervated by posterior rami of spinal nerves."
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Scalp Layers, Neurovasculature & Applied Anatomy",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the layers, neurovasculature, and applied anatomy of the scalp:",
    "statements": [
      {
        "id": "msk_ana_l10_12_mtf_3_a",
        "label": "A",
        "text": "The first three layers of the scalp (skin, connective tissue, and epicranial aponeurosis) are firmly adherent and are termed the scalp proper.",
        "isTrue": true,
        "rationale": "Skin, dense connective tissue, and epicranial aponeurosis (galea aponeurotica) are tightly bound together as the surgical layers of the scalp (\"scalp proper\")."
      },
      {
        "id": "msk_ana_l10_12_mtf_3_b",
        "label": "B",
        "text": "Scalp wounds bleed profusely because arterial walls are firmly fixed to the dense connective tissue layer, limiting their ability to constrict when cut.",
        "isTrue": true,
        "rationale": "Arteries in the dense fibrofatty connective tissue layer adhere to the fibrous network and cannot retract or constrict effectively when lacerated, causing profuse bleeding."
      },
      {
        "id": "msk_ana_l10_12_mtf_3_c",
        "label": "C",
        "text": "The loose areolar tissue layer is termed the dangerous area of the scalp because it contains valved emissary veins connecting to intracranial venous sinuses.",
        "isTrue": false,
        "trapWord": "valved",
        "rationale": "* Emissary veins in the loose areolar tissue layer are valveless, permitting bidirectional spread of infection into intracranial venous sinuses."
      },
      {
        "id": "msk_ana_l10_12_mtf_3_d",
        "label": "D",
        "text": "The supratrochlear and supraorbital arteries supplying the anterior scalp are branches of the external carotid artery.",
        "isTrue": false,
        "trapWord": "external carotid artery",
        "rationale": "* The supratrochlear and supraorbital arteries are branches of the internal carotid artery (via the ophthalmic artery)."
      },
      {
        "id": "msk_ana_l10_12_mtf_3_e",
        "label": "E",
        "text": "Bleeding into the loose areolar tissue layer after a blow to the forehead can track forward beneath frontalis and cause a black eye (periorbital ecchymosis).",
        "isTrue": true,
        "rationale": "Blood in the spongy loose areolar tissue space tracks anteriorly beneath frontalis into the loose tissue of the eyelids, causing periorbital ecchymosis without direct orbital trauma."
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Face Muscles, Mastication & Innervation",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the muscles of facial expression, muscles of mastication, and facial innervation:",
    "statements": [
      {
        "id": "msk_ana_l10_12_mtf_4_a",
        "label": "A",
        "text": "Muscles of facial expression develop from the 2nd pharyngeal arch, lie in superficial fascia, and are innervated by the facial nerve (CN VII).",
        "isTrue": true,
        "rationale": "Facial expression muscles derive from the 2nd pharyngeal arch, sit within subcutaneous tissue (superficial fascia) inserting into skin, and are supplied by CN VII."
      },
      {
        "id": "msk_ana_l10_12_mtf_4_b",
        "label": "B",
        "text": "All four muscles of mastication elevate the mandible except the lateral pterygoid, which depresses and protrudes the mandible.",
        "isTrue": true,
        "rationale": "Temporalis, masseter, and medial pterygoid elevate the jaw; lateral pterygoid is the only muscle of mastication that depresses (and protrudes) the mandible."
      },
      {
        "id": "msk_ana_l10_12_mtf_4_c",
        "label": "C",
        "text": "Cutaneous sensation over the angle of the mandible and parotid region is supplied by the mandibular division of the trigeminal nerve (CN V3).",
        "isTrue": false,
        "trapWord": "mandibular division of the trigeminal nerve (CN V3)",
        "rationale": "* The skin over the angle of the mandible and parotid region is the classic exception supplied by the great auricular nerve (C2–C3)."
      },
      {
        "id": "msk_ana_l10_12_mtf_4_d",
        "label": "D",
        "text": "The buccinator muscle is pierced by the parotid duct and keeps food between the teeth during chewing.",
        "isTrue": true,
        "rationale": "Buccinator compresses the cheek against the teeth to hold food during chewing and is pierced by the parotid duct."
      },
      {
        "id": "msk_ana_l10_12_mtf_4_e",
        "label": "E",
        "text": "Unilateral contraction of the right lateral pterygoid muscle deviates the mandible to the right side.",
        "isTrue": false,
        "trapWord": "right side",
        "rationale": "* Unilateral lateral pterygoid contraction causes contralateral deviation of the mandible (right lateral pterygoid deviates the mandible to the left)."
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Cervical Fascia, Hyoid, Infrahyoid Muscles & Carotid Bifurcation",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the cervical fascia, hyoid bone, neck muscles, and major neck arteries:",
    "statements": [
      {
        "id": "msk_ana_l10_12_mtf_5_a",
        "label": "A",
        "text": "The investing layer of deep cervical fascia splits to enclose both the sternocleidomastoid and trapezius muscles.",
        "isTrue": true,
        "rationale": "The investing layer is the most superficial layer of deep cervical fascia and splits to enclose both SCM and trapezius."
      },
      {
        "id": "msk_ana_l10_12_mtf_5_b",
        "label": "B",
        "text": "The carotid sheath contains the common and internal carotid arteries, internal jugular vein, vagus nerve (CN X), deep cervical lymph nodes, and sympathetic fibers.",
        "isTrue": true,
        "rationale": "Formed from investing, pretracheal, and prevertebral fasciae, the carotid sheath houses the CCA/ICA, IJV, vagus nerve (CN X), deep cervical lymph nodes, and sympathetic fibers."
      },
      {
        "id": "msk_ana_l10_12_mtf_5_c",
        "label": "C",
        "text": "The hyoid bone lies at the level of C3 and articulates directly with the thyroid cartilage inferiorly.",
        "isTrue": false,
        "trapWord": "articulates directly with the thyroid cartilage",
        "rationale": "* The hyoid bone lies at C3 but does NOT articulate with any other bone; it is suspended entirely by muscles and ligaments."
      },
      {
        "id": "msk_ana_l10_12_mtf_5_d",
        "label": "D",
        "text": "All four infrahyoid muscles are innervated by the ansa cervicalis.",
        "isTrue": false,
        "trapWord": "All four",
        "rationale": "* Sternohyoid, omohyoid, and sternothyroid are supplied by ansa cervicalis, whereas thyrohyoid is innervated by C1 fibers."
      },
      {
        "id": "msk_ana_l10_12_mtf_5_e",
        "label": "E",
        "text": "The common carotid artery bifurcates into the internal and external carotid arteries at the level of the upper border of the thyroid cartilage (C4 level).",
        "isTrue": true,
        "rationale": "The common carotid artery gives no branches in the neck and terminates by bifurcating into ICA and ECA at the upper border of the thyroid cartilage (C4 level)."
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Atlanto-Axial Joint",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 36-year-old man involved in a high-speed collision presents with upper cervical pain and marked limitation when shaking his head from side to side (\"no\" movement). CT imaging focuses on the median pivot articulation between the odontoid process (dens) of C2 and the anterior arch of C1.",
    "question": "The MOST likely joint responsible for this primary rotational movement of the head is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Atlanto-axial joint",
        "rationale": "The atlanto-axial joints (C1–C2) comprise a median pivot joint (dens of C2 with anterior arch of C1) and lateral gliding plane joints, producing head rotation (\"no\" movement)."
      },
      {
        "letter": "B",
        "text": "Atlanto-occipital joint",
        "rationale": "The atlanto-occipital joints are condyloid synovial joints producing flexion and extension (\"yes\" movement)."
      },
      {
        "letter": "C",
        "text": "Zygapophysial joint",
        "rationale": "Zygapophysial (facet) joints are gliding plane synovial joints between superior and inferior articular processes of adjacent vertebrae."
      },
      {
        "letter": "D",
        "text": "Costovertebral joint",
        "rationale": "Costovertebral joints occur in the thoracic spine between ribs and thoracic vertebrae."
      }
    ],
    "clinicalPearl": "Atlanto-occipital = condyloid \"yes\" (flexion/extension); Atlanto-axial = pivot \"no\" (head rotation around the dens of C2)."
  },
  {
    "id": "msk_ana_l10_12_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Prolapsed Intervertebral Disc",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old warehouse worker develops acute low back pain radiating down his leg after lifting a heavy crate. Lumbar MRI confirms a posterolateral prolapsed intervertebral disc (PID) at the L4–L5 level protruding through the thin posterior annulus fibrosus.",
    "question": "The MOST likely spinal nerve root compressed by this herniation is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "L3 spinal nerve root",
        "rationale": "The L3 nerve root exits one level higher (L3–L4) and is unaffected by an L4–L5 disc prolapse."
      },
      {
        "letter": "B",
        "text": "L5 spinal nerve root",
        "rationale": "Posterolateral lumbar disc herniation compresses the traversing nerve root below the disc level; thus an L4–L5 disc protrusion compresses the L5 spinal nerve root."
      },
      {
        "letter": "C",
        "text": "S1 spinal nerve root",
        "rationale": "The S1 spinal nerve root is typically compressed by an L5–S1 posterolateral disc herniation."
      },
      {
        "letter": "D",
        "text": "L4 spinal nerve root",
        "rationale": "The L4 spinal nerve exits above the L4–L5 disc and is spared in a typical posterolateral herniation."
      }
    ],
    "clinicalPearl": "In posterolateral lumbar PID, always match the lower vertebra: L4–L5 compresses L5, and L5–S1 compresses S1."
  },
  {
    "id": "msk_ana_l10_12_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Ligaments of the Vertebral Column",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old passenger sustains a sudden forced hyperextension injury of the cervical spine during a rear-end motor vehicle accident. An anatomy lecturer notes that only one major longitudinal ligament running along the vertebral bodies directly resists hyperextension of the vertebral column.",
    "question": "The MOST likely ligament stretched in this injury is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Supraspinous ligament",
        "rationale": "The supraspinous ligament connects the tips of adjacent spinous processes and limits excessive flexion."
      },
      {
        "letter": "B",
        "text": "Posterior longitudinal ligament",
        "rationale": "The narrower, weaker posterior longitudinal ligament runs inside the vertebral canal and resists hyperflexion."
      },
      {
        "letter": "C",
        "text": "Anterior longitudinal ligament",
        "rationale": "The anterior longitudinal ligament (ALL) is a strong, broad band along the anterior vertebral bodies from sacrum to C1 and is the ONLY spinal ligament that limits hyperextension."
      },
      {
        "letter": "D",
        "text": "Ligamentum flavum",
        "rationale": "Ligamenta flava connect adjacent laminae and assist return to upright posture (resisting flexion)."
      }
    ],
    "clinicalPearl": "ALL is the only spinal ligament preventing hyperextension; PLL, ligamentum flavum, interspinous, and supraspinous ligaments all resist flexion."
  },
  {
    "id": "msk_ana_l10_12_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Sacral Hiatus & Caudal Epidural Block",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An anesthetist prepares to perform a caudal epidural block on a pediatric patient by locating the inverted U-shaped sacral hiatus at the lower end of the posterior sacrum. To confirm needle entry, the anesthetist palpates two prominent bony landmarks flanking the hiatus that represent remnants of the inferior articular processes of S5.",
    "question": "The MOST likely surface landmarks being palpated are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Lateral sacral crests",
        "rationale": "Lateral sacral crests represent fused transverse processes on the dorsal surface of the sacrum."
      },
      {
        "letter": "B",
        "text": "Sacral promontory",
        "rationale": "The sacral promontory is the anterior projecting margin of the S1 vertebral body inside the pelvis."
      },
      {
        "letter": "C",
        "text": "Auricular surfaces",
        "rationale": "Auricular surfaces are ear-shaped upper lateral surfaces articulating with the ilium at the sacroiliac joints."
      },
      {
        "letter": "D",
        "text": "Sacral cornua",
        "rationale": "The sacral cornua are remnants of the inferior articular processes of S5 and serve as the key surface landmarks for locating the sacral hiatus during a caudal epidural block."
      }
    ],
    "clinicalPearl": "Palpate the sacral cornua (S5 inferior articular process remnants) to locate the inverted U-shaped sacral hiatus for a caudal epidural block."
  },
  {
    "id": "msk_ana_l10_12_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L10 — Deep Back Muscles / Erector Spinae",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a back anatomy practical, students inspect the erector spinae—the primary extensors of the vertebral column—lying posterolaterally between the spinous processes and the angles of the ribs. The examiner pins the middle (intermediate) longitudinal muscle column situated between the lateral iliocostalis and medial spinalis columns.",
    "question": "The MOST likely muscle pinned is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Longissimus",
        "rationale": "Erector spinae consists of three longitudinal columns from lateral to medial: iliocostalis (lateral), longissimus (intermediate), and spinalis (medial)."
      },
      {
        "letter": "B",
        "text": "Spinalis",
        "rationale": "Spinalis forms the medial column of the erector spinae."
      },
      {
        "letter": "C",
        "text": "Multifidus",
        "rationale": "Multifidus belongs to the deep layer of intrinsic back muscles (with semispinalis and rotatores) lying deep to erector spinae."
      },
      {
        "letter": "D",
        "text": "Iliocostalis",
        "rationale": "Iliocostalis forms the lateral column of the erector spinae."
      }
    ],
    "clinicalPearl": "Remember erector spinae columns lateral-to-medial with \"I Love Standing\" (Iliocostalis, Longissimus, Spinalis)."
  },
  {
    "id": "msk_ana_l10_12_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Dangerous Area of the Scalp",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old boy presents with a deep scalp wound that becomes severely infected. Within 48 hours, he develops high fever and neurological signs from intracranial spread of infection via valveless emissary veins communicating with the dural venous sinuses.",
    "question": "The MOST likely scalp layer in which this infection accumulated and spread is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pericranium",
        "rationale": "Pericranium (5th layer) is the external periosteum tightly bound to the skull at suture lines."
      },
      {
        "letter": "B",
        "text": "Loose areolar tissue",
        "rationale": "The spongy loose areolar tissue (4th layer of SCALP) forms a potential space containing valveless emissary veins that connect scalp veins to intracranial venous sinuses, earning it the name \"dangerous area of the scalp.\""
      },
      {
        "letter": "C",
        "text": "Dense connective tissue",
        "rationale": "Dense connective tissue (2nd layer) contains firmly adherent arteries causing profuse bleeding, but is not the loose potential space housing emissary vein spread."
      },
      {
        "letter": "D",
        "text": "Epicranial aponeurosis",
        "rationale": "Epicranial aponeurosis (3rd layer) is a strong tendinous sheet connecting frontalis and occipitalis."
      }
    ],
    "clinicalPearl": "The 4th layer of SCALP (Loose areolar tissue) is the \"dangerous area of the scalp\" because pus or blood spreads freely and valveless emissary veins communicate with intracranial venous sinuses."
  },
  {
    "id": "msk_ana_l10_12_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Bell Palsy / Facial Expression Muscles",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old woman wakes up with acute right-sided Bell palsy due to facial nerve (CN VII) dysfunction. In addition to a smooth forehead and drooping mouth corner, she complains that chewed food repeatedly collects and gets stuck in her right cheek vestibule during meals.",
    "question": "The MOST likely paralyzed muscle responsible for food trapping in the cheek is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Orbicularis oris",
        "rationale": "Orbicularis oris seals the lips; its paralysis causes drooling, inability to whistle, and difficulty pronouncing \"B/P/M\" sounds."
      },
      {
        "letter": "B",
        "text": "Zygomaticus major",
        "rationale": "Zygomaticus major elevates the corner of the mouth for smiling; its paralysis causes facial drooping and pulling of the mouth toward the healthy side."
      },
      {
        "letter": "C",
        "text": "Buccinator",
        "rationale": "Buccinator compresses the cheek against the teeth to keep food between the teeth during chewing; its paralysis in Bell palsy causes food to accumulate in the cheek vestibule."
      },
      {
        "letter": "D",
        "text": "Masseter",
        "rationale": "Masseter is a muscle of mastication innervated by CN V3 (mandibular nerve), so it is spared in CN VII Bell palsy."
      }
    ],
    "clinicalPearl": "In Bell palsy (CN VII), buccinator paralysis traps food in the cheek vestibule, while orbicularis oculi paralysis risks corneal ulcers and orbicularis oris paralysis causes drooling."
  },
  {
    "id": "msk_ana_l10_12_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Muscles of Mastication",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 47-year-old man presents with temporomandibular joint dysfunction and weakness in opening his mouth widely. An oral surgeon explains that while three of the four muscles of mastication close (elevate) the jaw, only one muscle of mastication actively depresses and protrudes the mandible during bilateral contraction.",
    "question": "The MOST likely muscle described is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Temporalis",
        "rationale": "Temporalis elevates and retracts the mandible."
      },
      {
        "letter": "B",
        "text": "Masseter",
        "rationale": "Masseter elevates and retracts the mandible to occlude the teeth."
      },
      {
        "letter": "C",
        "text": "Medial pterygoid",
        "rationale": "Medial pterygoid elevates the mandible and assists side-to-side movement."
      },
      {
        "letter": "D",
        "text": "Lateral pterygoid",
        "rationale": "The lateral pterygoid (origin: lateral surface of lateral pterygoid plate; insertion: neck of mandible and TMJ) is the sole muscle of mastication that depresses and protrudes the mandible bilaterally."
      }
    ],
    "clinicalPearl": "All muscles of mastication are supplied by CN V3 and elevate the jaw EXCEPT lateral pterygoid, which depresses and protrudes the jaw. # SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "msk_ana_l10_12_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Facial Artery Pulse Landmark",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an anesthesia practical, medical students are asked to palpate the facial artery pulse on a volunteer's jawline. The lecturer instructs them to feel along the inferior border of the mandible immediately adjacent to a specific muscle of mastication where the tortuous artery hooks upward onto the face.",
    "question": "The MOST accurate surface landmark to palpate the facial artery pulse is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Anterior border of masseter",
        "rationale": "The facial artery (branch of external carotid artery) curves around the inferior border of the mandible directly anterior to the masseter muscle, where its pulse is readily palpable."
      },
      {
        "letter": "B",
        "text": "Anterior border of temporalis",
        "rationale": "The superficial temporal artery—not the facial artery—is palpated in front of the auricle over the temporal region."
      },
      {
        "letter": "C",
        "text": "Posterior border of masseter",
        "rationale": "The facial artery hooks around the mandible anterior—not posterior—to the masseter."
      },
      {
        "letter": "D",
        "text": "Superior border of buccinator",
        "rationale": "The facial artery ascends tortuously across the face toward the medial angle of the eye, but its pulse point is at the inferior mandibular border anterior to masseter."
      }
    ],
    "clinicalPearl": "Palpate the facial pulse at the inferior border of the mandible directly anterior to the masseter muscle."
  },
  {
    "id": "msk_ana_l10_12_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L11 — Danger Area of Face / Cavernous Sinus Thrombosis",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 23-year-old man squeezes a painful pustule on the side of his nose within the \"danger area of the face.\" Three days later, he develops severe headache, periorbital edema, fever, and cranial nerve palsies diagnosed as cavernous sinus thrombosis.",
    "question": "The MOST direct valveless venous communication carrying infection from the facial vein into the cavernous sinus is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "External jugular vein",
        "rationale": "The external jugular vein is formed by the posterior division of the retromandibular vein and posterior auricular vein and drains into the subclavian vein."
      },
      {
        "letter": "B",
        "text": "Superior ophthalmic vein",
        "rationale": "The valveless facial vein communicates directly with the cavernous sinus via the superior ophthalmic vein (and also communicates with the pterygoid venous plexus via the deep facial vein)."
      },
      {
        "letter": "C",
        "text": "Retromandibular vein",
        "rationale": "The retromandibular vein is formed within the parotid gland by the union of the superficial temporal and maxillary veins."
      },
      {
        "letter": "D",
        "text": "Posterior auricular vein",
        "rationale": "The posterior auricular vein drains the posterior scalp behind the ear into the external jugular vein."
      }
    ],
    "clinicalPearl": "Infections in the \"danger triangle of the face\" can spread via the valveless facial vein -> superior ophthalmic vein -> cavernous sinus, causing cavernous sinus thrombosis."
  },
  {
    "id": "msk_ana_l10_12_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Deep Cervical Fascia & Spread of Neck Infections",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 51-year-old diabetic man develops a deep neck abscess located between the investing layer of deep cervical fascia and the visceral part of the pretracheal layer surrounding the trachea and esophagus. The surgical team warns that unlike infections superficial to the muscular pretracheal layer (which stop at the sternal manubrium), this abscess can track downward unimpeded.",
    "question": "The MOST likely region this infection may spread into inferiorly is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Posterior cranial fossa",
        "rationale": "While the carotid sheath communicates superiorly with the cranial cavity, pretracheal visceral infections track inferiorly into the thorax."
      },
      {
        "letter": "B",
        "text": "Submental triangle",
        "rationale": "The submental triangle lies superiorly beneath the chin between the anterior bellies of digastric, above the hyoid bone."
      },
      {
        "letter": "C",
        "text": "Thoracic cavity",
        "rationale": "Because the visceral part of the pretracheal layer extends inferiorly from the hyoid bone into the thorax to blend with the fibrous pericardium, infections between the investing layer and visceral pretracheal fascia can spread directly into the thoracic cavity (mediastinum)."
      },
      {
        "letter": "D",
        "text": "Axillary sheath",
        "rationale": "The prevertebral fascia—not the pretracheal fascia—continues laterally as the axillary sheath."
      }
    ],
    "clinicalPearl": "Neck infection between investing and muscular pretracheal fascia is contained by the manubrium; infection involving the visceral pretracheal layer can descend into the thoracic cavity."
  },
  {
    "id": "msk_ana_l10_12_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Sternocleidomastoid Action & Testing",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old woman presents for cranial nerve examination following a right-sided neck procedure. When asked to turn her chin toward the left against resistance, the examiner notes weakness and absence of a visible, palpable strap-like muscle bulge along the right anterolateral neck.",
    "question": "The MOST likely muscle and nerve impaired in this patient are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Right trapezius and cervical plexus (C2–C3)",
        "rationale": "Trapezius (CN XI) is tested by shrugging the shoulders against resistance."
      },
      {
        "letter": "B",
        "text": "Left sternocleidomastoid and spinal accessory nerve (CN XI)",
        "rationale": "The left sternocleidomastoid rotates the chin toward the right, not the left."
      },
      {
        "letter": "C",
        "text": "Right platysma and facial nerve (CN VII)",
        "rationale": "Platysma (CN VII) tenses neck skin and depresses the mandible/mouth corners, not contralateral head rotation."
      },
      {
        "letter": "D",
        "text": "Right sternocleidomastoid and spinal accessory nerve (CN XI)",
        "rationale": "Unilateral contraction of the right sternocleidomastoid (innervated by CN XI) produces ipsilateral lateral flexion (right ear toward right shoulder) and contralateral rotation of the head (chin rotates toward the left)."
      }
    ],
    "clinicalPearl": "Test the right SCM (CN XI) by having the patient turn their chin to the LEFT against resistance."
  },
  {
    "id": "msk_ana_l10_12_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Carotid Sinus Baroreceptor",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 71-year-old man experiences episodes of dizziness and slowing of his heart rate whenever he wears a tight shirt collar compressing the carotid triangle at the level of the upper border of the thyroid cartilage (C4). His physician explains that pressure stimulates a baroreceptor located in the dilatation of the proximal internal carotid artery.",
    "question": "The MOST likely primary nerve innervating this baroreceptor is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Glossopharyngeal nerve (CN IX)",
        "rationale": "The carotid sinus is a baroreceptor dilatation of the proximal internal carotid artery that detects arterial blood pressure changes and is innervated mainly by the glossopharyngeal nerve (CN IX), with contribution from CN X."
      },
      {
        "letter": "B",
        "text": "Hypoglossal nerve (CN XII)",
        "rationale": "The hypoglossal nerve (CN XII) is a motor nerve to the tongue found in the submandibular triangle, not the baroreceptor afferent."
      },
      {
        "letter": "C",
        "text": "Spinal accessory nerve (CN XI)",
        "rationale": "The spinal accessory nerve (CN XI) supplies sternocleidomastoid and trapezius."
      },
      {
        "letter": "D",
        "text": "Facial nerve (CN VII)",
        "rationale": "The facial nerve (CN VII) innervates muscles of facial expression, stylohyoid, and posterior belly of digastric."
      }
    ],
    "clinicalPearl": "Carotid sinus (proximal ICA) = baroreceptor (BP) innervated mainly by CN IX (plus CN X); Carotid body (bifurcation at C4) = chemoreceptor (blood O₂)."
  },
  {
    "id": "msk_ana_l10_12_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Posterior Triangle / Occipital Triangle Contents",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old man undergoes an excisional lymph node biopsy in the upper subdivision of the posterior triangle of the neck (occipital triangle), bounded by the posterior border of SCM, anterior border of trapezius, and inferior belly of omohyoid. Postoperatively, he cannot shrug his ipsilateral shoulder against resistance.",
    "question": "The MOST likely nerve injured during the biopsy is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Hypoglossal nerve (CN XII)",
        "rationale": "The hypoglossal nerve (CN XII) runs in the submandibular (digastric) triangle of the anterior neck."
      },
      {
        "letter": "B",
        "text": "Spinal accessory nerve (CN XI)",
        "rationale": "The spinal accessory nerve (CN XI) courses superficially across the occipital triangle of the posterior triangle to supply trapezius; injury causes inability to shrug the shoulder against resistance."
      },
      {
        "letter": "C",
        "text": "Great auricular nerve (C2–C3)",
        "rationale": "The great auricular nerve (C2–C3) is purely cutaneous (emerging at the nerve point of the neck) and does not innervate trapezius."
      },
      {
        "letter": "D",
        "text": "Vagus nerve (CN X)",
        "rationale": "The vagus nerve (CN X) runs deep inside the carotid sheath within the anterior (carotid) triangle."
      }
    ],
    "clinicalPearl": "The spinal accessory nerve (CN XI) lies superficially in the occipital triangle and is vulnerable during posterior triangle lymph node biopsy, causing impaired shoulder shrug."
  },
  {
    "id": "msk_ana_l10_12_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "L12 — Subclavian Artery Parts & Branches",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a surgical anatomy tutorial on the root of the neck, the lecturer explains how the anterior scalene muscle divides the subclavian artery into three anatomical parts. The students are asked to identify the single arterial trunk that arises from the second part of the subclavian artery directly posterior to the anterior scalene muscle.",
    "question": "The MOST likely branch arising from this part is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Internal thoracic artery",
        "rationale": "The internal thoracic artery arises from the 1st part of the subclavian artery (medial to scalenus anterior)."
      },
      {
        "letter": "B",
        "text": "Vertebral artery",
        "rationale": "The vertebral artery arises from the 1st part of the subclavian artery (medial to scalenus anterior)."
      },
      {
        "letter": "C",
        "text": "Costocervical trunk",
        "rationale": "The 2nd part of the subclavian artery lies posterior to scalenus anterior and gives off the costocervical trunk."
      },
      {
        "letter": "D",
        "text": "Thyrocervical trunk",
        "rationale": "The thyrocervical trunk arises from the 1st part of the subclavian artery (medial to scalenus anterior)."
      }
    ],
    "clinicalPearl": "Subclavian artery branches relative to scalenus anterior: 1st part (medial) = Vertebral, Thyrocervical, Internal thoracic; 2nd part (posterior) = Costocervical trunk; 3rd part (lateral) = usually no branches. ---"
  },
  {
    "id": "msk_ana_l10_12_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "(L10 — Regional Vertebrae & Intervertebral Discs)",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State THREE (3) distinguishing anatomical features of a typical cervical vertebra and THREE (3) distinguishing anatomical features of a typical lumbar vertebra. (3 M)\n(b) Describe the two structural components of an intervertebral disc and explain why a prolapsed intervertebral disc (PID) most commonly herniates posterolaterally at L4–L5 or L5–S1, stating which nerve root is compressed in an L4–L5 posterolateral herniation. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Typical Cervical vs. Typical Lumbar Vertebrae (3 M):\nTypical cervical vertebra (any 3 × 0.5 M = 1.5 M): Foramen transversarium in transverse process (transmitting vertebral artery C1–C6); short bifid spinous process; small broad/rectangular body with uncus (uncinate process); large triangular vertebral foramen; anterior and posterior tubercles on transverse process; nearly horizontal articular facets.\nTypical lumbar vertebra (any 3 × 0.5 M = 1.5 M): Large kidney-shaped body; triangular vertebral foramen; long, thin transverse processes; short, thick, quadrangular spinous process; nearly vertical facets (superior directed medially, inferior directed laterally); short laminae creating wide interlaminar space.\n(b) Intervertebral Disc Structure & PID Mechanism (3 M):\nAnnulus fibrosus: Outer fibrocartilaginous ring composed of concentric lamellae with alternating oblique fiber directions for strength/limiting rotation; thinner posteriorly (0.75 M)\nNucleus pulposus: Central semifluid, gelatinous, water-rich, avascular core situated slightly posterior to center; acts as shock absorber and semifluid fulcrum (0.75 M)\nWhy posterolateral herniation occurs: Annulus fibrosus is thinner posteriorly (0.5 M) and lacks direct support from the anterior longitudinal ligament (ALL) or posterior longitudinal ligament (PLL) posterolaterally (0.5 M)\nNerve root compressed at L4–L5: Compresses the traversing L5 spinal nerve root (below the disc level, sparing exiting L4) (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) State THREE (3) distinguishing anatomical features of a typical cervical vertebra and THREE (3) distinguishing anatomical features of a typical lumbar vertebra. (3 M)\n(b) Describe the two structural components of an intervertebral disc and explain why a prolapsed intervertebral disc (PID) most commonly herniates posterolaterally at L4–L5 or L5–S1, stating which nerve root is compressed in an L4–L5 posterolateral herniation. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Typical Cervical vs. Typical Lumbar Vertebrae (3 M):\nTypical cervical vertebra (any 3 × 0.5 M = 1.5 M): Foramen transversarium in transverse process (transmitting vertebral artery C1–C6); short bifid spinous process; small broad/rectangular body with uncus (uncinate process); large triangular vertebral foramen; anterior and posterior tubercles on transverse process; nearly horizontal articular facets.\nTypical lumbar vertebra (any 3 × 0.5 M = 1.5 M): Large kidney-shaped body; triangular vertebral foramen; long, thin transverse processes; short, thick, quadrangular spinous process; nearly vertical facets (superior directed medially, inferior directed laterally); short laminae creating wide interlaminar space.\n(b) Intervertebral Disc Structure & PID Mechanism (3 M):\nAnnulus fibrosus: Outer fibrocartilaginous ring composed of concentric lamellae with alternating oblique fiber directions for strength/limiting rotation; thinner posteriorly (0.75 M)\nNucleus pulposus: Central semifluid, gelatinous, water-rich, avascular core situated slightly posterior to center; acts as shock absorber and semifluid fulcrum (0.75 M)\nWhy posterolateral herniation occurs: Annulus fibrosus is thinner posteriorly (0.5 M) and lacks direct support from the anterior longitudinal ligament (ALL) or posterior longitudinal ligament (PLL) posterolaterally (0.5 M)\nNerve root compressed at L4–L5: Compresses the traversing L5 spinal nerve root (below the disc level, sparing exiting L4) (0.5 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l10_12_seq_1_r1",
        "label": "Complete answer covering key points of (L10 — Regional Vertebrae & Intervertebral Discs)",
        "marks": 6,
        "keywords": [
          "(l10 — regional vert"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "(L10 — Vertebral Curvatures, Ligaments & Deep Back Muscles)",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast primary and secondary vertebral curvatures in terms of spinal regions, direction of concavity, and timing of development. (2 M)\n(b) Compare the anterior longitudinal ligament (ALL) and posterior longitudinal ligament (PLL) with respect to location, strength, and spinal movement limited. (2 M)\n(c) Name the three layers of the deep (intrinsic) back muscles, list the three longitudinal columns of erector spinae, and state their nerve supply. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Primary vs. Secondary Curvatures (2 M):\nPrimary (1°) curvatures: Thoracic kyphosis and sacral kyphosis (0.5 M); concave anteriorly, begin developing during fetal life (0.5 M)\nSecondary (2°) curvatures: Cervical lordosis (develops when infant raises/holds head erect) and lumbar lordosis (develops when child stands/walks) (0.5 M); concave posteriorly (0.5 M)\n(b) ALL vs. PLL Comparison (2 M):\nAnterior longitudinal ligament (ALL): Strong, broad band on anterior vertebral bodies (sacrum to C1) (0.5 M); prevents/limits hyperextension (the ONLY ligament limiting extension) (0.5 M)\nPosterior longitudinal ligament (PLL): Narrower, weaker band inside vertebral canal on posterior vertebral bodies (0.5 M); resists hyperflexion and helps prevent posterior disc herniation (0.5 M)\n(c) Deep (Intrinsic) Back Muscles (2 M):\nThree layers: Superficial (splenius capitis & cervicis), Intermediate (erector spinae), Deep (semispinalis, multifidus, rotatores) (0.75 M — 0.25 M each)\nErector spinae columns (lateral to medial): Iliocostalis, Longissimus, Spinalis (0.75 M — 0.25 M each)\nInnervation: Posterior rami of spinal nerves (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Contrast primary and secondary vertebral curvatures in terms of spinal regions, direction of concavity, and timing of development. (2 M)\n(b) Compare the anterior longitudinal ligament (ALL) and posterior longitudinal ligament (PLL) with respect to location, strength, and spinal movement limited. (2 M)\n(c) Name the three layers of the deep (intrinsic) back muscles, list the three longitudinal columns of erector spinae, and state their nerve supply. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Primary vs. Secondary Curvatures (2 M):\nPrimary (1°) curvatures: Thoracic kyphosis and sacral kyphosis (0.5 M); concave anteriorly, begin developing during fetal life (0.5 M)\nSecondary (2°) curvatures: Cervical lordosis (develops when infant raises/holds head erect) and lumbar lordosis (develops when child stands/walks) (0.5 M); concave posteriorly (0.5 M)\n(b) ALL vs. PLL Comparison (2 M):\nAnterior longitudinal ligament (ALL): Strong, broad band on anterior vertebral bodies (sacrum to C1) (0.5 M); prevents/limits hyperextension (the ONLY ligament limiting extension) (0.5 M)\nPosterior longitudinal ligament (PLL): Narrower, weaker band inside vertebral canal on posterior vertebral bodies (0.5 M); resists hyperflexion and helps prevent posterior disc herniation (0.5 M)\n(c) Deep (Intrinsic) Back Muscles (2 M):\nThree layers: Superficial (splenius capitis & cervicis), Intermediate (erector spinae), Deep (semispinalis, multifidus, rotatores) (0.75 M — 0.25 M each)\nErector spinae columns (lateral to medial): Iliocostalis, Longissimus, Spinalis (0.75 M — 0.25 M each)\nInnervation: Posterior rami of spinal nerves (0.5 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l10_12_seq_2_r1",
        "label": "Complete answer covering key points of (L10 — Vertebral Curvatures, Ligaments & Deep Back Muscles)",
        "marks": 6,
        "keywords": [
          "(l10 — vertebral cur"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "(L11 — Scalp Layers, Profuse Bleeding & Periorbital Ecchymosis)",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 30-year-old construction worker strikes his forehead against a steel scaffold, sustaining a deep scalp laceration that bleeds profusely. Twenty-four hours later, despite having no direct blow to his eyes, he develops bilateral \"black eyes\" (periorbital ecchymosis).\n(a) List the five layers of the scalp in order from superficial to deep and identify which layers constitute the \"scalp proper.\" (2 M)\n(b) Explain the anatomical basis for (i) profuse bleeding from scalp wounds and (ii) the development of a black eye following a forehead injury. (2 M)\n(c) Explain why the fourth layer is termed the \"dangerous area of the scalp,\" and name TWO (2) arteries from the internal carotid artery and TWO (2) arteries from the external carotid artery supplying the scalp. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Five Layers of Scalp & Scalp Proper (2 M):\nS — Skin; C — Connective tissue (dense fibrofatty); A — Aponeurosis (epicranial aponeurosis / galea aponeurotica); L — Loose areolar tissue; P — Pericranium (1.5 M — 0.3 M each, or 1.5 M for all 5 in correct order)\nScalp proper (surgical layers): First 3 layers — Skin, Connective tissue, and Aponeurosis (firmly adherent and inseparable) (0.5 M)\n(b) Profuse Bleeding & Black Eye (2 M):\n(i) Profuse bleeding: Arteries in the dense connective tissue layer are firmly adherent to the fibrous network, preventing them from constricting/retracting when cut (plus free arterial anastomoses across the midline) (1 M)\n(ii) Black eye (periorbital ecchymosis): Bleeding in the loose areolar tissue layer tracks anteriorly beneath the frontalis muscle and settles in the loose tissue of the eyelids (1 M)\n(c) Dangerous Area of Scalp & Arterial Supply (2 M):\nDangerous area: Loose areolar tissue is a spongy potential space containing valveless emissary veins connecting scalp veins to intracranial venous sinuses, allowing infection to spread intracranially (1 M)\nICA branches (2 × 0.25 M = 0.5 M): Supratrochlear artery, Supraorbital artery\nECA branches (any 2 × 0.25 M = 0.5 M): Superficial temporal artery, Posterior auricular artery, Occipital artery\n---",
    "totalMarks": 6,
    "modelAnswer": "A 30-year-old construction worker strikes his forehead against a steel scaffold, sustaining a deep scalp laceration that bleeds profusely. Twenty-four hours later, despite having no direct blow to his eyes, he develops bilateral \"black eyes\" (periorbital ecchymosis).\n(a) List the five layers of the scalp in order from superficial to deep and identify which layers constitute the \"scalp proper.\" (2 M)\n(b) Explain the anatomical basis for (i) profuse bleeding from scalp wounds and (ii) the development of a black eye following a forehead injury. (2 M)\n(c) Explain why the fourth layer is termed the \"dangerous area of the scalp,\" and name TWO (2) arteries from the internal carotid artery and TWO (2) arteries from the external carotid artery supplying the scalp. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Five Layers of Scalp & Scalp Proper (2 M):\nS — Skin; C — Connective tissue (dense fibrofatty); A — Aponeurosis (epicranial aponeurosis / galea aponeurotica); L — Loose areolar tissue; P — Pericranium (1.5 M — 0.3 M each, or 1.5 M for all 5 in correct order)\nScalp proper (surgical layers): First 3 layers — Skin, Connective tissue, and Aponeurosis (firmly adherent and inseparable) (0.5 M)\n(b) Profuse Bleeding & Black Eye (2 M):\n(i) Profuse bleeding: Arteries in the dense connective tissue layer are firmly adherent to the fibrous network, preventing them from constricting/retracting when cut (plus free arterial anastomoses across the midline) (1 M)\n(ii) Black eye (periorbital ecchymosis): Bleeding in the loose areolar tissue layer tracks anteriorly beneath the frontalis muscle and settles in the loose tissue of the eyelids (1 M)\n(c) Dangerous Area of Scalp & Arterial Supply (2 M):\nDangerous area: Loose areolar tissue is a spongy potential space containing valveless emissary veins connecting scalp veins to intracranial venous sinuses, allowing infection to spread intracranially (1 M)\nICA branches (2 × 0.25 M = 0.5 M): Supratrochlear artery, Supraorbital artery\nECA branches (any 2 × 0.25 M = 0.5 M): Superficial temporal artery, Posterior auricular artery, Occipital artery\n---",
    "rubric": [
      {
        "id": "msk_ana_l10_12_seq_3_r1",
        "label": "Complete answer covering key points of (L11 — Scalp Layers, Profuse Bleeding & Periorbital Ecchymosis)",
        "marks": 6,
        "keywords": [
          "(l11 — scalp layers,"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "(L11 — Bell Palsy, Muscles of Mastication & Danger Area of Face)",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "In the ENT clinic, Patient A presents with acute unilateral facial paralysis (Bell palsy) affecting CN VII, while Patient B is admitted with cavernous sinus thrombosis after squeezing an infected pimple on the nose.\n(a) For Patient A, list FOUR (4) facial muscles affected in Bell palsy and state the specific clinical deficit resulting from paralysis of each muscle. (2 M)\n(b) List all FOUR (4) muscles of mastication, state their common motor innervation, and identify which single muscle depresses and protrudes the mandible. (2 M)\n(c) For Patient B, describe the two main venous pathways by which infection spreads from the valveless facial vein into deeper cranial venous structures. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Bell Palsy — 4 Muscles & Clinical Deficits (2 M — 0.5 M per paired muscle + deficit):\nFrontalis -> Flat/smooth forehead; inability to raise eyebrow or wrinkle brow (0.5 M)\nOrbicularis oculi -> Inability to close eye/blink; dry eye; risk of corneal ulcers (0.5 M)\nBuccinator -> Food stuck/accumulates in cheek vestibule during chewing (0.5 M)\nOrbicularis oris -> Drooling; inability to seal lips/whistle; \"B/P/M\" speech difficulty (0.5 M)\n(Also accepted) Zygomaticus major -> Facial drooping; mouth pulled to healthy side; asymmetrical smile (0.5 M)\n(b) Muscles of Mastication (2 M):\nFour muscles (0.25 M each = 1 M): Masseter, Temporalis, Medial pterygoid, Lateral pterygoid\nCommon motor innervation: Mandibular division of trigeminal nerve (CN V3) (0.5 M)\nSole muscle depressing & protruding mandible: Lateral pterygoid (0.5 M)\n(c) Venous Spread from Danger Area of Face (2 M):\nFacial vein is valveless, permitting retrograde spread of infection (0.5 M)\nPathway 1: Facial vein -> superior ophthalmic vein -> cavernous sinus (0.75 M)\nPathway 2: Facial vein -> deep facial vein -> pterygoid venous plexus (0.75 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "In the ENT clinic, Patient A presents with acute unilateral facial paralysis (Bell palsy) affecting CN VII, while Patient B is admitted with cavernous sinus thrombosis after squeezing an infected pimple on the nose.\n(a) For Patient A, list FOUR (4) facial muscles affected in Bell palsy and state the specific clinical deficit resulting from paralysis of each muscle. (2 M)\n(b) List all FOUR (4) muscles of mastication, state their common motor innervation, and identify which single muscle depresses and protrudes the mandible. (2 M)\n(c) For Patient B, describe the two main venous pathways by which infection spreads from the valveless facial vein into deeper cranial venous structures. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Bell Palsy — 4 Muscles & Clinical Deficits (2 M — 0.5 M per paired muscle + deficit):\nFrontalis -> Flat/smooth forehead; inability to raise eyebrow or wrinkle brow (0.5 M)\nOrbicularis oculi -> Inability to close eye/blink; dry eye; risk of corneal ulcers (0.5 M)\nBuccinator -> Food stuck/accumulates in cheek vestibule during chewing (0.5 M)\nOrbicularis oris -> Drooling; inability to seal lips/whistle; \"B/P/M\" speech difficulty (0.5 M)\n(Also accepted) Zygomaticus major -> Facial drooping; mouth pulled to healthy side; asymmetrical smile (0.5 M)\n(b) Muscles of Mastication (2 M):\nFour muscles (0.25 M each = 1 M): Masseter, Temporalis, Medial pterygoid, Lateral pterygoid\nCommon motor innervation: Mandibular division of trigeminal nerve (CN V3) (0.5 M)\nSole muscle depressing & protruding mandible: Lateral pterygoid (0.5 M)\n(c) Venous Spread from Danger Area of Face (2 M):\nFacial vein is valveless, permitting retrograde spread of infection (0.5 M)\nPathway 1: Facial vein -> superior ophthalmic vein -> cavernous sinus (0.75 M)\nPathway 2: Facial vein -> deep facial vein -> pterygoid venous plexus (0.75 M)\n---",
    "rubric": [
      {
        "id": "msk_ana_l10_12_seq_4_r1",
        "label": "Complete answer covering key points of (L11 — Bell Palsy, Muscles of Mastication & Danger Area of Face)",
        "marks": 6,
        "keywords": [
          "(l11 — bell palsy, m"
        ]
      }
    ]
  },
  {
    "id": "msk_ana_l10_12_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "ANA",
    "semester": 1,
    "lectureId": "lec-msk-l10-l12-vertebral-column-back-muscles-scalp-face",
    "lectureTitle": "L10–L12: Vertebral Column, Back Muscles, Scalp, Face & Neck",
    "title": "(L12 — Cervical Fascia, Neck Triangles, Subclavian Cannulation & Lymphatics)",
    "sourceTag": "UiTM MSK · ANA L10–L12",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A surgical trainee prepares to assist with a neck exploration involving the anterior and posterior triangles and central venous access via the subclavian vein.\n(a) List the FOUR (4) components of the deep cervical fascia and name FOUR (4) contents of the carotid sheath. (2 M)\n(b) State the boundaries and TWO (2) key contents for each of the following: (i) Carotid triangle and (ii) Occipital triangle. (2 M)\n(c) State the final drainage pathway of the superficial and deep cervical lymph nodes, and list TWO (2) major complications of subclavian vein cannulation. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Deep Cervical Fascia & Carotid Sheath Contents (2 M):\n4 deep cervical fascia components (0.25 M each = 1 M): Investing layer, Pretracheal layer, Prevertebral layer, Carotid sheath\nAny 4 contents of carotid sheath (0.25 M each = 1 M): Common carotid artery (CCA), Internal carotid artery (ICA), Internal jugular vein (IJV), Vagus nerve (CN X), Deep cervical lymph nodes, Sympathetic fibers\n(b) Carotid Triangle & Occipital Triangle (2 M):\n(i) Carotid triangle (1 M): Boundaries (0.5 M) — superior: posterior belly of digastric; inferior: superior belly of omohyoid; posterior: anterior border of SCM. Any 2 contents (0.5 M) — carotid sheath (CCA/IJV/CN X), ansa cervicalis, carotid sinus, carotid body, deep cervical LN.\n(ii) Occipital triangle (1 M): Boundaries (0.5 M) — anterior: posterior border of SCM; posterior: anterior border of trapezius; inferior: inferior belly of omohyoid. Contents (0.5 M) — spinal accessory nerve (CN XI) and cutaneous branches of cervical plexus.\n(c) Cervical Lymphatic Drainage & Subclavian Cannulation Complications (2 M):\nLymphatic drainage: Superficial cervical lymph nodes (anterior & lateral) drain into deep cervical lymph nodes (along IJV) (0.5 M); deep cervical lymph nodes receive all head & neck lymph and drain into the jugular lymphatic trunk (0.5 M)\nTwo complications of subclavian vein cannulation (0.5 M each = 1 M): Pneumothorax (0.5 M) and Arterial puncture (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "A surgical trainee prepares to assist with a neck exploration involving the anterior and posterior triangles and central venous access via the subclavian vein.\n(a) List the FOUR (4) components of the deep cervical fascia and name FOUR (4) contents of the carotid sheath. (2 M)\n(b) State the boundaries and TWO (2) key contents for each of the following: (i) Carotid triangle and (ii) Occipital triangle. (2 M)\n(c) State the final drainage pathway of the superficial and deep cervical lymph nodes, and list TWO (2) major complications of subclavian vein cannulation. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Deep Cervical Fascia & Carotid Sheath Contents (2 M):\n4 deep cervical fascia components (0.25 M each = 1 M): Investing layer, Pretracheal layer, Prevertebral layer, Carotid sheath\nAny 4 contents of carotid sheath (0.25 M each = 1 M): Common carotid artery (CCA), Internal carotid artery (ICA), Internal jugular vein (IJV), Vagus nerve (CN X), Deep cervical lymph nodes, Sympathetic fibers\n(b) Carotid Triangle & Occipital Triangle (2 M):\n(i) Carotid triangle (1 M): Boundaries (0.5 M) — superior: posterior belly of digastric; inferior: superior belly of omohyoid; posterior: anterior border of SCM. Any 2 contents (0.5 M) — carotid sheath (CCA/IJV/CN X), ansa cervicalis, carotid sinus, carotid body, deep cervical LN.\n(ii) Occipital triangle (1 M): Boundaries (0.5 M) — anterior: posterior border of SCM; posterior: anterior border of trapezius; inferior: inferior belly of omohyoid. Contents (0.5 M) — spinal accessory nerve (CN XI) and cutaneous branches of cervical plexus.\n(c) Cervical Lymphatic Drainage & Subclavian Cannulation Complications (2 M):\nLymphatic drainage: Superficial cervical lymph nodes (anterior & lateral) drain into deep cervical lymph nodes (along IJV) (0.5 M); deep cervical lymph nodes receive all head & neck lymph and drain into the jugular lymphatic trunk (0.5 M)\nTwo complications of subclavian vein cannulation (0.5 M each = 1 M): Pneumothorax (0.5 M) and Arterial puncture (0.5 M)",
    "rubric": [
      {
        "id": "msk_ana_l10_12_seq_5_r1",
        "label": "Complete answer covering key points of (L12 — Cervical Fascia, Neck Triangles, Subclavian Cannulation & Lymphatics)",
        "marks": 6,
        "keywords": [
          "(l12 — cervical fasc"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l1_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Cross-Bridge Cycle, ATP & ATP-CP Energy System",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding skeletal muscle ATP usage and the ATP-creatine phosphate (ATP-CP) system:",
    "statements": [
      {
        "id": "msk_bmm_l1_mtf_1_a",
        "label": "A",
        "text": "Binding of a new ATP molecule to the myosin head causes release of actin from myosin during cross-bridge cycling.",
        "isTrue": true,
        "rationale": "After the power stroke releases ADP, binding of a fresh ATP molecule to the myosin head detaches actin from myosin; hydrolysis to ADP + Pi then recocks the myosin head."
      },
      {
        "id": "msk_bmm_l1_mtf_1_b",
        "label": "B",
        "text": "Pre-existing muscular ATP alone sustains maximal exercise for up to 60 seconds before replenishment is needed.",
        "isTrue": false,
        "trapWord": "up to 60 seconds",
        "rationale": "Pre-existing muscular ATP lasts only <5 seconds during exercise, and the ATP-CP system sustains all-out exercise for 5–10 seconds (not 60 seconds)."
      },
      {
        "id": "msk_bmm_l1_mtf_1_c",
        "label": "C",
        "text": "Creatine phosphokinase catalyses the conversion of ADP back to ATP using creatine phosphate.",
        "isTrue": true,
        "rationale": "Creatine phosphokinase transfers the high-energy phosphate from creatine phosphate (phosphocreatine) to ADP to rapidly regenerate ATP."
      },
      {
        "id": "msk_bmm_l1_mtf_1_d",
        "label": "D",
        "text": "Creatine phosphate is derived from arginine and glycine in the kidney and methylated in the liver before storage in skeletal muscle.",
        "isTrue": true,
        "rationale": "Creatine is synthesised from arginine and glycine in the kidney, methylated in the liver, and stored in limited amounts as creatine phosphate in skeletal muscle."
      },
      {
        "id": "msk_bmm_l1_mtf_1_e",
        "label": "E",
        "text": "Creatine monohydrate supplementation directly increases aerobic capacity and decreases body fat percentage.",
        "isTrue": false,
        "trapWord": "increases aerobic capacity\", \"decreases body fat percentage",
        "rationale": "Creatine monohydrate increases intracellular CP stores, anaerobic capacity, and muscle water retention while delaying fatigue, but does NOT increase aerobic capacity, decrease body fat %, increase muscle mass, or directly make an athlete stronger/faster."
      }
    ]
  },
  {
    "id": "msk_bmm_l1_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Anaerobic Glycolysis, Lactate & Cori Cycle",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning anaerobic glycolysis and lactate metabolism during exercise:",
    "statements": [
      {
        "id": "msk_bmm_l1_mtf_2_a",
        "label": "A",
        "text": "Anaerobic glycolysis converts one 6-carbon glucose molecule into two 3-carbon pyruvate molecules with a net yield of 2 ATP.",
        "isTrue": true,
        "rationale": "Anaerobic glycolysis generates 4 ATP gross minus 2 ATP consumed in the preparatory phase = net 2 ATP per glucose (NADH is not converted to ATP due to lack of O₂)."
      },
      {
        "id": "msk_bmm_l1_mtf_2_b",
        "label": "B",
        "text": "In the absence of oxygen, pyruvate is converted to lactate by lactate dehydrogenase, oxidising NADH + H⁺ back to NAD⁺.",
        "isTrue": true,
        "rationale": "Lactate dehydrogenase reduces pyruvate to lactate in the cytoplasm, regenerating NAD⁺ so glycolysis can continue anaerobically."
      },
      {
        "id": "msk_bmm_l1_mtf_2_c",
        "label": "C",
        "text": "Regular physical training increases lactate tolerance and decreases lactate formation at any given workload by 20–30%.",
        "isTrue": true,
        "rationale": "Training improves lactate clearance/tolerance and lowers lactate generation by 20–30% at a given workload, shifting the blood lactate threshold to a higher % VO₂ max."
      },
      {
        "id": "msk_bmm_l1_mtf_2_d",
        "label": "D",
        "text": "In the Cori cycle, lactate from exercising muscles is transported to adipose tissue for conversion back to glucose via gluconeogenesis.",
        "isTrue": false,
        "trapWord": "adipose tissue",
        "rationale": "In the Cori cycle, muscle lactate is transported via the blood to the LIVER (not adipose tissue) for gluconeogenesis back to glucose."
      },
      {
        "id": "msk_bmm_l1_mtf_2_e",
        "label": "E",
        "text": "During post-exercise rest, restored oxygen availability reduces lactate production and allows muscle pH to return to physiological levels.",
        "isTrue": true,
        "rationale": "Resting restores oxygen delivery for oxidative phosphorylation (TCA + ETC), lowers lactate formation, promotes hepatic clearance, and normalises acidic muscle pH."
      }
    ]
  },
  {
    "id": "msk_bmm_l1_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Aerobic Respiration, Fatty Acid Oxidation & Protein Substrates",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding aerobic ATP generation and macronutrient substrates during exercise:",
    "statements": [
      {
        "id": "msk_bmm_l1_mtf_3_a",
        "label": "A",
        "text": "The tricarboxylic acid (TCA) cycle occurs in the mitochondrial matrix, whereas the electron transport chain (ETC) occurs in the inner mitochondrial membrane (cristae).",
        "isTrue": true,
        "rationale": "Pyruvate forms acetyl-CoA in the mitochondrial matrix for the TCA cycle, and NADH/FADH₂ transfer electrons along the ETC on the inner mitochondrial membrane (cristae)."
      },
      {
        "id": "msk_bmm_l1_mtf_3_b",
        "label": "B",
        "text": "Complete aerobic glycolysis of one molecule of glucose yields the equivalent of 32 ATP.",
        "isTrue": true,
        "rationale": "Aerobic oxidation of one glucose molecule (glycolysis + TCA cycle + ETC) generates the equivalent of 32 ATP."
      },
      {
        "id": "msk_bmm_l1_mtf_3_c",
        "label": "C",
        "text": "Fatty acids can be oxidised to produce ATP under both anaerobic and aerobic conditions in working skeletal muscle.",
        "isTrue": false,
        "trapWord": "both anaerobic and aerobic",
        "rationale": "Fatty acids can ONLY be oxidised via aerobic metabolism (mitochondrial β-oxidation + TCA + ETC), never anaerobically."
      },
      {
        "id": "msk_bmm_l1_mtf_3_d",
        "label": "D",
        "text": "Mitochondrial β-oxidation sequentially cleaves fatty acyl groups into two-carbon acetyl-CoA units; for example, lauric acid yields 95 ATP.",
        "isTrue": true,
        "rationale": "Fatty acid β-oxidation is slower than glycolysis but produces large amounts of ATP (e.g., 95 ATP from lauric acid)."
      },
      {
        "id": "msk_bmm_l1_mtf_3_e",
        "label": "E",
        "text": "Protein oxidation provides the primary source of ATP during short-term, high-intensity sprints.",
        "isTrue": false,
        "trapWord": "primary source\", \"short-term, high-intensity sprints",
        "rationale": "Protein (glucogenic and ketogenic amino acids) makes only a small contribution to total energy and is utilised mainly during prolonged exercise, fasting, or starvation."
      }
    ]
  },
  {
    "id": "msk_bmm_l1_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Muscle Fibre Types & Exercise Duration Responses",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding skeletal muscle fibre types and metabolic responses to exercise duration:",
    "statements": [
      {
        "id": "msk_bmm_l1_mtf_4_a",
        "label": "A",
        "text": "Fast-twitch (Type II, low-oxidative) muscle fibres have a larger diameter, fewer blood vessels, and rely primarily on muscle glycogen via anaerobic glycolysis and ATP-CP.",
        "isTrue": true,
        "rationale": "Type II fast-twitch fibres respond rapidly to neural stimulation, hydrolyse ATP rapidly, and predominate (~80%) in sprinters."
      },
      {
        "id": "msk_bmm_l1_mtf_4_b",
        "label": "B",
        "text": "Slow-twitch (Type I, high-oxidative) muscle fibres contain abundant mitochondria and well-developed blood vessels suited for endurance events such as marathons.",
        "isTrue": true,
        "rationale": "Type I slow-twitch fibres have smaller diameter, rich capillary networks, and abundant mitochondria for aerobic uptake of blood fatty acids, glucose, and ketones (~80% in marathon runners)."
      },
      {
        "id": "msk_bmm_l1_mtf_4_c",
        "label": "C",
        "text": "During prolonged exercise, working muscle shifts progressively from carbohydrate metabolism toward fat metabolism driven by adrenalin-stimulated lipolysis.",
        "isTrue": true,
        "rationale": "As exercise duration extends (hours), rising adrenalin stimulates adipose triacylglycerol lipolysis into glycerol and free fatty acids, shifting % O₂ uptake from muscle glycogen toward fatty acids."
      },
      {
        "id": "msk_bmm_l1_mtf_4_d",
        "label": "D",
        "text": "During intense exercise lasting from 10 seconds up to 1 minute, ATP is produced predominantly by fatty acid β-oxidation.",
        "isTrue": false,
        "trapWord": "fatty acid β-oxidation",
        "rationale": "Intense exercise from >10 seconds up to 1 minute relies predominantly on ANAEROBIC GLYCOLYSIS (0–10 s = ATP-CP; >60 s / >10 min = oxidative/aerobic)."
      },
      {
        "id": "msk_bmm_l1_mtf_4_e",
        "label": "E",
        "text": "During prolonged exercise in a hot and humid environment, steady-state oxygen uptake is consistently maintained without upward drift.",
        "isTrue": false,
        "trapWord": "consistently maintained without upward drift",
        "rationale": "In hot/humid environments or at high intensity, steady state is NOT achieved and oxygen uptake exhibits an upward drift over time."
      }
    ]
  },
  {
    "id": "msk_bmm_l1_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Hormonal Control of Fuel Metabolism & Exercise Immunity",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning hormonal regulation of fuel metabolism and immune effects of exercise:",
    "statements": [
      {
        "id": "msk_bmm_l1_mtf_5_a",
        "label": "A",
        "text": "During exercise, glucagon stimulates hepatic glycogenolysis, promotes lipolysis, and inhibits triacylglycerol synthesis.",
        "isTrue": true,
        "rationale": "Glucagon is catabolic during exercise—increasing liver glycogenolysis, lipolysis, and hepatic protein catabolism while decreasing glycogenesis and TAG synthesis."
      },
      {
        "id": "msk_bmm_l1_mtf_5_b",
        "label": "B",
        "text": "Cortisol mobilises energy fuels during adaptation to stress, while adrenalin provides rapid energy during emergencies and exercise.",
        "isTrue": true,
        "rationale": "Together with glucagon, adrenalin and cortisol drive catabolic fuel mobilisation during exercise and stress."
      },
      {
        "id": "msk_bmm_l1_mtf_5_c",
        "label": "C",
        "text": "At rest, insulin stimulates glycogenesis, inhibits lipolysis, and promotes cellular amino acid uptake and protein synthesis.",
        "isTrue": true,
        "rationale": "Insulin is anabolic during rest—facilitating glucose uptake, stimulating glycogenesis and protein synthesis, increasing adipose fatty acid uptake, and inhibiting glycogenolysis and lipolysis."
      },
      {
        "id": "msk_bmm_l1_mtf_5_d",
        "label": "D",
        "text": "Moderate regular exercise reduces upper respiratory tract infection (URTI) risk by 40–50% compared with a sedentary lifestyle.",
        "isTrue": true,
        "rationale": "Moderate exercise enhances immunity and reduces URTI risk by 40–50% relative to sedentary individuals."
      },
      {
        "id": "msk_bmm_l1_mtf_5_e",
        "label": "E",
        "text": "Heavy, excessive exertion further enhances immune function and lowers URTI risk below that seen with moderate exercise.",
        "isTrue": false,
        "trapWord": "further enhances\", \"lowers URTI risk",
        "rationale": "Excessive/heavy exertion acts as physiological stress that DEPRESSES immunity and elevates URTI risk 2–6 fold (J-shaped curve)."
      }
    ]
  },
  {
    "id": "msk_bmm_l1_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Cross-Bridge Cycle – Role of ATP Binding",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During skeletal muscle contraction, action potentials trigger sarcoplasmic reticulum Ca²⁺ release to bind troponin and expose actin active sites. Following cross-bridge formation and the myosin power stroke that releases ADP, a fresh ATP molecule binds directly to the myosin head.",
    "question": "The MOST direct immediate effect of ATP binding to the myosin head is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Exposure of actin active sites",
        "rationale": "Exposure of active sites on actin is triggered by Ca²⁺ binding to troponin, not ATP binding."
      },
      {
        "letter": "B",
        "text": "Release of Ca²⁺ from SR",
        "rationale": "Ca²⁺ release from the sarcoplasmic reticulum is triggered by the arriving action potential."
      },
      {
        "letter": "C",
        "text": "Sliding of actin over myosin",
        "rationale": "Sliding of actin past myosin (power stroke) uses energy previously stored in the myosin head and releases ADP."
      },
      {
        "letter": "D",
        "text": "Release of actin from myosin",
        "rationale": "Binding of an ATP molecule to the myosin head directly causes dissociation/release of actin from myosin; subsequent ATP hydrolysis to ADP + Pi returns the myosin head to its resting cocked position."
      }
    ],
    "clinicalPearl": "ATP binding detaches myosin from actin; ATP hydrolysis recocks the myosin head for the next cross-bridge cycle."
  },
  {
    "id": "msk_bmm_l1_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "ATP-CP System – All-Out 100 m Sprint",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 20-year-old UiTM track athlete runs an all-out 100-metre sprint completed in 10.6 seconds. Because pre-existing intracellular ATP lasts less than 5 seconds during maximal contraction, skeletal muscle relies on immediate anaerobic replenishment from phosphocreatine stores to sustain power across 5–10 seconds.",
    "question": "The MOST likely enzyme catalysing this immediate ATP regeneration is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Creatine phosphokinase",
        "rationale": "Creatine phosphokinase (CPK) transfers the phosphate group from creatine phosphate (CP) to ADP, immediately regenerating ATP for all-out efforts lasting 5–10 seconds."
      },
      {
        "letter": "B",
        "text": "Pyruvate dehydrogenase",
        "rationale": "Pyruvate dehydrogenase converts pyruvate to acetyl-CoA for aerobic TCA cycle metabolism."
      },
      {
        "letter": "C",
        "text": "Citrate synthase",
        "rationale": "Citrate synthase is an irreversible mitochondrial enzyme of the aerobic TCA cycle."
      },
      {
        "letter": "D",
        "text": "Lactate dehydrogenase",
        "rationale": "Lactate dehydrogenase converts pyruvate to lactate during anaerobic glycolysis, which dominates after 10 seconds up to 1 minute."
      }
    ],
    "clinicalPearl": "Muscular ATP lasts <5 seconds; Creatine phosphokinase + Creatine phosphate power all-out bursts for 5–10 seconds."
  },
  {
    "id": "msk_bmm_l1_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Creatine Monohydrate Supplementation",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A competitive Malaysian weightlifter asks his team doctor about taking oral creatine monohydrate supplements to improve repeated short-burst lifts. He hopes the supplement will also reduce his body fat percentage and improve his 10 km aerobic running time.",
    "question": "The MOST accurate physiological benefit of creatine monohydrate supplementation is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Eliminating dehydration and cramp risk",
        "rationale": "Potential side effects of creatine monohydrate actually include dehydration, muscle cramps/pulls/strains, and liver/kidney stress."
      },
      {
        "letter": "B",
        "text": "Increasing intracellular creatine phosphate stores",
        "rationale": "Creatine monohydrate increases intracellular CP stores, boosts anaerobic capacity, decreases lactic acid accumulation, delays muscular fatigue, and increases muscle water retention."
      },
      {
        "letter": "C",
        "text": "Directly increasing aerobic endurance capacity",
        "rationale": "Creatine monohydrate does NOT increase aerobic capacity."
      },
      {
        "letter": "D",
        "text": "Directly decreasing body fat percentage",
        "rationale": "Creatine monohydrate does NOT decrease body fat %, increase muscle mass directly, or make you inherently stronger/faster."
      }
    ],
    "clinicalPearl": "Creatine monohydrate boosts intracellular CP and anaerobic capacity (delaying fatigue), but does NOT improve aerobic capacity or cut body fat."
  },
  {
    "id": "msk_bmm_l1_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Anaerobic Glycolysis Net ATP Yield",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an intense 400-metre sprint lasting 50 seconds, skeletal muscle rapidly oxidises glucose via anaerobic glycolysis in the cytoplasm because oxygen supply cannot keep pace with ATP demand. Although two NADH molecules are produced in the payoff phase, they cannot enter the mitochondrial electron transport chain.",
    "question": "The MOST accurate net ATP yield per molecule of glucose during anaerobic glycolysis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "4 ATP",
        "rationale": "4 ATP is the gross production in the payoff phase before subtracting the 2 ATP invested in the preparatory phase."
      },
      {
        "letter": "B",
        "text": "32 ATP",
        "rationale": "32 ATP is the equivalent total yield of complete AEROBIC glycolysis (glycolysis + TCA cycle + ETC)."
      },
      {
        "letter": "C",
        "text": "2 ATP",
        "rationale": "Anaerobic glycolysis consumes 2 ATP in the preparatory phase and generates 4 ATP in the payoff phase, yielding a net of 2 ATP per 6-carbon glucose molecule (NADH is not converted to ATP due to lack of O₂)."
      },
      {
        "letter": "D",
        "text": "95 ATP",
        "rationale": "95 ATP is the aerobic yield from complete β-oxidation of one molecule of lauric acid (a fatty acid)."
      }
    ],
    "clinicalPearl": "Net ATP yields to remember: Anaerobic glycolysis = 2 ATP, Aerobic glucose oxidation = 32 ATP, Lauric acid β-oxidation = 95 ATP."
  },
  {
    "id": "msk_bmm_l1_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Lactate Production & Muscle Fatigue",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old student performing maximal-effort cycling for 45 seconds develops severe burning thigh pain, local muscle irritation, and progressive spasm as cellular and blood pH fall. Oxygen delivery is insufficient for the TCA cycle and electron transport chain to process accumulated pyruvate.",
    "question": "The MOST likely enzyme converting pyruvate into the metabolite responsible for this acidosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Pyruvate kinase",
        "rationale": "Pyruvate kinase catalyses the final ATP-generating step converting phosphoenolpyruvate to pyruvate, not pyruvate to lactate."
      },
      {
        "letter": "B",
        "text": "Aldolase",
        "rationale": "Aldolase cleaves fructose 1,6-bisphosphate into glyceraldehyde 3-phosphate and dihydroxyacetone phosphate."
      },
      {
        "letter": "C",
        "text": "Phosphofructokinase",
        "rationale": "Phosphofructokinase phosphorylates fructose 6-phosphate to fructose 1,6-bisphosphate in the preparatory phase of glycolysis."
      },
      {
        "letter": "D",
        "text": "Lactate dehydrogenase",
        "rationale": "In anaerobic glycolysis, lactate dehydrogenase reduces pyruvate to lactate (lactic acid) while oxidising NADH + H⁺ to NAD⁺; lactate accumulation irritates local muscle and lowers cellular/blood pH, causing pain, spasm, and fatigue."
      }
    ],
    "clinicalPearl": "Lactate dehydrogenase converts pyruvate → lactate (regenerating NAD⁺), lowering muscle pH and driving fatigue during anaerobic bursts."
  },
  {
    "id": "msk_bmm_l1_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Blood Lactate Threshold & Training Adaptation",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two 23-year-old men—one sedentary and one endurance-trained—perform an incremental treadmill test up to 100% VO₂ max. Serial blood sampling shows that the trained runner maintains low blood lactate until a much higher percentage of VO₂ max before lactate spikes exponentially.",
    "question": "The MOST accurate effect of regular training on lactate formation at any given workload is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Decrease by 20 to 30%",
        "rationale": "Physical training increases lactate tolerance and decreases lactate formation at any given workload by 20–30%, shifting the blood lactate threshold to the right (higher % VO₂ max)."
      },
      {
        "letter": "B",
        "text": "Zero change in lactate threshold",
        "rationale": "Endurance training significantly shifts the blood lactate threshold upward to a higher % VO₂ max."
      },
      {
        "letter": "C",
        "text": "Increase by 20 to 30%",
        "rationale": "Training decreases rather than increases lactate formation at a given workload."
      },
      {
        "letter": "D",
        "text": "Complete suppression of glycolysis",
        "rationale": "Glycolysis remains active during exercise and is never completely suppressed by training."
      }
    ],
    "clinicalPearl": "Endurance training increases lactate tolerance and cuts lactate formation by 20–30% at any given workload."
  },
  {
    "id": "msk_bmm_l1_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Cori Cycle – Lactate Clearance",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Immediately after completing an exhaustive 60-second sprint, a runner rests while blood lactate accumulated from anaerobic glycolysis is cleared from working skeletal muscle. This lactate enters the bloodstream, travels to a visceral organ where it is converted back into glucose via gluconeogenesis, and is secreted back into systemic circulation to refuel muscle.",
    "question": "The MOST likely organ completing this Cori cycle conversion is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Kidney",
        "rationale": "While the kidney synthesises creatine from arginine and glycine, the Cori cycle classically routes muscle lactate to the liver."
      },
      {
        "letter": "B",
        "text": "Liver",
        "rationale": "In the Cori cycle, muscle lactate is transported via blood to the liver and converted back to glucose via gluconeogenesis, which is then released into circulation for muscle or other tissues."
      },
      {
        "letter": "C",
        "text": "Adipose tissue",
        "rationale": "Adipose tissue stores triacylglycerol and releases free fatty acids via lipolysis rather than converting lactate to glucose."
      },
      {
        "letter": "D",
        "text": "Pancreas",
        "rationale": "The pancreas secretes regulatory hormones (insulin and glucagon) rather than performing Cori cycle gluconeogenesis."
      }
    ],
    "clinicalPearl": "The Cori cycle links anaerobic muscle (glucose → lactate) with the liver (lactate → glucose via gluconeogenesis)."
  },
  {
    "id": "msk_bmm_l1_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Aerobic Glycolysis – Electron Transport Chain Site",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a steady 10 km run, working slow-twitch skeletal muscle fibres oxidise pyruvate completely through the TCA cycle, generating abundant NADH and FADH₂. These reduced coenzymes donate high-energy electrons to oxygen molecules to drive oxidative phosphorylation, producing 32 ATP per glucose molecule.",
    "question": "The MOST accurate subcellular site of the electron transport chain is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Outer mitochondrial membrane",
        "rationale": "The outer mitochondrial membrane encloses the organelle and transports fatty acyl-carnitine, but does not house ETC Complexes I–IV."
      },
      {
        "letter": "B",
        "text": "Sarcoplasmic reticulum lumen",
        "rationale": "The sarcoplasmic reticulum stores and releases Ca²⁺ for excitation-contraction coupling, not oxidative phosphorylation."
      },
      {
        "letter": "C",
        "text": "Inner mitochondrial membrane",
        "rationale": "The electron transport chain (Complexes I–IV) takes place on the inner mitochondrial membrane (membranes of the cristae), transferring electrons from NADH/FADH₂ to O₂ to form H₂O and ATP."
      },
      {
        "letter": "D",
        "text": "Cytoplasm of muscle fibre",
        "rationale": "Glycolysis occurs in the cytoplasm, not the electron transport chain."
      }
    ],
    "clinicalPearl": "Glycolysis = cytoplasm; TCA cycle & β-oxidation = mitochondrial matrix; Electron Transport Chain = inner mitochondrial membrane (cristae)."
  },
  {
    "id": "msk_bmm_l1_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Fatty Acid Oxidation – High Energy Yield",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two hours into a marathon, an athlete's slow-twitch skeletal muscles depend heavily on plasma free fatty acids transported into mitochondria via carnitine. Mitochondrial β-oxidation sequentially cleaves fatty acyl groups into two-carbon acetyl-CoA units that feed the TCA cycle and electron transport chain—a slower pathway than glycolysis, but one with massive energy output.",
    "question": "The MOST accurate ATP yield from complete oxidation of one molecule of lauric acid is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "200 ATP",
        "rationale": "200 ATP overestimates the yield of lauric acid oxidation."
      },
      {
        "letter": "B",
        "text": "2 ATP",
        "rationale": "2 ATP is the net yield of anaerobic glycolysis per glucose molecule."
      },
      {
        "letter": "C",
        "text": "32 ATP",
        "rationale": "32 ATP is the yield of complete aerobic oxidation of one glucose molecule."
      },
      {
        "letter": "D",
        "text": "95 ATP",
        "rationale": "Fatty acid β-oxidation is slower but yields far more ATP than carbohydrate metabolism; specifically, complete oxidation of one molecule of lauric acid produces 95 ATP."
      }
    ],
    "clinicalPearl": "Fatty acid β-oxidation occurs strictly aerobically inside mitochondria, yielding high ATP (e.g., 95 ATP from lauric acid) to sustain prolonged endurance exercise."
  },
  {
    "id": "msk_bmm_l1_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Fast-Twitch vs. Slow-Twitch Muscle Fibres",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A skeletal muscle biopsy from a national 100-metre sprinter reveals ~80% large-diameter muscle fibres with sparse blood vessels and low oxidative capacity. These fibres respond rapidly to neural stimulation, contain myosin heads that hydrolyse ATP rapidly, and draw fuel predominantly from muscle glycogen via anaerobic glycolysis and the creatine phosphate system.",
    "question": "The MOST likely muscle fibre type predominating in this athlete is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Type II fast-twitch fibres",
        "rationale": "Type II fast-twitch (low-oxidative) fibres have larger diameter, fewer capillaries, fast myosin ATPase activity, and rely on muscle glycogen via ATP-CP and anaerobic glycolysis (~80% in sprinters)."
      },
      {
        "letter": "B",
        "text": "Type I slow-twitch fibres",
        "rationale": "Type I slow-twitch (high-oxidative) fibres have smaller diameter, abundant mitochondria, rich blood vessels, and predominate (~80%) in marathon runners."
      },
      {
        "letter": "C",
        "text": "High-oxidative aerobic fibres",
        "rationale": "High-oxidative aerobic fibres correspond to Type I slow-twitch fibres, not the low-oxidative fibres described."
      },
      {
        "letter": "D",
        "text": "Endurance capillary-rich fibres",
        "rationale": "Capillary-rich endurance fibres describe Type I slow-twitch fibres."
      }
    ],
    "clinicalPearl": "Sprinters ≈ 80% Type II fast-twitch (large, low-oxidative, ATP-CP/anaerobic glycolysis); Marathoners ≈ 80% Type I slow-twitch (small, mitochondria-rich, aerobic)."
  },
  {
    "id": "msk_bmm_l1_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Exercise Duration & Dominant Energy Pathway",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A competitive gymnast performs an all-out, continuous high-intensity floor exercise routine lasting 45 seconds. After the initial 10 seconds exhaust immediate phosphocreatine stores, skeletal muscle transitions to an intermediate anaerobic pathway to maintain maximal power output up to the 1-minute mark.",
    "question": "The MOST dominant ATP-producing pathway during intense exercise lasting 10 seconds to 1 minute is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Fatty acid β-oxidation",
        "rationale": "Fatty acid β-oxidation is a slow aerobic pathway that becomes prominent during prolonged exercise (>10 minutes to hours)."
      },
      {
        "letter": "B",
        "text": "Anaerobic glycolysis",
        "rationale": "Intense exercise lasting longer than 10 seconds up to 1 minute relies predominantly on anaerobic glycolysis (intermediate speed, rapid ATP without O₂)."
      },
      {
        "letter": "C",
        "text": "Amino acid oxidation",
        "rationale": "Amino acid oxidation provides only a small contribution during prolonged exercise, fasting, or starvation."
      },
      {
        "letter": "D",
        "text": "ATP-creatine phosphate system",
        "rationale": "The ATP-CP system dominates high-intensity, short-term exercise during the first 0–10 seconds only."
      }
    ],
    "clinicalPearl": "Intensity-duration rule: 0–10 s = ATP-CP; 10–60 s = Anaerobic glycolysis; >60 s / >10 min = Aerobic (oxidative) metabolism."
  },
  {
    "id": "msk_bmm_l1_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Substrate Shift & Adrenalin-Stimulated Lipolysis",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Ninety minutes into a marathon in Kuala Lumpur, a runner's intramuscular glycogen reserves drop substantially, and working slow-twitch muscles shift progressively from carbohydrate oxidation toward plasma free fatty acids. These free fatty acids and glycerol are liberated by increased lipolysis of triacylglycerol stored in adipose tissue.",
    "question": "The MOST likely hormone rising in the blood to stimulate this adipose lipolysis during prolonged exercise is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Parathyroid hormone",
        "rationale": "Parathyroid hormone regulates calcium/phosphate metabolism, not exercise fuel mobilisation."
      },
      {
        "letter": "B",
        "text": "Insulin",
        "rationale": "Insulin is an anabolic resting hormone that inhibits lipolysis and promotes fatty acid uptake into adipose tissue."
      },
      {
        "letter": "C",
        "text": "Adrenalin",
        "rationale": "During prolonged exercise, rising blood levels of adrenalin (alongside glucagon and cortisol) stimulate lipolysis of adipose triacylglycerol into glycerol and free fatty acids to sustain aerobic ATP production."
      },
      {
        "letter": "D",
        "text": "Calcitonin",
        "rationale": "Calcitonin regulates serum calcium homeostasis, not adipose lipolysis during exercise."
      }
    ],
    "clinicalPearl": "As prolonged exercise continues, rising adrenalin drives adipose lipolysis so muscle shifts from glycogen toward free fatty acids."
  },
  {
    "id": "msk_bmm_l1_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Anabolic Hormonal Control at Rest – Insulin",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following a 1-hour training session, an athlete rests and consumes a balanced carbohydrate-and-protein meal. Rising blood glucose stimulates pancreatic secretion of an anabolic hormone that restores depleted muscle and liver glycogen while halting fat breakdown.",
    "question": "The MOST accurate combined metabolic action of insulin during rest is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Stimulating glycogenolysis and promoting lipolysis",
        "rationale": "Stimulating hepatic glycogenolysis and promoting lipolysis are catabolic actions of glucagon during exercise, not insulin."
      },
      {
        "letter": "B",
        "text": "Inhibiting glucose transport and promoting catabolism",
        "rationale": "Insulin facilitates (rather than inhibits) cellular glucose transport and promotes anabolism."
      },
      {
        "letter": "C",
        "text": "Promoting hepatic protein catabolism and gluconeogenesis",
        "rationale": "Promoting hepatic protein catabolism is an action of glucagon during exercise; insulin stimulates protein synthesis."
      },
      {
        "letter": "D",
        "text": "Stimulating glycogenesis and inhibiting lipolysis",
        "rationale": "During rest, insulin facilitates glucose transport into most cells, stimulates glycogenesis, inhibits glycogenolysis, increases adipose fatty acid uptake, inhibits lipolysis, and promotes amino acid uptake and protein synthesis."
      }
    ],
    "clinicalPearl": "Exercise = catabolic hormones (Glucagon, Adrenalin, Cortisol); Rest = anabolic hormone (Insulin: ↑ glycogenesis, ↑ protein synthesis, ↓ lipolysis)."
  },
  {
    "id": "msk_bmm_l1_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Prolonged Exercise in Hot & Humid Environments",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An endurance runner competes in a 2-hour race under hot and humid midday conditions in Selangor. Whereas moderate prolonged exercise (>10 minutes) in cool conditions normally maintains a stable steady-state oxygen uptake, serial cardiopulmonary measurements during this hot, humid race reveal a different physiological response.",
    "question": "The MOST likely oxygen uptake pattern observed in this runner is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Upward drift in oxygen uptake",
        "rationale": "During prolonged exercise in a hot/humid environment or at high intensity, steady state is NOT achieved, and there is an upward drift in oxygen uptake over time."
      },
      {
        "letter": "B",
        "text": "Immediate drop to resting VO₂",
        "rationale": "Oxygen uptake does not drop to resting VO₂ while continuing prolonged running."
      },
      {
        "letter": "C",
        "text": "Complete switch to ATP-CP system",
        "rationale": "The ATP-CP system lasts only 5–10 seconds and cannot sustain a 2-hour race."
      },
      {
        "letter": "D",
        "text": "Stable steady-state oxygen uptake",
        "rationale": "Steady-state oxygen uptake is generally maintained during moderate prolonged exercise (>10 min) in temperate conditions, not in hot/humid heat stress or high intensity."
      }
    ],
    "clinicalPearl": "Prolonged exercise (>10 min) normally reaches steady-state O₂ uptake, but hot/humid conditions or high intensity prevent steady state and cause an upward drift in O₂ uptake."
  },
  {
    "id": "msk_bmm_l1_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "Exercise Workload & Upper Respiratory Tract Infection Risk",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student who jogs moderately 4 times per week notices far fewer colds than when he was sedentary. However, when he abruptly ramps up to heavy, exhaustive marathon training, he suffers three consecutive upper respiratory tract infections (URTIs) within two months. Based on the J-shaped exercise-immunity relationship, the MOST accurate impact of heavy exertion on URTI risk compared with a sedentary baseline is:",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Reduced to near-zero risk",
        "rationale": "Heavy exertion depresses immunity rather than eliminating infection risk."
      },
      {
        "letter": "B",
        "text": "Elevated 2 to 6 fold",
        "rationale": "Moderate exercise enhances immunity (40–50% ↓ URTI risk), whereas excessive/heavy exertion acts as a stressor that depresses immunity and elevates URTI risk 2–6 fold above normal sedentary risk."
      },
      {
        "letter": "C",
        "text": "Reduced by 40 to 50%",
        "rationale": "A 40–50% reduction in URTI risk is the protective benefit of MODERATE regular exercise, not heavy exertion."
      },
      {
        "letter": "D",
        "text": "Unchanged from sedentary baseline",
        "rationale": "Heavy exertion significantly elevates URTI risk above the sedentary baseline."
      }
    ],
    "clinicalPearl": "Exercise immunity follows a J-shaped curve: Moderate exercise lowers URTI risk by 40–50%, whereas heavy exertion depresses immunity and raises URTI risk 2–6 fold."
  },
  {
    "id": "msk_bmm_l1_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "(ATP-CP Energy System & Creatine Monohydrate Supplementation)",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the ATP-creatine phosphate (ATP-CP) energy system, including where creatine phosphate is synthesised and stored, the catalysing enzyme, its reaction, and the duration of all-out exercise it supports. (3 M)\n(b) Regarding creatine monohydrate supplementation, state TWO (2) proven physiological effects, TWO (2) claims it does NOT achieve, and TWO (2) potential side effects. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) ATP-CP energy system (0.5 M per point; max 3 M):\nAnaerobic immediate energy system (does not require oxygen) (0.5 M).\nMuscular ATP alone lasts <5 seconds; CP immediately replenishes ATP for all-out exercise lasting 5–10 seconds (0.5 M).\nSynthesis: Derived from arginine and glycine in the kidney, then methylated in the liver (0.5 M).\nStorage: Stored in skeletal muscle in limited amounts (0.5 M).\nCatalysing enzyme: Creatine phosphokinase (CPK) (0.5 M).\nReaction: Transfers phosphate from creatine phosphate to ADP to regenerate ATP (CP + ADP → Creatine + ATP) (0.5 M).\n(b) Creatine monohydrate supplementation (0.5 M per point; max 3 M):\nProven effects (any 2; max 1 M): Increases intracellular CP stores; increases anaerobic capacity; decreases lactic acid accumulation; delays onset of muscular fatigue; increases water retention in muscle.\nWhat it does NOT do (any 2; max 1 M): Does not make you stronger/faster; does not increase muscle mass; does not decrease body fat %; does not increase aerobic capacity.\nPotential side effects (any 2; max 1 M): Muscle cramps/pulls/strains; dehydration; liver/kidney stress.",
    "rubric": [
      {
        "id": "msk_bmm_l1_seq_1_r1",
        "label": "Anaerobic immediate energy system (does not require oxygen)",
        "marks": 0.5,
        "keywords": [
          "anaerobic",
          "immediate",
          "energy",
          "system"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r2",
        "label": "Muscular ATP alone lasts <5 seconds; CP immediately replenishes ATP for all-out exercise lasting 5–10 seconds",
        "marks": 0.5,
        "keywords": [
          "muscular",
          "alone",
          "lasts",
          "seconds",
          "immediately",
          "replenishes"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r3",
        "label": "Synthesis: Derived from arginine and glycine in the kidney, then methylated in the liver",
        "marks": 0.5,
        "keywords": [
          "synthesis",
          "derived",
          "arginine",
          "glycine",
          "kidney",
          "then"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r4",
        "label": "Storage: Stored in skeletal muscle in limited amounts",
        "marks": 0.5,
        "keywords": [
          "storage",
          "stored",
          "skeletal",
          "muscle",
          "limited",
          "amounts"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r5",
        "label": "Catalysing enzyme: Creatine phosphokinase (CPK)",
        "marks": 0.5,
        "keywords": [
          "catalysing",
          "enzyme",
          "creatine",
          "phosphokinase"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r6",
        "label": "Reaction: Transfers phosphate from creatine phosphate to ADP to regenerate ATP (CP + ADP → Creatine + ATP)",
        "marks": 0.5,
        "keywords": [
          "reaction",
          "transfers",
          "phosphate",
          "creatine",
          "regenerate"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r7",
        "label": "Proven effects (any 2; max 1 M): Increases intracellular CP stores; increases anaerobic capacity; decreases lactic acid accumulation; delays",
        "marks": 1,
        "keywords": [
          "proven",
          "effects",
          "increases",
          "intracellular",
          "stores",
          "anaerobic"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r8",
        "label": "What it does NOT do (any 2; max 1 M): Does not make you stronger/faster; does not increase muscle mass; does not decrease body fat %; does n",
        "marks": 1,
        "keywords": [
          "does",
          "make",
          "stronger",
          "faster",
          "increase",
          "muscle"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_1_r9",
        "label": "Potential side effects (any 2; max 1 M): Muscle cramps/pulls/strains; dehydration; liver/kidney stress.",
        "marks": 1,
        "keywords": [
          "potential",
          "side",
          "effects",
          "muscle",
          "cramps",
          "pulls"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l1_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "(Anaerobic Glycolysis, Lactate Threshold & Cori Cycle)",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "An untrained 22-year-old student runs an exhaustive 400-metre sprint and experiences severe burning leg pain and rapid fatigue.\n(a) Explain why pyruvate is converted to lactate during anaerobic glycolysis, stating the enzyme involved, the cofactor regenerated, the net ATP yield per glucose, and how lactate causes muscle fatigue. (3 M)\n(b) Define the blood lactate threshold and state TWO (2) physiological factors related to it. (1.5 M)\n(c) Describe how the Cori cycle and post-exercise rest restore normal muscle pH and clear accumulated lactate. (1.5 M)",
    "totalMarks": 4.5,
    "modelAnswer": "(a) Anaerobic glycolysis & lactate fatigue (max 3 M):\nLack of oxygen prevents pyruvate from entering the mitochondrial TCA cycle and electron transport chain (0.5 M).\nPyruvate is reduced to lactate in the cytoplasm by lactate dehydrogenase (0.5 M), oxidising NADH + H⁺ back to NAD⁺ (0.5 M) so glycolysis can continue.\nNet ATP yield: 2 ATP per 6-carbon glucose molecule (NADH is not converted to ATP) (0.5 M).\nMechanism of fatigue: Lactate irritates local muscle (0.5 M) and lowers cellular and blood pH, causing muscle pain/spasm (0.5 M).\n(b) Blood lactate threshold (max 1.5 M):\nDefinition (0.5 M): The point (% VO₂ max) at which blood lactate begins to increase dramatically/exponentially in the bloodstream due to increased anaerobic metabolism (lactate production).\nTwo contributing factors (0.5 M each; any 2; max 1 M): Low tissue oxygen; reliance on glycolysis; activation of fast-twitch muscle fibres; reduced lactate removal.\n(c) Cori cycle & recovery at rest (0.5 M per point; max 1.5 M):\nCori cycle: Muscle lactate is transported via blood to the liver and converted back to glucose via gluconeogenesis, then released into circulation back to muscle (0.5 M).\nRest increases oxygen availability, restoring oxidative metabolism (TCA cycle & ETC) and decreasing new lactate production (0.5 M).\nClearing lactate makes the muscle microenvironment less acidic, returning it to physiological pH and improving muscle condition (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l1_seq_2_r1",
        "label": "Lack of oxygen prevents pyruvate from entering the mitochondrial TCA cycle and electron transport chain",
        "marks": 0.5,
        "keywords": [
          "lack",
          "oxygen",
          "prevents",
          "pyruvate",
          "entering",
          "mitochondrial"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r2",
        "label": "Pyruvate is reduced to lactate in the cytoplasm by lactate dehydrogenase , oxidising NADH + H⁺ back to NAD⁺ so glycolysis can continue.",
        "marks": 0.5,
        "keywords": [
          "pyruvate",
          "reduced",
          "lactate",
          "cytoplasm",
          "dehydrogenase",
          "oxidising"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r3",
        "label": "Net ATP yield: 2 ATP per 6-carbon glucose molecule (NADH is not converted to ATP)",
        "marks": 0.5,
        "keywords": [
          "yield",
          "6-carbon",
          "glucose",
          "molecule"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r4",
        "label": "Mechanism of fatigue: Lactate irritates local muscle and lowers cellular and blood pH, causing muscle pain/spasm",
        "marks": 0.5,
        "keywords": [
          "mechanism",
          "fatigue",
          "lactate",
          "irritates",
          "local",
          "muscle"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r5",
        "label": "Definition : The point (% VO₂ max) at which blood lactate begins to increase dramatically/exponentially in the bloodstream due to increased ",
        "marks": 0.5,
        "keywords": [
          "definition",
          "blood",
          "lactate",
          "begins",
          "increase",
          "dramatically"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r6",
        "label": "Two contributing factors : Low tissue oxygen; reliance on glycolysis; activation of fast-twitch muscle fibres; reduced lactate removal.",
        "marks": 0.5,
        "keywords": [
          "contributing",
          "factors",
          "tissue",
          "oxygen",
          "reliance",
          "glycolysis"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r7",
        "label": "Cori cycle: Muscle lactate is transported via blood to the liver and converted back to glucose via gluconeogenesis, then released into circu",
        "marks": 0.5,
        "keywords": [
          "cori",
          "cycle",
          "muscle",
          "lactate",
          "transported",
          "blood"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r8",
        "label": "Rest increases oxygen availability, restoring oxidative metabolism (TCA cycle & ETC) and decreasing new lactate production",
        "marks": 0.5,
        "keywords": [
          "rest",
          "increases",
          "oxygen",
          "availability",
          "restoring",
          "oxidative"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_2_r9",
        "label": "Clearing lactate makes the muscle microenvironment less acidic, returning it to physiological pH and improving muscle condition",
        "marks": 0.5,
        "keywords": [
          "clearing",
          "lactate",
          "makes",
          "muscle",
          "microenvironment",
          "less"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l1_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "(Aerobic vs. Anaerobic Glycolysis & Macronutrient Oxidation)",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare aerobic glycolysis and anaerobic glycolysis based on FOUR (4) criteria: oxygen requirement, cellular location(s), final end product(s), and net ATP yield per glucose molecule. (4 M)\n(b) Describe fatty acid oxidation during exercise (subcellular site, two-carbon cleavage product, speed vs. ATP yield using lauric acid) and state when protein is utilised as an energy substrate. (2 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Aerobic vs. Anaerobic glycolysis (1 M per contrasting criterion; 0.5 M each side; max 4 M):\nOxygen requirement (1 M): Aerobic requires oxygen (0.5 M) vs. Anaerobic does NOT require oxygen (0.5 M).\nCellular location (1 M): Aerobic involves cytoplasm (glycolysis) + mitochondrial matrix (TCA cycle) + inner mitochondrial membrane/cristae (ETC) (0.5 M) vs. Anaerobic occurs solely in the cytoplasm (0.5 M).\nEnd products (1 M): Aerobic produces CO₂ and H₂O (0.5 M) vs. Anaerobic produces lactate (lactic acid) (0.5 M).\nNet ATP yield per glucose (1 M): Aerobic yields ~32 ATP (0.5 M) vs. Anaerobic yields 2 ATP (0.5 M).\n(b) Fatty acid & protein oxidation (0.5 M per point; max 2 M):\nFatty acid β-oxidation occurs strictly aerobically inside mitochondria, sequentially cleaving fatty acyl groups into 2-carbon acetyl-CoA units (0.5 M).\nIt is slower than carbohydrate metabolism but produces very high ATP—for example, lauric acid yields 95 ATP (0.5 M).\nProtein (glucogenic and ketogenic amino acids) contributes only a small fraction of total energy (0.5 M) and is utilised only during prolonged exercise, fasting, or starvation (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l1_seq_3_r1",
        "label": "Oxygen requirement : Aerobic requires oxygen vs. Anaerobic does NOT require oxygen",
        "marks": 1,
        "keywords": [
          "oxygen",
          "requirement",
          "aerobic",
          "requires",
          "anaerobic",
          "does"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r2",
        "label": "Cellular location : Aerobic involves cytoplasm (glycolysis) + mitochondrial matrix (TCA cycle) + inner mitochondrial membrane/cristae (ETC) ",
        "marks": 1,
        "keywords": [
          "cellular",
          "location",
          "aerobic",
          "involves",
          "cytoplasm",
          "mitochondrial"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r3",
        "label": "End products : Aerobic produces CO₂ and H₂O vs. Anaerobic produces lactate (lactic acid)",
        "marks": 1,
        "keywords": [
          "products",
          "aerobic",
          "produces",
          "anaerobic",
          "lactate"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r4",
        "label": "Net ATP yield per glucose : Aerobic yields ~32 ATP vs. Anaerobic yields 2 ATP",
        "marks": 1,
        "keywords": [
          "yield",
          "glucose",
          "aerobic",
          "yields",
          "anaerobic"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r5",
        "label": "Fatty acid β-oxidation occurs strictly aerobically inside mitochondria, sequentially cleaving fatty acyl groups into 2-carbon acetyl-CoA uni",
        "marks": 0.5,
        "keywords": [
          "fatty",
          "acid",
          "-oxidation",
          "occurs",
          "strictly",
          "aerobically"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r6",
        "label": "It is slower than carbohydrate metabolism but produces very high ATP—for example, lauric acid yields 95 ATP",
        "marks": 0.5,
        "keywords": [
          "slower",
          "carbohydrate",
          "metabolism",
          "produces",
          "very",
          "high"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_3_r7",
        "label": "Protein (glucogenic and ketogenic amino acids) contributes only a small fraction of total energy and is utilised only during prolonged exerc",
        "marks": 0.5,
        "keywords": [
          "protein",
          "contributes",
          "small",
          "fraction",
          "energy",
          "utilised"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l1_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "(Muscle Fibre Types & Metabolic Responses to Exercise Duration)",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate between fast-twitch (Type II) and slow-twitch (Type I) skeletal muscle fibres based on THREE (3) structural or metabolic features. (3 M)\n(b) Identify the primary ATP-producing energy system for each exercise duration below, and explain what happens to oxygen uptake during prolonged exercise in a hot, humid environment:\n(i) High-intensity exercise lasting 0–10 seconds (0.5 M)\n(ii) Intense exercise lasting >10 seconds up to 1 minute (0.5 M)\n(iii) Prolonged exercise lasting >10 minutes (0.5 M)\n(iv) Effect of hot/humid environment on prolonged exercise oxygen uptake (1.5 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Fast-twitch (Type II) vs. Slow-twitch (Type I) fibres (1 M per contrasting pair; 0.5 M each side; any 3; max 3 M):\nOxidative capacity & mitochondria (1 M): Fast-twitch = low-oxidative with fewer mitochondria (0.5 M) vs. Slow-twitch = high-oxidative with abundant mitochondria (0.5 M).\nDiameter & blood supply (1 M): Fast-twitch = larger diameter, fewer blood vessels (0.5 M) vs. Slow-twitch = smaller diameter, better-developed blood vessels (0.5 M).\nPrimary fuel & pathway (1 M): Fast-twitch = muscle glycogen via anaerobic glycolysis and ATP-CP (0.5 M) vs. Slow-twitch = blood fatty acids (from adipose), glucose, and ketones (from liver) via aerobic respiration (0.5 M).\nContraction speed & sport example (1 M): Fast-twitch = rapid neural response and rapid myosin ATP breakdown; ~80% in sprinters (0.5 M) vs. Slow-twitch = sustained moderate-to-prolonged contraction; ~80% in marathon runners (0.5 M).\n(b) Exercise duration energy systems & heat/humidity effect (max 3 M):\n(i) 0–10 seconds: ATP-CP (creatine phosphate) system (0.5 M).\n(ii) >10 seconds to 1 minute: Anaerobic glycolysis (0.5 M).\n(iii) >10 minutes: Aerobic metabolism (oxidative phosphorylation / aerobic glycolysis shifting toward fatty acid oxidation) (0.5 M).\n(iv) Hot/humid environment effect (max 1.5 M): Normally, steady-state oxygen uptake is maintained during prolonged exercise (>10 min) (0.5 M); however, in a hot/humid environment (or at high intensity), steady state is NOT achieved (0.5 M), resulting in an upward drift in oxygen uptake over time (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l1_seq_4_r1",
        "label": "Oxidative capacity & mitochondria : Fast-twitch = low-oxidative with fewer mitochondria vs. Slow-twitch = high-oxidative with abundant mitoc",
        "marks": 1,
        "keywords": [
          "oxidative",
          "capacity",
          "mitochondria",
          "fast-twitch",
          "low-oxidative",
          "fewer"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r2",
        "label": "Diameter & blood supply : Fast-twitch = larger diameter, fewer blood vessels vs. Slow-twitch = smaller diameter, better-developed blood vess",
        "marks": 1,
        "keywords": [
          "diameter",
          "blood",
          "supply",
          "fast-twitch",
          "larger",
          "fewer"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r3",
        "label": "Primary fuel & pathway : Fast-twitch = muscle glycogen via anaerobic glycolysis and ATP-CP vs. Slow-twitch = blood fatty acids (from adipose",
        "marks": 1,
        "keywords": [
          "primary",
          "fuel",
          "pathway",
          "fast-twitch",
          "muscle",
          "glycogen"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r4",
        "label": "Contraction speed & sport example : Fast-twitch = rapid neural response and rapid myosin ATP breakdown; ~80% in sprinters vs. Slow-twitch = ",
        "marks": 1,
        "keywords": [
          "contraction",
          "speed",
          "sport",
          "example",
          "fast-twitch",
          "rapid"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r5",
        "label": "(i) 0–10 seconds: ATP-CP (creatine phosphate) system",
        "marks": 0.5,
        "keywords": [
          "seconds",
          "atp-cp",
          "system"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r6",
        "label": "(ii) >10 seconds to 1 minute: Anaerobic glycolysis",
        "marks": 0.5,
        "keywords": [
          "seconds",
          "minute",
          "anaerobic",
          "glycolysis"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r7",
        "label": "(iii) >10 minutes: Aerobic metabolism (oxidative phosphorylation / aerobic glycolysis shifting toward fatty acid oxidation)",
        "marks": 0.5,
        "keywords": [
          "minutes",
          "aerobic",
          "metabolism"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_4_r8",
        "label": "(iv) Hot/humid environment effect (max 1.5 M): Normally, steady-state oxygen uptake is maintained during prolonged exercise (>10 min) ; howe",
        "marks": 0.5,
        "keywords": [
          "humid",
          "environment",
          "effect",
          "normally",
          "steady-state",
          "oxygen"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l1_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l1-energy-in-exercise",
    "lectureTitle": "L1: Energy in Exercise",
    "title": "(Hormonal Control of Fuel Metabolism & Exercise Immunology)",
    "sourceTag": "UiTM MSK · BMM L1",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast the metabolic actions of Glucagon (during exercise) and Insulin (during rest) on glycogen metabolism and lipid metabolism. (3 M)\n(b) State the primary fuel-mobilising roles of Adrenalin and Cortisol during exercise. (1 M)\n(c) Describe the relationship between exercise intensity/workload and upper respiratory tract infection (URTI) risk, comparing sedentary individuals, moderate exercisers, and heavy exertion athletes. (2 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Glucagon (catabolic) vs. Insulin (anabolic) (1.5 M per pathway; max 3 M):\nGlycogen metabolism (1.5 M): Glucagon stimulates hepatic glycogenolysis and decreases glycogenesis (0.75 M) vs. Insulin facilitates cellular glucose transport, stimulates glycogenesis, and inhibits glycogenolysis (0.75 M).\nLipid metabolism (1.5 M): Glucagon promotes lipolysis and inhibits triacylglycerol synthesis (0.75 M) vs. Insulin increases fatty acid uptake by adipose tissue and inhibits lipolysis (0.75 M).\n(b) Adrenalin & Cortisol (0.5 M each; max 1 M):\nAdrenalin (0.5 M): Provides rapid energy during emergencies and exercise (stimulates lipolysis of adipose TAG into glycerol and free fatty acids).\nCortisol (0.5 M): Mobilises energy fuels during adaptation to stress.\n(c) Exercise workload & URTI risk (max 2 M):\nSedentary baseline: Normal (baseline) URTI risk (0.5 M).\nModerate regular exercise: Enhances immunity and reduces URTI risk by 40–50% compared to sedentary baseline (0.75 M).\nHeavy / excessive exertion: Acts as a form of physiological stress that depresses immunity and elevates URTI risk 2–6 fold (0.75 M).",
    "rubric": [
      {
        "id": "msk_bmm_l1_seq_5_r1",
        "label": "Glycogen metabolism : Glucagon stimulates hepatic glycogenolysis and decreases glycogenesis vs. Insulin facilitates cellular glucose transpo",
        "marks": 1.5,
        "keywords": [
          "glycogen",
          "metabolism",
          "glucagon",
          "stimulates",
          "hepatic",
          "glycogenolysis"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r2",
        "label": "Lipid metabolism : Glucagon promotes lipolysis and inhibits triacylglycerol synthesis vs. Insulin increases fatty acid uptake by adipose tis",
        "marks": 1.5,
        "keywords": [
          "lipid",
          "metabolism",
          "glucagon",
          "promotes",
          "lipolysis",
          "inhibits"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r3",
        "label": "Adrenalin : Provides rapid energy during emergencies and exercise (stimulates lipolysis of adipose TAG into glycerol and free fatty acids).",
        "marks": 0.5,
        "keywords": [
          "adrenalin",
          "provides",
          "rapid",
          "energy",
          "during",
          "emergencies"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r4",
        "label": "Cortisol : Mobilises energy fuels during adaptation to stress.",
        "marks": 0.5,
        "keywords": [
          "cortisol",
          "mobilises",
          "energy",
          "fuels",
          "during",
          "adaptation"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r5",
        "label": "Sedentary baseline: Normal (baseline) URTI risk",
        "marks": 0.5,
        "keywords": [
          "sedentary",
          "baseline",
          "normal",
          "urti",
          "risk"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r6",
        "label": "Moderate regular exercise: Enhances immunity and reduces URTI risk by 40–50% compared to sedentary baseline",
        "marks": 0.75,
        "keywords": [
          "moderate",
          "regular",
          "exercise",
          "enhances",
          "immunity",
          "reduces"
        ]
      },
      {
        "id": "msk_bmm_l1_seq_5_r7",
        "label": "Heavy / excessive exertion: Acts as a form of physiological stress that depresses immunity and elevates URTI risk 2–6 fold",
        "marks": 0.75,
        "keywords": [
          "heavy",
          "excessive",
          "exertion",
          "acts",
          "form",
          "physiological"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Bone Matrix Composition & Bone Cells",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the molecular and cellular composition of bone:",
    "statements": [
      {
        "id": "msk_bmm_l2_3_mtf_1_a",
        "label": "A",
        "text": "Hydroxyapatite, Ca₁₀(PO₄)₆(OH)₂, is the most abundant inorganic bone salt, accounting for ~70% of bone's dry weight.",
        "isTrue": true,
        "rationale": "Mature bone ECM is 60–70% mineral, with spindle-shaped hydroxyapatite crystals contributing ~70% of bone dry weight for hardness and mechanical support."
      },
      {
        "id": "msk_bmm_l2_3_mtf_1_b",
        "label": "B",
        "text": "Type II collagen constitutes 90% of the organic protein portion of the bone extracellular matrix.",
        "isTrue": false,
        "trapWord": "Type II",
        "rationale": "The protein portion of bone ECM is 90% Type I collagen (not Type II collagen, which is found in articular cartilage)."
      },
      {
        "id": "msk_bmm_l2_3_mtf_1_c",
        "label": "C",
        "text": "Osteocytes differentiate from osteoblasts embedded within bone matrix and represent 90% of all bone cells.",
        "isTrue": true,
        "rationale": "Once osteoblasts finish secreting osteoid, some become enclosed in matrix as flattened osteocytes (90% of all bone cells) interconnected via canaliculi."
      },
      {
        "id": "msk_bmm_l2_3_mtf_1_d",
        "label": "D",
        "text": "Osteoclasts are multinucleated giant cells derived from multipotent mesenchymal marrow stromal cells.",
        "isTrue": false,
        "trapWord": "mesenchymal marrow stromal cells",
        "rationale": "Osteoclasts derive from the hematopoietic macrophage lineage (CFU-M); osteoblasts derive from mesenchymal marrow stromal precursors."
      },
      {
        "id": "msk_bmm_l2_3_mtf_1_e",
        "label": "E",
        "text": "Active osteoclasts sit in Howship's lacunae and release H⁺ ions, cathepsin K, and matrix metalloproteinases (MMPs) to resorb bone.",
        "isTrue": true,
        "rationale": "Osteoclasts pump carbonic acid/H⁺ (pH ~4–4.5) to dissolve mineral and secrete cathepsin K and MMPs (MMP9, MMP13) to degrade Type I collagen and non-collagenous proteins."
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Bone Remodelling, Hormonal Regulation & Bone Disorders",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning bone remodelling, calcium-phosphate homeostasis, and metabolic bone disease:",
    "statements": [
      {
        "id": "msk_bmm_l2_3_mtf_2_a",
        "label": "A",
        "text": "Osteoclasts express abundant parathyroid hormone (PTH) receptors and are directly stimulated by PTH.",
        "isTrue": false,
        "trapWord": "express abundant... directly stimulated",
        "rationale": "Osteoclasts do NOT have PTH receptors; PTH acts indirectly on osteoblasts and osteocytes to increase RANKL and decrease OPG."
      },
      {
        "id": "msk_bmm_l2_3_mtf_2_b",
        "label": "B",
        "text": "Osteoprotegerin (OPG) acts as a competitive inhibitor of RANKL, blocking osteoclast differentiation and activation.",
        "isTrue": true,
        "rationale": "Osteoblasts secrete OPG, which competitively binds RANKL and prevents it from activating RANK on osteoclast precursors."
      },
      {
        "id": "msk_bmm_l2_3_mtf_2_c",
        "label": "C",
        "text": "Calcitonin reduces blood calcium by inhibiting bone resorption and suppressing renal tubular Ca²⁺ reabsorption.",
        "isTrue": true,
        "rationale": "Secreted by the thyroid gland during hypercalcaemia, calcitonin inhibits osteoclasts, promotes Ca²⁺ deposition into bone, inhibits intestinal Ca²⁺ absorption, and increases urinary Ca²⁺ excretion."
      },
      {
        "id": "msk_bmm_l2_3_mtf_2_d",
        "label": "D",
        "text": "Rickets occurs in adults after epiphyseal growth plate closure, whereas osteomalacia occurs exclusively in children.",
        "isTrue": false,
        "trapWord": "adults... exclusively in children",
        "rationale": "Rickets occurs ONLY in children before epiphyseal growth plate closure, whereas osteomalacia occurs in adults (or persons of any age)."
      },
      {
        "id": "msk_bmm_l2_3_mtf_2_e",
        "label": "E",
        "text": "Fluoride replaces the hydroxyl ion (OH⁻) of hydroxyapatite to form calcium fluorapatite, Ca₁₀(PO₄)₆F₂, in bone and teeth.",
        "isTrue": true,
        "rationale": "Fluoride substitutes for OH⁻ in hydroxyapatite to form calcium fluorapatite; low levels prevent tooth decay, whereas chronic excess causes dental and skeletal fluorosis."
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Glycosaminoglycans: Structure, Classification & Types",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding glycosaminoglycans (GAGs):",
    "statements": [
      {
        "id": "msk_bmm_l2_3_mtf_3_a",
        "label": "A",
        "text": "GAGs are long, unbranched heteropolysaccharides made up of repeating disaccharide units of an acidic sugar and an amino sugar.",
        "isTrue": true,
        "rationale": "GAGs (mucopolysaccharides) are linear, negatively charged heteropolysaccharides composed of repeating uronic acid–amino sugar disaccharides."
      },
      {
        "id": "msk_bmm_l2_3_mtf_3_b",
        "label": "B",
        "text": "All glycosaminoglycans contain sulphate groups and are covalently bound to a core protein to form proteoglycans.",
        "isTrue": false,
        "trapWord": "All",
        "rationale": "Hyaluronic acid is the exception—it is non-sulphated and is NOT covalently attached to a core protein."
      },
      {
        "id": "msk_bmm_l2_3_mtf_3_c",
        "label": "C",
        "text": "Keratan sulphate is unique among GAGs because it contains galactose rather than an acidic uronic acid sugar.",
        "isTrue": true,
        "rationale": "Keratan sulphate consists of repeating D-galactose and N-acetyl-D-glucosamine units (lacking uronic acid)."
      },
      {
        "id": "msk_bmm_l2_3_mtf_3_d",
        "label": "D",
        "text": "Heparin is an intracellular GAG found in mast cells lining arteries that serves as an anticoagulant.",
        "isTrue": true,
        "rationale": "Heparin is an intracellular component of mast cells (especially in liver, lungs, skin) acting as an anticoagulant, whereas heparan sulphate is an extracellular basement-membrane/cell-surface GAG."
      },
      {
        "id": "msk_bmm_l2_3_mtf_3_e",
        "label": "E",
        "text": "Chondroitin sulphate is the most abundant GAG, found at sites of calcification in bone, cartilage, tendons, ligaments, and aorta.",
        "isTrue": true,
        "rationale": "Chondroitin sulphate (glucuronic acid + N-acetylgalactosamine) is the most abundant GAG and binds collagen in cartilage into a strong network."
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Proteoglycans, Synthesis, Degradation & Mucopolysaccharidoses",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding proteoglycans (PGs) and mucopolysaccharidoses (MPS):",
    "statements": [
      {
        "id": "msk_bmm_l2_3_mtf_4_a",
        "label": "A",
        "text": "GAG chains attach covalently to a serine residue on the proteoglycan core protein via a linkage trisaccharide/tetrasaccharide (Xyl-Gal-Gal-[GlcA]).",
        "isTrue": true,
        "rationale": "The core protein is synthesised in the rough ER, and a xylose-galactose-galactose-(glucuronic acid) linker is attached to a serine residue to initiate GAG chain elongation."
      },
      {
        "id": "msk_bmm_l2_3_mtf_4_b",
        "label": "B",
        "text": "3′-Phosphoadenosine-5′-phosphosulphate (PAPS) serves as the sulphate group donor during GAG modification in the Golgi apparatus.",
        "isTrue": true,
        "rationale": "Sulfotransferases in the Golgi lumen transfer sulphate groups from PAPS onto growing GAG chains."
      },
      {
        "id": "msk_bmm_l2_3_mtf_4_c",
        "label": "C",
        "text": "Extracellular GAGs are internalised by phagocytosis and degraded inside lysosomes by acid hydrolases most active at pH ~5.",
        "isTrue": true,
        "rationale": "Endoglycosidases first cleave GAG chains into oligosaccharides, followed by sequential degradation from the non-reducing end by lysosomal exoglycosidases at pH ~5."
      },
      {
        "id": "msk_bmm_l2_3_mtf_4_d",
        "label": "D",
        "text": "Hunter syndrome (MPS II) is an autosomal recessive disorder classically presenting with severe corneal clouding.",
        "isTrue": false,
        "trapWord": "autosomal recessive\", \"severe corneal clouding",
        "rationale": "Hunter syndrome (MPS II, iduronate sulphatase deficiency) is X-linked recessive and classically has NO corneal clouding."
      },
      {
        "id": "msk_bmm_l2_3_mtf_4_e",
        "label": "E",
        "text": "Hurler syndrome (MPS I) results from α-L-iduronidase deficiency causing tissue accumulation of heparan sulphate and dermatan sulphate.",
        "isTrue": true,
        "rationale": "MPS I (Hurler syndrome) is caused by α-L-iduronidase deficiency leading to heparan and dermatan sulphate accumulation; it can be treated by bone marrow transplantation preferably before 18 months."
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Glycoproteins, Glycosylation & Lysosomal Targeting",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning glycoproteins and glycoprotein storage disorders:",
    "statements": [
      {
        "id": "msk_bmm_l2_3_mtf_5_a",
        "label": "A",
        "text": "Glycoproteins have protein as their predominant component and carry short, often branched oligosaccharide chains with no repeating disaccharide unit.",
        "isTrue": true,
        "rationale": "Unlike proteoglycans (long linear repeating GAG chains, mostly carbohydrate), glycoproteins are predominantly protein with short, branched oligosaccharides."
      },
      {
        "id": "msk_bmm_l2_3_mtf_5_b",
        "label": "B",
        "text": "N-linked oligosaccharides are pre-assembled on a dolichol pyrophosphate lipid carrier and transferred to an asparagine (Asn) residue in the rough ER.",
        "isTrue": true,
        "rationale": "N-linked glycosylation begins in the rough ER on membrane-bound dolichol pyrophosphate, transfers to the amide N of Asn, and finishes trimming/modification in the Golgi."
      },
      {
        "id": "msk_bmm_l2_3_mtf_5_c",
        "label": "C",
        "text": "O-linked glycosylation occurs exclusively in the Golgi apparatus without a lipid intermediate, attaching sugars directly to serine or threonine residues.",
        "isTrue": true,
        "rationale": "O-linked glycosylation is a post-translational event in the Golgi (no lipid intermediate), initiated by ppGalNAcT using UDP-GalNAc on Ser/Thr residues."
      },
      {
        "id": "msk_bmm_l2_3_mtf_5_d",
        "label": "D",
        "text": "In I-cell disease (mucolipidosis), lysosomal acid hydrolases are absent from both lysosomes and plasma due to defective enzyme synthesis.",
        "isTrue": false,
        "trapWord": "absent from... plasma\", \"defective enzyme synthesis",
        "rationale": "In I-cell disease, enzyme synthesis is intact, but targeting to lysosomes (via mannose 6-phosphate) fails—so lysosomal enzymes are absent in lysosomes yet present in HIGH amounts in plasma and urine."
      },
      {
        "id": "msk_bmm_l2_3_mtf_5_e",
        "label": "E",
        "text": "Laminin is a cross-shaped three-chain glycoprotein of the basal lamina that binds type IV collagen and cell-surface receptors.",
        "isTrue": true,
        "rationale": "Laminin (α, β, γ chains forming a cross) bridges overlying cells to type IV collagen, heparin/heparan sulphate, and entactin in the ~50 nm basal lamina."
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Osteoclast Bone Resorption Enzymes",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During physiological bone remodelling, a multinucleated osteoclast attaches via αvβ3 integrin receptors to form a sealed resorptive microenvironment (Howship's lacuna) at pH 4.5. After H⁺ ions dissolve hydroxyapatite crystals, the osteoclast secretes a major proteolytic enzyme to break down Type I collagen and non-collagenous matrix proteins.",
    "question": "The MOST likely proteolytic enzyme responsible for degrading bone Type I collagen is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Alkaline phosphatase",
        "rationale": "Alkaline phosphatase is an enzyme associated with osteoblasts and bone mineralisation, not osteoclastic collagen breakdown."
      },
      {
        "letter": "B",
        "text": "Carbonic anhydrase II",
        "rationale": "Carbonic anhydrase II generates H⁺ and HCO₃⁻ from CO₂ + H₂O inside osteoclasts to acidify the lacuna, rather than directly proteolysing collagen."
      },
      {
        "letter": "C",
        "text": "Cathepsin K",
        "rationale": "Cathepsin K is the key proteolytic enzyme secreted by osteoclasts into Howship's lacuna to dissolve Type I collagen and non-collagenous bone matrix proteins (alongside MMPs)."
      },
      {
        "letter": "D",
        "text": "Osteocalcin",
        "rationale": "Osteocalcin is a calcium-binding non-collagenous protein involved in bone mineralisation, not a protease."
      }
    ],
    "clinicalPearl": "Osteoclasts demineralise bone with H⁺ ions and digest the exposed Type I collagen matrix using Cathepsin K and MMPs."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Bone Remodelling & Osteocyte Signalling",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During the five-step bone remodelling cycle, mature osteocytes coordinate the transition between bone resorption and bone formation. When osteoblasts begin secreting new osteoid during the Formation phase, osteocytes downregulate a key inhibitory protein; once repair is complete during the Termination phase, osteocytes re-express this protein to halt further bone formation.",
    "question": "The MOST likely signalling protein secreted by osteocytes is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Osteonectin",
        "rationale": "Osteonectin is a calcium-binding non-collagenous matrix protein, not the osteocyte termination signal."
      },
      {
        "letter": "B",
        "text": "Calcitonin",
        "rationale": "Calcitonin is a thyroid hormone that inhibits osteoclast resorption and lowers serum calcium."
      },
      {
        "letter": "C",
        "text": "Osteoprotegerin",
        "rationale": "Osteoprotegerin (OPG) is secreted by osteoblasts to inhibit RANKL-mediated osteoclastogenesis, not to terminate osteoblastic bone formation."
      },
      {
        "letter": "D",
        "text": "Sclerostin",
        "rationale": "Osteocytes secrete sclerostin (and RANKL); reducing sclerostin expression allows osteoblasts to form new bone during the Formation phase, and re-expressing sclerostin halts bone formation during the Termination phase."
      }
    ],
    "clinicalPearl": "In bone remodelling, osteocyte sclerostin acts as the brake on bone formation—downregulated during Formation, upregulated at Termination."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Parathyroid Hormone Indirect Mechanism",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old woman develops hypocalcaemia following neck surgery, triggering a sharp rise in circulating parathyroid hormone (PTH) to restore serum calcium levels. Although osteoclasts actively resorb bone to release calcium and phosphate into the bloodstream, osteoclasts themselves lack surface PTH receptors.",
    "question": "The MOST accurate mechanism by which PTH activates osteoclasts is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Increasing osteoblast RANKL and decreasing OPG",
        "rationale": "PTH binds receptors on osteoblasts and osteocytes, increasing RANKL production and decreasing OPG (decoy/competitive inhibitor) expression; RANKL then binds RANK on osteoclast precursors to drive mature osteoclast activation."
      },
      {
        "letter": "B",
        "text": "Inhibiting renal calcitriol synthesis",
        "rationale": "PTH stimulates (rather than inhibits) renal conversion of vitamin D to active calcitriol, which further increases osteoblast RANKL expression."
      },
      {
        "letter": "C",
        "text": "Binding directly to osteoclast RANK",
        "rationale": "Osteoclasts have no PTH receptors, and PTH does not bind directly to RANK."
      },
      {
        "letter": "D",
        "text": "Increasing osteoblast OPG and decreasing RANKL",
        "rationale": "Increasing OPG and decreasing RANKL would suppress osteoclastogenesis, the opposite of PTH's action."
      }
    ],
    "clinicalPearl": "Osteoclasts lack PTH receptors—PTH drives bone resorption indirectly by tipping the osteoblast RANKL/OPG ratio upward."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Phosphate Homeostasis Hormonal Axis",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Calcium and phosphate metabolism are tightly co-regulated by a hormonal axis involving parathyroid hormone (PTH), vitamin D, and a bone-derived phosphaturic factor. In osteoblasts, vitamin D stimulates the activity of this factor, which then acts on the kidneys to promote urinary excretion of phosphate and regulate body phosphate reservoirs.",
    "question": "The MOST likely factor promoting renal phosphate excretion is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Growth hormone",
        "rationale": "Growth hormone stimulates bone formation and induces IGF-1 production rather than acting as the phosphaturic regulator."
      },
      {
        "letter": "B",
        "text": "Fibroblast growth factor",
        "rationale": "Phosphate transporters are regulated by PTH, fibroblast growth factor (FGF), and vitamin D; vitamin D stimulates FGF activity in osteoblasts, and FGF promotes renal excretion of phosphate."
      },
      {
        "letter": "C",
        "text": "Insulin-like growth factor-1",
        "rationale": "IGF-1 stimulates osteoblast bone formation, not renal phosphate excretion."
      },
      {
        "letter": "D",
        "text": "Bone sialoprotein",
        "rationale": "Bone sialoprotein is an ECM non-collagenous protein that initiates mineral attachment in bone."
      }
    ],
    "clinicalPearl": "The phosphate-regulating axis consists of PTH (bone resorption), Vitamin D (stimulates osteoblast FGF), and FGF (promotes renal phosphate excretion)."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Postmenopausal Osteoporosis Pathophysiology",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old postmenopausal woman from Shah Alam sustains a vertebral compression fracture after lifting a light grocery bag. Bone densitometry confirms osteoporosis, characterised by low bone mass and deterioration of bone microarchitecture. Loss of ovarian estrogen accelerates bone loss after menopause.",
    "question": "The MOST likely molecular mechanism driving accelerated bone resorption in estrogen deficiency is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Impaired renal hydroxylation of vitamin D",
        "rationale": "Impaired vitamin D activation leads to hypocalcaemia and mineralisation defects (rickets/osteomalacia), whereas osteoporosis is primarily a loss of both bone mineral and matrix mass."
      },
      {
        "letter": "B",
        "text": "Reduced osteocyte sclerostin production",
        "rationale": "Reduced sclerostin would promote bone formation rather than accelerated resorption."
      },
      {
        "letter": "C",
        "text": "Increased RANKL and decreased OPG",
        "rationale": "Normally sex steroids inhibit bone resorption by inducing osteoclast apoptosis and preventing osteoblast/osteocyte apoptosis; estrogen deficiency upregulates osteoclast progenitors by increasing RANKL expression and decreasing OPG."
      },
      {
        "letter": "D",
        "text": "Defective Type I collagen cross-linking",
        "rationale": "Defective Type I collagen synthesis is the cause of osteogenesis imperfecta, not postmenopausal osteoporosis."
      }
    ],
    "clinicalPearl": "Postmenopausal estrogen loss accelerates osteoporosis by ↑ RANKL and ↓ OPG, boosting pre-osteoclast recruitment and bone resorption."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Rickets in Childhood",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 3-year-old boy with poor dietary intake and minimal sunlight exposure is brought to the paediatric clinic for stunted growth and progressive bowing of both legs. Physical examination reveals a prominent large forehead, odd-shaped ribs, and widened wrists and ankles. Serum studies show hypocalcaemia, hypophosphataemia, and secondary hyperparathyroidism.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Osteogenesis imperfecta",
        "rationale": "Osteogenesis imperfecta is a hereditary Type I collagen defect presenting with brittle fractures, blue sclerae, and hearing loss rather than vitamin D-deficiency rickets."
      },
      {
        "letter": "B",
        "text": "Osteomalacia",
        "rationale": "Osteomalacia is defective bone mineralisation in adults (after growth plate closure) and does not produce epiphyseal growth plate deformities like childhood bow-legs."
      },
      {
        "letter": "C",
        "text": "Osteoporosis",
        "rationale": "Osteoporosis features reduced total bone mass (mineral and matrix) with normal mineralisation ratio, typically in elderly or postmenopausal patients."
      },
      {
        "letter": "D",
        "text": "Rickets",
        "rationale": "Rickets is a childhood bone mineralisation disorder occurring before epiphyseal growth plate closure—most commonly from vitamin D deficiency—producing hypocalcaemia, secondary hyperparathyroidism, weak deformed bones, bow-legs, widened wrists/ankles, and frontal bossing."
      }
    ],
    "clinicalPearl": "Vitamin D deficiency causes defective matrix mineralisation—presenting as Rickets before epiphyseal closure (bow-legs, wide wrists) and Osteomalacia after closure."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Osteogenesis Imperfecta",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 5-year-old girl presents to Hospital Al-Sultan Abdullah with her fourth long-bone fracture in two years following trivial falls. Physical examination reveals strikingly blue sclerae, brittle misaligned teeth, mild spinal curvature, and early conductive hearing loss. Serum calcium, phosphate, and vitamin D levels are within normal limits.",
    "question": "The MOST likely underlying molecular defect is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Type I collagen gene mutation",
        "rationale": "Osteogenesis imperfecta (OI) is a hereditary mutation in the Type I collagen gene impairing collagen synthesis and mechanical bone scaffolding, resulting in brittle bones prone to fractures, blue sclerae, weak/misaligned teeth, curved spine, and hearing loss."
      },
      {
        "letter": "B",
        "text": "Alpha-L-iduronidase deficiency",
        "rationale": "α-L-iduronidase deficiency causes Hurler syndrome (MPS I), presenting with coarse facies, corneal clouding, claw hand, and GAG accumulation, not blue sclerae and isolated brittle fractures."
      },
      {
        "letter": "C",
        "text": "Vitamin D receptor resistance",
        "rationale": "Vitamin D resistance causes rickets with hypocalcaemia and hypophosphataemia, not blue sclerae or normal mineral biochemistry."
      },
      {
        "letter": "D",
        "text": "Osteoblast RANKL overproduction",
        "rationale": "Excess RANKL drives osteoclastic bone loss (e.g., osteoporosis), not blue sclerae and dentinogenesis defects."
      }
    ],
    "clinicalPearl": "Recurrent fractures + blue sclerae + brittle teeth + hearing loss = Osteogenesis imperfecta (Type I collagen gene mutation)."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L2 – Fluoride & Skeletal/Dental Fluorosis",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Several residents from a community drinking untreated well water with chronically high fluoride concentrations develop yellowish-brown mottled, brittle teeth along with progressive joint stiffness, bone pain, ligament calcification, and osteosclerosis. Excess fluoride alters the crystal lattice of bone and dental enamel.",
    "question": "The MOST likely mineral formed when fluoride replaces hydroxyl ions (OH⁻) in hydroxyapatite is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Calcium carbonate",
        "rationale": "Calcium carbonate (CaCO₃) is a normal minor inorganic bone salt unrelated to fluoride substitution."
      },
      {
        "letter": "B",
        "text": "Calcium fluorapatite",
        "rationale": "Fluoride substitutes for the hydroxyl ion (OH⁻) of hydroxyapatite, Ca₁₀(PO₄)₆(OH)₂, forming calcium fluorapatite, Ca₁₀(PO₄)₆F₂; while optimal levels prevent caries, chronic excess causes dental fluorosis (yellow-brown mottling/enamel deformation) and crippling skeletal fluorosis (osteosclerosis, ligament calcification, kidney stones)."
      },
      {
        "letter": "C",
        "text": "Tricalcium citrate",
        "rationale": "Tricalcium citrate is not a primary bone mineral formed by fluoride substitution."
      },
      {
        "letter": "D",
        "text": "Octacalcium phosphate",
        "rationale": "Octacalcium phosphate (Ca₈H₂(PO₄)₆·5H₂O) is a minor normal bone salt that does not contain fluoride."
      }
    ],
    "clinicalPearl": "Fluoride replaces OH⁻ in hydroxyapatite to form calcium fluorapatite—protective in small amounts, but causing dental mottling and skeletal fluorosis in chronic excess."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Hyaluronic Acid Structure & Function",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Biochemical analysis of normal knee synovial fluid identifies a high-molecular-weight glycosaminoglycan composed of repeating D-glucuronic acid and N-acetyl-D-glucosamine units. Unlike all other glycosaminoglycans, it contains no sulphate groups and is not covalently attached to a core protein, functioning as a joint lubricant, shock absorber, and facilitator of cell migration during wound healing.",
    "question": "The MOST likely glycosaminoglycan is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Dermatan sulphate",
        "rationale": "Dermatan sulphate is sulphated, found mainly in skin, blood vessels, and heart valves, and contains N-acetylgalactosamine."
      },
      {
        "letter": "B",
        "text": "Chondroitin sulphate",
        "rationale": "Chondroitin sulphate is sulphated, covalently bound to core protein, and composed of glucuronic acid + N-acetylgalactosamine."
      },
      {
        "letter": "C",
        "text": "Hyaluronic acid",
        "rationale": "Hyaluronic acid (hyaluronan) is the only non-sulphated GAG and the only GAG not covalently attached to protein; it is abundant in synovial fluid, vitreous humour, umbilical cord, loose connective tissue, and cartilage, acting as a lubricant, shock absorber, and proteoglycan aggregate backbone."
      },
      {
        "letter": "D",
        "text": "Keratan sulphate",
        "rationale": "Keratan sulphate is sulphated and contains galactose + N-acetylglucosamine (no uronic acid)."
      }
    ],
    "clinicalPearl": "Hyaluronic acid is the sole non-sulphated GAG and the only GAG not covalently bound to a core protein."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Keratan Sulphate I & Corneal Transparency",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An ophthalmology research study examines the extracellular matrix of the human cornea responsible for maintaining optical clarity. Biochemical assay reveals a sulphated glycosaminoglycan uniquely lacking an acidic uronic acid residue, instead composed of repeating D-galactose and N-acetyl-D-glucosamine disaccharide units.",
    "question": "The MOST likely glycosaminoglycan identified is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Heparan sulphate",
        "rationale": "Heparan sulphate contains uronic acid (iduronic/glucuronic acid) and glucosamine, found in basement membranes and cell surfaces."
      },
      {
        "letter": "B",
        "text": "Dermatan sulphate",
        "rationale": "Dermatan sulphate contains uronic acid and N-acetylgalactosamine, found predominantly in skin, blood vessels, and heart valves."
      },
      {
        "letter": "C",
        "text": "Hyaluronic acid",
        "rationale": "Hyaluronic acid is non-sulphated and contains glucuronic acid + N-acetylglucosamine."
      },
      {
        "letter": "D",
        "text": "Keratan sulphate I",
        "rationale": "Keratan sulphate is the only GAG without uronic acid (containing galactose + N-acetylglucosamine); Keratan sulphate I (KS I) is located in the cornea where it maintains corneal transparency (whereas KS II occurs in loose connective tissue/cartilage)."
      }
    ],
    "clinicalPearl": "Keratan sulphate = NO uronic acid (uses Galactose instead); KS I maintains corneal transparency."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Cartilage Proteoglycan Aggregates: Aggrecan",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In articular cartilage, large \"bottle-brush\" proteoglycan monomers (core protein MW ~210,000 carrying ~130 chondroitin sulphate and keratan sulphate chains) associate non-covalently via ionic interactions with a central hyaluronan backbone, stabilised by link proteins. This hydrated, negatively charged aggregate enables articular cartilage to withstand repetitive compressive loads.",
    "question": "The MOST likely proteoglycan monomer is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Aggrecan",
        "rationale": "Aggrecan is the major extracellular cartilage proteoglycan bearing numerous chondroitin sulphate and keratan sulphate chains; it aggregates with hyaluronic acid via link proteins to provide compressive mechanical support."
      },
      {
        "letter": "B",
        "text": "Decorin",
        "rationale": "Decorin carries a single chondroitin/dermatan sulphate chain and binds Type I collagen fibrils and TGF-β in connective tissues."
      },
      {
        "letter": "C",
        "text": "Syndecan-1",
        "rationale": "Syndecan-1 is an integral membrane proteoglycan on epithelial cell surfaces involved in cell adhesion and binding FGF/growth factors."
      },
      {
        "letter": "D",
        "text": "Perlecan",
        "rationale": "Perlecan is a heparan sulphate proteoglycan located in basal laminae providing structural and filtering functions."
      }
    ],
    "clinicalPearl": "Aggrecan (CS + KS chains) + Hyaluronic acid backbone + Link proteins = cartilage's hydrated shock-absorbing proteoglycan aggregate."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Hurler Syndrome / MPS I",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 14-month-old boy presents with coarse facial features, a low nasal bridge, thick large tongue, hirsutism, umbilical hernia, joint stiffness, claw hand deformity, corneal clouding, and developmental delay. Urine screening shows elevated partially degraded heparan sulphate and dermatan sulphate oligosaccharides, and early bone marrow transplantation before 18 months is recommended to prevent early coronary artery ischaemia and death.",
    "question": "The MOST likely deficient lysosomal enzyme is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Arylsulphatase B",
        "rationale": "Arylsulphatase B (N-acetylgalactosamine 4-sulphatase) deficiency causes Maroteaux-Lamy syndrome (MPS VI), which accumulates dermatan sulphate (and chondroitin sulphate) rather than heparan sulphate."
      },
      {
        "letter": "B",
        "text": "Alpha-L-iduronidase",
        "rationale": "Hurler syndrome (MPS I H) is an autosomal recessive deficiency of α-L-iduronidase causing accumulation of heparan sulphate and dermatan sulphate, presenting with coarse facies, corneal clouding, claw hand, umbilical hernia, deafness, mental retardation, and coronary deposition; treatable by bone marrow transplantation preferably before age 18 months."
      },
      {
        "letter": "C",
        "text": "Iduronate sulphatase",
        "rationale": "Iduronate sulphatase deficiency causes Hunter syndrome (MPS II), which is X-linked recessive and lacks corneal clouding."
      },
      {
        "letter": "D",
        "text": "Beta-glucuronidase",
        "rationale": "β-glucuronidase deficiency causes Sly syndrome (MPS VII)."
      }
    ],
    "clinicalPearl": "Hurler (MPS I) = α-L-iduronidase deficiency + corneal clouding + autosomal recessive; treat early with bone marrow transplant (<18 months)."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Hunter Syndrome / MPS II",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 6-year-old boy with a history of recurrent ear infections, chronic rhinorrhoea, and enlarged tonsils and adenoids (removed at age 5) is evaluated for mild coarse facial features, joint stiffness, and developmental delay. Urine GAG analysis reveals accumulation of dermatan sulphate and heparan sulphate, ophthalmological examination confirms complete absence of corneal clouding, and family history suggests X-linked recessive inheritance.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Hurler syndrome",
        "rationale": "Hurler syndrome (MPS I) is autosomal recessive and classically presents with severe early corneal clouding."
      },
      {
        "letter": "B",
        "text": "Sanfilippo syndrome",
        "rationale": "Sanfilippo syndrome (MPS III, types A–D) accumulates heparan sulphate alone and causes severe progressive nervous system/behavioural deterioration usually fatal before age 20."
      },
      {
        "letter": "C",
        "text": "Hunter syndrome",
        "rationale": "Hunter syndrome (MPS II, iduronate sulphatase / sulpho-iduronide sulphatase deficiency) is uniquely X-linked recessive among the MPS disorders, accumulates dermatan and heparan sulphate, and classically has NO corneal clouding."
      },
      {
        "letter": "D",
        "text": "Sly syndrome",
        "rationale": "Sly syndrome (MPS VII, β-glucuronidase deficiency) is autosomal recessive and presents with corneal clouding alongside hepatosplenomegaly and skeletal deformity."
      }
    ],
    "clinicalPearl": "\"Hunters see clearly (NO corneal clouding) and aim for the X (X-linked recessive)\" — Iduronate sulphatase deficiency (MPS II)."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – I-Cell Disease / Mucolipidosis",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 2-year-old child presents with coarse dysmorphic facial features, skeletal abnormalities, restricted joint movement, and severe psychomotor impairment resembling both mucopolysaccharidoses and sphingolipidoses. Laboratory evaluation demonstrates an absence of multiple acid hydrolases inside the patient's lysosomes, yet paradoxically markedly elevated levels of these exact lysosomal enzymes in the patient's plasma and urine.",
    "question": "The MOST likely underlying biochemical defect is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Deficiency of alpha-mannosidase",
        "rationale": "α-mannosidase deficiency causes α-mannosidosis (an oligosaccharidosis with immune deficiency and mannose-rich urinary oligosaccharides), not generalised misrouting of all lysosomal acid hydrolases into plasma."
      },
      {
        "letter": "B",
        "text": "Absence of dolichol pyrophosphate",
        "rationale": "Absence of dolichol pyrophosphate would block N-linked oligosaccharide synthesis itself rather than selectively impairing lysosomal mannose 6-phosphate targeting."
      },
      {
        "letter": "C",
        "text": "Failure of rough ER translation",
        "rationale": "Rough ER protein synthesis is intact, as proven by the high amounts of lysosomal enzymes circulating in plasma and urine."
      },
      {
        "letter": "D",
        "text": "Impaired mannose 6-phosphate targeting",
        "rationale": "In I-cell disease (mucolipidosis), synthesis of lysosomal enzymes is normal, but failure to phosphorylate mannosyl residues to mannose 6-phosphate in the Golgi prevents binding to mannose 6-phosphate receptors; enzymes are misrouted out of the cell into plasma/urine instead of lysosomes."
      }
    ],
    "clinicalPearl": "I-cell disease = intact enzyme synthesis + failed Golgi mannose 6-phosphate targeting → empty lysosomes + high plasma/urine acid hydrolases."
  },
  {
    "id": "msk_bmm_l2_3_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "L3 – Mucins: Salivary & Epithelial Glycoproteins",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Salivary glands and gastrointestinal epithelial cells secrete very large (MW ~10⁶) hydrophilic glycoproteins linked via disulphide bonds that carry roughly 800 short O-linked disaccharide side chains terminating in anionic sialate (N-acetylneuraminate). These secretions capture water to form a protective barrier against stomach acid and proteases while binding bacterial adhesins to prevent host-cell infection.",
    "question": "The MOST likely class of glycoproteins described is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Mucins",
        "rationale": "Mucins are large (MW ~10⁶) O-linked glycoproteins with ~800 short side chains ending in anionic sialate (N-acetylneuraminate); they lubricate swallowing, physically shield GI/urogenital epithelia from acid and proteases, and act as decoy O-glycan receptors that trap bacterial adhesins."
      },
      {
        "letter": "B",
        "text": "Aggrecans",
        "rationale": "Aggrecan is a cartilage proteoglycan (not a salivary mucin glycoprotein)."
      },
      {
        "letter": "C",
        "text": "Fibronectins",
        "rationale": "Fibronectins are disulphide-linked two-chain ECM/plasma glycoproteins that bridge cells to ECM, align the cytoskeleton, bind fibrin in clotting, and guide immune cells in wound healing."
      },
      {
        "letter": "D",
        "text": "Laminins",
        "rationale": "Laminins are cross-shaped three-chain basal lamina glycoproteins that bind Type IV collagen and cell-surface receptors."
      }
    ],
    "clinicalPearl": "Mucins carry dense O-linked glycans ending in anionic sialate, providing epithelial lubrication, acid protection, and decoy binding against bacterial adhesins."
  },
  {
    "id": "msk_bmm_l2_3_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "(L2 – Bone Matrix Composition & Bone Remodelling)",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the major inorganic and organic molecular components of bone extracellular matrix, specifically naming the most abundant bone salt (with its approximate dry-weight percentage) and the predominant organic protein. (2 M)\n(b) Outline the FIVE (5) sequential steps of bone remodelling, highlighting the roles of RANKL/OPG and sclerostin. (4 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Bone extracellular matrix composition (0.5 M per point; max 2 M):\nInorganic mineral component (60–70% of mature ECM): Most abundant bone salt is hydroxyapatite, Ca₁₀(PO₄)₆(OH)₂ (~70% of bone dry weight) (1 M: 0.5 M hydroxyapatite + 0.5 M ~70% dry weight; credit also CaCO₃, fluorapatite, octacalcium phosphate if mentioned).\nOrganic protein component: Predominantly Type I collagen (90% of organic protein) (0.5 M), plus non-collagenous proteins (proteoglycans, glycoproteins such as fibronectin/vitronectin, bone sialoprotein, osteocalcin, osteonectin, osteopontin, alkaline phosphatase) (0.5 M).\n(b) Five sequential steps of bone remodelling (max 4 M):\n1. Activation (0.5 M): Bone lining cells on the bone surface are destroyed/retracted, and osteoclast precursors populate the surface and become osteoclasts.\n2. Resorption (1 M): Osteoblasts decrease OPG and increase RANKL expression to promote mature osteoclast differentiation (0.5 M); mature osteoclasts degrade the mineralized bone matrix (0.5 M).\n3. Reversal (0.5 M): Reversal cells remove demineralized collagen from the bone surface; transition signals halt resorption and replace osteoclasts with pre-osteoblasts.\n4. Formation (1 M): Osteocytes reduce sclerostin expression to permit bone formation (0.5 M); pre-osteoblasts mature into osteoblasts that secrete new osteoid, which undergoes mineralization (0.5 M).\n5. Termination (1 M): Osteocytes re-express sclerostin to stop bone formation (0.5 M); newly deposited osteoid completes mineralization and some osteoblasts become embedded as osteocytes to maintain homeostasis (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l2_3_seq_1_r1",
        "label": "Inorganic mineral component (60–70% of mature ECM): Most abundant bone salt is hydroxyapatite, Ca₁₀(PO₄)₆(OH)₂ (~70% of bone dry weight)",
        "marks": 1,
        "keywords": [
          "inorganic",
          "mineral",
          "component",
          "most",
          "abundant",
          "bone"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r2",
        "label": "Organic protein component: Predominantly Type I collagen (90% of organic protein) , plus non-collagenous proteins (proteoglycans, glycoprote",
        "marks": 0.5,
        "keywords": [
          "organic",
          "protein",
          "component",
          "predominantly",
          "type",
          "collagen"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r3",
        "label": "1. Activation : Bone lining cells on the bone surface are destroyed/retracted, and osteoclast precursors populate the surface and become ost",
        "marks": 0.5,
        "keywords": [
          "activation",
          "bone",
          "lining",
          "cells",
          "surface",
          "destroyed"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r4",
        "label": "2. Resorption : Osteoblasts decrease OPG and increase RANKL expression to promote mature osteoclast differentiation ; mature osteoclasts deg",
        "marks": 1,
        "keywords": [
          "resorption",
          "osteoblasts",
          "decrease",
          "increase",
          "rankl",
          "expression"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r5",
        "label": "3. Reversal : Reversal cells remove demineralized collagen from the bone surface; transition signals halt resorption and replace osteoclasts",
        "marks": 0.5,
        "keywords": [
          "reversal",
          "cells",
          "remove",
          "demineralized",
          "collagen",
          "bone"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r6",
        "label": "4. Formation : Osteocytes reduce sclerostin expression to permit bone formation ; pre-osteoblasts mature into osteoblasts that secrete new o",
        "marks": 1,
        "keywords": [
          "formation",
          "osteocytes",
          "reduce",
          "sclerostin",
          "expression",
          "permit"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_1_r7",
        "label": "5. Termination : Osteocytes re-express sclerostin to stop bone formation ; newly deposited osteoid completes mineralization and some osteobl",
        "marks": 1,
        "keywords": [
          "termination",
          "osteocytes",
          "re-express",
          "sclerostin",
          "stop",
          "bone"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "(L2 – Calcium Homeostasis & Metabolic Bone Disorders)",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare how Parathyroid Hormone (PTH) and Calcitonin regulate blood calcium levels across bone, kidneys, and vitamin D/intestine. (3 M)\n(b) Differentiate between Rickets/Osteomalacia, Osteoporosis, and Osteogenesis Imperfecta based on the primary underlying defect and ONE (1) classic clinical feature of each. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) PTH vs. Calcitonin (1.5 M each; max 3 M):\nPTH (secreted in hypocalcaemia to raise blood Ca²⁺) (max 1.5 M):\n– Bone: Indirectly stimulates osteoclast bone resorption via osteoblasts (↑ RANKL, ↓ OPG) to release Ca²⁺ and PO₄³⁻ into blood (0.5 M).\n– Kidney/Vitamin D: Stimulates renal conversion of vitamin D to active calcitriol (1,25(OH)₂D₃) and increases renal Ca²⁺ reabsorption (0.5 M).\n– Intestine (via calcitriol): Increases intestinal absorption of Ca²⁺ and PO₄³⁻ (0.5 M).\nCalcitonin (secreted by thyroid in hypercalcaemia to lower blood Ca²⁺) (max 1.5 M):\n– Bone: Inhibits osteoclast-mediated bone resorption and promotes Ca²⁺ deposition into bone / osteoblast activity (0.5 M).\n– Kidney: Suppresses renal tubular reabsorption of Ca²⁺, enhancing urinary Ca²⁺ excretion (0.5 M).\n– Intestine: Inhibits intestinal Ca²⁺ absorption (0.5 M).\n(b) Comparison of metabolic/genetic bone disorders (1 M each: 0.5 M defect + 0.5 M clinical feature; max 3 M):\nRickets / Osteomalacia (1 M): Defective bone matrix mineralisation most commonly due to vitamin D deficiency (with hypocalcaemia/hypophosphataemia) (0.5 M); clinical feature: bow-legs / wide wrists & ankles / frontal bossing in children (rickets, before growth plate closure) OR bone softening with gross/micro-fractures in adults (osteomalacia) (0.5 M).\nOsteoporosis (1 M): Low total bone mass and microarchitectural deterioration from imbalance between bone resorption and formation (e.g., postmenopausal estrogen deficiency ↑ RANKL / ↓ OPG) (0.5 M); clinical feature: increased bone fragility and susceptibility to fragility fractures (0.5 M).\nOsteogenesis Imperfecta (1 M): Hereditary mutation in the Type I collagen gene causing defective collagen synthesis/matrix scaffolding (0.5 M); clinical feature (any 1): recurrent brittle bone fractures, blue sclerae, weak/misaligned teeth, curved spine, or hearing loss (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l2_3_seq_2_r1",
        "label": "Bone: Indirectly stimulates osteoclast bone resorption via osteoblasts (↑ RANKL, ↓ OPG) to release Ca²⁺ and PO₄³⁻ into blood",
        "marks": 0.5,
        "keywords": [
          "bone",
          "indirectly",
          "stimulates",
          "osteoclast",
          "resorption",
          "osteoblasts"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r2",
        "label": "Kidney/Vitamin D: Stimulates renal conversion of vitamin D to active calcitriol (1,25(OH)₂D₃) and increases renal Ca²⁺ reabsorption",
        "marks": 0.5,
        "keywords": [
          "kidney",
          "vitamin",
          "stimulates",
          "renal",
          "conversion",
          "active"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r3",
        "label": "Intestine (via calcitriol): Increases intestinal absorption of Ca²⁺ and PO₄³⁻",
        "marks": 0.5,
        "keywords": [
          "intestine",
          "increases",
          "intestinal",
          "absorption"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r4",
        "label": "Bone: Inhibits osteoclast-mediated bone resorption and promotes Ca²⁺ deposition into bone / osteoblast activity",
        "marks": 0.5,
        "keywords": [
          "bone",
          "inhibits",
          "osteoclast-mediated",
          "resorption",
          "promotes",
          "deposition"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r5",
        "label": "Kidney: Suppresses renal tubular reabsorption of Ca²⁺, enhancing urinary Ca²⁺ excretion",
        "marks": 0.5,
        "keywords": [
          "kidney",
          "suppresses",
          "renal",
          "tubular",
          "reabsorption",
          "enhancing"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r6",
        "label": "Intestine: Inhibits intestinal Ca²⁺ absorption",
        "marks": 0.5,
        "keywords": [
          "intestine",
          "inhibits",
          "intestinal",
          "absorption"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r7",
        "label": "Rickets / Osteomalacia : Defective bone matrix mineralisation most commonly due to vitamin D deficiency (with hypocalcaemia/hypophosphataemi",
        "marks": 1,
        "keywords": [
          "rickets",
          "osteomalacia",
          "defective",
          "bone",
          "matrix",
          "mineralisation"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r8",
        "label": "Osteoporosis : Low total bone mass and microarchitectural deterioration from imbalance between bone resorption and formation (e.g., postmeno",
        "marks": 1,
        "keywords": [
          "osteoporosis",
          "bone",
          "mass",
          "microarchitectural",
          "deterioration",
          "imbalance"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_2_r9",
        "label": "Osteogenesis Imperfecta : Hereditary mutation in the Type I collagen gene causing defective collagen synthesis/matrix scaffolding ; clinical",
        "marks": 1,
        "keywords": [
          "osteogenesis",
          "imperfecta",
          "hereditary",
          "mutation",
          "type",
          "collagen"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "(L3 – Proteoglycans, Glycosaminoglycans & Glycoproteins)",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate between proteoglycans and glycoproteins based on FOUR (4) structural or functional characteristics. (4 M)\n(b) Describe the molecular organisation of a cartilage proteoglycan aggregate (aggrecan), explaining how its components enable cartilage to resist compressive forces. (2 M)",
    "totalMarks": 7,
    "modelAnswer": "(a) Proteoglycans vs. Glycoproteins (1 M per valid contrasting pair; 0.5 M each side; any 4; max 4 M):\nPredominant component / carbohydrate content (1 M): Proteoglycans are predominantly carbohydrate (>4% / 50–60% non-protein weight) (0.5 M) vs. Glycoproteins are predominantly protein (<4% / 10–15% carbohydrate by weight) (0.5 M).\nCarbohydrate chain length & branching (1 M): Proteoglycans have long, unbranched/linear GAG chains (0.5 M) vs. Glycoproteins have short, often branched oligosaccharide chains (0.5 M).\nRepeating disaccharide unit & charge (1 M): Proteoglycans contain repeating negatively charged disaccharide units (uronic acid–amino sugar) (0.5 M) vs. Glycoproteins have no repeating disaccharide unit and may or may not be negatively charged (0.5 M).\nPrimary location (1 M): Proteoglycans occur mainly in connective tissue / extracellular matrix (0.5 M) vs. Glycoproteins occur mainly on cell membranes and in blood/secretions (also ECM) (0.5 M).\nMain function / examples (1 M): Proteoglycans provide structural/mechanical ECM support and hydration (e.g., aggrecan, decorin, perlecan) (0.5 M) vs. Glycoproteins mediate cell recognition/signalling, antigenicity (ABO blood groups), coagulation, mucins, and adhesion (e.g., fibronectin, laminin, immunoglobulins, mucins) (0.5 M).\n(b) Cartilage proteoglycan aggregate (aggrecan) (0.5 M per point; max 2 M):\nAggrecan monomer consists of a core protein covalently attached to up to ~100–130 linear chondroitin sulphate and keratan sulphate chains in a \"bottle-brush\" structure (0.5 M).\nMultiple aggrecan monomers associate non-covalently (via ionic interactions) with a long central hyaluronic acid (hyaluronan) backbone (0.5 M).\nThis association is stabilised by small link proteins (0.5 M).\nAbundant negative charges attract water (hydration), forming a resilient gel-like matrix that withstands compressive loads in articular cartilage (0.5 M).",
    "rubric": [
      {
        "id": "msk_bmm_l2_3_seq_3_r1",
        "label": "Predominant component / carbohydrate content : Proteoglycans are predominantly carbohydrate (>4% / 50–60% non-protein weight) vs. Glycoprote",
        "marks": 1,
        "keywords": [
          "predominant",
          "component",
          "carbohydrate",
          "content",
          "proteoglycans",
          "predominantly"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r2",
        "label": "Carbohydrate chain length & branching : Proteoglycans have long, unbranched/linear GAG chains vs. Glycoproteins have short, often branched o",
        "marks": 1,
        "keywords": [
          "carbohydrate",
          "chain",
          "length",
          "branching",
          "proteoglycans",
          "long"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r3",
        "label": "Repeating disaccharide unit & charge : Proteoglycans contain repeating negatively charged disaccharide units (uronic acid–amino sugar) vs. G",
        "marks": 1,
        "keywords": [
          "repeating",
          "disaccharide",
          "unit",
          "charge",
          "proteoglycans",
          "contain"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r4",
        "label": "Primary location : Proteoglycans occur mainly in connective tissue / extracellular matrix vs. Glycoproteins occur mainly on cell membranes a",
        "marks": 1,
        "keywords": [
          "primary",
          "location",
          "proteoglycans",
          "occur",
          "mainly",
          "connective"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r5",
        "label": "Main function / examples : Proteoglycans provide structural/mechanical ECM support and hydration (e.g., aggrecan, decorin, perlecan) vs. Gly",
        "marks": 1,
        "keywords": [
          "main",
          "function",
          "examples",
          "proteoglycans",
          "provide",
          "structural"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r6",
        "label": "Aggrecan monomer consists of a core protein covalently attached to up to ~100–130 linear chondroitin sulphate and keratan sulphate chains in",
        "marks": 0.5,
        "keywords": [
          "aggrecan",
          "monomer",
          "consists",
          "core",
          "protein",
          "covalently"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r7",
        "label": "Multiple aggrecan monomers associate non-covalently (via ionic interactions) with a long central hyaluronic acid (hyaluronan) backbone",
        "marks": 0.5,
        "keywords": [
          "multiple",
          "aggrecan",
          "monomers",
          "associate",
          "non-covalently",
          "long"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r8",
        "label": "This association is stabilised by small link proteins",
        "marks": 0.5,
        "keywords": [
          "association",
          "stabilised",
          "small",
          "link",
          "proteins"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_3_r9",
        "label": "Abundant negative charges attract water (hydration), forming a resilient gel-like matrix that withstands compressive loads in articular cart",
        "marks": 0.5,
        "keywords": [
          "abundant",
          "negative",
          "charges",
          "attract",
          "water",
          "forming"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "(L3 – GAG Biosynthesis & Mucopolysaccharidoses)",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A paediatrician evaluates two unrelated boys suspected of having mucopolysaccharidoses (MPS). Boy A has coarse facies, claw hand, and dense corneal clouding; Boy B has coarse facies, recurrent ear infections, and completely clear corneas with an affected maternal uncle.\n(a) Outline the FIVE (5) key steps/components of proteoglycan and GAG biosynthesis from core protein synthesis to sulfation. (2.5 M)\n(b) Define mucopolysaccharidoses (MPS) and state TWO (2) laboratory findings used to screen and confirm the diagnosis. (1.5 M)\n(c) Differentiate between Boy A's likely diagnosis (Hurler syndrome, MPS I) and Boy B's likely diagnosis (Hunter syndrome, MPS II) based on inheritance pattern, deficient enzyme, accumulated GAGs, and corneal involvement. (2 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Key steps of proteoglycan/GAG biosynthesis (0.5 M per step; max 2.5 M):\nCore protein synthesis on ribosomes of the rough ER and translocation into the ER lumen (0.5 M).\nTransfer to Golgi and attachment of the linkage tetrasaccharide (Xyl-Gal-Gal-GlcA) to a serine residue on the core protein (0.5 M).\nSugar activation in cytoplasm to UDP-sugars (e.g., UDP-GlcUA, UDP-GalNAc/GlcNAc) transported into the Golgi as precursors (0.5 M).\nChain elongation in the Golgi by specific glycosyltransferases adding alternating acidic and amino sugars to the non-reducing end (0.5 M).\nPost-polymerisation modifications in Golgi lumen: C5-epimerisation (GlcA → IdoA) and sulfation by sulfotransferases using PAPS (3′-phosphoadenosine-5′-phosphosulphate) as sulphate donor (0.5 M).\n(b) Definition & laboratory diagnosis of MPS (max 1.5 M):\nDefinition (0.5 M): Inherited lysosomal storage disorders caused by deficiency/malfunction of specific lysosomal acid hydrolases, leading to abnormal tissue accumulation of GAGs (causing skeletal/ECM deformities and mental retardation).\nLaboratory screening & confirmation (0.5 M each; max 1 M): (1) Presence of partially degraded GAG oligosaccharides in urine (identifying the non-reducing end structure), (2) Confirmed by measuring cellular activity/levels of the specific lysosomal hydrolase enzyme.\n(c) Hurler (MPS I) vs. Hunter (MPS II) (0.5 M per row; max 2 M):\nInheritance pattern (0.5 M): Hurler = Autosomal recessive vs. Hunter = X-linked recessive.\nDeficient enzyme (0.5 M): Hurler = α-L-iduronidase vs. Hunter = Iduronate sulphatase (sulpho-iduronide sulphatase).\nAccumulated GAGs (0.5 M): Both accumulate heparan sulphate and dermatan sulphate.\nCorneal clouding (0.5 M): Hurler = Present vs. Hunter = Absent (no corneal clouding).",
    "rubric": [
      {
        "id": "msk_bmm_l2_3_seq_4_r1",
        "label": "Core protein synthesis on ribosomes of the rough ER and translocation into the ER lumen",
        "marks": 0.5,
        "keywords": [
          "core",
          "protein",
          "synthesis",
          "ribosomes",
          "rough",
          "translocation"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r2",
        "label": "Transfer to Golgi and attachment of the linkage tetrasaccharide (Xyl-Gal-Gal-GlcA) to a serine residue on the core protein",
        "marks": 0.5,
        "keywords": [
          "transfer",
          "golgi",
          "attachment",
          "linkage",
          "tetrasaccharide",
          "serine"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r3",
        "label": "Sugar activation in cytoplasm to UDP-sugars (e.g., UDP-GlcUA, UDP-GalNAc/GlcNAc) transported into the Golgi as precursors",
        "marks": 0.5,
        "keywords": [
          "sugar",
          "activation",
          "cytoplasm",
          "udp-sugars",
          "transported",
          "golgi"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r4",
        "label": "Chain elongation in the Golgi by specific glycosyltransferases adding alternating acidic and amino sugars to the non-reducing end",
        "marks": 0.5,
        "keywords": [
          "chain",
          "elongation",
          "golgi",
          "specific",
          "glycosyltransferases",
          "adding"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r5",
        "label": "Post-polymerisation modifications in Golgi lumen: C5-epimerisation (GlcA → IdoA) and sulfation by sulfotransferases using PAPS (3′-phosphoad",
        "marks": 0.5,
        "keywords": [
          "post-polymerisation",
          "modifications",
          "golgi",
          "lumen",
          "c5-epimerisation",
          "sulfation"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r6",
        "label": "Definition : Inherited lysosomal storage disorders caused by deficiency/malfunction of specific lysosomal acid hydrolases, leading to abnorm",
        "marks": 0.5,
        "keywords": [
          "definition",
          "inherited",
          "lysosomal",
          "storage",
          "disorders",
          "caused"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r7",
        "label": "Laboratory screening & confirmation : (1) Presence of partially degraded GAG oligosaccharides in urine (identifying the non-reducing end str",
        "marks": 0.5,
        "keywords": [
          "laboratory",
          "screening",
          "confirmation",
          "presence",
          "partially",
          "degraded"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r8",
        "label": "Inheritance pattern : Hurler = Autosomal recessive vs. Hunter = X-linked recessive.",
        "marks": 0.5,
        "keywords": [
          "inheritance",
          "pattern",
          "hurler",
          "autosomal",
          "recessive",
          "hunter"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r9",
        "label": "Deficient enzyme : Hurler = α-L-iduronidase vs. Hunter = Iduronate sulphatase (sulpho-iduronide sulphatase).",
        "marks": 0.5,
        "keywords": [
          "deficient",
          "enzyme",
          "hurler",
          "-l-iduronidase",
          "hunter",
          "iduronate"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r10",
        "label": "Accumulated GAGs : Both accumulate heparan sulphate and dermatan sulphate.",
        "marks": 0.5,
        "keywords": [
          "accumulated",
          "gags",
          "accumulate",
          "heparan",
          "sulphate",
          "dermatan"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_4_r11",
        "label": "Corneal clouding : Hurler = Present vs. Hunter = Absent (no corneal clouding).",
        "marks": 0.5,
        "keywords": [
          "corneal",
          "clouding",
          "hurler",
          "present",
          "hunter",
          "absent"
        ]
      }
    ]
  },
  {
    "id": "msk_bmm_l2_3_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "BMM",
    "semester": 1,
    "lectureId": "lec-msk-l2-l3-bone-matrix-metabolism-gags-proteoglycans-",
    "lectureTitle": "L2–L3: Bone Matrix Metabolism, GAGs, Proteoglycans & Glycoproteins",
    "title": "(L3 – Glycoprotein Synthesis, I-Cell Disease & ECM Glycoproteins)",
    "sourceTag": "UiTM MSK · BMM L2–L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast N-linked and O-linked glycoprotein synthesis based on THREE (3) features: amino acid attachment residue, cellular organelle(s) involved, and requirement for a lipid intermediate. (3 M)\n(b) Explain the biochemical defect in I-cell disease (mucolipidosis) and why affected patients exhibit markedly elevated lysosomal enzymes in their plasma and urine. (2 M)\n(c) State ONE (1) key structural or functional role each of Fibronectin and Laminin in the extracellular matrix. (1 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) N-linked vs. O-linked glycoprotein synthesis (1 M per contrasting pair; 0.5 M each side; max 3 M):\nAmino acid attachment site (1 M): N-linked attaches to the amide nitrogen of Asparagine (Asn) (0.5 M) vs. O-linked attaches to the hydroxyl oxygen of Serine (Ser) or Threonine (Thr) (or hydroxylysine in collagen) (0.5 M).\nCellular organelle(s) (1 M): N-linked begins in the rough ER and continues trimming/modification in the Golgi apparatus (0.5 M) vs. O-linked occurs exclusively (post-translationally) in the Golgi apparatus (0.5 M).\nLipid intermediate (1 M): N-linked requires a membrane-bound lipid carrier, dolichol pyrophosphate (dolichyl-phosphate) (0.5 M) vs. O-linked requires NO lipid intermediate (sugars added directly from UDP-GalNAc by ppGalNAcT) (0.5 M).\n(b) Biochemical basis of I-cell disease (1 M per point; max 2 M):\nDefective lysosomal targeting (not enzyme synthesis): failure to phosphorylate mannosyl residues to mannose 6-phosphate (M6P) prevents binding to M6P receptors in the Golgi apparatus (1 M).\nConsequently, acid hydrolases fail to translocate into lysosomes (causing intracellular substrate accumulation) and are instead secreted outside the cell into the patient's plasma and urine in high amounts (1 M).\n(c) Functions of Fibronectin and Laminin (0.5 M each; max 1 M):\nFibronectin (0.5 M; any 1): Two disulphide-linked polypeptide chains that bridge cells to the ECM, align the cytoskeleton to determine cell shape, bind fibrin to promote blood clotting, or guide immune cells during wound healing.\nLaminin (0.5 M; any 1): Cross-shaped three-chain glycoprotein of the basal lamina that binds cells to the basal lamina and bridges overlying cells to Type IV collagen, heparin/heparan sulphate, and entactin (providing structural support and permeability barrier).",
    "rubric": [
      {
        "id": "msk_bmm_l2_3_seq_5_r1",
        "label": "Amino acid attachment site : N-linked attaches to the amide nitrogen of Asparagine (Asn) vs. O-linked attaches to the hydroxyl oxygen of Ser",
        "marks": 1,
        "keywords": [
          "amino",
          "acid",
          "attachment",
          "site",
          "n-linked",
          "attaches"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r2",
        "label": "Cellular organelle(s) : N-linked begins in the rough ER and continues trimming/modification in the Golgi apparatus vs. O-linked occurs exclu",
        "marks": 1,
        "keywords": [
          "cellular",
          "organelle",
          "n-linked",
          "begins",
          "rough",
          "continues"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r3",
        "label": "Lipid intermediate : N-linked requires a membrane-bound lipid carrier, dolichol pyrophosphate (dolichyl-phosphate) vs. O-linked requires NO ",
        "marks": 1,
        "keywords": [
          "lipid",
          "intermediate",
          "n-linked",
          "requires",
          "membrane-bound",
          "carrier"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r4",
        "label": "Defective lysosomal targeting (not enzyme synthesis): failure to phosphorylate mannosyl residues to mannose 6-phosphate (M6P) prevents bindi",
        "marks": 1,
        "keywords": [
          "defective",
          "lysosomal",
          "targeting",
          "failure",
          "phosphorylate",
          "mannosyl"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r5",
        "label": "Consequently, acid hydrolases fail to translocate into lysosomes (causing intracellular substrate accumulation) and are instead secreted out",
        "marks": 1,
        "keywords": [
          "consequently",
          "acid",
          "hydrolases",
          "fail",
          "translocate",
          "lysosomes"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r6",
        "label": "Fibronectin : Two disulphide-linked polypeptide chains that bridge cells to the ECM, align the cytoskeleton to determine cell shape, bind fi",
        "marks": 0.5,
        "keywords": [
          "fibronectin",
          "disulphide-linked",
          "polypeptide",
          "chains",
          "bridge",
          "cells"
        ]
      },
      {
        "id": "msk_bmm_l2_3_seq_5_r7",
        "label": "Laminin : Cross-shaped three-chain glycoprotein of the basal lamina that binds cells to the basal lamina and bridges overlying cells to Type",
        "marks": 0.5,
        "keywords": [
          "laminin",
          "cross-shaped",
          "three-chain",
          "glycoprotein",
          "basal",
          "lamina"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Principles, Components & Cycling",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the Polymerase Chain Reaction (PCR):",
    "statements": [
      {
        "id": "msk_mmp_l4_5_mtf_1_a",
        "label": "A",
        "text": "It is an in vivo method used to rapidly produce large amounts of specific DNA segments.",
        "isTrue": false,
        "trapWord": "in vivo",
        "rationale": "PCR is an in vitro (not in vivo) DNA replication method; DNA cloning in a host cell is in vivo."
      },
      {
        "id": "msk_mmp_l4_5_mtf_1_b",
        "label": "B",
        "text": "Forward primers anneal to the DNA anti-sense strand, whereas reverse primers anneal to the DNA sense strand.",
        "isTrue": true,
        "rationale": "Forward primers bind the anti-sense strand and reverse primers bind the sense strand to flank and initiate extension of the target sequence."
      },
      {
        "id": "msk_mmp_l4_5_mtf_1_c",
        "label": "C",
        "text": "Taq DNA polymerase is a thermostable enzyme isolated from Thermus aquaticus with an optimum extension temperature of ~72°C.",
        "isTrue": true,
        "rationale": "Taq polymerase is derived from the thermophilic bacterium Thermus aquaticus and extends complementary DNA strands optimally at ~72°C."
      },
      {
        "id": "msk_mmp_l4_5_mtf_1_d",
        "label": "D",
        "text": "Divalent cations such as Mg²⁺ or Mn²⁺ in the PCR buffer act as cofactors for the enzymatic reaction.",
        "isTrue": true,
        "rationale": "Buffer solution maintains pH and ionic strength and supplies divalent cations (Mg²⁺ or Mn²⁺) required as cofactors for Taq polymerase activity."
      },
      {
        "id": "msk_mmp_l4_5_mtf_1_e",
        "label": "E",
        "text": "Starting from one template DNA molecule, 35 cycles of PCR produce 2 × 35 = 70 copies.",
        "isTrue": false,
        "trapWord": "2 × 35 = 70",
        "rationale": "PCR amplification is exponential (2ⁿ, where n = number of cycles), yielding 2³⁵ (tens of billions of copies), not a linear multiple of 35."
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Precautions, Controls & Gel Electrophoresis",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Concerning PCR quality control and agarose gel electrophoresis:",
    "statements": [
      {
        "id": "msk_mmp_l4_5_mtf_2_a",
        "label": "A",
        "text": "The appearance of a DNA band in the negative control lane indicates cross-contamination of the reaction mixture.",
        "isTrue": true,
        "rationale": "A negative control contains no DNA template; any visible band suggests cross-contamination with foreign DNA or prior PCR products."
      },
      {
        "id": "msk_mmp_l4_5_mtf_2_b",
        "label": "B",
        "text": "Residual detergents, EDTA, phenol, and proteins in a DNA extract can inhibit the PCR reaction.",
        "isTrue": true,
        "rationale": "Detergents, EDTA, phenol, and proteins act as PCR inhibitors that can cause amplification failure."
      },
      {
        "id": "msk_mmp_l4_5_mtf_2_c",
        "label": "C",
        "text": "Nucleic acids migrate toward the cathode (−ve) because of their positively charged phosphate backbone.",
        "isTrue": false,
        "trapWord": "cathode (−ve)",
        "rationale": "Nucleic acids carry a consistent negative charge from their phosphate backbone and migrate toward the anode (+ve), not the cathode (−ve). , \"positively charged\""
      },
      {
        "id": "msk_mmp_l4_5_mtf_2_d",
        "label": "D",
        "text": "Smaller PCR products (shorter base pairs) migrate faster through an agarose gel than larger fragments.",
        "isTrue": true,
        "rationale": "Shorter DNA fragments encounter less friction passing through agarose gel pores and therefore migrate faster toward the anode."
      },
      {
        "id": "msk_mmp_l4_5_mtf_2_e",
        "label": "E",
        "text": "Polyacrylamide gel is used for separating DNA fragments smaller than ~500 bp, whereas agarose gel separates fragments from ~200 to 50,000 bp.",
        "isTrue": true,
        "rationale": "Agarose gel has a wide separation range (~200–50,000 bp) with lower resolving power, whereas polyacrylamide gel provides high resolution for fragments <500 bp."
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Types of PCR & Medical Applications",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding specialised PCR variants and their clinical applications:",
    "statements": [
      {
        "id": "msk_mmp_l4_5_mtf_3_a",
        "label": "A",
        "text": "Reverse transcription PCR (RT-PCR) uses reverse transcriptase to synthesise complementary DNA (cDNA) from an RNA template prior to standard PCR.",
        "isTrue": true,
        "rationale": "DNA polymerase cannot directly recognise RNA as a template, so viral reverse transcriptase converts RNA into cDNA first."
      },
      {
        "id": "msk_mmp_l4_5_mtf_3_b",
        "label": "B",
        "text": "Multiplex PCR uses two sequential rounds of outer and inner primer pairs to increase sensitivity and specificity.",
        "isTrue": false,
        "trapWord": "two sequential rounds of outer and inner",
        "rationale": "Two sequential rounds using external (outer) then internal (inner) primer pairs define Nested PCR; Multiplex PCR amplifies multiple targets simultaneously in one reaction using more than one primer pair."
      },
      {
        "id": "msk_mmp_l4_5_mtf_3_c",
        "label": "C",
        "text": "Real-time PCR (qPCR) monitors fluorescence during the exponential phase and eliminates the need for post-PCR agarose gel electrophoresis.",
        "isTrue": true,
        "rationale": "Real-time PCR measures fluorescent signal (e.g., TaqMan probes or SYBR Green I) at each cycle during the exponential phase with no agarose gel required."
      },
      {
        "id": "msk_mmp_l4_5_mtf_3_d",
        "label": "D",
        "text": "Allele-specific PCR uses primers targeting both wild-type and mutant alleles to directly detect point mutations or SNPs.",
        "isTrue": true,
        "rationale": "Including both wild-type and mutant allele-specific primers enables direct genotyping of point mutations and SNPs."
      },
      {
        "id": "msk_mmp_l4_5_mtf_3_e",
        "label": "E",
        "text": "Forensic DNA fingerprinting amplifies coding exons containing Short Tandem Repeats (STRs).",
        "isTrue": false,
        "trapWord": "coding exons",
        "rationale": "Forensic DNA fingerprinting uses non-coding (not coding) DNA regions containing highly polymorphic head-to-tail Short Tandem Repeats (STRs)."
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Restriction Endonucleases, Vectors & DNA Cloning",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding DNA cloning and recombinant DNA technology:",
    "statements": [
      {
        "id": "msk_mmp_l4_5_mtf_4_a",
        "label": "A",
        "text": "Restriction endonucleases recognise palindromic DNA sequences and cleave them to generate either sticky ends or blunt ends.",
        "isTrue": true,
        "rationale": "Restriction enzymes act as molecular scissors at palindromic restriction sites (reading the same forward and backward), producing sticky ends (e.g., EcoRI, PstI) or blunt ends (e.g., BalI)."
      },
      {
        "id": "msk_mmp_l4_5_mtf_4_b",
        "label": "B",
        "text": "To create recombinant plasmid DNA, the foreign DNA insert and plasmid vector must be cut with two different, incompatible restriction enzymes.",
        "isTrue": false,
        "trapWord": "two different, incompatible",
        "rationale": "Both the foreign DNA and vector must be digested with the same restriction enzyme so their ends are compatible for ligation."
      },
      {
        "id": "msk_mmp_l4_5_mtf_4_c",
        "label": "C",
        "text": "DNA ligase (such as T4 ligase from bacteriophage) covalently joins the digested foreign DNA fragment and vector DNA.",
        "isTrue": true,
        "rationale": "DNA ligase (commonly bacteriophage T4 ligase) re-joins digested DNA fragments to form recombinant DNA (rDNA)."
      },
      {
        "id": "msk_mmp_l4_5_mtf_4_d",
        "label": "D",
        "text": "Transformation refers to the introduction of recombinant plasmid vectors into a suitable host cell such as Escherichia coli.",
        "isTrue": true,
        "rationale": "Transformation introduces recombinant plasmids into host cells such as E. coli (or S. cerevisiae) for propagation."
      },
      {
        "id": "msk_mmp_l4_5_mtf_4_e",
        "label": "E",
        "text": "Host bacteria containing the plasmid vector are commonly selected by culturing them on agar plates containing an antibiotic.",
        "isTrue": true,
        "rationale": "Plasmid vectors carry a selectable marker such as an antibiotic resistance gene so only transformed bacteria survive on antibiotic plates."
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – DNA Sequencing Techniques",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding DNA sequencing methods:",
    "statements": [
      {
        "id": "msk_mmp_l4_5_mtf_5_a",
        "label": "A",
        "text": "Sanger sequencing is a chain-termination method that incorporates dideoxynucleotides (ddNTPs) alongside normal dNTPs.",
        "isTrue": true,
        "rationale": "Sanger (dideoxy) sequencing mixes template DNA, primer, DNA polymerase, all four dNTPs, and chain-terminating ddNTPs."
      },
      {
        "id": "msk_mmp_l4_5_mtf_5_b",
        "label": "B",
        "text": "A dideoxynucleotide terminates DNA synthesis because it has a hydrogen atom (–H) instead of a hydroxyl group (–OH) at its 3′ carbon.",
        "isTrue": true,
        "rationale": "Without a 3′-OH group, a phosphodiester bond cannot form between the incorporated ddNTP and the next incoming dNTP, terminating chain elongation."
      },
      {
        "id": "msk_mmp_l4_5_mtf_5_c",
        "label": "C",
        "text": "Maxam-Gilbert sequencing is a chemical degradation method that cleaves ³²P-labelled DNA at specific nucleotide bases.",
        "isTrue": true,
        "rationale": "Maxam-Gilbert sequencing chemically modifies and cleaves ³²P-end-labelled DNA at G, C, A+G, or T+C in four separate tubes, followed by gel electrophoresis and autoradiography."
      },
      {
        "id": "msk_mmp_l4_5_mtf_5_d",
        "label": "D",
        "text": "Automated Sanger sequencing requires four separate reaction tubes and four separate gel lanes to read each base.",
        "isTrue": false,
        "trapWord": "four separate reaction tubes and four separate gel lanes",
        "rationale": "Automated Sanger sequencing runs in a single tube using four differently coloured fluorescent ddNTPs and separates all fragments in a single lane or capillary read by a laser."
      },
      {
        "id": "msk_mmp_l4_5_mtf_5_e",
        "label": "E",
        "text": "On an automated sequencing chromatogram, two overlapping fluorescent peaks (designated as \"N\") at one position indicate a heterozygous point mutation.",
        "isTrue": true,
        "rationale": "Two overlapping fluorescence peaks at the same locus (e.g., both T and C, printed as \"N\") demonstrate one wild-type allele and one mutant allele (heterozygosity)."
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Thermal Cycling: Denaturation",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A Year 2 MBBS student programs a thermocycler for a standard 30-cycle PCR assay to amplify a 1.2 kb target gene from human genomic DNA. The first step of each cycle heats the reaction tubes to 94–96°C for 15 seconds before cooling to ~60°C.",
    "question": "The MOST likely purpose of this 94–96°C step is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Annealing of oligonucleotide primers",
        "rationale": "Primer annealing occurs at a lower temperature (37–65°C, typically ~60°C for 1 min)."
      },
      {
        "letter": "B",
        "text": "Denaturation of template DNA",
        "rationale": "Heating to 94–96°C breaks hydrogen bonds between complementary base pairs, separating double-stranded template DNA into single strands (denaturation)."
      },
      {
        "letter": "C",
        "text": "Extension by Taq polymerase",
        "rationale": "Extension by Taq DNA polymerase occurs optimally at ~72°C for 1 min."
      },
      {
        "letter": "D",
        "text": "Preservation of amplicon yield",
        "rationale": "Post-PCR preservation (final hold) is performed at 4°C after the final extension step."
      }
    ],
    "clinicalPearl": "Each PCR cycle follows the thermal triad: Denaturation (94–96°C) → Annealing (~60°C) → Extension (~72°C), finishing with a 4°C hold."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Reaction Components: Buffer & Cofactors",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a molecular medicine practical at UiTM Sungai Buloh, a student prepares a 25 µL PCR cocktail containing sterile water, dNTPs, forward and reverse primers, Taq DNA polymerase, and genomic DNA template, but inadvertently omits the 10× PCR buffer containing MgCl₂. After 35 cycles, gel electrophoresis shows no amplified band despite intact template DNA.",
    "question": "The MOST likely function of magnesium ions (Mg²⁺) in this reaction is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Primer binding sequence template",
        "rationale": "The extracted DNA template provides the target sequence to which primers anneal."
      },
      {
        "letter": "B",
        "text": "Fluorescent DNA intercalating dye",
        "rationale": "Ethidium bromide, SYBR Green, and Fast Blast are fluorescent intercalating dyes used for post-electrophoresis visualisation, not Mg²⁺."
      },
      {
        "letter": "C",
        "text": "Cofactor for Taq polymerase",
        "rationale": "Divalent cations (Mg²⁺ or Mn²⁺) in the PCR buffer (final 1.5 mM MgCl₂) act as essential cofactors for Taq DNA polymerase while the buffer maintains optimal pH (8.3) and ionic strength."
      },
      {
        "letter": "D",
        "text": "Building block for new DNA",
        "rationale": "Deoxynucleotide triphosphates (dNTPs: dATP, dTTP, dGTP, dCTP) serve as the nucleotide building blocks for new DNA strands."
      }
    ],
    "clinicalPearl": "Without divalent cation cofactors (Mg²⁺/Mn²⁺) from the PCR buffer, Taq DNA polymerase is catalytically inactive."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Quality Control: Negative Control",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A hospital molecular laboratory runs a conventional PCR assay to confirm dengue infection in a febrile patient from Shah Alam. Agarose gel visualisation under UV light shows an expected target band in the positive control lane, the patient sample lane, and the negative control (no template) lane.",
    "question": "The MOST likely explanation for the band in the negative control lane is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Suboptimal extension temperature",
        "rationale": "Suboptimal extension temperature reduces yield or causes failed amplification rather than generating a target band without template."
      },
      {
        "letter": "B",
        "text": "Presence of PCR inhibitors",
        "rationale": "PCR inhibitors (e.g., EDTA, phenol, detergents) suppress amplification and cause false-negative results, not a band in a no-template control."
      },
      {
        "letter": "C",
        "text": "Degraded patient genomic DNA",
        "rationale": "Degraded patient DNA would cause failure in the patient lane, not false amplification in the no-template negative control."
      },
      {
        "letter": "D",
        "text": "Cross-contamination of reaction mixture",
        "rationale": "A negative control contains all reagents except DNA template and must show no band; any band present indicates cross-contamination of the reagents or workspace with foreign DNA or amplicons."
      }
    ],
    "clinicalPearl": "A band in the negative (no-template) control invalidates the PCR run due to cross-contamination."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – PCR Inhibitors & Precautions",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A laboratory technologist extracts genomic DNA from whole blood for hereditary disease screening, but incomplete washing leaves residual EDTA and phenol in the DNA eluate. When tested by PCR, the positive control amplifies normally, whereas the patient sample fails to produce any band across two repeat runs.",
    "question": "The MOST likely cause of this amplification failure is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of Taq polymerase",
        "rationale": "Residual EDTA (which chelates essential Mg²⁺ cofactors), phenol, detergents, and proteins are classic PCR inhibitors that block Taq DNA polymerase activity and cause false-negative amplification."
      },
      {
        "letter": "B",
        "text": "Carryover amplicon cross-contamination",
        "rationale": "Carryover contamination produces false-positive bands (including in negative controls), not complete absence of amplification."
      },
      {
        "letter": "C",
        "text": "Excessive PCR cycle duration",
        "rationale": "Excessively long cycle durations increase the risk of nonspecific extra bands rather than total amplification failure."
      },
      {
        "letter": "D",
        "text": "Incorrect agarose gel concentration",
        "rationale": "An incorrect agarose percentage would affect the resolution of all lanes, including the positive control, which amplified normally."
      }
    ],
    "clinicalPearl": "Keep DNA extracts free of PCR inhibitors—especially EDTA, detergents, phenol, and residual proteins—to avoid false-negative runs."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Gel Electrophoresis Migration Principle",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following multiplex PCR, a sample containing two amplified DNA products measuring 250 bp and 700 bp is mixed with loading dye and loaded into an agarose gel submerged in TBE buffer. Electric current is applied, and the gel is later stained with ethidium bromide and viewed on a UV transilluminator.",
    "question": "The MOST accurate description of how these two PCR products migrate is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "250 bp migrates faster toward cathode",
        "rationale": "Negatively charged DNA is repelled by the negative cathode (−ve) and moves toward the anode (+ve)."
      },
      {
        "letter": "B",
        "text": "250 bp migrates faster toward anode",
        "rationale": "DNA carries a uniform negative charge from its phosphate backbone and migrates toward the positive anode (+ve); smaller fragments (250 bp) move through gel pores faster than larger fragments (700 bp)."
      },
      {
        "letter": "C",
        "text": "700 bp migrates faster toward cathode",
        "rationale": "Larger fragments migrate slower and move toward the anode (+ve), not the cathode (−ve)."
      },
      {
        "letter": "D",
        "text": "700 bp migrates faster toward anode",
        "rationale": "Larger DNA fragments (700 bp) experience greater resistance in the gel matrix and migrate slower, staying closer to the wells."
      }
    ],
    "clinicalPearl": "DNA runs \"to the red\" (positively charged anode), with shorter base-pair fragments travelling farthest and fastest."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Gel Matrix Selection: Polyacrylamide vs. Agarose",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A clinical genetics researcher needs to separate two closely sized PCR fragments measuring 180 bp and 195 bp for mutation screening. Routine 1.5% agarose gel electrophoresis cannot clearly resolve the two bands because of its relatively low resolving power for very small fragments (<500 bp).",
    "question": "The BEST gel medium to separate these DNA fragments is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "TAE buffer alone",
        "rationale": "TAE (Tris, acetic acid, EDTA) is an electrophoresis running buffer that conducts current and maintains pH, not a separation gel matrix."
      },
      {
        "letter": "B",
        "text": "Agarose gel",
        "rationale": "Agarose gels separate a wide size range (~200–50,000 bp) but have relatively low resolving power for small fragments <500 bp."
      },
      {
        "letter": "C",
        "text": "Polyacrylamide gel",
        "rationale": "Polyacrylamide gel has smaller pore sizes and higher resolving power, making it the preferred matrix for separating DNA fragments smaller than ~500 bp."
      },
      {
        "letter": "D",
        "text": "Nitrocellulose membrane",
        "rationale": "Nitrocellulose/nylon membranes are used for blotting transfer (e.g., Southern blot), not electrophoretic size separation."
      }
    ],
    "clinicalPearl": "Use agarose gel for wide-range separation (200–50,000 bp) and polyacrylamide gel for high-resolution separation of small fragments (<500 bp)."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Reverse Transcription PCR",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old woman presents with acute fever and respiratory symptoms suspected to be caused by an RNA virus. Because conventional Taq DNA polymerase cannot use RNA directly as a template for DNA amplification, the microbiology laboratory first incubates the extracted viral RNA with reverse transcriptase, primers, and dNTPs to generate complementary DNA (cDNA) before cycling.",
    "question": "The BEST term for this PCR method is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Allele-specific PCR",
        "rationale": "Allele-specific PCR detects single-base point mutations or SNPs in DNA using wild-type and mutant primers."
      },
      {
        "letter": "B",
        "text": "Multiplex PCR",
        "rationale": "Multiplex PCR amplifies multiple DNA target sequences simultaneously in one tube using several primer pairs."
      },
      {
        "letter": "C",
        "text": "Single cell PCR",
        "rationale": "Single cell PCR amplifies total DNA from a single isolated cell to study cell-specific disease mechanisms."
      },
      {
        "letter": "D",
        "text": "Reverse transcription PCR",
        "rationale": "Reverse transcription PCR (RT-PCR) converts RNA into cDNA using the viral enzyme reverse transcriptase (forming an RNA-DNA hybrid, degrading RNA, then performing standard PCR)."
      }
    ],
    "clinicalPearl": "Whenever the starting nucleic acid is RNA, Reverse Transcription PCR (RT-PCR) is required to synthesise cDNA first."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Nested PCR",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A diagnostic laboratory is attempting to detect trace amounts of an infectious pathogen's DNA in a cerebrospinal fluid sample, where conventional single-round PCR produces weak yield and multiple nonspecific background bands. To markedly improve both sensitivity and specificity, the lab performs a first PCR round using an external (outer) primer pair, then transfers the first amplicon into a second PCR round using an internal (inner) primer pair targeting a sequence within the first product.",
    "question": "The MOST likely PCR variant being used is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Nested PCR",
        "rationale": "Nested PCR uses two sets of primer pairs across two sequential rounds (first outer primers, then inner primers amplifying within the first amplicon) to maximise sensitivity and specificity."
      },
      {
        "letter": "B",
        "text": "Real-time PCR",
        "rationale": "Real-time PCR (qPCR) quantifies DNA accumulation cycle-by-cycle using fluorescent dyes or probes."
      },
      {
        "letter": "C",
        "text": "Allele-specific PCR",
        "rationale": "Allele-specific PCR differentiates wild-type and mutant alleles at a specific SNP/point mutation site."
      },
      {
        "letter": "D",
        "text": "Multiplex PCR",
        "rationale": "Multiplex PCR uses multiple primer pairs simultaneously in a single reaction tube to amplify several different targets at once, not two sequential outer-then-inner rounds."
      }
    ],
    "clinicalPearl": "Nested PCR = two sequential rounds (outer primers → inner primers) to boost both sensitivity and specificity."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Real-Time Quantitative PCR / qPCR",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An infectious disease specialist monitors treatment response in a patient living with Human Immunodeficiency Virus (HIV) by requesting quantitative measurement of circulating HIV gene copies. The molecular laboratory uses target-specific TaqMan fluorogenic probes to monitor fluorescent signal accumulation cycle-by-cycle during the exponential phase, requiring no post-PCR agarose gel electrophoresis.",
    "question": "The BEST term for this PCR method is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Allele-specific PCR",
        "rationale": "Allele-specific PCR qualitatively genotypes point mutations or SNPs using wild-type and mutant primers."
      },
      {
        "letter": "B",
        "text": "Real-time quantitative PCR",
        "rationale": "Real-time PCR (qPCR) amplifies and simultaneously quantifies target DNA in real time during the exponential phase using fluorescent reporters (TaqMan fluorogenic probes or SYBR Green I dye), eliminating the need for agarose gels."
      },
      {
        "letter": "C",
        "text": "Conventional endpoint PCR",
        "rationale": "Conventional endpoint PCR only provides qualitative/semi-quantitative detection at the end of cycling and requires agarose gel electrophoresis."
      },
      {
        "letter": "D",
        "text": "Nested PCR",
        "rationale": "Nested PCR performs two sequential rounds of amplification to increase sensitivity and specificity, not real-time fluorescence quantification."
      }
    ],
    "clinicalPearl": "Real-time PCR (qPCR) measures fluorescence during the exponential phase (via TaqMan probes or SYBR Green I) for precise quantification with no agarose gel required."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L4 – Allele-Specific PCR for SNP Genotyping",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A clinical genetics unit screens a family with an autosomal recessive point mutation by running a single PCR assay containing both wild-type allele-specific primers and mutant allele-specific primers alongside outer primers. Gel banding patterns clearly distinguish homozygous wild-type, heterozygous carrier, and homozygous mutant individuals directly from genomic DNA.",
    "question": "The MOST likely PCR method employed is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Single cell PCR",
        "rationale": "Single cell PCR amplifies total DNA from a single isolated cell rather than specifically genotyping wild-type versus mutant alleles."
      },
      {
        "letter": "B",
        "text": "Reverse transcription PCR",
        "rationale": "Reverse transcription PCR converts RNA into cDNA using reverse transcriptase prior to amplification."
      },
      {
        "letter": "C",
        "text": "Allele-specific PCR",
        "rationale": "Allele-specific PCR uses primers that selectively recognise either the wild-type (normal) or mutant allele, enabling direct detection of point mutations and effective SNP genotyping."
      },
      {
        "letter": "D",
        "text": "Multiplex PCR",
        "rationale": "Multiplex PCR amplifies multiple distinct target loci simultaneously in one tube rather than specifically discriminating alleles of one point mutation via wild-type/mutant inner primers."
      }
    ],
    "clinicalPearl": "Allele-specific PCR uses wild-type and mutant primers to directly detect point mutations and genotype SNPs in one step."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Restriction Endonucleases & Sticky Ends",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A biomedical researcher prepares a recombinant plasmid by digesting both a target human gene fragment and plasmid vector pBR322 with the restriction endonuclease EcoRI. EcoRI recognises the palindromic sequence 5′-GAATTC-3′ and makes staggered cuts between G and A on opposite strands, leaving short overhanging single-stranded termini that base-pair easily before T4 DNA ligase seals the nicks.",
    "question": "The MOST accurate term for these overhanging termini is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Poly-A tails",
        "rationale": "Poly-A tails are stretches of adenine nucleotides at the 3′ end of mature eukaryotic mRNA (targeted by oligo-dT during cDNA synthesis), not restriction enzyme cuts."
      },
      {
        "letter": "B",
        "text": "Promoter sites",
        "rationale": "Promoter sites are regulatory DNA sequences that initiate transcription, not restriction cleavage termini."
      },
      {
        "letter": "C",
        "text": "Blunt ends",
        "rationale": "Blunt ends are flush, non-overhanging cuts produced by straight-cutting restriction enzymes such as BalI (TGG|CCA), not staggered cuts by EcoRI."
      },
      {
        "letter": "D",
        "text": "Sticky ends",
        "rationale": "Staggered cleavage of a palindromic recognition site by restriction enzymes such as EcoRI or PstI produces complementary single-stranded overhangs known as sticky ends."
      }
    ],
    "clinicalPearl": "Restriction endonucleases cut palindromic sites to yield either staggered sticky ends (EcoRI, PstI) or flush blunt ends (BalI)."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Cloning RNA / cDNA Synthesis",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A molecular biologist wishes to clone the expressed coding sequence of a human hormone from mature single-stranded mRNA extracted from endocrine cells. The mRNA is incubated with oligo-dT primer, reverse transcriptase, and dNTPs to synthesise the first strand, treated with alkali to hydrolyse the mRNA, converted into a second strand by DNA polymerase, digested with S1 nuclease, and fitted with synthetic EcoRI linkers prior to vector ligation.",
    "question": "The MOST likely nucleic acid molecule generated for cloning is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Double-stranded cDNA",
        "rationale": "Cloning RNA requires converting single-stranded mature mRNA in vitro into double-stranded complementary DNA (cDNA) using oligo-dT, reverse transcriptase, alkali hydrolysis, DNA polymerase, S1 nuclease, and EcoRI linkers."
      },
      {
        "letter": "B",
        "text": "Chromosomal DNA ladder",
        "rationale": "A DNA ladder is a standard size-reference marker used in gel electrophoresis."
      },
      {
        "letter": "C",
        "text": "Genomic DNA library",
        "rationale": "A genomic DNA library is constructed directly from total cellular genomic DNA cut by restriction enzymes, not from mature mRNA via reverse transcriptase."
      },
      {
        "letter": "D",
        "text": "Dideoxynucleotide chain",
        "rationale": "Dideoxynucleotide chains are terminated DNA strands produced during Sanger sequencing, not molecules cloned from mRNA."
      }
    ],
    "clinicalPearl": "To clone RNA, mature mRNA must first be converted in vitro into double-stranded cDNA using reverse transcriptase and DNA polymerase."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Sanger Sequencing Chain-Termination Mechanism",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During Sanger dideoxy DNA sequencing, a reaction tube contains single-stranded DNA template, primer, DNA polymerase, all four normal dNTPs, and limiting amounts of ddGTP. Whenever DNA polymerase randomly incorporates ddGTP instead of dGTP into the newly synthesised strand, further chain elongation stops immediately at that nucleotide position.",
    "question": "The MOST likely structural feature of ddGTP responsible for chain termination is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Absence of 5′-phosphate group",
        "rationale": "ddNTPs retain their 5′-triphosphate group, which allows them to be incorporated onto the growing 3′ end of the strand."
      },
      {
        "letter": "B",
        "text": "Absence of 3′-hydroxyl group",
        "rationale": "Dideoxynucleotides carry a hydrogen atom (–H) instead of a hydroxyl group (–OH) at the 3′ carbon; without a 3′-OH, no phosphodiester bond can form with the next incoming dNTP, terminating DNA synthesis."
      },
      {
        "letter": "C",
        "text": "Presence of 2′-hydroxyl group",
        "rationale": "RNA ribonucleotides have a 2′-OH group, whereas both dNTPs and ddNTPs lack a 2′-OH group (carrying –H at the 2′ carbon)."
      },
      {
        "letter": "D",
        "text": "Methylation of guanine base",
        "rationale": "Base methylation is not the mechanism of chain termination in Sanger sequencing."
      }
    ],
    "clinicalPearl": "ddNTPs terminate Sanger sequencing because a 3′-H replaces the 3′-OH, blocking phosphodiester bond formation with the next nucleotide."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Automated Sanger Sequencing Chromatogram",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old patient undergoes targeted automated Sanger sequencing for a suspected monogenic disorder. Inspection of the laser-read fluorescence chromatogram at nucleotide position 110 reveals two overlapping coloured peaks of equal height representing both T and C, while the printed sequence flags that position as \"N\" compared with the wild-type T allele.",
    "question": "The MOST likely genotype of the patient at this locus is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Homozygous point mutation",
        "rationale": "A homozygous point mutation displays a single clean peak representing only the mutant base (e.g., C alone) with no wild-type peak."
      },
      {
        "letter": "B",
        "text": "Complete gene deletion",
        "rationale": "A complete gene deletion would fail to amplify the deleted locus rather than producing two overlapping base peaks."
      },
      {
        "letter": "C",
        "text": "Heterozygous point mutation",
        "rationale": "Two overlapping fluorescence peaks (T and C, denoted as \"N\") at the same nucleotide position indicate the presence of one wild-type allele and one mutant allele, confirming a heterozygous point mutation."
      },
      {
        "letter": "D",
        "text": "Homozygous wild-type allele",
        "rationale": "A homozygous wild-type locus displays a single clean peak corresponding only to the normal base (T)."
      }
    ],
    "clinicalPearl": "Two overlapping peaks (\"N\") at one base position on an automated Sanger chromatogram signify a heterozygous point mutation."
  },
  {
    "id": "msk_mmp_l4_5_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "L5 – Recombinant Protein Production & Selection",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "To manufacture recombinant human insulin commercially, separate plasmid vectors carrying the genes encoding insulin Chain A and Chain B (each fused to β-galactosidase) are transformed into Escherichia coli host cells. After transformation, the mixture contains untransformed bacteria, bacteria with self-ligated vectors, and bacteria carrying the recombinant plasmids.",
    "question": "The MOST likely method used first to eliminate untransformed bacteria that lack any plasmid is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Staining with SYBR Green dye",
        "rationale": "SYBR Green dye is used for DNA visualisation in agarose gels or real-time PCR, not for selecting transformed E. coli colonies."
      },
      {
        "letter": "B",
        "text": "Autoradiography with X-ray film",
        "rationale": "X-ray autoradiography is used to visualise radiolabelled bands in manual sequencing (e.g., Maxam-Gilbert ³²P or manual Sanger gels), not to select live bacterial transformants."
      },
      {
        "letter": "C",
        "text": "Cleavage with chemical reagents",
        "rationale": "Base-specific chemical cleavage is the principle of Maxam-Gilbert sequencing, not bacterial selection."
      },
      {
        "letter": "D",
        "text": "Culture on antibiotic agar plate",
        "rationale": "Plasmid vectors carry a selectable marker (typically an antibiotic resistance gene); plating transformed E. coli on agar containing the corresponding antibiotic kills bacteria without a plasmid while allowing plasmid-bearing colonies to grow."
      }
    ],
    "clinicalPearl": "Antibiotic resistance genes on plasmid vectors enable straightforward selection of transformed bacterial colonies on antibiotic agar plates."
  },
  {
    "id": "msk_mmp_l4_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "(L4 – PCR Reaction Components & Thermal Cycling)",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List THREE (3) essential chemical components of a PCR reaction mixture and state ONE (1) specific function for each. (3 M)\n(b) Describe the THREE (3) essential steps of a single PCR thermal cycle, stating the approximate temperature and key molecular event for each step. (3 M)",
    "totalMarks": 4,
    "modelAnswer": "(a) Three PCR components and functions (1 M each: 0.5 M component + 0.5 M function; any 3 of 5; max 3 M):\nDNA template (0.5 M): Extracted DNA containing the specific target sequence to be amplified (0.5 M).\nPrimers (forward and reverse oligonucleotides) (0.5 M): Define/flank the target sequence, anneal to single-stranded DNA (forward to anti-sense, reverse to sense), and provide an initiation site for extension (0.5 M).\nThermostable DNA polymerase / Taq polymerase (0.5 M): Enzyme from Thermus aquaticus that catalyses extension of the new complementary DNA strand (0.5 M).\nDeoxynucleotide triphosphates / dNTPs (dATP, dTTP, dGTP, dCTP) (0.5 M): Building blocks for synthesising the new DNA strands (0.5 M).\nBuffer solution containing divalent cations (Mg²⁺ or Mn²⁺) (0.5 M): Maintains optimal pH and ionic strength while divalent cations act as cofactors for Taq polymerase (0.5 M).\n(b) Three steps of a PCR cycle (1 M each: 0.5 M step + temperature + 0.5 M event; max 3 M):\nStep 1 – Denaturation (94–96°C for ~15 sec) (0.5 M): High heat breaks hydrogen bonds and separates double-stranded template DNA into single strands (0.5 M).\nStep 2 – Primer annealing (~60°C; range 37–65°C for ~1 min) (0.5 M): Lower temperature allows forward and reverse primers to bind complementary sequences on single-stranded DNA (0.5 M).\nStep 3 – Extension (~72°C for ~1 min) (0.5 M): Optimum temperature for Taq DNA polymerase to synthesise/extend complementary DNA strands (0.5 M).",
    "rubric": [
      {
        "id": "msk_mmp_l4_5_seq_1_r1",
        "label": "DNA template : Extracted DNA containing the specific target sequence to be amplified",
        "marks": 0.5,
        "keywords": [
          "template",
          "extracted",
          "containing",
          "specific",
          "target",
          "sequence"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r2",
        "label": "Primers (forward and reverse oligonucleotides) : Define/flank the target sequence, anneal to single-stranded DNA (forward to anti-sense, rev",
        "marks": 0.5,
        "keywords": [
          "primers",
          "define",
          "flank",
          "target",
          "sequence",
          "anneal"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r3",
        "label": "Thermostable DNA polymerase / Taq polymerase : Enzyme from Thermus aquaticus that catalyses extension of the new complementary DNA strand",
        "marks": 0.5,
        "keywords": [
          "thermostable",
          "polymerase",
          "enzyme",
          "thermus",
          "aquaticus",
          "catalyses"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r4",
        "label": "Deoxynucleotide triphosphates / dNTPs (dATP, dTTP, dGTP, dCTP) : Building blocks for synthesising the new DNA strands",
        "marks": 0.5,
        "keywords": [
          "deoxynucleotide",
          "triphosphates",
          "dntps",
          "building",
          "blocks",
          "synthesising"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r5",
        "label": "Buffer solution containing divalent cations (Mg²⁺ or Mn²⁺) : Maintains optimal pH and ionic strength while divalent cations act as cofactors",
        "marks": 0.5,
        "keywords": [
          "buffer",
          "solution",
          "containing",
          "divalent",
          "cations",
          "maintains"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r6",
        "label": "Step 1 – Denaturation (94–96°C for ~15 sec) : High heat breaks hydrogen bonds and separates double-stranded template DNA into single strands",
        "marks": 0.5,
        "keywords": [
          "step",
          "denaturation",
          "high",
          "heat",
          "breaks",
          "hydrogen"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r7",
        "label": "Step 2 – Primer annealing (~60°C; range 37–65°C for ~1 min) : Lower temperature allows forward and reverse primers to bind complementary seq",
        "marks": 0.5,
        "keywords": [
          "step",
          "primer",
          "annealing",
          "lower",
          "temperature",
          "allows"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_1_r8",
        "label": "Step 3 – Extension (~72°C for ~1 min) : Optimum temperature for Taq DNA polymerase to synthesise/extend complementary DNA strands",
        "marks": 0.5,
        "keywords": [
          "step",
          "extension",
          "optimum",
          "temperature",
          "polymerase",
          "synthesise"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "(L4 – PCR Quality Control, Inhibitors & Gel Electrophoresis)",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A molecular diagnostics laboratory performs conventional PCR for dengue virus detection. Upon viewing the agarose gel under UV light, the technologist observes an unexpected DNA band in the negative control lane, while a separate patient sample fails to amplify despite a valid positive control.\n(a) State the purpose of a positive control and a negative control in PCR, and explain what a band in the negative control indicates. (2 M)\n(b) List TWO (2) precautionary measures to prevent PCR contamination and TWO (2) substances that act as PCR inhibitors. (2 M)\n(c) Explain the principle of agarose gel electrophoresis in separating and visualising PCR products. (2 M)",
    "totalMarks": 5,
    "modelAnswer": "(a) Controls & interpretation (max 2 M):\nPositive control (0.5 M): Contains known target nucleic acid; presence of the expected band verifies that the PCR reaction/reagents worked properly and confirms the diagnostic target size.\nNegative control (0.5 M): Contains all PCR reagents with NO DNA template; should show no band.\nInterpretation of band in negative control (1 M): Indicates cross-contamination of the reaction mixture with foreign DNA or carryover PCR products (invalidating the run).\n(b) Precautions & inhibitors (max 2 M):\nTwo anti-contamination precautions (0.5 M each; any 2; max 1 M): Separate physical areas for DNA extraction and PCR; wear gloves and use sterile pipette tips; clean benches and pipettes; include positive and negative controls.\nTwo PCR inhibitors (0.5 M each; any 2; max 1 M): Detergents, EDTA, phenol, proteins.\n(c) Principle of agarose gel electrophoresis & visualisation (0.5 M per point; max 2 M):\nNucleic acids carry a consistent negative charge imparted by their phosphate backbone (0.5 M).\nUnder an electric field (in TAE or TBE buffer), DNA fragments migrate toward the positive anode (+ve) (0.5 M).\nFragments separate by size: smaller PCR products (shorter bp) migrate faster through gel pores than larger products (longer bp), estimated against a DNA ladder (0.5 M).\nVisualisation: Gel is stained with a DNA-intercalating dye (ethidium bromide, SYBR Green, or Fast Blast) and viewed under UV light (transilluminator) where intercalated dye fluoresces (0.5 M).",
    "rubric": [
      {
        "id": "msk_mmp_l4_5_seq_2_r1",
        "label": "Positive control : Contains known target nucleic acid; presence of the expected band verifies that the PCR reaction/reagents worked properly",
        "marks": 0.5,
        "keywords": [
          "positive",
          "control",
          "contains",
          "known",
          "target",
          "nucleic"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r2",
        "label": "Negative control : Contains all PCR reagents with NO DNA template; should show no band.",
        "marks": 0.5,
        "keywords": [
          "negative",
          "control",
          "contains",
          "reagents",
          "template",
          "should"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r3",
        "label": "Interpretation of band in negative control : Indicates cross-contamination of the reaction mixture with foreign DNA or carryover PCR product",
        "marks": 1,
        "keywords": [
          "interpretation",
          "band",
          "negative",
          "control",
          "indicates",
          "cross-contamination"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r4",
        "label": "Two anti-contamination precautions : Separate physical areas for DNA extraction and PCR; wear gloves and use sterile pipette tips; clean ben",
        "marks": 0.5,
        "keywords": [
          "anti-contamination",
          "precautions",
          "separate",
          "physical",
          "areas",
          "extraction"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r5",
        "label": "Two PCR inhibitors : Detergents, EDTA, phenol, proteins.",
        "marks": 0.5,
        "keywords": [
          "inhibitors",
          "detergents",
          "edta",
          "phenol",
          "proteins"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r6",
        "label": "Nucleic acids carry a consistent negative charge imparted by their phosphate backbone",
        "marks": 0.5,
        "keywords": [
          "nucleic",
          "acids",
          "carry",
          "consistent",
          "negative",
          "charge"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r7",
        "label": "Under an electric field (in TAE or TBE buffer), DNA fragments migrate toward the positive anode (+ve)",
        "marks": 0.5,
        "keywords": [
          "under",
          "electric",
          "field",
          "fragments",
          "migrate",
          "toward"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r8",
        "label": "Fragments separate by size: smaller PCR products (shorter bp) migrate faster through gel pores than larger products (longer bp), estimated a",
        "marks": 0.5,
        "keywords": [
          "fragments",
          "separate",
          "size",
          "smaller",
          "products",
          "migrate"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_2_r9",
        "label": "Visualisation: Gel is stained with a DNA-intercalating dye (ethidium bromide, SYBR Green, or Fast Blast) and viewed under UV light (transill",
        "marks": 0.5,
        "keywords": [
          "visualisation",
          "stained",
          "dna-intercalating",
          "viewed",
          "under",
          "light"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "(L4 – Specialised PCR Variants & Medical Applications)",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate between Multiplex PCR and Nested PCR based on primer usage and main purpose. (2 M)\n(b) Explain the principle of Real-time PCR (qPCR), naming ONE (1) fluorescent detection method and ONE (1) advantage over conventional PCR. (2 M)\n(c) List FOUR (4) medical applications of PCR, giving ONE (1) specific example for each. (2 M)",
    "totalMarks": 6.5,
    "modelAnswer": "(a) Multiplex PCR vs. Nested PCR (1 M per contrasting point; 0.5 M each side; max 2 M):\nPrimer usage / setup (1 M): Multiplex PCR uses more than one pair of primers simultaneously in a single PCR reaction (0.5 M) vs. Nested PCR uses two sets of primer pairs in two sequential rounds (external/outer primers in round 1, internal/inner primers within the first amplicon in round 2) (0.5 M).\nMain purpose (1 M): Multiplex PCR amplifies many different target sequences at once in one tube (0.5 M) vs. Nested PCR improves sensitivity and specificity of detecting a single target sequence (0.5 M).\n(b) Real-time PCR (qPCR) (max 2 M):\nPrinciple (1 M): Amplifies and simultaneously quantifies target DNA by monitoring fluorescent signal accumulation cycle-by-cycle during the exponential phase (0.5 M + 0.5 M).\nOne fluorescent detection system (0.5 M; any 1): TaqMan fluorogenic probes (target-specific) OR SYBR Green I dye (binds double-stranded DNA).\nOne advantage over conventional PCR (0.5 M; any 1): No agarose gel electrophoresis required; fast, precise quantification and objective real-time data analysis (rather than endpoint detection).\n(c) Four medical applications with examples (0.5 M per application + example; any 4; max 2 M):\nDiagnosis/quantitation of infectious diseases (0.5 M): e.g., Plasmodium falciparum DNA detection/quantitation, HIV viral load (gene copy) measurement, or dengue detection.\nDetection of hereditary diseases (0.5 M): e.g., prenatal diagnosis from chorionic villus samples or amniotic fluid for sickle cell anaemia or β-thalassaemia.\nDNA fingerprinting / forensic profiling (0.5 M): e.g., amplifying polymorphic non-coding Short Tandem Repeats (STRs) for human identification.\nPaternity testing / ancestry DNA testing (0.5 M): e.g., verifying birth parents or family relationships.\nCloning of genes (0.5 M): e.g., amplifying target inserts for therapeutic stem cell cloning or commercial production of antibodies/hormones.",
    "rubric": [
      {
        "id": "msk_mmp_l4_5_seq_3_r1",
        "label": "Primer usage / setup : Multiplex PCR uses more than one pair of primers simultaneously in a single PCR reaction vs. Nested PCR uses two sets",
        "marks": 1,
        "keywords": [
          "primer",
          "usage",
          "setup",
          "multiplex",
          "uses",
          "more"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r2",
        "label": "Main purpose : Multiplex PCR amplifies many different target sequences at once in one tube vs. Nested PCR improves sensitivity and specifici",
        "marks": 1,
        "keywords": [
          "main",
          "purpose",
          "multiplex",
          "amplifies",
          "many",
          "different"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r3",
        "label": "Principle : Amplifies and simultaneously quantifies target DNA by monitoring fluorescent signal accumulation cycle-by-cycle during the expon",
        "marks": 1,
        "keywords": [
          "principle",
          "amplifies",
          "simultaneously",
          "quantifies",
          "target",
          "monitoring"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r4",
        "label": "One fluorescent detection system : TaqMan fluorogenic probes (target-specific) OR SYBR Green I dye (binds double-stranded DNA).",
        "marks": 0.5,
        "keywords": [
          "fluorescent",
          "detection",
          "system",
          "taqman",
          "fluorogenic",
          "probes"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r5",
        "label": "One advantage over conventional PCR : No agarose gel electrophoresis required; fast, precise quantification and objective real-time data ana",
        "marks": 0.5,
        "keywords": [
          "advantage",
          "conventional",
          "agarose",
          "electrophoresis",
          "required",
          "fast"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r6",
        "label": "Diagnosis/quantitation of infectious diseases : e.g., Plasmodium falciparum DNA detection/quantitation, HIV viral load (gene copy) measureme",
        "marks": 0.5,
        "keywords": [
          "diagnosis",
          "quantitation",
          "infectious",
          "diseases",
          "plasmodium",
          "falciparum"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r7",
        "label": "Detection of hereditary diseases : e.g., prenatal diagnosis from chorionic villus samples or amniotic fluid for sickle cell anaemia or β-tha",
        "marks": 0.5,
        "keywords": [
          "detection",
          "hereditary",
          "diseases",
          "prenatal",
          "diagnosis",
          "chorionic"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r8",
        "label": "DNA fingerprinting / forensic profiling : e.g., amplifying polymorphic non-coding Short Tandem Repeats (STRs) for human identification.",
        "marks": 0.5,
        "keywords": [
          "fingerprinting",
          "forensic",
          "profiling",
          "amplifying",
          "polymorphic",
          "non-coding"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r9",
        "label": "Paternity testing / ancestry DNA testing : e.g., verifying birth parents or family relationships.",
        "marks": 0.5,
        "keywords": [
          "paternity",
          "testing",
          "ancestry",
          "verifying",
          "birth",
          "parents"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_3_r10",
        "label": "Cloning of genes : e.g., amplifying target inserts for therapeutic stem cell cloning or commercial production of antibodies/hormones.",
        "marks": 0.5,
        "keywords": [
          "cloning",
          "genes",
          "amplifying",
          "target",
          "inserts",
          "therapeutic"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "(L5 – Restriction Endonucleases & Plasmid DNA Cloning)",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Define a restriction endonuclease, explain what is meant by a palindromic sequence, and name the TWO (2) types of DNA ends produced after digestion. (2 M)\n(b) Outline FOUR (4) sequential steps involved in cloning a foreign gene of interest using a plasmid vector (e.g., pBR322) in Escherichia coli, including how transformed cells are selected. (4 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) Restriction endonuclease (max 2 M):\nDefinition (0.5 M): Enzymatic \"molecular scissors\" that cut DNA at specific recognised base-pair sequences (restriction sites).\nPalindromic sequence (0.5 M): Nucleotide pair sequence that reads the same forward and backward from a central axis of symmetry (e.g., EcoRI site GAATTC).\nTwo types of DNA ends (0.5 M each; max 1 M): Sticky ends (e.g., EcoRI, PstI) and blunt ends (e.g., BalI).\n(b) Four sequential steps in plasmid DNA cloning (1 M per step; max 4 M):\nStep 1 – Restriction digestion (1 M): Cut both the foreign DNA (gene of interest) and the circular plasmid vector (e.g., pBR322) with the SAME restriction endonuclease to generate compatible ends.\nStep 2 – Ligation (1 M): Mix the digested vector and foreign DNA and join them using DNA ligase (e.g., T4 ligase) to form a recombinant DNA (rDNA) plasmid.\nStep 3 – Transformation (1 M): Introduce the recombinant plasmid into a suitable host bacterium, usually E. coli (or S. cerevisiae), where the vector replicates and propagates the insert.\nStep 4 – Selection and harvesting (1 M): Culture transformed bacteria on agar plates containing an appropriate antibiotic (exploiting the vector's antibiotic resistance marker gene) so untransformed bacteria die and plasmid-bearing colonies are selected, multiplied, and harvested.",
    "rubric": [
      {
        "id": "msk_mmp_l4_5_seq_4_r1",
        "label": "Definition : Enzymatic \"molecular scissors\" that cut DNA at specific recognised base-pair sequences (restriction sites).",
        "marks": 0.5,
        "keywords": [
          "definition",
          "enzymatic",
          "molecular",
          "scissors",
          "specific",
          "recognised"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r2",
        "label": "Palindromic sequence : Nucleotide pair sequence that reads the same forward and backward from a central axis of symmetry (e.g., EcoRI site G",
        "marks": 0.5,
        "keywords": [
          "palindromic",
          "sequence",
          "nucleotide",
          "pair",
          "reads",
          "same"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r3",
        "label": "Two types of DNA ends : Sticky ends (e.g., EcoRI, PstI) and blunt ends (e.g., BalI).",
        "marks": 0.5,
        "keywords": [
          "types",
          "ends",
          "sticky",
          "blunt"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r4",
        "label": "Step 1 – Restriction digestion : Cut both the foreign DNA (gene of interest) and the circular plasmid vector (e.g., pBR322) with the SAME re",
        "marks": 1,
        "keywords": [
          "step",
          "restriction",
          "digestion",
          "foreign",
          "circular",
          "plasmid"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r5",
        "label": "Step 2 – Ligation : Mix the digested vector and foreign DNA and join them using DNA ligase (e.g., T4 ligase) to form a recombinant DNA (rDNA",
        "marks": 1,
        "keywords": [
          "step",
          "ligation",
          "digested",
          "vector",
          "foreign",
          "join"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r6",
        "label": "Step 3 – Transformation : Introduce the recombinant plasmid into a suitable host bacterium, usually E. coli (or S. cerevisiae), where the ve",
        "marks": 1,
        "keywords": [
          "step",
          "transformation",
          "introduce",
          "recombinant",
          "plasmid",
          "suitable"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_4_r7",
        "label": "Step 4 – Selection and harvesting : Culture transformed bacteria on agar plates containing an appropriate antibiotic (exploiting the vector'",
        "marks": 1,
        "keywords": [
          "step",
          "selection",
          "harvesting",
          "culture",
          "transformed",
          "bacteria"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l4_5_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-pcr-applications-cloning-sequencing",
    "lectureTitle": "L4–L5: PCR Applications, Cloning & Sequencing",
    "title": "(L5 – Sanger Sequencing & Clinical Applications)",
    "sourceTag": "UiTM MSK · MMP L4–L5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A clinical molecular laboratory uses Sanger sequencing to confirm a suspected point mutation in a patient with cystic fibrosis.\n(a) Explain the biochemical mechanism by which dideoxynucleotides (ddNTPs) terminate DNA synthesis in Sanger sequencing. (2 M)\n(b) State TWO (2) differences between manual Sanger sequencing and automated Sanger sequencing. (2 M)\n(c) List FOUR (4) applications of DNA cloning and sequencing in molecular medicine. (2 M)",
    "totalMarks": 7.5,
    "modelAnswer": "(a) Mechanism of chain termination by ddNTPs (max 2 M):\nDideoxynucleotides (ddNTPs) have a hydrogen atom (–H) instead of a hydroxyl group (–OH) at the 3′ carbon (1 M).\nWhen randomly incorporated by DNA polymerase in place of a normal dNTP, a phosphodiester bond cannot form between the ddNTP and the next incoming nucleotide, immediately terminating DNA chain elongation (1 M).\n(b) Manual vs. Automated Sanger sequencing (1 M per valid contrasting pair; 0.5 M each side; any 2; max 2 M):\nNumber of reaction tubes (1 M): Manual sequencing splits the reaction into four separate tubes (G, A, T, C, each with one ddNTP) (0.5 M) vs. Automated sequencing performs the reaction in a single tube containing all four ddNTPs (0.5 M).\nLabelling and electrophoresis lanes (1 M): Manual runs fragments in four separate polyacrylamide gel lanes visualised by X-ray exposure (0.5 M) vs. Automated labels each ddNTP with a different-coloured fluorescent dye and separates all fragments in a single lane or capillary (0.5 M).\nSequence readout (1 M): Manual sequence is read visually from band ladders across four lanes (0.5 M) vs. Automated sequence is read by a laser beam and computer detecting fluorescence wavelengths (chromatogram peaks) (0.5 M).\n(c) Four applications of cloning and sequencing in molecular medicine (0.5 M each; any 4; max 2 M):\nProduction of pharmaco-active therapeutic proteins (e.g., recombinant human insulin, growth hormone, Factor VIII) (0.5 M).\nIdentification of genes and mutations/SNPs responsible for monogenic disorders (e.g., cystic fibrosis, DMD, sickle cell anaemia, thalassaemia) (0.5 M).\nPrenatal and pre-symptomatic diagnosis of inherited diseases (noting they are not routine first-line diagnostic tools) (0.5 M).\nIdentification of predominant strains of endemic viruses (0.5 M).\nCreation of transgenic mice genetically engineered to carry disease-causing mutations for biological research (0.5 M).",
    "rubric": [
      {
        "id": "msk_mmp_l4_5_seq_5_r1",
        "label": "Dideoxynucleotides (ddNTPs) have a hydrogen atom (–H) instead of a hydroxyl group (–OH) at the 3′ carbon",
        "marks": 1,
        "keywords": [
          "dideoxynucleotides",
          "hydrogen",
          "atom",
          "instead",
          "hydroxyl",
          "group"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r2",
        "label": "When randomly incorporated by DNA polymerase in place of a normal dNTP, a phosphodiester bond cannot form between the ddNTP and the next inc",
        "marks": 1,
        "keywords": [
          "randomly",
          "incorporated",
          "polymerase",
          "place",
          "normal",
          "dntp"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r3",
        "label": "Number of reaction tubes : Manual sequencing splits the reaction into four separate tubes (G, A, T, C, each with one ddNTP) vs. Automated se",
        "marks": 1,
        "keywords": [
          "number",
          "reaction",
          "tubes",
          "manual",
          "sequencing",
          "splits"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r4",
        "label": "Labelling and electrophoresis lanes : Manual runs fragments in four separate polyacrylamide gel lanes visualised by X-ray exposure vs. Autom",
        "marks": 1,
        "keywords": [
          "labelling",
          "electrophoresis",
          "lanes",
          "manual",
          "runs",
          "fragments"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r5",
        "label": "Sequence readout : Manual sequence is read visually from band ladders across four lanes vs. Automated sequence is read by a laser beam and c",
        "marks": 1,
        "keywords": [
          "sequence",
          "readout",
          "manual",
          "read",
          "visually",
          "band"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r6",
        "label": "Production of pharmaco-active therapeutic proteins (e.g., recombinant human insulin, growth hormone, Factor VIII)",
        "marks": 0.5,
        "keywords": [
          "production",
          "pharmaco-active",
          "therapeutic",
          "proteins"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r7",
        "label": "Identification of genes and mutations/SNPs responsible for monogenic disorders (e.g., cystic fibrosis, DMD, sickle cell anaemia, thalassaemi",
        "marks": 0.5,
        "keywords": [
          "identification",
          "genes",
          "mutations",
          "snps",
          "responsible",
          "monogenic"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r8",
        "label": "Prenatal and pre-symptomatic diagnosis of inherited diseases (noting they are not routine first-line diagnostic tools)",
        "marks": 0.5,
        "keywords": [
          "prenatal",
          "pre-symptomatic",
          "diagnosis",
          "inherited",
          "diseases"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r9",
        "label": "Identification of predominant strains of endemic viruses",
        "marks": 0.5,
        "keywords": [
          "identification",
          "predominant",
          "strains",
          "endemic",
          "viruses"
        ]
      },
      {
        "id": "msk_mmp_l4_5_seq_5_r10",
        "label": "Creation of transgenic mice genetically engineered to carry disease-causing mutations for biological research",
        "marks": 0.5,
        "keywords": [
          "creation",
          "transgenic",
          "mice",
          "genetically",
          "engineered",
          "carry"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Genetic Mutations & Molecular Detection Techniques (L6)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding gene mutations and molecular detection methods:",
    "statements": [
      {
        "id": "msk_mmp_l6_8_mtf_1_a",
        "label": "A",
        "text": "A transition point mutation replaces a purine with a pyrimidine, whereas a transversion replaces a purine with another purine.",
        "isTrue": false,
        "trapWord": "transition ... purine with a pyrimidine",
        "rationale": ", \"transversion ... purine with another purine\". The definitions are reversed: transition replaces the same group (purine → purine), whereas transversion replaces different groups (purine → pyrimidine)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_1_b",
        "label": "B",
        "text": "Silent (synonymous) mutations do not alter the amino acid sequence but can still be pathogenic by affecting transcription, splicing, or mRNA transport.",
        "isTrue": true,
        "rationale": "Silent mutations can still cause genetic disease (e.g., cystic fibrosis, β-thalassaemia, Tay-Sachs, PKU) by disrupting transcription, splicing, mRNA transport, or translation."
      },
      {
        "id": "msk_mmp_l6_8_mtf_1_c",
        "label": "C",
        "text": "Multiplex ligation-dependent probe amplification (MLPA) is a screening method used to detect copy number variations and whole-exon deletions or duplications (≥1 kb).",
        "isTrue": true,
        "rationale": "MLPA screens up to 40 targets at low cost for known and unknown CNVs and whole-exon deletions/duplications (~1 kb or larger)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_1_d",
        "label": "D",
        "text": "Allele-specific PCR (AS-PCR / ARMS) requires no prior knowledge of the DNA sequence and is primarily used to discover unknown novel mutations.",
        "isTrue": false,
        "trapWord": "no prior knowledge",
        "rationale": ", \"unknown novel mutations\". AS-PCR (ARMS) requires prior knowledge of the DNA sequence and detects known SNPs/point mutations (e.g., cystic fibrosis, familial breast cancer)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_1_e",
        "label": "E",
        "text": "Unlike Sanger sequencing which sequences a single DNA fragment at a time, next-generation sequencing (NGS) is massively parallel and sequences millions of fragments simultaneously.",
        "isTrue": true,
        "rationale": "Both Sanger and NGS use fluorescently labelled nucleotides, but NGS performs massively parallel high-throughput sequencing of millions of fragments simultaneously."
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Molecular Diagnosis of Monogenic Disorders (L6)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding monogenic disorders and their molecular basis:",
    "statements": [
      {
        "id": "msk_mmp_l6_8_mtf_2_a",
        "label": "A",
        "text": "Sickle cell anaemia is an autosomal recessive disorder caused by a missense mutation in the HBB gene (Glu → Val) detectable by PCR–restriction enzyme (MstII) analysis.",
        "isTrue": true,
        "rationale": "In sickle cell anaemia, a missense mutation in HBB converts GAG (Glu) → GUG (Val), inherited in an autosomal recessive pattern and diagnosed by PCR-RE (MstII), AS-PCR, or sequencing."
      },
      {
        "id": "msk_mmp_l6_8_mtf_2_b",
        "label": "B",
        "text": "Spinal muscular atrophy (SMA) is caused by deletion of exon 7 of the SMN1 gene, and the presence of three or more copies of SMN2 results in a milder phenotype.",
        "isTrue": true,
        "rationale": "Autosomal recessive SMA results from loss of SMN1 (exon 7 deletion); ≥3 copies of the paralogous SMN2 gene ameliorate clinical severity."
      },
      {
        "id": "msk_mmp_l6_8_mtf_2_c",
        "label": "C",
        "text": "Routine Sanger sequencing is the preferred first-line test for Duchenne muscular dystrophy because single-nucleotide variants account for 70% of cases.",
        "isTrue": false,
        "trapWord": "Routine Sanger sequencing",
        "rationale": ", \"single-nucleotide variants account for 70%\". Exon deletions account for 70% of DMD pathogenic variants (duplications 5–10%), so MLPA or CMA deletion–duplication analysis is used; sequencing is not routine because of the huge size of the 79-exon DMD gene."
      },
      {
        "id": "msk_mmp_l6_8_mtf_2_d",
        "label": "D",
        "text": "Full mutation in Fragile X syndrome involves >200 CGG repeats with promoter hypermethylation of the FMR1 gene, inhibiting FMRP protein expression.",
        "isTrue": true,
        "rationale": "Expansion >200 CGG repeats triggers hypermethylation of the FMR1 promoter, silencing transcription and causing loss of FMRP protein (Fragile X syndrome)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_2_e",
        "label": "E",
        "text": "Congenital myotonic dystrophy is caused by a CTG trinucleotide repeat expansion in the 3'-untranslated region of the DMPK gene.",
        "isTrue": true,
        "rationale": "Congenital myotonic dystrophy results from CTG repeat expansion in the 3'-UTR of the DMPK gene."
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Chromosome Structure & Numerical Abnormalities (L7)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding chromosome karyotyping and numerical chromosomal disorders:",
    "statements": [
      {
        "id": "msk_mmp_l6_8_mtf_3_a",
        "label": "A",
        "text": "Karyotyping examines chromosomes fixed at mitotic metaphase, where chromatin is maximally condensed, using banding techniques to identify individual chromosomes.",
        "isTrue": true,
        "rationale": "Metaphase chromosomes are replicated and highly condensed; banding techniques distinguish chromosomes of similar size and centromere position (arranged in groups A–G)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_3_b",
        "label": "B",
        "text": "Meiotic nondisjunction occurs more frequently during spermatogenesis than oogenesis.",
        "isTrue": false,
        "trapWord": "spermatogenesis than oogenesis",
        "rationale": "Nondisjunction is more frequent during oogenesis than spermatogenesis (and increases with advancing maternal age)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_3_c",
        "label": "C",
        "text": "Approximately 95% of Down syndrome cases arise from meiotic nondisjunction (predominantly maternal meiosis I), ~4% from Robertsonian translocation t(14;21), and ~2% from mosaicism.",
        "isTrue": true,
        "rationale": "95% of Down syndrome is simple trisomy 21 (maternal MI nondisjunction predominating), ~4% is unbalanced Robertsonian t(14;21), and ~2% is mosaicism."
      },
      {
        "id": "msk_mmp_l6_8_mtf_3_d",
        "label": "D",
        "text": "Balanced Robertsonian translocation t(14;21) carriers have 45 chromosomes and a normal phenotype, but carry an increased risk of having offspring with Down syndrome.",
        "isTrue": true,
        "rationale": "Fusion of the long arms of 14 and 21 (with loss of non-essential short arms) leaves 45 chromosomes and two functional copies of chromosome 21 (normal phenotype), but elevates recurrence risk."
      },
      {
        "id": "msk_mmp_l6_8_mtf_3_e",
        "label": "E",
        "text": "Turner syndrome (45,XO) presents in males with tall stature, gynaecomastia, and small testes.",
        "isTrue": false,
        "trapWord": "males",
        "rationale": ", \"tall stature, gynaecomastia, and small testes\". That describes Klinefelter syndrome (47,XXY); Turner syndrome (45,XO) affects females (short stature, webbed neck, streak ovaries, coarctation of aorta)."
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Structural Chromosomal Abnormalities & Microdeletions (L7)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding structural chromosomal rearrangements and microdeletion syndromes:",
    "statements": [
      {
        "id": "msk_mmp_l6_8_mtf_4_a",
        "label": "A",
        "text": "Pericentric inversions involve two breakpoints that include the centromere, whereas paracentric inversions do not involve the centromere.",
        "isTrue": true,
        "rationale": "Both inversions involve 2 breakpoints on 1 chromosome with 180° flipping; pericentric includes the centromere, paracentric excludes it."
      },
      {
        "id": "msk_mmp_l6_8_mtf_4_b",
        "label": "B",
        "text": "An isochromosome is a mirror-image abnormal chromosome composed of two copies of one arm (p or q) with deletion of the opposite arm.",
        "isTrue": true,
        "rationale": "Isochromosomes (e.g., isochromosome X, or acrocentric 13/14) duplicate one arm and delete the other, creating an unbalanced rearrangement."
      },
      {
        "id": "msk_mmp_l6_8_mtf_4_c",
        "label": "C",
        "text": "Conventional karyotyping is the standard diagnostic technique for microdeletion syndromes (<5 Mb) such as Cri-du-chat (5p−) and DiGeorge syndrome (22q11.2).",
        "isTrue": false,
        "trapWord": "Conventional karyotyping",
        "rationale": "Microdeletions (<5 Mb) are undetectable on conventional karyotyping; FISH (Fluorescence In Situ Hybridization) is the standard diagnostic test."
      },
      {
        "id": "msk_mmp_l6_8_mtf_4_d",
        "label": "D",
        "text": "Both Prader-Willi syndrome and Angelman syndrome involve chromosome 15q11–q13, with Prader-Willi resulting from loss of the paternal copy and Angelman from loss of the maternal copy or UBE3A mutation.",
        "isTrue": true,
        "rationale": "Genomic imprinting on 15q11–q13: paternal loss/UPD causes Prader-Willi (developmental delay, excessive weight gain), whereas maternal loss/UBE3A mutation/UPD causes Angelman (severe intellectual disability, happy demeanour, epilepsy, non-verbal)."
      },
      {
        "id": "msk_mmp_l6_8_mtf_4_e",
        "label": "E",
        "text": "The Philadelphia chromosome in 95% of chronic myeloid leukaemia (CML) patients is a t(9;22) translocation fusing BCR and ABL, whereas Burkitt lymphoma involves t(8;14) relocating c-myc.",
        "isTrue": true,
        "rationale": "t(9;22) forms BCR-ABL (Philadelphia chromosome in 95% of CML), and t(8;14) moves c-myc near antibody heavy-chain enhancers in Burkitt lymphoma."
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Inheritance Patterns, Hardy-Weinberg & Genetic Variation (L8)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding inheritance patterns, population genetics, and human genomic variation:",
    "statements": [
      {
        "id": "msk_mmp_l6_8_mtf_5_a",
        "label": "A",
        "text": "In mitochondrial (maternal) inheritance, only females can transmit mitochondrial DNA mutations to their children because only egg mitochondria contribute to the developing embryo.",
        "isTrue": true,
        "rationale": "Affected fathers do not transmit mitochondrial disorders (e.g., LHON, Kearns-Sayre, Leigh syndrome); affected mothers pass mtDNA mutations to offspring."
      },
      {
        "id": "msk_mmp_l6_8_mtf_5_b",
        "label": "B",
        "text": "Complex (multifactorial) disorders follow strict Mendelian inheritance with complete penetrance and minimal environmental influence.",
        "isTrue": false,
        "trapWord": "strict Mendelian",
        "rationale": ", \"complete penetrance\", \"minimal environmental\". Complex disorders involve >1 gene, a huge environmental role, quantitative traits, incomplete penetrance, and do NOT follow Mendelian inheritance."
      },
      {
        "id": "msk_mmp_l6_8_mtf_5_c",
        "label": "C",
        "text": "Core assumptions of the Hardy-Weinberg Principle include random mating, large population size, no mutation, no migration, and no natural selection.",
        "isTrue": true,
        "rationale": "All five Hardy-Weinberg assumptions maintain constant allele and genotype frequencies (p² + 2pq + q² = 1) across generations."
      },
      {
        "id": "msk_mmp_l6_8_mtf_5_d",
        "label": "D",
        "text": "Microsatellites (STRs) consist of repeat units shorter than 8 base pairs, whereas minisatellites (VNTRs) consist of repeat units approximately 8–100 base pairs long.",
        "isTrue": true,
        "rationale": "STRs/microsatellites (<8 bp repeat unit) are easily amplified by PCR for forensics/paternity, while VNTRs/minisatellites are medium-length (8–100 bp) repeats."
      },
      {
        "id": "msk_mmp_l6_8_mtf_5_e",
        "label": "E",
        "text": "Mutations in the CCR5 gene provide protection against HIV/AIDS infection, while sickle cell trait carriers are less likely to die from malaria.",
        "isTrue": true,
        "rationale": "CCR5 mutations impair HIV binding/entry, and heterozygous sickle cell carriers have protective survival advantage against malaria."
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST accurate classification of this point mutation  — Nonsense mutation",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During molecular sequencing of a patient with a severe monogenic disorder, a single-base substitution converts a glutamine codon (CAG) in the coding strand into a premature termination codon (TAG), halting translation early and producing a shortened, non-functional polypeptide.",
    "question": "The MOST accurate classification of this point mutation is a:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Nonsense mutation",
        "rationale": "A nonsense mutation replaces an amino acid codon (e.g., CAG/Gln) with a stop codon (TAG), causing premature termination of protein synthesis and a truncated, non-functional protein (seen in CF, DMD, SMA)."
      },
      {
        "letter": "B",
        "text": "Frameshift mutation",
        "rationale": "Frameshift mutations result from insertion or deletion of bases not in multiples of 3, shifting the entire downstream reading frame rather than a single-base substitution creating a direct stop codon."
      },
      {
        "letter": "C",
        "text": "Missense mutation",
        "rationale": "Missense mutations substitute one amino acid for a different amino acid without introducing a stop codon."
      },
      {
        "letter": "D",
        "text": "Silent mutation",
        "rationale": "Silent (synonymous) mutations change a nucleotide without altering the encoded amino acid."
      }
    ],
    "clinicalPearl": "Single-base substitution converting an amino acid codon into a premature STOP codon = Nonsense mutation (producing a shortened, non-functional protein)."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST likely clinical impact of having three or more  — Milder disease phenotype",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 10-month-old infant presents with progressive hypotonia, muscle weakness, and atrophy. Genetic testing confirms autosomal recessive spinal muscular atrophy (SMA) caused by homozygous deletion of exon 7 of the SMN1 gene. Further copy-number quantification by MLPA reveals that the infant carries four copies of the SMN2 gene.",
    "question": "The MOST likely clinical impact of having three or more copies of SMN2 is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Conversion to X-linked dominant inheritance",
        "rationale": "SMN2 copy number modifies phenotype severity; it does not alter SMA's autosomal recessive inheritance pattern."
      },
      {
        "letter": "B",
        "text": "Milder disease phenotype",
        "rationale": "In SMA (caused by loss of SMN1 via exon 7 deletion), the presence of three or more copies of the SMN2 gene compensates partially and produces a milder clinical phenotype."
      },
      {
        "letter": "C",
        "text": "Rapid progression to neonatal death",
        "rationale": "Lower SMN2 copy numbers (not ≥3 copies) correlate with more severe early-onset disease."
      },
      {
        "letter": "D",
        "text": "Complete cure without muscle weakness",
        "rationale": "SMN2 produces mostly non-functional SMN protein, so extra copies ameliorate severity rather than preventing disease completely."
      }
    ],
    "clinicalPearl": "SMA is caused by autosomal recessive SMN1 exon 7 deletion; ≥3 copies of SMN2 confer a milder phenotype (detected via MLPA, CMA, qPCR, or NGS)."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST appropriate first-line molecular test to detect — Multiplex ligation-dependent probe amplifi",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 5-year-old boy with proximal muscle weakness, calf pseudohypertrophy, and markedly elevated serum creatine kinase is clinically suspected of having Duchenne muscular dystrophy (DMD). Because deletions of one or more exons account for 70% of pathogenic variants in the massive 79-exon DMD gene, routine Sanger sequencing is not used initially.",
    "question": "The MOST appropriate first-line molecular test to detect exon deletions or duplications is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Southern blot methylation assay",
        "rationale": "Southern blot methylation analysis is used for FMR1 CGG repeat expansion and promoter methylation in Fragile X syndrome."
      },
      {
        "letter": "B",
        "text": "Allele-specific PCR",
        "rationale": "AS-PCR targets a single known point mutation, not whole-exon deletions/duplications across 79 exons."
      },
      {
        "letter": "C",
        "text": "Multiplex ligation-dependent probe amplification (MLPA)",
        "rationale": "MLPA (or chromosomal microarray / CMA) is the first-line deletion–duplication analysis for DMD, efficiently detecting exon deletions (70%) and duplications (5–10%) across the 79-exon gene."
      },
      {
        "letter": "D",
        "text": "Conventional G-banded karyotyping",
        "rationale": "Conventional karyotyping detects large chromosomal rearrangements/aneuploidies (>5 Mb), not individual exon deletions within DMD."
      }
    ],
    "clinicalPearl": "Because 70% of DMD mutations are whole-exon deletions in a huge 79-exon gene, use MLPA (or CMA) first rather than routine sequencing."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST accurate classification of his FMR1 allele is a — Premutation allele",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Ahmad, a 58-year-old man, presents with progressive intention tremor and gait ataxia diagnosed as Fragile X–associated tremor/ataxia syndrome (FXTAS). Targeted molecular testing of his FMR1 gene demonstrates 95 CGG trinucleotide repeats with an unmethylated promoter region.",
    "question": "The MOST accurate classification of his FMR1 allele is a:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Full mutation allele",
        "rationale": "Full mutation FMR1 alleles have >200 CGG repeats with promoter hypermethylation and cause Fragile X syndrome (loss of FMRP)."
      },
      {
        "letter": "B",
        "text": "Normal allele",
        "rationale": "Normal FMR1 alleles contain fewer than 55 CGG repeats (<55)."
      },
      {
        "letter": "C",
        "text": "Silent synonymous variant",
        "rationale": "FMR1 repeat expansions are dynamic trinucleotide repeat mutations, not silent point substitutions."
      },
      {
        "letter": "D",
        "text": "Premutation allele",
        "rationale": "Premutation FMR1 alleles contain 55–200 CGG repeats, are not hypermethylated, do not cause Fragile X syndrome, can cause FXTAS, and often expand upon maternal transmission into a full mutation in the next generation."
      }
    ],
    "clinicalPearl": "FMR1 CGG repeat ranges: <55 = Normal; 55–200 (unmethylated) = Premutation (FXTAS, expands maternally); >200 (hypermethylated) = Full mutation (Fragile X syndrome)."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST appropriate molecular test is — Southern blot",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A clinical genetics laboratory receives a blood sample from a 4-year-old boy with developmental delay and suspected Fragile X syndrome. Standard PCR accurately sizes normal and lower premutation alleles, but the lab needs a test (>99% detection rate) capable of measuring full CGG expansions (>200 repeats) across all repeat ranges AND assessing FMR1 promoter methylation status.",
    "question": "The MOST appropriate molecular test is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Southern blot",
        "rationale": "Southern blot detects CGG expansion in FMR1 across all repeat ranges (including full mutations >200 repeats) AND evaluates promoter methylation status, achieving >99% detection."
      },
      {
        "letter": "B",
        "text": "Denaturing HPLC (DHPLC)",
        "rationale": "DHPLC screens for single-base substitutions and small indels, not massive CGG repeat expansions and methylation."
      },
      {
        "letter": "C",
        "text": "FISH",
        "rationale": "FISH detects rare (<1%) large whole-gene FMR1 deletions, not >99% of CGG expansions."
      },
      {
        "letter": "D",
        "text": "Allele-specific PCR",
        "rationale": "AS-PCR detects known single-base point mutations, not large >200 CGG expansions or methylation status."
      }
    ],
    "clinicalPearl": "For Fragile X syndrome, standard PCR sizes normal/lower premutation alleles, while Southern blot detects all repeat sizes (>200) plus FMR1 promoter methylation (>99% sensitivity)."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "Which chromosomal mechanism accounts for approximately 9 — Maternal meiosis I nondisjunction",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 41-year-old woman delivers a male infant with hypotonia, flat facial profile, epicanthic folds, single palmar (simian) crease, and a congenital heart defect. Karyotyping confirms Down syndrome with 47 chromosomes (47,XY,+21).",
    "question": "Which chromosomal mechanism accounts for approximately 95% of all Down syndrome cases?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Robertsonian translocation t(14;21)",
        "rationale": "Unbalanced Robertsonian translocation t(14;21) accounts for ~4% of Down syndrome cases."
      },
      {
        "letter": "B",
        "text": "Maternal meiosis I nondisjunction",
        "rationale": "Approximately 95% of Down syndrome cases result from simple trisomy 21 caused by maternal meiotic nondisjunction in meiosis I (5% paternal, predominantly meiosis II; congenital heart disease is the main cause of death)."
      },
      {
        "letter": "C",
        "text": "Balanced reciprocal translocation",
        "rationale": "Balanced reciprocal translocation does not cause trisomy 21."
      },
      {
        "letter": "D",
        "text": "Post-zygotic mitotic mosaicism",
        "rationale": "Mosaicism (mixture of diploid and trisomy 21 cells) accounts for only ~2% of Down syndrome cases and produces milder features."
      }
    ],
    "clinicalPearl": "Down syndrome mechanisms: 95% Trisomy 21 (maternal MI nondisjunction), ~4% Robertsonian t(14;21), ~2% Mosaicism; congenital heart disease is the main cause of death."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST accurate description of the mother's karyotype  — Balanced Robertsonian translocation",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A phenotypically normal 28-year-old mother undergoes karyotyping after giving birth to a child with translocation Down syndrome. Her karyotype reveals 45 chromosomes due to centric fusion of the long arms of chromosomes 14 and 21, with loss of the small derivative chromosome containing the two short arms.",
    "question": "The MOST accurate description of the mother's karyotype is a:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Isochromosome 21q",
        "rationale": "An isochromosome is a mirror-image chromosome with two copies of one arm and deletion of the other arm."
      },
      {
        "letter": "B",
        "text": "Paracentric inversion",
        "rationale": "A paracentric inversion flips an internal segment on a single chromosome without involving the centromere or changing chromosome count."
      },
      {
        "letter": "C",
        "text": "Balanced Robertsonian translocation",
        "rationale": "Fusion of two acrocentric chromosomes (13, 14, 15, 21, or 22) at the centromere with loss of non-essential short arms produces a balanced Robertsonian translocation carrier with 45 chromosomes and a normal phenotype (two functional copies of 21q), but high risk of unbalanced (46-chromosome) Down syndrome offspring."
      },
      {
        "letter": "D",
        "text": "Unbalanced reciprocal translocation",
        "rationale": "Unbalanced reciprocal translocation causes abnormal phenotype due to segmental monosomy or trisomy."
      }
    ],
    "clinicalPearl": "Balanced Robertsonian translocation (acrocentric 13, 14, 15, 21, 22) = 45 chromosomes + normal phenotype + elevated risk of trisomy offspring."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "The MOST likely karyotype is — 45,XO",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 15-year-old girl is referred for primary amenorrhoea and short stature. Physical examination shows a webbed neck, low posterior hairline, broad chest with widely spaced nipples, cubitus valgus, and diminished femoral pulses due to coarctation of the aorta, with normal intelligence. Pelvic ultrasound reveals streak ovaries.",
    "question": "The MOST likely karyotype is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "47,XX,+18",
        "rationale": "Trisomy 18 (Edwards syndrome) causes clenched hands, small head, dysplastic ears, and severe early mortality."
      },
      {
        "letter": "B",
        "text": "47,XXY",
        "rationale": "47,XXY causes Klinefelter syndrome in males (tall stature, gynaecomastia, small testes, male hypogonadism)."
      },
      {
        "letter": "C",
        "text": "46,XX,del(5p)",
        "rationale": "5p deletion causes Cri-du-chat syndrome (high-pitched cry, microcephaly, severe intellectual disability)."
      },
      {
        "letter": "D",
        "text": "45,XO",
        "rationale": "Turner syndrome (45,XO) — partial or complete monosomy of the X chromosome (1 in 2,000 live female births; less commonly isochromosome Xq) — presents with short stature, webbed neck, low hairline, broad chest, cubitus valgus, coarctation of the aorta, streak ovaries/primary hypogonadism, and usually normal mental status."
      }
    ],
    "clinicalPearl": "Female + short stature + webbed neck + broad chest + coarctation of aorta + streak ovaries + normal IQ = Turner syndrome (45,XO)."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L7 – Microdeletion Syndromes & FISH",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 2-week-old newborn girl at Hospital Al-Sultan Abdullah is noted to have a distinctive high-pitched, cat-like cry, microcephaly, low birth weight, hypotonia, and feeding difficulties. Routine G-banded karyotyping is reported as normal because the suspected structural deletion is smaller than 5 Mb.",
    "question": "The BEST confirmatory test and MOST likely chromosomal abnormality are:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "FISH for 5p deletion",
        "rationale": "Cri-du-chat syndrome (5p− / 5p15 microdeletion; 1 in 20,000–50,000 live births) presents with a high-pitched cry, microcephaly, low birth weight, hypotonia, feeding problems, and severe intellectual disability. Microdeletions (<5 Mb) are missed on routine karyotyping and require fluorescence in situ hybridisation (FISH)."
      },
      {
        "letter": "B",
        "text": "Southern blot for CGG expansion",
        "rationale": "Southern blot for CGG repeat expansion is used to diagnose Fragile X syndrome (FMR1), not a 5p chromosomal microdeletion."
      },
      {
        "letter": "C",
        "text": "Karyotyping for trisomy 18",
        "rationale": "Trisomy 18 (Edwards syndrome) is a whole-chromosome aneuploidy readily detected by conventional karyotyping and does not present with the classic high-pitched cat-like cry."
      },
      {
        "letter": "D",
        "text": "FISH for 22q11.2 deletion",
        "rationale": "22q11.2 microdeletion causes DiGeorge / velocardiofacial syndrome, not Cri-du-chat syndrome."
      }
    ],
    "clinicalPearl": "Submicroscopic deletions (<5 Mb) such as Cri-du-chat (5p−), Williams (7q11.23), and DiGeorge (22q11.2) require FISH rather than conventional G-banded karyotyping."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L7 – Genomic Imprinting & 15q11–q13 Microdeletion",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old boy is brought to the paediatric neurology clinic for severe intellectual disability, microcephaly, frequent epileptic seizures, and complete absence of speech. Despite his developmental delay, his parents note that he has an unusually happy demeanour with frequent smiling and autistic-like behaviour. Molecular cytogenetic testing reveals a maternally inherited microdeletion at chromosome 15q11–q13 involving the UBE3A region.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Prader-Willi syndrome",
        "rationale": "Prader-Willi syndrome involves a paternal deletion (or uniparental disomy) of 15q11–q13 and presents with language/motor developmental delays and excessive weight gain rather than epilepsy, microcephaly, and a happy demeanour."
      },
      {
        "letter": "B",
        "text": "Angelman syndrome",
        "rationale": "Angelman syndrome results from a maternal deletion of 15q11–q13, maternal UBE3A mutation, or uniparental disomy, classically causing severe intellectual disability, non-verbal/speech impairment, epilepsy, microcephaly, autistic behaviour, and a happy demeanour."
      },
      {
        "letter": "C",
        "text": "Wolf-Hirschhorn syndrome",
        "rationale": "Wolf-Hirschhorn syndrome is caused by a 4p microdeletion, not 15q11–q13."
      },
      {
        "letter": "D",
        "text": "Williams syndrome",
        "rationale": "Williams syndrome is caused by a 7q11.23 microdeletion, not 15q11–q13."
      }
    ],
    "clinicalPearl": "Same locus (15q11–q13), opposite parent of origin — Paternal deletion causes Prader-Willi syndrome, whereas Maternal deletion (or UBE3A loss) causes Angelman syndrome."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L8 – Non-Mendelian Inheritance Patterns",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 26-year-old man, Encik Farhan, presents with subacute, painless bilateral central vision loss diagnosed as Leber hereditary optic neuropathy (LHON). A detailed three-generation family pedigree shows that his mother and both of his sisters are affected, whereas his affected maternal uncle has four healthy children with no visual impairment.",
    "question": "The MOST likely mode of inheritance in this family is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "X-linked recessive inheritance",
        "rationale": "In X-linked recessive inheritance, an affected father passes the mutant allele to all of his daughters (making them obligate carriers), and affected females are uncommon."
      },
      {
        "letter": "B",
        "text": "Autosomal recessive inheritance",
        "rationale": "Autosomal recessive traits typically skip generations (horizontal pattern) rather than transmitting from an affected mother to all offspring."
      },
      {
        "letter": "C",
        "text": "Mitochondrial maternal inheritance",
        "rationale": "Mitochondrial (mtDNA) inheritance is strictly maternal because only the egg contributes mitochondria to the embryo. Affected mothers transmit the trait to all children (sons and daughters), while affected fathers transmit it to none of their offspring. LHON, Kearns-Sayre syndrome, and Leigh syndrome are classic examples."
      },
      {
        "letter": "D",
        "text": "Autosomal dominant inheritance",
        "rationale": "Autosomal dominant inheritance allows male-to-male and male-to-female transmission (~50% risk to offspring of affected fathers)."
      }
    ],
    "clinicalPearl": "In mitochondrial inheritance, mothers pass mtDNA to all children while affected fathers never transmit the condition to any offspring."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L8 – Hardy-Weinberg Carrier Frequency Calculation",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A population genetics survey is conducted in a large, randomly mating Malaysian community that satisfies Hardy-Weinberg equilibrium for an autosomal recessive metabolic disorder. Molecular screening reveals that the frequency of the recessive disease allele (q) in this population is 0.2.",
    "question": "The MOST accurate expected frequency of heterozygous carriers (2pq) in this population is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "0.64",
        "rationale": "0.64 represents p² (0.8²), which is the frequency of homozygous dominant unaffected non-carriers."
      },
      {
        "letter": "B",
        "text": "0.04",
        "rationale": "0.04 represents q² (0.2²), which is the frequency of homozygous recessive affected individuals, not heterozygous carriers."
      },
      {
        "letter": "C",
        "text": "0.16",
        "rationale": "0.16 equals pq (0.8 × 0.2), omitting the factor of 2 in the Hardy-Weinberg heterozygote term 2pq."
      },
      {
        "letter": "D",
        "text": "0.32",
        "rationale": "Given q = 0.2 and p + q = 1, the dominant allele frequency p = 1 − 0.2 = 0.8. Therefore, the heterozygous carrier frequency is 2pq = 2 × 0.8 × 0.2 = 0.32 (32%)."
      }
    ],
    "clinicalPearl": "Always remember the factor of 2 in 2pq for heterozygous carriers once p = 1 − q is calculated."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L8 – Hardy-Weinberg Allele Frequency Derivation",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In an isolated population assumed to be in Hardy-Weinberg equilibrium for a single-locus Mendelian trait, 81% of individuals display the homozygous recessive phenotype (aa). Using the Hardy-Weinberg equation (p² + 2pq + q² = 1), the MOST accurate frequency of the dominant allele (p) in this population is:",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "0.10",
        "rationale": "The homozygous recessive genotype frequency is q² = 0.81, so q = √0.81 = 0.9. Since p + q = 1, the dominant allele frequency is p = 1 − 0.9 = 0.10 (10%)."
      },
      {
        "letter": "B",
        "text": "0.01",
        "rationale": "0.01 represents p² (0.1²), the homozygous dominant genotype frequency, not the dominant allele frequency p."
      },
      {
        "letter": "C",
        "text": "0.18",
        "rationale": "0.18 represents 2pq (2 × 0.1 × 0.9), the heterozygous carrier genotype frequency."
      },
      {
        "letter": "D",
        "text": "0.90",
        "rationale": "0.90 is the recessive allele frequency (q), not the dominant allele frequency (p)."
      }
    ],
    "clinicalPearl": "Start Hardy-Weinberg problems from the homozygous recessive phenotype (q²), take its square root to find q, and subtract from 1 to obtain p."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L8 – Tandem Repeats in Forensic Identification",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A forensic DNA laboratory is performing paternity testing and human identification from buccal swab samples using polymerase chain reaction (PCR). The assay targets polymorphic loci composed of short 4-base-pair repeat units (such as AGAT repeats) arranged head-to-tail across multiple chromosomes because their small amplicon size permits rapid, reliable PCR amplification.",
    "question": "The MOST likely class of genetic variation targeted by this assay is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Variable number tandem repeats",
        "rationale": "Variable number tandem repeats (VNTRs / minisatellites) have larger repeat units of 8–100 bp, unlike the 4-bp repeat motif described."
      },
      {
        "letter": "B",
        "text": "Short tandem repeats",
        "rationale": "Short tandem repeats (STRs / microsatellites) consist of repeat units <8 bp (e.g., 4-bp AGAT repeats). They are highly polymorphic, easily amplified by PCR, and widely used in forensic human identification and paternity testing."
      },
      {
        "letter": "C",
        "text": "Copy number variations",
        "rationale": "Copy number variations (CNVs) involve large DNA segments (>1 kb, typically whole genes) undergoing gain or loss, not 4-bp tandem repeats."
      },
      {
        "letter": "D",
        "text": "Single nucleotide polymorphisms",
        "rationale": "Single nucleotide polymorphisms (SNPs) are single-base substitutions occurring every 100–300 bases rather than tandemly repeated 4-bp motifs."
      }
    ],
    "clinicalPearl": "STRs (microsatellites) have repeat units <8 bp and are ideal for PCR-based forensic identification, whereas VNTRs (minisatellites) have 8–100 bp repeat units."
  },
  {
    "id": "msk_mmp_l6_8_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "L8 – Copy Number Variation & Disease Susceptibility",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A clinical research team investigates genetic contributors to severe early-onset obesity in a cohort of young adults. Genomic dosage analysis reveals that participants carrying fewer than 4 copies of the salivary amylase (AMY1) gene—representing a loss of DNA segments larger than 1 kb—have an approximately 8-fold higher risk of obesity compared to individuals carrying more than 9 copies.",
    "question": "The MOST accurate classification of this genomic alteration is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Short tandem repeat expansion",
        "rationale": "STR expansion involves short (<8 bp) repeat motifs (e.g., CAG or CGG repeats), not whole-gene (>1 kb) copy number changes."
      },
      {
        "letter": "B",
        "text": "Transition point mutation",
        "rationale": "A transition point mutation is a single-base substitution (purine ↔ purine or pyrimidine ↔ pyrimidine), not a multi-kilobase gene dosage change."
      },
      {
        "letter": "C",
        "text": "Copy number variation",
        "rationale": "Copy number variations (CNVs) are structural changes in the copy number of large DNA segments (>1 kb, usually whole genes), including gains/duplications (CN > 2) or losses/deletions (CN < 2). Having <4 copies of AMY1 confers an ~8× higher risk of obesity compared with >9 copies (other examples include HER2 amplification and susceptibility to Parkinson disease, Alzheimer disease, autism, and schizophrenia)."
      },
      {
        "letter": "D",
        "text": "Balanced reciprocal translocation",
        "rationale": "A balanced reciprocal translocation exchanges segments between non-homologous chromosomes without net gain or loss of genetic material."
      }
    ],
    "clinicalPearl": "Copy number variations (CNVs) involve gains or losses of >1 kb DNA segments (often whole genes), exemplified by AMY1 dosage in obesity and HER2 amplification in cancer."
  },
  {
    "id": "msk_mmp_l6_8_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "(L6 – Genetic Mutations, SNPs & Molecular Detection Techniques)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate between a genetic mutation and a single nucleotide polymorphism (SNP) based on THREE (3) characteristics. (3 M)\n(b) State TWO (2) key differences between Sanger sequencing and Next-Generation Sequencing (NGS). (1.5 M)\n(c) Explain why Multiplex Ligation-dependent Probe Amplification (MLPA) is preferred over routine DNA sequencing as the first-line molecular test for Duchenne muscular dystrophy (DMD). (1.5 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Mutation vs. SNP (1 M per valid contrasting pair; 0.5 M each side; max 3 M):\nType of sequence change (1 M): Mutation can be insertions, deletions, duplications, or substitutions (0.5 M) vs. SNP is strictly a single nucleotide substitution (0.5 M).\nPopulation frequency (1 M): Mutation occurs at any frequency, often rare / <1% (0.5 M) vs. SNP occurs in ≥1% of the population (every 100–300 bases) (0.5 M).\nFunctional / clinical impact (1 M): Mutation can alter protein function and directly cause disease (0.5 M) vs. SNP influences disease susceptibility/risk and does not directly cause disease (0.5 M).\n(b) Sanger sequencing vs. NGS (0.75 M per valid contrasting point; max 1.5 M):\nThroughput / scale (0.75 M): Sanger sequences a single DNA fragment at a time, whereas NGS is massively parallel and sequences millions of fragments simultaneously (hundreds to thousands of genes at once).\nVariant discovery power (0.75 M): NGS has higher discovery power for detecting novel or rare variants across large genomic regions compared with targeted single-fragment Sanger sequencing.\n(c) Rationale for MLPA in DMD (0.5 M per point; max 1.5 M):\nMajority of DMD mutations (~70%) are large whole-exon deletions (and 5–10% are duplications) (0.5 M).\nThe dystrophin (DMD) gene is extremely large (79 exons), making routine exon-by-exon sequencing impractical/costly as a first-line test (0.5 M).\nMLPA rapidly detects copy number variations (≥1 kb) and known/unknown whole-exon deletions or duplications across up to 40 targets with high throughput and low cost (0.5 M).",
    "rubric": [
      {
        "id": "msk_mmp_l6_8_seq_1_r1",
        "label": "Type of sequence change : Mutation can be insertions, deletions, duplications, or substitutions vs. SNP is strictly a single nucleotide subs",
        "marks": 1,
        "keywords": [
          "type",
          "sequence",
          "change",
          "mutation",
          "insertions",
          "deletions"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r2",
        "label": "Population frequency : Mutation occurs at any frequency, often rare / <1% vs. SNP occurs in ≥1% of the population (every 100–300 bases)",
        "marks": 1,
        "keywords": [
          "population",
          "frequency",
          "mutation",
          "occurs",
          "often",
          "rare"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r3",
        "label": "Functional / clinical impact : Mutation can alter protein function and directly cause disease vs. SNP influences disease susceptibility/risk",
        "marks": 1,
        "keywords": [
          "functional",
          "clinical",
          "impact",
          "mutation",
          "alter",
          "protein"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r4",
        "label": "Throughput / scale : Sanger sequences a single DNA fragment at a time, whereas NGS is massively parallel and sequences millions of fragments",
        "marks": 0.75,
        "keywords": [
          "throughput",
          "scale",
          "sanger",
          "sequences",
          "single",
          "fragment"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r5",
        "label": "Variant discovery power : NGS has higher discovery power for detecting novel or rare variants across large genomic regions compared with tar",
        "marks": 0.75,
        "keywords": [
          "variant",
          "discovery",
          "power",
          "higher",
          "detecting",
          "novel"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r6",
        "label": "Majority of DMD mutations (~70%) are large whole-exon deletions (and 5–10% are duplications)",
        "marks": 0.5,
        "keywords": [
          "majority",
          "mutations",
          "large",
          "whole-exon",
          "deletions"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r7",
        "label": "The dystrophin (DMD) gene is extremely large (79 exons), making routine exon-by-exon sequencing impractical/costly as a first-line test",
        "marks": 0.5,
        "keywords": [
          "dystrophin",
          "gene",
          "extremely",
          "large",
          "making",
          "routine"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_1_r8",
        "label": "MLPA rapidly detects copy number variations (≥1 kb) and known/unknown whole-exon deletions or duplications across up to 40 targets with high",
        "marks": 0.5,
        "keywords": [
          "mlpa",
          "rapidly",
          "detects",
          "copy",
          "number",
          "variations"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "(L6 – Fragile X Syndrome & Sickle Cell Anaemia)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 5-year-old boy is referred for developmental delay, intellectual disability, and macroorchidism. His maternal grandfather has recently developed progressive intention tremor and ataxia in his 60s. Genetic testing confirms an FMR1 CGG trinucleotide repeat disorder in the family.\n(a) Classify the THREE (3) FMR1 CGG repeat size categories, stating the repeat range, methylation/transcription status, and clinical phenotype for each. (3 M)\n(b) In a separate haematology clinic, a child is diagnosed with sickle cell anaemia. State the mode of inheritance, the exact molecular mutation (gene, DNA/mRNA change, and amino acid substitution), and TWO (2) molecular techniques used to confirm the diagnosis. (3 M)",
    "totalMarks": 5.5,
    "modelAnswer": "(a) FMR1 CGG repeat categories (1 M per category; max 3 M):\nNormal allele (1 M): <55 CGG repeats (0.5 M); unmethylated with normal FMRP production and normal phenotype (0.5 M).\nPremutation allele (1 M): 55–200 CGG repeats (0.5 M); unmethylated, does NOT cause Fragile X syndrome, expands on maternal transmission, and causes Fragile X-associated tremor/ataxia syndrome (FXTAS) in older carriers (0.5 M).\nFull mutation allele (1 M): >200 CGG repeats (0.5 M); promoter hypermethylation inhibits FMR1 transcription → loss of FMRP → causes Fragile X syndrome (0.5 M).\n(b) Sickle cell anaemia (max 3 M):\nMode of inheritance (0.5 M): Autosomal recessive.\nExact molecular mutation (1.5 M): Missense point mutation in the HBB (β-globin) gene (0.5 M); DNA CTC → CAC / mRNA GAG → GUG (0.5 M); resulting in Glutamic acid (Glu) → Valine (Val) substitution (0.5 M).\nTwo molecular diagnostic techniques (0.5 M each; any 2; max 1 M): (1) PCR followed by restriction enzyme digestion (PCR-RE using MstII), (2) Allele-specific PCR (AS-PCR), (3) DNA sequencing analysis.",
    "rubric": [
      {
        "id": "msk_mmp_l6_8_seq_2_r1",
        "label": "Normal allele : <55 CGG repeats ; unmethylated with normal FMRP production and normal phenotype",
        "marks": 1,
        "keywords": [
          "normal",
          "allele",
          "repeats",
          "unmethylated",
          "fmrp",
          "production"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_2_r2",
        "label": "Premutation allele : 55–200 CGG repeats ; unmethylated, does NOT cause Fragile X syndrome, expands on maternal transmission, and causes Frag",
        "marks": 1,
        "keywords": [
          "premutation",
          "allele",
          "repeats",
          "unmethylated",
          "does",
          "cause"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_2_r3",
        "label": "Full mutation allele : >200 CGG repeats ; promoter hypermethylation inhibits FMR1 transcription → loss of FMRP → causes Fragile X syndrome",
        "marks": 1,
        "keywords": [
          "full",
          "mutation",
          "allele",
          "repeats",
          "promoter",
          "hypermethylation"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_2_r4",
        "label": "Mode of inheritance : Autosomal recessive.",
        "marks": 0.5,
        "keywords": [
          "mode",
          "inheritance",
          "autosomal",
          "recessive"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_2_r5",
        "label": "Exact molecular mutation : Missense point mutation in the HBB (β-globin) gene ; DNA CTC → CAC / mRNA GAG → GUG ; resulting in Glutamic acid ",
        "marks": 1.5,
        "keywords": [
          "exact",
          "molecular",
          "mutation",
          "missense",
          "gene",
          "mrna"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_2_r6",
        "label": "Two molecular diagnostic techniques : (1) PCR followed by restriction enzyme digestion (PCR-RE using MstII), (2) Allele-specific PCR (AS-PCR",
        "marks": 0.5,
        "keywords": [
          "molecular",
          "diagnostic",
          "techniques",
          "followed",
          "restriction",
          "enzyme"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "(L7 – Down Syndrome & Robertsonian Translocation)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 29-year-old woman gives birth to a baby boy with hypotonia, upslanting palpebral fissures, single palmar crease, and an atrioventricular septal defect. Karyotyping confirms Down syndrome caused by an unbalanced Robertsonian translocation t(14;21). Subsequent parental karyotyping shows that the mother is a balanced Robertsonian translocation carrier with 45 chromosomes.\n(a) List the THREE (3) chromosomal mechanisms that cause Down syndrome, stating the approximate percentage frequency of each. (3 M)\n(b) Explain why the mother has a normal phenotype despite having only 45 chromosomes, and state the genetic counselling implication for her future pregnancies. (3 M)",
    "totalMarks": 4.5,
    "modelAnswer": "(a) Three mechanisms of Down syndrome with frequencies (1 M each: 0.5 M mechanism + 0.5 M frequency; max 3 M):\nFree Trisomy 21 due to meiotic nondisjunction (predominantly maternal meiosis I; ~5% paternal meiosis II) (0.5 M) — ~95% of cases (0.5 M).\nUnbalanced Robertsonian translocation, commonly t(14;21) (46 chromosomes with an extra 21q attached to chromosome 14) (0.5 M) — ~4% of cases (0.5 M).\nMosaicism (post-zygotic mitotic nondisjunction; milder phenotype) (0.5 M) — ~2% of cases (0.5 M).\n(b) Balanced Robertsonian carrier (max 3 M):\nNormal phenotype despite 45 chromosomes (2 M): The long arms (q arms) of chromosomes 14 and 21 are fused into a single translocated chromosome, so she still possesses two functional copies of all essential genes on 14q and 21q (1 M). The short arms (p arms) lost during acrocentric fusion contain non-essential/redundant genetic material, causing no phenotypic abnormality (1 M).\nGenetic counselling implication (1 M): Significantly increased recurrence risk of producing gametes with an extra 21q (unbalanced translocation Down syndrome) or monosomy/miscarriage in future pregnancies, independent of advanced maternal age (1 M).",
    "rubric": [
      {
        "id": "msk_mmp_l6_8_seq_3_r1",
        "label": "Free Trisomy 21 due to meiotic nondisjunction (predominantly maternal meiosis I; ~5% paternal meiosis II) — ~95% of cases",
        "marks": 0.5,
        "keywords": [
          "free",
          "trisomy",
          "meiotic",
          "nondisjunction",
          "cases"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_3_r2",
        "label": "Unbalanced Robertsonian translocation, commonly t(14;21) (46 chromosomes with an extra 21q attached to chromosome 14) — ~4% of cases",
        "marks": 0.5,
        "keywords": [
          "unbalanced",
          "robertsonian",
          "translocation",
          "commonly",
          "cases"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_3_r3",
        "label": "Mosaicism (post-zygotic mitotic nondisjunction; milder phenotype) — ~2% of cases",
        "marks": 0.5,
        "keywords": [
          "mosaicism",
          "cases"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_3_r4",
        "label": "Normal phenotype despite 45 chromosomes : The long arms (q arms) of chromosomes 14 and 21 are fused into a single translocated chromosome, s",
        "marks": 2,
        "keywords": [
          "normal",
          "phenotype",
          "despite",
          "chromosomes",
          "long",
          "arms"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_3_r5",
        "label": "Genetic counselling implication : Significantly increased recurrence risk of producing gametes with an extra 21q (unbalanced translocation D",
        "marks": 1,
        "keywords": [
          "genetic",
          "counselling",
          "implication",
          "significantly",
          "increased",
          "recurrence"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "(L7 – Sex Chromosome Aneuploidies & Microdeletion Syndromes)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare Turner syndrome and Klinefelter syndrome in terms of karyotype and TWO (2) characteristic clinical features for each condition. (3 M)\n(b) Differentiate between Prader-Willi syndrome and Angelman syndrome regarding parental origin of the chromosome 15q11–q13 deletion and TWO (2) clinical features of each, and name the standard cytogenetic test used to detect microdeletions (<5 Mb). (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Turner vs. Klinefelter syndrome (1.5 M each; max 3 M):\nTurner syndrome (1.5 M): Karyotype 45,XO (less commonly isochromosome Xq) (0.5 M); any TWO features (0.5 M each, max 1 M): short stature, webbed neck, low posterior hairline, broad chest with widely spaced nipples, cubitus valgus, coarctation of the aorta, streak ovaries / amenorrhoea / infertility, usually normal IQ.\nKlinefelter syndrome (1.5 M): Karyotype 47,XXY (0.5 M); any TWO features (0.5 M each, max 1 M): tall stature, small testes / male hypogonadism, gynaecomastia (~30%), reduced facial/body/pubic hair, mildly impaired IQ (~15 points below average), osteoporosis.\n(b) Prader-Willi vs. Angelman syndrome & FISH (max 3 M):\nPrader-Willi syndrome (1 M): Paternal deletion (or maternal UPD) of 15q11–q13 (0.5 M); clinical features: language/motor/developmental delays and excessive weight gain (0.5 M).\nAngelman syndrome (1 M): Maternal deletion (or maternal UBE3A mutation / paternal UPD) of 15q11–q13 (0.5 M); any two clinical features: severe intellectual disability, happy demeanour, non-verbal/speech problem, autistic behaviour, epilepsy, microcephaly (0.5 M).\nStandard diagnostic test for microdeletions (<5 Mb) (1 M): Fluorescence in situ hybridisation (FISH) (1 M).",
    "rubric": [
      {
        "id": "msk_mmp_l6_8_seq_4_r1",
        "label": "Turner syndrome : Karyotype 45,XO (less commonly isochromosome Xq) ; any TWO features : short stature, webbed neck, low posterior hairline, ",
        "marks": 1.5,
        "keywords": [
          "turner",
          "syndrome",
          "karyotype",
          "features",
          "short",
          "stature"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_4_r2",
        "label": "Klinefelter syndrome : Karyotype 47,XXY ; any TWO features : tall stature, small testes / male hypogonadism, gynaecomastia (~30%), reduced f",
        "marks": 1.5,
        "keywords": [
          "klinefelter",
          "syndrome",
          "karyotype",
          "features",
          "tall",
          "stature"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_4_r3",
        "label": "Prader-Willi syndrome : Paternal deletion (or maternal UPD) of 15q11–q13 ; clinical features: language/motor/developmental delays and excess",
        "marks": 1,
        "keywords": [
          "prader-willi",
          "syndrome",
          "paternal",
          "deletion",
          "15q11",
          "clinical"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_4_r4",
        "label": "Angelman syndrome : Maternal deletion (or maternal UBE3A mutation / paternal UPD) of 15q11–q13 ; any two clinical features: severe intellect",
        "marks": 1,
        "keywords": [
          "angelman",
          "syndrome",
          "maternal",
          "deletion",
          "15q11",
          "clinical"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_4_r5",
        "label": "Standard diagnostic test for microdeletions (<5 Mb) : Fluorescence in situ hybridisation (FISH)",
        "marks": 1,
        "keywords": [
          "standard",
          "diagnostic",
          "test",
          "microdeletions",
          "fluorescence",
          "situ"
        ]
      }
    ]
  },
  {
    "id": "msk_mmp_l6_8_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "MMP",
    "semester": 1,
    "lectureId": "lec-msk-l6-l8-mutations-chromosomal-abnormalities-inheri",
    "lectureTitle": "L6–L8: Mutations, Chromosomal Abnormalities & Inheritance",
    "title": "(L8 – Complex Traits & Hardy-Weinberg Equilibrium)",
    "sourceTag": "UiTM MSK · MMP L6–L8",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast monogenic disorders and complex (multifactorial) disorders using TWO (2) distinguishing features. (2 M)\n(b) List FOUR (4) assumptions required for a population to remain in Hardy-Weinberg equilibrium. (2 M)\n(c) In a large population in Hardy-Weinberg equilibrium for an autosomal recessive trait, 16% of individuals are affected (homozygous recessive, q² = 0.16). Calculate:\n(i) The recessive allele frequency (q) and dominant allele frequency (p). (1 M)\n(ii) The frequency of homozygous dominant individuals (p²) and heterozygous carriers (2pq). (1 M)",
    "totalMarks": 8.5,
    "modelAnswer": "(a) Monogenic vs. Complex disorders (1 M per valid contrasting pair; 0.5 M each side; any 2; max 2 M):\nGenetic basis (1 M): Single gene mutation (0.5 M) vs. Additive effects of more than one gene / polygenic (0.5 M).\nEnvironmental influence (1 M): Minimal environmental influence (0.5 M) vs. Huge environmental role (0.5 M).\nTrait type / inheritance / penetrance (1 M): Qualitative trait, Mendelian inheritance, complete penetrance (0.5 M) vs. Quantitative trait, non-Mendelian inheritance, incomplete penetrance (0.5 M).\n(b) Four Hardy-Weinberg assumptions (0.5 M each; any 4 of 5; max 2 M):\nRandom mating (0.5 M)\nLarge population size (0.5 M)\nNo mutation (0.5 M)\nNo migration / gene flow (0.5 M)\nNo natural selection (0.5 M)\n(c) Hardy-Weinberg calculation (max 2 M):\n(i) Allele frequencies (1 M):\nq² = 0.16 → q = √0.16 = 0.4 (0.5 M)\np = 1 − q = 1 − 0.4 = 0.6 (0.5 M)\n(ii) Genotype frequencies (1 M):\nHomozygous dominant p² = (0.6)² = 0.36 (or 36%) (0.5 M)\nHeterozygous carriers 2pq = 2 × 0.6 × 0.4 = 0.48 (or 48%) (0.5 M)",
    "rubric": [
      {
        "id": "msk_mmp_l6_8_seq_5_r1",
        "label": "Genetic basis : Single gene mutation vs. Additive effects of more than one gene / polygenic",
        "marks": 1,
        "keywords": [
          "genetic",
          "basis",
          "single",
          "gene",
          "mutation",
          "additive"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r2",
        "label": "Environmental influence : Minimal environmental influence vs. Huge environmental role",
        "marks": 1,
        "keywords": [
          "environmental",
          "influence",
          "minimal",
          "huge",
          "role"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r3",
        "label": "Trait type / inheritance / penetrance : Qualitative trait, Mendelian inheritance, complete penetrance vs. Quantitative trait, non-Mendelian ",
        "marks": 1,
        "keywords": [
          "trait",
          "type",
          "inheritance",
          "penetrance",
          "qualitative",
          "mendelian"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r4",
        "label": "Random mating",
        "marks": 0.5,
        "keywords": [
          "random",
          "mating"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r5",
        "label": "Large population size",
        "marks": 0.5,
        "keywords": [
          "large",
          "population",
          "size"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r6",
        "label": "No mutation",
        "marks": 0.5,
        "keywords": [
          "mutation"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r7",
        "label": "No migration / gene flow",
        "marks": 0.5,
        "keywords": [
          "migration",
          "gene",
          "flow"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r8",
        "label": "No natural selection",
        "marks": 0.5,
        "keywords": [
          "natural",
          "selection"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r9",
        "label": "q² = 0.16 → q = √0.16 = 0.4",
        "marks": 0.5,
        "keywords": [
          "q² = 0.16 → q = √0.1"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r10",
        "label": "p = 1 − q = 1 − 0.4 = 0.6",
        "marks": 0.5,
        "keywords": [
          "p = 1 − q = 1 − 0.4 "
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r11",
        "label": "(ii) Genotype frequencies :",
        "marks": 1,
        "keywords": [
          "genotype",
          "frequencies"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r12",
        "label": "Homozygous dominant p² = (0.6)² = 0.36 (or 36%)",
        "marks": 0.5,
        "keywords": [
          "homozygous",
          "dominant"
        ]
      },
      {
        "id": "msk_mmp_l6_8_seq_5_r13",
        "label": "Heterozygous carriers 2pq = 2 × 0.6 × 0.4 = 0.48 (or 48%)",
        "marks": 0.5,
        "keywords": [
          "heterozygous",
          "carriers"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Myasthenia Gravis & Neuromuscular Junction (L1)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding myasthenia gravis:",
    "statements": [
      {
        "id": "msk_pat_l1_3_mtf_1_a",
        "label": "A",
        "text": "It is caused by autoantibodies against postsynaptic acetylcholine receptors leading to receptor degradation and complement-mediated membrane damage.",
        "isTrue": true,
        "rationale": "Autoantibodies block postsynaptic AChR function, causing (1) aggregation and degradation of receptors and (2) damage of the postsynaptic membrane via complement fixation."
      },
      {
        "id": "msk_pat_l1_3_mtf_1_b",
        "label": "B",
        "text": "Approximately 60% of cases are associated with thymoma, whereas 20% are associated with thymic hyperplasia.",
        "isTrue": false,
        "trapWord": "60% ... thymoma",
        "rationale": ", \"20% ... thymic hyperplasia\". The percentages are reversed: 60% of cases are associated with thymic hyperplasia (reactive intrathymic B-cell hyperplasia) and 20% with thymoma."
      },
      {
        "id": "msk_pat_l1_3_mtf_1_c",
        "label": "C",
        "text": "Muscle weakness characteristically worsens with repetitive use of muscles and improves with rest.",
        "isTrue": true,
        "rationale": "Diagnostic hallmark: repetitive muscle use worsens weakness (fatigability), while rest allows affected muscles to recharge and recover."
      },
      {
        "id": "msk_pat_l1_3_mtf_1_d",
        "label": "D",
        "text": "Clinical presentation almost always begins with pelvic girdle weakness and calf muscle pseudohypertrophy.",
        "isTrue": false,
        "trapWord": "pelvic girdle weakness and calf muscle pseudohypertrophy",
        "rationale": "Myasthenia gravis almost always begins with ocular muscle weakness (ptosis, dysconjugate gaze/diplopia, eye closure weakness); pelvic girdle weakness and calf pseudohypertrophy are classic for Duchenne muscular dystrophy."
      },
      {
        "id": "msk_pat_l1_3_mtf_1_e",
        "label": "E",
        "text": "Myasthenic crisis is a serious complication characterized by respiratory muscle weakness leading to respiratory failure.",
        "isTrue": true,
        "rationale": "Major complications of myasthenia gravis include myasthenic crisis (respiratory failure), myocarditis, and aspiration pneumonia."
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Dystrophinopathies & Inflammatory Myopathies (L1)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding inherited and acquired non-neoplastic skeletal muscle diseases:",
    "statements": [
      {
        "id": "msk_pat_l1_3_mtf_2_a",
        "label": "A",
        "text": "Both Duchenne (DMD) and Becker muscular dystrophy (BMD) are X-linked recessive disorders caused by loss-of-function mutations in the dystrophin gene at Xp21.",
        "isTrue": true,
        "rationale": "The dystrophin gene lies on the short arm of the X chromosome (Xp21, ~2.4 Mb, one of the largest human genes); mutations cause X-linked DMD and BMD."
      },
      {
        "id": "msk_pat_l1_3_mtf_2_b",
        "label": "B",
        "text": "Muscle biopsy in Becker muscular dystrophy (BMD) shows a complete absence of membrane-associated dystrophin on immunohistochemical staining.",
        "isTrue": false,
        "trapWord": "complete absence",
        "rationale": "Complete absence of dystrophin is seen in DMD (out-of-frame/nonsense mutations); BMD (in-frame mutations) shows patchy staining due to reduced or altered, partially functional dystrophin."
      },
      {
        "id": "msk_pat_l1_3_mtf_2_c",
        "label": "C",
        "text": "Polymyositis is an autoimmune myopathy featuring endomysial CD8+ cytotoxic T-cell infiltrates and increased MHC class I expression on myofibers without a skin rash.",
        "isTrue": true,
        "rationale": "Polymyositis affects proximal muscles (shoulders, hips, thighs) with no skin rash, increased myofiber MHC class I expression, and endomysial CD8+ T-cell infiltrates causing myofiber necrosis."
      },
      {
        "id": "msk_pat_l1_3_mtf_2_d",
        "label": "D",
        "text": "Dermatomyositis in adults can present as a paraneoplastic disorder and shows perivascular mononuclear infiltrates, capillary dropout, and perifascicular myofiber damage.",
        "isTrue": true,
        "rationale": "Dermatomyositis is the commonest inflammatory myopathy in children (isolated) and may be paraneoplastic in adults; microscopy shows perivascular infiltrates, capillary dropout, endothelial tubuloreticular inclusions, and perifascicular/paraseptal myofiber damage."
      },
      {
        "id": "msk_pat_l1_3_mtf_2_e",
        "label": "E",
        "text": "Inclusion body myositis (IBM) typically shows a rapid, dramatic response to corticosteroid therapy.",
        "isTrue": false,
        "trapWord": "rapid, dramatic response to corticosteroid",
        "rationale": "IBM generally does NOT respond well to immunosuppressive agents and features rimmed vacuoles containing hyperphosphorylated tau, β-amyloid, and TDP-43."
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Osteoporosis (L3)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding osteoporosis:",
    "statements": [
      {
        "id": "msk_pat_l1_3_mtf_3_a",
        "label": "A",
        "text": "WHO defines osteoporosis as bone mass at least 2.5 standard deviations below mean peak bone mass (T-score ≤ −2.5).",
        "isTrue": true,
        "rationale": "WHO T-score criteria: Normal (> −1.0), Osteopenia (−1.0 to −2.5), Osteoporosis (≤ −2.5 SD below peak bone mass)."
      },
      {
        "id": "msk_pat_l1_3_mtf_3_b",
        "label": "B",
        "text": "Estrogen deficiency in postmenopausal osteoporosis elevates IL-1, IL-6, and TNF-α, which increase RANKL and reduce osteoprotegerin (OPG), driving osteoclast activity.",
        "isTrue": true,
        "rationale": "Low oestrogen increases monocyte secretion of IL-1, IL-6, and TNF-α → ↑ RANKL, ↓ OPG, ↑ osteoclast activity, and prevention of osteoclast apoptosis."
      },
      {
        "id": "msk_pat_l1_3_mtf_3_c",
        "label": "C",
        "text": "Histologically, osteoporotic bone is qualitatively abnormal with excessive unmineralized osteoid seams.",
        "isTrue": false,
        "trapWord": "qualitatively abnormal",
        "rationale": ", \"excessive unmineralized osteoid\". The hallmark of osteoporosis is histologically normal bone that is decreased in quantity; excessive unmineralized osteoid is the hallmark of osteomalacia/rickets."
      },
      {
        "id": "msk_pat_l1_3_mtf_3_d",
        "label": "D",
        "text": "Plain radiographs reliably detect osteoporosis once 1% of bone mass is lost.",
        "isTrue": false,
        "trapWord": "Plain radiographs",
        "rationale": ", \"1%\". DEXA scan detects changes after ~1% loss, whereas plain radiographs only become positive after 30% to 40% of bone mass is lost."
      },
      {
        "id": "msk_pat_l1_3_mtf_3_e",
        "label": "E",
        "text": "Serum calcium, phosphate, and alkaline phosphatase levels are typically normal in uncomplicated postmenopausal and senile osteoporosis.",
        "isTrue": true,
        "rationale": "Routine blood calcium, phosphate, and ALP are normal in postmenopausal/senile osteoporosis (abnormal levels suggest secondary causes like hyperparathyroidism or malignancy)."
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Osteomalacia & Rickets (L3)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding osteomalacia and rickets:",
    "statements": [
      {
        "id": "msk_pat_l1_3_mtf_4_a",
        "label": "A",
        "text": "Both rickets and osteomalacia are caused by inadequate mineralization of osteoid matrix, mainly due to vitamin D deficiency or abnormal vitamin D metabolism.",
        "isTrue": true,
        "rationale": "The basic derangement in both conditions is excess unmineralized osteoid matrix due to vitamin D deficiency or disordered metabolism."
      },
      {
        "id": "msk_pat_l1_3_mtf_4_b",
        "label": "B",
        "text": "Secondary hyperparathyroidism in vitamin D deficiency restores serum calcium toward normal while causing persistent hypophosphataemia via increased renal phosphate excretion.",
        "isTrue": true,
        "rationale": "Low Ca²⁺ triggers PTH release → mobilizes bone Ca²⁺, decreases renal Ca²⁺ excretion, activates renal α-1-hydroxylase, and increases renal phosphate excretion → near-normal Ca²⁺ but persistent hypophosphataemia impairing mineralization."
      },
      {
        "id": "msk_pat_l1_3_mtf_4_c",
        "label": "C",
        "text": "Rickets affects both growing children and adults equally because bone remodelling occurs throughout life.",
        "isTrue": false,
        "trapWord": "both growing children and adults equally",
        "rationale": "Rickets occurs only in children because adults no longer have growth plates (epiphyseal plates); in adults, defective mineralization manifests as osteomalacia."
      },
      {
        "id": "msk_pat_l1_3_mtf_4_d",
        "label": "D",
        "text": "Clinical features of childhood rickets include craniotabes, frontal bossing, rachitic rosary, pigeon breast deformity, Harrison groove, and bowing of the legs.",
        "isTrue": true,
        "rationale": "All listed skeletal deformities are classic clinical manifestations of childhood rickets."
      },
      {
        "id": "msk_pat_l1_3_mtf_4_e",
        "label": "E",
        "text": "Serum alkaline phosphatase is typically decreased in osteomalacia due to reduced osteoblast activity.",
        "isTrue": false,
        "trapWord": "decreased",
        "rationale": ", \"reduced osteoblast activity\". Serum alkaline phosphatase is elevated in osteomalacia/rickets due to compensatory increased osteoblast activity."
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Paget Disease of the Bone (L3)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding Paget disease of the bone:",
    "statements": [
      {
        "id": "msk_pat_l1_3_mtf_5_a",
        "label": "A",
        "text": "Approximately 50% of familial Paget disease and 10% of sporadic cases harbor mutations in the SQSTM1 gene, increasing NF-κB and osteoclast activity.",
        "isTrue": true,
        "rationale": "SQSTM1 mutations increase NF-κB signalling → increased osteoclast activity (environmental factors such as paramyxovirus/measles infection of osteoclast precursors are also implicated)."
      },
      {
        "id": "msk_pat_l1_3_mtf_5_b",
        "label": "B",
        "text": "Paget disease progresses through three sequential phases: initial osteolytic, mixed osteolytic–osteoblastic, and final burned-out osteosclerotic phase.",
        "isTrue": true,
        "rationale": "The three sequential phases are osteolytic (giant osteoclasts with up to 100+ nuclei), mixed osteolytic–osteoblastic (osteoclasts + prominent osteoblasts + vascular marrow), and burned-out osteosclerotic (mosaic bone)."
      },
      {
        "id": "msk_pat_l1_3_mtf_5_c",
        "label": "C",
        "text": "The pathognomonic histological hallmark of the sclerotic phase is a jigsaw-puzzle \"mosaic pattern\" of lamellar bone joined by prominent cement lines.",
        "isTrue": true,
        "rationale": "Prominent cement lines uniting haphazardly oriented lamellar bone units create the classic jigsaw-puzzle mosaic pattern; the bone is thickened yet structurally weak."
      },
      {
        "id": "msk_pat_l1_3_mtf_5_d",
        "label": "D",
        "text": "Most affected individuals show markedly elevated serum calcium and phosphorus alongside normal serum alkaline phosphatase.",
        "isTrue": false,
        "trapWord": "elevated serum calcium and phosphorus",
        "rationale": ", \"normal serum alkaline phosphatase\". Paget disease classically shows elevated serum alkaline phosphatase with normal serum calcium and phosphorus."
      },
      {
        "id": "msk_pat_l1_3_mtf_5_e",
        "label": "E",
        "text": "Complications include chalk-stick fractures, platybasia, high-output heart failure in severe polyostotic disease, and secondary osteosarcoma (<1%).",
        "isTrue": true,
        "rationale": "Hypervascular pagetic bone warms overlying skin and can cause high-output heart failure; weakened bone causes chalk-stick fractures, platybasia, leontiasis ossea, and <1% risk of secondary osteosarcoma."
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST specific confirmatory laboratory test for her c — Serum anti-acetylcholine receptor antibody",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Cik Amina, a 29-year-old administrative clerk, reports drooping of both eyelids (ptosis), double vision, and slurred speech that are mild in the morning but worsen progressively by evening and after prolonged talking or upward gaze. She notices her strength improves temporarily after resting, and a chest CT reveals anterior mediastinal thymic hyperplasia.",
    "question": "The MOST specific confirmatory laboratory test for her condition is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Elevated serum alkaline phosphatase",
        "rationale": "Elevated alkaline phosphatase is a bone turnover marker seen in osteomalacia and Paget disease, not myasthenia gravis."
      },
      {
        "letter": "B",
        "text": "Elevated serum creatine kinase",
        "rationale": "Markedly elevated serum CK reflects ongoing myofiber necrosis in dystrophinopathies (DMD/BMD) or inflammatory myopathies, not postsynaptic NMJ blockade."
      },
      {
        "letter": "C",
        "text": "Serum anti-Mi-2 antibody",
        "rationale": "Anti-Mi-2 (nuclear helicase) is a relatively specific autoantibody for dermatomyositis, not myasthenia gravis."
      },
      {
        "letter": "D",
        "text": "Serum anti-acetylcholine receptor antibody",
        "rationale": "Myasthenia gravis (fatigable ocular/bulbar weakness improving with rest, associated with thymic hyperplasia in 60% and thymoma in 20%) is confirmed by detecting serum autoantibodies against postsynaptic acetylcholine receptors (AChR)."
      }
    ],
    "clinicalPearl": "Fluctuating ocular/bulbar weakness worsening with repetitive use and improving with rest + thymic hyperplasia (60%) → confirm myasthenia gravis with serum anti-AChR antibodies."
  },
  {
    "id": "msk_pat_l1_3_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MAIN histological process responsible for his enlarg — Myofiber hypertrophy followed by fat and f",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 5-year-old boy is brought to clinic for clumsiness, frequent falls, and inability to keep up with his peers. When asked to stand up from the floor, he pushes himself upright by walking his hands successively up his knees and thighs (Gowers manoeuvre). Examination shows noticeably enlarged, firm calves (pseudohypertrophy) and markedly elevated serum creatine kinase.",
    "question": "The MAIN histological process responsible for his enlarged calves is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Myofiber hypertrophy followed by fat and fibrosis",
        "rationale": "In Duchenne muscular dystrophy (DMD), early calf enlargement (pseudohypertrophy) results initially from myofiber hypertrophy, followed by progressive replacement of degenerating muscle fibers by adipose tissue (fat) and endomysial fibrosis as degeneration outpaces repair."
      },
      {
        "letter": "B",
        "text": "Perifascicular oedema and capillary proliferation",
        "rationale": "Perifascicular atrophy and capillary dropout (not proliferation) are features of dermatomyositis."
      },
      {
        "letter": "C",
        "text": "Reactive osteoid deposition within muscle fascicles",
        "rationale": "Osteoid deposition does not occur in dystrophinopathy calf pseudohypertrophy."
      },
      {
        "letter": "D",
        "text": "Amyloid deposition within endomysial vessels",
        "rationale": "β-amyloid aggregates occur inside rimmed vacuoles in elderly inclusion body myositis, not calf pseudohypertrophy in DMD."
      }
    ],
    "clinicalPearl": "In DMD, calf pseudohypertrophy reflects initial myofiber hypertrophy progressively replaced by fat and endomysial fibrosis; serum CK is very high early but falls later as muscle mass is lost."
  },
  {
    "id": "msk_pat_l1_3_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely diagnosis is — Becker muscular dystrophy",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Ahmad, a 16-year-old boy, presents with slowly progressive proximal limb weakness that began in late childhood and recently developed dyspnoea from dilated cardiomyopathy. Genetic analysis identifies an in-frame deletion of exon 48 in the dystrophin gene on Xp21, and muscle biopsy shows reduced, patchy immunohistochemical staining for dystrophin.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Myasthenia gravis",
        "rationale": "Myasthenia gravis is an acquired NMJ autoantibody disorder without dystrophin gene mutations."
      },
      {
        "letter": "B",
        "text": "Becker muscular dystrophy",
        "rationale": "Becker muscular dystrophy (BMD) results from in-frame mutations (e.g., exon 48 deletion) producing truncated, partially functional dystrophin (patchy immunostaining), causing later onset, slower progression, near-normal lifespan, and prominent cardiac involvement."
      },
      {
        "letter": "C",
        "text": "Duchenne muscular dystrophy",
        "rationale": "DMD results from out-of-frame/nonsense mutations causing complete absence of dystrophin, onset by age 5, wheelchair dependence in teens, and death by early adulthood."
      },
      {
        "letter": "D",
        "text": "Inclusion body myositis",
        "rationale": "IBM is an acquired myopathy in older adults (>60 years) with distal finger/quadriceps weakness and rimmed vacuoles."
      }
    ],
    "clinicalPearl": "Out-of-frame Xp21 mutation → absent dystrophin = severe DMD; in-frame Xp21 mutation → truncated/patchy dystrophin = milder, slower BMD (watch for dominant cardiac involvement)."
  },
  {
    "id": "msk_pat_l1_3_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MAIN cellular consequence of DGC disruption during m — Sarcolemmal membrane tears with Ca²⁺ influ",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old boy with genetically confirmed Duchenne muscular dystrophy has complete absence of dystrophin on muscle biopsy. Dystrophin normally forms part of the dystrophin-glycoprotein complex (DGC) coupling the sarcolemma to the extracellular matrix (laminin-2) and intracellular actin cytoskeleton.",
    "question": "The MAIN cellular consequence of DGC disruption during muscle contraction is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Autoantibody complement fixation at ACh receptors",
        "rationale": "Autoantibody complement fixation at postsynaptic AChR is the pathogenesis of myasthenia gravis."
      },
      {
        "letter": "B",
        "text": "Blockade of presynaptic calcium influx at motor axons",
        "rationale": "Presynaptic Ca²⁺ influx blockade is not the defect in dystrophinopathies."
      },
      {
        "letter": "C",
        "text": "Sarcolemmal membrane tears with Ca²⁺ influx and protease activation",
        "rationale": "Without dystrophin stabilizing the sarcolemma, contraction causes transient membrane tears, allowing constant leakage/influx of Ca²⁺ into the myofiber, which activates intracellular proteases and disrupts cell signalling, leading to progressive myofiber necrosis and fibrosis."
      },
      {
        "letter": "D",
        "text": "Upregulation of MHC class I attracting CD8+ T cells",
        "rationale": "Upregulation of myofiber MHC class I with CD8+ cytotoxic T-cell infiltration is the pathogenesis of polymyositis."
      }
    ],
    "clinicalPearl": "Absent dystrophin destabilizes the DGC → contraction-induced sarcolemmal tears → Ca²⁺ influx → protease activation → progressive myofiber necrosis, fibrosis, and cardiomyopathy."
  },
  {
    "id": "msk_pat_l1_3_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely diagnosis is — Polymyositis",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Rohaya, a 45-year-old woman, presents with a 3-month history of progressive symmetrical weakness of her shoulders, hips, and thighs, causing difficulty climbing stairs and combing her hair. Physical examination confirms proximal muscle weakness with NO skin rash. Muscle biopsy reveals increased MHC class I expression on myofibers, myofiber necrosis, and predominantly endomysial inflammatory infiltrates composed of CD8+ cytotoxic T cells.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Dermatomyositis",
        "rationale": "Dermatomyositis features a skin rash, perivascular mononuclear infiltrates, capillary dropout, and perifascicular atrophy rather than predominantly endomysial CD8+ T-cell infiltrates without rash."
      },
      {
        "letter": "B",
        "text": "Inclusion body myositis",
        "rationale": "IBM affects adults >60 years with distal weakness (finger flexion, knee extension, ankle dorsiflexion) and rimmed vacuoles."
      },
      {
        "letter": "C",
        "text": "Becker muscular dystrophy",
        "rationale": "BMD is an X-linked inherited dystrophinopathy in males, not an adult female CD8+ T-cell–mediated inflammatory myopathy."
      },
      {
        "letter": "D",
        "text": "Polymyositis",
        "rationale": "Polymyositis is an autoimmune inflammatory myopathy affecting proximal muscles (shoulders, hips, thighs) without a skin rash, characterized by myofiber MHC class I upregulation and endomysial CD8+ cytotoxic T-cell infiltrates; treated with corticosteroids/immunosuppressants."
      }
    ],
    "clinicalPearl": "Proximal muscle weakness + NO skin rash + endomysial CD8+ cytotoxic T-cell infiltrates + increased myofiber MHC class I = Polymyositis."
  },
  {
    "id": "msk_pat_l1_3_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Select the SINGLE best answer. — Occult underlying malignancy",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Tan, a 56-year-old man, presents with progressive proximal muscle weakness, a characteristic skin rash, and dysphagia. Serum testing is positive for anti-Mi-2 autoantibodies, and muscle biopsy reveals perivascular mononuclear cell infiltrates, capillary \"dropout,\" endothelial tubuloreticular inclusions, and perifascicular myofiber damage. Because he is an adult with this diagnosis, the MOST important additional clinical evaluation to consider is screening for:",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Occult underlying malignancy",
        "rationale": "Dermatomyositis (anti-Mi-2, p155/p140 autoantibodies; type I interferon upregulation; perivascular infiltrates, capillary dropout, endothelial tubuloreticular inclusions, perifascicular damage) appears as an isolated entity in children but can manifest as a paraneoplastic disorder in adults, warranting malignancy screening."
      },
      {
        "letter": "B",
        "text": "X-linked Xp21 exon deletion",
        "rationale": "Xp21 deletions cause DMD/BMD, not dermatomyositis."
      },
      {
        "letter": "C",
        "text": "Anterior mediastinal thymoma",
        "rationale": "Thymoma (20%) and thymic hyperplasia (60%) are associated with myasthenia gravis, not dermatomyositis."
      },
      {
        "letter": "D",
        "text": "Vitamin D receptor polymorphism",
        "rationale": "Vitamin D receptor polymorphisms influence peak bone mass in osteoporosis and rickets, not dermatomyositis."
      }
    ],
    "clinicalPearl": "Dermatomyositis = perivascular infiltrates + capillary dropout + endothelial tubuloreticular inclusions + perifascicular atrophy; in adults, always think paraneoplastic malignancy\\!"
  },
  {
    "id": "msk_pat_l1_3_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely diagnosis is — Inclusion body myositis",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Lim, a 68-year-old retired engineer, presents with a 2-year history of slowly progressive weakness affecting finger flexion (difficulty gripping keys), knee extension, and ankle dorsiflexion, with minimal shoulder or hip weakness. He shows poor clinical response to oral corticosteroids. Muscle biopsy reveals chronic myopathic changes, mononuclear infiltrates, and characteristic rimmed vacuoles containing hyperphosphorylated tau, β-amyloid, and TDP-43 aggregates.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Dermatomyositis",
        "rationale": "Dermatomyositis causes proximal weakness with skin rash and perifascicular damage, not distal finger-flexion weakness with rimmed vacuoles."
      },
      {
        "letter": "B",
        "text": "Inclusion body myositis",
        "rationale": "Inclusion body myositis (IBM) is the most common inflammatory myopathy in adults >60 years, characteristically affecting finger flexion, knee extension, and ankle dorsiflexion, responding poorly to immunosuppressants, and showing rimmed vacuoles containing neurodegenerative-type protein aggregates (tau, β-amyloid, TDP-43)."
      },
      {
        "letter": "C",
        "text": "Myasthenia gravis",
        "rationale": "Myasthenia gravis presents with fatigable ocular/bulbar weakness and normal muscle biopsy without rimmed vacuoles."
      },
      {
        "letter": "D",
        "text": "Polymyositis",
        "rationale": "Polymyositis affects proximal shoulder/hip muscles, responds to corticosteroids, and lacks rimmed vacuoles."
      }
    ],
    "clinicalPearl": "Age >60 + finger flexion/knee extension/ankle dorsiflexion weakness + poor steroid response + rimmed vacuoles (tau, β-amyloid, TDP-43) = Inclusion Body Myositis (IBM)."
  },
  {
    "id": "msk_pat_l1_3_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MAIN hormonal and cytokine mechanism accelerating bo — Increased IL-1, IL-6, and TNF-α with incre",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Salmah, a 66-year-old postmenopausal woman, sustains a distal radius (Colles') fracture after a minor fall at home. A DEXA scan shows a T-score of −2.8, while her serum calcium, phosphate, and alkaline phosphatase are all within normal limits.",
    "question": "The MAIN hormonal and cytokine mechanism accelerating bone resorption after menopause is decreased oestrogen leading to:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Increased osteoblast replication with impaired osteoid mineralization",
        "rationale": "Impaired osteoid mineralization is the mechanism of osteomalacia/rickets, not osteoporosis."
      },
      {
        "letter": "B",
        "text": "Mutation in SQSTM1 with formation of 100-nuclei osteoclasts",
        "rationale": "SQSTM1 mutation with huge multinucleated osteoclasts (up to 100+ nuclei) is the pathogenesis of Paget disease of bone."
      },
      {
        "letter": "C",
        "text": "Increased IL-1, IL-6, and TNF-α with increased RANKL and decreased OPG",
        "rationale": "In postmenopausal osteoporosis, low oestrogen increases monocyte secretion of IL-1, IL-6, and TNF-α → ↑ RANKL and ↓ osteoprotegerin (OPG) → increased osteoclast recruitment/activity and reduced osteoclast apoptosis."
      },
      {
        "letter": "D",
        "text": "Decreased IL-1, IL-6, and TNF-α with increased OPG",
        "rationale": "Estrogen deficiency increases (not decreases) inflammatory cytokines and decreases (not increases) protective OPG."
      }
    ],
    "clinicalPearl": "Postmenopausal oestrogen loss → ↑ IL-1, IL-6, TNF-α → ↑ RANKL + ↓ OPG → unopposed osteoclast bone resorption."
  },
  {
    "id": "msk_pat_l1_3_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST accurate histological hallmark of osteoporosis  — Histologically normal bone decreased in qu",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Kassim, a 74-year-old man with progressive thoracic kyphosis and loss of height, undergoes vertebral evaluation after a spontaneous thoracic compression fracture. Histological examination of the vertebral body shows markedly thinned cortical bone and sparse, perforated horizontal trabeculae that have lost their interconnections, while the remaining lamellar bone architecture and mineralization appear entirely normal.",
    "question": "The MOST accurate histological hallmark of osteoporosis demonstrated here is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Replacement of marrow by fibrous tissue and giant osteoclasts",
        "rationale": "Marrow vascularity/fibrosis with abnormally large osteoclasts (up to 100+ nuclei) is characteristic of Paget disease, not osteoporosis."
      },
      {
        "letter": "B",
        "text": "Disorganized mosaic lamellar bone with prominent cement lines",
        "rationale": "A jigsaw-puzzle mosaic pattern of lamellar bone with prominent cement lines is the hallmark of Paget disease (sclerotic phase)."
      },
      {
        "letter": "C",
        "text": "Excessively thick uncalcified red osteoid seams",
        "rationale": "Excessively thick uncalcified osteoid covering normal-thickness trabeculae is the hallmark of osteomalacia."
      },
      {
        "letter": "D",
        "text": "Histologically normal bone decreased in quantity",
        "rationale": "The defining histological hallmark of osteoporosis is histologically normal bone (normal mineralization/lamellar quality) that is decreased in quantity (thinned cortices, sparse perforated trabeculae with loss of horizontal interconnections)."
      }
    ],
    "clinicalPearl": "Osteoporosis = normal bone quality, reduced bone quantity; Osteomalacia = reduced mineralization (excess osteoid); Paget disease = disorganized mosaic bone."
  },
  {
    "id": "msk_pat_l1_3_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The BEST explanation for the insensitivity of plain radi — 30% to 40% of bone mass",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Faridah, a 64-year-old woman recently diagnosed with osteoporosis by DEXA scan (T-score −2.6), asks why her plain lumbar spine X-ray performed 6 months ago showed no obvious abnormality.",
    "question": "The BEST explanation for the insensitivity of plain radiographs in early osteoporosis is that plain X-ray changes become visible only after loss of:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "30% to 40% of bone mass",
        "rationale": "Osteoporosis cannot be reliably detected early on plain radiographs because X-ray changes only become visible once 30% to 40% of bone mass is lost, whereas DEXA detects ~1% change."
      },
      {
        "letter": "B",
        "text": "1% to 5% of bone mass",
        "rationale": "A 1% change in bone mass is detectable by DEXA scan, not plain radiographs."
      },
      {
        "letter": "C",
        "text": "10% to 15% of bone mass",
        "rationale": "Plain radiographs cannot reliably detect 10–15% bone loss."
      },
      {
        "letter": "D",
        "text": "60% to 70% of bone mass",
        "rationale": "Waiting for 60–70% loss far exceeds the 30–40% radiographic threshold stated in the lecture."
      }
    ],
    "clinicalPearl": "DEXA scan detects ~1% bone loss (gold standard for screening/diagnosis), whereas plain X-ray misses osteoporosis until 30–40% of bone mass is already gone."
  },
  {
    "id": "msk_pat_l1_3_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST appropriate osteoanabolic agent described is — Parathyroid hormone analogue",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Aminah, a 71-year-old woman with severe postmenopausal osteoporosis and multiple vertebral compression fractures, is being reviewed for pharmacotherapy. Her specialist explains the difference between antiresorptive agents (bisphosphonates, calcitonin, oestrogen, denosumab) and an osteoanabolic agent that directly stimulates osteoblastic bone formation.",
    "question": "The MOST appropriate osteoanabolic agent described is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Calcitonin",
        "rationale": "Calcitonin is an antiresorptive agent, not an osteoanabolic agent."
      },
      {
        "letter": "B",
        "text": "Parathyroid hormone analogue",
        "rationale": "Parathyroid hormone (or a PTH analogue) given in appropriate amounts acts as an osteoanabolic agent that stimulates osteoblastic activity to build bone."
      },
      {
        "letter": "C",
        "text": "Denosumab",
        "rationale": "Denosumab is an antiresorptive agent (blocks osteoclast bone resorption), not an osteoanabolic agent."
      },
      {
        "letter": "D",
        "text": "Bisphosphonate",
        "rationale": "Bisphosphonates are antiresorptive agents that decrease osteoclast-mediated bone resorption."
      }
    ],
    "clinicalPearl": "Antiresorptives (bisphosphonates, calcitonin, oestrogen, denosumab) inhibit osteoclast resorption; PTH/analogues are osteoanabolic agents that stimulate osteoblasts."
  },
  {
    "id": "msk_pat_l1_3_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST characteristic serum biochemical profile in thi — Low/normal calcium, low phosphate, elevate",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 2-year-old toddler with poor dietary vitamin D intake and minimal sunlight exposure is brought to clinic for delayed walking and marked bowing of both legs. Physical examination reveals flattened occipital bones (craniotabes), frontal bossing, palpable beading at the costochondral junctions (rachitic rosary), anterior sternal protrusion (pigeon breast), and a Harrison groove.",
    "question": "The MOST characteristic serum biochemical profile in this child is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Normal calcium, normal phosphate, markedly elevated alkaline phosphatase",
        "rationale": "Isolated elevated ALP with normal calcium and normal phosphate is the classic biochemical profile of Paget disease of bone."
      },
      {
        "letter": "B",
        "text": "Elevated calcium, elevated phosphate, normal alkaline phosphatase",
        "rationale": "Vitamin D deficiency does not cause hypercalcaemia and hyperphosphataemia."
      },
      {
        "letter": "C",
        "text": "Low/normal calcium, low phosphate, elevated alkaline phosphatase",
        "rationale": "In vitamin D deficiency (rickets/osteomalacia), secondary PTH release restores serum calcium toward low/normal while increasing renal phosphate excretion (low phosphate), and compensatory osteoblast activity produces elevated serum alkaline phosphatase (with low/normal vitamin D)."
      },
      {
        "letter": "D",
        "text": "Normal calcium, normal phosphate, normal alkaline phosphatase",
        "rationale": "Normal calcium, phosphate, and ALP is the classic biochemical profile of uncomplicated postmenopausal/senile osteoporosis."
      }
    ],
    "clinicalPearl": "Know the 3 classic bone biochemistry profiles: Osteoporosis = all normal; Rickets/Osteomalacia = ↓/N Ca²⁺, ↓ PO4³⁻, ↑ ALP; Paget disease = N Ca²⁺, N PO4³⁻, ↑↑ ALP."
  },
  {
    "id": "msk_pat_l1_3_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely diagnosis is — Osteomalacia",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Zainab, a 42-year-old woman with chronic intestinal malabsorption and minimal sun exposure, presents with diffuse deep bone pain and a femoral neck microfracture. Plain X-ray shows osteopenia with radiolucent bands, and bone histology reveals trabeculae of normal thickness whose central core is calcified, but whose surfaces are covered by excessively thick, unmineralized red osteoid seams.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Osteoporosis",
        "rationale": "Osteoporosis shows thinned, sparse trabeculae with normal mineralization (no excess uncalcified osteoid)."
      },
      {
        "letter": "B",
        "text": "Paget disease of bone",
        "rationale": "Paget disease shows giant osteoclasts and a disorganized mosaic pattern of lamellar bone."
      },
      {
        "letter": "C",
        "text": "Rickets",
        "rationale": "Rickets occurs only in children with open growth plates (epiphyseal plates), not in a 42-year-old adult."
      },
      {
        "letter": "D",
        "text": "Osteomalacia",
        "rationale": "Osteomalacia (\"softening of the bones\") is inadequate mineralization of osteoid matrix in mature adult bone (normal-thickness trabeculae covered by thick uncalcified osteoid seams), predisposing vertebral bodies and femoral necks to pain and microfractures."
      }
    ],
    "clinicalPearl": "Rickets = defective mineralization at open growth plates in children; Osteomalacia = thick uncalcified osteoid seams on mature adult bone causing bone pain and femoral/vertebral microfractures."
  },
  {
    "id": "msk_pat_l1_3_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely diagnosis is — Paget disease of bone",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 69-year-old man presents with progressive enlargement of his skull—finding it increasingly heavy to hold his head erect (leontiasis ossea)—along with bowing of his right tibia and localized bone pain. Laboratory investigations show markedly elevated serum alkaline phosphatase with completely normal serum calcium and phosphorus. Bone biopsy demonstrates thickened lamellar bone arranged in a disorganized jigsaw-puzzle \"mosaic pattern\" joined by unusually prominent cement lines.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Paget disease of bone",
        "rationale": "Paget disease of bone (late adulthood, M > F, linked to SQSTM1 mutations → ↑ NF-κB → ↑ osteoclast activity) classically presents with skull enlargement (leontiasis ossea), bowed weight-bearing bones, isolated ↑ ALP with normal Ca²⁺/PO4³⁻, and the pathognomonic sclerotic-phase mosaic pattern of lamellar bone."
      },
      {
        "letter": "B",
        "text": "Osteoporosis",
        "rationale": "Osteoporosis shows thinned, normal lamellar bone and normal serum alkaline phosphatase."
      },
      {
        "letter": "C",
        "text": "Primary hyperparathyroidism",
        "rationale": "Primary hyperparathyroidism causes hypercalcaemia rather than normal serum calcium with mosaic bone."
      },
      {
        "letter": "D",
        "text": "Osteomalacia",
        "rationale": "Osteomalacia shows thick uncalcified osteoid seams and low serum phosphate, not mosaic lamellar bone with normal phosphate."
      }
    ],
    "clinicalPearl": "Late-adulthood skull enlargement (leontiasis ossea) + bowed tibia + isolated ↑ ALP (normal Ca²⁺ & PO4³⁻) + jigsaw-puzzle mosaic bone = Paget disease of bone."
  },
  {
    "id": "msk_pat_l1_3_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "The MOST likely cardiovascular complication of his sever — High-output heart failure",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 74-year-old man with severe polyostotic Paget disease involving his pelvis, lumbar spine, and both femora notices that the skin overlying his bowed right tibia feels noticeably warm to the touch. Over the past 3 months, he has developed progressive exertional dyspnoea, orthopnoea, and bilateral ankle oedema.",
    "question": "The MOST likely cardiovascular complication of his severe polyostotic Paget disease is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pulmonary thromboembolism",
        "rationale": "Pulmonary embolism is highlighted as a common complication of osteoporotic fractures rather than hypervascular polyostotic Paget disease."
      },
      {
        "letter": "B",
        "text": "High-output heart failure",
        "rationale": "Pagetic bone marrow develops marked hypervascularity (warming the overlying skin); in severe polyostotic disease, the markedly increased bone blood flow leads to high-output heart failure or exacerbation of underlying heart disease."
      },
      {
        "letter": "C",
        "text": "Constrictive pericarditis",
        "rationale": "Constrictive pericarditis is not a complication of pagetic bone hypervascularity."
      },
      {
        "letter": "D",
        "text": "Infective endocarditis",
        "rationale": "Infective endocarditis is not a direct complication of Paget disease."
      }
    ],
    "clinicalPearl": "Hypervascular pagetic bone warms overlying skin and, in severe polyostotic disease, can precipitate high-output heart failure (other key complications: chalk-stick fractures, platybasia, <1% secondary osteosarcoma)."
  },
  {
    "id": "msk_pat_l1_3_seq_1",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Myasthenia Gravis (L1)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 32-year-old woman presents with progressive bilateral ptosis and diplopia that worsen in the evening and improve after resting.\n(a) Explain the autoimmune pathogenesis of myasthenia gravis, including the role of thymic abnormalities and why muscle weakness worsens with activity and improves with rest. (3 M)\n(b) State THREE (3) characteristic clinical signs (1.5 M) and THREE (3) complications of myasthenia gravis (1.5 M).",
    "totalMarks": 8.5,
    "modelAnswer": "(a) Pathogenesis, thymic role & fatigability (3 M):\nAutoantibody mechanism (1 M): Caused by autoantibodies binding and blocking postsynaptic acetylcholine receptors (AChR) at the neuromuscular junction → (1) aggregation and degradation of AChR and (2) postsynaptic membrane damage via complement fixation. (1 M)\nRole of thymic abnormalities (1 M): 60% of cases are associated with thymic hyperplasia (reactive intrathymic B-cell hyperplasia) and 20% with thymoma → these thymic lesions disturb self-tolerance, promoting generation of autoreactive T and B cells. (1 M)\nActivity worsening / rest improvement (1 M): Reduced functional AChRs diminish the muscle's ability to receive chemical signals during repetitive stimulation (fatigability); resting allows affected muscles time to recharge/repolarize and restore contraction. (1 M)\n(b) Clinical signs & complications (3 M):\nClinical signs (0.5 M each, max 1.5 M — accept any 3):\nPtosis (drooping eyelids)\nDiplopia / dysconjugate gaze / eye closure weakness\nFacial weakness (weakness of smile / \"hanging jaw sign\")\nSlurred speech / neck flexion weakness / fatigability on repetitive use (e.g., Simpson upward-gaze test)\nComplications (0.5 M each, max 1.5 M — accept any 3):\n1. Myasthenic crisis (respiratory muscle weakness → respiratory failure) (0.5 M)\n2. Myocarditis (0.5 M)\n3. Aspiration pneumonia (0.5 M)",
    "rubric": [
      {
        "id": "msk_pat_l1_3_seq_1_r1",
        "label": "Autoantibody mechanism : Caused by autoantibodies binding and blocking postsynaptic acetylcholine receptors (AChR) at the neuromuscular junc",
        "marks": 1,
        "keywords": [
          "autoantibody",
          "mechanism",
          "caused",
          "autoantibodies",
          "binding",
          "blocking"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r2",
        "label": "Role of thymic abnormalities : 60% of cases are associated with thymic hyperplasia (reactive intrathymic B-cell hyperplasia) and 20% with th",
        "marks": 1,
        "keywords": [
          "role",
          "thymic",
          "abnormalities",
          "cases",
          "associated",
          "hyperplasia"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r3",
        "label": "Activity worsening / rest improvement : Reduced functional AChRs diminish the muscle's ability to receive chemical signals during repetitive",
        "marks": 1,
        "keywords": [
          "activity",
          "worsening",
          "rest",
          "improvement",
          "reduced",
          "functional"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r4",
        "label": "Ptosis (drooping eyelids)",
        "marks": 1,
        "keywords": [
          "ptosis"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r5",
        "label": "Diplopia / dysconjugate gaze / eye closure weakness",
        "marks": 1,
        "keywords": [
          "diplopia",
          "dysconjugate",
          "gaze",
          "closure",
          "weakness"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r6",
        "label": "Facial weakness (weakness of smile / \"hanging jaw sign\")",
        "marks": 1,
        "keywords": [
          "facial",
          "weakness"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r7",
        "label": "Slurred speech / neck flexion weakness / fatigability on repetitive use (e.g., Simpson upward-gaze test)",
        "marks": 1,
        "keywords": [
          "slurred",
          "speech",
          "neck",
          "flexion",
          "weakness",
          "fatigability"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r8",
        "label": "1. Myasthenic crisis (respiratory muscle weakness → respiratory failure)",
        "marks": 0.5,
        "keywords": [
          "myasthenic",
          "crisis"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r9",
        "label": "2. Myocarditis",
        "marks": 0.5,
        "keywords": [
          "myocarditis"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_1_r10",
        "label": "3. Aspiration pneumonia",
        "marks": 0.5,
        "keywords": [
          "aspiration",
          "pneumonia"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Duchenne vs. Becker Muscular Dystrophy (L1)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the normal function of the dystrophin-glycoprotein complex (DGC) and how absence of dystrophin leads to myofiber necrosis and calf pseudohypertrophy in Duchenne muscular dystrophy (DMD). (3 M)\n(b) Differentiate between DMD and Becker muscular dystrophy (BMD) with respect to genetic mutation type, dystrophin immunostaining, and clinical course/prognosis. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) DGC function, myofiber necrosis & pseudohypertrophy (3 M):\nNormal DGC function (1 M): Couples the sarcolemma (cell membrane) to extracellular matrix proteins (laminin-2) and intracellular actin cytoskeleton, stabilizing the muscle cell during contraction and mediating intracellular signalling (via dystroglycans, sarcoglycans, nNOS, syntrophin, caveolin). (1 M)\nMechanism of myofiber necrosis (1 M): Absence of dystrophin makes the sarcolemma vulnerable to transient membrane tears during contraction → constant Ca²⁺ influx/leakage into the myofiber → activates proteases and disrupts signalling → myofiber degeneration/necrosis that outpaces repair. (1 M)\nCalf pseudohypertrophy (1 M): Early calf enlargement begins as myofiber hypertrophy, and as fibers progressively degenerate, muscle tissue is replaced by adipose tissue (fat) and endomysial fibrosis. (1 M)\n(b) DMD vs. BMD comparison (3 M):\nGenetic mutation type (1 M): Both affect the Xp21 dystrophin gene (X-linked recessive); DMD: out-of-frame deletion/duplication or nonsense mutation (premature stop) (0.5 M) vs. BMD: in-frame deletion/duplication or missense mutation (0.5 M).\nDystrophin immunostaining (1 M): DMD: Complete absence of membrane-associated dystrophin (0.5 M) vs. BMD: Reduced/altered (truncated, partially functional) dystrophin showing patchy staining (0.5 M).\nClinical course & prognosis (1 M): DMD: Evident by age 5, wheelchair-bound by teens, death by early adulthood (respiratory insufficiency, pneumonia, cardiac decompensation) (0.5 M) vs. BMD: Later onset (late childhood/adolescence), slower progression, near-normal lifespan (though cardiac involvement may dominate) (0.5 M).",
    "rubric": [
      {
        "id": "msk_pat_l1_3_seq_2_r1",
        "label": "Normal DGC function : Couples the sarcolemma (cell membrane) to extracellular matrix proteins (laminin-2) and intracellular actin cytoskelet",
        "marks": 1,
        "keywords": [
          "normal",
          "function",
          "couples",
          "sarcolemma",
          "extracellular",
          "matrix"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_2_r2",
        "label": "Mechanism of myofiber necrosis : Absence of dystrophin makes the sarcolemma vulnerable to transient membrane tears during contraction → cons",
        "marks": 1,
        "keywords": [
          "mechanism",
          "myofiber",
          "necrosis",
          "absence",
          "dystrophin",
          "makes"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_2_r3",
        "label": "Calf pseudohypertrophy : Early calf enlargement begins as myofiber hypertrophy, and as fibers progressively degenerate, muscle tissue is rep",
        "marks": 1,
        "keywords": [
          "calf",
          "pseudohypertrophy",
          "early",
          "enlargement",
          "begins",
          "myofiber"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_2_r4",
        "label": "Genetic mutation type : Both affect the Xp21 dystrophin gene (X-linked recessive); DMD: out-of-frame deletion/duplication or nonsense mutati",
        "marks": 1,
        "keywords": [
          "genetic",
          "mutation",
          "type",
          "affect",
          "xp21",
          "dystrophin"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_2_r5",
        "label": "Dystrophin immunostaining : DMD: Complete absence of membrane-associated dystrophin vs. BMD: Reduced/altered (truncated, partially functiona",
        "marks": 1,
        "keywords": [
          "dystrophin",
          "immunostaining",
          "complete",
          "absence",
          "membrane-associated",
          "reduced"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_2_r6",
        "label": "Clinical course & prognosis : DMD: Evident by age 5, wheelchair-bound by teens, death by early adulthood (respiratory insufficiency, pneumon",
        "marks": 1,
        "keywords": [
          "clinical",
          "course",
          "prognosis",
          "evident",
          "wheelchair-bound",
          "teens"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Inflammatory Myopathies (L1)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Compare and contrast polymyositis, dermatomyositis, and inclusion body myositis (IBM) with respect to:\n(a) Clinical muscle distribution and notable systemic/age associations (2 M)\n(b) Key histological/microscopic hallmarks (3 M)\n(c) Response to immunosuppressive therapy (1 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Clinical distribution & associations (2 M):\nPolymyositis: Affects proximal muscles (shoulders, hips, thighs) with NO skin rash. (0.5 M)\nDermatomyositis: Commonest inflammatory myopathy in children (isolated) and may present as a paraneoplastic disorder in adults (with skin rash ± joints, oesophagus, lungs, heart; anti-Mi-2, p155/p140 autoantibodies). (0.75 M)\nInclusion body myositis (IBM): Commonest inflammatory myopathy in >60 years; characteristic progressive distal/asymmetric weakness of finger flexion, knee extension, and ankle dorsiflexion (less proximal shoulder/hip involvement). (0.75 M)\n(b) Key histological hallmarks (3 M):\nPolymyositis (1 M): Increased MHC class I expression on myofibers + predominantly endomysial inflammatory infiltrates containing CD8+ cytotoxic T cells + myofiber necrosis. (1 M)\nDermatomyositis (1 M): Perivascular mononuclear cell infiltrates, capillary \"dropout\", endothelial tubuloreticular inclusions, and perifascicular / paraseptal myofiber damage (upregulation of Type I interferon–induced gene products). (1 M)\nInclusion body myositis (1 M): Presence of rimmed vacuoles containing neurodegenerative protein aggregates (hyperphosphorylated tau, β-amyloid, TDP-43), plus chronic myopathic changes, mononuclear infiltrates, endomysial fibrosis, and fatty replacement. (1 M)\n(c) Response to immunosuppressive therapy (1 M):\nPolymyositis & Dermatomyositis: Respond to corticosteroids or other immunosuppressive agents. (0.5 M)\nInclusion body myositis (IBM): Generally does NOT respond well to immunosuppressive agents (suggesting a degenerative disorder of ageing with secondary inflammation). (0.5 M)",
    "rubric": [
      {
        "id": "msk_pat_l1_3_seq_3_r1",
        "label": "Polymyositis: Affects proximal muscles (shoulders, hips, thighs) with NO skin rash.",
        "marks": 0.5,
        "keywords": [
          "polymyositis",
          "affects",
          "proximal",
          "muscles",
          "skin",
          "rash"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r2",
        "label": "Dermatomyositis: Commonest inflammatory myopathy in children (isolated) and may present as a paraneoplastic disorder in adults (with skin ra",
        "marks": 0.75,
        "keywords": [
          "dermatomyositis",
          "commonest",
          "inflammatory",
          "myopathy",
          "children",
          "present"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r3",
        "label": "Inclusion body myositis (IBM): Commonest inflammatory myopathy in >60 years; characteristic progressive distal/asymmetric weakness of finger",
        "marks": 0.75,
        "keywords": [
          "inclusion",
          "body",
          "myositis",
          "commonest",
          "inflammatory",
          "myopathy"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r4",
        "label": "Polymyositis : Increased MHC class I expression on myofibers + predominantly endomysial inflammatory infiltrates containing CD8+ cytotoxic T",
        "marks": 1,
        "keywords": [
          "polymyositis",
          "increased",
          "class",
          "expression",
          "myofibers",
          "predominantly"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r5",
        "label": "Dermatomyositis : Perivascular mononuclear cell infiltrates, capillary \"dropout\", endothelial tubuloreticular inclusions, and perifascicular",
        "marks": 1,
        "keywords": [
          "dermatomyositis",
          "perivascular",
          "mononuclear",
          "cell",
          "infiltrates",
          "capillary"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r6",
        "label": "Inclusion body myositis : Presence of rimmed vacuoles containing neurodegenerative protein aggregates (hyperphosphorylated tau, β-amyloid, T",
        "marks": 1,
        "keywords": [
          "inclusion",
          "body",
          "myositis",
          "presence",
          "rimmed",
          "vacuoles"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r7",
        "label": "Polymyositis & Dermatomyositis: Respond to corticosteroids or other immunosuppressive agents.",
        "marks": 0.5,
        "keywords": [
          "polymyositis",
          "dermatomyositis",
          "respond",
          "corticosteroids",
          "other",
          "immunosuppressive"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_3_r8",
        "label": "Inclusion body myositis (IBM): Generally does NOT respond well to immunosuppressive agents (suggesting a degenerative disorder of ageing wit",
        "marks": 0.5,
        "keywords": [
          "inclusion",
          "body",
          "myositis",
          "generally",
          "does",
          "respond"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Pathogenesis of Osteoporosis vs. Osteomalacia/Rickets (L3)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the pathogenesis of postmenopausal osteoporosis and senile osteoporosis, highlighting the roles of oestrogen, RANKL/OPG, and ageing osteoblasts. (3 M)\n(b) Explain how vitamin D deficiency causes secondary hyperparathyroidism, hypophosphataemia, and defective bone mineralization in rickets/osteomalacia. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Pathogenesis of primary osteoporosis (3 M):\nPostmenopausal osteoporosis (1.5 M): Oestrogen deficiency increases monocyte secretion of inflammatory cytokines (IL-1, IL-6, TNF-α) (0.5 M) → ↑ RANKL expression and ↓ osteoprotegerin (OPG) (0.5 M) → ↑ osteoclast recruitment/activity and prevention of osteoclast apoptosis (compensatory osteoblast activity is inadequate) (0.5 M).\nSenile osteoporosis (1.5 M): Advancing age causes ↓ replicative activity of osteoprogenitor cells and ↓ synthetic activity of osteoblasts (0.5 M), ↓ biologic activity of matrix-bound growth factors (0.5 M), and reduced physical activity while osteoclasts retain youthful vigour → net bone loss (~0.7%/year) (0.5 M).\n(b) Pathogenesis of rickets / osteomalacia (3 M):\nVitamin D deficiency → hypocalcaemia: Decreased active 1,25-(OH)2D reduces intestinal Ca²⁺/PO4³⁻ absorption and renal distal tubular Ca²⁺ reabsorption → tendency to hypocalcaemia. (1 M)\nSecondary PTH release: Low serum Ca²⁺ stimulates parathyroid hormone (PTH) release → mobilizes Ca²⁺ from bone, ↓ renal Ca²⁺ excretion, activates renal α-1-hydroxylase, and ↑ renal excretion of phosphate. (1 M)\nDefective mineralization: Serum Ca²⁺ is restored to near-normal, but hypophosphataemia persists (↓ Ca × P product) → impaired mineralization of osteoid matrix and epiphyseal cartilage → excess unmineralized osteoid (rickets in children's growth plates; osteomalacia in mature adult bone). (1 M)",
    "rubric": [
      {
        "id": "msk_pat_l1_3_seq_4_r1",
        "label": "Postmenopausal osteoporosis : Oestrogen deficiency increases monocyte secretion of inflammatory cytokines (IL-1, IL-6, TNF-α) → ↑ RANKL expr",
        "marks": 1.5,
        "keywords": [
          "postmenopausal",
          "osteoporosis",
          "oestrogen",
          "deficiency",
          "increases",
          "monocyte"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_4_r2",
        "label": "Senile osteoporosis : Advancing age causes ↓ replicative activity of osteoprogenitor cells and ↓ synthetic activity of osteoblasts , ↓ biolo",
        "marks": 1.5,
        "keywords": [
          "senile",
          "osteoporosis",
          "advancing",
          "causes",
          "replicative",
          "activity"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_4_r3",
        "label": "Vitamin D deficiency → hypocalcaemia: Decreased active 1,25-(OH)2D reduces intestinal Ca²⁺/PO4³⁻ absorption and renal distal tubular Ca²⁺ re",
        "marks": 1,
        "keywords": [
          "vitamin",
          "deficiency",
          "hypocalcaemia",
          "decreased",
          "active",
          "reduces"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_4_r4",
        "label": "Secondary PTH release: Low serum Ca²⁺ stimulates parathyroid hormone (PTH) release → mobilizes Ca²⁺ from bone, ↓ renal Ca²⁺ excretion, activ",
        "marks": 1,
        "keywords": [
          "secondary",
          "release",
          "serum",
          "stimulates",
          "parathyroid",
          "hormone"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_4_r5",
        "label": "Defective mineralization: Serum Ca²⁺ is restored to near-normal, but hypophosphataemia persists (↓ Ca × P product) → impaired mineralization",
        "marks": 1,
        "keywords": [
          "defective",
          "mineralization",
          "serum",
          "restored",
          "near-normal",
          "hypophosphataemia"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l1_3_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l1-l3-non-neoplastic-skeletal-muscle-bone-diseas",
    "lectureTitle": "L1 & L3: Non-Neoplastic Skeletal Muscle & Bone Diseases",
    "title": "Paget Disease of the Bone (L3)",
    "sourceTag": "UiTM MSK · PAT L1, L3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the THREE (3) sequential histological phases of Paget disease of the bone, highlighting the diagnostic hallmark of the final phase. (3 M)\n(b) State FOUR (4) clinical manifestations or complications of Paget disease (2 M) and state its characteristic serum biochemical profile (1 M).",
    "totalMarks": 11,
    "modelAnswer": "(a) Three sequential phases of Paget disease (3 M):\n1. Initial osteolytic phase (1 M): Markedly increased bone resorption with abnormally large, numerous osteoclasts (may have 100 or more nuclei) and resorption pits. (1 M)\n2. Mixed osteolytic–osteoblastic phase (1 M): Osteoclasts persist while bone surfaces become lined by prominent osteoblasts forming new bone, and the marrow becomes highly vascularized with fibrous tissue. (1 M)\n3. Final burned-out (quiescent) osteosclerotic phase (1 M): Bone resorption declines leaving hard, thickened, structurally unstable bone showing the pathognomonic \"mosaic pattern\" of lamellar bone (jigsaw-puzzle appearance produced by unusually prominent cement lines joining haphazardly oriented lamellar bone units). (1 M)\n(b) Clinical manifestations/complications & biochemical profile (3 M):\nClinical manifestations / complications (0.5 M each, max 2 M — accept any 4):\nLocalized bone pain (microfractures or nerve root compression)\nLeontiasis ossea (\"lion face\") / heavy enlarged cranium\nPlatybasia (skull base invagination compressing posterior fossa)\nChalk-stick fractures (femoral shaft/subtrochanteric) or vertebral compression fractures / kyphosis\nBowing of weight-bearing long bones (tibia/femur)\nHigh-output heart failure (in severe polyostotic disease due to hypervascularity; warm overlying skin)\nSecondary osteosarcoma (<1% of cases)\nCharacteristic biochemical profile (1 M): Elevated serum alkaline phosphatase (ALP) (0.5 M) with normal serum calcium and phosphorus (0.5 M).",
    "rubric": [
      {
        "id": "msk_pat_l1_3_seq_5_r1",
        "label": "1. Initial osteolytic phase : Markedly increased bone resorption with abnormally large, numerous osteoclasts (may have 100 or more nuclei) a",
        "marks": 1,
        "keywords": [
          "initial",
          "osteolytic",
          "phase",
          "markedly",
          "increased",
          "bone"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r2",
        "label": "2. Mixed osteolytic–osteoblastic phase : Osteoclasts persist while bone surfaces become lined by prominent osteoblasts forming new bone, and",
        "marks": 1,
        "keywords": [
          "mixed",
          "osteolytic",
          "osteoblastic",
          "phase",
          "osteoclasts",
          "persist"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r3",
        "label": "3. Final burned-out (quiescent) osteosclerotic phase : Bone resorption declines leaving hard, thickened, structurally unstable bone showing ",
        "marks": 1,
        "keywords": [
          "final",
          "burned-out",
          "osteosclerotic",
          "phase",
          "bone",
          "resorption"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r4",
        "label": "Localized bone pain (microfractures or nerve root compression)",
        "marks": 1,
        "keywords": [
          "localized",
          "bone",
          "pain"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r5",
        "label": "Leontiasis ossea (\"lion face\") / heavy enlarged cranium",
        "marks": 1,
        "keywords": [
          "leontiasis",
          "ossea",
          "heavy",
          "enlarged",
          "cranium"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r6",
        "label": "Platybasia (skull base invagination compressing posterior fossa)",
        "marks": 1,
        "keywords": [
          "platybasia"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r7",
        "label": "Chalk-stick fractures (femoral shaft/subtrochanteric) or vertebral compression fractures / kyphosis",
        "marks": 1,
        "keywords": [
          "chalk-stick",
          "fractures",
          "vertebral",
          "compression",
          "kyphosis"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r8",
        "label": "Bowing of weight-bearing long bones (tibia/femur)",
        "marks": 1,
        "keywords": [
          "bowing",
          "weight-bearing",
          "long",
          "bones"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r9",
        "label": "High-output heart failure (in severe polyostotic disease due to hypervascularity; warm overlying skin)",
        "marks": 1,
        "keywords": [
          "high-output",
          "heart",
          "failure"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r10",
        "label": "Secondary osteosarcoma (<1% of cases)",
        "marks": 1,
        "keywords": [
          "secondary",
          "osteosarcoma"
        ]
      },
      {
        "id": "msk_pat_l1_3_seq_5_r11",
        "label": "Characteristic biochemical profile : Elevated serum alkaline phosphatase (ALP) with normal serum calcium and phosphorus",
        "marks": 1,
        "keywords": [
          "characteristic",
          "biochemical",
          "profile",
          "elevated",
          "serum",
          "alkaline"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Osteoarthritis vs. Rheumatoid Arthritis (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding osteoarthritis (OA) and rheumatoid arthritis (RA):",
    "statements": [
      {
        "id": "msk_pat_l2_6_mtf_1_a",
        "label": "A",
        "text": "Osteoarthritis is the most common type of joint disease and characteristically progresses to bony ankylosis (joint fusion).",
        "isTrue": false,
        "trapWord": "progresses to bony ankylosis (joint fusion)",
        "rationale": "Osteoarthritis shows NO ankylosis; fibrous and bony ankylosis are classic features of rheumatoid arthritis (and severe chronic tophaceous gout)."
      },
      {
        "id": "msk_pat_l2_6_mtf_1_b",
        "label": "B",
        "text": "Osteophytes impinging on spinal foramina in osteoarthritis can cause cervical or lumbar nerve root compression and radicular pain.",
        "isTrue": true,
        "rationale": "Peripheral osteophytes at spinal foramina can compress cervical and lumbar nerve roots, producing radicular pain and muscle spasms."
      },
      {
        "id": "msk_pat_l2_6_mtf_1_c",
        "label": "C",
        "text": "Rheumatoid arthritis is three times more common in women than men and peaks in the second to fourth decades of life.",
        "isTrue": true,
        "rationale": "RA is an autoimmune non-suppurative proliferative synovitis that is 3× more common in females and peaks in the 2nd–4th decades (50% inherited genetic susceptibility)."
      },
      {
        "id": "msk_pat_l2_6_mtf_1_d",
        "label": "D",
        "text": "Rheumatoid arthritis typically involves the lumbosacral spine and hips early while sparing the metacarpophalangeal joints.",
        "isTrue": false,
        "trapWord": "lumbosacral spine and hips early",
        "rationale": ", \"sparing the metacarpophalangeal joints\". RA classically starts symmetrically in small joints of the hands (MCP and PIP) and feet, while the lumbosacral region and hips are usually spared."
      },
      {
        "id": "msk_pat_l2_6_mtf_1_e",
        "label": "E",
        "text": "Systemic amyloidosis is a long-term complication occurring in 5% to 10% of patients with rheumatoid arthritis.",
        "isTrue": true,
        "rationale": "Long-term complications of RA include systemic amyloidosis (5–10% of patients) and opportunistic infections in patients on anti-TNF or immunosuppressive therapy."
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Crystal-Induced & Infectious Arthritis (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding crystal-induced and infectious arthritis:",
    "statements": [
      {
        "id": "msk_pat_l2_6_mtf_2_a",
        "label": "A",
        "text": "Hyperuricaemia (plasma urate >6.8 mg/dL) is necessary, but not sufficient on its own, for the development of gout.",
        "isTrue": true,
        "rationale": "Plasma urate >6.8 mg/dL is required for MSU crystallization, but many hyperuricaemic individuals never develop clinical gout (usually appears after 20–30 years of hyperuricaemia)."
      },
      {
        "id": "msk_pat_l2_6_mtf_2_b",
        "label": "B",
        "text": "Monosodium urate (MSU) crystals in acute gout are rhomboid-shaped and positively birefringent under polarized light.",
        "isTrue": false,
        "trapWord": "rhomboid-shaped",
        "rationale": ", \"positively birefringent\". MSU crystals in gout are long, slender, needle-shaped, and negatively birefringent; rhomboid, positively birefringent crystals are characteristic of calcium pyrophosphate dihydrate (CPPD / pseudogout)."
      },
      {
        "id": "msk_pat_l2_6_mtf_2_c",
        "label": "C",
        "text": "Tophi are the hallmark of gout and consist of large aggregations of urate crystals surrounded by foreign-body giant cells, macrophages, and lymphocytes.",
        "isTrue": true,
        "rationale": "Tophi (hallmark of gout) are acellular amorphous pale eosinophilic urate aggregates encircled by foreign-body giant cells, histiocytes/macrophages, and lymphocytes."
      },
      {
        "id": "msk_pat_l2_6_mtf_2_d",
        "label": "D",
        "text": "Individuals with sickle cell disease are particularly prone to Salmonella suppurative arthritis.",
        "isTrue": true,
        "rationale": "Salmonella suppurative arthritis occurs at any age and particularly predisposes patients with sickle cell disease."
      },
      {
        "id": "msk_pat_l2_6_mtf_2_e",
        "label": "E",
        "text": "Lyme arthritis is caused by the spirochaete Borrelia burgdorferi, transmitted by deer ticks.",
        "isTrue": true,
        "rationale": "Lyme arthritis is caused by Borrelia burgdorferi transmitted via deer ticks."
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Juvenile Idiopathic Arthritis & Seronegative Spondyloarthropathies (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding juvenile idiopathic arthritis (JIA) and seronegative spondyloarthropathies:",
    "statements": [
      {
        "id": "msk_pat_l2_6_mtf_3_a",
        "label": "A",
        "text": "Juvenile idiopathic arthritis (JIA) is defined as arthritis beginning before age 16 and persisting for at least 6 weeks.",
        "isTrue": true,
        "rationale": "JIA begins before age 16 and persists ≥6 weeks, sharing Th1/Th17 cytokine pathogenesis (IL-1, IL-17, TNF, IFN-γ) with adult RA."
      },
      {
        "id": "msk_pat_l2_6_mtf_3_b",
        "label": "B",
        "text": "Compared to adult RA, JIA more commonly presents with rheumatoid nodules and positive rheumatoid factor rather than ANA seropositivity.",
        "isTrue": false,
        "trapWord": "rheumatoid nodules and positive rheumatoid factor",
        "rationale": "Compared to adult RA, JIA has absent rheumatoid nodules and absent rheumatoid factor, while ANA seropositivity is common (with more frequent oligoarthritis, large-joint involvement, and systemic disease)."
      },
      {
        "id": "msk_pat_l2_6_mtf_3_c",
        "label": "C",
        "text": "Seronegative spondyloarthropathies involve ligamentous attachments (entheses) rather than synovium, affect sacroiliac joints, lack rheumatoid factor, and are associated with HLA-B27.",
        "isTrue": true,
        "rationale": "All four defining features of seronegative spondyloarthropathies (ankylosing spondylitis, reactive arthritis, enteritis-associated arthritis, psoriatic arthritis) are accurate."
      },
      {
        "id": "msk_pat_l2_6_mtf_3_d",
        "label": "D",
        "text": "Reactive arthritis is classically defined by the triad of arthritis, non-gonococcal urethritis or cervicitis, and conjunctivitis.",
        "isTrue": true,
        "rationale": "Reactive arthritis presents with the classic triad following prior Chlamydia (GU) or Shigella/Salmonella/Yersinia/Campylobacter (GI) infection."
      },
      {
        "id": "msk_pat_l2_6_mtf_3_e",
        "label": "E",
        "text": "Psoriatic arthritis classically affects distal interphalangeal (DIP) joints asymmetrically, producing the \"pencil-in-cup\" deformity and dactylitis.",
        "isTrue": true,
        "rationale": "Psoriatic arthritis affects DIP joints asymmetrically in >50% of patients (\"pencil-in-cup\" X-ray deformity), with nail pitting, sausage digits (dactylitis), and Achilles tendinitis."
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Types & Complications of Fractures (L2)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding fracture classification and complications:",
    "statements": [
      {
        "id": "msk_pat_l2_6_mtf_4_a",
        "label": "A",
        "text": "A greenstick fracture extends only partially through soft infant bone, causing bending without complete fracturing.",
        "isTrue": true,
        "rationale": "Greenstick fractures are incomplete fractures common in infants/children where soft bone bends without breaking completely through."
      },
      {
        "id": "msk_pat_l2_6_mtf_4_b",
        "label": "B",
        "text": "A comminuted fracture is defined as a clean break producing exactly two bone fragments that pierce through the skin.",
        "isTrue": false,
        "trapWord": "exactly two bone fragments",
        "rationale": ", \"pierce through the skin\". A comminuted fracture shatters bone into three or more pieces from strong impact; bone piercing through skin defines a compound (open) fracture."
      },
      {
        "id": "msk_pat_l2_6_mtf_4_c",
        "label": "C",
        "text": "Hypovolaemic shock due to internal or external bleeding is the commonest immediate cause of death in fractures.",
        "isTrue": true,
        "rationale": "Immediate fracture complications occur at the time of injury; hypovolaemic shock from vascular bleeding is the commonest cause of death."
      },
      {
        "id": "msk_pat_l2_6_mtf_4_d",
        "label": "D",
        "text": "Compartment syndrome (Volkmann's ischaemia) and fat embolism are classified as early complications of fractures.",
        "isTrue": true,
        "rationale": "Early local complications include compartment syndrome (Volkmann's ischaemia), haemarthrosis, and wound infection (tetanus/gas gangrene); early systemic complications include fat embolism/thromboembolism, ARDS, and septicaemia."
      },
      {
        "id": "msk_pat_l2_6_mtf_4_e",
        "label": "E",
        "text": "Avascular necrosis, malunion, non-union, and myositis ossificans are classified as late complications of fractures.",
        "isTrue": true,
        "rationale": "Late complications include imperfect union (malunion, delayed union, non-union), avascular necrosis, osteomyelitis, osteoarthritis, Volkmann's ischaemic contracture, and myositis ossificans."
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Process & Complications of Fracture Healing (L2)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the stages and complications of fracture healing:",
    "statements": [
      {
        "id": "msk_pat_l2_6_mtf_5_a",
        "label": "A",
        "text": "During the reactive phase (day 0–1), a fracture haematoma forms a fibrin mesh facilitating influx of inflammatory cells, fibroblasts, and new capillaries.",
        "isTrue": true,
        "rationale": "Vascular rupture creates a haematoma/fibrin scaffold that recruits inflammatory cells, fibroblasts, and new capillaries and triggers cytokine release."
      },
      {
        "id": "msk_pat_l2_6_mtf_5_b",
        "label": "B",
        "text": "PDGF, TGF-β, and FGF released by degranulated platelets and inflammatory cells activate osteoprogenitor cells to form the soft fibrocartilaginous callus.",
        "isTrue": true,
        "rationale": "Platelet/inflammatory growth factors (PDGF, TGF-β, FGF) stimulate periosteal, medullary, and soft-tissue osteoprogenitors and fibroblasts to form an uncalcified soft callus by the end of week 1–2."
      },
      {
        "id": "msk_pat_l2_6_mtf_5_c",
        "label": "C",
        "text": "The soft callus transforms into a hard bony callus through endochondral ossification of newly formed cartilage and deposition of woven bone.",
        "isTrue": true,
        "rationale": "Activated osteoprogenitors deposit woven bone and newly formed hyaline/fibrocartilage undergoes endochondral ossification to form the hard bony callus (2–3 weeks to months)."
      },
      {
        "id": "msk_pat_l2_6_mtf_5_d",
        "label": "D",
        "text": "During the remodelling phase, lamellar bone is progressively replaced by woven bone while obliterating the medullary cavity.",
        "isTrue": false,
        "trapWord": "lamellar bone is progressively replaced by woven bone",
        "rationale": ", \"obliterating the medullary cavity\". Remodelling resorbs excess woven bone/cartilage under weight-bearing stress to re-establish lamellar bone and restore the medullary cavity."
      },
      {
        "id": "msk_pat_l2_6_mtf_5_e",
        "label": "E",
        "text": "Non-union is the failure of a fracture to unite by bony continuity with no radiologically visible progressive healing, often resulting in pseudoarthrosis.",
        "isTrue": true,
        "rationale": "Non-union shows complete failure of bony continuity on imaging and may form a false joint (pseudoarthrosis)."
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely diagnosis is — Osteoarthritis",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Razak, a 68-year-old man, presents with a 1-year history of deep, achy left knee pain that worsens with walking and weight-bearing, accompanied by audible crepitus and limited range of motion. Plain radiograph of the knee demonstrates joint-space narrowing, subchondral bone sclerosis, scattered oval radiolucent subchondral cysts, and peripheral osteophyte lipping with no bony fusion.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Gouty arthritis",
        "rationale": "Chronic gout shows punched-out bony erosions with retained bone density and soft tissue tophi rather than classic eburnation/subchondral cysts and osteophytes without erosions."
      },
      {
        "letter": "B",
        "text": "Pseudogout",
        "rationale": "Pseudogout (CPPD) shows chalky chondrocalcinosis in articular cartilage/menisci and rhomboid positively birefringent crystals."
      },
      {
        "letter": "C",
        "text": "Osteoarthritis",
        "rationale": "Osteoarthritis (most common joint disease, ~40% of people >70 years) presents with mechanical pain worse with use, crepitus, and the classic radiographic quartet: joint-space narrowing, subchondral sclerosis, subchondral cysts, and osteophytes (with NO ankylosis)."
      },
      {
        "letter": "D",
        "text": "Rheumatoid arthritis",
        "rationale": "RA shows symmetrical small-joint involvement, juxta-articular osteopenia, periarticular bony erosions, and progression to fibrous/bony ankylosis."
      }
    ],
    "clinicalPearl": "Osteoarthritis radiographic quartet = joint-space narrowing + subchondral sclerosis + subchondral cysts + peripheral osteophytes (with NO ankylosis)."
  },
  {
    "id": "msk_pat_l2_6_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MAIN enzymes secreted by chondrocytes that degrade t — Matrix metalloproteinases",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Aminah, a 62-year-old woman, presents with bony enlargements at the distal interphalangeal (DIP) joints (Heberden's nodes) and proximal interphalangeal (PIP) joints (Bouchard's nodes) of both hands due to primary osteoarthritis. Histopathology of osteoarthritic cartilage demonstrates characteristic fibrillation and progressive loss of extracellular matrix.",
    "question": "The MAIN enzymes secreted by chondrocytes that degrade type II collagen in this process are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Lysosomal elastases",
        "rationale": "Elastase/collagenase/stromelysin are released by activated fibroblasts and synovial cells in rheumatoid arthritis pannus rather than the primary chondrocyte MMP mechanism emphasized in OA."
      },
      {
        "letter": "B",
        "text": "Xanthine oxidases",
        "rationale": "Xanthine oxidase catalyzes uric acid synthesis in gout, not cartilage matrix degradation."
      },
      {
        "letter": "C",
        "text": "Alkaline phosphatases",
        "rationale": "Alkaline phosphatase is an osteoblast enzyme involved in bone mineralization, not cartilage type II collagen breakdown."
      },
      {
        "letter": "D",
        "text": "Matrix metalloproteinases",
        "rationale": "In osteoarthritis, injured/proliferating chondrocytes secrete matrix metalloproteinases (MMPs) that directly degrade collagen type II and proteoglycans, driving cartilage fibrillation and loss."
      }
    ],
    "clinicalPearl": "In OA (Heberden's nodes at DIP, Bouchard's nodes at PIP), chondrocytes secrete matrix metalloproteinases (MMPs) that degrade type II collagen."
  },
  {
    "id": "msk_pat_l2_6_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST accurate term for this destructive synovial tis — Pannus",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Siti, a 34-year-old woman, presents with symmetrical morning stiffness lasting over an hour and warm, painful swelling of her metacarpophalangeal (MCP) and proximal interphalangeal (PIP) joints. Synovial biopsy reveals a thickened, oedematous mass of synovium containing chronic inflammatory cells, granulation tissue, and proliferating fibroblasts growing over and eroding the articular cartilage.",
    "question": "The MOST accurate term for this destructive synovial tissue is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Pannus",
        "rationale": "Pannus is the hallmark destructive mass of oedematous synovium, inflammatory cells, granulation tissue, and fibroblasts in rheumatoid arthritis that erodes cartilage/bone and can bridge apposing bones to cause fibrous and bony ankylosis."
      },
      {
        "letter": "B",
        "text": "Osteophyte",
        "rationale": "An osteophyte is a peripheral bony spur seen in osteoarthritis."
      },
      {
        "letter": "C",
        "text": "Eburnation",
        "rationale": "Eburnation refers to polished, exposed subchondral bone seen in late osteoarthritis after full-thickness cartilage loss."
      },
      {
        "letter": "D",
        "text": "Involucrum",
        "rationale": "Involucrum is new periosteal bone formed around a dead sequestrum in chronic osteomyelitis."
      }
    ],
    "clinicalPearl": "Pannus = oedematous synovium + chronic inflammatory cells + granulation tissue + fibroblasts eroding articular cartilage → fibrous and bony ankylosis in RA."
  },
  {
    "id": "msk_pat_l2_6_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely diagnosis of these subcutaneous lesions  — Rheumatoid nodules",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Norlia, a 46-year-old woman with longstanding seropositive rheumatoid arthritis (positive RF and anti-CCP), develops several firm, non-tender, round subcutaneous lumps along the ulnar aspect of her forearm and elbows. Excisional biopsy demonstrates a central zone of fibrinoid necrosis surrounded by a prominent rim of palisaded activated macrophages (histiocytes), lymphocytes, and plasma cells.",
    "question": "The MOST likely diagnosis of these subcutaneous lesions is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Gouty tophi",
        "rationale": "Gouty tophi consist of acellular amorphous pale eosinophilic urate crystal aggregates surrounded by foreign-body giant cells, not central fibrinoid necrosis with palisaded histiocytes."
      },
      {
        "letter": "B",
        "text": "Rheumatoid nodules",
        "rationale": "Rheumatoid nodules are firm, non-tender subcutaneous nodules classically over pressure points (ulnar forearm, elbows, occiput, lumbosacral area) showing central fibrinoid necrosis rimmed by palisaded macrophages/histiocytes."
      },
      {
        "letter": "C",
        "text": "Heberden's nodes",
        "rationale": "Heberden's nodes are bony osteophytic enlargements at the DIP joints in osteoarthritis."
      },
      {
        "letter": "D",
        "text": "Osteochondromas",
        "rationale": "Osteochondromas are cartilage-capped bony exostoses arising from long-bone metaphyses."
      }
    ],
    "clinicalPearl": "Firm, non-tender subcutaneous nodules over the elbows/ulnar forearm showing central fibrinoid necrosis + palisaded histiocytes = Rheumatoid nodules."
  },
  {
    "id": "msk_pat_l2_6_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST accurate name for this specific finger deformit — Swan-neck deformity",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Fatimah, a 41-year-old woman with advanced rheumatoid arthritis, shows radial deviation of the wrists, ulnar deviation of the fingers at the MCP joints, and a characteristic finger deformity consisting of hyperextension of the proximal interphalangeal (PIP) joint with flexion of the distal interphalangeal (DIP) joint.",
    "question": "The MOST accurate name for this specific finger deformity is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Cubitus varus deformity",
        "rationale": "Cubitus varus is an elbow malunion deformity following humeral fracture, not an RA finger deformity."
      },
      {
        "letter": "B",
        "text": "Pencil-in-cup deformity",
        "rationale": "\"Pencil-in-cup\" deformity is the classic radiographic DIP deformity of psoriatic arthritis."
      },
      {
        "letter": "C",
        "text": "Swan-neck deformity",
        "rationale": "Swan-neck deformity is characterized by hyperextension of the PIP joint and flexion of the DIP joint (seen alongside ulnar deviation of fingers and radial deviation of wrists in late RA)."
      },
      {
        "letter": "D",
        "text": "Boutonnière deformity",
        "rationale": "Boutonnière deformity is the opposite pattern: flexion of the PIP joint and hyperextension of the DIP joint."
      }
    ],
    "clinicalPearl": "Remember RA hand deformities: Swan-neck = PIP hyperextension + DIP flexion; Boutonnière = PIP flexion + DIP hyperextension (plus ulnar drift of fingers and radial wrist deviation)."
  },
  {
    "id": "msk_pat_l2_6_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely chemical composition of these crystals i — Monosodium urate",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Johan, a 50-year-old man with obesity and heavy alcohol consumption, wakes up with excruciating pain, erythema, warmth, and marked oedema of his right first metatarsophalangeal (MTP) joint. Polarized light microscopy of aspirated synovial fluid reveals dense neutrophils and abundant long, slender, needle-shaped, negatively birefringent crystals.",
    "question": "The MOST likely chemical composition of these crystals is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Corticosteroid ester",
        "rationale": "Corticosteroid ester crystals are exogenous crystals, not the cause of alcohol-triggered first-MTP acute gout."
      },
      {
        "letter": "B",
        "text": "Basic calcium phosphate",
        "rationale": "Basic calcium phosphate is another endogenous crystal but does not form the classic needle-shaped negatively birefringent crystals of first-MTP podagra."
      },
      {
        "letter": "C",
        "text": "Calcium pyrophosphate dihydrate",
        "rationale": "Calcium pyrophosphate dihydrate (CPPD / pseudogout) forms rhomboid, positively birefringent crystals, most commonly affecting the knee."
      },
      {
        "letter": "D",
        "text": "Monosodium urate",
        "rationale": "Acute gouty arthritis is triggered by precipitation of monosodium urate (MSU) crystals—long, slender, needle-shaped, negatively birefringent crystals—favoured in cool peripheral joints like the first MTP joint."
      }
    ],
    "clinicalPearl": "Acute first-MTP arthritis + needle-shaped, negatively birefringent crystals = Monosodium urate (Gout)."
  },
  {
    "id": "msk_pat_l2_6_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely diagnosis is — Pseudogout (CPPD)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Chew, a 64-year-old woman with a history of haemochromatosis and hyperparathyroidism, presents with acute painful swelling of her right knee. Knee radiograph demonstrates linear calcifications within the menisci and articular cartilage (chondrocalcinosis). Synovial fluid smear shows rhomboid-shaped, positively birefringent crystals (0.5–5 μm), and cartilage biopsy reveals oval blue-purple basophilic aggregates.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Pseudogout (CPPD)",
        "rationale": "Pseudogout / Calcium pyrophosphate crystal deposition disease (CPPD) affects individuals >50 years (secondary form linked to haemochromatosis, hyperparathyroidism, hypomagnesaemia, hypothyroidism, ochronosis, diabetes), most commonly involves the knees, and shows rhomboid, positively birefringent crystals with chalky white/basophilic cartilage deposits."
      },
      {
        "letter": "B",
        "text": "Chronic tophaceous gout",
        "rationale": "Gout forms needle-shaped negatively birefringent MSU crystals and pale eosinophilic amorphous tophi, not basophilic rhomboid positively birefringent crystals."
      },
      {
        "letter": "C",
        "text": "Osteoarthritis",
        "rationale": "OA lacks positively birefringent rhomboid crystals and chondrocalcinosis deposits."
      },
      {
        "letter": "D",
        "text": "Reactive arthritis",
        "rationale": "Reactive arthritis is sterile post-infectious arthritis without crystal deposition."
      }
    ],
    "clinicalPearl": "Knee arthritis in >50 years + chondrocalcinosis + rhomboid, positively birefringent crystals = Pseudogout (CPPD); screen for secondary causes like haemochromatosis and hyperparathyroidism."
  },
  {
    "id": "msk_pat_l2_6_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely diagnosis is — Juvenile idiopathic arthritis",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An 11-year-old girl is brought to paediatric clinic with a 10-week history of persistent painful swelling involving her right knee and left ankle (oligoarthritis). Blood tests show negative rheumatoid factor (RF) and positive antinuclear antibody (ANA), and physical examination reveals no subcutaneous rheumatoid nodules.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Osteoarthritis",
        "rationale": "Primary OA is a degenerative disease of older adults (>50 years)."
      },
      {
        "letter": "B",
        "text": "Juvenile idiopathic arthritis",
        "rationale": "Juvenile idiopathic arthritis (JIA) is defined by arthritis beginning before age 16 and persisting ≥6 weeks; compared to adult RA, JIA more often shows oligoarthritis, large-joint involvement, absent RF and rheumatoid nodules, and common ANA seropositivity."
      },
      {
        "letter": "C",
        "text": "Psoriatic arthritis",
        "rationale": "Psoriatic arthritis features psoriasis, asymmetric DIP involvement, nail pitting, and dactylitis rather than classic ANA-positive childhood oligoarthritis."
      },
      {
        "letter": "D",
        "text": "Adult-type rheumatoid arthritis",
        "rationale": "Adult RA peaks in the 2nd–4th decades, affects small hand/feet joints symmetrically, and is typically RF/anti-CCP positive (80%) with rheumatoid nodules."
      }
    ],
    "clinicalPearl": "Age <16 + ≥6 weeks arthritis + large-joint oligoarthritis + RF negative + ANA positive = Juvenile Idiopathic Arthritis (JIA)."
  },
  {
    "id": "msk_pat_l2_6_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely diagnosis is — Psoriatic arthritis",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Hafiz, a 39-year-old man with chronic scaly skin plaques over his elbows, presents with asymmetric painful swelling of the distal interphalangeal (DIP) joints of his fingers, nail pitting and discoloration, diffuse \"sausage-like\" swelling of two toes (dactylitis), and heel pain at the Achilles tendon. Hand radiograph reveals a classic \"pencil-in-cup\" deformity of the affected DIP joint, and rheumatoid factor is negative.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Rheumatoid arthritis",
        "rationale": "RA is RF/anti-CCP positive (80%) and symmetrically affects MCP/PIP joints while classically sparing DIP joints."
      },
      {
        "letter": "B",
        "text": "Ankylosing spondylitis",
        "rationale": "Ankylosing spondylitis (rheumatoid spondylitis) predominantly affects the axial sacroiliac and spinal joints rather than producing asymmetric DIP \"pencil-in-cup\" deformity and nail pitting."
      },
      {
        "letter": "C",
        "text": "Psoriatic arthritis",
        "rationale": "Psoriatic arthritis is an HLA-B27–associated seronegative spondyloarthropathy affecting peripheral/axial joints and entheses (Achilles tendinitis), classically presenting with asymmetric DIP involvement (>50%), \"pencil-in-cup\" deformity, nail pitting, and sausage fingers/toes (dactylitis)."
      },
      {
        "letter": "D",
        "text": "Osteoarthritis",
        "rationale": "OA produces Heberden's nodes and osteophytes at the DIP joints without nail pitting, sausage digits (dactylitis), enthesitis, or pencil-in-cup erosions."
      }
    ],
    "clinicalPearl": "Asymmetric DIP arthritis + \"pencil-in-cup\" deformity + nail pitting + sausage digits (dactylitis) + RF negative = Psoriatic arthritis."
  },
  {
    "id": "msk_pat_l2_6_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Which causative organism are individuals with sickle cel — Salmonella spp.",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 24-year-old man with known sickle cell disease presents to the Emergency Department with acute high fever, severe right hip pain, and inability to bear weight. Joint aspiration yields turbid, purulent synovial fluid confirming acute suppurative (infectious) arthritis.",
    "question": "Which causative organism are individuals with sickle cell disease particularly prone to developing in this condition?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Borrelia burgdorferi",
        "rationale": "Borrelia burgdorferi (deer tick–borne spirochaete) causes Lyme arthritis, not acute sickle cell suppurative arthritis."
      },
      {
        "letter": "B",
        "text": "Haemophilus influenzae",
        "rationale": "Haemophilus influenzae predominates in children younger than 2 years of age, not specifically sickle cell adults."
      },
      {
        "letter": "C",
        "text": "Mycobacterium tuberculosis",
        "rationale": "M. tuberculosis causes chronic monoarticular mycobacterial arthritis with confluent caseating granulomas."
      },
      {
        "letter": "D",
        "text": "Salmonella spp.",
        "rationale": "While S. aureus is the commonest overall cause in older children and adults, individuals with sickle cell disease are classically prone to acute suppurative arthritis caused by Salmonella spp."
      }
    ],
    "clinicalPearl": "Suppurative arthritis triggers by host: <2 years = H. influenzae; older children/adults = S. aureus; sickle cell disease = Salmonella; young sexually active adults = Gonococcus."
  },
  {
    "id": "msk_pat_l2_6_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST accurate classification of this fracture is — Greenstick fracture",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 2-year-old boy falls onto his outstretched right forearm while playing at home. Plain radiograph demonstrates a fracture line extending only partially through the soft cortex of the radial shaft, causing the bone to bend without breaking completely into two separate fragments.",
    "question": "The MOST accurate classification of this fracture is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Greenstick fracture",
        "rationale": "A greenstick fracture extends only partially through the bone, allowing soft infant/paediatric bones to bend without fracturing completely."
      },
      {
        "letter": "B",
        "text": "Compound fracture",
        "rationale": "A compound (open) fracture disrupts overlying skin and soft tissues so that broken bone ends pierce through the skin."
      },
      {
        "letter": "C",
        "text": "Pathological fracture",
        "rationale": "A pathological fracture occurs through bone weakened by an underlying disease (e.g., tumour or osteoporosis) following minimal force."
      },
      {
        "letter": "D",
        "text": "Comminuted fracture",
        "rationale": "A comminuted fracture shatters bone into three or more separate fragments due to high-energy impact."
      }
    ],
    "clinicalPearl": "Incomplete fracture extending partially through soft paediatric bone that bends without completely breaking = Greenstick fracture."
  },
  {
    "id": "msk_pat_l2_6_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST likely type of fracture is — Stress fracture",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 22-year-old university long-distance runner develops gradually worsening anterior tibial pain over 3 weeks of intense daily marathon preparation, with no history of a single fall or direct trauma. Imaging reveals a small hairline cortical crack in the mid-shaft of the tibia resulting from repetitive mechanical overuse.",
    "question": "The MOST likely type of fracture is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pathological fracture",
        "rationale": "A pathological fracture occurs in structurally diseased bone (tumour, osteoporosis) under light force, not healthy athlete bone under repetitive overuse."
      },
      {
        "letter": "B",
        "text": "Stress fracture",
        "rationale": "A stress fracture is commonly seen in athletes due to repeated mechanical stress and overuse (e.g., running long distances or repeated jumping)."
      },
      {
        "letter": "C",
        "text": "Displaced fracture",
        "rationale": "A displaced fracture occurs when broken bone ends are completely misaligned after an acute break."
      },
      {
        "letter": "D",
        "text": "Greenstick fracture",
        "rationale": "A greenstick fracture is an incomplete bending fracture seen in soft infant bones after acute trauma."
      }
    ],
    "clinicalPearl": "Gradual localized bone pain in a runner/athlete from repetitive overuse without acute trauma = Stress fracture."
  },
  {
    "id": "msk_pat_l2_6_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Which immediate complication represents the COMMONEST ca — Hypovolaemic shock",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Kamal, a 35-year-old motorcyclist involved in a high-speed road traffic accident, is brought to the Emergency Department with a severe femoral shaft fracture and pelvic trauma. He rapidly becomes pale, cold, tachycardic, and hypotensive due to massive internal bleeding from injured blood vessels.",
    "question": "Which immediate complication represents the COMMONEST cause of death in fractures?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Compartment syndrome",
        "rationale": "Compartment syndrome (Volkmann's ischaemia) is an early local complication threatening limb viability rather than the commonest immediate cause of death."
      },
      {
        "letter": "B",
        "text": "Fat embolism",
        "rationale": "Fat embolism is an early systemic complication occurring after the immediate injury window."
      },
      {
        "letter": "C",
        "text": "Hypovolaemic shock",
        "rationale": "Hypovolaemic shock due to external or internal bleeding from injured blood vessels is the commonest immediate cause of death occurring at the time of fracture."
      },
      {
        "letter": "D",
        "text": "Osteomyelitis",
        "rationale": "Osteomyelitis is a late complication occurring after substantial time has passed."
      }
    ],
    "clinicalPearl": "Remember fracture complication timing: Immediate = hypovolaemic shock (commonest cause of death); Early = compartment syndrome, fat embolism, tetanus/gas gangrene; Late = malunion, delayed union, non-union, AVN, myositis ossificans."
  },
  {
    "id": "msk_pat_l2_6_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST accurate diagnosis of this healing complication — Non-union",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Azman, a 40-year-old man who sustained an open, comminuted tibial shaft fracture with soft tissue interposition and poor stabilization, returns to orthopaedic clinic 9 months after injury with persistent pain and abnormal mobility at the fracture site. Serial radiographs show complete failure of bony continuity with no progressive signs of healing and formation of a false joint (pseudoarthrosis).",
    "question": "The MOST accurate diagnosis of this healing complication is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Delayed union",
        "rationale": "Delayed union means a fracture takes longer than the usual time (>6 months for long-bone shaft, >3 months for femoral neck) but still shows signs of progressing toward union."
      },
      {
        "letter": "B",
        "text": "Malunion",
        "rationale": "Malunion occurs when the fracture has united, but in an abnormal, misaligned position causing deformity and shortening."
      },
      {
        "letter": "C",
        "text": "Avascular necrosis",
        "rationale": "Avascular necrosis is ischaemic bone death due to interrupted blood supply, not formation of a pseudoarthrosis across a fracture gap."
      },
      {
        "letter": "D",
        "text": "Non-union",
        "rationale": "Non-union is the complete failure of a fracture to unite by bony continuity, showing no radiologically visible progressive signs of healing and often developing a pseudoarthrosis (false joint)."
      }
    ],
    "clinicalPearl": "Malunion = healed in wrong alignment; Delayed union = slow healing (>6 m shaft, >3 m femoral neck); Non-union = complete failure of bony continuity ± pseudoarthrosis."
  },
  {
    "id": "msk_pat_l2_6_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "The MOST accurate term for this fracture healing complic — Malunion",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An 8-year-old boy who sustained a displaced supracondylar fracture of the humerus 6 months ago presents with a visibly crooked elbow (cubitus varus deformity), mild shortening of the arm, and reduced range of motion. Radiographs confirm that the bone has completely united, but the two ends healed in an abnormal misaligned position.",
    "question": "The MOST accurate term for this fracture healing complication is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Malunion",
        "rationale": "Malunion occurs when the two ends of a broken bone are not lined up properly and the fracture heals in an abnormal position, resulting in deformity (e.g., cubitus varus), shortening, muscle wasting, and loss of function."
      },
      {
        "letter": "B",
        "text": "Non-union",
        "rationale": "Non-union refers to failure of bony union altogether, whereas this boy's fracture has fully united in malalignment."
      },
      {
        "letter": "C",
        "text": "Delayed union",
        "rationale": "Delayed union refers to slow healing beyond expected timeframes, not completed healing in a deformed alignment."
      },
      {
        "letter": "D",
        "text": "Myositis ossificans",
        "rationale": "Myositis ossificans is heterotopic bone formation within muscle after trauma, not misaligned bony union."
      }
    ],
    "clinicalPearl": "Complete bony healing in an abnormal alignment causing deformity (e.g., cubitus varus), shortening, muscle wasting, and loss of function = Malunion."
  },
  {
    "id": "msk_pat_l2_6_seq_1",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Osteoarthritis Pathogenesis & OA vs. RA Comparison (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Outline the THREE (3) phases in the pathogenesis of osteoarthritis (OA). (3 M)\n(b) Compare the joint morphology and hand manifestations of osteoarthritis versus rheumatoid arthritis. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Three phases of osteoarthritis pathogenesis (3 M):\n1. Chondrocyte injury (1 M): Initiated by genetic susceptibility, biochemical factors, and/or repeated biomechanical stress causing initial injury to articular chondrocytes. (1 M)\n2. Early OA (1 M): Chondrocytes proliferate and attempt matrix repair, secreting inflammatory mediators, collagens, proteoglycans, and proteases (MMPs degrading type II collagen), initiating secondary inflammatory changes where matrix degradation exceeds repair. (1 M)\n3. Late OA (1 M): Repetitive injury and chronic inflammation lead to chondrocyte drop-out, marked loss of articular cartilage (fibrillation & exposed eburnated bone), and extensive subchondral bone changes (sclerosis, cysts, osteophytes). (1 M)\n(b) OA vs. RA morphology & hand manifestations (3 M):\nCartilage & bone morphology (1 M):OA: Thinned/fibrillated cartilage, eburnation, subchondral sclerosis, subchondral cysts, osteophytes (bony spurs)(0.5 M) vs. RA: Destructive synovial pannus eroding cartilage and bone, juxta-articular osteopenia, periarticular erosions (0.5 M).\nAnkylosis (1 M):OA:No ankylosis(0.5 M) vs. RA: Progresses to fibrous ankylosis and bony ankylosis (joint fusion) (0.5 M).\nHand involvement & deformities (1 M):OA: Affects DIP (Heberden's nodes), PIP (Bouchard's nodes), and 1st CMC joints (0.5 M) vs. RA: Symmetrical MCP and PIP involvement (sparing DIP) causing ulnar deviation of fingers, radial deviation of wrist, swan-neck deformity, and boutonnière deformity(0.5 M).\n---",
    "rubric": [
      {
        "id": "msk_pat_l2_6_seq_1_r1",
        "label": "1. Chondrocyte injury : Initiated by genetic susceptibility, biochemical factors, and/or repeated biomechanical stress causing initial injur",
        "marks": 1,
        "keywords": [
          "chondrocyte",
          "injury",
          "initiated",
          "genetic",
          "susceptibility",
          "biochemical"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_1_r2",
        "label": "2. Early OA : Chondrocytes proliferate and attempt matrix repair, secreting inflammatory mediators, collagens, proteoglycans, and proteases ",
        "marks": 1,
        "keywords": [
          "early",
          "chondrocytes",
          "proliferate",
          "attempt",
          "matrix",
          "repair"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_1_r3",
        "label": "3. Late OA : Repetitive injury and chronic inflammation lead to chondrocyte drop-out, marked loss of articular cartilage (fibrillation & exp",
        "marks": 1,
        "keywords": [
          "late",
          "repetitive",
          "injury",
          "chronic",
          "inflammation",
          "lead"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_1_r4",
        "label": "Cartilage & bone morphology :OA: Thinned/fibrillated cartilage, eburnation, subchondral sclerosis, subchondral cysts, osteophytes (bony spur",
        "marks": 1,
        "keywords": [
          "cartilage",
          "bone",
          "morphology",
          "thinned",
          "fibrillated",
          "eburnation"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_1_r5",
        "label": "Ankylosis :OA:No ankylosis vs. RA: Progresses to fibrous ankylosis and bony ankylosis (joint fusion)",
        "marks": 1,
        "keywords": [
          "ankylosis",
          "progresses",
          "fibrous",
          "bony"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_1_r6",
        "label": "Hand involvement & deformities :OA: Affects DIP (Heberden's nodes), PIP (Bouchard's nodes), and 1st CMC joints vs. RA: Symmetrical MCP and P",
        "marks": 1,
        "keywords": [
          "hand",
          "involvement",
          "deformities",
          "affects",
          "joints",
          "symmetrical"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Rheumatoid Arthritis Pathogenesis & Extra-Articular Features (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the immune and cytokine-mediated pathogenesis of rheumatoid arthritis, specifying the roles of IFN-γ, IL-17, TNF/IL-1, and RANKL in causing pannus formation and joint destruction. (4 M)\n(b) State FOUR (4) extra-articular manifestations of rheumatoid arthritis. (2 M)",
    "totalMarks": 14,
    "modelAnswer": "(a) Pathogenesis of rheumatoid arthritis (4 M):\nInitiation (1 M): Genetic susceptibility (HLA-DRB1, PTPN22) causes failure of self-tolerance + environmental triggers (smoking, infection) cause enzymatic modification (citrullination) of self-proteins → CD4+ T-cell and B-cell autoimmune responses (RF, anti-CCP). (1 M)\nSpecific cytokine roles (2 M — 0.5 M each):\nIFN-γ (from Th1 cells): Activates macrophages and resident synovial cells. (0.5 M)\nIL-17 (from Th17 cells): Recruits neutrophils and monocytes. (0.5 M)\nTNF and IL-1 (from macrophages): Stimulate resident synovial cells to secrete proteases (collagenase, stromelysin, elastase, PGE2) that destroy hyaline cartilage. (0.5 M)\nRANKL (on activated T cells): Stimulates osteoclasts and bone resorption. (0.5 M)\nPannus & ankylosis (1 M): Activation/proliferation of fibroblasts, chondrocytes, and synovial cells produces pannus (oedematous synovium + inflammatory cells + granulation tissue + fibroblasts) that erodes cartilage and bone → fibrous and bony ankylosis. (1 M)\n(b) Extra-articular manifestations of RA (2 M):\n0.5 M each, max 2 M — accept any 4:\nSubcutaneous rheumatoid nodules (central fibrinoid necrosis + palisaded macrophages)\nVasculitis (necrotizing / leukocytoclastic vasculitis — nail bed infarction, cutaneous ulcers, peripheral neuropathy)\nAnaemia\nLymphadenopathy and splenomegaly\nPericarditis (or cardiac nodules)\nDry eyes and mouth (Sjögren syndrome) / uveitis and scleritis\nPulmonary changes (nodules, interstitial fibrosis, obstructive airway disease)\nSystemic amyloidosis (5–10% long-term)\n---",
    "rubric": [
      {
        "id": "msk_pat_l2_6_seq_2_r1",
        "label": "Initiation : Genetic susceptibility (HLA-DRB1, PTPN22) causes failure of self-tolerance + environmental triggers (smoking, infection) cause ",
        "marks": 1,
        "keywords": [
          "initiation",
          "genetic",
          "susceptibility",
          "causes",
          "failure",
          "self-tolerance"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r2",
        "label": "Specific cytokine roles :",
        "marks": 2,
        "keywords": [
          "specific",
          "cytokine",
          "roles"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r3",
        "label": "IFN-γ (from Th1 cells): Activates macrophages and resident synovial cells.",
        "marks": 0.5,
        "keywords": [
          "ifn-",
          "activates",
          "macrophages",
          "resident",
          "synovial",
          "cells"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r4",
        "label": "IL-17 (from Th17 cells): Recruits neutrophils and monocytes.",
        "marks": 0.5,
        "keywords": [
          "il-17",
          "recruits",
          "neutrophils",
          "monocytes"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r5",
        "label": "TNF and IL-1 (from macrophages): Stimulate resident synovial cells to secrete proteases (collagenase, stromelysin, elastase, PGE2) that dest",
        "marks": 0.5,
        "keywords": [
          "il-1",
          "stimulate",
          "resident",
          "synovial",
          "cells",
          "secrete"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r6",
        "label": "RANKL (on activated T cells): Stimulates osteoclasts and bone resorption.",
        "marks": 0.5,
        "keywords": [
          "rankl",
          "stimulates",
          "osteoclasts",
          "bone",
          "resorption"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r7",
        "label": "Pannus & ankylosis : Activation/proliferation of fibroblasts, chondrocytes, and synovial cells produces pannus (oedematous synovium + inflam",
        "marks": 1,
        "keywords": [
          "pannus",
          "ankylosis",
          "activation",
          "proliferation",
          "fibroblasts",
          "chondrocytes"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r8",
        "label": "Subcutaneous rheumatoid nodules (central fibrinoid necrosis + palisaded macrophages)",
        "marks": 1,
        "keywords": [
          "subcutaneous",
          "rheumatoid",
          "nodules"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r9",
        "label": "Vasculitis (necrotizing / leukocytoclastic vasculitis — nail bed infarction, cutaneous ulcers, peripheral neuropathy)",
        "marks": 1,
        "keywords": [
          "vasculitis"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r10",
        "label": "Anaemia",
        "marks": 1,
        "keywords": [
          "anaemia"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r11",
        "label": "Lymphadenopathy and splenomegaly",
        "marks": 1,
        "keywords": [
          "lymphadenopathy",
          "splenomegaly"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r12",
        "label": "Pericarditis (or cardiac nodules)",
        "marks": 1,
        "keywords": [
          "pericarditis"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r13",
        "label": "Dry eyes and mouth (Sjögren syndrome) / uveitis and scleritis",
        "marks": 1,
        "keywords": [
          "eyes",
          "mouth",
          "uveitis",
          "scleritis"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r14",
        "label": "Pulmonary changes (nodules, interstitial fibrosis, obstructive airway disease)",
        "marks": 1,
        "keywords": [
          "pulmonary",
          "changes"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_2_r15",
        "label": "Systemic amyloidosis (5–10% long-term)",
        "marks": 1,
        "keywords": [
          "systemic",
          "amyloidosis"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Gout vs. Pseudogout (L6)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the TWO (2) inflammatory pathways involved in the pathogenesis of acute gouty arthritis. (3 M)\n(b) Differentiate between gout and pseudogout (CPPD) in terms of crystal composition, crystal morphology & birefringence, and most commonly affected joint. (3 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Two inflammatory pathways in acute gout (3 M):\nPathway 1 — Inflammasome pathway (1.5 M): Precipitation of monosodium urate (MSU) crystals in joints → phagocytosis by macrophages(0.5 M) → activation of inflammasomes → release of IL-1β and other cytokines (0.5 M) → recruits more neutrophils/macrophages releasing proteases, LTB4, prostaglandins, and free radicals (vicious cycle) (0.5 M).\nPathway 2 — Complement pathway (1.5 M): MSU crystals directly activate complement → generates chemotactic complement byproducts causing neutrophil chemotaxis(0.5 M) → neutrophils phagocytose crystals (0.5 M) → lysis/rupture of neutrophils releases lysosomal enzymes and free crystals → acute tissue injury and inflammation (0.5 M).\n(b) Gout vs. Pseudogout (CPPD) comparison (3 M):\nCrystal composition (1 M):Gout:Monosodium urate (MSU)(0.5 M) vs. Pseudogout:Calcium pyrophosphate dihydrate (CPPD)(0.5 M).\nMorphology & birefringence (1 M):Gout:Long, slender, needle-shaped and negatively birefringent(0.5 M) vs. Pseudogout:Rhomboid-shaped (0.5–5 μm) and positively birefringent(0.5 M).\nMost commonly affected joint (1 M):Gout:First metatarsophalangeal (1st MTP / big toe) joint (cool peripheral joint) (0.5 M) vs. Pseudogout:Knee (followed by wrists, elbows, shoulders, ankles) (0.5 M).\n---",
    "rubric": [
      {
        "id": "msk_pat_l2_6_seq_3_r1",
        "label": "Pathway 1 — Inflammasome pathway : Precipitation of monosodium urate (MSU) crystals in joints → phagocytosis by macrophages → activation of ",
        "marks": 1.5,
        "keywords": [
          "pathway",
          "inflammasome",
          "precipitation",
          "monosodium",
          "urate",
          "crystals"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_3_r2",
        "label": "Pathway 2 — Complement pathway : MSU crystals directly activate complement → generates chemotactic complement byproducts causing neutrophil ",
        "marks": 1.5,
        "keywords": [
          "pathway",
          "complement",
          "crystals",
          "directly",
          "activate",
          "generates"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_3_r3",
        "label": "Crystal composition :Gout:Monosodium urate (MSU) vs. Pseudogout:Calcium pyrophosphate dihydrate (CPPD)",
        "marks": 1,
        "keywords": [
          "crystal",
          "composition",
          "gout",
          "monosodium",
          "urate",
          "pseudogout"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_3_r4",
        "label": "Morphology & birefringence :Gout:Long, slender, needle-shaped and negatively birefringent vs. Pseudogout:Rhomboid-shaped (0.5–5 μm) and posi",
        "marks": 1,
        "keywords": [
          "morphology",
          "birefringence",
          "gout",
          "long",
          "slender",
          "needle-shaped"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_3_r5",
        "label": "Most commonly affected joint :Gout:First metatarsophalangeal (1st MTP / big toe) joint (cool peripheral joint) vs. Pseudogout:Knee (followed",
        "marks": 1,
        "keywords": [
          "most",
          "commonly",
          "affected",
          "joint",
          "gout",
          "first"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Process of Fracture Healing (L2)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "Describe the THREE (3) sequential phases of fracture healing, detailing the key cellular, vascular, and matrix events in each phase:\n(a) Reactive phase (2 M)\n(b) Reparative phase (Soft callus & Hard/bony callus) (2.5 M)\n(c) Remodelling phase (1.5 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) Reactive phase — Day 0–1 (2 M):\nRupture of blood vessels at the fracture site forms a haematoma / blood clot filling the fracture gap (0.5 M).\nHaematoma provides a fibrin meshwork enabling influx of inflammatory cells and ingrowth of fibroblasts and new capillaries(1 M).\nInflammatory cells release cytokines and growth factors that activate osteoprogenitor cells (causing local inflammation: pain and swelling) (0.5 M).\n(b) Reparative phase — Soft & Hard Callus (2.5 M):\nSoft (fibrocartilaginous) callus (0–2 weeks) (1.25 M): Degranulated platelets and inflammatory cells release PDGF, TGF-β, and FGF → activate osteoprogenitor cells in periosteum, medullary cavity, and soft tissues (0.75 M); fibroblasts secrete collagen fibres forming a predominantly uncalcified fibrocartilaginous soft callus bridging bone ends by end of week 1 (0.5 M).\nHard (bony) callus (2–3 weeks to months) (1.25 M): Activated osteoprogenitor cells deposit woven bone(0.5 M); mesenchymal cells differentiate into chondrocytes producing hyaline/fibrocartilage that undergoes endochondral ossification → transforms soft callus into a contiguous bony (hard) callus bridging fractured ends (0.75 M).\n(c) Remodelling phase — Months to Years (1.5 M):\nCallus is subjected to weight-bearing / mechanical forces → portions not physically stressed (excess fibrous tissue, cartilage, woven bone) are resorbed(0.5 M).\nWoven bone is re-established into structurally strong lamellar bone restoring original bone shape/outline (0.5 M).\nRestoration of the medullary cavity completes healing (0.5 M).\n---",
    "rubric": [
      {
        "id": "msk_pat_l2_6_seq_4_r1",
        "label": "Rupture of blood vessels at the fracture site forms a haematoma / blood clot filling the fracture gap",
        "marks": 0.5,
        "keywords": [
          "rupture",
          "blood",
          "vessels",
          "fracture",
          "site",
          "forms"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r2",
        "label": "Haematoma provides a fibrin meshwork enabling influx of inflammatory cells and ingrowth of fibroblasts and new capillaries",
        "marks": 1,
        "keywords": [
          "haematoma",
          "provides",
          "fibrin",
          "meshwork",
          "enabling",
          "influx"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r3",
        "label": "Inflammatory cells release cytokines and growth factors that activate osteoprogenitor cells (causing local inflammation: pain and swelling)",
        "marks": 0.5,
        "keywords": [
          "inflammatory",
          "cells",
          "release",
          "cytokines",
          "growth",
          "factors"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r4",
        "label": "Soft (fibrocartilaginous) callus (0–2 weeks) : Degranulated platelets and inflammatory cells release PDGF, TGF-β, and FGF → activate osteopr",
        "marks": 1.25,
        "keywords": [
          "soft",
          "callus",
          "degranulated",
          "platelets",
          "inflammatory",
          "cells"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r5",
        "label": "Hard (bony) callus (2–3 weeks to months) : Activated osteoprogenitor cells deposit woven bone; mesenchymal cells differentiate into chondroc",
        "marks": 1.25,
        "keywords": [
          "hard",
          "callus",
          "activated",
          "osteoprogenitor",
          "cells",
          "deposit"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r6",
        "label": "Callus is subjected to weight-bearing / mechanical forces → portions not physically stressed (excess fibrous tissue, cartilage, woven bone) ",
        "marks": 0.5,
        "keywords": [
          "callus",
          "subjected",
          "weight-bearing",
          "mechanical",
          "forces",
          "portions"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r7",
        "label": "Woven bone is re-established into structurally strong lamellar bone restoring original bone shape/outline",
        "marks": 0.5,
        "keywords": [
          "woven",
          "bone",
          "re-established",
          "structurally",
          "strong",
          "lamellar"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_4_r8",
        "label": "Restoration of the medullary cavity completes healing",
        "marks": 0.5,
        "keywords": [
          "restoration",
          "medullary",
          "cavity",
          "completes",
          "healing"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l2_6_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l2-l6-arthritis-fracture-healing",
    "lectureTitle": "L2 & L6: Arthritis & Fracture Healing",
    "title": "Factors Influencing & Complications of Fracture Healing (L2)",
    "sourceTag": "UiTM MSK · PAT L2, L6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State THREE (3) local (injury-related) factors and THREE (3) systemic (patient-related) factors that negatively influence fracture healing. (3 M)\n(b) Differentiate between malunion, delayed union, and non-union. (3 M)",
    "totalMarks": 16,
    "modelAnswer": "(a) Factors impairing fracture healing (3 M):\nLocal (injury-related) factors(0.5 M each, max 1.5 M — accept any 3):\nOpen / compound fracture (impedes haematoma formation, ↑ infection risk)\nIntra-articular fracture (loss of joint congruity → delayed/non-union, stiffness)\nComminuted fracture\nSoft tissue interposition\nExtensive soft tissue injury\nDamage to blood vessels (poor blood supply)\nSystemic (patient-related) factors(0.5 M each, max 1.5 M — accept any 3):\nOlder age\nPoor general health (diabetes mellitus, underlying malignancy, vitamin deficiency)\nPoor nutritional status (energy, protein, carbohydrate deficiency)\nSmoking\nDrugs (corticosteroids)\nUnderlying bone diseases (osteoporosis, osteomalacia, bone tumour/cyst, Paget disease)\nImproper treatment / inadequate fracture stabilization (excessive mobilization)\n(b) Malunion vs. Delayed union vs. Non-union (3 M):\nMalunion (1 M): Broken bone ends are not aligned properly and heal in an abnormal position, causing deformity (e.g., cubitus varus), shortening, muscle wasting, and loss of function. (1 M)\nDelayed union (1 M): Fracture takes longer than the usual time to unite — >6 months for a long-bone shaft fracture or >3 months for a femoral neck fracture. (1 M)\nNon-union (1 M): Complete failure of a fracture to unite by bony continuity, with no radiologically visible progressive signs of healing, often forming a pseudoarthrosis (false joint). (1 M)",
    "rubric": [
      {
        "id": "msk_pat_l2_6_seq_5_r1",
        "label": "Open / compound fracture (impedes haematoma formation, ↑ infection risk)",
        "marks": 1,
        "keywords": [
          "open",
          "compound",
          "fracture"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r2",
        "label": "Intra-articular fracture (loss of joint congruity → delayed/non-union, stiffness)",
        "marks": 1,
        "keywords": [
          "intra-articular",
          "fracture"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r3",
        "label": "Comminuted fracture",
        "marks": 1,
        "keywords": [
          "comminuted",
          "fracture"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r4",
        "label": "Soft tissue interposition",
        "marks": 1,
        "keywords": [
          "soft",
          "tissue",
          "interposition"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r5",
        "label": "Extensive soft tissue injury",
        "marks": 1,
        "keywords": [
          "extensive",
          "soft",
          "tissue",
          "injury"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r6",
        "label": "Damage to blood vessels (poor blood supply)",
        "marks": 1,
        "keywords": [
          "damage",
          "blood",
          "vessels"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r7",
        "label": "Older age",
        "marks": 1,
        "keywords": [
          "older"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r8",
        "label": "Poor general health (diabetes mellitus, underlying malignancy, vitamin deficiency)",
        "marks": 1,
        "keywords": [
          "poor",
          "general",
          "health"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r9",
        "label": "Poor nutritional status (energy, protein, carbohydrate deficiency)",
        "marks": 1,
        "keywords": [
          "poor",
          "nutritional",
          "status"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r10",
        "label": "Smoking",
        "marks": 1,
        "keywords": [
          "smoking"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r11",
        "label": "Drugs (corticosteroids)",
        "marks": 1,
        "keywords": [
          "drugs"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r12",
        "label": "Underlying bone diseases (osteoporosis, osteomalacia, bone tumour/cyst, Paget disease)",
        "marks": 1,
        "keywords": [
          "underlying",
          "bone",
          "diseases"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r13",
        "label": "Improper treatment / inadequate fracture stabilization (excessive mobilization)",
        "marks": 1,
        "keywords": [
          "improper",
          "treatment",
          "inadequate",
          "fracture",
          "stabilization"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r14",
        "label": "Malunion : Broken bone ends are not aligned properly and heal in an abnormal position, causing deformity (e.g., cubitus varus), shortening, ",
        "marks": 1,
        "keywords": [
          "malunion",
          "broken",
          "bone",
          "ends",
          "aligned",
          "properly"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r15",
        "label": "Delayed union : Fracture takes longer than the usual time to unite — >6 months for a long-bone shaft fracture or >3 months for a femoral nec",
        "marks": 1,
        "keywords": [
          "delayed",
          "union",
          "fracture",
          "takes",
          "longer",
          "usual"
        ]
      },
      {
        "id": "msk_pat_l2_6_seq_5_r16",
        "label": "Non-union : Complete failure of a fracture to unite by bony continuity, with no radiologically visible progressive signs of healing, often f",
        "marks": 1,
        "keywords": [
          "non-union",
          "complete",
          "failure",
          "fracture",
          "unite",
          "bony"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_mtf_1",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Soft Tissue Tumours: General Principles, Lipoma, Liposarcoma & Rhabdomyosarcoma (L4)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding soft tissue tumours:",
    "statements": [
      {
        "id": "msk_pat_l4_5_7_mtf_1_a",
        "label": "A",
        "text": "Benign soft tissue tumours are approximately 100 times more common than sarcomas, except for skeletal muscle tumours.",
        "isTrue": true,
        "rationale": "Benign soft tissue tumours outnumber sarcomas ~100:1 overall, with skeletal muscle tumours being the key exception."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_1_b",
        "label": "B",
        "text": "Sarcomas typically metastasize early via regional lymph nodes rather than by the haematogenous route.",
        "isTrue": false,
        "trapWord": "early via regional lymph nodes",
        "rationale": "Sarcomas typically metastasize via the haematogenous route (lungs, liver, bone, brain); lymph node spread occurs late and indicates widespread dissemination."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_1_c",
        "label": "C",
        "text": "Lipomas commonly undergo malignant transformation into liposarcomas if left unexcised.",
        "isTrue": false,
        "trapWord": "commonly",
        "rationale": "Lipomas rarely ever transform into liposarcoma, and sarcomas generally do not arise from benign precursor lesions."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_1_d",
        "label": "D",
        "text": "Amplification of chromosome 12q13–q15 involving the MDM2 gene (an inhibitor of p53) is associated with liposarcoma.",
        "isTrue": true,
        "rationale": "Liposarcoma genetics include amplification of 12q13–q15 (MDM2, which inhibits p53), t(12;16) FUS-DDIT3 fusion, and complex karyotypes."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_1_e",
        "label": "E",
        "text": "Rhabdomyosarcoma is the most common soft tissue tumour in childhood and adolescence (<20 years) and features diagnostic rhabdomyoblasts (\"tadpole/strap cells\").",
        "isTrue": true,
        "rationale": "Rhabdomyosarcoma is the commonest soft tissue tumour in <20 years; microscopy shows densely packed primitive small round cells and diagnostic rhabdomyoblasts (round or elongated tadpole/strap cells with granular eosinophilic cytoplasm)."
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_mtf_2",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Tumour–Genetic/Molecular Abnormality Matching (L4 & L5)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "The following musculoskeletal tumours are correctly matched with their characteristic genetic or molecular abnormality:",
    "statements": [
      {
        "id": "msk_pat_l4_5_7_mtf_2_a",
        "label": "A",
        "text": "Alveolar rhabdomyosarcoma : t(2;13) PAX3-FOXO1 or t(1;13) PAX7-FOXO1 fusion gene",
        "isTrue": true,
        "rationale": "Alveolar rhabdomyosarcoma is driven by t(2;13) PAX3-FOXO1 or t(1;13) PAX7-FOXO1 chimeric transcription factors that disrupt skeletal muscle differentiation."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_2_b",
        "label": "B",
        "text": "Myxoid liposarcoma : t(12;16) FUS-DDIT3 fusion gene arresting adipocytic differentiation",
        "isTrue": true,
        "rationale": "Myxoid liposarcoma carries t(12;16)(q13;p11) forming the FUS-DDIT3 fusion gene, which arrests adipocytic differentiation."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_2_c",
        "label": "C",
        "text": "Giant cell tumour of bone : recurrent H3F3A point mutation with RANKL expression by mononuclear stromal cells",
        "isTrue": true,
        "rationale": "~90–95% of conventional GCTs harbor a specific H3F3A point mutation, and the neoplastic mononuclear stromal cells express RANKL to drive osteoclast-like giant cell formation."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_2_d",
        "label": "D",
        "text": "Primary aneurysmal bone cyst : germline loss-of-function mutations in EXT1 or EXT2 genes",
        "isTrue": false,
        "trapWord": "EXT1 or EXT2 genes",
        "rationale": "Primary aneurysmal bone cyst (ABC) arises de novo due to USP6 gene rearrangements; EXT1/EXT2 germline mutations cause multiple hereditary exostosis (osteochondroma)."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_2_e",
        "label": "E",
        "text": "Osteosarcoma : associated with RB gene mutations and TP53 mutations (Li-Fraumeni syndrome)",
        "isTrue": true,
        "rationale": "Osteosarcoma pathogenesis is linked to RB (retinoblastoma) and TP53 (Li-Fraumeni syndrome) tumour suppressor mutations, as well as rapid bone growth, Paget disease, radiation, and bone infarcts."
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_mtf_3",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Bone & Cartilage Neoplasms and Metastatic Bone Tumours (L5)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding primary and secondary bone and cartilage tumours:",
    "statements": [
      {
        "id": "msk_pat_l4_5_7_mtf_3_a",
        "label": "A",
        "text": "Osteosarcoma is the most common primary malignant bone tumour (excluding haematologic malignancies) and shows a bimodal age distribution (10–20 years and >50 years).",
        "isTrue": true,
        "rationale": "Osteosarcoma is the commonest primary malignant bone tumour (75% in adolescents/young adults 10–20 years; older peak >50 years secondary to Paget disease, radiation, or bone infarcts)."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_3_b",
        "label": "B",
        "text": "Osteoid osteoma is typically larger than 2 cm, arises predominantly in the spine, and responds poorly to NSAIDs.",
        "isTrue": false,
        "trapWord": "larger than 2 cm",
        "rationale": ", \"spine\", \"responds poorly\". Those features describe osteoblastoma; osteoid osteoma is <2 cm, cortical long bones (femur, tibia), with severe nocturnal pain dramatically relieved by NSAIDs (aspirin) due to excess PGE2."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_3_c",
        "label": "C",
        "text": "Osteochondroma is the most common benign bone tumour and radiologically demonstrates continuity of both cortex and medullary cavity with the host bone.",
        "isTrue": true,
        "rationale": "Osteochondroma (exostosis) is the most common benign bone tumour; radiologically, the stalk cortex merges with host cortex and the medullary cavity is continuous with the host bone."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_3_d",
        "label": "D",
        "text": "Enchondroma typically affects the small tubular bones of the hands and feet, whereas conventional chondrosarcoma favours the central skeleton (pelvis, shoulder, ribs).",
        "isTrue": true,
        "rationale": "Enchondromas typically occur in the small bones of the hands and feet, whereas conventional chondrosarcomas commonly involve the pelvis, shoulder, and ribs (rarely distal extremities)."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_3_e",
        "label": "E",
        "text": "Prostate adenocarcinoma bone metastases classically produce purely lytic bone lesions via PTH-related protein secretion.",
        "isTrue": false,
        "trapWord": "purely lytic",
        "rationale": ", \"PTH-related protein\". Prostate adenocarcinoma classically induces a sclerotic (osteoblastic) response by secreting WNT proteins; lytic lesions (via prostaglandins, cytokines, PTHrP) are typical of kidney, lung, GI, and melanoma metastases."
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_mtf_4",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Benign, Premalignant & Non-Melanoma Skin Tumours (L7)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding epithelial skin tumours:",
    "statements": [
      {
        "id": "msk_pat_l4_5_7_mtf_4_a",
        "label": "A",
        "text": "Seborrheic keratosis is a benign keratinocyte proliferation linked to somatic FGFR3 mutations and histologically shows horn cysts and pseudohorn cysts.",
        "isTrue": true,
        "rationale": "Seborrheic keratosis is associated with somatic FGFR3 mutations (stimulating RAS and PI3K/AKT pathways), rarely transforms, and displays sheets of basaloid cells with horn cysts and pseudohorn cysts."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_4_b",
        "label": "B",
        "text": "Actinic keratosis is the most common precursor lesion of basal cell carcinoma and shows solar elastosis in the superficial dermis.",
        "isTrue": false,
        "trapWord": "basal cell carcinoma",
        "rationale": "Actinic keratosis is the most common precursor of cutaneous squamous cell carcinoma (SqCC) (0.1%–2.6%/year progression), though it does show dermal solar elastosis."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_4_c",
        "label": "C",
        "text": "Loss-of-function mutations in PTCH1 causing excessive Hedgehog signalling activation are the molecular hallmark of basal cell carcinoma (BCC).",
        "isTrue": true,
        "rationale": "PTCH1 loss-of-function mutations (removing negative regulation of Hedgehog signalling) are the molecular hallmark of BCC (with TP53 mutations also seen)."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_4_d",
        "label": "D",
        "text": "Basal cell carcinoma frequently metastasizes early to distant organs such as the lungs and liver.",
        "isTrue": false,
        "trapWord": "frequently metastasizes early",
        "rationale": "BCC is slow-growing, locally aggressive (can invade bone/facial sinuses if neglected), and rarely metastasizes to distant sites."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_4_e",
        "label": "E",
        "text": "Histological features of cutaneous squamous cell carcinoma (SqCC) include basement membrane breaching, polygonal eosinophilic cells, and keratin pearls.",
        "isTrue": true,
        "rationale": "Invasive cutaneous SqCC breaches the basement membrane and features sheets/islands of polygonal eosinophilic cells with pleomorphic nuclei, cellular keratinization, and keratin pearls."
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_mtf_5",
    "format": "MTF",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Malignant Melanoma (L7)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding malignant melanoma:",
    "statements": [
      {
        "id": "msk_pat_l4_5_7_mtf_5_a",
        "label": "A",
        "text": "Malignant melanoma is less common than BCC and SqCC, but is the most deadly of all skin cancers.",
        "isTrue": true,
        "rationale": "Melanoma is less frequent than BCC/SqCC but accounts for the highest lethality among skin cancers."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_5_b",
        "label": "B",
        "text": "Familial malignant melanoma is associated with germline mutations in the CDKN2A locus (encoding p16).",
        "isTrue": true,
        "rationale": "Familial melanoma is linked to germline CDKN2A mutations, and loss of CDKN2A/p16 drives transition from radial to vertical growth phase."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_5_c",
        "label": "C",
        "text": "Melanoma in the radial growth phase grows downward as an expansile dermal nodule and already possesses high metastatic potential.",
        "isTrue": false,
        "trapWord": "radial growth phase",
        "rationale": ", \"expansile dermal nodule\", \"high metastatic potential\". Radial growth phase is melanoma in situ with no capacity to invade or metastasize; downward expansile dermal growth with metastatic potential defines the vertical growth phase."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_5_d",
        "label": "D",
        "text": "Histologically, melanoma cells display large irregular nuclei with prominent \"cherry-red\" nucleoli and pagetoid spread in the epidermis.",
        "isTrue": true,
        "rationale": "Melanoma shows pagetoid spread in the radial phase and large cells with irregular nuclear contours, hyperchromasia, and prominent \"cherry-red\" nucleoli in the vertical phase."
      },
      {
        "id": "msk_pat_l4_5_7_mtf_5_e",
        "label": "E",
        "text": "Breslow thickness measures the depth of invasion (in mm) of the vertical growth phase from the top of the granular cell layer and strongly predicts prognosis.",
        "isTrue": true,
        "rationale": "Breslow thickness (mm from the top of the epidermal granular cell layer to the deepest vertical growth phase cell) directly predicts metastatic probability and worse prognosis."
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_1",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Lipoma",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Azizah, a 48-year-old woman, presents with a 3-year history of a solitary, soft, mobile, painless subcutaneous lump on her upper back. Simple excision yields a well-circumscribed, encapsulated, glistening, lobulated homogeneous yellow mass. Microscopy reveals uniform sheets of mature adipocytes with small eccentric nuclei displaced to the periphery and no cellular atypia.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Deep fibromatosis",
        "rationale": "Deep fibromatosis occurs in the abdominal wall (age 30–40) and consists of dense collagen with long unidirectional fascicles, not mature adipocytes."
      },
      {
        "letter": "B",
        "text": "Lipoma",
        "rationale": "Lipoma is the most common soft tissue tumour (mid-adulthood, F > M), presenting as a superficial, well-circumscribed, mobile, painless, encapsulated yellow mass of uniform mature adipocytes without atypia; cured by simple excision."
      },
      {
        "letter": "C",
        "text": "Liposarcoma",
        "rationale": "Liposarcoma is deep-seated, unencapsulated, and contains atypical pleomorphic lipoblasts with scalloped nuclei and mitotic figures."
      },
      {
        "letter": "D",
        "text": "Rhabdomyoma",
        "rationale": "Rhabdomyoma is a benign skeletal muscle tumour of the head and neck composed of polygonal rhabdomyoblasts (\"spider\" cells)."
      }
    ],
    "clinicalPearl": "A superficial, mobile, painless, encapsulated yellow mass composed of uniform mature adipocytes with eccentric nuclei and zero atypia is a benign lipoma."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_2",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST diagnostic cell identified on microscopy is a — Lipoblast",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Bakar, a 67-year-old man, presents with a large, deep, fixed painless mass in the intermuscular region of his left thigh. Surgical resection shows a large, unencapsulated yellow-white lobulated tumour with haemorrhagic spots and myxoid areas. Microscopy demonstrates pleomorphic hyperchromatic cells, mitotic figures, and characteristic multivacuolated cells whose cytoplasmic lipid vacuoles indent and scallop the atypical nuclei.",
    "question": "The MOST diagnostic cell identified on microscopy is a:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Osteoclast-like giant cell",
        "rationale": "Osteoclast-like giant cells are characteristic of giant cell tumour of bone and aneurysmal bone cyst."
      },
      {
        "letter": "B",
        "text": "Rhabdomyoblast",
        "rationale": "Rhabdomyoblasts (\"tadpole/strap cells\") with granular eosinophilic cytoplasm are diagnostic of rhabdomyosarcoma."
      },
      {
        "letter": "C",
        "text": "Lipoblast",
        "rationale": "Lipoblasts—immature fetal-like adipocytes containing univacuolated or multivacuolated cytoplasmic lipid droplets that indent/scallop hyperchromatic bizarre nuclei—are the diagnostic hallmark of liposarcoma."
      },
      {
        "letter": "D",
        "text": "Koilocyte",
        "rationale": "Koilocytes are HPV-infected squamous epithelial cells with perinuclear halos, not adipose sarcoma cells."
      }
    ],
    "clinicalPearl": "Deep-seated thigh/retroperitoneal mass in an older adult (60s–70s) + multivacuolated lipoblasts scalloping atypical nuclei = liposarcoma."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_3",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Rhabdomyosarcoma",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 5-year-old girl is brought to hospital with painless unilateral orbital swelling and bloody nasal discharge. Imaging reveals an aggressive soft tissue mass arising in the paranasal sinus. Biopsy demonstrates densely packed, primitive small round-to-oval cells with hyperchromatic nuclei and scant cytoplasm, interspersed with elongated \"tadpole/strap\" cells containing granular, stringy eosinophilic cytoplasm.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Synovial sarcoma",
        "rationale": "Synovial sarcoma affects young adults (15–40 years) in the thigh/leg with t(X;18) SS18-SSX fusions and tight fascicles of basophilic spindle cells."
      },
      {
        "letter": "B",
        "text": "Ewing sarcoma",
        "rationale": "Ewing sarcoma arises in the diaphysis of long bones (t(11;22) EWS-FLI1) and consists of uniform small round cells without eosinophilic strap/tadpole rhabdomyoblasts."
      },
      {
        "letter": "C",
        "text": "Liposarcoma",
        "rationale": "Liposarcoma predominantly affects older adults (60s–70s) in deep extremities/retroperitoneum and contains lipoblasts."
      },
      {
        "letter": "D",
        "text": "Rhabdomyosarcoma",
        "rationale": "Rhabdomyosarcoma is the most common soft tissue tumour in children and adolescents (<20 years), frequently arising in sites with little skeletal muscle (sinuses, head & neck, genitourinary tract) and characterized by diagnostic rhabdomyoblasts (tadpole/strap cells rich in thick and thin filaments)."
      }
    ],
    "clinicalPearl": "Childhood (<20 y) head/neck, sinus, or GU tract tumour with eosinophilic \"tadpole/strap\" rhabdomyoblasts = rhabdomyosarcoma."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_4",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST typical route and primary organ of distant meta — Haematogenous spread to the lungs",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Zul, a 58-year-old man, is diagnosed with a high-grade, deep-seated soft tissue sarcoma of the proximal thigh. During staging workup, the oncology team explains that prognosis depends on histologic grade and stage, and prioritizes imaging of the most frequent site of distant spread.",
    "question": "The MOST typical route and primary organ of distant metastasis for soft tissue sarcomas is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Haematogenous spread to the lungs",
        "rationale": "The typical mode of metastasis for soft tissue sarcomas is the haematogenous route, spreading primarily to the lungs (as well as liver, bone, and brain)."
      },
      {
        "letter": "B",
        "text": "Direct extension to adjacent joints",
        "rationale": "Local invasion occurs, but distant metastasis is not defined by direct joint extension."
      },
      {
        "letter": "C",
        "text": "Intraspinal seeding via Batson plexus",
        "rationale": "Intraspinal seeding via the Batson venous plexus is a pathway for metastatic bone carcinomas (e.g., prostate), not the typical soft tissue sarcoma route."
      },
      {
        "letter": "D",
        "text": "Early lymphatic spread to inguinal nodes",
        "rationale": "Lymph node metastasis in soft tissue sarcomas occurs late and signifies widespread dissemination rather than early spread."
      }
    ],
    "clinicalPearl": "Soft tissue sarcomas metastasize predominantly via the haematogenous route (especially to the lungs); lymph node involvement is late and ominous."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_5",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Select the SINGLE best answer. — Lace-like malignant osteoid",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 16-year-old boy presents with a 3-month history of progressive right knee pain that is worse at night, accompanied by a tender swelling over the distal femur. Plain radiograph reveals a destructive, poorly defined mixed lytic and sclerotic metaphyseal mass with a \"sunburst\" periosteal reaction and an elevated periosteum (Codman triangle). Biopsy shows pleomorphic malignant cells producing irregular, lace-like eosinophilic material. The KEY diagnostic histological hallmark confirming osteosarcoma is:",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Multivacuolated lipoblasts",
        "rationale": "Multivacuolated lipoblasts are diagnostic of liposarcoma."
      },
      {
        "letter": "B",
        "text": "Lace-like malignant osteoid",
        "rationale": "Direct production of irregular, lace-like eosinophilic malignant osteoid (or immature woven bone) by pleomorphic neoplastic cells is the definitive diagnostic hallmark of osteosarcoma (whereas Codman triangle is characteristic but not diagnostic)."
      },
      {
        "letter": "C",
        "text": "Sheets of osteoclast giant cells",
        "rationale": "Uniform sheets of osteoclast-type giant cells with mononuclear stromal cells define giant cell tumour of bone."
      },
      {
        "letter": "D",
        "text": "Benign hyaline cartilage cap",
        "rationale": "A benign hyaline cartilage cap overlying a bony stalk is characteristic of osteochondroma."
      }
    ],
    "clinicalPearl": "Distal femur/proximal tibia metaphysis in a teenager + sunburst/Codman triangle + lace-like malignant osteoid = osteosarcoma (50% occur around the knee)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_6",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MAIN mediator responsible for this patient's classic — Prostaglandin E2",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Ahmad, an 18-year-old college student, complains of severe localized pain in his right shin for 4 months that awakens him every night and is dramatically relieved within 30 minutes of taking aspirin. CT scan of the tibia demonstrates a well-circumscribed 1.2 cm cortical radiolucent nidus surrounded by dense reactive bone sclerosis.",
    "question": "The MAIN mediator responsible for this patient's classic nocturnal pain is excess tumour production of:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "WNT proteins",
        "rationale": "WNT proteins are secreted by prostate adenocarcinoma metastases to stimulate osteoblastic (sclerotic) bone formation."
      },
      {
        "letter": "B",
        "text": "Histamine",
        "rationale": "Histamine does not mediate osteoid osteoma bone pain."
      },
      {
        "letter": "C",
        "text": "Prostaglandin E2",
        "rationale": "Osteoid osteoma (<2 cm cortical nidus with marked reactive sclerosis) produces excess prostaglandin E2 (PGE2), causing severe nocturnal pain that is dramatically relieved by NSAIDs/aspirin."
      },
      {
        "letter": "D",
        "text": "Parathyroid hormone–related protein",
        "rationale": "PTHrP is secreted by metastatic lytic carcinomas (e.g., lung, kidney) to stimulate osteoclastic bone resorption, not osteoid osteoma pain."
      }
    ],
    "clinicalPearl": "Small (<2 cm) cortical radiolucent nidus + dense reactive sclerosis + nocturnal pain dramatically relieved by aspirin (excess PGE2) = osteoid osteoma."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_7",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Giant cell tumour of bone",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Nadia, a 29-year-old woman, presents with progressive right knee pain, swelling, and reduced range of motion mimicking arthritis. Plain X-ray shows an eccentric, well-defined, non-sclerotic lytic lesion with a \"soap bubble\" appearance located in the epiphysis of the distal femur extending to the subchondral bone. Biopsy reveals numerous osteoclast-type multinucleated giant cells uniformly distributed among mononuclear stromal cells.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Aneurysmal bone cyst",
        "rationale": "Aneurysmal bone cyst occurs mainly in patients <20 years in the metaphysis, showing blood-filled cavities with fluid–fluid levels on MRI and giant cells confined to fibrous septa."
      },
      {
        "letter": "B",
        "text": "Chondrosarcoma",
        "rationale": "Chondrosarcoma typically affects adults >40 years in the central skeleton (pelvis, shoulder, ribs) with atypical chondrocytes in a chondromyxoid matrix."
      },
      {
        "letter": "C",
        "text": "Osteoblastoma",
        "rationale": "Osteoblastoma (>2 cm) typically arises in the posterior elements of the spine with woven bone trabeculae and osteoblastic rimming."
      },
      {
        "letter": "D",
        "text": "Giant cell tumour of bone",
        "rationale": "Giant cell tumour (GCT) is a locally aggressive benign epiphyseal neoplasm of young adults (20–40 years, slight female predominance) around the knee/distal radius, showing a \"soap bubble\" lytic epiphyseal lesion and uniformly distributed osteoclast-type giant cells driven by RANKL-expressing mononuclear stromal cells (H3F3A mutation)."
      }
    ],
    "clinicalPearl": "Young adult (20–40 y) + epiphyseal \"soap bubble\" lytic lesion around the knee + uniform osteoclast-type giant cells (H3F3A / RANKL) = Giant Cell Tumour (GCT)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_8",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Aneurysmal bone cyst",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 14-year-old girl presents with a painful, rapidly expanding swelling of her proximal right tibia. Plain radiograph demonstrates an eccentric, expansile, \"blow-out\" osteolytic lesion in the metaphysis, and MRI reveals characteristic fluid–fluid levels. Biopsy shows multiple blood-filled cystic spaces lacking an endothelial lining, separated by fibrous septa containing fibroblasts, osteoclast-type giant cells, and reactive woven bone.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Aneurysmal bone cyst",
        "rationale": "Aneurysmal bone cyst (ABC) affects children/adolescents (<20 years) in the metaphysis of long bones (or posterior vertebrae), producing a \"blow-out\" expansile lytic lesion with characteristic MRI fluid–fluid levels and non-endothelialized blood-filled spaces separated by cellular fibrous septa (primary ABC linked to USP6 rearrangements)."
      },
      {
        "letter": "B",
        "text": "Giant cell tumour of bone",
        "rationale": "GCT is a solid epiphyseal tumour in 20–40 year olds where fluid–fluid levels are rare."
      },
      {
        "letter": "C",
        "text": "Osteoid osteoma",
        "rationale": "Osteoid osteoma is a <2 cm cortical nidus with marked reactive sclerosis, not a blood-filled expansile metaphyseal lesion."
      },
      {
        "letter": "D",
        "text": "Enchondroma",
        "rationale": "Enchondroma is a benign hyaline cartilage nodule typically in the small bones of the hands and feet with central calcifications and an intact cortex."
      }
    ],
    "clinicalPearl": "Adolescent (<20 y) + metaphyseal \"blow-out\" lytic lesion + MRI fluid–fluid levels + blood-filled spaces without endothelial lining = Aneurysmal Bone Cyst (ABC)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_9",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Osteochondroma",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Amir, a 19-year-old man, notices a painless, slow-growing hard lump near his left knee that stopped enlarging after his growth plates fused. Plain radiograph reveals a pedunculated, mushroom-shaped bony excrescence arising from the distal femoral metaphysis whose cortex and medullary cavity are directly continuous with those of the host femur, capped by benign hyaline cartilage.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Osteosarcoma",
        "rationale": "Osteosarcoma is an aggressive, destructive metaphyseal tumour with sunburst periosteal reaction, Codman triangle, and malignant osteoid."
      },
      {
        "letter": "B",
        "text": "Osteochondroma",
        "rationale": "Osteochondroma (exostosis) is the most common benign bone tumour (M:F = 3:1), arising from the metaphysis of endochondral long bones (especially around the knee) as a cartilage-capped bony stalk whose cortex and medullary cavity merge continuously with the host bone."
      },
      {
        "letter": "C",
        "text": "Chondrosarcoma",
        "rationale": "Chondrosarcoma is a destructive malignant cartilage-forming tumour in adults >40 years involving the central skeleton (pelvis, shoulder, ribs) with endosteal scalloping and atypical binucleated/multinucleated chondrocytes."
      },
      {
        "letter": "D",
        "text": "Enchondroma",
        "rationale": "Enchondroma is an intramedullary hyaline cartilage nodule typically occurring in the small tubular bones of the hands and feet, without a protruding stalk."
      }
    ],
    "clinicalPearl": "Continuity of both cortex and medullary cavity with the host bone + benign hyaline cartilage cap = osteochondroma (15% occur in autosomal dominant multiple hereditary exostosis with EXT1/EXT2 mutations)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_10",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely primary malignancy responsible for these — Prostate adenocarcinoma",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Lim, a 68-year-old man, presents with progressive lower back and pelvic bone pain. A radionuclide bone scan shows multiple dark \"hot spots\" throughout the vertebral column, pelvis, and ribs, and plain radiographs confirm purely sclerotic (osteoblastic) bone lesions.",
    "question": "The MOST likely primary malignancy responsible for these osteoblastic bone metastases is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Malignant melanoma",
        "rationale": "Malignant melanoma typically produces lytic bone metastases, not purely sclerotic lesions."
      },
      {
        "letter": "B",
        "text": "Primary lung carcinoma",
        "rationale": "Lung carcinoma typically produces lytic (or mixed) bone metastases rather than purely sclerotic lesions."
      },
      {
        "letter": "C",
        "text": "Prostate adenocarcinoma",
        "rationale": "Prostate adenocarcinoma is the classic primary cancer producing sclerotic (osteoblastic) bone metastases via secretion of WNT proteins that stimulate osteoblastic bone formation (remember the \"lead kettle\" PBKTL mnemonic: Prostate, Breast, Kidney, Thyroid, Lung)."
      },
      {
        "letter": "D",
        "text": "Renal cell carcinoma",
        "rationale": "Renal cell carcinoma (and thyroid carcinoma) classically produces solitary, purely lytic bone metastases."
      }
    ],
    "clinicalPearl": "Over 75% of adult skeletal metastases come from PBKTL (Prostate, Breast, Kidney, Thyroid, Lung); prostate classically produces WNT-driven sclerotic (osteoblastic) metastases."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_11",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Seborrheic keratosis",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Hassan, a 65-year-old man, visits the dermatology clinic for multiple well-circumscribed, dark brown, \"coin-like\" waxy, velvety exophytic plaques on his upper trunk that have appeared gradually over several years. Biopsy reveals benign proliferation of sheets of basaloid keratinocytes with hyperkeratosis, keratin-filled horn cysts, and pseudohorn cysts communicating with the surface.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Basal cell carcinoma",
        "rationale": "BCC presents as a pearly papule with telangiectasia and rolled borders (\"rodent ulcer\") showing peripheral nuclear palisading and cleft retraction artifacts."
      },
      {
        "letter": "B",
        "text": "Squamous cell carcinoma",
        "rationale": "Cutaneous SqCC shows invasive polygonal eosinophilic cells breaching the basement membrane with keratin pearls."
      },
      {
        "letter": "C",
        "text": "Actinic keratosis",
        "rationale": "Actinic keratosis presents as small (<1 cm), poorly defined, rough sandpaper-like lesions on sun-damaged skin with lower epidermal basal atypia and dermal solar elastosis."
      },
      {
        "letter": "D",
        "text": "Seborrheic keratosis",
        "rationale": "Seborrheic keratosis is a benign keratinocyte proliferation in middle-aged/elderly individuals (associated with somatic FGFR3 mutations), classically presenting as round, coin-like, waxy brown plaques with basaloid cells, horn cysts, and pseudohorn cysts."
      }
    ],
    "clinicalPearl": "Well-circumscribed, coin-like, waxy brown plaque + basaloid sheets + horn cysts/pseudohorn cysts (somatic FGFR3 mutation) = benign seborrheic keratosis."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_12",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Actinic keratosis",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik David, a 58-year-old fair-skinned outdoor golfer, presents with several small (<1 cm), poorly defined reddish-tan lesions with a rough, sandpaper-like consistency over his bald scalp and the dorsum of his hands. Biopsy shows hyperkeratosis, parakeratosis, basal cell atypia confined to the lower epidermis (with TP53 mutation), and blue-grey elastic fibres (solar elastosis) in the superficial dermis.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Actinic keratosis",
        "rationale": "Actinic keratosis is the most common premalignant precursor of cutaneous squamous cell carcinoma (>40 years, M > F, sun-damaged skin), presenting as <1 cm rough sandpaper-like lesions (or cutaneous horns) with lower epidermal basal atypia, parakeratosis, and dermal solar elastosis."
      },
      {
        "letter": "B",
        "text": "Seborrheic keratosis",
        "rationale": "Seborrheic keratosis is a benign waxy, coin-like plaque with horn cysts and no epidermal dysplasia."
      },
      {
        "letter": "C",
        "text": "Basal cell carcinoma",
        "rationale": "BCC is an invasive intradermal basaloid tumour with peripheral palisading and PTCH1 mutations, not a small sandpaper-like epidermal dysplasia."
      },
      {
        "letter": "D",
        "text": "Malignant melanoma",
        "rationale": "Malignant melanoma is a pigmented melanocytic malignancy with ABCDE warning signs and cherry-red nucleoli."
      }
    ],
    "clinicalPearl": "Small (<1 cm), rough, sandpaper-like sun-exposed lesion with lower epidermal atypia and dermal solar elastosis = actinic keratosis (most common precursor of cutaneous SqCC)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_13",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST characteristic molecular hallmark of this tumou — PTCH1",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Muthu, a 70-year-old retired plantation supervisor, presents with a slow-growing, pearly papule on the side of his nose featuring prominent dilated subepidermal blood vessels (telangiectasia), rolled borders, and central ulceration (\"rodent ulcer\"). Biopsy demonstrates intradermal nests of basaloid cells with scant cytoplasm, peripheral nuclear palisading, and cleft retraction artifacts within a mucinous stroma.",
    "question": "The MOST characteristic molecular hallmark of this tumour is a loss-of-function mutation in:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "BRAF",
        "rationale": "BRAF (or RAS) is the initiating mutation commonly seen in benign naevi and malignant melanoma, not BCC."
      },
      {
        "letter": "B",
        "text": "PTCH1",
        "rationale": "Basal cell carcinoma (the most common malignant skin tumour; pearly papule, telangiectasia, rolled borders, peripheral palisading, cleft retraction) has loss-of-function mutations in PTCH1 (activating Hedgehog signalling) as its molecular hallmark (and is also linked to Gorlin syndrome and TP53 mutations)."
      },
      {
        "letter": "C",
        "text": "CDKN2A",
        "rationale": "CDKN2A (encoding p16) mutations are associated with familial melanoma and transition to vertical growth phase."
      },
      {
        "letter": "D",
        "text": "FGFR3",
        "rationale": "Somatic FGFR3 mutations are associated with benign seborrheic keratosis."
      }
    ],
    "clinicalPearl": "Pearly papule + telangiectasia + rolled borders (\"rodent ulcer\") + peripheral nuclear palisading + cleft retraction artifacts = BCC (PTCH1 / Hedgehog pathway)."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_14",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST likely diagnosis is — Squamous cell carcinoma",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Encik Salleh, a 72-year-old man with a decades-old chronic non-healing burn scar on his lower leg, develops a firm, reddish, indurated, ulcerated hyperkeratotic nodule over the scar. Histopathology reveals invasive sheets and islands of polygonal malignant cells with abundant eosinophilic cytoplasm, pleomorphic nuclei, prominent nucleoli, and concentric keratin pearls breaching the basement membrane.",
    "question": "The MOST likely diagnosis is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Basal cell carcinoma",
        "rationale": "BCC consists of basaloid cells with scant cytoplasm and peripheral palisading, not polygonal eosinophilic cells forming keratin pearls."
      },
      {
        "letter": "B",
        "text": "Malignant melanoma",
        "rationale": "Melanoma is a melanocytic tumour with pagetoid spread and cherry-red nucleoli, lacking keratin pearls."
      },
      {
        "letter": "C",
        "text": "Squamous cell carcinoma",
        "rationale": "Cutaneous squamous cell carcinoma (2nd most common skin cancer; risk factors include UV/TP53, actinic keratosis, chronic non-healing ulcers, chronic osteomyelitis, and old burn scars) shows basement membrane invasion by polygonal eosinophilic cells with keratin pearls; tumours arising in burn scars behave more aggressively."
      },
      {
        "letter": "D",
        "text": "Actinic keratosis",
        "rationale": "Actinic keratosis is a premalignant lesion confined to the lower epidermis without breaching the basement membrane."
      }
    ],
    "clinicalPearl": "Invasive polygonal eosinophilic cells breaching the basement membrane + keratin pearls (especially in sun-damaged skin, chronic ulcers, osteomyelitis, or old burn scars) = Squamous Cell Carcinoma."
  },
  {
    "id": "msk_pat_l4_5_7_sbaq_15",
    "format": "SBAQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "The MOST important histological measurement predicting h — Breslow thickness",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Puan Mei, a 52-year-old woman, notices a pre-existing mole on her back enlarging to 9 mm with asymmetry, irregular borders, and variegated black, brown, and dark-blue pigmentation. Excisional biopsy confirms malignant melanoma in the vertical growth phase with large dermal tumour cells containing prominent \"cherry-red\" nucleoli.",
    "question": "The MOST important histological measurement predicting her probability of metastasis and overall prognosis is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Presence of horn cysts",
        "rationale": "Horn cysts are a benign feature of seborrheic keratosis."
      },
      {
        "letter": "B",
        "text": "Degree of solar elastosis",
        "rationale": "Solar elastosis is a feature of chronic UV dermal damage seen in actinic keratosis, not the staging predictor for melanoma metastasis."
      },
      {
        "letter": "C",
        "text": "Number of keratin pearls",
        "rationale": "Keratin pearls are a histological feature of well-differentiated squamous cell carcinoma, not melanoma."
      },
      {
        "letter": "D",
        "text": "Breslow thickness",
        "rationale": "Breslow thickness—the depth of invasion (in mm) of the vertical growth phase nodule measured from the top of the granular cell layer of the overlying epidermis—is the strongest predictor of metastatic probability and prognosis in malignant melanoma."
      }
    ],
    "clinicalPearl": "Breslow thickness (depth in mm from the top of the granular cell layer in vertical growth phase) is the single most important predictor of metastasis and prognosis in malignant melanoma."
  },
  {
    "id": "msk_pat_l4_5_7_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Lipoma vs. Liposarcoma (L4)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare and contrast the gross (macroscopic) and microscopic morphological features of lipoma and liposarcoma. (4 M)\n(b) State TWO (2) genetic abnormalities associated with liposarcoma. (2 M)",
    "totalMarks": 11,
    "modelAnswer": "(a) Gross and microscopic comparison (4 M):\nGross (macroscopic) features (2 M):\nLipoma: Well-circumscribed, encapsulated, round-to-oval, soft, glistening/greasy, lobulated, homogeneous yellow mass (usually superficial/subcutaneous). (1 M)\nLiposarcoma: Large, unencapsulated, round-to-oval, yellow-white lobulated mass (usually deep extremity/retroperitoneum) with haemorrhagic spots and myxoid change. (1 M)\nMicroscopic features (2 M):\nLipoma: Sheets of uniform mature adipocytes with small eccentric nuclei displaced to the periphery by a single large lipid globule, well-defined edge, no cellular atypia. (1 M)\nLiposarcoma: Proliferation of atypical lipoblasts (univacuolated/multivacuolated cytoplasmic lipid vacuoles that indent/scallop the nucleus), pleomorphic cells, hyperchromatic bizarre nuclei, and mitotic figures (± myxoid change). (1 M)\n(b) Genetic abnormalities in liposarcoma (2 M):\n1 M each, max 2 M — accept any 2:\n1. Amplification of chromosome 12q13–q15, including the MDM2 gene (which encodes a potent inhibitor of p53). (1 M)\n2. t(12;16)(q13;p11) producing the FUS-DDIT3 fusion gene (myxoid liposarcoma; arrests adipocytic differentiation). (1 M)\n3. Complex karyotypes (>2 chromosomal abnormalities / aneuploidy / genetic instability). (1 M)",
    "rubric": [
      {
        "id": "msk_pat_l4_5_7_seq_1_r1",
        "label": "Gross (macroscopic) features :",
        "marks": 2,
        "keywords": [
          "gross",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r2",
        "label": "Lipoma: Well-circumscribed, encapsulated, round-to-oval, soft, glistening/greasy, lobulated, homogeneous yellow mass (usually superficial/su",
        "marks": 1,
        "keywords": [
          "lipoma",
          "well-circumscribed",
          "encapsulated",
          "round-to-oval",
          "soft",
          "glistening"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r3",
        "label": "Liposarcoma: Large, unencapsulated, round-to-oval, yellow-white lobulated mass (usually deep extremity/retroperitoneum) with haemorrhagic sp",
        "marks": 1,
        "keywords": [
          "liposarcoma",
          "large",
          "unencapsulated",
          "round-to-oval",
          "yellow-white",
          "lobulated"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r4",
        "label": "Microscopic features :",
        "marks": 2,
        "keywords": [
          "microscopic",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r5",
        "label": "Lipoma: Sheets of uniform mature adipocytes with small eccentric nuclei displaced to the periphery by a single large lipid globule, well-def",
        "marks": 1,
        "keywords": [
          "lipoma",
          "sheets",
          "uniform",
          "mature",
          "adipocytes",
          "small"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r6",
        "label": "Liposarcoma: Proliferation of atypical lipoblasts (univacuolated/multivacuolated cytoplasmic lipid vacuoles that indent/scallop the nucleus)",
        "marks": 1,
        "keywords": [
          "liposarcoma",
          "proliferation",
          "atypical",
          "lipoblasts",
          "pleomorphic",
          "cells"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r7",
        "label": "1. Amplification of chromosome 12q13–q15, including the MDM2 gene (which encodes a potent inhibitor of p53).",
        "marks": 1,
        "keywords": [
          "amplification",
          "chromosome",
          "12q13",
          "including",
          "mdm2",
          "gene"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r8",
        "label": "2. t(12;16)(q13;p11) producing the FUS-DDIT3 fusion gene (myxoid liposarcoma; arrests adipocytic differentiation).",
        "marks": 1,
        "keywords": [
          "producing",
          "fus-ddit3",
          "fusion",
          "gene"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_1_r9",
        "label": "3. Complex karyotypes (>2 chromosomal abnormalities / aneuploidy / genetic instability).",
        "marks": 1,
        "keywords": [
          "complex",
          "karyotypes"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Osteosarcoma & Osteoid Osteoma vs. Osteoblastoma (L5)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the classic radiological and microscopic features of osteosarcoma. (3 M)\n(b) Compare osteoid osteoma and osteoblastoma in terms of size, pain & NSAID response, and common anatomical site. (3 M)",
    "totalMarks": 8.5,
    "modelAnswer": "(a) Radiological and microscopic features of osteosarcoma (3 M):\nRadiological features (1.5 M):\nMixed lytic and sclerotic (blastic) lesion with poorly defined / infiltrative margins (typically metaphysis around the knee). (0.5 M)\nPeriosteal reaction: Sunburst appearance (0.5 M) and Codman triangle (elevated periosteum — characteristic but not diagnostic) (0.5 M).\nMicroscopic features (1.5 M):\nPleomorphic malignant cells with large hyperchromatic nuclei, bizarre tumour giant cells, and mitoses (± necrosis). (0.5 M)\nMalignant osteoid (key diagnostic hallmark): irregular, lace-like eosinophilic material (immature bone) produced directly by malignant tumour cells. (1 M)\n(b) Osteoid osteoma vs. Osteoblastoma (3 M):\nSize (1 M): Osteoid osteoma: <2 cm (0.5 M) vs. Osteoblastoma: >2 cm (0.5 M).\nPain & NSAID response (1 M): Osteoid osteoma: Severe nocturnal pain, good/dramatic response to NSAIDs/aspirin (due to excess PGE2) (0.5 M) vs. Osteoblastoma: Dull, persistent pain, poor response to NSAIDs (0.5 M).\nCommon site (1 M): Osteoid osteoma: Cortical long bones (femur, tibia; marked sclerosis) (0.5 M) vs. Osteoblastoma: Spine (posterior elements of vertebrae; minimal sclerosis) (0.5 M).",
    "rubric": [
      {
        "id": "msk_pat_l4_5_7_seq_2_r1",
        "label": "Radiological features :",
        "marks": 1.5,
        "keywords": [
          "radiological",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r2",
        "label": "Mixed lytic and sclerotic (blastic) lesion with poorly defined / infiltrative margins (typically metaphysis around the knee).",
        "marks": 0.5,
        "keywords": [
          "mixed",
          "lytic",
          "sclerotic",
          "lesion",
          "poorly",
          "defined"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r3",
        "label": "Periosteal reaction: Sunburst appearance and Codman triangle (elevated periosteum — characteristic but not diagnostic)",
        "marks": 0.5,
        "keywords": [
          "periosteal",
          "reaction",
          "sunburst",
          "appearance",
          "codman",
          "triangle"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r4",
        "label": "Microscopic features :",
        "marks": 1.5,
        "keywords": [
          "microscopic",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r5",
        "label": "Pleomorphic malignant cells with large hyperchromatic nuclei, bizarre tumour giant cells, and mitoses (± necrosis).",
        "marks": 0.5,
        "keywords": [
          "pleomorphic",
          "malignant",
          "cells",
          "large",
          "hyperchromatic",
          "nuclei"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r6",
        "label": "Malignant osteoid (key diagnostic hallmark): irregular, lace-like eosinophilic material (immature bone) produced directly by malignant tumou",
        "marks": 1,
        "keywords": [
          "malignant",
          "osteoid",
          "irregular",
          "lace-like",
          "eosinophilic",
          "material"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r7",
        "label": "Size : Osteoid osteoma: <2 cm vs. Osteoblastoma: >2 cm",
        "marks": 1,
        "keywords": [
          "size",
          "osteoid",
          "osteoma",
          "osteoblastoma"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r8",
        "label": "Pain & NSAID response : Osteoid osteoma: Severe nocturnal pain, good/dramatic response to NSAIDs/aspirin (due to excess PGE2) vs. Osteoblast",
        "marks": 1,
        "keywords": [
          "pain",
          "nsaid",
          "response",
          "osteoid",
          "osteoma",
          "severe"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_2_r9",
        "label": "Common site : Osteoid osteoma: Cortical long bones (femur, tibia; marked sclerosis) vs. Osteoblastoma: Spine (posterior elements of vertebra",
        "marks": 1,
        "keywords": [
          "common",
          "site",
          "osteoid",
          "osteoma",
          "cortical",
          "long"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "GCT vs. ABC & Metastatic Bone Tumours (L5)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare giant cell tumour (GCT) and aneurysmal bone cyst (ABC) in terms of typical age group, anatomical location, radiology/MRI findings, and microscopy. (4 M)\n(b) List the FIVE (5) most common primary cancers that metastasize to bone in adults and explain why the axial skeleton is preferentially affected. (2 M)",
    "totalMarks": 6,
    "modelAnswer": "(a) GCT vs. ABC (4 M):\nAge group (1 M): GCT: 20–40 years (young adults) (0.5 M) vs. ABC: <20 years (children and adolescents, first two decades) (0.5 M).\nLocation (1 M): GCT: Epiphysis of long bones (extending to subchondral bone, around knee/distal radius) (0.5 M) vs. ABC: Metaphysis of long bones (femur, tibia, humerus) or posterior vertebrae (0.5 M).\nRadiology/MRI (1 M): GCT: Eccentric, well-defined non-sclerotic lytic \"soap bubble\" lesion; solid tumour (fluid–fluid levels rare) (0.5 M) vs. ABC: Eccentric, expansile \"blow-out\" lytic lesion with characteristic fluid–fluid levels on MRI (0.5 M).\nMicroscopy (1 M): GCT: Diffuse, uniformly distributed osteoclast-type multinucleated giant cells in a background of mononuclear stromal cells (0.5 M) vs. ABC: Multiple blood-filled cystic spaces (no endothelial lining) separated by fibrous septa containing fibroblasts, osteoclast-type giant cells, and reactive woven bone (0.5 M).\n(b) Adult bone metastases (2 M):\nFive most common primary sites (1 M): Prostate, Breast, Kidney, Thyroid, and Lung (\"lead kettle\" / PBKTL — award 1 M for all 5; 0.5 M for 3–4).\nReason axial skeleton is preferentially affected (1 M): The axial skeleton (vertebral column, pelvis, ribs, skull, sternum) contains red marrow with a rich capillary network and slow blood flow, which facilitates implantation and growth of metastatic tumour cells (also mention Batson venous plexus for intraspinal seeding as bonus/valid point).",
    "rubric": [
      {
        "id": "msk_pat_l4_5_7_seq_3_r1",
        "label": "Age group : GCT: 20–40 years (young adults) vs. ABC: <20 years (children and adolescents, first two decades)",
        "marks": 1,
        "keywords": [
          "group",
          "years"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_3_r2",
        "label": "Location : GCT: Epiphysis of long bones (extending to subchondral bone, around knee/distal radius) vs. ABC: Metaphysis of long bones (femur,",
        "marks": 1,
        "keywords": [
          "location",
          "epiphysis",
          "long",
          "bones",
          "metaphysis",
          "posterior"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_3_r3",
        "label": "Radiology/MRI : GCT: Eccentric, well-defined non-sclerotic lytic \"soap bubble\" lesion; solid tumour (fluid–fluid levels rare) vs. ABC: Eccen",
        "marks": 1,
        "keywords": [
          "radiology",
          "eccentric",
          "well-defined",
          "non-sclerotic",
          "lytic",
          "soap"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_3_r4",
        "label": "Microscopy : GCT: Diffuse, uniformly distributed osteoclast-type multinucleated giant cells in a background of mononuclear stromal cells vs.",
        "marks": 1,
        "keywords": [
          "microscopy",
          "diffuse",
          "uniformly",
          "distributed",
          "osteoclast-type",
          "multinucleated"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_3_r5",
        "label": "Five most common primary sites : Prostate, Breast, Kidney, Thyroid, and Lung (\"lead kettle\" / PBKTL — award 1 M for all 5; 0.5 M for 3–4).",
        "marks": 1,
        "keywords": [
          "five",
          "most",
          "common",
          "primary",
          "sites",
          "prostate"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_3_r6",
        "label": "Reason axial skeleton is preferentially affected : The axial skeleton (vertebral column, pelvis, ribs, skull, sternum) contains red marrow w",
        "marks": 1,
        "keywords": [
          "reason",
          "axial",
          "skeleton",
          "preferentially",
          "affected",
          "contains"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Basal Cell Carcinoma vs. Squamous Cell Carcinoma (L7)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare and contrast the gross and microscopic features of basal cell carcinoma (BCC) and cutaneous squamous cell carcinoma (SqCC). (4 M)\n(b) State the molecular hallmark of BCC (1 M) and explain how chronic UV radiation–induced TP53 mutation drives the pathogenesis of SqCC (1 M).",
    "totalMarks": 10,
    "modelAnswer": "(a) Gross and microscopic comparison of BCC vs. SqCC (4 M):\nGross features (2 M):\nBCC: Pearly papule with prominent dilated subepidermal blood vessels (telangiectasia), rolled borders, and central ulceration (\"rodent ulcer\"). (1 M)\nSqCC: Well-defined reddish, indurated, nodular and ulcerated lesion with a hyperkeratotic scaly plaque (± irregular borders). (1 M)\nMicroscopic features (2 M):\nBCC: Intradermal nests/nodules of basaloid cells (high N/C ratio, scant cytoplasm, hyperchromatic nuclei), peripheral nuclear palisading, and cleft retraction artifacts in myxoid/fibrotic stroma. (1 M)\nSqCC: Invasive sheets/islands breaching the basement membrane composed of polygonal cells with abundant eosinophilic cytoplasm, pleomorphic nuclei, prominent nucleoli, and cellular keratinization / keratin pearls (with abnormal mitoses). (1 M)\n(b) Molecular pathogenesis of BCC & SqCC (2 M):\nBCC molecular hallmark (1 M): Loss-of-function mutations in PTCH1 (tumour suppressor gene) → removes negative regulation → excessive Hedgehog signalling pathway activation → cell growth and survival. (1 M)\nSqCC UV-induced TP53 pathway (1 M): Chronic UV causes DNA damage and TP53 mutation → loss of p53-mediated G1 cell cycle arrest, DNA repair, or apoptosis → damaged DNA repaired by error-prone mechanisms → accumulation of mutations (± ↑ RAS and ↓ Notch signalling). (1 M)",
    "rubric": [
      {
        "id": "msk_pat_l4_5_7_seq_4_r1",
        "label": "Gross features :",
        "marks": 2,
        "keywords": [
          "gross",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r2",
        "label": "BCC: Pearly papule with prominent dilated subepidermal blood vessels (telangiectasia), rolled borders, and central ulceration (\"rodent ulcer",
        "marks": 1,
        "keywords": [
          "pearly",
          "papule",
          "prominent",
          "dilated",
          "subepidermal",
          "blood"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r3",
        "label": "SqCC: Well-defined reddish, indurated, nodular and ulcerated lesion with a hyperkeratotic scaly plaque (± irregular borders).",
        "marks": 1,
        "keywords": [
          "sqcc",
          "well-defined",
          "reddish",
          "indurated",
          "nodular",
          "ulcerated"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r4",
        "label": "Microscopic features :",
        "marks": 2,
        "keywords": [
          "microscopic",
          "features"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r5",
        "label": "BCC: Intradermal nests/nodules of basaloid cells (high N/C ratio, scant cytoplasm, hyperchromatic nuclei), peripheral nuclear palisading, an",
        "marks": 1,
        "keywords": [
          "intradermal",
          "nests",
          "nodules",
          "basaloid",
          "cells",
          "peripheral"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r6",
        "label": "SqCC: Invasive sheets/islands breaching the basement membrane composed of polygonal cells with abundant eosinophilic cytoplasm, pleomorphic ",
        "marks": 1,
        "keywords": [
          "sqcc",
          "invasive",
          "sheets",
          "islands",
          "breaching",
          "basement"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r7",
        "label": "BCC molecular hallmark : Loss-of-function mutations in PTCH1 (tumour suppressor gene) → removes negative regulation → excessive Hedgehog sig",
        "marks": 1,
        "keywords": [
          "molecular",
          "hallmark",
          "loss-of-function",
          "mutations",
          "ptch1",
          "removes"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_4_r8",
        "label": "SqCC UV-induced TP53 pathway : Chronic UV causes DNA damage and TP53 mutation → loss of p53-mediated G1 cell cycle arrest, DNA repair, or ap",
        "marks": 1,
        "keywords": [
          "sqcc",
          "uv-induced",
          "tp53",
          "pathway",
          "chronic",
          "causes"
        ]
      }
    ]
  },
  {
    "id": "msk_pat_l4_5_7_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "MSK",
    "discipline": "PAT",
    "semester": 1,
    "lectureId": "lec-msk-l4-l5-l7-soft-tissue-bone-cartilage-skin-tumours",
    "lectureTitle": "L4, L5 & L7: Soft Tissue, Bone, Cartilage & Skin Tumours",
    "title": "Malignant Melanoma (L7)",
    "sourceTag": "UiTM MSK · PAT L4, L5, L7",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the ABCDE gross morphological warning signs of malignant melanoma. (2.5 M)\n(b) Differentiate between the radial growth phase and vertical growth phase of malignant melanoma (2 M), and define Breslow thickness and its prognostic significance (1.5 M).",
    "totalMarks": 8.5,
    "modelAnswer": "(a) ABCDE gross warning signs (2.5 M):\n0.5 M each:\nA — Asymmetry (0.5 M)\nB — Irregular Border (0.5 M)\nC — Variable Colour (variegation: black, brown, dark blue, grey) (0.5 M)\nD — Diameter (>6 mm) (0.5 M)\nE — Evolution (change in size, colour, or shape of an existing naevus) (0.5 M)\n(b) Growth phases & Breslow thickness (3.5 M):\nRadial growth phase (1 M): Melanoma in situ (nested and single melanoma cells within the epidermis; pagetoid spread); no capacity to invade or metastasize (associated with telomerase activation). (1 M)\nVertical growth phase (1 M): Tumour grows downward into deeper dermis as an expansile nodular mass with loss of cellular maturation (large cells with prominent \"cherry-red\" nucleoli) and metastatic potential (driven by loss of CDKN2A/p16, and later p53/PTEN). (1 M)\nBreslow thickness & significance (1.5 M):\nDefinition: Depth of invasion (in mm) of the vertical growth phase nodule measured from the top of the granular cell layer of the overlying epidermis. (1 M)\nSignificance: Predicts the probability of metastasis — ↑ thickness strongly correlates with worse prognosis. (0.5 M)",
    "rubric": [
      {
        "id": "msk_pat_l4_5_7_seq_5_r1",
        "label": "0.5 M each:",
        "marks": 1,
        "keywords": [
          "0.5 m each:"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r2",
        "label": "A — Asymmetry",
        "marks": 0.5,
        "keywords": [
          "asymmetry"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r3",
        "label": "B — Irregular Border",
        "marks": 0.5,
        "keywords": [
          "irregular",
          "border"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r4",
        "label": "C — Variable Colour (variegation: black, brown, dark blue, grey)",
        "marks": 0.5,
        "keywords": [
          "variable",
          "colour"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r5",
        "label": "D — Diameter (>6 mm)",
        "marks": 0.5,
        "keywords": [
          "diameter"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r6",
        "label": "E — Evolution (change in size, colour, or shape of an existing naevus)",
        "marks": 0.5,
        "keywords": [
          "evolution"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r7",
        "label": "Radial growth phase : Melanoma in situ (nested and single melanoma cells within the epidermis; pagetoid spread); no capacity to invade or me",
        "marks": 1,
        "keywords": [
          "radial",
          "growth",
          "phase",
          "melanoma",
          "situ",
          "capacity"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r8",
        "label": "Vertical growth phase : Tumour grows downward into deeper dermis as an expansile nodular mass with loss of cellular maturation (large cells ",
        "marks": 1,
        "keywords": [
          "vertical",
          "growth",
          "phase",
          "tumour",
          "grows",
          "downward"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r9",
        "label": "Breslow thickness & significance :",
        "marks": 1.5,
        "keywords": [
          "breslow",
          "thickness",
          "significance"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r10",
        "label": "Definition: Depth of invasion (in mm) of the vertical growth phase nodule measured from the top of the granular cell layer of the overlying ",
        "marks": 1,
        "keywords": [
          "definition",
          "depth",
          "invasion",
          "vertical",
          "growth",
          "phase"
        ]
      },
      {
        "id": "msk_pat_l4_5_7_seq_5_r11",
        "label": "Significance: Predicts the probability of metastasis — ↑ thickness strongly correlates with worse prognosis.",
        "marks": 0.5,
        "keywords": [
          "significance",
          "predicts",
          "probability",
          "metastasis",
          "thickness",
          "strongly"
        ]
      }
    ]
  }
];

export default MSK_SEEDS;
