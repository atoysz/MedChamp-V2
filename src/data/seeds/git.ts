import type { StudyCard } from '../../types/medchamp';

// Built-in GIT seed bank imported from 10 UiTM MBBS Google Docs
// (ANA/Histology LEC 1–6, PHY LEC 1–6, PHM LEC 1–6, PH LEC 1–3).
// Total: 250 curated questions (MTF A–E, SBAQ A–D evenly balanced, SEQ/PBQ mark-by-mark rubrics).
const GIT_SEEDS: StudyCard[] = [
  {
    "id": "git_ana_l1_2_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Oral Cavity, Tongue & Salivary Glands",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the anatomy of the oral cavity, tongue, and salivary glands:",
    "statements": [
      {
        "id": "git_ana_l1_2_mtf_1_a",
        "label": "A",
        "text": "The hard palate forms the anterior two-thirds of the palate and is composed of the palatine processes of the maxillae and the horizontal plates of the palatine bones.",
        "isTrue": true,
        "rationale": "The hard palate (anterior 2/3) is formed by the palatine processes of the maxillae and horizontal plates of the palatine bones, whereas the soft palate (posterior 1/3) is muscular."
      },
      {
        "id": "git_ana_l1_2_mtf_1_b",
        "label": "B",
        "text": "All extrinsic muscles of the tongue are supplied by the hypoglossal nerve (CN XII) except palatoglossus, which is supplied by the pharyngeal plexus (CN X).",
        "isTrue": true,
        "rationale": "All intrinsic and extrinsic tongue muscles are innervated by CN XII except palatoglossus (pharyngeal plexus / vagus nerve CN X)."
      },
      {
        "id": "git_ana_l1_2_mtf_1_c",
        "label": "C",
        "text": "Taste sensation from the anterior two-thirds of the tongue is carried by the lingual branch of the mandibular nerve (CN V₃).",
        "isTrue": false,
        "trapWord": "Taste",
        "rationale": "The lingual nerve (CN V₃) carries GENERAL sensation from the anterior 2/3 of the tongue; special sensation (taste) is carried by the chorda tympani (branch of facial nerve, CN VII)."
      },
      {
        "id": "git_ana_l1_2_mtf_1_d",
        "label": "D",
        "text": "The parotid duct (Stensen's duct) pierces the buccinator muscle to open into the oral vestibule opposite the second upper molar tooth.",
        "isTrue": true,
        "rationale": "Stensen's duct crosses the masseter, pierces the buccinator, and opens into the oral vestibule at the level of the second upper molar tooth."
      },
      {
        "id": "git_ana_l1_2_mtf_1_e",
        "label": "E",
        "text": "Lymphatics from the posterior one-third of the tongue drain primarily into the submental lymph nodes.",
        "isTrue": false,
        "trapWord": "posterior one-third",
        "rationale": "/ \"submental\". The posterior 1/3 of the tongue drains to the jugulo-digastric lymph nodes (it is the TIP of the tongue that drains to submental nodes)."
      }
    ]
  },
  {
    "id": "git_ana_l1_2_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Pharynx & Palatine Tonsil",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the pharynx and Waldeyer's lymphatic ring:",
    "statements": [
      {
        "id": "git_ana_l1_2_mtf_2_a",
        "label": "A",
        "text": "The pharynx extends from the base of the skull to the lower border of the cricoid cartilage at the level of C6 vertebra.",
        "isTrue": true,
        "rationale": "The pharynx continues as the oesophagus at C6 behind the cricoid cartilage."
      },
      {
        "id": "git_ana_l1_2_mtf_2_b",
        "label": "B",
        "text": "All muscles of the pharynx are supplied by the pharyngeal plexus except stylopharyngeus, which is supplied by the glossopharyngeal nerve (CN IX).",
        "isTrue": true,
        "rationale": "Both the three constrictors and palatopharyngeus are supplied by the pharyngeal plexus; stylopharyngeus is uniquely supplied by CN IX."
      },
      {
        "id": "git_ana_l1_2_mtf_2_c",
        "label": "C",
        "text": "The internal laryngeal nerve lies immediately beneath the mucosa of the piriform fossa in the laryngopharynx.",
        "isTrue": true,
        "rationale": "Removal of foreign bodies lodged in the piriform fossa risks injuring the underlying internal laryngeal nerve."
      },
      {
        "id": "git_ana_l1_2_mtf_2_d",
        "label": "D",
        "text": "The main arterial supply to the palatine tonsil is the tonsillar branch of the lingual artery.",
        "isTrue": false,
        "trapWord": "lingual artery",
        "rationale": "The main arterial supply to the palatine tonsil is the tonsillar branch of the FACIAL artery (dorsal lingual artery is only a minor contributor)."
      },
      {
        "id": "git_ana_l1_2_mtf_2_e",
        "label": "E",
        "text": "The paratonsillar vein passes through the peritonsillar space and is a frequent source of postoperative bleeding following tonsillectomy.",
        "isTrue": true,
        "rationale": "The paratonsillar vein lies in the peritonsillar space lateral to the tonsil and commonly causes post-tonsillectomy haemorrhage."
      }
    ]
  },
  {
    "id": "git_ana_l1_2_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Oesophagus",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the gross anatomy, constrictions, and vasculature of the oesophagus:",
    "statements": [
      {
        "id": "git_ana_l1_2_mtf_3_a",
        "label": "A",
        "text": "The oesophagus pierces the diaphragm at the level of T10 vertebra and joins the cardia of the stomach at T11 vertebra.",
        "isTrue": true,
        "rationale": "The oesophagus begins at C6, traverses the oesophageal hiatus at T10, and enters the cardiac end of the stomach at T11."
      },
      {
        "id": "git_ana_l1_2_mtf_3_b",
        "label": "B",
        "text": "The aortic arch constriction of the oesophagus lies at the level of T4 vertebra, approximately 22 cm from the upper incisor teeth.",
        "isTrue": true,
        "rationale": "The four oesophageal constrictions are C6 (15 cm), T4 aortic arch (22 cm), T5 left main bronchus (27 cm), and T10 diaphragmatic hiatus (40 cm)."
      },
      {
        "id": "git_ana_l1_2_mtf_3_c",
        "label": "C",
        "text": "Anteriorly, the thoracic oesophagus is directly related to the pericardium and the left atrium of the heart.",
        "isTrue": true,
        "rationale": "The oesophagus forms the primary posterior relationship of the base of the heart (pericardium and left atrium)."
      },
      {
        "id": "git_ana_l1_2_mtf_3_d",
        "label": "D",
        "text": "Venous blood from the abdominal part of the oesophagus drains into the portal venous system via the left gastric vein.",
        "isTrue": true,
        "rationale": "Left gastric vein drainage into the portal system creates the porto-systemic anastomosis responsible for oesophageal varices in portal hypertension."
      },
      {
        "id": "git_ana_l1_2_mtf_3_e",
        "label": "E",
        "text": "The abdominal part of the oesophagus measures approximately 10 cm in length.",
        "isTrue": false,
        "trapWord": "10 cm",
        "rationale": "The abdominal part of the oesophagus is very short — only 1.25 cm long (the entire oesophagus is 25–30 cm / 10 inches)."
      }
    ]
  },
  {
    "id": "git_ana_l1_2_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Gross Anatomy & Vasculature of the Stomach",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the stomach, its relations, and its neurovascular supply:",
    "statements": [
      {
        "id": "git_ana_l1_2_mtf_4_a",
        "label": "A",
        "text": "The stomach bed is separated from the posterior surface of the stomach by the lesser sac (omental bursa).",
        "isTrue": true,
        "rationale": "The stomach bed (left hemidiaphragm, spleen, splenic artery, left kidney/suprarenal gland, pancreas, transverse mesocolon, splenic flexure) lies behind the lesser sac."
      },
      {
        "id": "git_ana_l1_2_mtf_4_b",
        "label": "B",
        "text": "The muscular wall of the stomach contains three smooth muscle layers: outer longitudinal, middle circular, and innermost oblique.",
        "isTrue": true,
        "rationale": "Unlike the rest of the GIT, the stomach has an extra innermost oblique muscle layer."
      },
      {
        "id": "git_ana_l1_2_mtf_4_c",
        "label": "C",
        "text": "The right gastroepiploic artery arises directly from the splenic artery.",
        "isTrue": false,
        "trapWord": "splenic artery",
        "rationale": "The right gastroepiploic artery arises from the GASTRODUODENAL artery (a branch of the common hepatic artery); it is the LEFT gastroepiploic artery that arises from the splenic artery."
      },
      {
        "id": "git_ana_l1_2_mtf_4_d",
        "label": "D",
        "text": "The right gastroepiploic vein drains into the superior mesenteric vein.",
        "isTrue": true,
        "rationale": "Left and right gastric veins drain into the portal vein, left gastroepiploic and short gastric veins into the splenic vein, and right gastroepiploic vein into the superior mesenteric vein."
      },
      {
        "id": "git_ana_l1_2_mtf_4_e",
        "label": "E",
        "text": "Mucosal arteries of the lesser curvature arise directly from the right and left gastric arteries rather than from the submucosal plexus.",
        "isTrue": true,
        "rationale": "Because lesser curvature mucosal arteries arise directly from the gastric arteries outside the wall without submucosal plexus anastomoses, ischaemia predisposes the lesser curvature to peptic ulceration."
      }
    ]
  },
  {
    "id": "git_ana_l1_2_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Gross Anatomy of the Duodenum",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the duodenum and its anatomical relations:",
    "statements": [
      {
        "id": "git_ana_l1_2_mtf_5_a",
        "label": "A",
        "text": "The entire 25 cm length of the duodenum is strictly retroperitoneal and immobile.",
        "isTrue": false,
        "trapWord": "entire",
        "rationale": "/ \"strictly retroperitoneal\". The first 2.5 cm of the first part of the duodenum (duodenal cap/bulb) is INTRAPERITONEAL and mobile (has a dorsal mesentery)."
      },
      {
        "id": "git_ana_l1_2_mtf_5_b",
        "label": "B",
        "text": "The ampulla of Vater opens on the posteromedial wall midway along the second part of the duodenum at the major duodenal papilla.",
        "isTrue": true,
        "rationale": "The common bile duct and main pancreatic duct unite to form the ampulla of Vater, opening at the major duodenal papilla on the posteromedial wall of the 2nd part."
      },
      {
        "id": "git_ana_l1_2_mtf_5_c",
        "label": "C",
        "text": "The superior mesenteric vessels descend anterior to the third (horizontal) part of the duodenum at L3 vertebra.",
        "isTrue": true,
        "rationale": "The 3rd (horizontal) part (10 cm) crosses L3 with the superior mesenteric artery and vein descending anterior to it."
      },
      {
        "id": "git_ana_l1_2_mtf_5_d",
        "label": "D",
        "text": "The duodeno-jejunal flexure is suspended by the ligament of Treitz, which attaches to the right crus of the diaphragm.",
        "isTrue": true,
        "rationale": "The ligament of Treitz attaches to the right crus of the diaphragm and marks the clinical boundary between the upper GIT (proximal) and lower GIT (distal)."
      },
      {
        "id": "git_ana_l1_2_mtf_5_e",
        "label": "E",
        "text": "The infra-ampullary part of the duodenum is supplied by the inferior pancreaticoduodenal artery, a branch of the superior mesenteric artery.",
        "isTrue": true,
        "rationale": "The duodenum spans the foregut–midgut junction at the CBD opening: supra-ampullary is supplied by the superior pancreaticoduodenal artery (coeliac/gastroduodenal), and infra-ampullary by the inferior pancreaticoduodenal artery (SMA)."
      }
    ]
  },
  {
    "id": "git_ana_l1_2_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Select the SINGLE best answer. — Right genioglossus",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 62-year-old man recovering from a neck dissection is asked to protrude his tongue during a cranial nerve examination. His tongue deviates markedly to the right side, and the right half of the tongue appears wasted with fasciculations. Paralysis of which muscle is the MOST direct cause of this deviation on protrusion?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Right genioglossus",
        "rationale": "Genioglossus is the sole extrinsic muscle that protrudes the tongue (\"safety muscle of the tongue\"); unilateral hypoglossal nerve (CN XII) paralysis causes hemi-atrophy and deviation toward the paralyzed side due to unopposed action of the intact contralateral genioglossus."
      },
      {
        "letter": "B",
        "text": "Right hyoglossus",
        "rationale": "Extrinsic muscle that retracts/depresses the tongue rather than protruding it."
      },
      {
        "letter": "C",
        "text": "Right styloglossus",
        "rationale": "Extrinsic muscle that retracts the tongue."
      },
      {
        "letter": "D",
        "text": "Right palatoglossus",
        "rationale": "Retracts/elevates the posterior tongue and is supplied by the pharyngeal plexus (CN X), not CN XII."
      }
    ],
    "clinicalPearl": "Genioglossus is the \"safety muscle of the tongue\" — it protrudes the tongue, prevents airway obstruction, and causes ipsilateral deviation on protrusion in CN XII palsy."
  },
  {
    "id": "git_ana_l1_2_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which group of lymph nodes is the MOST likely primary si — Submandibular lymph nodes",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with a long history of smoking presents with a painless ulcerated mass on the lateral margin of the anterior two-thirds of his tongue. Biopsy confirms squamous cell carcinoma.",
    "question": "Which group of lymph nodes is the MOST likely primary site of lymphatic spread?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Jugulo-digastric lymph nodes",
        "rationale": "Primary drainage site for the posterior one-third of the tongue."
      },
      {
        "letter": "B",
        "text": "Submandibular lymph nodes",
        "rationale": "Primary drainage site for the anterior two-thirds of the tongue (before draining to jugulo-omohyoid nodes)."
      },
      {
        "letter": "C",
        "text": "Posterior mediastinal lymph nodes",
        "rationale": "Drain the thoracic part of the oesophagus, not the tongue."
      },
      {
        "letter": "D",
        "text": "Submental lymph nodes",
        "rationale": "Primary drainage site for the TIP of the tongue (which then drains to submandibular nodes)."
      }
    ],
    "clinicalPearl": "Tongue lymphatic drainage by region: Tip → submental; Anterior 2/3 → submandibular; Posterior 1/3 → jugulo-digastric (all eventually to jugulo-omohyoid/deep cervical)."
  },
  {
    "id": "git_ana_l1_2_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Select the SINGLE best answer. — Oral vestibule opposite the second upper m",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old woman presents with a painful swelling anterior and inferior to her left ear that worsens while eating sour foods. Intraoral examination reveals a small white stone impacted at the opening of the parotid duct. Where is the opening of this duct MOST accurately located?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Tonsillar fossa anterior to the palatopharyngeal arch",
        "rationale": "Site of the palatine tonsil in the oropharynx, not a salivary duct opening."
      },
      {
        "letter": "B",
        "text": "Sublingual papilla beside the lingual frenulum",
        "rationale": "Opening site of the submandibular duct (Wharton's duct)."
      },
      {
        "letter": "C",
        "text": "Oral vestibule opposite the second upper molar tooth",
        "rationale": "The parotid duct (Stensen's duct) crosses the masseter and pierces the buccinator to open into the oral vestibule opposite the second upper molar tooth."
      },
      {
        "letter": "D",
        "text": "Floor of the mouth along the sublingual fold",
        "rationale": "Opening sites of multiple ducts of the sublingual gland."
      }
    ],
    "clinicalPearl": "Stensen's duct (parotid) opens opposite the upper 2nd molar; Wharton's duct (submandibular) opens on the sublingual papilla beside the frenulum."
  },
  {
    "id": "git_ana_l1_2_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which nerve is at HIGHEST risk of injury at this site — Internal laryngeal nerve",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 47-year-old man undergoes removal of a sharp fish bone lodged in the laryngopharynx. During extraction from a mucosal recess anterolateral to the laryngeal inlet, the surgeon inadvertently lacerates the underlying nerve.",
    "question": "Which nerve is at HIGHEST risk of injury at this site?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Glossopharyngeal nerve",
        "rationale": "Supplies sensory innervation to the oropharynx and motor to stylopharyngeus, not beneath the piriform fossa mucosa."
      },
      {
        "letter": "B",
        "text": "Hypoglossal nerve",
        "rationale": "Motor nerve to tongue muscles, not located in the piriform fossa."
      },
      {
        "letter": "C",
        "text": "Lingual nerve",
        "rationale": "Supplies general sensation to the anterior 2/3 of the tongue."
      },
      {
        "letter": "D",
        "text": "Internal laryngeal nerve",
        "rationale": "Lies directly beneath the mucosa of the piriform fossa in the anterolateral wall of the laryngopharynx and is vulnerable during foreign-body extraction."
      }
    ],
    "clinicalPearl": "Fish bones lodge in the piriform fossa of the laryngopharynx, directly overlying the internal laryngeal nerve (branch of superior laryngeal nerve of CN X)."
  },
  {
    "id": "git_ana_l1_2_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which vessel passing through the peritonsillar space is  — Paratonsillar vein",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 10-year-old girl undergoes bilateral tonsillectomy for recurrent acute tonsillitis. Six hours postoperatively, she develops brisk bleeding from the right tonsillar bed.",
    "question": "Which vessel passing through the peritonsillar space is the MOST common source of this postoperative haemorrhage?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Paratonsillar vein",
        "rationale": "Passes through the peritonsillar space on the lateral surface of the palatine tonsil and is classically the most frequent source of post-tonsillectomy bleeding."
      },
      {
        "letter": "B",
        "text": "Dorsal lingual artery",
        "rationale": "Minor arterial contributor to the tonsil; the tonsillar branch of the facial artery is the main artery, while the paratonsillar vein is the classic postoperative bleeder."
      },
      {
        "letter": "C",
        "text": "Retromandibular vein",
        "rationale": "Lies within the parotid gland, not the tonsillar bed."
      },
      {
        "letter": "D",
        "text": "Internal jugular vein",
        "rationale": "Lies deep in the carotid sheath, not within the peritonsillar space."
      }
    ],
    "clinicalPearl": "Main arterial supply of palatine tonsil = tonsillar branch of facial artery; most common source of post-tonsillectomy bleeding = paratonsillar vein in the peritonsillar space."
  },
  {
    "id": "git_ana_l1_2_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which structure causes this constriction — Arch of the aorta at T4 vertebra",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old child accidentally swallows a metal coin and presents with drooling and dysphagia. During upper endoscopy, the gastroenterologist finds the coin impacted at the second anatomical constriction of the oesophagus, 22 cm from the upper incisor teeth.",
    "question": "Which structure causes this constriction?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Diaphragmatic hiatus at T10 vertebra",
        "rationale": "Fourth (diaphragmatic) constriction at T10, approximately 40 cm from the upper incisor teeth."
      },
      {
        "letter": "B",
        "text": "Arch of the aorta at T4 vertebra",
        "rationale": "Second constriction where the aortic arch crosses the oesophagus at T4, approximately 22 cm from the upper incisor teeth."
      },
      {
        "letter": "C",
        "text": "Cricopharyngeus at C6 vertebra",
        "rationale": "First (cervical) constriction at 15 cm from the upper incisor teeth."
      },
      {
        "letter": "D",
        "text": "Left main bronchus at T5 vertebra",
        "rationale": "Third constriction at T5, approximately 27 cm from the upper incisor teeth."
      }
    ],
    "clinicalPearl": "Memorize the 4 oesophageal constrictions: C6 (15 cm), T4 aortic arch (22 cm), T5 left main bronchus (27 cm), and T10 diaphragm (40 cm)."
  },
  {
    "id": "git_ana_l1_2_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which vein draining the abdominal oesophagus directly li — Left gastric vein",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 55-year-old man with chronic liver cirrhosis and portal hypertension presents with massive haematemesis from ruptured oesophageal varices at the lower end of the oesophagus.",
    "question": "Which vein draining the abdominal oesophagus directly links this region to the portal venous system?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Inferior thyroid vein",
        "rationale": "Drains the cervical portion of the oesophagus into the systemic circulation."
      },
      {
        "letter": "B",
        "text": "Azygos vein",
        "rationale": "Drains the thoracic portion of the oesophagus into the systemic (SVC) circulation."
      },
      {
        "letter": "C",
        "text": "Left gastric vein",
        "rationale": "Drains the abdominal oesophagus into the portal venous system, forming the porto-systemic anastomosis with oesophageal systemic veins (azygos) that dilates into varices in portal hypertension."
      },
      {
        "letter": "D",
        "text": "Hemiazygos vein",
        "rationale": "Posterior thoracic relation draining into the systemic venous system, not directly into the portal vein."
      }
    ],
    "clinicalPearl": "Oesophageal varices arise at the lower oesophagus where the portal-draining left gastric vein anastomoses with systemic oesophageal tributaries of the azygos vein."
  },
  {
    "id": "git_ana_l1_2_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which cardiac structure is MOST directly compressing the — Left atrium",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old woman with severe mitral valve stenosis develops marked enlargement of the posterior chamber forming the base of the heart. Barium swallow demonstrates smooth anterior indentation of the mid-thoracic oesophagus.",
    "question": "Which cardiac structure is MOST directly compressing the oesophagus?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Right atrium",
        "rationale": "Forms the right border of the heart, not directly anterior to the oesophagus."
      },
      {
        "letter": "B",
        "text": "Ascending aorta",
        "rationale": "Lies anterior to the pulmonary trunk/right pulmonary artery, whereas the aortic ARCH crosses at T4."
      },
      {
        "letter": "C",
        "text": "Right ventricle",
        "rationale": "Forms the anterior (sternocostal) surface of the heart, away from the oesophagus."
      },
      {
        "letter": "D",
        "text": "Left atrium",
        "rationale": "The thoracic oesophagus lies directly posterior to the pericardium and left atrium, forming the primary posterior relationship of the base of the heart."
      }
    ],
    "clinicalPearl": "The left atrium lies directly anterior to the thoracic oesophagus — left atrial enlargement indents the oesophagus on a barium swallow. # Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_ana_l1_2_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which artery is MOST likely eroded — Splenic artery",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 51-year-old man with a chronic penetrating ulcer on the posterior wall of the stomach develops sudden severe epigastric pain and hypotension from massive intra-abdominal haemorrhage. Endoscopy and angiography identify erosion into a major artery coursing directly along the upper border of the pancreas in the stomach bed.",
    "question": "Which artery is MOST likely eroded?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Splenic artery",
        "rationale": "Lies directly within the stomach bed (along with the pancreas, spleen, left kidney/suprarenal gland, left diaphragm, transverse mesocolon, and splenic flexure), separated from the posterior gastric wall only by the lesser sac."
      },
      {
        "letter": "B",
        "text": "Superior mesenteric artery",
        "rationale": "Descends anterior to the 3rd part of the duodenum, below the stomach bed."
      },
      {
        "letter": "C",
        "text": "Right gastric artery",
        "rationale": "Runs along the lesser curvature within the lesser omentum, not across the posterior stomach bed."
      },
      {
        "letter": "D",
        "text": "Left gastroepiploic artery",
        "rationale": "Runs along the greater curvature within the greater omentum."
      }
    ],
    "clinicalPearl": "A posterior gastric ulcer can perforate into the lesser sac and erode into the pancreas or splenic artery lying in the stomach bed."
  },
  {
    "id": "git_ana_l1_2_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which anatomical feature BEST accounts for this predispo — Mucosal arteries arise directly from the g",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 49-year-old man with a benign peptic ulcer along the lesser curvature of the stomach undergoes gastroscopy. His gastroenterologist explains why ulcers occur more frequently along the lesser curvature than elsewhere in the stomach.",
    "question": "Which anatomical feature BEST accounts for this predisposition?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Absence of the outer longitudinal muscle layer along the lesser curvature",
        "rationale": "The stomach wall contains outer longitudinal, middle circular, and innermost oblique layers."
      },
      {
        "letter": "B",
        "text": "Mucosal arteries arise directly from the gastric arteries without a submucosal plexus",
        "rationale": "Unlike the rest of the stomach where branches anastomose freely in the submucosa, mucosal arteries of the lesser curvature arise directly from the right/left gastric arteries outside the gastric wall, making them vulnerable to ischaemia and ulceration."
      },
      {
        "letter": "C",
        "text": "Venous drainage directly into the inferior vena cava causing congestion",
        "rationale": "Gastric veins drain into the portal venous system (portal, splenic, and superior mesenteric veins)."
      },
      {
        "letter": "D",
        "text": "Lack of parasympathetic vagal innervation to the lesser curvature",
        "rationale": "The lesser curvature receives rich vagal innervation (left and right vagus nerves)."
      }
    ],
    "clinicalPearl": "Lesser curvature mucosal arteries bypass the rich submucosal plexus and arise directly from the left/right gastric arteries, predisposing this border to ischaemic ulceration."
  },
  {
    "id": "git_ana_l1_2_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which vessels are located within this ligament — Short gastric arteries",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 36-year-old man sustains a penetrating stab wound to the left upper quadrant requiring emergency splenectomy. To mobilize the spleen safely, the surgeon divides the gastrosplenic ligament and must carefully ligate approximately six small vessels supplying the fundus of the stomach.",
    "question": "Which vessels are located within this ligament?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Superior pancreaticoduodenal arteries",
        "rationale": "Branch of the gastroduodenal artery supplying the supra-ampullary duodenum."
      },
      {
        "letter": "B",
        "text": "Right gastroepiploic arteries",
        "rationale": "Branch of the gastroduodenal artery traveling in the greater omentum along the greater curvature."
      },
      {
        "letter": "C",
        "text": "Short gastric arteries",
        "rationale": "Approximately 6 branches of the splenic artery that travel within the gastrosplenic ligament to supply the fundus of the stomach."
      },
      {
        "letter": "D",
        "text": "Right gastric arteries",
        "rationale": "Branch of the common hepatic artery traveling in the lesser omentum along the lesser curvature."
      }
    ],
    "clinicalPearl": "The short gastric arteries (~6 branches of the splenic artery) run in the gastrosplenic ligament to supply the gastric fundus."
  },
  {
    "id": "git_ana_l1_2_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Select the SINGLE best answer. — Pancreatico-splenic lymph nodes",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old man presents with a malignant tumour located in the upper one-third of the left one-third (Area III / fundic region) of the stomach. Before final drainage into the coeliac lymph nodes, which regional lymph node group is the MOST likely primary drainage site for Area III?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Submandibular lymph nodes",
        "rationale": "Drain the anterior 2/3 of the tongue, not the stomach."
      },
      {
        "letter": "B",
        "text": "Superior gastric lymph nodes",
        "rationale": "Drain Area I (right 2/3 of the stomach) along the left gastric artery."
      },
      {
        "letter": "C",
        "text": "Subpyloric lymph nodes",
        "rationale": "Receive lymph from the inferior gastric nodes draining Area II (lower 2/3 of the left 1/3) along the right gastroepiploic artery."
      },
      {
        "letter": "D",
        "text": "Pancreatico-splenic lymph nodes",
        "rationale": "Drain Area III (upper 1/3 of the left 1/3 of the stomach) before efferents pass to the coeliac lymph nodes."
      }
    ],
    "clinicalPearl": "Gastric lymphatic zones all end at the coeliac nodes: Area I → superior gastric; Area II → inferior gastric/subpyloric; Area III → pancreatico-splenic."
  },
  {
    "id": "git_ana_l1_2_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Select the SINGLE best answer. — Posteromedial wall of the second part",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old woman presents with acute right upper quadrant pain, jaundice, and an impacted gallstone at the union of the common bile duct and main pancreatic duct. On ERCP, the gastroenterologist identifies the major duodenal papilla. On which wall and part of the duodenum is this opening located?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Posteromedial wall of the second part",
        "rationale": "The common bile duct and main pancreatic duct unite to form the ampulla of Vater, opening at the major duodenal papilla midway along the posteromedial wall of the descending (2nd) part of the duodenum."
      },
      {
        "letter": "B",
        "text": "Anterior wall of the first part",
        "rationale": "The 1st part is anteriorly related to the gallbladder and has smooth mucosa without plicae circulares or the major papilla."
      },
      {
        "letter": "C",
        "text": "Superior border of the third part",
        "rationale": "The 3rd (horizontal) part crosses L3 posterior to the superior mesenteric vessels."
      },
      {
        "letter": "D",
        "text": "Lateral wall of the fourth part",
        "rationale": "The 4th (ascending) part is the shortest (2.5 cm) and terminates at the duodeno-jejunal flexure."
      }
    ],
    "clinicalPearl": "The ampulla of Vater opens on the posteromedial wall midway down the 2nd part of the duodenum — also marking the foregut–midgut arterial transition."
  },
  {
    "id": "git_ana_l1_2_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Select the SINGLE best answer. — Right crus of the diaphragm",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 59-year-old man presents with melaena and haematemesis. His gastroenterologist explains that the source of bleeding is classified as upper gastrointestinal bleeding because it lies proximal to a key suspensory landmark at the duodeno-jejunal flexure. To which anatomical structure does this suspensory ligament attach superiorly?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Tail of the pancreas",
        "rationale": "Extends toward the splenic hilum, not the attachment of the ligament of Treitz."
      },
      {
        "letter": "B",
        "text": "Right crus of the diaphragm",
        "rationale": "The ligament of Treitz (suspensory muscle of the duodenum) suspends the duodeno-jejunal flexure (end of the 4th part of the duodenum) from the right crus of the diaphragm and defines the boundary between upper GIT (proximal) and lower GIT (distal)."
      },
      {
        "letter": "C",
        "text": "Lesser curvature of the stomach",
        "rationale": "Attached to the liver by the lesser omentum."
      },
      {
        "letter": "D",
        "text": "Left dome of the diaphragm",
        "rationale": "Part of the stomach bed, not the attachment of the ligament of Treitz."
      }
    ],
    "clinicalPearl": "The ligament of Treitz attaches the duodeno-jejunal flexure to the right crus of the diaphragm — proximal is upper GIT, distal is lower GIT."
  },
  {
    "id": "git_ana_l1_2_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Which artery is the MOST likely primary blood supply to  — Inferior pancreaticoduodenal artery",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old man undergoes selective angiography for severe bleeding from a tumour located in the third (horizontal) part of the duodenum, distal to the opening of the common bile duct.",
    "question": "Which artery is the MOST likely primary blood supply to this infra-ampullary region?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Short gastric artery",
        "rationale": "Branch of the splenic artery supplying the gastric fundus."
      },
      {
        "letter": "B",
        "text": "Superior pancreaticoduodenal artery",
        "rationale": "Branch of the gastroduodenal artery (coeliac trunk / foregut) supplying the supra-ampullary duodenum (proximal to the CBD opening)."
      },
      {
        "letter": "C",
        "text": "Inferior pancreaticoduodenal artery",
        "rationale": "Branch of the superior mesenteric artery (midgut) supplying the infra-ampullary duodenum (distal to the CBD opening)."
      },
      {
        "letter": "D",
        "text": "Left gastric artery",
        "rationale": "Direct branch of the coeliac trunk supplying the lesser curvature of the stomach and lower oesophagus."
      }
    ],
    "clinicalPearl": "Duodenal arterial dual supply reflects embryology: supra-ampullary = superior pancreaticoduodenal (foregut/coeliac); infra-ampullary = inferior pancreaticoduodenal (midgut/SMA). ---"
  },
  {
    "id": "git_ana_l1_2_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Tongue Innervation, Muscles & Applied Anatomy",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Outline the complete motor and sensory (general and taste) innervation of the tongue across its anatomical regions. (4 M)\n(b) Explain why genioglossus is called the \"safety muscle of the tongue\" and state two (2) clinical features of unilateral hypoglossal nerve (CN XII) paralysis. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 4 Marks:\nMotor supply (1 M): All intrinsic and extrinsic muscles of the tongue are supplied by the hypoglossal nerve (CN XII) (0.5 M), EXCEPT palatoglossus, which is supplied by the pharyngeal plexus / vagus nerve (CN X) (0.5 M).\nAnterior 2/3 sensory (1 M): General sensation via lingual nerve (branch of mandibular nerve, CN V₃) (0.5 M); special sensation (taste) via chorda tympani (branch of facial nerve, CN VII) (0.5 M).\nPosterior 1/3 sensory (1 M): Both general sensation and taste via glossopharyngeal nerve (CN IX) (1 M).\nMost posterior part & epiglottis (1 M): Both general sensation and taste via internal laryngeal nerve (branch of superior laryngeal nerve of vagus, CN X) (1 M). (Bonus note: secretomotor to tongue glands via chorda tympani.)\nPart (b) — 2 Marks:\nSafety muscle rationale (1 M): Genioglossus is the only extrinsic muscle that protrudes the tongue (0.5 M), preventing the tongue from falling backward into the pharynx and obstructing the airway (0.5 M).\nTwo features of CN XII paralysis (1 M; 0.5 M each): Hemi-atrophy of the tongue (0.5 M) and deviation of the tongue toward the paralyzed side on protrusion (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l1_2_seq_1_r1",
        "label": "Part (a) — 4 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r2",
        "label": "Motor supply : All intrinsic and extrinsic muscles of the tongue are supplied by the hypoglossal nerve (CN XII) , EXCEPT palatoglossus, whic",
        "marks": 1,
        "keywords": [
          "motor",
          "supply",
          "intrinsic",
          "extrinsic",
          "muscles",
          "tongue"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r3",
        "label": "Anterior 2/3 sensory : General sensation via lingual nerve (branch of mandibular nerve, CN V₃) ; special sensation (taste) via chorda tympan",
        "marks": 1,
        "keywords": [
          "anterior",
          "sensory",
          "general",
          "sensation",
          "lingual",
          "nerve"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r4",
        "label": "Posterior 1/3 sensory : Both general sensation and taste via glossopharyngeal nerve (CN IX)",
        "marks": 1,
        "keywords": [
          "posterior",
          "sensory",
          "general",
          "sensation",
          "taste",
          "glossopharyngeal"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r5",
        "label": "Most posterior part & epiglottis : Both general sensation and taste via internal laryngeal nerve (branch of superior laryngeal nerve of vagu",
        "marks": 1,
        "keywords": [
          "most",
          "posterior",
          "part",
          "epiglottis",
          "general",
          "sensation"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r6",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r7",
        "label": "Safety muscle rationale : Genioglossus is the only extrinsic muscle that protrudes the tongue , preventing the tongue from falling backward ",
        "marks": 1,
        "keywords": [
          "safety",
          "muscle",
          "rationale",
          "genioglossus",
          "extrinsic",
          "protrudes"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_1_r8",
        "label": "Two features of CN XII paralysis : Hemi-atrophy of the tongue and deviation of the tongue toward the paralyzed side on protrusion",
        "marks": 1,
        "keywords": [
          "features",
          "paralysis",
          "hemi-atrophy",
          "tongue",
          "deviation",
          "toward"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l1_2_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Parotid Gland, Pharynx & Waldeyer's Lymphatic Ring",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Trace the course and opening of the parotid duct (Stensen's duct) and name the three (3) major neurovascular structures passing through the parotid gland from superficial to deep. (3 M)\n(b) List the four (4) lymphoid components of Waldeyer's lymphatic ring with their exact anatomical locations, and state the two (2) boundaries of the tonsillar fossa. (3 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — 3 Marks:\nCourse & opening of Stensen's duct (1.5 M): Emerges from anterior border of parotid gland, crosses the masseter muscle (0.5 M), pierces the buccinator muscle (0.5 M), and opens into the oral vestibule opposite the second upper molar tooth (0.5 M).\nThree structures inside parotid gland, superficial to deep (1.5 M; 0.5 M each): Facial nerve (CN VII) (superficial, dividing gland into superficial and deep lobes) (0.5 M), retromandibular vein (intermediate) (0.5 M), and external carotid artery (deep) (0.5 M).\nPart (b) — 3 Marks:\nFour components of Waldeyer's ring (2 M; 0.5 M each with location):\nNasopharyngeal (pharyngeal) tonsil: roof and posterior wall of nasopharynx (0.5 M).\nTubal tonsils: around opening of auditory tube on lateral wall of nasopharynx (0.5 M).\nPalatine tonsils: tonsillar fossa on lateral wall of oropharynx (0.5 M).\nLingual tonsils: dorsal surface of posterior 1/3 (root) of the tongue (0.5 M).\nBoundaries of tonsillar fossa (1 M; 0.5 M each): Anteriorly by the palatoglossal arch (0.5 M) and posteriorly by the palatopharyngeal arch (0.5 M) (lateral bed: pharyngobasilar fascia & superior constrictor).",
    "rubric": [
      {
        "id": "git_ana_l1_2_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r2",
        "label": "Course & opening of Stensen's duct : Emerges from anterior border of parotid gland, crosses the masseter muscle , pierces the buccinator mus",
        "marks": 1.5,
        "keywords": [
          "course",
          "opening",
          "stensen",
          "duct",
          "emerges",
          "anterior"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r3",
        "label": "Three structures inside parotid gland, superficial to deep : Facial nerve (CN VII) (superficial, dividing gland into superficial and deep lo",
        "marks": 1.5,
        "keywords": [
          "three",
          "structures",
          "inside",
          "parotid",
          "gland",
          "superficial"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r4",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r5",
        "label": "Four components of Waldeyer's ring :",
        "marks": 2,
        "keywords": [
          "four",
          "components",
          "waldeyer",
          "ring"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r6",
        "label": "Nasopharyngeal (pharyngeal) tonsil: roof and posterior wall of nasopharynx",
        "marks": 0.5,
        "keywords": [
          "nasopharyngeal",
          "tonsil",
          "roof",
          "posterior",
          "wall",
          "nasopharynx"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r7",
        "label": "Tubal tonsils: around opening of auditory tube on lateral wall of nasopharynx",
        "marks": 0.5,
        "keywords": [
          "tubal",
          "tonsils",
          "around",
          "opening",
          "auditory",
          "tube"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r8",
        "label": "Palatine tonsils: tonsillar fossa on lateral wall of oropharynx",
        "marks": 0.5,
        "keywords": [
          "palatine",
          "tonsils",
          "tonsillar",
          "fossa",
          "lateral",
          "wall"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r9",
        "label": "Lingual tonsils: dorsal surface of posterior 1/3 (root) of the tongue",
        "marks": 0.5,
        "keywords": [
          "lingual",
          "tonsils",
          "dorsal",
          "surface",
          "posterior",
          "tongue"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_2_r10",
        "label": "Boundaries of tonsillar fossa : Anteriorly by the palatoglossal arch and posteriorly by the palatopharyngeal arch (lateral bed: pharyngobasi",
        "marks": 1,
        "keywords": [
          "boundaries",
          "tonsillar",
          "fossa",
          "anteriorly",
          "palatoglossal",
          "arch"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l1_2_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Oesophageal Constrictions & Applied Anatomy",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the four (4) anatomical constrictions of the oesophagus, stating the vertebral level, causing structure, and distance from the upper incisor teeth for each. (4 M)\n(b) State two (2) clinical reasons why these constrictions are important, and explain the anatomical basis of oesophageal varices in portal hypertension. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 4 Marks (1 M per constriction: vertebral level + structure + distance):\n1st (Cervical/origin) constriction (1 M): Level of C6 vertebra (cricoid/pharyngo-oesophageal junction), 15 cm from upper incisor teeth.\n2nd (Aortic) constriction (1 M): Level of T4 vertebra, crossed by arch of the aorta, 22 cm from upper incisor teeth.\n3rd (Bronchial) constriction (1 M): Level of T5 vertebra, crossed by left main bronchus, 27 cm from upper incisor teeth.\n4th (Diaphragmatic) constriction (1 M): Level of T10 vertebra, piercing the diaphragmatic oesophageal opening, 40 cm from upper incisor teeth.\nPart (b) — 2 Marks:\nTwo clinical importances of constrictions (1 M; 0.5 M each; accept any two): Safe introduction of surgical/endoscopic instruments, common sites of stricture after swallowing corrosive fluids, or sites where swallowed foreign bodies lodge.\nAnatomical basis of oesophageal varices (1 M): The abdominal oesophagus drains into the portal system via the left gastric vein (0.5 M), which anastomoses with systemic oesophageal veins (azygos vein), causing dilated varices at the lower end of the oesophagus when portal pressure rises (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l1_2_seq_3_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r2",
        "label": "1st (Cervical/origin) constriction : Level of C6 vertebra (cricoid/pharyngo-oesophageal junction), 15 cm from upper incisor teeth.",
        "marks": 1,
        "keywords": [
          "constriction",
          "level",
          "vertebra",
          "upper",
          "incisor",
          "teeth"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r3",
        "label": "2nd (Aortic) constriction : Level of T4 vertebra, crossed by arch of the aorta, 22 cm from upper incisor teeth.",
        "marks": 1,
        "keywords": [
          "constriction",
          "level",
          "vertebra",
          "crossed",
          "arch",
          "aorta"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r4",
        "label": "3rd (Bronchial) constriction : Level of T5 vertebra, crossed by left main bronchus, 27 cm from upper incisor teeth.",
        "marks": 1,
        "keywords": [
          "constriction",
          "level",
          "vertebra",
          "crossed",
          "left",
          "main"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r5",
        "label": "4th (Diaphragmatic) constriction : Level of T10 vertebra, piercing the diaphragmatic oesophageal opening, 40 cm from upper incisor teeth.",
        "marks": 1,
        "keywords": [
          "constriction",
          "level",
          "vertebra",
          "piercing",
          "diaphragmatic",
          "oesophageal"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r6",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r7",
        "label": "Two clinical importances of constrictions : Safe introduction of surgical/endoscopic instruments, common sites of stricture after swallowing",
        "marks": 1,
        "keywords": [
          "clinical",
          "importances",
          "constrictions",
          "safe",
          "introduction",
          "surgical"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_3_r8",
        "label": "Anatomical basis of oesophageal varices : The abdominal oesophagus drains into the portal system via the left gastric vein , which anastomos",
        "marks": 1,
        "keywords": [
          "anatomical",
          "basis",
          "oesophageal",
          "varices",
          "abdominal",
          "oesophagus"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l1_2_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Stomach Bed, Arterial Supply & Venous Drainage",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Name six (6) structures forming the stomach bed and state the peritoneal space separating them from the posterior surface of the stomach. (3.5 M)\n(b) Outline the five (5) arteries supplying the stomach (with their parent vessels) and state the venous drainage destination of the right gastroepiploic vein versus the left gastroepiploic vein. (2.5 M)",
    "totalMarks": 13,
    "modelAnswer": "Part (a) — 3.5 Marks:\nPeritoneal space (0.5 M): Lesser sac (omental bursa) (0.5 M).\nSix structures of the stomach bed (3 M; 0.5 M each; accept any six): Left dome of the diaphragm, spleen, splenic artery, left kidney, left suprarenal gland, pancreas, transverse mesocolon, or splenic flexure of the colon (transverse colon).\nPart (b) — 2.5 Marks:\nFive arteries & parents (1.5 M; 0.3 M each — round cleanly: 1.5 M for all 5, 1 M for 3–4, 0.5 M for 2):\nLeft gastric artery (direct branch of coeliac trunk).\nRight gastric artery (branch of common hepatic artery).\nRight gastroepiploic artery (branch of gastroduodenal artery ← common hepatic).\nLeft gastroepiploic artery (branch of splenic artery).\nShort gastric arteries (~6 branches of splenic artery).\nVenous drainage contrast (1 M): Right gastroepiploic vein empties into the superior mesenteric vein (0.5 M), whereas the left gastroepiploic vein (and short gastric veins) drains into the splenic vein (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l1_2_seq_4_r1",
        "label": "Part (a) — 3.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r2",
        "label": "Peritoneal space : Lesser sac (omental bursa)",
        "marks": 0.5,
        "keywords": [
          "peritoneal",
          "space",
          "lesser"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r3",
        "label": "Six structures of the stomach bed : Left dome of the diaphragm, spleen, splenic artery, left kidney, left suprarenal gland, pancreas, transv",
        "marks": 3,
        "keywords": [
          "structures",
          "stomach",
          "left",
          "dome",
          "diaphragm",
          "spleen"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r4",
        "label": "Part (b) — 2.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r5",
        "label": "Five arteries & parents :",
        "marks": 1.5,
        "keywords": [
          "five",
          "arteries",
          "parents"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r6",
        "label": "Left gastric artery (direct branch of coeliac trunk).",
        "marks": 1,
        "keywords": [
          "left",
          "gastric",
          "artery"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r7",
        "label": "Right gastric artery (branch of common hepatic artery).",
        "marks": 1,
        "keywords": [
          "right",
          "gastric",
          "artery"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r8",
        "label": "Right gastroepiploic artery (branch of gastroduodenal artery ← common hepatic).",
        "marks": 1,
        "keywords": [
          "right",
          "gastroepiploic",
          "artery"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r9",
        "label": "Left gastroepiploic artery (branch of splenic artery).",
        "marks": 1,
        "keywords": [
          "left",
          "gastroepiploic",
          "artery"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r10",
        "label": "Short gastric arteries (~6 branches of splenic artery).",
        "marks": 1,
        "keywords": [
          "short",
          "gastric",
          "arteries"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_4_r11",
        "label": "Venous drainage contrast : Right gastroepiploic vein empties into the superior mesenteric vein , whereas the left gastroepiploic vein (and s",
        "marks": 1,
        "keywords": [
          "venous",
          "drainage",
          "contrast",
          "right",
          "gastroepiploic",
          "vein"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l1_2_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-oral-cavity-pharynx-oesophagus-stomach-d",
    "lectureTitle": "LEC 1–2: Oral Cavity, Pharynx, Oesophagus, Stomach & Duodenum",
    "title": "Parts, Peritoneal Relations & Blood Supply of the Duodenum",
    "sourceTag": "UiTM GIT · ANA LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Summarize the four (4) parts of the duodenum with respect to their approximate length, vertebral level, and one (1) key anatomical relation or feature each. (4 M)\n(b) State the peritoneal exception of the duodenum and explain its dual arterial supply based on embryological origin. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 4 Marks (1 M per part):\n1st part (1 M): 5 cm, L1 vertebra; anteriorly related to the gallbladder / smooth mucosa / duodenal cap (mobile first 2.5 cm).\n2nd (descending) part (1 M): 7.5 cm, L1–L3 vertebrae; ampulla of Vater (CBD + main pancreatic duct) opens on posteromedial wall at major duodenal papilla / plicae circulares.\n3rd (horizontal) part (1 M): 10 cm, L3 vertebra; superior mesenteric vessels descend anterior to it.\n4th (ascending) part (1 M): 2.5 cm (shortest), L2 vertebra; ends at duodeno-jejunal flexure suspended by ligament of Treitz (attached to right crus of diaphragm).\nPart (b) — 2 Marks:\nPeritoneal exception (1 M): The duodenum is retroperitoneal EXCEPT for the first 2.5 cm of the 1st part, which is intraperitoneal (has a dorsal mesentery) and therefore mobile (1 M).\nDual arterial supply & embryology (1 M): Supra-ampullary part (foregut) is supplied by the superior pancreaticoduodenal artery (branch of gastroduodenal/coeliac trunk) (0.5 M); infra-ampullary part (midgut) is supplied by the inferior pancreaticoduodenal artery (branch of superior mesenteric artery) (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l1_2_seq_5_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r2",
        "label": "1st part : 5 cm, L1 vertebra; anteriorly related to the gallbladder / smooth mucosa / duodenal cap (mobile first 2.5 cm).",
        "marks": 1,
        "keywords": [
          "part",
          "vertebra",
          "anteriorly",
          "related",
          "gallbladder",
          "smooth"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r3",
        "label": "2nd (descending) part : 7.5 cm, L1–L3 vertebrae; ampulla of Vater (CBD + main pancreatic duct) opens on posteromedial wall at major duodenal",
        "marks": 1,
        "keywords": [
          "part",
          "vertebrae",
          "ampulla",
          "vater",
          "opens",
          "posteromedial"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r4",
        "label": "3rd (horizontal) part : 10 cm, L3 vertebra; superior mesenteric vessels descend anterior to it.",
        "marks": 1,
        "keywords": [
          "part",
          "vertebra",
          "superior",
          "mesenteric",
          "vessels",
          "descend"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r5",
        "label": "4th (ascending) part : 2.5 cm (shortest), L2 vertebra; ends at duodeno-jejunal flexure suspended by ligament of Treitz (attached to right cr",
        "marks": 1,
        "keywords": [
          "part",
          "vertebra",
          "ends",
          "duodeno-jejunal",
          "flexure",
          "suspended"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r6",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r7",
        "label": "Peritoneal exception : The duodenum is retroperitoneal EXCEPT for the first 2.5 cm of the 1st part, which is intraperitoneal (has a dorsal m",
        "marks": 1,
        "keywords": [
          "peritoneal",
          "exception",
          "duodenum",
          "retroperitoneal",
          "except",
          "first"
        ]
      },
      {
        "id": "git_ana_l1_2_seq_5_r8",
        "label": "Dual arterial supply & embryology : Supra-ampullary part (foregut) is supplied by the superior pancreaticoduodenal artery (branch of gastrod",
        "marks": 1,
        "keywords": [
          "dual",
          "arterial",
          "supply",
          "embryology",
          "supra-ampullary",
          "part"
        ]
      }
    ]
  },
  {
    "id": "git_histo_l3_5_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Oral Cavity, Tongue Papillae & Taste Buds",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the histology of the oral cavity, palate, and tongue:",
    "statements": [
      {
        "id": "git_histo_l3_5_mtf_1_a",
        "label": "A",
        "text": "Masticatory mucosa covering the hard palate and gingivae is lined by keratinized stratified squamous epithelium.",
        "isTrue": true,
        "rationale": "Masticatory mucosa (hard palate, gingivae, dorsum of tongue) is lined by keratinized stratified squamous epithelium to withstand mechanical friction, whereas lining mucosa (soft palate, internal lip) is non-keratinized."
      },
      {
        "id": "git_histo_l3_5_mtf_1_b",
        "label": "B",
        "text": "Filiform papillae are the most numerous lingual papillae and contain the highest concentration of taste buds.",
        "isTrue": false,
        "trapWord": "highest concentration of taste buds",
        "rationale": "Filiform papillae are conical, numerous, and keratinized, but they do NOT contain taste buds."
      },
      {
        "id": "git_histo_l3_5_mtf_1_c",
        "label": "C",
        "text": "Serous glands of von Ebner open into the trenches surrounding circumvallate papillae.",
        "isTrue": true,
        "rationale": "Circumvallate papillae lie in a V-shaped row anterior to the sulcus terminalis and receive the ducts of the serous glands of von Ebner."
      },
      {
        "id": "git_histo_l3_5_mtf_1_d",
        "label": "D",
        "text": "The vermilion zone of the lip appears pink because of capillary loops lying close to thin skin.",
        "isTrue": true,
        "rationale": "The vermilion zone has thin skin with superficial capillary loops giving its pink colour (external lip = thin skin with hair/sweat/sebaceous glands; internal lip = non-keratinized stratified squamous)."
      },
      {
        "id": "git_histo_l3_5_mtf_1_e",
        "label": "E",
        "text": "The ventral surface of the tongue is covered by a smooth mucous membrane lacking lingual papillae.",
        "isTrue": true,
        "rationale": "The dorsal surface is irregular (papillae anteriorly, lingual tonsil posteriorly), whereas the ventral surface is smooth."
      }
    ]
  },
  {
    "id": "git_histo_l3_5_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Major Salivary Glands",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the microscopic comparison of the three major salivary glands:",
    "statements": [
      {
        "id": "git_histo_l3_5_mtf_2_a",
        "label": "A",
        "text": "The parotid gland consists purely of serous secretory acini and frequently shows adipose (fat cell) spaces in histological sections.",
        "isTrue": true,
        "rationale": "Parotid acini are purely serous (pyramidal cells, spherical basal nuclei, small central lumen) with frequent fat cell spaces and long intercalated ducts."
      },
      {
        "id": "git_histo_l3_5_mtf_2_b",
        "label": "B",
        "text": "The submandibular gland is a mixed gland in which mucous cells significantly outnumber serous cells.",
        "isTrue": false,
        "trapWord": "mucous cells significantly outnumber serous cells",
        "rationale": "In the submandibular gland, SEROUS cells significantly outnumber mucous cells (mucous cells predominate in the SUBLINGUAL gland)."
      },
      {
        "id": "git_histo_l3_5_mtf_2_c",
        "label": "C",
        "text": "In the sublingual gland, intercalated and intralobular ducts are short and inconspicuous compared with the parotid gland.",
        "isTrue": true,
        "rationale": "Sublingual glands are mixed (predominantly mucous with serous demilunes) and have very short, hard-to-recognize intercalated ducts."
      },
      {
        "id": "git_histo_l3_5_mtf_2_d",
        "label": "D",
        "text": "Contractile myoepithelial cells surround the secretory end pieces and intercalated ducts of salivary glands.",
        "isTrue": true,
        "rationale": "Contractile myoepithelial cells embrace secretory acini and intercalated ducts to help propel saliva."
      },
      {
        "id": "git_histo_l3_5_mtf_2_e",
        "label": "E",
        "text": "Striated ducts are lined by acidophilic simple columnar epithelium and are longest in the submandibular gland.",
        "isTrue": true,
        "rationale": "Intercalated ducts (simple cuboidal) are longest in the parotid, whereas striated ducts (acidophilic simple columnar) are longest in the submandibular gland."
      }
    ]
  },
  {
    "id": "git_histo_l3_5_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Oesophagus & Stomach Histology",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the microscopic anatomy of the oesophagus and stomach:",
    "statements": [
      {
        "id": "git_histo_l3_5_mtf_3_a",
        "label": "A",
        "text": "The muscularis externa of the upper one-third of the oesophagus is composed entirely of skeletal muscle fibres.",
        "isTrue": true,
        "rationale": "Oesophageal muscularis externa transitions from skeletal (upper 1/3) → mixed skeletal/smooth (middle 1/3) → smooth muscle (lower 1/3)."
      },
      {
        "id": "git_histo_l3_5_mtf_3_b",
        "label": "B",
        "text": "Scattered mucous-secreting oesophageal glands proper are located within the submucosa of the oesophagus.",
        "isTrue": true,
        "rationale": "Oesophageal submucosal glands (oesophageal glands proper) secrete mucus alongside Meissner's submucosal plexus."
      },
      {
        "id": "git_histo_l3_5_mtf_3_c",
        "label": "C",
        "text": "At the gastro-oesophageal junction, the epithelium transitions abruptly from stratified squamous to simple columnar glandular epithelium.",
        "isTrue": true,
        "rationale": "The gastro-oesophageal junction is one of the four abrupt mucosal transitions of the GIT."
      },
      {
        "id": "git_histo_l3_5_mtf_3_d",
        "label": "D",
        "text": "In the fundic region of the stomach, chief (peptic) cells stain intensely pink (eosinophilic) whereas parietal (oxyntic) cells stain deep blue-purple (basophilic).",
        "isTrue": false,
        "trapWord": "pink (eosinophilic)",
        "rationale": "/ \"blue-purple (basophilic)\" (swapped). Parietal (oxyntic) cells stain PINK (eosinophilic), whereas chief (zymogen) cells stain BLUE-PURPLE (basophilic)."
      },
      {
        "id": "git_histo_l3_5_mtf_3_e",
        "label": "E",
        "text": "The pyloric region of the stomach has deeper gastric pits than the fundic region and lacks an inner oblique muscle layer.",
        "isTrue": true,
        "rationale": "Pyloric gastric pits extend half the thickness of the mucosa (deeper than cardia/fundus), contain G cells (gastrin), and the muscularis externa has a thickened inner circular pyloric sphincter with no inner oblique layer."
      }
    ]
  },
  {
    "id": "git_histo_l3_5_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Small Intestine Histology",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the microscopic structure of the duodenum, jejunum, and ileum:",
    "statements": [
      {
        "id": "git_histo_l3_5_mtf_4_a",
        "label": "A",
        "text": "The four structural features that amplify small intestinal surface area are its length, plicae circulares, villi, and enterocyte microvilli.",
        "isTrue": true,
        "rationale": "Length (~6 m), plicae circulares (mucosa + submucosa), finger-like villi (with central lacteal), and brush-border microvilli maximize absorptive surface area."
      },
      {
        "id": "git_histo_l3_5_mtf_4_b",
        "label": "B",
        "text": "Paneth cells reside at the base of the crypts of Lieberkühn and contain prominent eosinophilic apical granules secreting lysozyme.",
        "isTrue": true,
        "rationale": "Paneth cells at crypt bases have eosinophilic apical granules containing lysozyme and perform defensive/phagocytic functions."
      },
      {
        "id": "git_histo_l3_5_mtf_4_c",
        "label": "C",
        "text": "Brunner's glands are coiled branched tubular mucous glands located in the submucosa of the jejunum.",
        "isTrue": false,
        "trapWord": "jejunum",
        "rationale": "Brunner's glands are the hallmark distinguishing feature of the DUODENUM submucosa (ducts pierce muscularis mucosae to open into crypts); the jejunum has NO submucosal glands."
      },
      {
        "id": "git_histo_l3_5_mtf_4_d",
        "label": "D",
        "text": "The proportion of mucus-secreting goblet cells in the small intestinal epithelium increases progressively from the duodenum toward the ileum.",
        "isTrue": true,
        "rationale": "Goblet cells increase distally along the small intestine (and become even more abundant in the colon and rectum), while villi become shorter from duodenum to ileum."
      },
      {
        "id": "git_histo_l3_5_mtf_4_e",
        "label": "E",
        "text": "Peyer's patches in the ileum are large lymphoid follicles extending through the lamina propria and submucosa.",
        "isTrue": true,
        "rationale": "Aggregated lymphoid follicles (Peyer's patches) extending across the lamina propria and submucosa distinguish the ileum histologically."
      }
    ]
  },
  {
    "id": "git_histo_l3_5_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Large Intestine, Appendix & Recto-Anal Junction",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the histology of the colon, appendix, and recto-anal junction:",
    "statements": [
      {
        "id": "git_histo_l3_5_mtf_5_a",
        "label": "A",
        "text": "At the ileocaecal junction, the mucosa shifts abruptly from a villiform pattern to straight tubular crypts without villi.",
        "isTrue": true,
        "rationale": "The ileocaecal valve contains thickened muscularis propria and marks the abrupt loss of villi (small intestine = villi + crypts; colon = crypts only)."
      },
      {
        "id": "git_histo_l3_5_mtf_5_b",
        "label": "B",
        "text": "The colonic mucosa possesses numerous tall villi and well-developed plicae circulares to maximize water absorption.",
        "isTrue": false,
        "trapWord": "numerous tall villi",
        "rationale": "/ \"plicae circulares\". The colon has NO villi and NO plicae circulares (it has plicae semilunares and closely packed straight crypts rich in goblet cells)."
      },
      {
        "id": "git_histo_l3_5_mtf_5_c",
        "label": "C",
        "text": "Histologically, the vermiform appendix features a stellate lumen, abundant lymphoid follicles, an almost absent muscularis mucosae, and no taeniae coli.",
        "isTrue": true,
        "rationale": "Confluent lymphoid follicles/Peyer's patches in lamina propria and upper submucosa, rare shallow crypts, near-absent muscularis mucosae, and absence of taeniae coli are hallmark histological features of the appendix."
      },
      {
        "id": "git_histo_l3_5_mtf_5_d",
        "label": "D",
        "text": "At the recto-anal junction, simple columnar rectal epithelium transitions abruptly into stratified squamous epithelium.",
        "isTrue": true,
        "rationale": "Stratified squamous epithelium begins abruptly at the recto-anal junction and transitions gradually to perianal skin with sebaceous and large apocrine sweat glands."
      },
      {
        "id": "git_histo_l3_5_mtf_5_e",
        "label": "E",
        "text": "Branched tubular circumanal glands open into small pits at the distal ends of the columns of Morgagni.",
        "isTrue": true,
        "rationale": "Circumanal glands open at the recto-anal junction into pits at the distal ends of the anal columns of Morgagni."
      }
    ]
  },
  {
    "id": "git_histo_l3_5_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which lingual papillae and associated glands is she MOST — Circumvallate papillae and glands of von E",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A histology student examines an H\\&E-stained section of the dorsal surface of the anterior tongue. She identifies large circular papillae arranged in a V-shaped row just anterior to the sulcus terminalis, lined by numerous taste buds along their lateral walls, with serous gland ducts emptying into their deep surrounding trenches.",
    "question": "Which lingual papillae and associated glands is she MOST likely viewing?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Filiform papillae and Brunner's glands",
        "rationale": "Filiform papillae are conical and lack taste buds; Brunner's glands are in the duodenal submucosa."
      },
      {
        "letter": "B",
        "text": "Fungiform papillae and circumanal glands",
        "rationale": "Fungiform papillae are mushroom-shaped with scattered taste buds on their upper surface; circumanal glands are at the recto-anal junction."
      },
      {
        "letter": "C",
        "text": "Foliate papillae and minor mucous glands",
        "rationale": "Foliate papillae are poorly developed vertical furrows on the dorsolateral tongue."
      },
      {
        "letter": "D",
        "text": "Circumvallate papillae and glands of von Ebner",
        "rationale": "Large circular papillae arranged in a single V-shaped row anterior to the sulcus terminalis, richly endowed with taste buds and flushed by the ducts of the serous glands of von Ebner."
      }
    ],
    "clinicalPearl": "Circumvallate papillae (V-row anterior to sulcus terminalis) + serous glands of von Ebner; filiform papillae are keratinized and have NO taste buds."
  },
  {
    "id": "git_histo_l3_5_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which gland is MOST likely shown on this slide — Parotid gland",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a practical microscopy exam, a Year 2 MBBS student is given an unidentified H\\&E slide of a major salivary gland. The section shows exclusively spherical serous acini composed of pyramidal cells with basally situated spherical nuclei, abundant acidophilic striated ducts, prominent long intercalated ducts, and scattered clear adipose (fat cell) spaces, with zero mucous acini.",
    "question": "Which gland is MOST likely shown on this slide?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Parotid gland",
        "rationale": "Purely serous secretory end pieces, frequent fat cell spaces, numerous striated ducts, and the longest intercalated ducts among the three major salivary glands."
      },
      {
        "letter": "B",
        "text": "Sublingual gland",
        "rationale": "Mixed gland where pale-staining mucous acini predominate and intralobular ducts are inconspicuous."
      },
      {
        "letter": "C",
        "text": "Minor palatine gland",
        "rationale": "Small mucosal/submucosal glands of the soft palate, not purely serous with prominent striated/intercalated ducts."
      },
      {
        "letter": "D",
        "text": "Submandibular gland",
        "rationale": "Mixed gland (serous predominates, but mucous tubules capped by serous demilunes are present)."
      }
    ],
    "clinicalPearl": "Salivary slide quick-ID: Parotid = 100% serous + fat spaces; Submandibular = mixed (mostly serous + demilunes, longest striated ducts); Sublingual = mixed (mostly pale mucous + inconspicuous ducts)."
  },
  {
    "id": "git_histo_l3_5_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which major salivary gland is MOST likely depicted — Sublingual gland",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student inspects a salivary gland section containing predominantly pale-staining mucous tubules with flattened peripheral nuclei, occasional crescent-shaped serous caps discharging into intercellular canaliculi, very rare pure serous acini, and short, hard-to-find intercalated ducts.",
    "question": "Which major salivary gland is MOST likely depicted?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Exocrine pancreas",
        "rationale": "Purely serous acini without striated ducts or mucous tubules."
      },
      {
        "letter": "B",
        "text": "Sublingual gland",
        "rationale": "Mixed salivary gland dominated by pale mucous acini with peripheral flattened nuclei, serous demilunes, rare pure serous acini, and short, inconspicuous intercalated and interlobar ducts."
      },
      {
        "letter": "C",
        "text": "Parotid gland",
        "rationale": "Purely serous with no mucous tubules or serous demilunes."
      },
      {
        "letter": "D",
        "text": "Submandibular gland",
        "rationale": "Mixed, but serous acini significantly outnumber mucous tubules and striated ducts are long and prominent."
      }
    ],
    "clinicalPearl": "Pale-staining mucous acini with flattened peripheral nuclei + serous demilunes + scarce ducts = sublingual gland."
  },
  {
    "id": "git_histo_l3_5_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Select the SINGLE best answer. — Middle one-third of the oesophagus",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A pathology slide shows a cross-section of a tubular gastrointestinal organ lined by non-keratinized stratified squamous epithelium, scattered mucous-secreting glands in the submucosa, and a muscularis externa containing an equal mixture of striated skeletal muscle and smooth muscle fibres. From which exact anatomical level was this section MOST likely taken?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Upper one-third of the oesophagus",
        "rationale": "Muscularis externa consists purely of skeletal muscle fibres."
      },
      {
        "letter": "B",
        "text": "Lower one-third of the oesophagus",
        "rationale": "Muscularis externa consists purely of smooth muscle fibres."
      },
      {
        "letter": "C",
        "text": "Middle one-third of the oesophagus",
        "rationale": "Non-keratinized stratified squamous mucosa + submucosal oesophageal glands proper + mixed skeletal and smooth muscle fibres in the muscularis externa."
      },
      {
        "letter": "D",
        "text": "Cardiac region of the stomach",
        "rationale": "Lined by simple columnar epithelium with gastric pits and cardiac glands in the lamina propria, plus 3 smooth muscle layers."
      }
    ],
    "clinicalPearl": "Oesophageal muscularis externa by third: Upper = skeletal; Middle = mixed; Lower = smooth — always paired with non-keratinized stratified squamous mucosa and submucosal mucous glands."
  },
  {
    "id": "git_histo_l3_5_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which epithelial change MOST accurately defines this nor — Non-keratinized stratified squamous to sim",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old man with chronic gastroesophageal reflux undergoes endoscopic biopsy across the gastro-oesophageal junction. On H\\&E microscopy, the pathologist confirms the normal anatomical transition between the distal oesophagus and gastric cardia.",
    "question": "Which epithelial change MOST accurately defines this normal junction?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Simple cuboidal to stratified columnar epithelium",
        "rationale": "Describes progression along salivary gland ducts (intercalated → interlobular)."
      },
      {
        "letter": "B",
        "text": "Simple columnar with villi to simple columnar without villi",
        "rationale": "Defines the ileocaecal junction."
      },
      {
        "letter": "C",
        "text": "Keratinized stratified squamous to pseudostratified ciliated columnar epithelium",
        "rationale": "Seen between oral/hard palate and respiratory nasopharynx, not the GE junction."
      },
      {
        "letter": "D",
        "text": "Non-keratinized stratified squamous to simple columnar glandular epithelium",
        "rationale": "The normal gastro-oesophageal junction shows an abrupt transition from protective non-keratinized stratified squamous epithelium of the oesophagus to secretory simple columnar epithelium with gastric pits of the stomach."
      }
    ],
    "clinicalPearl": "Know the 4 abrupt GIT histological transitions: gastro-oesophageal (SS → SC), gastroduodenal (gastric pits → villi + Brunner's), ileocaecal (villi → crypts only), and recto-anal (SC → SS)."
  },
  {
    "id": "git_histo_l3_5_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which two cell types correspond to the pink and blue-pur — Parietal (oxyntic) cells and chief (peptic",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A histology slide from the body/fundus of the stomach displays long, straight gastric glands containing a heterogeneous cell population: large rounded pink (eosinophilic) cells interspersed with deeply blue-purple (basophilic) cells concentrated toward the gland bases.",
    "question": "Which two cell types correspond to the pink and blue-purple cells respectively?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Parietal (oxyntic) cells and chief (peptic/zymogen) cells",
        "rationale": "In the gastric fundus and body, parietal cells stain pink (eosinophilic) while chief cells stain blue-purple (basophilic), forming a heterogeneous gland population."
      },
      {
        "letter": "B",
        "text": "Paneth cells and goblet cells",
        "rationale": "Characteristic epithelial cells of the small intestine, not normal gastric fundic glands."
      },
      {
        "letter": "C",
        "text": "Chief (peptic) cells and parietal (oxyntic) cells",
        "rationale": "Reverses the staining characteristics."
      },
      {
        "letter": "D",
        "text": "Mucous neck cells and enteroendocrine G cells",
        "rationale": "Mucous neck cells stain pale; G cells are characteristic of pyloric glands."
      }
    ],
    "clinicalPearl": "Fundic/body glands are heterogeneous: Pink = Parietal (oxyntic); Purple/Blue = Chief (peptic/zymogen)."
  },
  {
    "id": "git_histo_l3_5_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which region of the stomach is shown on Slide X — Pyloric region",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A student compares two H\\&E slides of the stomach to distinguish the pyloric region from the fundic region. Slide X demonstrates very deep gastric pits extending halfway through the mucosa, short branched homogeneous pale mucous glands containing occasional G cells, and a dramatically thickened inner circular smooth muscle layer with no inner oblique layer.",
    "question": "Which region of the stomach is shown on Slide X?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Fundic region",
        "rationale": "Shallower gastric pits, heterogeneous long glands rich in parietal and chief cells, and three muscle layers including an inner oblique layer."
      },
      {
        "letter": "B",
        "text": "Pyloric region",
        "rationale": "Distinguished by deep gastric pits (half the mucosal thickness), homogeneous mucous-secreting pyloric glands with specialized enteroendocrine G cells (gastrin), few parietal cells, absence of the inner oblique muscle layer, and thickened inner circular muscle forming the pyloric sphincter."
      },
      {
        "letter": "C",
        "text": "Cardiac region",
        "rationale": "Shallow gastric pits, coiled cardiac glands, and retains the inner oblique muscle layer."
      },
      {
        "letter": "D",
        "text": "Gastro-oesophageal junction",
        "rationale": "Shows abrupt transition from stratified squamous oesophageal mucosa to cardiac mucosa."
      }
    ],
    "clinicalPearl": "Deep gastric pits (half the mucosa) + homogeneous pale mucous glands + G cells + thickened circular sphincter (no oblique layer) = gastric pylorus."
  },
  {
    "id": "git_histo_l3_5_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which enteric nerve plexus is the examiner indicating — Myenteric plexus (plexus of Auerbach)",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An examiner points to a cluster of autonomic ganglion cells situated between the inner circular and outer longitudinal smooth muscle layers of the muscularis externa in a section of the small intestine.",
    "question": "Which enteric nerve plexus is the examiner indicating?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Inferior hypogastric plexus",
        "rationale": "Extrinsic pelvic autonomic plexus supplying the rectum and upper anal canal."
      },
      {
        "letter": "B",
        "text": "Pharyngeal plexus",
        "rationale": "Supplies motor innervation to pharyngeal muscles."
      },
      {
        "letter": "C",
        "text": "Myenteric plexus (plexus of Auerbach)",
        "rationale": "Located within the muscularis externa (between the inner circular and outer longitudinal smooth muscle layers) to coordinate peristaltic contraction."
      },
      {
        "letter": "D",
        "text": "Submucosal plexus (plexus of Meissner)",
        "rationale": "Located within the loose connective tissue of the submucosa."
      }
    ],
    "clinicalPearl": "Meissner's plexus lives in the subMucosa; Auerbach's (myenteric) plexus lies between the two layers of the Muscularis externa. ## Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_histo_l3_5_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which intestinal segment and submucosal structure are MO — Duodenum and Brunner's glands",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a histology spot test, a student observes a cross-section of the small intestine featuring broad leaf-like villi, short crypts of Lieberkühn, and extensive coiled branched tubular mucous glands packing the submucosa whose ducts pierce the muscularis mucosae to empty into the crypts.",
    "question": "Which intestinal segment and submucosal structure are MOST likely shown?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Colon and oesophageal glands proper",
        "rationale": "The colon lacks villi and submucosal glands; oesophageal glands proper are in the oesophagus."
      },
      {
        "letter": "B",
        "text": "Jejunum and Peyer's patches",
        "rationale": "The jejunum has NO submucosal glands and no prominent Peyer's patches (Peyer's patches characterize the ileum)."
      },
      {
        "letter": "C",
        "text": "Ileum and Brunner's glands",
        "rationale": "Brunner's glands are restricted to the duodenum, not the ileum."
      },
      {
        "letter": "D",
        "text": "Duodenum and Brunner's glands",
        "rationale": "Coiled branched tubular mucous-secreting Brunner's glands in the submucosa (opening through the muscularis mucosae into crypts) combined with leaf-like villi are the hallmark distinguishing features of the duodenum."
      }
    ],
    "clinicalPearl": "Submucosal glands in the GIT appear in ONLY two places: Oesophagus (oesophageal glands proper) and Duodenum (Brunner's glands)."
  },
  {
    "id": "git_histo_l3_5_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which segment of the small intestine is MOST likely repr — Jejunum",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A microscopy slide of the small intestine shows long, thin finger-like villi mounted on prominent permanent mucosal-submucosal folds (plicae circulares). Careful inspection reveals NO glands in the submucosa and no aggregated lymphoid follicles in the lamina propria or submucosa.",
    "question": "Which segment of the small intestine is MOST likely represented?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Jejunum",
        "rationale": "Distinguished by well-developed plicae circulares, long thin finger-like villi, crypts of Lieberkühn, and the absence of both submucosal Brunner's glands and prominent Peyer's patches."
      },
      {
        "letter": "B",
        "text": "Duodenum",
        "rationale": "Distinguished by submucosal Brunner's glands and broad leaf-like villi."
      },
      {
        "letter": "C",
        "text": "Ileum",
        "rationale": "Distinguished by shorter, sparser villi and large aggregated lymphoid follicles (Peyer's patches) spanning the lamina propria and submucosa."
      },
      {
        "letter": "D",
        "text": "Caecum",
        "rationale": "Large intestine — lacks villi and plicae circulares completely."
      }
    ],
    "clinicalPearl": "Small intestine histology triad: Duodenum = Brunner's glands; Jejunum = tallest plicae circulares & finger-like villi (neither Brunner's nor Peyer's); Ileum = Peyer's patches."
  },
  {
    "id": "git_histo_l3_5_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which cell type is MOST likely indicated — Paneth cell",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A high-power H\\&E photomicrograph of the base of a small intestinal crypt of Lieberkühn highlights pyramidal cells packed with bright pink (eosinophilic) apical secretory granules. These cells secrete lysozyme and participate in mucosal defence and phagocytosis.",
    "question": "Which cell type is MOST likely indicated?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Enterocyte",
        "rationale": "Tall columnar absorptive cells bearing an apical microvillous brush border."
      },
      {
        "letter": "B",
        "text": "Paneth cell",
        "rationale": "Located at the base of small intestinal crypts of Lieberkühn with prominent eosinophilic apical granules secreting lysozyme and providing mucosal defence/phagocytosis."
      },
      {
        "letter": "C",
        "text": "Parietal cell",
        "rationale": "Eosinophilic acid-secreting cells of gastric fundic glands, not small intestinal crypts."
      },
      {
        "letter": "D",
        "text": "Goblet cell",
        "rationale": "Pale, mucin-filled cells scattered among enterocytes for lubrication and mucosal protection."
      }
    ],
    "clinicalPearl": "Bright eosinophilic apical granules at the very base of small intestinal crypts = Paneth cells (lysozyme & mucosal defence)."
  },
  {
    "id": "git_histo_l3_5_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which structure and intestinal segment are MOST likely d — Peyer's patches in the ileum",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 21-year-old student examines a histological slide of the distal small intestine and notices massive encapsulated lymphoid follicles with germinal centres extending continuously through both the lamina propria and submucosa beneath short, slim villi.",
    "question": "Which structure and intestinal segment are MOST likely depicted?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Circumanal glands in the anal canal",
        "rationale": "Branched tubular glands opening at the recto-anal junction."
      },
      {
        "letter": "B",
        "text": "Brunner's glands in the duodenum",
        "rationale": "Mucous-secreting submucosal glands, not lymphoid follicles."
      },
      {
        "letter": "C",
        "text": "Peyer's patches in the ileum",
        "rationale": "Large aggregated lymphoid follicles extending through the lamina propria and submucosa beneath shorter, sparser villi are the classic histological hallmark of the ileum."
      },
      {
        "letter": "D",
        "text": "Glands of von Ebner in the tongue",
        "rationale": "Serous glands opening into circumvallate papillae trenches."
      }
    ],
    "clinicalPearl": "Large confluent lymphoid follicles spanning lamina propria + submucosa beneath short villi = Peyer's patches of the ileum."
  },
  {
    "id": "git_histo_l3_5_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which basic GIT mucosal type BEST describes this colonic — Absorptive/protective mucosa",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A pathology resident examines an H\\&E biopsy of the large intestine. The mucosa contains closely packed, straight tubular crypts extending down to a prominent muscularis mucosae, lined by absorptive columnar cells with a less prominent brush border and an abundance of pale goblet cells, with complete absence of villi.",
    "question": "Which basic GIT mucosal type BEST describes this colonic lining?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Secretory mucosa",
        "rationale": "Found ONLY in the stomach (closely packed tubular gastric glands)."
      },
      {
        "letter": "B",
        "text": "Protective stratified mucosa",
        "rationale": "Stratified squamous epithelium lining oral cavity, pharynx, oesophagus, and anal canal."
      },
      {
        "letter": "C",
        "text": "Absorptive villiform mucosa",
        "rationale": "Lines the small intestine (finger-like villi + crypts of Lieberkühn)."
      },
      {
        "letter": "D",
        "text": "Absorptive/protective mucosa",
        "rationale": "Lines the entire large intestine — closely packed straight tubular glands (crypts only, no villi) specialized for water absorption and goblet-cell faecal lubrication."
      }
    ],
    "clinicalPearl": "Colon histology = NO villi, straight closely packed crypts overflowing with goblet cells, prominent muscularis mucosae, and taeniae coli."
  },
  {
    "id": "git_histo_l3_5_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which organ is MOST likely shown — Vermiform appendix",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A surgical specimen of a narrow hollow tubular organ shows a stellate lumen, shallow sparse crypts with fewer goblet cells than the colon, dense confluent lymphoid follicles (Peyer's patches) infiltrating the lamina propria and upper submucosa, an almost absent muscularis mucosae, and complete absence of taeniae coli in the outer longitudinal muscle layer.",
    "question": "Which organ is MOST likely shown?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Vermiform appendix",
        "rationale": "Classic miniature-colon wall with a stellate lumen, rare shallow crypts, circumferential lymphoid follicles/Peyer's patches, nearly absent muscularis mucosae, no taeniae coli, and fat cells in the serosa."
      },
      {
        "letter": "B",
        "text": "Distal ileum",
        "rationale": "Possesses villi (absent in appendix) and a complete muscularis mucosae."
      },
      {
        "letter": "C",
        "text": "Lower oesophagus",
        "rationale": "Lined by non-keratinized stratified squamous epithelium with submucosal mucous glands."
      },
      {
        "letter": "D",
        "text": "Transverse colon",
        "rationale": "Deep closely packed crypts with abundant goblet cells, prominent muscularis mucosae, and distinct taeniae coli."
      }
    ],
    "clinicalPearl": "Stellate lumen + circumferential lymphoid follicles + almost absent muscularis mucosae + no villi + no taeniae coli = vermiform appendix."
  },
  {
    "id": "git_histo_l3_5_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Which anatomical junction is MOST likely shown — Recto-anal junction",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A histology section through the terminal gastrointestinal tract demonstrates an abrupt transition from simple columnar epithelium rich in goblet cells to stratified squamous epithelium, which then grades into skin containing sebaceous glands and large apocrine sweat glands, with branched tubular circumanal glands opening nearby.",
    "question": "Which anatomical junction is MOST likely shown?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Ileocaecal junction",
        "rationale": "Transitions from ileal villi + crypts to caecal crypts only (both simple columnar)."
      },
      {
        "letter": "B",
        "text": "Recto-anal junction",
        "rationale": "Exhibits an abrupt shift from goblet-cell-rich rectal mucosa to stratified squamous epithelium of the anal canal, with circumanal glands opening into pits at the distal ends of the columns of Morgagni and gradual transition to perianal skin (sebaceous + large apocrine sweat glands)."
      },
      {
        "letter": "C",
        "text": "Gastro-oesophageal junction",
        "rationale": "Transitions from stratified squamous oesophagus to simple columnar gastric cardia (no goblet cells or apocrine sweat glands)."
      },
      {
        "letter": "D",
        "text": "Gastroduodenal junction",
        "rationale": "Transitions from pyloric glands to duodenal villi with submucosal Brunner's glands."
      }
    ],
    "clinicalPearl": "Goblet-cell-rich simple columnar → abrupt stratified squamous → perianal skin with sebaceous, apocrine sweat, and circumanal glands = recto-anal junction. ---"
  },
  {
    "id": "git_histo_l3_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Tongue Papillae & Major Salivary Glands Comparison",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare filiform, fungiform, and circumvallate papillae of the tongue with respect to shape, presence of taste buds, and one (1) additional histological feature each. (3 M)\n(b) Compare the parotid, submandibular, and sublingual salivary glands with respect to secretory cell composition and duct prominence (intercalated vs. striated ducts). (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks (1 M per papilla):\nFiliform (1 M): Elongated conical shape (most numerous), keratinized stratified squamous epithelium, NO taste buds.\nFungiform (1 M): Mushroom-shaped, non-keratinized stratified squamous epithelium, scattered taste buds on upper surface.\nCircumvallate (1 M): Large circular papillae in V-shaped row anterior to sulcus terminalis, numerous taste buds, ducts of serous glands of von Ebner open into trenches.\nPart (b) — 3 Marks (1 M per gland):\nParotid (1 M): Purely serous acini (frequent fat cell spaces) (0.5 M); longest intercalated ducts and numerous striated ducts (0.5 M).\nSubmandibular (1 M): Mixed, serous predominates (serous acini + mucous tubules with serous demilunes) (0.5 M); longest striated ducts (0.5 M).\nSublingual (1 M): Mixed, mucous predominates (pale mucous acini with peripheral flattened nuclei + serous demilunes, rare pure serous) (0.5 M); short/inconspicuous intercalated and intralobular ducts (0.5 M).",
    "rubric": [
      {
        "id": "git_histo_l3_5_seq_1_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r2",
        "label": "Filiform : Elongated conical shape (most numerous), keratinized stratified squamous epithelium, NO taste buds.",
        "marks": 1,
        "keywords": [
          "filiform",
          "elongated",
          "conical",
          "shape",
          "keratinized",
          "stratified"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r3",
        "label": "Fungiform : Mushroom-shaped, non-keratinized stratified squamous epithelium, scattered taste buds on upper surface.",
        "marks": 1,
        "keywords": [
          "fungiform",
          "mushroom-shaped",
          "non-keratinized",
          "stratified",
          "squamous",
          "epithelium"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r4",
        "label": "Circumvallate : Large circular papillae in V-shaped row anterior to sulcus terminalis, numerous taste buds, ducts of serous glands of von Eb",
        "marks": 1,
        "keywords": [
          "circumvallate",
          "large",
          "circular",
          "papillae",
          "v-shaped",
          "anterior"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r6",
        "label": "Parotid : Purely serous acini (frequent fat cell spaces) ; longest intercalated ducts and numerous striated ducts",
        "marks": 1,
        "keywords": [
          "parotid",
          "purely",
          "serous",
          "acini",
          "longest",
          "intercalated"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r7",
        "label": "Submandibular : Mixed, serous predominates (serous acini + mucous tubules with serous demilunes) ; longest striated ducts",
        "marks": 1,
        "keywords": [
          "submandibular",
          "mixed",
          "serous",
          "predominates",
          "longest",
          "striated"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_1_r8",
        "label": "Sublingual : Mixed, mucous predominates (pale mucous acini with peripheral flattened nuclei + serous demilunes, rare pure serous) ; short/in",
        "marks": 1,
        "keywords": [
          "sublingual",
          "mixed",
          "mucous",
          "predominates",
          "short",
          "inconspicuous"
        ]
      }
    ]
  },
  {
    "id": "git_histo_l3_5_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Oesophagus & Regional Histology of the Stomach",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the histological layers of the oesophagus, highlighting its epithelial type, submucosal glands, and the muscularis externa composition across its three thirds. (3 M)\n(b) Compare the fundic/body region and the pyloric region of the stomach across three (3) histological criteria (gastric pit depth, gland cell population, and muscularis externa). (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks:\nMucosa & submucosa (1.5 M): Non-keratinized stratified squamous epithelium (0.5 M); submucosa contains oesophageal glands proper (scattered mucous-secreting glands) (0.5 M) and Meissner's plexus (0.5 M).\nMuscularis externa by third (1.5 M; 0.5 M each): Upper 1/3 = skeletal muscle (0.5 M); Middle 1/3 = mixed skeletal and smooth muscle (0.5 M); Lower 1/3 = smooth muscle (0.5 M).\nPart (b) — 3 Marks (1 M per paired criterion):\nGastric pits (1 M): Fundus/body = shallower gastric pits vs. Pylorus = deeper gastric pits (extending half the thickness of mucosa).\nGland cell population (1 M): Fundus/body = heterogeneous long gastric glands rich in parietal/oxyntic (pink/eosinophilic) and chief/zymogen (blue-purple/basophilic) cells (+ mucous neck, enteroendocrine, undifferentiated) vs. Pylorus = homogeneous short branched mucous pyloric glands with few parietal cells and specialized G cells (gastrin).\nMuscularis externa (1 M): Fundus/body = 3 layers (inner oblique, middle circular, outer longitudinal) vs. Pylorus = inner oblique absent, thickened inner circular layer forming pyloric sphincter.",
    "rubric": [
      {
        "id": "git_histo_l3_5_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r2",
        "label": "Mucosa & submucosa : Non-keratinized stratified squamous epithelium ; submucosa contains oesophageal glands proper (scattered mucous-secreti",
        "marks": 1.5,
        "keywords": [
          "mucosa",
          "submucosa",
          "non-keratinized",
          "stratified",
          "squamous",
          "epithelium"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r3",
        "label": "Muscularis externa by third : Upper 1/3 = skeletal muscle ; Middle 1/3 = mixed skeletal and smooth muscle ; Lower 1/3 = smooth muscle",
        "marks": 1.5,
        "keywords": [
          "muscularis",
          "externa",
          "third",
          "upper",
          "skeletal",
          "muscle"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r4",
        "label": "Part (b) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r5",
        "label": "Gastric pits : Fundus/body = shallower gastric pits vs. Pylorus = deeper gastric pits (extending half the thickness of mucosa).",
        "marks": 1,
        "keywords": [
          "gastric",
          "pits",
          "fundus",
          "body",
          "shallower",
          "pylorus"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r6",
        "label": "Gland cell population : Fundus/body = heterogeneous long gastric glands rich in parietal/oxyntic (pink/eosinophilic) and chief/zymogen (blue",
        "marks": 1,
        "keywords": [
          "gland",
          "cell",
          "population",
          "fundus",
          "body",
          "heterogeneous"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_2_r7",
        "label": "Muscularis externa : Fundus/body = 3 layers (inner oblique, middle circular, outer longitudinal) vs. Pylorus = inner oblique absent, thicken",
        "marks": 1,
        "keywords": [
          "muscularis",
          "externa",
          "fundus",
          "body",
          "layers",
          "pylorus"
        ]
      }
    ]
  },
  {
    "id": "git_histo_l3_5_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Small Intestine Surface Area & Epithelial Cell Types",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List the four (4) structural factors that combine to maximize the absorptive surface area of the small intestine. (2 M)\n(b) Describe the location, histological appearance, and primary function of four (4) epithelial cell types found in the small intestinal mucosa. (4 M)",
    "totalMarks": 9.5,
    "modelAnswer": "Part (a) — 2 Marks (0.5 M each):\nLong length (~6 m) (0.5 M).\nPlicae circulares (permanent folds of mucosa and submucosa) (0.5 M).\nVilli (finger-like mucosal projections with central lacteal and capillaries) (0.5 M).\nMicrovilli (apical brush border on enterocytes) (0.5 M).\nPart (b) — 4 Marks (1 M per cell type — location/appearance + function; accept any four):\nEnterocytes (1 M): Most numerous tall columnar cells with apical microvilli (brush border); primary absorptive cells.\nGoblet cells (1 M): Scattered pale mucin-filled cells (increase distally); secrete mucin/mucus for lubrication and epithelial protection.\nPaneth cells (1 M): Base of crypts of Lieberkühn with prominent eosinophilic apical granules; secrete lysozyme / mucosal defence and phagocytosis.\nEnteroendocrine / neuroendocrine cells (1 M): Scattered in crypts/villi; secrete hormones (secretin, CCK, GIP) regulating GI motility and secretion.\nStem cells (1 M): Base of crypts; divide continuously to replenish all epithelial cell types.\nIntraepithelial lymphocytes (1 M): Mostly T cells within epithelium; immune defence.",
    "rubric": [
      {
        "id": "git_histo_l3_5_seq_3_r1",
        "label": "Part (a) — 2 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r2",
        "label": "Long length (~6 m)",
        "marks": 0.5,
        "keywords": [
          "long",
          "length"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r3",
        "label": "Plicae circulares (permanent folds of mucosa and submucosa)",
        "marks": 0.5,
        "keywords": [
          "plicae",
          "circulares"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r4",
        "label": "Villi (finger-like mucosal projections with central lacteal and capillaries)",
        "marks": 0.5,
        "keywords": [
          "villi"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r5",
        "label": "Microvilli (apical brush border on enterocytes)",
        "marks": 0.5,
        "keywords": [
          "microvilli"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r6",
        "label": "Part (b) — 4 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r7",
        "label": "Enterocytes : Most numerous tall columnar cells with apical microvilli (brush border); primary absorptive cells.",
        "marks": 1,
        "keywords": [
          "enterocytes",
          "most",
          "numerous",
          "tall",
          "columnar",
          "cells"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r8",
        "label": "Goblet cells : Scattered pale mucin-filled cells (increase distally); secrete mucin/mucus for lubrication and epithelial protection.",
        "marks": 1,
        "keywords": [
          "goblet",
          "cells",
          "scattered",
          "pale",
          "mucin-filled",
          "secrete"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r9",
        "label": "Paneth cells : Base of crypts of Lieberkühn with prominent eosinophilic apical granules; secrete lysozyme / mucosal defence and phagocytosis",
        "marks": 1,
        "keywords": [
          "paneth",
          "cells",
          "base",
          "crypts",
          "lieberk",
          "prominent"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r10",
        "label": "Enteroendocrine / neuroendocrine cells : Scattered in crypts/villi; secrete hormones (secretin, CCK, GIP) regulating GI motility and secreti",
        "marks": 1,
        "keywords": [
          "enteroendocrine",
          "neuroendocrine",
          "cells",
          "scattered",
          "crypts",
          "villi"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r11",
        "label": "Stem cells : Base of crypts; divide continuously to replenish all epithelial cell types.",
        "marks": 1,
        "keywords": [
          "stem",
          "cells",
          "base",
          "crypts",
          "divide",
          "continuously"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_3_r12",
        "label": "Intraepithelial lymphocytes : Mostly T cells within epithelium; immune defence.",
        "marks": 1,
        "keywords": [
          "intraepithelial",
          "lymphocytes",
          "mostly",
          "cells",
          "within",
          "epithelium"
        ]
      }
    ]
  },
  {
    "id": "git_histo_l3_5_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Comparative Histology of Duodenum, Jejunum & Ileum",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast the duodenum, jejunum, and ileum under the light microscope by specifying the villus shape/height and the single most reliable hallmark distinguishing feature of each segment. (4.5 M)\n(b) Describe the histological changes seen at the ileocaecal junction. (1.5 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — 4.5 Marks (1.5 M per segment: 0.5 M villi + 1 M hallmark feature):\nDuodenum (1.5 M): Broad leaf-like (longest) villi (0.5 M); hallmark = Brunner's glands in the submucosa (coiled branched tubular mucous glands whose ducts pierce muscularis mucosae into crypts) (1 M).\nJejunum (1.5 M): Long, thin finger-like villi (0.5 M); hallmark = well-developed plicae circulares with NO submucosal glands and no prominent Peyer's patches (1 M).\nIleum (1.5 M): Shorter, slim, sparse villi (0.5 M); hallmark = large aggregated lymphoid follicles (Peyer's patches) extending through lamina propria and submucosa (1 M).\nPart (b) — 1.5 Marks:\nAbrupt mucosal transition from villiform small intestinal mucosa (villi + crypts) to glandular large intestinal mucosa (crypts ONLY, no villi) (1 M).\nIleocaecal valve contains a thickened extension of muscularis propria (plus mucosal lymphoid tissue) (0.5 M).",
    "rubric": [
      {
        "id": "git_histo_l3_5_seq_4_r1",
        "label": "Part (a) — 4.5 Marks :",
        "marks": 1.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r2",
        "label": "Duodenum : Broad leaf-like (longest) villi ; hallmark = Brunner's glands in the submucosa (coiled branched tubular mucous glands whose ducts",
        "marks": 1.5,
        "keywords": [
          "duodenum",
          "broad",
          "leaf-like",
          "villi",
          "hallmark",
          "brunner"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r3",
        "label": "Jejunum : Long, thin finger-like villi ; hallmark = well-developed plicae circulares with NO submucosal glands and no prominent Peyer's patc",
        "marks": 1.5,
        "keywords": [
          "jejunum",
          "long",
          "thin",
          "finger-like",
          "villi",
          "hallmark"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r4",
        "label": "Ileum : Shorter, slim, sparse villi ; hallmark = large aggregated lymphoid follicles (Peyer's patches) extending through lamina propria and ",
        "marks": 1.5,
        "keywords": [
          "ileum",
          "shorter",
          "slim",
          "sparse",
          "villi",
          "hallmark"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r5",
        "label": "Part (b) — 1.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r6",
        "label": "Abrupt mucosal transition from villiform small intestinal mucosa (villi + crypts) to glandular large intestinal mucosa (crypts ONLY, no vill",
        "marks": 1,
        "keywords": [
          "abrupt",
          "mucosal",
          "transition",
          "villiform",
          "small",
          "intestinal"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_4_r7",
        "label": "Ileocaecal valve contains a thickened extension of muscularis propria (plus mucosal lymphoid tissue)",
        "marks": 0.5,
        "keywords": [
          "ileocaecal",
          "valve",
          "contains",
          "thickened",
          "extension",
          "muscularis"
        ]
      }
    ]
  },
  {
    "id": "git_histo_l3_5_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-3-5-histology-oral-cavity-salivary-glands-oe",
    "lectureTitle": "LEC 3 & 5: Histology — Oral Cavity, Salivary Glands, Oesophagus, Stomach & Intestines",
    "title": "Histology of Colon, Vermiform Appendix & Recto-Anal Junction",
    "sourceTag": "UiTM GIT · HISTO LEC 3 & 5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List four (4) distinctive histological features that identify a cross-section of the vermiform appendix and differentiate it from the colon. (4 M)\n(b) Describe the epithelial and glandular transitions observed at the recto-anal junction. (2 M)",
    "totalMarks": 9,
    "modelAnswer": "Part (a) — 4 Marks (1 M per distinctive feature; accept any four):\nNarrow hollow tube with a stellate lumen (1 M).\nAbundant confluent lymphoid follicles (Peyer's patches) diffusely infiltrating lamina propria and upper submucosa (1 M).\nShallow, rare crypts of Lieberkühn with fewer goblet cells than the colon (1 M).\nMuscularis mucosae is almost absent (unlike the prominent MM of the colon) (1 M).\nNO taeniae coli in the outer longitudinal muscle layer (thin inner circular layer; serosa contains fat cells) (1 M).\nPart (b) — 2 Marks:\nEpithelial transition (1 M): Rectal mucosa (simple columnar with abundant goblet cells) undergoes an abrupt transition to stratified squamous epithelium in the anal canal (0.5 M), which gradually transitions to perianal skin (0.5 M).\nGlandular features (1 M): Branched tubular circumanal glands open into small pits at the distal ends of the columns of Morgagni (0.5 M); perianal skin contains sebaceous glands and large apocrine sweat glands (0.5 M).",
    "rubric": [
      {
        "id": "git_histo_l3_5_seq_5_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r2",
        "label": "Narrow hollow tube with a stellate lumen",
        "marks": 1,
        "keywords": [
          "narrow",
          "hollow",
          "tube",
          "stellate",
          "lumen"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r3",
        "label": "Abundant confluent lymphoid follicles (Peyer's patches) diffusely infiltrating lamina propria and upper submucosa",
        "marks": 1,
        "keywords": [
          "abundant",
          "confluent",
          "lymphoid",
          "follicles",
          "diffusely",
          "infiltrating"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r4",
        "label": "Shallow, rare crypts of Lieberkühn with fewer goblet cells than the colon",
        "marks": 1,
        "keywords": [
          "shallow",
          "rare",
          "crypts",
          "lieberk",
          "fewer",
          "goblet"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r5",
        "label": "Muscularis mucosae is almost absent (unlike the prominent MM of the colon)",
        "marks": 1,
        "keywords": [
          "muscularis",
          "mucosae",
          "almost",
          "absent"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r6",
        "label": "NO taeniae coli in the outer longitudinal muscle layer (thin inner circular layer; serosa contains fat cells)",
        "marks": 1,
        "keywords": [
          "taeniae",
          "coli",
          "outer",
          "longitudinal",
          "muscle",
          "layer"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r7",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r8",
        "label": "Epithelial transition : Rectal mucosa (simple columnar with abundant goblet cells) undergoes an abrupt transition to stratified squamous epi",
        "marks": 1,
        "keywords": [
          "epithelial",
          "transition",
          "rectal",
          "mucosa",
          "undergoes",
          "abrupt"
        ]
      },
      {
        "id": "git_histo_l3_5_seq_5_r9",
        "label": "Glandular features : Branched tubular circumanal glands open into small pits at the distal ends of the columns of Morgagni ; perianal skin c",
        "marks": 1,
        "keywords": [
          "glandular",
          "features",
          "branched",
          "tubular",
          "circumanal",
          "glands"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l4_6_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Jejunum, Ileum & Meckel's Diverticulum",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the gross anatomy of the jejunum, ileum, and Meckel's diverticulum:",
    "statements": [
      {
        "id": "git_ana_l4_6_mtf_1_a",
        "label": "A",
        "text": "The root of the mesentery of the small intestine extends obliquely from the left side of L2 vertebra to the right sacroiliac joint.",
        "isTrue": true,
        "rationale": "The fan-shaped mesentery attaches to the posterior abdominal wall from left L2 to the right sacroiliac joint, transmitting superior mesenteric vessels, lymphatics, and nerves."
      },
      {
        "id": "git_ana_l4_6_mtf_1_b",
        "label": "B",
        "text": "Compared with the jejunum, the ileum has longer vasa recta and fewer arterial arcades.",
        "isTrue": false,
        "trapWord": "longer vasa recta",
        "rationale": "/ \"fewer arterial arcades\". The ileum has SHORT vasa recta and MANY arterial arcades (3–4 arcades); long vasa recta and 1–2 large arcades characterize the JEJUNUM."
      },
      {
        "id": "git_ana_l4_6_mtf_1_c",
        "label": "C",
        "text": "Peyer's patches are encapsulated lymphoid nodules located abundantly along the antimesenteric border of the ileum.",
        "isTrue": true,
        "rationale": "Abundant Peyer's patches on the antimesenteric border are a hallmark distinguishing feature of the ileum."
      },
      {
        "id": "git_ana_l4_6_mtf_1_d",
        "label": "D",
        "text": "Meckel's diverticulum is a persistent remnant of the vitello-intestinal duct located on the mesenteric border of the ileum.",
        "isTrue": false,
        "trapWord": "mesenteric border",
        "rationale": "Meckel's diverticulum lies on the ANTIMESENTERIC border of the ileum (Rule of 2s: 2% of population, 2 ft from ileocaecal junction, 2 inches long)."
      },
      {
        "id": "git_ana_l4_6_mtf_1_e",
        "label": "E",
        "text": "The jejunum constitutes the upper two-fifths (40%) of the jejuno-ileal length and has larger, more closely packed plicae circulares than the ileum.",
        "isTrue": true,
        "rationale": "Jejunum (upper 2/5, 40%) is redder, wider, and thicker-walled due to tall, closely packed plicae circulares (valves of Kerckring)."
      }
    ]
  },
  {
    "id": "git_ana_l4_6_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Caecum, Vermiform Appendix & Colon",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the caecum, appendix, and segments of the colon:",
    "statements": [
      {
        "id": "git_ana_l4_6_mtf_2_a",
        "label": "A",
        "text": "The three taeniae coli of the large intestine converge at the base of the vermiform appendix.",
        "isTrue": true,
        "rationale": "The anterior, posteromedial, and posterolateral taeniae coli converge on the base of the appendix (a key surgical landmark)."
      },
      {
        "id": "git_ana_l4_6_mtf_2_b",
        "label": "B",
        "text": "The most common anatomical position of the tip of the vermiform appendix is pelvic.",
        "isTrue": false,
        "trapWord": "pelvic",
        "rationale": "The most common position of the appendiceal tip is RETROCAECAL (64%, 11 o'clock), followed by pelvic (32%, 5 o'clock)."
      },
      {
        "id": "git_ana_l4_6_mtf_2_c",
        "label": "C",
        "text": "McBurney's point is located at the junction of the lateral one-third and medial two-thirds of the line joining the right anterior superior iliac spine (ASIS) and the umbilicus.",
        "isTrue": true,
        "rationale": "McBurney's point overlies the base of the appendix and is the classic site of maximum localized tenderness in acute appendicitis."
      },
      {
        "id": "git_ana_l4_6_mtf_2_d",
        "label": "D",
        "text": "The distal one-third of the transverse colon is supplied by the left colic artery, a branch of the inferior mesenteric artery.",
        "isTrue": true,
        "rationale": "The proximal 2/3 of the transverse colon is supplied by the middle colic artery (SMA), whereas the distal 1/3 is supplied by the left colic artery (IMA)."
      },
      {
        "id": "git_ana_l4_6_mtf_2_e",
        "label": "E",
        "text": "The phrenicocolic ligament suspends the left colic (splenic) flexure from the diaphragm at the level of the 10th and 11th ribs.",
        "isTrue": true,
        "rationale": "The phrenicocolic ligament attaches the splenic flexure to the diaphragm at the level of the 10th and 11th ribs."
      }
    ]
  },
  {
    "id": "git_ana_l4_6_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Gross Features & Relations of the Rectum",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the gross anatomy and peritoneal relations of the rectum:",
    "statements": [
      {
        "id": "git_ana_l4_6_mtf_3_a",
        "label": "A",
        "text": "The rectum begins in front of the third sacral vertebra (S3) as a continuation of the sigmoid colon.",
        "isTrue": true,
        "rationale": "The 12 cm rectum starts at the rectosigmoid junction in front of S3 and ends at the anorectal junction."
      },
      {
        "id": "git_ana_l4_6_mtf_3_b",
        "label": "B",
        "text": "The rectum possesses prominent taeniae coli, haustrations, and appendices epiploicae along its entire length.",
        "isTrue": false,
        "trapWord": "possesses prominent",
        "rationale": "The rectum has NO taeniae coli (they broaden into a complete outer longitudinal muscle layer), NO appendices epiploicae, NO sacculations/haustra, and NO mesocolon."
      },
      {
        "id": "git_ana_l4_6_mtf_3_c",
        "label": "C",
        "text": "The lower one-third of the rectum has no peritoneal covering.",
        "isTrue": true,
        "rationale": "Peritoneum covers the upper 1/3 anteriorly and laterally, the middle 1/3 anteriorly only, and is absent on the lower 1/3."
      },
      {
        "id": "git_ana_l4_6_mtf_3_d",
        "label": "D",
        "text": "The three lateral curves of the rectum correspond internally to permanent semicircular transverse folds known as the valves of Houston.",
        "isTrue": true,
        "rationale": "The S-shaped rectum exhibits three lateral curvatures (superior and inferior to the left, middle to the right) corresponding to the three valves of Houston."
      },
      {
        "id": "git_ana_l4_6_mtf_3_e",
        "label": "E",
        "text": "The mucosa of the rectum is highly sensitive to sharp pain because of somatic innervation from the pudendal nerve.",
        "isTrue": false,
        "trapWord": "highly sensitive to sharp pain",
        "rationale": "/ \"pudendal nerve\". The rectum is supplied by autonomic nerves from the inferior hypogastric plexus and is sensitive ONLY to stretch (insensitive to pain, as it lies above the pectinate line)."
      }
    ]
  },
  {
    "id": "git_ana_l4_6_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Anal Canal & Pectinate (Dentate) Line",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the internal anatomy and neurovascular supply of the anal canal:",
    "statements": [
      {
        "id": "git_ana_l4_6_mtf_4_a",
        "label": "A",
        "text": "The pectinate (dentate) line is formed by a series of anal valves uniting the inferior ends of the anal columns of Morgagni.",
        "isTrue": true,
        "rationale": "Anal columns (Morgagni's) are vertical folds linked inferiorly by transverse anal valves forming the pectinate (dentate) line, with mucus-secreting anal sinuses above the valves."
      },
      {
        "id": "git_ana_l4_6_mtf_4_b",
        "label": "B",
        "text": "The superior half of the anal canal above the pectinate line is derived from endoderm and lined by simple columnar epithelium.",
        "isTrue": true,
        "rationale": "Above the pectinate line is endoderm-derived simple columnar epithelium (visceral, insensitive to pain), whereas below is ectoderm-derived stratified squamous epithelium (somatic, pain-sensitive)."
      },
      {
        "id": "git_ana_l4_6_mtf_4_c",
        "label": "C",
        "text": "Lymphatics from the inferior half of the anal canal below the pectinate line drain into the medial group of superficial inguinal lymph nodes.",
        "isTrue": true,
        "rationale": "Below the pectinate line drains to the medial group of superficial inguinal lymph nodes (while above drains to pararectal/inferior mesenteric and internal iliac nodes)."
      },
      {
        "id": "git_ana_l4_6_mtf_4_d",
        "label": "D",
        "text": "Venous blood from above the pectinate line drains via the superior rectal vein into the systemic inferior vena cava directly.",
        "isTrue": false,
        "trapWord": "systemic inferior vena cava directly",
        "rationale": "Above the pectinate line drains via the superior rectal vein → inferior mesenteric vein → PORTAL venous system (forming a porto-systemic anastomosis with the systemic middle/inferior rectal veins)."
      },
      {
        "id": "git_ana_l4_6_mtf_4_e",
        "label": "E",
        "text": "The inferior half of the anal canal below the pectinate line is supplied by the inferior rectal nerve and is highly sensitive to pain.",
        "isTrue": true,
        "rationale": "Somatic sensory innervation by the inferior rectal nerve makes lesions below the pectinate line (external piles, anal fissures) exquisitely painful."
      }
    ]
  },
  {
    "id": "git_ana_l4_6_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Anal Sphincters, Anorectal Ring & Clinical Anatomy",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the anal sphincters and applied anatomy of the anorectal region:",
    "statements": [
      {
        "id": "git_ana_l4_6_mtf_5_a",
        "label": "A",
        "text": "The internal anal sphincter is an involuntary ring formed by thickened circular smooth muscle at the upper part of the anal canal.",
        "isTrue": true,
        "rationale": "The internal anal sphincter is involuntary thickened circular smooth muscle."
      },
      {
        "id": "git_ana_l4_6_mtf_5_b",
        "label": "B",
        "text": "The external anal sphincter is composed of voluntary striated muscle supplied by the inferior rectal nerve.",
        "isTrue": true,
        "rationale": "The external anal sphincter has subcutaneous, superficial, and deep parts of voluntary striated muscle supplied by the inferior rectal nerve."
      },
      {
        "id": "git_ana_l4_6_mtf_5_c",
        "label": "C",
        "text": "The anorectal ring felt on digital rectal examination is formed by the internal anal sphincter, the deep part of the external anal sphincter, and the puborectalis muscle.",
        "isTrue": true,
        "rationale": "The puborectalis U-sling combines with the internal sphincter and deep external sphincter to form the palpable anorectal ring maintaining continence."
      },
      {
        "id": "git_ana_l4_6_mtf_5_d",
        "label": "D",
        "text": "Internal haemorrhoids arise from the internal rectal venous plexus above the pectinate line and are classically painless.",
        "isTrue": true,
        "rationale": "Internal piles lie above the pectinate line (autonomic visceral innervation → painless), whereas thrombosed external piles below the pectinate line are painful."
      },
      {
        "id": "git_ana_l4_6_mtf_5_e",
        "label": "E",
        "text": "On per-rectal examination in a male patient, the prostate gland and seminal vesicles can be palpated through the posterior wall of the rectum.",
        "isTrue": false,
        "trapWord": "posterior wall",
        "rationale": "The prostate gland and seminal vesicles in males (and cervix/vagina in females) are palpated through the ANTERIOR wall of the rectum."
      }
    ]
  },
  {
    "id": "git_ana_l4_6_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which anatomical structure is the resident MOST likely i — Ileum",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an emergency exploratory laparotomy for blunt abdominal trauma, a surgical resident must determine whether an isolated loop of small bowel belongs to the jejunum or the ileum. Inspection reveals a pale, narrow-caliber segment with abundant mesenteric fat, 3 to 4 rows of short arterial arcades, short vasa recta, and prominent lymphoid nodules along its antimesenteric border.",
    "question": "Which anatomical structure is the resident MOST likely inspecting?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Jejunum",
        "rationale": "Redder, thicker-walled, wider lumen, less mesenteric fat, 1–2 large arterial arcades with long vasa recta, and few lymphoid nodules."
      },
      {
        "letter": "B",
        "text": "Third part of duodenum",
        "rationale": "Retroperitoneal without a mobile mesentery or Peyer's patches."
      },
      {
        "letter": "C",
        "text": "Ileum",
        "rationale": "Characterized by paler pink colour, narrower lumen, thinner wall, more mesenteric fat, 3–4 arterial arcades with short vasa recta, and abundant Peyer's patches on the antimesenteric border."
      },
      {
        "letter": "D",
        "text": "Transverse colon",
        "rationale": "Identified by taeniae coli, haustra, and appendices epiploicae, not Peyer's patches or vasa recta arcades."
      }
    ],
    "clinicalPearl": "Ileum = pale, narrow, fatty mesentery, 3–4 short arcades, short vasa recta, and abundant antimesenteric Peyer's patches."
  },
  {
    "id": "git_ana_l4_6_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Select the SINGLE best answer. — Vitello-intestinal duct",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 4-year-old boy presents with painless bright-red rectal bleeding and iron-deficiency anaemia. Technetium-99m scan demonstrates ectopic gastric mucosa within an outpouching located on the antimesenteric border of the ileum, approximately 2 feet proximal to the ileocaecal junction. This congenital anomaly represents a persistent remnant of which embryological structure?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Phrenicocolic ligament",
        "rationale": "Peritoneal fold suspending the splenic flexure of the colon from the diaphragm."
      },
      {
        "letter": "B",
        "text": "Sigmoid mesocolon",
        "rationale": "Inverted V-shaped mesentery suspending the sigmoid colon."
      },
      {
        "letter": "C",
        "text": "Allantois",
        "rationale": "Related to the urachus at the urinary bladder apex, not an ileal diverticulum."
      },
      {
        "letter": "D",
        "text": "Vitello-intestinal duct",
        "rationale": "Meckel's (ileal) diverticulum is a persistent remnant of the vitello-intestinal duct on the antimesenteric border of the ileum (Rule of 2s: 2% population, 2 ft from ileocaecal junction, 2 inches long; may contain ectopic gastric/pancreatic/liver tissue)."
      }
    ],
    "clinicalPearl": "Meckel's diverticulum = persistent vitello-intestinal duct on the antimesenteric border of the ileum (2%, 2 ft from ileocaecal junction, 2 inches long, may contain ectopic gastric mucosa)."
  },
  {
    "id": "git_ana_l4_6_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which anatomical structure lies directly deep to this po — Base of the vermiform appendix",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old university student presents with a 12-hour history of vague periumbilical pain that has now shifted and become severe and sharply localized to the right iliac fossa. Maximum tenderness is elicited with one finger at a point located at the lateral one-third of the distance between the right ASIS and the umbilicus.",
    "question": "Which anatomical structure lies directly deep to this point?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Base of the vermiform appendix",
        "rationale": "McBurney's point (lateral 1/3 of the line from ASIS to umbilicus) marks the surface projection of the base of the appendix and the site of maximum tenderness in acute appendicitis."
      },
      {
        "letter": "B",
        "text": "Root of the sigmoid mesocolon",
        "rationale": "Lies in the left lower quadrant/pelvis."
      },
      {
        "letter": "C",
        "text": "Duodeno-jejunal flexure",
        "rationale": "Located in the upper abdomen near L2, suspended by the ligament of Treitz."
      },
      {
        "letter": "D",
        "text": "Right colic (hepatic) flexure",
        "rationale": "Lies in the right upper quadrant beneath the liver."
      }
    ],
    "clinicalPearl": "McBurney's point (lateral 1/3 from ASIS to umbilicus) locates the base of the appendix — regardless of where the variable appendiceal tip points (most commonly retrocaecal, 64%)."
  },
  {
    "id": "git_ana_l4_6_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Select the SINGLE best answer. — Posterior caecal artery",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During an appendicectomy, the surgeon locates the base of the appendix by tracing the three taeniae coli on the caecum to their point of convergence, then ligates the single end-artery running in the free margin of the mesoappendix. From which vessel does the appendicular artery directly arise?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Middle colic artery",
        "rationale": "Supplies the proximal 2/3 of the transverse colon."
      },
      {
        "letter": "B",
        "text": "Posterior caecal artery",
        "rationale": "The appendicular artery arises from the posterior caecal artery (which in turn branches from the ileocolic artery of the SMA) and runs in the mesoappendix."
      },
      {
        "letter": "C",
        "text": "Right colic artery",
        "rationale": "Supplies the ascending colon."
      },
      {
        "letter": "D",
        "text": "Left colic artery",
        "rationale": "Branch of the IMA supplying the distal 1/3 of the transverse colon and descending colon."
      }
    ],
    "clinicalPearl": "Arterial chain to the appendix: SMA → ileocolic artery → posterior caecal artery → appendicular artery (in the mesoappendix)."
  },
  {
    "id": "git_ana_l4_6_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which artery and principal lymph node group are MOST acc — Left colic artery and inferior mesenteric",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 65-year-old man presents with a large adenocarcinoma located in the distal one-third of the transverse colon near the splenic flexure. To perform an oncologically sound resection, the surgeon must identify the primary arterial supply and principal regional lymph node group draining this segment.",
    "question": "Which artery and principal lymph node group are MOST accurately involved?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Right colic artery and superior mesenteric nodes",
        "rationale": "Supply and drain the ascending colon."
      },
      {
        "letter": "B",
        "text": "Superior rectal artery and internal iliac nodes",
        "rationale": "Superior rectal artery supplies the rectum; internal iliac nodes drain the lower half of the rectum."
      },
      {
        "letter": "C",
        "text": "Left colic artery and inferior mesenteric nodes",
        "rationale": "The distal 1/3 of the transverse colon is hindgut-derived, supplied by the left colic artery (IMA) and draining via colic nodes to the inferior mesenteric nodes."
      },
      {
        "letter": "D",
        "text": "Middle colic artery and superior mesenteric nodes",
        "rationale": "Supply and drain the PROXIMAL 2/3 of the transverse colon."
      }
    ],
    "clinicalPearl": "The transverse colon splits its neurovascular supply: proximal 2/3 = middle colic (SMA/SM nodes); distal 1/3 = left colic (IMA/IM nodes)."
  },
  {
    "id": "git_ana_l4_6_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which segment of the large intestine is MOST commonly af — Sigmoid colon",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 71-year-old man with chronic constipation presents with left lower quadrant pain and fever. CT scan reveals multiple outpouchings of colonic mucosa herniating through vascular perforations in the muscular wall of the most mobile pelvic segment of the colon, suspended by an inverted V-shaped mesocolon.",
    "question": "Which segment of the large intestine is MOST commonly affected by diverticulosis?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Rectum",
        "rationale": "Has a complete outer longitudinal smooth muscle layer (no taeniae coli or haustra) and is spared from typical colonic diverticulosis."
      },
      {
        "letter": "B",
        "text": "Caecum",
        "rationale": "Intraperitoneal blind sac in the right iliac fossa without a mesentery; less commonly affected than sigmoid."
      },
      {
        "letter": "C",
        "text": "Ascending colon",
        "rationale": "Retroperitoneal segment in the right lower quadrant."
      },
      {
        "letter": "D",
        "text": "Sigmoid colon",
        "rationale": "Suspended by the inverted V-shaped sigmoid mesocolon from the pelvic brim to S3, the sigmoid colon is the most common site of diverticulosis (herniation of mucosa through vascular perforations)."
      }
    ],
    "clinicalPearl": "Diverticulosis (mucosal herniation through vascular entry points) is most common in the sigmoid colon, which hangs into the pelvis on an inverted V-shaped mesocolon."
  },
  {
    "id": "git_ana_l4_6_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which structure is the surgeon dividing — Phrenicocolic ligament",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old woman undergoes surgical mobilization of the descending colon for a left-sided colon tumour. As the surgeon dissects upward toward the left colic (splenic) flexure, a firm peritoneal fold attaching the flexure to the diaphragm at the level of the 10th and 11th ribs must be carefully divided without injuring the adjacent spleen.",
    "question": "Which structure is the surgeon dividing?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Phrenicocolic ligament",
        "rationale": "Peritoneal fold at the level of the 10th and 11th ribs suspending the left colic (splenic) flexure from the diaphragm."
      },
      {
        "letter": "B",
        "text": "Suspensory ligament of Treitz",
        "rationale": "Attaches the duodeno-jejunal flexure to the right crus of the diaphragm."
      },
      {
        "letter": "C",
        "text": "Mesoappendix",
        "rationale": "Short mesentery suspending the vermiform appendix from the terminal ileum."
      },
      {
        "letter": "D",
        "text": "Transverse mesocolon",
        "rationale": "Suspends the transverse colon across the posterior abdominal wall."
      }
    ],
    "clinicalPearl": "The phrenicocolic ligament anchors the splenic flexure to the diaphragm at the 10th–11th ribs."
  },
  {
    "id": "git_ana_l4_6_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which anatomical space is MOST likely filled with fluid — Rectouterine pouch (pouch of Douglas)",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old woman presents with acute pelvic pain and suspected ruptured ectopic pregnancy with free intraperitoneal blood pooling in the most dependent peritoneal recess of the female pelvis, directly anterior to the upper two-thirds of the rectum.",
    "question": "Which anatomical space is MOST likely filled with fluid?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Rectovesical pouch",
        "rationale": "The analogous peritoneal reflection between the rectum and urinary bladder in MALES."
      },
      {
        "letter": "B",
        "text": "Rectouterine pouch (pouch of Douglas)",
        "rationale": "Formed by peritoneum reflecting off the anterior aspect of the upper 2/3 of the rectum onto the posterior uterus/upper vagina in females."
      },
      {
        "letter": "C",
        "text": "Lesser sac",
        "rationale": "Peritoneal space posterior to the stomach, far superior to the pelvis."
      },
      {
        "letter": "D",
        "text": "Ischioanal fossa",
        "rationale": "Fat-filled space located LATERAL to the anal canal below the pelvic floor, outside the peritoneal cavity."
      }
    ],
    "clinicalPearl": "Peritoneum covers the upper 2/3 of the rectum and reflects anteriorly to form the rectouterine pouch (pouch of Douglas) in females and rectovesical pouch in males. ## Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_ana_l4_6_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which structure is MOST directly palpated through the an — Prostate gland",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 66-year-old man undergoes a per-rectal (digital rectal) examination for urinary hesitancy. As the clinician palpates anteriorly through the lower one-third of the rectal wall, a firm, enlarged bilobed gland is felt directly in front of the rectum.",
    "question": "Which structure is MOST directly palpated through the anterior wall of the lower one-third of the rectum in a male?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Ischioanal fat pad",
        "rationale": "Located in the ischioanal fossa lateral to the anal canal."
      },
      {
        "letter": "B",
        "text": "Sacral plexus",
        "rationale": "Posterior relation of the rectum alongside the sacrum, coccyx, piriformis, and sympathetic trunks."
      },
      {
        "letter": "C",
        "text": "Prostate gland",
        "rationale": "Anterior to the non-peritoneal lower 1/3 of the rectum in males lie the posterior surface of the bladder, termination of the vas deferens, seminal vesicles, and prostate gland (easily palpated on PR exam)."
      },
      {
        "letter": "D",
        "text": "Coccyx",
        "rationale": "Posterior bony relation of the rectum."
      }
    ],
    "clinicalPearl": "On per-rectal exam, palpate anteriorly to assess the prostate and seminal vesicles in males, or the cervix and posterior vagina in females."
  },
  {
    "id": "git_ana_l4_6_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which venous pathway directly connects the internal rect — Superior rectal vein to inferior mesenteri",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man with chronic cirrhosis and portal hypertension presents with painless bright-red rectal bleeding after defecation. Proctoscopy reveals enlarged internal haemorrhoids protruding above the pectinate line.",
    "question": "Which venous pathway directly connects the internal rectal venous plexus above the pectinate line to the portal circulation?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Inferior rectal vein to internal pudendal vein",
        "rationale": "Drains below the pectinate line into the systemic IVC circulation."
      },
      {
        "letter": "B",
        "text": "Middle rectal vein to internal iliac vein",
        "rationale": "Drains into the systemic IVC circulation."
      },
      {
        "letter": "C",
        "text": "Ileocolic vein to superior mesenteric vein",
        "rationale": "Drains the caecum and appendix, not the anal canal."
      },
      {
        "letter": "D",
        "text": "Superior rectal vein to inferior mesenteric vein",
        "rationale": "Tributaries of the internal rectal venous plexus pass upward into the superior rectal vein → inferior mesenteric vein → portal circulation, forming a key porto-systemic anastomosis with the systemic middle and inferior rectal veins in the anal canal wall."
      }
    ],
    "clinicalPearl": "The wall of the anal canal is a major porto-systemic anastomosis: superior rectal vein (portal via IMV) ↔ middle and inferior rectal veins (systemic via internal iliac/pudendal)."
  },
  {
    "id": "git_ana_l4_6_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which nerve mediates this intense somatic pain — Inferior rectal nerve",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old man with chronic constipation presents with tearing, excruciating anal pain during and after passing hard stools, accompanied by streaks of bright-red blood on toilet paper. Inspection reveals a slit-like mucosal tear located below the anal valves (pectinate line).",
    "question": "Which nerve mediates this intense somatic pain?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inferior rectal nerve",
        "rationale": "Provides somatic sensory (pain, temperature, touch, pressure) and voluntary motor (external anal sphincter) innervation below the pectinate line, making anal fissures and thrombosed external piles extremely painful."
      },
      {
        "letter": "B",
        "text": "Vagus nerve",
        "rationale": "Parasympathetic supply to foregut and midgut (ends at distal 1/3 of transverse colon)."
      },
      {
        "letter": "C",
        "text": "Genitofemoral nerve",
        "rationale": "Posterior relation of the caecum, not the anal canal."
      },
      {
        "letter": "D",
        "text": "Inferior hypogastric plexus",
        "rationale": "Autonomic innervation above the pectinate line (sensitive only to stretch, insensitive to pain)."
      }
    ],
    "clinicalPearl": "Anal fissures (slit-like tears below the anal valves) and external piles lie below the pectinate line → somatic inferior rectal nerve → exquisitely painful."
  },
  {
    "id": "git_ana_l4_6_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which lymph node group is the MOST likely primary draina — Medial group of superficial inguinal lymph",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old woman presents with an ulcerated squamous cell carcinoma arising from the anoderm in the inferior half of the anal canal, below the pectinate line. During physical examination, the physician checks for regional lymphatic metastasis.",
    "question": "Which lymph node group is the MOST likely primary drainage site for this tumour?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pararectal lymph nodes",
        "rationale": "Drain the upper rectum and superior half of the anal canal above the pectinate line."
      },
      {
        "letter": "B",
        "text": "Medial group of superficial inguinal lymph nodes",
        "rationale": "Lymphatics from the inferior half of the anal canal (below the pectinate line) drain directly to the medial group of superficial inguinal nodes."
      },
      {
        "letter": "C",
        "text": "Inferior mesenteric lymph nodes",
        "rationale": "Receive lymph from the upper half of the rectum (via pararectal nodes) and hindgut colon."
      },
      {
        "letter": "D",
        "text": "Superior mesenteric lymph nodes",
        "rationale": "Drain the midgut (small intestine through proximal 2/3 of transverse colon)."
      }
    ],
    "clinicalPearl": "Always check the superficial inguinal lymph nodes (medial group) in carcinomas arising below the pectinate line."
  },
  {
    "id": "git_ana_l4_6_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which muscle forms this U-loop sling — Puborectalis muscle",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old woman who had multiple difficult vaginal deliveries presents with full-thickness rectal prolapse and faecal incontinence. Her colorectal surgeon explains that weakness of the pelvic floor muscle forming a U-shaped sling around the anorectal junction has flattened the anorectal angle.",
    "question": "Which muscle forms this U-loop sling?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Piriformis muscle",
        "rationale": "Posterior wall relation of the rectum; does not form the anorectal sling."
      },
      {
        "letter": "B",
        "text": "Quadratus lumborum muscle",
        "rationale": "Posterior abdominal wall relation of the ascending and descending colon."
      },
      {
        "letter": "C",
        "text": "Puborectalis muscle",
        "rationale": "Part of the levator ani muscle that forms a U-loop sling pulling the anorectal junction forward (creating the anorectal flexure/angle) and contributing to the palpable anorectal ring; damage to levator ani during childbirth predisposes to rectal prolapse."
      },
      {
        "letter": "D",
        "text": "Iliacus muscle",
        "rationale": "Posterior relation of the caecum and ascending/descending colon in the iliac fossa."
      }
    ],
    "clinicalPearl": "Puborectalis (part of levator ani) creates the anorectal angle and combines with the internal sphincter and deep external sphincter to form the vital anorectal ring."
  },
  {
    "id": "git_ana_l4_6_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which arterial vessel primarily supplies this inferior h — Inferior rectal artery (branch of internal",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old man presents with an acute painful, tender, bluish lump at the anal margin that appeared suddenly after heavy straining. Examination confirms a thrombosed external haemorrhoid located below the pectinate line.",
    "question": "Which arterial vessel primarily supplies this inferior half of the anal canal?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Middle colic artery (branch of superior mesenteric artery)",
        "rationale": "Supplies the proximal 2/3 of the transverse colon."
      },
      {
        "letter": "B",
        "text": "Sigmoid artery (branch of inferior mesenteric artery)",
        "rationale": "Supplies the sigmoid colon."
      },
      {
        "letter": "C",
        "text": "Superior rectal artery (branch of inferior mesenteric artery)",
        "rationale": "Supplies the proximal rectum and superior half of the anal canal above the pectinate line."
      },
      {
        "letter": "D",
        "text": "Inferior rectal artery (branch of internal pudendal artery)",
        "rationale": "Supplies the inferior half of the anal canal below the pectinate line (and the anorectal junction), anastomosing with the superior and middle rectal arteries."
      }
    ],
    "clinicalPearl": "Pectinate line arterial split: above = superior rectal artery (IMA); below = inferior rectal artery (internal pudendal artery)."
  },
  {
    "id": "git_ana_l4_6_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Which anatomical space lies immediately lateral to the a — Ischioanal fossa",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man presents with fever, throbbing perianal pain, and a tender erythematous swelling directly lateral to the anal canal that eventually drains pus via an abnormal track (anal fistula).",
    "question": "Which anatomical space lies immediately lateral to the anal canal where such abscesses commonly spread?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Ischioanal fossa",
        "rationale": "Lies directly lateral to the anal canal on both sides; infection from anal glands/crypts can spread into this space, forming perianal/ischioanal abscesses and anal fistulae."
      },
      {
        "letter": "B",
        "text": "Perineal body",
        "rationale": "Anterior relation of the anal canal (anterior attachment of external anal sphincter)."
      },
      {
        "letter": "C",
        "text": "Rectovesical pouch",
        "rationale": "Peritoneal recess anterior to the upper 2/3 of the rectum in males."
      },
      {
        "letter": "D",
        "text": "Anococcygeal body",
        "rationale": "Posterior relation of the anal canal (posterior attachment of external anal sphincter)."
      }
    ],
    "clinicalPearl": "Anal canal relations: anterior = perineal body & urogenital diaphragm; posterior = anococcygeal body; lateral = ischioanal fossa. ---"
  },
  {
    "id": "git_ana_l4_6_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Jejunum vs. Ileum & Meckel's Diverticulum",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare jejunum and ileum across four (4) gross anatomical or vascular features. (4 M)\n(b) Describe Meckel's (ileal) diverticulum with respect to its embryological origin, exact anatomical border, the \"Rule of 2s\", and one (1) clinical complication. (2 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — 4 Marks (1 M per valid paired comparison; accept any four):\nLength/proportion (1 M): Jejunum = upper 2/5 (40%) vs. Ileum = lower 3/5 (60%).\nCircular folds / plicae circulares (1 M): Jejunum = large, tall, closely packed vs. Ileum = low, sparse, absent distally.\nWall thickness & lumen diameter (1 M): Jejunum = thicker wall, wider lumen (redder) vs. Ileum = thinner wall, narrower lumen (paler/pink).\nMesenteric fat (1 M): Jejunum = less fat vs. Ileum = more fat.\nLymphoid tissue (1 M): Jejunum = few lymphoid nodules vs. Ileum = abundant Peyer's patches on antimesenteric border.\nVascularity (1 M): Jejunum = 1–2 large arterial arcades & long vasa recta vs. Ileum = 3–4 short arterial arcades & short vasa recta.\nPart (b) — 2 Marks:\nEmbryological origin & border (1 M): Persistent remnant of the vitello-intestinal duct (0.5 M) on the antimesenteric border of the ileum (0.5 M).\nRule of 2s & complication (1 M): Present in 2% of individuals, 2 feet from the ileocaecal junction, 2 inches long (0.5 M for at least two \"2\"s); complication: ectopic gastric/pancreatic/liver mucosa causing acute inflammation/bleeding OR intestinal obstruction (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l4_6_seq_1_r1",
        "label": "Part (a) — 4 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r2",
        "label": "Length/proportion : Jejunum = upper 2/5 (40%) vs. Ileum = lower 3/5 (60%).",
        "marks": 1,
        "keywords": [
          "length",
          "proportion",
          "jejunum",
          "upper",
          "ileum",
          "lower"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r3",
        "label": "Circular folds / plicae circulares : Jejunum = large, tall, closely packed vs. Ileum = low, sparse, absent distally.",
        "marks": 1,
        "keywords": [
          "circular",
          "folds",
          "plicae",
          "circulares",
          "jejunum",
          "large"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r4",
        "label": "Wall thickness & lumen diameter : Jejunum = thicker wall, wider lumen (redder) vs. Ileum = thinner wall, narrower lumen (paler/pink).",
        "marks": 1,
        "keywords": [
          "wall",
          "thickness",
          "lumen",
          "diameter",
          "jejunum",
          "thicker"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r5",
        "label": "Mesenteric fat : Jejunum = less fat vs. Ileum = more fat.",
        "marks": 1,
        "keywords": [
          "mesenteric",
          "jejunum",
          "less",
          "ileum",
          "more"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r6",
        "label": "Lymphoid tissue : Jejunum = few lymphoid nodules vs. Ileum = abundant Peyer's patches on antimesenteric border.",
        "marks": 1,
        "keywords": [
          "lymphoid",
          "tissue",
          "jejunum",
          "nodules",
          "ileum",
          "abundant"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r7",
        "label": "Vascularity : Jejunum = 1–2 large arterial arcades & long vasa recta vs. Ileum = 3–4 short arterial arcades & short vasa recta.",
        "marks": 1,
        "keywords": [
          "vascularity",
          "jejunum",
          "large",
          "arterial",
          "arcades",
          "long"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r8",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r9",
        "label": "Embryological origin & border : Persistent remnant of the vitello-intestinal duct on the antimesenteric border of the ileum",
        "marks": 1,
        "keywords": [
          "embryological",
          "origin",
          "border",
          "persistent",
          "remnant",
          "vitello-intestinal"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_1_r10",
        "label": "Rule of 2s & complication : Present in 2% of individuals, 2 feet from the ileocaecal junction, 2 inches long ; complication: ectopic gastric",
        "marks": 1,
        "keywords": [
          "rule",
          "complication",
          "present",
          "individuals",
          "feet",
          "ileocaecal"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l4_6_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Large Intestine Cardinal Features, Appendix & Colonic Blood Supply",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) State the three (3) gross characteristic features that distinguish the colon from the small intestine, and outline the arterial supply of the colon from the SMA versus the IMA. (3 M)\n(b) State the most common position of the tip of the vermiform appendix, define the surface landmark McBurney's point, and trace the arterial origin of the appendicular artery. (3 M)",
    "totalMarks": 9.5,
    "modelAnswer": "Part (a) — 3 Marks:\nThree cardinal features (1.5 M; 0.5 M each): Taeniae coli (3 longitudinal flat bands converging at appendix base), haustra / sacculations, and appendices epiploicae (fat-filled peritoneal pouches).\nArterial supply (1.5 M):\nSMA (caecum through proximal 2/3 of transverse colon): ileocolic, right colic, and middle colic arteries (0.75 M).\nIMA (distal 1/3 of transverse colon through upper rectum): left colic, sigmoid, and superior rectal arteries (0.75 M).\nPart (b) — 3 Marks:\nMost common position (1 M): Retrocaecal (64%, 11 o'clock) (bonus: pelvic is 2nd at 32%).\nMcBurney's point (1 M): Junction of the lateral one-third (and medial two-thirds) of the line joining the right ASIS and umbilicus (0.5 M), overlying the base of the appendix / site of maximum tenderness in acute appendicitis (0.5 M).\nAppendicular artery origin (1 M): Arises from posterior caecal artery ← ileocolic artery ← superior mesenteric artery (SMA) (runs in mesoappendix) (1 M).",
    "rubric": [
      {
        "id": "git_ana_l4_6_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r2",
        "label": "Three cardinal features : Taeniae coli (3 longitudinal flat bands converging at appendix base), haustra / sacculations, and appendices epipl",
        "marks": 1.5,
        "keywords": [
          "three",
          "cardinal",
          "features",
          "taeniae",
          "coli",
          "haustra"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r3",
        "label": "Arterial supply :",
        "marks": 1.5,
        "keywords": [
          "arterial",
          "supply"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r4",
        "label": "SMA (caecum through proximal 2/3 of transverse colon): ileocolic, right colic, and middle colic arteries",
        "marks": 0.75,
        "keywords": [
          "ileocolic",
          "right",
          "colic",
          "middle",
          "arteries"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r5",
        "label": "IMA (distal 1/3 of transverse colon through upper rectum): left colic, sigmoid, and superior rectal arteries",
        "marks": 0.75,
        "keywords": [
          "left",
          "colic",
          "sigmoid",
          "superior",
          "rectal",
          "arteries"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r6",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r7",
        "label": "Most common position : Retrocaecal (64%, 11 o'clock) (bonus: pelvic is 2nd at 32%).",
        "marks": 1,
        "keywords": [
          "most",
          "common",
          "position",
          "retrocaecal"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r8",
        "label": "McBurney's point : Junction of the lateral one-third (and medial two-thirds) of the line joining the right ASIS and umbilicus , overlying th",
        "marks": 1,
        "keywords": [
          "mcburney",
          "junction",
          "lateral",
          "one-third",
          "line",
          "joining"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_2_r9",
        "label": "Appendicular artery origin : Arises from posterior caecal artery ← ileocolic artery ← superior mesenteric artery (SMA) (runs in mesoappendix",
        "marks": 1,
        "keywords": [
          "appendicular",
          "artery",
          "origin",
          "arises",
          "posterior",
          "caecal"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l4_6_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Gross Anatomy, Peritoneal Relations & Clinical Features of the Rectum",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the peritoneal covering of the upper, middle, and lower thirds of the rectum, and name the peritoneal pouch formed anteriorly in males and females. (3 M)\n(b) State two (2) gross features absent in the rectum compared with the colon, name two (2) anterior structures palpable on male per-rectal examination, and state the lymphatic drainage of the upper versus lower half of the rectum. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks:\nPeritoneal covering (2 M): Upper 1/3 covered anteriorly and laterally (0.75 M); middle 1/3 covered anteriorly only (0.75 M); lower 1/3 has no peritoneal covering (0.5 M).\nAnterior pouches (1 M; 0.5 M each): Rectovesical pouch in males (0.5 M) and rectouterine pouch (pouch of Douglas) in females (0.5 M).\nPart (b) — 3 Marks:\nTwo absent colonic features (1 M; 0.5 M each; accept any two): No taeniae coli (broaden into complete longitudinal layer), no appendices epiploicae, no haustra/sacculations, no mesocolon.\nMale PR exam anterior structures (1 M; 0.5 M each; accept any two): Prostate gland, seminal vesicles (also posterior bladder / vas deferens).\nLymphatic drainage (1 M): Upper 1/2 → pararectal nodes → inferior mesenteric (IM) nodes (0.5 M); Lower 1/2 → along middle rectal artery to internal iliac nodes (0.5 M).",
    "rubric": [
      {
        "id": "git_ana_l4_6_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r2",
        "label": "Peritoneal covering : Upper 1/3 covered anteriorly and laterally ; middle 1/3 covered anteriorly only ; lower 1/3 has no peritoneal covering",
        "marks": 2,
        "keywords": [
          "peritoneal",
          "covering",
          "upper",
          "covered",
          "anteriorly",
          "laterally"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r3",
        "label": "Anterior pouches : Rectovesical pouch in males and rectouterine pouch (pouch of Douglas) in females",
        "marks": 1,
        "keywords": [
          "anterior",
          "pouches",
          "rectovesical",
          "pouch",
          "males",
          "rectouterine"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r4",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r5",
        "label": "Two absent colonic features : No taeniae coli (broaden into complete longitudinal layer), no appendices epiploicae, no haustra/sacculations,",
        "marks": 1,
        "keywords": [
          "absent",
          "colonic",
          "features",
          "taeniae",
          "coli",
          "appendices"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r6",
        "label": "Male PR exam anterior structures : Prostate gland, seminal vesicles (also posterior bladder / vas deferens).",
        "marks": 1,
        "keywords": [
          "male",
          "exam",
          "anterior",
          "structures",
          "prostate",
          "gland"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_3_r7",
        "label": "Lymphatic drainage : Upper 1/2 → pararectal nodes → inferior mesenteric (IM) nodes ; Lower 1/2 → along middle rectal artery to internal ilia",
        "marks": 1,
        "keywords": [
          "lymphatic",
          "drainage",
          "upper",
          "pararectal",
          "nodes",
          "inferior"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l4_6_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "The Pectinate (Dentate) Line — Comparative Anatomy",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Define how the pectinate (dentate) line is formed anatomically. (1 M)\n(b) Contrast the superior half (above the pectinate line) and inferior half (below the pectinate line) of the anal canal across five (5) parameters: embryological origin, epithelial lining, arterial supply, venous drainage, nerve supply/pain sensitivity, OR lymphatic drainage. (5 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 1 Mark: Formed by a transverse series of anal valves uniting the inferior ends of the vertical anal columns of Morgagni (1 M).\nPart (b) — 5 Marks (1 M per complete paired contrast; 0.5 M above + 0.5 M below; accept any five):\nEmbryological origin (1 M): Above = endoderm vs. Below = ectoderm.\nEpithelium (1 M): Above = simple columnar epithelium vs. Below = stratified squamous epithelium (skin/anoderm).\nArterial supply (1 M): Above = superior rectal artery (branch of IMA) vs. Below = inferior rectal artery (branch of internal pudendal artery).\nVenous drainage (1 M): Above = superior rectal vein → IMV → portal venous system vs. Below = inferior rectal vein → internal pudendal vein → IVC (systemic).\nNerve supply & pain (1 M): Above = inferior hypogastric plexus (autonomic/visceral), insensitive to pain (stretch only) vs. Below = inferior rectal nerve (somatic), highly sensitive to pain, temperature, touch, pressure.\nLymphatic drainage (1 M): Above = pararectal/IM and internal iliac nodes vs. Below = medial group of superficial inguinal lymph nodes.",
    "rubric": [
      {
        "id": "git_ana_l4_6_seq_4_r1",
        "label": "Part (a) — 1 Mark: Formed by a transverse series of anal valves uniting the inferior ends of the vertical anal columns of Morgagni",
        "marks": 1,
        "keywords": [
          "part",
          "formed",
          "transverse",
          "series",
          "anal",
          "valves"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r2",
        "label": "Part (b) — 5 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r3",
        "label": "Embryological origin : Above = endoderm vs. Below = ectoderm.",
        "marks": 1,
        "keywords": [
          "embryological",
          "origin",
          "above",
          "endoderm",
          "below",
          "ectoderm"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r4",
        "label": "Epithelium : Above = simple columnar epithelium vs. Below = stratified squamous epithelium (skin/anoderm).",
        "marks": 1,
        "keywords": [
          "epithelium",
          "above",
          "simple",
          "columnar",
          "below",
          "stratified"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r5",
        "label": "Arterial supply : Above = superior rectal artery (branch of IMA) vs. Below = inferior rectal artery (branch of internal pudendal artery).",
        "marks": 1,
        "keywords": [
          "arterial",
          "supply",
          "above",
          "superior",
          "rectal",
          "artery"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r6",
        "label": "Venous drainage : Above = superior rectal vein → IMV → portal venous system vs. Below = inferior rectal vein → internal pudendal vein → IVC ",
        "marks": 1,
        "keywords": [
          "venous",
          "drainage",
          "above",
          "superior",
          "rectal",
          "vein"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r7",
        "label": "Nerve supply & pain : Above = inferior hypogastric plexus (autonomic/visceral), insensitive to pain (stretch only) vs. Below = inferior rect",
        "marks": 1,
        "keywords": [
          "nerve",
          "supply",
          "pain",
          "above",
          "inferior",
          "hypogastric"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_4_r8",
        "label": "Lymphatic drainage : Above = pararectal/IM and internal iliac nodes vs. Below = medial group of superficial inguinal lymph nodes.",
        "marks": 1,
        "keywords": [
          "lymphatic",
          "drainage",
          "above",
          "pararectal",
          "internal",
          "iliac"
        ]
      }
    ]
  },
  {
    "id": "git_ana_l4_6_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "ANA",
    "semester": 3,
    "lectureId": "lec-git-lec-4-6-small-intestine-large-intestine-rectum-a",
    "lectureTitle": "LEC 4 & 6: Small Intestine, Large Intestine, Rectum & Anal Canal",
    "title": "Anal Sphincters, Anorectal Ring & Anorectal Clinical Conditions",
    "sourceTag": "UiTM GIT · ANA LEC 4 & 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate the internal anal sphincter and external anal sphincter (muscle type, control, and nerve supply for the external sphincter), and name the three (3) muscular components of the anorectal ring. (3.5 M)\n(b) Differentiate internal haemorrhoids, external haemorrhoids, and anal fissure with respect to location relative to the pectinate line and pain presentation. (2.5 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3.5 Marks:\nInternal vs. external sphincter (2 M): Internal = involuntary, thickened circular smooth muscle at upper anal canal (1 M); External = voluntary, striated muscle (subcutaneous, superficial, deep parts) supplied by the inferior rectal nerve (1 M).\nThree components of the anorectal ring (1.5 M; 0.5 M each): Internal anal sphincter (0.5 M), deep part of external anal sphincter (0.5 M), and puborectalis muscle (part of levator ani) (0.5 M).\nPart (b) — 2.5 Marks:\nInternal haemorrhoids (1 M): Saccular dilatations of the internal rectal venous plexus above the pectinate line (0.5 M) → painless (0.5 M).\nExternal haemorrhoids (0.75 M): Thrombosis of the external rectal venous plexus below the pectinate line → painful (0.75 M).\nAnal fissure (0.75 M): Slit-like mucosal tear usually below the anal valves (pectinate line) caused by hard faeces/constipation → extremely painful (0.75 M).",
    "rubric": [
      {
        "id": "git_ana_l4_6_seq_5_r1",
        "label": "Part (a) — 3.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r2",
        "label": "Internal vs. external sphincter : Internal = involuntary, thickened circular smooth muscle at upper anal canal ; External = voluntary, stria",
        "marks": 2,
        "keywords": [
          "internal",
          "external",
          "sphincter",
          "involuntary",
          "thickened",
          "circular"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r3",
        "label": "Three components of the anorectal ring : Internal anal sphincter , deep part of external anal sphincter , and puborectalis muscle (part of l",
        "marks": 1.5,
        "keywords": [
          "three",
          "components",
          "anorectal",
          "ring",
          "internal",
          "anal"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r4",
        "label": "Part (b) — 2.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r5",
        "label": "Internal haemorrhoids : Saccular dilatations of the internal rectal venous plexus above the pectinate line → painless",
        "marks": 1,
        "keywords": [
          "internal",
          "haemorrhoids",
          "saccular",
          "dilatations",
          "rectal",
          "venous"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r6",
        "label": "External haemorrhoids : Thrombosis of the external rectal venous plexus below the pectinate line → painful",
        "marks": 0.75,
        "keywords": [
          "external",
          "haemorrhoids",
          "thrombosis",
          "rectal",
          "venous",
          "plexus"
        ]
      },
      {
        "id": "git_ana_l4_6_seq_5_r7",
        "label": "Anal fissure : Slit-like mucosal tear usually below the anal valves (pectinate line) caused by hard faeces/constipation → extremely painful",
        "marks": 0.75,
        "keywords": [
          "anal",
          "fissure",
          "slit-like",
          "mucosal",
          "tear",
          "usually"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l1_2_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — GIT Smooth Muscle, Syncytium, Slow Waves & Mass Action",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the motor function and electrical activity of gastrointestinal smooth muscle:",
    "statements": [
      {
        "id": "git_phy_l1_2_mtf_1_a",
        "label": "A",
        "text": "GIT smooth muscle cells are interconnected by gap junctions so that they act as a single-unit functional syncytium.",
        "isTrue": true,
        "rationale": "Gap junctions link neighboring smooth muscle cells so an action potential propagates across the sheet/bundle, allowing coordinated single-unit contraction (syncytium)."
      },
      {
        "id": "git_phy_l1_2_mtf_1_b",
        "label": "B",
        "text": "Slow waves are true action potentials occurring at 12 per minute in the body of the stomach and 3 per minute in the duodenum.",
        "isTrue": false,
        "trapWord": "true action potentials... 12 per minute in the body of the stomach and 3 per minute in the duodenum",
        "rationale": "Slow waves are NOT action potentials, and frequencies are 3/min in the stomach body vs. 12/min in the duodenum (8–9/min in terminal ileum)."
      },
      {
        "id": "git_phy_l1_2_mtf_1_c",
        "label": "C",
        "text": "Spike potentials are true action potentials that fire automatically when the slow wave peak depolarizes to about −40 mV from a resting membrane potential of −50 to −60 mV.",
        "isTrue": true,
        "rationale": "Spike potentials (1–10 spikes/sec) are true action potentials generated when the slow wave peak reaches threshold (~−40 mV)."
      },
      {
        "id": "git_phy_l1_2_mtf_1_d",
        "label": "D",
        "text": "Stretch, acetylcholine, and parasympathetic stimulation depolarize GI smooth muscle, whereas norepinephrine and sympathetic stimulation hyperpolarize it.",
        "isTrue": true,
        "rationale": "Stretch, ACh, and parasympathetics make RMP less negative (depolarize -> more spikes), while norepinephrine and sympathetics hyperpolarize the membrane."
      },
      {
        "id": "git_phy_l1_2_mtf_1_e",
        "label": "E",
        "text": "Mass action contractions occur throughout both the small and large intestines to propel chyme into the duodenum.",
        "isTrue": false,
        "trapWord": "throughout both the small and large intestines",
        "rationale": "Mass action contraction occurs ONLY in the large intestine, triggered by the gastrocolic reflex to move fecal material into the rectum."
      }
    ]
  },
  {
    "id": "git_phy_l1_2_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Enteric Nervous System, Extrinsic Autonomics & GI Reflexes",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding intrinsic and extrinsic neural control of the gastrointestinal tract:",
    "statements": [
      {
        "id": "git_phy_l1_2_mtf_2_a",
        "label": "A",
        "text": "The myenteric (Auerbach's) plexus lies between the longitudinal and circular muscle layers and primarily controls GI movements.",
        "isTrue": true,
        "rationale": "Auerbach's plexus forms a linear chain between longitudinal and circular muscle layers and regulates gut tone, contraction intensity, rhythm, and conduction velocity."
      },
      {
        "id": "git_phy_l1_2_mtf_2_b",
        "label": "B",
        "text": "The submucosal (Meissner's) plexus lies in the submucosa and mainly controls local GI secretions, local blood flow, and local contraction of the submucosal muscle.",
        "isTrue": true,
        "rationale": "Meissner's plexus innervates glandular epithelium, intestinal endocrine cells, submucosal vessels, and muscularis mucosae to regulate local secretion, absorption, blood flow, and mucosal infolding."
      },
      {
        "id": "git_phy_l1_2_mtf_2_c",
        "label": "C",
        "text": "The cranial parasympathetic division (vagus nerve) innervates the entire large intestine including the sigmoid colon, rectum, and anal region.",
        "isTrue": false,
        "trapWord": "entire large intestine including the sigmoid colon, rectum, and anal region",
        "rationale": "The vagus nerve supplies up to the first half of the large intestine; S2–S4 (pelvic nerves) supply the distal half (sigmoid, rectal, and anal regions)."
      },
      {
        "id": "git_phy_l1_2_mtf_2_d",
        "label": "D",
        "text": "Sympathetic innervation (T8–L2) excites the ileocecal and internal anal sphincters while inhibiting overall gut motility via noradrenaline.",
        "isTrue": true,
        "rationale": "Sympathetic postganglionic fibers release noradrenaline, exciting the ileocecal and internal anal sphincters while inhibiting enteric neurons and gut motility."
      },
      {
        "id": "git_phy_l1_2_mtf_2_e",
        "label": "E",
        "text": "The gastrocolic, enterogastric, and colonoileal reflexes are integrated in the prevertebral sympathetic ganglia.",
        "isTrue": true,
        "rationale": "Prevertebral sympathetic ganglia integrate long-range inter-organ reflexes: gastrocolic, enterogastric, and colonoileal reflexes."
      }
    ]
  },
  {
    "id": "git_phy_l1_2_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Major Gastrointestinal Hormones",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the major hormones secreted by the gastrointestinal tract:",
    "statements": [
      {
        "id": "git_phy_l1_2_mtf_3_a",
        "label": "A",
        "text": "Gastrin is secreted by G cells in response to protein/amino acids and distension, and its release is inhibited by luminal acid and somatostatin.",
        "isTrue": true,
        "rationale": "Amino acids, distension, and nerves stimulate G cells to release gastrin; acid inhibits G cells directly and via somatostatin release."
      },
      {
        "id": "git_phy_l1_2_mtf_3_b",
        "label": "B",
        "text": "Cholecystokinin (CCK) is secreted by I cells of the duodenum and stimulates gallbladder contraction, sphincter of Oddi relaxation, and pancreatic enzyme secretion.",
        "isTrue": true,
        "rationale": "Fatty acids and amino acids stimulate duodenal I cells to release CCK, promoting pancreatic enzyme secretion, gallbladder contraction, and sphincter of Oddi relaxation while inhibiting gastric emptying."
      },
      {
        "id": "git_phy_l1_2_mtf_3_c",
        "label": "C",
        "text": "Secretin is secreted by S cells of the duodenum in response to acid and stimulates pancreatic duct cells to secrete a watery, bicarbonate-rich alkaline juice.",
        "isTrue": true,
        "rationale": "Acid in the duodenum stimulates S cells to release secretin, which increases pancreatic and biliary ductal HCO₃⁻ secretion to neutralize acid."
      },
      {
        "id": "git_phy_l1_2_mtf_3_d",
        "label": "D",
        "text": "Gastric inhibitory peptide (GIP) is produced by K cells of the duodenum and jejunum and inhibits insulin secretion during hyperglycemia.",
        "isTrue": false,
        "trapWord": "inhibits insulin secretion",
        "rationale": "GIP STIMULATES insulin secretion in response to hyperglycemia (while inhibiting gastric HCl secretion in large doses)."
      },
      {
        "id": "git_phy_l1_2_mtf_3_e",
        "label": "E",
        "text": "Motilin is secreted by M (Mo) cells and triggers Phase III of the migrating motor complex between meals.",
        "isTrue": true,
        "rationale": "Motilin acts on GPCRs on enteric neurons to generate inter-digestive contractions and trigger Phase III of the MMC."
      }
    ]
  },
  {
    "id": "git_phy_l1_2_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Salivary Glands, Saliva Modification & Neural Control",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the physiology of salivary glands and saliva secretion:",
    "statements": [
      {
        "id": "git_phy_l1_2_mtf_4_a",
        "label": "A",
        "text": "The submandibular gland produces approximately 70% of saliva (mixed serous and mucous), whereas the parotid gland produces 25% (mainly serous, rich in ptyalin).",
        "isTrue": true,
        "rationale": "Resting/overall salivary contributions are ~70% submandibular (mixed), 25% parotid (serous, ptyalin-rich), and ~5% sublingual (thick mucous)."
      },
      {
        "id": "git_phy_l1_2_mtf_4_b",
        "label": "B",
        "text": "Primary saliva secreted by acini is isotonic, and as it flows through water-impermeable ducts, Na⁺ and Cl⁻ absorption exceeds K⁺ and HCO₃⁻ secretion, producing hypotonic secondary saliva.",
        "isTrue": true,
        "rationale": "Active Na⁺ absorption and passive Cl⁻ absorption surpass active K⁺ and HCO₃⁻ secretion along water-impermeable ducts, rendering final saliva hypotonic."
      },
      {
        "id": "git_phy_l1_2_mtf_4_c",
        "label": "C",
        "text": "Sympathetic stimulation causes copious watery saliva secretion, whereas parasympathetic stimulation produces a small volume of viscous saliva.",
        "isTrue": false,
        "trapWord": "Sympathetic... copious... parasympathetic... small... viscous",
        "rationale": "Cholinergic parasympathetic fibers cause copious watery secretion, whereas adrenergic sympathetic fibers cause a small volume of viscous secretion."
      },
      {
        "id": "git_phy_l1_2_mtf_4_d",
        "label": "D",
        "text": "Parasympathetic denervation of a salivary gland causes atrophy of the gland.",
        "isTrue": true,
        "rationale": "Interrupting sympathetic fibers barely affects salivary secretion, whereas parasympathetic denervation results in glandular atrophy."
      },
      {
        "id": "git_phy_l1_2_mtf_4_e",
        "label": "E",
        "text": "Salivary histatins exhibit potent antifungal activity against Candida albicans, while lysozyme and IgA provide antibacterial defense.",
        "isTrue": true,
        "rationale": "Saliva contains antimicrobial proteins including IgA, lysozyme, lactoferrin, thiocyanates, and histatins (which have potent antifungal action against Candida albicans)."
      }
    ]
  },
  {
    "id": "git_phy_l1_2_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Mastication, Deglutition & Swallowing Disorders",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding mastication, deglutition, and disorders of swallowing:",
    "statements": [
      {
        "id": "git_phy_l1_2_mtf_5_a",
        "label": "A",
        "text": "The oral (buccal) phase of deglutition is voluntary, whereas both the pharyngeal and esophageal phases are involuntary reflexes.",
        "isTrue": true,
        "rationale": "Deglutition proceeds in three sequential phases: voluntary oral (preparatory + propulsive), involuntary pharyngeal reflex, and involuntary esophageal phase."
      },
      {
        "id": "git_phy_l1_2_mtf_5_b",
        "label": "B",
        "text": "During the pharyngeal swallowing reflex, sensory integration occurs in the nucleus tractus solitarius (NTS) and motor coordination in the nucleus ambiguus (NA), with temporary apnea.",
        "isTrue": true,
        "rationale": "Afferents (CN V, IX) project to the NTS, motor output is coordinated by NA (CN V, IX, X, XII), and the respiratory center is temporarily inhibited (apnea)."
      },
      {
        "id": "git_phy_l1_2_mtf_5_c",
        "label": "C",
        "text": "The upper third of the esophagus consists of smooth muscle controlled by the myenteric plexus, whereas the lower two-thirds consists of striated muscle.",
        "isTrue": false,
        "trapWord": "upper third... smooth... lower two-thirds... striated",
        "rationale": "The upper third is striated muscle (CN IX/X efferents), while the lower two-thirds is smooth muscle indirectly controlled by vagi via the myenteric plexus."
      },
      {
        "id": "git_phy_l1_2_mtf_5_d",
        "label": "D",
        "text": "Achalasia results from failure of the lower esophageal sphincter (LES) to relax during swallowing, causing food accumulation and massive esophageal dilation.",
        "isTrue": true,
        "rationale": "Failure of LES receptive relaxation traps food in the esophagus, leading to progressive esophageal dilation (achalasia)."
      },
      {
        "id": "git_phy_l1_2_mtf_5_e",
        "label": "E",
        "text": "Chronic gastroesophageal reflux disease (GERD) causes esophagitis and mucosal ulcerations that can heal by fibrosis, leading to esophageal strictures and dysphagia.",
        "isTrue": true,
        "rationale": "Repeated acid reflux due to LES incompetence causes esophagitis → erosions/ulcerations → healing by fibrosis → esophageal stricture → mechanical dysphagia."
      }
    ]
  },
  {
    "id": "git_phy_l1_2_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Gastric Acid & Iron Absorption",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old woman with severe chronic atrophic gastritis and markedly reduced hydrochloric acid secretion develops microcytic iron-deficiency anemia despite an adequate dietary iron intake. Her physician explains that high gastric acidity normally performs an essential chemical conversion required for dietary iron utilization in hemoglobin synthesis.",
    "question": "The MOST likely iron conversion promoted by gastric HCl is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Soluble ferrous (Fe²⁺) to ferric (Fe³⁺) ions",
        "rationale": "HCl reduces Fe³⁺ to Fe²⁺, not the reverse."
      },
      {
        "letter": "B",
        "text": "Insoluble ferric (Fe³⁺) to ferrous (Fe²⁺) ions",
        "rationale": "Low gastric pH (HCl) kills pathogens, activates pepsinogen and lingual lipase, and converts insoluble ferric ions (Fe³⁺) into absorbable ferrous ions (Fe²⁺) for hemoglobin synthesis."
      },
      {
        "letter": "C",
        "text": "Heme iron to intrinsic factor complex",
        "rationale": "Intrinsic factor binds vitamin B₁₂, not heme iron."
      },
      {
        "letter": "D",
        "text": "Ferric ions to insoluble calcium phosphate",
        "rationale": "Calcium phosphate matrix pertains to teeth maintenance by saliva, not gastric iron reduction."
      }
    ],
    "clinicalPearl": "Gastric HCl facilitates iron absorption by converting insoluble Fe³⁺ (ferric) into absorbable Fe²⁺ (ferrous) ions."
  },
  {
    "id": "git_phy_l1_2_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Mixing Movement: Segmentation",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During digestion in the small intestine, fluoroscopy reveals local intermittent constrictive contractions occurring every few centimeters along the gut wall. These contractions last a few seconds, rely mainly on the circular muscle layer, require an intact myenteric plexus, and move chyme back and forth to mix it thoroughly with intestinal secretions.",
    "question": "The MOST accurate name for this GI motility pattern is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Mass action contraction",
        "rationale": "Mass action contraction is a simultaneous contraction over a large length of the colon only, moving feces into the rectum."
      },
      {
        "letter": "B",
        "text": "Receptive relaxation",
        "rationale": "Receptive relaxation is the relaxation of a distal gut segment or stomach/LES to receive an incoming bolus."
      },
      {
        "letter": "C",
        "text": "Segmentation",
        "rationale": "Segmentation consists of local intermittent circular-muscle constrictions every few centimeters in the small and large intestine (frequency governed by slow waves) to mix chyme with secretions."
      },
      {
        "letter": "D",
        "text": "Primary peristalsis",
        "rationale": "Primary peristalsis is a propulsive esophageal wave initiated in the pharynx during swallowing."
      }
    ],
    "clinicalPearl": "Peristalsis propels food aborally; segmentation (circular muscle contractions paced by slow waves) mixes chyme with digestive secretions."
  },
  {
    "id": "git_phy_l1_2_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Enteric Nervous System: Auerbach's Plexus",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In a GI physiology laboratory demonstration, electrical stimulation of an intrinsic nerve plexus lying between the outer longitudinal and inner circular smooth muscle layers produces increased gut wall tone, greater intensity and slightly higher frequency of rhythmic contractions, and faster conduction of peristaltic waves.",
    "question": "The MOST likely nerve plexus stimulated is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Otic parasympathetic ganglion",
        "rationale": "The otic ganglion is a cranial parasympathetic relay for the parotid salivary gland."
      },
      {
        "letter": "B",
        "text": "Submucosal (Meissner's) plexus",
        "rationale": "The submucosal (Meissner's) plexus lies in the submucosa and controls local secretions, blood flow, and mucosal infolding."
      },
      {
        "letter": "C",
        "text": "Celiac prevertebral ganglion",
        "rationale": "The celiac ganglion is an extrinsic prevertebral sympathetic ganglion, not an intramural smooth-muscle plexus."
      },
      {
        "letter": "D",
        "text": "Myenteric (Auerbach's) plexus",
        "rationale": "The myenteric (Auerbach's) plexus lies between longitudinal and circular smooth muscle layers and produces all four motility-enhancing effects (tone, intensity, rate, conduction velocity) while its inhibitory neurons relax the pyloric and ileocecal sphincters."
      }
    ],
    "clinicalPearl": "Myenteric (Auerbach's) = between longitudinal & circular muscle = Motility; Submucosal (Meissner's) = in submucosa = Secretions & blood flow."
  },
  {
    "id": "git_phy_l1_2_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Prevertebral Sympathetic GI Reflexes",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Following a large meal, rapid distension of the proximal colon initiates an autonomic reflex arc integrated within the prevertebral sympathetic ganglia. This reflex sends inhibitory signals back to the terminal ileum and ileocecal valve to prevent further emptying of ileal contents into the already full colon.",
    "question": "The MOST likely GI reflex demonstrated is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Colonoileal reflex",
        "rationale": "The colonoileal reflex is integrated in prevertebral sympathetic ganglia and sends signals from the colon to inhibit emptying of ileal contents into the colon."
      },
      {
        "letter": "B",
        "text": "Gastrocolic reflex",
        "rationale": "The gastrocolic reflex sends signals from the stomach to stimulate colonic mass movement and evacuate colonic contents."
      },
      {
        "letter": "C",
        "text": "Enterogastric reflex",
        "rationale": "The enterogastric reflex sends signals from the small intestine/colon to inhibit stomach motility and secretion."
      },
      {
        "letter": "D",
        "text": "Defecation reflex",
        "rationale": "The defecation reflex is integrated in the spinal cord/brainstem following rectal distension."
      }
    ],
    "clinicalPearl": "Prevertebral sympathetic ganglia integrate three long GI reflexes: gastrocolic (stomach → colon evacuation), enterogastric (intestine → inhibits stomach), and colonoileal (colon → inhibits ileal emptying)."
  },
  {
    "id": "git_phy_l1_2_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Cholecystokinin Actions",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Forty minutes after eating a rich fatty meal, amino acids and fatty acids reach the duodenum of a 31-year-old man. Specialized duodenal I cells release a GI hormone that simultaneously contracts the gallbladder, relaxes the sphincter of Oddi to permit bile and pancreatic juice flow, stimulates pancreatic enzyme secretion, and slows gastric emptying.",
    "question": "The MOST likely hormone mediating these coordinated actions is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Gastrin",
        "rationale": "Gastrin (from G cells) stimulates gastric acid/pepsinogen secretion, mucosal growth, and gastric motility."
      },
      {
        "letter": "B",
        "text": "Cholecystokinin (CCK)",
        "rationale": "CCK (from duodenal I cells stimulated by fats and amino acids) contracts the gallbladder, relaxes the sphincter of Oddi, stimulates enzyme-rich pancreatic secretion, and inhibits gastric emptying."
      },
      {
        "letter": "C",
        "text": "Motilin",
        "rationale": "Motilin (from M cells) acts during fasting to trigger Phase III of the MMC."
      },
      {
        "letter": "D",
        "text": "Secretin",
        "rationale": "Secretin (from S cells stimulated by acid) primarily stimulates watery, alkaline bicarbonate-rich pancreatic and biliary duct secretion rather than gallbladder contraction."
      }
    ],
    "clinicalPearl": "Fat + amino acids in duodenum -> I cells -> CCK -> gallbladder contraction + sphincter of Oddi relaxation + pancreatic enzymes + slower gastric emptying."
  },
  {
    "id": "git_phy_l1_2_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Secretin Actions",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Highly acidic gastric chyme enters the proximal duodenum of a healthy adult, rapidly dropping duodenal pH. In response, duodenal S cells secrete a hormone into the bloodstream that acts on pancreatic and biliary duct cells to release a large volume of watery, bicarbonate-rich alkaline fluid while also inhibiting further gastric acid secretion.",
    "question": "The MOST likely hormone released is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Gastrin",
        "rationale": "Gastrin increases gastric acid secretion and is inhibited—not stimulated—by acid."
      },
      {
        "letter": "B",
        "text": "Cholecystokinin (CCK)",
        "rationale": "CCK primarily targets pancreatic acinar cells (enzymes) and the gallbladder in response to fat/protein."
      },
      {
        "letter": "C",
        "text": "Secretin",
        "rationale": "Secretin is secreted by duodenal S cells in response to acid and stimulates pancreatic and biliary duct cells to secrete watery alkaline NaHCO₃ solution to neutralize duodenal acid, while inhibiting gastric acid secretion and emptying."
      },
      {
        "letter": "D",
        "text": "Gastric inhibitory peptide (GIP)",
        "rationale": "GIP is released by K cells in response to glucose/fatty acids to stimulate insulin release and inhibit gastric acid in large doses."
      }
    ],
    "clinicalPearl": "Acid in duodenum -> S cells -> Secretin -> watery NaHCO₃ from pancreatic/biliary ducts to neutralize acid."
  },
  {
    "id": "git_phy_l1_2_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 1 — Motilin & Inter-Digestive MMC",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Six hours after his last meal, a fasted patient experiences periodic bursts of strong sweeping smooth muscle contractions in the stomach and small intestine triggered by a GI hormone released from enterochromaffin and M (Mo) cells acting on enteric GPCRs. This hormone specifically initiates Phase III of the migrating motor complex (MMC) between meals.",
    "question": "The MOST likely hormone responsible is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Gastrin",
        "rationale": "Gastrin acts in the fed state to stimulate gastric acid, pepsinogen, and fed gastric motility."
      },
      {
        "letter": "B",
        "text": "Secretin",
        "rationale": "Secretin acts postprandially when acid enters the duodenum to stimulate bicarbonate secretion."
      },
      {
        "letter": "C",
        "text": "Gastric inhibitory peptide (GIP)",
        "rationale": "GIP is released postprandially in response to glucose and fatty acids to stimulate insulin release."
      },
      {
        "letter": "D",
        "text": "Motilin",
        "rationale": "Motilin is secreted by M (Mo) cells in the duodenum/jejunum and triggers Phase III of the migrating motor complex during the fasting (inter-digestive) state."
      }
    ],
    "clinicalPearl": "Motilin (M cells) is the fasting \"housekeeper\" hormone that triggers Phase III of the MMC between meals."
  },
  {
    "id": "git_phy_l1_2_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Formation of Hypotonic Secondary Saliva",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A physiology student compares the electrolyte composition of primary acinar saliva with final secondary saliva exiting the striated and excretory ducts. Although primary saliva is nearly isotonic to plasma, final saliva entering the mouth is markedly hypotonic.",
    "question": "The MOST accurate physiological explanation for salivary hypotonicity is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Greater Na⁺/Cl⁻ absorption than K⁺/HCO₃⁻ secretion across water-impermeable ducts",
        "rationale": "Saliva becomes hypotonic in the ducts for two reasons: (1) active Na⁺ and passive Cl⁻ reabsorption from lumen to plasma exceeds K⁺ and HCO₃⁻ secretion into the lumen, and (2) duct walls are relatively impermeable to water so H₂O cannot follow NaCl."
      },
      {
        "letter": "B",
        "text": "Passive diffusion of Na⁺ and Cl⁻ into the duct lumen exceeding K⁺ uptake",
        "rationale": "Na⁺ and Cl⁻ are reabsorbed out of—not secreted into—the duct lumen."
      },
      {
        "letter": "C",
        "text": "Secretion of hypotonic primary fluid directly by acinar cells",
        "rationale": "Acinar primary secretion is nearly isotonic (identical in electrolyte composition to plasma), not hypotonic."
      },
      {
        "letter": "D",
        "text": "Active water secretion into the duct lumen following NaCl reabsorption",
        "rationale": "Duct walls are relatively impermeable to water, preventing water movement across the osmotic gradient."
      }
    ],
    "clinicalPearl": "Acinar saliva = isotonic; Ductal modification (net NaCl removal > K⁺/HCO₃⁻ addition + water-impermeable ducts) = hypotonic final saliva. # SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "git_phy_l1_2_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Temporal Bone Fracture & Xerostomia",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 33-year-old motorcyclist suffers a temporal bone fracture that damages the facial nerve (CN VII), specifically injuring the chorda tympani. He subsequently develops severe xerostomia with a marked drop in resting salivary volume due to reduced acetylcholine release onto acinar muscarinic receptors.",
    "question": "The MOST likely salivary glands deprived of parasympathetic innervation in this patient are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Parotid and minor labial glands",
        "rationale": "The parotid gland is supplied by CN IX, not CN VII chorda tympani."
      },
      {
        "letter": "B",
        "text": "Submandibular and sublingual glands",
        "rationale": "Facial nerve (CN VII) chorda tympani fibers supply parasympathetic innervation (via the submandibular ganglion) to the submandibular and sublingual glands, which contribute ~70%+ of resting salivary flow."
      },
      {
        "letter": "C",
        "text": "Parotid and sublingual glands",
        "rationale": "The parotid gland is innervated by the glossopharyngeal nerve (CN IX via the otic ganglion and auriculotemporal nerve), not CN VII."
      },
      {
        "letter": "D",
        "text": "Parotid gland only",
        "rationale": "Parotid secretion depends on CN IX, so it is spared by an isolated chorda tympani injury."
      }
    ],
    "clinicalPearl": "Temporal bone fracture damaging CN VII (chorda tympani) impairs submandibular and sublingual glands (~70% resting flow) -> severe xerostomia."
  },
  {
    "id": "git_phy_l1_2_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Xerostomia & Oral Candidiasis",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man undergoing head and neck radiotherapy develops severe xerostomia. Alongside increased oral acidity causing dental caries, he develops recurrent oral thrush (Candida albicans) due to loss of a specific salivary antimicrobial protein that possesses potent antifungal activity.",
    "question": "The MOST likely salivary protein deficient in this patient is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Ptyalin (alpha-amylase)",
        "rationale": "Ptyalin (alpha-amylase) initiates carbohydrate digestion rather than antifungal defense."
      },
      {
        "letter": "B",
        "text": "Lingual lipase",
        "rationale": "Lingual lipase initiates fat digestion, not antifungal defense."
      },
      {
        "letter": "C",
        "text": "Histatin",
        "rationale": "Saliva contains antimicrobial proteins including lysozyme, IgA, lactoferrin, and histatins; histatins specifically exhibit potent antifungal activity against Candida albicans."
      },
      {
        "letter": "D",
        "text": "Intrinsic factor",
        "rationale": "Intrinsic factor is secreted by gastric parietal cells for vitamin B₁₂ absorption, not by salivary glands."
      }
    ],
    "clinicalPearl": "Xerostomia reduces salivary buffering (causing dental caries) and antimicrobial proteins—specifically histatins, predisposing to Candida albicans oral infection."
  },
  {
    "id": "git_phy_l1_2_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Oral Propulsive Phase & Airway/Nasopharynx Protection",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During the oral propulsive phase of swallowing, a healthy adult elevates the mandible and presses the anterior tongue upward against the hard palate to push the food bolus backward toward the oropharynx. As the bolus reaches the back of the tongue, a specific muscular structure elevates to seal off the nasopharynx and prevent nasal regurgitation of food.",
    "question": "The MOST likely structure elevating at this moment is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Cricopharyngeal muscle",
        "rationale": "The cricopharyngeal muscle (UES) relaxes to allow bolus entry into the esophagus."
      },
      {
        "letter": "B",
        "text": "Buccinator muscle",
        "rationale": "Buccinator acts during the oral preparatory phase to return food from the cheek vestibule onto the teeth."
      },
      {
        "letter": "C",
        "text": "Epiglottis",
        "rationale": "The epiglottis tips downward over the glottis during the pharyngeal phase to seal the trachea/larynx, not the nasopharynx."
      },
      {
        "letter": "D",
        "text": "Soft palate",
        "rationale": "As the bolus reaches the back of the tongue and enters the pharynx, the soft palate elevates (and upper pharyngeal constrictors contract) to separate the oropharynx from the nasopharynx, preventing nasal regurgitation."
      }
    ],
    "clinicalPearl": "Swallowing seals three passages sequentially: tongue blocks oral cavity, soft palate blocks nasopharynx, and epiglottis/glottis blocks larynx/trachea."
  },
  {
    "id": "git_phy_l1_2_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Pharyngeal Swallowing Reflex Integration",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "When a food bolus enters the oropharynx and touches the tonsillar pillars, soft palate, and posterior pharyngeal wall, mechanoreceptors fire sensory impulses along CN V and CN IX to the swallowing center in the reticular formation of the medulla oblongata. One specific brainstem nucleus receives and integrates these sensory swallowing impulses before relaying to the motor coordination nucleus.",
    "question": "The MOST likely brainstem nucleus performing sensory integration is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Nucleus tractus solitarius (NTS)",
        "rationale": "In the medullary swallowing center, the nucleus tractus solitarius (NTS) performs sensory integration of afferent CN V/IX inputs, while the nucleus ambiguus (NA) coordinates motor output via CN V, IX, X, and XII."
      },
      {
        "letter": "B",
        "text": "Otic ganglion",
        "rationale": "The otic ganglion is a peripheral parasympathetic ganglion for the parotid gland."
      },
      {
        "letter": "C",
        "text": "Nucleus ambiguus (NA)",
        "rationale": "Nucleus ambiguus (NA) coordinates the efferent motor output of swallowing rather than primary sensory integration."
      },
      {
        "letter": "D",
        "text": "Superior cervical ganglion",
        "rationale": "The superior cervical ganglion is a peripheral sympathetic ganglion supplying salivary glands, not a medullary swallowing nucleus."
      }
    ],
    "clinicalPearl": "Medullary swallowing center: NTS = Sensory integration (CN V, IX afferents); NA = Motor coordination (CN V, IX, X, XII efferents) + temporary apnea."
  },
  {
    "id": "git_phy_l1_2_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Esophageal Secondary Peristalsis",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old man swallows a dry piece of bread rapidly without drinking water.",
    "question": "The initial swallowing wave originating from the pharynx reaches the stomach in 8–10 seconds but leaves a small remnant of bread stuck in the mid-esophagus. Local distension of the esophageal wall immediately triggers an additional peristaltic wave that clears the remaining bolus into the stomach. The MOST accurate name for this clearing wave is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Primary peristaltic wave",
        "rationale": "Primary peristalsis is initiated in the pharynx during swallowing (traveling at 2–4 cm/sec, reaching the stomach in 8–10 seconds)."
      },
      {
        "letter": "B",
        "text": "Secondary peristaltic wave",
        "rationale": "When primary peristalsis fails to move the bolus completely into the stomach, esophageal distension by the retained bolus initiates a secondary peristaltic wave to clear the esophagus."
      },
      {
        "letter": "C",
        "text": "Segmentation contraction",
        "rationale": "Segmentation is a mixing contraction of the small and large intestines, not an esophageal clearing wave."
      },
      {
        "letter": "D",
        "text": "Mass action contraction",
        "rationale": "Mass action contraction occurs exclusively in the large intestine."
      }
    ],
    "clinicalPearl": "Primary peristalsis starts in the pharynx (8–10 s to stomach); Secondary peristalsis is triggered by esophageal distension to clear any retained food."
  },
  {
    "id": "git_phy_l1_2_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — Achalasia",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 44-year-old man presents with progressive difficulty swallowing both solids and liquids, regurgitation of undigested food, and weight loss. Contrast radiography reveals a massively dilated esophagus tapering distally because the lower esophageal sphincter fails to undergo normal receptive relaxation when peristaltic waves arrive.",
    "question": "The MOST likely diagnosis in this patient is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Xerostomia",
        "rationale": "Xerostomia is chronic dry mouth caused by impaired salivary secretion."
      },
      {
        "letter": "B",
        "text": "Hiatus hernia",
        "rationale": "Hiatus hernia is herniation of the upper stomach and LES above the diaphragm, a cause of GERD rather than failed LES relaxation."
      },
      {
        "letter": "C",
        "text": "Achalasia",
        "rationale": "In achalasia, the lower esophageal sphincter (LES) fails to relax satisfactorily during swallowing, causing food to accumulate inside the esophagus and leading to massive esophageal dilation."
      },
      {
        "letter": "D",
        "text": "Gastroesophageal reflux disease (GERD)",
        "rationale": "GERD results from the opposite LES defect—LES incompetence permitting acid reflux into the esophagus."
      }
    ],
    "clinicalPearl": "Achalasia = failure of LES receptive relaxation -> food retention & massive esophageal dilation; GERD = LES incompetence -> acid reflux."
  },
  {
    "id": "git_phy_l1_2_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "LEC 2 — GERD Pathophysiology",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 53-year-old obese man with a known hiatus hernia and a 10-year history of heartburn after large fatty meals now presents with progressive difficulty swallowing solid foods. Endoscopy reveals mucosal inflammation, ulceration, and fibrotic narrowing (stricture) in the distal esophagus.",
    "question": "The MOST likely primary physiological defect initiating this entire disease sequence is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Loss of salivary ptyalin secretion",
        "rationale": "Salivary ptyalin digests starch; while saliva neutralizes refluxed acid, loss of ptyalin is not the primary cause of GERD."
      },
      {
        "letter": "B",
        "text": "Failure of lower esophageal sphincter relaxation",
        "rationale": "Failure of LES relaxation causes achalasia, not reflux esophagitis/GERD."
      },
      {
        "letter": "C",
        "text": "Cricopharyngeal muscle spasm",
        "rationale": "Cricopharyngeal muscle dysfunction affects the upper esophageal sphincter (pharyngeal-to-esophageal entry), not distal reflux stricture."
      },
      {
        "letter": "D",
        "text": "Lower esophageal sphincter incompetence",
        "rationale": "GERD begins with LES incompetence permitting reflux of acidic gastric contents into the esophagus -> esophagitis -> erosions/ulcerations -> healing by fibrosis -> esophageal stricture -> mechanical dysphagia."
      }
    ],
    "clinicalPearl": "Chronic GERD (LES incompetence) -> repeated esophagitis & ulceration -> healing by fibrosis -> esophageal stricture -> mechanical dysphagia; treated with H₂ blockers or omeprazole. ---"
  },
  {
    "id": "git_phy_l1_2_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "(LEC 1 — GI Smooth Muscle Electrical Activity & Enteric Nervous System)",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Differentiate slow waves from spike potentials in gastrointestinal smooth muscle with respect to definition, relationship to action potentials, threshold voltage, and slow-wave frequencies in the stomach body versus the duodenum. (3 M)\n(b) Compare the anatomical location and primary physiological functions of the myenteric (Auerbach's) plexus versus the submucosal (Meissner's) plexus. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Slow Waves vs. Spike Potentials (3 M):\nSlow waves: Slow undulating changes in resting membrane potential (5–15 mV) generated by interstitial cells of Cajal (ICC); they are NOT action potentials and do not by themselves cause contraction in most of GIT (1 M)\nSlow-wave frequencies: Body of stomach = 3 per min (0.5 M); Duodenum = 12 per min (terminal ileum = 8–9 per min) (0.5 M)\nSpike potentials: True action potentials (1–10 spikes/sec) that fire automatically on slow-wave peaks when RMP depolarizes from −50 to −60 mV to threshold (~−40 mV), directly causing smooth muscle contraction (1 M)\n(b) Myenteric (Auerbach's) vs. Submucosal (Meissner's) Plexus (3 M):\nMyenteric (Auerbach's) plexus (1.5 M): Located between longitudinal and circular smooth muscle layers (0.5 M). Controls mainly GI movements: increases gut wall tone, intensity of rhythmic contractions, slightly increases rate of rhythm, and increases conduction velocity of peristaltic waves; inhibitory neurons relax pyloric & ileocecal sphincters (1 M).\nSubmucosal (Meissner's) plexus (1.5 M): Located in the submucosa (between circular muscle layer and mucosa) (0.5 M). Controls mainly local GI secretions, local blood flow, local absorption, and local contraction of submucosal muscle (mucosal infolding) (1 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Differentiate slow waves from spike potentials in gastrointestinal smooth muscle with respect to definition, relationship to action potentials, threshold voltage, and slow-wave frequencies in the stomach body versus the duodenum. (3 M)\n(b) Compare the anatomical location and primary physiological functions of the myenteric (Auerbach's) plexus versus the submucosal (Meissner's) plexus. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Slow Waves vs. Spike Potentials (3 M):\nSlow waves: Slow undulating changes in resting membrane potential (5–15 mV) generated by interstitial cells of Cajal (ICC); they are NOT action potentials and do not by themselves cause contraction in most of GIT (1 M)\nSlow-wave frequencies: Body of stomach = 3 per min (0.5 M); Duodenum = 12 per min (terminal ileum = 8–9 per min) (0.5 M)\nSpike potentials: True action potentials (1–10 spikes/sec) that fire automatically on slow-wave peaks when RMP depolarizes from −50 to −60 mV to threshold (~−40 mV), directly causing smooth muscle contraction (1 M)\n(b) Myenteric (Auerbach's) vs. Submucosal (Meissner's) Plexus (3 M):\nMyenteric (Auerbach's) plexus (1.5 M): Located between longitudinal and circular smooth muscle layers (0.5 M). Controls mainly GI movements: increases gut wall tone, intensity of rhythmic contractions, slightly increases rate of rhythm, and increases conduction velocity of peristaltic waves; inhibitory neurons relax pyloric & ileocecal sphincters (1 M).\nSubmucosal (Meissner's) plexus (1.5 M): Located in the submucosa (between circular muscle layer and mucosa) (0.5 M). Controls mainly local GI secretions, local blood flow, local absorption, and local contraction of submucosal muscle (mucosal infolding) (1 M).\n---",
    "rubric": [
      {
        "id": "git_phy_l1_2_seq_1_r1",
        "label": "Complete answer covering key points of (LEC 1 — GI Smooth Muscle Electrical Activity & Enteric Nervous System)",
        "marks": 6,
        "keywords": [
          "(lec 1 — gi smooth m"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l1_2_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "(LEC 1 — Autonomic Control, Prevertebral Reflexes & GI Hormones)",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare extrinsic parasympathetic (cranial vs. sacral) and sympathetic (T8–L2) innervation of the GIT regarding anatomical distribution and effects on gut musculature versus sphincters. (2 M)\n(b) Name and state the function of the THREE (3) GI reflexes integrated in the prevertebral sympathetic ganglia. (1.5 M)\n(c) For (i) Cholecystokinin (CCK) and (ii) Secretin, state the secreting cell type, primary luminal stimulus, and TWO (2) major physiological actions. (2.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Parasympathetic vs. Sympathetic GIT Control (2 M):\nParasympathetic (1 M): Cranial (vagus) supplies esophagus, stomach, small intestine, pancreas, and first half of large intestine; Sacral (S2–S4 pelvic nerves) supplies distal half of large intestine (sigmoid, rectum, anus) (0.5 M). Enhances ENS motor/secretory activity — excites gut musculature and inhibits sphincters (0.5 M).\nSympathetic (1 M): Originates from T8–L2 via celiac/mesenteric ganglia releasing noradrenaline (0.5 M). Inhibits gut motility/ENS and causes vasoconstriction, while exciting ileocecal and internal anal sphincters (0.5 M).\n(b) Prevertebral Sympathetic Ganglia Reflexes (1.5 M — 0.5 M each):\nGastrocolic reflex: Signal from stomach to remove/evacuate colonic contents (0.5 M)\nEnterogastric reflex: Signal from small intestine/colon to inhibit stomach motility and secretion (0.5 M)\nColonoileal reflex: Signal from colon to inhibit emptying of ileal contents into the colon (0.5 M)\n(c) Cholecystokinin vs. Secretin (2.5 M — 1.25 M each):\n(i) CCK: Secreted by I cells (duodenum/jejunum/ileum) (0.25 M); stimulated by fatty acids & amino acids (protein/fat) (0.25 M); any 2 actions (0.75 M — ~0.375 M each): stimulates pancreatic enzyme secretion, contracts gallbladder, relaxes sphincter of Oddi, inhibits gastric emptying/secretion, augments secretin.\n(ii) Secretin: Secreted by S cells (duodenum/jejunum/ileum) (0.25 M); stimulated by acid in duodenum (0.25 M); any 2 actions (0.75 M — ~0.375 M each): stimulates watery bicarbonate-rich pancreatic & biliary duct secretion, inhibits gastric acid secretion, inhibits gastric emptying, augments CCK enzyme action.\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Compare extrinsic parasympathetic (cranial vs. sacral) and sympathetic (T8–L2) innervation of the GIT regarding anatomical distribution and effects on gut musculature versus sphincters. (2 M)\n(b) Name and state the function of the THREE (3) GI reflexes integrated in the prevertebral sympathetic ganglia. (1.5 M)\n(c) For (i) Cholecystokinin (CCK) and (ii) Secretin, state the secreting cell type, primary luminal stimulus, and TWO (2) major physiological actions. (2.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Parasympathetic vs. Sympathetic GIT Control (2 M):\nParasympathetic (1 M): Cranial (vagus) supplies esophagus, stomach, small intestine, pancreas, and first half of large intestine; Sacral (S2–S4 pelvic nerves) supplies distal half of large intestine (sigmoid, rectum, anus) (0.5 M). Enhances ENS motor/secretory activity — excites gut musculature and inhibits sphincters (0.5 M).\nSympathetic (1 M): Originates from T8–L2 via celiac/mesenteric ganglia releasing noradrenaline (0.5 M). Inhibits gut motility/ENS and causes vasoconstriction, while exciting ileocecal and internal anal sphincters (0.5 M).\n(b) Prevertebral Sympathetic Ganglia Reflexes (1.5 M — 0.5 M each):\nGastrocolic reflex: Signal from stomach to remove/evacuate colonic contents (0.5 M)\nEnterogastric reflex: Signal from small intestine/colon to inhibit stomach motility and secretion (0.5 M)\nColonoileal reflex: Signal from colon to inhibit emptying of ileal contents into the colon (0.5 M)\n(c) Cholecystokinin vs. Secretin (2.5 M — 1.25 M each):\n(i) CCK: Secreted by I cells (duodenum/jejunum/ileum) (0.25 M); stimulated by fatty acids & amino acids (protein/fat) (0.25 M); any 2 actions (0.75 M — ~0.375 M each): stimulates pancreatic enzyme secretion, contracts gallbladder, relaxes sphincter of Oddi, inhibits gastric emptying/secretion, augments secretin.\n(ii) Secretin: Secreted by S cells (duodenum/jejunum/ileum) (0.25 M); stimulated by acid in duodenum (0.25 M); any 2 actions (0.75 M — ~0.375 M each): stimulates watery bicarbonate-rich pancreatic & biliary duct secretion, inhibits gastric acid secretion, inhibits gastric emptying, augments CCK enzyme action.\n---",
    "rubric": [
      {
        "id": "git_phy_l1_2_seq_2_r1",
        "label": "Complete answer covering key points of (LEC 1 — Autonomic Control, Prevertebral Reflexes & GI Hormones)",
        "marks": 6,
        "keywords": [
          "(lec 1 — autonomic c"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l1_2_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "(LEC 2 — Salivary Secretion & Temporal Bone Fracture Xerostomia)",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 35-year-old man sustains a temporal bone fracture injuring his facial nerve (CN VII) and subsequently develops severe dry mouth (xerostomia), rapid dental decay, and oral Candida albicans infection.\n(a) Describe the two-stage formation of saliva (acinar primary secretion vs. ductal modification) and state TWO (2) physiological reasons why secondary saliva is hypotonic. (2.5 M)\n(b) Explain the physiological mechanism by which temporal bone fracture with CN VII injury leads to severe xerostomia. (2 M)\n(c) Explain why xerostomia predisposes this patient to both dental caries and Candida albicans infection. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Two-Stage Saliva Formation & Reasons for Hypotonicity (2.5 M):\nStage 1 (Acini): Produce primary secretion containing ptyalin/enzymes, mucus, and electrolytes that is isotonic (similar to plasma) (0.5 M)\nStage 2 (Striated/excretory ducts): Active absorption of Na⁺ and passive absorption of Cl⁻ from lumen to plasma, while K⁺ (active) and HCO₃⁻ are secreted into the lumen (1 M)\nTwo reasons for hypotonicity (0.5 M each = 1 M): (1) Na⁺ and Cl⁻ reabsorption exceeds K⁺ and HCO₃⁻ secretion (0.5 M); (2) Duct walls are relatively impermeable to water, so H₂O cannot follow the osmotic gradient (0.5 M).\n(b) Mechanism of Xerostomia After Temporal Bone Fracture (2 M — 0.5 M per step):\nTemporal bone fracture damages CN VII (facial nerve), specifically the chorda tympani (0.5 M)\nImpairs parasympathetic innervation to the submandibular and sublingual glands (0.5 M)\nReduces acetylcholine (ACh) release from postganglionic parasympathetic neurons -> decreased activation of muscarinic receptors on acinar cells (0.5 M)\nBecause these glands contribute ~70% of resting salivary flow, dysfunction causes marked reduction in saliva volume (0.5 M).\n(c) Predisposition to Dental Caries & Candidiasis (1.5 M):\nDental caries: Reduced saliva lowers cleansing action and buffering capacity (normal pH 6–7), increasing oral acidity and promoting tooth decay/caries (0.75 M)\nCandida albicans infection: Reduced saliva decreases antimicrobial proteins (lysozyme, IgA, histatins); loss of histatins removes potent antifungal activity against Candida albicans (0.75 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "A 35-year-old man sustains a temporal bone fracture injuring his facial nerve (CN VII) and subsequently develops severe dry mouth (xerostomia), rapid dental decay, and oral Candida albicans infection.\n(a) Describe the two-stage formation of saliva (acinar primary secretion vs. ductal modification) and state TWO (2) physiological reasons why secondary saliva is hypotonic. (2.5 M)\n(b) Explain the physiological mechanism by which temporal bone fracture with CN VII injury leads to severe xerostomia. (2 M)\n(c) Explain why xerostomia predisposes this patient to both dental caries and Candida albicans infection. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Two-Stage Saliva Formation & Reasons for Hypotonicity (2.5 M):\nStage 1 (Acini): Produce primary secretion containing ptyalin/enzymes, mucus, and electrolytes that is isotonic (similar to plasma) (0.5 M)\nStage 2 (Striated/excretory ducts): Active absorption of Na⁺ and passive absorption of Cl⁻ from lumen to plasma, while K⁺ (active) and HCO₃⁻ are secreted into the lumen (1 M)\nTwo reasons for hypotonicity (0.5 M each = 1 M): (1) Na⁺ and Cl⁻ reabsorption exceeds K⁺ and HCO₃⁻ secretion (0.5 M); (2) Duct walls are relatively impermeable to water, so H₂O cannot follow the osmotic gradient (0.5 M).\n(b) Mechanism of Xerostomia After Temporal Bone Fracture (2 M — 0.5 M per step):\nTemporal bone fracture damages CN VII (facial nerve), specifically the chorda tympani (0.5 M)\nImpairs parasympathetic innervation to the submandibular and sublingual glands (0.5 M)\nReduces acetylcholine (ACh) release from postganglionic parasympathetic neurons -> decreased activation of muscarinic receptors on acinar cells (0.5 M)\nBecause these glands contribute ~70% of resting salivary flow, dysfunction causes marked reduction in saliva volume (0.5 M).\n(c) Predisposition to Dental Caries & Candidiasis (1.5 M):\nDental caries: Reduced saliva lowers cleansing action and buffering capacity (normal pH 6–7), increasing oral acidity and promoting tooth decay/caries (0.75 M)\nCandida albicans infection: Reduced saliva decreases antimicrobial proteins (lysozyme, IgA, histatins); loss of histatins removes potent antifungal activity against Candida albicans (0.75 M).\n---",
    "rubric": [
      {
        "id": "git_phy_l1_2_seq_3_r1",
        "label": "Complete answer covering key points of (LEC 2 — Salivary Secretion & Temporal Bone Fracture Xerostomia)",
        "marks": 6,
        "keywords": [
          "(lec 2 — salivary se"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l1_2_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "(LEC 2 — Mastication & Physiology of Deglutition)",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Outline the mechanism of the chewing reflex and list TWO (2) functions of mastication. (2 M)\n(b) Describe the key events of the THREE (3) sequential phases of deglutition (oral, pharyngeal, and esophageal), clearly identifying which phases are voluntary versus involuntary. (2.5 M)\n(c) State the afferent cranial nerves, medullary sensory and motor integration nuclei, and efferent cranial nerves of the pharyngeal swallowing reflex. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Chewing Reflex & Functions of Mastication (2 M):\nChewing reflex (1 M): Food in mouth stimulates oral/periodontal mechanoreceptors -> jaw opening reflex (reflex inhibition of jaw closers) -> stretches jaw-closer muscle spindles -> jaw stretch (antigravity) reflex closes mouth -> cycle repeats rhythmically (1 M)\nAny TWO (2) functions of mastication (0.5 M each = 1 M): Increases surface area of food for digestive enzymes; facilitates swallowing; reduces mechanical damage to GIT mucosa; stimulates taste and smell receptors.\n(b) Three Phases of Deglutition (2.5 M):\nOral (buccal) phase — VOLUNTARY (0.8 M): Preparatory (food chewed, mixed with saliva; jaw closed, orbicularis oris seals lips, buccinator returns food from vestibule) + Propulsive (mandible/tongue elevate against hard palate propelling bolus posteriorly; soft palate elevates to protect nasopharynx).\nPharyngeal phase — INVOLUNTARY reflex (0.9 M): Bolus stimulates oropharyngeal mechanoreceptors -> soft palate & upper constrictors seal nasopharynx -> larynx/glottis rises and epiglottis tips down to seal trachea (plus temporary apnea) -> middle/lower constrictors contract & cricopharyngeal muscle (UES) relaxes.\nEsophageal phase — INVOLUNTARY (0.8 M): Primary peristalsis carries bolus to stomach in 8–10 s (assisted by gravity); secondary peristalsis triggered by distension clears retained food; receptive relaxation of LES lets bolus enter stomach.\n(c) Swallowing Reflex Neural Arc (1.5 M):\nAfferent sensory fibers: CN V (trigeminal) and CN IX (glossopharyngeal) (0.5 M)\nMedullary integration center: Nucleus tractus solitarius (NTS) (sensory integration) and Nucleus ambiguus (NA) (motor output coordination) (0.5 M)\nEfferent motor fibers: CN V, IX, X, and XII (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Outline the mechanism of the chewing reflex and list TWO (2) functions of mastication. (2 M)\n(b) Describe the key events of the THREE (3) sequential phases of deglutition (oral, pharyngeal, and esophageal), clearly identifying which phases are voluntary versus involuntary. (2.5 M)\n(c) State the afferent cranial nerves, medullary sensory and motor integration nuclei, and efferent cranial nerves of the pharyngeal swallowing reflex. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Chewing Reflex & Functions of Mastication (2 M):\nChewing reflex (1 M): Food in mouth stimulates oral/periodontal mechanoreceptors -> jaw opening reflex (reflex inhibition of jaw closers) -> stretches jaw-closer muscle spindles -> jaw stretch (antigravity) reflex closes mouth -> cycle repeats rhythmically (1 M)\nAny TWO (2) functions of mastication (0.5 M each = 1 M): Increases surface area of food for digestive enzymes; facilitates swallowing; reduces mechanical damage to GIT mucosa; stimulates taste and smell receptors.\n(b) Three Phases of Deglutition (2.5 M):\nOral (buccal) phase — VOLUNTARY (0.8 M): Preparatory (food chewed, mixed with saliva; jaw closed, orbicularis oris seals lips, buccinator returns food from vestibule) + Propulsive (mandible/tongue elevate against hard palate propelling bolus posteriorly; soft palate elevates to protect nasopharynx).\nPharyngeal phase — INVOLUNTARY reflex (0.9 M): Bolus stimulates oropharyngeal mechanoreceptors -> soft palate & upper constrictors seal nasopharynx -> larynx/glottis rises and epiglottis tips down to seal trachea (plus temporary apnea) -> middle/lower constrictors contract & cricopharyngeal muscle (UES) relaxes.\nEsophageal phase — INVOLUNTARY (0.8 M): Primary peristalsis carries bolus to stomach in 8–10 s (assisted by gravity); secondary peristalsis triggered by distension clears retained food; receptive relaxation of LES lets bolus enter stomach.\n(c) Swallowing Reflex Neural Arc (1.5 M):\nAfferent sensory fibers: CN V (trigeminal) and CN IX (glossopharyngeal) (0.5 M)\nMedullary integration center: Nucleus tractus solitarius (NTS) (sensory integration) and Nucleus ambiguus (NA) (motor output coordination) (0.5 M)\nEfferent motor fibers: CN V, IX, X, and XII (0.5 M)\n---",
    "rubric": [
      {
        "id": "git_phy_l1_2_seq_4_r1",
        "label": "Complete answer covering key points of (LEC 2 — Mastication & Physiology of Deglutition)",
        "marks": 6,
        "keywords": [
          "(lec 2 — mastication"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l1_2_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-1-2-neural-hormonal-control-of-git-salivatio",
    "lectureTitle": "LEC 1–2: Neural & Hormonal Control of GIT, Salivation & Deglutition",
    "title": "(LEC 2 — Swallowing Disorders: Achalasia vs. GERD)",
    "sourceTag": "UiTM GIT · PHY LEC 1–2",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "In the gastroenterology clinic, Patient A presents with progressive dysphagia and a massively dilated esophagus on contrast study, while Patient B—an obese man with a hiatus hernia and chronic heartburn—now presents with difficulty swallowing solid foods.\n(a) Contrast the physiological defect of the lower esophageal sphincter (LES) in Patient A (Achalasia) versus Patient B (GERD). (2 M)\n(b) Explain the step-by-step pathophysiology by which chronic GERD in Patient B progresses to mechanical dysphagia. (2 M)\n(c) List FOUR (4) causes or risk factors of GERD and state the physiological basis of its pharmacological treatment. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) LES Defect: Achalasia vs. GERD (2 M):\nNormal baseline: LES remains tonically constricted between meals to prevent reflux, then undergoes receptive relaxation during swallowing (0.5 M)\nAchalasia (Patient A): Failure of the LES to relax satisfactorily during swallowing -> food accumulates inside esophagus -> massive esophageal dilation (0.75 M)\nGERD (Patient B): LES incompetence -> permits reflux of acidic gastric contents back into the esophagus (0.75 M)\n(b) Progression of Chronic GERD to Dysphagia (2 M — 0.5 M per step):\nChronic acid reflux causes esophagitis (repeated inflammation of esophageal mucosa) (0.5 M)\nLeads to mucosal erosions and ulcerations (0.5 M)\nUlcerations heal by fibrosis (scarring), forming esophageal strictures (narrowed lumen) (0.5 M)\nDuring the esophageal phase of swallowing, the bolus cannot pass smoothly through the narrowed segment -> mechanical obstruction / dysphagia (0.5 M)\n(c) Causes/Risk Factors of GERD & Pharmacological Treatment (2 M):\nAny FOUR (4) causes/risk factors (0.25 M each = 1 M): Hiatus hernia (upper stomach & LES move above diaphragm), eating large meals, lying down immediately after meals, overweight/obesity, pregnancy, medications (e.g., NSAIDs), spicy/fatty foods, alcohol or carbonated drinks.\nPhysiological basis of pharmacological treatment (1 M): Inhibition of gastric acid secretion using H₂ receptor blockers (0.5 M) or proton pump inhibitors (omeprazole) (0.5 M) to prevent mucosal acid injury/esophagitis.",
    "totalMarks": 6,
    "modelAnswer": "In the gastroenterology clinic, Patient A presents with progressive dysphagia and a massively dilated esophagus on contrast study, while Patient B—an obese man with a hiatus hernia and chronic heartburn—now presents with difficulty swallowing solid foods.\n(a) Contrast the physiological defect of the lower esophageal sphincter (LES) in Patient A (Achalasia) versus Patient B (GERD). (2 M)\n(b) Explain the step-by-step pathophysiology by which chronic GERD in Patient B progresses to mechanical dysphagia. (2 M)\n(c) List FOUR (4) causes or risk factors of GERD and state the physiological basis of its pharmacological treatment. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) LES Defect: Achalasia vs. GERD (2 M):\nNormal baseline: LES remains tonically constricted between meals to prevent reflux, then undergoes receptive relaxation during swallowing (0.5 M)\nAchalasia (Patient A): Failure of the LES to relax satisfactorily during swallowing -> food accumulates inside esophagus -> massive esophageal dilation (0.75 M)\nGERD (Patient B): LES incompetence -> permits reflux of acidic gastric contents back into the esophagus (0.75 M)\n(b) Progression of Chronic GERD to Dysphagia (2 M — 0.5 M per step):\nChronic acid reflux causes esophagitis (repeated inflammation of esophageal mucosa) (0.5 M)\nLeads to mucosal erosions and ulcerations (0.5 M)\nUlcerations heal by fibrosis (scarring), forming esophageal strictures (narrowed lumen) (0.5 M)\nDuring the esophageal phase of swallowing, the bolus cannot pass smoothly through the narrowed segment -> mechanical obstruction / dysphagia (0.5 M)\n(c) Causes/Risk Factors of GERD & Pharmacological Treatment (2 M):\nAny FOUR (4) causes/risk factors (0.25 M each = 1 M): Hiatus hernia (upper stomach & LES move above diaphragm), eating large meals, lying down immediately after meals, overweight/obesity, pregnancy, medications (e.g., NSAIDs), spicy/fatty foods, alcohol or carbonated drinks.\nPhysiological basis of pharmacological treatment (1 M): Inhibition of gastric acid secretion using H₂ receptor blockers (0.5 M) or proton pump inhibitors (omeprazole) (0.5 M) to prevent mucosal acid injury/esophagitis.",
    "rubric": [
      {
        "id": "git_phy_l1_2_seq_5_r1",
        "label": "Complete answer covering key points of (LEC 2 — Swallowing Disorders: Achalasia vs. GERD)",
        "marks": 6,
        "keywords": [
          "(lec 2 — swallowing "
        ]
      }
    ]
  },
  {
    "id": "git_phy_l3_4_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Gastric Mucosal Cells & Gastric Juice Composition",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the cells of the gastric mucosa and components of gastric juice:",
    "statements": [
      {
        "id": "git_phy_l3_4_mtf_1_a",
        "label": "A",
        "text": "Parietal cells in the oxyntic mucosa secrete both hydrochloric acid (HCl) and intrinsic factor, which facilitates vitamin B₁₂ absorption.",
        "isTrue": true,
        "rationale": "Parietal cells secrete HCl (activates pepsinogen, denatures proteins, kills microorganisms) and intrinsic factor (facilitates vitamin B₁₂ absorption)."
      },
      {
        "id": "git_phy_l3_4_mtf_1_b",
        "label": "B",
        "text": "Chief cells secrete alkaline mucus in response to mechanical stimulation to protect the mucosa against acid and pepsin injury.",
        "isTrue": false,
        "trapWord": "Chief cells",
        "rationale": "Mucous cells secrete alkaline mucus; chief cells secrete pepsinogen (stimulated by ACh and gastrin)."
      },
      {
        "id": "git_phy_l3_4_mtf_1_c",
        "label": "C",
        "text": "D cells secrete somatostatin in response to acid and inhibit parietal, G, and ECL cells.",
        "isTrue": true,
        "rationale": "D cells are endocrine/paracrine cells stimulated by acid to release somatostatin, providing negative feedback inhibition to parietal, G, and ECL cells."
      },
      {
        "id": "git_phy_l3_4_mtf_1_d",
        "label": "D",
        "text": "Enterochromaffin-like (ECL) cells secrete histamine in response to ACh and gastrin to stimulate parietal cells.",
        "isTrue": true,
        "rationale": "ECL cells release histamine upon stimulation by ACh and gastrin (indirect pathway), which then binds H₂ receptors on parietal cells."
      },
      {
        "id": "git_phy_l3_4_mtf_1_e",
        "label": "E",
        "text": "Gastric juice consists of approximately 90% water and 10% solid organic and inorganic substances.",
        "isTrue": false,
        "trapWord": "90% water and 10% solid",
        "rationale": "Gastric juice is composed of 99.5% water and only 0.5% solids (organic and inorganic substances)."
      }
    ]
  },
  {
    "id": "git_phy_l3_4_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Phases of Gastric Secretion, HCl Mechanism & Peptic Ulcer",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the phases of gastric secretion, HCl synthesis, and gastric mucosal defense:",
    "statements": [
      {
        "id": "git_phy_l3_4_mtf_2_a",
        "label": "A",
        "text": "The cephalic phase is purely nervous (vagus nerve) and accounts for 40% of HCl secretion and 30% of total gastric secretion.",
        "isTrue": true,
        "rationale": "Conditioned and unconditioned reflexes during the cephalic phase act via the medulla oblongata and vagus nerve, generating 40% of HCl and 30% of total gastric secretion."
      },
      {
        "id": "git_phy_l3_4_mtf_2_b",
        "label": "B",
        "text": "The gastric phase is regulated by both nervous and hormonal mechanisms and accounts for 50% of HCl secretion and 60% of total gastric secretion.",
        "isTrue": true,
        "rationale": "Distension and food bolus in the stomach activate vagal/local reflexes and gastrin release, accounting for 50% of HCl and 60% of total gastric secretion."
      },
      {
        "id": "git_phy_l3_4_mtf_2_c",
        "label": "C",
        "text": "At the basolateral membrane of the parietal cell, an ion exchanger transports Cl⁻ out into plasma in exchange for HCO₃⁻ entering the cell.",
        "isTrue": false,
        "trapWord": "Cl⁻ out... HCO₃⁻ entering",
        "rationale": "The basolateral exchanger moves HCO₃⁻ OUT into plasma (creating the alkaline tide) in exchange for Cl⁻ coming INTO the parietal cell."
      },
      {
        "id": "git_phy_l3_4_mtf_2_d",
        "label": "D",
        "text": "At the apical membrane of the parietal cell, H⁺-K⁺ ATPase drives H⁺ into the gastric lumen in exchange for K⁺ moving into the cell.",
        "isTrue": true,
        "rationale": "Primary active transport via apical H⁺-K⁺ ATPase pumps H⁺ out into the lumen in exchange for K⁺ entering the cell, while Cl⁻ exits apically to form HCl."
      },
      {
        "id": "git_phy_l3_4_mtf_2_e",
        "label": "E",
        "text": "Prostaglandins (PGE₂ and PGI₂) act as aggressive factors that damage the gastric mucosal barrier and cause peptic ulcer disease.",
        "isTrue": false,
        "trapWord": "aggressive factors",
        "rationale": "Prostaglandins (PGE₂ and PGI₂) are key protective factors that maintain and enhance the gastric mucosal defense mechanism."
      }
    ]
  },
  {
    "id": "git_phy_l3_4_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Gastric Smooth Muscle, Neural Control & Migrating Motor Complex",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding gastric smooth muscle layers, neural regulation, and inter-digestive motility:",
    "statements": [
      {
        "id": "git_phy_l3_4_mtf_3_a",
        "label": "A",
        "text": "The oblique smooth muscle layer churns and physically breaks down food and is the only muscle layer not seen in other parts of the digestive system.",
        "isTrue": true,
        "rationale": "The oblique layer is unique to the stomach and performs churning/mechanical breakdown (with thicker antral walls producing stronger contractions than the fundus)."
      },
      {
        "id": "git_phy_l3_4_mtf_3_b",
        "label": "B",
        "text": "Sympathetic nerves (T5–T10) are excitatory to the pyloric sphincter and inhibitory to nonsphincteric gastric smooth muscle.",
        "isTrue": true,
        "rationale": "Sympathetic outflow (T5–T10) contracts the pyloric sphincter and inhibits nonsphincteric gastric smooth muscle, whereas vagal parasympathetic nerves excite gastric smooth muscle."
      },
      {
        "id": "git_phy_l3_4_mtf_3_c",
        "label": "C",
        "text": "During peristalsis, excitatory motor neurons release NO and VIP orally while inhibitory motor neurons release ACh aborally.",
        "isTrue": false,
        "trapWord": "NO and VIP orally... ACh aborally",
        "rationale": "Excitatory motor neurons release ACh orally (contraction), while inhibitory motor neurons release NO and VIP aborally (relaxation)."
      },
      {
        "id": "git_phy_l3_4_mtf_3_d",
        "label": "D",
        "text": "The migrating motor complex (MMC) is a fasting motility pattern that migrates from the stomach to the distal ileum every ~90 minutes at ~5 cm/min.",
        "isTrue": true,
        "rationale": "The MMC consists of fasting peristaltic cycles propagating from stomach to distal ileum at ~5 cm/min every ~90 minutes until interrupted by a meal."
      },
      {
        "id": "git_phy_l3_4_mtf_3_e",
        "label": "E",
        "text": "Interstitial cells of Cajal (ICC) generate spontaneous electrical slow waves (BER) that trigger contraction when membrane threshold opens L-type Ca²⁺ channels.",
        "isTrue": true,
        "rationale": "ICCs are mesenchymal electrical pacemakers generating slow waves (BER); depolarization to threshold opens L-type Ca²⁺ channels, allowing Ca²⁺ entry and smooth muscle contraction."
      }
    ]
  },
  {
    "id": "git_phy_l3_4_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Fed-Pattern Motility & Factors Affecting Gastric Emptying",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding fed-pattern gastric motility and regulation of gastric emptying:",
    "statements": [
      {
        "id": "git_phy_l3_4_mtf_4_a",
        "label": "A",
        "text": "Receptive relaxation occurs during chewing and swallowing via the swallowing center, vagus nerve, and enteric release of serotonin and NO, relaxing the fundus and body.",
        "isTrue": true,
        "rationale": "Anticipation/chewing/swallowing activates the swallowing center -> vagus nerve -> enteric neurons releasing serotonin and NO -> relaxation of fundus and body as a reservoir."
      },
      {
        "id": "git_phy_l3_4_mtf_4_b",
        "label": "B",
        "text": "Solid meals empty from the stomach faster than liquid meals, and lipids empty faster than carbohydrates.",
        "isTrue": false,
        "trapWord": "Solid... faster than liquid... lipids faster than carbohydrates",
        "rationale": "Liquids empty faster than solids, and emptying order by chemical nature is carbohydrates first, protein second, and lipids last."
      },
      {
        "id": "git_phy_l3_4_mtf_4_c",
        "label": "C",
        "text": "Increased gastric volume, excessive gastric distension, gastrin secretion, and cold foods/drinks all increase the rate of gastric emptying.",
        "isTrue": true,
        "rationale": "Higher volume/distension, increased fluidity, gastrin secretion, and cold foods/drinks all enhance gastric emptying."
      },
      {
        "id": "git_phy_l3_4_mtf_4_d",
        "label": "D",
        "text": "Fat, acid, or hypertonic chyme in the duodenum delays gastric emptying via enterogastrones (CCK, secretin, VIP) and the enterogastric reflex.",
        "isTrue": true,
        "rationale": "Duodenal fat, acid, hypertonicity, or distension stimulates enterogastrones (CCK, secretin, VIP) and short/long enterogastric reflexes (↑ sympathetic, ↓ parasympathetic) to slow emptying."
      },
      {
        "id": "git_phy_l3_4_mtf_4_e",
        "label": "E",
        "text": "Gastric inhibitory peptide (GIP) strongly accelerates gastric motility and gastric emptying.",
        "isTrue": false,
        "trapWord": "strongly accelerates",
        "rationale": "GIP possibly inhibits acid secretion and has NO effect on gastric motility or emptying."
      }
    ]
  },
  {
    "id": "git_phy_l3_4_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Vomiting Reflex & Post-Gastrectomy Complications",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the physiology of vomiting and complications of gastrectomy:",
    "statements": [
      {
        "id": "git_phy_l3_4_mtf_5_a",
        "label": "A",
        "text": "The chemoreceptor trigger zone (CTZ) responds to blood-borne endogenous toxins and drugs via NK1, D₂, and 5-HT₃ receptors.",
        "isTrue": true,
        "rationale": "Blood-borne toxins/drugs activate NK1, D₂, and 5-HT₃ receptors in the CTZ, which signals the vomiting center (mACh receptors)."
      },
      {
        "id": "git_phy_l3_4_mtf_5_b",
        "label": "B",
        "text": "During emetic expulsion, the glottis remains open and the soft palate lowers to permit gastric contents to exit the mouth.",
        "isTrue": false,
        "trapWord": "glottis remains open and the soft palate lowers",
        "rationale": "During vomiting, the glottis closes (preventing aspiration) and lifting of the soft palate closes the nasopharynx."
      },
      {
        "id": "git_phy_l3_4_mtf_5_c",
        "label": "C",
        "text": "Early dumping syndrome occurs immediately after a meal when hyperosmotic chyme rapidly enters the duodenum and extracts fluid, causing hypovolemia and hypotension.",
        "isTrue": true,
        "rationale": "Hyperosmolar chyme entering the small intestine immediately causes intraluminal fluid sequestration -> decreased blood volume -> hypotension, tachycardia, bloating, and diarrhea."
      },
      {
        "id": "git_phy_l3_4_mtf_5_d",
        "label": "D",
        "text": "Late dumping syndrome occurs about 2 hours after a meal due to rapid glucose absorption, abrupt excess insulin release, and reactive hypoglycemia.",
        "isTrue": true,
        "rationale": "Rapid glucose absorption triggers sudden hyperglycemia followed by inappropriate/abrupt insulin surge -> reactive hypoglycemia ~2 hours post-meal."
      },
      {
        "id": "git_phy_l3_4_mtf_5_e",
        "label": "E",
        "text": "Long-term complications of gastrectomy include iron and vitamin B₁₂ deficiency anemia as well as osteoporosis and fracture.",
        "isTrue": true,
        "rationale": "Listed complications of gastrectomy include dumping syndrome, nausea/vomiting, iron and vitamin B₁₂ deficiency anemia, and osteoporosis/fracture."
      }
    ]
  },
  {
    "id": "git_phy_l3_4_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Indirect Pathway of Parietal Cell Stimulation",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a gastric physiology tutorial, the lecturer illustrates the indirect pathway of hydrochloric acid secretion in the oxyntic mucosa. Acetylcholine from vagal/enteric nerves and circulating gastrin both stimulate enterochromaffin-like (ECL) cells to release a potent paracrine mediator that binds H₂ receptors on neighboring parietal cells.",
    "question": "The MOST likely paracrine mediator released by ECL cells is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Histamine",
        "rationale": "ECL cells stimulated by ACh and gastrin secrete histamine, which binds H₂ receptors on parietal cells to drive HCl secretion (indirect pathway)."
      },
      {
        "letter": "B",
        "text": "Somatostatin",
        "rationale": "Somatostatin is released by D cells in response to acid and inhibits parietal, G, and ECL cells."
      },
      {
        "letter": "C",
        "text": "Pepsinogen",
        "rationale": "Pepsinogen is an exocrine zymogen secreted by chief cells to initiate protein digestion."
      },
      {
        "letter": "D",
        "text": "Intrinsic factor",
        "rationale": "Intrinsic factor is secreted by parietal cells to facilitate vitamin B₁₂ absorption."
      }
    ],
    "clinicalPearl": "Parietal cells are stimulated directly by ACh (M₃), gastrin (CCK_B), and histamine (H₂), and indirectly via ACh/gastrin stimulating ECL cells to release histamine."
  },
  {
    "id": "git_phy_l3_4_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Intracellular HCl Synthesis in Parietal Cells",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student traces the biochemical steps of gastric acid formation inside a stimulated parietal cell. After CO₂ diffuses from plasma across the basolateral membrane, a key intracellular enzyme rapidly catalyzes the combination of CO₂ and H₂O into carbonic acid (H₂CO₃), which then dissociates into H⁺ and HCO₃⁻.",
    "question": "The MOST likely enzyme catalyzing this reaction is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pepsin",
        "rationale": "Pepsin is an activated luminal proteolytic enzyme derived from chief-cell pepsinogen."
      },
      {
        "letter": "B",
        "text": "Carbonic anhydrase",
        "rationale": "Carbonic anhydrase catalyzes CO₂ + H₂O → H₂CO₃, supplying H⁺ for apical secretion and HCO₃⁻ for basolateral Cl⁻/HCO₃⁻ exchange."
      },
      {
        "letter": "C",
        "text": "Gastric lipase",
        "rationale": "Gastric lipase is a luminal enzyme in the antrum/gastric juice involved in lipid digestion."
      },
      {
        "letter": "D",
        "text": "H⁺-K⁺ ATPase",
        "rationale": "H⁺-K⁺ ATPase is the apical primary active pump that exchanges intracellular H⁺ for luminal K⁺, not the enzyme forming H₂CO₃."
      }
    ],
    "clinicalPearl": "Carbonic anhydrase generates H⁺ and HCO₃⁻ inside parietal cells; H⁺ is pumped into the lumen by H⁺-K⁺ ATPase while HCO₃⁻ enters blood in exchange for Cl⁻ (alkaline tide)."
  },
  {
    "id": "git_phy_l3_4_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Phases of Gastric Secretion",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A healthy 24-year-old volunteer eats a protein-rich meal, causing stomach wall distension and activation of mechanoreceptors, vagovagal reflexes, local enteric reflexes, and gastrin secretion. This phase generates the largest single share of gastric acid output—accounting for 50% of HCl secretion and 60% of total gastric secretion.",
    "question": "The MOST likely phase of gastric secretion occurring is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Late intestinal phase",
        "rationale": "The late intestinal phase inhibits gastric secretion when duodenal pH falls <2 or lipids enter the duodenum."
      },
      {
        "letter": "B",
        "text": "Cephalic phase",
        "rationale": "The cephalic phase is purely nervous and accounts for 40% of HCl secretion and 30% of total gastric secretion."
      },
      {
        "letter": "C",
        "text": "Gastric phase",
        "rationale": "The gastric phase (nervous + hormonal) is triggered by bolus entry/distension and accounts for 50% of HCl secretion and 60% of total gastric secretion."
      },
      {
        "letter": "D",
        "text": "Early intestinal phase",
        "rationale": "The early intestinal phase causes only a small stimulatory burst via intestinal gastrin and vagovagal reflex."
      }
    ],
    "clinicalPearl": "Memorize the acid split: Gastric phase = 50% HCl / 60% total secretion; Cephalic phase = 40% HCl / 30% total secretion."
  },
  {
    "id": "git_phy_l3_4_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Late Intestinal Phase Inhibition",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Ninety minutes after eating a fatty meal, acidic chyme with a pH below 2 and digested lipids enter the duodenum of a 30-year-old man. In response, duodenal enteroendocrine cells release hormones that enter the circulation and reduce vagal activity, markedly inhibiting further gastric acid secretion.",
    "question": "The MOST likely pair of duodenal hormones mediating this late intestinal inhibition is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Gastrin and histamine",
        "rationale": "Gastrin and histamine strongly stimulate rather than inhibit gastric acid secretion."
      },
      {
        "letter": "B",
        "text": "Acetylcholine and gastrin-releasing peptide",
        "rationale": "ACh and GRP are neural transmitters that stimulate parietal, ECL, and G cells."
      },
      {
        "letter": "C",
        "text": "Pepsinogen and intrinsic factor",
        "rationale": "Pepsinogen and intrinsic factor are luminal gastric exocrine products, not inhibitory duodenal hormones."
      },
      {
        "letter": "D",
        "text": "Secretin and cholecystokinin",
        "rationale": "In the late intestinal phase, duodenal pH <2 or lipids trigger secretin and cholecystokinin (CCK) release and local/vagal inhibitory reflexes to decrease gastric secretion."
      }
    ],
    "clinicalPearl": "Late intestinal phase (pH <2 or lipids in duodenum) halts gastric secretion via secretin, CCK, local reflexes, and reduced vagal activity."
  },
  {
    "id": "git_phy_l3_4_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Gastric Mucosal Defense & NSAID Injury",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 63-year-old woman taking daily high-dose NSAIDs for osteoarthritis develops burning epigastric pain and is diagnosed with a gastric ulcer on endoscopy. Her physician explains that NSAIDs impair the synthesis of key local protective mediators that normally maintain the mucus-bicarbonate-phospholipid barrier and mucosal blood flow.",
    "question": "The MOST likely protective mediators suppressed by NSAIDs are:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Prostaglandins (PGE₂ and PGI₂)",
        "rationale": "Prostaglandins (PGE₂ and PGI₂) are major gastric mucosal protective factors that maintain and enhance the mucus-bicarbonate barrier and mucosal blood flow; NSAIDs/aspirin act as aggressive factors by suppressing them."
      },
      {
        "letter": "B",
        "text": "Gastrin and acetylcholine",
        "rationale": "Gastrin and ACh stimulate acid secretion rather than forming the NSAID-sensitive mucosal barrier."
      },
      {
        "letter": "C",
        "text": "Secretin and VIP",
        "rationale": "Secretin and VIP are duodenal hormones inhibiting gastric secretion/motility, not the gastric mucosal lipids blocked by NSAIDs."
      },
      {
        "letter": "D",
        "text": "Hydrochloric acid and pepsin",
        "rationale": "HCl and pepsin are aggressive factors that digest mucosa when protective defenses fail."
      }
    ],
    "clinicalPearl": "Peptic ulcer occurs when aggressive factors (HCl, pepsin, H. pylori, NSAIDs) overwhelm protective factors (mucus-HCO₃⁻ barrier, tight junctions, mucosal blood flow, PGE₂/PGI₂)."
  },
  {
    "id": "git_phy_l3_4_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — Physiological Basis of Peptic Ulcer Therapy",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old man with Helicobacter pylori-negative peptic ulcer disease is prescribed omeprazole to maximally suppress gastric acid production. After absorption from the bloodstream into the acidic canaliculus of the parietal cell, the active form of omeprazole irreversibly blocks the final common step of acid secretion regardless of whether ACh, gastrin, or histamine stimulates the cell.",
    "question": "The MOST likely molecular target inhibited by omeprazole is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Carbonic anhydrase",
        "rationale": "Carbonic anhydrase generates H₂CO₃ intracellularly and is not the target of PPIs."
      },
      {
        "letter": "B",
        "text": "H⁺-K⁺ ATPase",
        "rationale": "Omeprazole is a proton pump inhibitor (PPI) that blocks the apical H⁺-K⁺ ATPase pump of parietal cells—the final common pathway for HCl secretion."
      },
      {
        "letter": "C",
        "text": "H₂ histamine receptor",
        "rationale": "H₂ receptors are blocked by H₂ receptor antagonists (e.g., ranitidine), not omeprazole."
      },
      {
        "letter": "D",
        "text": "M₃ muscarinic receptor",
        "rationale": "M₃ receptors mediate ACh binding; omeprazole acts downstream at the proton pump itself."
      }
    ],
    "clinicalPearl": "Proton pump inhibitors (e.g., omeprazole) block apical H⁺-K⁺ ATPase, whereas H₂ antagonists (e.g., ranitidine) block only the histamine-mediated pathway."
  },
  {
    "id": "git_phy_l3_4_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 3 — D Cells & Acid Negative Feedback",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Between meals, intragastric acidity rises and luminal pH falls sharply. Specialized endocrine/paracrine cells within the gastric mucosa detect this high acid concentration and release an inhibitory peptide that simultaneously suppresses parietal cells, G cells, and ECL cells to prevent mucosal autodigestion.",
    "question": "The MOST likely gastric mucosal cells mediating this negative feedback are:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "G cells",
        "rationale": "G cells secrete gastrin in response to protein products and ACh to stimulate parietal, chief, and ECL cells."
      },
      {
        "letter": "B",
        "text": "Chief cells",
        "rationale": "Chief cells secrete pepsinogen for protein digestion."
      },
      {
        "letter": "C",
        "text": "D cells",
        "rationale": "D cells are stimulated by acid to secrete somatostatin, which inhibits parietal, G, and ECL cells."
      },
      {
        "letter": "D",
        "text": "Mucous neck cells",
        "rationale": "Mucous cells secrete alkaline mucus to coat and protect the mucosal surface."
      }
    ],
    "clinicalPearl": "High gastric acid activates D cells -> somatostatin -> inhibits parietal, G, and ECL cells in a classic negative feedback loop."
  },
  {
    "id": "git_phy_l3_4_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Gastric Pacemaker Cells",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A physiology researcher records spontaneous rhythmic fluctuations in resting membrane potential—termed the basal electrical rhythm (BER) or slow waves—spreading across the gastric smooth muscle wall. When an excitatory stimulus pushes these slow waves to threshold, L-type Ca²⁺ channels open and trigger action potentials and smooth muscle contraction.",
    "question": "The MOST likely mesenchymal pacemaker cells generating these slow waves are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Parietal cells",
        "rationale": "Parietal cells are mucosal exocrine cells secreting HCl and intrinsic factor."
      },
      {
        "letter": "B",
        "text": "Schwann cells",
        "rationale": "Schwann cells myelinate peripheral axons and do not generate gastric BER slow waves."
      },
      {
        "letter": "C",
        "text": "Enterochromaffin-like cells",
        "rationale": "ECL cells are enteroendocrine cells secreting histamine for acid secretion, not electrical pacemakers."
      },
      {
        "letter": "D",
        "text": "Interstitial cells of Cajal",
        "rationale": "Interstitial cells of Cajal (ICC) are mesenchymal electrical pacemakers within the GIT muscle layers that generate spontaneous slow waves (BER) conducted via gap junctions to smooth muscle cells."
      }
    ],
    "clinicalPearl": "Interstitial cells of Cajal (ICC) generate slow waves (BER); contraction occurs only when excitatory input pushes BER above threshold to open L-type Ca²⁺ channels. # SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "git_phy_l3_4_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Migrating Motor Complex Phase III",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A healthy fasted volunteer undergoes gastrointestinal motility recording 5 hours after his last meal. Following a quiet period without contractions and a period of irregular spikes, the tracing displays a vigorous burst of regular spike potentials and strong peristaltic contractions propagating from the stomach to the distal ileum at ~5 cm/min.",
    "question": "The MOST likely phase of the migrating motor complex (MMC) recorded is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Phase III",
        "rationale": "Phase III of the MMC is characterized by regular spike potentials and vigorous peristaltic contractions migrating from the stomach to the distal ileum (~90-minute cycle)."
      },
      {
        "letter": "B",
        "text": "Fed-pattern accommodation",
        "rationale": "Fed-pattern accommodation occurs after meal ingestion and immediately interrupts the fasting MMC."
      },
      {
        "letter": "C",
        "text": "Phase I",
        "rationale": "Phase I of the MMC is a quiescent period with no spike potentials and no contractions."
      },
      {
        "letter": "D",
        "text": "Phase II",
        "rationale": "Phase II exhibits irregular spike potentials and intermittent contractions rather than regular vigorous bursts."
      }
    ],
    "clinicalPearl": "Fasting MMC phases: Phase I = no spikes/contractions; Phase II = irregular spikes/contractions; Phase III = regular spikes/strong sweeping contractions (~90 min cycle)."
  },
  {
    "id": "git_phy_l3_4_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Gastric Accommodation Reflex",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "As a food bolus arrives inside the stomach of a 22-year-old woman, gastric stretch receptors are activated and send signals via vagal afferents to the medulla. Vagal efferents then activate inhibitory enteric neurons to relax the smooth muscle of the fundus and body so the stomach can store the meal without a steep rise in intragastric pressure.",
    "question": "The MOST accurate term for this motility pattern is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Receptive relaxation",
        "rationale": "Receptive relaxation occurs earlier during anticipation, chewing, and swallowing (via the swallowing center and vagus nerve) before the bolus distends the stomach."
      },
      {
        "letter": "B",
        "text": "Gastric accommodation (adaptive relaxation)",
        "rationale": "Gastric accommodation (adaptive relaxation) is triggered when the bolus reaches the stomach, activating stretch receptors → vagal afferents → medulla → vagal efferents → inhibitory enteric neurons → relaxation of fundus and body."
      },
      {
        "letter": "C",
        "text": "Migrating motor complex",
        "rationale": "MMC is a fasting inter-digestive motility pattern halted by meal ingestion."
      },
      {
        "letter": "D",
        "text": "Retropulsion",
        "rationale": "Retropulsion is antral back-and-forth churning against a partially open pyloric valve during digestion."
      }
    ],
    "clinicalPearl": "Receptive relaxation = triggered by chewing/swallowing (swallowing center); Gastric accommodation = triggered by food reaching the stomach (stretch receptors -> vagovagal reflex)."
  },
  {
    "id": "git_phy_l3_4_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Antral Peristalsis: Retropulsion",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During digestion of a solid meal, vigorous peristaltic waves sweep across the thick-walled gastric antrum toward a pyloric valve that is only slightly open. While a tiny volume of liquefied chyme squirts into the duodenum, the remaining larger solid particles are propelled backward into the stomach in a back-and-forth pumping action for further grinding.",
    "question": "The MOST accurate name for this specific peristaltic mechanism is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Propulsion",
        "rationale": "Propulsion is the initial forward peristaltic wave moving food toward a closed pyloric valve."
      },
      {
        "letter": "B",
        "text": "Gastric accommodation",
        "rationale": "Gastric accommodation relaxes the fundus/body reservoir as food distends the stomach."
      },
      {
        "letter": "C",
        "text": "Retropulsion",
        "rationale": "Retropulsion occurs when the pyloric valve is slightly open, allowing only a small amount of chyme into the duodenum while pumping larger particles backward into the stomach for thorough mixing and sieving."
      },
      {
        "letter": "D",
        "text": "Receptive relaxation",
        "rationale": "Receptive relaxation relaxes the proximal stomach (fundus/body) during swallowing."
      }
    ],
    "clinicalPearl": "Antral peristalsis progresses through propulsion (pylorus closed) -> grinding (stronger wave, pylorus closed) -> retropulsion (pylorus slightly open, back-and-forth sieving)."
  },
  {
    "id": "git_phy_l3_4_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Chemical Nature & Gastric Emptying Rate",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A clinical nutritionist compares gastric retention curves in a healthy volunteer given three equal-volume meals on separate days: a pure carbohydrate meal, a pure protein meal, and a pure fatty (lipid) meal. One meal triggers strong duodenal enterogastrone release and remains in the stomach significantly longer than the other two.",
    "question": "The MOST likely meal remaining in the stomach the longest is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Cold liquid meal",
        "rationale": "Both liquid consistency and cold temperature accelerate rather than delay gastric emptying."
      },
      {
        "letter": "B",
        "text": "Carbohydrate meal",
        "rationale": "Carbohydrates are the first macronutrient to empty from the stomach."
      },
      {
        "letter": "C",
        "text": "Protein meal",
        "rationale": "Protein empties at an intermediate rate—slower than carbohydrates but faster than lipids."
      },
      {
        "letter": "D",
        "text": "Fatty (lipid) meal",
        "rationale": "By chemical nature, carbohydrates empty fastest, followed by protein, and lipids (fats) leave the stomach last due to strong CCK/enterogastrone and enterogastric reflex inhibition."
      }
    ],
    "clinicalPearl": "Gastric emptying speed: Liquids > Solids and Carbohydrates > Protein > Lipids (fats stay in the stomach longest)."
  },
  {
    "id": "git_phy_l3_4_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Vomiting Reflex & Motion Sickness",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 25-year-old passenger develops severe nausea and vomiting during a rough ferry ride. The physician explains that abnormal motion stimulates the inner ear labyrinth, which relays signals to the vestibular nuclei before activating the brainstem vomiting center.",
    "question": "The MOST important receptors mediating emetic signaling at the vestibular nuclei are:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "H₁ and mACh receptors",
        "rationale": "Motion sickness stimulates the labyrinth → vestibular nuclei, which mediate input via histamine H₁ and muscarinic acetylcholine (mACh) receptors."
      },
      {
        "letter": "B",
        "text": "NK1 and D₂ receptors",
        "rationale": "NK1, D₂, and 5-HT₃ receptors mediate blood-borne drug/toxin signaling at the chemoreceptor trigger zone (CTZ), not the vestibular nuclei."
      },
      {
        "letter": "C",
        "text": "5-HT₃ and CCK_B receptors",
        "rationale": "5-HT₃ acts in the CTZ and visceral afferents; CCK_B is the gastrin receptor on parietal/ECL cells."
      },
      {
        "letter": "D",
        "text": "H₂ and M₃ receptors",
        "rationale": "H₂ and M₃ are parietal cell receptors regulating gastric acid secretion, not vestibular motion sickness receptors."
      }
    ],
    "clinicalPearl": "Emetic receptor map: Vestibular nuclei (motion sickness) = H₁ & mACh; CTZ (toxins/drugs) = NK1, D₂ & 5-HT₃; Vomiting center = mACh."
  },
  {
    "id": "git_phy_l3_4_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Early Dumping Syndrome",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man who underwent partial gastrectomy with Roux-en-Y reconstruction reports that immediately after eating a meal, he experiences abdominal cramping, bloating, diarrhea, sweating, tachycardia, and lightheadedness with a drop in blood pressure.",
    "question": "The MOST likely primary physiological mechanism causing these immediate post-meal symptoms is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Delayed gastric emptying due to pyloric stenosis",
        "rationale": "Dumping syndrome results from abnormally rapid—not delayed—gastric emptying."
      },
      {
        "letter": "B",
        "text": "Intraluminal fluid shift caused by hyperosmotic chyme",
        "rationale": "Early dumping syndrome occurs immediately after a meal when rapid, unregulated emptying delivers hyperosmotic chyme into the duodenum/jejunum, rapidly drawing fluid into the lumen → hypovolemia, hypotension, tachycardia, and GI cramping/diarrhea."
      },
      {
        "letter": "C",
        "text": "Excessive gastrin-driven hydrochloric acid secretion",
        "rationale": "Excess acid secretion is not the mechanism of post-gastrectomy early dumping vasomotor/hypovolemic symptoms."
      },
      {
        "letter": "D",
        "text": "Reactive hypoglycemia caused by delayed excess insulin",
        "rationale": "Reactive hypoglycemia from abrupt insulin release causes late dumping syndrome (~2 hours after a meal), not immediate symptoms."
      }
    ],
    "clinicalPearl": "Early dumping (immediate post-meal) = hyperosmolar chyme pulls fluid into gut lumen -> hypovolemia, hypotension, tachycardia, cramping, diarrhea."
  },
  {
    "id": "git_phy_l3_4_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "LEC 4 — Late Dumping Syndrome",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Two hours after consuming a sweet dessert and sweetened tea, a 46-year-old woman who previously had a gastrectomy develops sudden sweating, palpitations, tremor, and dizziness relieved by glucose intake. Her surgeon explains that unregulated entry of sugary chyme into the small intestine triggered an abnormal metabolic cascade.",
    "question": "The MOST likely physiological mechanism explaining her symptoms 2 hours post-meal is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Vagal stimulation causing excessive somatostatin release",
        "rationale": "Somatostatin inhibits insulin/gastrin and does not cause post-gastrectomy reactive hypoglycemia."
      },
      {
        "letter": "B",
        "text": "Hyperosmolar intraluminal fluid sequestration causing acute hypovolemia",
        "rationale": "Hyperosmolar fluid sequestration and hypovolemia explain early dumping immediately after eating."
      },
      {
        "letter": "C",
        "text": "Rapid glucose absorption triggering abrupt insulin surge and reactive hypoglycemia",
        "rationale": "Late dumping syndrome (~2 hours post-meal) results from rapid entry of sugary chyme → rapid intestinal glucose absorption → sudden hyperglycemia → abrupt/inappropriate insulin surge → reactive hypoglycemia."
      },
      {
        "letter": "D",
        "text": "Loss of intrinsic factor causing acute vitamin B₁₂ deficiency",
        "rationale": "Vitamin B₁₂ deficiency anemia is a chronic long-term complication of gastrectomy, not an acute 2-hour postprandial hypoglycemic episode."
      }
    ],
    "clinicalPearl": "Late dumping (~2 hours post-meal) = rapid glucose absorption -> hyperglycemia -> abrupt excess insulin -> reactive hypoglycemia. ---"
  },
  {
    "id": "git_phy_l3_4_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "(LEC 3 — Gastric Mucosal Cells & Mechanism of HCl Secretion)",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List FOUR (4) secretory cell types of the gastric mucosa, stating the product secreted and primary physiological function of each. (2 M)\n(b) Outline the step-by-step cellular mechanism of hydrochloric acid (HCl) synthesis and secretion by a parietal cell, from CO₂ entry to luminal HCl formation. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Four Gastric Secretory Cells, Products & Functions (2 M — 0.5 M each for any 4):\nMucous cells: Alkaline mucus — protects mucosa against mechanical, pepsin, and acid injury (0.5 M)\nChief cells: Pepsinogen — when activated to pepsin, initiates protein digestion (0.5 M)\nParietal cells: HCl (activates pepsinogen, denatures proteins, kills microorganisms) and intrinsic factor (facilitates vitamin B₁₂ absorption) (0.5 M)\nECL cells: Histamine — stimulates parietal cells (0.5 M)\nG cells: Gastrin — stimulates parietal, chief, and ECL cells (0.5 M)\nD cells: Somatostatin — inhibits parietal, G, and ECL cells (0.5 M)\n(b) Step-by-Step HCl Synthesis & Secretion in Parietal Cells (4 M — 0.5 M per step × 8):\n1. CO₂ from the bloodstream diffuses into the parietal cell across the basolateral membrane (0.5 M)\n2. Carbonic anhydrase catalyzes CO₂ + H₂O → H₂CO₃ (carbonic acid) (0.5 M)\n3. H₂CO₃ dissociates into H⁺ and HCO₃⁻ (0.5 M)\n4. Basolateral Cl⁻/HCO₃⁻ exchanger (secondary active/exchanger) transports HCO₃⁻ out into plasma (alkaline tide) in exchange for Cl⁻ entering the parietal cell (0.5 M)\n5. Apical H⁺-K⁺ ATPase (primary active transport) is activated at the canalicular membrane (0.5 M)\n6. H⁺ is pumped out into the gastric lumen in exchange for K⁺ moving into the parietal cell (0.5 M)\n7. Cl⁻ passes across the apical membrane into the canaliculi (0.5 M)\n8. H⁺ and Cl⁻ combine in the lumen/canaliculi to form HCl, passing into the gastric gland lumen (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) List FOUR (4) secretory cell types of the gastric mucosa, stating the product secreted and primary physiological function of each. (2 M)\n(b) Outline the step-by-step cellular mechanism of hydrochloric acid (HCl) synthesis and secretion by a parietal cell, from CO₂ entry to luminal HCl formation. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Four Gastric Secretory Cells, Products & Functions (2 M — 0.5 M each for any 4):\nMucous cells: Alkaline mucus — protects mucosa against mechanical, pepsin, and acid injury (0.5 M)\nChief cells: Pepsinogen — when activated to pepsin, initiates protein digestion (0.5 M)\nParietal cells: HCl (activates pepsinogen, denatures proteins, kills microorganisms) and intrinsic factor (facilitates vitamin B₁₂ absorption) (0.5 M)\nECL cells: Histamine — stimulates parietal cells (0.5 M)\nG cells: Gastrin — stimulates parietal, chief, and ECL cells (0.5 M)\nD cells: Somatostatin — inhibits parietal, G, and ECL cells (0.5 M)\n(b) Step-by-Step HCl Synthesis & Secretion in Parietal Cells (4 M — 0.5 M per step × 8):\n1. CO₂ from the bloodstream diffuses into the parietal cell across the basolateral membrane (0.5 M)\n2. Carbonic anhydrase catalyzes CO₂ + H₂O → H₂CO₃ (carbonic acid) (0.5 M)\n3. H₂CO₃ dissociates into H⁺ and HCO₃⁻ (0.5 M)\n4. Basolateral Cl⁻/HCO₃⁻ exchanger (secondary active/exchanger) transports HCO₃⁻ out into plasma (alkaline tide) in exchange for Cl⁻ entering the parietal cell (0.5 M)\n5. Apical H⁺-K⁺ ATPase (primary active transport) is activated at the canalicular membrane (0.5 M)\n6. H⁺ is pumped out into the gastric lumen in exchange for K⁺ moving into the parietal cell (0.5 M)\n7. Cl⁻ passes across the apical membrane into the canaliculi (0.5 M)\n8. H⁺ and Cl⁻ combine in the lumen/canaliculi to form HCl, passing into the gastric gland lumen (0.5 M)\n---",
    "rubric": [
      {
        "id": "git_phy_l3_4_seq_1_r1",
        "label": "Complete answer covering key points of (LEC 3 — Gastric Mucosal Cells & Mechanism of HCl Secretion)",
        "marks": 6,
        "keywords": [
          "(lec 3 — gastric muc"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l3_4_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "(LEC 3 — Phases of Gastric Secretion & Peptic Ulcer Disease)",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 55-year-old man with rheumatoid arthritis taking chronic NSAIDs presents with burning epigastric pain and is endoscopically diagnosed with a gastric ulcer.\n(a) Compare the three phases of gastric secretion (cephalic, gastric, and intestinal) in terms of primary regulatory control (nervous vs. hormonal) and net effect on gastric secretion. (2 M)\n(b) List FOUR (4) protective factors of the gastric mucosa and TWO (2) aggressive factors contributing to peptic ulcer disease. (2 M)\n(c) Outline the physiological basis of the THREE (3) main treatment strategies for peptic ulcer disease, naming two classes of anti-secretory drugs and their specific targets. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Phases of Gastric Secretion (2 M):\nCephalic phase: Purely nervous (vagus nerve — conditioned/unconditioned reflexes) -> stimulates secretion (40% HCl, 30% total) (0.65 M)\nGastric phase: Nervous (vagal + local enteric) AND hormonal (gastrin) -> stimulates secretion (50% HCl, 60% total) (0.7 M)\nIntestinal phase: Mostly hormonal (early brief stimulation via intestinal gastrin; late dominant inhibition via secretin, CCK, somatostatin, GIP, VIP & reduced vagal activity when pH <2 or lipids enter duodenum) (0.65 M)\n(b) Protective vs. Aggressive Factors (2 M):\nProtective factors (any 4 × 0.25 M = 1 M): Mucus-bicarbonate-phospholipid layer, epithelial tight junctions, continuous mucosal cell regeneration (progenitor cells/TGF-α/IGF-1), alkaline tide, sufficient mucosal blood flow (NO/prostaglandins), dense primary afferent submucosal vascular plexus, prostaglandins (PGE₂ and PGI₂).\nAggressive factors (any 2 × 0.5 M = 1 M): Helicobacter pylori, gastric acid (HCl), pepsin, NSAIDs and aspirin, Zollinger-Ellison syndrome, inflammatory reaction, delayed gastric emptying, smoking/alcohol.\n(c) Physiological Basis of Treatment (2 M):\n1. Antibiotics to eradicate H. pylori infection (0.5 M)\n2. Avoidance/cessation of NSAIDs (restoring protective prostaglandins) (0.5 M)\n3. Anti-secretory therapy to reduce acid secretion (1 M):\nProton pump inhibitors (PPIs, e.g., omeprazole) blocking apical H⁺-K⁺ ATPase (0.5 M)\nH₂ receptor antagonists (e.g., ranitidine) blocking parietal H₂ histamine receptors (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "A 55-year-old man with rheumatoid arthritis taking chronic NSAIDs presents with burning epigastric pain and is endoscopically diagnosed with a gastric ulcer.\n(a) Compare the three phases of gastric secretion (cephalic, gastric, and intestinal) in terms of primary regulatory control (nervous vs. hormonal) and net effect on gastric secretion. (2 M)\n(b) List FOUR (4) protective factors of the gastric mucosa and TWO (2) aggressive factors contributing to peptic ulcer disease. (2 M)\n(c) Outline the physiological basis of the THREE (3) main treatment strategies for peptic ulcer disease, naming two classes of anti-secretory drugs and their specific targets. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Phases of Gastric Secretion (2 M):\nCephalic phase: Purely nervous (vagus nerve — conditioned/unconditioned reflexes) -> stimulates secretion (40% HCl, 30% total) (0.65 M)\nGastric phase: Nervous (vagal + local enteric) AND hormonal (gastrin) -> stimulates secretion (50% HCl, 60% total) (0.7 M)\nIntestinal phase: Mostly hormonal (early brief stimulation via intestinal gastrin; late dominant inhibition via secretin, CCK, somatostatin, GIP, VIP & reduced vagal activity when pH <2 or lipids enter duodenum) (0.65 M)\n(b) Protective vs. Aggressive Factors (2 M):\nProtective factors (any 4 × 0.25 M = 1 M): Mucus-bicarbonate-phospholipid layer, epithelial tight junctions, continuous mucosal cell regeneration (progenitor cells/TGF-α/IGF-1), alkaline tide, sufficient mucosal blood flow (NO/prostaglandins), dense primary afferent submucosal vascular plexus, prostaglandins (PGE₂ and PGI₂).\nAggressive factors (any 2 × 0.5 M = 1 M): Helicobacter pylori, gastric acid (HCl), pepsin, NSAIDs and aspirin, Zollinger-Ellison syndrome, inflammatory reaction, delayed gastric emptying, smoking/alcohol.\n(c) Physiological Basis of Treatment (2 M):\n1. Antibiotics to eradicate H. pylori infection (0.5 M)\n2. Avoidance/cessation of NSAIDs (restoring protective prostaglandins) (0.5 M)\n3. Anti-secretory therapy to reduce acid secretion (1 M):\nProton pump inhibitors (PPIs, e.g., omeprazole) blocking apical H⁺-K⁺ ATPase (0.5 M)\nH₂ receptor antagonists (e.g., ranitidine) blocking parietal H₂ histamine receptors (0.5 M)\n---",
    "rubric": [
      {
        "id": "git_phy_l3_4_seq_2_r1",
        "label": "Complete answer covering key points of (LEC 3 — Phases of Gastric Secretion & Peptic Ulcer Disease)",
        "marks": 6,
        "keywords": [
          "(lec 3 — phases of g"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l3_4_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "(LEC 4 — Gastric Pacemakers, Motility Patterns & Gastric Emptying)",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain how Interstitial Cells of Cajal (ICC) initiate gastric smooth muscle contraction via slow waves (basal electrical rhythm). (2 M)\n(b) Differentiate the fasting gastric motility pattern (MMC, naming its three phases) from the four events of fed-pattern gastric motility. (2 M)\n(c) State whether each of the following four factors increases or decreases the rate of gastric emptying: (i) Liquid meal, (ii) Fat, acid, or hypertonic chyme in the duodenum, (iii) Gastrin secretion, and (iv) Intense pain. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) ICC Slow-Wave Contraction Mechanism (2 M — 0.5 M per step):\nICCs are mesenchymal electrical pacemakers in GIT muscle layers generating spontaneous electrical slow waves (BER) (0.5 M)\nSlow waves spread to adjacent smooth muscle cells via gap junctions (0.5 M)\nWhen excitatory input depolarizes membrane potential to threshold, action potentials fire and L-type Ca²⁺ channels open (0.5 M)\nCa²⁺ influx into smooth muscle cells triggers smooth muscle contraction (0.5 M)\n(b) Fasting MMC vs. Fed-Pattern Motility (2 M):\nFasting pattern — Migrating Motor Complex (MMC) migrating stomach to distal ileum (~90 min): Phase I (no spikes/no contractions), Phase II (irregular spikes/contractions), Phase III (regular spikes/strong peristaltic contractions) (1 M)\nFed-pattern motility (4 events × 0.25 M = 1 M): 1. Receptive relaxation, 2. Gastric accommodation, 3. Peristalsis (propulsion, grinding, retropulsion), 4. Gastric emptying.\n(c) Factors Affecting Gastric Emptying (2 M — 0.5 M each):\n(i) Liquid meal: Increases gastric emptying (0.5 M)\n(ii) Fat, acid, or hypertonic chyme in duodenum: Decreases gastric emptying (via CCK/secretin/VIP & enterogastric reflex) (0.5 M)\n(iii) Gastrin secretion: Increases gastric emptying (0.5 M)\n(iv) Intense pain: Decreases gastric emptying (via increased sympathetic activity) (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Explain how Interstitial Cells of Cajal (ICC) initiate gastric smooth muscle contraction via slow waves (basal electrical rhythm). (2 M)\n(b) Differentiate the fasting gastric motility pattern (MMC, naming its three phases) from the four events of fed-pattern gastric motility. (2 M)\n(c) State whether each of the following four factors increases or decreases the rate of gastric emptying: (i) Liquid meal, (ii) Fat, acid, or hypertonic chyme in the duodenum, (iii) Gastrin secretion, and (iv) Intense pain. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) ICC Slow-Wave Contraction Mechanism (2 M — 0.5 M per step):\nICCs are mesenchymal electrical pacemakers in GIT muscle layers generating spontaneous electrical slow waves (BER) (0.5 M)\nSlow waves spread to adjacent smooth muscle cells via gap junctions (0.5 M)\nWhen excitatory input depolarizes membrane potential to threshold, action potentials fire and L-type Ca²⁺ channels open (0.5 M)\nCa²⁺ influx into smooth muscle cells triggers smooth muscle contraction (0.5 M)\n(b) Fasting MMC vs. Fed-Pattern Motility (2 M):\nFasting pattern — Migrating Motor Complex (MMC) migrating stomach to distal ileum (~90 min): Phase I (no spikes/no contractions), Phase II (irregular spikes/contractions), Phase III (regular spikes/strong peristaltic contractions) (1 M)\nFed-pattern motility (4 events × 0.25 M = 1 M): 1. Receptive relaxation, 2. Gastric accommodation, 3. Peristalsis (propulsion, grinding, retropulsion), 4. Gastric emptying.\n(c) Factors Affecting Gastric Emptying (2 M — 0.5 M each):\n(i) Liquid meal: Increases gastric emptying (0.5 M)\n(ii) Fat, acid, or hypertonic chyme in duodenum: Decreases gastric emptying (via CCK/secretin/VIP & enterogastric reflex) (0.5 M)\n(iii) Gastrin secretion: Increases gastric emptying (0.5 M)\n(iv) Intense pain: Decreases gastric emptying (via increased sympathetic activity) (0.5 M)\n---",
    "rubric": [
      {
        "id": "git_phy_l3_4_seq_3_r1",
        "label": "Complete answer covering key points of (LEC 4 — Gastric Pacemakers, Motility Patterns & Gastric Emptying)",
        "marks": 6,
        "keywords": [
          "(lec 4 — gastric pac"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l3_4_seq_4",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "(LEC 4 — Physiological Basis of the Vomiting Reflex)",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "In the oncology ward, Patient A experiences severe vomiting triggered by cytotoxic chemotherapy drugs, while in the clinic, Patient B reports recurrent vomiting triggered by boat travel (motion sickness).\n(a) Identify the primary CNS input center and specific neurotransmitter receptors involved in (i) Patient A (drug/toxin-induced vomiting) and (ii) Patient B (motion sickness). (2 M)\n(b) Outline SIX (6) coordinated mechanical/physiological events in the sequence of vomiting that expel gastric contents while protecting the airway and nasopharynx. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) CNS Input Centers & Receptors (2 M):\n(i) Patient A (blood-borne drugs/toxins): Chemoreceptor trigger zone (CTZ) (0.5 M) mediated by NK1, D₂, and 5-HT₃ receptors (0.5 M)\n(ii) Patient B (motion sickness): Labyrinth → Vestibular nuclei (0.5 M) mediated by H₁ and mACh receptors (0.5 M)\n(b) Coordinated Sequence of Emetic Events (4 M — any 6 key events, ~0.65–0.7 M each; award 4 M for 6 accurate steps):\n1. Reverse peristalsis waves force contents from ileum toward duodenum + pyloric sphincter relaxation\n2. Deep breath is taken\n3. Glottis closes (protects airway from aspiration)\n4. Hyoid bone and larynx rise to open the upper esophageal sphincter (UES)\n5. Soft palate lifts to close the nasopharynx\n6. Diaphragm contracts (increasing intra-abdominal pressure and decreasing intrathoracic pressure)\n7. Abdominal muscles contract forcefully\n8. Lower esophageal sphincter (LES) relaxes -> expulsion of gastric contents through esophagus and mouth.\n---",
    "totalMarks": 6,
    "modelAnswer": "In the oncology ward, Patient A experiences severe vomiting triggered by cytotoxic chemotherapy drugs, while in the clinic, Patient B reports recurrent vomiting triggered by boat travel (motion sickness).\n(a) Identify the primary CNS input center and specific neurotransmitter receptors involved in (i) Patient A (drug/toxin-induced vomiting) and (ii) Patient B (motion sickness). (2 M)\n(b) Outline SIX (6) coordinated mechanical/physiological events in the sequence of vomiting that expel gastric contents while protecting the airway and nasopharynx. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) CNS Input Centers & Receptors (2 M):\n(i) Patient A (blood-borne drugs/toxins): Chemoreceptor trigger zone (CTZ) (0.5 M) mediated by NK1, D₂, and 5-HT₃ receptors (0.5 M)\n(ii) Patient B (motion sickness): Labyrinth → Vestibular nuclei (0.5 M) mediated by H₁ and mACh receptors (0.5 M)\n(b) Coordinated Sequence of Emetic Events (4 M — any 6 key events, ~0.65–0.7 M each; award 4 M for 6 accurate steps):\n1. Reverse peristalsis waves force contents from ileum toward duodenum + pyloric sphincter relaxation\n2. Deep breath is taken\n3. Glottis closes (protects airway from aspiration)\n4. Hyoid bone and larynx rise to open the upper esophageal sphincter (UES)\n5. Soft palate lifts to close the nasopharynx\n6. Diaphragm contracts (increasing intra-abdominal pressure and decreasing intrathoracic pressure)\n7. Abdominal muscles contract forcefully\n8. Lower esophageal sphincter (LES) relaxes -> expulsion of gastric contents through esophagus and mouth.\n---",
    "rubric": [
      {
        "id": "git_phy_l3_4_seq_4_r1",
        "label": "Complete answer covering key points of (LEC 4 — Physiological Basis of the Vomiting Reflex)",
        "marks": 6,
        "keywords": [
          "(lec 4 — physiologic"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l3_4_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-3-4-gastric-secretion-gastric-motility-vomit",
    "lectureTitle": "LEC 3–4: Gastric Secretion, Gastric Motility, Vomiting & Gastrectomy",
    "title": "(LEC 4 — Post-Gastrectomy Complications & Dumping Syndrome)",
    "sourceTag": "UiTM GIT · PHY LEC 3–4",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 48-year-old woman who underwent partial gastrectomy with gastrojejunostomy develops sweating, palpitations, hypotension, abdominal cramps, and diarrhea immediately after eating, as well as dizziness and tremor 2 hours after sugary meals.\n(a) List FOUR (4) complications of gastrectomy. (2 M)\n(b) Compare early dumping syndrome and late dumping syndrome with respect to: (i) Timing after a meal, (ii) Underlying physiological mechanism, and (iii) Key clinical manifestations. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Complications of Gastrectomy (2 M — 0.5 M each):\n1. Dumping syndrome (0.5 M)\n2. Nausea and vomiting (0.5 M)\n3. Anemia — iron deficiency and vitamin B₁₂ deficiency (0.5 M)\n4. Osteoporosis and fracture (0.5 M)\n(b) Early vs. Late Dumping Syndrome (4 M — 2 M each):\nEarly Dumping Syndrome (2 M):\nTiming: Immediately after a meal (0.5 M)\nMechanism: Rapid, unregulated emptying of hyperosmotic chyme into duodenum/jejunum rapidly extracts fluid into gut lumen (intraluminal fluid sequestration) -> decreased blood volume (hypovolemia) + inappropriate gut hormone release (1 M)\nManifestations: Hypotension, tachycardia (fast heart rate), sweating, bloating, abdominal pain/cramping, nausea/vomiting, diarrhea (0.5 M)\nLate Dumping Syndrome (2 M):\nTiming: ~2 hours after a meal (0.5 M)\nMechanism: Rapid entry of sugary chyme into intestine -> rapid glucose absorption -> sudden hyperglycemia -> abrupt/inappropriate insulin surge -> reactive hypoglycemia (1 M)\nManifestations: Hypoglycemic vasomotor symptoms (sweating, palpitations/fast heart rate, dizziness/tremor, weakness) (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "A 48-year-old woman who underwent partial gastrectomy with gastrojejunostomy develops sweating, palpitations, hypotension, abdominal cramps, and diarrhea immediately after eating, as well as dizziness and tremor 2 hours after sugary meals.\n(a) List FOUR (4) complications of gastrectomy. (2 M)\n(b) Compare early dumping syndrome and late dumping syndrome with respect to: (i) Timing after a meal, (ii) Underlying physiological mechanism, and (iii) Key clinical manifestations. (4 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Complications of Gastrectomy (2 M — 0.5 M each):\n1. Dumping syndrome (0.5 M)\n2. Nausea and vomiting (0.5 M)\n3. Anemia — iron deficiency and vitamin B₁₂ deficiency (0.5 M)\n4. Osteoporosis and fracture (0.5 M)\n(b) Early vs. Late Dumping Syndrome (4 M — 2 M each):\nEarly Dumping Syndrome (2 M):\nTiming: Immediately after a meal (0.5 M)\nMechanism: Rapid, unregulated emptying of hyperosmotic chyme into duodenum/jejunum rapidly extracts fluid into gut lumen (intraluminal fluid sequestration) -> decreased blood volume (hypovolemia) + inappropriate gut hormone release (1 M)\nManifestations: Hypotension, tachycardia (fast heart rate), sweating, bloating, abdominal pain/cramping, nausea/vomiting, diarrhea (0.5 M)\nLate Dumping Syndrome (2 M):\nTiming: ~2 hours after a meal (0.5 M)\nMechanism: Rapid entry of sugary chyme into intestine -> rapid glucose absorption -> sudden hyperglycemia -> abrupt/inappropriate insulin surge -> reactive hypoglycemia (1 M)\nManifestations: Hypoglycemic vasomotor symptoms (sweating, palpitations/fast heart rate, dizziness/tremor, weakness) (0.5 M)",
    "rubric": [
      {
        "id": "git_phy_l3_4_seq_5_r1",
        "label": "Complete answer covering key points of (LEC 4 — Post-Gastrectomy Complications & Dumping Syndrome)",
        "marks": 6,
        "keywords": [
          "(lec 4 — post-gastre"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l5_6_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Small Intestine Structure, Smooth Muscle & Motility",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding small intestinal structure, GIT smooth muscle, and intestinal motility:",
    "statements": [
      {
        "id": "git_phy_l5_6_mtf_1_a",
        "label": "A",
        "text": "Microvilli increase the absorptive surface area of the small intestine by 600-fold to approximately 200 m².",
        "isTrue": true,
        "rationale": "Surface area expands from a smooth cylinder (0.33 m²) via circular folds/plicae (3×, 1 m²), villi (30×, 10 m²), and microvilli (600×, 200 m²)."
      },
      {
        "id": "git_phy_l5_6_mtf_1_b",
        "label": "B",
        "text": "Unitary smooth muscle in the stomach and intestine contracts spontaneously in response to stretch, whereas multiunit smooth muscle in the esophagus and gallbladder contracts in response to neural input rather than stretch.",
        "isTrue": true,
        "rationale": "Unitary (visceral/syncytial) smooth muscle is electrically coupled by gap junctions and stretch-responsive; multiunit fibers work independently under single-nerve control."
      },
      {
        "id": "git_phy_l5_6_mtf_1_c",
        "label": "C",
        "text": "During intestinal peristalsis, contraction behind the bolus is mediated by NO and VIP, whereas relaxation ahead of the bolus is mediated by substance P and ACh.",
        "isTrue": false,
        "trapWord": "NO and VIP... substance P and ACh",
        "rationale": "Contraction behind the bolus is mediated by substance P and ACh, while relaxation ahead of the bolus is mediated by NO and VIP."
      },
      {
        "id": "git_phy_l5_6_mtf_1_d",
        "label": "D",
        "text": "Segmentation contractions occur most frequently in the duodenum and jejunum and decrease in frequency toward the ileum.",
        "isTrue": true,
        "rationale": "Segmentation occurs most frequently in the duodenum and jejunum and gradually declines toward the ileum."
      },
      {
        "id": "git_phy_l5_6_mtf_1_e",
        "label": "E",
        "text": "Gastrin, cholecystokinin (CCK), and motilin inhibit intestinal motility, whereas secretin, VIP, GIP, and glucagon increase it.",
        "isTrue": false,
        "trapWord": "inhibit... increase",
        "rationale": "Gastrin, CCK, and motilin increase intestinal motility, whereas secretin, VIP, GIP, and glucagon inhibit intestinal motility."
      }
    ]
  },
  {
    "id": "git_phy_l5_6_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Large Intestine, Fluid Balance, Defecation & Diarrhea",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding large intestinal functions, fluid handling, and defecation:",
    "statements": [
      {
        "id": "git_phy_l5_6_mtf_2_a",
        "label": "A",
        "text": "Of ~9000 mL/day of water entering the GIT (2000 mL ingested + 7000 mL digestive juices), the small intestine absorbs ~8500 mL/day, the colon absorbs ~400 mL/day, and ~100 mL/day is excreted in feces.",
        "isTrue": true,
        "rationale": "Daily GIT water balance: 2000 mL ingested + 7000 mL secretions = 9000 mL; 8500 mL absorbed by small intestine + 400 mL by colon = 100 mL excreted."
      },
      {
        "id": "git_phy_l5_6_mtf_2_b",
        "label": "B",
        "text": "Colonic epithelial cells secrete digestive enzymes alongside mucus to complete carbohydrate and protein digestion.",
        "isTrue": false,
        "trapWord": "secrete digestive enzymes",
        "rationale": "Colonic epithelial cells do NOT produce any digestive enzyme; they secrete mucus (goblet cells) plus K⁺- and HCO₃⁻-rich aqueous fluid."
      },
      {
        "id": "git_phy_l5_6_mtf_2_c",
        "label": "C",
        "text": "Bacterial fermentation in the colon produces short-chain fatty acids (2–5 C) that provide energy, maintain colonic epithelial cells, and prevent inflammation.",
        "isTrue": true,
        "rationale": "Colonic bacteria ferment undigested carbohydrates/fibers into short-chain fatty acids (2–5 C) with caloric, trophic, and anti-inflammatory roles."
      },
      {
        "id": "git_phy_l5_6_mtf_2_d",
        "label": "D",
        "text": "During the defecation reflex, parasympathetic pelvic nerve fibers (S2–S4) relax the internal anal sphincter, while the pudendal nerve provides voluntary control of the external anal sphincter.",
        "isTrue": true,
        "rationale": "Afferent/efferent pelvic nerve (S2–S4) reflexes contract the rectum/sigmoid and relax the internal anal sphincter; pudendal nerve controls the skeletal external anal sphincter voluntarily."
      },
      {
        "id": "git_phy_l5_6_mtf_2_e",
        "label": "E",
        "text": "The maximum fluid absorptive capacity of the large intestine is 6–8 L/day; exceeding this capacity or abnormally rapid transit causes diarrhea.",
        "isTrue": true,
        "rationale": "Diarrhea occurs when luminal fluid exceeds the colon's 6–8 L/day absorptive capacity or transit is too rapid for water reabsorption."
      }
    ]
  },
  {
    "id": "git_phy_l5_6_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Exocrine Pancreas, Zymogens & Regulation",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding exocrine pancreatic secretions and their regulation:",
    "statements": [
      {
        "id": "git_phy_l5_6_mtf_3_a",
        "label": "A",
        "text": "Pancreatic acinar cells secrete digestive enzymes, whereas ductular cells secrete an alkaline hydroelectrolyte solution rich in bicarbonate.",
        "isTrue": true,
        "rationale": "Exocrine pancreatic juice (1–2 L/day) combines enzyme-rich acinar secretions with alkaline bicarbonate-rich ductular secretions."
      },
      {
        "id": "git_phy_l5_6_mtf_3_b",
        "label": "B",
        "text": "Trypsinogen is activated to trypsin in the duodenum by the brush-border enzyme enterokinase, and trypsin then activates other pancreatic zymogens.",
        "isTrue": true,
        "rationale": "Enterokinase activates trypsinogen → trypsin, which then activates chymotrypsinogen, proelastase, procarboxypeptidase, and prophospholipase A₂."
      },
      {
        "id": "git_phy_l5_6_mtf_3_c",
        "label": "C",
        "text": "The cephalic phase contributes 70% of total pancreatic secretion, whereas the intestinal phase contributes only 20%.",
        "isTrue": false,
        "trapWord": "cephalic phase... 70%... intestinal phase... 20%",
        "rationale": "The intestinal phase contributes 70% (hormonal: secretin/CCK), cephalic 20% (vagal), and gastric 10% (vagovagal)."
      },
      {
        "id": "git_phy_l5_6_mtf_3_d",
        "label": "D",
        "text": "Procolipase prevents the inhibitory effect of bile salts on pancreatic lipase-catalyzed hydrolysis of dietary long-chain triglycerides.",
        "isTrue": true,
        "rationale": "Procolipase is a pancreatic modulator peptide essential for optimal pancreatic lipase activity in the presence of bile salts."
      },
      {
        "id": "git_phy_l5_6_mtf_3_e",
        "label": "E",
        "text": "Pancreatic ductal bicarbonate secretion is initially hypertonic and becomes iso-osmotic with plasma as it passes through the duct system.",
        "isTrue": true,
        "rationale": "Na⁺ and HCO₃⁻ entry into the duct lumen creates an osmotic gradient drawing water; the initially hypertonic secretion becomes iso-osmotic with plasma along the ducts."
      }
    ]
  },
  {
    "id": "git_phy_l5_6_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Liver Functions, Bile Concentration & Enterohepatic Circulation",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the liver, gallbladder, and bile physiology:",
    "statements": [
      {
        "id": "git_phy_l5_6_mtf_4_a",
        "label": "A",
        "text": "The liver secretes ~800–1000 mL of bile per day, and 95% of bile acids delivered to the duodenum are reabsorbed in the ileum via the enterohepatic circulation.",
        "isTrue": true,
        "rationale": "Bile acids are recycled efficiently: 95% reabsorbed in the ileum → portal vein → liver sinusoids → extracted by hepatocytes and re-secreted into bile canaliculi."
      },
      {
        "id": "git_phy_l5_6_mtf_4_b",
        "label": "B",
        "text": "In the first trimester fetus, the liver is the main site of red blood cell production until bone marrow takes over by the 32nd week of gestation.",
        "isTrue": true,
        "rationale": "Fetal hepatic erythropoiesis predominates in the first trimester and is nearly fully replaced by bone marrow by week 32 of gestation."
      },
      {
        "id": "git_phy_l5_6_mtf_4_c",
        "label": "C",
        "text": "Concentration of bile in the gallbladder increases the alkalinity of hepatic bile from pH 7.4 to pH 8.6.",
        "isTrue": false,
        "trapWord": "increases the alkalinity... from pH 7.4 to pH 8.6",
        "rationale": "Gallbladder mucin secretion and bicarbonate/ion reabsorption reduce alkalinity from pH 8.6 down to pH 7.4."
      },
      {
        "id": "git_phy_l5_6_mtf_4_d",
        "label": "D",
        "text": "When the small intestine is empty, the sphincter of Oddi closes and bile is diverted into the gallbladder, where it is concentrated up to 15 times.",
        "isTrue": true,
        "rationale": "Fasting closure of the sphincter of Oddi diverts hepatic bile via the cystic duct into the gallbladder for storage and up to 15-fold concentration."
      },
      {
        "id": "git_phy_l5_6_mtf_4_e",
        "label": "E",
        "text": "The liver synthesizes albumin and clotting factors (fibrinogen, prothrombin, V, VII, IX, X, XI, protein C, protein S, antithrombin) and removes ammonia via urea synthesis.",
        "isTrue": true,
        "rationale": "Protein metabolism in the liver encompasses deamination/transamination, urea synthesis, albumin synthesis, and coagulation factor/anticoagulant synthesis."
      }
    ]
  },
  {
    "id": "git_phy_l5_6_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Jaundice & Cholelithiasis",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding jaundice and cholelithiasis (gallstones):",
    "statements": [
      {
        "id": "git_phy_l5_6_mtf_5_a",
        "label": "A",
        "text": "Normal plasma bilirubin is <25 µmol/L (1.2 mg/dL), and visible jaundice appears when plasma bilirubin exceeds >50 µmol/L (3 mg/dL).",
        "isTrue": true,
        "rationale": "Plasma bilirubin >50 µmol/L (3 mg/dL) produces yellow discoloration of skin, mucous membranes, and sclerae (jaundice)."
      },
      {
        "id": "git_phy_l5_6_mtf_5_b",
        "label": "B",
        "text": "Malaria, sickle cell crisis, thalassemia, and G6PD deficiency are classic causes of post-hepatic (obstructive) jaundice.",
        "isTrue": false,
        "trapWord": "post-hepatic (obstructive)",
        "rationale": "Malaria, sickle cell crisis, spherocytosis, thalassemia, and G6PD deficiency cause rapid RBC hemolysis → pre-hepatic jaundice."
      },
      {
        "id": "git_phy_l5_6_mtf_5_c",
        "label": "C",
        "text": "Gilbert's syndrome, Crigler-Najjar syndrome, viral hepatitis, and paracetamol toxicity are causes of hepatic jaundice.",
        "isTrue": true,
        "rationale": "Hepatic jaundice results from hepatocyte damage or impaired bilirubin metabolism/excretion (viral/alcoholic hepatitis, cirrhosis, paracetamol, Gilbert's, Crigler-Najjar, cancer)."
      },
      {
        "id": "git_phy_l5_6_mtf_5_d",
        "label": "D",
        "text": "Pigment gallstones are the most common type of gallstone and typically appear bright yellow.",
        "isTrue": false,
        "trapWord": "Pigment gallstones... most common... bright yellow",
        "rationale": "Cholesterol gallstones are the most common type and appear yellow; pigment gallstones are dark brown or black from bilirubin oversaturation."
      },
      {
        "id": "git_phy_l5_6_mtf_5_e",
        "label": "E",
        "text": "Gallstone formation is promoted by bile stasis, supersaturation of cholesterol in bile, and disturbance of the ratio of nucleation.",
        "isTrue": true,
        "rationale": "Disruption of the bile salt–lecithin–cholesterol balance by bile stasis, cholesterol supersaturation, and disturbed nucleation triggers cholelithiasis."
      }
    ]
  },
  {
    "id": "git_phy_l5_6_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Intestinal Smooth Muscle Layers",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a gastrointestinal histology and physiology seminar, students compare the two main smooth muscle layers of the small intestine. One layer is thicker, more powerful, contains more gap junctions, relies heavily on intracellular Ca²⁺ release, and contracts to reduce luminal diameter while lengthening the intestinal segment.",
    "question": "The MOST likely smooth muscle layer described is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Longitudinal muscle layer",
        "rationale": "Contraction of the longitudinal muscle layer shortens the intestinal segment and expands the lumen."
      },
      {
        "letter": "B",
        "text": "Oblique muscle layer",
        "rationale": "The oblique muscle layer is found only in the stomach, not in the small intestine."
      },
      {
        "letter": "C",
        "text": "Muscularis mucosae",
        "rationale": "Muscularis mucosae causes local mucosal infolding rather than major luminal diameter reduction."
      },
      {
        "letter": "D",
        "text": "Circular muscle layer",
        "rationale": "The circular muscle layer is thicker and more powerful than the longitudinal layer, has more gap junctions, reduces luminal diameter and increases length on contraction, and relaxes at the receptive segment."
      }
    ],
    "clinicalPearl": "Circular muscle = thicker, more gap junctions, narrows & lengthens lumen; Longitudinal muscle = shortens segment & widens lumen."
  },
  {
    "id": "git_phy_l5_6_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Migrating Motor Complex Housekeeping Function",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old patient with severely impaired inter-digestive motility develops recurrent small intestinal bacterial overgrowth. His gastroenterologist explains that normally during fasting, the intestinal hormone motilin triggers bursts of intense contractions every 75–90 minutes traveling at 5 cm/min from the stomach to the terminal ileum.",
    "question": "The MOST important physiological role of this fasting motility pattern is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Sweeping the stomach and small intestine clean to prevent bacterial growth",
        "rationale": "The migrating motor complex (MMC), triggered by motilin during fasting, serves a \"housekeeping function\"—sweeping residual debris from stomach and small intestine into the large intestine and preventing bacterial overgrowth."
      },
      {
        "letter": "B",
        "text": "Promoting colonic fermentation of dietary cellulose into short-chain fatty acids",
        "rationale": "Bacterial fermentation of cellulose into SCFAs occurs in the colon, not via the small intestinal MMC."
      },
      {
        "letter": "C",
        "text": "Relaxing the internal anal sphincter to initiate defecation",
        "rationale": "Internal anal sphincter relaxation is mediated by the sacral pelvic nerve defecation reflex."
      },
      {
        "letter": "D",
        "text": "Mixing chyme back and forth with pancreatic enzymes during a meal",
        "rationale": "Postprandial mixing with digestive juices is performed by segmentation, which interrupts the fasting MMC."
      }
    ],
    "clinicalPearl": "Fasting MMC (triggered by motilin every 75–90 min at 5 cm/min) performs the gut's housekeeping function, preventing small-bowel bacterial overgrowth."
  },
  {
    "id": "git_phy_l5_6_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Anatomical Peculiarities of the Colon",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "On abdominal radiography and colonoscopy, the large intestine exhibits characteristic ovoid pouches separated by constrictions. An anatomy-physiology tutor explains that these pouches form because the outer longitudinal smooth muscle of the colon is concentrated into three discrete bands that are shorter than the circular muscle layer.",
    "question": "The MOST accurate terms for these three muscle bands and the resulting colonic pouches are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Crypts and Peyer's patches",
        "rationale": "Crypts and Peyer's patches are microscopic mucosal/lymphoid features, not the macroscopic bands creating colonic pouches."
      },
      {
        "letter": "B",
        "text": "Teniae coli and haustra",
        "rationale": "Longitudinal muscle in the colon is gathered into three bands called teniae coli; being shorter than the circular layer, they pucker the colon into neighboring ovoid segments called haustra (pouches)."
      },
      {
        "letter": "C",
        "text": "Plicae circulares and villi",
        "rationale": "Plicae circulares and villi are mucosal absorptive specializations of the small intestine."
      },
      {
        "letter": "D",
        "text": "Rugae and gastric pits",
        "rationale": "Rugae and gastric pits are features of the stomach mucosa."
      }
    ],
    "clinicalPearl": "Three shortened longitudinal muscle bands (teniae coli) create colonic haustra (merging into a uniform longitudinal layer around the rectum)."
  },
  {
    "id": "git_phy_l5_6_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Feces Composition, Color & Odor",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student analyzing normal stool physiology notes that feces consists of 75% water and 25% solids (30% indigestible fiber, 30% dead bacteria, 10–20% bacterial fats, 10–20% electrolytes, and 2–3% mucus/cells). While skatol, mercaptans, and hydrogen sulfide account for fecal odor, a specific bile-derived pigment gives normal feces its brown color.",
    "question": "The MOST likely compound responsible for the normal brown color of feces is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Skatol",
        "rationale": "Skatol is a bacterial fermentation product contributing to fecal odor (flatus), not brown color."
      },
      {
        "letter": "B",
        "text": "Short-chain fatty acid",
        "rationale": "Short-chain fatty acids (2–5 C) nourish colonic enterocytes and prevent inflammation."
      },
      {
        "letter": "C",
        "text": "Stercobilinogen",
        "rationale": "Normal brown coloration of feces is due to stercobilinogen (derived from biliary bilirubin metabolism)."
      },
      {
        "letter": "D",
        "text": "Mercaptan",
        "rationale": "Mercaptans (along with skatol and hydrogen sulfide) produce fecal odor rather than brown pigmentation."
      }
    ],
    "clinicalPearl": "Feces = 75% water + 25% solids; brown color = stercobilinogen; odor = skatol, mercaptans, and H₂S."
  },
  {
    "id": "git_phy_l5_6_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Voluntary Inhibition of Defecation",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a morning lecture, a 21-year-old medical student experiences a strong urge to defecate after mass movement sweeps feces into his rectum, causing rectal distension and involuntary reflex relaxation of the internal anal sphincter. He successfully delays defecation until after class by consciously contracting a skeletal muscle sphincter.",
    "question": "The MOST likely nerve and sphincter consciously activated to hold defecation are:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Vagus nerve and external anal sphincter",
        "rationale": "The vagus nerve innervates only up to the transverse colon, not the anal sphincters."
      },
      {
        "letter": "B",
        "text": "Superior mesenteric plexus and internal anal sphincter",
        "rationale": "The superior mesenteric plexus supplies sympathetic innervation to the proximal large intestine, not voluntary external sphincter control."
      },
      {
        "letter": "C",
        "text": "Pelvic nerve and internal anal sphincter",
        "rationale": "The pelvic nerve (parasympathetic S2–S4) relaxes—not consciously contracts—the smooth-muscle internal anal sphincter."
      },
      {
        "letter": "D",
        "text": "Pudendal nerve and external anal sphincter",
        "rationale": "Conscious contraction of the skeletal external anal sphincter via the pudendal nerve prevents fecal passage even when rectal distension has reflexly relaxed the internal anal sphincter."
      }
    ],
    "clinicalPearl": "Internal anal sphincter = smooth muscle, involuntary (pelvic nerve S2–S4 relaxes it); External anal sphincter = skeletal muscle, voluntary (pudendal nerve contracts/relaxes it)."
  },
  {
    "id": "git_phy_l5_6_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Mechanism Facilitating Voluntary Defecation",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A gastroenterologist advises a patient with mild functional constipation to lean forward and elevate his knees above his hips (squatting posture) during bowel movements. Alongside closing the glottis and contracting abdominal muscles, relaxing the pelvic floor creates downward negative pressure and alters rectal geometry to ease stool passage.",
    "question": "The MOST likely anatomical change produced by pelvic floor relaxation is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Decreased ano-rectal angle straightening the passage",
        "rationale": "Relaxation of the pelvic floor creates downward negative pressure and decreases the ano-rectal angle, straightening the recto-anal passage and facilitating smooth defecation."
      },
      {
        "letter": "B",
        "text": "Cessation of colonic mass movements",
        "rationale": "Mass movements propel feces into the rectum to trigger rather than inhibit defecation."
      },
      {
        "letter": "C",
        "text": "Increased ano-rectal angle kinking the rectum",
        "rationale": "Sitting with a straight back and tense pelvic floor muscles kinks the rectum rather than straightening it."
      },
      {
        "letter": "D",
        "text": "Reflex contraction of the internal anal sphincter",
        "rationale": "Defecation requires relaxation—not contraction—of both internal and external anal sphincters."
      }
    ],
    "clinicalPearl": "Voluntary defecation is facilitated by (1) deep inspiration + closed glottis (↑ intrathoracic pressure pushing diaphragm down), (2) abdominal muscle contraction (↑ intra-abdominal pressure), and (3) pelvic floor relaxation (decreases ano-rectal angle)."
  },
  {
    "id": "git_phy_l5_6_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 5 — Pathophysiology of Diarrhea in IBD",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old man with ulcerative colitis experiences frequent watery diarrhea during an acute flare. His physician explains that excessive inflammatory mediators damage colonic mucosal architecture, creating a \"leaky gut\" and impairing specific luminal membrane ion transporters, which disrupts the osmotic gradient and retains water in the lumen.",
    "question": "The MOST likely luminal membrane transporters impaired in this process are:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "H⁺-K⁺ ATPase pumps",
        "rationale": "H⁺-K⁺ ATPase is the gastric parietal cell acid pump, not the colonic salt-absorptive transporter impaired in IBD diarrhea."
      },
      {
        "letter": "B",
        "text": "Na⁺ and Cl⁻ transporters",
        "rationale": "In IBD, mucosal inflammation compromises epithelial barrier function and impairs luminal Na⁺ and Cl⁻ transporters, reducing salt and water absorption, disrupting the osmotic gradient, and causing luminal water retention and diarrhea."
      },
      {
        "letter": "C",
        "text": "Ca²⁺-Na⁺ exchangers",
        "rationale": "Colonic water absorption relies primarily on osmotic gradients created by Na⁺ and Cl⁻ absorption, not Ca²⁺-Na⁺ exchange."
      },
      {
        "letter": "D",
        "text": "Glucose-galactose symporters only",
        "rationale": "The lecture specifically identifies impaired luminal Na⁺ and Cl⁻ transporters in IBD-related diarrhea."
      }
    ],
    "clinicalPearl": "In IBD, inflammation -> mucosal damage (\"leaky gut\") -> impaired luminal Na⁺ & Cl⁻ transporters -> ↓ salt/water absorption -> osmotic water retention -> diarrhea."
  },
  {
    "id": "git_phy_l5_6_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Hormonal Trigger of Pancreatic Enzyme Secretion",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "Ahmad enjoys a large plate of nasi lemak with fried chicken for lunch. Four hours later, digested fatty and protein-rich chyme leaves his stomach and enters the duodenum, stimulating duodenal I cells to release a gastrointestinal hormone that acts via IP₃/DAG and Ca²⁺ signaling on pancreatic acinar cells to trigger copious digestive enzyme secretion.",
    "question": "The MOST likely hormone driving pancreatic acinar enzyme secretion in this situation is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Somatostatin",
        "rationale": "Somatostatin inhibits GI and pancreatic secretory activity rather than triggering enzyme release."
      },
      {
        "letter": "B",
        "text": "Glucagon",
        "rationale": "Glucagon is an endocrine pancreatic islet hormone that inhibits intestinal motility, not the duodenal trigger for acinar enzymes."
      },
      {
        "letter": "C",
        "text": "Cholecystokinin (CCK)",
        "rationale": "Fatty acids and protein products in duodenal chyme stimulate I cells to secrete cholecystokinin (CCK-PZ), the main hormonal driver stimulating pancreatic acinar cells (via IP₃/DAG/Ca²⁺) to secrete enzyme-rich juice."
      },
      {
        "letter": "D",
        "text": "Secretin",
        "rationale": "Secretin (from S cells) primarily stimulates pancreatic ductular cells to secrete alkaline bicarbonate-rich fluid, with only a weak effect on acinar enzymes."
      }
    ],
    "clinicalPearl": "In the duodenum, fat/protein -> I cells -> CCK -> pancreatic acinar cells (enzymes); acid -> S cells -> Secretin -> pancreatic duct cells (HCO₃⁻). # SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "git_phy_l5_6_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Pancreatic Zymogen Activation Cascade",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "An infant presents with severe congenital protein maldigestion and failure to thrive. Duodenal aspirate shows normal levels of inactive pancreatic trypsinogen, chymotrypsinogen, proelastase, and procarboxypeptidase, yet none of them are converted into active proteases in the duodenal lumen.",
    "question": "The MOST likely duodenal brush-border enzyme deficient in this infant is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Carbonic anhydrase",
        "rationale": "Carbonic anhydrase operates inside pancreatic ductular cells to generate HCO₃⁻."
      },
      {
        "letter": "B",
        "text": "Pancreatic amylase",
        "rationale": "Pancreatic amylase is secreted in active form to digest starch to maltose and glucose chains, not to activate protease zymogens."
      },
      {
        "letter": "C",
        "text": "Procolipase",
        "rationale": "Procolipase prevents bile salt inhibition of pancreatic lipase rather than activating trypsinogen."
      },
      {
        "letter": "D",
        "text": "Enterokinase",
        "rationale": "The duodenal brush-border enzyme enterokinase activates trypsinogen into active trypsin, which then cascade-activates chymotrypsinogen, proelastase, procarboxypeptidase A/B, and prophospholipase A₂."
      }
    ],
    "clinicalPearl": "Enterokinase (duodenal brush border) activates trypsinogen → trypsin, which then activates all other pancreatic protease zymogens and prophospholipase A₂."
  },
  {
    "id": "git_phy_l5_6_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Pancreatic Modulator Peptides",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "In a pancreatic physiology seminar, the lecturer describes a 61-amino-acid trypsin-sensitive modulator peptide secreted in pancreatic juice. When dietary proteins bind trypsin in the duodenum, this peptide escapes degradation and stimulates duodenal CCK-PZ secretion and further pancreatic enzyme release.",
    "question": "The MOST accurate name for this modulator peptide is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Monitor peptide",
        "rationale": "Monitor peptide is a 61-amino-acid trypsin-sensitive cholecystokinin-releasing peptide that monitors dietary protein intake and stimulates CCK-PZ and pancreatic enzyme secretion."
      },
      {
        "letter": "B",
        "text": "Procolipase",
        "rationale": "Procolipase is a modulator peptide that prevents bile salts from inhibiting pancreatic lipase hydrolysis of long-chain triglycerides."
      },
      {
        "letter": "C",
        "text": "Trypsin inhibitor",
        "rationale": "Trypsin inhibitors prevent premature intrapancreatic activation of trypsin inside the pancreas."
      },
      {
        "letter": "D",
        "text": "Cholesterolesterase",
        "rationale": "Cholesterolesterase is an active fat-digesting enzyme releasing cholesterol from ester bonds, not a 61-AA CCK-releasing peptide."
      }
    ],
    "clinicalPearl": "Know the three pancreatic modulator peptides: Procolipase (protects lipase from bile salt inhibition), Trypsin inhibitors (prevent autodigestion), and Monitor peptide (61-AA protein sensor stimulating CCK-PZ)."
  },
  {
    "id": "git_phy_l5_6_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Phases of Pancreatic Secretion",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A medical student compares the three regulatory phases of exocrine pancreatic secretion following a mixed meal. One phase is predominantly hormonally regulated (by secretin, CCK-PZ, GRP, and ACh), accounts for 70% of total pancreatic secretion, and produces a high-volume alkaline fluid with a relatively lower enzyme concentration.",
    "question": "The MOST likely phase of pancreatic secretion described is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Gastric phase",
        "rationale": "The gastric phase contributes 10% via vagovagal reflex from gastric distension (low volume, high enzyme concentration)."
      },
      {
        "letter": "B",
        "text": "Intestinal phase",
        "rationale": "The intestinal phase contributes 70% of total pancreatic secretion, is primarily hormonal (secretin, CCK-PZ, GRP, ACh), and yields a high volume with lower enzyme concentration."
      },
      {
        "letter": "C",
        "text": "Inter-digestive fasting phase",
        "rationale": "Pancreatic secretion is minimal during fasting and surges primarily during the intestinal phase when chyme enters the duodenum."
      },
      {
        "letter": "D",
        "text": "Cephalic phase",
        "rationale": "The cephalic phase contributes 20% via vagal stimulation of acinar cells (low volume, high enzyme concentration)."
      }
    ],
    "clinicalPearl": "Pancreatic secretion phases: Cephalic (20%) & Gastric (10%) = vagal, low volume, high enzyme; Intestinal (70%) = hormonal (secretin/CCK), high volume, lower enzyme concentration."
  },
  {
    "id": "git_phy_l5_6_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Enterohepatic Circulation of Bile Acids",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old woman with Crohn's disease undergoes surgical resection of the terminal segment of her small intestine. Postoperatively, she develops fat malabsorption and bile acid depletion because the primary site where 95% of secreted bile acids are normally reabsorbed into the hepatic portal vein has been removed.",
    "question": "The MOST likely intestinal segment resected is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Sigmoid colon",
        "rationale": "Only ~5% of unabsorbed bile acids escape into the colon to be cleared in feces."
      },
      {
        "letter": "B",
        "text": "Duodenum",
        "rationale": "Bile is delivered into the duodenum via the papilla of Vater to emulsify fats, not reabsorbed there."
      },
      {
        "letter": "C",
        "text": "Ileum",
        "rationale": "Approximately 95% of bile acids delivered to the duodenum are reabsorbed back into portal blood within the ileum, carried via the portal vein to liver sinusoids, extracted by hepatocytes, and re-secreted into bile canaliculi."
      },
      {
        "letter": "D",
        "text": "Proximal jejunum",
        "rationale": "Lipid digestion and absorption occur in the duodenum/jejunum, while bile salt reclamation occurs specifically in the ileum."
      }
    ],
    "clinicalPearl": "95% of bile acids are reclaimed in the ileum and returned to the liver via the portal vein (enterohepatic circulation)."
  },
  {
    "id": "git_phy_l5_6_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Pre-Hepatic Jaundice",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 19-year-old man with glucose-6-phosphate dehydrogenase (G6PD) deficiency develops acute intravascular hemolysis after ingesting fava beans. Examination reveals yellow discoloration of his sclerae and mucous membranes, with a plasma bilirubin concentration of 72 µmol/L (normal <25 µmol/L), overwhelming the liver's capacity to clear the sudden bilirubin load.",
    "question": "The MOST likely category of jaundice in this patient is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Hepatic jaundice",
        "rationale": "Hepatic jaundice arises from hepatocyte damage or conjugation defects (e.g., viral/alcoholic hepatitis, cirrhosis, paracetamol, Gilbert's, Crigler-Najjar) with normal bilirubin production."
      },
      {
        "letter": "B",
        "text": "Post-hepatic jaundice",
        "rationale": "Post-hepatic (obstructive) jaundice results from physical blockage of conjugated bilirubin drainage into the intestine (e.g., gallstones, pancreatic head cancer, strictures)."
      },
      {
        "letter": "C",
        "text": "Obstructive cholelithiasis",
        "rationale": "Cholelithiasis causes post-hepatic obstructive jaundice rather than acute hemolytic jaundice."
      },
      {
        "letter": "D",
        "text": "Pre-hepatic jaundice",
        "rationale": "Rapid RBC breakdown (hemolysis) in G6PD deficiency, malaria, sickle cell crisis, spherocytosis, or thalassemia overwhelms hepatic bilirubin clearance, causing pre-hepatic jaundice."
      }
    ],
    "clinicalPearl": "Clinical jaundice appears at plasma bilirubin >50 µmol/L (3 mg/dL); hemolytic disorders (malaria, G6PD, sickle cell, thalassemia, spherocytosis) cause pre-hepatic jaundice."
  },
  {
    "id": "git_phy_l5_6_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Post-Hepatic / Obstructive Jaundice",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old man presents with progressive painless yellowing of his skin and eyes (plasma bilirubin 115 µmol/L), anorexia, weight loss, and pale clay-colored stools. Abdominal CT reveals a mass in the head of the pancreas compressing the common bile duct and blocking normal drainage of conjugated bilirubin into the duodenum.",
    "question": "The MOST accurate classification of his jaundice is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Post-hepatic (obstructive) jaundice",
        "rationale": "Obstruction of bile duct drainage (by pancreatic head carcinoma, gallstones, biliary strictures, cholangitis, or parasites) prevents conjugated bilirubin from reaching the intestine, causing post-hepatic (obstructive) jaundice and clay-colored stools."
      },
      {
        "letter": "B",
        "text": "Hepatic jaundice",
        "rationale": "Hepatic jaundice stems from hepatocellular injury or genetic conjugation disorders rather than extrahepatic duct compression."
      },
      {
        "letter": "C",
        "text": "Physiological neonatal jaundice",
        "rationale": "Not applicable to a 67-year-old man with pancreatic head carcinoma."
      },
      {
        "letter": "D",
        "text": "Pre-hepatic jaundice",
        "rationale": "Pre-hepatic jaundice is caused by hemolysis with intact biliary drainage."
      }
    ],
    "clinicalPearl": "Post-hepatic (obstructive) jaundice blocks conjugated bilirubin entry into the gut → clay-colored stools (lack of stercobilinogen); major causes include gallstones and carcinoma of the head of the pancreas."
  },
  {
    "id": "git_phy_l5_6_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "LEC 6 — Cholelithiasis Types & Presentation",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 46-year-old woman presents with episodic right upper quadrant abdominal pain radiating to her right shoulder and back, accompanied by bloating and nausea after fatty meals. Following laparoscopic cholecystectomy, the surgeon retrieves multiple smooth, yellow-colored stones formed due to bile stasis and disruption of the bile salt–lecithin balance.",
    "question": "The MOST likely predominant chemical constituent of these common yellow gallstones is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Pancreatic trypsinogen",
        "rationale": "Trypsinogen is a pancreatic zymogen and does not form gallstones."
      },
      {
        "letter": "B",
        "text": "Cholesterol",
        "rationale": "Cholesterol gallstones are the most common type of gallstone, typically appear yellow in color, and form from cholesterol supersaturation, bile stasis, and disturbed nucleation ratios."
      },
      {
        "letter": "C",
        "text": "Unconjugated bilirubin",
        "rationale": "Oversaturation with bilirubin forms dark brown or black pigment gallstones, not yellow stones."
      },
      {
        "letter": "D",
        "text": "Calcium carbonate alone",
        "rationale": "Pure calcium carbonate is not the primary constituent of the most common yellow gallstones described."
      }
    ],
    "clinicalPearl": "Cholesterol stones = most common, yellow; Pigment stones = dark brown/black (bilirubin oversaturation); risk triad = bile stasis, cholesterol supersaturation, disturbed nucleation. ---"
  },
  {
    "id": "git_phy_l5_6_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "(LEC 5 — Small Intestinal Motility & Large Intestinal Functions)",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare segmentation, peristalsis, and the migrating motor complex (MMC) in the small intestine with respect to trigger/timing, neural/hormonal control, and primary physiological function. (3 M)\n(b) List SIX (6) major functions of the large intestine (including roles of colonic microflora). (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Comparison of Small Intestinal Motility Patterns (3 M — 1 M each):\nSegmentation: Triggered by intestinal distension during fed state (5–30 s concentric circular contractions, \"chain of sausages\"; most frequent in duodenum/jejunum) (0.5 M); mixes chyme with digestive juices and brings nutrients into intimate contact with absorptive mucosa (0.5 M).\nPeristalsis: Triggered by gut wall distension; enteric reflex — contraction behind bolus (substance P & ACh) and relaxation ahead (NO & VIP), increased by parasympathetic / inhibited by sympathetic (0.5 M); propels contents oral-to-caudal (2–25 cm/s) and mixes contents (0.5 M).\nMigrating Motor Complex (MMC): Occurs during fasting (repeats every 75–90 min at 5 cm/min, stomach to terminal ileum), triggered by motilin (0.5 M); housekeeping function — sweeps stomach and small intestine clean into colon and prevents bacterial overgrowth (0.5 M).\n(b) Six Major Functions of the Large Intestine (3 M — any 6 × 0.5 M):\n1. Secretion of mucus by goblet cells (lubrication/protection) (0.5 M)\n2. Absorption of Na⁺ and Cl⁻ in proximal colon creating osmotic gradient for water absorption (~400 mL/day; max capacity 6–8 L/day) (0.5 M)\n3. Secretion of K⁺ and HCO₃⁻ (0.5 M)\n4. Bacterial fermentation of undigested fibers/carbohydrates producing short-chain fatty acids (SCFAs, 2–5 C) for energy, epithelial maintenance, and anti-inflammation (0.5 M)\n5. Bacterial synthesis and colonic absorption of vitamin K, folic acid, and B-complex vitamins (0.5 M)\n6. Temporary storage of feces in distal colon/rectum followed by defecation (0.5 M)\n(Also accepted) Gut flora immunity/training against pathogens & allergies (0.5 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Compare segmentation, peristalsis, and the migrating motor complex (MMC) in the small intestine with respect to trigger/timing, neural/hormonal control, and primary physiological function. (3 M)\n(b) List SIX (6) major functions of the large intestine (including roles of colonic microflora). (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Comparison of Small Intestinal Motility Patterns (3 M — 1 M each):\nSegmentation: Triggered by intestinal distension during fed state (5–30 s concentric circular contractions, \"chain of sausages\"; most frequent in duodenum/jejunum) (0.5 M); mixes chyme with digestive juices and brings nutrients into intimate contact with absorptive mucosa (0.5 M).\nPeristalsis: Triggered by gut wall distension; enteric reflex — contraction behind bolus (substance P & ACh) and relaxation ahead (NO & VIP), increased by parasympathetic / inhibited by sympathetic (0.5 M); propels contents oral-to-caudal (2–25 cm/s) and mixes contents (0.5 M).\nMigrating Motor Complex (MMC): Occurs during fasting (repeats every 75–90 min at 5 cm/min, stomach to terminal ileum), triggered by motilin (0.5 M); housekeeping function — sweeps stomach and small intestine clean into colon and prevents bacterial overgrowth (0.5 M).\n(b) Six Major Functions of the Large Intestine (3 M — any 6 × 0.5 M):\n1. Secretion of mucus by goblet cells (lubrication/protection) (0.5 M)\n2. Absorption of Na⁺ and Cl⁻ in proximal colon creating osmotic gradient for water absorption (~400 mL/day; max capacity 6–8 L/day) (0.5 M)\n3. Secretion of K⁺ and HCO₃⁻ (0.5 M)\n4. Bacterial fermentation of undigested fibers/carbohydrates producing short-chain fatty acids (SCFAs, 2–5 C) for energy, epithelial maintenance, and anti-inflammation (0.5 M)\n5. Bacterial synthesis and colonic absorption of vitamin K, folic acid, and B-complex vitamins (0.5 M)\n6. Temporary storage of feces in distal colon/rectum followed by defecation (0.5 M)\n(Also accepted) Gut flora immunity/training against pathogens & allergies (0.5 M).\n---",
    "rubric": [
      {
        "id": "git_phy_l5_6_seq_1_r1",
        "label": "Complete answer covering key points of (LEC 5 — Small Intestinal Motility & Large Intestinal Functions)",
        "marks": 6,
        "keywords": [
          "(lec 5 — small intes"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l5_6_seq_2",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "(LEC 5 — Defecation Reflex, Facilitation & Bowel Disorders)",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "In the outpatient clinic, an 80-year-old man with chronic constipation strains forcefully during bowel movements and develops rectal bleeding, while a 28-year-old woman with ulcerative colitis presents with frequent watery diarrhea.\n(a) Outline the step-by-step neural pathway of the defecation reflex, from fecal entry into the rectum to internal and external anal sphincter responses. (2.5 M)\n(b) State the THREE (3) voluntary physiological mechanisms that facilitate defecation. (1.5 M)\n(c) List FOUR (4) complications of chronic constipation in the elderly, AND briefly explain the mechanism of diarrhea in inflammatory bowel disease (IBD). (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Step-by-Step Defecation Reflex (2.5 M — 0.5 M per step × 5):\n1. Mass movement pushes feces from sigmoid colon into rectum → rectal distension (stretches rectal wall, increasing intrarectal pressure) (0.5 M)\n2. Stretch receptors (mechanoreceptors) in the rectal wall detect distension (0.5 M)\n3. Afferent signals travel via the pelvic nerve to the sacral spinal cord (S2–S4) (0.5 M)\n4. Parasympathetic efferent fibers (pelvic nerve) stimulate propulsive contraction of descending/sigmoid colon and rectum AND involuntary relaxation of the internal anal sphincter (0.5 M)\n5. Pudendal nerve controls the external anal sphincter voluntarily (voluntary relaxation permits defecation; conscious contraction holds defecation) (0.5 M)\n(b) Three Mechanisms Facilitating Defecation (1.5 M — 0.5 M each):\n1. Deep inspiration + closing glottis → increases intrathoracic pressure, pushing the diaphragm downward (0.5 M)\n2. Contraction of abdominal muscles → further increases intra-abdominal pressure (0.5 M)\n3. Relaxation of pelvic floor → creates downward negative pressure and decreases the ano-rectal angle (straightens the passage) (0.5 M)\n(c) Constipation Complications & IBD Diarrhea Mechanism (2 M):\nFour complications of chronic constipation in the elderly (0.25 M each = 1 M): Hemorrhoids, rectal prolapse, anal fissures (rectal bleeding), fecal impaction.\nMechanism of IBD diarrhea (1 M): Excess inflammatory mediators damage mucosal architecture (\"leaky gut\") (0.5 M) -> impaired luminal Na⁺ and Cl⁻ transporters -> decreased salt/water absorption -> disrupted osmotic gradient -> luminal water retention -> diarrhea (0.5 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "In the outpatient clinic, an 80-year-old man with chronic constipation strains forcefully during bowel movements and develops rectal bleeding, while a 28-year-old woman with ulcerative colitis presents with frequent watery diarrhea.\n(a) Outline the step-by-step neural pathway of the defecation reflex, from fecal entry into the rectum to internal and external anal sphincter responses. (2.5 M)\n(b) State the THREE (3) voluntary physiological mechanisms that facilitate defecation. (1.5 M)\n(c) List FOUR (4) complications of chronic constipation in the elderly, AND briefly explain the mechanism of diarrhea in inflammatory bowel disease (IBD). (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Step-by-Step Defecation Reflex (2.5 M — 0.5 M per step × 5):\n1. Mass movement pushes feces from sigmoid colon into rectum → rectal distension (stretches rectal wall, increasing intrarectal pressure) (0.5 M)\n2. Stretch receptors (mechanoreceptors) in the rectal wall detect distension (0.5 M)\n3. Afferent signals travel via the pelvic nerve to the sacral spinal cord (S2–S4) (0.5 M)\n4. Parasympathetic efferent fibers (pelvic nerve) stimulate propulsive contraction of descending/sigmoid colon and rectum AND involuntary relaxation of the internal anal sphincter (0.5 M)\n5. Pudendal nerve controls the external anal sphincter voluntarily (voluntary relaxation permits defecation; conscious contraction holds defecation) (0.5 M)\n(b) Three Mechanisms Facilitating Defecation (1.5 M — 0.5 M each):\n1. Deep inspiration + closing glottis → increases intrathoracic pressure, pushing the diaphragm downward (0.5 M)\n2. Contraction of abdominal muscles → further increases intra-abdominal pressure (0.5 M)\n3. Relaxation of pelvic floor → creates downward negative pressure and decreases the ano-rectal angle (straightens the passage) (0.5 M)\n(c) Constipation Complications & IBD Diarrhea Mechanism (2 M):\nFour complications of chronic constipation in the elderly (0.25 M each = 1 M): Hemorrhoids, rectal prolapse, anal fissures (rectal bleeding), fecal impaction.\nMechanism of IBD diarrhea (1 M): Excess inflammatory mediators damage mucosal architecture (\"leaky gut\") (0.5 M) -> impaired luminal Na⁺ and Cl⁻ transporters -> decreased salt/water absorption -> disrupted osmotic gradient -> luminal water retention -> diarrhea (0.5 M).\n---",
    "rubric": [
      {
        "id": "git_phy_l5_6_seq_2_r1",
        "label": "Complete answer covering key points of (LEC 5 — Defecation Reflex, Facilitation & Bowel Disorders)",
        "marks": 6,
        "keywords": [
          "(lec 5 — defecation "
        ]
      }
    ]
  },
  {
    "id": "git_phy_l5_6_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "(LEC 6 — Exocrine Pancreas: Bicarbonate Secretion & Phases of Regulation)",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the step-by-step cellular mechanism by which pancreatic ductular cells secrete bicarbonate (HCO₃⁻) and water into the pancreatic duct lumen. (3 M)\n(b) Compare the cephalic, gastric, and intestinal phases of pancreatic secretion with respect to percentage of total secretion, primary regulatory control, and volume/enzyme characteristics. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Ductular Cell Bicarbonate Secretion Mechanism (3 M — 0.5 M per step × 6):\n1. CO₂ combines with H₂O in the presence of carbonic anhydrase (CA) to form H₂CO₃ (0.5 M)\n2. H₂CO₃ dissociates into H⁺ and HCO₃⁻ (0.5 M)\n3. HCO₃⁻ is actively transported into the duct lumen (with Na⁺ or in exchange for Cl⁻ via CFTR/Cl⁻-HCO₃⁻ exchange) (0.5 M)\n4. H⁺ is exchanged for Na⁺ at the basolateral membrane (into blood/interstitium) (0.5 M)\n5. Additional HCO₃⁻ from blood is also co-transported into the cell with Na⁺ (0.5 M)\n6. Luminal Na⁺ and HCO₃⁻ create an osmotic gradient drawing water into the lumen (initially hypertonic, becoming iso-osmotic with plasma along the duct) (0.5 M)\n(b) Phases of Pancreatic Secretion (3 M — 1 M per phase):\nCephalic phase (1 M): Contributes ~20% of total secretion; primarily vagus nerve stimulation acting on acinar cells; low volume, high enzyme concentration.\nGastric phase (1 M): Contributes ~10% of total secretion; vagovagal reflex activated by gastric distension; low volume, high enzyme concentration.\nIntestinal phase (1 M): Contributes ~70% of total secretion; primarily hormonal (secretin from S cells → ductal HCO₃⁻; CCK-PZ from I cells → acinar enzymes; plus GRP/ACh); high volume, lower enzyme concentration.\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Describe the step-by-step cellular mechanism by which pancreatic ductular cells secrete bicarbonate (HCO₃⁻) and water into the pancreatic duct lumen. (3 M)\n(b) Compare the cephalic, gastric, and intestinal phases of pancreatic secretion with respect to percentage of total secretion, primary regulatory control, and volume/enzyme characteristics. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Ductular Cell Bicarbonate Secretion Mechanism (3 M — 0.5 M per step × 6):\n1. CO₂ combines with H₂O in the presence of carbonic anhydrase (CA) to form H₂CO₃ (0.5 M)\n2. H₂CO₃ dissociates into H⁺ and HCO₃⁻ (0.5 M)\n3. HCO₃⁻ is actively transported into the duct lumen (with Na⁺ or in exchange for Cl⁻ via CFTR/Cl⁻-HCO₃⁻ exchange) (0.5 M)\n4. H⁺ is exchanged for Na⁺ at the basolateral membrane (into blood/interstitium) (0.5 M)\n5. Additional HCO₃⁻ from blood is also co-transported into the cell with Na⁺ (0.5 M)\n6. Luminal Na⁺ and HCO₃⁻ create an osmotic gradient drawing water into the lumen (initially hypertonic, becoming iso-osmotic with plasma along the duct) (0.5 M)\n(b) Phases of Pancreatic Secretion (3 M — 1 M per phase):\nCephalic phase (1 M): Contributes ~20% of total secretion; primarily vagus nerve stimulation acting on acinar cells; low volume, high enzyme concentration.\nGastric phase (1 M): Contributes ~10% of total secretion; vagovagal reflex activated by gastric distension; low volume, high enzyme concentration.\nIntestinal phase (1 M): Contributes ~70% of total secretion; primarily hormonal (secretin from S cells → ductal HCO₃⁻; CCK-PZ from I cells → acinar enzymes; plus GRP/ACh); high volume, lower enzyme concentration.\n---",
    "rubric": [
      {
        "id": "git_phy_l5_6_seq_3_r1",
        "label": "Complete answer covering key points of (LEC 6 — Exocrine Pancreas: Bicarbonate Secretion & Phases of Regulation)",
        "marks": 6,
        "keywords": [
          "(lec 6 — exocrine pa"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l5_6_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "(LEC 6 — Liver Functions, Gallbladder Concentration & Enterohepatic Circulation)",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) List SIX (6) major physiological functions of the liver across metabolic, synthetic, storage, hematological, and immunological categories. (3 M)\n(b) Explain how hepatic bile is modified and concentrated in the gallbladder (stating key changes in water, bile salts, mucin, and pH) and trace the enterohepatic circulation of bile acids. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Six Major Functions of the Liver (3 M — any 6 × 0.5 M):\n1. Bile production and excretion (emulsification of fats; bilirubin excretion) (0.5 M)\n2. Carbohydrate metabolism (gluconeogenesis, glycogenolysis, glycogenesis, glycogen storage) (0.5 M)\n3. Protein metabolism (deamination/transamination, urea synthesis to remove ammonia, synthesis of albumin and clotting factors — fibrinogen, prothrombin, V, VII, IX, X, XI, protein C, protein S, antithrombin) (0.5 M)\n4. Lipid metabolism (cholesterol & triglyceride synthesis, ketone body production) (0.5 M)\n5. Detoxification & drug metabolism (Kupffer cell phagocytosis, chemical alteration of hormones/drugs, hemoglobin breakdown to bilirubin/biliverdin) (0.5 M)\n6. Storage (glycogen, vitamin B₁₂, iron, copper) (0.5 M)\n(Also accepted) Fetal RBC production (first trimester until week 32); immunological \"sieve\" via reticuloendothelial system (0.5 M).\n(b) Gallbladder Bile Concentration & Enterohepatic Circulation (3 M):\nGallbladder modification (1.5 M): Concentrates hepatic bile up to 15-fold by absorbing water (97.5 → 92 g/dL) and electrolytes (Na⁺, Cl⁻, HCO₃⁻), raising bile salts (1.1 → 6 g/dL) and lipids (0.75 M); gallbladder secretes mucin (thickening bile) and reduces pH/alkalinity from 8.6 down to 7.4 (0.75 M).\nEnterohepatic circulation (1.5 M): 95% of bile acids delivered to the duodenum are reabsorbed in the ileum (0.5 M) -> enter the hepatic portal vein to liver sinusoids (0.5 M) -> extracted by hepatocytes and re-secreted into bile canaliculi for recycling (0.5 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) List SIX (6) major physiological functions of the liver across metabolic, synthetic, storage, hematological, and immunological categories. (3 M)\n(b) Explain how hepatic bile is modified and concentrated in the gallbladder (stating key changes in water, bile salts, mucin, and pH) and trace the enterohepatic circulation of bile acids. (3 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Six Major Functions of the Liver (3 M — any 6 × 0.5 M):\n1. Bile production and excretion (emulsification of fats; bilirubin excretion) (0.5 M)\n2. Carbohydrate metabolism (gluconeogenesis, glycogenolysis, glycogenesis, glycogen storage) (0.5 M)\n3. Protein metabolism (deamination/transamination, urea synthesis to remove ammonia, synthesis of albumin and clotting factors — fibrinogen, prothrombin, V, VII, IX, X, XI, protein C, protein S, antithrombin) (0.5 M)\n4. Lipid metabolism (cholesterol & triglyceride synthesis, ketone body production) (0.5 M)\n5. Detoxification & drug metabolism (Kupffer cell phagocytosis, chemical alteration of hormones/drugs, hemoglobin breakdown to bilirubin/biliverdin) (0.5 M)\n6. Storage (glycogen, vitamin B₁₂, iron, copper) (0.5 M)\n(Also accepted) Fetal RBC production (first trimester until week 32); immunological \"sieve\" via reticuloendothelial system (0.5 M).\n(b) Gallbladder Bile Concentration & Enterohepatic Circulation (3 M):\nGallbladder modification (1.5 M): Concentrates hepatic bile up to 15-fold by absorbing water (97.5 → 92 g/dL) and electrolytes (Na⁺, Cl⁻, HCO₃⁻), raising bile salts (1.1 → 6 g/dL) and lipids (0.75 M); gallbladder secretes mucin (thickening bile) and reduces pH/alkalinity from 8.6 down to 7.4 (0.75 M).\nEnterohepatic circulation (1.5 M): 95% of bile acids delivered to the duodenum are reabsorbed in the ileum (0.5 M) -> enter the hepatic portal vein to liver sinusoids (0.5 M) -> extracted by hepatocytes and re-secreted into bile canaliculi for recycling (0.5 M).\n---",
    "rubric": [
      {
        "id": "git_phy_l5_6_seq_4_r1",
        "label": "Complete answer covering key points of (LEC 6 — Liver Functions, Gallbladder Concentration & Enterohepatic Circulation)",
        "marks": 6,
        "keywords": [
          "(lec 6 — liver funct"
        ]
      }
    ]
  },
  {
    "id": "git_phy_l5_6_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PHY",
    "semester": 3,
    "lectureId": "lec-git-lec-5-6-intestinal-motility-defecation-liver-gal",
    "lectureTitle": "LEC 5–6: Intestinal Motility, Defecation, Liver, Gallbladder & Pancreas",
    "title": "(LEC 6 — Jaundice Classification & Cholelithiasis)",
    "sourceTag": "UiTM GIT · PHY LEC 5–6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 52-year-old woman presents with severe right upper quadrant abdominal pain radiating to her right shoulder, fever, scleral icterus (plasma bilirubin 85 µmol/L), and clay-colored stools due to a gallstone impacted in the common bile duct.\n(a) Define jaundice, state normal plasma bilirubin and the threshold for clinical jaundice, and classify the THREE (3) categories of jaundice with TWO (2) causes for each. (3.5 M)\n(b) State the THREE (3) main factors promoting gallstone formation (cholelithiasis) and differentiate cholesterol gallstones from pigment gallstones. (2.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Jaundice Definition, Thresholds & Classification (3.5 M):\nDefinition & thresholds (1 M): Yellow discoloration of skin, mucous membranes, and sclerae due to elevated blood bilirubin (0.5 M); normal plasma bilirubin <25 µmol/L (1.2 mg/dL), visible jaundice at >50 µmol/L (3 mg/dL) (0.5 M).\n1. Pre-hepatic jaundice (excess RBC hemolysis overwhelming liver): any 2 causes (0.8 M) — malaria, sickle cell crisis, spherocytosis, thalassemia, G6PD deficiency, drugs/toxins, autoimmune hemolysis.\n2. Hepatic jaundice (hepatocyte injury / impaired bilirubin metabolism): any 2 causes (0.85 M) — viral/alcoholic hepatitis, cirrhosis, paracetamol toxicity, Crigler-Najjar syndrome, Gilbert's syndrome, liver cancer.\n3. Post-hepatic / obstructive jaundice (blocked drainage of conjugated bilirubin into intestine — this patient's category): any 2 causes (0.85 M) — gallstones in bile ducts, carcinoma of head of pancreas/gallbladder/bile duct, bile duct strictures, cholangitis, congenital malformations, parasites.\n(b) Cholelithiasis Pathogenesis & Stone Types (2.5 M):\nThree predisposing factors (0.5 M each = 1.5 M): (1) Bile stasis, (2) Supersaturation of cholesterol in bile, (3) Disturbance of the ratio of nucleation (disrupting bile salt–lecithin–cholesterol balance).\nStone types (0.5 M each = 1 M):\nCholesterol gallstones: Most common type; yellow in color (0.5 M)\nPigment gallstones: Dark brown or black; formed when bile is oversaturated with bilirubin (0.5 M)",
    "totalMarks": 6,
    "modelAnswer": "A 52-year-old woman presents with severe right upper quadrant abdominal pain radiating to her right shoulder, fever, scleral icterus (plasma bilirubin 85 µmol/L), and clay-colored stools due to a gallstone impacted in the common bile duct.\n(a) Define jaundice, state normal plasma bilirubin and the threshold for clinical jaundice, and classify the THREE (3) categories of jaundice with TWO (2) causes for each. (3.5 M)\n(b) State the THREE (3) main factors promoting gallstone formation (cholelithiasis) and differentiate cholesterol gallstones from pigment gallstones. (2.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n(a) Jaundice Definition, Thresholds & Classification (3.5 M):\nDefinition & thresholds (1 M): Yellow discoloration of skin, mucous membranes, and sclerae due to elevated blood bilirubin (0.5 M); normal plasma bilirubin <25 µmol/L (1.2 mg/dL), visible jaundice at >50 µmol/L (3 mg/dL) (0.5 M).\n1. Pre-hepatic jaundice (excess RBC hemolysis overwhelming liver): any 2 causes (0.8 M) — malaria, sickle cell crisis, spherocytosis, thalassemia, G6PD deficiency, drugs/toxins, autoimmune hemolysis.\n2. Hepatic jaundice (hepatocyte injury / impaired bilirubin metabolism): any 2 causes (0.85 M) — viral/alcoholic hepatitis, cirrhosis, paracetamol toxicity, Crigler-Najjar syndrome, Gilbert's syndrome, liver cancer.\n3. Post-hepatic / obstructive jaundice (blocked drainage of conjugated bilirubin into intestine — this patient's category): any 2 causes (0.85 M) — gallstones in bile ducts, carcinoma of head of pancreas/gallbladder/bile duct, bile duct strictures, cholangitis, congenital malformations, parasites.\n(b) Cholelithiasis Pathogenesis & Stone Types (2.5 M):\nThree predisposing factors (0.5 M each = 1.5 M): (1) Bile stasis, (2) Supersaturation of cholesterol in bile, (3) Disturbance of the ratio of nucleation (disrupting bile salt–lecithin–cholesterol balance).\nStone types (0.5 M each = 1 M):\nCholesterol gallstones: Most common type; yellow in color (0.5 M)\nPigment gallstones: Dark brown or black; formed when bile is oversaturated with bilirubin (0.5 M)",
    "rubric": [
      {
        "id": "git_phy_l5_6_seq_5_r1",
        "label": "Complete answer covering key points of (LEC 6 — Jaundice Classification & Cholelithiasis)",
        "marks": 6,
        "keywords": [
          "(lec 6 — jaundice cl"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l1_3_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Vomiting Pathways, H₁ Antagonists & Muscarinic Antagonists",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the physiology of emesis and antiemetic pharmacology:",
    "statements": [
      {
        "id": "git_phm_l1_3_mtf_1_a",
        "label": "A",
        "text": "The chemoreceptor trigger zone (CTZ) lies in the area postrema outside the blood-brain barrier.",
        "isTrue": true,
        "rationale": "The CTZ sits in the area postrema at the caudal end of the fourth ventricle outside the blood-brain barrier, enabling it to sense emetogenic chemicals in blood and CSF."
      },
      {
        "id": "git_phm_l1_3_mtf_1_b",
        "label": "B",
        "text": "H₁ antagonists such as cyclizine are highly effective against emetogenic drugs acting directly on the CTZ.",
        "isTrue": false,
        "trapWord": "highly effective",
        "rationale": "/ \"directly on the CTZ\". H₁ antagonists (cinnarizine, cyclizine, promethazine, meclizine) are used for motion sickness and stomach irritants, and are NOT effective for substances acting directly on the CTZ."
      },
      {
        "id": "git_phm_l1_3_mtf_1_c",
        "label": "C",
        "text": "Betahistine acts as an H₃ receptor antagonist with weak H₁ agonist activity and is used in Ménière's disease.",
        "isTrue": true,
        "rationale": "Betahistine is an H₃ antagonist with weak H₁ agonist activity specifically indicated for Ménière's disease."
      },
      {
        "id": "git_phm_l1_3_mtf_1_d",
        "label": "D",
        "text": "Hyoscine (scopolamine) causes marked sedation due to extensive central nervous system penetration.",
        "isTrue": false,
        "trapWord": "marked sedation",
        "rationale": "/ \"extensive\". Hyoscine (scopolamine) has poor CNS penetration, resulting in less sedation than H₁ antagonists (though dry mouth, blurred vision, and mild drowsiness can occur)."
      },
      {
        "id": "git_phm_l1_3_mtf_1_e",
        "label": "E",
        "text": "The vomiting center is located in the lateral reticular formation of the medulla.",
        "isTrue": true,
        "rationale": "The vomiting center in the lateral reticular formation of the medulla integrates vestibular, GI/pharyngeal vagal, cortical, and CTZ inputs."
      }
    ]
  },
  {
    "id": "git_phm_l1_3_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "5-HT₃ Antagonists, Dopamine Antagonists & Prokinetics",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding 5-HT₃ antagonists, dopamine (D₂) antagonists, and prokinetic agents:",
    "statements": [
      {
        "id": "git_phm_l1_3_mtf_2_a",
        "label": "A",
        "text": "Co-administration of ondansetron with apomorphine is contraindicated due to the risk of severe hypotension.",
        "isTrue": true,
        "rationale": "Combining ondansetron with apomorphine causes severe hypotension and is contraindicated."
      },
      {
        "id": "git_phm_l1_3_mtf_2_b",
        "label": "B",
        "text": "Domperidone readily crosses the blood-brain barrier, resulting in a higher incidence of extrapyramidal symptoms than metoclopramide.",
        "isTrue": false,
        "trapWord": "readily crosses",
        "rationale": "/ \"higher incidence\". Domperidone is a peripheral D₂ antagonist that does NOT cross the blood-brain barrier significantly, giving it a much lower risk of EPS than metoclopramide."
      },
      {
        "id": "git_phm_l1_3_mtf_2_c",
        "label": "C",
        "text": "Erythromycin stimulates the migrating motor complex by acting as a motilin receptor agonist.",
        "isTrue": true,
        "rationale": "Erythromycin acts as a motilin receptor agonist to stimulate the migrating motor complex (MMC) for short-term gastroparesis or acute gastric stasis."
      },
      {
        "id": "git_phm_l1_3_mtf_2_d",
        "label": "D",
        "text": "Cisapride was withdrawn or restricted primarily because of QT prolongation and torsades de pointes.",
        "isTrue": true,
        "rationale": "Cisapride (a 5-HT₄ agonist metabolized by CYP3A4) was withdrawn/restricted due to QT prolongation and torsades de pointes, especially when combined with macrolides or azole antifungals."
      },
      {
        "id": "git_phm_l1_3_mtf_2_e",
        "label": "E",
        "text": "Enzyme inducers such as rifampicin increase the plasma toxicity of ondansetron.",
        "isTrue": false,
        "trapWord": "increase the plasma toxicity",
        "rationale": "Enzyme inducers (phenytoin, carbamazepine, rifampicin) cause loss of activity of ondansetron; enzyme inhibitors (azole antifungals, certain antidepressants) increase toxicity."
      }
    ]
  },
  {
    "id": "git_phm_l1_3_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Laxatives (Bulk-Forming, Osmotic, Stool Softeners & Stimulants)",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the pharmacology and adverse effects of laxatives:",
    "statements": [
      {
        "id": "git_phm_l1_3_mtf_3_a",
        "label": "A",
        "text": "Lactulose is a synthetic disaccharide composed of galactose and fructose that traps ammonia in the colon.",
        "isTrue": true,
        "rationale": "Lactulose (galactose + fructose) is a nondigestible disaccharide that traps ammonia in the colon and accelerates transit, making it useful in hepatic encephalopathy."
      },
      {
        "id": "git_phm_l1_3_mtf_3_b",
        "label": "B",
        "text": "Sodium phosphate saline laxatives are safe to use in elderly patients with renal dysfunction taking ACE inhibitors.",
        "isTrue": false,
        "trapWord": "safe",
        "rationale": "Sodium phosphate carries a risk of acute phosphate nephropathy and is contraindicated in the elderly, patients with renal dysfunction, and those taking ACE inhibitors, ARBs, or NSAIDs."
      },
      {
        "id": "git_phm_l1_3_mtf_3_c",
        "label": "C",
        "text": "Polyethylene glycol (PEG)-electrolyte solutions are preferred for bowel preparation because they cause minimal ionic shifts.",
        "isTrue": true,
        "rationale": "PEG-electrolyte solutions are iso-osmotic bowel preparations used before surgery, endoscopy, or radiology with minimal fluid and electrolyte shifts."
      },
      {
        "id": "git_phm_l1_3_mtf_3_d",
        "label": "D",
        "text": "Prolonged use of mineral oil can impair the absorption of fat-soluble vitamins.",
        "isTrue": true,
        "rationale": "Mineral oil (aliphatic hydrocarbons) can decrease absorption of fat-soluble vitamins and cause foreign-body reactions or anal oil leakage."
      },
      {
        "id": "git_phm_l1_3_mtf_3_e",
        "label": "E",
        "text": "Oral bisacodyl has an onset of action of 15 to 60 minutes.",
        "isTrue": false,
        "trapWord": "Oral",
        "rationale": "An onset of 15–60 minutes applies to rectal bisacodyl; oral bisacodyl requires bowel esterase hydrolysis and takes 6–10 hours."
      }
    ]
  },
  {
    "id": "git_phm_l1_3_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Antidiarrhoeal Agents",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding antidiarrhoeal drugs:",
    "statements": [
      {
        "id": "git_phm_l1_3_mtf_4_a",
        "label": "A",
        "text": "Loperamide has poor central nervous system penetration and increases anal sphincter tone.",
        "isTrue": true,
        "rationale": "Loperamide acts on μ-opioid receptors (MOR) with poor CNS penetration, slows motility, increases anal sphincter tone, and exerts antisecretory effects against cholera toxin."
      },
      {
        "id": "git_phm_l1_3_mtf_4_b",
        "label": "B",
        "text": "Cholestyramine is indicated for bile-acid-induced diarrhea following distal ileum resection.",
        "isTrue": true,
        "rationale": "Bile acid sequestrants (cholestyramine, colestipol) bind unabsorbed bile acids and bacterial toxins, treating bile-acid diarrhea after distal ileal resection."
      },
      {
        "id": "git_phm_l1_3_mtf_4_c",
        "label": "C",
        "text": "Bismuth subsalicylate reacts with gastric hydrochloric acid to form bismuth oxychloride and salicylic acid.",
        "isTrue": true,
        "rationale": "Colloidal bismuth subsalicylate reacts with gastric HCl to yield bismuth oxychloride and salicylic acid, producing antisecretory, anti-inflammatory, and antimicrobial actions."
      },
      {
        "id": "git_phm_l1_3_mtf_4_d",
        "label": "D",
        "text": "Loperamide is recommended as first-line therapy for acute diarrhea in children under 2 years of age.",
        "isTrue": false,
        "trapWord": "recommended",
        "rationale": "Loperamide should be avoided in children under 2 years of age due to risks of CNS depression and paralytic ileus."
      },
      {
        "id": "git_phm_l1_3_mtf_4_e",
        "label": "E",
        "text": "Long-term octreotide therapy is associated with an increased risk of gallstone formation.",
        "isTrue": true,
        "rationale": "Octreotide (a somatostatin analogue) causes nausea, bloating, and gallstone formation with prolonged use."
      }
    ]
  },
  {
    "id": "git_phm_l1_3_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Drugs Used in Inflammatory Bowel Disease (IBD)",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the pharmacotherapy of ulcerative colitis and Crohn's disease:",
    "statements": [
      {
        "id": "git_phm_l1_3_mtf_5_a",
        "label": "A",
        "text": "Sulfasalazine is cleaved by colonic bacterial azoreductase into active 5-ASA and sulfapyridine.",
        "isTrue": true,
        "rationale": "Roughly 70% of oral sulfasalazine reaches the colon, where bacterial azoreductase cleaves it into topical 5-ASA (therapeutic) and sulfapyridine (systemically absorbed, responsible for most ADRs)."
      },
      {
        "id": "git_phm_l1_3_mtf_5_b",
        "label": "B",
        "text": "Glucocorticoids are effective for both inducing and maintaining long-term remission in inflammatory bowel disease.",
        "isTrue": false,
        "trapWord": "and maintaining long-term",
        "rationale": "Glucocorticoids induce remission ONLY; they do NOT maintain remission in IBD."
      },
      {
        "id": "git_phm_l1_3_mtf_5_c",
        "label": "C",
        "text": "Budesonide MMX undergoes extensive first-pass metabolism, resulting in fewer systemic adverse effects than prednisolone.",
        "isTrue": true,
        "rationale": "Budesonide MMX has high first-pass hepatic metabolism and low systemic bioavailability, minimizing systemic corticosteroid ADRs."
      },
      {
        "id": "git_phm_l1_3_mtf_5_d",
        "label": "D",
        "text": "Low TPMT activity shunts 6-mercaptopurine metabolism toward active 6-thioguanine nucleotides, increasing the risk of severe myelosuppression.",
        "isTrue": true,
        "rationale": "Low TPMT activity (~10% minimal) diverts 6-MP via HPRT toward active 6-TG nucleotides, causing severe bone marrow suppression/myelosuppression."
      },
      {
        "id": "git_phm_l1_3_mtf_5_e",
        "label": "E",
        "text": "Methotrexate is safe for use during pregnancy in women with steroid-dependent Crohn's disease.",
        "isTrue": false,
        "trapWord": "safe",
        "rationale": "Methotrexate (a DHFR inhibitor) is teratogenic and is absolutely contraindicated in pregnancy."
      }
    ]
  },
  {
    "id": "git_phm_l1_3_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug is the MOST appropriate choice — Ondansetron",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old woman with ovarian carcinoma is scheduled to receive high-dose cisplatin chemotherapy. Her oncologist prescribes an intravenous antiemetic prior to infusion to prevent acute chemotherapy-induced nausea and vomiting by blocking receptors in the chemoreceptor trigger zone and gastrointestinal tract.",
    "question": "Which drug is the MOST appropriate choice?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Hyoscine",
        "rationale": "Muscarinic antagonist used for motion sickness prophylaxis/treatment, not first-line for cisplatin-induced CINV."
      },
      {
        "letter": "B",
        "text": "Betahistine",
        "rationale": "H₃ antagonist and weak H₁ agonist used specifically in Ménière's disease."
      },
      {
        "letter": "C",
        "text": "Ondansetron",
        "rationale": "5-HT₃ receptor antagonist acting primarily in the CTZ and GI tract; first-line for cytotoxic chemotherapy (e.g., cisplatin), radiation, and postoperative nausea and vomiting (PONV)."
      },
      {
        "letter": "D",
        "text": "Domperidone",
        "rationale": "Peripheral D₂ antagonist used for gastroparesis and GERD; less potent than 5-HT₃ antagonists for high-emetogenic cisplatin CINV."
      }
    ],
    "clinicalPearl": "5-HT₃ antagonists (ondansetron, granisetron, palonosetron) are the cornerstone for acute cisplatin-induced CINV and PONV."
  },
  {
    "id": "git_phm_l1_3_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug is the MOST likely cause of this adverse reac — Metoclopramide",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 9-year-old boy with viral gastroenteritis receives an antiemetic injection at a clinic for persistent vomiting. Two hours later, he is brought to the emergency department with involuntary upward deviation of his eyes and painful neck spasms.",
    "question": "Which drug is the MOST likely cause of this adverse reaction?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Aprepitant",
        "rationale": "NK₁ receptor antagonist used in CINV; does not block striatal D₂ receptors."
      },
      {
        "letter": "B",
        "text": "Domperidone",
        "rationale": "Peripheral D₂ antagonist with minimal BBB penetration and a very low incidence of EPS."
      },
      {
        "letter": "C",
        "text": "Ondansetron",
        "rationale": "Causes headache, dizziness, and constipation, not extrapyramidal dystonia."
      },
      {
        "letter": "D",
        "text": "Metoclopramide",
        "rationale": "Crosses the blood-brain barrier and blocks central D₂ receptors, frequently precipitating acute extrapyramidal symptoms (dystonia, oculogyric crisis, parkinsonism), especially in children."
      }
    ],
    "clinicalPearl": "Acute dystonia and oculogyric crisis in children after an antiemetic point straight to central D₂ blockade by metoclopramide."
  },
  {
    "id": "git_phm_l1_3_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which serious adverse effect is MOST important to monito — QT interval prolongation",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 76-year-old man with long-standing type 2 diabetes mellitus and gastroparesis is started on high-dose domperidone to improve gastric emptying. He has a history of ischemic heart disease.",
    "question": "Which serious adverse effect is MOST important to monitor in this patient?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "QT interval prolongation",
        "rationale": "Domperidone carries a risk of QT prolongation and cardiac arrhythmias, especially at high doses in elderly patients."
      },
      {
        "letter": "B",
        "text": "Pseudomembranous colitis",
        "rationale": "Listed ADR of the macrolide prokinetic erythromycin, not domperidone."
      },
      {
        "letter": "C",
        "text": "Acute oculogyric crisis",
        "rationale": "Classic EPS of metoclopramide, rare with domperidone due to poor BBB penetration."
      },
      {
        "letter": "D",
        "text": "Severe hypotension with apomorphine",
        "rationale": "Specific contraindicated interaction of 5-HT₃ antagonists like ondansetron."
      }
    ],
    "clinicalPearl": "Domperidone spares the brain (low EPS) compared to metoclopramide, but watch the heart (QT prolongation/arrhythmias), especially in elderly patients."
  },
  {
    "id": "git_phm_l1_3_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which pharmacological phenomenon BEST explains this loss — Tachyphylaxis",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man in the intensive care unit with acute gastric stasis is treated with intravenous erythromycin to stimulate gastric emptying. Although his gastric residual volumes improve markedly on day 1, the prokinetic effect rapidly disappears by day 4 despite continued dosing.",
    "question": "Which pharmacological phenomenon BEST explains this loss of efficacy?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Hepatic enzyme induction",
        "rationale": "Erythromycin is a CYP3A4 inhibitor, not an inducer."
      },
      {
        "letter": "B",
        "text": "Tachyphylaxis",
        "rationale": "Erythromycin (a motilin receptor agonist) rapidly loses prokinetic effectiveness due to tachyphylaxis (motilin receptor desensitization), restricting it to short-term use."
      },
      {
        "letter": "C",
        "text": "Competitive receptor antagonism",
        "rationale": "Erythromycin is an agonist at motilin receptors, not an antagonist."
      },
      {
        "letter": "D",
        "text": "Impaired renal excretion",
        "rationale": "Would increase drug accumulation and toxicity rather than cause rapid loss of efficacy."
      }
    ],
    "clinicalPearl": "Erythromycin is a potent short-term motilin agonist for acute gastric stasis, but rapid tachyphylaxis limits prolonged therapy."
  },
  {
    "id": "git_phm_l1_3_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug is the MOST appropriate recommendation — Hyoscine",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 32-year-old marine biologist frequently experiences severe nausea and vomiting during ferry crossings. She wants a prophylactic medication delivered as a transdermal patch that causes less drowsiness than antihistamines.",
    "question": "Which drug is the MOST appropriate recommendation?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Ondansetron",
        "rationale": "5-HT₃ antagonist used for CINV/PONV, not motion sickness."
      },
      {
        "letter": "B",
        "text": "Prochlorperazine",
        "rationale": "Phenothiazine D₂ antagonist with significant sedation and EPS risks."
      },
      {
        "letter": "C",
        "text": "Hyoscine",
        "rationale": "Muscarinic antagonist (scopolamine) available orally or as a transdermal patch for motion sickness prophylaxis/treatment, with poor CNS penetration causing less sedation."
      },
      {
        "letter": "D",
        "text": "Promethazine",
        "rationale": "H₁ antagonist effective for motion sickness, but causes pronounced sedation and is not given as a transdermal patch."
      }
    ],
    "clinicalPearl": "Transdermal hyoscine (scopolamine) is a classic exam pick for motion sickness prophylaxis with less sedation than H₁ antihistamines."
  },
  {
    "id": "git_phm_l1_3_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug was MOST likely added — Aprepitant",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man receiving highly emetogenic chemotherapy continues to experience vomiting despite prophylaxis with ondansetron and dexamethasone. His oncologist adds an oral antiemetic that blocks substance P binding in both the chemoreceptor trigger zone and the vomiting center.",
    "question": "Which drug was MOST likely added?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Haloperidol",
        "rationale": "Central D₂ antagonist, not an NK₁ antagonist."
      },
      {
        "letter": "B",
        "text": "Granisetron",
        "rationale": "Another 5-HT₃ receptor antagonist; redundant with ondansetron."
      },
      {
        "letter": "C",
        "text": "Nabilone",
        "rationale": "Synthetic cannabinoid acting on CB₁ receptors for refractory CINV, not substance P/NK₁ blockade."
      },
      {
        "letter": "D",
        "text": "Aprepitant",
        "rationale": "Neurokinin-1 (NK₁) receptor antagonist (oral; fosaprepitant IV) that blocks substance P in the CTZ and vomiting center, used in combination for CINV."
      }
    ],
    "clinicalPearl": "Triple therapy for highly emetogenic CINV combines a 5-HT₃ antagonist (ondansetron), a glucocorticoid (dexamethasone), and an NK₁ antagonist (aprepitant)."
  },
  {
    "id": "git_phm_l1_3_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which agent is the BEST choice — Lactulose",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man with alcoholic liver cirrhosis is admitted with confusion, drowsiness, and flapping tremor due to hepatic encephalopathy. The medical team initiates a laxative that is metabolized in the colon to trap ammonia and accelerate bowel transit.",
    "question": "Which agent is the BEST choice?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Lactulose",
        "rationale": "Synthetic nondigestible disaccharide (galactose + fructose) that traps ammonia in the colon and increases transit, making it first-line for hepatic encephalopathy."
      },
      {
        "letter": "B",
        "text": "Psyllium",
        "rationale": "Bulk-forming hydrophilic mucilloid that increases bacterial mass; does not trap ammonia for hepatic encephalopathy."
      },
      {
        "letter": "C",
        "text": "Docusate sodium",
        "rationale": "Anionic surfactant stool softener that lowers surface tension; no role in ammonia trapping."
      },
      {
        "letter": "D",
        "text": "Bisacodyl",
        "rationale": "Stimulant diphenylmethane laxative that irritates mucosa; does not acidify colonic contents to trap ammonia."
      }
    ],
    "clinicalPearl": "Lactulose (galactose + fructose) treats hepatic encephalopathy by trapping ammonia in the colon and speeding stool transit."
  },
  {
    "id": "git_phm_l1_3_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which serious adverse outcome is he at HIGHEST risk of d — Acute phosphate nephropathy",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 74-year-old man with stage 3 chronic kidney disease, hypertension, and osteoarthritis is taking ramipril and ibuprofen daily. Before a screening colonoscopy, he is inadvertently given an oral sodium phosphate bowel preparation.",
    "question": "Which serious adverse outcome is he at HIGHEST risk of developing?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Paralytic ileus",
        "rationale": "Toxicity associated with opioid antidiarrhoeals such as loperamide."
      },
      {
        "letter": "B",
        "text": "Acute phosphate nephropathy",
        "rationale": "Sodium phosphate saline laxatives carry a well-known risk of acute phosphate nephropathy and are contraindicated in the elderly, renal dysfunction, and patients on ACE inhibitors, ARBs, or NSAIDs."
      },
      {
        "letter": "C",
        "text": "Gallstone formation",
        "rationale": "Characteristic adverse effect of octreotide."
      },
      {
        "letter": "D",
        "text": "Colonic ischemia",
        "rationale": "Associated with mucosal irritation from stimulant laxatives such as bisacodyl."
      }
    ],
    "clinicalPearl": "Avoid sodium phosphate laxatives in the elderly, renal impairment, or patients on ACEi/ARBs/NSAIDs due to acute phosphate nephropathy; use PEG-electrolyte solutions instead. ## Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_phm_l1_3_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "The next morning, he is alarmed to notice black-colored  — Bismuth subsalicylate",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 26-year-old backpacker develops acute watery traveler's diarrhea and takes an over-the-counter antidiarrhoeal purchased at a pharmacy.",
    "question": "The next morning, he is alarmed to notice black-colored stools and dark staining of his tongue, although he feels clinically better with no melena odor or hemodynamic instability. Which agent is the MOST likely cause?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Kaolin-pectin",
        "rationale": "Bulk-forming/hygroscopic agent used in acute diarrhea/IBS; does not cause bismuth sulfide staining."
      },
      {
        "letter": "B",
        "text": "Loperamide",
        "rationale": "Opioid antidiarrhoeal that causes constipation, not black tongue or dark stools."
      },
      {
        "letter": "C",
        "text": "Bismuth subsalicylate",
        "rationale": "Reacts with gastric HCl to produce bismuth oxychloride and salicylic acid (antisecretory, anti-inflammatory, antimicrobial); forms bismuth sulfide in the GI tract, causing harmless dark stools and black staining of the tongue."
      },
      {
        "letter": "D",
        "text": "Cholestyramine",
        "rationale": "Bile acid sequestrant; does not stain the tongue black."
      }
    ],
    "clinicalPearl": "Harmless black stools and a dark tongue in a patient treating traveler's diarrhea are classic bismuth sulfide effects of bismuth subsalicylate."
  },
  {
    "id": "git_phm_l1_3_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug is the MOST appropriate treatment — Cholestyramine",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old woman who underwent surgical resection of her distal ileum for complicated Crohn's disease presents 3 months later with persistent watery diarrhea. Stool cultures are negative, and unabsorbed bile salts entering the colon are suspected as the cause.",
    "question": "Which drug is the MOST appropriate treatment?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Octreotide",
        "rationale": "Somatostatin analogue reserved for secretory diarrhea from neuroendocrine tumors (carcinoid, gastrinoma) and dumping syndrome."
      },
      {
        "letter": "B",
        "text": "Bismuth subsalicylate",
        "rationale": "Used for traveler's diarrhea and acute gastroenteritis; does not sequester excess colonic bile acids."
      },
      {
        "letter": "C",
        "text": "Loperamide",
        "rationale": "Slows motility via MOR, but does not address the underlying bile-acid-induced colonic secretion."
      },
      {
        "letter": "D",
        "text": "Cholestyramine",
        "rationale": "Bile acid sequestrant (along with colestipol) that binds unabsorbed bile acids and bacterial toxins, specifically indicated for bile-acid diarrhea after distal ileum resection."
      }
    ],
    "clinicalPearl": "Distal ileal resection impairs bile acid reabsorption; bind excess colonic bile acids directly with cholestyramine or colestipol."
  },
  {
    "id": "git_phm_l1_3_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug was MOST likely prescribed — Octreotide",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old man with a metastatic carcinoid (neuroendocrine) tumor presents with refractory profuse secretory diarrhea and episodic facial flushing. His oncologist starts a subcutaneous somatostatin analogue to suppress 5-HT and gastrointestinal peptide release as well as tumor cell proliferation.",
    "question": "Which drug was MOST likely prescribed?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Octreotide",
        "rationale": "Somatostatin analogue that inhibits 5-HT and GI peptide secretion and cell proliferation, indicated for carcinoid/neuroendocrine tumors, gastrinomas, and dumping syndrome."
      },
      {
        "letter": "B",
        "text": "Colestipol",
        "rationale": "Bile acid sequestrant for bile-acid diarrhea, not carcinoid secretory diarrhea."
      },
      {
        "letter": "C",
        "text": "Prucalopride",
        "rationale": "5-HT₄ agonist prokinetic used for constipation, which would worsen diarrhea."
      },
      {
        "letter": "D",
        "text": "Diphenoxylate",
        "rationale": "Opioid anti-motility drug; does not inhibit neuroendocrine hormone secretion or tumor proliferation."
      }
    ],
    "clinicalPearl": "Octreotide is the go-to agent for secretory diarrhea in carcinoid tumors, gastrinomas, and dumping syndrome — monitor for gallstone formation."
  },
  {
    "id": "git_phm_l1_3_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which component of sulfasalazine is MOST responsible for — Sulfapyridine",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 29-year-old man with mild-to-moderate ulcerative colitis achieves remission on oral sulfasalazine. Six months later, he and his wife seek fertility evaluation, and semen analysis reveals reversible oligospermia alongside mild macrocytic anemia from impaired folate absorption.",
    "question": "Which component of sulfasalazine is MOST responsible for these systemic adverse effects?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "N-acetyl-5-ASA",
        "rationale": "Inactive metabolite of 5-ASA, not the driver of sulfapyridine toxicity."
      },
      {
        "letter": "B",
        "text": "Sulfapyridine",
        "rationale": "Carrier moiety absorbed systemically, acetylated in the liver, and renally excreted; has no therapeutic action in UC and causes most systemic ADRs (reversible oligospermia, ↓ folate absorption, GI upset, bone marrow suppression, Stevens-Johnson syndrome, G6PD hemolysis)."
      },
      {
        "letter": "C",
        "text": "5-aminosalicylic acid (5-ASA)",
        "rationale": "Poorly absorbed active moiety acting topically in the colon (inhibits COX/LOX, NF-κB, IL-1/TNF-α); well tolerated with only rare nephrotoxicity."
      },
      {
        "letter": "D",
        "text": "Bacterial azoreductase",
        "rationale": "Colonic bacterial enzyme that cleaves sulfasalazine; not a drug moiety."
      }
    ],
    "clinicalPearl": "In sulfasalazine, 5-ASA does the healing in the colon while sulfapyridine causes the systemic toxicity (oligospermia, folate deficiency, SJS, G6PD hemolysis)."
  },
  {
    "id": "git_phm_l1_3_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Select the SINGLE best answer. — NUDT15",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 31-year-old Malaysian woman with steroid-dependent ulcerative colitis is started on azathioprine to maintain remission after pre-treatment TPMT enzyme testing comes back normal. Within 3 weeks, she develops severe early-onset leukopenia. A genetic variant in which enzyme or gene is the MOST likely explanation?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Xanthine oxidase (XO)",
        "rationale": "Converts 6-MP to inactive 6-TU; inhibited by allopurinol, not the classic Asian genetic cause of early leukopenia with normal TPMT."
      },
      {
        "letter": "B",
        "text": "Hypoxanthine-guanine phosphoribosyltransferase (HPRT)",
        "rationale": "Converts 6-MP to active 6-TG nucleotides; deficiency would reduce rather than increase myelosuppression."
      },
      {
        "letter": "C",
        "text": "NUDT15",
        "rationale": "NUDT15 mutation is common in Asian populations and predisposes patients on thiopurines (azathioprine/6-MP) to severe early leukopenia even when TPMT activity is normal."
      },
      {
        "letter": "D",
        "text": "Dihydrofolate reductase (DHFR)",
        "rationale": "Target enzyme inhibited by methotrexate, not thiopurines."
      }
    ],
    "clinicalPearl": "Always remember both thiopurine pharmacogenetic traps: low TPMT activity shunts 6-MP to toxic 6-TG, and NUDT15 mutations (common in Asians) trigger early leukopenia."
  },
  {
    "id": "git_phm_l1_3_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which pre-treatment infectious disease screening is MOST — Tuberculosis and hepatitis B",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old man with moderate-to-severe fistulizing Crohn's disease has failed corticosteroids and azathioprine. His gastroenterologist plans to initiate infliximab therapy.",
    "question": "Which pre-treatment infectious disease screening is MOST essential before starting this biologic?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Epstein-Barr virus and cytomegalovirus",
        "rationale": "Not the mandatory pre-biologic screening pair specified for anti-TNF-α initiation."
      },
      {
        "letter": "B",
        "text": "Helicobacter pylori and Clostridioides difficile",
        "rationale": "GI pathogens unrelated to systemic anti-TNF-α reactivation screening."
      },
      {
        "letter": "C",
        "text": "HIV and syphilis",
        "rationale": "Not the primary mandatory reactivation screen highlighted for anti-TNF-α biologics in the lecture."
      },
      {
        "letter": "D",
        "text": "Tuberculosis and hepatitis B",
        "rationale": "Anti-TNF-α biologics (infliximab, adalimumab, golimumab) carry a high risk of reactivating latent tuberculosis and hepatitis B; mandatory screening for TB and Hep B is required before initiation."
      }
    ],
    "clinicalPearl": "Before starting any anti-TNF-α biologic (infliximab, adalimumab, golimumab), screen for latent tuberculosis and hepatitis B."
  },
  {
    "id": "git_phm_l1_3_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Which drug is the MOST appropriate choice — Cyclosporine",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 27-year-old woman is admitted with acute severe ulcerative colitis passing 10 bloody stools daily with tachycardia and elevated CRP. After 5 days of intravenous hydrocortisone, she shows minimal clinical improvement. Her gastroenterologist initiates a calcineurin inhibitor as short-term rescue therapy to bridge her to thiopurine maintenance.",
    "question": "Which drug is the MOST appropriate choice?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Cyclosporine",
        "rationale": "Calcineurin inhibitor that decreases IL-2 transcription and T-cell activation; used as short-term rescue therapy in acute severe UC as a bridge to thiopurines."
      },
      {
        "letter": "B",
        "text": "Mesalazine",
        "rationale": "5-ASA agent for mild-to-moderate UC induction and maintenance, ineffective for steroid-refractory acute severe UC."
      },
      {
        "letter": "C",
        "text": "Vedolizumab",
        "rationale": "Gut-selective anti-integrin biologic; not a calcineurin inhibitor."
      },
      {
        "letter": "D",
        "text": "Budesonide MMX",
        "rationale": "Locally acting oral glucocorticoid with high first-pass metabolism for mild-to-moderate disease, not IV rescue therapy in steroid-refractory acute severe UC."
      }
    ],
    "clinicalPearl": "Cyclosporine inhibits IL-2 and T-cell activation, serving as rapid short-term rescue therapy in steroid-refractory acute severe UC to bridge to thiopurines. ---"
  },
  {
    "id": "git_phm_l1_3_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Antiemetics & Prokinetics",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 65-year-old man with diabetic gastroparesis and a history of ischemic heart disease is evaluated for prokinetic therapy, while another oncology patient is being prepared for cisplatin chemotherapy.\n(a) Compare metoclopramide and domperidone with respect to blood-brain barrier (BBB) penetration, extrapyramidal symptoms (EPS), and cardiac safety risk. (3 M)\n(b) Outline three (3) distinct pharmacological classes of antiemetics used in chemotherapy-induced nausea and vomiting (CINV), naming one (1) prototype drug for each class. (3 M)",
    "totalMarks": 6.5,
    "modelAnswer": "Part (a) — 3 Marks (1 M per comparison parameter):\nBBB penetration (1 M): Metoclopramide crosses the BBB (0.5 M), whereas domperidone is a peripheral D₂ antagonist that does NOT cross the BBB significantly (0.5 M).\nEPS risk (1 M): Metoclopramide carries a high risk of EPS (dystonia, oculogyric crisis, parkinsonism, tardive dyskinesia; especially in children) (0.5 M), whereas domperidone causes significantly less EPS (0.5 M).\nCardiac safety risk (1 M): Domperidone carries a risk of QT interval prolongation and cardiac arrhythmias (especially at high doses in elderly patients) (1 M). (Accept note that both share t½ 4–5 h, renal excretion, and hyperprolactinemia as bonus context, not replacing the 3 requested parameters.)\nPart (b) — 3 Marks (0.5 M per valid class + 0.5 M per matching prototype drug; max 3 classes):\n5-HT₃ receptor antagonists (0.5 M) — e.g., ondansetron / granisetron / palonosetron (0.5 M).\nNK₁ receptor antagonists (0.5 M) — e.g., aprepitant / fosaprepitant (0.5 M).\nGlucocorticoids (0.5 M) — e.g., dexamethasone (0.5 M).\n(Also accepted: Dopamine [D₂] antagonists [0.5 M] — metoclopramide / domperidone / prochlorperazine [0.5 M]; or Cannabinoids [0.5 M] — nabilone for refractory CINV [0.5 M].)",
    "rubric": [
      {
        "id": "git_phm_l1_3_seq_1_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r2",
        "label": "BBB penetration : Metoclopramide crosses the BBB , whereas domperidone is a peripheral D₂ antagonist that does NOT cross the BBB significant",
        "marks": 1,
        "keywords": [
          "penetration",
          "metoclopramide",
          "crosses",
          "whereas",
          "domperidone",
          "peripheral"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r3",
        "label": "EPS risk : Metoclopramide carries a high risk of EPS (dystonia, oculogyric crisis, parkinsonism, tardive dyskinesia; especially in children)",
        "marks": 1,
        "keywords": [
          "risk",
          "metoclopramide",
          "carries",
          "high",
          "whereas",
          "domperidone"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r4",
        "label": "Cardiac safety risk : Domperidone carries a risk of QT interval prolongation and cardiac arrhythmias (especially at high doses in elderly pa",
        "marks": 1,
        "keywords": [
          "cardiac",
          "safety",
          "risk",
          "domperidone",
          "carries",
          "interval"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r5",
        "label": "5-HT₃ receptor antagonists — e.g., ondansetron / granisetron / palonosetron",
        "marks": 0.5,
        "keywords": [
          "5-ht",
          "receptor",
          "antagonists",
          "ondansetron",
          "granisetron",
          "palonosetron"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r6",
        "label": "NK₁ receptor antagonists — e.g., aprepitant / fosaprepitant",
        "marks": 0.5,
        "keywords": [
          "receptor",
          "antagonists",
          "aprepitant",
          "fosaprepitant"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r7",
        "label": "Glucocorticoids — e.g., dexamethasone",
        "marks": 0.5,
        "keywords": [
          "glucocorticoids",
          "dexamethasone"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_1_r8",
        "label": "(Also accepted: Dopamine [D₂] antagonists [0.5 M] — metoclopramide / domperidone / prochlorperazine [0.5 M]; or Cannabinoids [0.5 M] — nabil",
        "marks": 1,
        "keywords": [
          "(also accepted: dopa"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l1_3_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Laxatives & Bowel Preparation",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 55-year-old man with cirrhosis presents with hepatic encephalopathy, while a 72-year-old woman with chronic kidney disease on an ACE inhibitor requires bowel preparation for colonoscopy.\n(a) Explain the mechanism of action and state two (2) clinical uses of lactulose. (3 M)\n(b) State why polyethylene glycol (PEG)-electrolyte solutions are preferred for bowel preparation and list two (2) contraindications or high-risk groups for sodium phosphate saline laxatives. (3 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — 3 Marks:\nComposition & osmotic mechanism (1 M): Synthetic nondigestible disaccharide of galactose + fructose (0.5 M) that draws water osmotically into the colon / increases transit (0.5 M).\nAmmonia-trapping mechanism (1 M): Metabolized in the colon to trap ammonia (NH₃ → NH₄⁺) and facilitate its excretion in stool (1 M).\nTwo clinical uses (1 M; 0.5 M each): Constipation (0.5 M) and hepatic encephalopathy (0.5 M).\nPart (b) — 3 Marks:\nAdvantage of PEG-electrolyte solutions (1 M): Causes minimal ionic/electrolyte or fluid shifts during bowel cleansing for surgery, endoscopy, or radiology (1 M).\nTwo contraindications/high-risk groups for sodium phosphate (2 M; 1 M each, max 2 M; accept any two):\nElderly patients (1 M).\nRenal dysfunction / chronic kidney disease (risk of acute phosphate nephropathy) (1 M).\nConcurrent use of ACE inhibitors, ARBs, or NSAIDs (1 M).\nCardiac disease / patients on diuretics (relative contraindication) (1 M).",
    "rubric": [
      {
        "id": "git_phm_l1_3_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r2",
        "label": "Composition & osmotic mechanism : Synthetic nondigestible disaccharide of galactose + fructose that draws water osmotically into the colon /",
        "marks": 1,
        "keywords": [
          "composition",
          "osmotic",
          "mechanism",
          "synthetic",
          "nondigestible",
          "disaccharide"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r3",
        "label": "Ammonia-trapping mechanism : Metabolized in the colon to trap ammonia (NH₃ → NH₄⁺) and facilitate its excretion in stool",
        "marks": 1,
        "keywords": [
          "ammonia-trapping",
          "mechanism",
          "metabolized",
          "colon",
          "trap",
          "ammonia"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r4",
        "label": "Two clinical uses : Constipation and hepatic encephalopathy",
        "marks": 1,
        "keywords": [
          "clinical",
          "uses",
          "constipation",
          "hepatic",
          "encephalopathy"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r6",
        "label": "Advantage of PEG-electrolyte solutions : Causes minimal ionic/electrolyte or fluid shifts during bowel cleansing for surgery, endoscopy, or ",
        "marks": 1,
        "keywords": [
          "advantage",
          "peg-electrolyte",
          "solutions",
          "causes",
          "minimal",
          "ionic"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r7",
        "label": "Elderly patients",
        "marks": 1,
        "keywords": [
          "elderly",
          "patients"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r8",
        "label": "Renal dysfunction / chronic kidney disease (risk of acute phosphate nephropathy)",
        "marks": 1,
        "keywords": [
          "renal",
          "dysfunction",
          "chronic",
          "kidney",
          "disease"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r9",
        "label": "Concurrent use of ACE inhibitors, ARBs, or NSAIDs",
        "marks": 1,
        "keywords": [
          "concurrent",
          "inhibitors",
          "arbs",
          "nsaids"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_2_r10",
        "label": "Cardiac disease / patients on diuretics (relative contraindication)",
        "marks": 1,
        "keywords": [
          "cardiac",
          "disease",
          "patients",
          "diuretics"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l1_3_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Antidiarrhoeal Pharmacology",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the pharmacological mechanism and two (2) safety or toxicity considerations of loperamide in acute diarrhea. (3 M)\n(b) For each of the following antidiarrhoeal drugs, state one (1) specific clinical indication and one (1) characteristic adverse effect: bismuth subsalicylate, cholestyramine, and octreotide. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks:\nMechanism of action (2 M; 0.5 M per key point, max 2 M):\nμ-opioid receptor (MOR) agonist in the gut wall (0.5 M) with poor CNS penetration (0.5 M).\nSlows intestinal motility / increases transit time and enhances fluid absorption (0.5 M).\nIncreases anal sphincter tone and exerts antisecretory activity (e.g., against cholera toxin) (0.5 M).\nTwo safety/toxicity considerations (1 M; 0.5 M each; accept any two):\nAvoid in children under 2 years of age (0.5 M).\nToxicity includes constipation, CNS depression, or paralytic ileus (0.5 M each).\nPart (b) — 3 Marks (0.5 M for indication + 0.5 M for ADR per drug):\nBismuth subsalicylate (1 M): Indication: traveler's diarrhea or acute gastroenteritis (0.5 M). ADR: dark/black stools or black staining of the tongue (via bismuth sulfide) (0.5 M).\nCholestyramine (1 M): Indication: bile-acid diarrhea following distal ileum resection (0.5 M). ADR: GI upset / constipation / impaired absorption of co-administered drugs or fat-soluble vitamins (0.5 M).\nOctreotide (1 M): Indication: secretory diarrhea in neuroendocrine/carcinoid tumors, gastrinomas, or dumping syndrome (0.5 M). ADR: gallstone formation, nausea, or bloating (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l1_3_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r2",
        "label": "μ-opioid receptor (MOR) agonist in the gut wall with poor CNS penetration",
        "marks": 0.5,
        "keywords": [
          "-opioid",
          "receptor",
          "agonist",
          "wall",
          "poor",
          "penetration"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r3",
        "label": "Slows intestinal motility / increases transit time and enhances fluid absorption",
        "marks": 0.5,
        "keywords": [
          "slows",
          "intestinal",
          "motility",
          "increases",
          "transit",
          "time"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r4",
        "label": "Increases anal sphincter tone and exerts antisecretory activity (e.g., against cholera toxin)",
        "marks": 0.5,
        "keywords": [
          "increases",
          "anal",
          "sphincter",
          "tone",
          "exerts",
          "antisecretory"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r5",
        "label": "Two safety/toxicity considerations :",
        "marks": 1,
        "keywords": [
          "safety",
          "toxicity",
          "considerations"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r6",
        "label": "Avoid in children under 2 years of age",
        "marks": 0.5,
        "keywords": [
          "avoid",
          "children",
          "under",
          "years"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r7",
        "label": "Toxicity includes constipation, CNS depression, or paralytic ileus",
        "marks": 0.5,
        "keywords": [
          "toxicity",
          "includes",
          "constipation",
          "depression",
          "paralytic",
          "ileus"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r8",
        "label": "Part (b) — 3 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r9",
        "label": "Bismuth subsalicylate : Indication: traveler's diarrhea or acute gastroenteritis ADR: dark/black stools or black staining of the tongue (via",
        "marks": 1,
        "keywords": [
          "bismuth",
          "subsalicylate",
          "indication",
          "traveler",
          "diarrhea",
          "acute"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r10",
        "label": "Cholestyramine : Indication: bile-acid diarrhea following distal ileum resection ADR: GI upset / constipation / impaired absorption of co-ad",
        "marks": 1,
        "keywords": [
          "cholestyramine",
          "indication",
          "bile-acid",
          "diarrhea",
          "following",
          "distal"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_3_r11",
        "label": "Octreotide : Indication: secretory diarrhea in neuroendocrine/carcinoid tumors, gastrinomas, or dumping syndrome ADR: gallstone formation, n",
        "marks": 1,
        "keywords": [
          "octreotide",
          "indication",
          "secretory",
          "diarrhea",
          "neuroendocrine",
          "carcinoid"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l1_3_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Aminosalicylates & Glucocorticoids in IBD",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 30-year-old woman with mild-to-moderate ulcerative colitis is started on oral sulfasalazine, and later experiences an acute flare requiring glucocorticoid therapy.\n(a) Explain the colonic activation and local anti-inflammatory mechanism of sulfasalazine, and list two (2) adverse effects attributable to sulfapyridine. (3 M)\n(b) Explain why glucocorticoids are restricted to induction rather than maintenance of IBD remission, and state the pharmacological advantage of budesonide MMX over oral prednisolone. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks:\nColonic activation (1 M): Oral prodrug (~70% reaches colon) cleaved by colonic bacterial azoreductase (0.5 M) into active topical 5-ASA and systemically absorbed sulfapyridine (0.5 M).\nLocal anti-inflammatory mechanism of 5-ASA (1 M; 0.5 M per key pathway, max 1 M): Inhibits COX and LOX pathways (0.5 M), suppresses NF-κB / pro-inflammatory cytokines (IL-1, TNF-α), and scavenges free radicals (0.5 M).\nTwo sulfapyridine ADRs (1 M; 0.5 M each; accept any two): GI upset, bone marrow suppression, Stevens-Johnson syndrome, reversible oligospermia, hemolysis in G6PD deficiency, decreased folate absorption, or rare interstitial nephritis (0.5 M each).\nPart (b) — 3 Marks:\nWhy induction only, NOT maintenance (2 M): Glucocorticoids induce rapid remission by inhibiting PLA₂ (↓ prostaglandins/leukotrienes) and pro-inflammatory cytokines (NF-κB/AP-1) (0.5 M), but do NOT maintain long-term remission (0.5 M) and prolonged use causes severe systemic adverse effects — osteoporosis (requiring Ca + Vitamin D prophylaxis), hyperglycemia, hypertension, infection risk, and adrenal suppression (1 M for naming at least two systemic ADRs).\nAdvantage of budesonide MMX (1 M): Undergoes high first-pass hepatic metabolism (0.5 M), yielding low systemic bioavailability and fewer systemic corticosteroid adverse effects than oral prednisolone (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l1_3_seq_4_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r2",
        "label": "Colonic activation : Oral prodrug (~70% reaches colon) cleaved by colonic bacterial azoreductase into active topical 5-ASA and systemically ",
        "marks": 1,
        "keywords": [
          "colonic",
          "activation",
          "oral",
          "prodrug",
          "cleaved",
          "bacterial"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r3",
        "label": "Local anti-inflammatory mechanism of 5-ASA : Inhibits COX and LOX pathways , suppresses NF-κB / pro-inflammatory cytokines (IL-1, TNF-α), an",
        "marks": 1,
        "keywords": [
          "local",
          "anti-inflammatory",
          "mechanism",
          "5-asa",
          "inhibits",
          "pathways"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r4",
        "label": "Two sulfapyridine ADRs : GI upset, bone marrow suppression, Stevens-Johnson syndrome, reversible oligospermia, hemolysis in G6PD deficiency,",
        "marks": 1,
        "keywords": [
          "sulfapyridine",
          "adrs",
          "upset",
          "bone",
          "marrow",
          "suppression"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r6",
        "label": "Why induction only, NOT maintenance : Glucocorticoids induce rapid remission by inhibiting PLA₂ (↓ prostaglandins/leukotrienes) and pro-infl",
        "marks": 2,
        "keywords": [
          "induction",
          "maintenance",
          "glucocorticoids",
          "induce",
          "rapid",
          "remission"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_4_r7",
        "label": "Advantage of budesonide MMX : Undergoes high first-pass hepatic metabolism , yielding low systemic bioavailability and fewer systemic cortic",
        "marks": 1,
        "keywords": [
          "advantage",
          "budesonide",
          "undergoes",
          "high",
          "first-pass",
          "hepatic"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l1_3_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-antiemetics-prokinetics-laxatives-antidi",
    "lectureTitle": "LEC 1–3: Antiemetics, Prokinetics, Laxatives, Antidiarrhoeals & IBD Drugs",
    "title": "Thiopurine Pharmacogenetics, Biologics & Antibiotics in IBD",
    "sourceTag": "UiTM GIT · PHM LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 35-year-old Malaysian man with steroid-dependent fistulizing Crohn's disease is being considered for azathioprine, infliximab, and antibiotic therapy.\n(a) Explain how low TPMT activity and NUDT15 mutation predispose patients on azathioprine or 6-mercaptopurine to severe hematological toxicity. (3 M)\n(b) State the primary clinical role of anti-TNF-α biologics (e.g., infliximab) in Crohn's disease and list two (2) specific indications where antibiotics (metronidazole or ciprofloxacin) are justified in IBD. (3 M)",
    "totalMarks": 11,
    "modelAnswer": "Part (a) — 3 Marks:\nLow TPMT activity (2 M): Azathioprine is converted to 6-mercaptopurine (6-MP), which is normally inactivated by TPMT (to 6-MMP) and xanthine oxidase (to 6-TU) (0.5 M). When TPMT activity is low (~10% minimal), 6-MP is shunted via HPRT toward active 6-thioguanine (6-TG) nucleotides (1 M), causing severe myelosuppression / bone marrow suppression (requiring pre-treatment TPMT testing) (0.5 M).\nNUDT15 mutation (1 M): Common in Asian populations (0.5 M) and predisposes patients on thiopurines to severe early-onset leukopenia (0.5 M).\nPart (b) — 3 Marks:\nRole of anti-TNF-α biologics (1 M): Indicated for moderate-to-severe UC/CD and is the best therapy for fistulizing Crohn's disease (also maintains remission; requires pre-treatment TB and Hep B screening) (1 M).\nTwo specific antibiotic indications in IBD (2 M; 1 M each; accept any two — note IBD is non-infectious so antibiotics are NOT routine):\nPerianal fistulas (1 M).\nIntra-abdominal or peri-rectal abscess (1 M).\nPost-operative Crohn's disease (metronidazole delays recurrence) (1 M).",
    "rubric": [
      {
        "id": "git_phm_l1_3_seq_5_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r2",
        "label": "Low TPMT activity : Azathioprine is converted to 6-mercaptopurine (6-MP), which is normally inactivated by TPMT (to 6-MMP) and xanthine oxid",
        "marks": 2,
        "keywords": [
          "tpmt",
          "activity",
          "azathioprine",
          "converted",
          "6-mercaptopurine",
          "normally"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r3",
        "label": "NUDT15 mutation : Common in Asian populations and predisposes patients on thiopurines to severe early-onset leukopenia",
        "marks": 1,
        "keywords": [
          "nudt15",
          "mutation",
          "common",
          "asian",
          "populations",
          "predisposes"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r4",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r5",
        "label": "Role of anti-TNF-α biologics : Indicated for moderate-to-severe UC/CD and is the best therapy for fistulizing Crohn's disease (also maintain",
        "marks": 1,
        "keywords": [
          "role",
          "anti-tnf-",
          "biologics",
          "indicated",
          "moderate-to-severe",
          "best"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r6",
        "label": "Two specific antibiotic indications in IBD :",
        "marks": 2,
        "keywords": [
          "specific",
          "antibiotic",
          "indications"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r7",
        "label": "Perianal fistulas",
        "marks": 1,
        "keywords": [
          "perianal",
          "fistulas"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r8",
        "label": "Intra-abdominal or peri-rectal abscess",
        "marks": 1,
        "keywords": [
          "intra-abdominal",
          "peri-rectal",
          "abscess"
        ]
      },
      {
        "id": "git_phm_l1_3_seq_5_r9",
        "label": "Post-operative Crohn's disease (metronidazole delays recurrence)",
        "marks": 1,
        "keywords": [
          "post-operative",
          "crohn",
          "disease"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l4_5_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Antacids and Proton Pump Inhibitors (PPIs)",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding antacids and proton pump inhibitors in the management of peptic ulcer disease:",
    "statements": [
      {
        "id": "git_phm_l4_5_mtf_1_a",
        "label": "A",
        "text": "Antacids provide rapid epigastric pain relief but have no direct effect on ulcer healing.",
        "isTrue": true,
        "rationale": "Antacids are weak bases that neutralize HCl (`weak base + HCl → salt + water + CO₂`) for rapid pain relief, whereas only antisecretory agents (PPIs and H₂-receptor antagonists) heal ulcers."
      },
      {
        "id": "git_phm_l4_5_mtf_1_b",
        "label": "B",
        "text": "Magnesium hydroxide is a non-systemic antacid that characteristically causes constipation.",
        "isTrue": false,
        "trapWord": "constipation",
        "rationale": "Magnesium hydroxide (Mg²⁺) causes diarrhoea; aluminium hydroxide (Al³⁺) causes constipation, which is why the two are rationally combined."
      },
      {
        "id": "git_phm_l4_5_mtf_1_c",
        "label": "C",
        "text": "Omeprazole is a prodrug that is converted to sulfenamide in the acidic environment of gastric parietal cells.",
        "isTrue": true,
        "rationale": "Omeprazole is a prodrug activated in the acidic parietal cell canaliculus to sulfenamide, which irreversibly binds H⁺-K⁺-ATPase."
      },
      {
        "id": "git_phm_l4_5_mtf_1_d",
        "label": "D",
        "text": "Omeprazole reduces basal gastric acid secretion but has no effect on stimulated acid secretion.",
        "isTrue": false,
        "trapWord": "no effect on stimulated",
        "rationale": "Omeprazole inhibits the final common pathway (H⁺-K⁺-ATPase) and reduces BOTH basal and stimulated gastric acid secretion."
      },
      {
        "id": "git_phm_l4_5_mtf_1_e",
        "label": "E",
        "text": "Co-administration of omeprazole with cimetidine reduces the efficacy of omeprazole.",
        "isTrue": true,
        "rationale": "Cimetidine suppresses gastric acidity, which impairs the acid-dependent activation of the omeprazole prodrug and reduces its efficacy."
      }
    ]
  },
  {
    "id": "git_phm_l4_5_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "H₂-Receptor Antagonists, Mucoprotective Agents & H. pylori Therapy",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding H₂-receptor blockers, mucoprotective drugs, and Helicobacter pylori eradication:",
    "statements": [
      {
        "id": "git_phm_l4_5_mtf_2_a",
        "label": "A",
        "text": "Cimetidine is a competitive H₂-receptor antagonist that reduces nocturnal acid secretion by inhibiting basal acid output.",
        "isTrue": true,
        "rationale": "Cimetidine competitively blocks H₂ receptors on parietal cells, reducing both basal (nocturnal) and stimulated acid secretion."
      },
      {
        "id": "git_phm_l4_5_mtf_2_b",
        "label": "B",
        "text": "Famotidine exhibits strong inhibition of hepatic cytochrome P450 enzymes similar to cimetidine.",
        "isTrue": false,
        "trapWord": "strong inhibition",
        "rationale": "/ \"similar to cimetidine\". Famotidine has zero (0) CYP450 inhibition (vs. cimetidine = 1; ranitidine = 0.1; nizatidine = 0)."
      },
      {
        "id": "git_phm_l4_5_mtf_2_c",
        "label": "C",
        "text": "Carbenoxolone sodium inhibits 11-β-hydroxysteroid dehydrogenase, leading to hypokalaemia and fluid retention.",
        "isTrue": true,
        "rationale": "Carbenoxolone inhibits 11-β-hydroxysteroid dehydrogenase, allowing excess cortisol to activate mineralocorticoid receptors (pseudo-aldosteronism: hypokalaemia, hypertension, oedema, worsening heart failure)."
      },
      {
        "id": "git_phm_l4_5_mtf_2_d",
        "label": "D",
        "text": "Colloidal bismuth salts and sucralfate heal ulcers faster than proton pump inhibitors by suppressing acid secretion.",
        "isTrue": false,
        "trapWord": "faster",
        "rationale": "/ \"suppressing acid secretion\". CBS and sucralfate do NOT suppress gastric acid secretion; they form a local protective barrier and achieve slower, less reliable healing than PPIs."
      },
      {
        "id": "git_phm_l4_5_mtf_2_e",
        "label": "E",
        "text": "First-line triple therapy for H. pylori eradication consists of a PPI plus clarithromycin and amoxicillin (or metronidazole).",
        "isTrue": true,
        "rationale": "First-line triple therapy combines omeprazole (or another PPI for at least 6 weeks) with clarithromycin (14 days) and amoxicillin (14 days), with metronidazole as an alternative antibiotic."
      }
    ]
  },
  {
    "id": "git_phm_l4_5_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Helminth Classification and Benzimidazoles",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding medically important helminths and benzimidazole anthelminthics:",
    "statements": [
      {
        "id": "git_phm_l4_5_mtf_3_a",
        "label": "A",
        "text": "Trematodes (flukes) are flat, leaf-shaped worms that always require a snail as an intermediate host.",
        "isTrue": true,
        "rationale": "Trematodes (e.g., Schistosoma, Fasciola, Clonorchis) are flat, leaf-shaped, unsegmented worms that always require a snail intermediate host."
      },
      {
        "id": "git_phm_l4_5_mtf_3_b",
        "label": "B",
        "text": "Benzimidazoles inhibit β-tubulin polymerisation, leading to impaired microtubule formation and reduced parasite glucose uptake.",
        "isTrue": true,
        "rationale": "Inhibiting β-tubulin disrupts microtubules, decreasing glucose uptake, glycogen stores, and ATP production, resulting in parasite death."
      },
      {
        "id": "git_phm_l4_5_mtf_3_c",
        "label": "C",
        "text": "Mebendazole undergoes first-pass hepatic metabolism to an active metabolite that penetrates the central nervous system.",
        "isTrue": false,
        "trapWord": "Mebendazole",
        "rationale": "/ \"active metabolite\". Mebendazole undergoes first-pass metabolism to an INACTIVE metabolite (only ~10% absorbed); it is ALBENDAZOLE that forms the active metabolite (albendazole sulfoxide) and penetrates the CNS."
      },
      {
        "id": "git_phm_l4_5_mtf_3_d",
        "label": "D",
        "text": "Oral absorption of albendazole is enhanced when taken with a fatty meal.",
        "isTrue": true,
        "rationale": "Albendazole has poor baseline oral absorption that increases significantly when taken with a fatty meal."
      },
      {
        "id": "git_phm_l4_5_mtf_3_e",
        "label": "E",
        "text": "Long-term or high-dose benzimidazole therapy is associated with hepatotoxicity, alopecia, and bone marrow suppression.",
        "isTrue": true,
        "rationale": "High-dose or prolonged benzimidazole therapy can cause elevated liver enzymes/hepatotoxicity, alopecia, and rare bone marrow suppression."
      }
    ]
  },
  {
    "id": "git_phm_l4_5_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Piperazine, Pyrantel Pamoate, Praziquantel & Niclosamide",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the pharmacology of non-benzimidazole anthelminthic agents:",
    "statements": [
      {
        "id": "git_phm_l4_5_mtf_4_a",
        "label": "A",
        "text": "Piperazine acts as a GABA-receptor agonist at the worm neuromuscular junction, causing flaccid paralysis.",
        "isTrue": true,
        "rationale": "Piperazine increases chloride conductance via GABA receptors on worm muscle membranes, causing hyperpolarization and flaccid paralysis."
      },
      {
        "id": "git_phm_l4_5_mtf_4_b",
        "label": "B",
        "text": "Pyrantel pamoate is well absorbed from the gastrointestinal tract and is effective for extraintestinal larval infections.",
        "isTrue": false,
        "trapWord": "well absorbed",
        "rationale": "/ \"extraintestinal\". Pyrantel pamoate has poor GI absorption, is eliminated in stool, and acts strictly in the gut lumen (e.g., Ascaris, Enterobius, hookworm)."
      },
      {
        "id": "git_phm_l4_5_mtf_4_c",
        "label": "C",
        "text": "Praziquantel increases calcium permeability in trematodes and cestodes, causing sustained muscle contraction and tegument damage.",
        "isTrue": true,
        "rationale": "Praziquantel triggers calcium influx in trematodes and cestodes, causing paralysis, tegument damage, dislodgement, and death."
      },
      {
        "id": "git_phm_l4_5_mtf_4_d",
        "label": "D",
        "text": "Praziquantel is the drug of choice for ocular cysticercosis.",
        "isTrue": false,
        "trapWord": "drug of choice",
        "rationale": "Praziquantel is CONTRAINDICATED in ocular cysticercosis (and spinal neurocysticercosis) because inflammation from dying larvae can cause severe local damage."
      },
      {
        "id": "git_phm_l4_5_mtf_4_e",
        "label": "E",
        "text": "Niclosamide inhibits mitochondrial oxidative phosphorylation and acts locally against adult intestinal tapeworms.",
        "isTrue": true,
        "rationale": "Niclosamide is minimally absorbed, acts locally in the intestine, and depletes ATP by inhibiting mitochondrial oxidative phosphorylation in adult tapeworms (Taenia spp., Diphyllobothrium)."
      }
    ]
  },
  {
    "id": "git_phm_l4_5_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Antiprotozoal Drugs and Metronidazole",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding antiprotozoal therapy and the pharmacology of metronidazole:",
    "statements": [
      {
        "id": "git_phm_l4_5_mtf_5_a",
        "label": "A",
        "text": "Metronidazole is a nitroimidazole prodrug that requires reduction by ferredoxin to disrupt DNA structure.",
        "isTrue": true,
        "rationale": "Metronidazole is reduced via ferredoxin in anaerobic protozoa and bacteria into active metabolites that disrupt DNA and inhibit nucleic acid synthesis."
      },
      {
        "id": "git_phm_l4_5_mtf_5_b",
        "label": "B",
        "text": "Metronidazole does not cross the blood-brain barrier and cannot be used for central nervous system infections.",
        "isTrue": false,
        "trapWord": "does not cross",
        "rationale": "Metronidazole is well absorbed orally and parenterally and readily crosses the blood-brain barrier."
      },
      {
        "id": "git_phm_l4_5_mtf_5_c",
        "label": "C",
        "text": "Treatment of Entamoeba histolytica amoebiasis requires metronidazole plus a luminal agent such as paromomycin or diloxanide furoate.",
        "isTrue": true,
        "rationale": "First-line therapy for E. histolytica combines a tissue amoebicide (metronidazole or tinidazole) with a luminal agent (paromomycin or diloxanide furoate) to eradicate cysts."
      },
      {
        "id": "git_phm_l4_5_mtf_5_d",
        "label": "D",
        "text": "In Trichomonas vaginalis infection, both sexual partners should be treated with metronidazole.",
        "isTrue": true,
        "rationale": "Trichomoniasis (frothy green discharge, \"strawberry cervix\") is treated with metronidazole for both partners to prevent reinfection."
      },
      {
        "id": "git_phm_l4_5_mtf_5_e",
        "label": "E",
        "text": "Metronidazole causes a disulfiram-like reaction when consumed with alcohol.",
        "isTrue": true,
        "rationale": "Patients must be advised to avoid alcohol during metronidazole therapy due to the disulfiram-like reaction (nausea, vomiting)."
      }
    ]
  },
  {
    "id": "git_phm_l4_5_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which antacid is the MOST likely cause of his presentati — Sodium bicarbonate",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 74-year-old man with chronic heart failure and stage 3 chronic kidney disease takes large daily doses of an over-the-counter systemic antacid for persistent epigastric burning. Two weeks later, he presents with worsening ankle oedema, elevated blood pressure, and metabolic alkalosis.",
    "question": "Which antacid is the MOST likely cause of his presentation?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Aluminium hydroxide",
        "rationale": "Non-systemic (unabsorbed) antacid that mainly causes constipation, not systemic sodium overload or metabolic alkalosis."
      },
      {
        "letter": "B",
        "text": "Sodium bicarbonate",
        "rationale": "Systemic (absorbed) antacid that causes metabolic alkalosis and sodium overload, precipitating fluid retention, hypertension, and worsening heart failure, especially in elderly, renal, or cardiac patients."
      },
      {
        "letter": "C",
        "text": "Magnesium hydroxide",
        "rationale": "Non-systemic antacid that primarily causes diarrhoea."
      },
      {
        "letter": "D",
        "text": "Sucralfate",
        "rationale": "Aluminium-containing mucoprotective barrier agent that causes constipation and drug absorption interactions, not sodium overload."
      }
    ],
    "clinicalPearl": "Avoid systemic sodium bicarbonate antacids in elderly, renal, or cardiac patients due to metabolic alkalosis and sodium/fluid overload."
  },
  {
    "id": "git_phm_l4_5_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which mechanism BEST explains this prolonged duration of — Irreversible inhibition of H⁺-K⁺-ATPase",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 45-year-old woman diagnosed with an endoscopically confirmed gastric ulcer is prescribed oral omeprazole 20 mg once daily. A medical student notes that omeprazole has a plasma half-life of only 0.5 to 2 hours and asks why once-daily dosing still provides 24-hour acid suppression.",
    "question": "Which mechanism BEST explains this prolonged duration of action?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Slow renal tubular reabsorption",
        "rationale": "Omeprazole's short plasma t½ (0.5–2 h) reflects rapid clearance, not slow reabsorption."
      },
      {
        "letter": "B",
        "text": "Competitive antagonism at H₂ receptors",
        "rationale": "Mechanism of cimetidine and famotidine, not PPIs."
      },
      {
        "letter": "C",
        "text": "Irreversible inhibition of H⁺-K⁺-ATPase",
        "rationale": "Omeprazole's active metabolite (sulfenamide) binds irreversibly to H⁺-K⁺-ATPase in parietal cells, so acid suppression lasts until new proton pump molecules are synthesized."
      },
      {
        "letter": "D",
        "text": "Extensive enterohepatic recirculation",
        "rationale": "Does not explain omeprazole's prolonged acid suppression despite its short plasma half-life."
      }
    ],
    "clinicalPearl": "Despite a short plasma half-life (0.5–2 hours), PPIs work once daily because sulfenamide irreversibly blocks H⁺-K⁺-ATPase until new pumps are synthesized."
  },
  {
    "id": "git_phm_l4_5_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which mechanism BEST explains her iron deficiency from p — Impaired conversion of ferric (Fe³⁺) to fe",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 69-year-old woman has been taking omeprazole daily for 5 years without re-evaluation. She presents with progressive fatigue, numbness in both feet, and pallor. Laboratory studies reveal macrocytic (megaloblastic) anaemia alongside depleted iron stores.",
    "question": "Which mechanism BEST explains her iron deficiency from prolonged PPI therapy?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Increased gastrointestinal occult blood loss",
        "rationale": "PPIs protect against ulcer bleeding rather than causing it."
      },
      {
        "letter": "B",
        "text": "Direct bone marrow suppression by sulfenamide",
        "rationale": "Not the mechanism of PPI-induced anaemia."
      },
      {
        "letter": "C",
        "text": "Chelation of dietary iron in the duodenum",
        "rationale": "Mechanism of antacids and sucralfate/CBS drug-interaction impairment, not chronic PPI hypochlorhydria."
      },
      {
        "letter": "D",
        "text": "Impaired conversion of ferric (Fe³⁺) to ferrous (Fe²⁺) iron",
        "rationale": "Chronic hypochlorhydria reduces conversion of Fe³⁺ to Fe²⁺ and decreases solubilisation of dietary non-haem iron, causing microcytic iron deficiency anaemia (while reduced acid also impairs vitamin B₁₂ release from dietary proteins, causing megaloblastic anaemia and peripheral neuropathy)."
      }
    ],
    "clinicalPearl": "Prolonged PPI therapy can cause BOTH macrocytic (↓ B₁₂ release from food proteins) and microcytic (↓ Fe³⁺ → Fe²⁺ conversion) anaemias, plus enteric infections and C. difficile."
  },
  {
    "id": "git_phm_l4_5_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which drug is the MOST likely cause of these endocrine a — Cimetidine",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 52-year-old man treated for a duodenal ulcer with an oral antisecretory agent returns after 2 months complaining of bilateral tender breast enlargement, milky nipple discharge, and decreased libido.",
    "question": "Which drug is the MOST likely cause of these endocrine adverse effects?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Cimetidine",
        "rationale": "Uniquely among H₂-receptor antagonists, cimetidine inhibits androgen action (gynecomastia, decreased libido, impotence) and interferes with dopaminergic inhibition of prolactin secretion (hyperprolactinemia → galactorrhea)."
      },
      {
        "letter": "B",
        "text": "Omeprazole",
        "rationale": "PPI without antiandrogenic or hyperprolactinemic endocrine toxicity."
      },
      {
        "letter": "C",
        "text": "Famotidine",
        "rationale": "H₂ blocker that lacks cimetidine's endocrine adverse effects."
      },
      {
        "letter": "D",
        "text": "Misoprostol",
        "rationale": "PGE₁ analogue causing severe diarrhoea and uterine contraction, not gynecomastia or galactorrhea."
      }
    ],
    "clinicalPearl": "Endocrine ADRs (gynecomastia, galactorrhea, impotence) and strong CYP450 inhibition are uniquely classic for cimetidine among H₂ blockers."
  },
  {
    "id": "git_phm_l4_5_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which agent is the BEST choice — Famotidine",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old man with atrial fibrillation stabilized on warfarin and epilepsy controlled on phenytoin develops a duodenal ulcer. His physician wants to prescribe an H₂-receptor antagonist with the lowest risk of elevating warfarin and phenytoin to toxic plasma levels.",
    "question": "Which agent is the BEST choice?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Ranitidine",
        "rationale": "Has mild residual CYP450 inhibition (score 0.1) and lower potency/shorter duration (8 h) than famotidine."
      },
      {
        "letter": "B",
        "text": "Famotidine",
        "rationale": "Has zero (0) CYP450 inhibition, the highest relative potency (32× cimetidine), and the longest duration of action (12 h), avoiding warfarin/phenytoin toxicity."
      },
      {
        "letter": "C",
        "text": "Pirenzepine",
        "rationale": "Competitive M₁ antimuscarinic with poor efficacy and anticholinergic risks in elderly patients."
      },
      {
        "letter": "D",
        "text": "Cimetidine",
        "rationale": "Strongly inhibits CYP450 enzymes (score 1), risking toxic accumulation of narrow-therapeutic-index drugs like warfarin and phenytoin."
      }
    ],
    "clinicalPearl": "Cimetidine inhibits CYP450 and pushes narrow-margin drugs (warfarin, phenytoin) to toxic levels; switch to famotidine (zero CYP450 inhibition)."
  },
  {
    "id": "git_phm_l4_5_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "What is the MOST important reason for avoiding misoprost — Abortifacient action in pregnancy",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old woman with rheumatoid arthritis taking chronic NSAIDs develops epigastric pain from NSAID-induced gastritis. She is sexually active and not using reliable contraception. Her doctor decides against prescribing misoprostol despite its mucosal protective properties.",
    "question": "What is the MOST important reason for avoiding misoprostol in this patient?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Severe refractory constipation",
        "rationale": "Misoprostol causes severe DIARRHOEA and abdominal pain, not constipation."
      },
      {
        "letter": "B",
        "text": "Risk of pseudo-aldosteronism and hypokalaemia",
        "rationale": "Characteristic ADR of carbenoxolone sodium via 11-β-HSD inhibition."
      },
      {
        "letter": "C",
        "text": "Abortifacient action in pregnancy",
        "rationale": "Misoprostol is a synthetic PGE₁ analogue that stimulates uterine contractions (abortifacient) and is contraindicated in pregnant women or reproductive-age women without reliable contraception; PPIs are preferred and better tolerated."
      },
      {
        "letter": "D",
        "text": "Potent CYP450 enzyme inhibition",
        "rationale": "Characteristic of cimetidine, not misoprostol."
      }
    ],
    "clinicalPearl": "Misoprostol prevents NSAID-induced ulcers via antisecretory + mucoprotective actions, but severe diarrhoea and abortifacient risk make PPIs far safer in women of reproductive age."
  },
  {
    "id": "git_phm_l4_5_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which drug is the MOST likely culprit — Carbenoxolone sodium",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old man with a history of hypertension and peptic ulcer disease is inadvertently given an older mucoprotective agent that inhibits 11-β-hydroxysteroid dehydrogenase. One month later, he develops severe hypokalaemia, peripheral oedema, and worsening blood pressure control.",
    "question": "Which drug is the MOST likely culprit?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Colloidal bismuth subcitrate",
        "rationale": "Causes blackening of tongue and stools and drug absorption interactions, not pseudo-aldosteronism."
      },
      {
        "letter": "B",
        "text": "Sucralfate",
        "rationale": "Causes constipation and impaired oral drug absorption, not hypokalaemic hypertension."
      },
      {
        "letter": "C",
        "text": "Misoprostol",
        "rationale": "Causes severe diarrhoea, abdominal cramps, and uterine contractions."
      },
      {
        "letter": "D",
        "text": "Carbenoxolone sodium",
        "rationale": "Inhibits 11-β-hydroxysteroid dehydrogenase, allowing excess cortisol to activate mineralocorticoid receptors (pseudo-aldosteronism), causing clinically dangerous hypokalaemia, sodium/water retention, hypertension, oedema, and worsening heart failure."
      }
    ],
    "clinicalPearl": "Carbenoxolone sodium is obsolete in PUD because 11-β-HSD inhibition causes dangerous mineralocorticoid-like hypokalaemia, oedema, and hypertension."
  },
  {
    "id": "git_phm_l4_5_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Select the SINGLE best answer. — Reduced gastric acidity enhances antibioti",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 48-year-old man with a gastric ulcer tests positive for urease-producing Helicobacter pylori on endoscopic biopsy. He is started on triple therapy comprising omeprazole, clarithromycin, and amoxicillin. Beyond promoting direct ulcer healing, what is the MOST important pharmacological rationale for including omeprazole in this eradication regimen?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Reduced gastric acidity enhances antibiotic efficacy",
        "rationale": "Inhibiting the proton pump (final common pathway) heals the ulcer AND creates a less acidic environment that enhances the efficacy of the co-administered antibiotics."
      },
      {
        "letter": "B",
        "text": "Inhibition of hepatic CYP450 increases clarithromycin levels",
        "rationale": "Not the rationale for including a PPI in triple therapy."
      },
      {
        "letter": "C",
        "text": "Direct stimulation of gastric mucus and bicarbonate",
        "rationale": "Mucoprotective mechanism of misoprostol, not PPIs."
      },
      {
        "letter": "D",
        "text": "Direct bactericidal disruption of H. pylori DNA",
        "rationale": "Mechanism of metronidazole, not omeprazole."
      }
    ],
    "clinicalPearl": "In H. pylori triple therapy (PPI ≥6 weeks + clarithromycin + amoxicillin for 14 days), the PPI both heals the ulcer and lowers acidity to boost antibiotic effectiveness. ## Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_phm_l4_5_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which pharmacokinetic property BEST explains why albenda — First-pass metabolism produces an active m",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 30-year-old woman presents with new-onset focal seizures, and brain MRI reveals multiple parenchymal cysts consistent with neurocysticercosis (larval Taenia solium). The infectious disease specialist selects albendazole rather than mebendazole.",
    "question": "Which pharmacokinetic property BEST explains why albendazole is effective for this extraintestinal CNS infection?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Binds >90% to plasma proteins as an inactive parent compound",
        "rationale": "Describes mebendazole's high protein binding and inactive first-pass metabolite."
      },
      {
        "letter": "B",
        "text": "First-pass metabolism produces an active metabolite that penetrates the CNS",
        "rationale": "Albendazole undergoes first-pass metabolism to its active metabolite (albendazole sulfoxide), which distributes widely into tissues including the CNS (unlike mebendazole, which forms an inactive metabolite and is only ~10% absorbed)."
      },
      {
        "letter": "C",
        "text": "Excreted unchanged in the urine with minimal hepatic metabolism",
        "rationale": "Pharmacokinetic profile of piperazine, not albendazole."
      },
      {
        "letter": "D",
        "text": "Remains unabsorbed in the gut lumen to maximize local concentration",
        "rationale": "Describes luminal-only agents (mebendazole, pyrantel pamoate, niclosamide), which cannot treat tissue/CNS larvae."
      }
    ],
    "clinicalPearl": "Albendazole (active sulfoxide metabolite, CNS penetration, ↑ absorption with fatty meals) treats tissue larvae (neurocysticercosis, hydatid disease), whereas mebendazole stays luminal."
  },
  {
    "id": "git_phm_l4_5_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which drug was MOST likely prescribed — Pyrantel pamoate",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 6-year-old boy presents with intense nocturnal perianal itching, and his mother notices small white thread-like worms around the perianal skin consistent with Enterobius vermicularis (pinworm). He is prescribed a poorly absorbed oral anthelminthic that acts in the gut lumen as a depolarising neuromuscular blocker, causing spastic paralysis of the worms.",
    "question": "Which drug was MOST likely prescribed?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Piperazine",
        "rationale": "GABA-receptor agonist causing FLACCID paralysis; well absorbed orally and excreted unchanged in urine."
      },
      {
        "letter": "B",
        "text": "Praziquantel",
        "rationale": "Increases Ca²⁺ permeability in trematodes and cestodes, not nematodes like Enterobius."
      },
      {
        "letter": "C",
        "text": "Pyrantel pamoate",
        "rationale": "Depolarising neuromuscular blocker (nicotinic ACh receptor agonist; ↑ ACh release, inhibits AChE) causing SPASTIC paralysis; poorly absorbed so it acts locally in the gut lumen against Enterobius, Ascaris, and hookworm."
      },
      {
        "letter": "D",
        "text": "Niclosamide",
        "rationale": "Inhibits mitochondrial oxidative phosphorylation; active against adult intestinal cestodes/flukes, not pinworms."
      }
    ],
    "clinicalPearl": "Remember the paralysis contrast: Pyrantel pamoate LOCKS (depolarising nicotinic agonist → spastic paralysis), while Piperazine RELAXES (GABA agonist → flaccid paralysis)."
  },
  {
    "id": "git_phm_l4_5_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which mechanism BEST explains this acute reaction — Massive release of parasite antigens follo",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old man from rural Sabah presents with chronic lower limb swelling and recurrent febrile episodes. Peripheral blood smear demonstrates microfilariae of Wuchereria bancrofti. Hours after starting diethylcarbamazine (DEC), he develops fever, pruritic rash, tender lymphadenopathy, and malaise (Mazzotti reaction).",
    "question": "Which mechanism BEST explains this acute reaction?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Acute renal tubular toxicity from unchanged drug excretion",
        "rationale": "Does not explain fever, rash, and tender lymphadenopathy."
      },
      {
        "letter": "B",
        "text": "Disulfiram-like inhibition of acetaldehyde dehydrogenase",
        "rationale": "Alcohol interaction seen with metronidazole, not DEC."
      },
      {
        "letter": "C",
        "text": "Direct cholinergic overstimulation by DEC",
        "rationale": "Not the mechanism of DEC (a synthetic piperazine derivative) or the Mazzotti reaction."
      },
      {
        "letter": "D",
        "text": "Massive release of parasite antigens following rapid death of microfilariae",
        "rationale": "The Mazzotti reaction is an acute inflammatory/allergic response triggered by massive antigen release from rapidly killed microfilariae after DEC administration."
      }
    ],
    "clinicalPearl": "Diethylcarbamazine (DEC) treats lymphatic filariasis (Wuchereria bancrofti, Brugia malayi/timori, Loa loa), and rapid microfilarial killing can trigger the antigen-driven Mazzotti reaction."
  },
  {
    "id": "git_phm_l4_5_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Select the SINGLE best answer. — Inflammatory reactions to dying parasites",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 28-year-old man from an endemic region presents with blurred vision and floaters; fundoscopy reveals a viable Cysticercus larva inside the vitreous cavity (ocular cysticercosis). Why is praziquantel CONTRAINDICATED in this patient despite its strong activity against cestodes and good central nervous system penetration?",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inflammatory reactions to dying parasites can cause severe local tissue damage",
        "rationale": "Release of proteins from dying worms triggers allergic/inflammatory reactions (worsening neurologic symptoms in neurocysticercosis and risking irreversible blindness/cord compression in ocular or spinal cysticercosis)."
      },
      {
        "letter": "B",
        "text": "It causes irreversible optic nerve demyelination via GABA agonism",
        "rationale": "Praziquantel acts via Ca²⁺ influx, not GABA agonism."
      },
      {
        "letter": "C",
        "text": "It fails to cross the blood-brain and blood-ocular barriers",
        "rationale": "False — praziquantel readily crosses the BBB with good CSF penetration."
      },
      {
        "letter": "D",
        "text": "It is only effective against nematodes and has no cestode activity",
        "rationale": "False — praziquantel is the drug of choice for trematodes (all Schistosoma spp.) and cestodes (Taenia, Diphyllobothrium, cysticercosis)."
      }
    ],
    "clinicalPearl": "Praziquantel is the drug of choice for Schistosoma and most trematodes/cestodes, but is strictly contraindicated in ocular cysticercosis and spinal neurocysticercosis."
  },
  {
    "id": "git_phm_l4_5_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which drug was MOST likely used — Niclosamide",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 41-year-old man who frequently eats undercooked beef passes segmented ribbon-like proglottids in his stool, confirming adult intestinal Taenia saginata infection. He is treated with an oral anthelminthic that is minimally absorbed from the gut and kills the tapeworm by inhibiting mitochondrial oxidative phosphorylation.",
    "question": "Which drug was MOST likely used?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Albendazole",
        "rationale": "Inhibits β-tubulin polymerisation and is well absorbed into systemic tissues as albendazole sulfoxide."
      },
      {
        "letter": "B",
        "text": "Niclosamide",
        "rationale": "Inhibits mitochondrial oxidative phosphorylation (↓ ATP/energy depletion), has minimal GI absorption (acts locally in the intestine), and is effective against adult intestinal cestodes (Taenia saginata, adult T. solium, Diphyllobothrium) and intestinal flukes (ineffective for tissue larvae)."
      },
      {
        "letter": "C",
        "text": "Praziquantel",
        "rationale": "Rapidly absorbed orally and increases Ca²⁺ permeability rather than inhibiting mitochondrial oxidative phosphorylation."
      },
      {
        "letter": "D",
        "text": "Piperazine",
        "rationale": "Well-absorbed GABA agonist active against Ascaris and Enterobius, not tapeworms."
      }
    ],
    "clinicalPearl": "\"Niclosamide poisons mitochondria\" — it stays strictly in the gut lumen to treat adult intestinal tapeworms and cannot reach tissue larvae."
  },
  {
    "id": "git_phm_l4_5_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which luminal agent is MOST appropriate to combine with  — Paromomycin",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 38-year-old man presents with fever, right upper quadrant abdominal pain, tender hepatomegaly, and a history of bloody diarrhoea with tenesmus. Ultrasound confirms an Entamoeba histolytica liver abscess. He is started on intravenous metronidazole, and a second oral agent is added to eradicate residual intestinal cysts.",
    "question": "Which luminal agent is MOST appropriate to combine with metronidazole?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Pyrantel pamoate",
        "rationale": "Anthelminthic for luminal nematodes (Ascaris, Enterobius, hookworm)."
      },
      {
        "letter": "B",
        "text": "Chloroquine",
        "rationale": "Antimalarial used with primaquine for chloroquine-sensitive Plasmodium vivax/ovale."
      },
      {
        "letter": "C",
        "text": "Paromomycin",
        "rationale": "First-line treatment of Entamoeba histolytica amoebiasis (intestinal ± extraintestinal) combines metronidazole (or tinidazole) PLUS a luminal agent such as paromomycin or diloxanide furoate."
      },
      {
        "letter": "D",
        "text": "Praziquantel",
        "rationale": "Anthelminthic for trematodes and cestodes, not an antiprotozoal luminal amoebicide."
      }
    ],
    "clinicalPearl": "Always pair metronidazole (or tinidazole) with a luminal amoebicide (paromomycin or diloxanide furoate) to fully clear Entamoeba histolytica."
  },
  {
    "id": "git_phm_l4_5_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Which adverse drug interaction is he MOST likely experie — Disulfiram-like reaction",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 35-year-old man taking oral metronidazole for giardiasis attends a celebration and drinks several glasses of beer. Within an hour, he develops intense nausea, vomiting, and flushing.",
    "question": "Which adverse drug interaction is he MOST likely experiencing?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Anticholinergic toxicity",
        "rationale": "Dry mouth, blurred vision, urinary retention, and confusion caused by antimuscarinics like pirenzepine or hyoscine."
      },
      {
        "letter": "B",
        "text": "Mazzotti reaction",
        "rationale": "Acute antigen-mediated inflammatory response to microfilarial death after DEC therapy."
      },
      {
        "letter": "C",
        "text": "Jarisch-Herxheimer reaction",
        "rationale": "Acute febrile reaction after antibiotic treatment of spirochetes, not an alcohol interaction with metronidazole."
      },
      {
        "letter": "D",
        "text": "Disulfiram-like reaction",
        "rationale": "Classic adverse interaction of metronidazole when co-ingested with alcohol, causing nausea and vomiting; patients must be counseled to avoid alcohol during therapy."
      }
    ],
    "clinicalPearl": "Counsel every patient prescribed metronidazole about its metallic taste, possible CNS toxicity/pancreatitis, and strict alcohol avoidance to prevent a disulfiram-like reaction. ---"
  },
  {
    "id": "git_phm_l4_5_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Proton Pump Inhibitors — Mechanism & Long-Term Safety",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 68-year-old woman with a history of peptic ulcer disease has been taking oral omeprazole once daily for 4 years.\n(a) Describe the mechanism of action of omeprazole and explain why it can be administered once daily despite having a plasma half-life of only 0.5–2 hours. (3 M)\n(b) Discuss two (2) long-term adverse effects of prolonged PPI therapy that affect patient safety, explaining the mechanism of each. (3 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — 3 Marks:\nProdrug activation (1 M): Omeprazole is a prodrug absorbed into systemic circulation that reaches gastric parietal cells (0.5 M), where the acidic environment converts it into its active metabolite, sulfenamide (0.5 M).\nTarget & acid effect (1 M): Sulfenamide irreversibly inhibits H⁺-K⁺-ATPase (proton pump) in parietal cells (0.5 M), reducing BOTH basal and stimulated gastric acid (HCl) secretion and promoting ulcer healing (0.5 M).\nOnce-daily dosing paradox (1 M): Because H⁺-K⁺-ATPase binding is irreversible, acid suppression persists until new proton pump (H⁺-K⁺-ATPase) molecules are synthesized, allowing once-daily dosing despite the short 0.5–2 h half-life (1 M).\nPart (b) — 3 Marks (1.5 M per adverse effect + mechanism; accept any two):\nIncreased risk of infections (1.5 M): Clostridioides difficile-associated diarrhoea, community-acquired pneumonia, or enteric infections (Salmonella, Campylobacter) (0.5 M). Mechanism: gastric acid is a natural barrier to ingested pathogens, so chronic acid suppression allows bacterial survival in the stomach and upper GI tract (especially risky in elderly, hospitalised, or immunocompromised patients) (1 M).\nVitamin B₁₂ deficiency / megaloblastic anaemia & peripheral neuropathy (1.5 M): Identify B₁₂ deficiency / macrocytic (megaloblastic) anaemia or neuropathy (0.5 M). Mechanism: gastric acid is required to release vitamin B₁₂ from dietary proteins, so reduced acid impairs B₁₂ absorption (1 M).\nIron deficiency / microcytic anaemia (1.5 M): Identify iron deficiency / microcytic anaemia (0.5 M). Mechanism: chronic hypochlorhydria decreases conversion of ferric (Fe³⁺) to ferrous (Fe²⁺) iron and decreases solubilisation of dietary non-haem iron, gradually depleting iron stores (1 M).",
    "rubric": [
      {
        "id": "git_phm_l4_5_seq_1_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r2",
        "label": "Prodrug activation : Omeprazole is a prodrug absorbed into systemic circulation that reaches gastric parietal cells , where the acidic envir",
        "marks": 1,
        "keywords": [
          "prodrug",
          "activation",
          "omeprazole",
          "absorbed",
          "systemic",
          "circulation"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r3",
        "label": "Target & acid effect : Sulfenamide irreversibly inhibits H⁺-K⁺-ATPase (proton pump) in parietal cells , reducing BOTH basal and stimulated g",
        "marks": 1,
        "keywords": [
          "target",
          "acid",
          "effect",
          "sulfenamide",
          "irreversibly",
          "inhibits"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r4",
        "label": "Once-daily dosing paradox : Because H⁺-K⁺-ATPase binding is irreversible, acid suppression persists until new proton pump (H⁺-K⁺-ATPase) mol",
        "marks": 1,
        "keywords": [
          "once-daily",
          "dosing",
          "paradox",
          "because",
          "-atpase",
          "binding"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r5",
        "label": "Part (b) — 3 Marks :",
        "marks": 1.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r6",
        "label": "Increased risk of infections : Clostridioides difficile-associated diarrhoea, community-acquired pneumonia, or enteric infections (Salmonell",
        "marks": 1.5,
        "keywords": [
          "increased",
          "risk",
          "infections",
          "clostridioides",
          "difficile-associated",
          "diarrhoea"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r7",
        "label": "Vitamin B₁₂ deficiency / megaloblastic anaemia & peripheral neuropathy : Identify B₁₂ deficiency / macrocytic (megaloblastic) anaemia or neu",
        "marks": 1.5,
        "keywords": [
          "vitamin",
          "deficiency",
          "megaloblastic",
          "anaemia",
          "peripheral",
          "neuropathy"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_1_r8",
        "label": "Iron deficiency / microcytic anaemia : Identify iron deficiency / microcytic anaemia Mechanism: chronic hypochlorhydria decreases conversion",
        "marks": 1.5,
        "keywords": [
          "iron",
          "deficiency",
          "microcytic",
          "anaemia",
          "identify",
          "mechanism"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l4_5_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Cimetidine DDIs & Antacid Safety Considerations",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the basis of cimetidine's drug-drug interactions, naming one (1) narrow-therapeutic-index drug affected and its clinical safety outcome, AND state the mechanism of two (2) endocrine adverse effects unique to cimetidine. (3 M)\n(b) Explain the rationale for combining aluminium hydroxide and magnesium hydroxide in antacid formulations, and discuss two (2) antacid adverse effects that compromise patient safety. (3 M)",
    "totalMarks": 11.5,
    "modelAnswer": "Part (a) — 3 Marks:\nCYP450 DDI basis & example (1.5 M): Cimetidine inhibits hepatic cytochrome P450 (CYP450) enzymes, reducing metabolism and raising plasma levels of co-administered drugs (0.5 M). For narrow-safety-margin drugs such as warfarin (risk of bleeding/toxicity) or phenytoin (risk of phenytoin toxicity), levels can reach toxic concentrations (1 M for valid drug + toxic outcome; also note wide-margin examples diazepam/theophylline).\nTwo endocrine ADRs + mechanisms (1.5 M):\nGalactorrhea / hyperprolactinemia (0.75 M): Cimetidine interferes with dopaminergic inhibition of prolactin secretion → ↑ prolactin levels.\nGynecomastia / decreased libido / impotence (0.75 M): Inhibition of androgen action → sexual dysfunction and breast enlargement.\nPart (b) — 3 Marks:\nCombination rationale (1 M): Aluminium hydroxide (Al³⁺) causes constipation (0.5 M) whereas magnesium hydroxide (Mg²⁺) causes diarrhoea (0.5 M); combining them balances bowel habits while neutralizing HCl (`weak base + HCl → salt + water + CO₂`).\nTwo patient-safety ADRs (2 M; 1 M each):\nElectrolyte and acid-base disturbances (1 M): Systemic antacids (e.g., sodium bicarbonate) cause metabolic alkalosis and sodium overload, risking fluid retention, hypertension, or worsening heart failure in elderly, renal, or cardiac patients.\nDrug interactions via altered absorption (1 M): Antacids impair oral absorption of drugs (e.g., tetracyclines, fluoroquinolones, iron) via chelation or increased gastric pH, risking therapeutic failure if not spaced appropriately.",
    "rubric": [
      {
        "id": "git_phm_l4_5_seq_2_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r2",
        "label": "CYP450 DDI basis & example : Cimetidine inhibits hepatic cytochrome P450 (CYP450) enzymes, reducing metabolism and raising plasma levels of ",
        "marks": 1.5,
        "keywords": [
          "cyp450",
          "basis",
          "example",
          "cimetidine",
          "inhibits",
          "hepatic"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r3",
        "label": "Two endocrine ADRs + mechanisms :",
        "marks": 1.5,
        "keywords": [
          "endocrine",
          "adrs",
          "mechanisms"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r4",
        "label": "Galactorrhea / hyperprolactinemia : Cimetidine interferes with dopaminergic inhibition of prolactin secretion → ↑ prolactin levels.",
        "marks": 0.75,
        "keywords": [
          "galactorrhea",
          "hyperprolactinemia",
          "cimetidine",
          "interferes",
          "dopaminergic",
          "inhibition"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r5",
        "label": "Gynecomastia / decreased libido / impotence : Inhibition of androgen action → sexual dysfunction and breast enlargement.",
        "marks": 0.75,
        "keywords": [
          "gynecomastia",
          "decreased",
          "libido",
          "impotence",
          "inhibition",
          "androgen"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r6",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r7",
        "label": "Combination rationale : Aluminium hydroxide (Al³⁺) causes constipation whereas magnesium hydroxide (Mg²⁺) causes diarrhoea ; combining them ",
        "marks": 1,
        "keywords": [
          "combination",
          "rationale",
          "aluminium",
          "hydroxide",
          "causes",
          "constipation"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r8",
        "label": "Two patient-safety ADRs :",
        "marks": 2,
        "keywords": [
          "patient-safety",
          "adrs"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r9",
        "label": "Electrolyte and acid-base disturbances : Systemic antacids (e.g., sodium bicarbonate) cause metabolic alkalosis and sodium overload, risking",
        "marks": 1,
        "keywords": [
          "electrolyte",
          "acid-base",
          "disturbances",
          "systemic",
          "antacids",
          "cause"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_2_r10",
        "label": "Drug interactions via altered absorption : Antacids impair oral absorption of drugs (e.g., tetracyclines, fluoroquinolones, iron) via chelat",
        "marks": 1,
        "keywords": [
          "drug",
          "interactions",
          "altered",
          "absorption",
          "antacids",
          "impair"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l4_5_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Misoprostol & Helicobacter pylori Triple Therapy",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Describe the dual pharmacological mechanism of misoprostol in preventing NSAID-induced mucosal injury, and explain why it is avoided in pregnant women or women of reproductive age. (3 M)\n(b) State the drugs and durations in the first-line triple therapy regimen for H. pylori eradication, and explain the pharmacological rationale for including a PPI alongside antibiotics. (3 M)",
    "totalMarks": 11,
    "modelAnswer": "Part (a) — 3 Marks:\nAntisecretory mechanism (1 M): Synthetic PGE₁ analogue binds prostaglandin receptors on parietal cells (0.5 M) → inhibits histamine-stimulated cAMP → reduces gastric acid secretion (0.5 M).\nMucosal protective mechanism (1 M; 0.5 M each, max 1 M): Stimulates mucus secretion, stimulates bicarbonate (HCO₃⁻) secretion, and enhances mucosal blood flow.\nReproductive contraindication (1 M): Misoprostol is an abortifacient (induces uterine contractions/pregnancy loss) (0.5 M), and also causes severe diarrhoea/abdominal pain (with PPIs better tolerated and safer) (0.5 M).\nPart (b) — 3 Marks:\nFirst-line triple therapy regimen (1.5 M; 0.5 M per drug + duration):\nOmeprazole (or other PPI) for at least 6 weeks (0.5 M).\nClarithromycin for 14 days (0.5 M).\nAmoxicillin for 14 days (metronidazole may replace either antibiotic) (0.5 M).\nRationale for PPI (1.5 M):\nInhibits proton pumps (final common pathway of acid secretion) to decrease acid production and promote ulcer healing (0.75 M).\nCreates a less acidic gastric environment, which enhances the efficacy of the co-administered antibiotics in eradicating H. pylori (and preventing complications/recurrences) (0.75 M).",
    "rubric": [
      {
        "id": "git_phm_l4_5_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r2",
        "label": "Antisecretory mechanism : Synthetic PGE₁ analogue binds prostaglandin receptors on parietal cells → inhibits histamine-stimulated cAMP → red",
        "marks": 1,
        "keywords": [
          "antisecretory",
          "mechanism",
          "synthetic",
          "analogue",
          "binds",
          "prostaglandin"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r3",
        "label": "Mucosal protective mechanism : Stimulates mucus secretion, stimulates bicarbonate (HCO₃⁻) secretion, and enhances mucosal blood flow.",
        "marks": 1,
        "keywords": [
          "mucosal",
          "protective",
          "mechanism",
          "stimulates",
          "mucus",
          "secretion"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r4",
        "label": "Reproductive contraindication : Misoprostol is an abortifacient (induces uterine contractions/pregnancy loss) , and also causes severe diarr",
        "marks": 1,
        "keywords": [
          "reproductive",
          "contraindication",
          "misoprostol",
          "abortifacient",
          "causes",
          "severe"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r6",
        "label": "First-line triple therapy regimen :",
        "marks": 1.5,
        "keywords": [
          "first-line",
          "triple",
          "therapy",
          "regimen"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r7",
        "label": "Omeprazole (or other PPI) for at least 6 weeks",
        "marks": 0.5,
        "keywords": [
          "omeprazole",
          "least",
          "weeks"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r8",
        "label": "Clarithromycin for 14 days",
        "marks": 0.5,
        "keywords": [
          "clarithromycin",
          "days"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r9",
        "label": "Amoxicillin for 14 days (metronidazole may replace either antibiotic)",
        "marks": 0.5,
        "keywords": [
          "amoxicillin",
          "days"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r10",
        "label": "Rationale for PPI :",
        "marks": 1.5,
        "keywords": [
          "rationale"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r11",
        "label": "Inhibits proton pumps (final common pathway of acid secretion) to decrease acid production and promote ulcer healing",
        "marks": 0.75,
        "keywords": [
          "inhibits",
          "proton",
          "pumps",
          "decrease",
          "acid",
          "production"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_3_r12",
        "label": "Creates a less acidic gastric environment, which enhances the efficacy of the co-administered antibiotics in eradicating H. pylori (and prev",
        "marks": 0.75,
        "keywords": [
          "creates",
          "less",
          "acidic",
          "gastric",
          "environment",
          "enhances"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l4_5_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Anthelminthic Mechanisms, Pharmacokinetics & Contraindications",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare albendazole and mebendazole with respect to first-pass metabolism, systemic/CNS distribution, and clinical spectrum. (3 M)\n(b) Contrast the mechanisms of action of piperazine, pyrantel pamoate, and praziquantel, and state two (2) contraindications to praziquantel. (3 M)",
    "totalMarks": 10,
    "modelAnswer": "Part (a) — 3 Marks (1 M per parameter):\nFirst-pass metabolism (1 M): Albendazole undergoes first-pass metabolism to an active metabolite (albendazole sulfoxide) (0.5 M), whereas mebendazole undergoes first-pass metabolism to an inactive metabolite (0.5 M).\nDistribution/absorption (1 M): Albendazole has oral absorption enhanced by a fatty meal and distributes widely into tissues including the CNS (0.5 M), whereas mebendazole is only ~10% absorbed (>90% protein bound) and acts mainly locally in the GI lumen (0.5 M).\nClinical spectrum (1 M): Both cover intestinal nematodes (Ascaris, Trichuris, hookworm, pinworm/Enterobius) (0.5 M), while albendazole additionally treats extraintestinal/larval infections (hydatid disease, neurocysticercosis, cutaneous larva migrans) (0.5 M).\nPart (b) — 3 Marks:\nMechanisms (2 M):\nPiperazine (0.5 M): GABA-receptor agonist (↑ Cl⁻ conductance → hyperpolarization) → flaccid paralysis.\nPyrantel pamoate (0.75 M): Depolarising neuromuscular blocker (nicotinic ACh agonist / ↑ ACh release / inhibits AChE) → spastic paralysis.\nPraziquantel (0.75 M): Increases Ca²⁺ permeability in trematodes and cestodes → sustained muscle contraction (paralysis) and tegument damage.\nTwo contraindications to praziquantel (1 M; 0.5 M each): Ocular cysticercosis (0.5 M) and spinal neurocysticercosis (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l4_5_seq_4_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r2",
        "label": "First-pass metabolism : Albendazole undergoes first-pass metabolism to an active metabolite (albendazole sulfoxide) , whereas mebendazole un",
        "marks": 1,
        "keywords": [
          "first-pass",
          "metabolism",
          "albendazole",
          "undergoes",
          "active",
          "metabolite"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r3",
        "label": "Distribution/absorption : Albendazole has oral absorption enhanced by a fatty meal and distributes widely into tissues including the CNS , w",
        "marks": 1,
        "keywords": [
          "distribution",
          "absorption",
          "albendazole",
          "oral",
          "enhanced",
          "fatty"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r4",
        "label": "Clinical spectrum : Both cover intestinal nematodes (Ascaris, Trichuris, hookworm, pinworm/Enterobius) , while albendazole additionally trea",
        "marks": 1,
        "keywords": [
          "clinical",
          "spectrum",
          "cover",
          "intestinal",
          "nematodes",
          "while"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r6",
        "label": "Mechanisms :",
        "marks": 2,
        "keywords": [
          "mechanisms"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r7",
        "label": "Piperazine : GABA-receptor agonist (↑ Cl⁻ conductance → hyperpolarization) → flaccid paralysis.",
        "marks": 0.5,
        "keywords": [
          "piperazine",
          "gaba-receptor",
          "agonist",
          "flaccid",
          "paralysis"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r8",
        "label": "Pyrantel pamoate : Depolarising neuromuscular blocker (nicotinic ACh agonist / ↑ ACh release / inhibits AChE) → spastic paralysis.",
        "marks": 0.75,
        "keywords": [
          "pyrantel",
          "pamoate",
          "depolarising",
          "neuromuscular",
          "blocker",
          "spastic"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r9",
        "label": "Praziquantel : Increases Ca²⁺ permeability in trematodes and cestodes → sustained muscle contraction (paralysis) and tegument damage.",
        "marks": 0.75,
        "keywords": [
          "praziquantel",
          "increases",
          "permeability",
          "trematodes",
          "cestodes",
          "sustained"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_4_r10",
        "label": "Two contraindications to praziquantel : Ocular cysticercosis and spinal neurocysticercosis",
        "marks": 1,
        "keywords": [
          "contraindications",
          "praziquantel",
          "ocular",
          "cysticercosis",
          "spinal",
          "neurocysticercosis"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l4_5_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-4-5-peptic-ulcer-disease-anthelminthics-anti",
    "lectureTitle": "LEC 4–5: Peptic Ulcer Disease, Anthelminthics & Antiprotozoal Drugs",
    "title": "Antiprotozoal Pharmacology (Metronidazole) & DEC Toxicity",
    "sourceTag": "UiTM GIT · PHM LEC 4–5",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain the mechanism of action of metronidazole against anaerobic protozoa, list three (3) clinical indications (protozoal and/or bacterial), and state two (2) important adverse effects. (4 M)\n(b) Define the Mazzotti reaction seen with diethylcarbamazine (DEC) therapy, including its underlying cause and two (2) clinical features. (2 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 4 Marks:\nMechanism of action (1.5 M): Nitroimidazole prodrug (0.5 M) activated by reduced ferredoxin in anaerobic organisms (0.5 M) to form reactive metabolites that disrupt DNA structure and inhibit nucleic acid synthesis (0.5 M).\nThree clinical indications (1.5 M; 0.5 M each; accept any three): Amoebiasis (Entamoeba histolytica, combined with luminal agent), giardiasis (Giardia lamblia), trichomoniasis (Trichomonas vaginalis — treat both partners), anaerobic/mixed intra-abdominal infections, or Clostridioides difficile infection.\nTwo important ADRs (1 M; 0.5 M each; accept any two): Metallic taste in mouth, disulfiram-like reaction with alcohol, CNS toxicity (ataxia, encephalopathy), or pancreatitis.\nPart (b) — 2 Marks:\nUnderlying cause (1 M): Acute allergic/inflammatory reaction caused by massive release of parasite antigens following rapid death of microfilariae (e.g., Wuchereria bancrofti / filarial worms) after DEC administration (1 M).\nTwo clinical features (1 M; 0.5 M each; accept any two): Fever, pruritic rash, lymph node tenderness, or malaise.",
    "rubric": [
      {
        "id": "git_phm_l4_5_seq_5_r1",
        "label": "Part (a) — 4 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r2",
        "label": "Mechanism of action : Nitroimidazole prodrug activated by reduced ferredoxin in anaerobic organisms to form reactive metabolites that disrup",
        "marks": 1.5,
        "keywords": [
          "mechanism",
          "action",
          "nitroimidazole",
          "prodrug",
          "activated",
          "reduced"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r3",
        "label": "Three clinical indications : Amoebiasis (Entamoeba histolytica, combined with luminal agent), giardiasis (Giardia lamblia), trichomoniasis (",
        "marks": 1.5,
        "keywords": [
          "three",
          "clinical",
          "indications",
          "amoebiasis",
          "giardiasis",
          "trichomoniasis"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r4",
        "label": "Two important ADRs : Metallic taste in mouth, disulfiram-like reaction with alcohol, CNS toxicity (ataxia, encephalopathy), or pancreatitis.",
        "marks": 1,
        "keywords": [
          "important",
          "adrs",
          "metallic",
          "taste",
          "mouth",
          "disulfiram-like"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r5",
        "label": "Part (b) — 2 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r6",
        "label": "Underlying cause : Acute allergic/inflammatory reaction caused by massive release of parasite antigens following rapid death of microfilaria",
        "marks": 1,
        "keywords": [
          "underlying",
          "cause",
          "acute",
          "allergic",
          "inflammatory",
          "reaction"
        ]
      },
      {
        "id": "git_phm_l4_5_seq_5_r7",
        "label": "Two clinical features : Fever, pruritic rash, lymph node tenderness, or malaise.",
        "marks": 1,
        "keywords": [
          "clinical",
          "features",
          "fever",
          "pruritic",
          "rash",
          "lymph"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l6_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Fundamentals, Risk Factors & Pharmaceutical Interactions",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the principles of drug-drug interactions (DDIs) and pharmaceutical interactions:",
    "statements": [
      {
        "id": "git_phm_l6_mtf_1_a",
        "label": "A",
        "text": "Drugs eliminated by zero-order kinetics such as phenytoin carry a high risk of clinically significant drug-drug interactions.",
        "isTrue": true,
        "rationale": "Risk factors for DDIs include narrow therapeutic margin, zero-order kinetics (e.g., phenytoin, where elimination depends on time rather than amount), extensive first-pass metabolism, extreme age, and renal/hepatic failure."
      },
      {
        "id": "git_phm_l6_mtf_1_b",
        "label": "B",
        "text": "Pharmaceutical drug interactions occur in vivo at the target receptor without altering drug concentration.",
        "isTrue": false,
        "trapWord": "in vivo at the target receptor",
        "rationale": "Pharmaceutical interactions occur IN VITRO before or during administration via chemical reactions (neutralization, oxidation, precipitation); receptor-level interactions without concentration change are pharmacodynamic."
      },
      {
        "id": "git_phm_l6_mtf_1_c",
        "label": "C",
        "text": "Mixing heparin with gentamicin or hydrocortisone in the same infusion bag can inactivate heparin.",
        "isTrue": true,
        "rationale": "Heparin is inactivated when mixed in the same solution with gentamicin, penicillin, or hydrocortisone; separate syringes and infusion lines must be used."
      },
      {
        "id": "git_phm_l6_mtf_1_d",
        "label": "D",
        "text": "Noradrenaline (a weak acid) is chemically inactivated when mixed with sodium bicarbonate (a weak base).",
        "isTrue": true,
        "rationale": "Weak acids such as noradrenaline (with sodium bicarbonate) or thiopental (with succinylcholine or morphine) undergo chemical inactivation when mixed with weak bases."
      },
      {
        "id": "git_phm_l6_mtf_1_e",
        "label": "E",
        "text": "All drug-drug interactions are harmful and should be completely avoided in clinical practice.",
        "isTrue": false,
        "trapWord": "All",
        "rationale": "/ \"harmful\". DDIs can also yield therapeutic benefits, such as increased efficacy (penicillin + aminoglycoside), reduced toxicity (lidocaine + epinephrine, naloxone + opioids), or increased convenience."
      }
    ]
  },
  {
    "id": "git_phm_l6_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — Absorption & Transporters",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding pharmacokinetic interactions affecting gastrointestinal absorption and drug transporters:",
    "statements": [
      {
        "id": "git_phm_l6_mtf_2_a",
        "label": "A",
        "text": "Cimetidine and omeprazole increase the oral absorption of ketoconazole by raising gastric pH.",
        "isTrue": false,
        "trapWord": "increase",
        "rationale": "Raising gastric pH with cimetidine, omeprazole, or antacids DECREASES the dissolution and absorption of ketoconazole (whereas acidic ascorbic acid or Coca-Cola increases absorption)."
      },
      {
        "id": "git_phm_l6_mtf_2_b",
        "label": "B",
        "text": "Maintaining a two-hour gap between administering interacting oral drugs helps avoid gastrointestinal absorption interactions.",
        "isTrue": true,
        "rationale": "Spacing oral administration by 2 hours helps prevent GI pH and chelation/complexing interactions."
      },
      {
        "id": "git_phm_l6_mtf_2_c",
        "label": "C",
        "text": "P-glycoprotein (P-gp) acts as an efflux transporter that pumps drugs out of cells, whereas OATP pulls drugs into cells.",
        "isTrue": true,
        "rationale": "P-gp pumps drugs out of cells (inhibition causes toxicity; induction causes failure), while organic anion transporting polypeptide (OATP) pulls drugs into cells."
      },
      {
        "id": "git_phm_l6_mtf_2_d",
        "label": "D",
        "text": "Rifampicin induces P-glycoprotein, resulting in reduced gastrointestinal absorption and increased biliary excretion of digoxin.",
        "isTrue": true,
        "rationale": "Rifampicin induces P-gp, lowering digoxin GI absorption and increasing biliary excretion, which risks therapeutic failure."
      },
      {
        "id": "git_phm_l6_mtf_2_e",
        "label": "E",
        "text": "Broad-spectrum antibiotics such as ampicillin and tetracycline can reduce oral contraceptive plasma concentrations by disrupting gut flora.",
        "isTrue": true,
        "rationale": "Ampicillin, tetracycline, and cotrimoxazole inhibit gut bacteria responsible for deconjugating oral contraceptives, disrupting enterohepatic circulation and risking unplanned pregnancy."
      }
    ]
  },
  {
    "id": "git_phm_l6_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — Distribution & Metabolism",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding plasma protein binding displacement and hepatic drug metabolism interactions:",
    "statements": [
      {
        "id": "git_phm_l6_mtf_3_a",
        "label": "A",
        "text": "Displacement of warfarin from plasma protein binding sites by valproic acid increases the free active fraction and rapidly raises INR.",
        "isTrue": true,
        "rationale": "Valproic acid (and NSAIDs) displace warfarin from serum protein binding sites, increasing free active warfarin and bleeding risk/INR."
      },
      {
        "id": "git_phm_l6_mtf_3_b",
        "label": "B",
        "text": "Cytochrome P450 (CYP450) enzymes are responsible for Phase II conjugation reactions in the liver.",
        "isTrue": false,
        "trapWord": "Phase II conjugation",
        "rationale": "CYP450 enzymes mediate Phase I hepatic metabolism (oxidation, reduction), not Phase II conjugation."
      },
      {
        "id": "git_phm_l6_mtf_3_c",
        "label": "C",
        "text": "Carbamazepine induces CYP3A4 and decreases plasma concentrations of simvastatin.",
        "isTrue": true,
        "rationale": "Carbamazepine is a CYP450 inducer (CYP3A4) that accelerates simvastatin metabolism, reducing its concentration and efficacy."
      },
      {
        "id": "git_phm_l6_mtf_3_d",
        "label": "D",
        "text": "Amiodarone inhibits CYP2C9, CYP3A4, and CYP1A2, leading to increased plasma concentrations of warfarin.",
        "isTrue": true,
        "rationale": "Amiodarone is a potent CYP450 inhibitor (CYP2C9, CYP3A4, CYP1A2) that elevates warfarin levels and bleeding risk."
      },
      {
        "id": "git_phm_l6_mtf_3_e",
        "label": "E",
        "text": "Phenobarbital can be used beneficially to induce bilirubin conjugation and excretion in neonates.",
        "isTrue": true,
        "rationale": "Phenobarbital enzyme induction beneficially increases bilirubin conjugation and excretion, reducing the risk of neonatal hyperbilirubinemia."
      }
    ]
  },
  {
    "id": "git_phm_l6_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — Renal & Enterohepatic Excretion",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding drug interactions that alter renal and enterohepatic excretion:",
    "statements": [
      {
        "id": "git_phm_l6_mtf_4_a",
        "label": "A",
        "text": "NSAIDs inhibit renal prostaglandin synthesis, reducing renal blood flow and decreasing the excretion of lithium.",
        "isTrue": true,
        "rationale": "Renal prostaglandins help maintain renal blood flow and GFR; NSAIDs inhibit them, decreasing lithium clearance and risking toxicity."
      },
      {
        "id": "git_phm_l6_mtf_4_b",
        "label": "B",
        "text": "Probenecid inhibits the renal tubular secretion of penicillins, prolonging their duration of antibiotic action.",
        "isTrue": true,
        "rationale": "Probenecid competitively inhibits renal tubular secretion of penicillins and cephalosporins (a beneficial interaction prolonging antibiotic action)."
      },
      {
        "id": "git_phm_l6_mtf_4_c",
        "label": "C",
        "text": "Sodium bicarbonate lowers urinary pH to accelerate the renal excretion of aspirin in overdose.",
        "isTrue": false,
        "trapWord": "lowers",
        "rationale": "Sodium bicarbonate (and calcium carbonate antacids) RAISES (alkalinizes) urinary pH, reducing tubular reabsorption of the weak acid aspirin and accelerating its excretion."
      },
      {
        "id": "git_phm_l6_mtf_4_d",
        "label": "D",
        "text": "Aspirin inhibits the renal tubular secretion of methotrexate, increasing the risk of methotrexate toxicity.",
        "isTrue": true,
        "rationale": "Aspirin and NSAIDs inhibit renal tubular secretion of methotrexate, causing drug accumulation and toxicity."
      },
      {
        "id": "git_phm_l6_mtf_4_e",
        "label": "E",
        "text": "Cholestyramine reduces the bioavailability of mycophenolate mofetil by disrupting its enterohepatic recirculation.",
        "isTrue": true,
        "rationale": "Cholestyramine binds free mycophenolate in the GI tract, preventing enterohepatic recirculation and lowering mycophenolate mofetil bioavailability."
      }
    ]
  },
  {
    "id": "git_phm_l6_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacodynamic, Drug-Food & Drug-Herb Interactions",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding pharmacodynamic, drug-food, and drug-herb interactions:",
    "statements": [
      {
        "id": "git_phm_l6_mtf_5_a",
        "label": "A",
        "text": "Pharmacodynamic interactions modify the pharmacological response to a drug without changing its concentration at the site of action.",
        "isTrue": true,
        "rationale": "Unlike pharmacokinetic interactions (which alter drug concentration), pharmacodynamic interactions alter the response at the target/physiological level (additive, synergistic, or antagonistic)."
      },
      {
        "id": "git_phm_l6_mtf_5_b",
        "label": "B",
        "text": "Combining propranolol with verapamil produces a dangerous synergistic risk of bradycardia, AV blockade, and hypotension.",
        "isTrue": true,
        "rationale": "Propranolol (beta-blocker) + verapamil (CCB) has a dangerous synergistic effect (1 + 1 > 2) causing bradycardia, AV block, and hypotension."
      },
      {
        "id": "git_phm_l6_mtf_5_c",
        "label": "C",
        "text": "NSAIDs antagonize the antihypertensive effect of ACE inhibitors by reducing vasodilating renal prostaglandins and promoting salt and fluid retention.",
        "isTrue": true,
        "rationale": "NSAIDs cause salt/water retention and reduce vasodilating renal prostaglandins, antagonizing ACE inhibitors and diuretics."
      },
      {
        "id": "git_phm_l6_mtf_5_d",
        "label": "D",
        "text": "Grapefruit juice contains bioflavonoids that induce CYP450 enzymes, lowering plasma levels of simvastatin and calcium channel blockers.",
        "isTrue": false,
        "trapWord": "induce",
        "rationale": "/ \"lowering\". Grapefruit juice bioflavonoids INHIBIT CYP450 enzymes, INCREASING blood levels of simvastatin, CCBs (diltiazem, nifedipine, verapamil), itraconazole, amiodarone, and H₁-blockers."
      },
      {
        "id": "git_phm_l6_mtf_5_e",
        "label": "E",
        "text": "St John's wort induces CYP450 and reduces plasma concentrations of digoxin.",
        "isTrue": true,
        "rationale": "St John's wort is a CYP450 inducer that lowers digoxin plasma concentrations (while ginseng inhibits platelet aggregation and interacts with aspirin/warfarin)."
      }
    ]
  },
  {
    "id": "git_phm_l6_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which type of drug-drug interaction MOST accurately desc — Pharmaceutical interaction",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A critically ill patient in the intensive care unit with septic shock and severe metabolic acidosis is receiving a continuous intravenous infusion of noradrenaline. A junior nurse adds sodium bicarbonate into the same intravenous line to save time, and the patient's blood pressure immediately drops due to loss of vasopressor activity.",
    "question": "Which type of drug-drug interaction MOST accurately describes this event?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Pharmaceutical interaction",
        "rationale": "Mixing noradrenaline (a weak acid) with sodium bicarbonate (a weak base) causes chemical inactivation (neutralization) in vitro before entering systemic circulation; separate infusion lines must be used."
      },
      {
        "letter": "B",
        "text": "Pharmacokinetic absorption interaction",
        "rationale": "Involves altered absorption across biological membranes (e.g., GI tract), not IV line incompatibility."
      },
      {
        "letter": "C",
        "text": "Pharmacodynamic antagonism",
        "rationale": "Occurs at target receptors/physiological effectors in vivo without altering drug concentration."
      },
      {
        "letter": "D",
        "text": "Metabolic enzyme induction",
        "rationale": "Occurs in hepatic CYP450 enzymes over days, not immediately in an IV line."
      }
    ],
    "clinicalPearl": "Mixing weak acids (noradrenaline, thiopental) with weak bases (sodium bicarbonate, morphine, succinylcholine) or heparin with gentamicin causes in vitro pharmaceutical inactivation — always use separate lines."
  },
  {
    "id": "git_phm_l6_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which pharmacokinetic mechanism BEST explains this thera — Increased gastric pH impairing ketoconazol",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 42-year-old man with severe fungal dermatitis is prescribed oral ketoconazole. He also takes daily omeprazole for gastroesophageal reflux disease. After 3 weeks, his fungal infection fails to improve because ketoconazole plasma levels are subtherapeutic.",
    "question": "Which pharmacokinetic mechanism BEST explains this therapeutic failure?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Induction of P-glycoprotein efflux by omeprazole",
        "rationale": "Rifampicin induces P-gp (affecting digoxin); omeprazole is a CYP inhibitor, not a P-gp inducer."
      },
      {
        "letter": "B",
        "text": "Increased gastric pH impairing ketoconazole dissolution",
        "rationale": "Omeprazole (and cimetidine/antacids) raises stomach pH, reducing ketoconazole dissolution and oral absorption (whereas acidic Coca-Cola lowers pH and increases ketoconazole absorption)."
      },
      {
        "letter": "C",
        "text": "Enhanced renal tubular secretion of ketoconazole",
        "rationale": "Not the mechanism of omeprazole–ketoconazole interaction."
      },
      {
        "letter": "D",
        "text": "Chelation of ketoconazole in the intestinal lumen",
        "rationale": "Chelation occurs between divalent/trivalent cations (antacids, Fe²⁺) and tetracyclines or fluoroquinolones."
      }
    ],
    "clinicalPearl": "Ketoconazole requires an acidic stomach for dissolution — PPIs, H₂ blockers, and antacids raise gastric pH and reduce its absorption."
  },
  {
    "id": "git_phm_l6_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which mechanism BEST explains this unexpected interactio — Enhanced gastric emptying delivering cyclo",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 50-year-old renal transplant recipient maintained on oral cyclosporin is prescribed metoclopramide for postoperative nausea. Surprisingly, routine therapeutic drug monitoring reveals an elevated cyclosporin trough concentration and increased total bioavailability.",
    "question": "Which mechanism BEST explains this unexpected interaction?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of renal tubular secretion of cyclosporin",
        "rationale": "Not the mechanism of metoclopramide–cyclosporin interaction."
      },
      {
        "letter": "B",
        "text": "Inhibition of hepatic CYP3A4 by metoclopramide",
        "rationale": "Metoclopramide is not the classic CYP3A4 inhibitor responsible here; the lecture highlights a motility-driven absorption mechanism."
      },
      {
        "letter": "C",
        "text": "Enhanced gastric emptying delivering cyclosporin faster to the small intestine",
        "rationale": "Although metoclopramide generally reduces absorption of many drugs by increasing GI motility, cyclosporin is absorbed predominantly in the small intestine; accelerating gastric emptying increases total cyclosporin absorption and bioavailability."
      },
      {
        "letter": "D",
        "text": "Displacement of cyclosporin from serum albumin binding sites",
        "rationale": "Protein binding displacement does not increase total oral bioavailability."
      }
    ],
    "clinicalPearl": "Metoclopramide usually decreases drug absorption, but it INCREASES cyclosporin bioavailability by speeding gastric emptying into the small intestine where cyclosporin is absorbed."
  },
  {
    "id": "git_phm_l6_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which pharmacokinetic mechanism MOST likely explains thi — Inhibition of P-glycoprotein efflux transp",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 68-year-old man with atrial fibrillation and heart failure is stabilized on oral digoxin. Verapamil is added for better ventricular rate control. One week later, he develops nausea, visual disturbances, and bradycardia with markedly elevated serum digoxin levels.",
    "question": "Which pharmacokinetic mechanism MOST likely explains this toxicity?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Induction of hepatic CYP3A4 enzymes",
        "rationale": "Enzyme induction would lower rather than raise drug concentrations."
      },
      {
        "letter": "B",
        "text": "Alkalinization of urinary pH",
        "rationale": "Affects weak acids like aspirin, not digoxin–verapamil interaction."
      },
      {
        "letter": "C",
        "text": "Enhanced enterohepatic recirculation via gut flora",
        "rationale": "Applies to oral contraceptives with antibiotics, not verapamil + digoxin."
      },
      {
        "letter": "D",
        "text": "Inhibition of P-glycoprotein efflux transporter",
        "rationale": "Verapamil blocks P-gp, preventing digoxin from being pumped out of cells and raising digoxin plasma levels to toxic concentrations."
      }
    ],
    "clinicalPearl": "Verapamil blocks P-glycoprotein (causing digoxin toxicity), whereas rifampicin induces P-glycoprotein (causing digoxin failure)."
  },
  {
    "id": "git_phm_l6_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which mechanism BEST explains her contraceptive failure — Inhibition of gut bacterial flora preventi",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 25-year-old woman taking combined oral contraceptive pills consistently for 2 years is prescribed a 10-day course of oral ampicillin for a bacterial infection. One month later, she misses her period and has a positive urine pregnancy test.",
    "question": "Which mechanism BEST explains her contraceptive failure?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of gut bacterial flora preventing deconjugation and enterohepatic circulation",
        "rationale": "Antibiotics such as ampicillin, tetracycline, and cotrimoxazole inhibit gut bacteria that normally deconjugate oral contraceptives, preventing enterohepatic recirculation and lowering plasma contraceptive concentrations."
      },
      {
        "letter": "B",
        "text": "Displacement of oestrogen from plasma albumin increasing renal clearance",
        "rationale": "Not the mechanism of antibiotic-induced oral contraceptive failure."
      },
      {
        "letter": "C",
        "text": "Direct pharmacodynamic antagonism at oestrogen receptors",
        "rationale": "Ampicillin has no oestrogen receptor activity."
      },
      {
        "letter": "D",
        "text": "Chelation of oestrogen in the stomach reducing dissolution",
        "rationale": "Chelation applies to metal ions with tetracyclines/fluoroquinolones, not ampicillin with oestrogens."
      }
    ],
    "clinicalPearl": "Ampicillin, tetracycline, and cotrimoxazole disrupt gut flora needed to deconjugate oral contraceptives, interrupting enterohepatic recirculation and risking unplanned pregnancy."
  },
  {
    "id": "git_phm_l6_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which distribution-level interaction BEST explains this  — Valproic acid displaces warfarin from seru",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 62-year-old man with deep vein thrombosis maintained on warfarin with a stable INR of 2.4 is started on valproic acid for newly diagnosed seizures. Within days, he develops spontaneous gum bleeding and bruising, and his INR spikes to 5.6.",
    "question": "Which distribution-level interaction BEST explains this rapid INR elevation?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Valproic acid enhances vitamin K absorption from the gut",
        "rationale": "Excess vitamin K would shorten INR and antagonize warfarin, not elevate INR."
      },
      {
        "letter": "B",
        "text": "Valproic acid displaces warfarin from serum protein binding sites",
        "rationale": "Competition for serum protein binding sites displaces warfarin, raising its free active plasma fraction and causing a rapid increase in INR and bleeding risk (similarly seen with warfarin + NSAIDs and quinidine + digoxin)."
      },
      {
        "letter": "C",
        "text": "Valproic acid accelerates gastric emptying of warfarin",
        "rationale": "Gastric motility does not cause this rapid displacement spike."
      },
      {
        "letter": "D",
        "text": "Valproic acid inhibits renal tubular secretion of warfarin",
        "rationale": "Warfarin is cleared hepatically, not via tubular secretion."
      }
    ],
    "clinicalPearl": "Displacing highly protein-bound narrow-margin drugs (valproic acid/NSAIDs + warfarin; quinidine + digoxin) spikes the free active fraction and triggers rapid toxicity."
  },
  {
    "id": "git_phm_l6_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which pharmacokinetic interaction is the MOST likely cau — CYP450 enzyme inhibition by itraconazole r",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 58-year-old man on simvastatin for hypercholesterolemia is prescribed itraconazole for onychomycosis. Two weeks later, he presents with severe diffuse muscle pain, weakness, and dark urine consistent with statin-induced myopathy.",
    "question": "Which pharmacokinetic interaction is the MOST likely cause?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "CYP450 enzyme induction by itraconazole generating toxic statin metabolites",
        "rationale": "Itraconazole is a CYP450 inhibitor, not an inducer (rifampin + acetaminophen is the classic induction-driven reactive metabolite toxicity)."
      },
      {
        "letter": "B",
        "text": "Renal tubular reabsorption of simvastatin enhanced by itraconazole",
        "rationale": "Not the mechanism of simvastatin–azole interaction."
      },
      {
        "letter": "C",
        "text": "CYP450 enzyme inhibition by itraconazole raising simvastatin levels",
        "rationale": "Itraconazole (and ketoconazole) strongly inhibits CYP450 metabolism of simvastatin, elevating plasma concentrations and increasing the risk of myopathy."
      },
      {
        "letter": "D",
        "text": "Pharmacodynamic synergism at skeletal muscle HMG-CoA receptors",
        "rationale": "The interaction is pharmacokinetic (altered hepatic metabolism), not pharmacodynamic."
      }
    ],
    "clinicalPearl": "Combining simvastatin with CYP450 inhibitors (itraconazole, ketoconazole, or grapefruit juice) markedly increases the risk of statin myopathy."
  },
  {
    "id": "git_phm_l6_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which mechanism BEST explains this enhanced hepatotoxici — Rifampicin induces CYP450-mediated formati",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 46-year-old man receiving rifampicin for pulmonary tuberculosis takes high therapeutic doses of acetaminophen (paracetamol) for persistent fever and myalgia. He develops acute hepatocellular injury with markedly elevated transaminases.",
    "question": "Which mechanism BEST explains this enhanced hepatotoxicity?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Rifampicin displaces acetaminophen from plasma albumin",
        "rationale": "Does not explain hepatotoxic metabolite generation."
      },
      {
        "letter": "B",
        "text": "Rifampicin blocks renal prostaglandin synthesis reducing acetaminophen clearance",
        "rationale": "Mechanism of NSAID–lithium interaction, not rifampicin–acetaminophen."
      },
      {
        "letter": "C",
        "text": "Rifampicin inhibits hepatic Phase II glucuronidation of acetaminophen",
        "rationale": "Rifampicin is a classic enzyme inducer, not an inhibitor."
      },
      {
        "letter": "D",
        "text": "Rifampicin induces CYP450-mediated formation of a reactive acetaminophen metabolite",
        "rationale": "While CYP450 induction typically reduces drug levels (e.g., rifampicin + warfarin), for acetaminophen it accelerates CYP450-mediated production of the toxic reactive metabolite, potentiating hepatotoxicity."
      }
    ],
    "clinicalPearl": "Enzyme induction isn't always just \"loss of efficacy\" — rifampicin (or chronic alcohol) induces CYP450 to generate more toxic reactive metabolite from acetaminophen, causing liver injury. ## Section B: Single Best Answer Questions (SBAQ / BAQ) — Part 2 (Questions 9–15)"
  },
  {
    "id": "git_phm_l6_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which renal mechanism BEST explains this interaction — Inhibition of renal prostaglandins reducin",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 54-year-old man with bipolar disorder stabilized on lithium for 3 years starts taking over-the-counter ibuprofen daily for knee pain. One week later, he develops coarse tremor, ataxia, and confusion with elevated serum lithium levels.",
    "question": "Which renal mechanism BEST explains this interaction?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of renal prostaglandins reducing renal blood flow and lithium excretion",
        "rationale": "Glomerular filtration depends on renal blood flow, which is partly maintained by renal prostaglandins; NSAIDs inhibit prostaglandin synthesis, reducing renal blood flow and decreasing lithium excretion."
      },
      {
        "letter": "B",
        "text": "Hepatic CYP450 inhibition preventing lithium metabolism",
        "rationale": "Lithium is not hepatically metabolized by CYP450; it is renally cleared."
      },
      {
        "letter": "C",
        "text": "Alkalinization of urinary pH increasing tubular reabsorption of lithium",
        "rationale": "Relevant to weak acid aspirin with sodium bicarbonate/antacids, not NSAID–lithium."
      },
      {
        "letter": "D",
        "text": "Competition with lithium for P-glycoprotein efflux in the proximal tubule",
        "rationale": "Not the renal mechanism of NSAID–lithium toxicity."
      }
    ],
    "clinicalPearl": "NSAIDs block vasodilating renal prostaglandins, reducing GFR and lithium excretion — always monitor or avoid NSAIDs in patients on lithium."
  },
  {
    "id": "git_phm_l6_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which pharmacological principle BEST explains this benef — Urinary alkalinization reduces tubular rea",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 22-year-old woman is brought to the emergency department after an acute intentional overdose of aspirin (acetylsalicylic acid). Alongside supportive care, the physician administers intravenous sodium bicarbonate to accelerate urinary elimination of the drug.",
    "question": "Which pharmacological principle BEST explains this beneficial interaction?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Sodium bicarbonate chelates aspirin inside the renal glomerulus",
        "rationale": "Chelation occurs in the GI tract with metal ions, not in the glomerulus."
      },
      {
        "letter": "B",
        "text": "Urinary alkalinization reduces tubular reabsorption of the weak acid aspirin",
        "rationale": "Raising urine pH with sodium bicarbonate ionizes aspirin (a weak acid) in the renal tubule, preventing passive tubular reabsorption and accelerating its urinary excretion."
      },
      {
        "letter": "C",
        "text": "Sodium bicarbonate induces hepatic CYP450 conjugation of aspirin",
        "rationale": "Sodium bicarbonate does not induce hepatic enzymes."
      },
      {
        "letter": "D",
        "text": "Sodium bicarbonate blocks renal tubular secretion of aspirin",
        "rationale": "Blocking tubular secretion (e.g., probenecid + penicillin) would REDUCE excretion, not accelerate it."
      }
    ],
    "clinicalPearl": "Raising urine pH with sodium bicarbonate accelerates excretion of weak acids like aspirin during overdose (while calcium carbonate antacids similarly lower aspirin analgesic levels)."
  },
  {
    "id": "git_phm_l6_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which renal excretion mechanism MOST likely caused this  — Inhibition of renal tubular secretion of m",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 60-year-old man with rheumatoid arthritis taking weekly methotrexate begins taking regular high-dose aspirin for joint pain. Two weeks later, he develops severe mucositis and pancytopenia due to methotrexate accumulation.",
    "question": "Which renal excretion mechanism MOST likely caused this toxicity?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Acidification of urine precipitating methotrexate crystals",
        "rationale": "Not the mechanism of aspirin–methotrexate toxicity described in the lecture."
      },
      {
        "letter": "B",
        "text": "Induction of renal P-glycoprotein by aspirin",
        "rationale": "Aspirin does not induce P-gp to cause methotrexate accumulation."
      },
      {
        "letter": "C",
        "text": "Inhibition of renal tubular secretion of methotrexate",
        "rationale": "Aspirin and NSAIDs inhibit the active renal tubular secretion of methotrexate, reducing its clearance and causing serious toxicity (whereas probenecid + penicillin uses the same mechanism beneficially)."
      },
      {
        "letter": "D",
        "text": "Enhancement of enterohepatic recirculation of methotrexate",
        "rationale": "Applies to mycophenolate mofetil + cholestyramine (disruption), not aspirin + methotrexate."
      }
    ],
    "clinicalPearl": "Tubular secretion inhibition can be beneficial (probenecid + penicillin) or toxic (aspirin/NSAIDs + methotrexate)."
  },
  {
    "id": "git_phm_l6_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which type of interaction BEST classifies this clinical  — Pharmacodynamic synergism",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 66-year-old man with angina and hypertension taking propranolol is inadvertently started on verapamil for supraventricular tachycardia. Shortly afterward, he develops severe symptomatic bradycardia (heart rate 38 bpm), second-degree AV block, and hypotension.",
    "question": "Which type of interaction BEST classifies this clinical event?",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Pharmaceutical incompatibility",
        "rationale": "Occurs in vitro before administration."
      },
      {
        "letter": "B",
        "text": "Pharmacodynamic antagonism",
        "rationale": "One drug reduces the effect of the other (1 + 1 < 1), such as propranolol + salbutamol or NSAIDs + ACE inhibitors."
      },
      {
        "letter": "C",
        "text": "Pharmacokinetic protein binding displacement",
        "rationale": "Would alter free drug plasma concentration rather than acting synergistically on cardiac conduction."
      },
      {
        "letter": "D",
        "text": "Pharmacodynamic synergism",
        "rationale": "Combining a beta-blocker (propranolol) with a non-dihydropyridine CCB (verapamil) produces a dangerous synergistic effect (1 + 1 > 2) without changing drug concentrations, causing bradycardia, AV blockade, and hypotension."
      }
    ],
    "clinicalPearl": "High-yield dangerous pharmacodynamic synergisms (1 + 1 > 2): propranolol + verapamil (bradycardia/AV block), benzodiazepine + opioid (respiratory depression), and nitrates + sildenafil (severe hypotension)."
  },
  {
    "id": "git_phm_l6_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which mechanism BEST explains how naproxen reduces the e — Inhibition of vasodilating renal prostagla",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 57-year-old man with hypertension well controlled on perindopril (an ACE inhibitor) and a thiazide diuretic begins taking daily naproxen for chronic back pain. At his follow-up visit, his blood pressure has risen from 126/78 mmHg to 164/98 mmHg with mild pedal oedema.",
    "question": "Which mechanism BEST explains how naproxen reduces the efficacy of perindopril?",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Inhibition of vasodilating renal prostaglandins and salt/fluid retention",
        "rationale": "NSAIDs pharmacodynamically antagonize ACE inhibitors and diuretics by reducing vasodilating renal prostaglandin synthesis and promoting salt and fluid retention."
      },
      {
        "letter": "B",
        "text": "Induction of hepatic CYP450 accelerating perindopril breakdown",
        "rationale": "NSAIDs do not antagonize ACE inhibitors via CYP450 induction."
      },
      {
        "letter": "C",
        "text": "Chelation of perindopril in the stomach reducing absorption",
        "rationale": "Antacids/iron chelate tetracyclines and quinolones, not NSAIDs with ACEi."
      },
      {
        "letter": "D",
        "text": "Direct competitive blockade of angiotensin-converting enzyme",
        "rationale": "Blocking ACE is the mechanism of perindopril itself, which would lower blood pressure."
      }
    ],
    "clinicalPearl": "NSAIDs pharmacodynamically antagonize both ACE inhibitors (↓ vasodilating renal prostaglandins) and diuretics (salt and fluid retention)."
  },
  {
    "id": "git_phm_l6_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which interaction is the MOST likely cause — Drug-food interaction causing hypertensive",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 49-year-old man taking a monoamine oxidase (MAO) inhibitor for atypical depression eats a large platter of aged cheddar cheese at dinner. One hour later, he presents to the emergency department with a severe throbbing headache, diaphoresis, and a blood pressure of 215/120 mmHg.",
    "question": "Which interaction is the MOST likely cause?",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Chelation of the MAO inhibitor by dietary calcium",
        "rationale": "Dairy food decreases absorption of tetracycline via chelation, not MAO inhibitors."
      },
      {
        "letter": "B",
        "text": "Drug-food interaction causing hypertensive crisis",
        "rationale": "Co-ingestion of MAO inhibitors with cheese is a classic drug-food interaction that precipitates hypertensive crisis."
      },
      {
        "letter": "C",
        "text": "Induction of P-glycoprotein by dairy proteins",
        "rationale": "Not the mechanism of MAO inhibitor–cheese hypertensive crisis."
      },
      {
        "letter": "D",
        "text": "CYP450 inhibition by cheese bioflavonoids",
        "rationale": "Bioflavonoids inhibiting CYP450 are found in grapefruit juice (affecting statins, CCBs, amiodarone, itraconazole, H₁-blockers), not cheese."
      }
    ],
    "clinicalPearl": "Classic drug-food exam pairs: MAO inhibitors + cheese (hypertensive crisis), tetracycline + dairy (↓ absorption), warfarin + vitamin K foods (↓ efficacy), and grapefruit juice + CCBs/simvastatin (CYP450 inhibition)."
  },
  {
    "id": "git_phm_l6_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Which herbal supplement is MOST likely interacting with  — Ginseng",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old woman stabilized on warfarin for a mechanical heart valve starts taking an herbal supplement for energy and stamina. Two weeks later, she develops easy bruising and epistaxis despite no change in her warfarin dose or diet.",
    "question": "Which herbal supplement is MOST likely interacting with her warfarin by reducing platelet aggregation?",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Activated charcoal",
        "rationale": "Adsorbs drugs in the GI tract (used beneficially in acetaminophen overdose), not an antiplatelet herb."
      },
      {
        "letter": "B",
        "text": "St John's wort",
        "rationale": "Induces CYP450 and lowers drug concentrations (e.g., reduces digoxin plasma levels), which would decrease rather than potentiate bleeding."
      },
      {
        "letter": "C",
        "text": "Ginseng",
        "rationale": "Reduces platelet aggregation and interacts with antiplatelets (aspirin) and anticoagulants (warfarin), increasing bleeding risk."
      },
      {
        "letter": "D",
        "text": "Broccoli extract",
        "rationale": "Cruciferous vegetables (broccoli, cauliflower, cabbage) act as CYP450 inducers and contain vitamin K, which reduce warfarin effect rather than inhibiting platelets."
      }
    ],
    "clinicalPearl": "Know the two key lecture herbs: St John's wort induces CYP450 (↓ digoxin levels), whereas Ginseng reduces platelet aggregation (↑ bleeding with aspirin/warfarin). ---"
  },
  {
    "id": "git_phm_l6_seq_1",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Polypharmacy, Risk Factors & Pharmaceutical Interactions",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Define drug-drug interaction (DDI) and list four (4) patient or drug-related risk factors that predispose to clinically significant DDIs. (3 M)\n(b) Define pharmaceutical drug-drug interaction, state two (2) chemical mechanisms involved, and give two (2) specific drug-pair examples with the key preventive measure. (3 M)",
    "totalMarks": 12.5,
    "modelAnswer": "Part (a) — 3 Marks:\nDefinition (1 M): Modification of the response to one drug by another drug when both drugs are administered together (1 M).\nFour risk factors (2 M; 0.5 M each; accept any four):\nNarrow therapeutic margin (0.5 M).\nZero-order kinetics (e.g., phenytoin — elimination depends on time, not amount) (0.5 M).\nExtensive pre-systemic / first-pass metabolism in the liver (0.5 M).\nExtreme age (elderly patients or children) (0.5 M).\nConcomitant diseases (renal or hepatic failure) (0.5 M).\nPolypharmacy (0.5 M).\nPart (b) — 3 Marks:\nDefinition (0.5 M): In vitro drug interaction/inactivation occurring when drug solutions are mixed before or during administration (0.5 M).\nTwo chemical mechanisms (1 M; 0.5 M each; accept any two): Neutralization, oxidation, or precipitation.\nTwo drug-pair examples (1 M; 0.5 M each; accept any two):\nHeparin + gentamicin / penicillin / hydrocortisone (0.5 M).\nNoradrenaline (weak acid) + sodium bicarbonate (weak base) (0.5 M).\nThiopental (weak acid) + succinylcholine or morphine (weak base) (0.5 M).\nPreventive measure (0.5 M): Use separate syringes and separate infusion systems/lines for different drugs (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l6_seq_1_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r2",
        "label": "Definition : Modification of the response to one drug by another drug when both drugs are administered together",
        "marks": 1,
        "keywords": [
          "definition",
          "modification",
          "response",
          "drug",
          "another",
          "drugs"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r3",
        "label": "Four risk factors :",
        "marks": 2,
        "keywords": [
          "four",
          "risk",
          "factors"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r4",
        "label": "Narrow therapeutic margin",
        "marks": 0.5,
        "keywords": [
          "narrow",
          "therapeutic",
          "margin"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r5",
        "label": "Zero-order kinetics (e.g., phenytoin — elimination depends on time, not amount)",
        "marks": 0.5,
        "keywords": [
          "zero-order",
          "kinetics"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r6",
        "label": "Extensive pre-systemic / first-pass metabolism in the liver",
        "marks": 0.5,
        "keywords": [
          "extensive",
          "pre-systemic",
          "first-pass",
          "metabolism",
          "liver"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r7",
        "label": "Extreme age (elderly patients or children)",
        "marks": 0.5,
        "keywords": [
          "extreme"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r8",
        "label": "Concomitant diseases (renal or hepatic failure)",
        "marks": 0.5,
        "keywords": [
          "concomitant",
          "diseases"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r9",
        "label": "Polypharmacy",
        "marks": 0.5,
        "keywords": [
          "polypharmacy"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r10",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r11",
        "label": "Definition : In vitro drug interaction/inactivation occurring when drug solutions are mixed before or during administration",
        "marks": 0.5,
        "keywords": [
          "definition",
          "vitro",
          "drug",
          "interaction",
          "inactivation",
          "occurring"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r12",
        "label": "Two chemical mechanisms : Neutralization, oxidation, or precipitation.",
        "marks": 1,
        "keywords": [
          "chemical",
          "mechanisms",
          "neutralization",
          "oxidation",
          "precipitation"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r13",
        "label": "Two drug-pair examples :",
        "marks": 1,
        "keywords": [
          "drug-pair",
          "examples"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r14",
        "label": "Heparin + gentamicin / penicillin / hydrocortisone",
        "marks": 0.5,
        "keywords": [
          "heparin",
          "gentamicin",
          "penicillin",
          "hydrocortisone"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r15",
        "label": "Noradrenaline (weak acid) + sodium bicarbonate (weak base)",
        "marks": 0.5,
        "keywords": [
          "noradrenaline",
          "sodium",
          "bicarbonate"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r16",
        "label": "Thiopental (weak acid) + succinylcholine or morphine (weak base)",
        "marks": 0.5,
        "keywords": [
          "thiopental",
          "succinylcholine",
          "morphine"
        ]
      },
      {
        "id": "git_phm_l6_seq_1_r17",
        "label": "Preventive measure : Use separate syringes and separate infusion systems/lines for different drugs",
        "marks": 0.5,
        "keywords": [
          "preventive",
          "measure",
          "separate",
          "syringes",
          "infusion",
          "systems"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l6_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — GI Absorption & Transporters",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain three (3) distinct gastrointestinal absorption mechanisms by which one drug alters the absorption of another, giving one (1) concrete drug-pair example for each. (3 M)\n(b) Differentiate the transport direction of P-glycoprotein (P-gp) and OATP, and contrast the clinical outcomes of combining digoxin with verapamil versus digoxin with rifampicin. (3 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — 3 Marks (0.5 M per mechanism + 0.5 M per matching example; accept any three):\nAltered gastric pH (1 M): Cimetidine/omeprazole/antacids raise gastric pH → ↓ ketoconazole absorption; OR ascorbic acid (Vit C) lowers pH → ↑ iron absorption; OR Coca-Cola lowers pH → ↑ ketoconazole absorption.\nAdsorption / chelation / complexing (1 M): Antacids + tetracycline (poorly soluble chelates → ↓ absorption); OR iron + ciprofloxacin/tetracycline (↓ absorption); OR acetaminophen + activated charcoal (beneficial in overdose).\nAltered GIT motility (1 M): Metoclopramide + cyclosporin (↑ gastric emptying into small intestine → ↑ cyclosporin bioavailability); OR opioids/atropine/antidiarrheals slowing motility → ↑ drug absorption.\nAltered gut flora (1 M): Ampicillin/tetracycline/cotrimoxazole + oral contraceptives (inhibits bacterial deconjugation → disrupts enterohepatic circulation → ↓ plasma levels / unplanned pregnancy).\nPart (b) — 3 Marks:\nTransporter direction (1 M): P-gp pushes/pumps drugs out of cells (efflux) (0.5 M), whereas OATP pulls drugs into cells (uptake) (0.5 M).\nDigoxin + verapamil (1 M): Verapamil inhibits/blocks P-gp (0.5 M) → digoxin is not pumped out → elevated digoxin levels and digoxin toxicity (0.5 M).\nDigoxin + rifampicin (1 M): Rifampicin induces P-gp (0.5 M) → reduced GI absorption and increased biliary excretion of digoxin → lowered digoxin levels and therapeutic failure (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l6_seq_2_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r2",
        "label": "Altered gastric pH : Cimetidine/omeprazole/antacids raise gastric pH → ↓ ketoconazole absorption; OR ascorbic acid (Vit C) lowers pH → ↑ iro",
        "marks": 1,
        "keywords": [
          "altered",
          "gastric",
          "cimetidine",
          "omeprazole",
          "antacids",
          "raise"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r3",
        "label": "Adsorption / chelation / complexing : Antacids + tetracycline (poorly soluble chelates → ↓ absorption); OR iron + ciprofloxacin/tetracycline",
        "marks": 1,
        "keywords": [
          "adsorption",
          "chelation",
          "complexing",
          "antacids",
          "tetracycline",
          "iron"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r4",
        "label": "Altered GIT motility : Metoclopramide + cyclosporin (↑ gastric emptying into small intestine → ↑ cyclosporin bioavailability); OR opioids/at",
        "marks": 1,
        "keywords": [
          "altered",
          "motility",
          "metoclopramide",
          "cyclosporin",
          "opioids",
          "atropine"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r5",
        "label": "Altered gut flora : Ampicillin/tetracycline/cotrimoxazole + oral contraceptives (inhibits bacterial deconjugation → disrupts enterohepatic c",
        "marks": 1,
        "keywords": [
          "altered",
          "flora",
          "ampicillin",
          "tetracycline",
          "cotrimoxazole",
          "oral"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r6",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r7",
        "label": "Transporter direction : P-gp pushes/pumps drugs out of cells (efflux) , whereas OATP pulls drugs into cells (uptake)",
        "marks": 1,
        "keywords": [
          "transporter",
          "direction",
          "p-gp",
          "pushes",
          "pumps",
          "drugs"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r8",
        "label": "Digoxin + verapamil : Verapamil inhibits/blocks P-gp → digoxin is not pumped out → elevated digoxin levels and digoxin toxicity",
        "marks": 1,
        "keywords": [
          "digoxin",
          "verapamil",
          "inhibits",
          "blocks",
          "p-gp",
          "pumped"
        ]
      },
      {
        "id": "git_phm_l6_seq_2_r9",
        "label": "Digoxin + rifampicin : Rifampicin induces P-gp → reduced GI absorption and increased biliary excretion of digoxin → lowered digoxin levels a",
        "marks": 1,
        "keywords": [
          "digoxin",
          "rifampicin",
          "induces",
          "p-gp",
          "reduced",
          "absorption"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l6_seq_3",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — Metabolism & Distribution",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Contrast CYP450 enzyme inhibition and CYP450 enzyme induction in Phase I hepatic metabolism, naming two (2) prototype inhibitors and two (2) prototype inducers from the lecture. (3 M)\n(b) Explain how protein binding displacement causes toxicity using one (1) drug-pair example, and explain how verapamil increases the QT-prolongation risk of dofetilide via altered first-pass metabolism. (3 M)",
    "totalMarks": 8,
    "modelAnswer": "Part (a) — 3 Marks:\nInhibition vs. induction contrast (1 M): CYP450 inhibitors decrease enzyme activity/synthesis → ↑ concentration of substrate drug → ↑ toxicity (0.5 M); CYP450 inducers increase enzyme synthesis → ↓ concentration of substrate drug → ↓ therapeutic efficacy (or ↑ reactive toxic metabolite, e.g., acetaminophen + rifampin) (0.5 M).\nTwo CYP450 inhibitors (1 M; 0.5 M each; accept any two): Amiodarone, cimetidine, erythromycin, statins, valproate, omeprazole, isoniazid, itraconazole, ketoconazole.\nTwo CYP450 inducers (1 M; 0.5 M each; accept any two): Rifampicin, phenobarbital, carbamazepine, alcohol, cruciferous vegetables (broccoli, cauliflower, cabbage).\nPart (b) — 3 Marks:\nProtein binding displacement (1.5 M): Competition for binding sites on serum proteins displaces the bound drug, raising its free active plasma fraction and causing rapid toxicity (0.75 M). Valid example (0.75 M; accept any one): valproic acid + warfarin (rapid ↑ INR), NSAIDs + warfarin (↑ bleeding risk), or quinidine + digoxin (doubles unbound fraction 10% → 20%, digoxin toxicity).\nDofetilide + verapamil first-pass mechanism (1.5 M): Verapamil alters portal circulation by increasing hepatic blood flow (0.75 M), which reduces first-pass extraction / increases dofetilide absorption → prolonged QT interval (0.75 M).",
    "rubric": [
      {
        "id": "git_phm_l6_seq_3_r1",
        "label": "Part (a) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r2",
        "label": "Inhibition vs. induction contrast : CYP450 inhibitors decrease enzyme activity/synthesis → ↑ concentration of substrate drug → ↑ toxicity ; ",
        "marks": 1,
        "keywords": [
          "inhibition",
          "induction",
          "contrast",
          "cyp450",
          "inhibitors",
          "decrease"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r3",
        "label": "Two CYP450 inhibitors : Amiodarone, cimetidine, erythromycin, statins, valproate, omeprazole, isoniazid, itraconazole, ketoconazole.",
        "marks": 1,
        "keywords": [
          "cyp450",
          "inhibitors",
          "amiodarone",
          "cimetidine",
          "erythromycin",
          "statins"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r4",
        "label": "Two CYP450 inducers : Rifampicin, phenobarbital, carbamazepine, alcohol, cruciferous vegetables (broccoli, cauliflower, cabbage).",
        "marks": 1,
        "keywords": [
          "cyp450",
          "inducers",
          "rifampicin",
          "phenobarbital",
          "carbamazepine",
          "alcohol"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r6",
        "label": "Protein binding displacement : Competition for binding sites on serum proteins displaces the bound drug, raising its free active plasma frac",
        "marks": 1.5,
        "keywords": [
          "protein",
          "binding",
          "displacement",
          "competition",
          "sites",
          "serum"
        ]
      },
      {
        "id": "git_phm_l6_seq_3_r7",
        "label": "Dofetilide + verapamil first-pass mechanism : Verapamil alters portal circulation by increasing hepatic blood flow , which reduces first-pas",
        "marks": 1.5,
        "keywords": [
          "dofetilide",
          "verapamil",
          "first-pass",
          "mechanism",
          "alters",
          "portal"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l6_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacokinetic Interactions — Renal & Enterohepatic Excretion",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Explain three (3) renal excretion mechanisms through which drug-drug interactions occur, providing one (1) drug-pair example and its clinical outcome for each. (4.5 M)\n(b) Explain how cholestyramine reduces the bioavailability of mycophenolate mofetil (MMF). (1.5 M)",
    "totalMarks": 8.5,
    "modelAnswer": "Part (a) — 4.5 Marks (0.5 M mechanism + 0.5 M drug pair + 0.5 M clinical outcome; accept any three):\nGlomerular filtration / renal blood flow (1.5 M): NSAIDs inhibit renal prostaglandins → ↓ renal blood flow → ↓ excretion of lithium → lithium toxicity.\nRenal tubular secretion inhibition (1.5 M): Probenecid + penicillin/cephalosporin (beneficial: ↓ excretion, prolonged antibiotic action); OR aspirin/NSAIDs + methotrexate (harmful: ↓ excretion, ↑ methotrexate toxicity); OR amiodarone/quinidine + digoxin.\nAlteration in urine pH (1.5 M): Aspirin + NaHCO₃ (beneficial in overdose: ↑ urine pH → ↓ tubular reabsorption of weak acid aspirin → accelerated urinary excretion) OR aspirin + calcium carbonate antacids (↓ aspirin analgesic concentration).\nRenal tubular reabsorption (1.5 M): Lithium promotes tubular reabsorption and raises plasma levels of diuretics, tetracycline, ACE inhibitors, or NSAIDs.\nPart (b) — 1.5 Marks:\nBoth drugs affect the enterohepatic shunt / recirculation (0.5 M).\nCholestyramine binds to free mycophenolate in the gastrointestinal tract (0.5 M), preventing its enterohepatic recirculation and decreasing mycophenolate mofetil bioavailability (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l6_seq_4_r1",
        "label": "Part (a) — 4.5 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r2",
        "label": "Glomerular filtration / renal blood flow : NSAIDs inhibit renal prostaglandins → ↓ renal blood flow → ↓ excretion of lithium → lithium toxic",
        "marks": 1.5,
        "keywords": [
          "glomerular",
          "filtration",
          "renal",
          "blood",
          "flow",
          "nsaids"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r3",
        "label": "Renal tubular secretion inhibition : Probenecid + penicillin/cephalosporin (beneficial: ↓ excretion, prolonged antibiotic action); OR aspiri",
        "marks": 1.5,
        "keywords": [
          "renal",
          "tubular",
          "secretion",
          "inhibition",
          "probenecid",
          "penicillin"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r4",
        "label": "Alteration in urine pH : Aspirin + NaHCO₃ (beneficial in overdose: ↑ urine pH → ↓ tubular reabsorption of weak acid aspirin → accelerated ur",
        "marks": 1.5,
        "keywords": [
          "alteration",
          "urine",
          "aspirin",
          "nahco",
          "calcium",
          "carbonate"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r5",
        "label": "Renal tubular reabsorption : Lithium promotes tubular reabsorption and raises plasma levels of diuretics, tetracycline, ACE inhibitors, or N",
        "marks": 1.5,
        "keywords": [
          "renal",
          "tubular",
          "reabsorption",
          "lithium",
          "promotes",
          "raises"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r6",
        "label": "Part (b) — 1.5 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r7",
        "label": "Both drugs affect the enterohepatic shunt / recirculation",
        "marks": 0.5,
        "keywords": [
          "drugs",
          "affect",
          "enterohepatic",
          "shunt",
          "recirculation"
        ]
      },
      {
        "id": "git_phm_l6_seq_4_r8",
        "label": "Cholestyramine binds to free mycophenolate in the gastrointestinal tract , preventing its enterohepatic recirculation and decreasing mycophe",
        "marks": 0.5,
        "keywords": [
          "cholestyramine",
          "binds",
          "free",
          "mycophenolate",
          "gastrointestinal",
          "tract"
        ]
      }
    ]
  },
  {
    "id": "git_phm_l6_seq_5",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PHM",
    "semester": 3,
    "lectureId": "lec-git-lec-6-drug-drug-interactions",
    "lectureTitle": "LEC 6: Drug-Drug Interactions",
    "title": "Pharmacodynamic, Drug-Food & Drug-Herb Interactions",
    "sourceTag": "UiTM GIT · PHM LEC 6",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Distinguish additive (summation), synergistic, and antagonistic pharmacodynamic interactions, providing one (1) clinical example for each. (3 M)\n(b) Explain the mechanism and clinical consequence of grapefruit juice with calcium channel blockers/statins, and contrast the drug-herb interactions of St John's wort and ginseng. (3 M)",
    "totalMarks": 7.5,
    "modelAnswer": "Part (a) — 3 Marks (0.5 M definition + 0.5 M valid example per type):\nAdditive / Summation (1 + 1 = 2; C = A + B) (1 M): Combined effect equals sum of individual effects (0.5 M). Example: antihypertensive + antihypertensive (more BP lowering), aspirin + acetaminophen (beneficial analgesia/antipyresis), or macrolides + quinolones (arrhythmia) (0.5 M).\nSynergistic (1 + 1 > 2; C > A + B) (1 M): Combined effect exceeds sum of individual effects (0.5 M). Example: benzodiazepine/barbiturate + opioid (respiratory depression), propranolol + verapamil (bradycardia/AV block/hypotension), aspirin + warfarin (bleeding), nitrates + sildenafil (severe hypotension), or aminoglycosides + penicillins (beneficial bactericidal synergy) (0.5 M).\nAntagonistic (1 + 1 < 1; C < A + B) (1 M): One drug reduces/reverses the effect of another (0.5 M). Example: opiates + naloxone (beneficial reversal), copper + penicillamine (beneficial), NSAIDs + ACEi/diuretics (↓ antihypertensive effect), propranolol + salbutamol, or warfarin + vitamin K (shortened INR) (0.5 M).\nPart (b) — 3 Marks:\nGrapefruit juice (1 M): Contains bioflavonoids that inhibit CYP450 (0.5 M), reducing hepatic metabolism and increasing blood levels/toxicity of simvastatin (myopathy), CCBs (diltiazem, nifedipine, verapamil), itraconazole, amiodarone, or H₁-blockers (0.5 M).\nSt John's wort (1 M): Induces CYP450 (0.5 M), reducing plasma concentrations of drugs such as digoxin (0.5 M).\nGinseng (1 M): Reduces platelet aggregation (0.5 M), interacting with aspirin and warfarin to increase bleeding risk (0.5 M).",
    "rubric": [
      {
        "id": "git_phm_l6_seq_5_r1",
        "label": "Part (a) — 3 Marks :",
        "marks": 0.5,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r2",
        "label": "Additive / Summation (1 + 1 = 2; C = A + B) : Combined effect equals sum of individual effects Example: antihypertensive + antihypertensive ",
        "marks": 1,
        "keywords": [
          "additive",
          "summation",
          "combined",
          "effect",
          "equals",
          "individual"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r3",
        "label": "Synergistic (1 + 1 > 2; C > A + B) : Combined effect exceeds sum of individual effects Example: benzodiazepine/barbiturate + opioid (respira",
        "marks": 1,
        "keywords": [
          "synergistic",
          "combined",
          "effect",
          "exceeds",
          "individual",
          "effects"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r4",
        "label": "Antagonistic (1 + 1 < 1; C < A + B) : One drug reduces/reverses the effect of another Example: opiates + naloxone (beneficial reversal), cop",
        "marks": 1,
        "keywords": [
          "antagonistic",
          "drug",
          "reduces",
          "reverses",
          "effect",
          "another"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r5",
        "label": "Part (b) — 3 Marks:",
        "marks": 1,
        "keywords": [
          "part"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r6",
        "label": "Grapefruit juice : Contains bioflavonoids that inhibit CYP450 , reducing hepatic metabolism and increasing blood levels/toxicity of simvasta",
        "marks": 1,
        "keywords": [
          "grapefruit",
          "juice",
          "contains",
          "bioflavonoids",
          "inhibit",
          "cyp450"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r7",
        "label": "St John's wort : Induces CYP450 , reducing plasma concentrations of drugs such as digoxin",
        "marks": 1,
        "keywords": [
          "john",
          "wort",
          "induces",
          "cyp450",
          "reducing",
          "plasma"
        ]
      },
      {
        "id": "git_phm_l6_seq_5_r8",
        "label": "Ginseng : Reduces platelet aggregation , interacting with aspirin and warfarin to increase bleeding risk",
        "marks": 1,
        "keywords": [
          "ginseng",
          "reduces",
          "platelet",
          "aggregation",
          "interacting",
          "aspirin"
        ]
      }
    ]
  },
  {
    "id": "git_ph_l1_3_mtf_1",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — FWBD Surveillance, Incubation Periods & Reporting",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the surveillance and control of Food and Water Borne Diseases (FWBD) in Malaysia:",
    "statements": [
      {
        "id": "git_ph_l1_3_mtf_1_a",
        "label": "A",
        "text": "Both food poisoning and cholera must be notified within 24 hours of diagnosis.",
        "isTrue": true,
        "rationale": "Both food poisoning episodes and cholera require mandatory notification within 24 hours of diagnosis in Malaysia."
      },
      {
        "id": "git_ph_l1_3_mtf_1_b",
        "label": "B",
        "text": "Typhoid fever has a usual incubation period of 2–3 days and must be reported within 24 hours of diagnosis.",
        "isTrue": false,
        "trapWord": "2–3 days and must be reported within 24 hours",
        "rationale": "Typhoid fever has a usual incubation period of 8–14 days (range 3–60 days) and must be notified within 7 days (1 week)."
      },
      {
        "id": "git_ph_l1_3_mtf_1_c",
        "label": "C",
        "text": "More than 90% of reported cholera cases in Malaysia occurred in Sabah, particularly in coastal areas with poor water supply and sanitation.",
        "isTrue": true,
        "rationale": "Over 90% of cholera cases in Malaysia are reported in Sabah (Malaysian:Non-Malaysian ratio 8:2), concentrated in coastal pockets with poor clean water and sanitation."
      },
      {
        "id": "git_ph_l1_3_mtf_1_d",
        "label": "D",
        "text": "Laboratory confirmation is mandatory before notifying a suspected food poisoning case in Malaysia.",
        "isTrue": false,
        "trapWord": "mandatory",
        "rationale": "While laboratory confirmation verifies a confirmed case, lab confirmation is NOT required to notify a provisional/suspected food poisoning case."
      },
      {
        "id": "git_ph_l1_3_mtf_1_e",
        "label": "E",
        "text": "Under WHO's 5 Keys to Safer Food, cooked food should not be left at room temperature for more than 2 hours and should be held below 5°C or above 60°C.",
        "isTrue": true,
        "rationale": "The microbial danger zone is 5°C–60°C; cooked food should not stay at room temperature >2 hours and must be refrigerated below 5°C or kept piping hot above 60°C."
      }
    ]
  },
  {
    "id": "git_ph_l1_3_mtf_2",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — FWBD Global Burden, Risk Settings & Prevention Levels",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding the epidemiology and prevention levels of foodborne diseases:",
    "statements": [
      {
        "id": "git_ph_l1_3_mtf_2_a",
        "label": "A",
        "text": "According to WHO 2015 global estimates, children under 5 years of age account for nearly one-third (30%) of all deaths from foodborne diseases.",
        "isTrue": true,
        "rationale": "Children under 5 make up only 9% of the global population yet suffer 30% (125,000 of 420,000) of global foodborne disease deaths."
      },
      {
        "id": "git_ph_l1_3_mtf_2_b",
        "label": "B",
        "text": "In Malaysian surveillance data (2002), school canteens and school hostels accounted for the highest proportions of reported food poisoning episodes.",
        "isTrue": true,
        "rationale": "School canteens (30.1%) and school hostels (28.5%) were the top two reported places of occurrence for food poisoning episodes in Malaysia."
      },
      {
        "id": "git_ph_l1_3_mtf_2_c",
        "label": "C",
        "text": "Ordering food premise closure under the CDC Act 1988 or Food Act is classified as a primary prevention measure.",
        "isTrue": false,
        "trapWord": "primary prevention",
        "rationale": "Enforcement actions such as food premise closure, consignment rejection, and food recalls are secondary prevention measures."
      },
      {
        "id": "git_ph_l1_3_mtf_2_d",
        "label": "D",
        "text": "Typhoid vaccination (oral Ty21a or parenteral Vi polysaccharide) for food handlers is a primary prevention strategy.",
        "isTrue": true,
        "rationale": "Food handler training, medical check-ups, MeSTI/GMP/HACCP certification, and typhoid vaccination are primary prevention measures."
      },
      {
        "id": "git_ph_l1_3_mtf_2_e",
        "label": "E",
        "text": "Typhoid carrier follow-up and post-outbreak surveillance are classified under tertiary prevention of FWBD.",
        "isTrue": true,
        "rationale": "Tertiary prevention in FWBD control focuses on typhoid carrier follow-up and post-outbreak surveillance."
      }
    ]
  },
  {
    "id": "git_ph_l1_3_mtf_3",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Recognized T&CM Practices & MOH Public Healthcare Standards",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding Traditional and Complementary Medicine (T&CM) in Malaysia:",
    "statements": [
      {
        "id": "git_ph_l1_3_mtf_3_a",
        "label": "A",
        "text": "The Ministry of Health Malaysia officially recognizes seven T&CM practice areas, including Traditional Malay Medicine, TCM, Traditional Indian Medicine, Homeopathy, Chiropractic, Osteopathy, and Islamic Medical Practice.",
        "isTrue": true,
        "rationale": "These seven practice areas are the exact list officially recognized by the T&CM Division, Ministry of Health Malaysia."
      },
      {
        "id": "git_ph_l1_3_mtf_3_b",
        "label": "B",
        "text": "Patients referred for Malay massage or acupuncture in MOH public healthcare facilities must be at least 18 years old, clinically stable, and referred by a registered medical officer.",
        "isTrue": true,
        "rationale": "Standard MOH referral criteria for both Malay massage and acupuncture require age ≥18 years, clinical stability, ability to follow instructions, and referral from a registered medical officer."
      },
      {
        "id": "git_ph_l1_3_mtf_3_c",
        "label": "C",
        "text": "Electro-acupuncture is safe and routinely recommended for patients with implanted cardiac pacemakers.",
        "isTrue": false,
        "trapWord": "safe and routinely recommended",
        "rationale": "Cardiac pacemakers are an explicit contraindication for electro-acupuncture."
      },
      {
        "id": "git_ph_l1_3_mtf_3_d",
        "label": "D",
        "text": "Homeopathy is based on the principle of \"like cures like\" (Similia Similibus Curantur) and uses highly diluted remedies to minimize toxicity.",
        "isTrue": true,
        "rationale": "Founded by Dr. Samuel Hahnemann, homeopathy follows the Law of Similars (Similia Similibus Curantur), minimum dose (high dilution), and individualized treatment."
      },
      {
        "id": "git_ph_l1_3_mtf_3_e",
        "label": "E",
        "text": "In Malaysia, all complementary medicine supplements sold online are automatically tested and approved for quality and safety by the NPRA.",
        "isTrue": false,
        "trapWord": "automatically tested and approved",
        "rationale": "Although NPRA regulates supplements, unapproved, low-quality, and counterfeit products are still sold online and in unregulated shops, posing serious safety risks."
      }
    ]
  },
  {
    "id": "git_ph_l1_3_mtf_4",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Ayurvedic Therapies, Varmam, Herbal Medicine & Cancer Adjunct",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding specific T&CM modalities practiced in Malaysia:",
    "statements": [
      {
        "id": "git_ph_l1_3_mtf_4_a",
        "label": "A",
        "text": "In External Basti therapy, Kati Basti is applied to the lumbar region, Greeva Basti to the cervical/neck region, and Janu Basti to the knee joint.",
        "isTrue": true,
        "rationale": "In Sanskrit, Kati = lumbar region, Greeva = cervical/neck region, and Janu = knee; Basti means holding/retaining warm therapeutic oil in a dough well."
      },
      {
        "id": "git_ph_l1_3_mtf_4_b",
        "label": "B",
        "text": "Shirodhara involves continuous pouring of warm oil or medicated liquid onto the forehead and is indicated for insomnia, stress, anxiety, depression, and headache.",
        "isTrue": true,
        "rationale": "Shiro (\"head\") + dhara (\"continuous flow in a stream\") provides anxiolytic, tranquilizing, and stress-reducing benefits for insomnia, stress, anxiety, depression, and headache."
      },
      {
        "id": "git_ph_l1_3_mtf_4_c",
        "label": "C",
        "text": "In Varmam therapy for cervical spondylosis, the Mudicchu Varmam point is located over the prominence of the L4 vertebra.",
        "isTrue": false,
        "trapWord": "L4 vertebra",
        "rationale": "Mudicchu Varmam is located over the prominence corresponding to the C7 vertebra."
      },
      {
        "id": "git_ph_l1_3_mtf_4_d",
        "label": "D",
        "text": "Misai Kucing (Orthosiphon stamineus) contains curcumin as its main active compound for treating arthritis inflammation.",
        "isTrue": false,
        "trapWord": "curcumin",
        "rationale": "Curcumin is the active ingredient in Turmeric (Curcuma longa); Misai Kucing (Orthosiphon stamineus) contains flavonoids and phenolic compounds used for hypertension and urinary/kidney health."
      },
      {
        "id": "git_ph_l1_3_mtf_4_e",
        "label": "E",
        "text": "In MOH T&CM units, herbal therapy as adjunct treatment for cancer is offered for breast, nasopharyngeal, lung, and colorectal cancers, with patient functionality assessed using ECOG.",
        "isTrue": true,
        "rationale": "Since 2007, selected MOH hospitals offer herbal therapy adjuncts for breast, nasopharyngeal, lung, and colorectal cancers using ECOG assessment and NPRA-registered preparations."
      }
    ]
  },
  {
    "id": "git_ph_l1_3_mtf_5",
    "format": "MTF",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Elderly Physiology, RNI, Malnutrition & Healthy Diet in Malaysia",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "stem": "Regarding nutrition and malnutrition among older adults in Malaysia:",
    "statements": [
      {
        "id": "git_ph_l1_3_mtf_5_a",
        "label": "A",
        "text": "Basal metabolic rate (BMR) decreases by approximately 5% per decade after age 40, accompanied by decreased lean body mass and increased fat mass.",
        "isTrue": true,
        "rationale": "Post-40 physiological ageing causes ~5% decline in BMR per decade along with reduced lean body mass and increased fat mass."
      },
      {
        "id": "git_ph_l1_3_mtf_5_b",
        "label": "B",
        "text": "Under MDGOP 2023, the Recommended Nutrient Intake (RNI) for calcium in elderly Malaysians is 1000 mg/day for men and 1200 mg/day for women, while sodium intake should be limited to <1.5 g/day.",
        "isTrue": true,
        "rationale": "MDGOP 2023 recommends 1000 mg (men) / 1200 mg (women) calcium daily to prevent osteoporosis and limits sodium to <1.5 g/day to prevent hypertension and fluid retention."
      },
      {
        "id": "git_ph_l1_3_mtf_5_c",
        "label": "C",
        "text": "According to NHMS 2018 data, underweight (undernutrition) is more prevalent than overweight and obesity among older Malaysians.",
        "isTrue": false,
        "trapWord": "more prevalent",
        "rationale": "Overnutrition is far more common: 54.6% of older Malaysians are overweight (37%) or obese (17.6%), compared with 5.2% underweight."
      },
      {
        "id": "git_ph_l1_3_mtf_5_d",
        "label": "D",
        "text": "Age-related hypochlorhydria (reduced gastric acid secretion) impairs the absorption of vitamin B12, iron, and calcium.",
        "isTrue": true,
        "rationale": "Reduced stomach acid (hypochlorhydria) impairs protein digestion and specifically impairs absorption of vitamin B12, iron, and calcium."
      },
      {
        "id": "git_ph_l1_3_mtf_5_e",
        "label": "E",
        "text": "Sweetened condensed milk and creamer are recommended daily milk substitutes for older adults to meet their calcium and protein needs.",
        "isTrue": false,
        "trapWord": "recommended",
        "rationale": "MDGOP 2023 explicitly advises against sweetened condensed milk or creamer because they are very low in calcium/nutrients and high in sugar."
      }
    ]
  },
  {
    "id": "git_ph_l1_3_sbaq_1",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — FWBD Surveillance Pyramid",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A district public health physician investigates a catering-linked salmonellosis event where 100 guests consumed contaminated chicken rice. Although 38 guests became ill, only 10 sought medical care, 3 had stool specimens requested, 2 were tested in the lab, and only 1 culture-confirmed case was ultimately reported to the Ministry of Health.",
    "question": "The MOST appropriate epidemiological concept illustrating this progressive underreporting is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Iceberg of vaccination",
        "rationale": "Not a recognized FWBD surveillance model in the lecture."
      },
      {
        "letter": "B",
        "text": "Critical Control Point",
        "rationale": "Critical Control Point (CCP) is a HACCP food production safety step, not a disease underreporting model."
      },
      {
        "letter": "C",
        "text": "Herd immunity threshold",
        "rationale": "Herd immunity threshold pertains to vaccination coverage rather than FWBD case underreporting."
      },
      {
        "letter": "D",
        "text": "Surveillance pyramid",
        "rationale": "The surveillance pyramid demonstrates why culture-confirmed cases notified to public health authorities represent only a tiny fraction of total population exposures and illnesses."
      }
    ],
    "clinicalPearl": "Because many mildly ill individuals never seek care or submit stool specimens, reported FWBD cases form only the tip of the surveillance pyramid."
  },
  {
    "id": "git_ph_l1_3_sbaq_2",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — WHO 5 Keys & Food Temperature Danger Zone",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a school hostel food poisoning investigation affecting 85 students, environmental health officers discover that cooked chicken curry was prepared at 4:00 AM and left unrefrigerated in warm trays until 10:00 AM. Under WHO's 5 Keys to Safer Food (\"Keep food at safe temperatures\"), holding food within a specific temperature range allows rapid microbial proliferation.",
    "question": "The MOST accurate temperature range defining this microbial \"danger zone\" is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "5°C to 60°C",
        "rationale": "WHO's 5 Keys define the danger zone as 5°C to 60°C; food must be kept cold below 5°C or piping hot above 60°C (and cooked thoroughly to 70°C), and never left at room temperature >2 hours."
      },
      {
        "letter": "B",
        "text": "20°C to 70°C",
        "rationale": "Microbial growth occurs between 5°C and 20°C as well, while 70°C is the safe thorough-cooking threshold rather than the holding danger zone boundary."
      },
      {
        "letter": "C",
        "text": "10°C to 100°C",
        "rationale": "Temperatures above 60°C slow or stop microbial proliferation; 100°C is boiling point, not the upper danger zone limit."
      },
      {
        "letter": "D",
        "text": "0°C to 37°C",
        "rationale": "Pathogenic bacteria continue multiplying rapidly between 37°C and 60°C, so 37°C is too low as an upper cutoff."
      }
    ],
    "clinicalPearl": "Keep cold food <5°C, hot food >60°C, cook thoroughly to ≥70°C, and avoid leaving cooked food at room temperature for >2 hours."
  },
  {
    "id": "git_ph_l1_3_sbaq_3",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — Mandatory FWBD Notification Timeline",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 34-year-old coastal resident in Sabah presents to a district hospital with profuse, acute severe watery diarrhea and dehydration. Stool culture confirms Vibrio cholerae serogroup O1. Under Malaysia's communicable disease surveillance protocol, the attending medical officer must notify the District Health Office immediately.",
    "question": "The MOST accurate statutory notification timeframe for this disease is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Within 30 days of diagnosis",
        "rationale": "Monthly reporting is far too slow for acute epidemic-prone diseases like cholera."
      },
      {
        "letter": "B",
        "text": "Within 24 hours of diagnosis",
        "rationale": "Both cholera and food poisoning episodes must be notified within 24 hours of diagnosis in Malaysia."
      },
      {
        "letter": "C",
        "text": "Within 7 days of diagnosis",
        "rationale": "Notification within 7 days (1 week) applies to typhoid/paratyphoid, Hepatitis A, and dysentery—not cholera."
      },
      {
        "letter": "D",
        "text": "Within 14 days of diagnosis",
        "rationale": "No Malaysian FWBD surveillance category uses a 14-day reporting window."
      }
    ],
    "clinicalPearl": "Memorize the Malaysian FWBD notification split: 24 hours = Food poisoning & Cholera; 7 days = Typhoid/Paratyphoid, Hepatitis A & Dysentery."
  },
  {
    "id": "git_ph_l1_3_sbaq_4",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — Hepatitis A Identification",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 27-year-old man presents with fever, anorexia, dark urine, and jaundice approximately 29 days after consuming raw cockles at a coastal food stall. Public health surveillance officers suspect an acute food- and water-borne viral hepatitis transmitted via the oro-fecal route.",
    "question": "The MOST appropriate laboratory test to confirm acute Hepatitis A infection is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Blood culture and sensitivity",
        "rationale": "Blood, urine, or stool culture and sensitivity (C+S) is used for typhoid fever (Salmonella typhi/paratyphi), not viral Hepatitis A."
      },
      {
        "letter": "B",
        "text": "Stool culture for Vibrio",
        "rationale": "Stool culture for Vibrio cholerae O1/O139 is used to confirm cholera."
      },
      {
        "letter": "C",
        "text": "IgM anti-HAV",
        "rationale": "Hepatitis A (usual incubation 28–30 days; range 15–50 days) is confirmed clinically and serologically by detecting IgM anti-HAV antibodies."
      },
      {
        "letter": "D",
        "text": "Toxin assay in food sample",
        "rationale": "Food toxin detection is used for toxin-mediated food poisoning (e.g., S. aureus, B. cereus, C. botulinum)."
      }
    ],
    "clinicalPearl": "Hepatitis A has the longest typical FWBD viral incubation (28–30 days) and is confirmed by serum IgM anti-HAV."
  },
  {
    "id": "git_ph_l1_3_sbaq_5",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 1 — HACCP Critical Control Point",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A Malaysian food manufacturing plant implementing a Hazard Analysis and Critical Control Point (HACCP) system identifies the pasteurization and thermal cooking stage (reaching 70°C) as the exact step where biological hazards can be prevented, eliminated, or reduced to acceptable levels before packaging.",
    "question": "The MOST accurate HACCP term for this specific operational step is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Secondary prevention",
        "rationale": "Secondary prevention involves early detection, outbreak investigation, and enforcement after illness/hazard emergence; HACCP is primary prevention."
      },
      {
        "letter": "B",
        "text": "Consignment rejection",
        "rationale": "Consignment rejection is a secondary-prevention regulatory enforcement measure at entry points or markets."
      },
      {
        "letter": "C",
        "text": "Surveillance pyramid",
        "rationale": "Surveillance pyramid describes population-to-notification underreporting of illness."
      },
      {
        "letter": "D",
        "text": "Critical Control Point",
        "rationale": "A Critical Control Point (CCP) is defined as a point, step, or procedure at which controls can be applied and a food safety hazard can be prevented, eliminated, or reduced to acceptable (critical) levels."
      }
    ],
    "clinicalPearl": "HACCP manages biological, chemical, and physical hazards from farm to table by establishing measurable controls at each Critical Control Point (CCP)."
  },
  {
    "id": "git_ph_l1_3_sbaq_6",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Malay Massage Monitoring in MOH Hospitals",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 61-year-old clinically stable man who suffered an ischemic stroke 3 months ago is referred by his medical officer to an MOH hospital T&CM unit for 7–10 sessions of Traditional Malay Massage to reduce muscular stiffness and improve mobility. The T&CM practitioner must document baseline and follow-up functional outcomes using a standardized assessment scale specified in MOH guidelines.",
    "question": "The MOST appropriate monitoring tool for this post-stroke patient is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "Modified Barthel Index (MBI)",
        "rationale": "MOH public healthcare guidelines specify using the Modified Barthel Index (MBI) to monitor functional recovery in post-stroke patients undergoing Malay massage (or acupuncture)."
      },
      {
        "letter": "B",
        "text": "Mini Nutritional Assessment (MNA)",
        "rationale": "MNA is a nutritional screening tool for older adults, not a T&CM post-stroke outcome scale."
      },
      {
        "letter": "C",
        "text": "MASCC Antiemesis Tool (MAT)",
        "rationale": "The MASCC Antiemesis Tool (MAT) is used specifically to monitor chemotherapy-induced nausea and vomiting (CINV) in acupuncture units."
      },
      {
        "letter": "D",
        "text": "Visual Analogue Scale (VAS)",
        "rationale": "Visual Analogue Scale (VAS) or MOH Pain Scale is used for chronic pain monitoring, not post-stroke functional independence."
      }
    ],
    "clinicalPearl": "Match MOH T&CM outcome scales: Post-stroke = MBI; Chronic pain = MOH Pain Scale / VAS (or FLACC for non-verbal/elderly); CINV = MAT; Cancer adjunct = ECOG."
  },
  {
    "id": "git_ph_l1_3_sbaq_7",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Acupuncture for CINV",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 49-year-old woman with breast cancer scheduled for emetogenic chemotherapy is referred to the hospital T&CM unit for electro-acupuncture administered 20 minutes to 2 hours before her chemotherapy infusion. The practitioner evaluates the severity of her chemotherapy-induced nausea and vomiting (CINV) after treatment using a standardized instrument.",
    "question": "The MOST appropriate assessment tool required by MOH guidelines is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Modified Barthel Index (MBI)",
        "rationale": "MBI is used for post-stroke functional assessment."
      },
      {
        "letter": "B",
        "text": "MASCC Antiemesis Tool (MAT)",
        "rationale": "For acupuncture in CINV (provided 20 min to 2 hours pre-chemotherapy), MOH guidelines mandate monitoring CINV severity with the MASCC Antiemesis Tool (MAT)."
      },
      {
        "letter": "C",
        "text": "FLACC Scale",
        "rationale": "FLACC Scale is used to assess pain in non-verbal or elderly patients receiving Malay massage."
      },
      {
        "letter": "D",
        "text": "Eastern Cooperative Oncology Group (ECOG) scale",
        "rationale": "ECOG evaluates overall cancer patient functionality in MOH herbal therapy adjunct protocols rather than specific CINV severity."
      }
    ],
    "clinicalPearl": "Pre-chemotherapy electro-acupuncture (20 min–2 hours prior) for CINV is monitored with the MASCC Antiemesis Tool (MAT) and is contraindicated in patients with pacemakers."
  },
  {
    "id": "git_ph_l1_3_sbaq_8",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — External Basti Therapy",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 64-year-old woman with chronic knee joint stiffness and osteoarthritis attends a Traditional Indian Medicine (Ayurveda) T&CM unit. The practitioner builds a circular dough well out of black gram (Masha powder) directly over her affected knee, pours warm medicated oil into the well, replaces cooling oil, and finishes with gentle massage for 7 daily sessions.",
    "question": "The MOST accurate name for this Ayurvedic External Basti procedure is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Greeva Basti",
        "rationale": "Greeva Basti (\"Greeva\" = cervical/neck region) treats neck stiffness, neck pain, and cervical spondylosis."
      },
      {
        "letter": "B",
        "text": "Shirodhara",
        "rationale": "Shirodhara involves continuous pouring of warm liquid onto the forehead for insomnia, stress, anxiety, depression, and headache."
      },
      {
        "letter": "C",
        "text": "Janu Basti",
        "rationale": "In Sanskrit, \"Janu\" means knee and \"Basti\" means retaining; Janu Basti treats knee stiffness, pain, and osteoarthritis of the knee joint."
      },
      {
        "letter": "D",
        "text": "Kati Basti",
        "rationale": "Kati Basti (\"Kati\" = lumbar region) treats lumbago, lumbar spondylosis, intervertebral disc prolapse, and sciatica."
      }
    ],
    "clinicalPearl": "Sanskrit Basti anatomy: Kati = lumbar, Greeva = neck/cervical, Janu = knee (7 daily sessions assessed on day 7; max 21 sessions). ## SECTION B: SINGLE BEST ANSWER QUESTIONS (SBAQ / BAQ) — PART 2 (Questions 9–15)"
  },
  {
    "id": "git_ph_l1_3_sbaq_9",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Chiropractic vs. Osteopathy",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 40-year-old office worker with chronic low back pain and sciatica visits a T&CM practitioner who performs targeted manual spinal manipulations. The practitioner explains that vertebral misalignments (\"subluxations\") disrupt nervous system function and that realigning the spine restores nerve function and natural healing.",
    "question": "The MOST likely T&CM discipline practiced is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Varmam therapy",
        "rationale": "Varmam therapy manipulates concentrated pranic energy points (Varmam points) to normalize pranic energy flow."
      },
      {
        "letter": "B",
        "text": "Osteopathy",
        "rationale": "Osteopathy emphasizes the broader interrelationship of body structure and function using myofascial release, articulatory techniques, and cranial osteopathy rather than vertebral subluxations specifically."
      },
      {
        "letter": "C",
        "text": "Homeopathy",
        "rationale": "Homeopathy treats patients with highly diluted plant, mineral, or animal remedies based on \"like cures like.\""
      },
      {
        "letter": "D",
        "text": "Chiropractic",
        "rationale": "Chiropractic focuses on diagnosing and treating musculoskeletal and spinal disorders by correcting vertebral misalignments (subluxations) via spinal manipulation to restore nerve function."
      }
    ],
    "clinicalPearl": "Chiropractic centers on spinal misalignments (subluxations) disrupting nerve function; Osteopathy focuses on whole-body structure-function harmony (myofascial release, cranial osteopathy)."
  },
  {
    "id": "git_ph_l1_3_sbaq_10",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 2 — Regulation of Complementary Medicines in Malaysia",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 67-year-old woman presents with elevated liver enzymes after taking high-dose vitamin A capsules and unverified herbal slimming products bought online without telling her family physician. During a public health briefing on complementary medicine safety, the lecturer names the Malaysian authority responsible for registering formula herbs and regulating supplements and non-herbal remedies.",
    "question": "The MOST accurate regulatory agency in Malaysia is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "National Pharmaceutical Regulatory Agency (NPRA)",
        "rationale": "In Malaysia, formula herbs used in MOH T&CM units and complementary medicine products (supplements and non-herbal remedies) are regulated by the National Pharmaceutical Regulatory Agency (NPRA)."
      },
      {
        "letter": "B",
        "text": "Department of Statistics Malaysia (DOSM)",
        "rationale": "DOSM publishes demographic and ageing population projections, not pharmaceutical/supplement registration."
      },
      {
        "letter": "C",
        "text": "Department of Veterinary Services (DVS)",
        "rationale": "DVS oversees veterinary inspection of animal products, not complementary medicine supplement registration."
      },
      {
        "letter": "D",
        "text": "National Coordinating Committee on Food and Nutrition (NCCFN)",
        "rationale": "NCCFN publishes Malaysian Dietary Guidelines (such as for Older Persons and Vegetarians), not drug/supplement regulatory licensing."
      }
    ],
    "clinicalPearl": "Unregulated online supplements risk hepatotoxicity (e.g., excess vitamin A) and herb-drug interactions; always verify NPRA registration and ask patients explicitly about T&CM use."
  },
  {
    "id": "git_ph_l1_3_sbaq_11",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Hormonal Mechanism of Anorexia of Ageing",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 76-year-old retired teacher complains that he no longer feels hungry before mealtimes and becomes uncomfortably full after eating only a few spoonfuls of rice. His geriatrician explains that age-related hormonal alterations blunt hunger signaling and prolong post-meal satiety, contributing to the \"anorexia of ageing.\" The MOST likely hormonal change responsible is:",
    "question": "Select the SINGLE best answer.",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Increased hypothalamic sensitivity to ghrelin",
        "rationale": "Ageing causes reduced—not increased—hypothalamic sensitivity to hunger hormones alongside heightened response to satiety hormones."
      },
      {
        "letter": "B",
        "text": "Reduced ghrelin secretion and prolonged CCK release",
        "rationale": "Older adults experience reduced secretion of the hunger hormone ghrelin (weaker hunger signal), reduced hypothalamic sensitivity to hunger hormones, and increased/prolonged release of satiety hormones such as CCK (causing faster, longer fullness)."
      },
      {
        "letter": "C",
        "text": "Increased pancreatic enzyme and gastric HCl secretion",
        "rationale": "Ageing decreases pancreatic enzyme secretion and causes hypochlorhydria (reduced HCl), impairing digestive efficiency."
      },
      {
        "letter": "D",
        "text": "Increased ghrelin secretion and reduced CCK release",
        "rationale": "This reverses the physiological ageing changes; increased ghrelin and lower CCK would stimulate appetite rather than cause anorexia of ageing."
      }
    ],
    "clinicalPearl": "Anorexia of ageing is driven by low ghrelin (weaker hunger), prolonged CCK (faster/longer satiety), sensory decline (taste/smell), and physical inactivity."
  },
  {
    "id": "git_ph_l1_3_sbaq_12",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Micronutrient Deficiency in the Elderly",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 72-year-old woman with poor dietary diversity presents with delayed healing of a minor leg abrasion, recurrent upper respiratory infections, and altered taste perception that further reduces her appetite. Her clinician notes that deficiency of a specific trace mineral impairs wound healing, immune function, and taste sensation simultaneously.",
    "question": "The MOST likely micronutrient deficiency in this patient is:",
    "correctLetter": "C",
    "options": [
      {
        "letter": "A",
        "text": "Potassium deficiency",
        "rationale": "Adequate potassium (4.7 g/day) helps manage blood pressure and reduce stroke and kidney stone risk; its deficiency does not classically cause altered taste and poor wound healing."
      },
      {
        "letter": "B",
        "text": "Vitamin D deficiency",
        "rationale": "Vitamin D (and calcium) deficiency primarily leads to osteoporosis, increased fracture risk, and muscle weakness."
      },
      {
        "letter": "C",
        "text": "Zinc deficiency",
        "rationale": "Zinc deficiency in older adults causes poor wound healing, impaired immune function, and altered taste perception (which worsens anorexia of ageing)."
      },
      {
        "letter": "D",
        "text": "Vitamin B12 deficiency",
        "rationale": "Vitamin B12 (and folate) deficiency causes megaloblastic anemia, peripheral neuropathy, and cognitive impairment."
      }
    ],
    "clinicalPearl": "Suspect zinc deficiency in an elderly patient with the triad of poor wound healing, altered taste (worsening anorexia), and impaired immunity."
  },
  {
    "id": "git_ph_l1_3_sbaq_13",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Secondary Prevention Screening in Older Adults",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A public health nurse at a Klinik Kesihatan conducts routine secondary prevention screening on elderly patients to detect early malnutrition before severe complications develop. She uses a validated 30-point geriatric screening instrument incorporating food intake, weight loss, mobility, neuropsychological problems, BMI, mid-arm circumference (MAC), and calf circumference (CC).",
    "question": "The MOST likely screening tool being used is:",
    "correctLetter": "D",
    "options": [
      {
        "letter": "A",
        "text": "Modified Barthel Index (MBI)",
        "rationale": "MBI evaluates activities of daily living in post-stroke rehabilitation rather than nutritional status."
      },
      {
        "letter": "B",
        "text": "Visual Analogue Scale (VAS)",
        "rationale": "VAS measures subjective pain intensity."
      },
      {
        "letter": "C",
        "text": "Eastern Cooperative Oncology Group (ECOG) scale",
        "rationale": "ECOG assesses oncology performance status."
      },
      {
        "letter": "D",
        "text": "Mini Nutritional Assessment (MNA)",
        "rationale": "The Mini Nutritional Assessment (MNA) is the standard secondary prevention screening tool (max 30 points: <17 malnourished, 17–23.5 at risk, ≥24 normal) incorporating BMI, MAC, calf circumference, and dietary/functional items."
      }
    ],
    "clinicalPearl": "Routine screening with the Mini Nutritional Assessment (MNA) is a cornerstone of secondary prevention to identify older adults who are at risk (17–23.5) or malnourished (<17)."
  },
  {
    "id": "git_ph_l1_3_sbaq_14",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Primary Prevention: Malaysian Healthy Plate",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "During a community senior citizens' health talk on primary prevention of nutritional problems, a medical student demonstrates the Malaysian Healthy Plate (\"Suku Suku Separuh\") model to encourage balanced daily eating habits before nutritional deficiencies or obesity develop. The student points to the largest section of the plate reserved for colorful fruits and vegetables.",
    "question": "The MOST accurate proportion of the plate allocated to fruits and vegetables is:",
    "correctLetter": "A",
    "options": [
      {
        "letter": "A",
        "text": "One-half (1/2) of the plate",
        "rationale": "Under \"Suku Suku Separuh,\" 1/2 (separuh) of the plate is filled with colorful fruits and vegetables, 1/4 (suku) with carbohydrates (grains/rice/noodles/tubers), and 1/4 (suku) with protein (fish/poultry/meat/eggs/tofu/legumes)."
      },
      {
        "letter": "B",
        "text": "One-third (1/3) of the plate",
        "rationale": "The Malaysian Healthy Plate uses quarter/half divisions (1/4, 1/4, 1/2), not thirds."
      },
      {
        "letter": "C",
        "text": "Three-quarters (3/4) of the plate",
        "rationale": "Three-quarters leaves insufficient space for balanced carbohydrate and protein portions."
      },
      {
        "letter": "D",
        "text": "One-quarter (1/4) of the plate",
        "rationale": "One-quarter (1/4) is the proportion allocated to carbohydrates alone or protein alone."
      }
    ],
    "clinicalPearl": "\"Suku Suku Separuh\" (Primary Prevention) = 1/4 Carbohydrates + 1/4 Protein + 1/2 Fruits & Vegetables."
  },
  {
    "id": "git_ph_l1_3_sbaq_15",
    "format": "SBAQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "LEC 3 — Tertiary Prevention in Elderly Nutrition",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "vignette": "A 79-year-old man with established severe protein-energy malnutrition and sarcopenia is discharged following hospitalization for a hip fracture. His multidisciplinary care plan includes oral nutritional supplements, enrollment in the KKM food basket program, structured physical rehabilitation with adequate protein to preserve muscle strength and activities of daily living, and community social meals to restore appetite and quality of life.",
    "question": "The MOST accurate level of disease prevention demonstrated by this care plan is:",
    "correctLetter": "B",
    "options": [
      {
        "letter": "A",
        "text": "Primordial prevention",
        "rationale": "Primordial prevention targets upstream societal risk-factor emergence and is not the level described for post-fracture malnutrition rehabilitation."
      },
      {
        "letter": "B",
        "text": "Tertiary prevention",
        "rationale": "Tertiary prevention manages existing malnutrition/disease to reduce impairment, replenish energy/protein stores (e.g., oral nutritional supplements, KKM food basket), optimize physical function/rehabilitation, and improve health-related quality of life."
      },
      {
        "letter": "C",
        "text": "Primary prevention",
        "rationale": "Primary prevention (nutrition education, Suku Suku Separuh, regular exercise, dental care) prevents nutritional problems before they occur in healthy elderly."
      },
      {
        "letter": "D",
        "text": "Secondary prevention",
        "rationale": "Secondary prevention focuses on routine screening (MNA, BMI monitoring) and early detection/tailored diet intervention before advanced disability."
      }
    ],
    "clinicalPearl": "Tertiary prevention in elderly nutrition targets established malnutrition/frailty via nutrient-dense/ONS support (KKM food basket), physical rehabilitation, and palatable social meals to restore ADL and quality of life. ---"
  },
  {
    "id": "git_ph_l1_3_seq_1",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "(LEC 1 — School Canteen Food Poisoning Outbreak & WHO 5 Keys)",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "One hundred twenty students at a boarding school develop acute onset of vomiting, abdominal pain, and diarrhea 6 hours after eating nasi lemak and ayam masak lemak prepared at 4:00 AM and served at 10:00 AM from the school canteen.\n(a) Define a foodborne disease outbreak and state the mandatory notification deadline in Malaysia for (i) Food poisoning and (ii) Typhoid fever. (2 M)\n(b) List the FIVE (5) WHO Keys to Safer Food, explicitly stating the safe temperature thresholds for refrigeration, hot holding, and thorough cooking. (2.5 M)\n(c) State THREE (3) secondary prevention or enforcement actions that the District Health Office should take in response to this outbreak. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Definition & Notification Timelines (2 M):\n- Foodborne disease outbreak definition: Occurrence of illness within a usually short but variable period (few hours to few weeks) after a meal, among individuals who have consumed foods in common (1 M)\n- (i) Food poisoning notification: Within 24 hours of diagnosis (lab confirmation not required) (0.5 M)\n- (ii) Typhoid fever notification: Within 7 days (1 week) of diagnosis (0.5 M)\n- (b) WHO 5 Keys to Safer Food & Temperatures (2.5 M):\n- 1. Keep clean (handwashing, sanitize surfaces/equipment, pest control) (0.25 M)\n- 2. Separate raw and cooked food (prevent cross-contamination) (0.25 M)\n- 3. Cook thoroughly — reach 70°C (0.5 M)\n- 4. Keep food at safe temperatures — refrigerate <5°C, keep piping hot >60°C (danger zone 5°C–60°C; do not leave at room temperature >2 hours) (1 M)\n- 5. Use safe water and raw materials (0.5 M)\n- (c) Secondary Prevention / Enforcement Measures (1.5 M — any 3 × 0.5 M):\n- Outbreak investigation and source/control measures (0.5 M)\n- Food premise closure under the CDC Act 1988 (Section 18(1)(d)) or Food Act (0.5 M)\n- Contact tracing / active case detection (0.5 M)\n- Prompt case management (clinic/hospital) (0.5 M)\n- Food sampling / laboratory surveillance / food recall / consignment rejection (0.5 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "One hundred twenty students at a boarding school develop acute onset of vomiting, abdominal pain, and diarrhea 6 hours after eating nasi lemak and ayam masak lemak prepared at 4:00 AM and served at 10:00 AM from the school canteen.\n(a) Define a foodborne disease outbreak and state the mandatory notification deadline in Malaysia for (i) Food poisoning and (ii) Typhoid fever. (2 M)\n(b) List the FIVE (5) WHO Keys to Safer Food, explicitly stating the safe temperature thresholds for refrigeration, hot holding, and thorough cooking. (2.5 M)\n(c) State THREE (3) secondary prevention or enforcement actions that the District Health Office should take in response to this outbreak. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Definition & Notification Timelines (2 M):\n- Foodborne disease outbreak definition: Occurrence of illness within a usually short but variable period (few hours to few weeks) after a meal, among individuals who have consumed foods in common (1 M)\n- (i) Food poisoning notification: Within 24 hours of diagnosis (lab confirmation not required) (0.5 M)\n- (ii) Typhoid fever notification: Within 7 days (1 week) of diagnosis (0.5 M)\n- (b) WHO 5 Keys to Safer Food & Temperatures (2.5 M):\n- 1. Keep clean (handwashing, sanitize surfaces/equipment, pest control) (0.25 M)\n- 2. Separate raw and cooked food (prevent cross-contamination) (0.25 M)\n- 3. Cook thoroughly — reach 70°C (0.5 M)\n- 4. Keep food at safe temperatures — refrigerate <5°C, keep piping hot >60°C (danger zone 5°C–60°C; do not leave at room temperature >2 hours) (1 M)\n- 5. Use safe water and raw materials (0.5 M)\n- (c) Secondary Prevention / Enforcement Measures (1.5 M — any 3 × 0.5 M):\n- Outbreak investigation and source/control measures (0.5 M)\n- Food premise closure under the CDC Act 1988 (Section 18(1)(d)) or Food Act (0.5 M)\n- Contact tracing / active case detection (0.5 M)\n- Prompt case management (clinic/hospital) (0.5 M)\n- Food sampling / laboratory surveillance / food recall / consignment rejection (0.5 M)\n---",
    "rubric": [
      {
        "id": "git_ph_l1_3_seq_1_r1",
        "label": "Complete answer covering key points of (LEC 1 — School Canteen Food Poisoning Outbreak & WHO 5 Keys)",
        "marks": 6,
        "keywords": [
          "(lec 1 — school cant"
        ]
      }
    ]
  },
  {
    "id": "git_ph_l1_3_seq_2",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "(LEC 1 — Epidemiology & Prevention of Common FWBDs in Malaysia)",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Compare Cholera, Typhoid (enteric fever), and Hepatitis A in terms of causative agent, usual incubation period, and primary diagnostic test. (3 M)\n(b) List FOUR (4) susceptible population groups at increased risk of severe FWBD. (1 M)\n(c) Give TWO (2) examples each of primary, secondary, and tertiary prevention measures for FWBD in Malaysia. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Comparison of Cholera, Typhoid & Hepatitis A (3 M — 1 M per disease):\n- Cholera: Vibrio cholerae serogroup O1 and O139 (0.33 M); usual incubation 2–3 days (range few hours–5 days) (0.33 M); diagnosis via stool culture (0.34 M)\n- Typhoid: Salmonella typhi / Salmonella paratyphi (0.33 M); usual incubation 8–14 days (range 3–60 days) (0.33 M); diagnosis via blood, urine, or feces culture & sensitivity (C+S) (0.34 M)\n- Hepatitis A: Hepatitis A virus (0.33 M); usual incubation 28–30 days (range 15–50 days) (0.33 M); diagnosis via IgM anti-HAV (0.34 M)\n- (b) Susceptible Groups (1 M — any 4 × 0.25 M):\n- Children aged ≤5 years; Elderly aged ≥65 years; Pregnant women; Immunocompromised patients (HIV, leukemia, immunosuppressive drugs); Diabetics; Malnourished individuals; Immigrants/refugees/travelers; Consumers of unpasteurized milk.\n- (c) Prevention Measures Across Levels (2 M):\n- Primary prevention (any 2 × 0.33 M ≈ 0.7 M): Health education (WHO 5 Keys / 10 Golden Rules / 7-step handwashing), safe water & sanitation, food handler training & typhoid vaccination, food premise inspection & grading, HACCP/GMP/GAP/MeSTI certification.\n- Secondary prevention (any 2 × 0.33 M ≈ 0.7 M): Mandatory disease notification (24h/7d), lab-based surveillance, outbreak investigation, contact tracing, prompt case management, enforcement (premise closure, food recall, consignment rejection).\n- Tertiary prevention (2 × 0.3 M = 0.6 M): Typhoid carrier follow-up (0.3 M) and post-outbreak surveillance (0.3 M).\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Compare Cholera, Typhoid (enteric fever), and Hepatitis A in terms of causative agent, usual incubation period, and primary diagnostic test. (3 M)\n(b) List FOUR (4) susceptible population groups at increased risk of severe FWBD. (1 M)\n(c) Give TWO (2) examples each of primary, secondary, and tertiary prevention measures for FWBD in Malaysia. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Comparison of Cholera, Typhoid & Hepatitis A (3 M — 1 M per disease):\n- Cholera: Vibrio cholerae serogroup O1 and O139 (0.33 M); usual incubation 2–3 days (range few hours–5 days) (0.33 M); diagnosis via stool culture (0.34 M)\n- Typhoid: Salmonella typhi / Salmonella paratyphi (0.33 M); usual incubation 8–14 days (range 3–60 days) (0.33 M); diagnosis via blood, urine, or feces culture & sensitivity (C+S) (0.34 M)\n- Hepatitis A: Hepatitis A virus (0.33 M); usual incubation 28–30 days (range 15–50 days) (0.33 M); diagnosis via IgM anti-HAV (0.34 M)\n- (b) Susceptible Groups (1 M — any 4 × 0.25 M):\n- Children aged ≤5 years; Elderly aged ≥65 years; Pregnant women; Immunocompromised patients (HIV, leukemia, immunosuppressive drugs); Diabetics; Malnourished individuals; Immigrants/refugees/travelers; Consumers of unpasteurized milk.\n- (c) Prevention Measures Across Levels (2 M):\n- Primary prevention (any 2 × 0.33 M ≈ 0.7 M): Health education (WHO 5 Keys / 10 Golden Rules / 7-step handwashing), safe water & sanitation, food handler training & typhoid vaccination, food premise inspection & grading, HACCP/GMP/GAP/MeSTI certification.\n- Secondary prevention (any 2 × 0.33 M ≈ 0.7 M): Mandatory disease notification (24h/7d), lab-based surveillance, outbreak investigation, contact tracing, prompt case management, enforcement (premise closure, food recall, consignment rejection).\n- Tertiary prevention (2 × 0.3 M = 0.6 M): Typhoid carrier follow-up (0.3 M) and post-outbreak surveillance (0.3 M).\n---",
    "rubric": [
      {
        "id": "git_ph_l1_3_seq_2_r1",
        "label": "Complete answer covering key points of (LEC 1 — Epidemiology & Prevention of Common FWBDs in Malaysia)",
        "marks": 6,
        "keywords": [
          "(lec 1 — epidemiolog"
        ]
      }
    ]
  },
  {
    "id": "git_ph_l1_3_seq_3",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "(LEC 2 — Traditional & Complementary Medicine in MOH Malaysia)",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 60-year-old clinically stable man with a history of ischemic stroke, chronic shoulder pain, and an implanted cardiac pacemaker requests referral to the MOH hospital T&CM unit for Traditional Malay Massage and electro-acupuncture.\n(a) List FIVE (5) of the seven T&CM practice areas officially recognized by the Ministry of Health Malaysia. (1.5 M)\n(b) State the MOH referral criteria for Malay massage/acupuncture, explain why electro-acupuncture is contraindicated in this patient, and list TWO (2) contraindications to Malay massage. (2.5 M)\n(c) Outline TWO (2) major public health concerns regarding complementary medicine use in Malaysia. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Recognized T&CM Practice Areas in Malaysia (1.5 M — any 5 × 0.3 M):\n- Traditional Malay Medicine; Traditional Chinese Medicine (TCM); Traditional Indian Medicine; Homeopathy; Chiropractic; Osteopathy; Islamic Medical Practice.\n- (b) Referral Criteria & Contraindications (2.5 M):\n- Referral criteria (1 M): Age ≥18 years (0.33 M), clinically stable & able to follow instructions (0.33 M), formal referral from a registered medical officer with diagnosis, co-morbidities, and medical history (0.34 M).\n- Electro-acupuncture contraindication in this patient (0.5 M): Presence of an implanted cardiac pacemaker (other accepted electro-acupuncture/acupuncture contraindications: uncontrolled diabetes/epilepsy, skin infection, needle allergy).\n- Any TWO (2) contraindications to Malay massage (0.5 M each = 1 M): Systemic — uncontrolled hypertension, sepsis, bleeding disorders, pregnancy; Local — open wounds, fractures, varicose veins, acute inflammation, severe osteoporosis.\n- (c) Public Health Concerns in Malaysia (2 M — any 2 explained × 1 M):\n- Safety & adverse effects: Toxicity from incorrect/high dosing (e.g., excess vitamin A causing liver damage) and herb-drug/supplement-drug interactions (1 M)\n- Integration into healthcare / non-disclosure: Patients often fail to inform doctors about T&CM use, risking harmful interference with prescribed conventional treatments (1 M)\n- Regulation & quality control: Although regulated by NPRA, unapproved, low-quality, or counterfeit products sold online or in unregulated shops pose serious health risks (1 M)\n---",
    "totalMarks": 6,
    "modelAnswer": "A 60-year-old clinically stable man with a history of ischemic stroke, chronic shoulder pain, and an implanted cardiac pacemaker requests referral to the MOH hospital T&CM unit for Traditional Malay Massage and electro-acupuncture.\n(a) List FIVE (5) of the seven T&CM practice areas officially recognized by the Ministry of Health Malaysia. (1.5 M)\n(b) State the MOH referral criteria for Malay massage/acupuncture, explain why electro-acupuncture is contraindicated in this patient, and list TWO (2) contraindications to Malay massage. (2.5 M)\n(c) Outline TWO (2) major public health concerns regarding complementary medicine use in Malaysia. (2 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) Recognized T&CM Practice Areas in Malaysia (1.5 M — any 5 × 0.3 M):\n- Traditional Malay Medicine; Traditional Chinese Medicine (TCM); Traditional Indian Medicine; Homeopathy; Chiropractic; Osteopathy; Islamic Medical Practice.\n- (b) Referral Criteria & Contraindications (2.5 M):\n- Referral criteria (1 M): Age ≥18 years (0.33 M), clinically stable & able to follow instructions (0.33 M), formal referral from a registered medical officer with diagnosis, co-morbidities, and medical history (0.34 M).\n- Electro-acupuncture contraindication in this patient (0.5 M): Presence of an implanted cardiac pacemaker (other accepted electro-acupuncture/acupuncture contraindications: uncontrolled diabetes/epilepsy, skin infection, needle allergy).\n- Any TWO (2) contraindications to Malay massage (0.5 M each = 1 M): Systemic — uncontrolled hypertension, sepsis, bleeding disorders, pregnancy; Local — open wounds, fractures, varicose veins, acute inflammation, severe osteoporosis.\n- (c) Public Health Concerns in Malaysia (2 M — any 2 explained × 1 M):\n- Safety & adverse effects: Toxicity from incorrect/high dosing (e.g., excess vitamin A causing liver damage) and herb-drug/supplement-drug interactions (1 M)\n- Integration into healthcare / non-disclosure: Patients often fail to inform doctors about T&CM use, risking harmful interference with prescribed conventional treatments (1 M)\n- Regulation & quality control: Although regulated by NPRA, unapproved, low-quality, or counterfeit products sold online or in unregulated shops pose serious health risks (1 M)\n---",
    "rubric": [
      {
        "id": "git_ph_l1_3_seq_3_r1",
        "label": "Complete answer covering key points of (LEC 2 — Traditional & Complementary Medicine in MOH Malaysia)",
        "marks": 6,
        "keywords": [
          "(lec 2 — traditional"
        ]
      }
    ]
  },
  {
    "id": "git_ph_l1_3_seq_4",
    "format": "SEQ",
    "kind": "SEQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "(LEC 3 — Physiological Ageing, RNI & Malnutrition in Elderly Malaysians)",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "(a) Define Recommended Nutrient Intake (RNI) according to WHO/FAO, and state the MDGOP 2023 daily RNI targets for Protein, Calcium (men and women), Sodium, and Vitamin D in elderly Malaysians. (2.5 M)\n(b) Explain THREE (3) age-related physiological changes that predispose older adults to protein-energy malnutrition or micronutrient deficiencies. (2 M)\n(c) State the NHMS 2018 prevalence of underweight versus overweight/obesity among older Malaysians, and list TWO (2) major health risks of undernutrition. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) RNI Definition & MDGOP 2023 Targets (2.5 M):\n- WHO/FAO RNI definition: Daily intake level sufficient to meet the nutrient requirements of almost all (97.5%) apparently healthy individuals in a specific life-stage and gender group (0.5 M)\n- MDGOP 2023 Targets (0.5 M each = 2 M):\n- Protein: 10–20% of energy or 38–75 g/day (or ≥1 g/kg body weight/day) (0.5 M)\n- Calcium: 1000 mg/day (men) / 1200 mg/day (women) (0.5 M)\n- Sodium: <1.5 g/day (limit) (0.5 M)\n- Vitamin D: 15–20 µg/day (0.5 M)\n- (b) Three Physiological Changes Predisposing to Malnutrition (2 M — ~0.65–0.7 M each for 3 well-explained points):\n- Decreased sensory perception (higher taste threshold, reduced taste buds/saliva, olfactory decline) -> anorexia of ageing / reduced appetite\n- Decreased digestive efficiency (hypochlorhydria / reduced HCl -> impaired B12, iron, calcium absorption; reduced pancreatic enzymes; slower gastric emptying/GI motility)\n- Hormonal dysregulation (reduced ghrelin hunger signal + prolonged CCK satiety release -> early satiety)\n- Poor oral health (edentulism, decayed teeth, dry mouth, dysphagia -> ineffective mastication)\n- Reduced lean body mass / BMR (~5% per decade post-40) & reduced muscle protein synthesis / anabolic resistance\n- Reduced sun exposure (house-bound elderly) -> vitamin D deficiency\n- (c) NHMS 2018 Statistics & Health Risks of Undernutrition (1.5 M):\n- NHMS 2018 prevalence: 5.2% underweight (BMI <18.5 kg/m²) vs. 54.6% overweight or obese (37% overweight, 17.6% obese; 36.4% abdominal obese) (0.5 M)\n- Any TWO (2) health risks of undernutrition (0.5 M each = 1 M): Sarcopenia (reduced muscle mass), frailty, osteoporosis (falls/fractures), infections (reduced immunity), slower recovery, difficulties in physical functioning, higher all-cause mortality.\n---",
    "totalMarks": 6,
    "modelAnswer": "(a) Define Recommended Nutrient Intake (RNI) according to WHO/FAO, and state the MDGOP 2023 daily RNI targets for Protein, Calcium (men and women), Sodium, and Vitamin D in elderly Malaysians. (2.5 M)\n(b) Explain THREE (3) age-related physiological changes that predispose older adults to protein-energy malnutrition or micronutrient deficiencies. (2 M)\n(c) State the NHMS 2018 prevalence of underweight versus overweight/obesity among older Malaysians, and list TWO (2) major health risks of undernutrition. (1.5 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) RNI Definition & MDGOP 2023 Targets (2.5 M):\n- WHO/FAO RNI definition: Daily intake level sufficient to meet the nutrient requirements of almost all (97.5%) apparently healthy individuals in a specific life-stage and gender group (0.5 M)\n- MDGOP 2023 Targets (0.5 M each = 2 M):\n- Protein: 10–20% of energy or 38–75 g/day (or ≥1 g/kg body weight/day) (0.5 M)\n- Calcium: 1000 mg/day (men) / 1200 mg/day (women) (0.5 M)\n- Sodium: <1.5 g/day (limit) (0.5 M)\n- Vitamin D: 15–20 µg/day (0.5 M)\n- (b) Three Physiological Changes Predisposing to Malnutrition (2 M — ~0.65–0.7 M each for 3 well-explained points):\n- Decreased sensory perception (higher taste threshold, reduced taste buds/saliva, olfactory decline) -> anorexia of ageing / reduced appetite\n- Decreased digestive efficiency (hypochlorhydria / reduced HCl -> impaired B12, iron, calcium absorption; reduced pancreatic enzymes; slower gastric emptying/GI motility)\n- Hormonal dysregulation (reduced ghrelin hunger signal + prolonged CCK satiety release -> early satiety)\n- Poor oral health (edentulism, decayed teeth, dry mouth, dysphagia -> ineffective mastication)\n- Reduced lean body mass / BMR (~5% per decade post-40) & reduced muscle protein synthesis / anabolic resistance\n- Reduced sun exposure (house-bound elderly) -> vitamin D deficiency\n- (c) NHMS 2018 Statistics & Health Risks of Undernutrition (1.5 M):\n- NHMS 2018 prevalence: 5.2% underweight (BMI <18.5 kg/m²) vs. 54.6% overweight or obese (37% overweight, 17.6% obese; 36.4% abdominal obese) (0.5 M)\n- Any TWO (2) health risks of undernutrition (0.5 M each = 1 M): Sarcopenia (reduced muscle mass), frailty, osteoporosis (falls/fractures), infections (reduced immunity), slower recovery, difficulties in physical functioning, higher all-cause mortality.\n---",
    "rubric": [
      {
        "id": "git_ph_l1_3_seq_4_r1",
        "label": "Complete answer covering key points of (LEC 3 — Physiological Ageing, RNI & Malnutrition in Elderly Malaysians)",
        "marks": 6,
        "keywords": [
          "(lec 3 — physiologic"
        ]
      }
    ]
  },
  {
    "id": "git_ph_l1_3_seq_5",
    "format": "SEQ",
    "kind": "PBQ",
    "module": "GIT",
    "discipline": "PH",
    "semester": 3,
    "lectureId": "lec-git-lec-1-3-fwbd-epidemiology-complementary-medicine",
    "lectureTitle": "LEC 1–3: FWBD Epidemiology, Complementary Medicine & Elderly Nutrition",
    "title": "(LEC 3 — Prevention Levels & Healthy Diet Counseling for Older Adults)",
    "sourceTag": "UiTM GIT · PH LEC 1–3",
    "verification": "Verified",
    "highYield": true,
    "isSeed": true,
    "due": true,
    "weak": false,
    "prompt": "A 73-year-old widower living alone in a rural village has ill-fitting dentures, skips dinner several times a week to save money, and reports feeling lonely and losing interest in cooking. At the community health clinic, he scores 15/30 on the Mini Nutritional Assessment (MNA).\n(a) Classify this patient's nutritional status based on his MNA score (<17 points) and identify THREE (3) contributing factors to malnutrition evident in this case. (2 M)\n(b) Outline TWO (2) primary prevention, TWO (2) secondary prevention, and TWO (2) tertiary prevention strategies for nutritional problems in the elderly. (3 M)\n(c) Suggest TWO (2) practical MDGOP 2023 dietary/lifestyle tips to address his poor dentition and social isolation. (1 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) MNA Classification & Contributing Risk Factors (2 M):\n- Classification: Malnourished (MNA score <17 points; 17–23.5 = at risk, ≥24 = normal) (0.5 M)\n- Any THREE (3) contributing factors from case (0.5 M each = 1.5 M):\n- Poor oral health / ill-fitting dentures (ineffective mastication) (0.5 M)\n- Socioeconomic vulnerability / poverty / rural residence (skipping meals to save money, lower access to food/health services) (0.5 M)\n- Social isolation / loneliness / living alone (reduced motivation to cook or eat) (0.5 M)\n- (b) Three Levels of Prevention (3 M — 1 M per level, 0.5 M per strategy):\n- Primary prevention (1 M): Nutrition education (RNI / Malaysian Food Pyramid 2020), promoting \"Suku Suku Separuh\" healthy plate (1/4 carb, 1/4 protein, 1/2 fruits & veg), regular physical activity, good oral/dental care, avoiding smoking/excess alcohol.\n- Secondary prevention (1 M): Routine nutritional screening (MNA, BMI/weight monitoring), tailored diet plans with dietitians (soft/pureed, high-protein, low-salt/sugar), targeted dietary supplementation (Ca/Vit D, iron, protein, Vit C), proper chronic disease management.\n- Tertiary prevention (1 M): Nutrient-dense foods & oral nutritional supplements / KKM food basket to replenish stores, physical exercise & rehabilitation with adequate protein to restore mobility/ADL, palatable culturally acceptable meals & social eating to improve health-related quality of life.\n- (c) Practical MDGOP 2023 Tips (1 M — 0.5 M each):\n- For poor dentition (0.5 M): Modify food texture (soft, finely chopped, boiled/blanched vegetables, porridge/soups) and repair/replace ill-fitting dental prostheses (dentures/bridges).\n- For social isolation (0.5 M): Encourage eating together with family/friends at community centers, mosques/places of worship, or kenduri/potlucks; involve neighbors/community food-sharing initiatives.",
    "totalMarks": 6,
    "modelAnswer": "A 73-year-old widower living alone in a rural village has ill-fitting dentures, skips dinner several times a week to save money, and reports feeling lonely and losing interest in cooking. At the community health clinic, he scores 15/30 on the Mini Nutritional Assessment (MNA).\n(a) Classify this patient's nutritional status based on his MNA score (<17 points) and identify THREE (3) contributing factors to malnutrition evident in this case. (2 M)\n(b) Outline TWO (2) primary prevention, TWO (2) secondary prevention, and TWO (2) tertiary prevention strategies for nutritional problems in the elderly. (3 M)\n(c) Suggest TWO (2) practical MDGOP 2023 dietary/lifestyle tips to address his poor dentition and social isolation. (1 M)\nMark-by-Mark Marking Rubric (6 Marks Total):\n- (a) MNA Classification & Contributing Risk Factors (2 M):\n- Classification: Malnourished (MNA score <17 points; 17–23.5 = at risk, ≥24 = normal) (0.5 M)\n- Any THREE (3) contributing factors from case (0.5 M each = 1.5 M):\n- Poor oral health / ill-fitting dentures (ineffective mastication) (0.5 M)\n- Socioeconomic vulnerability / poverty / rural residence (skipping meals to save money, lower access to food/health services) (0.5 M)\n- Social isolation / loneliness / living alone (reduced motivation to cook or eat) (0.5 M)\n- (b) Three Levels of Prevention (3 M — 1 M per level, 0.5 M per strategy):\n- Primary prevention (1 M): Nutrition education (RNI / Malaysian Food Pyramid 2020), promoting \"Suku Suku Separuh\" healthy plate (1/4 carb, 1/4 protein, 1/2 fruits & veg), regular physical activity, good oral/dental care, avoiding smoking/excess alcohol.\n- Secondary prevention (1 M): Routine nutritional screening (MNA, BMI/weight monitoring), tailored diet plans with dietitians (soft/pureed, high-protein, low-salt/sugar), targeted dietary supplementation (Ca/Vit D, iron, protein, Vit C), proper chronic disease management.\n- Tertiary prevention (1 M): Nutrient-dense foods & oral nutritional supplements / KKM food basket to replenish stores, physical exercise & rehabilitation with adequate protein to restore mobility/ADL, palatable culturally acceptable meals & social eating to improve health-related quality of life.\n- (c) Practical MDGOP 2023 Tips (1 M — 0.5 M each):\n- For poor dentition (0.5 M): Modify food texture (soft, finely chopped, boiled/blanched vegetables, porridge/soups) and repair/replace ill-fitting dental prostheses (dentures/bridges).\n- For social isolation (0.5 M): Encourage eating together with family/friends at community centers, mosques/places of worship, or kenduri/potlucks; involve neighbors/community food-sharing initiatives.",
    "rubric": [
      {
        "id": "git_ph_l1_3_seq_5_r1",
        "label": "Complete answer covering key points of (LEC 3 — Prevention Levels & Healthy Diet Counseling for Older Adults)",
        "marks": 6,
        "keywords": [
          "(lec 3 — prevention "
        ]
      }
    ]
  }
];

export default GIT_SEEDS;
