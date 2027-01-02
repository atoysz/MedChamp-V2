import {
  ANATOMY_CATALOG,
  ANATOMY_MAP,
  type AnatomyStructure,
} from '../data/anatomyCatalog';
import {
  formatSideLabel,
  formatTa2Path,
  type BrainManifestNode,
} from '../data/brainManifest';
import { BODY_SYSTEM_MAP, type BodySystemId } from '../data/systemsRegistry';
import { GUIDED_TOURS, type GuidedTourStop } from '../data/guidedTours';

export const GEMINI_KEY_STORAGE = 'anatolab_gemini_key';
const TUTOR_CACHE_STORAGE = 'anatolab_tutor_cache_v1';
const GEMINI_MODEL = 'gemini-2.5-flash-lite';
const ANSWER_DELIMITER = '---REVEAL_ANSWER---';

export interface TutorResponse {
  body: string;
  hiddenAnswer?: string;
  source: 'gemini' | 'cache' | 'offline';
  fallbackNotice?: string;
  mentionedIds: string[];
}

export interface TutorHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface TutorRequestContext {
  prompt: string;
  focusedStructure: AnatomyStructure | null;
  focusedBrainNode?: BrainManifestNode | null;
  focusedSystemMeshLabel?: string | null;
  focusedSystemMeshSystem?: string | null;
  activeSystemIds: BodySystemId[];
  history?: TutorHistoryTurn[];
}

export type TextSegment =
  | { type: 'text'; value: string }
  | { type: 'chip'; structureId: string; label: string };

// ==================== API Key & Cache Helpers ====================

export function getStoredGeminiKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    return (localStorage.getItem(GEMINI_KEY_STORAGE) ?? '').trim();
  } catch {
    return '';
  }
}

export function setStoredGeminiKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(GEMINI_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
  } catch {
    // Ignore storage quota / privacy restrictions
  }
}

export function getEffectiveGeminiKey(): string {
  const local = getStoredGeminiKey();
  if (local) return local;
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof envKey === 'string' ? envKey.trim() : '';
}

export function hasGeminiApiKey(): boolean {
  return getEffectiveGeminiKey().length > 0;
}

interface CachedEntry {
  body: string;
  hiddenAnswer?: string;
  timestamp: number;
}

function readCache(): Record<string, CachedEntry> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(TUTOR_CACHE_STORAGE);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeCache(cache: Record<string, CachedEntry>): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Object.entries(cache).sort((a, b) => b[1].timestamp - a[1].timestamp);
    const trimmed = Object.fromEntries(entries.slice(0, 40));
    localStorage.setItem(TUTOR_CACHE_STORAGE, JSON.stringify(trimmed));
  } catch {
    // Ignore quota errors
  }
}

export function clearTutorCache(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(TUTOR_CACHE_STORAGE);
  } catch {
    // Ignore
  }
}

function buildCacheKey(
  structureId: string | null,
  brainNodeId: number | null,
  systemMeshLabel: string | null,
  prompt: string
): string {
  const normPrompt = prompt.trim().toLowerCase().replace(/\s+/g, ' ');
  const keyScope =
    brainNodeId !== null
      ? `brain:${brainNodeId}`
      : systemMeshLabel
        ? `mesh:${systemMeshLabel.trim().toLowerCase()}`
        : structureId ?? 'general';
  return `${keyScope}::${normPrompt}`;
}

// ==================== 3D Structure Chip Post-Processor ====================

interface PhraseEntry {
  phrase: string;
  structureId: string;
}

/**
 * Builds a longest-first dictionary of anatomical names & common clinical shorthands
 * mapped to exact `ANATOMY_CATALOG` IDs so every response automatically produces
 * clickable 3D-synced structure chips.
 */
