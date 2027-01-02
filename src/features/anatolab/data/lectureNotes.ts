import { ANATOMY_CATALOG, ANATOMY_MAP, type AnatomyStructure } from './anatomyCatalog';
import {
  formatSideLabel,
  formatTa2Path,
  NEURO_SUBLAYERS,
  RAW_CAT_TO_SUBLAYER,
  type BrainManifestNode,
} from './brainManifest';
import { matchMeshToCatalog } from './meshMatcher';
import { BODY_SYSTEM_MAP, type BodySystemId } from './systemsRegistry';
import type {
  DiscoveredSystemMesh,
  UnmappedMeshSelection,
} from '../store/useAnatoLabStore';

export interface LectureNoteField {
  label: string;
  value: string;
}

export interface LectureNoteEntry {
  name: string;
  aliases?: string[];
  system: string;
  region?: string;
  fields: LectureNoteField[];
  clinicalCorrelate?: string;
  ospePearl?: string;
  regionalRelations?: string;
  nearby?: string[];
  lectureSource?: string;
}

export type ResolvedAtlasTarget =
  | { kind: 'catalog'; structureId: string; color: string }
  | { kind: 'brain'; node: BrainManifestNode; matchedCatalogId: string | null; color: string }
  | { kind: 'system-mesh'; mesh: DiscoveredSystemMesh; color: string };

export interface StudyGuideNearbyItem {
  label: string;
  target: ResolvedAtlasTarget | null;
  color?: string;
}

export interface StudyGuideCardData {
  title: string;
  subtitle?: string;
  systemPill: string;
  systemColor: string;
  sideBadge?: string;
  ta2Path?: string[];
  fields: LectureNoteField[];
  clinicalCorrelate?: string;
  clinicalLesionsFallback?: { title: string; presentation: string }[];
  ospePearl?: string;
  regionalRelations?: string;
  nearby: StudyGuideNearbyItem[];
  lectureSource?: string;
  matchedFromLectureNotes: boolean;
  deepLinkStructureId?: string;
  rawMeshId?: string;
  isUnmappedFallback?: boolean;
}

export const CUSTOM_LECTURE_NOTES_STORAGE_KEY = 'anatolab_custom_lecture_notes_v1';

const SYSTEM_SHORT_PILL: Record<BodySystemId, string> = {
  nervous: 'CNS',
  cardiovascular: 'CVS',
  respiratory: 'Resp',
  digestive: 'GIT',
  urinary: 'URS',
  skeletal: 'Skeletal',
  muscular: 'Muscular',
};

const SUBLAYER_COLORS: Record<string, string> = NEURO_SUBLAYERS.reduce(
  (acc, def) => {
    acc[def.id] = def.color;
    return acc;
  },
  {} as Record<string, string>
);

function mapSystemTextToShortPill(rawSystem: string | undefined): {
  short: string;
  color: string;
} {
  const s = (rawSystem ?? '').trim().toLowerCase();
  if (s.includes('nerv') || s.includes('cns') || s.includes('brain') || s.includes('neuro')) {
    return { short: 'CNS', color: BODY_SYSTEM_MAP.nervous.color };
  }
  if (s.includes('cardio') || s.includes('cvs') || s.includes('heart') || s.includes('vasc')) {
    return { short: 'CVS', color: BODY_SYSTEM_MAP.cardiovascular.color };
  }
  if (s.includes('resp') || s.includes('lung') || s.includes('pulm')) {
    return { short: 'Resp', color: BODY_SYSTEM_MAP.respiratory.color };
  }
  if (s.includes('digest') || s.includes('git') || s.includes('gi') || s.includes('gastro')) {
    return { short: 'GIT', color: BODY_SYSTEM_MAP.digestive.color };
  }
  if (s.includes('urin') || s.includes('renal') || s.includes('urs')) {
    return { short: 'URS', color: BODY_SYSTEM_MAP.urinary.color };
  }
  if (s.includes('musculoskelet')) {
    return { short: 'MSK', color: BODY_SYSTEM_MAP.skeletal.color };
  }
  if (s.includes('skelet') || s.includes('bone') || s.includes('osteo') || s.includes('msk')) {
    return { short: 'Skeletal', color: BODY_SYSTEM_MAP.skeletal.color };
  }
  if (s.includes('musc')) {
    return { short: 'Muscular', color: BODY_SYSTEM_MAP.muscular.color };
  }
  return { short: rawSystem?.trim() || 'Atlas', color: '#4F86E8' };
}

