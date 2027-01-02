import { ANATOMY_CATALOG, type AnatomyStructure } from './anatomyCatalog';
import { BODY_SYSTEM_MAP, type BodySystemId } from './systemsRegistry';

export type OspeDrillMode = 'find-3d' | 'pinned-sbaq';
export type OspeSystemFilter = 'all' | BodySystemId;

export interface OspeQuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface OspeQuestion {
  id: string;
  index: number;
  structureId: string;
  drillMode: OspeDrillMode;
  category: 'Clinical Lesion' | 'Blood Supply' | 'Function';
  prompt: string;
  hint: string;
  options?: OspeQuestionOption[];
  rationale: string;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const GENERIC_ANATOMY_WORDS = new Set([
  'left',
  'right',
  'upper',
  'lower',
  'superior',
  'inferior',
  'middle',
  'anterior',
  'posterior',
  'lateral',
  'medial',
  'major',
  'minor',
  'main',
  'primary',
  'common',
  'thoracic',
  'abdominal',
  'pelvic',
  'bilateral',
  'lobe',
  'bones',
  'bone',
  'muscles',
  'muscle',
  'nerve',
  'nerves',
  'artery',
  'arterial',
  'vein',
  'gland',
  'tree',
  'wall',
  'limb',
  'skeleton',
  'system',
  'duct',
  'girdle',
  'cage',
  'column',
  'cord',
  'plexus',
  'loop',
  'small',
  'large',
]);

function scrubStructureName(text: string, structure: AnatomyStructure): string {
  const shortName = structure.name.replace(/\s*\(.*?\)\s*/g, '').trim();
  const subParts = shortName
    .split(/[—–\-&/,]+/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 4 && !GENERIC_ANATOMY_WORDS.has(p.toLowerCase()));

  // Also scrub distinctive standalone organ nouns (e.g., "bladder", "kidney", "stomach", "spleen")
  const distinctiveWords = shortName
    .split(/[\s—–\-&/,]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 5 && !GENERIC_ANATOMY_WORDS.has(w.toLowerCase()));

  const candidates = Array.from(
    new Set([structure.name, shortName, structure.latinName, ...subParts, ...distinctiveWords])
  )
    .filter((s) => s.length >= 4)
    .sort((a, b) => b.length - a.length);

  let out = text;
  for (const term of candidates) {
    const rx = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'gi');
    out = out.replace(rx, 'this structure');
  }
  return out.replace(/\bthis structure(\s+this structure)+/gi, 'this structure');
}