const PHRASE_DICTIONARY: PhraseEntry[] = (() => {
  const map = new Map<string, string>();

  for (const item of ANATOMY_CATALOG) {
    map.set(item.name.toLowerCase(), item.id);
    const shortName = item.name.replace(/\s*\(.*?\)\s*/g, '').trim();
    if (shortName.length >= 4) {
      map.set(shortName.toLowerCase(), item.id);
    }
    if (item.latinName.length >= 5) {
      map.set(item.latinName.toLowerCase(), item.id);
    }
  }

  // High-yield MBBS clinical shorthands
  const aliases: [string, string][] = [
    ['frontal lobe', 'frontal-lobe'],
    ['parietal lobe', 'parietal-lobe'],
    ['temporal lobe', 'temporal-lobe'],
    ['occipital lobe', 'occipital-lobe'],
    ['cerebellum', 'cerebellum'],
    ['midbrain', 'midbrain'],
    ['mesencephalon', 'midbrain'],
    ['pons', 'pons'],
    ['medulla oblongata', 'medulla'],
    ['medulla', 'medulla'],
    ['corpus callosum', 'corpus-callosum'],
    ['hippocampus', 'hippocampus'],
    ['lateral ventricles', 'lateral-ventricles'],
    ['lateral ventricle', 'lateral-ventricles'],
    ['spinal cord', 'spinal-cord'],
    ['conus medullaris', 'spinal-cord'],
    ['cauda equina', 'spinal-cord'],
    ['brachial plexus', 'brachial-plexus'],
    ['sciatic nerve', 'sciatic-nerve'],
    ['common fibular nerve', 'sciatic-nerve'],
    ['lumbosacral plexus', 'sciatic-nerve'],
    ['cranium', 'cranium'],
    ['skull', 'cranium'],
    ['vertebral column', 'vertebral-column'],
    ['thoracic cage', 'thoracic-cage'],
    ['ribcage', 'thoracic-cage'],
    ['pelvic girdle', 'pelvic-girdle'],
    ['pelvis', 'pelvic-girdle'],
    ['pectoralis major', 'pectoralis-major'],
    ['deltoid', 'deltoid-arm-muscles'],
    ['rectus abdominis', 'rectus-abdominis'],
    ['quadriceps femoris', 'quadriceps-femoris'],
    ['quadriceps', 'quadriceps-femoris'],
    ['heart', 'heart'],
    ['aorta', 'aorta'],
    ['aortic arch', 'aorta'],
    ['superior vena cava', 'vena-cava'],
    ['inferior vena cava', 'vena-cava'],
    ['vena cava', 'vena-cava'],
    ['larynx', 'trachea-bronchi'],
    ['trachea', 'trachea-bronchi'],
    ['carina', 'trachea-bronchi'],
    ['primary bronchi', 'trachea-bronchi'],
    ['right main bronchus', 'trachea-bronchi'],
    ['left main bronchus', 'trachea-bronchi'],
    ['right middle lobe', 'right-lung-middle'],
    ['right inferior lobe', 'right-lung-inferior'],
    ['right lower lobe', 'right-lung-inferior'],
    ['right superior lobe', 'right-lung-superior'],
    ['right lung', 'right-lung-superior'],
    ['left inferior lobe', 'left-lung-inferior'],
    ['left lower lobe', 'left-lung-inferior'],
    ['left superior lobe', 'left-lung-superior'],
    ['lingula', 'left-lung-superior'],
    ['left lung', 'left-lung-superior'],
    ['diaphragm', 'diaphragm'],
    ['oesophagus', 'oesophagus'],
    ['esophagus', 'oesophagus'],
    ['liver', 'liver'],
    ['gallbladder', 'gallbladder-biliary'],
    ['common bile duct', 'gallbladder-biliary'],
    ['stomach', 'stomach'],
    ['pancreas', 'pancreas-duodenum'],
    ['duodenum', 'pancreas-duodenum'],
    ['spleen', 'spleen'],
    ['small intestine', 'small-intestine'],
    ['jejunum', 'small-intestine'],
    ['ileum', 'small-intestine'],
    ['large intestine', 'large-intestine'],
    ['caecum', 'large-intestine'],
    ['cecum', 'large-intestine'],
    ['appendix', 'large-intestine'],
    ['colon', 'large-intestine'],
    ['rectum', 'large-intestine'],
    ['right kidney', 'right-kidney'],
    ['left kidney', 'left-kidney'],
    ['ureters', 'ureters'],
    ['ureter', 'ureters'],
    ['urinary bladder', 'urinary-bladder'],
    ['bladder', 'urinary-bladder'],
  ];

  for (const [phrase, id] of aliases) {
    if (ANATOMY_MAP[id]) {
      map.set(phrase, id);
    }
  }

  return Array.from(map.entries())
    .map(([phrase, structureId]) => ({ phrase, structureId }))
    .sort((a, b) => b.phrase.length - a.phrase.length);
})();

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const COMBINED_PHRASE_REGEX = new RegExp(
  `\\[\\[([a-z0-9-]+)\\]\\]|\\b(${PHRASE_DICTIONARY.map((p) => escapeRegex(p.phrase)).join('|')})\\b`,
  'gi'
);

