export interface ParsedZAnatomyName {
  rawName: string;
  label: string;
  baseName: string;
  side: 'left' | 'right' | 'median';
}

const UPPERCASE_TOKENS = new Set([
  'CNS',
  'PNS',
  'SVC',
  'IVC',
  'CSF',
  'LAD',
  'RCA',
  'LCX',
  'ACA',
  'MCA',
  'PCA',
  'PICA',
  'AICA',
  'SCA',
  'ICA',
  'ECA',
  'SMA',
  'IMA',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'C1',
  'C2',
  'C3',
  'C4',
  'C5',
  'C6',
  'C7',
  'T1',
  'T2',
  'T3',
  'T4',
  'T5',
  'T6',
  'T7',
  'T8',
  'T9',
  'T10',
  'T11',
  'T12',
  'L1',
  'L2',
  'L3',
  'L4',
  'L5',
  'S1',
  'S2',
  'S3',
  'S4',
  'S5',
  'M1',
  'M2',
  'M3',
  'M4',
  'A1',
  'A2',
  'P1',
  'P2',
]);

const LOWERCASE_CONNECTORS = new Set(['of', 'and', 'the', 'to', 'in', 'for', 'et', 'de', 'du']);

/**
 * Resolves the unsanitized glTF node name for a Three.js Mesh, prioritizing
 * `obj.userData.name` (single-primitive node) and `obj.parent.userData.name`
 * (multi-primitive node group created by Three.js GLTFLoader, which strips dots
 * from child primitive names like "Radius.r" -> "Radiusr_1").
 */
export function resolveOriginalMeshName(obj: {
  name?: string;
  userData?: Record<string, unknown>;
  parent?: { name?: string; userData?: Record<string, unknown> } | null;
} | null): string {
  if (!obj) return '';
  if (typeof obj.userData?.name === 'string' && obj.userData.name.trim()) {
    return obj.userData.name.trim();
  }
  if (typeof obj.parent?.userData?.name === 'string' && obj.parent.userData.name.trim()) {
    return obj.parent.userData.name.trim();
  }
  if (typeof obj.name === 'string' && obj.name.trim()) {
    return obj.name.trim();
  }
  if (typeof obj.parent?.name === 'string' && obj.parent.name.trim()) {
    return obj.parent.name.trim();
  }
  return '';
}

/**
 * Smart Z-Anatomy / BodyParts3D mesh name parser.
 * Transforms raw glTF mesh names like:
 * - "Humerus.r"         -> "Right Humerus"
 * - "Radius.r"          -> "Right Radius"
 * - "Biceps_brachii.l"  -> "Left Biceps Brachii"
 * - "Thoracic_aorta"    -> "Thoracic Aorta"
 * - "(Ulnar recurrent artery).r" -> "Right Ulnar Recurrent Artery"
 * - "M._pectoralis_major.l.001" -> "Left Pectoralis Major"
 */
export function parseZAnatomyMeshName(
  rawName: string,
  fallbackIndex = 1
): ParsedZAnatomyName {
  let working = rawName.trim();

  // Strip Blender numeric suffixes like .001, .002 and GLTFLoader primitive suffixes like _1, _2
  working = working.replace(/\.\d+$/, '');
  working = working.replace(/(_mesh|_geo|_obj|_node|_primitive\d*|mesh_\d+)$/i, '');
  working = working.replace(/_\d+$/, '');

  // Detect laterality suffix (.r, .l, _r, _l, -r, -l, _right, _left)
  let side: 'left' | 'right' | 'median' = 'median';

  if (/[._\-\s](r|right)$/i.test(working)) {
    side = 'right';
    working = working.replace(/[._\-\s](r|right)$/i, '');
  } else if (/[._\-\s](l|left)$/i.test(working)) {
    side = 'left';
    working = working.replace(/[._\-\s](l|left)$/i, '');
  } else if (/^(right)[._\-\s]+/i.test(working)) {
    side = 'right';
    working = working.replace(/^(right)[._\-\s]+/i, '');
  } else if (/^(left)[._\-\s]+/i.test(working)) {
    side = 'left';
    working = working.replace(/^(left)[._\-\s]+/i, '');
  }

  // Strip stray outer parentheses like "(Ulnar recurrent artery)"
  if (working.startsWith('(') && working.endsWith(')')) {
    working = working.slice(1, -1).trim();
  }

  // Strip Latin prefix abbreviations like "M. ", "A. ", "V. ", "N. ", "Os "
  working = working.replace(/^(m|a|v|n|lig)\.[_\s]*/i, '');

  // Convert underscores, hyphens, dots & camelCase to clean spaces
  working = working
    .replace(/[_\-.]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();

  if (!working) {
    return {
      rawName,
      baseName: `Anatomical Structure ${fallbackIndex}`,
      label: `Anatomical Structure ${fallbackIndex}`,
      side,
    };
  }

  const words = working.split(' ').map((word, idx) => {
    const parenMatch = word.match(/^\((.+)\)$/);
    if (parenMatch) {
      const inner = parenMatch[1].toUpperCase();
      return UPPERCASE_TOKENS.has(inner) ? `(${inner})` : `(${parenMatch[1]})`;
    }
    const upper = word.toUpperCase();
    if (UPPERCASE_TOKENS.has(upper)) return upper;
    const lower = word.toLowerCase();
    if (idx > 0 && LOWERCASE_CONNECTORS.has(lower)) return lower;
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  });

  const baseName = words.join(' ');
  const label =
    side === 'left'
      ? `Left ${baseName}`
      : side === 'right'
        ? `Right ${baseName}`
        : baseName;

  return {
    rawName,
    baseName,
    label,
    side,
  };
}