function truncateClean(text: string, maxLen = 132): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s]+$/, '')}...`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(
  target: AnatomyStructure,
  pool: AnatomyStructure[],
  count: number
): AnatomyStructure[] {
  const sameSystem = shuffle(
    pool.filter((s) => s.id !== target.id && s.system === target.system)
  );
  const sameRegion = shuffle(
    ANATOMY_CATALOG.filter(
      (s) => s.id !== target.id && s.system !== target.system && s.region === target.region
    )
  );
  const otherSystems = shuffle(
    ANATOMY_CATALOG.filter(
      (s) => s.id !== target.id && s.system !== target.system && s.region !== target.region
    )
  );
  return [...sameSystem, ...sameRegion, ...otherSystems].slice(0, count);
}

/**
 * Generates a shuffled station of MBBS 3D OSPE questions for either
 * 'find-3d' (click matching 3D organ) or 'pinned-sbaq' (4-option SBAQ on a pinned organ).
 */
export function generateOspeQuestions(
  drillMode: OspeDrillMode,
  filter: OspeSystemFilter,
  count = 6
): OspeQuestion[] {
  const pool =
    filter === 'all'
      ? ANATOMY_CATALOG
      : ANATOMY_CATALOG.filter((s) => s.system === filter);

  const selected = shuffle(pool).slice(0, Math.min(count, pool.length));

  return selected.map((structure, idx) => {
    const mod = idx % 3;
    const lesion = structure.clinicalLesions[0];

    if (drillMode === 'find-3d') {
      let category: OspeQuestion['category'];
      let prompt: string;

      if (mod === 0 && lesion) {
        category = 'Clinical Lesion';
        prompt = `Locate and click the 3D structure implicated in: ${scrubStructureName(
          lesion.presentation,
          structure
        )}`;
      } else if (mod === 1) {
        category = 'Blood Supply';
        prompt = `Locate and click the 3D structure supplied by: ${scrubStructureName(
          structure.bloodSupply,
          structure
        )}`;
      } else {
        category = 'Function';
        prompt = `Locate and click the 3D structure responsible for: ${scrubStructureName(
          structure.function,
          structure
        )}`;
      }

      const hint = `${BODY_SYSTEM_MAP[structure.system].name} · ${structure.region}${
        structure.isDeepStructure ? ' (Deep structure — enable X-Ray Mode to see inside!)' : ''
      }`;

      const rationale = lesion
        ? `${structure.name} (${structure.latinName}): ${lesion.title} — ${lesion.presentation} Pearl: ${structure.examPearl}`
        : `${structure.name} (${structure.latinName}): ${structure.summary} Pearl: ${structure.examPearl}`;

      return {
        id: `ospe-${idx}-${structure.id}`,
        index: idx,
        structureId: structure.id,
        drillMode,
        category,
        prompt,
        hint,
        rationale,
      };
    }

    // Pinned Spotter (SBAQ — 4 options)
    const distractors = pickDistractors(structure, pool, 3);
    let category: OspeQuestion['category'];
    let prompt: string;
    let rawOptions: OspeQuestionOption[];

    if (mod === 0 && lesion) {
      category = 'Clinical Lesion';
      prompt = `Inspect PIN #${idx + 1} in 3D. Which classic clinical syndrome or presentation is most characteristic of a lesion here?`;
      rawOptions = [
        {
          id: structure.id,
          label: truncateClean(`${lesion.title}: ${lesion.presentation}`, 128),
          isCorrect: true,
        },
        ...distractors.map((d) => {
          const dLesion = d.clinicalLesions[0];
          return {
            id: d.id,
            label: truncateClean(
              dLesion ? `${dLesion.title}: ${dLesion.presentation}` : d.summary,
              128
            ),
            isCorrect: false,
          };
        }),
      ];
    } else if (mod === 1) {
      category = 'Blood Supply';
      prompt = `Inspect PIN #${idx + 1} in 3D. Which statement best describes the primary blood supply of this pinned structure?`;
      rawOptions = [
        {
          id: structure.id,
          label: truncateClean(scrubStructureName(structure.bloodSupply, structure), 128),
          isCorrect: true,
        },
        ...distractors.map((d) => ({
          id: d.id,
          label: truncateClean(scrubStructureName(d.bloodSupply, d), 128),
          isCorrect: false,
        })),
      ];
    } else {
      category = 'Function';
      prompt = `Inspect PIN #${idx + 1} in 3D. What is the primary physiological function of this pinned structure?`;
      rawOptions = [
        {
          id: structure.id,
          label: truncateClean(scrubStructureName(structure.function, structure), 128),
          isCorrect: true,
        },
        ...distractors.map((d) => ({
          id: d.id,
          label: truncateClean(scrubStructureName(d.function, d), 128),
          isCorrect: false,
        })),
      ];
    }

    const hint = `${BODY_SYSTEM_MAP[structure.system].name} · ${structure.region}`;
    const rationale = `Pinned structure: ${structure.name} (${structure.latinName}). ${
      category === 'Blood Supply'
        ? structure.bloodSupply
        : category === 'Function'
          ? structure.function
          : lesion
            ? `${lesion.title} — ${lesion.presentation}`
            : structure.summary
    } Exam Pearl: ${structure.examPearl}`;

    return {
      id: `ospe-${idx}-${structure.id}`,
      index: idx,
      structureId: structure.id,
      drillMode,
      category,
      prompt,
      hint,
      options: shuffle(rawOptions),
      rationale,
    };
  });
}
