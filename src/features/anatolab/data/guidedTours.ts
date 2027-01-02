import type { BodySystemId } from './systemsRegistry';
import type { HemisphereFilter, NeuroSubLayerId } from './brainManifest';

export interface GuidedTourStop {
  id: string;
  title: string;
  subtitle: string;
  /** Optional query to match a real Z-Anatomy mesh in brainManifest (e.g. "Anterior communicating artery") */
  brainQuery?: string;
  /** Fallback or primary MBBS catalog structure ID */
  catalogId?: string;
  /** Clinical narrative shown during the stop */
  narration: string;
  /** High-yield MBBS pearl callout for this stop */
  pearl: string;
  /** Optional camera override when catalogId doesn't supply one */
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
}

export interface GuidedTour {
  id: string;
  title: string;
  badge: string;
  category: string;
  description: string;
  accentColor: string;
  /** Systems & opacities configured automatically when launching this tour */
  systemsConfig: Partial<Record<BodySystemId, { visible: boolean; opacity: number }>>;
  /** Optional neuroanatomy sub-layer configuration for brain tours */
  neuroConfig?: {
    cortexOpacity: number;
    hemisphere: HemisphereFilter;
    subLayers: Partial<Record<NeuroSubLayerId, boolean>>;
  };
  stops: GuidedTourStop[];
}

/**
 * Balanced Guided 3D Tours across all 4 core MBBS body regions:
 * 1. Head & Neck / CNS
 * 2. Thorax / CVS & Respi
 * 3. Abdomen / GIT & URS
 * 4. Upper & Lower Limb MSK
 */
