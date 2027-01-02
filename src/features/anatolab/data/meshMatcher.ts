import { ANATOMY_CATALOG } from './anatomyCatalog';
import type { BodySystemId } from './systemsRegistry';

/**
 * Turns raw Blender / Z-Anatomy / BodyParts3D / NIH 3D mesh names like
 * "Frontal_lobe_L.001" or "Aorta_arch_geo" into clean anatomical labels.
 */
export function formatMeshDisplayName(rawName: string, fallbackIndex = 1): string {
  const cleaned = rawName
    .trim()
    .replace(/\.\d+$/, '') // Strip Blender .001 suffixes
    .replace(/(_mesh|_geo|_obj|_node|_primitive\d*|mesh_\d+)$/i, '')
    .replace(/[_\-.]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) {
    return `Anatomical Structure ${fallbackIndex}`;
  }

  return cleaned
    .split(' ')
    .map((word) => {
      const upper = word.toUpperCase();
      if (upper === 'L') return '(Left)';
      if (upper === 'R') return '(Right)';
      if (upper === 'CNS' || upper === 'SVC' || upper === 'IVC' || upper === 'CSF') return upper;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

interface AliasRule {
  pattern: RegExp;
  structureId: string;
}

/**
 * Ordered medical alias rules (specific before general) to match Z-Anatomy,
 * BodyParts3D, NIH 3D, and standard Latin/English mesh names to anatomyCatalog.ts.
 */
const ALIAS_RULES: AliasRule[] = [
  // Skeletal skull/bone overrides before brain lobes so "frontal_bone" maps to cranium
  { pattern: /\b(frontal|parietal|temporal|occipital|sphenoid|ethmoid|zygomatic|nasal|maxilla|mandib|crani|skull|calvaria|orbit)\w*\s*(bone|os\b|skull)/i, structureId: 'cranium' },
  { pattern: /\b(skull|cranium|mandible|maxilla|calvaria|sphenoid|ethmoid|zygomatic)\b/i, structureId: 'cranium' },

  // Nervous / CNS (13 detailed structures)
  { pattern: /\b(lateral\s*ventricle|ventricul\w*\s*lateral|choroid\s*plexus|third\s*ventricle|fourth\s*ventricle|csf)\b/i, structureId: 'lateral-ventricles' },
  { pattern: /\b(corpus\s*callosum|callosum|genu|splenium)\b/i, structureId: 'corpus-callosum' },
  { pattern: /\b(hippocamp|fornix|amygdala|parahippocamp|limbic|mammillary)\b/i, structureId: 'hippocampus' },
  { pattern: /\b(frontal\s*lobe|lobus\s*frontalis|precentral|broca|prefrontal|frontal\s*gyrus)\b/i, structureId: 'frontal-lobe' },
  { pattern: /\b(parietal\s*lobe|lobus\s*parietalis|postcentral|angular\s*gyrus|supramarginal)\b/i, structureId: 'parietal-lobe' },
  { pattern: /\b(temporal\s*lobe|lobus\s*temporalis|wernicke|heschl|uncus|temporal\s*gyrus)\b/i, structureId: 'temporal-lobe' },
  { pattern: /\b(occipital\s*lobe|lobus\s*occipitalis|calcarine|cuneus|lingual\s*gyrus)\b/i, structureId: 'occipital-lobe' },
  { pattern: /\b(cerebell|vermis|flocculonodular|tentorium)\b/i, structureId: 'cerebellum' },
  { pattern: /\b(midbrain|mesencephal|collicul|cerebral\s*peduncle|substantia\s*nigra|tectum|tegmentum)\b/i, structureId: 'midbrain' },
  { pattern: /\b(pons|pontine)\b/i, structureId: 'pons' },
  { pattern: /\b(medulla\s*oblongata|medulla\b|pyramid\w*|olivary)\b/i, structureId: 'medulla' },
  { pattern: /\b(spinal\s*cord|medulla\s*spinalis|cauda\s*equina|conus\s*medullaris)\b/i, structureId: 'spinal-cord' },
  { pattern: /\b(sciatic|ischiadic|tibial\s*nerve|fibular\s*nerve|peroneal\s*nerve|lumbosacral\s*plexus|femoral\s*nerve)\b/i, structureId: 'sciatic-nerve' },
  { pattern: /\b(brachial|plexus|median\s*nerve|radial\s*nerve|ulnar\s*nerve|axillary\s*nerve|nerve|nervus)\b/i, structureId: 'brachial-plexus' },
  // Broad cerebral cortex fallback
  { pattern: /\b(frontal)\b/i, structureId: 'frontal-lobe' },
  { pattern: /\b(parietal)\b/i, structureId: 'parietal-lobe' },
  { pattern: /\b(temporal)\b/i, structureId: 'temporal-lobe' },
  { pattern: /\b(occipital)\b/i, structureId: 'occipital-lobe' },
  { pattern: /\b(cerebrum|cerebral|hemisphere|brain|encephal)\b/i, structureId: 'frontal-lobe' },

  // Cardiovascular
  { pattern: /\b(heart|cor\b|myocard|pericard|atrium|ventricle|coronary|pulmonary\s*trunk)\b/i, structureId: 'heart' },
  { pattern: /\b(aort|carotid|subclavian|brachiocephalic\s*trunk|artery|arteria)\b/i, structureId: 'aorta' },
  { pattern: /\b(vena\s*cava|svc\b|ivc\b|jugular|azygos|vein|vena)\b/i, structureId: 'vena-cava' },

  // Respiratory
  { pattern: /\b(trachea|bronch|carina|larynx|cricoid|thyroid\s*cartilage)\b/i, structureId: 'trachea-bronchi' },
  { pattern: /\b(middle\s*lobe.*lung|lung.*middle\s*lobe|right\s*middle\s*lobe)\b/i, structureId: 'right-lung-middle' },
  { pattern: /\b(right.*inferior\s*lobe|inferior\s*lobe.*right|right\s*lower\s*lobe)\b/i, structureId: 'right-lung-inferior' },
  { pattern: /\b(right\s*lung|lung.*right|lung.*r\b|pulmo\s*dexter|right.*superior\s*lobe)\b/i, structureId: 'right-lung-superior' },
  { pattern: /\b(left.*inferior\s*lobe|inferior\s*lobe.*left|left\s*lower\s*lobe)\b/i, structureId: 'left-lung-inferior' },
  { pattern: /\b(left\s*lung|lung.*left|lung.*l\b|pulmo\s*sinister|lingula|cardiac\s*notch|left.*superior\s*lobe)\b/i, structureId: 'left-lung-superior' },
  { pattern: /\b(lung|pulmo)\b/i, structureId: 'right-lung-superior' },
  { pattern: /\b(diaphragm)\b/i, structureId: 'diaphragm' },

  // Digestive
  { pattern: /\b(oesophag|esophag)\b/i, structureId: 'oesophagus' },
  { pattern: /\b(gallbladder|vesica\s*biliaris|biliary|bile\s*duct|cystic\s*duct)\b/i, structureId: 'gallbladder-biliary' },
  { pattern: /\b(liver|hepar|hepatic|falciform)\b/i, structureId: 'liver' },
  { pattern: /\b(stomach|gaster|gastric|pylor|fundus)\b/i, structureId: 'stomach' },
  { pattern: /\b(pancrea|duoden|ampulla\s*of\s*vater)\b/i, structureId: 'pancreas-duodenum' },
  { pattern: /\b(spleen|splen|lien)\b/i, structureId: 'spleen' },
  { pattern: /\b(small\s*intestin|jejun|ileum|small\s*bowel)\b/i, structureId: 'small-intestine' },
  { pattern: /\b(large\s*intestin|colon|caecum|cecum|appendix|rectum|sigmoid|intestin|bowel)\b/i, structureId: 'large-intestine' },

  // Urinary
  { pattern: /\b(right\s*kidney|kidney.*right|kidney.*r\b|ren\s*dexter|right\s*adrenal)\b/i, structureId: 'right-kidney' },
  { pattern: /\b(left\s*kidney|kidney.*left|kidney.*l\b|ren\s*sinister|left\s*adrenal)\b/i, structureId: 'left-kidney' },
  { pattern: /\b(kidney|ren\b|renal|adrenal|suprarenal)\b/i, structureId: 'left-kidney' },
  { pattern: /\b(ureter)\b/i, structureId: 'ureters' },
  { pattern: /\b(bladder|vesica\s*urinaria|urethra|trigone)\b/i, structureId: 'urinary-bladder' },

  // Skeletal (post-cranial)
  { pattern: /\b(vertebr|spine|spinal\s*column|sacrum|coccyx|atlas|axis|disc)\b/i, structureId: 'vertebral-column' },
  { pattern: /\b(rib|costa|sternum|manubrium|xiphoid|thoracic\s*cage|ribcage)\b/i, structureId: 'thoracic-cage' },
  { pattern: /\b(pelvi|ilium|ischium|pubis|acetabul|hip\s*bone|innominate)\b/i, structureId: 'pelvic-girdle' },
  { pattern: /\b(clavicle|scapula|humerus|radius|ulna|carpal|metacarpal|phalang\w*.*hand)\b/i, structureId: 'upper-limb-bones' },
  { pattern: /\b(femur|patella|tibia|fibula|tarsal|metatarsal|calcaneus|talus)\b/i, structureId: 'lower-limb-bones' },

  // Muscular
  { pattern: /\b(pectoralis)\b/i, structureId: 'pectoralis-major' },
  { pattern: /\b(deltoid|biceps\s*brachii|triceps|brachialis|supraspinatus|infraspinatus|forearm)\b/i, structureId: 'deltoid-arm-muscles' },
  { pattern: /\b(rectus\s*abdominis|external\s*oblique|internal\s*oblique|transversus\s*abdominis|linea\s*alba)\b/i, structureId: 'rectus-abdominis' },
  { pattern: /\b(quadriceps|vastus|rectus\s*femoris|sartorius|hamstring|gastrocnemius|soleus|gluteus)\b/i, structureId: 'quadriceps-femoris' },
];

/**
 * Matches a GLB mesh name (exact or fuzzy) against `ANATOMY_CATALOG`.
 * Returns the matched catalog structure ID, or `null` if it's an unmapped custom mesh.
 */
export function matchMeshToCatalog(
  rawName: string,
  hintSystem?: BodySystemId
): string | null {
  const normalized = rawName
    .trim()
    .toLowerCase()
    .replace(/\.\d+$/, '')
    .replace(/[_\-.]+/g, ' ')
    .replace(/\s+/g, ' ');

  if (!normalized) return null;

  const slug = normalized.replace(/\s+/g, '-');

  // 1. Exact ID or name/Latin name match
  for (const item of ANATOMY_CATALOG) {
    if (
      item.id === slug ||
      item.name.toLowerCase() === normalized ||
      item.latinName.toLowerCase() === normalized
    ) {
      return item.id;
    }
  }

  // 2. Substring match on catalog names (preferring matching system if hint provided)
  const orderedCatalog = hintSystem
    ? [
        ...ANATOMY_CATALOG.filter((i) => i.system === hintSystem),
        ...ANATOMY_CATALOG.filter((i) => i.system !== hintSystem),
      ]
    : ANATOMY_CATALOG;

  for (const item of orderedCatalog) {
    const cleanName = item.name.toLowerCase().replace(/\s*\(.*?\)\s*/g, '').trim();
    if (cleanName.length >= 4 && normalized.includes(cleanName)) {
      return item.id;
    }
  }

  // 3. Medical alias / Z-Anatomy / BodyParts3D keyword regex match
  for (const rule of ALIAS_RULES) {
    if (rule.pattern.test(normalized)) {
      return rule.structureId;
    }
  }

  return null;
}
