export type RawBrainCategory =
  | 'cortex'
  | 'cranial_nerves'
  | 'brainstem'
  | 'tracts'
  | 'diencephalon'
  | 'arteries'
  | 'white_matter'
  | 'veins_sinuses'
  | 'cerebellum'
  | 'deep_grey'
  | 'ventricles'
  | 'meninges_dura';

export type NeuroSubLayerId =
  | 'cortex'
  | 'tracts'
  | 'deep_nuclei'
  | 'ventricles'
  | 'brainstem_cerebellum'
  | 'arteries'
  | 'veins_sinuses'
  | 'cranial_nerves'
  | 'meninges_dura';

export type HemisphereFilter = 'both' | 'left' | 'right';

export interface BrainManifestNode {
  id: number;
  name: string;
  label: string;
  category: RawBrainCategory;
  side: 'left' | 'right' | 'median';
  region: string;
  core: boolean;
  ta2: string[];
  source: string;
  parent?: string;
  decussation?: string;
}

export interface BrainManifestFile {
  nodes: BrainManifestNode[];
  categories: Record<string, { label: string; count: number }>;
}

export interface NeuroSubLayerDef {
  id: NeuroSubLayerId;
  label: string;
  shortLabel: string;
  color: string;
  rawCategories: RawBrainCategory[];
  defaultVisible: boolean;
}

export const NEURO_SUBLAYERS: NeuroSubLayerDef[] = [
  {
    id: 'cortex',
    label: 'Cortex (Sulci & Gyri)',
    shortLabel: 'Cortex',
    color: '#E6A993',
    rawCategories: ['cortex'],
    defaultVisible: true,
  },
  {
    id: 'tracts',
    label: 'White-Matter Tracts',
    shortLabel: 'Tracts',
    color: '#F6E0B5',
    rawCategories: ['tracts', 'white_matter'],
    defaultVisible: true,
  },
  {
    id: 'deep_nuclei',
    label: 'Deep Nuclei / Basal Ganglia',
    shortLabel: 'Deep Nuclei',
    color: '#D97757',
    rawCategories: ['deep_grey', 'diencephalon'],
    defaultVisible: true,
  },
  {
    id: 'ventricles',
    label: 'Ventricles (CSF)',
    shortLabel: 'Ventricles',
    color: '#38BDF8',
    rawCategories: ['ventricles'],
    defaultVisible: true,
  },
  {
    id: 'brainstem_cerebellum',
    label: 'Brainstem & Cerebellum',
    shortLabel: 'Brainstem',
    color: '#C99684',
    rawCategories: ['brainstem', 'cerebellum'],
    defaultVisible: true,
  },
  {
    id: 'arteries',
    label: 'Arteries (Circle of Willis)',
    shortLabel: 'Arteries',
    color: '#EF4444',
    rawCategories: ['arteries'],
    defaultVisible: true,
  },
  {
    id: 'veins_sinuses',
    label: 'Venous Sinuses',
    shortLabel: 'Venous',
    color: '#3B82F6',
    rawCategories: ['veins_sinuses'],
    defaultVisible: true,
  },
  {
    id: 'cranial_nerves',
    label: 'Cranial Nerves (I–XII)',
    shortLabel: 'Cranial N.',
    color: '#FBBF24',
    rawCategories: ['cranial_nerves'],
    defaultVisible: true,
  },
  {
    id: 'meninges_dura',
    label: 'Meninges (Falx & Tentorium)',
    shortLabel: 'Meninges',
    color: '#A78BFA',
    rawCategories: ['meninges_dura'],
    defaultVisible: false,
  },
];

export const RAW_CAT_TO_SUBLAYER: Record<RawBrainCategory, NeuroSubLayerId> = {
  cortex: 'cortex',
  tracts: 'tracts',
  white_matter: 'tracts',
  deep_grey: 'deep_nuclei',
  diencephalon: 'deep_nuclei',
  ventricles: 'ventricles',
  brainstem: 'brainstem_cerebellum',
  cerebellum: 'brainstem_cerebellum',
  arteries: 'arteries',
  veins_sinuses: 'veins_sinuses',
  cranial_nerves: 'cranial_nerves',
  meninges_dura: 'meninges_dura',
};

export function formatSideLabel(side: 'left' | 'right' | 'median' | string | undefined): string {
  if (side === 'left') return 'Left';
  if (side === 'right') return 'Right';
  return 'Median';
}

/**
 * Cleans the raw TA2 hierarchy array (stripping internal Blender collection names
 * like "Scene Collection", "Bonus collection", "Main divisions") into an authoritative
 * anatomical hierarchy path.
 */
export function formatTa2Path(ta2: string[] | undefined): string[] {
  if (!ta2 || ta2.length === 0) return [];
  const skip = new Set([
    'scene collection',
    'bonus collection',
    'main divisions',
    'regions of human body',
  ]);
  return ta2.filter((item) => !skip.has(item.trim().toLowerCase()));
}

/**
 * Builds a clean initial visibility map for all 9 neuroanatomy sub-layers.
 */
export function buildInitialNeuroSubLayers(): Record<NeuroSubLayerId, boolean> {
  const map = {} as Record<NeuroSubLayerId, boolean>;
  for (const def of NEURO_SUBLAYERS) {
    map[def.id] = def.defaultVisible;
  }
  return map;
}