export function normalizeAnatomyTerm(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\.\d+$/, '')
    .replace(/[._-](l|r)$/i, '')
    .replace(/\((left|right|l|r)\)/gi, ' ')
    .replace(/[_\-.]+/g, ' ')
    .replace(/^(left|right)\s+/i, '')
    .replace(/\s+(left|right)$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripParentheticals(raw: string): string {
  return raw
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function singularizeAnatomyTerm(term: string): string {
  return term
    .replace(/\barteries\b/g, 'artery')
    .replace(/\bveins\b/g, 'vein')
    .replace(/\bnerves\b/g, 'nerve')
    .replace(/\bmuscles\b/g, 'muscle')
    .replace(/\bbones\b/g, 'bone')
    .replace(/\blobes\b/g, 'lobe')
    .replace(/\bgyri\b/g, 'gyrus')
    .replace(/\bsulci\b/g, 'sulcus')
    .replace(/\bventricles\b/g, 'ventricle')
    .replace(/\btracts\b/g, 'tract')
    .replace(/\bureters\b/g, 'ureter')
    .replace(/\bvertebrae\b/g, 'vertebra')
    .replace(/\blungs\b/g, 'lung')
    .replace(/\bkidneys\b/g, 'kidney')
    .replace(/\bcartilages\b/g, 'cartilage');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholePhrase(haystack: string, needle: string): boolean {
  if (needle.length < 5 || !haystack) return false;
  const re = new RegExp(`\\b${escapeRegExp(needle)}\\b`, 'i');
  return re.test(haystack);
}

function cleanOptionalString(val: unknown): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function parseLectureNotesJson(raw: unknown): {
  notes: LectureNoteEntry[];
  error?: string;
} {
  let list: unknown = raw;
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if (Array.isArray(obj.notes)) {
      list = obj.notes;
    }
  }

  if (!Array.isArray(list)) {
    return {
      notes: [],
      error: 'Expected a JSON array of lecture note entries (or an object with a "notes" array).',
    };
  }

  const parsed: LectureNoteEntry[] = [];
  for (const item of list) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const name = cleanOptionalString(obj.name);
    if (!name) continue;

    const system = cleanOptionalString(obj.system) ?? 'Atlas';
    const region = cleanOptionalString(obj.region);
    const aliases = Array.isArray(obj.aliases)
      ? obj.aliases
          .map((a) => cleanOptionalString(a))
          .filter((a): a is string => Boolean(a))
      : undefined;

    const fields: LectureNoteField[] = Array.isArray(obj.fields)
      ? obj.fields
          .map((f) => {
            if (!f || typeof f !== 'object') return null;
            const rec = f as Record<string, unknown>;
            const label = cleanOptionalString(rec.label);
            const value = cleanOptionalString(rec.value);
            if (!label || !value) return null;
            return { label, value };
          })
          .filter((f): f is LectureNoteField => f !== null)
      : [];

    const nearby = Array.isArray(obj.nearby)
      ? obj.nearby
          .map((n) => cleanOptionalString(n))
          .filter((n): n is string => Boolean(n))
      : undefined;

    parsed.push({
      name,
      aliases: aliases && aliases.length > 0 ? aliases : undefined,
      system,
      region,
      fields,
      clinicalCorrelate: cleanOptionalString(obj.clinicalCorrelate),
      ospePearl: cleanOptionalString(obj.ospePearl),
      regionalRelations: cleanOptionalString(obj.regionalRelations),
      nearby: nearby && nearby.length > 0 ? nearby : undefined,
      lectureSource: cleanOptionalString(obj.lectureSource),
    });
  }

  if (parsed.length === 0) {
    return {
      notes: [],
      error: 'No valid lecture note entries found. Each entry needs a non-empty "name" field.',
    };
  }

  return { notes: parsed };
}

export function mergeLectureNotes(
  base: LectureNoteEntry[],
  overrides: LectureNoteEntry[]
): LectureNoteEntry[] {
  const byKey = new Map<string, LectureNoteEntry>();
  for (const entry of base) {
    byKey.set(normalizeAnatomyTerm(entry.name), entry);
  }
  for (const entry of overrides) {
    byKey.set(normalizeAnatomyTerm(entry.name), entry);
  }
  return Array.from(byKey.values());
}

export function loadStoredCustomLectureNotes(): LectureNoteEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CUSTOM_LECTURE_NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = parseLectureNotesJson(JSON.parse(raw));
    return parsed.error ? [] : parsed.notes;
  } catch {
    return [];
  }
}

