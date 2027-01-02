export type BodySystemId =
  | 'skeletal'
  | 'muscular'
  | 'cardiovascular'
  | 'respiratory'
  | 'digestive'
  | 'urinary'
  | 'nervous';

export type ViewPresetId = 'full-body' | 'head-brain' | 'thorax' | 'abdomen';

export interface SystemModelSource {
  /** 'procedural' uses built-in starter assembly; swap to 'glb' or drop a file in public/models/ to load real Z-Anatomy / BodyParts3D / NIH 3D meshes 1-for-1 */
  type: 'procedural' | 'glb';
  glbUrl?: string;
  attribution?: string;
  /** Target normalized maximum bounding dimension in world units */
  targetSize?: number;
  /** World-space anchor center after auto-centering & normalizing scale */
  anchorOffset?: [number, number, number];
  scale?: [number, number, number];
  offset?: [number, number, number];
}

export interface SystemDefinition {
  id: BodySystemId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  glowColor: string;
  defaultVisible: boolean;
  defaultOpacity: number;
  /** Optional pluggable .glb asset path in public/models/ (e.g. /models/skeletal.glb) */
  glbPath?: string;
  modelSource: SystemModelSource;
}

export interface CameraPreset {
  id: ViewPresetId;
  label: string;
  shortLabel: string;
  position: [number, number, number];
  target: [number, number, number];
}

/**
 * Standard anatomical order with equal visual priority across all 7 body systems.
 */
export const BODY_SYSTEMS: SystemDefinition[] = [
  {
    id: 'skeletal',
    name: 'Skeletal',
    shortName: 'Skeletal',
    description: 'Cranium, vertebral column, thoracic cage, pelvis & appendicular bones',
    color: '#E5DFD3',
    glowColor: '#F5EFE4',
    defaultVisible: true,
    defaultOpacity: 0.78,
    glbPath: '/models/skeletal.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'muscular',
    name: 'Muscular',
    shortName: 'Muscular',
    description: 'Major superficial skeletal muscle groups of thorax, abdomen & limbs',
    color: '#C85A53',
    glowColor: '#E8746D',
    defaultVisible: false,
    defaultOpacity: 0.9,
    glbPath: '/models/muscular.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular',
    shortName: 'CVS',
    description: 'Four-chambered heart, thoracic/abdominal aorta & caval venous return',
    color: '#DC2626',
    glowColor: '#F87171',
    defaultVisible: true,
    defaultOpacity: 1,
    glbPath: '/models/cardiovascular.glb',
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'respiratory',
    name: 'Respiratory',
    shortName: 'Resp',
    description: 'Larynx, trachea, bronchi, 5 distinct pulmonary lobes & diaphragm',
    color: '#EC8FA3',
    glowColor: '#F7B2C2',
    defaultVisible: true,
    defaultOpacity: 0.85,
    // Drop /models/respiratory.glb + register in manifest.json to swap 1-for-1 with real meshes
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'digestive',
    name: 'Digestive',
    shortName: 'GIT',
    description: 'Oesophagus, liver, gallbladder, stomach, pancreas, spleen & intestines',
    color: '#B4653F',
    glowColor: '#D9855C',
    defaultVisible: true,
    defaultOpacity: 0.95,
    // Drop /models/digestive.glb + register in manifest.json to swap 1-for-1 with real meshes
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'urinary',
    name: 'Urinary',
    shortName: 'URS',
    description: 'Retroperitoneal kidneys, adrenals, bilateral ureters & urinary bladder',
    color: '#93513D',
    glowColor: '#C2745D',
    defaultVisible: true,
    defaultOpacity: 0.95,
    // Drop /models/urinary.glb + register in manifest.json to swap 1-for-1 with real meshes
    modelSource: {
      type: 'procedural',
    },
  },
  {
    id: 'nervous',
    name: 'Nervous',
    shortName: 'Nervous',
    description: 'Brain, cranial nerves (I–XII), spinal cord, cauda equina & nerve plexuses',
    color: '#F59E0B',
    glowColor: '#FBBF24',
    defaultVisible: true,
    defaultOpacity: 0.95,
    glbPath: '/models/brain.glb',
    modelSource: {
      type: 'glb',
      glbUrl: '/models/brain.glb',
      attribution: 'Z-Anatomy / BodyParts3D (DBCLS), CC BY-SA 4.0',
    },
  },
];

export const BODY_SYSTEM_MAP: Record<BodySystemId, SystemDefinition> = BODY_SYSTEMS.reduce(
  (acc, sys) => {
    acc[sys.id] = sys;
    return acc;
  },
  {} as Record<BodySystemId, SystemDefinition>
);

export const CAMERA_PRESETS: Record<ViewPresetId, CameraPreset> = {
  'full-body': {
    id: 'full-body',
    label: 'Full Body',
    shortLabel: 'Full',
    position: [0, 0.06, 3.12],
    target: [0, 0.04, 0],
  },
  'head-brain': {
    id: 'head-brain',
    label: 'Head & Neck',
    shortLabel: 'Head',
    position: [0.34, 0.78, 0.56],
    target: [0, 0.72, 0],
  },
  thorax: {
    id: 'thorax',
    label: 'Thorax',
    shortLabel: 'Thorax',
    position: [0.22, 0.46, 0.82],
    target: [0, 0.43, 0.02],
  },
  abdomen: {
    id: 'abdomen',
    label: 'Abdomen & Pelvis',
    shortLabel: 'Abdomen',
    position: [0.22, 0.22, 0.84],
    target: [0, 0.19, 0.03],
  },
};

export const CAMERA_PRESET_LIST: CameraPreset[] = [
  CAMERA_PRESETS['full-body'],
  CAMERA_PRESETS['head-brain'],
  CAMERA_PRESETS['thorax'],
  CAMERA_PRESETS['abdomen'],
];