const PHRASE_LOOKUP = new Map(PHRASE_DICTIONARY.map((p) => [p.phrase.toLowerCase(), p.structureId]));

/**
 * Splits tutor text into inline plain text + interactive 3D structure chip segments.
 */
export function parseTextIntoSegments(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;

  COMBINED_PHRASE_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = COMBINED_PHRASE_REGEX.exec(text)) !== null) {
    const start = match.index;
    const fullMatch = match[0];

    if (start > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, start) });
    }

    const explicitId = match[1]?.toLowerCase();
    const matchedPhrase = match[2]?.toLowerCase();

    let structureId: string | undefined;
    let label = fullMatch;

    if (explicitId && ANATOMY_MAP[explicitId]) {
      structureId = explicitId;
      label = ANATOMY_MAP[explicitId].name.replace(/\s*\(.*?\)\s*/g, '').trim();
    } else if (matchedPhrase) {
      structureId = PHRASE_LOOKUP.get(matchedPhrase);
      label = fullMatch;
    }

    if (structureId && ANATOMY_MAP[structureId]) {
      segments.push({ type: 'chip', structureId, label });
    } else {
      segments.push({ type: 'text', value: fullMatch });
    }

    lastIndex = start + fullMatch.length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}

export function extractMentionedStructureIds(text: string): string[] {
  const seen = new Set<string>();
  for (const seg of parseTextIntoSegments(text)) {
    if (seg.type === 'chip') {
      seen.add(seg.structureId);
    }
  }
  return Array.from(seen);
}

// ==================== Offline Study Fallback Tutor ====================

function findStructureMentionedInPrompt(prompt: string): AnatomyStructure | null {
  const ids = extractMentionedStructureIds(prompt);
  if (ids.length > 0 && ANATOMY_MAP[ids[0]]) {
    return ANATOMY_MAP[ids[0]];
  }
  return null;
}

function buildOfflineSbaq(structure: AnatomyStructure): { body: string; hiddenAnswer: string } {
  const primaryLesion = structure.clinicalLesions[0];

  // Collect 4 plausible distractors (prioritizing related structures & same system)
  const distractorPool: AnatomyStructure[] = [];
  const seen = new Set<string>([structure.id]);

  for (const relId of structure.relatedIds) {
    if (ANATOMY_MAP[relId] && !seen.has(relId)) {
      seen.add(relId);
      distractorPool.push(ANATOMY_MAP[relId]);
    }
  }
  for (const candidate of ANATOMY_CATALOG) {
    if (candidate.system === structure.system && !seen.has(candidate.id)) {
      seen.add(candidate.id);
      distractorPool.push(candidate);
    }
  }
  for (const candidate of ANATOMY_CATALOG) {
    if (!seen.has(candidate.id)) {
      seen.add(candidate.id);
      distractorPool.push(candidate);
    }
  }

  const distractors = distractorPool.slice(0, 4);
  // Deterministic option position per structure so choices vary naturally across structures
  const correctIndex =
    structure.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 5;

  const options: AnatomyStructure[] = [...distractors];
  options.splice(correctIndex, 0, structure);

  const letters = ['A', 'B', 'C', 'D', 'E'];
  const correctLetter = letters[correctIndex];

  const stem = primaryLesion
    ? `MBBS Clinical SBAQ:\nA patient presents with classic findings consistent with ${primaryLesion.title}: ${primaryLesion.presentation}\n\nWhich anatomical structure is most directly localized by this clinical presentation?`
    : `MBBS Anatomy SBAQ:\nWhich anatomical structure is primarily supplied by: ${structure.bloodSupply}`;

  const optionsBlock = options
    .map((opt, idx) => `${letters[idx]}. ${opt.name}`)
    .join('\n');

  const body = `${stem}\n\n${optionsBlock}\n\nTap "Reveal Answer" below once you have committed to an option.`;

  const hiddenAnswer = `Correct Answer: ${correctLetter}. [[${structure.id}]]\n\nRationale: ${
    primaryLesion
      ? `${primaryLesion.title} localizes directly to the [[${structure.id}]] (${structure.latinName}). ${primaryLesion.presentation}`
      : structure.summary
  }\n\nVascular & Neural Key: ${structure.bloodSupply}\n\nExam Pearl: ${structure.examPearl}`;

  return { body, hiddenAnswer };
}