export function persistCustomLectureNotes(notes: LectureNoteEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (notes.length === 0) {
      localStorage.removeItem(CUSTOM_LECTURE_NOTES_STORAGE_KEY);
    } else {
      localStorage.setItem(CUSTOM_LECTURE_NOTES_STORAGE_KEY, JSON.stringify(notes));
    }
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

interface LectureMatchResult {
  note: LectureNoteEntry;
  matchedByAlias: boolean;
  exactNameMatch: boolean;
  matchedTerm: string;
}

function getNoteTerms(note: LectureNoteEntry): { term: string; isAlias: boolean }[] {
  const terms: { term: string; isAlias: boolean }[] = [{ term: note.name, isAlias: false }];
  if (note.name.includes('&')) {
    const prefix = note.name.split('&')[0]?.trim();
    if (prefix && prefix.length >= 5) {
      terms.push({ term: prefix, isAlias: true });
    }
  }
  if (note.aliases) {
    for (const a of note.aliases) {
      terms.push({ term: a, isAlias: true });
    }
  }
  return terms;
}

function extractLaterality(raw: string): 'left' | 'right' | null {
  const s = raw.trim();
  const hasLeft =
    /(^|[\s._(-])left([\s._)-]|$)/i.test(s) ||
    /[._-]l$/i.test(s) ||
    /\(l\)/i.test(s);
  const hasRight =
    /(^|[\s._(-])right([\s._)-]|$)/i.test(s) ||
    /[._-]r$/i.test(s) ||
    /\(r\)/i.test(s);
  if (hasLeft && hasRight) return null;
  if (hasLeft) return 'left';
  if (hasRight) return 'right';
  return null;
}

function hasLateralityConflict(candidateRaw: string, termRaw: string): boolean {
  const termSide = extractLaterality(termRaw);
  if (!termSide) return false;
  return extractLaterality(candidateRaw) !== termSide;
}

function matchCandidateList(
  candidates: string[],
  notes: LectureNoteEntry[]
): LectureMatchResult | null {
  const pairs = candidates
    .map((raw) => ({ raw, norm: normalizeAnatomyTerm(raw) }))
    .filter((p) => p.norm.length > 0);
  if (pairs.length === 0) return null;

  // Pass 1a: exact normalized match against primary note name
  for (const cand of pairs) {
    for (const note of notes) {
      if (hasLateralityConflict(cand.raw, note.name)) continue;
      if (cand.norm === normalizeAnatomyTerm(note.name)) {
        return {
          note,
          matchedByAlias: false,
          exactNameMatch: true,
          matchedTerm: note.name,
        };
      }
    }
  }

  // Pass 1b: exact normalized match against aliases
  for (const cand of pairs) {
    for (const note of notes) {
      for (const { term, isAlias } of getNoteTerms(note)) {
        if (!isAlias) continue;
        if (hasLateralityConflict(cand.raw, term)) continue;
        const normTerm = normalizeAnatomyTerm(term);
        if (normTerm && cand.norm === normTerm) {
          return {
            note,
            matchedByAlias: true,
            exactNameMatch: false,
            matchedTerm: term,
          };
        }
      }
    }
  }

  // Pass 2a: stripped-parenthetical or singularized match against primary note name
  for (const cand of pairs) {
    const candStripped = singularizeAnatomyTerm(stripParentheticals(cand.norm));
    if (!candStripped) continue;
    for (const note of notes) {
      if (hasLateralityConflict(cand.raw, note.name)) continue;
      const normStripped = singularizeAnatomyTerm(
        stripParentheticals(normalizeAnatomyTerm(note.name))
      );
      if (normStripped && candStripped === normStripped) {
        return {
          note,
          matchedByAlias: false,
          exactNameMatch: true,
          matchedTerm: note.name,
        };
      }
    }
  }

  // Pass 2b: stripped-parenthetical or singularized match against aliases
  for (const cand of pairs) {
    const candStripped = singularizeAnatomyTerm(stripParentheticals(cand.norm));
    if (!candStripped) continue;
    for (const note of notes) {
      for (const { term, isAlias } of getNoteTerms(note)) {
        if (!isAlias) continue;
        if (hasLateralityConflict(cand.raw, term)) continue;
        const normStripped = singularizeAnatomyTerm(
          stripParentheticals(normalizeAnatomyTerm(term))
        );
        if (normStripped && candStripped === normStripped) {
          return {
            note,
            matchedByAlias: true,
            exactNameMatch: false,
            matchedTerm: term,
          };
        }
      }
    }
  }

  // Pass 3: word-boundary match for terms of length >= 5
  for (const cand of pairs) {
    const candSing = singularizeAnatomyTerm(stripParentheticals(cand.norm));
    for (const note of notes) {
      for (const { term, isAlias } of getNoteTerms(note)) {
        if (hasLateralityConflict(cand.raw, term)) continue;
        const normTerm = normalizeAnatomyTerm(term);
        const normSing = singularizeAnatomyTerm(stripParentheticals(normTerm));
        if (
          normSing.length >= 5 &&
          (containsWholePhrase(candSing, normSing) || containsWholePhrase(cand.norm, normTerm))
        ) {
          return {
            note,
            matchedByAlias: isAlias,
            exactNameMatch: false,
            matchedTerm: term,
          };
        }
      }
    }
  }

  return null;
}

export interface SelectionContext {
  selectedBrainNode: BrainManifestNode | null;
  selectedSystemMesh: DiscoveredSystemMesh | null;
  structure: AnatomyStructure | null;
  unmappedSelection: UnmappedMeshSelection | null;
}

export function findMatchingLectureNote(
  notes: LectureNoteEntry[],
  sel: SelectionContext
): LectureMatchResult | null {
  if (notes.length === 0) return null;

  const { selectedBrainNode, selectedSystemMesh, structure, unmappedSelection } = sel;

  // Tier 1: Most specific selected 3D mesh/node
  const tier1: string[] = [];
  if (selectedBrainNode) {
    tier1.push(selectedBrainNode.label, selectedBrainNode.name);
  } else if (selectedSystemMesh) {
    tier1.push(selectedSystemMesh.baseName, selectedSystemMesh.label, selectedSystemMesh.rawName);
  } else if (unmappedSelection) {
    tier1.push(unmappedSelection.displayName, unmappedSelection.rawName);
  } else if (structure) {
    tier1.push(structure.name, structure.latinName, structure.id.replace(/-/g, ' '));
  }

  const m1 = matchCandidateList(tier1, notes);
  if (m1) return m1;

  // Tier 2: Brain parent/region fallback
  if (selectedBrainNode) {
    const tier2 = [selectedBrainNode.parent, selectedBrainNode.region].filter(
      (v): v is string => Boolean(v && v.trim())
    );
    const m2 = matchCandidateList(tier2, notes);
    if (m2) return m2;
  }

  // Tier 3: Catalog fallback only when the catalog entry itself directly matches
  // (e.g. heart chamber -> Heart, NOT Right Tibia -> Femur via 'lower-limb-bones')
  if (structure && (selectedBrainNode || selectedSystemMesh || unmappedSelection)) {
    const tier3 = [structure.name, structure.latinName];
    const m3 = matchCandidateList(tier3, notes);
    if (m3) return m3;
  }

  return null;
}

function getCatalogBaseName(name: string): string {
  return name.split(/\s*[&—(]/)[0]?.trim() ?? name;
}

export function resolveAtlasTarget(
  label: string,
  brainManifest: BrainManifestNode[],
  discoveredSystemMeshes: Partial<Record<BodySystemId, DiscoveredSystemMesh[]>>
): ResolvedAtlasTarget | null {
  const norm = normalizeAnatomyTerm(label);
  const normStripped = singularizeAnatomyTerm(stripParentheticals(norm));
  if (!norm) return null;

  // 1. Exact brainManifest match (prefer median, then left for deterministic jumps)
  const brainExactMatches = brainManifest.filter((node) => {
    const nLabel = normalizeAnatomyTerm(node.label);
    const nName = normalizeAnatomyTerm(node.name);
    const nLabelStripped = singularizeAnatomyTerm(stripParentheticals(nLabel));
    return (
      nLabel === norm ||
      nName === norm ||
      (normStripped.length >= 4 && nLabelStripped === normStripped)
    );
  });
  if (brainExactMatches.length > 0) {
    const best =
      brainExactMatches.find((n) => n.side === 'median') ??
      brainExactMatches.find((n) => n.side === 'left') ??
      brainExactMatches[0];
    const subId = RAW_CAT_TO_SUBLAYER[best.category];
    return {
      kind: 'brain',
      node: best,
      matchedCatalogId:
        matchMeshToCatalog(best.label, 'nervous') ??
        matchMeshToCatalog(best.region, 'nervous'),
      color: SUBLAYER_COLORS[subId] ?? BODY_SYSTEM_MAP.nervous.color,
    };
  }

  // 2. Exact ANATOMY_CATALOG match (id, name, latinName, or prefix before '&'/'—'/'(')
  for (const item of ANATOMY_CATALOG) {
    const idNorm = normalizeAnatomyTerm(item.id.replace(/-/g, ' '));
    const nameNorm = normalizeAnatomyTerm(item.name);
    const latinNorm = normalizeAnatomyTerm(item.latinName);
    const baseNorm = normalizeAnatomyTerm(getCatalogBaseName(item.name));
    if (
      idNorm === norm ||
      nameNorm === norm ||
      latinNorm === norm ||
      baseNorm === norm ||
      (normStripped.length >= 4 &&
        (singularizeAnatomyTerm(nameNorm) === normStripped ||
          singularizeAnatomyTerm(baseNorm) === normStripped))
    ) {
      return {
        kind: 'catalog',
        structureId: item.id,
        color: BODY_SYSTEM_MAP[item.system].color,
      };
    }
  }

  // 3. Discovered full-body Z-Anatomy GLB system meshes
  const allSystemMeshes = Object.values(discoveredSystemMeshes).flat();
  const sysExact = allSystemMeshes.filter((mesh) => {
    const bNorm = normalizeAnatomyTerm(mesh.baseName);
    const lNorm = normalizeAnatomyTerm(mesh.label);
    return bNorm === norm || lNorm === norm;
  });
  if (sysExact.length > 0) {
    const best =
      sysExact.find((m) => m.side === 'median') ??
      sysExact.find((m) => m.side === 'right') ??
      sysExact.find((m) => m.side === 'left') ??
      sysExact[0];
    return {
      kind: 'system-mesh',
      mesh: best,
      color: BODY_SYSTEM_MAP[best.systemId].color,
    };
  }

  if (normStripped.length >= 5) {
    const sysLoose = allSystemMeshes.filter((mesh) => {
      const bNorm = singularizeAnatomyTerm(stripParentheticals(normalizeAnatomyTerm(mesh.baseName)));
      return bNorm === normStripped || containsWholePhrase(bNorm, normStripped);
    });
    if (sysLoose.length > 0) {
      const best =
        sysLoose.find((m) => m.side === 'median') ??
        sysLoose.find((m) => m.side === 'right') ??
        sysLoose.find((m) => m.side === 'left') ??
        sysLoose[0];
      return {
        kind: 'system-mesh',
        mesh: best,
        color: BODY_SYSTEM_MAP[best.systemId].color,
      };
    }
  }

  // 4. Relaxed brainManifest word-boundary match (e.g. "Middle Cerebral Artery" -> "Middle cerebral artery (M1-segment)")
  if (normStripped.length >= 5) {
    const brainLoose = brainManifest.filter((node) => {
      const nLabel = singularizeAnatomyTerm(stripParentheticals(normalizeAnatomyTerm(node.label)));
      return containsWholePhrase(nLabel, normStripped);
    });
    if (brainLoose.length > 0) {
      const best =
        brainLoose.find((n) => n.side === 'median') ??
        brainLoose.find((n) => n.side === 'left') ??
        brainLoose[0];
      const subId = RAW_CAT_TO_SUBLAYER[best.category];
      return {
        kind: 'brain',
        node: best,
        matchedCatalogId:
          matchMeshToCatalog(best.label, 'nervous') ??
          matchMeshToCatalog(best.region, 'nervous'),
        color: SUBLAYER_COLORS[subId] ?? BODY_SYSTEM_MAP.nervous.color,
      };
    }
  }

  return null;
}

function isSameAsCurrentSelection(
  target: ResolvedAtlasTarget,
  sel: SelectionContext
): boolean {
  if (target.kind === 'brain' && sel.selectedBrainNode) {
    return target.node.id === sel.selectedBrainNode.id;
  }
  if (target.kind === 'system-mesh' && sel.selectedSystemMesh) {
    return target.mesh.key === sel.selectedSystemMesh.key;
  }
  if (
    target.kind === 'catalog' &&
    sel.structure &&
    !sel.selectedBrainNode &&
    !sel.selectedSystemMesh
  ) {
    return target.structureId === sel.structure.id;
  }
  return false;
}

function synthesizeRelationsText(structure: AnatomyStructure): string {
  const sentences: string[] = [];
  if (structure.summary.trim()) {
    sentences.push(structure.summary.trim().replace(/\.?$/, '.'));
  }
  const rels = structure.keyRelations.slice(0, 2);
  for (const r of rels) {
    const clean = r.trim().replace(/\.?$/, '.');
    if (clean) sentences.push(clean);
  }
  return sentences.join(' ');
}

function buildSystemPill(
  sel: SelectionContext,
  note?: LectureNoteEntry
): { pill: string; color: string } {
  if (sel.selectedBrainNode) {
    const region = note?.region || sel.selectedBrainNode.region || 'Brain';
    return {
      pill: `CNS · ${region}`,
      color: BODY_SYSTEM_MAP.nervous.color,
    };
  }
  if (sel.selectedSystemMesh) {
    const sysId = sel.selectedSystemMesh.systemId;
    const region = note?.region || sel.structure?.region || BODY_SYSTEM_MAP[sysId].name;
    return {
      pill: `${SYSTEM_SHORT_PILL[sysId]} · ${region}`,
      color: BODY_SYSTEM_MAP[sysId].color,
    };
  }
  if (sel.structure) {
    const sysId = sel.structure.system;
    return {
      pill: `${SYSTEM_SHORT_PILL[sysId]} · ${note?.region || sel.structure.region}`,
      color: BODY_SYSTEM_MAP[sysId].color,
    };
  }
  const mapped = mapSystemTextToShortPill(note?.system);
  return {
    pill: note?.region ? `${mapped.short} · ${note.region}` : mapped.short,
    color: mapped.color,
  };
}

export function buildStudyGuideCardData(params: {
  selection: SelectionContext;
  notes: LectureNoteEntry[];
  brainManifest: BrainManifestNode[];
  discoveredSystemMeshes: Partial<Record<BodySystemId, DiscoveredSystemMesh[]>>;
}): StudyGuideCardData | null {
  const { selection, notes, brainManifest, discoveredSystemMeshes } = params;
  const { selectedBrainNode, selectedSystemMesh, structure, unmappedSelection } = selection;

  if (!selectedBrainNode && !selectedSystemMesh && !structure && !unmappedSelection) {
    return null;
  }

  const ta2Path = selectedBrainNode ? formatTa2Path(selectedBrainNode.ta2) : undefined;
  const sideBadge = selectedBrainNode
    ? formatSideLabel(selectedBrainNode.side)
    : selectedSystemMesh && selectedSystemMesh.side !== 'median'
      ? formatSideLabel(selectedSystemMesh.side)
      : undefined;

  const match = findMatchingLectureNote(notes, selection);
  const { pill: systemPill, color: systemColor } = buildSystemPill(selection, match?.note);

  const rawSelectionTitle =
    selectedBrainNode?.label ??
    selectedSystemMesh?.label ??
    structure?.name ??
    unmappedSelection?.displayName ??
    'Structure';

  // CASE 1: Matched a Lecture Note Overlay entry
  if (match) {
    const { note, matchedByAlias, exactNameMatch } = match;
    const isLatinAlias = Boolean(
      matchedByAlias &&
        structure &&
        normalizeAnatomyTerm(match.matchedTerm) === normalizeAnatomyTerm(structure.latinName)
    );
    const isExactMeshName =
      exactNameMatch ||
      normalizeAnatomyTerm(rawSelectionTitle) === normalizeAnatomyTerm(note.name);

    const useNoteTitle = isExactMeshName || isLatinAlias;
    const title = useNoteTitle ? note.name : rawSelectionTitle;
    const subtitle = useNoteTitle
      ? structure?.latinName
      : `Part of ${note.name}`;

    const nearbySeen = new Set<string>();
    const nearby: StudyGuideNearbyItem[] = [];
    for (const rawLabel of note.nearby ?? []) {
      const key = normalizeAnatomyTerm(rawLabel);
      if (!key || nearbySeen.has(key)) continue;
      nearbySeen.add(key);

      const target = resolveAtlasTarget(rawLabel, brainManifest, discoveredSystemMeshes);
      if (target && isSameAsCurrentSelection(target, selection)) continue;
      nearby.push({
        label: rawLabel,
        target,
        color: target?.color,
      });
    }

    // Fallback to catalog relatedIds if lecture note had no nearby items
    if (nearby.length === 0 && structure) {
      for (const relId of structure.relatedIds) {
        const rel = ANATOMY_MAP[relId];
        if (!rel) continue;
        nearby.push({
          label: rel.name,
          target: {
            kind: 'catalog',
            structureId: rel.id,
            color: BODY_SYSTEM_MAP[rel.system].color,
          },
          color: BODY_SYSTEM_MAP[rel.system].color,
        });
      }
    }

    const fields = note.fields.filter(
      (f) => f.label.trim().length > 0 && f.value.trim().length > 0
    );

    const clinicalCorrelate = note.clinicalCorrelate;
    const clinicalLesionsFallback =
      !clinicalCorrelate && structure && structure.clinicalLesions.length > 0
        ? structure.clinicalLesions
        : undefined;

    return {
      title,
      subtitle,
      systemPill,
      systemColor,
      sideBadge,
      ta2Path,
      fields,
      clinicalCorrelate,
      clinicalLesionsFallback,
      ospePearl: note.ospePearl ?? structure?.examPearl,
      regionalRelations:
        note.regionalRelations ?? (structure ? synthesizeRelationsText(structure) : undefined),
      nearby,
      lectureSource: note.lectureSource,
      matchedFromLectureNotes: true,
      deepLinkStructureId: structure?.id,
      rawMeshId: selectedSystemMesh?.rawName ?? unmappedSelection?.rawName,
    };
  }

  // CASE 2: No Lecture Note match, but catalog structure metadata exists
  if (structure) {
    const fields: LectureNoteField[] = [
      { label: 'Role', value: structure.function },
      { label: 'Supply', value: structure.bloodSupply },
      { label: 'Innervation', value: structure.innervation },
    ];
    if (selectedBrainNode?.decussation) {
      fields.push({ label: 'Pathway', value: selectedBrainNode.decussation });
    }
    const filteredFields = fields.filter((f) => f.value.trim().length > 0);

    const nearby: StudyGuideNearbyItem[] = structure.relatedIds
      .map((id) => ANATOMY_MAP[id])
      .filter((item): item is AnatomyStructure => Boolean(item))
      .map((item) => ({
        label: item.name,
        target: {
          kind: 'catalog' as const,
          structureId: item.id,
          color: BODY_SYSTEM_MAP[item.system].color,
        },
        color: BODY_SYSTEM_MAP[item.system].color,
      }));

    const showMeshSubtitle =
      (selectedBrainNode &&
        normalizeAnatomyTerm(selectedBrainNode.label) !== normalizeAnatomyTerm(structure.name)) ||
      (selectedSystemMesh &&
        normalizeAnatomyTerm(selectedSystemMesh.baseName) !== normalizeAnatomyTerm(structure.name));

    return {
      title: showMeshSubtitle ? rawSelectionTitle : structure.name,
      subtitle: showMeshSubtitle
        ? `${structure.name} · ${structure.latinName}`
        : structure.latinName,
      systemPill,
      systemColor,
      sideBadge,
      ta2Path,
      fields: filteredFields,
      clinicalLesionsFallback:
        structure.clinicalLesions.length > 0 ? structure.clinicalLesions : undefined,
      ospePearl: structure.examPearl,
      regionalRelations: synthesizeRelationsText(structure),
      nearby,
      lectureSource: undefined,
      matchedFromLectureNotes: false,
      deepLinkStructureId: structure.id,
      rawMeshId: selectedSystemMesh?.rawName ?? unmappedSelection?.rawName,
    };
  }

  // CASE 3: Z-Anatomy brain node, full-body system mesh, or unmapped local mesh without catalog entry
  const fields: LectureNoteField[] = [];
  if (selectedBrainNode) {
    fields.push({ label: 'Region', value: selectedBrainNode.region });
    fields.push({ label: 'Laterality', value: formatSideLabel(selectedBrainNode.side) });
    if (selectedBrainNode.parent) {
      fields.push({ label: 'Parent', value: selectedBrainNode.parent });
    }
    if (selectedBrainNode.decussation) {
      fields.push({ label: 'Pathway', value: selectedBrainNode.decussation });
    }
  } else if (selectedSystemMesh) {
    fields.push({
      label: 'System',
      value: BODY_SYSTEM_MAP[selectedSystemMesh.systemId].name,
    });
    fields.push({
      label: 'Laterality',
      value: formatSideLabel(selectedSystemMesh.side),
    });
    fields.push({
      label: 'Mesh ID',
      value: selectedSystemMesh.rawName,
    });
  } else if (unmappedSelection) {
    fields.push({
      label: 'Source',
      value:
        unmappedSelection.source === 'local-glb'
          ? 'Local .glb Sub-Mesh'
          : 'Custom System .glb Mesh',
    });
    fields.push({ label: 'Mesh ID', value: unmappedSelection.rawName });
  }

  return {
    title: rawSelectionTitle,
    subtitle: selectedBrainNode?.name !== selectedBrainNode?.label ? selectedBrainNode?.name : undefined,
    systemPill,
    systemColor,
    sideBadge,
    ta2Path,
    fields: fields.filter((f) => f.value.trim().length > 0),
    nearby: [],
    lectureSource: selectedBrainNode?.source,
    matchedFromLectureNotes: false,
    rawMeshId: selectedSystemMesh?.rawName ?? unmappedSelection?.rawName,
    isUnmappedFallback: true,
  };
}