export const GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'head-neck-cns',
    title: 'Circle of Willis & Cranial Nerve Exits',
    badge: 'Head & Neck / CNS',
    category: 'Head & Neck / CNS',
    description:
      'Peel away the cortex to trace the anterior & posterior cerebral circulation and localize classic brainstem cranial nerve syndromes.',
    accentColor: '#F59E0B',
    systemsConfig: {
      nervous: { visible: true, opacity: 1 },
    },
    neuroConfig: {
      cortexOpacity: 0.12,
      hemisphere: 'both',
      subLayers: {
        cortex: true,
        arteries: true,
        brainstem_cerebellum: true,
        cranial_nerves: true,
        tracts: false,
        deep_nuclei: false,
        ventricles: false,
        veins_sinuses: false,
        meninges_dura: false,
      },
    },
    stops: [
      {
        id: 'hn-acom',
        title: 'Anterior Communicating Artery (ACom)',
        subtitle: 'Most common site of saccular (berry) aneurysms',
        brainQuery: 'Anterior communicating artery',
        catalogId: 'frontal-lobe',
        narration:
          'Bridges the left and right anterior cerebral arteries directly superior to the optic chiasm. Aneurysmal expansion compresses decussating nasal retinal fibers before rupture causes thunderclap subarachnoid hemorrhage.',
        pearl:
          'ACom aneurysm → Bitemporal hemianopia (optic chiasm compression); PCom aneurysm → painful CN III palsy ("down and out" eye + fixed dilated pupil).',
      },
      {
        id: 'hn-mca',
        title: 'Middle Cerebral Artery (MCA)',
        subtitle: 'Lateral convexity, internal capsule & language hubs',
        brainQuery: 'Middle cerebral artery',
        catalogId: 'temporal-lobe',
        narration:
          'Largest terminal branch of the ICA; runs in the Sylvian fissure supplying lateral face/upper-limb motor-sensory cortex, Broca (superior division), Wernicke (inferior division), and lenticulostriate perforators.',
        pearl:
          'Dominant (left) MCA superior division → Broca aphasia; inferior division → Wernicke aphasia; non-dominant (right) parietal MCA → left hemispatial neglect.',
      },
      {
        id: 'hn-cn3',
        title: 'Midbrain & Oculomotor Nerve (CN III)',
        subtitle: 'Interpeduncular fossa exit',
        brainQuery: 'Oculomotor nerve',
        catalogId: 'midbrain',
        narration:
          'Emerges anteriorly between the cerebral peduncles of the midbrain, passing between PCA and SCA alongside the posterior communicating artery.',
        pearl:
          'Weber syndrome (ventral midbrain): Ipsilateral CN III palsy ("down & out", ptosis, mydriasis) + contralateral UMN hemiparesis.',
      },
      {
        id: 'hn-cn10',
        title: 'Medulla & Vagus Nerve (CN X)',
        subtitle: 'Postolivary sulcus & thoracoabdominal autonomic outflow',
        brainQuery: 'Vagus nerve',
        catalogId: 'medulla',
        narration:
          'Exits the lateral medulla behind the olive (with CN IX and XI) through the jugular foramen, descending through the carotid sheath into thorax and abdomen.',
        pearl:
          'Lateral Medullary (Wallenberg / PICA) syndrome hits nucleus ambiguus (CN IX/X) → dysphagia, hoarseness, absent gag + ipsilateral Horner + crossed pain/temp loss.',
      },
    ],
  },
  {
    id: 'heart-mediastinum',
    title: 'Heart, Great Vessels & Mediastinum',
    badge: 'Thorax / CVS & Respi',
    category: 'Thorax',
    description:
      'Step through the middle and superior mediastinum with translucent lungs to master coronary dominance, aortic arch relations, and diaphragmatic hiatuses.',
    accentColor: '#DC2626',
    systemsConfig: {
      cardiovascular: { visible: true, opacity: 1 },
      respiratory: { visible: true, opacity: 0.55 },
      skeletal: { visible: true, opacity: 0.25 },
    },
    stops: [
      {
        id: 'thm-heart',
        title: 'Heart & Anterior Sternocostal Surface',
        subtitle: 'Middle mediastinum — apex at L 5th ICS MCL',
        catalogId: 'heart',
        narration:
          'The right ventricle forms most of the anterior sternocostal surface, while the left atrium forms the posterior base directly anterior to the esophagus.',
        pearl:
          'LAD ("widow-maker") supplies anterior LV wall & anterior 2/3 interventricular septum; auscultate Mitral at L 5th ICS midclavicular line.',
      },
      {
        id: 'thm-aorta',
        title: 'Aortic Arch & Superior Mediastinum',
        subtitle: 'T4/T5 sternal angle plane (Angle of Louis)',
        catalogId: 'aorta',
        narration:
          'Gives off 3 branches right-to-left: Brachiocephalic trunk, Left common carotid, and Left subclavian artery. The left recurrent laryngeal nerve hooks directly beneath the arch.',
        pearl:
          'Aortic arch aneurysm compresses the left recurrent laryngeal nerve → hoarseness (Ortner syndrome).',
      },
      {
        id: 'thm-trachea',
        title: 'Trachea, Carina & Primary Bronchi',
        subtitle: 'Bifurcation at T4/T5 sternal angle',
        catalogId: 'trachea-bronchi',
        narration:
          'Reinforced by 16–20 C-shaped hyaline cartilage rings; divides at the carina into the shorter, wider, more vertical right main bronchus and longer left main bronchus.',
        pearl:
          'Aspirated foreign bodies lodge preferentially in the RIGHT main bronchus (and right lower lobe superior segment when supine).',
      },
      {
        id: 'thm-diaphragm',
        title: 'Thoracic Diaphragm & Hiatus Levels',
        subtitle: 'Primary inspiratory dome (C3, C4, C5)',
        catalogId: 'diaphragm',
        narration:
          'Musculotendinous partition whose right dome sits slightly higher due to the liver; transmits major thoracoabdominal structures through 3 classic vertebral openings.',
        pearl:
          '"I Ate 10 Eggs At 12": IVC at T8 (central tendon), Esophagus + vagi at T10 (right crus), Aorta + thoracic duct + azygos at T12.',
      },
    ],
  },
  {
    id: 'abdomen-git-urs',
    title: 'Hepatobiliary, GI Tract & Renal System',
    badge: 'Abdomen / GIT & URS',
    category: 'Abdomen & Pelvis',
    description:
      'Explore intraperitoneal foregut/midgut/hindgut organs and retroperitoneal renal anatomy with classic portal hypertension and ureteric stone landmarks.',
    accentColor: '#B4653F',
    systemsConfig: {
      digestive: { visible: true, opacity: 1 },
      urinary: { visible: true, opacity: 1 },
      cardiovascular: { visible: true, opacity: 0.45 },
      skeletal: { visible: true, opacity: 0.2 },
    },
    stops: [
      {
        id: 'abd-liver',
        title: 'Liver, Gallbladder & Portal Triad',
        subtitle: 'Right upper quadrant & Calot triangle',
        catalogId: 'gallbladder-biliary',
        narration:
          'The liver receives dual inflow (~75% portal vein, ~25% hepatic artery proper), while the emerald gallbladder stores bile beneath the right lobe and drains via the cystic duct into the Common Bile Duct.',
        pearl:
          'Positive Murphy sign tests acute cholecystitis at the right 9th costal cartilage; Calot triangle houses the cystic artery.',
      },
      {
        id: 'abd-pancreas',
        title: 'Pancreas, Duodenal C-Loop & Stomach',
        subtitle: 'Foregut–midgut junction across transpyloric plane (L1)',
        catalogId: 'pancreas-duodenum',
        narration:
          'The retroperitoneal pancreatic head nests snugly inside the C-loop of the duodenum while its tail reaches the splenic hilum; the common bile duct pierces posteromedial D2 at the ampulla of Vater.',
        pearl:
          'Pancreatic head malignancy causes painless progressive obstructive jaundice + palpable gallbladder (Courvoisier law); posterior D1 ulcer erodes the Gastroduodenal Artery.',
      },
      {
        id: 'abd-intestines',
        title: 'Large Intestine, Appendix & Small Bowel',
        subtitle: 'SMA (midgut) & IMA (hindgut) territories',
        catalogId: 'large-intestine',
        narration:
          'Coiled jejunum and ileum are framed peripherally by the haustrated colon — starting at the caecum & vermiform appendix in the RIF and ending in the pelvic rectum.',
        pearl:
          'Ischemic colitis targets watershed zones: Griffith point (splenic flexure — SMA/IMA) and Sudeck point (rectosigmoid); acute appendicitis localizes to McBurney point.',
      },
      {
        id: 'abd-kidneys',
        title: 'Kidneys, Ureters & Urinary Bladder',
        subtitle: 'Retroperitoneal T11–L3 & 3 ureteric constrictions',
        catalogId: 'ureters',
        narration:
          'The right kidney lies 1–2 cm lower due to the liver; bilateral ureters descend anterior to psoas, cross the common iliac bifurcation at the pelvic brim, and enter the bladder trigone obliquely.',
        pearl:
          'Renal hilum anterior → posterior: Vein – Artery – Pelvis ("VAP"). Renal colic stones lodge at UPJ, pelvic brim, and UVJ.',
      },
    ],
  },
  {
    id: 'limb-msk',
    title: 'Upper & Lower Limb MSK Landmarks',
    badge: 'MSK / Limbs',
    category: 'Musculoskeletal',
    description:
      'Master humeral and lower-limb fracture nerve injuries, rotator cuff abduction, and neurovascular triangles across both limbs.',
    accentColor: '#4F86E8',
    systemsConfig: {
      skeletal: { visible: true, opacity: 1 },
      muscular: { visible: true, opacity: 0.45 },
      nervous: { visible: true, opacity: 0.8 },
    },
    stops: [
      {
        id: 'msk-upper-bones',
        title: 'Humerus, Clavicle & Forearm Skeleton',
        subtitle: 'Classic upper-limb fracture–nerve map',
        catalogId: 'upper-limb-bones',
        narration:
          'Three humeral fracture zones endanger three distinct nerves in direct bony contact: surgical neck (axillary), midshaft radial groove (radial), and medial epicondyle (ulnar).',
        pearl:
          'Midshaft humeral fracture injures the radial nerve in the spiral groove → wrist drop + 1st dorsal web space sensory loss (triceps usually spared).',
      },
      {
        id: 'msk-deltoid',
        title: 'Deltoid, Rotator Cuff & Arm Compartments',
        subtitle: 'Quadrangular space & shoulder abduction',
        catalogId: 'deltoid-arm-muscles',
        narration:
          'Supraspinatus initiates abduction (0°–15°) before deltoid (axillary nerve C5–C6) takes over from 15°–90°; biceps brachii is the chief supinator of the flexed forearm.',
        pearl:
          'Anterior shoulder dislocation injures the axillary nerve → flattened deltoid contour + "regimental badge" lateral shoulder anesthesia.',
      },
      {
        id: 'msk-lower-bones',
        title: 'Femur, Hip & Lower Limb Skeleton',
        subtitle: 'AVN risk & fibular neck common peroneal nerve',
        catalogId: 'lower-limb-bones',
        narration:
          'Intracapsular femoral neck fractures threaten retinacular vessels from the medial femoral circumflex artery; distally, the common fibular nerve wraps superficially around the fibular neck.',
        pearl:
          'Fibular neck fracture → common fibular nerve palsy: foot drop, steppage gait, loss of ankle dorsiflexion and eversion.',
      },
      {
        id: 'msk-quads',
        title: 'Quadriceps Femoris & Femoral Triangle',
        subtitle: 'Anterior thigh extensors (femoral nerve L2–L4)',
        catalogId: 'quadriceps-femoris',
        narration:
          'Primary extensor of the knee joint inserting via the patellar tendon onto the tibial tuberosity. Superomedially lies the femoral triangle (NAVEL lateral → medial).',
        pearl:
          'Patellar tendon reflex tests L3–L4 (predominantly L4) via the femoral nerve; Achilles ankle jerk tests S1–S2 via the tibial nerve.',
      },
    ],
  },
];