function findMatchingTourStop(brainNode: BrainManifestNode | null): GuidedTourStop | null {
  if (!brainNode) return null;
  const labelLower = brainNode.label.toLowerCase();
  for (const tour of GUIDED_TOURS) {
    for (const stop of tour.stops) {
      if (!stop.brainQuery) continue;
      const q = stop.brainQuery.toLowerCase();
      if (labelLower === q || labelLower.includes(q) || q.includes(labelLower)) {
        return stop;
      }
    }
  }
  return null;
}

function buildOfflineTutorResponse(ctx: TutorRequestContext): TutorResponse {
  const promptLower = ctx.prompt.trim().toLowerCase();
  const promptTarget = findStructureMentionedInPrompt(ctx.prompt);
  const structure = promptTarget ?? ctx.focusedStructure ?? ANATOMY_MAP['heart'];
  const brainNode = !promptTarget ? ctx.focusedBrainNode ?? null : null;
  const matchingTourStop = findMatchingTourStop(brainNode);

  const brainHeader = brainNode
    ? `${brainNode.label} (${formatSideLabel(brainNode.side)} · ${brainNode.region})`
    : !promptTarget && ctx.focusedSystemMeshLabel
      ? `${ctx.focusedSystemMeshLabel}${ctx.focusedSystemMeshSystem ? ` (${ctx.focusedSystemMeshSystem})` : ''}`
      : null;
  const ta2Breadcrumb = brainNode ? formatTa2Path(brainNode.ta2).join(' › ') : null;
  const brainExtraNotes = [
    brainNode?.parent ? `Parent Structure: ${brainNode.parent}` : null,
    brainNode?.decussation ? `Pathway / Decussation: ${brainNode.decussation}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const relatedTags = structure.relatedIds
    .slice(0, 4)
    .filter((id) => Boolean(ANATOMY_MAP[id]))
    .map((id) => `[[${id}]]`)
    .join(', ');

  // 1. SBAQ Quiz mode
  if (/\b(quiz|sbaq|mcq|test me|question)\b/.test(promptLower)) {
    const { body, hiddenAnswer } = buildOfflineSbaq(structure);
    const prefixedBody = brainHeader
      ? `Focused Landmark: ${brainHeader}\n\n${body}`
      : body;
    return {
      body: prefixedBody,
      hiddenAnswer,
      source: 'offline',
      mentionedIds: extractMentionedStructureIds(`${prefixedBody}\n${hiddenAnswer}`),
    };
  }

  // 2. Blood supply & classic lesion
  if (/\b(blood|supply|artery|vein|vascular|lesion|stroke|syndrome|infarct|clinical)\b/.test(promptLower)) {
    const lesionsList = structure.clinicalLesions
      .map((l) => `• ${l.title}: ${l.presentation}`)
      .join('\n');

    if (brainNode && matchingTourStop) {
      const body = `**${brainHeader}**${ta2Breadcrumb ? `\nTA2 Path: ${ta2Breadcrumb}` : ''}${
        brainExtraNotes ? `\n${brainExtraNotes}` : ''
      }\n\nClinical & Vascular Correlation:\n${matchingTourStop.narration}\n\nHigh-Yield Clinical Pearl:\n${matchingTourStop.pearl}\n\nAdjacent MBBS Region ([[${structure.id}]]):\n${lesionsList}${
        relatedTags ? `\n\nExplore adjacent 3D structures: ${relatedTags}` : ''
      }`;
      return {
        body,
        source: 'offline',
        mentionedIds: extractMentionedStructureIds(body),
      };
    }

    const heading = brainHeader
      ? `**${brainHeader}**\nTA2 Path: ${ta2Breadcrumb || brainNode?.region}${
          brainExtraNotes ? `\n${brainExtraNotes}` : ''
        }\n\nRegional Vascular & Clinical Context ([[${structure.id}]]):`
      : `Blood Supply of [[${structure.id}]]:`;

    const body = `${heading}\n${structure.bloodSupply}\n\nInnervation:\n${structure.innervation}\n\nClassic Clinical Lesions:\n${lesionsList}${
      relatedTags ? `\n\nExplore adjacent 3D structures: ${relatedTags}` : ''
    }`;

    return {
      body,
      source: 'offline',
      mentionedIds: extractMentionedStructureIds(body),
    };
  }

  // 3. Relations & 3D spatial walkthrough
  if (/\b(relation|adjacent|neighbor|neighbour|3d|show|where|position|border)\b/.test(promptLower)) {
    const relationsBlock = structure.keyRelations.map((r) => `• ${r}`).join('\n');
    const deepHint = structure.isDeepStructure
      ? `\n\nTip: Clicking deep structures like [[${structure.id}]] automatically enables X-Ray translucency so you can inspect them clearly inside surrounding layers.`
      : '';

    const ta2Section = brainHeader
      ? `${brainHeader}\nTA2 Hierarchy: ${ta2Breadcrumb}\n\n`
      : '';

    const body = `${ta2Section}Spatial Relations of [[${structure.id}]] (${structure.region}):\n${relationsBlock}\n\nClick any related structure chip to fly the 3D camera directly to it: ${relatedTags || `[[${structure.id}]]`}.${deepHint}`;

    return {
      body,
      source: 'offline',
      mentionedIds: extractMentionedStructureIds(body),
    };
  }

  // 4. High-yield exam pearl
  if (/\b(pearl|high-yield|exam|mnemonic|viva|ospe)\b/.test(promptLower)) {
    const body = `${brainHeader ? `${brainHeader}\n` : ''}High-Yield MBBS Pearl — [[${structure.id}]]:\n${structure.examPearl}\n\nCore Function:\n${structure.function}${
      relatedTags ? `\n\nCompare in 3D with: ${relatedTags}` : ''
    }`;

    return {
      body,
      source: 'offline',
      mentionedIds: extractMentionedStructureIds(body),
    };
  }

  // 5. General intelligent MBBS overview for any free-text question
  const firstLesion = structure.clinicalLesions[0];
  const body = `${
    brainHeader
      ? `${brainHeader}\nTA2 Path: ${ta2Breadcrumb}\nCategory: ${brainNode?.category} · Source: ${brainNode?.source}\n\nParent MBBS Region — `
      : ''
  }[[${structure.id}]] (${structure.latinName} · ${BODY_SYSTEM_MAP[structure.system].name}):\n${structure.summary}\n\nFunction: ${structure.function}\n\nBlood Supply: ${structure.bloodSupply}${
    firstLesion ? `\n\nKey Clinical Correlation (${firstLesion.title}): ${firstLesion.presentation}` : ''
  }\n\nMBBS Pearl: ${structure.examPearl}${
    relatedTags ? `\n\nInspect related structures in 3D: ${relatedTags}` : ''
  }`;

  return {
    body,
    source: 'offline',
    mentionedIds: extractMentionedStructureIds(body),
  };
}

// ==================== Live Gemini REST API Tutor ====================

function buildGeminiPromptPayload(ctx: TutorRequestContext) {
  const activeSystemNames = ctx.activeSystemIds
    .map((id) => BODY_SYSTEM_MAP[id]?.name)
    .filter(Boolean)
    .join(', ');

  const catalogList = ANATOMY_CATALOG.map((s) => `${s.id} (${s.name})`).join(', ');

  const structureContext = ctx.focusedStructure
    ? JSON.stringify(
        {
          id: ctx.focusedStructure.id,
          name: ctx.focusedStructure.name,
          latinName: ctx.focusedStructure.latinName,
          system: BODY_SYSTEM_MAP[ctx.focusedStructure.system].name,
          region: ctx.focusedStructure.region,
          summary: ctx.focusedStructure.summary,
          function: ctx.focusedStructure.function,
          bloodSupply: ctx.focusedStructure.bloodSupply,
          innervation: ctx.focusedStructure.innervation,
          keyRelations: ctx.focusedStructure.keyRelations,
          clinicalLesions: ctx.focusedStructure.clinicalLesions,
          examPearl: ctx.focusedStructure.examPearl,
          relatedIds: ctx.focusedStructure.relatedIds,
        },
        null,
        2
      )
    : 'No single structure selected yet. Active body systems are listed below.';

  const brainNodeContext = ctx.focusedBrainNode
    ? JSON.stringify(
        {
          bx_label: ctx.focusedBrainNode.label,
          bx_side: formatSideLabel(ctx.focusedBrainNode.side),
          bx_category: ctx.focusedBrainNode.category,
          bx_region: ctx.focusedBrainNode.region,
          ta2_path: formatTa2Path(ctx.focusedBrainNode.ta2),
          source: ctx.focusedBrainNode.source,
        },
        null,
        2
      )
    : ctx.focusedSystemMeshLabel
      ? JSON.stringify(
          {
            structure_label: ctx.focusedSystemMeshLabel,
            body_system: ctx.focusedSystemMeshSystem ?? 'Human Anatomy',
            source: 'Z-Anatomy Full-Body GLB',
          },
          null,
          2
        )
      : null;

  const isQuiz = /\b(quiz|sbaq|mcq|hide answer)\b/i.test(ctx.prompt);

  const systemInstruction = `You are AnatoLab AI Tutor (Astra-style MBBS 3D Anatomy Tutor for MedChamp medical students).
Educational revision only. Be concise, crisp, exam-focused, and anatomically precise (plain text with short bullet points, no markdown headings or heavy formatting).
${
  brainNodeContext
    ? `\nSPECIFIC Z-ANATOMY MESH SELECTED:\nFocus your explanation specifically on this exact sulcus, gyrus, tract, nucleus, vessel, or cranial nerve:\n${brainNodeContext}\n`
    : ''
}

3D SYNC RULE:
Whenever you mention any structure present in the 3D atlas catalog below, reference it using double brackets with its exact ID like [[hippocampus]] or [[frontal-lobe]] so the UI renders a clickable 3D camera chip.
Catalog IDs: ${catalogList}

${
  isQuiz
    ? `QUIZ FORMAT RULE:
Write ONE concise MBBS clinical vignette SBAQ with 5 options labeled A through E.
DO NOT reveal the answer above the delimiter.
Then place the exact delimiter line:
${ANSWER_DELIMITER}
Below the delimiter, write "Correct Answer: <Letter> — <structure>" followed by a concise 2-3 sentence MBBS rationale referencing relevant [[structure-id]] chips.`
    : ''
}

CURRENT 3D CONTEXT:
Active Body Systems: ${activeSystemNames || 'Nervous / CNS'}
Focused 3D Structure:
${structureContext}`;

  const recentHistory = (ctx.history ?? [])
    .slice(-6)
    .filter((turn) => turn.text.trim().length > 0)
    .map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.text.slice(0, 1200) }],
    }));

  return {
    system_instruction: {
      parts: [{ text: systemInstruction }],
    },
    contents: [
      ...recentHistory,
      {
        role: 'user',
        parts: [{ text: ctx.prompt }],
      },
    ],
    generationConfig: {
      temperature: isQuiz ? 0.5 : 0.35,
      maxOutputTokens: 520,
    },
  };
}

export async function askAnatomyTutor(ctx: TutorRequestContext): Promise<TutorResponse> {
  const apiKey = getEffectiveGeminiKey();
  const structureId = ctx.focusedStructure?.id ?? null;
  const brainNodeId = ctx.focusedBrainNode?.id ?? null;
  const systemMeshLabel = ctx.focusedSystemMeshLabel ?? null;
  const isFirstTurn = !ctx.history || ctx.history.length === 0;

  // 1. Offline Study Fallback if no API key is configured
  if (!apiKey) {
    return buildOfflineTutorResponse(ctx);
  }

  // 2. Check localStorage cache for first-turn queries to save Gemini quota
  const cacheKey = buildCacheKey(structureId, brainNodeId, systemMeshLabel, ctx.prompt);
  const cache = readCache();
  if (isFirstTurn) {
    const cached = cache[cacheKey];
    if (cached) {
      const combined = `${cached.body}\n${cached.hiddenAnswer ?? ''}`;
      return {
        body: cached.body,
        hiddenAnswer: cached.hiddenAnswer,
        source: 'cache',
        mentionedIds: extractMentionedStructureIds(combined),
      };
    }
  }

  // 3. Call Gemini REST API (gemini-2.5-flash-lite) using header-based key auth
  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(buildGeminiPromptPayload(ctx)),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => '');
      throw new Error(`Gemini API ${response.status}${errText ? `: ${errText.slice(0, 120)}` : ''}`);
    }

    const json = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText =
      json.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim() ?? '';

    if (!rawText) {
      throw new Error('Empty response from Gemini');
    }

    const [mainPart, answerPart] = rawText.split(ANSWER_DELIMITER);
    const body = mainPart.trim();
    const hiddenAnswer = answerPart?.trim() || undefined;

    if (isFirstTurn) {
      cache[cacheKey] = {
        body,
        hiddenAnswer,
        timestamp: Date.now(),
      };
      writeCache(cache);
    }

    return {
      body,
      hiddenAnswer,
      source: 'gemini',
      mentionedIds: extractMentionedStructureIds(`${body}\n${hiddenAnswer ?? ''}`),
    };
  } catch (err) {
    const fallback = buildOfflineTutorResponse(ctx);
    const reason = err instanceof Error ? err.message : 'Network error';
    return {
      ...fallback,
      fallbackNotice: `Live Gemini unavailable (${reason.slice(0, 60)}). Showing instant Offline Tutor.`,
    };
  }
}
