import type { BodySystemId } from './systemsRegistry';

export type AnatomicalRegion =
  | 'Head & Neck'
  | 'Thorax'
  | 'Abdomen'
  | 'Pelvis'
  | 'Upper Limb'
  | 'Lower Limb'
  | 'Back & Spine';

export interface ClinicalLesion {
  title: string;
  presentation: string;
}

export interface AnatomyStructure {
  id: string;
  name: string;
  latinName: string;
  system: BodySystemId;
  region: AnatomicalRegion;
  summary: string;
  function: string;
  bloodSupply: string;
  innervation: string;
  keyRelations: string[];
  clinicalLesions: ClinicalLesion[];
  examPearl: string;
  relatedIds: string[];
  /** 'primary' pins appear in full-body view; 'detail' pins emerge when zoomed in, in X-Ray/fade, or selected */
  pinTier: 'primary' | 'detail';
  /** Deep internal structures (e.g., Hippocampus, Lateral Ventricles) benefit from cortical translucency on focus */
  isDeepStructure?: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  pinPosition: [number, number, number];
}

export const ANATOMY_CATALOG: AnatomyStructure[] = [
  // ======================== NERVOUS / CNS (13 STRUCTURES) ========================
  {
    id: 'frontal-lobe',
    name: 'Frontal Lobe',
    latinName: 'Lobus frontalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Largest cerebral lobe occupying the anterior cranial fossa rostral to the central sulcus (of Rolando) and superior to the lateral (Sylvian) fissure.',
    function:
      'Voluntary contralateral motor execution (precentral gyrus, Brodmann 4), expressive speech production (Broca area 44/45 in dominant hemisphere), conjugate gaze (frontal eye field 8), and executive judgment/personality (prefrontal cortex).',
    bloodSupply:
      'Anterior cerebral artery (medial surface & paracentral lobule — lower limb) and Middle cerebral artery superior division (lateral convexity — face, upper limb & Broca area).',
    innervation:
      'Intrinsic CNS; overlying anterior cranial fossa dura mater innervated by anterior ethmoidal & meningeal branches of CN V1/V2.',
    keyRelations: [
      'Posterior: Separated from parietal lobe by the central sulcus (precentral vs postcentral gyrus)',
      'Inferior: Rests on orbital plate of frontal bone in anterior cranial fossa; separated from temporal lobe by Sylvian fissure',
      'Medial: Falx cerebri & pericallosal artery arching over the genu of corpus callosum',
    ],
    clinicalLesions: [
      {
        title: 'Broca (Expressive / Non-Fluent) Aphasia — Dominant Left MCA Superior Division',
        presentation:
          'Effortful, telegraphic speech with intact comprehension and impaired repetition, typically accompanied by contralateral right face and arm hemiparesis.',
      },
      {
        title: 'ACA Stroke (Medial Frontal / Paracentral Lobule)',
        presentation:
          'Contralateral lower-limb motor & sensory deficit, urinary incontinence, abulia, and frontal release reflexes (grasp, snout).',
      },
      {
        title: 'Prefrontal Cortex Syndrome (e.g., Foster Kennedy / Trauma)',
        presentation:
          'Disinhibition, apathy, impaired executive planning; frontal eye field lesion causes eyes to deviate TOWARD the side of the lesion.',
      },
    ],
    examPearl:
      'Frontal eye field (Brodmann 8) destructive lesion → eyes look TOWARD the lesion ("wrong-way eyes" away from hemiparesis), whereas irritative seizure drives eyes AWAY from the focus.',
    relatedIds: ['parietal-lobe', 'temporal-lobe', 'corpus-callosum', 'cranium'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.82, 0.34],
    cameraTarget: [0.0, 0.785, 0.05],
    pinPosition: [0.055, 0.805, 0.075],
  },
  {
    id: 'parietal-lobe',
    name: 'Parietal Lobe',
    latinName: 'Lobus parietalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Superior-posterior cerebral cortex situated caudal to the central sulcus and rostral to the parieto-occipital sulcus.',
    function:
      'Primary somatosensory discrimination (postcentral gyrus, Brodmann 3,1,2), stereognosis, visuospatial attention (non-dominant), calculation, and language integration (angular & supramarginal gyri).',
    bloodSupply:
      'Middle cerebral artery (lateral convexity, face/upper limb & inferior parietal lobule) and Anterior cerebral artery (medial paracentral lobule — lower limb).',
    innervation:
      'Intrinsic CNS; receives somatosensory thalamocortical projections from VPL (body) and VPM (face) via posterior limb of internal capsule.',
    keyRelations: [
      'Anterior: Central sulcus separating postcentral gyrus from precentral motor strip',
      'Posterior: Parieto-occipital sulcus dividing it from occipital cortex',
      'Deep: Superior optic radiation fibers (Baum loop) coursing toward superior calcarine bank',
    ],
    clinicalLesions: [
      {
        title: 'Non-Dominant (Right) Parietal Lesion — Hemispatial Neglect',
        presentation:
          'Left-sided contralateral agnosia/neglect (ignores left visual/body space, extinction on double simultaneous stimulation) and anosognosia.',
      },
      {
        title: 'Dominant (Left) Angular Gyrus — Gerstmann Syndrome',
        presentation:
          'Classic tetrad: Agraphia, Acalculia, Finger agnosia, and Left-Right disorientation.',
      },
      {
        title: 'Parietal Optic Radiation Lesion (Baum Loop)',
        presentation:
          'Contralateral homonymous INFERIOR quadrantanopia ("pie on the floor").',
      },
    ],
    examPearl:
      'Remember visual field loops: Parietal = Baum loop → inferior quadrantanopia ("pie on the floor"); Temporal = Meyer loop → superior quadrantanopia ("pie in the sky").',
    relatedIds: ['frontal-lobe', 'occipital-lobe', 'temporal-lobe', 'corpus-callosum'],
    pinTier: 'detail',
    cameraPosition: [0.28, 0.88, -0.22],
    cameraTarget: [0.0, 0.825, -0.02],
    pinPosition: [-0.062, 0.845, -0.025],
  },
  {
    id: 'temporal-lobe',
    name: 'Temporal Lobe',
    latinName: 'Lobus temporalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Inferolateral cerebral lobe nestled in the middle cranial fossa below the Sylvian fissure, housing auditory, language comprehension, and medial memory circuits.',
    function:
      'Primary auditory reception (Heschl transverse gyri 41/42), language comprehension (Wernicke area 22 in dominant superior temporal gyrus), visual object recognition, and declarative memory consolidation (medial structures).',
    bloodSupply:
      'Middle cerebral artery inferior division (lateral/superior surface & Wernicke area) and Posterior cerebral artery (inferior & medial temporal cortex).',
    innervation:
      'Intrinsic CNS; middle cranial fossa dura supplied by meningeal branches of CN V2 and V3 (foramen spinosum accompanies middle meningeal artery).',
    keyRelations: [
      'Superior: Lateral (Sylvian) fissure separating it from frontal & parietal opercula',
      'Medial: Uncus lies directly lateral to midbrain & CN III at the tentorial incisura',
      'Inferior: Petrous temporal bone & middle cranial fossa floor (otogenic abscess risk)',
    ],
    clinicalLesions: [
      {
        title: 'Wernicke (Receptive / Fluent) Aphasia — Dominant Left MCA Inferior Division',
        presentation:
          'Fluent, rapid "word salad" with paraphasias, severely impaired comprehension & repetition, and poor patient insight.',
      },
      {
        title: 'Uncal (Transtentorial) Herniation',
        presentation:
          'Medial temporal uncus compresses ipsilateral CN III ("blown" fixed dilated pupil, down-and-out eye), PCA, and cerebral peduncle (contralateral hemiparesis).',
      },
      {
        title: 'Bilateral Anterior Medial Temporal Lesion (Klüver-Bucy Syndrome)',
        presentation:
          'HSV-1 encephalitis targeting bilateral amygdala/temporal poles → hyperorality, hypersexuality, placidity, and visual agnosia.',
      },
    ],
    examPearl:
      'Wernicke area sits in the posterior superior temporal gyrus (Brodmann 22) and connects to Broca area via the arcuate fasciculus (lesion → conduction aphasia with impaired repetition).',
    relatedIds: ['hippocampus', 'frontal-lobe', 'parietal-lobe', 'midbrain'],
    pinTier: 'primary',
    cameraPosition: [0.36, 0.74, 0.14],
    cameraTarget: [0.05, 0.735, 0.01],
    pinPosition: [0.088, 0.74, 0.015],
  },
  {
    id: 'occipital-lobe',
    name: 'Occipital Lobe',
    latinName: 'Lobus occipitalis',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Posterior pole of the cerebral hemisphere resting atop the tentorium cerebelli, organized around the medial calcarine sulcus.',
    function:
      'Primary visual cortex (striate cortex, Brodmann 17) mapping contralateral visual hemifields retinotopically (macula vastly over-represented at occipital pole) plus visual association processing (areas 18/19).',
    bloodSupply:
      'Posterior cerebral artery (calcarine branch); occipital macular pole receives dual anastomotic collateral supply from MCA terminal branches.',
    innervation:
      'Intrinsic CNS; receives geniculocalcarine optic radiations from lateral geniculate nucleus (LGN) of thalamus.',
    keyRelations: [
      'Inferior: Tentorium cerebelli separating occipital lobe from the cerebellar hemispheres',
      'Anterior: Parieto-occipital sulcus medially and pre-occipital notch laterally',
      'Medial: Calcarine sulcus dividing superior cuneus (inferior visual field) from inferior lingual gyrus (superior visual field)',
    ],
    clinicalLesions: [
      {
        title: 'Unilateral PCA Infarct — Contralateral Homonymous Hemianopia with Macular Sparing',
        presentation:
          'Complete loss of contralateral visual hemifield in both eyes while central macular vision is preserved via MCA collateral perfusion.',
      },
      {
        title: 'Bilateral Occipital Infarction — Anton Syndrome',
        presentation:
          'Cortical blindness with intact pupillary light reflexes (midbrain pretectal pathway spared) plus confabulatory denial of blindness.',
      },
    ],
    examPearl:
      'Left PCA occlusion involving BOTH the left visual cortex AND splenium of corpus callosum produces Alexia Without Agraphia — patients can write sentences normally but cannot read what they just wrote.',
    relatedIds: ['corpus-callosum', 'parietal-lobe', 'cerebellum', 'lateral-ventricles'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.77, -0.34],
    cameraTarget: [0.0, 0.755, -0.07],
    pinPosition: [0.0, 0.765, -0.105],
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    latinName: 'Cerebellum',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Foliated hindbrain structure occupying the posterior cranial fossa, composed of midline vermis, paired hemispheres, flocculonodular lobe, and deep cerebellar nuclei.',
    function:
      'Error-correcting motor comparator coordinating ipsilateral limb precision, posture, truncal gait balance, vestibulo-ocular stability, and procedural motor learning.',
    bloodSupply:
      'Superior cerebellar artery (SCA — superior surface & dentate nucleus), Anterior inferior cerebellar artery (AICA — middle peduncle), Posterior inferior cerebellar artery (PICA — inferior surface & tonsils).',
    innervation:
      'Linked to brainstem via Superior (midbrain — main efferent output), Middle (pons — largest, pontocerebellar input), and Inferior (medulla — dorsal spinocerebellar & olivocerebellar) peduncles.',
    keyRelations: [
      'Superior: Tentorium cerebelli separating it from occipital lobes',
      'Anterior: Fourth ventricle roof, pons, and dorsal medulla oblongata',
      'Inferior: Cerebellar tonsils lie immediately superior to the foramen magnum',
    ],
    clinicalLesions: [
      {
        title: 'Lateral Cerebellar Hemisphere Lesion (Stroke / Astrocytoma)',
        presentation:
          'IPSILATERAL limb ataxia — DANISH (Dysdiadochokinesia, Ataxia, Nystagmus, Intention tremor, Slurred scanning speech, Hypotonia).',
      },
      {
        title: 'Midline Vermis Lesion (e.g., Pediatric Medulloblastoma / Alcoholic Degeneration)',
        presentation:
          'Wide-based truncal & gait ataxia with minimal limb dysmetria; mass effect obstructs the 4th ventricle causing acute hydrocephalus.',
      },
      {
        title: 'Cerebellar Tonsillar Herniation ("Coning")',
        presentation:
          'Downward herniation through foramen magnum compressing medullary cardiorespiratory centers → Cushing triad & sudden respiratory arrest.',
      },
    ],
    examPearl:
      'Cerebellar signs are IPSILATERAL due to double decussation (cerebellothalamic fibers cross in the superior cerebellar peduncle, then corticospinal fibers cross back at the medullary pyramids).',
    relatedIds: ['pons', 'medulla', 'occipital-lobe', 'lateral-ventricles'],
    pinTier: 'primary',
    cameraPosition: [0.28, 0.68, -0.34],
    cameraTarget: [0, 0.68, -0.048],
    pinPosition: [-0.058, 0.678, -0.088],
  },
  {
    id: 'midbrain',
    name: 'Midbrain (Mesencephalon)',
    latinName: 'Mesencephalon',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Rostral-most brainstem segment bridging diencephalon and pons; organized into ventral crus cerebri, substantia nigra, tegmentum (red nucleus), cerebral aqueduct, and dorsal tectum (superior & inferior colliculi).',
    function:
      'Visual (superior colliculus) & auditory (inferior colliculus) orienting reflexes, vertical gaze control, dopaminergic nigrostriatal motor modulation, and CN III & CN IV motor outflow.',
    bloodSupply:
      'Paramedian & circumferential perforators of Posterior Cerebral Artery (PCA), Superior Cerebellar Artery (SCA), and basilar tip.',
    innervation:
      'Houses nuclei of CN III (Oculomotor — Edinger-Westphal parasympathetic) and CN IV (Trochlear — ONLY cranial nerve exiting dorsally and decussating completely).',
    keyRelations: [
      'Lateral: Temporal uncus across the tentorial notch (vulnerable in transtentorial herniation)',
      'Central: Cerebral aqueduct of Sylvius connecting 3rd and 4th ventricles',
      'Posterior: Pineal gland resting directly above the superior colliculi (tectal plate)',
    ],
    clinicalLesions: [
      {
        title: 'Weber Syndrome (Ventral Midbrain / PCA Paramedian Branch)',
        presentation:
          'Ipsilateral CN III palsy ("down and out" eye, ptosis, mydriasis) + contralateral UMN hemiparesis (corticospinal tract in crus cerebri).',
      },
      {
        title: 'Parinaud (Dorsal Midbrain) Syndrome — Pinealoma / Hydrocephalus',
        presentation:
          'Vertical upward gaze palsy, light-near pupillary dissociation, and convergence-retraction nystagmus.',
      },
      {
        title: 'Substantia Nigra Pars Compacta Degeneration',
        presentation:
          'Parkinson disease: resting "pill-rolling" tremor, cogwheel rigidity, bradykinesia, and postural instability.',
      },
    ],
    examPearl:
      'CN IV (trochlear) is the ONLY cranial nerve that exits the DORSAL brainstem and innervates the CONTRALATERAL superior oblique muscle (head tilts away from affected eye).',
    relatedIds: ['pons', 'temporal-lobe', 'lateral-ventricles', 'cerebellum'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.72, 0.28],
    cameraTarget: [0, 0.71, -0.012],
    pinPosition: [0.036, 0.712, 0.008],
  },
  {
    id: 'pons',
    name: 'Pons',
    latinName: 'Pons',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Prominent ventral brainstem bridge housing pontine nuclei relaying cortex-to-cerebellum fibers via massive middle cerebellar peduncles, plus CN V–VIII nuclei.',
    function:
      'Horizontal conjugate gaze center (PPRF), pontine pneumotaxic/apneustic respiratory modulation, facial expression & sensation, auditory/vestibular relay, and REM sleep generation.',
    bloodSupply:
      'Paramedian, short circumferential, and long circumferential (AICA & SCA) branches of the basilar artery resting in the anterior basilar sulcus.',
    innervation:
      'Origin of CN V (Trigeminal — mid-lateral pons) and pontomedullary junction nerves CN VI (Abducens), CN VII (Facial), and CN VIII (Vestibulocochlear).',
    keyRelations: [
      'Anterior: Clivus of occipital bone and basilar artery in midline basilar groove',
      'Posterior: Superior half of the floor of the 4th ventricle (facial colliculus)',
      'Lateral: Cerebellopontine angle (CPA) containing CN VII, CN VIII, and AICA',
    ],
    clinicalLesions: [
      {
        title: 'Locked-In Syndrome (Ventral Basilar Artery Infarct / Osmotic Demyelination)',
        presentation:
          'Quadriplegia and loss of horizontal eye movement/speech with preserved consciousness, vertical gaze, and blinking (midbrain & reticular formation spared).',
      },
      {
        title: 'Lateral Pontine (Marie-Foix) Syndrome — AICA Occlusion',
        presentation:
          'Ipsilateral facial paralysis (CN VII — differentiates from Wallenberg!), ipsilateral sensorineural deafness/vertigo (CN VIII), Horner, ipsilateral facial & contralateral body pain/temp loss.',
      },
      {
        title: 'Millard-Gubler Syndrome (Ventral Paramedian Pons)',
        presentation:
          'Ipsilateral CN VI palsy + ipsilateral LMN CN VII palsy + contralateral hemiparesis.',
      },
    ],
    examPearl:
      'Differentiating AICA (lateral pons) from PICA (lateral medulla): "Facial droop means AICA\'s in the loop" (CN VII & VIII = AICA; dysphagia/hoarseness from nucleus ambiguus = PICA).',
    relatedIds: ['midbrain', 'medulla', 'cerebellum'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.68, 0.28],
    cameraTarget: [0, 0.682, -0.01],
    pinPosition: [0.042, 0.682, 0.018],
  },
  {
    id: 'medulla',
    name: 'Medulla Oblongata',
    latinName: 'Medulla oblongata',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Caudal-most brainstem segment continuous with the spinal cord at the foramen magnum; features anterior pyramids (corticospinal decussation), olives, and vital autonomic nuclei.',
    function:
      'Autonomic control of breathing rhythm, heart rate & blood pressure (nucleus tractus solitarius & RVLM), gag/swallowing/cough reflexes, and pyramidal motor decussation.',
    bloodSupply:
      'Anterior spinal artery (medial medulla: pyramids, medial lemniscus, CN XII) and Posterior inferior cerebellar artery / vertebral artery (lateral medulla).',
    innervation:
      'Houses nuclei of CN IX (Glossopharyngeal), CN X (Vagus — nucleus ambiguus, dorsal motor nucleus), CN XI (spinal accessory cranial root), and CN XII (Hypoglossal).',
    keyRelations: [
      'Anterior: Lower clivus, vertebral arteries uniting at pontomedullary junction to form basilar artery',
      'Posterior: Inferior floor of 4th ventricle (area postrema — vomiting center) & cerebellar tonsils',
      'Inferior: Continuous with C1 spinal cord directly below foramen magnum',
    ],
    clinicalLesions: [
      {
        title: 'Lateral Medullary (Wallenberg) Syndrome — PICA / Vertebral Occlusion',
        presentation:
          'Dysphagia, hoarseness & absent gag (nucleus ambiguus CN IX/X), ipsilateral Horner syndrome, ipsilateral facial & contralateral body pain/temp loss, vertigo/nystagmus, ipsilateral ataxia.',
      },
      {
        title: 'Medial Medullary (Dejerine) Syndrome — Anterior Spinal Artery',
        presentation:
          'Contralateral spastic hemiparesis (pyramid), contralateral vibration/proprioception loss (medial lemniscus), and IPSILATERAL tongue deviation on protrusion (CN XII).',
      },
    ],
    examPearl:
      'Rule of 4s in the Medulla: Medial = 4 M\'s (Motor tract, Medial lemniscus, MLF, CN XII Motor) via ASA; Lateral = 4 S\'s (Spinocerebellar, Spinothalamic, Sensory V, Sympathetics) + Nucleus Ambiguus via PICA.',
    relatedIds: ['pons', 'spinal-cord', 'cerebellum'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.635, 0.28],
    cameraTarget: [0, 0.642, -0.02],
    pinPosition: [0.036, 0.642, 0.005],
  },
  {
    id: 'corpus-callosum',
    name: 'Corpus Callosum',
    latinName: 'Corpus callosum',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Massive C-shaped interhemispheric commissure (~200 million myelinated axons) arching across the midline roof of the lateral ventricles: Rostrum, Genu, Body, and Splenium.',
    function:
      'Integrates sensorimotor, visual, and language processing across left and right cerebral hemispheres.',
    bloodSupply:
      'Pericallosal artery (branch of Anterior Cerebral Artery) supplies rostrum, genu, and body (anterior 4/5); Posterior Cerebral Artery supplies the splenium (posterior 1/5).',
    innervation: 'Intrinsic CNS commissural white matter tract.',
    keyRelations: [
      'Superior: Cingulate gyrus, cingulate sulcus, and pericallosal arteries',
      'Inferior: Septum pellucidum, fornix, and roof of bilateral lateral ventricles',
      'Anterior/Posterior: Forceps minor (frontal poles) and Forceps major (occipital poles)',
    ],
    clinicalLesions: [
      {
        title: 'Splenium + Left Occipital Infarct (Left PCA) — Alexia Without Agraphia',
        presentation:
          'Right visual cortex receives text but cannot relay it across the damaged splenium to the left language hemisphere — patient writes fluently but cannot read.',
      },
      {
        title: 'Split-Brain / Anterior Callosal Disconnection (ACA)',
        presentation:
          'Left-hand apraxia, tactile anomia of left hand, and "alien hand" syndrome.',
      },
      {
        title: 'Butterfly Glioma (Glioblastoma Multiforme)',
        presentation:
          'Classic high-grade astrocytoma crossing midline through the corpus callosum on MRI.',
      },
    ],
    examPearl:
      'Parts anterior → posterior: Rostrum, Genu, Body, Splenium. The anterior 4/5 is perfused by ACA (pericallosal), while ONLY the splenium is supplied by PCA.',
    relatedIds: ['frontal-lobe', 'occipital-lobe', 'lateral-ventricles', 'hippocampus'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [0.24, 0.785, 0.26],
    cameraTarget: [0, 0.768, 0.0],
    pinPosition: [0, 0.785, 0.015],
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus & Limbic Core',
    latinName: 'Hippocampus et Fornix',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Seahorse-shaped archicortex tucked inside the medial temporal lobe floor of the inferior horn of the lateral ventricle, projecting via the C-shaped fornix to the mammillary bodies.',
    function:
      'Consolidates short-term working experiences into long-term episodic/declarative memory and builds spatial cognitive maps via the Papez circuit.',
    bloodSupply:
      'Posterior cerebral artery (hippocampal branches) and Anterior choroidal artery (from ICA); CA1 pyramidal neurons ("Sommer sector") are exquisitely vulnerable to global hypoxia/ischemia.',
    innervation:
      'Intrinsic CNS limbic circuit (Hippocampus → Fornix → Mammillary bodies → Anterior Thalamus → Cingulate gyrus → Entorhinal cortex).',
    keyRelations: [
      'Lateral/Superior: Floor of the temporal (inferior) horn of the lateral ventricle',
      'Anterior: Amygdala (fear/emotional salience) directly rostral in the temporal pole',
      'Superior-Medial: Arches over the thalamus via fimbria & crura/body of the fornix',
    ],
    clinicalLesions: [
      {
        title: 'Bilateral Hippocampal Damage (Alzheimer Disease / HSV-1 Encephalitis / Hypoxia)',
        presentation:
          'Profound anterograde amnesia (inability to form new declarative memories) with preserved procedural/motor memory and intact remote childhood recall.',
      },
      {
        title: 'Wernicke-Korsakoff Syndrome (Thiamine / B1 Deficiency)',
        presentation:
          'Hemorrhagic necrosis of mammillary bodies & dorsomedial thalamus disrupting the Papez circuit → confusion, ophthalmoplegia, ataxia, and confabulation.',
      },
    ],
    examPearl:
      'CA1 pyramidal neurons of the hippocampus ("Sommer sector") are the most sensitive cortical neurons to global hypoxic-ischemic injury (e.g. post-cardiac arrest).',
    relatedIds: ['temporal-lobe', 'lateral-ventricles', 'corpus-callosum'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [0.26, 0.745, 0.25],
    cameraTarget: [0.022, 0.735, -0.005],
    pinPosition: [0.032, 0.732, -0.01],
  },
  {
    id: 'lateral-ventricles',
    name: 'Lateral Ventricles & CSF System',
    latinName: 'Ventriculi laterales cerebri',
    system: 'nervous',
    region: 'Head & Neck',
    summary:
      'Paired C-shaped ependyma-lined cavities (frontal, occipital, and temporal horns + central body) housing CSF-producing choroid plexus and draining via the interventricular foramina of Monro into the 3rd ventricle.',
    function:
      'Synthesizes (~500 mL/day) and circulates cerebrospinal fluid (total volume ~150 mL) for buoyant mechanical cushioning, intracranial pressure buffering, and glymphatic waste clearance.',
    bloodSupply:
      'Choroid plexus supplied by Anterior choroidal artery (ICA) and Posterior choroidal arteries (PCA).',
    innervation: 'Intrinsic CNS ependymal cavities; choroid plexus regulated by sympathetic & peptidergic fibers.',
    keyRelations: [
      'Roof: Undersurface of the corpus callosum; Medial wall: Septum pellucidum',
      'Lateral wall (frontal horn): Head of caudate nucleus (atrophies in Huntington disease → "boxcar" ventricles)',
      'Outflow path: Lateral ventricles → Foramina of Monro → 3rd ventricle → Aqueduct of Sylvius → 4th ventricle → Foramina of Luschka (lateral) & Magendie (median) → Subarachnoid space → Arachnoid granulations',
    ],
    clinicalLesions: [
      {
        title: 'Non-Communicating (Obstructive) Hydrocephalus',
        presentation:
          'Blockage at aqueduct of Sylvius or foramen of Monro (colloid cyst) → acute ventricular dilation upstream, papilledema, headache, downward "sunsetting" eyes.',
      },
      {
        title: 'Normal Pressure Hydrocephalus (Communicating)',
        presentation:
          'Elderly classic triad ("Wet, Wobbly, Wacky"): Urinary incontinence, magnetic broad-based gait ataxia, and reversible dementia with ventriculomegaly.',
      },
    ],
    examPearl:
      'CSF drainage mnemonics: Luschka = Lateral (2), Magendie = Midline (1). A colloid cyst at the Foramen of Monro causes positional headache and sudden obstructive hydrocephalus.',
    relatedIds: ['corpus-callosum', 'hippocampus', 'midbrain', 'cerebellum'],
    pinTier: 'detail',
    isDeepStructure: true,
    cameraPosition: [-0.26, 0.785, 0.25],
    cameraTarget: [-0.018, 0.758, 0.0],
    pinPosition: [-0.032, 0.765, 0.008],
  },
  {
    id: 'spinal-cord',
    name: 'Spinal Cord & Cauda Equina',
    latinName: 'Medulla spinalis et Cauda equina',
    system: 'nervous',
    region: 'Back & Spine',
    summary:
      'Cylindrical CNS extension from foramen magnum to conus medullaris (L1–L2 in adults), continuing distally as the lumbosacral nerve roots of the cauda equina inside the lumbar cistern.',
    function:
      'Bidirectional conduction via dorsal columns (vibration/proprioception), spinothalamic (pain/temp), and lateral corticospinal (UMN motor) tracts plus segmental reflex arcs.',
    bloodSupply:
      'Single Anterior Spinal Artery (anterior 2/3) + paired Posterior Spinal Arteries (dorsal columns), reinforced by radicular feeders including the Artery of Adamkiewicz (T8–L2, left side).',
    innervation: '31 pairs of mixed spinal nerves (8C, 12T, 5L, 5S, 1Co).',
    keyRelations: [
      'Enveloped by pia, arachnoid (subarachnoid CSF sac terminates at S2), and dura mater',
      'Anterior: Vertebral bodies, intervertebral discs, posterior longitudinal ligament',
      'Posterior: Vertebral laminae and yellow ligamentum flavum',
    ],
    clinicalLesions: [
      {
        title: 'Brown-Séquard Syndrome (Spinal Hemisection)',
        presentation:
          'Ipsilateral UMN weakness + ipsilateral vibration/proprioception loss below lesion + contralateral pain/temperature loss starting 1–2 levels below.',
      },
      {
        title: 'Anterior Spinal Artery Syndrome',
        presentation:
          'Bilateral motor paralysis & bilateral pain/temperature loss below level with PRESERVED dorsal column vibration & proprioception.',
      },
      {
        title: 'Cauda Equina Syndrome (Surgical Emergency)',
        presentation:
          'Saddle anesthesia (S2–S5), acute urinary retention/overflow incontinence, bilateral sciatica, and diminished anal sphincter tone.',
      },
    ],
    examPearl:
      'Conus medullaris ends at L1–L2 in adults (L3 in neonates) while the dural sac ends at S2 — making L3–L4 / L4–L5 (supracristal plane) the safe lumbar puncture window.',
    relatedIds: ['medulla', 'vertebral-column', 'brachial-plexus', 'sciatic-nerve'],
    pinTier: 'primary',
    cameraPosition: [0.34, 0.38, -0.58],
    cameraTarget: [0, 0.36, -0.04],
    pinPosition: [0, 0.39, -0.072],
  },
  {
    id: 'brachial-plexus',
    name: 'Brachial Plexus & Upper Limb Nerves',
    latinName: 'Plexus brachialis',
    system: 'nervous',
    region: 'Upper Limb',
    summary:
      'Somatic nerve network formed by anterior rami of C5–T1 emerging between anterior and middle scalenes, traversing the cervicoaxillary canal into 5 terminal upper-limb nerves.',
    function:
      'Distributes motor, cutaneous sensory, and postganglionic sympathetic innervation across the pectoral girdle, arm, forearm, and hand (musculocutaneous, axillary, radial, median, ulnar).',
    bloodSupply: 'Vasa nervorum from thyrocervical trunk, subclavian, and axillary arterial branches.',
    innervation: 'Mixed somatic motor/sensory & sympathetic outflow from C5–T1 spinal segments.',
    keyRelations: [
      'Roots & trunks emerge through interscalene triangle directly posterior to subclavian artery',
      'Divisions pass behind the middle third of the clavicle; cords embrace the 2nd part of axillary artery',
      'Radial nerve spirals in the humeral radial groove; ulnar nerve passes behind medial epicondyle',
    ],
    clinicalLesions: [
      {
        title: 'Erb-Duchenne Palsy (Upper Trunk C5–C6 Traction)',
        presentation:
          '"Waiter\'s tip" posture: adducted, internally rotated shoulder, extended elbow, and pronated forearm (loss of axillary, suprascapular & musculocutaneous).',
      },
      {
        title: 'Klumpke Palsy (Lower Trunk C8–T1 Upward Traction)',
        presentation:
          'Total claw hand (intrinsic hand muscle atrophy & paralysis) ± ipsilateral Horner syndrome if T1 sympathetic fibers are avulsed.',
      },
    ],
    examPearl:
      'Brachial plexus organization: "Randy Travis Drinks Cold Beer" (Roots → Trunks → Divisions → Cords → Branches). Midshaft humeral fracture injures the radial nerve → wrist drop.',
    relatedIds: ['spinal-cord', 'upper-limb-bones', 'deltoid-arm-muscles', 'sciatic-nerve'],
    pinTier: 'primary',
    cameraPosition: [0.42, 0.48, 0.54],
    cameraTarget: [0.14, 0.47, -0.01],
    pinPosition: [0.17, 0.51, 0.012],
  },
  {
    id: 'sciatic-nerve',
    name: 'Sciatic Nerve & Lumbosacral Plexus',
    latinName: 'Nervus ischiadicus et Plexus lumbosacralis',
    system: 'nervous',
    region: 'Lower Limb',
    summary:
      'Largest peripheral nerve in the human body (L4–S3) exiting the pelvis via the greater sciatic foramen below piriformis, descending posteriorly along the femur before bifurcating into tibial and common fibular nerves.',
    function:
      'Innervates posterior thigh hamstrings (except short head of biceps via common fibular) and ALL muscles & cutaneous sensation below the knee (except medial saphenous strip via femoral nerve).',
    bloodSupply: 'Arteria comitans nervi ischiadici (branch of inferior gluteal artery) and profunda femoris perforators.',
    innervation: 'L4–S3 anterior divisions (tibial component) and posterior divisions (common fibular component); plus femoral nerve (L2–L4) anteriorly.',
    keyRelations: [
      'Exits greater sciatic foramen strictly INFERIOR to piriformis muscle, deep to gluteus maximus',
      'Descends midway between ischial tuberosity and greater trochanter along posterior femur',
      'Bifurcates at apex of popliteal fossa into tibial nerve and common fibular nerve (wraps fibular neck)',
    ],
    clinicalLesions: [
      {
        title: 'Common Fibular (Peroneal) Nerve Palsy at Fibular Neck',
        presentation:
          'Foot drop with high-stepping gait, inability to dorsiflex or evert foot ("PED" — Peroneal Everts & Dorsiflexes), and numbness over lateral leg & dorsum of foot.',
      },
      {
        title: 'Sciatica / Posterior Hip Dislocation / Piriformis Entrapment',
        presentation:
          'Shooting radicular pain from buttock down posterior thigh into foot (positive straight-leg raise test); improper inferomedial gluteal IM injection risks direct sciatic trauma.',
      },
    ],
    examPearl:
      'Safe gluteal IM injection is ALWAYS the superolateral quadrant to avoid the sciatic nerve. Remember: "TIP" (Tibial Inverts & Plantarflexes) vs "PED" (Peroneal Everts & Dorsiflexes).',
    relatedIds: ['spinal-cord', 'pelvic-girdle', 'lower-limb-bones', 'quadriceps-femoris'],
    pinTier: 'primary',
    cameraPosition: [0.38, -0.22, -0.78],
    cameraTarget: [0.08, -0.26, -0.03],
    pinPosition: [0.095, -0.22, -0.055],
  },

  // ======================== SKELETAL (6 STRUCTURES) ========================
  {
    id: 'cranium',
    name: 'Skull (Cranium & Mandible)',
    latinName: 'Cranium et Mandibula',
    system: 'skeletal',
    region: 'Head & Neck',
    summary:
      'Rigid osseous vault (neurocranium) enclosing the encephalon and viscerocranium forming orbits, nasal cavity, and temporomandibular apparatus.',
    function:
      'Protects brain and special sense organs, anchors masticatory/cervical musculature, and transmits cranial nerves & vessels via basal foramina.',
    bloodSupply: 'Middle meningeal artery (endocranial periosteum), superficial temporal & occipital arteries (scalp/outer table).',
    innervation: 'CN V (V1, V2, V3) and C2–C3 cervical nerves for overlying periosteum and scalp.',
    keyRelations: [
      'Deep to pterion: Anterior division of the middle meningeal artery',
      'Skull base partitioned into anterior, middle, and posterior cranial fossae',
      'Occipital condyles articulate with C1 (atlas) at atlanto-occipital joints ("yes" nod)',
    ],
    clinicalLesions: [
      {
        title: 'Pterion Fracture → Epidural Hematoma',
        presentation:
          'Rupture of middle meningeal artery causing classic lucid interval then rapid herniation; biconvex (lentiform) hyperdensity on CT that does NOT cross suture lines.',
      },
      {
        title: 'Basilar Skull Fracture',
        presentation:
          'Periorbital ecchymosis (raccoon eyes), mastoid bruising (Battle sign), hemotympanum, and CSF rhinorrhea/otorrhea.',
      },
    ],
    examPearl:
      'Pterion is the thinnest H-shaped junction of 4 bones: Frontal, Parietal, Temporal (squamous), and Sphenoid (greater wing). Foramen ovale transmits MALE (Mandibular V3, Accessory meningeal, Lesser petrosal, Emissary vein).',
    relatedIds: ['frontal-lobe', 'temporal-lobe', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [-0.36, 0.78, 0.48],
    cameraTarget: [0, 0.73, 0],
    pinPosition: [-0.105, 0.755, 0.045],
  },
  {
    id: 'vertebral-column',
    name: 'Spine (Vertebral Column)',
    latinName: 'Columna vertebralis',
    system: 'skeletal',
    region: 'Back & Spine',
    summary:
      '33 articulated vertebrae (7 cervical, 12 thoracic, 5 lumbar, 5 fused sacral, 4 coccygeal) cushioned by fibrocartilaginous intervertebral discs.',
    function:
      'Transmits axial weight to the pelvic girdle, shields the spinal cord, and allows multi-planar trunk motion.',
    bloodSupply: 'Segmental spinal branches of vertebral, posterior intercostal, lumbar, and lateral sacral arteries.',
    innervation: 'Sinuvertebral (recurrent meningeal) nerves and medial branches of posterior rami (facet joints).',
    keyRelations: [
      'Vertebral canal houses spinal cord, meninges, and epidural venous plexus (Batson plexus)',
      'Anteriorly related to pharynx, esophagus, descending aorta, and IVC',
      'Intervertebral foramina transmit exiting spinal nerve roots',
    ],
    clinicalLesions: [
      {
        title: 'Posterolateral Disc Herniation (L4–L5 or L5–S1)',
        presentation:
          'Herniates lateral to PLL and compresses the TRAVERSING lower root (L4–L5 disc → L5 root: foot drop & weak great toe dorsiflexion; L5–S1 → S1 root: absent ankle jerk).',
      },
    ],
    examPearl:
      'Supracristal plane (line joining highest points of iliac crests) crosses the L4 spinous process — the bedside landmark for lumbar puncture.',
    relatedIds: ['spinal-cord', 'thoracic-cage', 'pelvic-girdle', 'cranium'],
    pinTier: 'primary',
    cameraPosition: [-0.46, 0.28, -0.62],
    cameraTarget: [0, 0.25, -0.055],
    pinPosition: [0, 0.22, -0.098],
  },
  {
    id: 'thoracic-cage',
    name: 'Ribcage (Sternum & Ribs)',
    latinName: 'Cavea thoracis',
    system: 'skeletal',
    region: 'Thorax',
    summary:
      'Osteocartilaginous cage formed by the sternum (manubrium, body, xiphoid), 12 pairs of ribs, and T1–T12 thoracic vertebrae.',
    function:
      'Shields heart, great vessels, lungs, and upper abdominal organs while generating negative intrathoracic pressure via pump-handle & bucket-handle expansion.',
    bloodSupply: 'Internal thoracic (anterior intercostals) and descending thoracic aorta (posterior intercostals).',
    innervation: 'Intercostal nerves (anterior rami T1–T11) and subcostal nerve (T12).',
    keyRelations: [
      'Costal groove on inferior rib border houses VAN (Vein, Artery, Nerve) superior → inferior',
      'Sternal angle (Angle of Louis) marks 2nd costal cartilage, T4/T5 disc, tracheal carina, and aortic arch',
    ],
    clinicalLesions: [
      {
        title: 'Flail Chest',
        presentation:
          '≥2 adjacent ribs fractured in ≥2 sites → detached flail segment moves paradoxically INWARD during inspiration, impairing ventilation.',
      },
    ],
    examPearl:
      'Always insert thoracentesis needles and chest tubes directly ABOVE the superior border of a rib (5th ICS midaxillary "safe triangle") to spare the VAN neurovascular bundle in the costal groove.',
    relatedIds: ['right-lung-superior', 'left-lung-superior', 'heart', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [0.32, 0.45, 0.78],
    cameraTarget: [0, 0.42, 0.02],
    pinPosition: [0.0, 0.45, 0.135],
  },
  {
    id: 'pelvic-girdle',
    name: 'Pelvis (Pelvic Girdle & Sacrum)',
    latinName: 'Cingulum pelvicum',
    system: 'skeletal',
    region: 'Pelvis',
    summary:
      'Osseous basin uniting paired hip bones (ilium, ischium, pubis fused at the acetabulum) with the sacrum posteriorly and pubic symphysis anteriorly.',
    function:
      'Transfers axial trunk load to bilateral femora, protects pelvic viscera, and forms the obstetric birth canal.',
    bloodSupply: 'Branches of internal iliac (gluteal, obturator, iliolumbar) and external iliac arteries.',
    innervation: 'Lumbosacral plexus branches (L4–S4).',
    keyRelations: [
      'Pelvic brim (linea terminalis) separates false (greater) from true (lesser) pelvis',
      'Pudendal nerve courses around the ischial spine into Alcock (pudendal) canal',
    ],
    clinicalLesions: [
      {
        title: 'Open-Book Pelvic Ring Fracture',
        presentation:
          'Disruption of pelvic venous plexus and internal iliac branches → catastrophic retroperitoneal hemorrhage and urethral injury.',
      },
    ],
    examPearl:
      'The ischial spine is the transvaginal palpable landmark for pudendal nerve block (S2–S4) during labor.',
    relatedIds: ['urinary-bladder', 'ureters', 'lower-limb-bones', 'vertebral-column'],
    pinTier: 'primary',
    cameraPosition: [0.28, 0.02, 0.72],
    cameraTarget: [0, 0.0, 0.02],
    pinPosition: [-0.115, 0.02, 0.06],
  },
  {
    id: 'upper-limb-bones',
    name: 'Upper Limb Skeleton',
    latinName: 'Ossa membri superioris',
    system: 'skeletal',
    region: 'Upper Limb',
    summary:
      'Pectoral girdle (clavicle, scapula), humerus, lateral radius, medial ulna, and carpal/metacarpal/phalangeal hand skeleton.',
    function: 'Maximizes prehensile reach, forearm pronation/supination, and load transmission via the clavicle.',
    bloodSupply: 'Nutrient arteries from brachial, profunda brachii, radial, and ulnar arteries.',
    innervation: 'Brachial plexus periosteal branches (C5–T1).',
    keyRelations: [
      'Surgical neck of humerus: Axillary nerve & posterior circumflex humeral artery',
      'Radial (spiral) groove of midshaft humerus: Radial nerve & profunda brachii artery',
      'Medial epicondyle: Ulnar nerve ("funny bone")',
    ],
    clinicalLesions: [
      {
        title: 'Midshaft Humeral Fracture (Radial Nerve)',
        presentation:
          'Wrist drop (loss of wrist & MCP extension) and sensory deficit over the 1st dorsal web space; triceps typically spared (branches arise proximally).',
      },
    ],
    examPearl:
      'Humeral fracture nerve map proximal → distal: Surgical neck = Axillary; Midshaft = Radial; Supracondylar = Median (AIN) & Brachial artery; Medial epicondyle = Ulnar.',
    relatedIds: ['deltoid-arm-muscles', 'brachial-plexus', 'thoracic-cage'],
    pinTier: 'primary',
    cameraPosition: [0.56, 0.34, 0.68],
    cameraTarget: [0.22, 0.25, 0],
    pinPosition: [0.255, 0.33, 0.025],
  },
  {
    id: 'lower-limb-bones',
    name: 'Lower Limb Skeleton',
    latinName: 'Ossa membri inferioris',
    system: 'skeletal',
    region: 'Lower Limb',
    summary:
      'Femur, patella, medial weight-bearing tibia, slender lateral fibula, and tarsal/metatarsal/phalangeal foot arches.',
    function: 'Bipedal load-bearing locomotion, mechanical leverage, and shock absorption across knee and ankle.',
    bloodSupply: 'Medial & lateral femoral circumflex arteries (femoral head/neck), profunda femoris, and tibial nutrient arteries.',
    innervation: 'Femoral, obturator, and sciatic (tibial & common fibular) nerves.',
    keyRelations: [
      'Intracapsular femoral neck receives retinacular branches from medial femoral circumflex artery',
      'Fibular neck is wrapped superficially by the common fibular (peroneal) nerve',
    ],
    clinicalLesions: [
      {
        title: 'Intracapsular Femoral Neck Fracture',
        presentation:
          'Shortened, externally rotated leg; tears medial femoral circumflex retinacular arteries → high risk of femoral head avascular necrosis (AVN).',
      },
      {
        title: 'Fibular Neck Fracture (Common Fibular Nerve)',
        presentation:
          'Foot drop with high-stepping gait, loss of ankle dorsiflexion & eversion, and numbness over dorsum of foot.',
      },
    ],
    examPearl:
      'Medial femoral circumflex artery supplies the vast majority of blood to the adult femoral head (artery of ligamentum teres is negligible in adults).',
    relatedIds: ['quadriceps-femoris', 'pelvic-girdle', 'sciatic-nerve'],
    pinTier: 'primary',
    cameraPosition: [0.42, -0.34, 0.92],
    cameraTarget: [0.09, -0.4, 0],
    pinPosition: [0.125, -0.28, 0.035],
  },

  // ======================== MUSCULAR (4 STRUCTURES) ========================
  {
    id: 'pectoralis-major',
    name: 'Pectoralis Major',
    latinName: 'Musculus pectoralis major',
    system: 'muscular',
    region: 'Thorax',
    summary:
      'Broad fan-shaped anterior chest muscle with clavicular and sternocostal heads converging onto the lateral lip of the humeral intertubercular sulcus.',
    function: 'Adducts and medially rotates the arm; clavicular head flexes shoulder; serves as an accessory muscle of forced inspiration.',
    bloodSupply: 'Pectoral branch of thoracoacromial trunk (axillary artery) and internal thoracic perforators.',
    innervation: 'Lateral pectoral nerve (C5–C7) and Medial pectoral nerve (C8–T1).',
    keyRelations: [
      'Forms anterior axillary fold; separated from deltoid by deltopectoral groove carrying the cephalic vein',
      'Deep: Pectoralis minor and clavipectoral fascia',
    ],
    clinicalLesions: [
      {
        title: 'Poland Syndrome',
        presentation:
          'Congenital unilateral absence of the sternocostal head of pectoralis major associated with ipsilateral symbrachydactyly.',
      },
    ],
    examPearl:
      'Intertubercular sulcus attachments ("A Lady Between Two Majors"): Pectoralis Major (lateral lip), Latissimus Dorsi (floor), Teres Major (medial lip).',
    relatedIds: ['deltoid-arm-muscles', 'thoracic-cage', 'rectus-abdominis'],
    pinTier: 'primary',
    cameraPosition: [-0.26, 0.44, 0.68],
    cameraTarget: [-0.06, 0.41, 0.05],
    pinPosition: [-0.095, 0.425, 0.115],
  },
  {
    id: 'deltoid-arm-muscles',
    name: 'Deltoid & Upper Limb Muscles',
    latinName: 'Musculus deltoideus et brachii',
    system: 'muscular',
    region: 'Upper Limb',
    summary:
      'Multipennate shoulder cap (deltoid) plus anterior flexor (biceps brachii, brachialis) and posterior extensor (triceps brachii) compartments of the arm.',
    function: 'Deltoid abducts shoulder 15°–90° (supraspinatus initiates 0°–15°); biceps supinates & flexes forearm; triceps extends elbow.',
    bloodSupply: 'Posterior circumflex humeral artery (deltoid), brachial & profunda brachii arteries.',
    innervation: 'Axillary nerve C5–C6 (deltoid), Musculocutaneous nerve (anterior arm), Radial nerve (posterior arm).',
    keyRelations: [
      'Axillary nerve & posterior circumflex humeral artery exit the quadrangular space',
      'Subacromial bursa lies directly deep to deltoid over the supraspinatus tendon',
    ],
    clinicalLesions: [
      {
        title: 'Anterior Shoulder Dislocation (Axillary Nerve Injury)',
        presentation:
          'Loss of rounded shoulder contour (deltoid atrophy), weak abduction >15°, and anesthesia over the lateral "regimental badge" area.',
      },
    ],
    examPearl:
      'Biceps brachii is the strongest SUPINATOR of the flexed forearm. Rotator cuff = SITS (Supraspinatus, Infraspinatus, Teres minor, Subscapularis).',
    relatedIds: ['upper-limb-bones', 'brachial-plexus', 'pectoralis-major'],
    pinTier: 'primary',
    cameraPosition: [-0.54, 0.42, 0.62],
    cameraTarget: [-0.22, 0.36, 0],
    pinPosition: [-0.245, 0.465, 0.03],
  },
  {
    id: 'rectus-abdominis',
    name: 'Rectus Abdominis & Abdominal Wall',
    latinName: 'Musculus rectus abdominis',
    system: 'muscular',
    region: 'Abdomen',
    summary:
      'Paired strap muscles encased in the aponeurotic rectus sheath, separated medially by the linea alba and segmented by tendinous intersections.',
    function: 'Flexes lumbar spine, stabilizes pelvic tilt, and elevates intra-abdominal pressure during Valsalva/cough.',
    bloodSupply: 'Superior epigastric artery (internal thoracic) anastomosing with Inferior epigastric artery (external iliac).',
    innervation: 'Thoracoabdominal nerves (T7–T11) and subcostal nerve (T12).',
    keyRelations: [
      'Above arcuate line: Posterior rectus sheath present',
      'Below arcuate line: All 3 lateral aponeuroses pass anteriorly; only transversalis fascia lies posterior',
    ],
    clinicalLesions: [
      {
        title: 'Rectus Sheath Hematoma',
        presentation:
          'Rupture of inferior epigastric artery below arcuate line → painful mass that does NOT cross midline and stays palpable on abdominal tensing (positive Carnett sign).',
      },
    ],
    examPearl:
      'Inferior epigastric vessels form the lateral boundary of Hesselbach triangle: Direct inguinal hernias protrude MEDIAL to them; Indirect hernias protrude LATERAL through the deep ring.',
    relatedIds: ['pectoralis-major', 'liver', 'small-intestine', 'large-intestine'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.2, 0.68],
    cameraTarget: [0, 0.18, 0.06],
    pinPosition: [0.045, 0.2, 0.125],
  },
  {
    id: 'quadriceps-femoris',
    name: 'Quadriceps Femoris & Thigh Muscles',
    latinName: 'Musculus quadriceps femoris',
    system: 'muscular',
    region: 'Lower Limb',
    summary:
      'Four-headed anterior thigh extensor complex (rectus femoris, vastus lateralis, vastus medialis, vastus intermedius) inserting via patellar tendon onto tibial tuberosity.',
    function: 'Primary extensor of the knee joint; rectus femoris also assists hip flexion.',
    bloodSupply: 'Lateral femoral circumflex artery and perforating branches of profunda femoris.',
    innervation: 'Femoral nerve (L2–L4).',
    keyRelations: [
      'Femoral triangle superomedially contains NAVEL (Nerve, Artery, Vein, Empty space/Lymphatics lateral → medial)',
      'Vastus lateralis is the preferred anterolateral intramuscular injection site in infants',
    ],
    clinicalLesions: [
      {
        title: 'Femoral Nerve Palsy (L2–L4)',
        presentation:
          'Knee buckling while climbing stairs, absent patellar tendon reflex (L3–L4), and medial leg anesthesia (saphenous nerve).',
      },
    ],
    examPearl:
      'Patellar tendon reflex tests L3–L4 (predominantly L4) via the femoral nerve, whereas the Achilles ankle jerk tests S1–S2 via the tibial nerve.',
    relatedIds: ['lower-limb-bones', 'pelvic-girdle', 'sciatic-nerve'],
    pinTier: 'primary',
    cameraPosition: [-0.42, -0.22, 0.78],
    cameraTarget: [-0.095, -0.26, 0.02],
    pinPosition: [-0.125, -0.25, 0.08],
  },

  // ======================== CARDIOVASCULAR (3 STRUCTURES) ========================
  {
    id: 'heart',
    name: 'Heart',
    latinName: 'Cor',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Four-chambered muscular pump in the middle mediastinum enclosed within fibrous/serous pericardium; apex lies at the left 5th intercostal space, midclavicular line.',
    function:
      'Drives pulmonary (RV) and systemic (LV) circulation via rhythmic SA → AV → His-Purkinje excitation-contraction coupling.',
    bloodSupply: 'Left Coronary Artery (LAD + LCx) and Right Coronary Artery arising from left & right aortic sinuses.',
    innervation: 'Cardiac plexus: sympathetic T1–T4 (↑HR/contractility) & parasympathetic vagus CN X (↓HR).',
    keyRelations: [
      'Anterior sternocostal surface: Right ventricle (most frequently injured in anterior stab wounds)',
      'Posterior base: Left atrium lies directly anterior to esophagus (LA enlargement → dysphagia)',
      'Lateral: Phrenic nerves descend bilaterally along the fibrous pericardium',
    ],
    clinicalLesions: [
      {
        title: 'LAD Occlusion ("Widow-Maker" Anterior STEMI)',
        presentation:
          'Infarction of anterior LV wall and anterior 2/3 interventricular septum; ST elevation in precordial leads V1–V4.',
      },
      {
        title: 'Cardiac Tamponade',
        presentation:
          'Beck triad: hypotension, distended neck veins (↑JVP), muffled heart sounds + pulsus paradoxus (>10 mmHg inspiratory SBP drop).',
      },
    ],
    examPearl:
      'Auscultation ("APTM"): Aortic R 2nd ICS, Pulmonic L 2nd ICS, Tricuspid L 4th/5th LSB, Mitral L 5th ICS MCL. Coronary dominance (~85% right) is set by the origin of the PDA.',
    relatedIds: ['aorta', 'vena-cava', 'left-lung-superior', 'thoracic-cage'],
    pinTier: 'primary',
    cameraPosition: [0.22, 0.44, 0.56],
    cameraTarget: [0.023, 0.419, 0.037],
    pinPosition: [0.042, 0.422, 0.105],
  },
  {
    id: 'aorta',
    name: 'Aorta & Major Arterial Tree',
    latinName: 'Aorta',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Primary elastic conduit artery emerging from the LV outflow tract: ascending aorta, aortic arch (T4), descending thoracic aorta, and abdominal aorta bifurcating at L4.',
    function:
      'Delivers pressurized oxygenated blood systemically; Windkessel elastic recoil maintains diastolic coronary & end-organ perfusion.',
    bloodSupply: 'Vasa vasorum nourishing outer tunica media and adventitia.',
    innervation: 'Aortic arch baroreceptors & chemoreceptors via vagus nerve (CN X).',
    keyRelations: [
      'Arch branches (R → L): Brachiocephalic trunk, Left common carotid, Left subclavian',
      'Left recurrent laryngeal nerve hooks UNDER the aortic arch at the ligamentum arteriosum',
      'Traverses diaphragmatic aortic hiatus at T12 with thoracic duct & azygos vein',
    ],
    clinicalLesions: [
      {
        title: 'Stanford Type A Aortic Dissection',
        presentation:
          'Abrupt "tearing" substernal chest pain radiating to interscapular back, asymmetric arm blood pressures, widened mediastinum; emergent surgery.',
      },
      {
        title: 'Infrarenal Abdominal Aortic Aneurysm (AAA)',
        presentation:
          'Pulsatile mid-abdominal mass; rupture triggers sudden flank/back pain, hypotension, and retroperitoneal hematoma.',
      },
    ],
    examPearl:
      'Unpaired anterior abdominal aortic visceral branches: Celiac trunk (T12), SMA (L1), IMA (L3); aortic bifurcation occurs at L4 (umbilicus level).',
    relatedIds: ['heart', 'vena-cava', 'trachea-bronchi', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [0.26, 0.50, 0.60],
    cameraTarget: [0.012, 0.46, 0.01],
    pinPosition: [0.022, 0.508, 0.045],
  },
  {
    id: 'vena-cava',
    name: 'Superior & Inferior Vena Cava',
    latinName: 'Vena cava superior et inferior',
    system: 'cardiovascular',
    region: 'Thorax',
    summary:
      'Great systemic veins returning deoxygenated venous blood from supradiaphragmatic (SVC) and infradiaphragmatic (IVC) territories to the right atrium.',
    function: 'High-capacitance venous return governing cardiac preload and central venous pressure.',
    bloodSupply: 'Vasa vasorum of tunica adventitia.',
    innervation: 'Right atrial & caval stretch mechanoreceptors via vagus CN X (Bainbridge reflex).',
    keyRelations: [
      'SVC receives the azygos vein arching over the right lung root before entering RA',
      'IVC ascends right of the abdominal aorta and pierces the central tendon of diaphragm at T8',
    ],
    clinicalLesions: [
      {
        title: 'SVC Obstruction Syndrome (e.g., Bronchogenic Carcinoma / Lymphoma)',
        presentation:
          'Facial & upper-limb plethora/edema, non-pulsatile distended jugular veins, and dilated superficial chest collaterals.',
      },
    ],
    examPearl:
      'Diaphragmatic hiatus levels ("I Ate 10 Eggs At 12"): IVC at T8 (central tendon), Esophagus at T10 (right crus), Aorta at T12 (behind median arcuate ligament).',
    relatedIds: ['heart', 'aorta', 'liver', 'diaphragm'],
    pinTier: 'primary',
    cameraPosition: [-0.28, 0.42, 0.62],
    cameraTarget: [-0.016, 0.40, 0.028],
    pinPosition: [-0.038, 0.485, 0.048],
  },

  // ======================== RESPIRATORY (7 STRUCTURES) ========================
  {
    id: 'trachea-bronchi',
    name: 'Larynx, Trachea & Main Bronchi',
    latinName: 'Larynx, Trachea et Bronchi principales',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Conducting airway extending from the thyroid/cricoid cartilages (C4–C6) through 16–20 C-shaped hyaline cartilage rings down to the carina (T4/T5 sternal angle) and asymmetric primary bronchi.',
    function:
      'Phonation & airway protection (larynx), plus warming, humidification, and mucociliary transport of inspired air into right and left lungs.',
    bloodSupply:
      'Superior & inferior laryngeal arteries, inferior thyroid arteries (cervical trachea), and bronchial arteries (thoracic trachea & bronchi).',
    innervation:
      'Vagus (CN X — recurrent laryngeal nerve for intrinsic larynx except cricothyroid [SLN]; bronchoconstrictor) & sympathetic β2 bronchodilator fibers.',
    keyRelations: [
      'Posterior: Muscular trachealis apposed directly to the anterior wall of the oesophagus',
      'Anterior: Thyroid isthmus (tracheal rings 2–4) and brachiocephalic trunk; aortic arch crosses LEFT main bronchus',
      'Carina sits at the horizontal plane of the sternal angle (Angle of Louis, T4/T5 disc)',
    ],
    clinicalLesions: [
      {
        title: 'Foreign Body Aspiration (Right Main Bronchus)',
        presentation:
          'Aspirated peanuts/teeth lodge preferentially in the RIGHT main bronchus because it is shorter (~2.5 cm), wider, and more vertical (~25°) than the left (~5 cm, ~45°).',
      },
      {
        title: 'Recurrent Laryngeal Nerve Injury (Thyroidectomy / Aortic Arch Aneurysm)',
        presentation:
          'Unilateral injury → hoarseness & bovine cough; bilateral injury → paramedian vocal cords with acute inspiratory stridor.',
      },
    ],
    examPearl:
      'Right main bronchus = shorter, wider, steeper (foreign bodies enter right lower/middle lobe); Left main bronchus passes directly beneath the aortic arch. Carina is the most sensitive cough trigger zone.',
    relatedIds: ['right-lung-superior', 'left-lung-superior', 'oesophagus', 'aorta'],
    pinTier: 'primary',
    cameraPosition: [0.16, 0.56, 0.52],
    cameraTarget: [0, 0.52, 0.018],
    pinPosition: [0, 0.555, 0.048],
  },
  {
    id: 'right-lung-superior',
    name: 'Right Lung — Superior Lobe',
    latinName: 'Lobus superior pulmonis dextri',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Apical lobe of the right lung rising 2–3 cm above the medial third of the clavicle, bounded inferiorly by the horizontal fissure anteriorly and the oblique fissure posteriorly.',
    function:
      'Ventilates the apical, posterior, and anterior bronchopulmonary segments (3 segments); high V/Q ratio at the apex in upright posture.',
    bloodSupply:
      'Right pulmonary artery (gas exchange) and single right bronchial artery (from 3rd posterior intercostal artery) supplying bronchial & parenchymal tissue.',
    innervation:
      'Right pulmonary plexus (vagal parasympathetic bronchoconstriction & sympathetic β2 bronchodilation); parietal pleura innervated by intercostal nerves.',
    keyRelations: [
      'Superior apex: Subclavian vessels, C8–T1 lower trunk of brachial plexus, and stellate sympathetic ganglion (Sibson fascia)',
      'Inferior: Separated from right middle lobe by horizontal fissure (4th costal cartilage) and inferior lobe by oblique fissure',
      'Medial: Superior vena cava, right brachiocephalic vein, and azygos arch',
    ],
    clinicalLesions: [
      {
        title: 'Pancoast (Superior Sulcus) Tumor',
        presentation:
          'Apical lung carcinoma invading C8–T1 brachial plexus (ulnar clawing & shoulder pain) and sympathetic chain → ipsilateral Horner syndrome (ptosis, miosis, anhidrosis).',
      },
      {
        title: 'Reactivation Pulmonary Tuberculosis',
        presentation:
          'Classic cavitary consolidation in the apical/posterior segments due to high alveolar PO₂ and reduced apical lymphatic clearance.',
      },
    ],
    examPearl:
      'Right pulmonary hilum "RALS" rule: on the Right, the pulmonary artery lies Anterior to the bronchus (with eparterial upper lobe bronchus superior); on the Left, the artery lies Superior.',
    relatedIds: ['right-lung-middle', 'right-lung-inferior', 'trachea-bronchi', 'brachial-plexus'],
    pinTier: 'primary',
    cameraPosition: [-0.28, 0.52, 0.52],
    cameraTarget: [-0.072, 0.50, 0.015],
    pinPosition: [-0.112, 0.51, 0.062],
  },
  {
    id: 'right-lung-middle',
    name: 'Right Lung — Middle Lobe',
    latinName: 'Lobus medius pulmonis dextri',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Anterior-inferior wedge-shaped lobe unique to the right lung, nestled strictly between the horizontal fissure superiorly and the oblique fissure inferoposteriorly (lateral & medial segments).',
    function:
      'Gas exchange across anterior right lower chest (2 bronchopulmonary segments), auscultated anteriorly between right ribs 4–6.',
    bloodSupply:
      'Middle lobar branches of right pulmonary artery and right bronchial artery; drains via superior right pulmonary vein.',
    innervation: 'Right pulmonary autonomic plexus (CN X & T2–T5 sympathetics).',
    keyRelations: [
      'Superior: Horizontal fissure along the 4th right costal cartilage & 4th rib',
      'Posterior-Inferior: Oblique fissure separating it from the right inferior lobe',
      'Medial: Directly abuts the RIGHT HEART BORDER (right atrium)',
    ],
    clinicalLesions: [
      {
        title: 'Right Middle Lobe Pneumonia (Silhouette Sign)',
        presentation:
          'Consolidation obliterates the sharp RIGHT HEART BORDER on a PA chest radiograph (classic radiologic localization sign).',
      },
      {
        title: 'Middle Lobe Syndrome',
        presentation:
          'Chronic collapse/atelectasis due to narrow angulated middle lobar bronchus surrounded by hilar lymph nodes.',
      },
    ],
    examPearl:
      'Chest X-ray Silhouette Sign: Loss of the RIGHT heart border = Right Middle Lobe consolidation; loss of the LEFT heart border = Lingula (Left Superior Lobe); loss of hemidiaphragm = Lower Lobe.',
    relatedIds: ['right-lung-superior', 'right-lung-inferior', 'heart', 'diaphragm'],
    pinTier: 'detail',
    cameraPosition: [-0.28, 0.43, 0.52],
    cameraTarget: [-0.072, 0.43, 0.045],
    pinPosition: [-0.115, 0.435, 0.085],
  },
  {
    id: 'right-lung-inferior',
    name: 'Right Lung — Inferior Lobe',
    latinName: 'Lobus inferior pulmonis dextri',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Largest posterior-inferior right pulmonary lobe (5 bronchopulmonary segments: superior + 4 basal), resting with a concave base directly atop the right dome of the diaphragm.',
    function:
      'Handles highest resting perfusion (West Zone 3) and majority of posterior basilar gas exchange.',
    bloodSupply: 'Right inferior lobar pulmonary artery & bronchial artery; inferior right pulmonary vein.',
    innervation: 'Right pulmonary plexus; overlying diaphragmatic pleura innervated by right phrenic nerve (C3–C5).',
    keyRelations: [
      'Anterior-Superior: Oblique fissure sloping from T3/T4 spinous process to 6th costochondral junction',
      'Inferior: Concave base moulds directly over the right hemidiaphragm and right hepatic lobe',
      'Clinical Auscultation: Best heard posteriorly below the scapular spine',
    ],
    clinicalLesions: [
      {
        title: 'Aspiration Pneumonia (Supine vs Upright)',
        presentation:
          'In SUPINE patients, aspirated material enters the SUPERIOR segment of the RIGHT LOWER LOBE (most dependent posterior bronchus); when UPRIGHT, it enters the posterior basal segment.',
      },
    ],
    examPearl:
      'Oblique fissure surface marking: runs along the medial border of the abducted scapula from T3 spinous process posteriorly down to the 6th costochondral junction anteriorly.',
    relatedIds: ['right-lung-middle', 'right-lung-superior', 'diaphragm', 'liver'],
    pinTier: 'detail',
    cameraPosition: [-0.30, 0.40, -0.52],
    cameraTarget: [-0.072, 0.39, -0.015],
    pinPosition: [-0.118, 0.39, -0.045],
  },
  {
    id: 'left-lung-superior',
    name: 'Left Lung — Superior Lobe',
    latinName: 'Lobus superior pulmonis sinistri',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Anterior-superior left pulmonary lobe sculpted anteromedially by the deep Cardiac Notch and its inferior tongue-like Lingula (homologue of the right middle lobe).',
    function:
      'Ventilates upper division (apicoposterior & anterior) and lingular division (superior & inferior) segments while accommodating the leftward cardiac apex.',
    bloodSupply:
      'Left pulmonary artery (gas exchange) and two left bronchial arteries arising directly from the descending thoracic aorta.',
    innervation:
      'Left pulmonary autonomic plexus; parietal pleura sharply pain-sensitive (intercostal & phrenic nerves), visceral pleura pain-insensitive.',
    keyRelations: [
      'Anteromedial: Deep Cardiac Notch exposes pericardium ("bare area of the heart"); Lingula hugs left ventricular border',
      'Medial: Grooved superiorly by the aortic arch and left subclavian artery',
      'Posterior-Inferior: Separated from left inferior lobe by the single left oblique fissure',
    ],
    clinicalLesions: [
      {
        title: 'Lingular Pneumonia (Left Heart Border Silhouette Sign)',
        presentation:
          'Consolidation of the lingula obscures the crisp LEFT HEART BORDER on PA chest X-ray.',
      },
      {
        title: 'Tension Pneumothorax',
        presentation:
          'One-way pleural air leak → mediastinal & tracheal shift AWAY from affected side, hyperresonance, absent breath sounds, obstructive shock → immediate decompression.',
      },
    ],
    examPearl:
      'The Lingula of the Left Superior Lobe is the anatomical homologue of the Right Middle Lobe. Because of the cardiac notch, emergency pericardiocentesis enters safely at the left xiphocostal angle.',
    relatedIds: ['left-lung-inferior', 'trachea-bronchi', 'heart', 'aorta'],
    pinTier: 'primary',
    cameraPosition: [0.30, 0.49, 0.52],
    cameraTarget: [0.074, 0.48, 0.015],
    pinPosition: [0.115, 0.49, 0.065],
  },
  {
    id: 'left-lung-inferior',
    name: 'Left Lung — Inferior Lobe',
    latinName: 'Lobus inferior pulmonis sinistri',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Posterior-inferior lobe of the left lung lying behind and below the left oblique fissure, resting atop the left hemidiaphragm over the gastric fundus and spleen.',
    function:
      'High-perfusion posterior-basilar gas exchange (superior + anteromedial, lateral & posterior basal segments).',
    bloodSupply: 'Left inferior lobar pulmonary artery & aortic bronchial branches; inferior left pulmonary vein.',
    innervation: 'Left pulmonary plexus; left diaphragmatic pleura innervated by left phrenic nerve (C3–C5).',
    keyRelations: [
      'Anterior-Superior: Left oblique fissure (T3 posteriorly → 6th costochondral junction anteriorly)',
      'Medial: Descending thoracic aorta and lower oesophagus',
      'Inferior: Left hemidiaphragm separating it from gastric fundus and spleen',
    ],
    clinicalLesions: [
      {
        title: 'Left Lower Lobe Consolidation & Pleural Effusion',
        presentation:
          'Obscures the LEFT HEMIDIAPHRAGM on chest X-ray while leaving the left heart border sharp; dullness to percussion & bronchial breath sounds posteriorly.',
      },
    ],
    examPearl:
      'Pleural reflection descends 2 ribs BELOW the lung border ("6-8-10" for lung vs "8-10-12" for parietal pleura at MCL, midaxillary, and paravertebral lines) creating the costodiaphragmatic recess.',
    relatedIds: ['left-lung-superior', 'diaphragm', 'stomach', 'spleen'],
    pinTier: 'detail',
    cameraPosition: [0.30, 0.40, -0.52],
    cameraTarget: [0.074, 0.39, -0.015],
    pinPosition: [0.118, 0.39, -0.045],
  },
  {
    id: 'diaphragm',
    name: 'Thoracic Diaphragm',
    latinName: 'Diaphragma',
    system: 'respiratory',
    region: 'Thorax',
    summary:
      'Dome-shaped musculotendinous thoracoabdominal partition featuring a higher right dome (over liver), lower left dome, pearly trefoil central tendon, and lumbar crura.',
    function:
      'Primary inspiratory muscle (~75% of quiet tidal volume); contraction flattens the domes, expanding thoracic volume and creating negative intrapleural pressure.',
    bloodSupply: 'Pericardiacophrenic, musculophrenic, superior phrenic, and inferior phrenic arteries (1st paired abdominal aortic branch).',
    innervation:
      'Phrenic nerve (C3, C4, C5) for ALL motor and central tendon sensory; lower intercostal/subcostal nerves (T7–T12) for peripheral rim sensory.',
    keyRelations: [
      'Right dome reaches 5th rib (over liver); left dome reaches 5th ICS (over gastric fundus & spleen)',
      'Three major hiatuses: Caval (T8 in central tendon), Oesophageal (T10 in right crus sling), Aortic (T12 behind median arcuate ligament)',
    ],
    clinicalLesions: [
      {
        title: 'Phrenic Nerve Palsy & Referred Shoulder-Tip Pain (Kehr Sign)',
        presentation:
          'Elevated hemidiaphragm moving paradoxically UPWARD on sniff test; subdiaphragmatic blood/pus refers sharp pain to the C4 dermatome over the shoulder tip.',
      },
      {
        title: 'Hiatal Hernia (Sliding vs Paraoesophageal)',
        presentation:
          'Herniation of gastric cardia/fundus through the T10 oesophageal hiatus into the posterior mediastinum causing severe GERD or strangulation risk.',
      },
    ],
    examPearl:
      '"C3, 4, 5 keeps the diaphragm alive" and "I Ate 10 Eggs At 12" (IVC at T8, Oesophagus + vagi at T10, Aorta + thoracic duct + azygos at T12).',
    relatedIds: ['right-lung-inferior', 'left-lung-inferior', 'oesophagus', 'liver'],
    pinTier: 'primary',
    cameraPosition: [0.24, 0.36, 0.64],
    cameraTarget: [0, 0.34, 0.02],
    pinPosition: [-0.095, 0.348, 0.088],
  },

  // ======================== DIGESTIVE / GIT (8 STRUCTURES) ========================
  {
    id: 'oesophagus',
    name: 'Oesophagus',
    latinName: 'Oesophagus',
    system: 'digestive',
    region: 'Thorax',
    summary:
      '25 cm fibromuscular conduit extending from C6 (cricoid cartilage) through the superior and posterior mediastinum, piercing the right diaphragmatic crus at T10 to enter the gastric cardia.',
    function:
      'Coordinated primary/secondary peristalsis propelling food boluses from pharynx to stomach while the lower oesophageal sphincter (LES) prevents acid reflux.',
    bloodSupply:
      'Segmental: Inferior thyroid (cervical), oesophageal branches of thoracic aorta (middle), and left gastric / inferior phrenic arteries (abdominal).',
    innervation:
      'Upper 1/3 striated muscle (recurrent laryngeal nerve); middle 1/3 mixed; lower 1/3 smooth muscle (vagal trunks forming anterior/posterior oesophageal plexus).',
    keyRelations: [
      'Anterior: Trachea (upper), left main bronchus, and LEFT ATRIUM of heart (posterior mediastinum)',
      'Four anatomical constrictions: (1) UES at C6 (15 cm), (2) Aortic arch (22.5 cm), (3) Left main bronchus (27.5 cm), (4) Diaphragmatic hiatus at T10 (40 cm)',
      'Portosystemic anastomosis in distal submucosa: Left gastric vein (portal) ↔ Azygos venous system (systemic)',
    ],
    clinicalLesions: [
      {
        title: 'Oesophageal Varices (Portal Hypertension)',
        presentation:
          'Dilated distal submucosal veins at the left gastric–azygos portosystemic shunt causing life-threatening painless hematemesis in cirrhosis.',
      },
      {
        title: 'Boerhaave Syndrome & Left Atrial Dysphagia',
        presentation:
          'Transmural rupture of distal left posterolateral oesophagus after violent retching (Mackler triad); massive LA enlargement (mitral stenosis) indents oesophagus on barium swallow.',
      },
    ],
    examPearl:
      'Endoscopic distances from incisor teeth: 15 cm (cricopharyngeus), 22–27 cm (aortic arch / left main bronchus), 40 cm (gastro-oesophageal junction at T10).',
    relatedIds: ['trachea-bronchi', 'stomach', 'diaphragm', 'heart'],
    pinTier: 'detail',
    cameraPosition: [0.22, 0.48, -0.52],
    cameraTarget: [0, 0.45, -0.01],
    pinPosition: [0.01, 0.47, -0.032],
  },
  {
    id: 'liver',
    name: 'Liver',
    latinName: 'Hepar',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Largest internal metabolic gland nestled beneath the right hemidiaphragm and ribs 7–11, divided anatomically by the falciform ligament into Right & Left lobes and functionally into 8 Couinaud segments.',
    function:
      'Bile synthesis, glucose/glycogen/urea homeostasis, synthesis of albumin & clotting factors (II, VII, IX, X), Kupffer immune filtration, and first-pass drug metabolism.',
    bloodSupply:
      'Dual inflow via hepatoduodenal ligament: ~75% nutrient-rich Portal Vein + ~25% oxygen-rich Hepatic Artery Proper; drains via 3 Hepatic Veins directly into IVC.',
    innervation:
      'Hepatic plexus (celiac sympathetics + vagal parasympathetics); stretching of Glisson fibrous capsule produces dull RUQ ache.',
    keyRelations: [
      'Superior: Right dome of diaphragm & bare area (in direct contact without peritoneum)',
      'Inferior: Gallbladder in cystic fossa, right kidney (Morison hepatorenal pouch), hepatic flexure, D1 duodenum, and lesser curvature of stomach',
      'Portal triad (hepatoduodenal ligament): Portal vein (posterior), Hepatic artery (anterior-left), Common bile duct (anterior-right)',
    ],
    clinicalLesions: [
      {
        title: 'Portal Hypertension & Cirrhosis',
        presentation:
          'Portosystemic shunting → oesophageal varices, caput medusae (paraumbilical veins), anorectal hemorrhoids, splenomegaly, and ascites.',
      },
      {
        title: 'Hepatic Trauma (Pringle Maneuver)',
        presentation:
          'Clamping the hepatoduodenal ligament (free edge of lesser omentum) halts portal vein & hepatic artery bleeding; ongoing hemorrhage indicates IVC or hepatic vein laceration.',
      },
    ],
    examPearl:
      'Functional division into right & left hemilivers follows Cantlie line (gallbladder fossa → IVC), NOT the falciform ligament! Couinaud Segment I (caudate lobe) drains directly into the IVC.',
    relatedIds: ['gallbladder-biliary', 'stomach', 'diaphragm', 'right-kidney'],
    pinTier: 'primary',
    cameraPosition: [-0.30, 0.34, 0.56],
    cameraTarget: [-0.045, 0.31, 0.04],
    pinPosition: [-0.092, 0.325, 0.096],
  },
  {
    id: 'gallbladder-biliary',
    name: 'Gallbladder & Common Bile Duct',
    latinName: 'Vesica biliaris et Ductus choledochus',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Pear-shaped emerald biliary reservoir (fundus, body, infundibulum/Hartmann pouch, neck) tucked beneath the right hepatic lobe, draining via spiral cystic duct into the Common Bile Duct (CBD).',
    function:
      'Stores and concentrates hepatic bile 5–10×; contracts in response to cholecystokinin (CCK) upon fatty meal entry into the duodenum, releasing bile through the sphincter of Oddi.',
    bloodSupply:
      'Cystic artery (usually branch of RIGHT hepatic artery traversing Calot hepatocystic triangle); cystic veins drain directly into liver parenchyma / portal vein.',
    innervation:
      'Celiac plexus sympathetics (T7–T9, referred epigastric/right infrascapular pain) & vagal parasympathetics; overlying peritoneum causes sharp localized RUQ pain.',
    keyRelations: [
      'Fundus projects at the right 9th costal cartilage (junction of lateral border of rectus abdominis & costal margin)',
      'Calot (Hepatocystic) Triangle boundaries: Inferior liver edge, Cystic duct, Common hepatic duct — contains Cystic Artery',
      'CBD descends in free edge of lesser omentum → behind D1 duodenum → through pancreatic head → joins main pancreatic duct at Ampulla of Vater (D2)',
    ],
    clinicalLesions: [
      {
        title: 'Acute Calculous Cholecystitis (Positive Murphy Sign)',
        presentation:
          'Impacted gallstone in Hartmann pouch/cystic duct → RUQ pain, fever, and inspiratory arrest on deep RUQ palpation (Murphy sign); pain may radiate to right scapula (Boas sign).',
      },
      {
        title: 'Ascending Cholangitis & Courvoisier Law',
        presentation:
          'CBD obstruction + infection → Charcot triad (RUQ pain, fever, jaundice) / Reynolds pentad. Painless palpable gallbladder + jaundice suggests pancreatic head/periampullary malignancy (Courvoisier law).',
      },
    ],
    examPearl:
      'Murphy sign tests acute cholecystitis at the right 9th costal cartilage (midclavicular line). During laparoscopic cholecystectomy, identify the cystic artery inside Calot triangle to avoid clipping the right hepatic artery.',
    relatedIds: ['liver', 'pancreas-duodenum', 'stomach'],
    pinTier: 'detail',
    cameraPosition: [-0.22, 0.28, 0.44],
    cameraTarget: [-0.042, 0.264, 0.058],
    pinPosition: [-0.056, 0.258, 0.095],
  },
  {
    id: 'stomach',
    name: 'Stomach',
    latinName: 'Gaster',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'J-shaped intraperitoneal foregut organ in the LUQ & epigastrium comprising cardia, bulbous fundus, body (lesser & greater curvatures), pyloric antrum, and muscular pyloric sphincter.',
    function:
      'Mechanical churning, HCl & intrinsic factor secretion (parietal cells for B12 absorption), pepsinogen release (chief cells), and metered chyme delivery into the duodenum.',
    bloodSupply:
      'Rich celiac trunk anastomotic arcades: Left & Right gastric arteries (lesser curvature), Left & Right gastroepiploic arteries (greater curvature), and short gastric arteries from splenic artery (fundus).',
    innervation:
      'Anterior (left) & Posterior (right) vagal trunks (secretomotor/motility) + celiac plexus sympathetics (T6–T9, epigastric visceral pain).',
    keyRelations: [
      'Posterior ("Stomach Bed" across lesser sac): Pancreas, splenic artery, spleen, left kidney & adrenal, transverse mesocolon',
      'Anterior: Left hepatic lobe, left hemidiaphragm, anterior abdominal wall',
      'Lesser sac (omental bursa) lies directly behind stomach, accessed via Epiploic Foramen of Winslow',
    ],
    clinicalLesions: [
      {
        title: 'Peptic Ulcer Arterial Erosion (Gastroduodenal vs Left Gastric)',
        presentation:
          'Posterior D1 duodenal ulcer erodes the GASTRODUODENAL ARTERY causing catastrophic upper GI hemorrhage; lesser curvature gastric ulcer erodes the LEFT GASTRIC ARTERY.',
      },
      {
        title: 'Gastric Carcinoma (Virchow Node)',
        presentation:
          'Lymphatic spread via thoracic duct to left supraclavicular lymph node (Virchow node / Troisier sign) or Krukenberg ovarian metastases.',
      },
    ],
    examPearl:
      'Anterior duodenal ulcers tend to PERFORATE (pneumoperitoneum under diaphragm on erect CXR), whereas POSTERIOR duodenal ulcers BLEED profusely by eroding the gastroduodenal artery.',
    relatedIds: ['oesophagus', 'liver', 'pancreas-duodenum', 'spleen'],
    pinTier: 'primary',
    cameraPosition: [0.28, 0.30, 0.56],
    cameraTarget: [0.042, 0.282, 0.048],
    pinPosition: [0.082, 0.292, 0.092],
  },
  {
    id: 'pancreas-duodenum',
    name: 'Pancreas & Duodenal C-Loop',
    latinName: 'Pancreas et Duodenum',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Secondarily retroperitoneal exocrine/endocrine gland (Head, Uncinate process, Neck, Body, Tail) nestled snugly inside the C-shaped Duodenum (D1–D4) across the transpyloric plane (L1).',
    function:
      'Exocrine acini secrete bicarbonate & digestive zymogens via main duct of Wirsung (ampulla of Vater); endocrine islets of Langerhans secrete insulin, glucagon & somatostatin.',
    bloodSupply:
      'Dual foregut/midgut watershed: Superior pancreaticoduodenal arteries (gastroduodenal/celiac) anastomosing with Inferior pancreaticoduodenal arteries (SMA); Splenic artery supplies body & tail.',
    innervation:
      'Celiac & superior mesenteric plexuses (sympathetic T6–T10 referring deep boring pain straight through to the mid-back) and vagus CN X.',
    keyRelations: [
      'Head lies tightly cradled in the duodenal C-loop; Uncinate process hooks POSTERIOR to the SMA & SMV',
      'Portal vein forms directly behind the pancreatic neck (confluence of SMV + splenic vein)',
      'D3 (horizontal duodenum) crosses anteriorly between abdominal aorta & SMA; Tail is INTRAPERITONEAL inside splenorenal ligament touching splenic hilum',
    ],
    clinicalLesions: [
      {
        title: 'Pancreatic Head Carcinoma (Painless Obstructive Jaundice)',
        presentation:
          'Compresses intrapancreatic CBD → painless progressive jaundice, pale stools, dark urine, and palpable non-tender gallbladder (Courvoisier sign).',
      },
      {
        title: 'Acute Hemorrhagic Pancreatitis & SMA Syndrome',
        presentation:
          'Retroperitoneal blood tracks to umbilicus (Cullen sign) and flanks (Grey Turner sign); rapid weight loss narrows aorta-SMA angle compressing D3 duodenum (SMA syndrome).',
      },
    ],
    examPearl:
      'All of the pancreas & duodenum (D2–D4) are retroperitoneal EXCEPT the 1st half of D1 (duodenal bulb) and the TAIL of the pancreas (intraperitoneal in splenorenal ligament). Major duodenal papilla (D2) marks the foregut-midgut junction!',
    relatedIds: ['gallbladder-biliary', 'stomach', 'spleen', 'small-intestine'],
    pinTier: 'primary',
    isDeepStructure: true,
    cameraPosition: [0.16, 0.26, 0.48],
    cameraTarget: [0.02, 0.246, 0.032],
    pinPosition: [0.015, 0.242, 0.064],
  },
  {
    id: 'spleen',
    name: 'Spleen',
    latinName: 'Splen (Lien)',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      'Largest secondary lymphoid organ (intraperitoneal, mesoderm-derived) tucked posteriorly in the LUQ deep to left ribs 9–11, characterized by a notched anterior-superior border.',
    function:
      'Filters senescent erythrocytes ("graveyard of RBCs"), removes encapsulated bacteria via opsonization (white pulp), and acts as a platelet & macrophage reservoir.',
    bloodSupply:
      'Tortuous Splenic Artery (largest branch of celiac trunk running along superior pancreatic border); Splenic Vein joins SMV behind pancreatic neck to form Portal Vein.',
    innervation: 'Celiac plexus sympathetic fibers traveling along the splenic artery.',
    keyRelations: [
      'Lateral/Posterior: Left ribs 9, 10, 11 (long axis parallels rib 10) and left hemidiaphragm',
      'Anterior-Medial: Gastric fundus (gastrosplenic ligament carrying short gastrics), Tail of Pancreas (splenorenal ligament), left kidney, and splenic flexure of colon',
      'Enlarges inferomedially TOWARD the right iliac fossa (unlike left kidney which enlarges downward)',
    ],
    clinicalLesions: [
      {
        title: 'Splenic Rupture (Left Lower Rib Fracture — Kehr Sign)',
        presentation:
          'Most commonly injured solid organ in blunt abdominal trauma → hemoperitoneum, hypovolemic shock, and referred LEFT shoulder-tip pain (Kehr sign via left phrenic C3–C5).',
      },
      {
        title: 'Post-Splenectomy Overwhelming Infection (OPSI)',
        presentation:
          'Lifelong vulnerability to encapsulated organisms (S. pneumoniae, H. influenzae, N. meningitidis); peripheral smear shows Howell-Jolly bodies.',
      },
    ],
    examPearl:
      'Spleen "1-3-5-7-9-11" rule: 1×3×5 inches, weighs ~7 oz, lies beneath left ribs 9–11. Differentiating splenomegaly from left renal mass: you CANNOT get above a spleen, it has a palpable anterior notch, and moves inferomedially on inspiration.',
    relatedIds: ['pancreas-duodenum', 'stomach', 'left-kidney', 'diaphragm'],
    pinTier: 'detail',
    cameraPosition: [0.34, 0.31, -0.34],
    cameraTarget: [0.096, 0.296, -0.014],
    pinPosition: [0.125, 0.30, -0.022],
  },
  {
    id: 'small-intestine',
    name: 'Small Intestine (Jejunum & Ileum)',
    latinName: 'Jejunum et Ileum',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      '~6 m intraperitoneal midgut absorptive coils suspended by the fan-shaped mesentery proper from the duodenojejunal flexure (L2, Ligament of Treitz) to the ileocaecal junction in the RIF.',
    function:
      'Primary enzymatic digestion and villous absorption of carbohydrates, amino acids, lipids (jejunum), plus exclusive absorption of Vitamin B12 and conjugated bile salts (terminal ileum).',
    bloodSupply:
      'Jejunal and ileal branches of Superior Mesenteric Artery (SMA, L1); venous drainage via Superior Mesenteric Vein (SMV) into portal vein.',
    innervation:
      'Enteric nervous system (Auerbach myenteric & Meissner submucosal plexuses), modulated by vagus CN X & sympathetic T9–T11 (visceral pain referred to periumbilical T10 dermatome).',
    keyRelations: [
      'Root of mesentery runs obliquely ~15 cm from L2 left (DJ flexure) to right sacroiliac joint, crossing D3 duodenum, aorta, IVC, and right ureter',
      'Jejunum (proximal 2/5, LUQ): wider, thicker wall, tall plicae circulares, fewer arcades & LONG vasa recta',
      'Ileum (distal 3/5, RLQ): thinner wall, abundant lymphoid Peyer patches, many arcades & SHORT vasa recta',
    ],
    clinicalLesions: [
      {
        title: 'Meckel Diverticulum ("Rule of 2s")',
        presentation:
          'Persistent vitelline (omphalomesenteric) duct on antimesenteric ileum: 2% population, 2 feet from ileocaecal valve, 2 inches long, 2 ectopic mucosae (gastric/pancreatic) causing painless pediatric GI bleed.',
      },
      {
        title: 'Acute Mesenteric Ischemia (SMA Embolus)',
        presentation:
          'Atrial fibrillation embolus lodging in SMA → severe sudden periumbilical "pain out of proportion to physical exam" and lactic acidosis.',
      },
    ],
    examPearl:
      'Terminal ileum resection (e.g. Crohn disease) causes Vitamin B12 deficiency (megaloblastic anemia) AND bile salt malabsorption → fat steatorrhea and calcium oxalate renal stones.',
    relatedIds: ['pancreas-duodenum', 'large-intestine', 'rectus-abdominis'],
    pinTier: 'primary',
    cameraPosition: [0.16, 0.17, 0.62],
    cameraTarget: [0, 0.155, 0.068],
    pinPosition: [0, 0.155, 0.118],
  },
  {
    id: 'large-intestine',
    name: 'Large Intestine (Caecum, Appendix, Colon & Rectum)',
    latinName: 'Intestinum crassum et Appendix vermiformis',
    system: 'digestive',
    region: 'Abdomen',
    summary:
      '1.5 m peripheral bowel frame distinguishable by haustra, 3 taeniae coli, and epiploic appendages: Caecum + Vermiform Appendix (RIF), Ascending, Transverse, Descending, Sigmoid Colon, and Rectum.',
    function:
      'Water & electrolyte reclamation, bacterial vitamin K/short-chain fatty acid fermentation, fecal compaction, and continent rectal storage.',
    bloodSupply:
      'Midgut (caecum → proximal 2/3 transverse colon) via SMA (ileocolic, right & middle colic); Hindgut (distal 1/3 → upper rectum) via IMA (left colic, sigmoid, superior rectal), bridged by Marginal Artery of Drummond.',
    innervation:
      'Vagus (midgut) & Pelvic Splanchnic Nerves S2–S4 (hindgut parasympathetics); sympathetics T10–L2.',
    keyRelations: [
      'Ascending & descending colon are secondarily retroperitoneal; caecum, appendix, transverse & sigmoid colon are intraperitoneal',
      'Appendix base lies at the convergence of the 3 taeniae coli beneath McBurney point (1/3 from right ASIS to umbilicus)',
      'Rectum descends in the anterior sacral hollow directly posterior to bladder/prostate or uterus/vagina',
    ],
    clinicalLesions: [
      {
        title: 'Acute Appendicitis (Migratory Pain to McBurney Point)',
        presentation:
          'Early visceral T10 periumbilical ache shifts to sharp somatic RIF pain at McBurney point once parietal peritoneum inflames; retrocaecal appendix elicits positive psoas sign.',
      },
      {
        title: 'Ischemic Colitis at Watershed Zones & Sigmoid Volvulus',
        presentation:
          'Hypotension targets Griffith point (splenic flexure — SMA/IMA junction) and Sudeck point (rectosigmoid). Redundant sigmoid mesocolon twists → "coffee-bean sign" on AXR.',
      },
    ],
    examPearl:
      'Anorectal pectinate (dentate) line: ABOVE = endoderm, visceral pain-insensitive, superior rectal artery/portal vein, internal iliac nodes; BELOW = ectoderm, exquisitely painful (pudendal), inferior rectal/systemic IVC, superficial inguinal nodes.',
    relatedIds: ['small-intestine', 'liver', 'spleen', 'urinary-bladder'],
    pinTier: 'primary',
    cameraPosition: [-0.26, 0.16, 0.68],
    cameraTarget: [-0.04, 0.15, 0.055],
    pinPosition: [-0.112, 0.125, 0.082],
  },

  // ======================== URINARY / URS (4 STRUCTURES) ========================
  {
    id: 'right-kidney',
    name: 'Right Kidney & Adrenal Gland',
    latinName: 'Ren dexter et Glandula suprarenalis dextra',
    system: 'urinary',
    region: 'Abdomen',
    summary:
      'Retroperitoneal bean-shaped organ (L1–L3) positioned 1–2 cm lower than the left kidney due to the right lobe of the liver, crowned by the pyramidal right adrenal gland.',
    function:
      'Glomerular ultrafiltration (~180 L/day), fluid/electrolyte & acid-base balance, renin-angiotensin BP control, EPO & calcitriol activation, plus adrenal steroid/catecholamine secretion.',
    bloodSupply:
      'Longer right renal artery passing POSTERIOR to IVC; shorter right renal vein draining directly into IVC (right adrenal vein drains directly into IVC).',
    innervation:
      'Renal autonomic plexus (T10–L1 sympathetics; visceral afferents refer flank pain from loin to groin); preganglionic sympathetics innervate adrenal medulla directly.',
    keyRelations: [
      'Anterior: Right hepatic lobe (hepatorenal recess of Morison), D2 descending duodenum medially, and hepatic flexure of colon',
      'Posterior: 12th rib, right hemidiaphragm, psoas major, and quadratus lumborum',
      'Hilum order anterior → posterior: Vein – Artery – Pelvis ("V-A-P")',
    ],
    clinicalLesions: [
      {
        title: 'Morison Pouch Fluid Collection & Perinephric Abscess',
        presentation:
          'Hepatorenal recess is the most dependent intraperitoneal pocket in supine trauma (FAST ultrasound positive); perinephric infection is confined by Gerota fascia.',
      },
    ],
    examPearl:
      'Renal hilum anterior → posterior = Vein, Artery, Pelvis ("VAP"). The right adrenal vein is very short and enters the posterior IVC directly (high bleeding risk during right adrenalectomy).',
    relatedIds: ['left-kidney', 'ureters', 'liver', 'vena-cava'],
    pinTier: 'primary',
    cameraPosition: [-0.32, 0.25, -0.52],
    cameraTarget: [-0.058, 0.228, 0.004],
    pinPosition: [-0.095, 0.235, -0.025],
  },
  {
    id: 'left-kidney',
    name: 'Left Kidney & Adrenal Gland',
    latinName: 'Ren sinister et Glandula suprarenalis sinistra',
    system: 'urinary',
    region: 'Abdomen',
    summary:
      'Retroperitoneal kidney spanning T11–L2 (higher than right), crowned by the semilunar left adrenal gland and drained by the longer left renal vein crossing anteriorly over the abdominal aorta.',
    function:
      'Glomerular filtration, tubular homeostasis, systemic blood pressure regulation, erythropoietin production, and adrenal hormone synthesis.',
    bloodSupply:
      'Shorter left renal artery; LONGER left renal vein passing ANTERIOR to abdominal aorta directly beneath the SMA (receives left gonadal & left adrenal veins).',
    innervation: 'Renal autonomic plexus (aorticorenal ganglion, T10–L1).',
    keyRelations: [
      'Anterior: Spleen, pancreatic tail & body, stomach (via lesser sac), splenic flexure, and jejunum',
      'Left renal vein travels through the acute vascular fork between SMA (anterior) and abdominal aorta (posterior)',
      'Posterior: 11th and 12th ribs, diaphragm, psoas major, and quadratus lumborum',
    ],
    clinicalLesions: [
      {
        title: 'Nutcracker Syndrome & Left Varicocele (RCC)',
        presentation:
          'Entrapment of left renal vein between SMA and aorta → hematuria & flank pain. Left renal cell carcinoma invading left renal vein blocks left testicular vein → sudden-onset left varicocele that fails to empty supine.',
      },
    ],
    examPearl:
      'The LEFT kidney is preferred for living-donor renal transplantation because its renal vein is significantly longer for vascular anastomosis.',
    relatedIds: ['right-kidney', 'ureters', 'spleen', 'pancreas-duodenum'],
    pinTier: 'primary',
    cameraPosition: [0.32, 0.27, -0.52],
    cameraTarget: [0.058, 0.246, 0.004],
    pinPosition: [0.095, 0.254, -0.025],
  },
  {
    id: 'ureters',
    name: 'Bilateral Ureters',
    latinName: 'Ureteres',
    system: 'urinary',
    region: 'Abdomen',
    summary:
      '25–30 cm retroperitoneal muscular conduits descending anterior to psoas major from each renal pelvis, crossing the pelvic brim over the common iliac bifurcation to pierce the bladder base obliquely.',
    function:
      'Active unidirectional peristaltic transport of urine from renal calyces to the bladder; oblique intramural tunnel creates a physiological flap valve preventing vesicoureteric reflux.',
    bloodSupply:
      'Segmental anastomotic plexuses: renal (upper), gonadal/aortic/common iliac (middle — medial supply), and superior/inferior vesical & uterine arteries (pelvic — lateral supply).',
    innervation:
      'Renal, aortic, and hypogastric autonomic plexuses; visceral pain afferents (T11–L2) mediate classic severe "loin-to-groin" renal colic.',
    keyRelations: [
      'Descends directly anterior to tips of lumbar transverse processes (radiologic KUB landmark) and psoas major, crossed anteriorly by gonadal vessels',
      'Crosses anteriorly over the bifurcation of the common iliac artery at the pelvic brim',
      '"Water under the bridge": In the pelvis, the ureter passes strictly INFERIOR to the uterine artery (females) or vas deferens (males)',
    ],
    clinicalLesions: [
      {
        title: 'Renal Colic — 3 Physiological Ureteric Constrictions',
        presentation:
          'Urinary calculi classically impact at: (1) Ureteropelvic junction (UPJ), (2) Pelvic brim / common iliac crossing, and (3) Ureterovesical junction (UVJ — narrowest site, causing urinary frequency/urgency).',
      },
      {
        title: 'Iatrogenic Ureteric Injury (Hysterectomy / Colectomy)',
        presentation:
          'Highest injury risk during uterine artery ligation ("water under the bridge") or infundibulopelvic ligament clamping at the pelvic brim.',
      },
    ],
    examPearl:
      'Remember the 3 sites of stone impaction: UPJ → Pelvic Brim (iliac crossing) → UVJ (narrowest). And "Water under the bridge" = Ureter runs UNDER the uterine artery / ductus deferens.',
    relatedIds: ['right-kidney', 'left-kidney', 'urinary-bladder', 'aorta'],
    pinTier: 'detail',
    cameraPosition: [0.24, 0.14, 0.56],
    cameraTarget: [0, 0.13, 0.032],
    pinPosition: [-0.056, 0.138, 0.058],
  },
  {
    id: 'urinary-bladder',
    name: 'Urinary Bladder',
    latinName: 'Vesica urinaria',
    system: 'urinary',
    region: 'Pelvis',
    summary:
      'Extraperitoneal fibromuscular detrusor reservoir resting directly behind the pubic symphysis inside the true pelvis, lined by transitional urothelium and anchored superiorly by the median umbilical ligament (urachus).',
    function:
      'Low-pressure compliant urine storage (~400–500 mL capacity) and coordinated voluntary micturition via pontine & sacral reflex arcs.',
    bloodSupply:
      'Superior and inferior vesical arteries (branches of anterior division of internal iliac artery; vaginal artery replaces inferior vesical in females); drains to vesical venous plexus → internal iliac veins.',
    innervation:
      'Parasympathetic pelvic splanchnics S2–S4 (detrusor contraction & internal sphincter relaxation); Sympathetic T11–L2 (storage/relaxation & internal sphincter tone); Pudendal nerve S2–S4 (voluntary external sphincter).',
    keyRelations: [
      'Anterior: Retropubic space of Retzius & pubic symphysis; rises superiorly into anterior abdominal wall when distended',
      'Posterior: Rectovesical pouch & seminal vesicles/rectum (males) or vesicouterine pouch & anterior uterus/vagina (females)',
      'Internal Trigone: Smooth triangular mucosa between the two ureteric orifices and internal urethral meatus (mesoderm-derived)',
    ],
    clinicalLesions: [
      {
        title: 'Extraperitoneal vs Intraperitoneal Bladder Rupture',
        presentation:
          'Pelvic fracture bony spicules cause extraperitoneal rupture (flame-shaped contrast in space of Retzius); blunt blow to a FULL bladder bursts the superior dome → intraperitoneal urine leak (surgical emergency).',
      },
      {
        title: 'Urachal Remnant Anomalies & Neurogenic Bladder',
        presentation:
          'Patent urachus causes urine leakage from the umbilicus; cauda equina / S2–S4 injury produces an areflexic flaccid overflow bladder.',
      },
    ],
    examPearl:
      'Because a distended bladder peels the parietal peritoneum upward off the anterior abdominal wall, an emergency suprapubic catheter can be inserted 2 cm above the pubic symphysis completely EXTRAPERITONEALLY.',
    relatedIds: ['ureters', 'pelvic-girdle', 'large-intestine', 'spinal-cord'],
    pinTier: 'primary',
    cameraPosition: [0.22, 0.04, 0.58],
    cameraTarget: [0, 0.008, 0.046],
    pinPosition: [0, 0.014, 0.092],
  },
];

/**
 * Backward-compatibility alias map so legacy MedChamp V2 flashcard deep links
 * (`?structure=right-lung`, `?structure=intestines`, `?structure=ureters-bladder`)
 * resolve cleanly to the new granular sub-organ catalog entries.
 */
export const LEGACY_STRUCTURE_ALIASES: Record<string, string> = {
  'right-lung': 'right-lung-superior',
  'left-lung': 'left-lung-superior',
  intestines: 'small-intestine',
  'ureters-bladder': 'urinary-bladder',
};

export function resolveCatalogStructureId(rawId: string): string {
  const clean = rawId.trim().toLowerCase();
  return LEGACY_STRUCTURE_ALIASES[clean] ?? clean;
}

export const ANATOMY_MAP: Record<string, AnatomyStructure> = ANATOMY_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, AnatomyStructure>
);
