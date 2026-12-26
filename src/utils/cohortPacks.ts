import { VALID_MODULES } from '../data/taxonomy';
import type { CohortPack, ModuleId, StudyCard } from '../types/medchamp';
import { validateCardFormat } from './studyLogic';

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(b64url: string): string {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeCustomPackParam(pack: CohortPack): string {
  const compact = {
    id: pack.id,
    title: pack.title,
    authorBatch: pack.authorBatch,
    module: pack.module,
    verifiedBy: pack.verifiedBy,
    description: pack.description,
    sampleCards: pack.sampleCards.slice(0, 15),
  };
  return `custom:${toBase64Url(JSON.stringify(compact))}`;
}

export function decodeCustomPackParam(param: string): CohortPack | null {
  if (!param.startsWith('custom:')) return null;
  try {
    const raw = fromBase64Url(param.slice('custom:'.length));
    const parsed = JSON.parse(raw) as Partial<CohortPack>;
    if (!parsed || typeof parsed.title !== 'string' || !Array.isArray(parsed.sampleCards)) {
      return null;
    }
    const modRaw = String(parsed.module || 'CNS').toUpperCase() as ModuleId;
    const mod: ModuleId = VALID_MODULES.has(modRaw) ? modRaw : 'CNS';
    const validCards = (parsed.sampleCards as StudyCard[]).filter(
      (c) => validateCardFormat(c).length === 0
    );
    if (validCards.length === 0) return null;

    return {
      id: String(parsed.id || `custom-pack-${Date.now()}`),
      title: parsed.title.slice(0, 120),
      authorBatch: String(parsed.authorBatch || 'Batch Peer Share').slice(0, 80),
      module: mod,
      cardCount: validCards.length,
      verifiedBy: String(parsed.verifiedBy || 'Peer-Reviewed Draft').slice(0, 80),
      shareUrl: `?pack=${param}`,
      description: String(
        parsed.description || 'Shared classmate lecture deck via MedChamp V2 link.'
      ).slice(0, 240),
      sampleCards: validCards,
    };
  } catch {
    return null;
  }
}

export function buildCohortPackShareUrl(
  pack: CohortPack,
  origin = typeof window !== 'undefined'
    ? window.location.origin
    : 'https://medchamp-897367739006.asia-southeast1.run.app',
  pathname = '/'
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const isCustom = pack.id.startsWith('custom-') || pack.shareUrl.includes('custom:');
  const param = isCustom ? encodeCustomPackParam(pack) : pack.id;
  return `${cleanOrigin}${cleanPath}?pack=${encodeURIComponent(param)}`;
}

export function resolvePackFromSearch(
  search: string,
  availablePacks: CohortPack[]
): CohortPack | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const raw = params.get('pack')?.trim();
  if (!raw) return null;

  const builtIn = availablePacks.find(
    (p) => p.id === raw || p.shareUrl.endsWith(`/${raw}`) || p.shareUrl.includes(`pack=${raw}`)
  );
  if (builtIn) return builtIn;

  if (raw.startsWith('custom:')) {
    return decodeCustomPackParam(raw);
  }
  return null;
}
